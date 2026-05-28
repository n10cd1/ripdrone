import { Waves, AlertTriangle, Clock, Eye } from "lucide-react";
import { MEDIA } from "@/lib/constants";

export default function Mission() {
  return (
    <section
      id="mission"
      data-testid="mission"
      className="py-24 lg:py-32 bg-rd-bg border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <div className="overline text-rd-teal mb-4">/ 01 — THE PROBLEM</div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight leading-[1.05]">
              The signs are ignored.
              <br />
              The lifeguards are too far.
              <br />
              <span className="text-rd-teal">We needed a faster answer.</span>
            </h2>
            <p className="mt-8 text-lg text-zinc-700 leading-relaxed">
              Rip currents pull swimmers seaward at up to 8 ft/sec — faster than
              an Olympic athlete can sprint in water. By the time a lifeguard
              spots the struggle, paddles out, and reaches the victim, critical
              seconds have already vanished.
            </p>
            <p className="mt-4 text-lg text-zinc-700 leading-relaxed">
              <span className="font-bold">RipDrone</span> closes that gap with an
              autonomous safety net that detects the threat, deploys flotation,
              and beacons rescue teams &mdash; in seconds, not minutes.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative border-2 border-black overflow-hidden">
              <img
                src={MEDIA.stormyOcean}
                alt="Stormy ocean with rip current"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="overline mb-2 text-rd-yellow">CASE STUDY</div>
                <div className="font-display text-2xl lg:text-3xl font-bold leading-tight">
                  Rip currents account for over <span className="text-rd-yellow">80%</span> of surf-zone rescues.
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                { Icon: AlertTriangle, t: "PASSIVE WARNINGS FAIL", d: "Signs are routinely ignored by beachgoers." },
                { Icon: Clock, t: "HUMAN RESPONSE IS SLOW", d: "Even elite lifeguards face physical limits." },
                { Icon: Eye, t: "LIMITED VISIBILITY", d: "Crowds and glare obscure swimmers in distress." },
                { Icon: Waves, t: "RIP CURRENT SPEED", d: "Faster than any swimmer can escape unaided." },
              ].map((b) => (
                <div
                  key={b.t}
                  data-testid={`problem-${b.t}`}
                  className="border-2 border-black p-5 bg-white brutal-shadow-sm"
                >
                  <b.Icon size={22} strokeWidth={2.4} />
                  <div className="mt-3 font-mono text-[11px] font-bold tracking-widest uppercase">
                    {b.t}
                  </div>
                  <div className="text-sm mt-1 text-zinc-700">{b.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
