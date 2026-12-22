"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { scrollToId } from "@/lib/scroll";
import { useUI } from "./UI";
import { useActive } from "./useActive";

const CHAPTERS: Record<string, string> = { top: "WELCOME", about: "ABOUT", projects: "PROJECTS", experience: "EXPERIENCE", skills: "SKILLS", contact: "CONTACT" };
const ITEMS: [string, string][] = [["top", "Top"], ["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

export default function Chrome() {
  const { scrollY, scrollYProgress } = useScroll();
  const { tick } = useUI();
  const [show, setShow] = useState(false);
  const active = useActive();
  const first = useRef(true);
  useMotionValueEvent(scrollY, "change", (y) => {
    setShow(y > window.innerHeight * 0.5);
  });
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const i = ITEMS.findIndex(([id]) => id === active); if (i >= 0) tick(i);
  }, [active]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    (window as any).__lenis = l;
    let id = requestAnimationFrame(function raf(t) { l.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); delete (window as any).__lenis; l.destroy(); };
  }, []);
  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left bg-[var(--accent)]" />
      <div className="pointer-events-none fixed bottom-[72px] left-4 z-40 flex items-stretch overflow-hidden rounded-md text-white" style={{ background: "rgba(14,12,10,.82)", color: "#f4efe6" }}>
        <span className="grid w-11 place-items-center font-mono text-sm font-bold" style={{ background: "var(--accent)", color: "var(--accent-fg)" }}>{String(Math.max(0, ITEMS.findIndex(([id]) => id === active))).padStart(2, "0")}</span>
        <span className="px-3 py-1.5"><span className="block font-mono text-[9px] tracking-[0.25em] opacity-60">CHAPTER</span><span className="block font-mono text-xs font-bold tracking-[0.15em]">{CHAPTERS[active] || ""}</span></span>
      </div>
      <AnimatePresence>
        {show && (
          <motion.nav initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} aria-label="Sections" className="mica fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 rounded-2xl p-1.5 xl:block">
            <ul className="flex flex-col gap-0.5">
              {ITEMS.map(([id, label], i) => {
                const on = active === id;
                return (
                  <li key={id}>
                    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id); }} className={`group flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition ${on ? "bg-neutral-500/15" : "hover:bg-neutral-500/10"}`} style={on ? { color: "var(--accent)" } : undefined}>
                      <span className="font-mono tabular-nums">{String(i).padStart(2, "0")}</span>
                      <span className={`overflow-hidden whitespace-nowrap font-medium transition-all duration-300 ${on ? "max-w-[110px] opacity-100" : "max-w-0 opacity-0 group-hover:max-w-[110px] group-hover:opacity-100"}`}>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
