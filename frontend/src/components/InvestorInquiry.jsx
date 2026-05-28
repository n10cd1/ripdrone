import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { API } from "@/lib/constants";

export default function InvestorInquiry() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    check_size: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm({ ...form, [k]: v });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please share your name and email at minimum.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/investor`, form);
      setDone(true);
      toast.success("Inquiry received. Henry & Grace will reach out personally.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="investors"
      data-testid="investors"
      className="py-24 lg:py-32 bg-black text-white border-t-2 border-black relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="overline text-rd-yellow mb-4">/ 08 — INVESTORS</div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
              Back the team that&rsquo;s <br />
              putting an{" "}
              <span className="text-rd-yellow">eye in the sky</span> over every
              beach.
            </h2>
            <p className="mt-6 text-base text-zinc-300 leading-relaxed">
              RipDrone is actively raising strategic capital to partner with
              best-in-class drone engineers, finalize the production design, and
              run our first pilot deployments.
            </p>
            <div className="mt-8 space-y-4">
              {[
                ["Stage", "Pre-Operational · Prototype"],
                ["Use of Funds", "Engineering partnership, manufacturing, pilots"],
                ["Market", "B2C, B2B (resorts), B2G (municipalities)"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-3 gap-4 border-b border-white/20 pb-4"
                >
                  <div className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                    {k}
                  </div>
                  <div className="col-span-2 text-sm">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {done ? (
              <div
                data-testid="investor-success"
                className="bg-rd-yellow text-black border-2 border-rd-yellow p-10 brutal-shadow"
              >
                <div className="overline mb-2">✓ INQUIRY RECEIVED</div>
                <h3 className="font-display text-3xl font-bold">
                  Thank you, {form.name.split(" ")[0]}.
                </h3>
                <p className="mt-3">
                  Henry &amp; Grace will reach out to{" "}
                  <strong>{form.email}</strong> personally within 48 hours.
                </p>
              </div>
            ) : (
              <form
                data-testid="investor-form"
                onSubmit={submit}
                className="bg-white text-black border-2 border-white p-6 lg:p-8 brutal-shadow-yellow space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name" required>
                    <input
                      data-testid="investor-name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className="rd-input"
                      required
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      data-testid="investor-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="rd-input"
                      required
                    />
                  </Field>
                  <Field label="Firm / Company">
                    <input
                      data-testid="investor-company"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      className="rd-input"
                    />
                  </Field>
                  <Field label="Role">
                    <input
                      data-testid="investor-role"
                      value={form.role}
                      onChange={(e) => update("role", e.target.value)}
                      className="rd-input"
                      placeholder="Partner, Angel, etc."
                    />
                  </Field>
                </div>
                <Field label="Target Check Size">
                  <select
                    data-testid="investor-check"
                    value={form.check_size}
                    onChange={(e) => update("check_size", e.target.value)}
                    className="rd-input"
                  >
                    <option value="">Select range (optional)</option>
                    <option>Under $25K (Angel)</option>
                    <option>$25K – $100K</option>
                    <option>$100K – $500K</option>
                    <option>$500K – $2M</option>
                    <option>$2M+</option>
                  </select>
                </Field>
                <Field label="Message">
                  <textarea
                    data-testid="investor-message"
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={4}
                    className="rd-input resize-none"
                    placeholder="What excites you about RipDrone? Any questions?"
                  />
                </Field>
                <button
                  data-testid="investor-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 bg-black text-white font-mono text-xs font-bold tracking-widest uppercase border-2 border-black brutal-shadow-yellow disabled:opacity-60"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                  {loading ? "Sending" : "Send Investor Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`
        .rd-input {
          width: 100%;
          border: 2px solid #0A0A0A;
          padding: 12px;
          background: #fff;
          font-family: 'IBM Plex Sans', sans-serif;
          color: #0A0A0A;
        }
        .rd-input:focus { outline: 4px solid rgba(27,147,164,0.35); }
      `}</style>
    </section>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-widest uppercase font-bold mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
