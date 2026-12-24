export const medidas = { ancho: 7.5, fondo: 7.4, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, GRISCL = 0xc9c8c3, AMAR = 0xf2ae1c, ROJO = 0xcf2a2c;
  const NEGRO = 0x232326, GRAFITO = 0x38383c, VID = 0x35434a, CARTEL = 0xf6cf3a;

  // ---------- SERVITECA (rear shop) ----------
  const zs = 3.7;
  caja(0.05, 5.1, 0, 3.75, zs, 7.35, 'liso', GRAFITO);
  caja(0.05, 5.1, 0, 0.12, zs - 0.1, zs, 'concreto', 0x9a9890);
  // dark fascia with red line
  caja(0, 5.1, 2.7, 3.85, zs - 0.25, zs + 0.05, 'liso', NEGRO);
  cuad([0, 2.7, zs - 0.25], [5.1, 2.7, zs - 0.25], [5.1, 2.7, zs], [0, 2.7, zs], 'liso', NEGRO);
  caja(0, 5.1, 3.0, 3.07, zs - 0.29, zs - 0.25, 'liso', ROJO);
  aviso('frente', 1.1, 4.1, 3.2, 3.7, zs - 0.27, 'SERVITECA', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 0.2, 4.9, 2.74, 2.97, zs - 0.27, 'ALINEACION  BALANCEO  MONTALLANTAS  FRENOS', {fondo: NEGRO, tinta: 0xe4e4e4});
  // glazed bays and piers
  ventana('frente', 0.3, 1.65, 0.12, 2.65, zs, {vidrio: VID, marco: 0x1b1b1d, nx: 2, ny: 2});
  ventana('frente', 1.95, 3.35, 0.12, 2.65, zs, {vidrio: VID, marco: 0x1b1b1d, nx: 2, ny: 3});
  ventana('frente', 3.65, 4.95, 0.12, 2.65, zs, {vidrio: VID, marco: 0x1b1b1d, nx: 2, ny: 3});
  for (const x of [0.05, 1.7, 3.4]) {
    caja(x, x + 0.2, 0, 2.7, zs - 0.14, zs, 'liso', x < 1 ? ROJO : GRISCL);
  }
  // roof parapet of the shop
  techo(0.05, 5.1, zs, 7.35, 3.76, 'concreto', 0x8d8b86);
  caja(0.05, 0.2, 3.75, 3.95, 4.3, 7.35, 'liso', NEGRO);
  caja(0.05, 5.1, 3.75, 3.95, 7.2, 7.35, 'liso', NEGRO);

  // left side
  caja(0, 0.05, 2.7, 3.85, zs, 7.35, 'liso', NEGRO);
  caja(0, 0.05, 0, 0.5, zs, 7.35, 'liso', ROJO);
  ventana('izq', 4.1, 5.4, 0.6, 2.5, 0.05, {vidrio: VID, marco: 0x1b1b1d, nx: 2, saliente: 0.04});
  ventana('izq', 5.7, 7.0, 0.6, 2.5, 0.05, {vidrio: VID, marco: 0x1b1b1d, nx: 2, saliente: 0.04});

  // ---------- WHITE BLOCK WITH PRICE BOARD ----------
  const zb = 3.35;
  caja(5.1, 7.45, 0, 3.95, zb, 7.35, 'liso', BLANCO);
  caja(5.1, 7.45, 0, 0.3, zb - 0.03, zb, 'concreto', 0xa9a7a0);
  techo(5.1, 7.45, zb, 7.35, 3.96, 'concreto', 0xa5a39d);
  caja(5.25, 7.3, 0.5, 3.65, zb - 0.06, zb, 'liso', CARTEL);
  const zt = zb - 0.08;
  aviso('frente', 5.4, 7.15, 2.92, 3.2, zt, 'SANTA SOFIA 127', {fondo: CARTEL, tinta: 0xd8492a});
  aviso('frente', 5.4, 7.15, 2.45, 2.85, zt, 'Shell Super', {fondo: CARTEL, tinta: 0x3f8a35});
  aviso('frente', 5.32, 7.23, 1.7, 2.4, zt, '$15490', {fondo: CARTEL, tinta: 0x15150f});
  aviso('frente', 5.4, 7.15, 1.1, 1.5, zt, 'Tumarket', {fondo: CARTEL, tinta: 0x3b9a86});
  caja(6.17, 6.39, 3.28, 3.5, zt, zb - 0.06, 'liso', ROJO);
  // panel joints and downpipe on the right wall
  for (const z of [4.35, 5.35, 6.35]) {
    caja(7.45, 7.47, 0, 3.95, z, z + 0.04, 'liso', 0xb5b4ae);
  }
  caja(7.45, 7.5, 0, 3.95, 7.05, 7.13, 'metal', 0x8b8c8c);
  ventana('der', 5.6, 6.2, 2.5, 3.1, 7.45, {vidrio: VID, marco: 0x77797a, saliente: 0.04});

  // black water tanks on the roof
  for (const x of [5.4, 6.45]) {
    caja(x, x + 0.8, 3.95, 4.6, 6.1, 6.9, 'liso', 0x1d1e20);
    caja(x + 0.1, x + 0.7, 4.6, 4.75, 6.2, 6.8, 'liso', 0x292a2d);
    caja(x + 0.28, x + 0.52, 4.75, 4.81, 6.38, 6.62, 'liso', 0x1d1e20);
  }
  // rooftop condenser and duct
  caja(1.2, 2.2, 3.75, 4.35, 5.7, 6.5, 'metal', 0xa8aaa9);
  caja(3.3, 3.55, 3.75, 4.6, 6.0, 6.25, 'metal', 0x8f9191);

  // back
  caja(2.2, 3.15, 0, 2.15, 7.35, 7.39, 'metal', 0x6c6f71);
  rejilla(0.4, 4.9, 2.5, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 7.35, {vidrio: VID, marco: 0x55585a, saliente: 0.04, nx: 2});
  }, {margenX: 0.2, margenY: 0.03});

  // ---------- CANOPY ----------
  const cb = 4.2, zf = 4.6;
  caja(0.05, 7.45, 5.05, 5.5, 0.05, zf - 0.05, 'liso', BLANCO);
  caja(0, 7.5, 4.5, 5.05, 0, zf, 'liso', AMAR);
  caja(0.03, 7.47, 4.38, 4.5, 0.03, zf - 0.03, 'liso', ROJO);
  caja(0.06, 7.44, cb, 4.38, 0.06, zf - 0.06, 'liso', BLANCO);
  techo(0, 7.5, 0, zf, 5.06, 'liso', AMAR);
  techo(0.05, 7.45, 0.05, zf - 0.05, 5.51, 'metal', 0xc4c5c3);
  // undersides
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  bajo(0, 7.5, 0, zf, 4.5, 'liso', AMAR);
  bajo(0.03, 7.47, 0.03, zf - 0.03, 4.38, 'liso', ROJO);
  bajo(0.06, 7.44, 0.06, zf - 0.06, cb, 'liso', 0xd8d7d2);
  for (let i = 1; i < 12; i++) {
    const x = 0.06 + i * 0.615;
    bajo(x, x + 0.025, 0.06, zf - 0.06, cb - 0.008, 'liso', 0xa9a8a3);
  }
  for (const x of [1.4, 3.6, 5.8]) {
    for (const z of [0.7, 2.4]) bajo(x, x + 0.45, z, z + 0.45, cb - 0.015, 'liso', 0xfffdf0);
  }

  // pennants around the canopy edge
  const cols = [0xf5c832, ROJO, 0xf0eee6];
  const n = 26, w = 7.44 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.03 + i * w, m = a + w / 2;
    cuad([a, 4.4, 0.02], [a + w, 4.4, 0.02], [m + 0.015, 4.13, 0.02], [m - 0.015, 4.13, 0.02], 'liso', cols[i % 3]);
  }
  const ns = 16, ws = 4.5 / ns;
  for (let i = 0; i < ns; i++) {
    const a = 0.04 + i * ws, m = a + ws / 2;
    for (const x of [0.02, 7.48]) {
      cuad([x, 4.4, a], [x, 4.4, a + ws], [x, 4.13, m + 0.015], [x, 4.13, m - 0.015], 'liso', cols[i % 3]);
    }
  }

  // ---------- SHELL LOGO ----------
  const pecten = (P, cx, y) => {
    const fan = (r, h, yb, bw, d, color) => {
      const k = 10;
      for (let i = 0; i < k; i++) {
        const t0 = Math.PI * (1.08 - 1.16 * i / k), t1 = Math.PI * (1.08 - 1.16 * (i + 1) / k);
        const s0 = -1 + 2 * i / k, s1 = -1 + 2 * (i + 1) / k;
        cuad(P(cx + s0 * bw, yb, d), P(cx + s1 * bw, yb, d),
          P(cx + Math.cos(t1) * r, yb + h * (0.45 + 0.55 * Math.sin(t1)), d),
          P(cx + Math.cos(t0) * r, yb + h * (0.45 + 0.55 * Math.sin(t0)), d), 'liso', color);
      }
    };
    fan(0.44, 0.76, y, 0.2, 0.012, 0xd8261c);
    fan(0.36, 0.63, y + 0.07, 0.13, 0.022, 0xf9c51d);
    for (let i = 0; i < 7; i++) {
      const t = Math.PI * (0.92 - 0.84 * i / 6);
      const bx = cx + (i - 3) * 0.028, tx = cx + Math.cos(t) * 0.34;
      const ty = y + 0.07 + 0.6 * (0.45 + 0.55 * Math.sin(t));
      cuad(P(bx - 0.008, y + 0.1, 0.032), P(bx + 0.008, y + 0.1, 0.032),
        P(tx + 0.016, ty, 0.032), P(tx - 0.016, ty, 0.032), 'liso', 0xd8261c);
    }
  };
  // front sign panel, taller than the fascia
  caja(0.45, 1.75, 4.45, 5.75, -0.12, 0.1, 'liso', 0xf3f2ee);
  bajo(0.45, 1.75, -0.12, 0.1, 4.45, 'liso', GRISCL);
  pecten((a, y, d) => [a, y, -0.12 - d], 1.1, 4.72);

  // ---------- COLUMNS (tapered, wider at the top) ----------
  const columna = (cx, cz) => {
    const b = 0.19, t = 0.3, d = 0.17;
    const B = [[cx - b, 0, cz - d], [cx + b, 0, cz - d], [cx + b, 0, cz + d], [cx - b, 0, cz + d]];
    const T = [[cx - t, cb, cz - d], [cx + t, cb, cz - d], [cx + t, cb, cz + d], [cx - t, cb, cz + d]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(B[i], B[j], T[j], T[i], 'liso', 0xdcdbd6);
    }
    caja(cx - 0.27, cx + 0.27, 0, 0.35, cz - 0.24, cz + 0.24, 'liso', 0x4d5a68);
  };
  columna(1.5, 1.7);
  columna(6.0, 1.7);

  // ---------- PUMP ISLANDS ----------
  for (const cx of [1.5, 6.0]) {
    caja(cx - 1.05, cx + 1.05, 0, 0.14, 1.25, 2.15, 'concreto', 0xb4b1a8);
    const px = cx < 3 ? cx + 0.36 : cx - 0.96;
    caja(px, px + 0.6, 0.14, 1.75, 1.45, 1.95, 'liso', 0xe9e8e4);
    caja(px - 0.02, px + 0.62, 1.4, 1.8, 1.42, 1.98, 'liso', AMAR);
    caja(px + 0.02, px + 0.58, 0.14, 0.55, 1.43, 1.97, 'liso', ROJO);
    pano('frente', px + 0.12, px + 0.48, 0.95, 1.25, 1.44, 'vidrio', 0x20282c);
    pano('fondo', px + 0.12, px + 0.48, 0.95, 1.25, 1.96, 'vidrio', 0x20282c);
    aviso('frente', px + 0.04, px + 0.56, 1.48, 1.72, 1.41, 'Shell', {fondo: AMAR, tinta: ROJO});
    baranda('frente', cx - 1.0, cx + 1.0, 0.14, 1.3, {alto: 0.55, color: 0x56657a, cada: 0.65});
  }
}
