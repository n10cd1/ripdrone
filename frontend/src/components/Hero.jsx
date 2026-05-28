import { ArrowRight } from "lucide-react";
import { MEDIA } from "@/lib/constants";

export default function Hero({ onInvestor, onWaitlist }) {
  return (
    <section
      id="top"
      data-testid="hero"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-rd-bg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-6 fade-up">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full pulse-dot" />
            <span className="overline">PRE-OPERATIONAL · SEEKING STRATEGIC FUNDING</span>
          </div>

          <h1
            data-testid="hero-headline"
            className="font-display font-black uppercase tracking-tighter leading-[0.92] text-5xl sm:text-6xl lg:text-7xl fade-up"
          >
            Every year,{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-rd-yellow px-2 text-black">~100 lives</span>
            </span>{" "}
            are lost to rip currents.
            <br />
            <span className="text-rd-teal">We&rsquo;re sending help in seconds.</span>
          </h1>

          <p className="mt-8 text-lg lg:text-xl text-zinc-700 max-w-xl fade-up-delay-1">
            RipDrone is an autonomous rapid-response drone ecosystem that detects
            swimmers in danger and delivers a self-inflating floatie before a
            lifeguard can reach the water.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 fade-up-delay-2">
            <button
              data-testid="hero-investor-cta"
              onClick={onInvestor}
              className="group inline-flex items-center gap-3 px-6 py-4 bg-black text-white font-mono text-xs font-bold uppercase tracking-[0.18em] brutal-shadow-yellow"
            >
              Investor Inquiry
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              data-testid="hero-waitlist-cta"
              onClick={onWaitlist}
              className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black font-mono text-xs font-bold uppercase tracking-[0.18em] brutal-shadow-sm"
            >
              Join the Waitlist
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-14 grid grid-cols-3 gap-4 lg:gap-8 fade-up-delay-3">
            {[
              { n: "~100", l: "Drowning deaths per year (US, rip currents)" },
              { n: "<60s", l: "Target drone response time" },
              { n: "3", l: "Connected safety layers" },
            ].map((s) => (
              <div
                key={s.l}
                className="border-l-4 border-black pl-4"
                data-testid={`stat-${s.n}`}
              >
                <div className="stat-number text-4xl lg:text-5xl">{s.n}</div>
                <div className="text-[11px] lg:text-xs text-zinc-600 mt-2 leading-tight">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Hero Image */}
        <div className="lg:col-span-5 relative fade-up-delay-2">
          <div className="relative border-2 border-black brutal-shadow bg-white">
            <img
              src={MEDIA.heroDrone}
              alt="RipDrone autonomous rescue drone"
              className="w-full h-[420px] lg:h-[540px] object-cover drone-bob"
            />
            <div className="absolute top-4 left-4 bg-black text-white px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase">
              ◉ LIVE · BAY 03
            </div>
            <div className="absolute bottom-4 right-4 bg-rd-yellow text-black border-2 border-black px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase">
              UAV-01 ARMED
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 hazard-stripes w-24 h-24 hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
