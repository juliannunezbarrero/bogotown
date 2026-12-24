export const medidas = { ancho: 16.2, fondo: 10.3, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, GRIS = 0x55534f, NEGRO = 0x262627, AZUL = 0x3f7fc4;
  const VID = 0x4a5050, REJA = 0xb9b5a6, MURO = 0xaaa59b;
  const PU = -0.6;   // upper floor plane (projects over the sidewalk)
  const H = 6.4, YP = 2.7, YR = 5.9;

  // ---------- main volumes (stepped back outline) ----------
  const cuerpos = [[0, 4.4, 10.2], [4.4, 7.7, 7.5], [7.7, 10.1, 9.4], [10.1, 16.2, 8.3]];
  for (const [x0, x1, zf] of cuerpos) {
    caja(x0, x1, 0, YR, 0.7, zf, 'concreto', MURO);
    techo(x0 + 0.15, x1 - 0.15, 0.8, zf - 0.15, YR + 0.02, 'concreto', 0x8b8880);
    caja(x0, x1, YR, 6.15, zf - 0.15, zf, 'concreto', MURO);
  }
  // party wall parapets
  caja(0, 0.15, YR, 6.2, -0.4, 10.2, 'concreto', BLANCO);
  caja(16.05, 16.2, YR, 6.2, -0.4, 8.3, 'concreto', BLANCO);
  caja(9.45, 9.6, YR, 6.2, -0.4, 9.3, 'concreto', MURO);

  // ground floor front layer, with recessed openings
  caja(0, 0.7, 0, YP, 0, 0.7, 'liso', BLANCO);
  caja(0.7, 2.4, 0, YP, 0.18, 0.7, 'liso', BLANCO);
  caja(2.4, 9.5, 0, YP, 0, 0.7, 'liso', BLANCO);
  caja(9.5, 11.9, 0, YP, 0, 0.7, 'liso', BLANCO);
  caja(14.1, 16.2, 0, YP, 0, 0.7, 'liso', BLANCO);

  // projecting upper floor
  caja(0, 3.2, YP, YR, PU, 0.7, 'liso', BLANCO);
  caja(3.2, 9.5, YP, YR, PU, 0.7, 'liso', BLANCO);
  caja(9.5, 16.2, YP, YR, PU, 0.7, 'liso', BLANCO);

  // parapet bands
  caja(0, 3.2, 5.65, H - 0.05, PU - 0.1, -0.35, 'liso', BLANCO);
  caja(3.2, 9.6, 5.65, H, PU - 0.13, -0.35, 'liso', GRIS);
  caja(9.6, 16.2, 5.65, H, PU - 0.13, -0.35, 'liso', BLANCO);
  caja(0, 3.2, H - 0.05, H, PU - 0.14, -0.32, 'liso', 0x8f8d88);
  caja(3.2, 9.6, H, H + 0.05, PU - 0.17, -0.32, 'liso', 0x3f3d3a);
  caja(9.6, 16.2, H, H + 0.05, PU - 0.17, -0.32, 'liso', 0x9a9893);

  // dark pilasters of the middle shop
  caja(3.15, 3.4, YP, 5.65, PU - 0.06, PU, 'liso', GRIS);
  caja(9.02, 9.6, YP, 5.65, PU - 0.06, PU, 'liso', GRIS);
  caja(9.02, 9.6, 0, YP, -0.06, 0, 'liso', GRIS);

  // ---------- barred windows ----------
  function reja(a0, a1, y0, y1, p, n, color, trabas) {
    const g = 0.022, w = (a1 - a0) / n, h = y1 - y0;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * w;
      caja(x - g / 2, x + g / 2, y0, y1, p - 0.08, p, 'metal', color);
    }
    if (trabas) {
      for (let i = 0; i < n; i++) {
        const fs = i % 2 ? [0.22, 0.62] : [0.4, 0.82];
        for (const f of fs) {
          const y = y0 + h * f;
          caja(a0 + i * w, a0 + (i + 1) * w, y - g / 2, y + g / 2, p - 0.075, p, 'metal', color);
        }
      }
    }
  }
  function ventanaReja(a0, a1, y0, y1, p, nx, n, color, trabas) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.09, nx: nx, ny: 1});
    reja(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p, n, color, trabas);
  }
  // upper floor
  ventanaReja(0.85, 3.05, 4.1, 5.45, PU, 3, 12, 0x55524d, false);
  ventanaReja(3.6, 6.55, 4.15, 5.45, PU, 3, 17, 0xe2e0d8, true);
  ventanaReja(6.98, 8.95, 4.1, 5.5, PU, 2, 11, REJA, true);
  ventanaReja(10.1, 12.6, 4.12, 5.5, PU, 3, 14, REJA, true);
  ventanaReja(13.5, 15.8, 4.12, 5.5, PU, 3, 13, REJA, true);
  // sills
  for (const [a, b] of [[3.55, 6.6], [6.93, 9.0], [10.05, 12.65], [13.45, 15.85]])
    caja(a, b, 4.03, 4.1, PU - 0.07, PU, 'liso', 0xd6d5d0);

  // ---------- left shop: jacuzzis ----------
  caja(0.08, 3.12, 2.78, 3.95, PU - 0.12, PU, 'metal', 0x1f3a7c);
  aviso('frente', 0.12, 3.08, 3.52, 3.91, PU - 0.135, 'FABRICA DE JACUZZIS', {fondo: 0x20408c, tinta: 0xffffff});
  aviso('frente', 0.12, 3.08, 3.13, 3.52, PU - 0.135, 'DIVISIONES PARA BAÑO', {fondo: 0x20408c, tinta: 0xffffff});
  aviso('frente', 0.12, 3.08, 2.82, 3.13, PU - 0.135, '313 3894710  601 5973465', {fondo: 0x20408c, tinta: 0xffffff});
  // blue roller shutter
  caja(0.7, 2.4, 0, 2.5, 0.12, 0.18, 'metal', AZUL);
  for (let i = 0; i < 17; i++)
    caja(0.74, 2.36, 0.08 + i * 0.14, 0.12 + i * 0.14, 0.095, 0.12, 'metal', 0x3570b2);
  caja(0.7, 2.4, 2.45, 2.7, 0.04, 0.18, 'metal', 0x346cab);

  // ---------- middle shop: MODA ----------
  caja(3.45, 8.98, 2.78, 3.95, PU - 0.05, PU, 'liso', 0xf0f0ed);
  caja(4.3, 8.1, 2.95, 3.82, PU - 0.12, PU, 'liso', 0x1f1f20);
  aviso('frente', 4.9, 7.3, 3.28, 3.8, PU - 0.135, 'MODA', {fondo: 0x1f1f20, tinta: 0xf2f2f2});
  aviso('frente', 6.0, 7.9, 3.12, 3.28, PU - 0.135, 'Unica Diferente', {fondo: 0x1f1f20, tinta: 0xc8c8c8});
  aviso('frente', 4.35, 8.05, 2.97, 3.11, PU - 0.135, 'Sacos - Pantalones - Hombre - Busos', {fondo: 0x1f1f20, tinta: 0xe0e0e0});
  // black entrance: barred window + double door
  caja(3.6, 6.15, 0, 2.65, -0.05, 0, 'metal', 0x222223);
  ventanaReja(3.7, 4.8, 1.15, 2.45, -0.05, 2, 7, REJA, true);
  caja(3.72, 4.78, 0.15, 1.02, -0.08, -0.05, 'metal', 0x2e2e30);
  for (let i = 0; i < 2; i++) {
    const a = 4.92 + i * 0.59;
    caja(a, a + 0.56, 0.05, 2.15, -0.09, -0.05, 'metal', 0x1a1a1b);
    ventana('frente', a + 0.1, a + 0.46, 1.0, 2.0, -0.09, {vidrio: 0x2c3132, marco: 0x111111, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3});
    caja(a + 0.1, a + 0.46, 0.2, 0.85, -0.11, -0.09, 'metal', 0x2b2b2d);
  }
  ventana('frente', 4.92, 6.07, 2.2, 2.55, -0.05, {vidrio: VID, marco: 0x111111, grosor: 0.05, nx: 4, ny: 1});
  caja(6.05, 6.12, 0, 2.6, -0.1, 0, 'metal', 0x111111);
  // dark base and lower window
  caja(6.15, 9.02, 0, 0.85, -0.05, 0, 'liso', 0x343434);
  ventanaReja(6.85, 9.0, 0.88, 2.5, 0, 3, 13, REJA, true);

  // ---------- right shop: DROGUERIA ----------
  caja(9.7, 15.45, 2.85, 3.95, PU - 0.14, PU, 'metal', 0x2446a6);
  const ps = PU - 0.155;
  aviso('frente', 9.74, 12.85, 3.15, 3.91, ps, 'DROGUERIA', {fondo: 0x2446a6, tinta: 0xffffff});
  pano('frente', 12.85, 13.7, 3.15, 3.91, ps, 'liso', 0x2446a6);
  aviso('frente', 13.7, 15.41, 3.65, 3.91, ps, 'Teléfono 520 3462', {fondo: 0x2446a6, tinta: 0xffffff});
  aviso('frente', 13.7, 15.41, 3.4, 3.65, ps, '310 316 2021', {fondo: 0x2446a6, tinta: 0xffffff});
  aviso('frente', 13.7, 15.41, 3.15, 3.4, ps, '314 414 4941', {fondo: 0x2446a6, tinta: 0xffffff});
  pano('frente', 9.74, 13.7, 2.88, 3.1, ps, 'liso', 0x62c744);
  aviso('frente', 13.7, 15.41, 2.88, 3.15, ps, 'SPRING', {fondo: 0x62c744, tinta: 0xffffff});
  pano('frente', 9.74, 13.7, 3.1, 3.15, ps, 'liso', 0xf0f0f0);
  // pharmacy cross
  caja(13.17, 13.4, 3.2, 3.86, PU - 0.18, PU - 0.14, 'liso', 0x72cf52);
  caja(12.95, 13.62, 3.42, 3.64, PU - 0.185, PU - 0.14, 'liso', 0x72cf52);
  // side door to the upper floor
  caja(10.1, 11.0, 0, 2.35, -0.05, 0, 'metal', 0x39393b);
  ventana('frente', 10.2, 10.9, 0.95, 2.25, -0.05, {vidrio: VID, marco: 0x2a2a2b, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1});
  reja(10.25, 10.85, 1.0, 2.2, -0.05, 5, REJA, true);
  caja(10.2, 10.9, 0.12, 0.82, -0.08, -0.05, 'metal', 0x2d2d2f);
  aviso('frente', 10.35, 10.75, 2.42, 2.57, -0.015, '72-20', {fondo: 0x3a4a44, tinta: 0xffffff});
  // recessed shop opening
  ventana('frente', 11.9, 14.1, 0.05, 2.65, 0.7, {vidrio: 0x59666a, marco: 0xc9c9c6, grosor: 0.06, nx: 3, ny: 1});
  caja(11.95, 12.6, 0, 2.1, 0.25, 0.7, 'liso', 0xc3272b);
  ventana('frente', 12.02, 12.53, 0.35, 1.75, 0.25, {vidrio: 0x7d8c90, marco: 0xe8e8e8, grosor: 0.04, saliente: 0.03, nx: 1, ny: 4});
  caja(13.1, 14.05, 0, 0.95, 0.1, 0.65, 'liso', 0xc92f33);
  caja(13.08, 14.07, 0.95, 1.02, 0.08, 0.67, 'liso', 0xf0f0f0);
  aviso('frente', 13.2, 13.95, 0.3, 0.75, 0.085, 'Helados', {fondo: 0xf2efe9, tinta: 0xc92f33});
  // folded white metal doors
  caja(11.84, 11.9, 0.04, 2.5, -0.5, 0.02, 'metal', 0xdcdcd8);
  caja(14.1, 14.16, 0.04, 2.5, -0.5, 0.02, 'metal', 0xdcdcd8);
  caja(11.78, 14.22, 2.5, 2.7, -0.05, 0.1, 'metal', 0xcfcfcb);
  // notice board on the right wall
  caja(14.9, 15.8, 1.05, 2.15, -0.04, 0, 'liso', 0xc4c5c3);
  pano('frente', 14.95, 15.75, 1.1, 2.1, -0.05, 'liso', 0xf3f3f0);

  // ---------- rooftop volume ----------
  caja(10.4, 14.1, YR, 7.75, 3.2, 7.2, 'concreto', 0x5d5b55);
  // corrugated sheet roof, slightly pitched and overhanging
  inclinado(10.3, 14.6, 7.78, 2.95, 8.0, 7.4, 'metal', 0x77756f);
  cuad([10.4, 7.74, 3.2], [10.4, 7.74, 7.2], [10.4, 7.99, 7.2], [10.4, 7.79, 3.2], 'concreto', 0x5d5b55);
  cuad([14.1, 7.74, 3.2], [14.1, 7.74, 7.2], [14.1, 7.99, 7.2], [14.1, 7.79, 3.2], 'concreto', 0x5d5b55);
  pano('fondo', 10.4, 14.1, 7.74, 7.99, 7.2, 'concreto', 0x5d5b55);
  for (let i = 0; i < 18; i++) {
    const x = 10.36 + i * 0.245;
    inclinado(x, x + 0.07, 7.81, 2.95, 8.03, 7.4, 'metal', 0x4e4c48);
  }
  ventana('der', 4.4, 5.3, 6.5, 7.4, 14.1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(10.39, 10.4, YR, 7.7, 4.2, 5.0, 'metal', 0x6d6a64);

  // satellite dish on the front of the rooftop volume
  caja(12.17, 12.23, 7.2, 8.1, 3.1, 3.2, 'metal', 0x77777a);
  const cx = 12.2, cy = 8.1, cz = 3.1, n = 12, R = 0.42;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const p = (t, r, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(p(a, 0.04, cz), p(b, 0.04, cz), p(b, R, cz - 0.14), p(a, R, cz - 0.14), 'liso', 0xdededb);
  }
  caja(12.185, 12.215, 8.08, 8.12, 2.75, 3.12, 'metal', 0x55555a);

  // ---------- back ----------
  const traseras = [[0.9, 2.4, 10.2], [5.2, 6.8, 7.5], [8.2, 9.5, 9.4], [10.9, 12.6, 8.3], [13.6, 15.2, 8.3]];
  for (const [a, b, z] of traseras) {
    ventana('fondo', a, b, 3.9, 5.2, z, {vidrio: VID, marco: 0x444444, nx: 2, ny: 1});
    ventana('fondo', a, b, 1.1, 2.2, z, {vidrio: VID, marco: 0x444444, nx: 2, ny: 1});
  }
}
