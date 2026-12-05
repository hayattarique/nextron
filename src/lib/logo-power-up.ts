/**
 * "Power Up": the logo switches on piece by piece. See globals.css for the timeline.
 *
 * The pieces are cut once per page, on the client, from the logo image the page already loaded (so they cost no
 * extra download), and are shared by every logo on it.
 * Glows are baked into small images here, so the animation itself only moves and fades ready-made layers.
 * All coordinates are in the PNG's own pixels (640 × 369).
 */

type Point = [number, number];
type Piece = { c: HTMLCanvasElement; x: number; y: number; w: number; h: number };
export type Layer = { url: string; x: number; y: number; w: number; h: number };
export type LogoLayers = Record<string, Layer>;

const W = 640;
const H = 369;

const P = (s: string) => s.split(' ').map((p) => p.split(',').map(Number) as Point);
const R4 = (x0: number, x1: number): Point[] => [[x0, 340], [x1, 340], [x1, 369], [x0, 369]];

const HALF_L = P('0,0 392,0 370,82 357,108 343,160 318,205 300,242 0,242');
const HALF_R = P('392,0 640,0 640,242 300,242 318,205 343,160 357,108 370,82');
const BOLT = P('182,169 226,148 268,128 299,53 338,128 352,112 408,99 552,71 552,87 408,124 360,138 337,182 304,180 283,147 251,151 228,160 186,176');
/** Cuts between the letters of NEXTRON, following the slant of each letter. */
const CUTS: Point[][] = [
  [[-20, 252], [-40, 342]],
  [[99, 252], [97, 271], [89, 331], [87, 342]],
  [[186, 252], [182, 275], [180, 300], [160, 331], [156, 342]],
  [[279, 252], [278, 280], [285, 331], [288, 342]],
  [[372, 252], [367, 271], [352, 331], [349, 342]],
  [[476, 252], [468, 271], [447, 331], [444, 342]],
  [[553, 252], [552, 271], [534, 331], [531, 342]],
  [[700, 252], [680, 342]],
];
const LETTERS = CUTS.slice(0, -1).map((a, i) => a.concat(CUTS[i + 1].slice().reverse()));
/** The tagline: its dark band, the orange line on each side, and PRECISION / IN / EVERY / SIGNAL. */
const TAG_PLATE = R4(76, 544);
const TAG_LINE_L = R4(0, 76);
const TAG_LINE_R = R4(544, 640);
const TAG_WORDS = [R4(76, 255), R4(255, 300), R4(300, 417), R4(417, 544)];

function bbox(poly: Point[]) {
  const xs = poly.map((p) => Math.max(0, Math.min(W, p[0])));
  const ys = poly.map((p) => Math.max(0, Math.min(H, p[1])));
  const x = Math.floor(Math.min(...xs));
  const y = Math.floor(Math.min(...ys));
  return { x, y, w: Math.ceil(Math.max(...xs)) - x, h: Math.ceil(Math.max(...ys)) - y };
}

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function context(c: HTMLCanvasElement) {
  return c.getContext('2d', { willReadFrequently: false })!;
}

function trace(ctx: CanvasRenderingContext2D, poly: Point[]) {
  ctx.beginPath();
  poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/** One piece of the logo, in its own small canvas. */
function cut(img: CanvasImageSource, poly: Point[], hole?: Point[]): Piece {
  const b = bbox(poly);
  const c = canvas(b.w, b.h);
  const ctx = context(c);
  ctx.translate(-b.x, -b.y);
  trace(ctx, poly);
  ctx.clip();
  ctx.drawImage(img, 0, 0, W, H);
  if (hole) {
    ctx.globalCompositeOperation = 'destination-out';
    trace(ctx, hole);
    ctx.fill();
  }
  return { c, ...b };
}

/** A soft glow around a piece, drawn once with a canvas shadow instead of a live blur filter. */
function glow(piece: Piece, color: string, blur: number, passes: number, pad: number, tint?: string): Piece {
  const c = canvas(piece.w + pad * 2, piece.h + pad * 2);
  const ctx = context(c);
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = 10000;
  for (let i = 0; i < passes; i++) ctx.drawImage(piece.c, pad - 10000, pad);
  if (tint) {
    ctx.shadowColor = 'transparent';
    const t = canvas(piece.w, piece.h);
    const tc = context(t);
    tc.drawImage(piece.c, 0, 0);
    tc.globalCompositeOperation = 'source-atop';
    tc.fillStyle = tint;
    tc.fillRect(0, 0, piece.w, piece.h);
    ctx.drawImage(t, pad, pad);
  }
  return { c, x: piece.x - pad, y: piece.y - pad, w: piece.w + pad * 2, h: piece.h + pad * 2 };
}

/** The letters with a warm halo baked around them and the letters themselves drawn crisp on top. */
function halo(piece: Piece, color: string, blur: number, passes: number, pad: number): Piece {
  const g = glow(piece, color, blur, passes, pad);
  context(g.c).drawImage(piece.c, pad, pad);
  return g;
}

/** A rectangle out of a piece that was already cut. */
function sub(piece: Piece, poly: Point[]): Piece {
  const b = bbox(poly);
  const c = canvas(b.w, b.h);
  context(c).drawImage(piece.c, piece.x - b.x, piece.y - b.y);
  return { c, ...b };
}

/** How much of a pixel is tagline lettering: the letters are bright yellow, the band they sit on is dark brown. */
const letterAmount = (r: number, g: number, a: number) => (a < 60 ? 0 : Math.max(0, Math.min(1, (r + g - 180) / 160)));

/** Splits the tagline into the band with the letters painted out, and the letters on their own. */
function splitTagline(img: CanvasImageSource) {
  const b = bbox(TAG_PLATE);
  const c = canvas(b.w, b.h);
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, -b.x, -b.y, W, H);
  const d = ctx.getImageData(0, 0, b.w, b.h).data;
  const plate = new ImageData(new Uint8ClampedArray(d), b.w, b.h);
  const letters = new ImageData(new Uint8ClampedArray(d), b.w, b.h);
  const amount = new Float32Array(b.w * b.h);
  for (let i = 0; i < amount.length; i++) amount[i] = letterAmount(d[i * 4], d[i * 4 + 1], d[i * 4 + 3]);

  // A letter pixel, or within 2 px of one: painted over with the band colour on either side.
  const near = new Uint8Array(b.w * b.h);
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      if (!amount[y * b.w + x]) continue;
      for (let j = -1; j <= 1; j++)
        for (let k = -2; k <= 2; k++) {
          const yy = y + j;
          const xx = x + k;
          if (yy >= 0 && yy < b.h && xx >= 0 && xx < b.w) near[yy * b.w + xx] = 1;
        }
    }

  for (let y = 0; y < b.h; y++) {
    for (let x = 0; x < b.w; x++) {
      const p = y * b.w + x;
      letters.data[p * 4 + 3] = Math.round(d[p * 4 + 3] * amount[p]);
      if (!near[p]) continue;
      let l = x;
      let r = x;
      while (l > 0 && near[y * b.w + l]) l--;
      while (r < b.w - 1 && near[y * b.w + r]) r++;
      const f = r > l ? (x - l) / (r - l) : 0;
      for (let k = 0; k < 4; k++) plate.data[p * 4 + k] = d[(y * b.w + l) * 4 + k] * (1 - f) + d[(y * b.w + r) * 4 + k] * f;
    }
  }

  const pc = canvas(b.w, b.h);
  pc.getContext('2d')!.putImageData(plate, 0, 0);
  const lc = canvas(b.w, b.h);
  lc.getContext('2d')!.putImageData(letters, 0, 0);
  return { plate: { c: pc, ...b }, letters: { c: lc, ...b } };
}

const toLayer = (p: Piece) =>
  new Promise<Layer>((resolve, reject) =>
    p.c.toBlob((blob) => (blob ? resolve({ url: URL.createObjectURL(blob), x: p.x, y: p.y, w: p.w, h: p.h }) : reject(new Error('toBlob'))), 'image/png'),
  );

async function prepare(src: string): Promise<LogoLayers> {
  const img = new Image();
  img.src = src;
  await img.decode(); // already downloaded: the logo on the page uses the same file
  const L = cut(img, HALF_L, BOLT);
  const R = cut(img, HALF_R, BOLT);
  const B = cut(img, BOLT);
  const tag = splitTagline(img);
  const pieces: Record<string, Piece> = {
    L,
    R,
    B,
    Lb: glow(L, 'rgba(200,225,255,.9)', 10, 1, 14, 'rgba(215,232,255,.8)'),
    Rb: glow(R, 'rgba(220,232,255,.9)', 10, 1, 14, 'rgba(235,242,255,.8)'),
    G: glow(B, 'rgba(255,138,0,1)', 16, 2, 28),
    Tp: tag.plate,
    TL: cut(img, TAG_LINE_L),
    TR: cut(img, TAG_LINE_R),
    Tg: halo(tag.letters, 'rgba(255,165,30,1)', 9, 2, 18),
    Tb: glow(tag.letters, 'rgba(255,215,130,.9)', 6, 1, 12, 'rgba(255,246,220,.95)'),
  };
  LETTERS.forEach((poly, i) => (pieces[`l${i}`] = cut(img, poly)));
  TAG_WORDS.forEach((poly, i) => (pieces[`w${i}`] = sub(tag.letters, poly)));
  const keys = Object.keys(pieces);
  const layers = await Promise.all(keys.map((k) => toLayer(pieces[k])));
  return Object.fromEntries(keys.map((k, i) => [k, layers[i]]));
}

let shared: { src: string; layers: Promise<LogoLayers> } | undefined;

/** The logo's layers, made once per page and shared by every logo on it. `src` may be any size of the logo. */
export function logoLayers(src: string) {
  if (shared && shared.src === src) return shared.layers;
  const layers = prepare(src);
  const entry = { src, layers };
  layers.catch(() => {
    if (shared === entry) shared = undefined;
  });
  shared = entry;
  return layers;
}

const img = (a: Layer, cls: string, style = '') =>
  `<img class="${cls}" src="${a.url}" alt="" draggable="false" style="left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;${style}">`;

/** What sits under the finished logo: the pieces that assemble it, and the glow behind the bolt. */
export function backLayers(A: LogoLayers) {
  const b = A.B;
  return [
    img(A.L, 'nx-L nx-temp'),
    img(A.Lb, 'nx-Lb nx-temp'),
    img(A.R, 'nx-R nx-temp'),
    img(A.Rb, 'nx-Rb nx-temp'),
    img(A.G, 'nx-G'),
    `<span class="nx-Bw nx-temp" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px">${img(b, '', 'left:0;top:0')}</span>`,
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => img(A[`l${i}`], 'nx-ltr nx-temp', `--i:${i}`)),
    img(A.Tp, 'nx-Tp nx-temp'),
    img(A.TL, 'nx-TL nx-temp'),
    img(A.TR, 'nx-TR nx-temp'),
    ...[0, 1, 2, 3].map((i) => img(A[`w${i}`], 'nx-Tw nx-temp', `--i:${i}`)),
  ].join('');
}

/** What sits over the finished logo: the shine, the sparks and the tagline glow. */
export function frontLayers(A: LogoLayers) {
  return [
    '<span class="nx-shine nx-temp"><span></span></span>',
    '<span class="nx-spark"></span>',
    img(A.Tg, 'nx-Tg'),
    img(A.Tb, 'nx-Tb nx-temp'),
    '<span class="nx-tip nx-tip-l"></span>',
    '<span class="nx-tip nx-tip-r"></span>',
  ].join('');
}
