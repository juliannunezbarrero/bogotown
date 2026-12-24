export const medidas = { ancho: 19.8, fondo: 36.0, alto: 18.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2e32, GRIS = 0x383c41, MADERA = 0xa66c3f, MADERA2 = 0x99613a, SOMBRA = 0x3a2519;
  const POSTE = 0x9a5730, VID = 0x7d8890, VOSC = 0x20272b, BLANCO = 0xe9e9e6, ACERO = 0xb9bdc0, MURO = 0x77756f;
  const TOP = 15.3;

  // ---------- MASSING ----------
  caja(0, 19.8, 0, 4.0, 2.2, 36, 'concreto', 0x4a4b4c);          // ground floor
  caja(2.0, 17.8, 3.9, 14.7, 0.25, 22, 'concreto', GRIS);        // main tower
  caja(0, 2.0, 4.0, 7.3, 2.2, 22, 'concreto', 0x55565a);         // left wing
  caja(17.8, 19.8, 4.0, 7.3, 2.2, 22, 'concreto', 0x55565a);     // right wing
  caja(0, 19.8, 4.0, 8.4, 22, 36, 'concreto', MURO);             // rear volume

  // ---------- TIMBER SLATS ----------
  const listones = (x0, x1, y0, y1, z0, z1) => {
    const n = Math.round((y1 - y0) / 0.175), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0, x1, y0 + i * h, y0 + (i + 1) * h - 0.035, z0, z1, 'liso', i % 3 === 1 ? MADERA2 : MADERA);
    }
  };
  caja(2.0, 6.95, 3.9, TOP, 0.1, 0.25, 'liso', SOMBRA);
  listones(1.9, 6.95, 4.0, TOP, 0, 0.1);
  // timber return on the left side
  pano('izq', 0.1, 5, 4.0, 14.7, 1.98, 'liso', SOMBRA);
  listones(1.9, 2.0, 4.0, TOP, 0.1, 5);
  // band beneath the second floor windows
  caja(6.95, 17.8, 3.9, 5.15, -0.04, 0.25, 'liso', SOMBRA);
  listones(6.95, 17.9, 4.0, 5.2, -0.15, -0.04);

  // ---------- DARK FRAME ----------
  caja(6.95, 7.5, 5.15, TOP, 0, 0.25, 'concreto', GRIS);
  caja(17.3, 17.8, 5.15, TOP, 0, 0.25, 'concreto', GRIS);
  caja(7.5, 17.3, 7.5, 8.6, 0, 0.25, 'concreto', GRIS);
  caja(7.5, 17.3, 10.8, 12.2, 0, 0.25, 'concreto', GRIS);
  caja(7.5, 17.3, 13.9, TOP, 0, 0.25, 'concreto', GRIS);

  // ---------- MAIN WINDOWS ----------
  const pisos = [
    { y0: 5.2, ym: 6.0, y1: 7.5, c: [7.5, 7.9, 10.55, 10.95, 13.95, 14.35, 16.95, 17.3] },
    { y0: 8.6, ym: 9.35, y1: 10.8, c: [7.5, 8.55, 8.93, 11.2, 11.6, 13.87, 14.3, 16.9, 17.3] },
    { y0: 12.2, ym: 12.75, y1: 13.9, c: [7.5, 8.6, 10.5, 11.2, 11.6, 13.9, 14.3, 16.9, 17.3] }
  ];
  pisos.forEach((f, k) => {
    for (let i = 0; i < f.c.length - 1; i++) {
      const a = f.c[i], b = f.c[i + 1], ang = b - a < 0.5;
      const o = { vidrio: ang ? 0x59636a : VID, marco: NEGRO, grosor: 0.05, saliente: 0.08 };
      ventana('frente', a, b, f.y0, f.ym, 0.25, o);
      if (k === 1 && ang && i > 1) {
        ventana('frente', a, b, f.ym, f.y1 - 0.35, 0.25, o);
        caja(a + 0.03, b - 0.03, f.y1 - 0.35, f.y1, 0.12, 0.25, 'metal', 0x8d9296);
        for (let j = 0; j < 5; j++) {
          pano('frente', a + 0.06, b - 0.06, f.y1 - 0.32 + j * 0.065, f.y1 - 0.295 + j * 0.065, 0.11, 'liso', 0x33373a);
        }
      } else {
        ventana('frente', a, b, f.ym, f.y1, 0.25, o);
      }
    }
  });
  // casement standing open on the third floor
  caja(8.68, 8.74, 9.35, 10.78, -0.25, 0.25, 'metal', NEGRO);
  // blinds behind second floor panes, read as pale lines
  [[7.98, 10.47], [14.43, 16.87]].forEach(([a, b]) => {
    for (let j = 0; j < 8; j++) pano('frente', a, b, 6.12 + j * 0.16, 6.15 + j * 0.16, 0.225, 'liso', 0xa9adac);
  });
  // REGRESAMOS banner
  caja(10.98, 13.92, 6.03, 7.0, 0.14, 0.25, 'liso', 0x33363b);
  aviso('frente', 11.0, 13.9, 6.48, 6.98, 0.12, '¡REGRESAMOS!', { fondo: 0x33363b, tinta: 0xffffff });
  aviso('frente', 11.6, 12.6, 6.1, 6.42, 0.12, 'Coctel del Mar', { fondo: 0x33363b, tinta: 0xffffff });
  aviso('frente', 12.8, 13.3, 6.1, 6.42, 0.12, 'HIPERMAR', { fondo: 0xcfe3d2, tinta: 0x3c5a48 });

  // ---------- LOGOS ON THE TIMBER ----------
  const logo = (cx, cy, r) => {
    const n = 16, z = -0.03;
    const pt = (t, q) => [cx + Math.cos(t) * q, cy + Math.sin(t) * q, z];
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const t0 = 1.1 + u0 * 4.3, t1 = 1.1 + u1 * 4.3;
      const w0 = r * (0.04 + 0.2 * Math.sin(Math.PI * u0)), w1 = r * (0.04 + 0.2 * Math.sin(Math.PI * u1));
      cuad(pt(t0, r), pt(t1, r), pt(t1, r - w1), pt(t0, r - w0), 'liso', BLANCO);
    }
    // fish
    const P = (x, y) => [cx + x * r, cy + y * r, -0.04];
    cuad(P(-0.5, -0.5), P(0.1, -0.6), P(0.6, -0.25), P(0.0, -0.1), 'liso', BLANCO);
    cuad(P(0.0, -0.1), P(0.1, -0.6), P(0.75, -0.35), P(1.05, 0.1), 'liso', BLANCO);
    cuad(P(0.0, -0.1), P(0.3, 0.12), P(0.4, 0.02), P(0.5, -0.03), 'liso', BLANCO);
    // pot handles
    caja(cx - 0.85 * r, cx - 0.35 * r, cy + 1.12 * r, cy + 1.2 * r, -0.04, 0.05, 'liso', BLANCO);
    caja(cx - 0.85 * r, cx - 0.77 * r, cy + 0.65 * r, cy + 1.2 * r, -0.04, 0.05, 'liso', BLANCO);
    caja(cx - 0.43 * r, cx - 0.35 * r, cy + 0.88 * r, cy + 1.2 * r, -0.04, 0.05, 'liso', BLANCO);
    caja(cx + 0.65 * r, cx + 1.0 * r, cy - 0.95 * r, cy - 0.87 * r, -0.04, 0.05, 'liso', BLANCO);
    caja(cx + 0.92 * r, cx + 1.0 * r, cy - 0.95 * r, cy - 0.6 * r, -0.04, 0.05, 'liso', BLANCO);
  };
  logo(4.5, 12.55, 0.68);
  aviso('frente', 3.2, 5.8, 11.3, 11.82, -0.02, 'COCTEL', { fondo: MADERA, tinta: 0xffffff });
  aviso('frente', 3.2, 5.8, 10.75, 11.27, -0.02, 'DEL MAR', { fondo: MADERA, tinta: 0xffffff });
  logo(4.45, 6.75, 0.58);
  aviso('frente', 2.8, 6.1, 5.55, 6.02, -0.02, 'HIPERMARfish', { fondo: MADERA, tinta: 0xffffff });
  aviso('frente', 3.7, 4.95, 5.2, 5.52, -0.02, 'seafood', { fondo: MADERA, tinta: 0xffffff });

  // ---------- SIDE WINGS, FRONT ----------
  [[0, 1.9], [17.8, 19.8]].forEach(([a, b]) => {
    listones(a, b, 4.0, 5.5, 2.1, 2.2);
    ventana('frente', a + 0.05, b - 0.05, 5.5, 7.1, 2.2, { vidrio: 0x59636a, marco: NEGRO, nx: 2, saliente: 0.08 });
    inclinado(a, b, 7.3, 2.12, 7.6, 5, 'metal', NEGRO);
    caja(a, b, 7.1, 7.3, 2.1, 2.3, 'metal', NEGRO);
    caja(a, b, 7.3, 7.6, 5, 22, 'concreto', 0x4d4f52);
  });
  listones(17.9, 19.8, 0.1, 4.0, 2.1, 2.2);

  // ---------- GROUND FLOOR PAVILION ----------
  const zf = -1.1;
  caja(0, 4.5, 0, 3.5, zf, 2.2, 'liso', NEGRO);
  caja(7.5, 17.9, 0, 3.5, zf, 2.2, 'liso', NEGRO);
  caja(4.5, 7.5, 3.2, 3.5, zf, 2.2, 'liso', NEGRO);
  // wooden posts and lintel
  [0.02, 1.4, 4.35, 7.35, 12.45, 17.6].forEach(x => {
    caja(x, x + 0.28, 0, 3.32, zf - 0.13, zf + 0.05, 'liso', POSTE);
  });
  caja(0, 17.9, 3.08, 3.32, zf - 0.1, zf + 0.05, 'liso', POSTE);
  // glazed bays
  const gv = { vidrio: VOSC, marco: NEGRO, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 0.3, 1.4, 0.45, 3.08, zf, { ...gv, nx: 2 });
  ventana('frente', 1.68, 4.35, 0.3, 3.08, zf, { ...gv, nx: 2 });
  ventana('frente', 7.63, 12.45, 0.3, 3.08, zf, { ...gv, nx: 3 });
  ventana('frente', 12.73, 14.4, 0.3, 3.08, zf, gv);
  ventana('frente', 14.4, 16.0, 0.3, 3.08, zf, gv);
  ventana('frente', 16.0, 17.6, 0.3, 3.08, zf, gv);
  aviso('frente', 0.36, 1.34, 2.05, 2.35, zf - 0.08, '¡REGRESAMOS!', { fondo: VOSC, tinta: 0xc9cdce });
  // thin vertical cables for climbing plants
  for (let i = 0; i < 9; i++) {
    const x = 7.95 + i * 0.53;
    caja(x, x + 0.015, 0.3, 3.1, zf - 0.09, zf, 'metal', 0x8b8f90);
  }
  for (let i = 0; i < 5; i++) {
    const x = 1.98 + i * 0.5;
    caja(x, x + 0.015, 0.3, 3.1, zf - 0.09, zf, 'metal', 0x8b8f90);
  }
  // planters and plinths
  caja(1.7, 4.3, 0, 0.4, -1.5, zf, 'concreto', NEGRO);
  techo(1.76, 4.24, -1.44, -1.16, 0.41, 'liso', 0x3b2d22);
  caja(7.65, 12.7, 0, 0.36, -1.5, zf, 'concreto', NEGRO);
  techo(7.71, 12.64, -1.44, -1.16, 0.37, 'liso', 0x3b2d22);
  caja(0, 1.4, 0, 0.45, -1.3, zf, 'concreto', NEGRO);
  caja(12.73, 17.9, 0, 0.3, -1.2, zf, 'concreto', NEGRO);

  // recessed entrance
  caja(4.5, 7.5, 0, 0.06, zf, 2.2, 'concreto', 0xa19d95);
  for (let i = 0; i < 4; i++) {
    caja(5.35, 7.5, 0.06 + i * 0.17, 0.23 + i * 0.17, 0.7 + i * 0.32, 2.2, 'concreto', 0x99958c);
  }
  ventana('frente', 4.55, 7.45, 0.74, 3.2, 2.18, { vidrio: VOSC, marco: NEGRO, nx: 3 });
  caja(5.0, 7.0, 0.06, 0.08, -0.7, 0.3, 'liso', 0x222326);
  // open glass leaves with long steel handles
  ventana('der', zf + 0.1, 0.5, 0.08, 3.1, 4.5, { vidrio: 0x3a2c24, marco: NEGRO });
  ventana('izq', zf + 0.1, 0.5, 0.08, 3.1, 7.5, { vidrio: 0x3a2c24, marco: NEGRO });
  caja(4.62, 4.68, 0.15, 2.8, zf - 0.02, zf + 0.04, 'metal', ACERO);
  caja(7.3, 7.36, 0.15, 2.8, zf - 0.02, zf + 0.04, 'metal', ACERO);
  [0.3, 1.45, 2.6].forEach(y => {
    caja(4.5, 4.66, y, y + 0.05, zf - 0.01, zf + 0.03, 'metal', ACERO);
    caja(7.32, 7.5, y, y + 0.05, zf - 0.01, zf + 0.03, 'metal', ACERO);
  });
  baranda('izq', 0.6, 2.1, 0.06, 5.4, { alto: 0.95, color: ACERO, cada: 0.5 });

  // canopy: black fascia and ribbed sloping roof
  caja(0, 18.0, 3.32, 3.75, -1.45, -1.25, 'metal', NEGRO);
  caja(0, 18.0, 3.32, 3.5, -1.25, 2.2, 'liso', 0x24272a);
  inclinado(0, 18.0, 3.75, -1.3, 4.08, 0.02, 'metal', 0x4b5054);
  caja(0, 1.98, 3.5, 4.05, 0.02, 2.2, 'metal', 0x42474b);
  caja(1.98, 18.0, 3.5, 3.95, 0.02, 2.2, 'metal', 0x42474b);
  cuad([0, 3.5, -1.3], [0, 3.75, -1.3], [0, 4.08, 0.02], [0, 3.5, 0.02], 'metal', NEGRO);
  cuad([18, 3.5, -1.3], [18, 3.75, -1.3], [18, 4.08, 0.02], [18, 3.5, 0.02], 'metal', NEGRO);
  for (let i = 0; i <= 14; i++) {
    const x = 0.02 + i * 1.28;
    inclinado(x, Math.min(x + 0.05, 18), 3.775, -1.3, 4.1, 0.0, 'metal', NEGRO);
    caja(x, Math.min(x + 0.025, 18), 3.34, 3.74, -1.465, -1.45, 'metal', 0x1d2022);
  }
  // pavilion sides
  ventana('izq', -0.95, 2.05, 0.6, 3.08, 0.0 + 0.07, { ...gv, nx: 2 });
  caja(0, 0.07, 0, 0.6, zf, 2.2, 'ladrillo', 0x82503d);
  caja(17.9, 17.96, 3.08, 3.32, zf, 2.1, 'liso', POSTE);
  ventana('der', -0.8, 1.9, 0.3, 3.08, 17.9, { ...gv, nx: 2 });

  // ---------- SIDES OF THE TOWER ----------
  [8.6, 12.2].forEach((y, k) => {
    const h = k ? 1.6 : 1.9;
    for (let i = 0; i < 4; i++) {
      const z = 6.5 + i * 3.9;
      ventana('der', z, z + 1.9, y, y + h, 17.8, { vidrio: VID, marco: NEGRO, nx: 2 });
      if (i > 0) ventana('izq', z, z + 1.4, y + 0.4, y + h, 2.0, { vidrio: VID, marco: NEGRO, nx: 2 });
    }
  });
  // security camera on the right edge
  caja(17.8, 18.05, 7.75, 7.82, 0.3, 0.37, 'metal', BLANCO);
  caja(17.95, 18.1, 7.62, 7.78, 0.12, 0.42, 'metal', BLANCO);

  // ---------- BACK ----------
  rejilla(0.8, 19.0, 4.9, 7.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1, 36 - 0.07, { vidrio: VID, marco: NEGRO, nx: 2, saliente: 0.06 });
  }, { margenX: 0.6, margenY: 0.1 });
  rejilla(2.4, 17.4, 8.6, 14.1, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, 22, { vidrio: VID, marco: NEGRO, nx: 3 });
  }, { margenX: 0.5, margenY: 0.15 });
  caja(8.8, 10.0, 0, 2.3, 35.9, 35.98, 'metal', 0x55595c);

  // ---------- ROOFS ----------
  techo(2.1, 17.7, 0.3, 21.9, 14.72, 'concreto', 0x6d6d6a);
  caja(2.0, 2.2, 14.7, TOP, 0.25, 22, 'concreto', GRIS);
  caja(17.6, 17.8, 14.7, TOP, 0.25, 22, 'concreto', GRIS);
  caja(2.2, 17.6, 14.7, TOP, 21.8, 22, 'concreto', GRIS);
  caja(6.95, 17.8, TOP, TOP + 0.05, 0, 0.3, 'metal', NEGRO);
  caja(1.9, 6.95, TOP - 0.02, TOP + 0.05, 0, 0.3, 'metal', NEGRO);
  // stair / lift housing and equipment
  caja(3.2, 7.2, 14.7, 17.0, 12, 17, 'concreto', 0x5b5d5f);
  caja(3.1, 7.3, 17.0, 17.12, 11.9, 17.1, 'concreto', 0x45484b);
  caja(5.7, 6.6, 14.7, 16.8, 11.94, 12, 'metal', 0x777b7e);
  caja(11, 12.4, 14.7, 15.7, 13, 14.2, 'metal', 0xa5a8a8);
  caja(13.2, 14.6, 14.7, 15.7, 13, 14.2, 'metal', 0xa5a8a8);
  // rear volume parapet
  caja(0, 0.2, 8.4, 8.9, 22, 36, 'concreto', MURO);
  caja(19.6, 19.8, 8.4, 8.9, 22, 36, 'concreto', MURO);
  caja(0.2, 19.6, 8.4, 8.9, 35.8, 36, 'concreto', MURO);
  techo(0.2, 19.6, 22, 35.8, 8.42, 'concreto', 0x74736f);

  // tall masts and facade floodlights
  [2.3, 6.6, 11.8].forEach(x => {
    caja(x, x + 0.06, 14.7, 18.0, 0.35, 0.41, 'metal', 0x55595c);
    caja(x + 0.01, x + 0.05, 15.45, 15.5, -1.0, 0.38, 'metal', 0x55595c);
    caja(x - 0.12, x + 0.18, 15.38, 15.5, -1.35, -0.95, 'metal', NEGRO);
  });
}
