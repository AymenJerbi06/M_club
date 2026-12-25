/**
 * The bumper plate, drawn by the graphics card: black rubber with coloured flecks, a yellow groove, a steel ring,
 * and the club's areas in raised letters around the rim. The light never turns, only the plate does.
 * The rim works like a lens: a word grows as it rolls up to the top, and shrinks on its way down.
 */
export const LENS = 0.5;
/** Angle on screen (0 = top, clockwise) to angle on the unbent rim. */
export const bend = (a: number) => a - LENS * Math.sin(a);


const TAU = Math.PI * 2;
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `
precision highp float;
varying vec2 v;
uniform float uC, uPx, uHot, uBand;
uniform vec2 uRange;
uniform vec3 uL;
uniform sampler2D uW, uH, uS;
const float TAU = 6.2831853;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p + n + 7.1)); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float step2(float a, float b, float r, float w){ return smoothstep(a - w, a + w, r) - smoothstep(b - w, b + w, r); }
float prof(float r){
  float h = 0.;
  h -= .055 * pow(clamp((r - .955) / .045, 0., 1.), 2.2);
  h += .013 * step2(.905, .955, r, .008);
  h -= .010 * step2(.925, .937, r, .003);
  h += .012 * step2(.565, .595, r, .006);
  h -= .045 * (1. - smoothstep(.40, .565, r));
  return h;
}
// raised letters: value and slope. s = place on the rim in turns, q = -.5 .. .5 across the band
float letter(sampler2D t, float s, float q){ return abs(q) < .5 ? texture2D(t, vec2(s, .5 + q)).r : 0.; }
void main(){
  float r = length(v);
  float edge = 1. - smoothstep(1. - uPx * 1.5, 1., r);
  if (edge <= 0.) { gl_FragColor = vec4(0.); return; }
  vec2 er = v / max(r, 1e-4), et = vec2(er.y, -er.x);
  float th = atan(v.x, v.y);
  float mag = 1. / (1. - ${LENS.toFixed(3)} * cos(th));
  float s = uC + (th - ${LENS.toFixed(3)} * sin(th)) / TAU;
  float turn = uC * TAU;
  float cs = cos(turn), sn = sin(turn);
  vec2 q0 = vec2(v.x * cs + v.y * sn, -v.x * sn + v.y * cs);   // turns with the plate

  float e = .0025;
  float dr = (prof(r + e) - prof(r - e)) / (2. * e);
  vec3 n = vec3(-er * dr, 0.);

  // big words
  float bw = uBand * mag;                    // the band is taller where the words are bigger
  float q = (r - .765) / bw;
  float ds = uPx * .9 / (TAU * r) / mag + .0006, dq = uPx * .9 / bw + .012;
  float H = letter(uH, s, q);
  float gx = (letter(uH, s + ds, q) - letter(uH, s - ds, q)) / (2. * ds * TAU * r * mag);
  float gy = (letter(uH, s, q + dq) - letter(uH, s, q - dq)) / (2. * dq * bw);
  float ink = letter(uW, s, q);
  // small words of the inner ring, no lens
  float s2 = uC + th / TAU, qq = (r - .488) / .060;
  float d2 = uPx * .8 / (TAU * r) + .0003, dq2 = .05;
  float ink2 = letter(uS, s2, qq);
  float gx2 = (letter(uS, s2 + d2, qq) - letter(uS, s2 - d2, qq)) / (2. * d2 * TAU * r);
  float gy2 = (letter(uS, s2, qq + dq2) - letter(uS, s2, qq - dq2)) / (2. * dq2 * .060);
  n.xy -= (et * gx + er * gy) * .020 * mag;
  n.xy -= (et * gx2 + er * gy2) * .0045;
  // rubber grain
  vec2 g = q0 * 95.; float gr = vn(g);
  n.xy += (vec2(vn(g + 9.1), vn(g + 31.7)) - .5) * .16 * (1. - ink);
  n = normalize(vec3(n.xy, 1.));

  vec3 L = normalize(uL), Hh = normalize(L + vec3(0., 0., 1.));
  float dif = max(dot(n, L), 0.), nh = max(dot(n, Hh), 0.);
  float sweep = .5 + .5 * dot(v, normalize(L.xy));

  // flecks of coloured rubber
  vec3 alb = vec3(.031, .030, .027) * (.82 + .36 * gr);
  float fleck = 0.;
  for (int k = 0; k < 2; k++) {
    float sc = k == 0 ? 17. : 34.;
    vec2 c = q0 * sc + float(k) * 13.7, id = floor(c), f = fract(c) - .5;
    vec2 rn = h22(id + float(k) * 91.);
    if (rn.x < (k == 0 ? .40 : .30)) {
      vec2 o = (h22(id + 5.3) - .5) * .55, d = f - o; float an = rn.y * TAU;
      d = vec2(d.x * cos(an) + d.y * sin(an), -d.x * sin(an) + d.y * cos(an)); d.x *= 1.5;
      float ang = atan(d.y, d.x), rad = mix(.07, .20, h21(id + 2.9)) * (1. + .22 * sin(ang * 3. + rn.x * 20.) + .12 * sin(ang * 5. + rn.y * 9.));
      float m = 1. - smoothstep(rad - uPx * sc, rad + uPx * sc, length(d));
      float pick = h21(id + 77.7);
      vec3 col = pick < .46 ? vec3(.92, .68, .03) : pick < .72 ? vec3(.60, .57, .49) : vec3(.20, .20, .185);
      alb = mix(alb, col * (.62 + .3 * gr), m); fleck = max(fleck, m);
    }
  }
  // the yellow groove
  float ring = step2(.925, .937, r, .0022);
  alb = mix(alb, vec3(.98, .72, .02), ring);
  // painted letters
  float hot = uHot * smoothstep(uRange.x - .002, uRange.x + .002, s) * (1. - smoothstep(uRange.y - .002, uRange.y + .002, s));
  float hot1 = uHot * smoothstep(uRange.x - .002, uRange.x + .002, s + 1.) * (1. - smoothstep(uRange.y - .002, uRange.y + .002, s + 1.));
  float hot2 = uHot * smoothstep(uRange.x - .002, uRange.x + .002, s - 1.) * (1. - smoothstep(uRange.y - .002, uRange.y + .002, s - 1.));
  hot = max(hot, max(hot1, hot2));
  vec3 paint = mix(vec3(.86, .83, .75), vec3(1., .74, .015), hot) * (.93 + .07 * gr);
  alb = mix(alb, paint, ink);
  alb = mix(alb, vec3(.40, .385, .34) * (.9 + .1 * gr), ink2);

  // the letters throw a small shadow on the rubber
  float sh = letter(uH, s + dot(et, L.xy) * .012 / (r * mag), q + dot(er, L.xy) * .10 / 1.);
  float shade = 1. - .55 * clamp(sh - H, 0., 1.) * (1. - ink);
  shade *= 1. - .5 * smoothstep(.60, .40, r) * (1. - sweep);

  vec3 col = alb * (.24 + 1.18 * dif * (.46 + .82 * sweep)) * shade;
  float gloss = mix(1., .55, max(ink, fleck));
  col += vec3(1., .97, .90) * (pow(nh, 9.) * .046 + pow(nh, 42.) * .10 * gloss) * (.12 + 1.35 * sweep * sweep) * shade;
  col += vec3(1., .93, .78) * pow(1. - abs(n.z), 1.5) * .22 * sweep;

  // the steel ring around the logo: brushed, so its light stays where it is
  float st = step2(.335, .398, r, .0018);
  if (st > 0.) {
    float t = clamp((r - .335) / .063, 0., 1.), tilt = (t - .5) * 2.;
    float a = th - atan(L.x, L.y);
    float br = .24 + .55 * pow(abs(cos(a)), 7.) + .28 * pow(abs(cos(a * 1. + .9)), 18.);
    br *= .72 + .5 * (1. - tilt * tilt); br += .20 * dot(er * tilt, L.xy);
    br *= .94 + .10 * vn(vec2(r * 900., 3.));
    vec3 steel = vec3(.93, .92, .88) * br;
    steel *= 1. - .75 * smoothstep(.75, 1., abs(tilt));
    col = mix(col, steel, st);
  }
  col *= 1. - .6 * step2(.398, .412, r, .006);
  col = pow(max(col, 0.), vec3(1. / 2.05));
  gl_FragColor = vec4(col * edge, edge);
}`;

export type Rim = { centers: number[]; ranges: [number, number][]; band: number };

/** Writes the words on two strips that will be rolled around the rim, each word as wide as it needs. */
function strips(words: string[], small: string, font: string, rtl: boolean) {
  const W = 4096, B = 256, make = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const big = make(W, B), x = big.getContext("2d", { willReadFrequently: true })!;
  x.font = `800 100px ${font}`; x.direction = rtl ? "rtl" : "ltr";
  const widths = words.map((w) => x.measureText(w).width / 100), gap = rtl ? 1.15 : 0.95, total = widths.reduce((a, b) => a + b, 0) + gap * words.length;
  // em: size of the letters on the strip. The band across the rim is one em tall, whatever the language
  const em = Math.min(W / total, rtl ? 350 : 330);
  const lead = (W / em - (total - gap * words.length)) / words.length;
  x.fillStyle = "#000"; x.fillRect(0, 0, W, B); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
  const capTop = rtl ? 0.78 : 0.70, capBot = rtl ? -0.24 : 0, tall = capTop - capBot, room = 0.86; // the letters fill 86 % of the strip's height
  const k = (B * room) / (tall * em); // the strip is stretched in height only; uBand undoes it
  const centers: number[] = [], ranges: [number, number][] = []; let at = lead / 2;
  words.forEach((w, i) => {
    const mid = (at + widths[i] / 2) * em;
    x.save(); x.translate(mid, B / 2 + ((capTop + capBot) / 2) * em * k); x.scale(1, k); x.font = `800 ${em}px ${font}`; x.fillText(w, 0, 0); x.restore();
    centers.push(mid / W); ranges.push([((at - lead * 0.45) * em) / W, ((at + widths[i] + lead * 0.45) * em) / W]); at += widths[i] + lead;
  });
  // one em of strip is em / W of a turn: at r = .765 that is this much of the plate's radius
  const band = (B / (em * k)) * ((em / W) * TAU * 0.765);
  const soft = make(W / 2, B / 2), y = soft.getContext("2d", { willReadFrequently: true })!; y.drawImage(big, 0, 0, W / 2, B / 2);
  blur(y, W / 2, B / 2, Math.max(2, Math.round(em / 46)), k);
  const ring = make(2048, 64), z = ring.getContext("2d", { willReadFrequently: true })!;
  z.fillStyle = "#000"; z.fillRect(0, 0, 2048, 64); z.fillStyle = "#fff"; z.textBaseline = "middle"; z.textAlign = "center"; z.font = `800 46px ${font}`;
  const one = z.measureText(small).width + 90, n = Math.max(1, Math.floor(2048 / one));
  for (let i = 0; i < n; i++) z.fillText(small, ((i + 0.5) / n) * 2048, 34);
  return { big, soft, ring, rim: { centers, ranges, band } as Rim };
}

/** Three box blurs make a soft bevel. ky: how much the strip is stretched in height. */
function blur(ctx: CanvasRenderingContext2D, w: number, h: number, r: number, ky: number) {
  const im = ctx.getImageData(0, 0, w, h), a = new Float32Array(w * h), b = new Float32Array(w * h);
  for (let i = 0; i < a.length; i++) a[i] = im.data[i * 4];
  const ry = Math.max(1, Math.round(r * ky));
  for (let p = 0; p < 3; p++) {
    for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * w + ((x + w) % w)]; for (let x = 0; x < w; x++) { b[y * w + x] = s / (2 * r + 1); s += a[y * w + ((x + r + 1) % w)] - a[y * w + ((x - r + w) % w)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -ry; y <= ry; y++) s += y < 0 || y >= h ? 0 : b[y * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * ry + 1); const i = y + ry + 1, o = y - ry; s += (i < h ? b[i * w + x] : 0) - (o >= 0 ? b[o * w + x] : 0); } }
  }
  for (let i = 0; i < a.length; i++) im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = a[i];
  ctx.putImageData(im, 0, 0);
}

export type PlateGL = { rim: Rim; draw: (c: number, sel: number, hot: number, light: [number, number, number]) => void; size: () => void; dispose: () => void };

export function makePlate(canvas: HTMLCanvasElement, words: string[], small: string, font: string, rtl: boolean): PlateGL | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("plate", gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const { big, soft, ring, rim } = strips(words, small, font, rtl);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  [[big, "uW"], [soft, "uH"], [ring, "uS"]].forEach(([c, name], i) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, c as HTMLCanvasElement); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.uniform1i(gl.getUniformLocation(pr, name as string), i);
  });
  const u = (n: string) => gl.getUniformLocation(pr, n), U = { c: u("uC"), px: u("uPx"), hot: u("uHot"), range: u("uRange"), light: u("uL"), band: u("uBand") };
  gl.uniform1f(U.band, rim.band);
  const size = () => { const d = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * d); if (w && (canvas.width !== w)) { canvas.width = canvas.height = w; } gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform1f(U.px, 2 / Math.max(1, canvas.width)); };
  size();
  return {
    rim, size,
    draw(c, sel, hot, light) { gl.uniform1f(U.c, c - Math.floor(c)); gl.uniform1f(U.hot, hot); gl.uniform2f(U.range, rim.ranges[sel][0], rim.ranges[sel][1]); gl.uniform3f(U.light, ...light); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    dispose() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
