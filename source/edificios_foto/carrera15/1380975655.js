export const medidas = { ancho: 19, fondo: 15.5, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8da, GAP = 0xb4b8bb, ROJO = 0xd8382f, GRIS = 0x8d8f90;
  const NEGRO = 0x24272a, VID = 0x3f4a4d, VID2 = 0x4a5450, MARCO = 0x2e3133, ROOF = 0x9a9b98;
  const ZB = 11.45, ZF = 15.35;

  // ---------- ground floor volumes ----------
  caja(0, 5.1, 0, 3.4, 0.6, ZB, 'liso', W);
  caja(5.1, 10.05, 0, 3.4, 1.3, ZB, 'liso', W);       // recessed bank entrance
  caja(10.05, 15.7, 0, 3.4, 0.6, ZB, 'liso', W);
  caja(15.7, 18.65, 0, 3.4, 5, ZB, 'liso', 0x77797b); // back of the notary passage
  caja(18.65, 19, 0, 3.4, 0.25, ZB, 'liso', W);
  caja(15.7, 18.65, 2.65, 3.4, 0.6, 5, 'liso', W2);   // passage ceiling
  caja(0, 9.85, 0, 3.4, ZB, ZF, 'liso', W2);

  // ---------- upper volumes ----------
  caja(0, 2.6, 3.4, 5.75, 0.8, ZF, 'liso', W);
  caja(2.6, 15.4, 3.4, 7.5, 0.9, ZB, 'liso', W);
  caja(2.6, 9.85, 3.4, 7.5, ZB, ZF, 'liso', W2);
  caja(15.4, 19, 3.4, 6.4, 0.45, ZB, 'liso', W);

  // ---------- projecting parapet, four big panels ----------
  caja(2.6, 15.4, 5.6, 7.75, -0.12, 0.9, 'liso', GAP);
  const cortes = [2.5, 5.72, 8.95, 12.17, 15.5];
  for (let i = 0; i < 4; i++) {
    const a = cortes[i] + (i ? 0.09 : 0), b = cortes[i + 1] - (i < 3 ? 0.09 : 0);
    caja(a, b, 5.55, 7.9, -0.4, 0.9, 'liso', W);
  }
  pano('frente', 11.0, 11.03, 5.6, 7.85, -0.405, 'liso', W2);

  // ---------- ledge above the signs ----------
  caja(0, 14.75, 3.32, 3.48, -0.35, 0.95, 'liso', W);
  const ant = [0.05, 2.35, 5.6, 8.75, 11.9, 14.7];
  for (let i = 0; i < 5; i++)
    caja(ant[i] + 0.05, ant[i + 1] - 0.05, 3.48, 3.8, -0.22, 0.95, 'liso', W);

  // ---------- upper windows with security bars ----------
  const banda = (a, b, n, p, y1) => {
    ventana('frente', a, b, 3.88, y1, p, { vidrio: VID2, marco: MARCO, nx: n, ny: 1, grosor: 0.06 });
    // pale curtains behind the glass, seen as narrow light strips
    const w = (b - a) / n;
    for (let i = 0; i < n; i += 2)
      pano('frente', a + w * i + w * 0.62, a + w * i + w * 0.86, 3.98, y1 - 0.1, p - 0.03, 'vidrio', 0x87908a);
  };
  banda(3.05, 8.65, 5, 0.9, 5.5);
  banda(9.0, 14.85, 5, 0.9, 5.5);
  banda(0.25, 2.45, 2, 0.8, 4.95);
  caja(8.65, 9.0, 3.48, 5.6, 0.45, 0.9, 'liso', W);
  caja(14.9, 15.4, 3.48, 5.6, 0.45, 0.9, 'liso', W);
  caja(2.55, 3.0, 3.48, 5.6, 0.5, 0.9, 'liso', W);
  baranda('frente', 3.0, 8.65, 3.8, 0.6, { alto: 1.6, color: NEGRO, cada: 0.16 });
  baranda('frente', 9.0, 14.9, 3.8, 0.6, { alto: 1.6, color: NEGRO, cada: 0.16 });
  baranda('frente', 0.2, 2.5, 3.8, 0.5, { alto: 1.15, color: NEGRO, cada: 0.16 });
  // white air conditioning unit
  caja(9.02, 9.5, 4.25, 5.35, 0.4, 0.9, 'metal', 0xe2e5e6);
  pano('frente', 9.07, 9.45, 4.35, 4.85, 0.395, 'metal', 0xb9bec0);

  // ---------- red sign band ----------
  caja(0, 14.7, 2.55, 3.32, -0.25, 1.3, 'liso', ROJO);
  caja(0, 14.7, 2.45, 2.55, -0.2, 1.3, 'liso', W);
  aviso('frente', 0.75, 4.1, 2.63, 3.24, -0.27, 'Banco AV Villas', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 13.05, 14.5, 2.62, 3.02, -0.27, 'AVAL', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 13.1, 13.8, 3.04, 3.22, -0.27, 'Grupo', { fondo: ROJO, tinta: 0xffffff });
  // round bank logo
  const disco = (cx, cy, r, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  disco(0.4, 2.94, 0.27, -0.265, 0xf4f5f7);
  cuad([0.18, 2.98, -0.28], [0.36, 2.76, -0.28], [0.6, 3.1, -0.28], [0.36, 2.93, -0.28], 'liso', 0x24489a);
  cuad([0.28, 3.1, -0.28], [0.4, 3.02, -0.28], [0.6, 3.14, -0.28], [0.44, 3.15, -0.28], 'liso', 0x24489a);

  // ---------- Notaria sign ----------
  caja(14.7, 19, 2.4, 3.6, -0.35, 0.6, 'metal', 0xc3ccd0);
  pano('frente', 14.76, 18.94, 2.46, 3.54, -0.36, 'liso', 0xd3e0e3);
  aviso('frente', 14.85, 17.75, 2.78, 3.5, -0.375, 'NOTARIA', { fondo: 0xd3e0e3, tinta: 0x3b78ad });
  aviso('frente', 17.8, 18.88, 2.66, 3.42, -0.375, '30', { fondo: 0xd3e0e3, tinta: 0x48a3cc });
  aviso('frente', 15.7, 17.7, 2.5, 2.76, -0.375, 'PBX: 601616 0030', { fondo: 0xd3e0e3, tinta: 0x4d87b0 });

  // ---------- ground floor piers and sills ----------
  const pilar = (a, b) => caja(a, b, 0, 2.5, 0.22, 1.35, 'liso', W);
  pilar(0, 0.35); pilar(4.88, 5.25); pilar(9.88, 10.25); pilar(15.2, 15.7);
  caja(2.15, 4.88, 0, 0.28, 0.4, 0.6, 'liso', W);
  caja(10.25, 15.2, 0, 0.28, 0.4, 0.6, 'liso', W);
  caja(5.25, 6.55, 0, 0.28, 1.1, 1.3, 'liso', W);

  // left red access (ATM)
  ventana('frente', 0.4, 2.1, 0.05, 2.0, 0.6, { vidrio: 0x5a3a3a, marco: 0xa9322d, nx: 2, ny: 1 });
  pano('frente', 0.4, 2.1, 2.03, 2.45, 0.53, 'liso', 0xb9302b);
  aviso('frente', 0.85, 1.6, 2.1, 2.36, 0.51, 'Cajero', { fondo: 0xb9302b, tinta: 0xffffff });
  pano('frente', 1.35, 1.6, 0.75, 1.5, 0.52, 'liso', 0xc23a34);

  // shop windows with the pale diamond pattern
  const rombos = (a, b, y0, y1, p) => {
    const nx = Math.max(2, Math.round((b - a) / 0.36)), ny = 4;
    rejilla(a, b, y0, y1, nx, ny, (u0, u1, v0, v1, i, j) => {
      const cx = (u0 + u1) / 2, cy = (v0 + v1) / 2, r = 0.09, t = 0.022;
      if ((i + j) % 2) return;
      cuad([cx - r, cy, p], [cx - r + t, cy - t, p], [cx + t, cy + r - t, p], [cx, cy + r, p], 'liso', 0x9aa3a5);
      cuad([cx, cy - r, p], [cx + t, cy - r + t, p], [cx + r, cy, p], [cx + r - t, cy + t, p], 'liso', 0x9aa3a5);
    }, { margenX: 0, margenY: 0 });
  };
  const vitrina = (a, b, p, n) => {
    ventana('frente', a, b, 0.3, 2.4, p, { vidrio: VID, marco: 0x3a3d3f, nx: n, ny: 1, grosor: 0.06 });
    rombos(a + 0.12, b - 0.12, 0.45, 1.9, p - 0.05);
  };
  vitrina(2.18, 4.85, 0.6, 2);
  vitrina(10.28, 12.5, 0.6, 2);
  vitrina(12.56, 15.17, 0.6, 2);
  pano('frente', 10.45, 11.25, 1.6, 2.25, 0.53, 'liso', 0xc93a35);

  // recessed entrance: window, red-framed door, main door, window
  vitrina(5.28, 6.52, 1.3, 1);
  ventana('frente', 6.6, 7.9, 0.03, 2.4, 1.3, { vidrio: 0x3a4143, marco: 0x8f3532, nx: 2, ny: 1 });
  aviso('frente', 6.75, 7.75, 1.85, 2.25, 1.2, 'AV Villas', { fondo: 0xc93a35, tinta: 0xffffff });
  caja(7.95, 8.3, 0, 2.45, 1.0, 1.3, 'liso', W2);
  ventana('frente', 8.35, 9.85, 0.03, 2.4, 1.3, { vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1 });
  rombos(8.47, 9.75, 0.45, 1.9, 1.25);

  // ---------- notary passage ----------
  pano('der', 0.6, 5, 0, 2.65, 15.71, 'liso', 0x8b8d8f);
  pano('izq', 0.6, 5, 0, 2.65, 18.64, 'liso', 0x4a4c4e);
  caja(17.1, 18.65, 0, 2.65, 2.2, 5, 'liso', 0x36393b);
  ventana('frente', 17.3, 18.45, 0.03, 2.2, 2.2, { vidrio: 0x24292b, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 15.95, 16.95, 0.03, 2.2, 5, { vidrio: 0x2c3234, marco: NEGRO, nx: 1, ny: 1 });

  // ---------- roofs and low parapets ----------
  techo(2.6, 15.4, 0.9, ZB, 7.515, 'concreto', ROOF);
  techo(2.6, 9.85, ZB, ZF, 7.515, 'concreto', ROOF);
  techo(0, 2.6, 0.8, ZF, 5.765, 'concreto', ROOF);
  techo(15.4, 19, 0.45, ZB, 6.415, 'concreto', ROOF);
  caja(2.6, 2.78, 7.5, 7.8, 0.9, ZF, 'liso', W);
  caja(15.22, 15.4, 7.5, 7.8, 0.9, ZB, 'liso', W);
  caja(9.85, 15.4, 7.5, 7.8, ZB - 0.18, ZB, 'liso', W);
  caja(2.6, 9.85, 7.5, 7.8, ZF - 0.18, ZF, 'liso', W);
  caja(9.67, 9.85, 7.5, 7.8, ZB, ZF, 'liso', W);
  caja(0, 0.16, 5.75, 5.95, 0.8, ZF, 'liso', W);
  caja(0, 2.6, 5.75, 5.95, 0.8, 0.96, 'liso', W);
  caja(0, 2.6, 5.75, 5.95, ZF - 0.16, ZF, 'liso', W);
  caja(15.4, 19, 6.4, 6.6, 0.45, 0.62, 'liso', W);
  caja(18.83, 19, 6.4, 6.6, 0.45, ZB, 'liso', W);
  caja(15.4, 19, 6.4, 6.6, ZB - 0.17, ZB, 'liso', W);

  // roof equipment: vents, skylight, small tank housing
  caja(13.4, 13.65, 7.5, 8.5, 2.6, 2.85, 'metal', 0xd4d7d8);
  caja(12.6, 12.8, 7.5, 8.3, 3.2, 3.4, 'metal', 0xc9cccd);
  caja(13.9, 14.8, 7.5, 8.25, 4.2, 5.2, 'liso', W2);
  caja(5.5, 7.5, 7.5, 7.75, 6, 8.5, 'metal', GRIS);
  techo(5.6, 7.4, 6.1, 8.4, 7.765, 'vidrio', 0x7d8b90);

  // ---------- back facades ----------
  rejilla(0.6, 9.3, 3.9, 5.4, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(0.6, 9.3, 0.9, 2.4, 4, 1, (a, b, y0, y1, i) => {
    if (i === 1) ventana('fondo', a + 0.3, b - 0.3, 0.03, 2.3, ZF, { vidrio: 0x3a4143, marco: MARCO, nx: 2 });
    else ventana('fondo', a, b, y0, y1, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(10.3, 18.7, 3.9, 5.4, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(10.3, 18.7, 0.9, 2.4, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  ventana('der', 12.4, 14.4, 3.95, 5.35, 9.85, { vidrio: VID, marco: MARCO, nx: 2 });
}
