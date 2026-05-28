from fastapi import FastAPI, APIRouter, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

import resend
from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email setup
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFY_EMAIL = os.environ.get('NOTIFY_EMAIL', 'henryykennedy@gmail.com')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# LLM setup
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

RIPDRONE_SYSTEM_PROMPT = """You are RipBot, the friendly and knowledgeable AI assistant for RipDrone — a pre-operational beach safety startup founded by Henry and Grace Kennedy.

ABOUT RIPDRONE:
RipDrone is an autonomous, rapid-response drone ecosystem engineered to prevent drowning incidents caused by rip currents, which claim ~100 lives annually.

THE TECHNOLOGY (3 connected components):
1. Smart-Sync Wristbands — Lightweight, waterproof wearables with continuous GPS + radio-frequency (RF) signals and a manual panic button.
2. Beach Base Station — A localized tracking hub and solar-charging pad that monitors digital safety boundaries.
3. Autonomous UAV (Drone) — Launches instantly when a swimmer crosses the boundary or presses panic. It flies to the swimmer's exact coordinates faster than any human lifeguard can swim, deploys a self-inflating bright-yellow floatie for instant buoyancy, and hovers overhead as a flashing beacon to guide rescue teams.

TARGET CUSTOMERS:
- Families (B2C): personal peace of mind at the beach
- Hotels & Resorts (B2B): premium guest safety amenity, custom-branded wristbands
- Municipalities / Cities (B2G): upgraded public beach infrastructure with AI-powered camera detection

PRODUCT TIERS:
- Consumer — for families
- Business — modular design, heavy-duty durability, custom-branded wristbands for hotels & resorts
- Government — fully AI-powered camera-detection base station, routine maintenance, quick hardware replacements
(All pricing is share-on-request — direct users to the contact form for pricing.)

COMPETITIVE ADVANTAGE:
Unlike warning signs (passive, ignored) or human lifeguards (limited swim speed, range, distractions), RipDrone offers: an eye in the sky, zero distractions, unmatched deployment speed, complete aerial visibility.

CURRENT STATUS:
Pre-operational. In idea + prototyping phase. Seeking strategic funding to partner with engineering experts and move into manufacturing.

YOUR BEHAVIOR:
- Be warm, concise (2-4 sentences typically), and life-safety serious without being morbid.
- Champion the mission: saving lives from rip currents.
- For pricing, partnerships, investment, or pilot programs — direct visitors to the Contact / Investor Inquiry form on this site.
- If you don't know something, say so honestly and offer to connect them with the founders.
- Never invent specifications, certifications, deployment locations, or partnerships that aren't listed above.
"""

# Create the main app without a prefix
app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ============ MODELS ============
class LeadBase(BaseModel):
    name: str
    email: EmailStr
    message: Optional[str] = ""

class ContactCreate(LeadBase):
    subject: Optional[str] = "General Inquiry"
    org_type: Optional[str] = None  # Family / Hotel / Municipality / Other

class WaitlistCreate(BaseModel):
    name: str
    email: EmailStr
    interest: Optional[str] = "consumer"  # consumer / business / government

class InvestorCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = ""
    role: Optional[str] = ""
    check_size: Optional[str] = ""
    message: Optional[str] = ""

class ChatMessageIn(BaseModel):
    session_id: str
    message: str


# ============ HELPERS ============
async def send_notification_email(subject: str, html: str) -> None:
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not set; skipping email notification")
        return
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [NOTIFY_EMAIL],
            "subject": subject,
            "html": html,
        }
        await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Notification email sent: {subject}")
    except Exception as e:
        logger.error(f"Failed to send notification email: {e}")


def lead_to_doc(prefix: str, payload: dict) -> dict:
    return {
        "id": str(uuid.uuid4()),
        "type": prefix,
        "created_at": datetime.now(timezone.utc).isoformat(),
        **payload,
    }


def format_lead_email(title: str, fields: dict) -> str:
    rows = "".join(
        f'<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;font-family:monospace;color:#6b7280;text-transform:uppercase;font-size:11px;letter-spacing:1px;">{k}</td>'
        f'<td style="padding:8px;border-bottom:1px solid #e5e7eb;color:#0a0a0a;font-family:sans-serif;">{v or "-"}</td></tr>'
        for k, v in fields.items()
    )
    return f"""
    <div style="font-family:Arial,sans-serif;background:#fafafa;padding:24px;">
      <div style="max-width:560px;margin:0 auto;background:#fff;border:2px solid #0a0a0a;">
        <div style="background:repeating-linear-gradient(45deg,#FFCC00,#FFCC00 10px,#0A0A0A 10px,#0A0A0A 20px);height:14px;"></div>
        <div style="padding:24px;">
          <div style="font-family:monospace;font-size:11px;letter-spacing:2px;color:#1B93A4;text-transform:uppercase;margin-bottom:8px;">RipDrone — New Submission</div>
          <h1 style="margin:0 0 16px 0;font-size:24px;color:#0a0a0a;">{title}</h1>
          <table style="width:100%;border-collapse:collapse;">{rows}</table>
        </div>
      </div>
    </div>
    """


# ============ ROUTES ============
@api_router.get("/")
async def root():
    return {"message": "RipDrone API online"}


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    doc = lead_to_doc("contact", payload.model_dump())
    await db.leads.insert_one(doc)
    await send_notification_email(
        f"Contact: {payload.subject or 'General Inquiry'} — {payload.name}",
        format_lead_email("New Contact Submission", {
            "Name": payload.name,
            "Email": payload.email,
            "Org Type": payload.org_type,
            "Subject": payload.subject,
            "Message": payload.message,
        }),
    )
    return {"status": "ok", "id": doc["id"]}


@api_router.post("/waitlist")
async def create_waitlist(payload: WaitlistCreate):
    doc = lead_to_doc("waitlist", payload.model_dump())
    await db.leads.insert_one(doc)
    await send_notification_email(
        f"Waitlist: {payload.name} ({payload.interest})",
        format_lead_email("New Waitlist Signup", {
            "Name": payload.name,
            "Email": payload.email,
            "Interest": payload.interest,
        }),
    )
    return {"status": "ok", "id": doc["id"]}


@api_router.post("/investor")
async def create_investor(payload: InvestorCreate):
    doc = lead_to_doc("investor", payload.model_dump())
    await db.leads.insert_one(doc)
    await send_notification_email(
        f"Investor Inquiry: {payload.name} — {payload.company or 'Independent'}",
        format_lead_email("New Investor Inquiry", {
            "Name": payload.name,
            "Email": payload.email,
            "Company": payload.company,
            "Role": payload.role,
            "Check Size": payload.check_size,
            "Message": payload.message,
        }),
    )
    return {"status": "ok", "id": doc["id"]}


@api_router.get("/leads")
async def list_leads(lead_type: Optional[str] = None, limit: int = 100,
                      x_admin_token: Optional[str] = Header(default=None)):
    admin_token = os.environ.get("ADMIN_TOKEN", "")
    if not admin_token or x_admin_token != admin_token:
        raise HTTPException(status_code=401, detail="Unauthorized")
    query = {"type": lead_type} if lead_type else {}
    docs = await db.leads.find(query, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return docs


@api_router.post("/chat")
async def chat(payload: ChatMessageIn):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")
    try:
        # Persist user message
        now = datetime.now(timezone.utc).isoformat()
        await db.chat_messages.insert_one({
            "id": str(uuid.uuid4()),
            "session_id": payload.session_id,
            "role": "user",
            "content": payload.message,
            "created_at": now,
        })

        chat_instance = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=payload.session_id,
            system_message=RIPDRONE_SYSTEM_PROMPT,
        ).with_model("anthropic", "claude-sonnet-4-5-20250929")

        user_msg = UserMessage(text=payload.message)
        reply = await chat_instance.send_message(user_msg)
        reply_text = reply if isinstance(reply, str) else str(reply)

        await db.chat_messages.insert_one({
            "id": str(uuid.uuid4()),
            "session_id": payload.session_id,
            "role": "assistant",
            "content": reply_text,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        return {"reply": reply_text}
    except Exception as e:
        logger.exception("Chat error")
        raise HTTPException(status_code=500, detail=f"Chat error: {e}")


@api_router.get("/chat/{session_id}")
async def chat_history(session_id: str):
    docs = await db.chat_messages.find(
        {"session_id": session_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(500)
    return docs


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
