export default function Founders() {
  const founders = [
    {
      name: "Henry Kennedy",
      role: "Co-Founder",
      bio: "Co-founder of RipDrone. Driving product vision and partnerships to bring autonomous beach safety to every coastline.",
      initials: "HK",
      bg: "bg-rd-yellow",
    },
    {
      name: "Grace Kennedy",
      role: "Co-Founder",
      bio: "Co-founder of RipDrone. Leading operations and strategic outreach to engineering partners and pilot launch sites.",
      initials: "GK",
      bg: "bg-rd-teal text-white",
    },
  ];
  return (
    <section
      id="founders"
      data-testid="founders"
      className="py-24 lg:py-32 bg-rd-bg border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="overline text-rd-teal mb-4">/ 06 — THE FOUNDERS</div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight leading-[1.05]">
              Built by a family <br />
              on a mission to{" "}
              <span className="text-rd-teal">never lose another summer.</span>
            </h2>
            <p className="mt-6 text-lg text-zinc-700 leading-relaxed">
              RipDrone was founded by <strong>Henry &amp; Grace Kennedy</strong>{" "}
              — entrepreneurs who refused to accept that 100 preventable
              drownings a year is just &ldquo;how it is.&rdquo; Today, they are
              actively raising strategic capital to partner with world-class
              drone engineers and move RipDrone from prototype into pilot
              deployment.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {founders.map((f) => (
              <div
                key={f.name}
                data-testid={`founder-${f.initials}`}
                className="border-2 border-black bg-white brutal-shadow-sm"
              >
                <div
                  className={`h-48 ${f.bg} border-b-2 border-black flex items-center justify-center`}
                >
                  <span className="font-display font-black text-7xl tracking-tighter">
                    {f.initials}
                  </span>
                </div>
                <div className="p-6">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-600">
                    {f.role}
                  </div>
                  <h3 className="font-display font-bold text-2xl mt-1 tracking-tight">
                    {f.name}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-700 leading-relaxed">
                    {f.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
