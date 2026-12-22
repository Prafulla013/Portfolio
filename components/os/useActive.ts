import { useEffect, useState } from "react";

export const SECTION_IDS = ["top", "about", "projects", "experience", "skills", "contact"];

export function useActive() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const cur = [...SECTION_IDS].reverse().find((id) => seen.get(id));
        if (cur) setActive(cur);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}
