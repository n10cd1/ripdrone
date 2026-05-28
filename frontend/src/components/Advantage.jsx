import { X, Check } from "lucide-react";

const rows = [
  { feature: "Reaction time", signs: "None", lifeguards: "Minutes", ripdrone: "Seconds" },
  { feature: "Active response", signs: "Passive", lifeguards: "Physical limits", ripdrone: "Autonomous" },
  { feature: "Aerial visibility", signs: "—", lifeguards: "Ground level", ripdrone: "Eye in the sky" },
  { feature: "Distractions", signs: "—", lifeguards: "Crowds, glare", ripdrone: "Zero" },
  { feature: "24/7 readiness", signs: "Yes (but ignored)", lifeguards: "Shift-based", ripdrone: "Always armed" },
  { feature: "Beacon for rescue", signs: "—", lifeguards: "Manual", ripdrone: "Auto-hover beacon" },
];

export default function Advantage() {
  return (
    <section
      id="advantage"
      data-testid="advantage"
      className="py-24 lg:py-32 bg-black text-white relative overflow-hidden border-t-2 border-black"
    >
      <div className="hazard-stripes-thin h-3 absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="overline text-rd-yellow mb-4">/ 04 — THE EDGE</div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
            Eye in the sky.{" "}
            <span className="text-rd-yellow">Zero distractions.</span>
            <br />
            Unmatched speed.
          </h2>
          <p className="mt-6 text-lg text-zinc-300">
            Traditional beach safety relies on passive warnings and human
            limits. RipDrone is built around physics, not goodwill.
          </p>
        </div>

        <div className="border-2 border-white">
          <div className="grid grid-cols-4 bg-white text-black">
            <div className="p-4 border-r-2 border-black font-mono text-[10px] tracking-widest uppercase font-bold">
              Capability
            </div>
            <div className="p-4 border-r-2 border-black font-mono text-[10px] tracking-widest uppercase font-bold">
              Warning Signs
            </div>
            <div className="p-4 border-r-2 border-black font-mono text-[10px] tracking-widest uppercase font-bold">
              Human Lifeguards
            </div>
            <div className="p-4 bg-rd-yellow font-mono text-[10px] tracking-widest uppercase font-bold">
              RipDrone
            </div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.feature}
              data-testid={`compare-${i}`}
              className={`grid grid-cols-4 ${
                i % 2 === 0 ? "bg-zinc-900" : "bg-black"
              }`}
            >
              <div className="p-4 border-r border-white/20 font-bold">
                {r.feature}
              </div>
              <div className="p-4 border-r border-white/20 flex items-center gap-2 text-zinc-300">
                <X size={14} className="text-red-400" /> {r.signs}
              </div>
              <div className="p-4 border-r border-white/20 flex items-center gap-2 text-zinc-300">
                <X size={14} className="text-red-400" /> {r.lifeguards}
              </div>
              <div className="p-4 flex items-center gap-2 text-rd-yellow font-bold">
                <Check size={14} strokeWidth={3} /> {r.ripdrone}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
