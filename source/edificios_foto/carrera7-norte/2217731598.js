export const medidas = { ancho: 6.0, fondo: 14.9, alto: 3.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RZ = 8.5;
  const h = z => z < RZ ? 3.0 + (z / RZ) * 0.9 : 3.9 - ((z - RZ) / 6.4) * 0.9;
  const zb = x => 14.4 + x * 0.5 / 6;
  const BR = 0xa79c6c, SIDE = 0x9a7a60, COP = 0x6f5a4a, FE = 0x2c3532, WHITE = 0xd9d8d2;

  // x0, x1, front z at x0, front z at x1, street wall height, wall colour
  const segs = [
    { x0: 0, x1: 2, z0: 0.0, z1: 0.3, w: 2.1, c: 0x8d9a86 },
    { x0: 2, x1: 4, z0: 2.3, z1: 2.6, w: 2.6, c: BR },
    { x0: 4, x1: 6, z0: 10.6, z1: 10.9, w: 2.6, c: 0x9c9670 }
  ];
  const zf = (s, x) => s.z0 + (s.z1 - s.z0) * (x - s.x0) / (s.x1 - s.x0);

  // painted polygon on the oblique street wall
  const poly = (s, pts, color, off) => {
    const P = pts.map(p => [p[0], p[1], zf(s, p[0]) - off]);
    cuad(P[0], P[1], P[2], P[3], 'liso', color);
  };
  const disco = (s, cx, cy, rx, ry, color, off) => {
    const n = 14, pt = k => {
      const a = k * Math.PI * 2 / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    };
    for (let k = 0; k < n; k += 2) poly(s, [[cx, cy], pt(k), pt(k + 1), pt(k + 2)], color, off);
  };

  for (const s of segs) {
    const { x0, x1, z0, z1, w } = s;
    // main volume behind the street wall
    caja(x0, x1, 0, 3.0, z1, 14.35, 'ladrillo', SIDE);
    const hf = h(z1);
    if (hf > 3.02) pano('frente', x0, x1, 3.0, hf, z1, 'liso', WHITE);

    // oblique painted brick wall, its left return and coping
    cuad([x0, 0, z0], [x1, 0, z1], [x1, w, z1], [x0, w, z0], 'ladrillo', s.c);
    pano('izq', z0, z1, 0, w, x0, 'ladrillo', s.c);
    cuad([x0, w, z0], [x1, w, z1], [x1, w, z1 + 0.02], [x0, w, z1 + 0.02], 'concreto', COP);
    cuad([x0, w - 0.09, z0 - 0.02], [x1, w - 0.09, z1 - 0.02], [x1, w + 0.01, z1 - 0.02], [x0, w + 0.01, z0 - 0.02], 'ladrillo', COP);
    // darker weathered base
    cuad([x0, 0, z0 - 0.012], [x1, 0, z1 - 0.012], [x1, 0.22, z1 - 0.012], [x0, 0.22, z0 - 0.012], 'ladrillo', 0x5d5a4c);

    // clerestory glass between wall and roof
    ventana('frente', x0 + 0.1, x1 - 0.1, w + 0.08, Math.min(hf - 0.1, 3.42), z1,
      { vidrio: 0x6f8490, marco: 0x8b8f8e, grosor: 0.05, saliente: 0.04, nx: 4 });

    // metal fence and spikes on top of the wall
    const top = w < 2.5 ? 2.92 : 2.95;
    const n = w < 2.5 ? 14 : 10;
    for (let i = 0; i < n; i++) {
      const x = x0 + 0.07 + i * (x1 - x0 - 0.14) / (n - 1);
      const z = zf(s, x) + 0.01;
      caja(x - 0.011, x + 0.011, w - 0.03, top, z, z + 0.022, 'metal', FE);
    }
    const rails = w < 2.5 ? [2.22, 2.76] : [2.71];
    for (const y of rails)
      cuad([x0, y, z0 + 0.008], [x1, y, z1 + 0.008], [x1, y + 0.035, z1 + 0.008], [x0, y + 0.035, z0 + 0.008], 'metal', FE);
  }

  // ---- Murals ----
  // left section: large pale flower with teal leaves
  const A = segs[0];
  poly(A, [[0.05, 1.72], [0.75, 1.55], [0.95, 1.9], [0.3, 1.98]], 0x4b8a78, 0.014);
  poly(A, [[1.05, 1.85], [1.5, 1.5], [1.95, 1.65], [1.6, 1.95]], 0x3f7f72, 0.014);
  poly(A, [[0.05, 0.3], [0.5, 0.35], [0.45, 0.7], [0.05, 0.85]], 0x55796d, 0.014);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 + 0.2, b = 0.3;
    const cx = 1.0, cy = 1.05;
    poly(A, [
      [cx, cy],
      [cx + 0.5 * Math.cos(a - b), cy + 0.45 * Math.sin(a - b)],
      [cx + 0.83 * Math.cos(a), cy + 0.74 * Math.sin(a)],
      [cx + 0.5 * Math.cos(a + b), cy + 0.45 * Math.sin(a + b)]
    ], k % 2 ? 0xb4b8b2 : 0xa1a8a5, 0.018);
  }
  disco(A, 1.0, 1.05, 0.15, 0.14, 0x6c7478, 0.022);

  // central section: toucan
  const B = segs[1];
  disco(B, 2.62, 1.08, 0.5, 0.78, 0x20242a, 0.014);
  disco(B, 2.64, 1.05, 0.42, 0.68, 0xb9a836, 0.018);
  poly(B, [[2.35, 1.6], [2.55, 1.88], [2.95, 1.86], [3.02, 1.62]], 0x1c2026, 0.022);
  disco(B, 2.76, 1.52, 0.13, 0.12, 0xa9c0b4, 0.026);
  disco(B, 2.77, 1.52, 0.05, 0.05, 0x15181c, 0.03);
  poly(B, [[2.92, 1.27], [3.7, 1.17], [3.62, 1.6], [2.95, 1.76]], 0x1d2733, 0.022);
  poly(B, [[2.96, 1.32], [3.63, 1.23], [3.55, 1.54], [2.98, 1.7]], 0x5c8fc0, 0.026);
  poly(B, [[2.72, 0.45], [3.25, 0.3], [3.5, 0.95], [2.88, 1.15]], 0x23272d, 0.022);
  poly(B, [[3.2, 0.5], [3.85, 0.62], [3.8, 0.76], [3.35, 0.95]], 0x2b3036, 0.024);
  aviso('frente', 2.35, 3.35, 2.06, 2.38, 2.325, 'GRAFFITI BOGOTA', { fondo: 0xa79c6c, tinta: 0x22242a });

  // right section: grey tree
  const C = segs[2];
  disco(C, 5.7, 1.65, 0.28, 0.45, 0xb8ac45, 0.014);
  poly(C, [[4.7, 0.05], [5.45, 0.05], [5.2, 1.5], [4.88, 1.5]], 0x5a5e66, 0.018);
  poly(C, [[4.88, 1.4], [5.05, 1.5], [4.45, 2.35], [4.2, 2.3]], 0x626670, 0.02);
  poly(C, [[5.02, 1.45], [5.2, 1.4], [5.85, 2.3], [5.6, 2.4]], 0x626670, 0.02);
  poly(C, [[4.95, 1.45], [5.14, 1.45], [5.12, 2.45], [4.98, 2.45]], 0x555962, 0.022);

  // ---- Gable sides under the roof ----
  const gable = (x, a, b) => {
    const cuts = a < RZ ? [a, RZ, b] : [a, b];
    for (let i = 0; i < cuts.length - 1; i++) {
      const p = cuts[i], q = cuts[i + 1];
      cuad([x, 2.98, p], [x, 2.98, q], [x, h(q), q], [x, h(p), p], 'ladrillo', SIDE);
    }
  };
  gable(0, 0.3, 14.4);
  gable(2, 0.3, 2.6);
  gable(4, 2.6, 10.9);
  gable(6, 10.9, 14.9);
  // rear ends of the party walls
  pano('izq', 14.35, 14.4, 0, 3.0, 0, 'ladrillo', SIDE);
  pano('der', 14.35, 14.9, 0, 3.0, 6, 'ladrillo', SIDE);

  // ---- Oblique back wall, with simple windows and door ----
  cuad([0, 0, 14.4], [6, 0, 14.9], [6, h(14.9), 14.9], [0, h(14.4), 14.4], 'ladrillo', SIDE);
  const atras = (a, b, y0, y1, off, mat, col) =>
    cuad([a, y0, zb(a) + off], [b, y0, zb(b) + off], [b, y1, zb(b) + off], [a, y1, zb(a) + off], mat, col);
  for (const a of [0.6, 4.2]) {
    atras(a - 0.07, a + 1.27, 1.03, 2.27, 0.01, 'metal', 0x8b8f8e);
    atras(a, a + 0.57, 1.1, 2.2, 0.02, 'vidrio', 0x6f8490);
    atras(a + 0.63, a + 1.2, 1.1, 2.2, 0.02, 'vidrio', 0x6f8490);
  }
  atras(2.6, 3.5, 0, 2.15, 0.01, 'metal', 0x24523a);

  // ---- Corrugated pitched roof, alternating ribs ----
  const paso = 0.2;
  for (const s of segs) {
    for (let i = 0; i < 10; i++) {
      const a = s.x0 + i * paso, b = a + paso;
      const col = i % 2 ? 0xb59a86 : 0x9b7763;
      const fa = zf(s, a), fb = zf(s, b), ba = zb(a), bb = zb(b);
      if (s.z0 < RZ) {
        cuad([a, h(fa), fa], [b, h(fb), fb], [b, h(RZ), RZ], [a, h(RZ), RZ], 'liso', col);
        cuad([a, h(RZ), RZ], [b, h(RZ), RZ], [b, h(bb), bb], [a, h(ba), ba], 'liso', col);
      } else {
        cuad([a, h(fa), fa], [b, h(fb), fb], [b, h(bb), bb], [a, h(ba), ba], 'liso', col);
      }
    }
    // white front fascia
    const p = h(s.z0), q = h(s.z1);
    cuad([s.x0, p - 0.1, s.z0], [s.x1, q - 0.1, s.z1], [s.x1, q + 0.02, s.z1], [s.x0, p + 0.02, s.z0], 'liso', WHITE);
  }
  // ridge cap
  caja(0, 4, 3.84, 3.98, RZ - 0.13, RZ + 0.13, 'liso', 0xa98874);
}
