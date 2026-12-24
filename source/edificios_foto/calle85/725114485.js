export const medidas = { ancho: 10.0, fondo: 19.4, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262b, BLANCO = 0xe4e4e2, MARRON = 0x3d2c27, MADERA = 0xb08a5c,
        MADERA2 = 0x8f6c45, GRIS = 0xb4b5b3, OSCURO = 0x1b1a1a, CUBIERTA = 0x6d6e6e,
        VIDRIO = 0x2f3a40, LOGO = 0x3a2724, CREMA = 0xe8cf94, ROJO = 0xe0532f;

  // ---------- Main volumes ----------
  caja(0, 2.5, 0, 6.75, 0.05, 9, 'ladrillo', BLANCO);          // white painted wall
  caja(2.5, 5.1, 0, 3.5, 0.25, 9, 'liso', GRIS);               // ground floor, shutter bay
  caja(5.1, 10, 0, 3.5, 1.6, 9, 'liso', GRIS);                 // ground floor, recessed entrance
  caja(5.1, 10, 3.5, 6.75, 0.25, 9, 'liso', GRIS);             // upper right volume
  caja(2.5, 5.1, 3.5, 6.75, 4, 9, 'liso', GRIS);               // behind the open terrace
  caja(4.2, 5.1, 3.5, 6.75, 0.25, 4, 'liso', 0xc3c5c4);        // terrace side wall
  caja(0, 3.85, 0, 6.2, 9, 18.95, 'concreto', 0xb0aca3);       // rear wing

  // ---------- Black frame ----------
  caja(0, 10, 6.75, 7.5, -0.12, 0.25, 'liso', NEGRO);
  cuad([0, 6.75, -0.12], [10, 6.75, -0.12], [10, 6.75, 0.25], [0, 6.75, 0.25], 'liso', NEGRO);
  caja(8.9, 10, 3.5, 6.75, 0, 0.25, 'liso', NEGRO);
  caja(8.9, 10, 0, 3.5, 0, 1.6, 'liso', NEGRO);
  caja(2.5, 8.9, 2.75, 3.56, -0.03, 1.6, 'liso', NEGRO);
  cuad([2.5, 2.75, -0.03], [8.9, 2.75, -0.03], [8.9, 2.75, 1.6], [2.5, 2.75, 1.6], 'liso', NEGRO);
  caja(0, 2.5, 0, 0.14, 0.01, 0.05, 'liso', NEGRO);

  // brown column, interrupted by the black band
  caja(4.2, 5.1, 0, 2.75, 0.02, 0.25, 'liso', MARRON);
  caja(4.2, 5.1, 3.56, 6.75, 0.02, 0.25, 'liso', MARRON);

  // ---------- Timber louvres ----------
  function celosia(x0, x1, y0, y1, n, fondo){
    if (fondo) pano('frente', x0, x1, y0, y1, 0.2, 'liso', 0x4a3726);
    caja(x0, x0 + 0.07, y0, y1, 0, 0.25, 'liso', MADERA);
    caja(x1 - 0.07, x1, y0, y1, 0, 0.25, 'liso', MADERA);
    const paso = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * paso + paso * 0.2;
      caja(x0 + 0.07, x1 - 0.07, y, y + paso * 0.6, 0.04, 0.13, 'liso', i % 3 === 1 ? 0xa67f52 : MADERA);
    }
  }
  celosia(2.5, 4.2, 0.08, 2.75, 22, true);
  celosia(2.5, 4.2, 3.56, 5.45, 16, false);
  caja(2.5, 4.2, 5.45, 5.52, 0, 0.16, 'liso', MADERA);
  caja(3.32, 3.38, 3.56, 5.45, 0.13, 0.19, 'liso', MADERA2);
  celosia(5.1, 8.9, 3.56, 4.4, 7, true);
  caja(5.1, 8.9, 4.4, 4.46, 0, 0.25, 'liso', MADERA);
  celosia(5.1, 8.9, 6.17, 6.75, 5, true);
  caja(5.1, 8.9, 6.11, 6.17, 0, 0.25, 'liso', MADERA);

  // terrace floor and glazed rear
  techo(2.5, 4.2, 0.25, 4, 3.52, 'concreto', 0x7d7a75);
  ventana('frente', 2.7, 4.05, 3.6, 5.9, 4, {vidrio: VIDRIO, marco: NEGRO, nx: 2});

  // ---------- Large upper window ----------
  ventana('frente', 5.1, 8.9, 4.46, 6.11, 0.25, {vidrio: VIDRIO, marco: OSCURO, nx: 4, grosor: 0.05});
  aviso('frente', 6.0, 7.75, 5.6, 6.05, 0.17, '24 Horas', {fondo: 0x2c353a, tinta: 0xe3c948});
  caja(6.0, 7.75, 5.6, 6.05, 0.175, 0.25, 'liso', 0x2c353a);

  // ---------- Recessed entrance ----------
  caja(5.1, 8.9, 0, 0.14, 0.35, 1.6, 'ladrillo', 0x7a4a36);
  pano('frente', 5.1, 8.9, 0.14, 2.75, 1.59, 'liso', OSCURO);
  ventana('frente', 5.2, 6.9, 0.18, 2.6, 1.58, {vidrio: 0x232b30, marco: NEGRO, nx: 2});
  ventana('frente', 7.0, 8.8, 0.18, 2.6, 1.58, {vidrio: 0x232b30, marco: NEGRO, nx: 2, ny: 2});
  pano('der', 0.25, 1.6, 0, 2.75, 5.11, 'liso', MARRON);
  caja(7.82, 7.86, 0.95, 1.5, 1.46, 1.58, 'metal', 0xb8b8b8);

  // ---------- EL CORRAL logo ----------
  function sector(cx, cy, rx, ry, g0, g1, z, n, color, r0){
    const k = r0 || 0;
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + rx * k * ca, cy + ry * k * sa, z], [cx + rx * ca, cy + ry * sa, z],
           [cx + rx * cb, cy + ry * sb, z], [cx + rx * k * cb, cy + ry * k * sb, z], 'liso', color);
    }
  }
  const P = Math.PI, cx = 1.27;
  caja(0.14, 2.4, 3.26, 3.86, -0.1, 0.05, 'liso', LOGO);
  caja(0.4, 2.14, 3.02, 4.06, -0.05, 0.05, 'liso', LOGO);
  sector(cx, 3.84, 0.8, 0.54, 0, P, -0.06, 14, LOGO);
  sector(cx, 3.86, 0.68, 0.42, 0, P, -0.075, 14, CREMA);
  caja(0.66, 1.88, 2.88, 3.26, -0.06, 0.05, 'liso', LOGO);
  caja(0.72, 1.82, 2.95, 3.2, -0.08, 0.05, 'liso', CREMA);
  aviso('frente', 0.2, 2.34, 3.3, 3.82, -0.11, 'EL CORRAL', {fondo: LOGO, tinta: ROJO});
  // wrought-iron scrolls
  for (const s of [-1, 1]) {
    sector(cx + s * 0.88, 4.03, 0.2, 0.2, 0, 2 * P, -0.03, 10, LOGO, 0.55);
    sector(cx + s * 0.88, 3.09, 0.2, 0.2, 0, 2 * P, -0.03, 10, LOGO, 0.55);
    sector(cx + s * 0.88, 4.03, 0.06, 0.06, 0, 2 * P, -0.03, 6, LOGO);
  }
  aviso('frente', 0.2, 0.52, 2.93, 3.09, -0.07, 'EST', {fondo: LOGO, tinta: CREMA});
  caja(0.2, 0.52, 2.93, 3.09, -0.065, 0.05, 'liso', LOGO);
  aviso('frente', 2.02, 2.36, 2.93, 3.09, -0.07, '1983', {fondo: LOGO, tinta: CREMA});
  caja(2.02, 2.36, 2.93, 3.09, -0.065, 0.05, 'liso', LOGO);

  // small "24" sign
  caja(1.78, 2.08, 4.82, 5.06, -0.03, 0.05, 'liso', 0x4a403a);
  caja(2.08, 2.46, 4.76, 5.1, -0.05, 0.05, 'liso', 0x4a403a);
  aviso('frente', 2.08, 2.46, 4.76, 5.1, -0.06, '24', {fondo: 0x4a403a, tinta: 0xe2cfa0});

  // ---------- Roof ----------
  caja(0, 0.2, 6.75, 7.5, 0.25, 9, 'liso', NEGRO);
  caja(9.8, 10, 6.75, 7.5, 0.25, 9, 'liso', GRIS);
  caja(0.2, 9.8, 6.75, 7.2, 8.8, 9, 'liso', GRIS);
  techo(0.2, 2.5, 0.25, 8.8, 6.77, 'concreto', CUBIERTA);
  techo(2.5, 5.1, 4, 8.8, 6.77, 'concreto', CUBIERTA);
  techo(5.1, 9.8, 0.25, 8.8, 6.77, 'concreto', CUBIERTA);
  caja(6.4, 9.4, 6.75, 7.75, 2.4, 5.2, 'metal', 0x34373b);
  caja(3.0, 4.2, 6.75, 7.5, 6.2, 7.2, 'metal', 0xa9acad);
  caja(1.0, 1.5, 6.75, 7.6, 6.5, 7.0, 'metal', 0x9b9e9f);

  // rear wing parapet and roof
  techo(0.15, 3.7, 9, 18.8, 6.22, 'concreto', CUBIERTA);
  caja(0, 0.15, 6.2, 6.5, 9, 18.95, 'concreto', 0xa09c94);
  caja(3.7, 3.85, 6.2, 6.5, 9, 18.95, 'concreto', 0xa09c94);
  caja(0.15, 3.7, 6.2, 6.5, 18.8, 18.95, 'concreto', 0xa09c94);
  caja(1.3, 2.5, 6.2, 7.0, 12, 13.2, 'metal', 0xa9acad);

  // ---------- Rear and courtyard faces ----------
  for (let f = 0; f < 2; f++) {
    const y = f === 0 ? 1.0 : 4.1;
    for (let i = 0; i < 4; i++) {
      const z = 10 + i * 2.2;
      ventana('der', z, z + 1.3, y, y + 1.3, 3.85, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
    }
    ventana('fondo', 0.6, 1.7, y, y + 1.3, 18.95, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
    ventana('fondo', 2.2, 3.3, y, y + 1.3, 18.95, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
    ventana('fondo', 7.2, 9.0, y, y + 1.3, 9, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  }
  ventana('fondo', 4.7, 6.3, 4.1, 5.4, 9, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  caja(5.0, 6.0, 0, 2.2, 9, 9.05, 'metal', 0x4a4d50);
}
