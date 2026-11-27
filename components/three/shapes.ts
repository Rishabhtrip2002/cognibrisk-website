/**
 * Particle target layouts for the Neural Core. Each returns a Float32Array of xyz triplets,
 * all with the same particle count so the vertex shader can morph between them.
 */

const rand = mulberry32(7);

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sphere(n: number, r = 1.75) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const shell = rand() < 0.82;
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const rr = shell ? r * (0.97 + rand() * 0.06) : r * Math.cbrt(rand()) * 0.8;
    out[i * 3] = Math.cos(th) * rad * rr;
    out[i * 3 + 1] = y * rr;
    out[i * 3 + 2] = Math.sin(th) * rad * rr;
  }
  return out;
}

/** Rounded-rectangle perimeter point at parameter t∈[0,1). */
function roundedRect(t: number, w: number, h: number, cr: number): [number, number] {
  const sw = w - 2 * cr;
  const sh = h - 2 * cr;
  const arc = (Math.PI / 2) * cr;
  const total = 2 * sw + 2 * sh + 4 * arc;
  let d = t * total;
  const segs: [number, (u: number) => [number, number]][] = [
    [sw, (u) => [-sw / 2 + u, h / 2]],
    [arc, (u) => corner(sw / 2, sh / 2, 0, u / cr)],
    [sh, (u) => [w / 2, sh / 2 - u]],
    [arc, (u) => corner(sw / 2, -sh / 2, -Math.PI / 2, u / cr)],
    [sw, (u) => [sw / 2 - u, -h / 2]],
    [arc, (u) => corner(-sw / 2, -sh / 2, Math.PI, u / cr)],
    [sh, (u) => [-w / 2, -sh / 2 + u]],
    [arc, (u) => corner(-sw / 2, sh / 2, Math.PI / 2, u / cr)],
  ];
  function corner(cx: number, cy: number, start: number, a: number): [number, number] {
    const ang = start + Math.PI / 2 - a;
    return [cx + Math.cos(ang) * cr, cy + Math.sin(ang) * cr];
  }
  for (const [len, fn] of segs) {
    if (d <= len) return fn(d);
    d -= len;
  }
  return [-sw / 2, h / 2];
}

export function phone(n: number) {
  const out = new Float32Array(n * 3);
  const w = 1.7,
    h = 3.4,
    depth = 0.22,
    cr = 0.32;
  for (let i = 0; i < n; i++) {
    const p = rand();
    let x = 0,
      y = 0,
      z = 0;
    if (p < 0.42) {
      // body outline, front & back with a little thickness
      [x, y] = roundedRect(rand(), w, h, cr);
      z = (rand() < 0.5 ? -1 : 1) * depth * 0.5 + (rand() - 0.5) * 0.03;
    } else if (p < 0.52) {
      // side walls
      [x, y] = roundedRect(rand(), w, h, cr);
      z = (rand() - 0.5) * depth;
    } else if (p < 0.6) {
      // notch / camera island
      const a = rand() * Math.PI * 2;
      x = Math.cos(a) * 0.28 * (0.9 + rand() * 0.1);
      y = h / 2 - 0.26 + Math.sin(a) * 0.07;
      z = depth * 0.5 + 0.02;
    } else {
      // app-icon grid on screen: 3 × 4 rounded squares
      const col = Math.floor(rand() * 3);
      const row = Math.floor(rand() * 4);
      const s = 0.34;
      const cx = (col - 1) * 0.5;
      const cy = 0.85 - row * 0.55;
      [x, y] = roundedRect(rand(), s, s, 0.08);
      x += cx;
      y += cy;
      z = depth * 0.5 + 0.03;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

export function cubeGrid(n: number) {
  const out = new Float32Array(n * 3);
  const size = 0.62;
  const gap = 0.92;
  const edges: [number[], number[]][] = [];
  // 12 edges of a unit cube [-0.5, 0.5]
  const v = [-0.5, 0.5];
  for (const a of v)
    for (const b of v) {
      edges.push([
        [-0.5, a, b],
        [0.5, a, b],
      ]);
      edges.push([
        [a, -0.5, b],
        [a, 0.5, b],
      ]);
      edges.push([
        [a, b, -0.5],
        [a, b, 0.5],
      ]);
    }
  for (let i = 0; i < n; i++) {
    const cx = (Math.floor(rand() * 3) - 1) * gap;
    const cy = (Math.floor(rand() * 3) - 1) * gap;
    const cz = (Math.floor(rand() * 3) - 1) * gap;
    const [s, e] = edges[Math.floor(rand() * edges.length)]!;
    const t = rand();
    out[i * 3] = cx + (s[0]! + (e[0]! - s[0]!) * t) * size;
    out[i * 3 + 1] = cy + (s[1]! + (e[1]! - s[1]!) * t) * size;
    out[i * 3 + 2] = cz + (s[2]! + (e[2]! - s[2]!) * t) * size;
  }
  return out;
}

/** Flat ribbons; the vertex shader animates Y into a living voice waveform. */
export function wave(n: number) {
  const out = new Float32Array(n * 3);
  const ribbons = 7;
  for (let i = 0; i < n; i++) {
    const r = i % ribbons;
    out[i * 3] = (rand() - 0.5) * 5.2;
    out[i * 3 + 1] = (rand() - 0.5) * 0.04;
    out[i * 3 + 2] = (r - (ribbons - 1) / 2) * 0.16 + (rand() - 0.5) * 0.03;
  }
  return out;
}

export { rand as seededRandom };
