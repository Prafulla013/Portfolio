"use client";
import { motion } from "framer-motion";
import { Moon, Sun, VolumeX } from "lucide-react";
import { useUI } from "./UI";

function Equalizer() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden>
      {[0, 0.15, 0.3].map((d) => (
        <motion.span key={d} className="w-[3px] rounded-full bg-current" animate={{ height: [4, 14, 6, 12, 4] }} transition={{ repeat: Infinity, duration: 1.1, delay: d, ease: "easeInOut" }} />
      ))}
    </span>
  );
}

export default function Controls() {
  const { sound, toggleSound, theme, toggleTheme } = useUI();
  const b = "mica grid h-10 w-10 place-items-center rounded-full transition hover:scale-105";
  return (
    <div className="fixed right-4 top-4 z-[90] flex gap-2">
      <button onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Mute sound" : "Turn sound on"} title={sound ? "Sound on" : "Sound off"} className={b}>
        {sound ? <Equalizer /> : <VolumeX size={17} />}
      </button>
      <button onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title="Theme" className={b}>
        <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</motion.span>
      </button>
    </div>
  );
}
