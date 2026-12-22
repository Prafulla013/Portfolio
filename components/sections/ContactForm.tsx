"use client";
import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { toast } from "sonner";
import { SITE } from "@/lib/config";

const FIELDS = [["name", "Name"], ["email", "Email"], ["subject", "Subject"]] as const;
const base = "peer w-full rounded-md border border-gold/20 bg-ink/60 px-4 pt-6 pb-2 text-bone outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/60";
const label = "pointer-events-none absolute left-4 top-4 text-sm text-bone/50 transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

export default function ContactForm() {
  const [state, submit] = useForm(SITE.formspreeId);
  useEffect(() => {
    if (state.succeeded) toast.success("Message sent. I'll reply within two days.");
    else if (state.errors && Object.keys(state.errors).length) toast.error("Message not sent. Check the fields and try again.");
  }, [state.succeeded, state.errors]);
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(229,229,229,.12),transparent_70%)]" />
      <form onSubmit={submit} className="glass mx-auto max-w-xl space-y-4 rounded-2xl p-8">
        <h2 className="font-display text-4xl text-gold">Contact</h2>
        {FIELDS.map(([n, l]) => (
          <div key={n} className="relative">
            <input id={n} name={n} type={n === "email" ? "email" : "text"} placeholder=" " required className={base} />
            <label htmlFor={n} className={label}>{l}</label>
            <ValidationError field={n} errors={state.errors} className="text-xs text-red-400" />
          </div>
        ))}
        <div className="relative">
          <textarea id="message" name="message" rows={5} placeholder=" " required className={base} />
          <label htmlFor="message" className={label}>Message</label>
        </div>
        <button disabled={state.submitting} className="rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-bright hover:shadow-glow disabled:opacity-50">
          {state.submitting ? "Sending…" : "Send message"}
        </button>
      </form>
    </section>
  );
}
