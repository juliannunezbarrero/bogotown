export const medidas = { ancho: 35.7, fondo: 30.9, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d33, CREMA = 0xd8d1bd, JUNTA = 0xaaa491, PIEDRA = 0xa87850;
  const TONOS = [0xb98a5e, 0x96633f, 0xc49a70, 0xa06c48, 0xb07a4a, 0x8c5c3e];
  const LOSA = 0xb4b7b6, METAL = 0x9a9fa2, MARCO = 0xdde0e0, OSC = 0x20262b;
  const VID = 0xa3b1b7, VID2 = 0x8b9ba3;
  const N = 6, H = 2.7, Y0 = 3.8, TOP = 20;
  const F = i => Y0 + H * i;
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // ---------- helpers ----------
  // window with low transom and optional narrow sash
  function vent(cara, a0, a1, f, p, sash, col) {
    ventana(cara, a0, a1, f + 0.08, f + 2.3, p, { vidrio: col || VID, marco: MARCO });
    const q = fuera(cara, p, 0.055);
    pano(cara, a0, a1, f + 0.74, f + 0.82, q, 'metal', MARCO);
    if (sash) pano(cara, sash - 0.035, sash + 0.035, f + 0.08, f + 2.3, q, 'metal', MARCO);
  }
  function puerta(cara, a0, a1, f, p, col) {
    ventana(cara, a0, a1, f + 0.02, f + 2.35, p, { vidrio: col || VID2, marco: MARCO, nx: 2, ny: 1, grosor: 0.08 });
  }
  function persiana(cara, a0, a1, y0, y1, p, n) {
    pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.015), 'metal', 0x54585b);
    const s = (y1 - y0) / n;
    for (let k = 0; k < n; k++)
      pano(cara, a0, a1, y0 + k * s, y0 + (k + 0.5) * s, fuera(cara, p, 0.03), 'metal', 0xa5a8a8);
  }
  // horizontal-bar railing section
  function tramo(x0, z0, x1, z1, y, postes) {
    const L = Math.abs(x1 - x0) + Math.abs(z1 - z0);
    const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    for (let k = 0; k < 6; k++) {
      const h = y + 0.15 + k * 0.16, t = k === 5 ? 0.055 : 0.025;
      cuad([x0, h, z0], [x1, h, z1], [x1, h + t, z1], [x0, h + t, z0], 'metal', METAL);
    }
    for (let k = 0; k < postes; k++) {
      const s = postes === 1 ? 0 : (L - 0.05) * k / (postes - 1);
      const ax = x0 + ux * s, az = z0 + uz * s, bx = ax + ux * 0.05, bz = az + uz * 0.05;
      cuad([ax, y - 0.02, az], [bx, y - 0.02, bz], [bx, y + 0.98, bz], [ax, y + 0.98, az], 'metal', METAL);
    }
  }
  function balconF(a0, a1, f) {
    caja(a0, a1, f - 0.2, f, -1.1, 0.02, 'concreto', LOSA);
    tramo(a0 + 0.03, -1.07, a1 - 0.03, -1.07, f, 3);
    tramo(a0 + 0.03, -1.07, a0 + 0.03, 0, f, 1);
    tramo(a1 - 0.03, -1.07, a1 - 0.03, 0, f, 1);
  }
  function balconL(z0, z1, f) {
    caja(0.15, 1.12, f - 0.2, f, z0, z1, 'concreto', LOSA);
    tramo(0.18, z0 + 0.03, 0.18, z1 - 0.03, f, 3);
    tramo(0.18, z0 + 0.03, 1.1, z0 + 0.03, f, 1);
    tramo(0.18, z1 - 0.03, 1.1, z1 - 0.03, f, 1);
  }
  function losetasH(cara, a0, a1, y0, y1, p, paso) {
    const n = Math.max(1, Math.round((a1 - a0) / paso)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      if (i % 4 === 3) continue;
      pano(cara, a0 + i * w, a0 + (i + 1) * w - 0.015, y0, y1, fuera(cara, p, 0.01), 'concreto', TONOS[(i * 5 + i * i) % 6]);
    }
  }
  function losetasV(cara, a0, a1, y0, y1, p, cols) {
    const n = Math.round((y1 - y0) / 0.6), h = (y1 - y0) / n, w = (a1 - a0) / cols;
    for (let j = 0; j < n; j++) for (let i = 0; i < cols; i++) {
      if ((j + 2 * i) % 4 === 3) continue;
      pano(cara, a0 + i * w, a0 + (i + 1) * w - 0.01, y0 + j * h, y0 + (j + 1) * h - 0.015, fuera(cara, p, 0.01), 'concreto', TONOS[(j * 7 + i * 3 + j * j) % 6]);
    }
  }
  function juntas(cara, a0, a1, y0, y1, p, paso) {
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      pano(cara, a0, a1, y, y + 0.025, fuera(cara, p, 0.01), 'liso', JUNTA);
  }

  // ---------- main volumes ----------
  // ground floor, set back under the stone band
  caja(1.5, 9.1, 0, 3.02, 0.6, 12, 'concreto', CREMA);
  caja(9.1, 16.6, 0, 3.02, 2.0, 12, 'concreto', NEGRO);
  caja(16.6, 35.45, 0, 3.02, 0.6, 12, 'concreto', CREMA);
  caja(1.5, 16.5, 0, 3.02, 12, 14, 'concreto', CREMA);
  caja(1.5, 35.45, 0, 3.02, 14, 23.8, 'concreto', CREMA);
  caja(1.5, 11.2, 0, 3.02, 23.8, 30.8, 'concreto', CREMA);
  // upper floors
  caja(4.6, 35.45, 3, TOP, 0, 12, 'concreto', NEGRO);
  caja(1.1, 4.6, 3, TOP, 2.6, 12, 'concreto', NEGRO);
  caja(1.6, 4.6, 3, TOP, 0.3, 2.6, 'concreto', NEGRO);
  caja(1.1, 16.5, 3, TOP, 12, 14, 'concreto', NEGRO);
  caja(1.1, 35.45, 3, TOP, 14, 23.8, 'concreto', NEGRO);
  caja(1.1, 11.2, 3, TOP, 23.8, 30.8, 'concreto', NEGRO);

  // ---------- roof ----------
  const GR = 0x85847f;
  techo(1.1, 35.45, 2.6, 12, TOP + 0.03, 'concreto', GR);
  techo(4.6, 35.45, 0, 2.6, TOP + 0.03, 'concreto', GR);
  techo(1.1, 16.5, 12, 14, TOP + 0.03, 'concreto', GR);
  techo(1.1, 35.45, 14, 23.8, TOP + 0.03, 'concreto', GR);
  techo(1.1, 11.2, 23.8, 30.8, TOP + 0.03, 'concreto', GR);
  caja(35.2, 35.45, TOP, 20.6, 0.2, 12, 'concreto', CREMA);
  caja(35.2, 35.45, TOP, 20.6, 14, 23.8, 'concreto', CREMA);
  caja(16.5, 35.2, TOP, 20.6, 11.75, 12, 'concreto', CREMA);
  caja(16.5, 35.2, TOP, 20.6, 14, 14.25, 'concreto', CREMA);
  caja(16.25, 16.5, TOP, 20.6, 11.75, 14.25, 'concreto', CREMA);
  caja(11.2, 35.2, TOP, 20.6, 23.55, 23.8, 'concreto', CREMA);
  caja(10.95, 11.2, TOP, 20.6, 23.55, 30.8, 'concreto', CREMA);
  caja(1.1, 10.95, TOP, 20.6, 30.55, 30.8, 'concreto', CREMA);
  // stair and lift core
  caja(10.5, 15.5, TOP, 22.6, 15, 19.5, 'concreto', CREMA);
  pano('frente', 12.2, 13.2, TOP + 0.05, 22.1, 14.98, 'metal', 0x5b6064);

  // ---------- cream piers rising above the roof ----------
  for (const [a, b] of [[16.2, 18.4], [29, 31]]) {
    caja(a, b, 3, 21.7, -0.5, 2.5, 'concreto', CREMA);
    juntas('frente', a, b, 3, 21.7, -0.5, 0.6);
    pano('izq', 0.2, 2.2, 21.25, 21.55, a - 0.01, 'liso', NEGRO);
    techo(a + 0.2, b - 0.2, -0.2, 2.3, 21.72, 'concreto', GR);
  }
  for (const [a, b] of [[13.2, 15.2], [23.6, 25.4]]) {
    caja(0.45, 3.5, 3, 21.7, a, b, 'concreto', CREMA);
    juntas('izq', a, b, 3, 21.7, 0.45, 0.6);
    pano('frente', 1.2, 3.2, 21.25, 21.55, a - 0.01, 'liso', NEGRO);
    techo(0.7, 3.3, a + 0.2, b - 0.2, 21.72, 'concreto', GR);
  }

  // ---------- stone frames: piers, lower band, top beam ----------
  caja(4.6, 5.3, 3, 20.65, -0.45, 0.4, 'concreto', PIEDRA);
  losetasV('frente', 4.6, 5.3, 3.75, 19.95, -0.45, 1);
  caja(34.6, 35.55, 3, 20.65, -0.45, 1.6, 'concreto', PIEDRA);
  losetasV('frente', 34.6, 35.55, 3.75, 19.95, -0.45, 1);
  losetasV('der', -0.45, 1.6, 3, 20.65, 35.55, 2);
  caja(0.65, 1.4, 3, 20.65, 2.6, 3.8, 'concreto', PIEDRA);
  losetasV('izq', 2.6, 3.8, 3.75, 19.95, 0.65, 2);
  caja(0.65, 1.4, 3, 20.65, 29.6, 30.8, 'concreto', PIEDRA);
  losetasV('izq', 29.6, 30.8, 3.75, 19.95, 0.65, 1);

  caja(1.1, 4.6, 3, 3.75, -0.45, 2.6, 'concreto', PIEDRA);
  caja(0.65, 4.6, 19.95, 20.65, -0.45, 2.6, 'concreto', PIEDRA);
  losetasH('frente', 1.1, 5.3, 3, 3.58, -0.45, 0.55);
  losetasH('frente', 0.65, 5.3, 19.95, 20.65, -0.45, 1);
  losetasH('izq', -0.45, 3.8, 19.95, 20.65, 0.65, 1);
  for (const [a, b] of [[5.3, 16.2], [18.4, 29], [31, 34.6]]) {
    caja(a, b, 3, 3.75, -0.45, 0.05, 'concreto', PIEDRA);
    losetasH('frente', a, b, 3, 3.75, -0.45, 0.55);
    caja(a, b, 19.95, 20.65, -0.45, 0.25, 'concreto', PIEDRA);
    losetasH('frente', a, b, 19.95, 20.65, -0.45, 1);
    baranda('frente', a, b, 20.65, -0.2, { alto: 0.9, color: METAL, cada: 1.2 });
  }
  baranda('frente', 0.9, 5.3, 20.65, -0.2, { alto: 0.9, color: METAL, cada: 1.2 });
  baranda('izq', -0.2, 3.8, 20.65, 0.9, { alto: 0.9, color: METAL, cada: 1.2 });
  for (const [a, b] of [[3.8, 13.2], [15.2, 23.6], [25.4, 29.6]]) {
    caja(0.65, 1.15, 3, 3.75, a, b, 'concreto', PIEDRA);
    losetasH('izq', a, b, 3, 3.75, 0.65, 0.65);
    caja(0.65, 1.35, 19.95, 20.65, a, b, 'concreto', PIEDRA);
    losetasH('izq', a, b, 19.95, 20.65, 0.65, 1.1);
    baranda('izq', a, b, 20.65, 0.9, { alto: 0.9, color: METAL, cada: 1.2 });
  }
  aviso('frente', 10.1, 12.9, 3.22, 3.54, -0.48, 'Carrera 11 No. 119 - 31', { fondo: 0xa87850, tinta: 0xe6e2d8 });

  // ---------- six residential floors ----------
  for (let i = 0; i < N; i++) {
    const f = F(i);
    // corner glazed bay with wraparound balcony
    ventana('frente', 1.65, 4.55, f + 0.02, f + 2.35, 0.3, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('izq', 0.35, 1.75, f + 0.02, f + 2.35, 1.6, { vidrio: VID, marco: MARCO });
    caja(0.6, 4.6, f - 0.2, f, -1.1, 2.6, 'concreto', LOSA);
    tramo(0.63, -1.07, 4.57, -1.07, f, 4);
    tramo(0.63, -1.07, 0.63, 2.6, f, 3);
    tramo(4.57, -1.07, 4.57, -0.45, f, 1);

    // main facade
    vent('frente', 5.35, 6.65, f, 0, 0, i % 2 ? VID : VID2);
    vent('frente', 6.85, 8.6, f, 0, 0, VID);
    vent('frente', 10.4, 12.65, f, 0, 10.8, i % 3 === 1 ? VID2 : VID);
    puerta('frente', 12.7, 16.15, f, 0);
    balconF(12.75, 16.2, f);

    persiana('frente', 18.4, 18.8, f + 0.05, f + 2.3, 0, 7);
    puerta('frente', 18.8, 20.95, f, 0);
    balconF(18.4, 20.95, f);
    vent('frente', 21.0, 23.2, f, 0, 22.8, VID);
    vent('frente', 24.9, 26.7, f, 0, 25.25, i % 2 ? VID2 : VID);
    puerta('frente', 26.75, 28.6, f, 0);
    persiana('frente', 28.6, 29, f + 0.05, f + 2.3, 0, 7);
    balconF(26.8, 29, f);

    puerta('frente', 31.05, 32.5, f, 0);
    balconF(31, 32.6, f);
    vent('frente', 32.6, 34.5, f, 0, 34.1, VID);

    // left street facade
    ventana('izq', 4.4, 5.9, f + 1.55, f + 2.2, 1.1, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 6.6, 7.6, f + 1.55, f + 2.2, 1.1, { vidrio: VID2, marco: MARCO });
    vent('izq', 8.4, 10.9, f, 1.1, 8.8, i % 2 ? VID : VID2);
    puerta('izq', 10.95, 13.15, f, 1.1);
    balconL(11, 13.2, f);
    vent('izq', 15.3, 17.1, f, 1.1, 16.2, VID2);
    vent('izq', 18.9, 21.3, f, 1.1, 19.3, VID);
    puerta('izq', 21.35, 23.55, f, 1.1);
    balconL(21.4, 23.6, f);
    puerta('izq', 25.45, 27.4, f, 1.1);
    balconL(25.4, 27.4, f);
    vent('izq', 27.5, 29.5, f, 1.1, 0, VID);

    // back, simpler rhythm
    vent('fondo', 2.2, 4.6, f, 30.8, 0, VID2);
    vent('fondo', 6.8, 9.6, f, 30.8, 0, VID);
    for (let k = 0; k < 4; k++)
      vent('fondo', 13 + k * 5.6, 15.6 + k * 5.6, f, 23.8, 0, k % 2 ? VID : VID2);
    // right side: small service windows
    ventana('der', 5.6, 6.8, f + 1.2, f + 2.2, 35.45, { vidrio: VID2, marco: MARCO });
    ventana('der', 18, 19.4, f + 1.2, f + 2.2, 35.45, { vidrio: VID2, marco: MARCO });
  }

  // ---------- ground floor, main street ----------
  const GV = 0x515e66, FR = 0xaeb8bd;
  function vitrina(cara, a0, a1, p, nx) {
    ventana(cara, a0, a1, 0.1, 2.95, p, { vidrio: GV, marco: FR, nx: nx, ny: 1, grosor: 0.05 });
    for (let k = 1; k < 5; k++)
      pano(cara, a0, a1, 0.1 + k * 0.5, 0.18 + k * 0.5, fuera(cara, p, 0.065), 'metal', FR);
  }
  caja(1.42, 2.1, 0, 3.02, 0.5, 1.2, 'concreto', NEGRO);
  vitrina('frente', 2.1, 8.1, 0.6, 4);
  vitrina('izq', 1.2, 8.4, 1.5, 5);
  aviso('frente', 2.35, 3.75, 0.75, 2.05, 0.52, 'H2O', { fondo: 0x515e66, tinta: 0xc9b26a });
  caja(8.2, 9.1, 0, 3.02, 0.3, 2.05, 'concreto', CREMA);
  // recessed entrance
  caja(9.1, 16.6, 0, 0.1, 0.3, 2.02, 'concreto', 0x34363a);
  caja(9.35, 10.35, 0.08, 3.02, 0.7, 1.7, 'concreto', 0x33363d);
  ventana('frente', 10.45, 12.6, 0.1, 2.95, 2.0, { vidrio: OSC, marco: 0x33373a, nx: 2, ny: 1 });
  ventana('frente', 12.6, 14.6, 0.1, 2.5, 2.0, { vidrio: OSC, marco: 0x4a4f52, nx: 2, ny: 1 });
  ventana('frente', 12.6, 14.6, 2.5, 2.95, 2.0, { vidrio: OSC, marco: 0x33373a });
  ventana('frente', 14.6, 16.5, 0.1, 2.95, 2.0, { vidrio: OSC, marco: 0x33373a, nx: 2, ny: 1 });
  caja(13.42, 13.47, 0.7, 1.7, 1.9, 2.0, 'metal', 0xc8cccd);
  caja(13.73, 13.78, 0.7, 1.7, 1.9, 2.0, 'metal', 0xc8cccd);
  // panels and service wall
  vitrina('frente', 16.7, 18.7, 0.6, 1);
  caja(18.75, 19.55, 0, 3.02, 0.4, 0.62, 'concreto', CREMA);
  ventana('frente', 19.8, 20.8, 0.02, 2.75, 0.6, { vidrio: OSC, marco: 0x4a4f52, nx: 1, ny: 3 });
  juntas('frente', 21, 35.45, 0, 2.4, 0.6, 0.6);
  persiana('frente', 24.8, 26.2, 2.45, 2.92, 0.6, 5);
  persiana('frente', 28.2, 29.6, 2.45, 2.92, 0.6, 5);
  persiana('frente', 30.4, 31.6, 2.45, 2.92, 0.6, 5);

  // ---------- ground floor, side street ----------
  juntas('izq', 8.5, 17, 0, 2.9, 1.5, 0.6);
  juntas('izq', 22.7, 30.8, 0, 2.9, 1.5, 0.6);
  persiana('izq', 17.2, 22.5, 0.05, 2.7, 1.5, 12);
  for (let k = 0; k < 4; k++)
    pano('izq', 17.2 + k * 1.74, 17.28 + k * 1.74, 0, 2.75, 1.45, 'metal', 0x4a4e50);
  persiana('izq', 10, 11.6, 2.4, 2.85, 1.5, 5);

  // ---------- ground floor, back ----------
  ventana('fondo', 3, 5.4, 0.9, 2.5, 30.8, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
  pano('fondo', 7.5, 8.6, 0, 2.3, 30.82, 'metal', 0x5b6064);
  for (let k = 0; k < 4; k++)
    ventana('fondo', 13 + k * 5.6, 15.6 + k * 5.6, 0.9, 2.5, 23.8, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
}
