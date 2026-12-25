"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Lang } from "@/content/lang";
import { href } from "@/lib/href";
import { burst } from "@/lib/motion";
import { usePosters } from "@/lib/posters";
import { bend, makePlate, type PlateGL } from "./plate-gl";
import Icon, { Arrow } from "./Icon";

type Area = { id: string; href: string; word: string; name: string; line: string; go: string };
type Props = { lang: Lang; title: string[]; about: string; sub: string; trial: string; offers: string; roll: string; prev: string; next: string; areas: Area[] };
const TAU = Math.PI * 2, TURN = 6600;
const near = (a: number, b: number) => a + Math.round(b - a); // the copy of place a closest to b, one turn = 1

function Layer({ id, on, still }: { id: string; on: boolean; still: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el || still) return;
    const kind = matchMedia("(max-width: 759px)").matches ? "p" : "l"; if (!el.src) el.src = `/film/${id}-${kind}.mp4`;
    if (on) el.play().catch(() => {}); else el.pause();
  }, [id, on, still]);
  return (
    <>
      <picture><source media="(max-width: 759px)" srcSet={`/film/${id}-p.webp`} /><img src={`/film/${id}-l.webp`} alt="" fetchPriority={id === "gym" ? "high" : undefined} /></picture>
      <video ref={v} muted loop playsInline preload="none" disablePictureInPicture onPlaying={(e) => e.currentTarget.classList.add("ok")} />
    </>
  );
}

/** First screen: the club's areas around a bumper plate. Roll it and the film behind follows. */
export default function Hero({ lang, title, about, sub, trial, offers, roll, prev, next, areas }: Props) {
  const N = areas.length, router = useRouter(), rtl = lang === "ar";
  const root = useRef<HTMLElement>(null), dial = useRef<HTMLDivElement>(null), tilt = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), pin = useRef<HTMLElement>(null);
  const [sel, setSel] = useState(0), [films, setFilms] = useState([{ k: 0, i: 0 }]), [used, setUsed] = useState(false), [seen, setSeen] = useState(true), [still, setStill] = useState(true), [flat, setFlat] = useState(false);
  const S = useRef({ gl: null as PlateGL | null, c: 0, v: 0, to: 0, sel: 0, hot: 1, soft: false, drag: null as null | { s: number; id: number; x: number; y: number; t: number; moved: number; lt: number }, raf: 0, last: 0, l: [-0.55, 0.75], lt: [-0.55, 0.75], shown: 0, redraw: 0, calm: false });

  const run = useCallback(() => {
    const s = S.current; if (s.raf || !s.gl) return; s.last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - s.last) / 1000); s.last = now; const gl = s.gl!, m = gl.rim.centers;
      if (!s.drag) {
        const K = s.soft ? 24 : 74, D = s.soft ? 7.6 : 10.2;
        for (let k = 0; k < 2; k++) { s.v += (-K * (s.c - s.to) - D * s.v) * (dt / 2); s.c += s.v * (dt / 2); }
      }
      // the word at the top right now
      let best = 0, bd = 9; for (let i = 0; i < m.length; i++) { const d = Math.abs(near(m[i], s.c) - s.c); if (d < bd) { bd = d; best = i; } }
      if (best !== s.sel) { s.sel = best; s.hot = 0; setSel(best); if (s.drag) navigator.vibrate?.(6); }
      s.hot = Math.min(1, s.hot + dt * 7);
      s.l[0] += (s.lt[0] - s.l[0]) * Math.min(1, dt * 7); s.l[1] += (s.lt[1] - s.l[1]) * Math.min(1, dt * 7);
      gl.draw(s.c, s.sel, s.hot, [s.l[0], s.l[1], 0.75]);
      if (pin.current) pin.current.style.transform = `rotate(${Math.max(-26, Math.min(26, -s.v * 34)).toFixed(2)}deg)`;
      if (tilt.current) tilt.current.style.transform = `rotateX(${((s.l[1] - 0.75) * 7).toFixed(2)}deg) rotateY(${((s.l[0] + 0.55) * 7).toFixed(2)}deg)`;
      if (s.redraw > 0) s.redraw--;
      const rest = !s.drag && Math.abs(s.v) < 0.0012 && Math.abs(s.c - s.to) < 0.0004;
      // the word is almost home: the film follows at once
      if (!s.drag && s.sel !== s.shown && Math.abs(s.c - s.to) < 0.035 && Math.abs(s.v) < 1.2) { s.shown = s.sel; setFilms((f) => [f[f.length - 1], { k: f[f.length - 1].k + 1, i: s.sel }]); }
      if (rest && s.hot >= 1 && s.redraw <= 0 && Math.abs(s.l[0] - s.lt[0]) + Math.abs(s.l[1] - s.lt[1]) < 0.004) { s.raf = 0; return; }
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, []);

  /** Rolls word i to the top; the film starts to change before the plate has settled. */
  const go = useCallback((i: number, dir = 0, soft = false) => {
    const s = S.current, gl = s.gl;
    if (!gl) { setSel(i); setFilms((f) => [f[f.length - 1], { k: f[f.length - 1].k + 1, i }]); s.sel = s.shown = i; return; }
    let to = near(gl.rim.centers[i], s.c); if (dir > 0 && to < s.c - 1e-4) to += 1; if (dir < 0 && to > s.c + 1e-4) to -= 1;
    s.to = to; s.soft = soft; if (s.calm) { s.c = to; s.v = 0; } else if (Math.abs(to - s.c) > 0.03) s.v -= Math.sign(to - s.c) * 0.62; // it leans back before it goes
    s.shown = i; setTimeout(() => setFilms((f) => (f[f.length - 1].i === i ? f : [f[f.length - 1], { k: f[f.length - 1].k + 1, i }])), s.calm ? 0 : 170); run();
  }, [run]);
  const step = useCallback((d: number) => { const s = S.current, gl = s.gl, now = gl ? gl.rim.centers.reduce((b, c, i) => (Math.abs(near(c, s.to) - s.to) < Math.abs(near(gl.rim.centers[b], s.to) - s.to) ? i : b), 0) : s.sel; go((now + d + N) % N, d); }, [go, N]);

  // build the plate
  useEffect(() => {
    const s = S.current; let dead = false; s.calm = matchMedia("(prefers-reduced-motion: reduce)").matches; setStill(s.calm || !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    const font = getComputedStyle(document.documentElement).getPropertyValue(rtl ? "--font-ar" : "--font-display").trim() || "sans-serif";
    const words = areas.map((a) => a.word.toLocaleUpperCase(lang));
    const make = () => {
      if (dead || !cv.current) return; const gl = makePlate(cv.current, words, "M CLUB FITNESS & SPA", font, rtl);
      if (!gl) { setFlat(true); return; } s.gl = gl; dial.current?.setAttribute("data-ready", ""); const c0 = gl.rim.centers[s.sel]; s.to = c0; s.c = s.calm ? c0 : c0 - 0.3; s.v = 0; s.soft = true; s.redraw = 4;
      if (document.documentElement.classList.contains("opening")) { gl.draw(s.c, s.sel, 1, [-0.55, 0.75, 0.75]); addEventListener("mclub:open", () => { dial.current?.setAttribute("data-hit", ""); run(); }, { once: true }); } else run();
    };
    Promise.race([document.fonts.load(`800 100px ${font}`, words.join("")), new Promise((r) => setTimeout(r, 2500))]).then(make, make);
    const ro = new ResizeObserver(() => { s.gl?.size(); s.redraw = 4; if (s.gl && !document.documentElement.classList.contains("opening")) run(); }); if (cv.current) ro.observe(cv.current);
    const lost = (e: Event) => { e.preventDefault(); s.gl = null; cancelAnimationFrame(s.raf); s.raf = 0; }, back = () => make(); const c = cv.current;
    c?.addEventListener("webglcontextlost", lost); c?.addEventListener("webglcontextrestored", back);
    return () => { dead = true; cancelAnimationFrame(s.raf); s.raf = 0; ro.disconnect(); c?.removeEventListener("webglcontextlost", lost); c?.removeEventListener("webglcontextrestored", back); s.gl = null; };
  }, [areas, lang, rtl, run]);

  // where the next film opens from; pause when the first screen is gone
  useEffect(() => {
    const el = root.current!, d = dial.current!;
    const place = () => { const a = el.getBoundingClientRect(), b = d.getBoundingClientRect(); el.style.setProperty("--cx", `${b.left - a.left + b.width / 2}px`); el.style.setProperty("--cy", `${b.top - a.top + b.height / 2}px`); };
    place(); addEventListener("resize", place); const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 }); io.observe(el);
    return () => { removeEventListener("resize", place); io.disconnect(); };
  }, []);

  // it turns by itself, slowly, until someone touches it
  useEffect(() => {
    if (used || !seen || still) return;
    const id = setInterval(() => { if (!document.hidden && !document.documentElement.classList.contains("opening")) step(1); }, TURN); return () => clearInterval(id);
  }, [used, seen, still, step]);

  usePosters(useMemo(() => areas.map((a) => ({ film: `${a.id}-p`, wide: `${a.id}-l` })), [areas]));

  // hand on the plate: the letter under the finger stays under the finger
  const at = (e: { clientX: number; clientY: number }) => { const b = dial.current!.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 2 - 1, y = 1 - (e.clientY - b.top) / b.height * 2; return { th: Math.atan2(x, y), r: Math.hypot(x, y) }; };
  const down = (e: React.PointerEvent) => {
    const s = S.current, p = at(e); if (e.button || p.r > 1.02) return; setUsed(true);
    s.drag = { s: s.c + bend(p.th) / TAU, id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, lt: performance.now() }; s.v = 0;
    dial.current!.setAttribute("data-held", ""); try { dial.current!.setPointerCapture(e.pointerId); } catch {} run();
  };
  const move = (e: React.PointerEvent) => {
    const s = S.current, d = s.drag; if (!d || d.id !== e.pointerId) return; const p = at(e), now = performance.now();
    d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.x, e.clientY - d.y)); if (p.r < 0.12) return;
    const c = near(d.s - bend(p.th) / TAU, s.c), dt = Math.max(0.004, (now - d.lt) / 1000); s.v = s.v * 0.6 + ((c - s.c) / dt) * 0.4; s.c = c; d.lt = now; d.s = c + bend(p.th) / TAU; run();
  };
  const up = (e: React.PointerEvent, dropped = false) => {
    const s = S.current, d = s.drag; if (!d || d.id !== e.pointerId) return; s.drag = null; dial.current!.removeAttribute("data-held"); const gl = s.gl; if (!gl) return;
    if (d.moved < 9 && !dropped && performance.now() - d.t < 500) { // a tap
      const p = at(e); s.v = 0;
      if (p.r < 0.4) { s.to = near(gl.rim.centers[(s.sel + 1 + Math.floor(Math.random() * (N - 1))) % N], s.c) + 1; s.soft = true; s.v = -0.9; burst(dial.current!.querySelector(".hub"), 26, 1.25); run(); return; }
      const place = s.c + bend(p.th) / TAU, i = gl.rim.ranges.findIndex(([a, b]) => { const m = (a + b) / 2, q = near(place, m); return q >= a && q <= b; });
      if (i === s.sel && Math.abs(s.c - near(gl.rim.centers[i], s.c)) < 0.02) router.push(href(lang, areas[i].href)); else if (i >= 0) go(i); return;
    }
    if (performance.now() - d.lt > 90) s.v = 0; s.v = Math.max(-3.2, Math.min(3.2, s.v));
    const aim = s.c + s.v * 0.30; let b = 0, bd = 9; gl.rim.centers.forEach((c, i) => { const x = Math.abs(near(c, aim) - aim); if (x < bd) { bd = x; b = i; } }); s.to = near(gl.rim.centers[b], aim); s.soft = Math.abs(s.v) > 0.5; run();
  };
  const lit = (e: React.PointerEvent) => { if (e.pointerType !== "mouse" || S.current.calm) return; const s = S.current, w = innerWidth, h = innerHeight; s.lt = [-0.55 + (e.clientX / w - 0.62) * 1.1, 0.75 - (e.clientY / h - 0.5) * 0.9]; run(); };
  const key = (e: React.KeyboardEvent) => { const fwd = rtl ? "ArrowLeft" : "ArrowRight", bwd = rtl ? "ArrowRight" : "ArrowLeft"; if (e.key === fwd || e.key === "ArrowUp") { e.preventDefault(); setUsed(true); step(1); } else if (e.key === bwd || e.key === "ArrowDown") { e.preventDefault(); setUsed(true); step(-1); } else if (e.key === "Enter") router.push(href(lang, areas[sel].href)); };
  const a = areas[sel];
  return (
    <section className="hero dark" ref={root} data-first onPointerMove={lit}>
      <div className="hero-films" aria-hidden="true">{films.map((f, n) => <div className={`hero-film${f.k ? " grow" : ""}`} key={f.k}><Layer id={areas[f.i].id} on={n === films.length - 1 && seen} still={still} /></div>)}</div>
      <div className="hero-in wrap">
        <div className="hero-txt">
          <h1 className="h1"><span className="vh">{about}. </span>{title.map((l) => <span className="ln" key={l} lang={rtl ? undefined : "fr"}><span>{l}</span></span>)}</h1>
          <p className="hero-sub">{sub}</p>
          <div className="hero-btns"><a className="btn yel" href={href(lang, "/#essai")} data-pass>{trial}<Arrow /></a><Link className="btn line" href={href(lang, "/membership")}>{offers}</Link></div>
        </div>
        <div className="dial-box">
          <div className={`dial${used ? " used" : ""}${flat ? " flat" : ""}`} ref={dial} role="slider" tabIndex={0} aria-label={roll} aria-valuemin={1} aria-valuemax={N} aria-valuenow={sel + 1} aria-valuetext={a.name} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={(e) => up(e, true)} onKeyDown={key}>
            <div className="dial-tilt" ref={tilt}><img className="dial-wait" src="/tex/plate-blank.webp" alt="" width={760} height={760} draggable={false} fetchPriority="high" /><canvas ref={cv} aria-hidden="true" /><div className="hub disc" data-hub><img src="/shield.svg" alt="" draggable={false} /></div></div>
            <i className="dial-pin" ref={pin} aria-hidden="true"><svg viewBox="0 0 40 42"><path d="M7 3h26a5 5 0 0 1 4.300 7.500l-13 26.500a5 5 0 0 1-8.600 0l-13-26.500A5 5 0 0 1 7 3z" fill="#ffd000" /><circle cx="20" cy="12.500" r="3.600" fill="#1d1b16" /></svg></i>
            <svg className="dial-hint" viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M66 27C48 31 32 38 17 49M15 37l2 12 12-1M134 27c18 4 34 11 49 22M185 37l-2 12-12-1" /></svg>
            {flat && <b className="dial-word">{a.word}</b>}
          </div>
        </div>
        <div className="hero-card">
          <Link href={href(lang, a.href)} className="hc" aria-label={`${a.name}: ${a.go}`}>
            <span className="hc-ic" key={`i${a.id}`}><Icon n={a.id} s={28} /></span>
            <span className="hc-txt" key={a.id} aria-live={used ? "polite" : undefined}><b>{a.name}</b><span>{a.line}</span></span>
            <span className="hc-go"><Arrow /></span>
            {!used && !still && <i className="hc-time" key={`t${a.id}`} />}
          </Link>
          <button className="hc-b" onClick={() => { setUsed(true); step(-1); }} aria-label={prev}><Arrow /></button><button className="hc-b nx" onClick={() => { setUsed(true); step(1); }} aria-label={next}><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
