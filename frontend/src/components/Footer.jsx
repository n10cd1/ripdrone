import { MEDIA } from "@/lib/constants";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-black text-white border-t-2 border-black">
      <div className="hazard-stripes h-4 w-full" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="bg-white p-4 border-2 border-white inline-block">
              <img src={MEDIA.logo} alt="RipDrone" className="h-12 w-auto" />
            </div>
            <h3 className="mt-8 font-display font-black uppercase text-5xl lg:text-7xl tracking-tighter leading-[0.9]">
              Beach safety, <br />
              <span className="text-rd-yellow">reengineered.</span>
            </h3>
            <p className="mt-6 text-zinc-400 max-w-md">
              RipDrone is on a mission to end preventable drownings caused by
              rip currents — one beach at a time.
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-8">
            <div className="overline text-zinc-500 mb-4">Explore</div>
            <ul className="space-y-3">
              {[
                ["mission", "Mission"],
                ["how-it-works", "How It Works"],
                ["products", "Products"],
                ["customers", "Who It's For"],
                ["founders", "Founders"],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    data-testid={`footer-${id}`}
                    onClick={() =>
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:text-rd-yellow transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="overline text-zinc-500 mb-4">Connect</div>
            <ul className="space-y-3">
              <li>
                <button
                  data-testid="footer-investor"
                  onClick={() =>
                    document.getElementById("investors")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hover:text-rd-yellow transition-colors"
                >
                  Investor Inquiries
                </button>
              </li>
              <li>
                <button
                  data-testid="footer-waitlist"
                  onClick={() =>
                    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hover:text-rd-yellow transition-colors"
                >
                  Join Waitlist
                </button>
              </li>
              <li>
                <button
                  data-testid="footer-contact"
                  onClick={() =>
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hover:text-rd-yellow transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} RipDrone, Inc. · Pre-Operational</div>
          <div className="tracking-widest uppercase">
            Founded by Henry &amp; Grace Kennedy
          </div>
        </div>
      </div>
    </footer>
  );
}
