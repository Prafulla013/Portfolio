"use client";
import { useEffect, useState } from "react";
import { Briefcase, FolderGit2, Orbit, FileText, Mail, Wifi, Volume2, Battery, Github, Linkedin } from "lucide-react";
import { scrollToId, toTop } from "@/lib/scroll";
import { SITE } from "@/lib/config";
import Hero from "./Hero";
import { useActive } from "./useActive";

const NAV = [
  { id: "about", label: "About", Icon: FileText },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Orbit },
  { id: "contact", label: "Contact", Icon: Mail },
];
const SOCIALS = [
  { Icon: Github, href: SITE.socials.github, label: "GitHub" },
  { Icon: Linkedin, href: SITE.socials.linkedin, label: "LinkedIn" },
  { Icon: Mail, href: `mailto:${SITE.email}`, label: "Email" },
];

function useNow() {
  const [n, setN] = useState<Date | null>(null);
  useEffect(() => {
    setN(new Date());
    const i = setInterval(() => setN(new Date()), 30000);
    return () => clearInterval(i);
  }, []);
  return n;
}

export default function Desktop() {
  const now = useNow();
  const active = useActive();
  const time = now?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) ?? "";
  const icon = "relative grid h-10 w-10 place-items-center rounded-md hover:bg-neutral-500/15";
  return (
    <>
      <Hero />
      <nav aria-label="Taskbar" className="mica fixed inset-x-0 bottom-0 z-50 grid h-14 grid-cols-[1fr_auto_1fr] items-center border-x-0 border-b-0 px-3">
        <span />
        <div className="flex items-center gap-1">
          <button aria-label="Start" title="Top" onClick={() => toTop()} className={icon}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><rect width="8" height="8" /><rect x="10" width="8" height="8" /><rect y="10" width="8" height="8" /><rect x="10" y="10" width="8" height="8" /></svg>
            {active === "top" && <span className="absolute bottom-0.5 h-0.5 w-4 rounded" style={{ background: "var(--accent)" }} />}
          </button>
          {NAV.map(({ id, label, Icon }) => (
            <button key={id} aria-label={label} title={label} onClick={() => scrollToId(id)} className={icon}>
              <Icon size={19} strokeWidth={1.5} />
              {active === id && <span className="absolute bottom-0.5 h-0.5 w-4 rounded" style={{ background: "var(--accent)" }} />}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-neutral-500/30 sm:block" />
          {SOCIALS.map(({ Icon, href, label }) => (
            <a key={label} href={href} aria-label={label} title={label} className={`${icon} hidden transition hover:-translate-y-0.5 sm:grid`}><Icon size={19} strokeWidth={1.5} /></a>
          ))}
        </div>
        <div className="flex items-center justify-end gap-3 text-xs text-white/80">
          <span className="hidden items-center gap-2 md:flex"><Wifi size={14} /><Volume2 size={14} /><Battery size={14} /></span>
          <span className="text-right leading-tight tabular-nums">{time}<br />{now?.toLocaleDateString()}</span>
        </div>
      </nav>
    </>
  );
}
