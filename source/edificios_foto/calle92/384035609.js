export const medidas = { ancho: 26.9, fondo: 22.9, alto: 31.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa87f5f, BRICK2 = 0x9c7354, CREAM = 0xd6cba9, SLAB = 0xc2baa6, SOFF = 0x9a9384;
  const JOINT = 0xa79d80, DARK = 0x2a2725, FRAME = 0x4a4038, GLASS = 0x8fa3ad, DGLASS = 0x2f383c;
  const GREENS = [0x4f6b34, 0x3d5a2c, 0x647d3f, 0x55703a, 0x728a48];
  const XL = 0.15, XR = 26.75, ZB = 22.75;
  const BL = 4.5, BR = 22.7;          // brick / cream limits
  const PL = 12.4, PR = 14.8;         // central brick pier
  const ZC = 0.25, ZR = 2.0;          // cream plane, back of the balconies
  const F0 = 3.5, H = 2.85, N = 9;
  const YB = F0 - 0.55, YR = F0 + N * H;
  const fl = k => F0 + k * H;
  const rnd = n => { const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453; return s - Math.floor(s); };
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(XL, XR, YB, YR, ZR, ZB, 'ladrillo', BRICK);
  caja(XL, BL, YB, YR, 0, ZR, 'ladrillo', BRICK);
  caja(BR, XR, YB, YR, 0, ZR, 'ladrillo', BRICK);
  caja(PL, PR, YB, YR, 0.35, ZR, 'ladrillo', BRICK2);
  caja(BL, BR, YR - 0.4, YR + 0.2, ZC, ZR, 'liso', CREAM);

  // ---------- ground floor, set back under the tower ----------
  caja(XL, XR, 0, YB, 3, ZB, 'ladrillo', BRICK2);
  soffit(XL, XR, 0, 3, YB - 0.01, SOFF);
  pano('frente', 0.4, 26.5, 0, YB - 0.03, 2.97, 'liso', DARK);
  for (let i = 0; i < 16; i++) {
    const x = 0.5 + i * 0.36;
    caja(x, x + 0.1, 0, YB, 2.7, 2.97, 'metal', 0x40342c);
  }
  caja(6.7, 8.8, 0, YB, 1.2, 3, 'liso', CREAM);
  ventana('frente', 9.2, 11.6, 0.05, 2.6, 2.95, {vidrio: DGLASS, marco: DARK, nx: 3});
  ventana('frente', 15.6, 18.0, 0.05, 2.6, 2.95, {vidrio: DGLASS, marco: DARK, nx: 2});
  ventana('frente', 18.3, 20.6, 0.05, 2.6, 2.95, {vidrio: DGLASS, marco: DARK, nx: 2});
  for (let i = 0; i < 9; i++)
    pano('frente', 23.6, 26.3, 0.12 + i * 0.29, 0.34 + i * 0.29, 2.94, 'metal', 0x4b4641);
  const column = (cx, cz, r) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, 0, az], [bx, 0, bz], [bx, YB, bz], [ax, YB, az], 'liso', CREAM);
    }
  };
  column(13.6, 1.7, 1.25);
  column(22.2, 1.6, 1.05);

  // ---------- balcony slabs: staggered lengths, bottom to top ----------
  const slabs = [
    [6.0, 21.2], [5.9, 18.8], [8.95, 21.0], [6.2, 18.8], [6.1, 20.9],
    [9.05, 20.9], [6.2, 20.9], [6.2, 20.9], [6.3, 20.9], [6.3, 20.9]
  ];
  const ZF = -0.95;
  slabs.forEach(([a, b], k) => {
    const f = fl(k), y0 = k === 0 ? f - 0.65 : f - 0.35, y1 = f + 0.5;
    caja(a, b, y0, f, ZF + 0.18, ZR, 'concreto', SLAB);
    caja(a, b, y0, y1, ZF, ZF + 0.18, 'concreto', SLAB);
    caja(a, a + 0.18, f, y1, ZF + 0.18, ZC + 0.05, 'concreto', SLAB);
    caja(b - 0.18, b, f, y1, ZF + 0.18, ZC + 0.05, 'concreto', SLAB);
    soffit(a, b, ZF, ZR, y0 - 0.01, SOFF);

    // hanging ivy on the planter front
    const cnt = k === 0 ? 85 : 30;
    for (let i = 0; i < cnt; i++) {
      const r1 = rnd(k * 101 + i), r2 = rnd(k * 211 + i + 0.5), r3 = rnd(k * 57 + i * 3);
      const w = k === 0 ? 0.22 + r2 * 0.25 : 0.1 + r2 * 0.22;
      const x = Math.min(b - w, a + (i + r1 * 0.8) / cnt * (b - a));
      let len = k === 0 ? 0.55 + r3 * 0.85 : 0.12 + r3 * 0.4;
      if (k > 0 && r1 > 0.8) len = 0.8 + r3 * 0.7;
      const top = y1 + 0.04 + r2 * 0.08, z = ZF - 0.02 - (i % 3) * 0.012;
      cuad([x, top, z], [x + w, top - 0.03, z], [x + w * 0.68, y1 - len, z], [x + w * 0.3, y1 - len * 0.93, z],
        'liso', GREENS[(i * 3 + k) % 5]);
    }
    // plants growing above the planter edge
    const tufts = k === 0 ? 46 : 26;
    for (let i = 0; i < tufts; i++) {
      const r1 = rnd(k * 71 + i + 9), r2 = rnd(k * 37 + i * 5 + 2);
      const w = 0.3 + r1 * 0.35, h = 0.1 + r2 * (k === 0 ? 0.4 : 0.25);
      const x = Math.min(b - w, a + i / tufts * (b - a));
      const z = ZF + 0.05 + (i % 3) * 0.04;
      cuad([x, y1 - 0.02, z], [x + w, y1 - 0.02, z], [x + w * 0.8, y1 + h, z], [x + w * 0.25, y1 + h * 0.75, z],
        'liso', GREENS[(i + k * 2) % 5]);
    }
  });

  // ---------- windows with a narrow casement on one side ----------
  const win = (a0, a1, y0, y1, p, side) => {
    const c = 0.48, o = {vidrio: GLASS, marco: FRAME, grosor: 0.06};
    if (side < 0) {
      ventana('frente', a0, a0 + c, y0, y1, p, o);
      ventana('frente', a0 + c, a1, y0, y1, p, o);
    } else {
      ventana('frente', a0, a1 - c, y0, y1, p, o);
      ventana('frente', a1 - c, a1, y0, y1, p, o);
    }
  };

  // cream wall section with its horizontal joints, interrupted by the window
  const cream = (x0, x1, f, w) => {
    caja(x0, x1, f - 0.55, f + H - 0.35, ZC, ZR, 'liso', CREAM);
    for (let j = 0; j < 6; j++) {
      const y = f - 0.3 + j * 0.475;
      if (w && y > f + 0.55 && y < f + 2.5) {
        pano('frente', x0, w[0], y, y + 0.025, ZC - 0.012, 'liso', JOINT);
        pano('frente', w[1], x1, y, y + 0.025, ZC - 0.012, 'liso', JOINT);
      } else {
        pano('frente', x0, x1, y, y + 0.025, ZC - 0.012, 'liso', JOINT);
      }
    }
  };

  for (let k = 0; k < N; k++) {
    const f = fl(k), y0 = f + 0.65, y1 = f + 2.38;
    const rl = k === 0 ? 6.7 : 9.05, rr = 18.3;
    // brick bands
    win(1.1, 3.1, y0, y1, 0, 1);
    win(24.0, 26.1, y0, y1, 0, -1);
    // cream bands
    const wl = k === 0 ? null : [5.75, 7.8], wr = [19.5, 21.6];
    cream(BL, rl, f, wl);
    cream(rr, BR, f, wr);
    if (wl) win(wl[0], wl[1], y0, y1, ZC, 1);
    win(wr[0], wr[1], y0, y1, ZC, -1);
    pano('frente', 21.85, 22.2, f + 0.4, f + 0.55, ZC - 0.02, 'metal', 0x5a554c);
    // recessed balcony glazing
    ventana('frente', rl + 0.25, PL - 0.02, f + 0.03, f + 2.35, ZR, {vidrio: DGLASS, marco: DARK, nx: k === 0 ? 4 : 3});
    ventana('frente', PR + 0.02, rr - 0.2, f + 0.03, f + 2.35, ZR, {vidrio: DGLASS, marco: DARK, nx: 3});
    // railings
    baranda('frente', rl, PL, f, 0.1, {alto: 1.0, color: DARK, cada: 0.6});
    baranda('frente', PR, rr, f, 0.1, {alto: 1.0, color: DARK, cada: 0.6});
  }

  // ---------- side facades: cream framed windows on brick ----------
  for (let k = 0; k < N; k++) {
    const y0 = fl(k) + 0.6, y1 = y0 + 1.8;
    for (const z of [6.2, 14.6]) {
      caja(0.05, XL, y0, y1, z, z + 3.3, 'liso', CREAM);
      caja(XR, 26.85, y0, y1, z, z + 3.3, 'liso', CREAM);
      for (const d of [0.17, 2.08]) {
        const o = {vidrio: GLASS, marco: FRAME, saliente: 0.03, grosor: 0.06};
        ventana('izq', z + d, z + d + 1.05, y0 + 0.17, y1 - 0.17, 0.05, o);
        ventana('der', z + d, z + d + 1.05, y0 + 0.17, y1 - 0.17, 26.85, o);
      }
    }
  }

  // ---------- back facade ----------
  rejilla(XL, XR, F0, YR, 6, N, (a0, a1, y0, y1, i) => {
    const m = (i === 2 || i === 3) ? 0.6 : 1.15;
    ventana('fondo', a0 + m, a1 - m, y0 + 0.65, y0 + 2.38, ZB, {vidrio: GLASS, marco: FRAME, nx: 2});
  });
  for (let k = 0; k <= N; k++)
    caja(9.1, 17.8, fl(k) - 0.3, fl(k), ZB, 22.88, 'concreto', SLAB);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 3 + i * 5.8, 5.2 + i * 5.8, 0.9, 2.3, ZB, {vidrio: DGLASS, marco: FRAME, nx: 2});

  // ---------- roof ----------
  const YP = YR + 0.75;
  techo(XL, XR, 0.2, ZB, YR + 0.03, 'concreto', 0x99948a);
  caja(XL, BL, YR, YP, 0, 0.25, 'ladrillo', BRICK);
  caja(BR, XR, YR, YP, 0, 0.25, 'ladrillo', BRICK);
  caja(XL, XL + 0.25, YR, YP, 0.25, ZB, 'ladrillo', BRICK);
  caja(XR - 0.25, XR, YR, YP, 0.25, ZB, 'ladrillo', BRICK);
  caja(XL + 0.25, XR - 0.25, YR, YP, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(BL - 0.25, BL, YR, YP, 0.25, 2, 'ladrillo', BRICK);
  caja(BR, BR + 0.25, YR, YP, 0.25, 2, 'ladrillo', BRICK);
  // chimney aligned with the central pier
  caja(12.8, 14.5, YR, 31.3, 0.6, 2.2, 'ladrillo', BRICK2);
  caja(12.72, 14.58, 31.3, 31.42, 0.52, 2.28, 'concreto', SLAB);
  // lift and stair housing
  caja(10.2, 16.8, YR, 31.4, 9.5, 15, 'ladrillo', BRICK);
  caja(10.1, 16.9, 31.4, 31.5, 9.4, 15.1, 'concreto', SLAB);
  pano('fondo', 12.8, 13.8, YR + 0.05, YR + 2.1, 15.02, 'metal', 0x5c5750);
  caja(19.5, 21.3, YR, YR + 0.9, 12, 14, 'metal', 0x9a9c9c);
  caja(5.5, 7.0, YR, YR + 0.7, 16, 17.5, 'metal', 0x9a9c9c);
}
