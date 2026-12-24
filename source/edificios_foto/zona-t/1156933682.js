export const medidas = { ancho: 14.7, fondo: 17.4, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb17c5f, BR2 = 0xa8634a, BRD = 0x95563f, ROJO = 0x8a4a3b;
  const TILE = 0x6b6d62, CON = 0x99958b, DARK = 0x34302c, GL = 0x56616a, GLD = 0x2b2826;
  const F = 0.4, S = 0.6, R = 1.6, C = 1.3, B = 15.6, TOP = 21;
  const sill = k => 4.75 + 2.85 * k;
  const H = 1.4;

  // ---------- main volumes ----------
  caja(0.03, 12.8, 0, 6.5, R, B, 'ladrillo', BR2);
  caja(12.8, 14.7, 0, 6.5, R, 1.8, 'ladrillo', BR2);
  caja(0.03, 10.6, 3.5, 6.5, S, R, 'ladrillo', BR);
  caja(0.03, 12.8, 6.5, TOP, S, B, 'ladrillo', BR);
  caja(12.8, 14.7, 6.5, TOP, S, 1.8, 'ladrillo', BR);
  caja(0.03, 4.95, 0, 18, B, 17.25, 'ladrillo', BR);
  // painted left party wall
  pano('izq', 0.65, B, 0, TOP, 0, 'liso', ROJO);

  // ---------- front brick skin with real window openings ----------
  const columna = (xa, xb, wa, wb, ya, huecos) => {
    caja(xa, wa, ya, TOP, F, S, 'ladrillo', BR);
    caja(wb, xb, ya, TOP, F, S, 'ladrillo', BR);
    let y = ya;
    for (const h of huecos) {
      if (h[0] > y) caja(wa, wb, y, h[0], F, S, 'ladrillo', BR);
      y = h[1];
    }
    if (y < TOP) caja(wa, wb, y, TOP, F, S, 'ladrillo', BR);
  };
  const vent = (a, b, y0, y1, corte) => {
    const m = a + (b - a) * corte;
    ventana('frente', a, m, y0, y1, S, {vidrio: GL, marco: DARK, grosor: 0.05, saliente: 0.05});
    ventana('frente', m, b, y0, y1, S, {vidrio: GL, marco: DARK, grosor: 0.05, saliente: 0.05});
    caja(a - 0.05, b + 0.05, y0 - 0.09, y0, F - 0.05, S, 'concreto', 0x4a4742);
  };

  // left column of windows
  const hi = [], hd = [];
  for (let k = 0; k < 6; k++) hi.push([sill(k), sill(k) + H]);
  for (let k = 1; k < 6; k++) hd.push([sill(k), sill(k) + H]);
  columna(0, 4.4, 1.0, 2.55, 3.5, hi);
  hi.forEach(h => vent(1.0, 2.55, h[0], h[1], 0.2));
  // right column of windows, above the entrance recess
  columna(10.6, 14.7, 12.1, 13.65, 6.5, hd);
  hd.forEach(h => vent(12.1, 13.65, h[0], h[1], 0.79));
  caja(10.1, 10.6, 3.5, TOP, F, S, 'ladrillo', BR);

  // central strip
  caja(4.4, 10.1, 3.5, sill(0), F, S, 'ladrillo', BR);
  const cortes = [0, 0.19, 0.245, 0.305, 0.495, 0.695, 0.755, 0.815, 1];
  for (let k = 0; k < 5; k++) {
    const y0 = sill(k), y1 = y0 + H;
    for (let i = 0; i < 8; i++) {
      ventana('frente', 4.4 + 5.7 * cortes[i], 4.4 + 5.7 * cortes[i + 1], y0, y1, S,
        {vidrio: GL, marco: DARK, grosor: 0.04, saliente: 0.05});
    }
    caja(4.4, 10.1, y0 - 0.1, y0, F - 0.05, S, 'concreto', 0x4a4a44);
    caja(4.4, 10.1, y1, y1 + 0.07, F + 0.04, S, 'metal', DARK);
    if (k < 4) {
      const t0 = y1 + 0.07, t1 = sill(k + 1) - 0.1;
      pano('frente', 4.4, 10.1, t0, t1, S - 0.03, 'liso', TILE);
      // tile joints
      for (let j = 1; j < 7; j++) {
        const y = t0 + (t1 - t0) * j / 7;
        pano('frente', 4.4, 10.1, y - 0.008, y + 0.008, S - 0.04, 'liso', 0x85867a);
      }
      for (let j = 1; j < 38; j++) {
        const x = 4.4 + 5.7 * j / 38;
        pano('frente', x - 0.007, x + 0.007, t0, t1, S - 0.04, 'liso', 0x7d7e73);
      }
    }
  }

  // top storey over the strip: small window, large centre window with concrete, small window
  const ys = sill(4) + H + 0.07, t = sill(5), t1 = t + H;
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, F, S, 'ladrillo', BR);
  muro(4.4, 6.1, ys, t);
  muro(4.4, 4.45, t, t1);
  muro(5.7, 6.1, t, t1);
  muro(4.4, 6.1, t1, TOP);
  vent(4.45, 5.7, t, t1, 0.2);
  muro(6.1, 8.3, ys, 18.45);
  ventana('frente', 6.1, 8.3, 18.45, 20.35, S - 0.1, {vidrio: 0x7d8991, marco: DARK, grosor: 0.06, nx: 2});
  caja(6.1, 8.3, 18.36, 18.45, F - 0.05, S, 'concreto', 0x4a4742);
  caja(6.1, 8.3, 20.35, TOP + 0.12, F, S + 0.1, 'concreto', CON);
  muro(8.3, 8.85, ys, t);
  muro(8.3, 8.85, t, TOP);
  muro(8.85, 10.1, ys, t);
  muro(8.85, 10.1, t1, TOP);
  vent(8.85, 10.1, t, t1, 0.2);

  // parapet coping
  caja(0, 6.1, TOP, TOP + 0.09, F - 0.04, 0.7, 'concreto', 0x5b4a42);
  caja(8.3, 14.7, TOP, TOP + 0.09, F - 0.04, 0.7, 'concreto', 0x5b4a42);
  caja(14.5, 14.7, TOP, TOP + 0.09, 0.7, 1.8, 'concreto', 0x5b4a42);

  // ---------- brick band over the ground floor ----------
  caja(0, 10.6, 3.5, 3.76, F - 0.08, S, 'ladrillo', BRD);
  for (let x = 0.12; x < 10.6; x += 0.24)
    pano('frente', x - 0.008, x + 0.008, 3.5, 3.76, F - 0.09, 'liso', 0xb89a86);

  // ---------- entrance recess ----------
  caja(14.1, 14.7, 0, 6.5, F, R, 'ladrillo', BR2);
  caja(10.6, 14.1, 6.5, 6.74, F - 0.03, S, 'ladrillo', BRD);
  pano('frente', 10.6, 14.1, 6.28, 6.5, R - 0.03, 'liso', 0xb9a893);
  ventana('frente', 10.6, 14.1, 4.05, 6.28, R, {vidrio: 0x3d3a36, marco: DARK, grosor: 0.07, nx: 2});
  caja(10.6, 14.1, 3.08, 4.05, R - 0.15, R, 'concreto', 0xa29d93);
  ventana('frente', 10.65, 12.1, 0.45, 3.0, R, {vidrio: GLD, marco: 0x211e1c, grosor: 0.08, nx: 2});
  caja(11.33, 11.36, 1.3, 1.9, R - 0.12, R, 'metal', 0xb5b5b0);
  aviso('frente', 12.4, 13.5, 2.1, 2.5, R - 0.03, '79-50', {fondo: BR2, tinta: 0x1c1a19});
  caja(12.36, 12.48, 1.55, 1.8, R - 0.06, R, 'metal', 0x1d1d1d);
  aviso('frente', 11.6, 12.05, 4.5, 4.85, R - 0.09, 'SE ARRIENDA', {fondo: 0xe8e2dc, tinta: 0xb23a35});
  // security camera on the pier
  caja(14.3, 14.42, 3.55, 3.65, F - 0.2, F, 'metal', 0xe0e0dc);

  // ---------- ground floor, circular window wall ----------
  caja(8.1, 10.6, 0, 3.5, C, R, 'ladrillo', BR2);
  caja(8.6, 10.1, 1.25, 2.85, C - 0.04, C, 'concreto', 0x9a9184);
  const disco = (cx, cy, r, z, mat, col) => {
    const n = 14, e = 0.04;
    for (let i = 0; i < n; i++) {
      const a = e + (Math.PI - 2 * e) * i / n, b = e + (Math.PI - 2 * e) * (i + 1) / n;
      const xa = r * Math.sin(a), ya = cy + r * Math.cos(a);
      const xb = r * Math.sin(b), yb = cy + r * Math.cos(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], mat, col);
    }
  };
  disco(9.35, 2.05, 0.73, C - 0.05, 'metal', 0x2a211c);
  disco(9.35, 2.05, 0.67, C - 0.065, 'vidrio', 0x3a2620);
  caja(9.29, 9.41, 1.38, 2.72, C - 0.09, C - 0.04, 'metal', 0x7a5a45);
  // black wall planter beside the door
  caja(10.22, 10.52, 1.95, 2.3, C - 0.2, C, 'metal', 0x171717);
  caja(10.25, 10.49, 2.3, 2.42, C - 0.18, C - 0.02, 'liso', 0x66794f);

  // ---------- garages ----------
  caja(0, 0.3, 0, 3.5, F, R, 'ladrillo', BR2);
  caja(3.7, 4.4, 0, 3.5, F + 0.05, R, 'ladrillo', BR2);
  caja(4.4, 4.8, 0, 3.5, C, R, 'ladrillo', BR2);
  const garaje = (a, b) => {
    pano('frente', a, b, 0, 3.5, R - 0.02, 'metal', 0x111213);
    const n = 17;
    for (let i = 0; i < n; i++) {
      const y = 0.06 + i * 3.4 / n;
      caja(a, b, y, y + 0.12, R - 0.09, R, 'metal', 0x292b2d);
    }
    for (let i = 0; i <= 2; i++) {
      const x = a + (b - a - 0.07) * i / 2;
      caja(x, x + 0.07, 0, 3.5, R - 0.12, R, 'metal', 0x1c1d1f);
    }
  };
  garaje(0.3, 3.7);
  garaje(4.8, 8.1);
  aviso('frente', 6.3, 6.6, 1.95, 2.2, R - 0.13, 'GARAJE', {fondo: 0xe39a2c, tinta: 0x2a1a10});

  // ---------- steps, side walls and planter ----------
  caja(8.45, 14.2, 0, 0.45, -0.4, R, 'ladrillo', 0xa9705c);
  caja(8.45, 14.2, 0.38, 0.46, -0.44, -0.2, 'concreto', 0x8c867d);
  caja(8.45, 14.2, 0, 0.3, -0.8, -0.4, 'concreto', 0x8f877d);
  caja(8.45, 14.2, 0, 0.15, -1.2, -0.8, 'concreto', 0x8f877d);
  caja(10.6, 12.2, 0.45, 0.55, 1.15, R, 'ladrillo', BRD);
  caja(8.0, 8.45, 0, 0.95, -1.3, C, 'ladrillo', BR2);
  caja(14.2, 14.7, 0, 0.95, -1.3, F, 'ladrillo', BR2);
  caja(0, 3.7, 0, 0.65, -1.2, F + 0.05, 'ladrillo', BR2);
  for (let i = 0; i < 8; i++) {
    const x = 0.1 + i * 0.44;
    caja(x, x + 0.36, 0.65, 0.95, -1.1, -0.75, 'liso', 0xb5654a);
    caja(x + 0.03, x + 0.33, 0.95, 1.13, -1.07, -0.78, 'liso', i % 2 ? 0x61713f : 0x8d4f86);
  }

  // ---------- roof: slope rising from the street, flat ridge, slope to the back ----------
  const yr = 23.3, z1 = 6.5, z2 = 9, xi = 0.03, xd = 12.8, TEJA = 0x8b5040;
  cuad([xi, TOP, 0.65], [xd, TOP, 0.65], [xd, yr, z1], [xi, yr, z1], 'liso', TEJA);
  techo(xi, xd, z1, z2, yr, 'concreto', 0x86766b);
  cuad([xi, yr, z2], [xd, yr, z2], [xd, TOP, B], [xi, TOP, B], 'liso', TEJA);
  cuad([xi, TOP, 0.65], [xi, yr, z1], [xi, yr, z2], [xi, TOP, B], 'liso', ROJO);
  cuad([xd, TOP, 0.65], [xd, yr, z1], [xd, yr, z2], [xd, TOP, B], 'ladrillo', BR);
  // brick lift / stair tower
  caja(9.3, 12.7, TOP, 23.92, 3.2, 8.2, 'ladrillo', 0xa9684f);
  caja(9.25, 12.75, 23.92, 24, 3.15, 8.25, 'concreto', 0x6b5148);

  // ---------- back facade (inferred) ----------
  for (let k = -1; k < 6; k++) {
    const y = k < 0 ? 1.3 : sill(k);
    for (let i = 0; i < 3; i++) {
      const x = 5.6 + i * 2.4;
      ventana('fondo', x, x + 1.7, y, y + H, B, {vidrio: GL, marco: DARK, nx: 2});
    }
    if (y + H < 17.8)
      ventana('fondo', 1.5, 3.5, y, y + H, 17.25, {vidrio: GL, marco: DARK, nx: 2});
  }
  ventana('fondo', 1.5, 3.5, sill(5), sill(5) + H, B, {vidrio: GL, marco: DARK, nx: 2});
  caja(0.03, 4.95, 18, 18.12, B, 17.25, 'concreto', 0x7d7068);

  // ---------- rental signs on the first office floor ----------
  aviso('frente', 4.55, 5.4, 5.45, 6.0, S - 0.08, 'SE ARRIENDA OFICINA', {fondo: 0xe9e2dc, tinta: 0x8f2f2c});
  aviso('frente', 6.25, 7.05, 5.4, 5.95, S - 0.08, '533 2934', {fondo: 0xe6d7a0, tinta: 0x1c1c1c});
  aviso('frente', 9.15, 9.95, 5.4, 5.95, S - 0.08, '533 2934', {fondo: 0xe6d7a0, tinta: 0x1c1c1c});
  aviso('frente', 1.75, 2.45, 5.35, 5.85, S - 0.08, '533 2934', {fondo: 0xe6d7a0, tinta: 0x1c1c1c});
}
