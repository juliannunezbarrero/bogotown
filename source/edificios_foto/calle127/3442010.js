export const medidas = { ancho: 28.0, fondo: 48.6, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc99c76, BR2 = 0xc4946c, BRO = 0xb27b57, CAP = 0x96604a;
  const SOF = 0xb5afa3, CON = 0x9a958a, NEG = 0x24262a, VID = 0x66727a, VOS = 0x2b3136;
  const F0 = 3.3, H = 2.6, N = 6, TOP = 19.5, ROOF = 18.9, XR = 27.85;
  const ZW = 1.1, ZP = 0.6, ZR = 1.7, ZB = 2.4, ZF = -0.1;
  const L = 'ladrillo';

  // ---------- Main volumes: front block, core, rear block ----------
  caja(0, 7.1, 0, ROOF, ZB, 20, L, BR);
  caja(7.1, 23.6, 0, ROOF, ZR, 20, L, BR);
  caja(23.6, XR, 0, ROOF, ZB, 20, L, BR);
  caja(10, 18, 0, ROOF, 20, 27, L, BR2);
  caja(0.2, XR, 0, ROOF, 27, 47.9, L, BR2);

  // Roof surfaces and parapets
  techo(0.2, XR - 0.2, ZB, 19.8, ROOF + 0.02, 'concreto', 0x8d8a83);
  techo(10, 18, 20, 27, ROOF + 0.02, 'concreto', 0x8d8a83);
  techo(0.4, XR - 0.2, 27.2, 47.7, ROOF + 0.02, 'concreto', 0x8d8a83);
  caja(0, 0.2, ROOF, TOP, ZB, 20, L, BR);
  caja(XR - 0.2, XR, ROOF, TOP, ZB, 20, L, BR);
  caja(0.2, XR - 0.2, ROOF, TOP, 19.8, 20, L, BR);
  caja(0.2, 0.4, ROOF, TOP, 27, 47.9, L, BR2);
  caja(XR - 0.2, XR, ROOF, TOP, 27, 47.9, L, BR2);
  caja(0.4, XR - 0.2, ROOF, TOP, 27, 27.2, L, BR2);
  caja(0.4, XR - 0.2, ROOF, TOP, 47.7, 47.9, L, BR2);

  // Stair and lift houses on the roof
  caja(12.9, 18.0, ROOF, 21.1, 3.2, 9.5, L, BR2);
  caja(12.8, 18.1, 21.1, 21.25, 3.1, 9.6, 'concreto', CAP);
  ventana('frente', 15.1, 15.9, 19.9, 20.6, 3.2, {vidrio: VOS, marco: NEG});
  caja(11.5, 16.5, ROOF, 21.0, 34, 40, L, BR2);

  // ---------- Four tall brick piers with chimney-like tops ----------
  const piers = [[7.1, 8.9, 0], [12.3, 14.2, 3.2], [16.7, 18.6, 0], [22.0, 23.6, 0]];
  for (const [a, b, y] of piers) {
    caja(a, b, y, 20.5, ZP, ZB, L, BR);
    caja(a - 0.06, b + 0.06, 20.5, 20.7, ZP - 0.06, ZB + 0.06, L, CAP);
  }

  // ---------- Left column of small windows ----------
  caja(0, 2.3, 0, TOP, ZW, ZB, L, BR);
  caja(0.02, 0.1, 0, TOP, ZW - 0.08, ZW, 'metal', 0x3b3633);
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H;
    pano('frente', 0.45, 1.75, f + 2.3, f + 2.52, ZW - 0.01, L, BRO);
    ventana('frente', 0.5, 1.7, f + 1.25, f + 2.3, ZW, {vidrio: VID, marco: NEG, nx: 1, ny: 2});
    if (i === 0) baranda('frente', 0.55, 1.65, f + 1.28, ZW - 0.05, {alto: 0.98, color: 0xe6e6e2, cada: 0.2});
    caja(1.05, 1.35, f + 0.5, f + 0.78, ZW - 0.04, ZW, 'liso', 0xcdbba6);
  }

  // ---------- Balcony bays ----------
  // Trapezoidal prism: wide at the wall, narrower at the front
  function prisma(xa, xb, ca, cb, y0, y1, z1a, z1b, mat, col) {
    const p = [[xa, z1a], [xa + ca, ZF], [xb - cb, ZF], [xb, z1b]];
    for (let k = 0; k < 3; k++) {
      const q = p[k], r = p[k + 1];
      cuad([q[0], y0, q[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [q[0], y1, q[1]], mat, col);
    }
    cuad([xa, y0, z1a], [xa + ca, y0, ZF], [xb - cb, y0, ZF], [xb, y0, z1b], 'concreto', SOF);
    cuad([xa, y1, z1a], [xa + ca, y1, ZF], [xb - cb, y1, ZF], [xb, y1, z1b], 'concreto', CON);
  }
  function balcones(xa, xb, ca, cb, za, zb, abiertos) {
    // set-back ground floor wall
    caja(xa, xb, 0, 3.1, ZW, ZB, L, BR2);
    for (let i = 0; i < N; i++) {
      const f = F0 + i * H, y1 = f + 1.0, y2 = f + H - 0.2;
      prisma(xa, xb, ca, cb, f - 0.2, y1, za, zb, L, BR);
      // floor slab reaching the back wall
      caja(xa, xb, f - 0.2, f, ZW, ZB, 'concreto', SOF);
      pano('frente', xa + ca, xb - cb, y1 - 0.24, y1, ZF - 0.01, L, BRO);
      for (const t of [0.2, 0.8]) {
        const x = xa + ca + (xb - cb - xa - ca) * t;
        caja(x - 0.07, x + 0.07, f + 0.42, f + 0.56, ZF - 0.2, ZF, 'metal', 0x3a3431);
      }
      ventana('frente', xa + 0.15, xb - 0.15, f + 0.02, f + 2.2, ZB, {vidrio: VOS, marco: NEG, nx: 4});
      if (abiertos.indexOf(i) < 0) {
        ventana('frente', xa + ca, xb - cb, y1, y2, ZF + 0.05,
          {vidrio: VID, marco: 0x4a4b49, grosor: 0.05, saliente: 0.04, nx: 4});
        cuad([xa, y1, za], [xa + ca, y1, ZF + 0.05], [xa + ca, y2, ZF + 0.05], [xa, y2, za], 'vidrio', VID);
        cuad([xb, y1, zb], [xb - cb, y1, ZF + 0.05], [xb - cb, y2, ZF + 0.05], [xb, y2, zb], 'vidrio', VID);
      }
    }
    // brick canopy over the top balcony
    prisma(xa, xb, ca, cb, ROOF - 0.2, TOP - 0.1, za, zb, L, BR);
    caja(xa, xb, ROOF - 0.2, TOP - 0.1, ZW, ZB + 0.2, L, BR);
    baranda('frente', xa + ca, xb - cb, TOP - 0.1, 0.1, {alto: 0.8, color: 0xc9cbca, cada: 0.5});
  }
  balcones(2.3, 7.1, 0.45, 0.08, ZW, ZP, [2, 4, 5]);
  balcones(23.6, XR, 0.08, 0.4, ZP, ZW, [3, 4, 5]);

  // Planters on the open balcony of the left bay
  for (const [a, b] of [[3.4, 4.2], [5.9, 6.8]]) {
    const y = F0 + 2 * H + 1.0;
    caja(a, b, y - 0.14, y + 0.08, ZF - 0.2, ZF + 0.02, 'liso', 0x7a4632);
    caja(a + 0.05, b - 0.05, y + 0.08, y + 0.3, ZF - 0.16, ZF, 'liso', 0x5f7a3c);
  }

  // ---------- Window bays: one flush window, one recessed ----------
  function ventanales(fa, fb, ra, rb, ladoCara, ladoX, alRas) {
    caja(fa, fb, 0, TOP, ZW, ZR, L, BR);
    let prev = 0;
    for (let i = 0; i < N; i++) {
      const f = F0 + i * H, yb = f + (i === 0 ? 0.78 : 0.42), yr = f + 0.85, yt = f + 2.3;
      caja(ra, rb, prev, yr, ZW, ZR, L, BR);
      prev = yt;
      // flush window with its low row of panes
      const w0 = Math.min(fa, fb) + 0.04, w1 = Math.max(fa, fb) - 0.04;
      if (i === 0) {
        ventana('frente', w0, w1, yb, yt, ZW, {vidrio: VID, marco: NEG, nx: 2});
        baranda('frente', w0, w1, yb, ZW - 0.07, {alto: yt - yb, color: 0x3a3c3e, cada: 0.17});
      } else {
        ventana('frente', w0, w1, yb + 0.45, yt, ZW, {vidrio: 0x7f8a90, marco: NEG, nx: 2});
        ventana('frente', w0, w1, yb, yb + 0.45, ZW, {vidrio: VID, marco: NEG, nx: 3});
      }
      // glazed return into the recess
      if (alRas.indexOf(i) < 0) {
        pano(ladoCara, ZW, ZR, yr, yt, ladoX, 'vidrio', VID);
        ventana('frente', ra + 0.03, rb - 0.03, yr, yt, ZR, {vidrio: VID, marco: NEG, nx: 2});
        caja(ra, rb, yr, yr + 0.05, ZW - 0.05, ZR, 'concreto', 0x6f675c);
        if (i === 0) baranda('frente', ra + 0.05, rb - 0.05, yr + 0.05, ZR - 0.1, {alto: 1.38, color: 0x3a3c3e, cada: 0.17});
      } else {
        caja(ra, rb, yr, yt, ZW, ZR, L, BR);
        ventana('frente', ra + 0.03, rb - 0.03, yr, yt, ZW, {vidrio: VID, marco: NEG, nx: 2});
      }
      pano('frente', Math.min(fa, ra), Math.max(fb, rb), yt + 0.01, yt + 0.24, ZW - 0.012, L, BRO);
    }
    caja(ra, rb, prev, TOP, ZW, ZR, L, BR);
  }
  // Right-hand bay (reaches the ground)
  ventanales(18.6, 20.4, 20.4, 22.0, 'der', 20.415, [1, 3]);

  // Left-hand bay, above the entrance
  caja(10.5, 12.3, 3.1, TOP, ZW, ZR, L, BR);
  {
    let prev = 3.1;
    for (let i = 0; i < N; i++) {
      const f = F0 + i * H, yb = f + (i === 0 ? 0.78 : 0.42), yr = f + 0.85, yt = f + 2.3;
      caja(8.9, 10.5, prev, yr, ZW, ZR, L, BR);
      prev = yt;
      if (i === 0) {
        ventana('frente', 10.54, 12.26, yb, yt, ZW, {vidrio: VID, marco: NEG, nx: 2});
        baranda('frente', 10.54, 12.26, yb, ZW - 0.07, {alto: yt - yb, color: 0x3a3c3e, cada: 0.17});
        baranda('frente', 8.95, 10.45, yr + 0.05, ZR - 0.1, {alto: 1.38, color: 0x3a3c3e, cada: 0.17});
      } else {
        ventana('frente', 10.54, 12.26, yb + 0.45, yt, ZW, {vidrio: 0x7f8a90, marco: NEG, nx: 2});
        ventana('frente', 10.54, 12.26, yb, yb + 0.45, ZW, {vidrio: VID, marco: NEG, nx: 3});
      }
      pano('izq', ZW, ZR, yr, yt, 10.485, 'vidrio', VID);
      ventana('frente', 8.93, 10.47, yr, yt, ZR, {vidrio: VID, marco: NEG, nx: 2});
      caja(8.9, 10.5, yr, yr + 0.05, ZW - 0.05, ZR, 'concreto', 0x6f675c);
      pano('frente', 8.9, 12.3, yt + 0.01, yt + 0.24, ZW - 0.012, L, BRO);
    }
    caja(8.9, 10.5, prev, TOP, ZW, ZR, L, BR);
  }

  // ---------- Central bay: pairs of small deep niches ----------
  const nichos = [[14.35, 15.3], [15.6, 16.55]];
  for (const [a, b] of [[14.2, 14.35], [15.3, 15.6], [16.55, 16.7]]) caja(a, b, 3.1, TOP, ZW, ZR, L, BR);
  for (const [a, b] of nichos) {
    let prev = 3.1;
    for (let i = 0; i < N; i++) {
      const f = F0 + i * H, y0 = f + (i === 0 ? 0.75 : 1.3), y1 = f + 2.3;
      caja(a, b, prev, y0, ZW, ZR, L, BR);
      prev = y1;
      ventana('frente', a + 0.03, b - 0.03, y0, y1 - 0.12, ZR, {vidrio: VOS, marco: NEG, ny: 2});
      pano('frente', a, b, y1 - 0.12, y1, ZR - 0.02, 'liso', SOF);
      caja(a, b, y0, y0 + 0.04, ZW - 0.04, ZR, 'concreto', 0x6f675c);
      pano('frente', a, b, y1 + 0.01, y1 + 0.24, ZW - 0.012, L, BRO);
    }
    caja(a, b, prev, TOP, ZW, ZR, L, BR);
    caja((a + b) / 2 - 0.08, (a + b) / 2 + 0.08, 18.85, 19.0, ZW - 0.25, ZW, 'metal', 0x3a3431);
  }
  for (let i = 1; i < N; i++) {
    const y = F0 + i * H + 0.5;
    caja(14.65, 14.93, y, y + 0.26, ZW - 0.04, ZW, 'liso', 0xcdbba6);
  }

  // ---------- Entrance: projecting brick beam with the building name ----------
  caja(8.3, 16.8, 3.1, 4.05, 0.1, ZR, L, BR);
  pano('frente', 8.3, 16.8, 3.82, 4.05, 0.088, L, BRO);
  caja(8.26, 16.84, 4.05, 4.1, 0.06, ZP, 'concreto', 0x6f5a4a);
  pano('frente', 8.3, 16.8, 3.1, 3.15, 0.085, 'liso', 0xd8d0c2);
  aviso('frente', 11.2, 12.7, 3.55, 3.79, 0.07, 'BALCONES', {fondo: BR, tinta: 0x2a1d18});
  aviso('frente', 11.6, 12.3, 3.36, 3.55, 0.07, 'DE', {fondo: BR, tinta: 0x2a1d18});
  aviso('frente', 11.2, 12.7, 3.16, 3.36, 0.07, 'VIZCAYA', {fondo: BR, tinta: 0x2a1d18});
  caja(8.95, 9.03, 3.35, 3.72, 0.0, 0.1, 'metal', NEG);
  caja(8.8, 9.2, 3.64, 3.72, -0.05, 0.1, 'metal', NEG);

  // Brick jambs below the beam
  caja(9.9, 10.8, 0, 3.1, 0.9, ZR, L, BR2);
  caja(14.4, 15.2, 0, 3.1, 0.9, ZR, L, BR2);
  aviso('frente', 10.0, 10.7, 2.5, 2.72, 0.885, 'CLL 127', {fondo: BR2, tinta: 0x2a1d18});
  aviso('frente', 10.0, 10.7, 2.26, 2.48, 0.885, '51 A - 15', {fondo: BR2, tinta: 0x2a1d18});
  pano('frente', 10.15, 10.55, 1.98, 2.18, 0.885, 'liso', 0x3f8f72);
  // Side gate and service opening
  for (const [a, b] of [[8.9, 9.9], [15.2, 16.7]]) {
    pano('frente', a, b, 0, 3.1, ZR - 0.02, 'vidrio', 0x1d2022);
    baranda('frente', a, b, 0, ZR - 0.3, {alto: 2.2, color: NEG, cada: 0.13});
    baranda('frente', a, b, 2.2, ZR - 0.3, {alto: 0.88, color: NEG, cada: 0.13});
  }
  // Timber door with small panes
  caja(10.8, 12.1, 0, 3.1, ZR - 0.12, ZR, 'liso', 0x6e3f24);
  rejilla(10.9, 12.0, 0.65, 2.75, 4, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZR - 0.135, 'vidrio', 0x3a3630);
  }, {margenX: 0.04, margenY: 0.04});
  // Glazed lobby behind black grilles
  ventana('frente', 12.1, 13.1, 0, 3.08, ZR, {vidrio: VOS, marco: NEG, nx: 2, ny: 3});
  ventana('frente', 13.1, 14.4, 0, 3.08, ZR, {vidrio: VOS, marco: NEG, nx: 2, ny: 3});
  baranda('frente', 12.1, 14.4, 0, ZR - 0.2, {alto: 2.3, color: NEG, cada: 0.14});
  baranda('frente', 12.1, 14.4, 2.3, ZR - 0.2, {alto: 0.78, color: NEG, cada: 0.14});

  // ---------- Ground floor, left: windows with white diamond lattice ----------
  function rombos(a0, a1, y0, y1, z) {
    const W = a1 - a0, A = y1 - y0, t = 0.022;
    for (let c = 0.3; c < W + A - 0.05; c += 0.38) {
      const s0 = Math.max(0, c - W), s1 = Math.min(A, c);
      for (const m of [0, 1]) {
        const X = s => m ? a1 - (c - s) : a0 + (c - s);
        cuad([X(s0) - t, y0 + s0, z], [X(s0) + t, y0 + s0, z],
             [X(s1) + t, y0 + s1, z], [X(s1) - t, y0 + s1, z], 'liso', 0xd9d8cf);
      }
    }
  }
  for (const [a, b, n] of [[2.65, 4.2, 2], [4.5, 6.85, 2]]) {
    ventana('frente', a, b, 0.9, 3.0, ZW, {vidrio: VOS, marco: NEG, grosor: 0.1, nx: n});
    rombos(a + 0.1, b - 0.1, 1.0, 2.9, ZW - 0.05);
  }

  // Louvred vents near the ground
  function persiana(a, b, y0, y1, z) {
    caja(a, b, y0, y1, z - 0.04, z, 'metal', 0x1f2123);
    const n = 5;
    for (let k = 0; k < n; k++) {
      const y = y0 + (y1 - y0) * (k + 0.3) / n;
      caja(a + 0.04, b - 0.04, y, y + 0.05, z - 0.08, z - 0.03, 'metal', 0x4a4d50);
    }
  }
  persiana(0.9, 2.6, 0.2, 0.65, ZW);
  persiana(16.75, 18.55, 0.3, 0.95, ZP);
  persiana(18.65, 19.45, 0.3, 0.95, ZW);

  // ---------- Round window on the right ----------
  function disco(cx, cy, r, z, mat, col) {
    const n = 24;
    for (let k = 0; k < n; k += 2) {
      const p = j => {
        const g = Math.PI * 2 * j / n;
        return [cx + r * Math.cos(g), cy + r * Math.sin(g), z];
      };
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), mat, col);
    }
  }
  disco(20.35, 1.9, 0.74, ZW - 0.02, 'metal', NEG);
  disco(20.35, 1.9, 0.66, ZW - 0.035, 'vidrio', VOS);
  caja(20.33, 20.37, 1.24, 2.56, ZW - 0.06, ZW - 0.02, 'metal', NEG);
  caja(19.69, 21.01, 1.88, 1.92, ZW - 0.06, ZW - 0.02, 'metal', NEG);

  // ---------- Courtyard, side and back faces (inferred) ----------
  for (let i = 0; i < N; i++) {
    const y0 = F0 + i * H + 0.9, y1 = F0 + i * H + 2.3;
    for (const [a, b] of [[1.5, 3.7], [5.6, 7.8], [19.8, 22.0], [24.0, 26.2]]) {
      ventana('fondo', a, b, y0, y1, 20, {vidrio: VID, marco: NEG, nx: 2});
      ventana('frente', a, b, y0, y1, 27, {vidrio: VID, marco: NEG, nx: 2});
    }
    ventana('izq', 22.8, 24.2, y0, y1, 10, {vidrio: VID, marco: NEG, nx: 2});
    ventana('der', 22.8, 24.2, y0, y1, 18, {vidrio: VID, marco: NEG, nx: 2});
    rejilla(0.8, XR - 0.6, y0, y1, 7, 1, (a0, a1, b0, b1, k) => {
      const chico = k === 3;
      ventana('fondo', a0 + (chico ? 1.1 : 0.6), a1 - (chico ? 1.1 : 0.6), chico ? b0 + 0.4 : b0, b1, 47.9,
        {vidrio: VID, marco: NEG, nx: chico ? 1 : 3});
      pano('fondo', a0 + 0.5, a1 - 0.5, b1 + 0.01, b1 + 0.24, 47.912, L, BRO);
    });
  }
  // Ground floor at the back
  for (const a of [2, 7, 18.5, 23.5]) {
    ventana('fondo', a, a + 2.4, 0.9, 2.5, 47.9, {vidrio: VOS, marco: NEG, nx: 3});
  }
  caja(13.2, 14.6, 0, 2.3, 47.9, 47.97, 'metal', 0x3a3c3e);
}
