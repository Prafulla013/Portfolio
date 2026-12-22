"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
type Ctx = {
  theme: Theme; sound: boolean; menu: boolean;
  setMenu: (b: boolean) => void; toggleSound: () => void;
  toggleTheme: (e: React.MouseEvent) => void; tick: (i?: number) => void;
};
const UI = createContext<Ctx>(null!);
export const useUI = () => useContext(UI);
const SCALE = [0, 2, 4, 7, 9, 12];

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [sound, setSound] = useState(true);
  const [menu, setMenu] = useState(false);
  const ctx = useRef<AudioContext | null>(null);

  useEffect(() => {
    const t = (localStorage.getItem("theme") as Theme) || "dark";
    setTheme(t); document.documentElement.dataset.theme = t;
    setSound(localStorage.getItem("sound") !== "off");
  }, []);

  const beep = useCallback((freq: number, dur = 0.14, vol = 0.05, type: OscillatorType = "sine", slide = 0) => {
    try {
      const a = (ctx.current ??= new AudioContext());
      if (a.state === "suspended") a.resume();
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch {}
  }, []);

  const tick = useCallback((i = 0) => { if (sound) beep(392 * 2 ** (SCALE[i % SCALE.length] / 12)); }, [sound, beep]);

  useEffect(() => {
    if (!sound) return;
    let last: Element | null = null, lt = 0;
    const sel = "a,button,summary,[role=tab],[data-sfx]";
    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const t = (e.target as Element).closest?.(sel);
      if (!t || (t === last && performance.now() - lt < 400)) return;
      last = t; lt = performance.now();
      beep(392 * 2 ** (SCALE[Math.min(5, Math.floor((e.clientX / window.innerWidth) * 6))] / 12), 0.1, 0.035);
    };
    const down = (e: PointerEvent) => { if ((e.target as Element).closest?.(sel)) beep(220, 0.12, 0.06, "triangle", 0.6); };
    document.addEventListener("pointerover", over); document.addEventListener("pointerdown", down);
    return () => { document.removeEventListener("pointerover", over); document.removeEventListener("pointerdown", down); };
  }, [sound, beep]);

  const toggleSound = () => { const n = !sound; setSound(n); localStorage.setItem("sound", n ? "on" : "off"); if (n) beep(523, 0.2, 0.06); };

  const toggleTheme = (e: React.MouseEvent) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => { setTheme(next); document.documentElement.dataset.theme = next; localStorage.setItem("theme", next); };
    if (sound) beep(next === "light" ? 440 : 330, 0.35, 0.05, "sine", next === "light" ? 1.6 : 0.6);
    const d = document as any;
    if (!d.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const x = e.clientX, y = e.clientY;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    d.startViewTransition(() => flushSync(apply)).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 1000, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" }));
  };

  return <UI.Provider value={{ theme, sound, menu, setMenu, toggleSound, toggleTheme, tick }}>{children}</UI.Provider>;
}
