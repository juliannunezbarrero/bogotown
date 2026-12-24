export const medidas = { ancho: 94.3, fondo: 39.5, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e6df, OC = 0xc79a45, RO = 0xa5473a, TE = 0xa9563f, TE2 = 0x8c4433;
  const VI = 0x2c3840, MA = 0x3b2f2a, PI = 0xb59a72, OS = 0x4a3328;

  // Local frame along an oblique facade: s along it, y up, d inward
  const marco = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    return (s, y, d) => [ax + ux * s - uz * d, y, az + uz * s + ux * d];
  };
  const R = marco(0, 0, 1, 0);              // axis-aligned
  const B = marco(28.6, 0, 56.5, 2.7);      // low left wing
  const D = marco(74.1, 3.0, 92.0, 0.4);    // right wing

  const bloque = (F, s0, s1, y0, y1, d0, d1, m, c) => {
    cuad(F(s0, y0, d0), F(s1, y0, d0), F(s1, y1, d0), F(s0, y1, d0), m, c);
    cuad(F(s1, y0, d1), F(s0, y0, d1), F(s0, y1, d1), F(s1, y1, d1), m, c);
    cuad(F(s0, y0, d1), F(s0, y0, d0), F(s0, y1, d0), F(s0, y1, d1), m, c);
    cuad(F(s1, y0, d0), F(s1, y0, d1), F(s1, y1, d1), F(s1, y1, d0), m, c);
    cuad(F(s0, y1, d0), F(s1, y1, d0), F(s1, y1, d1), F(s0, y1, d1), m, c);
  };
  const plano = (F, s0, s1, y0, y1, d, m, c) =>
    cuad(F(s0, y0, d), F(s1, y0, d), F(s1, y1, d), F(s0, y1, d), m, c);
  const vent = (F, s0, s1, y0, y1, d, nx, col) => {
    const g = 0.08, e = d - 0.07, c = col || MA;
    plano(F, s0, s1, y0, y1, d - 0.03, 'vidrio', VI);
    plano(F, s0, s1, y0, y0 + g, e, 'liso', c);
    plano(F, s0, s1, y1 - g, y1, e, 'liso', c);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      plano(F, s, s + g, y0, y1, e, 'liso', c);
    }
  };
  // One tiled slope with ribs
  const falda = (F, s0, s1, d0, y0, d1, y1, c, c2, paso) => {
    cuad(F(s0, y0, d0), F(s1, y0, d0), F(s1, y1, d1), F(s0, y1, d1), 'liso', c);
    const n = Math.max(1, Math.floor((s1 - s0) / paso));
    for (let i = 0; i < n; i++) {
      const s = s0 + (i + 0.3) * (s1 - s0) / n, w = paso * 0.35;
      cuad(F(s, y0 + 0.04, d0), F(s + w, y0 + 0.04, d0), F(s + w, y1 + 0.04, d1), F(s, y1 + 0.04, d1), 'liso', c2);
    }
  };
  const dosAguas = (F, s0, s1, d0, y0, dm, ym, d1, y1, paso) => {
    falda(F, s0, s1, d0, y0, dm, ym, TE, TE2, paso);
    falda(F, s0, s1, d1, y1, dm, ym, TE, TE2, paso);
    plano(F, s0, s1, y0 - 0.18, y0, d0, 'liso', TE2);
    plano(F, s0, s1, y1 - 0.18, y1, d1, 'liso', TE2);
    for (const s of [s0 + 0.03, s1 - 0.03])
      cuad(F(s, y0 - 0.1, d0), F(s, ym - 0.02, dm - 0.1), F(s, ym - 0.02, dm + 0.1), F(s, y1 - 0.1, d1), 'liso', BL);
  };
  const curva = (c, w, y, h) => {
    const p = [];
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * i / 12;
      p.push([c - w / 2 * Math.cos(a), y + h * Math.sin(a)]);
    }
    return p;
  };
  // Parapet with a curved/stepped silhouette and ochre moulding
  const remate = (F, pts, yb, d0, d1) => {
    const a = d0 - 0.1, b = d1 + 0.1, t = 0.26;
    for (let i = 0; i < pts.length - 1; i++) {
      const [s, y] = pts[i], [q, z] = pts[i + 1];
      if (Math.abs(q - s) < 0.01) {
        cuad(F(s, y, a), F(s, z, a), F(s, z, b), F(s, y, b), 'liso', OC);
        continue;
      }
      for (const d of [d0, d1]) cuad(F(s, yb, d), F(q, yb, d), F(q, z, d), F(s, y, d), 'liso', BL);
      for (const d of [a, b]) cuad(F(s, y - t, d), F(q, z - t, d), F(q, z, d), F(s, y, d), 'liso', OC);
      cuad(F(s, y, a), F(q, z, a), F(q, z, b), F(s, y, b), 'liso', OC);
      cuad(F(s, y - t, a), F(q, z - t, a), F(q, z - t, d0), F(s, y - t, d0), 'liso', OC);
    }
    for (const [s, y] of [pts[0], pts[pts.length - 1]])
      cuad(F(s, yb, d0), F(s, yb, d1), F(s, y, d1), F(s, y, d0), 'liso', BL);
  };

  // ---------- 1. LEFT BUILDING, "La Maria" ----------
  caja(2.95, 19.8, 0, 4.9, 2.2, 38, 'liso', BL);
  remate(R, [[2.95, 5.2], [5.2, 5.2], [5.2, 5.7], [7.6, 5.9], ...curva(11.4, 6.2, 6.25, 1.25), [15.2, 5.9], [17.6, 5.7], [17.6, 5.2], [19.8, 5.2]], 4.8, 2.2, 2.55);
  aviso('frente', 8.0, 14.8, 4.75, 6.15, 2.12, 'La Maria', {fondo: BL, tinta: 0x2a2624});
  // light metal roof, ridge running to the back
  cuad([2.95, 4.95, 2.55], [11.4, 6.2, 2.55], [11.4, 6.2, 38], [2.95, 4.95, 38], 'metal', 0xc9ced1);
  cuad([19.8, 4.95, 2.55], [11.4, 6.2, 2.55], [11.4, 6.2, 38], [19.8, 4.95, 38], 'metal', 0xc9ced1);
  cuad([2.95, 4.85, 37.98], [11.3, 6.19, 37.98], [11.5, 6.19, 37.98], [19.8, 4.85, 37.98], 'liso', BL);
  // porch
  falda(R, 3.0, 19.8, 0.2, 3.25, 2.2, 4.3, TE, TE2, 0.55);
  caja(3.0, 19.8, 3.0, 3.22, 0.25, 0.45, 'liso', OS);
  for (const x of [3.0, 8.4, 13.8, 19.1]) caja(x, x + 0.7, 0, 3.1, 0.25, 0.95, 'liso', RO);
  pano('frente', 2.95, 19.8, 0, 0.7, 2.17, 'liso', RO);
  ventana('frente', 4.4, 7.8, 0.9, 2.7, 2.2, {vidrio: VI, marco: MA, nx: 3});
  ventana('frente', 9.6, 13.2, 0.05, 2.8, 2.2, {vidrio: VI, marco: MA, nx: 4});
  ventana('frente', 15, 18.4, 0.9, 2.7, 2.2, {vidrio: VI, marco: MA, nx: 3});
  for (let i = 0; i < 6; i++) {
    const z = 5 + i * 5.5;
    ventana('izq', z, z + 2.2, 1.2, 3, 2.95, {vidrio: VI, marco: MA, nx: 2});
    if (z > 14.6) ventana('der', z, z + 2.2, 1.2, 3, 19.8, {vidrio: VI, marco: MA, nx: 2});
  }
  pano('izq', 2.2, 38, 0, 0.7, 2.92, 'liso', RO);
  pano('der', 14.6, 38, 0, 0.7, 19.83, 'liso', RO);
  ventana('fondo', 5, 8, 1.2, 3, 38, {vidrio: VI, marco: MA, nx: 2});
  ventana('fondo', 14, 17, 1.2, 3, 38, {vidrio: VI, marco: MA, nx: 2});

  // ---------- 2. LOW LINK behind the entrance gate ----------
  caja(19.8, 29, 0, 3.9, 1, 14.3, 'liso', 0xd9c7a6);
  dosAguas(R, 19.8, 29, 0.3, 3.9, 7.6, 5.5, 14.5, 3.95, 0.55);
  pano('frente', 19.8, 28.4, 0, 0.8, 0.96, 'ladrillo', PI);
  ventana('frente', 20.8, 22.8, 1.1, 2.7, 1, {vidrio: VI, marco: MA, nx: 2, ny: 2});
  caja(24, 25.7, 0, 2.8, 0.88, 1.02, 'liso', OS);
  ventana('frente', 26.5, 28, 1.1, 2.7, 1, {vidrio: VI, marco: MA, nx: 2, ny: 2});
  ventana('fondo', 23.5, 25.5, 1.2, 2.7, 14.3, {vidrio: VI, marco: MA, nx: 2});

  // ---------- 3. LONG LOW WING (oblique) ----------
  bloque(B, 0, 29.3, 0, 4.0, 0.8, 13.9, 'liso', BL);
  dosAguas(B, 0, 29.2, 0.15, 4.0, 7.2, 5.6, 14.1, 4.05, 0.55);
  plano(B, 0, 28.6, 3.0, 3.25, 0.74, 'liso', RO);
  plano(B, 0, 28.6, 0, 0.8, 0.75, 'liso', 0xcdbb99);
  for (let i = 0; i < 6; i++) {
    const s = 6.6 + i * 3.7;
    if (i === 2) {
      plano(B, s, s + 1.8, 0, 2.7, 0.72, 'liso', OS);
      vent(B, s + 0.15, s + 1.65, 1.3, 2.55, 0.72, 2);
    } else vent(B, s, s + 2.3, 1.3, 2.7, 0.8, 3);
    vent(B, s - 0.3, s + 2.6, 3.35, 3.75, 0.8, 4);
  }
  // curved gable at the left end of the wing
  bloque(B, 0, 5.8, 0, 5.2, 0.3, 1.6, 'liso', BL);
  remate(B, [[0, 5.5], [0.9, 5.5], ...curva(2.9, 4, 5.6, 1.0), [4.9, 5.5], [5.8, 5.5]], 5.1, 0.3, 0.65);
  vent(B, 1.7, 4.1, 1.2, 3.2, 0.3, 2);
  // brown raised volume over the roof
  bloque(B, 15, 23, 4.4, 6.5, 5, 10, 'liso', 0x80483e);
  bloque(B, 14.8, 23.2, 6.5, 6.65, 4.8, 10.2, 'liso', TE2);
  // stepped wall against the main block
  remate(B, [[23.5, 5.0], [25.5, 5.0], [25.5, 5.7], [27.4, 5.7], [27.4, 6.4], [28.9, 6.4]], 3.9, 0.85, 1.2);

  // ---------- 4. MAIN BLOCK "Rancho La Maria" ----------
  const x0 = 56.4, x1 = 68.5, zf = 2.5, zb = 16.5;
  caja(x0, x1, 0, 7.6, zf, zb, 'liso', BL);
  techo(x0 + 0.3, x1 - 0.3, zf + 0.3, zb - 0.3, 7.63, 'concreto', 0x9a8f86);
  remate(R, [[x0, 8.35], [57.6, 8.35], [57.6, 8.0], [60.0, 8.0], ...curva(62.45, 4.5, 8.1, 0.95), [64.9, 8.0], [67.3, 8.0], [67.3, 7.8], [x1, 7.8]], 7.5, zf, zf + 0.35);
  for (const x of [x0, x1 - 0.3]) {
    caja(x, x + 0.3, 7.55, 7.8, zf + 0.4, zb, 'liso', BL);
    caja(x - 0.02, x + 0.32, 7.8, 7.98, zf + 0.45, zb, 'liso', OC);
  }
  caja(x0, x1, 7.55, 7.98, zb - 0.3, zb, 'liso', OC);
  aviso('frente', 61.1, 63.9, 7.55, 8.4, zf - 0.05, 'Rancho', {fondo: BL, tinta: 0x2a2624});
  aviso('frente', 58.6, 66.6, 6.2, 7.5, zf - 0.05, 'La Maria', {fondo: BL, tinta: 0x2a2624});
  ventana('frente', 58.8, 61.6, 3.55, 6.05, zf, {vidrio: VI, marco: MA, nx: 2, ny: 2});
  ventana('frente', 65.1, 67.2, 3.55, 6.05, zf, {vidrio: VI, marco: MA, nx: 2, ny: 2});
  caja(x0, x1, 3.0, 3.4, zf - 0.1, zf + 0.05, 'liso', RO);
  caja(x0, x1, 0, 0.6, zf - 0.06, zf + 0.05, 'liso', 0xcdbb99);
  caja(61.6, 63.4, 0, 2.5, zf - 0.08, zf + 0.05, 'liso', OS);
  ventana('izq', 6, 8, 5.8, 7.1, x0, {vidrio: VI, marco: MA, nx: 2});
  for (const x of [58.5, 62, 65.5]) {
    ventana('fondo', x, x + 1.7, 1.1, 2.6, zb, {vidrio: VI, marco: MA, nx: 2});
    ventana('fondo', x, x + 1.7, 4.4, 6, zb, {vidrio: VI, marco: MA, nx: 2});
  }

  // ---------- 5. TWO-STOREY CONNECTOR with tiled canopy ----------
  caja(68.5, 76.4, 0, 6.9, 4.6, 17.4, 'liso', BL);
  falda(R, 68.5, 74.3, 3.15, 5.9, 4.6, 6.8, TE, TE2, 0.5);
  pano('frente', 68.5, 74.3, 5.72, 5.9, 3.16, 'liso', OS);
  ventana('frente', 68.9, 73.7, 4.2, 5.7, 4.6, {vidrio: VI, marco: 0xe2ded6, nx: 5});
  caja(68.5, 74.2, 3.3, 4.0, 4.45, 4.65, 'liso', RO);
  ventana('frente', 69.4, 72.4, 0.05, 2.7, 4.6, {vidrio: VI, marco: MA, nx: 3});
  remate(R, [[68.5, 7.2], [69.1, 7.2], ...curva(71.4, 4.2, 7.3, 1.0), [73.7, 7.2], [76, 7.2]], 6.7, 4.6, 4.95);

  // ---------- 6. RIGHT WING (oblique) ----------
  bloque(D, 0, 18, 0, 6.9, 1.6, 14.9, 'liso', BL);
  dosAguas(D, 0, 17.95, 2.1, 6.95, 8.2, 8.5, 14.95, 6.95, 0.55);
  falda(R, 68.8, 76.2, 5.1, 6.95, 11, 8.45, TE, TE2, 0.55);
  falda(R, 68.8, 76.2, 17.3, 6.95, 11, 8.45, TE, TE2, 0.55);
  cuad([76.2, 6.85, 5.1], [76.2, 8.43, 10.9], [76.2, 8.43, 11.1], [76.2, 6.85, 17.3], 'liso', BL);
  cuad([68.8, 6.85, 5.1], [68.8, 8.43, 10.9], [68.8, 8.43, 11.1], [68.8, 6.85, 17.3], 'liso', BL);
  // canopy, first-floor band and red piers
  falda(D, 0, 13.4, 0.15, 5.9, 1.6, 6.8, TE, TE2, 0.5);
  plano(D, 0, 13.4, 5.72, 5.9, 0.16, 'liso', OS);
  bloque(D, 0, 13.4, 3.3, 4.0, 1.45, 1.65, 'liso', RO);
  for (const s of [0, 4.3, 8.6, 12.6]) bloque(D, s, s + 0.8, 0, 6.2, 1.2, 1.65, 'liso', RO);
  for (let i = 0; i < 3; i++) {
    const s = 1.0 + i * 4.3, w = i === 2 ? 2.9 : 3.1;
    vent(D, s, s + w, 4.2, 5.65, 1.6, 4, 0xe2ded6);
    if (i === 1) {
      plano(D, s + 0.1, s + w - 0.1, 0, 2.9, 1.55, 'liso', RO);
      vent(D, s + 0.5, s + w - 0.5, 0.1, 2.6, 1.55, 2);
    } else vent(D, s + 0.3, s + w - 0.3, 1.1, 2.7, 1.6, 3);
  }
  remate(D, [[0, 7.2], [5.6, 7.2], ...curva(7.8, 4, 7.3, 1.0), [10, 7.2], [13.5, 7.2]], 6.7, 1.6, 1.95);
  // projecting end gable
  bloque(D, 13.4, 18, 0, 6.8, 0.2, 2.2, 'liso', BL);
  remate(D, [[13.4, 7.1], [14, 7.1], ...curva(15.7, 3.3, 7.2, 1.1), [17.4, 7.1], [18, 7.1]], 6.7, 0.2, 0.55);
  vent(D, 14.2, 17.2, 4.1, 5.5, 0.2, 3);
  vent(D, 14.5, 16.9, 1.1, 2.7, 0.2, 2);
  plano(D, 13.4, 18, 3.3, 3.7, 0.14, 'liso', RO);
  plano(D, 13.4, 18, 0, 0.6, 0.14, 'liso', 0xcdbb99);
  // back windows of the right wing
  for (let i = 0; i < 4; i++) {
    const s = 3 + i * 3.8;
    for (const y of [1.1, 4.3]) {
      plano(D, s - 0.1, s + 1.9, y - 0.1, y + 1.6, 14.93, 'liso', MA);
      plano(D, s, s + 1.8, y, y + 1.5, 14.96, 'vidrio', VI);
    }
  }
  ventana('fondo', 70.5, 72.5, 4.3, 5.8, 17.4, {vidrio: VI, marco: MA, nx: 2});
  ventana('fondo', 70.5, 72.5, 1.1, 2.6, 17.4, {vidrio: VI, marco: MA, nx: 2});
}
