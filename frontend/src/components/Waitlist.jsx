import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { API } from "@/lib/constants";
import { Loader2 } from "lucide-react";

export default function Waitlist() {
  const [form, setForm] = useState({ name: "", email: "", interest: "consumer" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm({ ...form, [k]: v });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/waitlist`, form);
      setDone(true);
      toast.success("You're on the list — we'll be in touch.");
    } catch (err) {
      toast.error("Couldn't submit right now. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="waitlist"
      data-testid="waitlist"
      className="py-24 lg:py-32 bg-rd-yellow border-t-2 border-black relative overflow-hidden"
    >
      <div className="hazard-stripes-thin h-3 absolute top-0 left-0 right-0 opacity-90" />
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="overline mb-4">/ 07 — EARLY ACCESS</div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
              Be the first to <br />
              <span className="bg-black text-rd-yellow px-2">deploy RipDrone.</span>
            </h2>
            <p className="mt-6 text-lg text-black/80 max-w-md leading-relaxed">
              Join the waitlist to be notified when pilot units ship and when
              consumer pre-orders open.
            </p>
          </div>

          <div className="lg:col-span-6">
            {done ? (
              <div
                data-testid="waitlist-success"
                className="bg-white border-2 border-black p-8 brutal-shadow"
              >
                <div className="overline text-rd-teal mb-2">✓ CONFIRMED</div>
                <h3 className="font-display text-2xl font-bold">
                  You&rsquo;re on the list.
                </h3>
                <p className="mt-3 text-sm text-zinc-700">
                  We&rsquo;ll email <strong>{form.email}</strong> the moment
                  pilot units are available.
                </p>
              </div>
            ) : (
              <form
                data-testid="waitlist-form"
                onSubmit={submit}
                className="bg-white border-2 border-black p-6 lg:p-8 brutal-shadow space-y-4"
              >
                <div>
                  <label className="block font-mono text-[10px] tracking-widest uppercase font-bold mb-2">
                    Name
                  </label>
                  <input
                    data-testid="waitlist-name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full border-2 border-black px-3 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-rd-teal/30"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest uppercase font-bold mb-2">
                    Email
                  </label>
                  <input
                    data-testid="waitlist-email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    type="email"
                    className="w-full border-2 border-black px-3 py-3 bg-white focus:outline-none focus:ring-4 focus:ring-rd-teal/30"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest uppercase font-bold mb-2">
                    I&rsquo;m interested in
                  </label>
                  <select
                    data-testid="waitlist-interest"
                    value={form.interest}
                    onChange={(e) => update("interest", e.target.value)}
                    className="w-full border-2 border-black px-3 py-3 bg-white font-body focus:outline-none focus:ring-4 focus:ring-rd-teal/30"
                  >
                    <option value="consumer">Consumer — for my family</option>
                    <option value="business">Business — for our hotel/resort</option>
                    <option value="government">Government — for our city / beach</option>
                  </select>
                </div>
                <button
                  data-testid="waitlist-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 bg-black text-white font-mono text-xs font-bold tracking-widest uppercase brutal-shadow-sm disabled:opacity-60"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                  {loading ? "Submitting" : "Join The Waitlist"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
