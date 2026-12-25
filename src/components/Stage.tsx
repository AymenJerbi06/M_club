"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { calm } from "@/lib/motion";

/**
 * The stage manager. Each scene (data-stage) plays its entrance when the visitor reaches it, not before.
 * It also answers every tap on a link at once: a tape runs along the top until the next page is there, then two tapes sweep over it.
 */
export default function Stage() {
  const path = usePathname(), was = useRef(path), sweep = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (window as unknown as { mclubStage?: boolean }).mclubStage = true;
    const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    const scan = (r: ParentNode) => r.querySelectorAll("[data-stage]:not([data-in])").forEach((x) => io.observe(x)); scan(document);
    const mo = new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement) { if (n.matches("[data-stage]:not([data-in])")) io.observe(n); scan(n); } }))), main = document.getElementById("main"); if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
  useEffect(() => {
    const root = document.documentElement; root.classList.remove("going"); if (was.current === path) return; was.current = path;
    const el = sweep.current; if (!el || calm()) return; el.classList.remove("run"); void el.offsetWidth; el.classList.add("run"); const id = setTimeout(() => el.classList.remove("run"), 700); return () => clearTimeout(id);
  }, [path]);
  useEffect(() => {
    const on = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest?.("a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.origin !== location.origin || a.pathname === location.pathname || a.dataset.pass !== undefined) return; document.documentElement.classList.add("going"); setTimeout(() => document.documentElement.classList.remove("going"), 8000); };
    const touch = () => {}; // lets Safari show the pressed state under a finger
    addEventListener("click", on); document.addEventListener("touchstart", touch, { passive: true }); const back = () => document.documentElement.classList.remove("going"); addEventListener("pageshow", back);
    return () => { removeEventListener("click", on); document.removeEventListener("touchstart", touch); removeEventListener("pageshow", back); };
  }, []);
  return <div className="sweep" ref={sweep} aria-hidden="true"><i /><i /></div>;
}
