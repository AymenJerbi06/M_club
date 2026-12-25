"use client";
import { useEffect, useRef } from "react";

/**
 * The opening, once per visit: two tapes cross the dark, the club's badge is stamped on them, they snap,
 * and the badge flies to its place on the page (the middle of the plate on the home page, the header elsewhere).
 */
export default function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement, el = ref.current; if (!el || !root.classList.contains("opening")) return;
    const away = () => {
      try { sessionStorage.mclub_in = "1"; } catch {}
      const badge = el.querySelector<HTMLElement>(".cu-badge")!, home = document.querySelector<HTMLElement>("[data-hub]") ?? document.querySelector<HTMLElement>(".brand .disc");
      if (home) { const a = badge.getBoundingClientRect(), b = home.getBoundingClientRect(); badge.style.setProperty("--x", `${b.left + b.width / 2 - a.left - a.width / 2}px`); badge.style.setProperty("--y", `${b.top + b.height / 2 - a.top - a.height / 2}px`); badge.style.setProperty("--s", `${b.width / a.width}`); }
      el.classList.add("leave");
      setTimeout(() => { root.classList.remove("opening"); dispatchEvent(new Event("mclub:open")); }, 790);
    };
    // the stamp lands 0.62 s after the first picture; it is then held for a short beat
    const born = (el.getAnimations({ subtree: true })[0]?.currentTime as number | null) ?? 0, id = setTimeout(away, Math.max(60, 1080 - born));
    const skip = () => { clearTimeout(id); away(); }; el.addEventListener("pointerdown", skip, { once: true });
    return () => { clearTimeout(id); el.removeEventListener("pointerdown", skip); };
  }, []);
  const words = "SALLE   PISCINE   HAMMAM   COURS   ENFANTS   SPORTS   ".repeat(4);
  return (
    <div className="cu" ref={ref} aria-hidden="true">
      <i className="cu-a" /><i className="cu-b" />
      <div className="cu-tape w"><span><b>{words}</b></span><span><b>{words}</b></span></div>
      <div className="cu-tape y"><span><b>{words}</b></span><span><b>{words}</b></span></div>
      <div className="cu-badge disc"><img src="/shield.svg" alt="" /></div>
    </div>
  );
}
