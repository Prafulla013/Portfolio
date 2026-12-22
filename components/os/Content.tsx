"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { JOBS, PROJECTS } from "@/lib/data";
import { SITE } from "@/lib/config";
import { useBooking, nextSlot } from "./Booking";
import Intro from "./Intro";
import TechStack from "./TechStack";
import ContactForm from "@/components/sections/ContactForm";

function Section({ id, n, title, right, children }: { id: string; n: string; title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="scroll-mt-24 py-16">
      <div className="mb-10 flex items-end justify-between gap-4 border-b border-neutral-500/25 pb-4">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: "var(--accent)" }}>{n} / {title.toUpperCase()}</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-white">{title}</h2>
        </div>
        {right}
      </div>
      {children}
    </motion.section>
  );
}

const link = "inline-flex items-center gap-1 text-sm font-medium transition hover:gap-2";

export default function Content() {
  const { open } = useBooking();
  const [next, setNext] = useState("");
  useEffect(() => {
    const t = nextSlot();
    if (t) setNext(new Intl.DateTimeFormat([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(t));
  }, []);
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-16 xl:pl-40">
      <Section id="about" n="01" title="About"><Intro /></Section>

      <Section id="projects" n="02" title="Projects">
        <ol className="divide-y divide-neutral-500/25 border-b border-neutral-500/25">
          {PROJECTS.map((p, i) => (
            <motion.li key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="group grid items-center gap-6 py-8 transition-colors hover:bg-neutral-500/[0.06] md:grid-cols-[3rem_340px_1fr_auto] md:px-3">
              <span className="font-mono text-sm text-white/40">{String(i + 1).padStart(2, "0")}</span>
              <div className="overflow-hidden rounded-xl border border-neutral-500/25 bg-neutral-500/10">
                <img src={p.image} alt={p.title} loading="lazy" className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                  <span className="chip-green rounded-full px-3 py-0.5 text-xs">{p.category}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/60">{p.desc}</p>
                <p className="mt-3 font-mono text-xs text-white/45">{p.tags.join(" · ")}</p>
              </div>
              <div className="flex gap-5 md:flex-col md:gap-2" style={{ color: "var(--accent)" }}>
                <a href={p.repo} target="_blank" rel="noreferrer" className={link}>Code <ArrowUpRight size={14} /></a>
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className={link}>Live demo <ArrowUpRight size={14} /></a>}
              </div>
            </motion.li>
          ))}
        </ol>
      </Section>

      <Section id="experience" n="03" title="Experience">
        <div className="space-y-16">
          {JOBS.map((j) => (
            <article key={j.tab} className="grid gap-6 md:grid-cols-[210px_1fr]">
              <div className="md:sticky md:top-24 md:self-start">
                <p className="font-mono text-sm" style={{ color: "var(--accent)" }}>{j.duration}</p>
                <p className="mt-2 text-lg font-semibold text-white">{j.client}</p>
                <p className="text-sm text-white/50">{j.label}</p>
              </div>
              <div className="border-l border-neutral-500/30 pl-6 md:pl-10">
                <h3 className="text-xl font-semibold text-white">{j.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {j.points.map((pt, k) => (
                    <motion.li key={pt} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} className="flex gap-3 text-sm leading-6 text-white/70">
                      <span className="shrink-0 font-mono" style={{ color: "var(--accent)" }}>→</span>{pt}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" n="04" title="Skills"><TechStack /></Section>

      <section id="contact" className="scroll-mt-24 py-20">
        <div className="mb-10 border-b border-neutral-500/25 pb-4">
          <p className="font-mono text-xs tracking-widest" style={{ color: "var(--accent)" }}>05 / CONTACT</p>
        </div>
        <div className="grid items-start gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">Got an idea?<br /><span style={{ color: "var(--accent)" }}>Let's build it.</span></h2>
            <a href={`mailto:${SITE.email}`} className="group mt-8 inline-flex items-center gap-3 text-xl text-white">
              <span className="border-b border-current pb-1">{SITE.email}</span>
              <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" size={22} />
            </a>
            <p className="mt-6 flex gap-6 text-sm" style={{ color: "var(--accent)" }}>
              <a href={SITE.socials.linkedin} className={link}>LinkedIn <ArrowUpRight size={14} /></a>
              <a href={SITE.socials.github} className={link}>GitHub <ArrowUpRight size={14} /></a>
            </p>
          </div>
          <button onClick={open} className="note group rounded-2xl p-7 text-left transition hover:-translate-y-1">
            <p className="font-mono text-xs tracking-widest" style={{ color: "var(--accent)" }}>30 MIN INTRO</p>
            <p className="mt-3 text-2xl font-semibold text-white">Book a call</p>
            {next && <><p className="mt-5 text-xs text-white/45">NEXT AVAILABLE</p><p className="text-lg text-white">{next}</p></>}
            <span className="btn-solid mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium">Pick a time <ArrowUpRight size={15} /></span>
          </button>
        </div>
        <div className="mx-auto mt-16 max-w-xl"><ContactForm /></div>
        <p className="mt-16 text-center text-xs text-white/40">© {new Date().getFullYear()} Prafulla Shrestha</p>
      </section>
    </div>
  );
}
