import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";
import { API } from "@/lib/constants";

function getSessionId() {
  let s = localStorage.getItem("ripdrone_chat_session");
  if (!s) {
    s = `web-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem("ripdrone_chat_session", s);
  }
  return s;
}

const SEED = [
  {
    role: "assistant",
    content:
      "Hey 👋 I'm RipBot — RipDrone's safety assistant. Ask me anything about how the drone ecosystem works, who it's for, or how to invest.",
  },
];

const QUICK = [
  "How does RipDrone work?",
  "Who is it for?",
  "How can I invest?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(SEED);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const sessionId = useRef(getSessionId());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: msg }]);
    setLoading(true);
    try {
      const res = await axios.post(`${API}/chat`, {
        session_id: sessionId.current,
        message: msg,
      });
      setMessages((m) => [...m, { role: "assistant", content: res.data.reply }]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Sorry — I couldn't reach the network. Try again, or use the contact form to get a direct response from the team.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating launcher */}
      <button
        data-testid="chat-toggle"
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-rd-yellow border-2 border-black brutal-shadow-sm flex items-center justify-center md:bottom-6 md:right-6 bottom-24 right-4"
        aria-label="Open RipBot"
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </button>

      {open && (
        <div
          data-testid="chat-panel"
          className="fixed bottom-24 left-6 z-50 w-[92vw] max-w-sm h-[560px] max-h-[80vh] bg-white border-2 border-black brutal-shadow flex flex-col"
        >
          <div className="bg-black text-white px-4 py-3 flex items-center gap-3 border-b-2 border-black">
            <span className="w-2.5 h-2.5 bg-rd-yellow rounded-full pulse-dot" />
            <div>
              <div className="font-display font-bold text-lg leading-none">RipBot</div>
              <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase mt-1">
                Powered by Claude · 24/7
              </div>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-rd-muted"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                data-testid={`chat-msg-${i}`}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 text-sm leading-relaxed ${
                    m.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start" data-testid="chat-loading">
                <div className="chat-bubble-bot px-3 py-2 text-sm inline-flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" /> RipBot is thinking…
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="px-3 py-2 border-t-2 border-black flex gap-2 flex-wrap bg-white">
              {QUICK.map((q) => (
                <button
                  key={q}
                  data-testid={`chat-quick-${q}`}
                  onClick={() => send(q)}
                  className="text-[11px] border border-black px-2 py-1 font-mono uppercase tracking-wider hover:bg-rd-yellow transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="border-t-2 border-black flex gap-2 p-2 bg-white"
            data-testid="chat-form"
          >
            <input
              data-testid="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about RipDrone…"
              className="flex-1 border-2 border-black px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rd-teal"
            />
            <button
              data-testid="chat-send"
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-black text-white px-3 disabled:opacity-50"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
