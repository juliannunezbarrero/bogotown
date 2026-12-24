export const medidas = { ancho: 30.4, fondo: 31.8, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.4, G = 3.3, P = 2.75, N = 6, T = G + P * N, PT = T + 0.7, ZB = 27;
  const BR = 0x9c6c5a, BR2 = 0x94634f, SILL = 0x6d4235, BAND = 0x85543f, CREMA = 0xcdb79a;
  const MARCO = 0x2b2826, NEGRO = 0x1d1c1c, GRIS = 0xa9a6a0, MAD = 0x3a2219, VERDE = 0x4f6b2c, VERDE2 = 0x9aa637;
  const vid = [0x59636a, 0x6b747a, 0xaab0b0, 0x7f94ad, 0x5f7cab, 0x5674a8];

  // helpers: m = false left half, m = true mirrored right half
  const box = (m, x0, x1, y0, y1, z0, z1, mat, col) =>
    m ? caja(W - x1, W - x0, y0, y1, z0, z1, mat, col) : caja(x0, x1, y0, y1, z0, z1, mat, col);
  const ven = (m, x0, x1, y0, y1, p, o) =>
    m ? ventana('frente', W - x1, W - x0, y0, y1, p, o) : ventana('frente', x0, x1, y0, y1, p, o);
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  const disco = (cx, cy, r, z, col) => {
    const n = 12, q = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };

  // ---------- main volumes ----------
  caja(0, W, 0, G, 2.4, 31.8, 'ladrillo', BR2);
  caja(0, W, 3.0, T, 2.7, ZB, 'ladrillo', BR);
  techo(0, W, 2.7, ZB, T + 0.02, 'concreto', 0x8d8a84);
  techo(0, W, ZB, 31.8, G + 0.02, 'concreto', 0x96918a);
  caja(13.0, 17.4, G, PT, 1.0, 2.7, 'ladrillo', BR);

  for (const m of [false, true]) {
    box(m, 3.6, 8.2, 3.0, PT, 0.9, 2.7, 'ladrillo', BR);
    box(m, 8.2, 10.3, 3.0, 21.3, 0.1, 2.9, 'ladrillo', BR);
    box(m, 10.3, 11.3, 3.0, PT, 1.5, 2.7, 'ladrillo', BR2);
    box(m, 11.3, 13.0, 0, 22.3, 0, 3.0, 'ladrillo', BR);
    // copings
    box(m, 3.6, 8.2, PT, PT + 0.06, 0.87, 2.7, 'ladrillo', SILL);
    box(m, 8.2, 10.3, 21.3, 21.36, 0.07, 2.9, 'ladrillo', SILL);
    box(m, 11.3, 13.0, 22.3, 22.36, -0.03, 3.0, 'ladrillo', SILL);
    // soldier course at the edge of the overhang
    box(m, 0, 8.2, 3.0, 3.3, 0.87, 1.0, 'ladrillo', BAND);
    box(m, 8.17, 10.33, 3.0, 3.3, 0.07, 0.9, 'ladrillo', BAND);
    // soffits of the overhang
    const s = (a, b, z0, z1) => m ? sof(W - b, W - a, z0, z1, 2.99, 0x8b857c) : sof(a, b, z0, z1, 2.99, 0x8b857c);
    s(0, 8.2, 0.9, 2.4);
    s(8.2, 10.3, 0.1, 2.4);
    s(10.3, 11.3, 1.5, 2.4);
    // round openings at the top of the tall piers
    const cx = m ? W - 12.15 : 12.15;
    disco(cx, 21.55, 0.42, -0.01, SILL);
    disco(cx, 21.55, 0.29, -0.02, 0x2a2422);

    // ---------- upper floors ----------
    for (let i = 0; i < N; i++) {
      const F = G + P * i, y0 = F + 0.6, y1 = F + 2.45;
      // large window
      const v = vid[m ? (i + 1) % N : i];
      ven(m, 4.35, 6.55, y0, y1, 0.9, {vidrio: v, marco: MARCO, nx: i < 2 ? 3 : 2, ny: 1});
      box(m, 4.35, 6.55, y0 + 0.4, y0 + 0.44, 0.83, 0.9, 'metal', MARCO);
      box(m, 4.25, 6.65, y0 - 0.16, y0, 0.76, 0.9, 'ladrillo', SILL);
      if (i < 2) {
        for (let k = 1; k < 12; k++) {
          const x = 4.35 + k * 2.2 / 12;
          box(m, x - 0.01, x + 0.01, y0, y1, 0.82, 0.9, 'metal', MARCO);
        }
      }
      // small corner window wrapping onto the side of the shaft
      const sy0 = F + 0.98, sy1 = F + 2.32, g = i % 3 === 1 ? 0x3f474c : 0x5d6f80;
      ven(m, 7.1, 8.12, sy0, sy1, 0.9, {vidrio: g, marco: MARCO, nx: 2, ny: 1});
      ventana(m ? 'der' : 'izq', 0.2, 0.84, sy0, sy1, m ? W - 8.2 : 8.2, {vidrio: g, marco: MARCO, nx: 1, ny: 1});
      box(m, 7.0, 8.2, sy0 - 0.15, sy0, 0.77, 0.9, 'ladrillo', SILL);
      box(m, 8.07, 8.2, sy0 - 0.15, sy0, 0.12, 0.9, 'ladrillo', SILL);
      // vent on the shaft
      const vx = m ? W - 9.35 : 9.35;
      pano('frente', vx - 0.13, vx + 0.13, F + 0.35, F + 0.6, 0.08, 'liso', 0x35241f);
      // window in the slot between shaft and pier
      ven(m, 10.38, 11.22, sy0, sy1, 1.5, {vidrio: 0x4d5b68, marco: MARCO, nx: 2, ny: 1});
      box(m, 10.3, 11.3, sy0 - 0.15, sy0, 1.38, 1.5, 'ladrillo', SILL);

      // corner balcony
      box(m, 0, 3.6, F - 0.3, F + 0.3, 0.9, 1.08, 'ladrillo', BR);
      box(m, 0, 0.18, F - 0.3, F + 0.3, 1.08, 2.7, 'ladrillo', BR);
      box(m, 0.18, 3.6, F - 0.3, F, 1.08, 2.7, 'concreto', GRIS);
      if (i > 0) {
        if (m) sof(W - 3.6, W, 0.9, 2.7, F - 0.31, 0xb5b2ac);
        else sof(0, 3.6, 0.9, 2.7, F - 0.31, 0xb5b2ac);
      }
      const a0 = m ? W - 3.6 : 0.05, a1 = m ? W - 0.05 : 3.6;
      baranda('frente', a0, a1, F + 0.3, 1.0, {alto: 0.75, color: NEGRO, cada: 0.2});
      baranda(m ? 'der' : 'izq', 1.0, 2.7, F + 0.3, m ? W - 0.1 : 0.1, {alto: 0.75, color: NEGRO, cada: 0.2});
      ven(m, 0.55, 3.45, F + 0.02, F + 2.2, 2.7, {vidrio: i % 2 ? 0x77818a : 0x59636b, marco: MARCO, nx: 3, ny: 1});
    }
    // lid over the top balcony
    box(m, 0, 3.6, T - 0.3, PT, 0.9, 2.7, 'ladrillo', BR);
    if (m) sof(W - 3.6, W, 0.9, 2.7, T - 0.31, 0xb5b2ac);
    else sof(0, 3.6, 0.9, 2.7, T - 0.31, 0xb5b2ac);
    // side parapets
    box(m, 0, 0.2, T, PT, 2.7, ZB, 'ladrillo', BR);
  }

  // central pair of windows: narrow one on the left, wide one on the right
  for (let i = 0; i < N; i++) {
    const F = G + P * i, y0 = F + 0.6, y1 = F + 2.45;
    ventana('frente', 13.25, 14.7, y0, y1, 1.0, {vidrio: vid[(i + 2) % N], marco: MARCO, nx: 1, ny: 1});
    ventana('frente', 15.05, 17.15, y0, y1, 1.0, {vidrio: vid[(i + 3) % N], marco: MARCO, nx: 2, ny: 1});
    caja(13.25, 14.7, y0 + 0.36, y0 + 0.4, 0.93, 1.0, 'metal', MARCO);
    caja(15.05, 17.15, y0 + 0.36, y0 + 0.4, 0.93, 1.0, 'metal', MARCO);
    caja(13.15, 14.8, y0 - 0.16, y0, 0.86, 1.0, 'ladrillo', SILL);
    caja(14.95, 17.25, y0 - 0.16, y0, 0.86, 1.0, 'ladrillo', SILL);
  }
  caja(13.0, 17.4, PT, PT + 0.06, 0.97, 2.7, 'ladrillo', SILL);

  // ---------- entrance: tiled horseshoe-like arch ----------
  const BL = 0xe0ddd3, AZ = 0x6f88b0, AZ2 = 0xb9c6d6, ZA = 1.0;
  caja(13.0, 17.4, 0, 0.3, 0.15, 2.4, 'liso', 0x4a4a50);
  caja(13.0, 17.4, 0, 0.15, 0.0, 0.15, 'liso', 0x3e3e44);
  const cx = 15.2, R = 1.1, ys = 1.6, top = 2.8;
  caja(13.0, cx - R, 0.3, G, ZA, 2.4, 'liso', BL);
  caja(cx + R, 17.4, 0.3, G, ZA, 2.4, 'liso', BL);
  caja(cx - R, cx + R, top, G, ZA, 2.4, 'liso', BL);
  const nA = 14;
  for (let i = 0; i < nA; i++) {
    const t0 = Math.PI * i / nA, t1 = Math.PI * (i + 1) / nA;
    const xa = cx - R * Math.cos(t0), ya = ys + R * Math.sin(t0);
    const xb = cx - R * Math.cos(t1), yb = ys + R * Math.sin(t1);
    cuad([xa, ya, ZA], [xb, yb, ZA], [xb, top, ZA], [xa, top, ZA], 'liso', BL);
    cuad([xa, ya, ZA], [xb, yb, ZA], [xb, yb, 2.4], [xa, ya, 2.4], 'liso', 0xc4bfb2);
  }
  ventana('frente', cx - R + 0.03, cx + R - 0.03, 0.3, 2.72, 2.4, {vidrio: 0x2c2f33, marco: MAD, nx: 2, ny: 1});
  // blue tile panels beside the arch and frieze above
  for (const [a, b] of [[13.12, 13.95], [16.45, 17.28]]) {
    pano('frente', a, b, 0.5, 2.7, ZA - 0.01, 'liso', AZ);
    rejilla(a, b, 0.5, 2.7, 3, 8, (x0, x1, y0, y1) => {
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, z = ZA - 0.02;
      cuad([mx - 0.11, my, z], [mx, my - 0.11, z], [mx + 0.11, my, z], [mx, my + 0.11, z], 'liso', AZ2);
    }, {margenX: 0, margenY: 0});
  }
  pano('frente', 13.05, 17.35, 2.88, 3.24, ZA - 0.01, 'liso', AZ);
  for (let i = 0; i < 16; i++) {
    const mx = 13.2 + i * 4.0 / 15, z = ZA - 0.02;
    cuad([mx - 0.11, 3.06, z], [mx, 2.93, z], [mx + 0.11, 3.06, z], [mx, 3.19, z], 'liso', AZ2);
  }

  // star and street number on the left pier, cream stripe on both piers
  {
    const sx = 12.15, sy = 2.85, r = 0.34, d = r * Math.SQRT1_2;
    cuad([sx - r, sy, -0.02], [sx, sy - r, -0.02], [sx + r, sy, -0.02], [sx, sy + r, -0.02], 'liso', CREMA);
    cuad([sx - d, sy - d, -0.015], [sx + d, sy - d, -0.015], [sx + d, sy + d, -0.015], [sx - d, sy + d, -0.015], 'liso', CREMA);
    aviso('frente', 11.55, 12.75, 2.14, 2.4, -0.02, 'CLL 94', {fondo: BR, tinta: 0x1c1816});
    aviso('frente', 11.55, 12.75, 1.88, 2.14, -0.02, 'Nº 16-29', {fondo: BR, tinta: 0x1c1816});
  }
  pano('frente', 11.3, 13.0, 1.55, 1.75, -0.01, 'liso', CREMA);
  pano('frente', 17.4, 19.1, 1.55, 1.75, -0.01, 'liso', CREMA);

  // ---------- ground floor, left ----------
  pano('frente', 0, 6.7, 1.55, 1.78, 2.38, 'liso', CREMA);
  caja(6.72, 6.8, 0, 3.0, 2.3, 2.4, 'liso', 0xd8d3c8);
  pano('frente', 6.85, 9.1, 0.05, 2.75, 2.38, 'liso', 0x2c1d18);
  for (let i = 0; i <= 14; i++) {
    const x = 6.88 + i * 0.156;
    caja(x - 0.02, x + 0.02, 0.05, 2.75, 2.32, 2.4, 'liso', 0x4b2d22);
  }
  ventana('frente', 9.3, 11.2, 0.4, 2.7, 2.4, {vidrio: 0x33383a, marco: MAD, nx: 2, ny: 1});

  // ---------- ground floor, right ----------
  ventana('frente', 19.25, 23.2, 0.4, 2.75, 2.4, {vidrio: 0x3b3834, marco: MAD, nx: 5, ny: 1});
  pano('frente', 23.35, 24.25, 1.55, 1.78, 2.38, 'liso', CREMA);
  pano('frente', 28.75, 30.4, 1.55, 1.78, 2.38, 'liso', CREMA);
  {
    // garage door with diagonal timber boards
    const gx = 24.3, gw = 4.4, gy = 0.05, gh = 2.85, k = 0.75, t = 0.17, z = 2.35;
    caja(gx, gx + gw, 0, gy + gh, 2.37, 2.4, 'liso', 0x2e1810);
    const L = c => Math.max(0, (c - gh) / k), D = c => Math.min(gw, c / k);
    for (let c = 0.02; c + t <= gh + k * gw; c += 0.235) {
      const e = c + t, a = L(c), b = D(c), a2 = L(e), b2 = D(e);
      cuad([gx + a, gy + c - k * a, z], [gx + b, gy + c - k * b, z],
           [gx + b2, gy + e - k * b2, z], [gx + a2, gy + e - k * a2, z], 'liso', 0x74402a);
    }
  }

  // planters built against the front, with the name stone
  caja(4.3, 11.3, 0, 0.55, 0.15, 1.9, 'ladrillo', BR2);
  caja(4.4, 11.2, 0.55, 0.8, 0.25, 0.65, 'liso', VERDE2);
  caja(4.4, 11.2, 0.55, 0.68, 0.65, 1.8, 'liso', VERDE);
  caja(19.1, 23.2, 0, 0.55, 0.15, 1.9, 'ladrillo', BR2);
  caja(19.2, 23.1, 0.55, 0.72, 0.25, 0.6, 'liso', VERDE2);
  caja(19.2, 23.1, 0.55, 0.66, 0.6, 1.8, 'liso', VERDE);
  caja(21.2, 22.9, 0.55, 1.5, 0.7, 0.9, 'concreto', 0xb9b1a0);
  aviso('frente', 21.25, 22.85, 1.18, 1.46, 0.68, 'AZAHARA', {fondo: 0xb9b1a0, tinta: 0x2a2522});
  aviso('frente', 21.25, 22.85, 0.92, 1.18, 0.68, 'CHICÓ', {fondo: 0xb9b1a0, tinta: 0x2a2522});
  aviso('frente', 21.25, 22.85, 0.74, 0.92, 0.68, 'Calle 94 Nº 16-29/43', {fondo: 0xb9b1a0, tinta: 0x2a2522});

  // ---------- side facades (inferred, mostly blank brick) ----------
  for (let i = 0; i < N; i++) {
    const F = G + P * i;
    for (const [c, p] of [['izq', 0], ['der', W]]) {
      for (const z of [9.5, 14.5, 20.5]) {
        // keep the frames inside the lot: flush glass with a thin sill line
        const q = c === 'izq' ? 0.0 : W;
        ventana(c, z, z + 1.3, F + 0.95, F + 2.3, q, {vidrio: 0x5c6972, marco: MARCO, saliente: 0.005, nx: 2, ny: 1});
      }
    }
  }

  // ---------- back facade (inferred) ----------
  for (let i = 0; i < N; i++) {
    const F = G + P * i;
    for (const a of [1.2, 5.4, 9.2, 18.8, 22.6, 26.8]) {
      ventana('fondo', a, a + 2.4, F + 0.6, F + 2.4, ZB, {vidrio: vid[(i + Math.floor(a)) % N], marco: MARCO, nx: 2, ny: 1});
      caja(a - 0.1, a + 2.5, F + 0.45, F + 0.6, ZB, ZB + 0.13, 'ladrillo', SILL);
    }
    ventana('fondo', 14.4, 16.0, F + 0.95, F + 2.3, ZB, {vidrio: 0x5c6972, marco: MARCO, nx: 2, ny: 1});
  }
  rejilla(1, 29.4, 0.9, 2.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0, y1, 31.7, {vidrio: 0x4b565c, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  caja(0, W, G, G + 0.9, 31.6, 31.8, 'ladrillo', BR2);
  caja(0, 0.2, G, G + 0.9, ZB, 31.6, 'ladrillo', BR2);
  caja(W - 0.2, W, G, G + 0.9, ZB, 31.6, 'ladrillo', BR2);

  // ---------- roof ----------
  caja(0.2, W - 0.2, T, PT, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(12.4, 18.0, T, 22.45, 11, 17, 'ladrillo', BR2);
  caja(12.3, 18.1, 22.45, 22.6, 10.9, 17.1, 'concreto', GRIS);
  pano('frente', 14.7, 15.7, T + 0.03, T + 2.1, 10.98, 'metal', 0x4a4a4a);
  caja(5.5, 8.0, T, T + 1.3, 15, 18, 'concreto', 0x9b978f);
  caja(22.4, 24.9, T, T + 1.3, 15, 18, 'concreto', 0x9b978f);
}
