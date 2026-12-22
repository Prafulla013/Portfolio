const lenis = () => (typeof window !== "undefined" ? (window as any).__lenis : null);
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY;
  const l = lenis();
  try { l ? l.scrollTo(y, { duration: 1.3 }) : window.scrollTo({ top: y, behavior: "smooth" }); } catch { window.scrollTo({ top: y }); }
}
export function toTop() {
  const l = lenis();
  l ? l.scrollTo(0, { duration: 1.3 }) : window.scrollTo({ top: 0, behavior: "smooth" });
}
