export const medidas = { ancho: 24.9, fondo: 17.0, alto: 32.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.9, D = 17.0;
  const GRIS = 0x8f9092, GRIS2 = 0x7f8083, CREMA = 0xcbc4b2, CLARO = 0xd9d5ca;
  const LAD = 0xb98a62, ROJO = 0xa94a3a, VID = 0x6f8499, VID2 = 0x8496a6;
  const MARCO = 0x3d4043, MARCOC = 0xb9bab8, NEGRO = 0x2b2d30;
  const F0 = 7.3, H = 2.7, N = 6, YT = 23.9, YP = 27.1;
  const ZW = 1.3, ZB = 1.05, ZA = 1.8;

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.6, 1.0, D, 'liso', CREMA);
  caja(0, W, 6.6, F0, 0.2, D, 'concreto', GRIS);
  caja(0.15, W - 0.15, F0, 23.5, ZW, D - 0.15, 'liso', CREMA);
  caja(0, W, 23.4, YT, 0.35, D, 'concreto', GRIS);
  caja(0.15, W - 0.15, YT, 26.3, ZA, D - 0.15, 'liso', GRIS);

  // Grey end piers framing the facade
  caja(0, 1.35, F0, 27.4, 0.3, 2.3, 'concreto', GRIS2);
  caja(W - 1.05, W, F0, 27.4, 0.3, 2.3, 'concreto', GRIS2);

  // Parapet
  caja(1.35, W - 1.05, 26.2, YP, ZA - 0.1, ZA + 0.15, 'liso', GRIS);
  caja(0.05, 0.3, 26.2, YP, 2.3, D - 0.05, 'liso', GRIS);
  caja(W - 0.3, W - 0.05, 26.2, YP, 2.3, D - 0.05, 'liso', CLARO);
  caja(0.3, W - 0.3, 26.2, YP, D - 0.3, D - 0.05, 'liso', GRIS);
  techo(0.3, W - 0.3, ZA + 0.15, D - 0.3, 26.33, 'concreto', 0x85837e);

  // Stepped lift and water tank tower
  caja(9.8, 15.1, 26.2, 29.8, ZA - 0.2, 6.8, 'concreto', 0x89898b);
  caja(11.2, 14.1, 29.8, 32.6, 2.3, 5.8, 'concreto', 0x9c9c9b);
  pano('fondo', 12.0, 12.9, 26.35, 28.4, 6.83, 'metal', 0x55585b);
  // Roof vents
  caja(16.6, 17.1, 26.3, 27.8, 4.5, 5.0, 'metal', 0x77797b);
  caja(17.7, 18.0, 26.3, 27.6, 4.6, 4.9, 'metal', 0x77797b);

  // ---------- Brick strips on the main facade ----------
  const tiras = [[1.35, 2.6], [4.0, 5.9], [8.8, 10.35], [14.55, 16.3], [19.1, 21.1], [22.6, W - 1.05]];
  for (const [a, b] of tiras) caja(a, b, F0, 23.4, ZB, ZW, 'ladrillo', LAD);

  // ---------- Six typical floors ----------
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H;
    const y0 = i === 0 ? f + 0.12 : f + 0.7;
    const y1 = Math.min(f + H, 23.4) - 0.02;
    // Narrow end windows
    for (const [a, b] of [[2.6, 4.0], [21.1, 22.6]]) {
      ventana('frente', a + 0.03, a + 0.45, y0, y1, ZW, {vidrio: VID, marco: MARCO, grosor: 0.05});
      ventana('frente', a + 0.45, b - 0.03, y0, y1, ZW, {vidrio: VID2, marco: MARCOC, grosor: 0.06, nx: 2});
    }
    // Living-room windows
    for (const [a, b] of [[5.9, 8.8], [16.3, 19.1]]) {
      ventana('frente', a + 0.03, b - 0.03, y0, y1, ZW, {vidrio: i % 2 ? VID : VID2, marco: MARCO, grosor: 0.06, nx: 3});
    }
    // Central stairwell glazing
    const c0 = f + (i === 0 ? 0.3 : 0.6);
    ventana('frente', 10.4, 12.75, c0, y1, ZW, {vidrio: VID2, marco: MARCOC, grosor: 0.06, ny: 3});
    ventana('frente', 12.9, 14.5, c0, y1, ZW, {vidrio: VID, marco: MARCOC, grosor: 0.06});
    caja(12.75, 12.9, f, y1, ZW - 0.12, ZW, 'liso', CREMA);
    // Projecting spandrels
    if (i > 0) {
      for (const [a, b] of [[2.6, 4.0], [5.9, 8.8], [16.3, 19.1], [21.1, 22.6]])
        caja(a, b, f, f + 0.68, ZW - 0.12, ZW, 'liso', CREMA);
      caja(10.35, 14.55, f, f + 0.58, ZW - 0.12, ZW, 'liso', CREMA);
      // Red balconies alternating left and right (top one on the right)
      const der = i % 2 === 1;
      for (const [a, b] of [[5.65, 8.9], [16.1, 19.35]]) {
        const x0 = der ? b - 1.9 : a, x1 = der ? b : a + 1.9;
        caja(x0, x1, f + 0.02, f + 1.45, 0.25, ZB + 0.1, 'liso', ROJO);
        techo(x0 + 0.1, x1 - 0.1, 0.35, ZB, f + 1.46, 'liso', 0x6e342b);
      }
    }
  }

  // Railings over the lower band
  baranda('frente', 0.9, 9.6, F0, 0.28, {alto: 0.95, color: NEGRO, cada: 0.3});
  baranda('frente', 14.8, W - 0.7, F0, 0.28, {alto: 0.95, color: NEGRO, cada: 0.3});

  // ---------- Set-back top floor ----------
  const at = [[2.5, 4.2, 2], [6.0, 8.8, 3], [16.3, 19.0, 3], [21.0, 22.6, 2]];
  for (const [a, b, n] of at)
    ventana('frente', a, b, YT + 0.1, 25.7, ZA, {vidrio: VID, marco: MARCO, nx: n});
  ventana('frente', 10.4, 12.75, YT + 0.1, 25.9, ZA, {vidrio: VID2, marco: MARCOC, ny: 3});
  ventana('frente', 12.9, 14.5, YT + 0.1, 25.9, ZA, {vidrio: VID, marco: MARCOC});
  baranda('frente', 1.35, 10.2, YT, 0.45, {alto: 1.0, color: NEGRO, cada: 0.3});
  baranda('frente', 14.6, W - 1.05, YT, 0.45, {alto: 1.0, color: NEGRO, cada: 0.3});

  // ---------- Ground levels ----------
  ventana('frente', 2.1, 4.6, 4.75, 6.4, 1.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 6.7, 8.5, 4.95, 6.4, 1.0, {vidrio: VID, marco: MARCOC, nx: 2});
  ventana('frente', 10.35, 12.75, 4.2, 6.5, 1.0, {vidrio: VID2, marco: MARCOC, ny: 3});
  ventana('frente', 12.9, 14.45, 4.2, 6.5, 1.0, {vidrio: VID, marco: MARCOC});
  ventana('frente', 16.2, 21.3, 4.95, 6.4, 1.0, {vidrio: VID, marco: MARCO, nx: 5});
  ventana('frente', 21.9, 23.7, 4.95, 6.4, 1.0, {vidrio: VID, marco: MARCO, nx: 2});

  // Raised entrance, landing and steps
  caja(6.4, 9.6, 0, 1.8, 0, 1.0, 'concreto', 0xa5a199);
  for (let s = 0; s < 9; s++)
    caja(9.6 + s * 0.3, 9.9 + s * 0.3, 0, 1.6 - s * 0.18, 0, 1.0, 'concreto', 0xa5a199);
  ventana('frente', 6.9, 9.1, 1.8, 4.05, 1.0, {vidrio: 0x4b4f50, marco: 0x5a4c3f, grosor: 0.1, nx: 4, ny: 3});
  caja(6.6, 9.4, 4.15, 4.35, 0.3, 1.0, 'concreto', GRIS);
  baranda('frente', 6.4, 9.6, 1.8, 0.06, {alto: 0.95, color: NEGRO, cada: 0.3});

  // Garage gate
  caja(15.9, 16.2, 0, 3.7, 0.85, 1.0, 'concreto', GRIS);
  caja(19.6, 19.9, 0, 3.7, 0.85, 1.0, 'concreto', GRIS);
  caja(15.9, 19.9, 3.45, 3.7, 0.8, 1.0, 'concreto', GRIS);
  pano('frente', 16.2, 19.6, 0, 3.45, 0.97, 'metal', 0x4a5360);
  for (let k = 0; k < 8; k++)
    caja(16.2, 19.6, 0.25 + k * 0.4, 0.33 + k * 0.4, 0.9, 1.0, 'metal', 0x2f363f);
  for (let k = 1; k < 4; k++)
    caja(16.17 + k * 0.85, 16.23 + k * 0.85, 0, 3.45, 0.89, 1.0, 'metal', 0x2f363f);
  aviso('frente', 14.75, 15.65, 2.6, 3.05, 0.97, 'PARQUEADERO', {fondo: 0xe6e6e0, tinta: 0x27445f});

  // ---------- Side facades ----------
  pano('izq', 2.3, D - 0.15, F0, 23.4, 0.12, 'liso', GRIS);
  pano('der', 2.3, D - 0.15, F0, 23.4, W - 0.12, 'liso', CLARO);
  pano('der', ZA, D - 0.15, YT, 26.3, W - 0.12, 'liso', CLARO);
  for (let i = 0; i <= N; i++) {
    const f = i === N ? YT : F0 + i * H;
    const y0 = f + 0.75, y1 = f + 2.2;
    for (const [a, b] of [[3.3, 4.7], [6.4, 8.2], [10.0, 11.6], [13.6, 15.2]])
      ventana('der', a, b, y0, y1, W - 0.12, {vidrio: VID, marco: MARCO, nx: 2});
    for (const [a, b] of [[4.2, 5.6], [8.4, 9.6], [12.6, 14.2]])
      ventana('izq', a, b, y0, y1, 0.12, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const [a, b] of [[3.3, 4.7], [6.4, 8.2], [10.0, 11.6], [13.6, 15.2]])
    ventana('der', a, b, 4.8, 6.2, W - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});

  // ---------- Rear facade ----------
  const tf = [[0.15, 2.4], [4.2, 5.9], [8.8, 10.6], [14.3, 16.1], [19.0, 20.7], [22.5, W - 0.15]];
  for (const [a, b] of tf) pano('fondo', a, b, F0, 23.4, D - 0.12, 'ladrillo', LAD);
  for (let i = 0; i <= N; i++) {
    const f = i === N ? YT : F0 + i * H;
    for (const [a, b, n] of [[2.5, 4.1, 2], [6.0, 8.7, 3], [10.9, 14.0, 3], [16.2, 18.9, 3], [20.8, 22.4, 2]])
      ventana('fondo', a, b, f + 0.7, f + 2.25, D - 0.13, {vidrio: VID, marco: MARCO, nx: n});
  }
  for (const [a, b] of [[2.5, 4.1], [6.0, 8.7], [16.2, 18.9], [20.8, 22.4]])
    ventana('fondo', a, b, 4.8, 6.2, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  pano('fondo', 11.7, 13.1, 0, 2.3, D - 0.01, 'metal', 0x55585b);
}
