"use client";
import { useUI } from "./UI";

const grain = (rgb: string, a: string) =>
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 ${a} 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const LIGHT = `radial-gradient(520px 520px at 8% 18%, rgba(254,215,170,.55), transparent 70%), radial-gradient(480px 480px at 94% 52%, rgba(254,205,211,.45), transparent 70%), ${grain(".35", ".09")}`;
const DARK = `radial-gradient(520px 520px at 6% 12%, rgba(249,115,22,.07), transparent 70%), radial-gradient(500px 500px at 96% 55%, rgba(251,191,36,.06), transparent 70%), ${grain("1", ".05")}`;

export default function Backdrop() {
  const light = useUI().theme === "light";
  return <div aria-hidden className="fixed inset-0 -z-20" style={{ backgroundColor: light ? "#f4efe6" : "#100e0c", backgroundImage: light ? LIGHT : DARK }} />;
}
