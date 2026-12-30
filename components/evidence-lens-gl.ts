"use client";

/* ─────────────────────────────────────────────────────────
 * EVIDENCE LENS GL: compact 58px WebGL2 refractive scanning
 * orb + zero-upload static text mirror + deliberate agent
 * cursors + single hairline transfer pulse.
 *
 *   1. Plain document text is mirrored ONCE on mount, resize,
 *      or theme change (0 texImage2D during scan or drag).
 *   2. WebGL2 canvas is fixed at 128x128 CSS px (~36k px at
 *      1.5x DPR) moved strictly via GPU translate3d.
 *   3. At rest & inspect, folds into a quiet 24px crystal
 *      bead in its corner cradle (zero magnification over text,
 *      0% idle CPU).
 *   4. During Scan (or pull-off-perch drag), blooms to a
 *      nimble 58px refractive sphere with minimal white
 *      blinking capsule eyes, chromatic absorption wave, and
 *      a single clean hairline light-pulse from each finished
 *      clause into the orb (no jumping sparkles).
 * ───────────────────────────────────────────────────────── */

export type Rgb = [number, number, number];
export type LensPresence = "companion" | "loupe";

export interface WordBox {
  text: string;
  start: number;
  end: number;
  x: number;
  y: number;
  w: number;
  h: number;
  bold?: boolean;
}

export interface RectBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SpanBounds {
  rects: RectBox[];
  box: RectBox;
  cx: number;
  cy: number;
}

export interface AgentCursor {
  id: string;
  x: number;
  y: number;
  painted: RectBox[];
  color: Rgb;
  label?: string;
  alpha: number;
}

/** Single clean hairline light-pulse curving from a finished clause into the orb (no dot swarm). */
export interface TransferPulse {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  t: number;
  duration: number;
  color: Rgb;
}

export interface GutterConflict {
  y1: number;
  y2: number;
  activeEnd: 0 | 1;
  color: Rgb;
  alpha: number;
}

export interface OrbRenderState {
  docX: number;
  docY: number;
  radius: number;
  /** 0 = active 58px refractive orb, 1 = quiet 24px perched corner bead (zero zooming). */
  restMorph: number;
  velX: number;
  velY: number;
  eyeX: number;
  eyeY: number;
  blink: number;
  squint: number;
  waveProgress: number;
  waveStrength: number;
  pulse: number;
  time: number;
  dark: number;
  loupe: number;
  baseColor: Rgb;
  waveColor: Rgb;
  bgColor: Rgb;
  hiRects: RectBox[];
  hiColor: Rgb;
}

/* ── OKLCH-safe CSS color resolver ── */

let colorCtx: CanvasRenderingContext2D | null = null;

function getColorCtx(): CanvasRenderingContext2D | null {
  if (typeof document === "undefined") return null;
  if (!colorCtx) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    colorCtx = c.getContext("2d", { willReadFrequently: true });
  }
  return colorCtx;
}

export function resolveCssRgb(
  color: string,
  fallback: Rgb = [0.19, 0.36, 0.87],
): Rgb {
  const ctx = getColorCtx();
  if (!ctx || !color) return fallback;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "rgb(128,128,128)";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  if (d[3] === 0) return fallback;
  return [d[0] / 255, d[1] / 255, d[2] / 255];
}

export function readThemePalette(el: HTMLElement): {
  dark: boolean;
  bg: Rgb;
  fg: Rgb;
  primary: Rgb;
  charts: Rgb[];
  amber: Rgb;
  emerald: Rgb;
} {
  const style = getComputedStyle(el);
  const rootStyle = getComputedStyle(document.documentElement);
  const readVar = (name: string, fb: Rgb) => {
    const raw =
      style.getPropertyValue(name).trim() ||
      rootStyle.getPropertyValue(name).trim();
    return raw ? resolveCssRgb(raw, fb) : fb;
  };
  const bg = resolveCssRgb(style.backgroundColor, [1, 1, 1]);
  const fg = resolveCssRgb(style.color, [0.1, 0.1, 0.1]);
  const luma = bg[0] * 0.299 + bg[1] * 0.587 + bg[2] * 0.114;
  const dark =
    luma < 0.42 || document.documentElement.classList.contains("dark");
  const rawPrimary = readVar("--primary", [0.19, 0.36, 0.87]);
  const fallbackCharts: Rgb[] = [
    [0.24, 0.52, 0.96],
    [0.93, 0.44, 0.24],
    [0.12, 0.68, 0.52],
    [0.68, 0.4, 0.94],
    [0.92, 0.64, 0.16],
  ];
  const charts = [1, 2, 3, 4, 5].map((i, idx) => {
    const c = readVar(`--chart-${i}`, fallbackCharts[idx]);
    const spread = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]);
    return spread < 0.08 ? fallbackCharts[idx] : c;
  });
  const primarySpread =
    Math.max(rawPrimary[0], rawPrimary[1], rawPrimary[2]) -
    Math.min(rawPrimary[0], rawPrimary[1], rawPrimary[2]);
  const primary = primarySpread < 0.08 ? charts[0] : rawPrimary;
  return {
    dark,
    bg,
    fg,
    primary,
    charts,
    amber: dark ? [0.96, 0.7, 0.26] : [0.85, 0.47, 0.04],
    emerald: dark ? [0.22, 0.82, 0.58] : [0.06, 0.62, 0.42],
  };
}

export function rgbCss(c: Rgb, alpha = 1): string {
  const r = Math.round(Math.max(0, Math.min(1, c[0])) * 255);
  const g = Math.round(Math.max(0, Math.min(1, c[1])) * 255);
  const b = Math.round(Math.max(0, Math.min(1, c[2])) * 255);
  return alpha >= 0.999
    ? `rgb(${r},${g},${b})`
    : `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}

export function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const k = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

/* ── One-time DOM word measurement (scrollEl scroll-content origin) ── */

export function measureDocumentWords(
  scrollEl: HTMLElement,
  contentEl: HTMLElement,
): { words: WordBox[]; width: number; height: number } {
  const width = Math.max(1, scrollEl.scrollWidth);
  const height = Math.max(1, scrollEl.scrollHeight);
  const scrollRect = scrollEl.getBoundingClientRect();
  const scrollLeft = scrollEl.scrollLeft;
  const scrollTop = scrollEl.scrollTop;
  const words: WordBox[] = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(contentEl, NodeFilter.SHOW_TEXT);

  let node: Node | null = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    const baseAttr = parent
      ?.closest("[data-ev-offset]")
      ?.getAttribute("data-ev-offset");
    if (baseAttr !== null && baseAttr !== undefined) {
      const baseOffset = Number(baseAttr);
      const isBold = Boolean(parent?.closest("[data-ev-heading]"));
      const str = node.textContent ?? "";
      const re = /\S+/g;
      let match = re.exec(str);
      while (match) {
        const localStart = match.index;
        const localEnd = localStart + match[0].length;
        try {
          range.setStart(node, localStart);
          range.setEnd(node, localEnd);
          const rects = range.getClientRects();
          for (let i = 0; i < rects.length; i++) {
            const rect = rects[i];
            if (rect.width < 0.5 || rect.height < 0.5) continue;
            words.push({
              text: i === 0 ? match[0] : "",
              start: baseOffset + localStart,
              end: baseOffset + localEnd,
              x: rect.left - scrollRect.left + scrollLeft,
              y: rect.top - scrollRect.top + scrollTop,
              w: rect.width,
              h: rect.height,
              bold: isBold,
            });
          }
        } catch {
          // Ignore detached text nodes during transitions.
        }
        match = re.exec(str);
      }
    }
    node = walker.nextNode();
  }
  range.detach();
  return { words, width, height };
}

export function computeSpanBounds(
  words: WordBox[],
  start: number,
  end: number,
): SpanBounds | null {
  const matched = words.filter((w) => w.end > start && w.start < end);
  if (!matched.length) return null;

  const rects: RectBox[] = [];
  for (const w of matched) {
    const prev = rects[rects.length - 1];
    if (prev && Math.abs(prev.y - w.y) < w.h * 0.55) {
      const right = Math.max(prev.x + prev.w, w.x + w.w);
      prev.x = Math.min(prev.x, w.x);
      prev.w = right - prev.x;
      prev.h = Math.max(prev.h, w.h);
    } else {
      rects.push({ x: w.x, y: w.y, w: w.w, h: w.h });
    }
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of rects) {
    if (r.x < minX) minX = r.x;
    if (r.y < minY) minY = r.y;
    if (r.x + r.w > maxX) maxX = r.x + r.w;
    if (r.y + r.h > maxY) maxY = r.y + r.h;
  }

  const box: RectBox = {
    x: minX,
    y: minY,
    w: Math.max(1, maxX - minX),
    h: Math.max(1, maxY - minY),
  };
  return { rects, box, cx: box.x + box.w * 0.5, cy: box.y + box.h * 0.5 };
}

/** Paint clean document text ONCE on mount, resize, or theme change (0 uploads during scan/drag). */
export function paintStaticDocumentMirror(
  canvas: HTMLCanvasElement,
  contentEl: HTMLElement,
  words: WordBox[],
  width: number,
  height: number,
  palette: { bg: Rgb; fg: Rgb; dark: boolean },
  dpr: number,
) {
  const scale = Math.min(dpr, 1.5, 4096 / Math.max(1, width, height));
  const pw = Math.max(2, Math.ceil(width * scale));
  const ph = Math.max(2, Math.ceil(height * scale));
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = rgbCss(palette.bg);
  ctx.fillRect(0, 0, width, height);

  const cs = getComputedStyle(contentEl);
  const regularFont = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const boldFont = `${cs.fontStyle} 600 ${cs.fontSize} ${cs.fontFamily}`;
  ctx.font = regularFont;
  ctx.textBaseline = "alphabetic";
  const m = ctx.measureText("Hg");
  const ascent = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
  const descent = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.22;

  const baseInk = rgbCss(palette.fg, palette.dark ? 0.94 : 0.92);
  const headingInk = rgbCss(palette.fg, 1);

  let lastBold = false;
  ctx.fillStyle = baseInk;
  for (const w of words) {
    if (!w.text) continue;
    const b = Boolean(w.bold);
    if (b !== lastBold) {
      ctx.font = b ? boldFont : regularFont;
      ctx.fillStyle = b ? headingInk : baseInk;
      lastBold = b;
    }
    const baseline = w.y + (w.h - (ascent + descent)) * 0.5 + ascent;
    ctx.fillText(w.text, w.x, baseline);
  }
  ctx.restore();
}

/* ── Compact WebGL2 Spherical Orb Shader (58px Active Refractive Orb <-> 24px Perched Bead) ── */

const VERT_SRC = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uDocTex;
uniform vec2 uDocSize;
uniform vec2 uLensDocPos;
uniform float uRadius;
uniform float uCanvasHalf;
uniform float uRestMorph;
uniform vec2 uVel;
uniform vec2 uEyeOffset;
uniform float uBlink;
uniform float uSquint;
uniform float uWaveProgress;
uniform float uWaveStrength;
uniform float uPulse;
uniform float uDark;
uniform float uLoupe;
uniform vec3 uBaseColor;
uniform vec3 uWaveColor;
uniform vec3 uBgColor;
uniform vec4 uHiRect0;
uniform vec4 uHiRect1;
uniform vec3 uHiColor;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

vec3 rotateHue(vec3 col, float angle) {
  const vec3 k = vec3(0.57735, 0.57735, 0.57735);
  float c = cos(angle);
  float s = sin(angle);
  return col * c + cross(k, col) * s + k * dot(k, col) * (1.0 - c);
}

float inRect(vec2 pt, vec4 rect) {
  if (rect.z <= 0.5 || rect.w <= 0.5) return 0.0;
  vec2 d = max(rect.xy - pt, pt - (rect.xy + rect.zw));
  return 1.0 - smoothstep(0.0, 1.5, max(d.x, d.y));
}

vec3 sampleDoc(vec2 docPx) {
  vec2 uv = docPx / max(uDocSize, vec2(1.0));
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return uBgColor;
  return texture(uDocTex, uv).rgb;
}

void main() {
  vec2 cssCentered = vec2(vUv.x * 2.0 - 1.0, (1.0 - vUv.y) * 2.0 - 1.0) * uCanvasHalf;
  float radius = max(uRadius * (1.0 + uPulse * 0.045), 6.0);
  vec2 p = cssCentered / radius;

  float activeAmt = 1.0 - uRestMorph;
  p.x -= uVel.x * 0.03 * activeAmt * (1.0 - abs(p.y));
  p.y -= uVel.y * 0.03 * activeAmt * (1.0 - abs(p.x));

  float r = length(p);
  float aa = 1.35 / radius;

  // 1. Soft grounded caustic shadow (whisper-light when nestled inside the corner perch)
  vec2 sp = p - vec2(0.0, mix(0.18, 0.08, uRestMorph));
  float sr = length(sp);
  vec3 shadowTint = mix(uBaseColor, uWaveColor, uWaveStrength * 0.5);
  float shadowFalloff = exp(-sr * sr * 2.2) * (1.0 - smoothstep(0.92, 1.88, sr));
  float contactRing = exp(-pow(max(0.0, sr - 0.55), 2.0) * 3.8) * 0.5;
  float shadowAlpha = (shadowFalloff * 0.3 + contactRing * 0.12) * mix(1.0, 0.28, uRestMorph) * mix(1.0, 0.65, uDark);
  vec3 shadowCol = mix(
    mix(shadowTint * 0.82, vec3(0.14, 0.08, 0.06), 0.24),
    mix(vec3(0.0), shadowTint, 0.3),
    uDark
  );
  vec4 outCol = vec4(shadowCol, shadowAlpha);

  // 2. Inside the glass sphere (r <= 1.0)
  float sphereMask = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  if (sphereMask > 0.001) {
    float rc = min(r, 0.999);
    float z = sqrt(max(0.0001, 1.0 - rc * rc));
    vec3 N = vec3(p.x, p.y, z);
    vec3 lensBody;

    // Shared jewel bead look for seamless perched transition (zero pop at uRestMorph = 0.96)
    vec3 jewelTop = mix(uBaseColor, vec3(1.0), mix(0.46, 0.28, uDark));
    vec3 jewelCore = mix(uBgColor * mix(0.94, 1.38, uDark), uBaseColor, mix(0.36, 0.54, uDark));
    vec3 jewelBody = mix(jewelCore, jewelTop, pow(1.0 - z, 1.55));
    float jewelSpec = (1.0 - smoothstep(-0.95, 0.18, p.y)) * smoothstep(0.42, 0.96, rc) * 0.48;
    float jewelDot = 1.0 - smoothstep(0.19, 0.31, length(p));
    jewelBody = mix(jewelBody, vec3(1.0), clamp(jewelSpec + jewelDot * 0.9, 0.0, 0.92));

    if (uRestMorph > 0.96) {
      // Quiet 24px perched crystal bead (zero zooming over text, zero doc texture fetch!)
      lensBody = jewelBody;
    } else {
      // Active 58px refractive scanning / scrub orb
      float radialWarp = mix(0.66, 1.18, pow(rc, 2.35));
      vec2 docBase = uLensDocPos + p * radialWarp * radius;

      // Fast interior single-tap, RGB chromatic dispersion only along outer rim (rc > 0.6)
      vec3 docRGB;
      if (rc > 0.6) {
        float disp = 0.024 * pow(rc, 3.0);
        docRGB = vec3(
          sampleDoc(uLensDocPos + p * radialWarp * (1.0 + disp) * radius).r,
          sampleDoc(docBase).g,
          sampleDoc(uLensDocPos + p * radialWarp * (1.0 - disp) * radius).b
        );
      } else {
        docRGB = sampleDoc(docBase);
      }

      float hiMask = max(inRect(docBase, uHiRect0), inRect(docBase, uHiRect1));

      // Clean translucent chromatic absorption wave (zero noisy glitter specks!)
      float waveY = mix(1.36, -1.36, uWaveProgress);
      float distToWave = p.y - waveY;
      float waveBand = exp(-distToWave * distToWave * 3.8) * uWaveStrength;
      float waveShift = exp(-pow(distToWave + 0.32, 2.0) * 4.2) * uWaveStrength;
      float waveGlow = clamp(waveBand + waveShift * 0.78, 0.0, 1.0);

      vec3 baseVivid = mix(uBaseColor, vec3(1.0, 0.88, 0.56), (1.0 - smoothstep(-1.0, -0.3, p.y)) * 0.26);
      vec3 waveHueA = clamp(rotateHue(uWaveColor, 0.85) * 1.12 + vec3(0.2, 0.08, 0.18), 0.0, 1.0);
      vec3 waveHueB = clamp(mix(rotateHue(uWaveColor, -0.7), vec3(1.0, 0.96, 0.68), 0.64), 0.0, 1.0);
      vec3 glassTint = mix(baseVivid, waveHueA, clamp(waveShift * 0.88, 0.0, 0.88));
      glassTint = mix(glassTint, waveHueB, clamp(waveBand * 0.9, 0.0, 0.9));

      float rimThick = pow(1.0 - z, 1.55);
      float docLuma = dot(docRGB, vec3(0.299, 0.587, 0.114));

      if (uDark < 0.5) {
        float inkMask = clamp((0.91 - docLuma) * 1.95, 0.0, 1.0);
        vec3 paperGlass = mix(glassTint, mix(glassTint, vec3(1.0), 0.42), (1.0 - rimThick) * 0.44);
        paperGlass = mix(paperGlass, mix(paperGlass, uHiColor, 0.26), hiMask);
        vec3 inkGlass = mix(glassTint * 0.22, vec3(0.08, 0.04, 0.04), 0.58);
        inkGlass = mix(inkGlass, glassTint * 0.44, waveBand * 0.38);
        lensBody = mix(paperGlass, inkGlass, inkMask * mix(0.92, 0.64, rimThick * 0.45));
      } else {
        float inkMask = clamp((docLuma - 0.18) * 1.85, 0.0, 1.0);
        vec3 crystalDeep = mix(uBgColor * 0.58 + glassTint * 0.36, glassTint * 0.7, rimThick * 0.65 + waveGlow * 0.44);
        crystalDeep = mix(crystalDeep, mix(crystalDeep, uHiColor * 0.55, 0.4), hiMask);
        vec3 litInk = mix(vec3(0.98, 0.98, 1.0), mix(glassTint, vec3(1.0), 0.72), 0.32);
        lensBody = mix(crystalDeep, litInk, inkMask * mix(0.94, 0.68, rimThick * 0.4));
      }

      // Subtle glass optics: crisp Fresnel rim + meniscus (no milky hotspot)
      vec3 lightDir = normalize(vec3(0.28, -0.62, 0.73));
      float spec = pow(max(dot(N, lightDir), 0.0), 6.0) * 0.12;
      float fresnel = pow(1.0 - z, 3.6);
      float rimArc = fresnel * (0.45 + 0.55 * clamp(dot(normalize(p + vec2(0.0001)), normalize(vec2(-0.5, 0.85))) * 0.5 + 0.5, 0.0, 1.0));
      float topRim = fresnel * (1.0 - smoothstep(-0.85, 0.25, p.y)) * 0.4;
      float meniscus = smoothstep(0.88, 0.955, rc) * (1.0 - smoothstep(0.96, 1.0, rc)) * 0.24;
      lensBody *= (1.0 - meniscus * mix(0.85, 0.4, uDark));
      lensBody += vec3(1.0) * spec * mix(1.0, 0.65, uDark);
      lensBody = mix(lensBody, vec3(1.0), clamp((rimArc * 0.76 + topRim) * mix(0.88, 0.62, uDark), 0.0, 0.82));

      // 3. Minimal white blinking capsule eyes (or optical loupe reticle) while active
      if (uLoupe < 0.5) {
        float eyeVis = 1.0 - smoothstep(0.08, 0.52, uRestMorph);
        if (eyeVis > 0.01) {
          vec2 ec = p - uEyeOffset;
          float spacing = 0.205;
          float gazeX = uEyeOffset.x;
          float wL = 0.118 * (1.0 - 0.26 * clamp(-gazeX * 2.2, 0.0, 0.7));
          float wR = 0.118 * (1.0 - 0.26 * clamp(gazeX * 2.2, 0.0, 0.7));
          float openH = mix(0.215, 0.11, uSquint);
          float eyeH = mix(openH, 0.03, uBlink);
          float eyeR = min(min(wL, wR), eyeH) * mix(0.55, 0.95, uBlink);
          float dL = sdRoundBox(ec - vec2(-spacing, -gazeX * 0.03), vec2(wL, eyeH), eyeR);
          float dR = sdRoundBox(ec - vec2(spacing, gazeX * 0.03), vec2(wR, eyeH), eyeR);
          float dEyes = min(dL, dR);
          float eyeShadow = (1.0 - smoothstep(-0.01, 0.055, min(
            sdRoundBox(ec - vec2(-spacing, -gazeX * 0.03 + 0.025), vec2(wL, eyeH), eyeR),
            sdRoundBox(ec - vec2(spacing, gazeX * 0.03 + 0.025), vec2(wR, eyeH), eyeR)
          ))) * 0.16 * eyeVis;
          lensBody *= (1.0 - eyeShadow);
          float eyeMask = (1.0 - smoothstep(-aa * 0.6, aa * 1.1, dEyes)) * eyeVis;
          lensBody = mix(lensBody, vec3(1.0), eyeMask);
        }
      } else {
        float retVis = 1.0 - smoothstep(0.08, 0.52, uRestMorph);
        if (retVis > 0.01) {
          vec2 lp = p - uEyeOffset * 0.28;
          float ringDist = abs(length(lp) - 0.34) - 0.014;
          float angle = abs(atan(lp.y, lp.x));
          float gapMask = step(0.32, abs(angle - 0.7854)) * step(0.32, abs(angle - 2.3562));
          float brackets = (1.0 - smoothstep(-aa * 0.4, aa * 1.1, ringDist)) * (1.0 - gapMask);
          float centerDot = 1.0 - smoothstep(0.042 - aa, 0.042 + aa, length(lp));
          lensBody = mix(lensBody, vec3(1.0), clamp((brackets * 0.72 + centerDot * 0.85) * retVis, 0.0, 0.9));
        }
      }

      if (uRestMorph > 0.01) {
        lensBody = mix(lensBody, jewelBody, smoothstep(0.28, 0.96, uRestMorph));
      }
    }

    // Exact Porter-Duff source-over compositing
    float aS = sphereMask;
    float aD = outCol.a;
    float finalAlpha = clamp(aS + aD * (1.0 - aS), 0.0, 1.0);
    vec3 finalRgb = (lensBody * aS + outCol.rgb * aD * (1.0 - aS)) / max(finalAlpha, 0.0001);
    outCol = vec4(finalRgb, finalAlpha);
  }

  // Premultiplied, so an empty pixel is exactly zero. Safari adds any colour left in it to the page as a pale square.
  fragColor = vec4(clamp(outCol.rgb, 0.0, 1.0) * outCol.a, outCol.a);
}
`;

export class EvidenceOrbGL {
  private gl: WebGL2RenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private texture: WebGLTexture | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private uniforms: Record<string, WebGLUniformLocation | null> = {};
  private ready = false;
  private texW = 2;
  private texH = 2;

  constructor(private canvas: HTMLCanvasElement) {
    this.init();
  }

  private init() {
    const gl = this.canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;
    this.gl = gl;

    const vs = this.compile(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = this.compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }
    this.program = prog;
    this.vao = gl.createVertexArray();

    const names = [
      "uDocTex",
      "uDocSize",
      "uLensDocPos",
      "uRadius",
      "uCanvasHalf",
      "uRestMorph",
      "uVel",
      "uEyeOffset",
      "uBlink",
      "uSquint",
      "uWaveProgress",
      "uWaveStrength",
      "uPulse",
      "uDark",
      "uLoupe",
      "uBaseColor",
      "uWaveColor",
      "uBgColor",
      "uHiRect0",
      "uHiRect1",
      "uHiColor",
    ];
    for (const n of names) this.uniforms[n] = gl.getUniformLocation(prog, n);

    const tex = gl.createTexture();
    if (!tex) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([250, 250, 248, 255]),
    );
    this.texture = tex;
    this.ready = true;
  }

  private compile(
    gl: WebGL2RenderingContext,
    type: number,
    src: string,
  ): WebGLShader | null {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  isReady() {
    return this.ready;
  }

  uploadMirror(
    mirrorCanvas: HTMLCanvasElement,
    cssWidth: number,
    cssHeight: number,
  ) {
    const gl = this.gl;
    if (!gl || !this.ready || !this.texture) return;
    this.texW = Math.max(1, cssWidth);
    this.texH = Math.max(1, cssHeight);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      mirrorCanvas,
    );
  }

  render(state: OrbRenderState, canvasCssSize: number, dpr: number) {
    const gl = this.gl;
    if (!gl || !this.ready || !this.program || !this.texture) return;

    const scale = Math.min(dpr, 1.5);
    const px = Math.max(2, Math.round(canvasCssSize * scale));
    if (this.canvas.width !== px || this.canvas.height !== px) {
      this.canvas.width = px;
      this.canvas.height = px;
    }

    gl.viewport(0, 0, px, px);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);

    const u = this.uniforms;
    gl.uniform1i(u.uDocTex, 0);
    gl.uniform2f(u.uDocSize, this.texW, this.texH);
    gl.uniform2f(u.uLensDocPos, state.docX, state.docY);
    gl.uniform1f(u.uRadius, state.radius);
    gl.uniform1f(u.uCanvasHalf, canvasCssSize * 0.5);
    gl.uniform1f(u.uRestMorph, state.restMorph);
    gl.uniform2f(u.uVel, state.velX, state.velY);
    gl.uniform2f(u.uEyeOffset, state.eyeX, state.eyeY);
    gl.uniform1f(u.uBlink, state.blink);
    gl.uniform1f(u.uSquint, state.squint);
    gl.uniform1f(u.uWaveProgress, state.waveProgress);
    gl.uniform1f(u.uWaveStrength, state.waveStrength);
    gl.uniform1f(u.uPulse, state.pulse);
    gl.uniform1f(u.uDark, state.dark);
    gl.uniform1f(u.uLoupe, state.loupe);
    gl.uniform3f(
      u.uBaseColor,
      state.baseColor[0],
      state.baseColor[1],
      state.baseColor[2],
    );
    gl.uniform3f(
      u.uWaveColor,
      state.waveColor[0],
      state.waveColor[1],
      state.waveColor[2],
    );
    gl.uniform3f(
      u.uBgColor,
      state.bgColor[0],
      state.bgColor[1],
      state.bgColor[2],
    );

    const r0 = state.hiRects[0];
    const r1 = state.hiRects[1];
    gl.uniform4f(
      u.uHiRect0,
      r0 ? r0.x : 0,
      r0 ? r0.y : 0,
      r0 ? r0.w : 0,
      r0 ? r0.h : 0,
    );
    gl.uniform4f(
      u.uHiRect1,
      r1 ? r1.x : 0,
      r1 ? r1.y : 0,
      r1 ? r1.w : 0,
      r1 ? r1.h : 0,
    );
    gl.uniform3f(
      u.uHiColor,
      state.hiColor[0],
      state.hiColor[1],
      state.hiColor[2],
    );

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    const gl = this.gl;
    if (gl) {
      if (this.texture) gl.deleteTexture(this.texture);
      if (this.vao) gl.deleteVertexArray(this.vao);
      if (this.program) gl.deleteProgram(this.program);
    }
    this.ready = false;
    this.gl = null;
  }
}

/* ── Featherweight 2D Overlay: Slow Agent Cursors + Single Hairline Transfer Pulse + Gutter Conflict Bracket ── */

export function drawOverlayCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  scrollTop: number,
  orbDocX: number,
  orbDocY: number,
  cursors: AgentCursor[],
  pulses: TransferPulse[],
  conflict: GutterConflict | null,
  dark: boolean,
  dpr: number,
  hadContent: boolean,
): boolean {
  const hasContent =
    cursors.length > 0 || pulses.length > 0 || Boolean(conflict);
  if (!hasContent && !hadContent) return false;

  const scale = Math.min(dpr, 1.5);
  const pw = Math.max(2, Math.round(width * scale));
  const ph = Math.max(2, Math.round(height * scale));
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  ctx.clearRect(0, 0, pw, ph);
  if (!hasContent) return false;

  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(0, -scrollTop);

  // 1. Clean left-gutter conflict bracket (never crossing over prose)
  if (conflict && conflict.alpha > 0.01) {
    const { y1, y2, activeEnd, color, alpha } = conflict;
    const topY = Math.min(y1, y2);
    const botY = Math.max(y1, y2);
    const railX = 11;
    const armX = 21;
    const r = 6;

    ctx.save();
    ctx.strokeStyle = rgbCss(color, alpha * (dark ? 0.74 : 0.68));
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(armX, topY);
    ctx.lineTo(railX + r, topY);
    ctx.quadraticCurveTo(railX, topY, railX, topY + r);
    ctx.lineTo(railX, botY - r);
    ctx.quadraticCurveTo(railX, botY, railX + r, botY);
    ctx.lineTo(armX, botY);
    ctx.stroke();

    ctx.fillStyle = rgbCss(color, alpha * 0.95);
    ctx.beginPath();
    ctx.arc(armX, y1, activeEnd === 0 ? 3.2 : 2.2, 0, Math.PI * 2);
    ctx.arc(armX, y2, activeEnd === 1 ? 3.2 : 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. Deliberate agent cursors slowly highlighting phrases
  for (const cur of cursors) {
    if (cur.alpha <= 0.01) continue;
    for (const r of cur.painted) {
      if (r.w <= 0.5) continue;
      ctx.fillStyle = rgbCss(cur.color, (dark ? 0.16 : 0.11) * cur.alpha);
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = rgbCss(cur.color, (dark ? 0.85 : 0.75) * cur.alpha);
      ctx.fillRect(r.x, r.y + r.h - 1.5, r.w, 1.5);
    }

    ctx.save();
    ctx.globalAlpha = cur.alpha;
    ctx.fillStyle = rgbCss(cur.color, 0.96);
    ctx.fillRect(cur.x - 0.75, cur.y - 16, 1.5, 18);

    ctx.translate(cur.x, cur.y + 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(10.5, 6.8);
    ctx.lineTo(5.0, 7.6);
    ctx.lineTo(2.6, 12.2);
    ctx.closePath();
    ctx.fillStyle = rgbCss(cur.color, 0.96);
    ctx.fill();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = dark ? "rgba(18,18,22,0.92)" : "rgba(255,255,255,0.96)";
    ctx.stroke();

    if (cur.label) {
      ctx.font =
        "500 9.5px ui-sans-serif, system-ui, -apple-system, sans-serif";
      const tw = ctx.measureText(cur.label).width;
      const px = 10;
      const py = 9.5;
      ctx.fillStyle = rgbCss(cur.color, 0.94);
      ctx.beginPath();
      ctx.roundRect(px, py, tw + 9, 15, 4);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "middle";
      ctx.fillText(cur.label, px + 4.5, py + 7.7);
    }
    ctx.restore();
  }

  // 3. Single razor-clean hairline light-pulse curving from a finished clause into the orb (ZERO jumping sparkles!)
  if (pulses.length > 0) {
    ctx.lineCap = "round";
    for (const pl of pulses) {
      const p = Math.max(0, Math.min(1, pl.t / pl.duration));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const fade = Math.min(1, p * 5) * (1 - Math.max(0, (p - 0.78) / 0.22));
      if (fade <= 0.01) continue;

      const evalQ = (u: number): [number, number] => {
        const k = 1 - u;
        return [
          k * k * pl.x0 + 2 * k * u * pl.cx + u * u * orbDocX,
          k * k * pl.y0 + 2 * k * u * pl.cy + u * u * orbDocY,
        ];
      };

      // Faint continuous hairline filament connecting phrase -> orb
      ctx.strokeStyle = rgbCss(pl.color, fade * (dark ? 0.2 : 0.14));
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pl.x0, pl.y0);
      ctx.quadraticCurveTo(pl.cx, pl.cy, orbDocX, orbDocY);
      ctx.stroke();

      // Single crisp curved light-pulse gliding smoothly along the hairline arc
      const uStart = Math.max(0, e - 0.28);
      const uMid = Math.max(0, e - 0.12);
      const drawArcSpan = (uA: number, uB: number, steps: number) => {
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const [px, py] = evalQ(uA + ((uB - uA) * s) / steps);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      };

      ctx.strokeStyle = rgbCss(pl.color, fade * 0.44);
      ctx.lineWidth = 1.4;
      drawArcSpan(uStart, uMid, 5);

      ctx.strokeStyle = rgbCss(
        dark ? mixRgb(pl.color, [1, 1, 1], 0.36) : pl.color,
        fade * 0.92,
      );
      ctx.lineWidth = 1.85;
      drawArcSpan(uMid, e, 5);

      const [hx, hy] = evalQ(e);
      ctx.fillStyle = rgbCss(
        dark ? [1, 1, 1] : mixRgb(pl.color, [1, 1, 1], 0.25),
        fade * 0.95,
      );
      ctx.beginPath();
      ctx.arc(hx, hy, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
  return true;
}
