"use client";
import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, FileText, Minus, Square, X } from "lucide-react";

const STEPS = [
  { k: "THEN", title: "Web developer", text: "Dashboards, APIs and business platforms with Laravel and Node.js." },
  { k: "NOW", title: "AI products", text: "Building AI agents and LLM-powered automation that teams use every day." },
  { k: "THE FUTURE", title: "Autonomous systems", text: "AI that runs real work on its own, reliably and transparently.", future: true },
];

function Words({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: delay + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{w}</motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export default function Intro() {
  const [min, setMin] = useState(false);
  const [max, setMax] = useState(false);
  const [closed, setClosed] = useState(false);
  const btn = "grid h-10 w-11 place-items-center hover:bg-neutral-500/20";

  return (
    <div style={{ marginInline: max && !closed ? "-8vw" : 0 }} className="transition-[margin] duration-500">
      <AnimatePresence mode="wait">
        {!closed ? (
          <motion.div key="win" style={{ transformOrigin: "50% 100%" }}
            initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.8 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className={`note mx-auto overflow-hidden rounded-xl transition-[max-width] duration-500 ${max ? "max-w-[96rem]" : "max-w-5xl"}`}>
            <div onDoubleClick={() => setMax(!max)} className="flex h-10 items-center justify-between border-b border-neutral-500/20 pl-4 text-xs text-white/60">
              <span className="flex items-center gap-2"><FileText size={14} /> Introduction</span>
              <span className="flex">
                <button aria-label={min ? "Restore" : "Minimize"} onClick={() => setMin(!min)} className={btn}><Minus size={14} /></button>
                <button aria-label={max ? "Restore size" : "Maximize"} onClick={() => { setMax(!max); setMin(false); }} className={btn}>{max ? <Copy size={12} /> : <Square size={11} />}</button>
                <button aria-label="Close" onClick={() => setClosed(true)} className="grid h-10 w-11 place-items-center hover:bg-red-600 hover:text-white"><X size={14} /></button>
              </span>
            </div>
            <AnimatePresence initial={false}>
              {!min && (
                <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                  <div className={max ? "p-10 md:p-16" : "p-8 md:p-12"}>
                    <div className="flex items-center gap-5">
                      <motion.img initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 14 }}
                        src="/profile.svg" alt="Prafulla Shrestha" className="h-16 w-16 rounded-full border border-neutral-500/40 object-cover" />
                      <div>
                        <h2 className={`font-bold text-white ${max ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}><Words text="Hi, I'm Prafulla." delay={0.1} /></h2>
                        <p className="text-sm text-white/55">Full-stack developer building AI products</p>
                      </div>
                    </div>
                    <div className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
                      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }}
                        className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-neutral-500/45 md:block" />
                      <motion.span aria-hidden animate={{ left: ["0%", "100%"] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", repeatDelay: 1 }}
                        className="absolute top-[3px] hidden h-2 w-2 -translate-x-1/2 rounded-full bg-neutral-500 shadow-[0_0_14px_3px_rgba(150,150,150,.6)] md:block" />
                      {STEPS.map((s, i) => (
                        <div key={s.k}>
                          <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.5, type: "spring", stiffness: 300, damping: 15 }}
                            className={`relative block h-3.5 w-3.5 rounded-full border-2 border-neutral-500 ${s.future ? "animate-pulse bg-transparent" : "bg-neutral-500"}`} />
                          <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-white/50">{s.k}</p>
                          <h3 className={`mt-2 font-semibold text-white ${max ? "text-2xl" : "text-xl"}`}><Words text={s.title} delay={0.5 + i * 0.4} /></h3>
                          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.4, duration: 0.6 }}
                            className={`mt-3 leading-7 text-white/60 ${max ? "text-base" : "text-sm"}`}>{s.text}</motion.p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.button key="chip" onClick={() => setClosed(false)} aria-label="Reopen Introduction"
            initial={{ opacity: 0, y: -20, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
            whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="note mx-auto flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium text-white">
            <FileText size={16} /> Introduction <span className="text-white/45">· click to reopen</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
