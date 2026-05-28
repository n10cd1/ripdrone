import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { API } from "@/lib/constants";

export default function Contact({ defaultSubject = "General Inquiry", defaultOrg = null }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: defaultSubject,
    org_type: defaultOrg || "Family",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setForm((f) => ({
      ...f,
      subject: defaultSubject,
      org_type: defaultOrg || f.org_type,
    }));
  }, [defaultSubject, defaultOrg]);

  const update = (k, v) => setForm({ ...form, [k]: v });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please complete all fields.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setDone(true);
      toast.success("Thanks — your message reached the founders.");
    } catch {
      toast.error("Couldn't send right now. Try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact"
      className="py-24 lg:py-32 bg-white border-t-2 border-black"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="overline text-rd-teal mb-4">/ 09 — CONTACT</div>
        <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight max-w-3xl">
          Pilots, partnerships, press &mdash;
          <br />
          <span className="text-rd-teal">drop us a line.</span>
        </h2>

        {done ? (
          <div
            data-testid="contact-success"
            className="mt-10 border-2 border-black p-8 brutal-shadow bg-rd-muted"
          >
            <div className="overline text-rd-teal mb-2">✓ MESSAGE SENT</div>
            <h3 className="font-display text-2xl font-bold">
              We&rsquo;ll be in touch.
            </h3>
            <p className="mt-3 text-sm text-zinc-700">
              We typically respond within 1–2 business days at {form.email}.
            </p>
          </div>
        ) : (
          <form
            data-testid="contact-form"
            onSubmit={submit}
            className="mt-10 grid lg:grid-cols-2 gap-6 border-2 border-black p-6 lg:p-10 brutal-shadow bg-rd-muted"
          >
            <Field label="Name" required>
              <input
                data-testid="contact-name"
                className="rd-input2"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                required
              />
            </Field>
            <Field label="Email" required>
              <input
                data-testid="contact-email"
                type="email"
                className="rd-input2"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                required
              />
            </Field>
            <Field label="I am a">
              <select
                data-testid="contact-org"
                className="rd-input2"
                value={form.org_type}
                onChange={(e) => update("org_type", e.target.value)}
              >
                <option>Family / Consumer</option>
                <option>Hotel / Resort</option>
                <option>Municipality / Government</option>
                <option>Press / Media</option>
                <option>Engineer / Partner</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Subject">
              <input
                data-testid="contact-subject"
                className="rd-input2"
                value={form.subject}
                onChange={(e) => update("subject", e.target.value)}
              />
            </Field>
            <div className="lg:col-span-2">
              <Field label="Message" required>
                <textarea
                  data-testid="contact-message"
                  rows={5}
                  className="rd-input2 resize-none"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  required
                />
              </Field>
            </div>
            <div className="lg:col-span-2">
              <button
                data-testid="contact-submit"
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white font-mono text-xs font-bold tracking-widest uppercase brutal-shadow-sm disabled:opacity-60"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                {loading ? "Sending" : "Send Message"}
              </button>
            </div>
          </form>
        )}
      </div>
      <style>{`
        .rd-input2 {
          width: 100%;
          border: 2px solid #0A0A0A;
          padding: 12px;
          background: #fff;
          font-family: 'IBM Plex Sans', sans-serif;
          color: #0A0A0A;
        }
        .rd-input2:focus { outline: 4px solid rgba(27,147,164,0.35); }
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
