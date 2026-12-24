export const medidas = { ancho: 5.2, fondo: 22, alto: 3.5 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8583f, BRICK2 = 0x91492f, DARK = 0x24282b, ROOF = 0x3a3e42;
  const GREEN = 0x17523f, GREEN2 = 0x104032, GREY = 0x9a9a96, FRAME = 0x6f6a60;
  const GLASS = 0x46535a, SILL = 0xb9b6ae;
  const XL = 0.8, XR = 4.9, ZB = 21.6;      // walls
  const RL = 0.2, RV = 3.2, RR = 5.2;       // roof: left eave, valley, right eave
  const T = 0.16;                           // roof thickness
  const top = x => x <= RV ? 3.5 - (x - RL) * 0.4 / (RV - RL)
                           : 3.1 + (x - RV) * 0.35 / (RR - RV);
  const und = x => top(x) - T;

  // ---------- massing ----------
  caja(XL, XR, 0, 2.6, 0, 0.7, 'ladrillo', BRICK);
  caja(XL, XR, 0, 2.6, 20.9, ZB, 'ladrillo', BRICK);
  caja(1.6, 4.88, 0, 2.52, 0.7, 20.9, 'liso', 0x35322f);
  caja(XL, XR, 2.48, 2.62, 0.7, 20.9, 'liso', DARK);
  caja(0.86, 4.84, 2.58, 2.92, 0.06, 21.54, 'liso', DARK);
  // projecting brick base course
  caja(XL - 0.05, XR + 0.04, 0, 0.2, -0.06, 0.7, 'ladrillo', BRICK2);
  caja(XL - 0.05, XR + 0.04, 0, 0.2, 20.9, ZB + 0.06, 'ladrillo', BRICK2);

  // ---------- butterfly roof ----------
  const Z0 = -0.5, Z1 = 22;
  const slab = (a, b) => {
    cuad([a, top(a), Z0], [b, top(b), Z0], [b, top(b), Z1], [a, top(a), Z1], 'liso', ROOF);
    cuad([a, und(a), Z0], [b, und(b), Z0], [b, und(b), Z1], [a, und(a), Z1], 'liso', 0x2b2d2f);
    for (const z of [Z0, Z1])
      cuad([a, und(a), z], [b, und(b), z], [b, top(b), z], [a, top(a), z], 'metal', DARK);
  };
  slab(RL, RV);
  slab(RV, RR);
  pano('izq', Z0, Z1, und(RL), top(RL), RL, 'metal', DARK);
  pano('der', Z0, Z1, und(RR), top(RR), RR, 'metal', DARK);

  // ---------- front and back clerestory following the roof slope ----------
  const cuts = [XL, 1.6, 2.4, RV, 4.05, XR];
  for (const z of [0.04, ZB - 0.04]) {
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1];
      cuad([a, 2.6, z], [b, 2.6, z], [b, und(b), z], [a, und(a), z], 'vidrio', GLASS);
    }
    for (const c of cuts) {
      const a = Math.min(Math.max(c - 0.035, XL), XR - 0.07);
      caja(a, a + 0.07, 2.58, und(c) + 0.02, z - 0.04, z + 0.04, 'metal', FRAME);
    }
    caja(XL, XR, 2.58, 2.65, z - 0.05, z + 0.05, 'metal', DARK);
  }

  // ---------- main (street) facade: display window with awning ----------
  ventana('frente', 1.15, 3.15, 0.85, 2.2, 0, {vidrio: 0x3c4a45, marco: 0x4a4a46, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  pano('frente', 1.24, 1.8, 0.94, 1.85, -0.03, 'liso', 0xc9cbc2);
  caja(1.05, 3.25, 0.76, 0.85, -0.14, 0.02, 'concreto', SILL);
  inclinado(1.0, 3.3, 2.08, -0.62, 2.46, 0, 'liso', GREEN);
  pano('frente', 1.0, 3.3, 1.96, 2.08, -0.62, 'liso', GREEN2);
  for (const x of [1.0, 3.3])
    cuad([x, 2.08, -0.62], [x, 2.46, 0], [x, 2.3, 0], [x, 1.96, -0.62], 'liso', GREEN2);

  // ---------- left side: open flower stalls ----------
  const N = 8, z0 = 0.7, dz = (20.9 - z0) / N;
  const flowers = [0xd9577f, 0xe7c43c, 0xf0e9df, 0xc23a34, 0xe58a3a, 0x9a5aa0, 0xe9a3b8, 0x55803c];
  const pots = [0x25282a, 0x2d3134, 0x25282a, 0xb8352e, 0xd8d8d2];
  for (let i = 0; i < N; i++) {
    const a = z0 + i * dz, b = a + dz;
    if (i > 0) caja(XL, XL + 0.16, 0, 2.5, a - 0.08, a + 0.08, 'metal', GREY);
    if (i > 0) caja(XL + 0.16, 1.62, 0, 2.5, a - 0.03, a + 0.03, 'liso', 0x6d6c67);

    // clerestory
    ventana('izq', a + 0.03, a + dz / 2, 2.64, 3.24, 0.86, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05});
    ventana('izq', a + dz / 2, b - 0.03, 2.64, 3.24, 0.86, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05});

    if (i === 1) {
      // closed roller shutter with graffiti
      caja(0.9, 1.0, 0, 2.5, a + 0.08, b - 0.08, 'metal', 0x26483b);
      for (let k = 1; k < 9; k++)
        caja(0.88, 0.91, k * 0.26, k * 0.26 + 0.03, a + 0.08, b - 0.08, 'metal', 0x1b382d);
      aviso('izq', a + 0.3, b - 0.3, 0.7, 1.8, 0.87, 'KADS', {fondo: 0x26483b, tinta: 0xd5d8d4});
      continue;
    }
    // stepped display with buckets and flowers
    caja(1.25, 1.62, 0, 0.6, a + 0.08, b - 0.08, 'liso', 0x4a443c);
    const m = 5, w = (dz - 0.36) / m;
    for (let k = 0; k < m; k++) {
      const s = a + 0.18 + k * w;
      const h = ((i * 3 + k * 5) % 4) * 0.06;
      const c1 = flowers[(i * 3 + k * 2) % 8], c2 = flowers[(i * 5 + k * 3 + 1) % 8];
      caja(0.88, 1.2, 0, 0.38, s + 0.04, s + w - 0.04, 'liso', pots[(i + k) % 5]);
      caja(0.84, 1.24, 0.38, 0.62 + h, s, s + w - 0.02, 'liso', c1);
      caja(1.3, 1.58, 0.6, 0.92, s + 0.05, s + w - 0.05, 'liso', pots[(i + k * 2) % 3]);
      caja(1.26, 1.61, 0.92, 1.2 + h, s, s + w - 0.02, 'liso', c2);
      if ((i + k) % 3 !== 0)
        caja(1.45, 1.61, 1.2, 1.6 + h, s + 0.03, s + w - 0.05, 'liso', k % 2 ? 0x3d5c2e : 0x4d6b36);
    }
  }

  // long green awning in four lengths, with valance
  const M = 4, A0 = 0.25, A1 = 21.35, da = (A1 - A0) / M;
  for (let i = 0; i < M; i++) {
    const a = A0 + i * da, b = a + da - 0.04;
    const col = i % 2 ? 0x1a5945 : GREEN;
    cuad([0.02, 2.12, a], [0.02, 2.12, b], [XL, 2.6, b], [XL, 2.6, a], 'liso', col);
    pano('izq', a, b, 1.98, 2.12, 0.02, 'liso', GREEN2);
    for (const z of [a, b])
      cuad([0.02, 2.12, z], [XL, 2.6, z], [XL, 2.5, z], [0.02, 1.98, z], 'liso', GREEN2);
    // support arms
    for (let k = 1; k < 4; k++) {
      const z = a + k * da / 4;
      cuad([0.03, 2.1, z], [XL + 0.02, 2.58, z], [XL + 0.02, 2.53, z], [0.03, 2.05, z], 'metal', GREY);
    }
  }
  // notice and round lamp on the brick return
  aviso('izq', 0.2, 0.5, 1.45, 1.8, XL - 0.01, 'FLORES', {fondo: 0xe4e2dc, tinta: 0xa03030});
  caja(XL - 0.08, XL + 0.02, 1.95, 2.13, 0.26, 0.44, 'metal', DARK);

  // ---------- right side: low grey wall with tall gridded windows ----------
  caja(4.8, XR + 0.02, 0, 1.45, 0.7, 20.9, 'concreto', 0x9b9891);
  caja(4.8, XR + 0.07, 1.45, 1.53, 0.7, 20.9, 'concreto', SILL);
  for (let i = 0; i < N; i++) {
    const a = z0 + i * dz, b = a + dz;
    ventana('der', a + 0.05, b - 0.05, 1.53, 2.56, XR, {vidrio: 0x59605c, marco: 0x7b7261, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
    ventana('der', a + 0.05, b - 0.05, 2.64, 3.22, 4.84, {vidrio: GLASS, marco: 0x7b7261, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
    caja(4.8, XR + 0.05, 1.5, 3.24, a - 0.05, a + 0.05, 'metal', 0x7b7261);
  }
  caja(4.8, XR + 0.05, 1.5, 3.24, 20.85, 20.95, 'metal', 0x7b7261);
  // clerestory above the brick end walls, both long sides
  for (const r of [[0.08, 0.64], [20.96, 21.52]]) {
    ventana('izq', r[0], r[1], 2.64, 3.24, 0.86, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05});
    ventana('der', r[0], r[1], 2.64, 3.22, 4.84, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05});
  }

  // ---------- back (inferred): brick end wall with door and window ----------
  caja(1.3, 2.25, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', GREEN2);
  ventana('fondo', 2.8, 4.3, 0.95, 2.15, ZB, {vidrio: 0x3c4a45, marco: 0x4a4a46, nx: 2, ny: 1});
  caja(2.7, 4.4, 0.86, 0.95, ZB - 0.02, ZB + 0.12, 'concreto', SILL);
}
