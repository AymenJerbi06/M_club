/** The site's movements that need more than CSS: things that fly in an arc, flecks of rubber that burst, markers that stretch as they glide. */
export const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Throws a small disc from one place to another: a wind-up, an arc, and a squash where it lands. Resolves on landing. */
export function fly(from: Element | null, to: Element | null, { color = "#ffd000", size = 34, ms = 460, lift = 120 }: { color?: string; size?: number; ms?: number; lift?: number } = {}): Promise<void> {
  if (!from || !to || calm()) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
  if (y1 < -60 || y1 > innerHeight + 60) return Promise.resolve();
  const el = document.createElement("i"); el.className = "fly"; el.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px;--c:${color}`; document.body.append(el);
  const up = Math.max(50, Math.min(lift, Math.hypot(x1 - x0, y1 - y0) * 0.4)), K: Keyframe[] = [];
  K.push({ transform: `translate(${x0}px, ${y0}px) scale(.4)`, offset: 0 }, { transform: `translate(${x0 - (x1 - x0) * 0.035}px, ${y0 + 8}px) scale(1.16, .84)`, offset: 0.16 });
  for (let i = 1; i <= 10; i++) { const p = i / 10, q = p * p * (3 - 2 * p); K.push({ transform: `translate(${x0 + (x1 - x0) * q}px, ${y0 + (y1 - y0) * q - 4 * up * q * (1 - q)}px) rotate(${q * 300 * Math.sign(x1 - x0 || 1)}deg) scale(${1 + 0.18 * Math.sin(p * Math.PI)})`, offset: 0.16 + 0.74 * p }); }
  K.push({ transform: `translate(${x1}px, ${y1}px) rotate(300deg) scale(1.35, .6)`, opacity: 0.9, offset: 0.95 }, { transform: `translate(${x1}px, ${y1}px) rotate(300deg) scale(1.7, .1)`, opacity: 0, offset: 1 });
  return new Promise((done) => { const an = el.animate(K, { duration: ms, easing: "linear" }); setTimeout(done, ms * 0.9); an.onfinish = an.oncancel = () => el.remove(); });
}

/** Flecks of gym floor thrown in the air. */
export function burst(at: Element | { x: number; y: number } | null, n = 20, power = 1) {
  if (!at || calm()) return; const r = at instanceof Element ? at.getBoundingClientRect() : null, x = r ? r.left + r.width / 2 : (at as { x: number }).x, y = r ? r.top + r.height / 2 : (at as { y: number }).y;
  const box = document.createElement("div"); box.className = "flecks"; box.style.transform = `translate(${x}px, ${y}px)`; document.body.append(box);
  for (let i = 0; i < n; i++) {
    const f = document.createElement("i"), a = (i / n) * Math.PI * 2 + Math.random() * 0.5, v = (70 + Math.random() * 150) * power, dx = Math.cos(a) * v, dy = Math.sin(a) * v - 60 * power, s = 5 + Math.random() * 9;
    f.style.cssText = `width:${s}px;height:${s * 0.7}px;background:${["#ffd000", "#ffd000", "#fbfbf8", "#a99f77", "#38342a"][i % 5]}`; box.append(f);
    f.animate([{ transform: "translate(0,0) scale(.2)" }, { transform: `translate(${dx * 0.7}px, ${dy * 0.9}px) rotate(${200 + Math.random() * 300}deg)`, offset: 0.35, easing: "cubic-bezier(.4,0,.9,.6)" }, { transform: `translate(${dx}px, ${dy + 190 * power}px) rotate(${500 + Math.random() * 400}deg)`, opacity: 0 }], { duration: 760 + Math.random() * 360, easing: "cubic-bezier(.1,.7,.3,1)", fill: "both" });
  }
  setTimeout(() => box.remove(), 1200);
}

/** A marker that slides to a new place stretches on the way and squashes when it stops. */
export function stretch(el: Element | null, vertical = false) {
  if (!el || calm()) return; const s = (a: number, b: number) => (vertical ? `${b} ${a}` : `${a} ${b}`);
  el.animate([{ scale: "1 1" }, { scale: s(0.94, 1.05), offset: 0.12 }, { scale: s(1.3, 0.78), offset: 0.42 }, { scale: s(0.9, 1.1), offset: 0.74 }, { scale: "1 1" }], { duration: 480, easing: "ease-out" });
}
