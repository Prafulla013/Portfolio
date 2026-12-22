"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  siPython, siJavascript, siTypescript, siPhp, siLaravel, siNodedotjs, siExpress, siFastapi, siDjango,
  siReact, siNextdotjs, siMysql, siPostgresql, siRedis, siMongodb,
  siGit, siDocker, siGithubactions, siPostman, siGithubcopilot,
  siPytorch, siTensorflow, siLangchain, siHuggingface, siApachespark, siPandas, siNumpy, siApacheairflow,
} from "simple-icons";
import { useUI } from "./UI";

type Icon = { title: string; path?: string; hex?: string; mono?: string };
const GROUPS: [string, Icon[]][] = [
  ["Languages", [siPython, siJavascript, siTypescript, siPhp]],
  ["Backend", [siLaravel, siNodedotjs, { ...siExpress, title: "Express.js" }, siFastapi, siDjango]],
  ["Frontend", [siReact, siNextdotjs]],
  ["Databases", [siMysql, siPostgresql, siRedis, siMongodb]],
  ["DevOps & Tools", [siGit, siDocker, siGithubactions, siPostman, { title: "Jira", mono: "Ji" }, siGithubcopilot]],
  ["AI / LLM", [siPytorch, siTensorflow, siLangchain, { title: "AutoGen", mono: "AG" }, siHuggingface]],
  ["Data", [{ ...siApachespark, title: "PySpark" }, siPandas, siNumpy, { title: "Matplotlib", mono: "Mp" }, { ...siApacheairflow, title: "Airflow" }]],
];
const lum = (h: string) => { const n = parseInt(h, 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };

export default function TechStack() {
  const dark = useUI().theme === "dark";
  const [tab, setTab] = useState(0);
  const all = GROUPS.flatMap((g) => g[1]);
  const Glyph = ({ ic, size = 36, plain = false }: { ic: Icon; size?: number; plain?: boolean }) => {
    const c = !plain && ic.hex && !(dark ? lum(ic.hex) < 0.28 : lum(ic.hex) > 0.85) ? `#${ic.hex}` : undefined;
    return ic.path
      ? <svg viewBox="0 0 24 24" className="fill-current" style={{ width: size, height: size, color: c }}><path d={ic.path} /></svg>
      : <span className="grid place-items-center rounded-full border-2 border-current font-bold" style={{ width: size, height: size, fontSize: size / 3 }}>{ic.mono}</span>;
  };
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-[210px_1fr]">
        <ul role="tablist" className="flex gap-2 overflow-x-auto md:flex-col md:gap-1">
          {GROUPS.map(([label, items], i) => (
            <li key={label}>
              <button role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
                className={`flex w-full items-center justify-between gap-4 whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm transition ${tab === i ? "bg-neutral-500/15 font-semibold text-white" : "text-white/55 hover:text-white"}`}>
                <span>{label}</span><span className="font-mono text-xs opacity-60">{items.length}</span>
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence mode="wait">
          <motion.ul key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {GROUPS[tab][1].map((ic, k) => (
              <motion.li key={ic.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: k * 0.05 }} whileHover={{ y: -5 }} className="note flex flex-col items-center gap-3 rounded-xl px-3 py-6 text-center">
                <Glyph ic={ic} /><span className="text-sm text-white/80">{ic.title}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
      <div className="marquee mt-12 overflow-hidden" aria-hidden>
        <div className="marquee-track flex w-max gap-10 text-white/35">
          {[...all, ...all].map((ic, i) => <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm"><Glyph ic={ic} size={18} plain />{ic.title}</span>)}
        </div>
      </div>
    </div>
  );
}
