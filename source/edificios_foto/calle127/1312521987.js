export const medidas = { ancho: 64.4, fondo: 39.9, alto: 32.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5f6974, JUNTA = 0x434b54, BLANCO = 0xd9dbdf, JB = 0xa9adb3;
  const NAR = 0xb8653d, JN = 0x8c4a2c, OSC = 0x24282d, VID = 0x55626c, MARCO = 0x3a4046;
  const ROSA = 0xd4525f, LAMA = 0x4d342a;
  const H = 3.72, Y0 = 5.3, N = 6, F = 0.05;

  // ---------- main volumes ----------
  caja(1.2, 62.8, 0, 5.3, 2, 39.3, 'liso', NAR);
  caja(0.3, 62.4, 5.3, 28.6, 3.2, 39.6, 'liso', 0x596169);
  techo(0.5, 62, 3.2, 39.3, 28.63, 'concreto', 0x8b8d8c);

  // ---------- grey frame: pillars and top beams ----------
  caja(0, 2.5, 3.9, 29.9, F, 3.2, 'liso', GRIS);
  caja(19.2, 22.7, 3.3, 28.2, F, 3.2, 'liso', GRIS);
  caja(38.2, 41.7, 3.3, 28.2, F, 3.2, 'liso', GRIS);
  caja(2.5, 19.2, 27.6, 29.9, F, 3.2, 'liso', GRIS);
  caja(41.7, 63.4, 27.6, 29.9, F, 3.2, 'liso', GRIS);
  caja(19.2, 41.7, 28.2, 32.1, F, 14, 'liso', GRIS);
  // parapets on the sides and back
  caja(0, 0.5, 27.6, 29.9, 3.2, 39.6, 'liso', GRIS);
  caja(62, 63.4, 27.6, 29.9, 3.2, 39.6, 'liso', GRIS);
  caja(0, 63.4, 27.6, 29.9, 39.3, 39.9, 'liso', GRIS);

  // cladding joints of the frame
  const jz = F - 0.02;
  const pilar = (a, b, y0, y1) => {
    for (let y = y0 + 1.24; y < y1 - 0.3; y += 1.24) pano('frente', a, b, y, y + 0.035, jz, 'liso', JUNTA);
    const m = (a + b) / 2;
    pano('frente', m - 0.018, m + 0.018, y0, y1, jz, 'liso', JUNTA);
  };
  pilar(0, 2.5, 3.9, 27.6);
  pilar(19.2, 22.7, 3.3, 28.2);
  pilar(38.2, 41.7, 3.3, 28.2);
  const viga = (a, b, y0, y1, filas) => {
    for (let k = 1; k < filas; k++) {
      const y = y0 + (y1 - y0) * k / filas;
      pano('frente', a, b, y, y + 0.035, jz, 'liso', JUNTA);
    }
    const n = Math.round((b - a) / 1.75);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.018, x + 0.018, y0, y1, jz, 'liso', JUNTA);
    }
  };
  viga(0, 19.2, 27.6, 29.9, 2);
  viga(41.7, 63.4, 27.6, 29.9, 2);
  viga(19.2, 41.7, 28.2, 32.1, 3);

  // ---------- six balcony storeys ----------
  for (let i = 0; i < N; i++) {
    const Y = Y0 + H * i, yt = Y + 3.45;

    // left wing: orange balconies
    caja(2.5, 6.6, Y, Y + 1.15, 1.5, 3.2, 'liso', NAR);
    caja(2.5, 6.6, Y - 0.2, Y, 1.7, 3.2, 'liso', OSC);
    pano('frente', 4.53, 4.56, Y, Y + 1.15, 1.48, 'liso', JN);
    baranda('frente', 2.5, 6.6, Y + 1.15, 1.6, {alto: 0.5, color: 0xa8adb2, cada: 1});
    ventana('frente', 2.55, 6.55, Y + 1.15, yt, 3.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

    // left wing: white balconies
    caja(6.6, 17.7, Y, Y + 1.4, 0.6, 3.2, 'liso', BLANCO);
    caja(6.8, 18.1, Y - 0.22, Y, 0.85, 3.2, 'liso', OSC);
    for (let k = 1; k < 7; k++) {
      const x = 6.6 + 11.1 * k / 7;
      pano('frente', x - 0.015, x + 0.015, Y, Y + 1.4, 0.58, 'liso', JB);
    }
    pano('frente', 6.6, 17.7, Y + 0.7, Y + 0.725, 0.58, 'liso', JB);
    baranda('frente', 6.7, 17.6, Y + 1.4, 0.75, {alto: 0.5, color: 0xb9c0c4, vidrio: 0xa9bcc2});
    caja(6.6, 7.6, Y + 1.4, Y + H, 2.7, 3.2, 'liso', BLANCO);
    ventana('frente', 7.65, 19.15, Y + 1.4, yt, 3.2, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});
    caja(17.7, 19.2, Y, Y + 1.4, 2.5, 3.2, 'liso', BLANCO);

    // right wing: recessed strip beside the pillar
    caja(41.7, 43, Y, Y + 1.7, 2.3, 3.2, 'liso', BLANCO);
    baranda('frente', 41.7, 43, Y + 1.7, 2.4, {alto: 0.4, color: 0xa8adb2, cada: 0.6});

    // right wing: long white balconies wrapping the corner
    caja(43, 64.4, Y, Y + 1.6, 0.6, 3.2, 'liso', BLANCO);
    caja(62.4, 64.4, Y, Y + 1.6, 3.2, 14, 'liso', BLANCO);
    caja(43.2, 64, Y - 0.22, Y, 0.85, 3.2, 'liso', OSC);
    caja(62.4, 64, Y - 0.22, Y, 3.2, 13.8, 'liso', OSC);
    for (let k = 1; k < 13; k++) {
      const x = 43 + 21.4 * k / 13;
      pano('frente', x - 0.015, x + 0.015, Y, Y + 1.6, 0.58, 'liso', JB);
    }
    pano('frente', 43, 64.4, Y + 0.8, Y + 0.825, 0.58, 'liso', JB);
    baranda('frente', 43.1, 64.25, Y + 1.6, 0.75, {alto: 0.45, color: 0xb9c0c4, vidrio: 0xa9bcc2});
    baranda('der', 0.75, 13.9, Y + 1.6, 64.25, {alto: 0.45, color: 0xb9c0c4, vidrio: 0xa9bcc2});
    ventana('frente', 41.75, 62.35, Y + 1.65, yt, 3.2, {vidrio: VID, marco: MARCO, nx: 14, ny: 1});

    // right side
    caja(62.4, 62.75, Y, Y + 1.4, 14, 39.6, 'liso', BLANCO);
    ventana('der', 3.4, 13.9, Y + 1.6, yt, 62.4, {vidrio: VID, marco: MARCO, nx: 7, ny: 1});
    ventana('der', 14.3, 38.8, Y + 1.4, yt, 62.4, {vidrio: VID, marco: MARCO, nx: 14, ny: 1});

    // left side
    caja(0, 0.3, Y, Y + 1.4, 3.2, 39.6, 'liso', i % 2 ? BLANCO : 0xd2d5d9);
    ventana('izq', 4.5, 38.5, Y + 1.4, yt, 0.3, {vidrio: VID, marco: MARCO, nx: 18, ny: 1});

    // back
    caja(0.3, 62.4, Y, Y + 1.4, 39.6, 39.85, 'liso', BLANCO);
    ventana('fondo', 1.5, 20.5, Y + 1.4, yt, 39.6, {vidrio: VID, marco: MARCO, nx: 10, ny: 1});
    ventana('fondo', 22, 40, Y + 1.4, yt, 39.6, {vidrio: VID, marco: MARCO, nx: 10, ny: 1});
    ventana('fondo', 41.5, 61.2, Y + 1.4, yt, 39.6, {vidrio: VID, marco: MARCO, nx: 10, ny: 1});
  }

  // ---------- central louvred screen ----------
  pano('frente', 22.7, 38.2, 5.4, 28.2, 3.16, 'vidrio', 0x2b2422);
  for (let i = 0; i <= N; i++) {
    const y = Y0 + H * i;
    caja(22.7, 38.2, y, y + 0.35, 2.9, 3.2, 'liso', 0x1e1817);
  }
  for (let k = 0; k <= 8; k++) {
    const x = 22.75 + (15.4 - 0.1) * k / 8;
    caja(x, x + 0.1, 5.4, 28.2, 2.5, 3.2, 'metal', 0x2c211d);
  }
  for (let y = 5.55; y < 28.1; y += 0.38)
    caja(22.7, 38.2, y, y + 0.15, 2.3, 2.52, 'liso', LAMA);

  // ---------- Bavaria logo ----------
  const lz0 = 2.0, lz1 = 2.32;
  const L = (a, b, c, d) => caja(a, b, c, d, lz0, lz1, 'liso', ROSA);
  L(29.1, 30.1, 23.1, 26.1);        // stem
  L(28.5, 31.5, 23.0, 23.5);        // lower bar
  L(30.1, 31.4, 24.45, 24.9);       // middle bar
  L(28.3, 31.3, 25.7, 26.15);       // upper bar
  L(31.3, 32.2, 23.3, 24.55);       // lower bowl
  L(31.1, 31.95, 24.8, 25.9);       // upper bowl
  const C = (p, q, r) => cuad([p[0], p[1], lz0], [q[0], q[1], lz0], [r[0], r[1], lz0], [p[0], p[1], lz0 + 0.02], 'liso', ROSA);
  cuad([31.3, 23.0, lz0], [31.7, 23.0, lz0], [32.2, 23.35, lz0], [31.3, 23.35, lz0], 'liso', ROSA);
  cuad([31.1, 24.5, lz0], [32.2, 24.5, lz0], [31.8, 24.85, lz0], [31.1, 24.85, lz0], 'liso', ROSA);
  cuad([31.1, 25.85, lz0], [31.95, 25.85, lz0], [31.5, 26.15, lz0], [31.1, 26.15, lz0], 'liso', ROSA);
  cuad([27.9, 25.1, lz0], [29.15, 25.1, lz0], [29.15, 26.15, lz0], [28.5, 26.15, lz0], 'liso', ROSA);
  cuad([28.1, 23.0, lz0], [29.15, 23.0, lz0], [29.15, 23.7, lz0], [28.75, 23.6, lz0], 'liso', ROSA);
  L(29.5, 30.8, 26.1, 26.45);       // emblem on top
  L(29.75, 30.55, 26.4, 27.0);
  L(29.5, 30.75, 26.95, 27.2);
  caja(27.4, 33, 21.65, 22.85, 2.15, 2.32, 'liso', 0x2a1d1a);
  aviso('frente', 27.4, 33, 21.65, 22.85, 2.13, 'BAVARIA', {fondo: 0x2a1d1a, tinta: ROSA});

  // ---------- orange ground floor ----------
  caja(2.5, 17.7, 4.6, 5.1, 1.2, 2, 'liso', NAR);
  for (const y of [0.9, 1.8, 2.7, 3.9]) {
    pano('frente', 1.2, 62.8, y, y + 0.03, 1.98, 'liso', JN);
    pano('der', 2, 39.3, y, y + 0.03, 62.82, 'liso', JN);
    pano('izq', 2, 39.3, y, y + 0.03, 1.18, 'liso', JN);
  }
  for (let k = 1; k < 26; k++) {
    const x = 1.2 + 61.6 * k / 26;
    pano('frente', x, x + 0.03, 0, 2.7, 1.98, 'liso', JN);
    pano('frente', x, x + 0.03, 3.9, 4.6, 1.98, 'liso', JN);
  }
  // high strip windows
  const bajas = [[2.7, 7.1], [26.2, 29.4], [31.6, 34.8]];
  for (const [a, b] of bajas)
    ventana('frente', a, b, 2.95, 3.7, 2, {vidrio: 0x46525a, marco: 0xb4b8ba, nx: 3, ny: 1});
  // clerestory under the louvres
  ventana('frente', 24, 29.5, 4.75, 5.25, 2, {vidrio: 0x46525a, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 32, 37.4, 4.75, 5.25, 2, {vidrio: 0x46525a, marco: MARCO, nx: 4, ny: 1});
  // street door in the right wing
  caja(56.3, 58.9, 0, 3.4, 1.85, 2.05, 'liso', 0x6e3a24);
  ventana('frente', 56.5, 58.7, 0.05, 3.2, 1.85, {vidrio: 0x2f373c, marco: OSC, nx: 2, ny: 1});

  // sides and back at ground level
  for (let k = 0; k < 5; k++) {
    const z = 6 + k * 6.6;
    ventana('der', z, z + 3.6, 2.95, 3.7, 62.8, {vidrio: 0x46525a, marco: 0xb4b8ba, nx: 3, ny: 1});
    ventana('izq', z, z + 3.6, 2.95, 3.7, 1.2, {vidrio: 0x46525a, marco: 0xb4b8ba, nx: 3, ny: 1});
  }
  for (let k = 0; k < 8; k++) {
    const x = 4 + k * 7.3;
    if (k === 3 || k === 4)
      ventana('fondo', x, x + 4.6, 0.1, 3.4, 39.3, {vidrio: 0x46525a, marco: MARCO, nx: 4, ny: 2});
    else
      ventana('fondo', x, x + 4.2, 2.6, 3.7, 39.3, {vidrio: 0x46525a, marco: 0xb4b8ba, nx: 3, ny: 1});
  }

  // ---------- roof equipment ----------
  caja(22, 39, 28.6, 31.2, 14, 25, 'liso', 0x8d9397);
  for (let k = 0; k < 6; k++)
    pano('fondo', 23 + k * 2.6, 25 + k * 2.6, 29.2, 30.8, 25.03, 'metal', 0x596066);
  for (let k = 0; k < 3; k++) {
    caja(7 + k * 4, 9.6 + k * 4, 28.6, 30.1, 18, 21, 'metal', 0xa5aaad);
    caja(46 + k * 4.5, 49 + k * 4.5, 28.6, 30.2, 20, 23.5, 'metal', 0xa5aaad);
  }
}
