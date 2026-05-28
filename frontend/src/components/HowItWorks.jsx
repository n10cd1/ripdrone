import { Watch, Radio, Plane, ArrowRight } from "lucide-react";
import { MEDIA } from "@/lib/constants";

const steps = [
  {
    n: "01",
    Icon: Watch,
    title: "Smart-Sync Wristband",
    role: "WORN BY THE SWIMMER",
    image: MEDIA.wristband,
    desc: "Lightweight, waterproof wearable. Continuously transmits GPS + RF signals and includes a built-in manual panic button for instant SOS.",
    specs: ["WATERPROOF IP68", "GPS + RF DUAL", "PANIC BUTTON", "72H BATTERY"],
    bg: "bg-white",
  },
  {
    n: "02",
    Icon: Radio,
    title: "Beach Base Station",
    role: "ON-SHORE SAFETY HUB",
    image: MEDIA.baseStation,
    desc: "Localized tracking hub and solar-charging pad. Monitors digital safety boundaries around every wristband in range and triggers response.",
    specs: ["SOLAR-CHARGED", "GEO-FENCING", "AI CAMERAS*", "ALWAYS-ON"],
    bg: "bg-rd-muted",
  },
  {
    n: "03",
    Icon: Plane,
    title: "Autonomous UAV",
    role: "THE RAPID RESPONSE",
    image: MEDIA.heroDrone,
    desc: "Launches the instant a swimmer crosses the boundary or presses panic. Flies directly to coordinates, drops a self-inflating yellow floatie, and hovers as a flashing beacon.",
    specs: ["AUTO-LAUNCH", "SELF-INFLATING FLOATIE", "FLASHING BEACON", "RAPID FLIGHT"],
    bg: "bg-black text-white",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-testid="how-it-works"
      className="py-24 lg:py-32 bg-white border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="overline text-rd-teal mb-4">/ 02 — THE SYSTEM</div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
              Three connected layers.
              <br />
              <span className="text-rd-teal">One automated safety net.</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-zinc-500 max-w-sm">
            * AI-powered camera detection ships with the Government tier and is
            optional on Business deployments.
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {steps.map((s, idx) => (
            <div
              key={s.n}
              data-testid={`step-${s.n}`}
              className={`relative border-2 border-black ${s.bg} brutal-shadow-sm flex flex-col`}
            >
              <div className="relative h-56 border-b-2 border-black overflow-hidden bg-rd-muted">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-rd-yellow border-2 border-black px-2.5 py-1 font-mono text-[10px] tracking-widest font-bold">
                  STEP {s.n}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <s.Icon size={22} strokeWidth={2.4} />
                  <div className="font-mono text-[10px] tracking-widest opacity-70">
                    {s.role}
                  </div>
                </div>
                <h3 className="font-display font-bold text-2xl tracking-tight">
                  {s.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    s.bg.includes("black") ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  {s.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.specs.map((sp) => (
                    <span
                      key={sp}
                      className={`px-2 py-1 border font-mono text-[10px] tracking-wider ${
                        s.bg.includes("black")
                          ? "border-white/60 text-white"
                          : "border-black text-black"
                      }`}
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center bg-rd-yellow border-2 border-black z-10">
                  <ArrowRight size={18} strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
