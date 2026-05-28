import { Users, Building2, Landmark, Check } from "lucide-react";

const tiers = [
  {
    id: "consumer",
    name: "Consumer",
    Icon: Users,
    audience: "Average Families",
    desc: "Personal peace of mind on every family beach day, with direct control over your own safety perimeter.",
    bullets: [
      "Base drone system",
      "Smart-Sync wristbands (family pack)",
      "Portable solar charging pad",
      "Mobile app pairing",
    ],
    accent: "bg-white",
    badge: "B2C",
  },
  {
    id: "business",
    name: "Business",
    Icon: Building2,
    audience: "Hotels & Resorts",
    desc: "Premium, custom-branded guest safety amenity for waterfront properties that want to lead on safety.",
    bullets: [
      "Modular hardware design",
      "Heavy-duty marine durability",
      "Custom company-themed wristbands",
      "Concierge fleet management",
    ],
    accent: "bg-rd-yellow",
    badge: "B2B",
    featured: true,
  },
  {
    id: "government",
    name: "Government",
    Icon: Landmark,
    audience: "Municipalities & Cities",
    desc: "Public-infrastructure-grade rescue network for coastal cities upgrading their lifeguard stations.",
    bullets: [
      "Fully AI-powered camera detection",
      "Routine on-site maintenance",
      "Rapid hardware replacements",
      "Dispatch & 911 integration ready",
    ],
    accent: "bg-black text-white",
    badge: "B2G",
  },
];

export default function ProductTiers({ onContact }) {
  return (
    <section
      id="products"
      data-testid="products"
      className="py-24 lg:py-32 bg-rd-bg border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <div className="overline text-rd-teal mb-4">/ 03 — PRODUCT TIERS</div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
            One mission. <span className="text-rd-teal">Three deployments.</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-700">
            Hardware tiers scale from personal protection to municipal-grade
            rescue infrastructure. Pricing is shared on request, tailored to
            your deployment.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {tiers.map((t) => {
            const dark = t.accent.includes("black");
            return (
              <div
                key={t.id}
                data-testid={`tier-${t.id}`}
                className={`relative border-2 border-black ${t.accent} p-8 flex flex-col ${
                  t.featured ? "brutal-shadow" : "brutal-shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`font-mono text-[10px] font-bold tracking-widest border px-2 py-1 ${
                      dark ? "border-white" : "border-black"
                    }`}
                  >
                    {t.badge}
                  </div>
                  <t.Icon size={22} strokeWidth={2.4} />
                </div>

                <h3 className="font-display font-bold text-3xl mt-6 tracking-tight">
                  {t.name}
                </h3>
                <div
                  className={`font-mono text-xs tracking-wider uppercase mt-1 ${
                    dark ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  For {t.audience}
                </div>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    dark ? "text-zinc-300" : "text-zinc-800"
                  }`}
                >
                  {t.desc}
                </p>

                <ul className="mt-6 space-y-3 flex-1">
                  {t.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm">
                      <Check size={16} strokeWidth={3} className="mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-8 pt-6 border-t ${
                    dark ? "border-white/30" : "border-black/30"
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] tracking-widest uppercase mb-3 ${
                      dark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    Pricing
                  </div>
                  <div className="font-display text-2xl font-bold mb-4">
                    Contact for Pricing
                  </div>
                  <button
                    data-testid={`tier-cta-${t.id}`}
                    onClick={() => onContact(t.id)}
                    className={`w-full py-3 font-mono text-xs font-bold tracking-widest uppercase border-2 ${
                      dark
                        ? "bg-rd-yellow text-black border-rd-yellow"
                        : "bg-black text-white border-black"
                    }`}
                  >
                    Contact for Pricing
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
