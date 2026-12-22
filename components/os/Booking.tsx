"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "@formspree/react";
import { Check, ChevronLeft, ChevronRight, Clock, Globe, MapPin, Video, X } from "lucide-react";
import { SITE } from "@/lib/config";
import { BOOKING as B } from "@/lib/booking";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useBooking = () => useContext(Ctx);

const slotsFor = (y: number, m: number, d: number) => {
  const out: Date[] = [];
  for (let mins = B.startHour * 60; mins + B.slotMinutes <= B.endHour * 60; mins += B.slotMinutes) {
    const t = new Date(Date.UTC(y, m, d, 0, mins) - B.utcOffsetMinutes * 60000);
    if (t.getTime() > Date.now() + B.minNoticeHours * 3600e3) out.push(t);
  }
  return out;
};
const isAvail = (y: number, m: number, d: number) =>
  B.days.includes(new Date(Date.UTC(y, m, d)).getUTCDay()) && (Date.UTC(y, m, d) - Date.now()) / 864e5 <= B.maxDaysAhead && slotsFor(y, m, d).length > 0;
const firstAvail = () => {
  for (let i = 0; i <= B.maxDaysAhead; i++) { const t = new Date(Date.now() + i * 864e5); const r = { y: t.getFullYear(), m: t.getMonth(), d: t.getDate() }; if (isAvail(r.y, r.m, r.d)) return r; }
  return null;
};
const ord = (n: number) => n + (["th", "st", "nd", "rd"][(n % 100 >> 3) ^ 1 && n % 10 < 4 ? n % 10 : 0]);

export function nextSlot() {
  const r = firstAvail();
  return r ? slotsFor(r.y, r.m, r.d)[0] ?? null : null;
}

function Modal({ onClose }: { onClose: () => void }) {
  const init = firstAvail();
  const now = new Date();
  const [view, setView] = useState({ y: init?.y ?? now.getFullYear(), m: init?.m ?? now.getMonth() });
  const [day, setDay] = useState<{ y: number; m: number; d: number } | null>(init);
  const [slot, setSlot] = useState<Date | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [h24, setH24] = useState(false);
  const [kind, setKind] = useState<"online" | "person">("online");
  const [state, submit] = useForm(SITE.formspreeId);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const tf = new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit", hour12: !h24 });
  const df = new Intl.DateTimeFormat([], { weekday: "long", month: "long", day: "numeric" });
  const npt = new Intl.DateTimeFormat("en-GB", { timeZone: B.timeZone, dateStyle: "full", timeStyle: "short" });
  const first = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
  const dim = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];
  const atStart = view.y === now.getFullYear() && view.m === now.getMonth();
  const step = state.succeeded ? "done" : confirm && slot ? "form" : "pick";
  const input = "w-full rounded-md border border-neutral-500/40 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-[var(--accent)]";
  const dayLabel = day ? `${new Date(Date.UTC(day.y, day.m, day.d, 12)).toLocaleDateString([], { weekday: "short", timeZone: "UTC" })} ${ord(day.d)}` : "";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/70 p-4">
      <motion.div role="dialog" aria-modal="true" aria-label="Book a 30 minute intro" onClick={(e) => e.stopPropagation()}
        initial={{ y: 30, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3 }}
        className="note relative w-full max-w-4xl overflow-hidden rounded-2xl">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full hover:bg-neutral-500/20"><X size={16} /></button>
        {B.externalUrl ? <iframe src={B.externalUrl} title="Book a call" className="h-[640px] w-full" /> : (
          <div className="grid md:grid-cols-[240px_1fr]">
            <div className="border-b border-neutral-500/20 p-6 md:border-b-0 md:border-r">
              <img src="/profile.svg" alt="" className="h-8 w-8 rounded-full object-cover" />
              <p className="mt-3 text-sm text-white/55">Prafulla Shrestha</p>
              <h2 className="mt-1 text-xl font-semibold leading-snug text-white">Intro Call</h2>
              <p className="mt-3 text-sm leading-6 text-white/60">Let's chat about your project, your team and how I can help. Looking forward to meeting you!</p>
              <div className="mt-6 space-y-3 text-sm text-white/70">
                <p className="flex items-center gap-2"><Clock size={15} /> {B.slotMinutes}m</p>
                <p className="flex items-center gap-2">{kind === "online" ? <><Video size={15} /> Google Meet (link sent by email)</> : <><MapPin size={15} /> In person</>}</p>
                <p className="flex items-center gap-2"><Globe size={15} /> {tz}</p>
              </div>
              {slot && <p className="mt-6 text-sm font-medium text-white">{df.format(slot)}<br />{tf.format(slot)}</p>}
            </div>
            <div className="min-h-[440px] p-6">
              {step === "pick" && (
                <div className="grid gap-6 md:grid-cols-[1fr_190px]">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-base"><span className="font-semibold text-white">{new Date(Date.UTC(view.y, view.m, 1)).toLocaleDateString([], { month: "long", timeZone: "UTC" })}</span> <span className="text-white/50">{view.y}</span></p>
                      <span className="mr-8 flex gap-1">
                        <button disabled={atStart} aria-label="Previous month" onClick={() => setView(({ y, m }) => (m === 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }))} className="grid h-8 w-8 place-items-center rounded-md hover:bg-neutral-500/20 disabled:opacity-30"><ChevronLeft size={16} /></button>
                        <button aria-label="Next month" onClick={() => setView(({ y, m }) => (m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }))} className="grid h-8 w-8 place-items-center rounded-md hover:bg-neutral-500/20"><ChevronRight size={16} /></button>
                      </span>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5 text-center">
                      {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((c) => <span key={c} className="pb-2 text-[11px] font-semibold tracking-wider text-white/70">{c}</span>)}
                      {cells.map((d, i) => {
                        if (!d) return <span key={i} />;
                        const ok = isAvail(view.y, view.m, d);
                        const sel = !!day && day.y === view.y && day.m === view.m && day.d === d;
                        return (
                          <button key={i} disabled={!ok} onClick={() => { setDay({ y: view.y, m: view.m, d }); setSlot(null); }}
                            className={`aspect-square rounded-full text-sm transition ${sel ? "sel-day font-semibold" : ok ? "bg-neutral-500/15 font-semibold text-white hover:bg-neutral-500/30" : "text-white/35"}`}>{d}</button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{dayLabel}</p>
                      <span className="flex rounded-md bg-neutral-500/15 p-0.5 text-xs">
                        {[false, true].map((v) => <button key={String(v)} onClick={() => setH24(v)} className={`rounded px-2 py-1 ${h24 === v ? "sel-day" : "text-white/60"}`}>{v ? "24h" : "12h"}</button>)}
                      </span>
                    </div>
                    <div className="grid max-h-[340px] grid-cols-2 content-start gap-2 overflow-y-auto pr-1">
                      {!day ? <p className="text-sm text-white/45">No days available.</p> : slotsFor(day.y, day.m, day.d).map((t) =>
                        slot?.getTime() === t.getTime() ? (
                          <div key={+t} className="col-span-2 flex gap-2"><span className="sel-day flex-1 rounded-full py-2.5 text-center text-sm font-medium">{tf.format(t)}</span><button onClick={() => setConfirm(true)} className="btn-solid rounded-full px-4 text-sm font-medium">Next</button></div>
                        ) : (
                          <button key={+t} onClick={() => setSlot(t)} className="rounded-full border border-neutral-500/40 py-2.5 text-center text-sm font-medium text-white transition hover:border-[var(--accent)]">{tf.format(t)}</button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
              {step === "form" && slot && (
                <form className="mx-auto max-w-md space-y-4 pt-4" onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  fd.set("subject", `30 min intro request (${kind === "online" ? "Online" : "In person"})`);
                  fd.set("meeting_type", kind === "online" ? "Online (Google Meet)" : "In person");
                  fd.set("requested_slot_nepal_time", npt.format(slot));
                  fd.set("requested_slot_visitor_time", `${df.format(slot)} ${tf.format(slot)} (${tz})`);
                  fd.set("requested_slot_utc", slot.toISOString());
                  submit(fd);
                }}>
                  <button type="button" onClick={() => setConfirm(false)} className="text-xs text-white/55 hover:text-white">← Back</button>
                  <h3 className="text-lg font-semibold text-white">Your details</h3>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-neutral-500/15 p-1 text-sm">
                    {([["online", "Online · Google Meet"], ["person", "In person"]] as const).map(([k, l]) => (
                      <button type="button" key={k} onClick={() => setKind(k)} className={`rounded-md py-2 transition ${kind === k ? "sel-day font-medium" : "text-white/60"}`}>{l}</button>
                    ))}
                  </div>
                  <input name="name" required placeholder="Name" className={input} />
                  <input name="email" type="email" required placeholder="Email" className={input} />
                  {kind === "person" ? <input name="location" required placeholder="Where would you like to meet?" className={input} /> : <p className="text-xs text-white/50">I'll email you a Google Meet link when I confirm.</p>}
                  <textarea name="message" rows={4} placeholder="What would you like to talk about?" className={input} />
                  <button disabled={state.submitting} className="btn-solid w-full rounded-md py-2.5 text-sm font-medium disabled:opacity-50">{state.submitting ? "Sending…" : "Request this time"}</button>
                  {state.errors && <p className="text-xs text-red-400">Couldn't send. Please try again.</p>}
                </form>
              )}
              {step === "done" && slot && (
                <div className="grid min-h-[380px] place-items-center text-center">
                  <div>
                    <span className="btn-solid mx-auto grid h-12 w-12 place-items-center rounded-full"><Check size={22} /></span>
                    <h3 className="mt-4 text-lg font-semibold text-white">Request sent</h3>
                    <p className="mt-2 text-sm text-white/60">{df.format(slot)} at {tf.format(slot)}.<br />{kind === "online" ? "I'll confirm by email and send your Google Meet link." : "I'll confirm by email and we'll settle the place."}</p>
                    <button onClick={onClose} className="mt-6 rounded-full border border-neutral-500/50 px-5 py-2 text-sm hover:bg-neutral-500/15">Close</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!show) return;
    const l = (window as any).__lenis; l?.stop(); document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    window.addEventListener("keydown", esc);
    return () => { l?.start(); document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [show]);
  return (
    <Ctx.Provider value={{ open: () => setShow(true) }}>
      {children}
      {mounted && createPortal(<AnimatePresence>{show && <Modal key="booking" onClose={() => setShow(false)} />}</AnimatePresence>, document.body)}
    </Ctx.Provider>
  );
}
