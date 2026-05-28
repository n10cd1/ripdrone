import { MEDIA } from "@/lib/constants";

const segments = [
  {
    id: "families",
    badge: "B2C",
    title: "Families",
    line: "Personal peace of mind.",
    image: MEDIA.familyBeach,
    desc: "Bring RipDrone with you on every coastal trip. Strap a wristband on each swimmer and let the autonomous safety net handle the rest.",
  },
  {
    id: "resorts",
    badge: "B2B",
    title: "Hotels & Resorts",
    line: "A premium safety amenity.",
    image: MEDIA.luxuryResort,
    desc: "Differentiate your waterfront property with branded wristbands and a station you can showcase as part of your guest experience.",
  },
  {
    id: "cities",
    badge: "B2G",
    title: "Municipalities",
    line: "Upgrade your shoreline.",
    image: MEDIA.stormyOcean,
    desc: "Plug AI camera detection into existing lifeguard infrastructure to extend response coverage across every beach in your jurisdiction.",
  },
];

export default function Customers({ onLearnMore }) {
  return (
    <section
      id="customers"
      data-testid="customers"
      className="py-24 lg:py-32 bg-white border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <div className="overline text-rd-teal mb-4">/ 05 — WHO IT&apos;S FOR</div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
            A scalable safety net <br />
            across <span className="text-rd-teal">every coastline.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {segments.map((s) => (
            <div
              key={s.id}
              data-testid={`segment-${s.id}`}
              className="border-2 border-black bg-white brutal-shadow-sm flex flex-col"
            >
              <div className="relative h-60 border-b-2 border-black overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-black text-white px-2.5 py-1 font-mono text-[10px] tracking-widest font-bold">
                  {s.badge}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-3xl tracking-tight">
                  {s.title}
                </h3>
                <div className="font-mono text-xs text-rd-teal mt-1 tracking-wider uppercase">
                  {s.line}
                </div>
                <p className="text-sm text-zinc-700 mt-4 leading-relaxed flex-1">
                  {s.desc}
                </p>
                <button
                  data-testid={`segment-cta-${s.id}`}
                  onClick={() => onLearnMore(s.id)}
                  className="mt-6 w-full py-3 border-2 border-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-rd-yellow transition-colors"
                >
                  Get In Touch →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
