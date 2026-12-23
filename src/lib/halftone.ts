export type HalftoneState = {
  /** 0–1: faint grey dots of the picture fade in. */
  grey: number;
  /** 0–1: a band of colour dots travels bottom to top and leaves the photo behind it. */
  sweep: number;
  /** 0–1: the whole photo breaks into shrinking colour dots. */
  melt: number;
};

/** Where the photo is revealed up to, as a distance from the top (1 = nothing shown). */
export function sweepFront(sweep: number) {
  return 1.2 - sweep * 1.5;
}

const BAND = 0.22;

/** Draws a picture as a dot screen on a canvas laid over it. */
export function createHalftone(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  let data: Uint8ClampedArray | null = null;
  let cols = 0;
  let rows = 0;
  let cell = 6;
  let dpr = 1;

  function measure() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!ctx || !w || !h || !img.complete || !img.naturalWidth) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    cell = Math.max(5, Math.round(w / 95));
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const o = off.getContext("2d", { willReadFrequently: true });
    if (!o) return;
    try {
      o.drawImage(img, 0, 0, w / cell, h / cell);
      data = o.getImageData(0, 0, cols, rows).data;
    } catch {
      data = null;
    }
  }

  function draw(s: HalftoneState) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!data || (s.melt <= 0 && (s.sweep >= 1 || (s.sweep <= 0 && s.grey <= 0)))) return;
    const front = sweepFront(s.sweep);
    const TAU = Math.PI * 2;
    const grey: number[] = [];
    for (let r = 0; r < rows; r++) {
      const v = (r + 0.5) / rows;
      const d = (v - front) / BAND;
      if (s.melt <= 0 && d >= 1) break;
      for (let c = 0; c < cols; c++) {
        const k = (r * cols + c) * 4;
        const a = (data[k + 3] ?? 0) / 255;
        if (a < 0.1) continue;
        const R = data[k] ?? 0;
        const G = data[k + 1] ?? 0;
        const B = data[k + 2] ?? 0;
        const x = (c + 0.5) * cell;
        const y = (r + 0.5) * cell;
        if (s.melt > 0 || d >= 0) {
          const rad = s.melt > 0 ? cell * (0.78 - 0.52 * s.melt) : cell * (0.3 + 0.5 * d);
          ctx.fillStyle = `rgba(${Math.round(R * 0.86)},${Math.round(G * 0.84)},${Math.round(B * 0.82)},${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, TAU);
          ctx.fill();
        } else {
          const lum = ((0.3 * R + 0.59 * G + 0.11 * B) / 255) * a;
          const rad = cell * 0.5 * Math.sqrt(lum) * s.grey;
          if (rad > 0.35) grey.push(x, y, rad);
        }
      }
    }
    if (grey.length) {
      ctx.fillStyle = `rgba(232,232,232,${(0.75 * s.grey).toFixed(2)})`;
      ctx.beginPath();
      for (let i = 0; i < grey.length; i += 3) {
        const x = grey[i] ?? 0;
        const y = grey[i + 1] ?? 0;
        const rad = grey[i + 2] ?? 0;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, TAU);
      }
      ctx.fill();
    }
  }

  return { measure, draw };
}
