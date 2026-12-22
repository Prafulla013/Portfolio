"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Download } from "lucide-react";
import Logo from "@/components/sections/Logo";
import { scrollToId } from "@/lib/scroll";
import { useBooking } from "./Booking";
import { useUI } from "./UI";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export default function Hero() {
  const { open } = useBooking();
  const dark = useUI().theme === "dark";
  const [cv, setCv] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    fetch("/cv.pdf", { method: "HEAD" }).then((r) => setCv(r.ok && (r.headers.get("content-type") || "").includes("pdf"))).catch(() => {});
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const base = "pointer-events-auto inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:-translate-y-0.5";
  const ghost = `${base} border border-neutral-500/50 hover:bg-neutral-500/15`;
  const bg = dark
    ? "radial-gradient(ellipse 70% 60% at 85% 8%, rgba(242,166,90,.38), transparent 65%), radial-gradient(ellipse 60% 50% at 10% 90%, rgba(242,166,90,.08), transparent 70%), #0a0908"
    : "radial-gradient(ellipse 70% 60% at 85% 8%, rgba(180,83,42,.22), transparent 65%), linear-gradient(#fbf7ee, #efe5d2)";
  return (
    <section ref={ref} id="top" className="relative min-h-screen overflow-hidden" style={{ background: bg }}>
      <Scene3D />
      <div className="pointer-events-none relative z-10 px-6 pt-5"><Logo /></div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]" style={{ background: dark ? "linear-gradient(90deg, rgba(10,9,8,.82) 0%, rgba(10,9,8,.55) 38%, transparent 66%)" : "linear-gradient(90deg, rgba(251,247,238,.88) 0%, rgba(251,247,238,.6) 38%, transparent 66%)" }} />
      <motion.div style={{ y, opacity }} className="pointer-events-none absolute inset-y-0 left-0 z-10 flex max-w-[44rem] items-center px-6 pb-16 pt-20 md:px-12">
        <div>
          <p className="mb-5 text-sm font-medium tracking-[0.2em] text-white">FULL-STACK DEVELOPER · AI PRODUCTS</p>
          <h1 className="text-[clamp(2.4rem,5.4vw,5rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Code that ships.<br />Systems that think.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white opacity-85">I'm Prafulla Shrestha. I design and build platforms, APIs and AI agents, from the first sketch to the last deploy.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={open} className={`${base} btn-solid`}><CalendarDays size={15} /> Book a 30 min intro</button>
            <button onClick={() => scrollToId("projects")} className={ghost}>View work</button>
            {cv && <a href="/cv.pdf" download className={ghost}><Download size={15} /> CV</a>}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
