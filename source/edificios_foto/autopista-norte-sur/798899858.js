export const medidas = { ancho: 12, fondo: 21.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xd9a21f, CON = 0x82776a, CREMA = 0xc9bda0, PIEDRA = 0xb5a27e, JUNTA = 0x94825f;
  const VID = 0x3f4a50, VERDE = 0x17574a, ZINC = 0xa9aaa5, MURO = 0x8f8677, OSC = 0x1d1a18;

  // ---------- Massing ----------
  caja(0, 12, 0, 5.6, 1, 16.8, 'concreto', MURO);
  caja(6.4, 12, 0, 5.6, 16.8, 21.1, 'concreto', MURO);
  // front strip, with the entrance and cafeteria recesses
  caja(0, 5.5, 0, 2.75, 0, 1, 'liso', PIEDRA);
  caja(7.05, 8.95, 0, 2.75, 0, 1, 'liso', PIEDRA);
  caja(11.85, 12, 0, 2.75, 0, 1, 'liso', PIEDRA);
  caja(0, 12, 2.75, 6.2, 0, 1, 'concreto', CON);
  // top band and the lines above and below the upper windows
  caja(0, 12, 6.1, 6.25, -0.1, 1.05, 'concreto', 0x6d6457);
  caja(0, 12, 5.68, 5.76, -0.06, 0, 'concreto', 0x6d6457);
  caja(0, 12, 4.06, 4.14, -0.08, 0, 'concreto', 0x9a8e7a);
  caja(0, 12, 2.86, 2.98, -0.06, 0, 'concreto', 0x8a7d69);
  // cream panels between floors
  caja(0.2, 5.2, 2.98, 4.06, -0.03, 0, 'liso', CREMA);
  caja(5.4, 8.6, 2.98, 4.06, -0.03, 0, 'liso', CREMA);
  caja(8.85, 11.85, 2.98, 4.06, -0.03, 0, 'liso', CREMA);

  // ---------- Stone coursing on the ground floor ----------
  for (let k = 0; k < 17; k++) {
    const y = 0.12 + k * 0.155;
    if (y < 0.65) caja(0.2, 5.2, y, y + 0.035, -0.025, 0, 'liso', JUNTA);
    caja(5.24, 5.5, y, y + 0.035, -0.025, 0, 'liso', JUNTA);
    if (y > 1.35 && y < 2.2) {
      caja(7.05, 7.74, y, y + 0.035, -0.025, 0, 'liso', JUNTA);
      caja(8.66, 8.95, y, y + 0.035, -0.025, 0, 'liso', JUNTA);
    } else {
      caja(7.05, 8.95, y, y + 0.035, -0.025, 0, 'liso', JUNTA);
    }
  }

  // ---------- Windows ----------
  const celda = (a0, a1, y0, y1, ny) =>
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: AM, grosor: 0.08, saliente: 0.1, nx: 1, ny: ny});

  // white diamond grille
  const rombos = (a0, a1, y0, y1) => {
    const x0 = a0 + 0.08, w = a1 - a0 - 0.19, b = y0 + 0.08, h = y1 - y0 - 0.16;
    const s = 0.27, g = 0.024, z = -0.055, col = 0xc9cac4;
    for (let c = -h + 0.1; c < w; c += s) {
      const t0 = Math.max(0, -c), t1 = Math.min(h, w - c);
      if (t1 - t0 < 0.05) continue;
      const xa = x0 + c + t0, xb = x0 + c + t1;
      cuad([xa, b + t0, z], [xa + g, b + t0, z], [xb + g, b + t1, z], [xb, b + t1, z], 'liso', col);
      cuad([xa, b + h - t0, z], [xa + g, b + h - t0, z], [xb + g, b + h - t1, z], [xb, b + h - t1, z], 'liso', col);
    }
  };
  const S0 = 4.16, S1 = 5.66;
  // upper floor: [start, end, type] (0 = split casement, 1 = large pane with grille)
  const altas = [
    [0.13, 0.95, 0], [0.95, 2.65, 1], [2.65, 4.35, 1], [4.35, 5.16, 0],
    [5.4, 6.05, 0], [6.05, 7.9, 1], [7.9, 8.6, 0],
    [8.85, 9.45, 0], [9.45, 11.1, 1], [11.1, 11.87, 0]
  ];
  for (const [a, b, t] of altas) {
    celda(a, b, S0, S1, t ? 1 : 2);
    rombos(a, b, S0, S1);
  }
  // pale curtains in the right-hand window
  for (let k = 0; k < 6; k++) pano('frente', 9.6 + k * 0.13, 9.67 + k * 0.13, S0 + 0.1, S1 - 0.1, -0.045, 'liso', 0x9c9c92);

  // large restaurant window
  const bajas = [[0.2, 1.05, 0], [1.05, 2.75, 1], [2.75, 4.4, 1], [4.4, 5.2, 0]];
  for (const [a, b, t] of bajas) {
    celda(a, b, 0.75, 2.83, t ? 1 : 2);
    const n = Math.round((b - a - 0.2) / 0.14);
    for (let k = 1; k < n; k++) {
      const x = a + 0.1 + k * (b - a - 0.2) / n;
      pano('frente', x - 0.012, x + 0.012, 0.84, 2.74, -0.055, 'liso', 0xc6c5bb);
    }
  }
  caja(0.15, 5.24, 0.66, 0.75, -0.12, 0, 'concreto', 0xa39478);

  // small window beside the entrance
  ventana('frente', 7.8, 8.6, 1.45, 2.12, 0, {vidrio: VID, marco: AM, grosor: 0.09, saliente: 0.08});

  // ---------- Main entrance ----------
  pano('frente', 5.5, 7.05, 0, 2.75, 0.97, 'liso', 0x35120f);
  pano('der', 0.02, 0.97, 0, 2.75, 5.52, 'liso', 0x6b211b);
  caja(5.5, 7.05, 0, 0.1, -0.05, 1, 'concreto', 0x8b8172);
  caja(5.5, 5.59, 0.1, 2.75, -0.05, 0.12, 'liso', AM);
  caja(6.96, 7.05, 0.1, 2.75, -0.05, 0.12, 'liso', AM);
  caja(5.59, 6.96, 2.32, 2.4, -0.05, 0.12, 'liso', AM);
  caja(5.59, 6.96, 2.67, 2.75, -0.05, 0.12, 'liso', AM);
  ventana('frente', 5.59, 6.96, 2.4, 2.67, 0.08, {vidrio: VID, marco: AM, grosor: 0.04, nx: 2});
  caja(6.25, 6.96, 0.1, 2.32, 0.06, 0.12, 'liso', AM);
  rejilla(6.33, 6.88, 0.4, 2.26, 1, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0 + 0.04, y1 - 0.04, 0.045, 'vidrio', 0x9aa39c);
  });

  // ---------- Cafeteria ----------
  pano('frente', 8.95, 11.85, 0, 2.75, 0.97, 'liso', OSC);
  caja(8.95, 9.03, 0, 2.75, 0, 0.12, 'liso', AM);
  caja(10.1, 11.85, 0, 2.75, 0.12, 0.2, 'metal', AM);
  for (let k = 0; k <= 12; k++) {
    const x = 10.1 + k * 0.14;
    caja(x, x + 0.05, 0.03, 2.72, 0.08, 0.12, 'liso', 0xb98514);
  }
  for (let k = 0; k < 5; k++) caja(9.15 + k * 0.2, 9.17 + k * 0.2, 0, 2.75, 0.3, 0.32, 'metal', 0x3a3632);
  caja(9.03, 10.1, 1.1, 1.15, 0.29, 0.33, 'metal', 0x3a3632);
  // green awning
  inclinado(8.95, 12, 2.55, -1.05, 3.08, 0, 'liso', VERDE);
  cuad([8.95, 2.52, -1.04], [12, 2.52, -1.04], [12, 3.05, 0], [8.95, 3.05, 0], 'liso', 0x103d34);
  pano('frente', 8.95, 12, 2.28, 2.55, -1.05, 'liso', VERDE);
  for (const x of [8.95, 12]) {
    cuad([x, 3.08, 0], [x, 2.55, -1.05], [x, 2.28, -1.05], [x, 2.28, 0], 'liso', VERDE);
  }
  aviso('frente', 9.5, 11.7, 2.3, 2.54, -1.07, 'CAFETERIA • 93', {fondo: VERDE, tinta: 0xe9ece2});
  aviso('izq', -0.95, -0.1, 2.3, 2.52, 8.93, 'CAFETERIA', {fondo: VERDE, tinta: 0xe9ece2});

  // ---------- Restaurant sign ----------
  caja(4.0, 8.9, 3.0, 4.1, -0.28, 0, 'liso', 0x2f6b4c);
  pano('frente', 4.06, 8.84, 3.27, 4.04, -0.295, 'liso', 0xc39a3c);
  aviso('frente', 5.25, 8.75, 3.62, 4.0, -0.31, 'LA PAILA CALIENTE', {fondo: 0xc39a3c, tinta: 0x1f5a35});
  aviso('frente', 5.9, 8.1, 3.31, 3.58, -0.31, 'SANTANDEREANA', {fondo: 0xc39a3c, tinta: 0x7a3a1c});
  aviso('frente', 4.06, 8.84, 3.04, 3.26, -0.31, 'RESTAURANTE TIPICO DESDE 1961', {fondo: 0x1f7358, tinta: 0xe6dc9a});
  // cooking pot and jug logo
  cuad([4.3, 3.72, -0.31], [4.92, 3.72, -0.31], [4.78, 3.5, -0.31], [4.44, 3.5, -0.31], 'liso', 0x3b2415);
  pano('frente', 4.22, 5.0, 3.72, 3.76, -0.31, 'liso', 0x3b2415);
  pano('frente', 4.4, 4.82, 3.77, 3.82, -0.31, 'liso', 0xa8481f);
  pano('frente', 5.06, 5.18, 3.52, 3.72, -0.31, 'liso', 0x3b2415);
  pano('frente', 5.09, 5.15, 3.72, 3.82, -0.31, 'liso', 0x3b2415);

  // yellow downpipe at the left end
  caja(0.02, 0.12, 0, 5.7, -0.12, 0, 'liso', AM);
  caja(0, 0.16, 5.55, 5.75, -0.16, 0, 'liso', 0xb98514);
  // dark downpipe at the right end
  caja(11.9, 11.98, 3.1, 6.1, -0.09, 0, 'metal', 0x4a443c);

  // ---------- Side and rear parapets ----------
  caja(0, 0.15, 5.6, 6.1, 1, 16.8, 'concreto', MURO);
  caja(11.85, 12, 5.6, 6.1, 1, 21.1, 'concreto', MURO);
  caja(6.4, 6.55, 5.6, 5.85, 16.8, 21.1, 'concreto', MURO);
  caja(0.15, 6.4, 5.6, 5.72, 16.65, 16.8, 'concreto', MURO);
  caja(6.55, 11.85, 5.6, 5.72, 20.95, 21.1, 'concreto', MURO);

  // ---------- Corrugated metal roof ----------
  inclinado(0.15, 11.85, 6.0, 1, 5.7, 16.65, 'metal', ZINC);
  inclinado(6.55, 11.85, 5.7, 16.65, 5.62, 20.95, 'metal', ZINC);
  for (let k = 0; k < 29; k++) {
    const x = 0.35 + k * 0.4;
    inclinado(x, x + 0.1, 6.03, 1, 5.73, 16.65, 'metal', 0x85867f);
  }
  // raised zinc cover visible above the parapet at the right
  caja(6.9, 11.8, 5.6, 6.3, 1.8, 7.5, 'liso', 0x8b8375);
  inclinado(6.75, 11.85, 6.34, 1.5, 6.62, 4.6, 'metal', 0xd0d1cc);
  inclinado(6.75, 11.85, 6.62, 4.6, 6.32, 7.7, 'metal', 0xc4c5c0);
  for (const x of [6.9, 11.8]) {
    cuad([x, 6.3, 1.8], [x, 6.3, 7.5], [x, 6.61, 4.65], [x, 6.61, 4.55], 'liso', 0x8b8375);
  }
  for (let k = 0; k < 17; k++) {
    const x = 6.8 + k * 0.3;
    inclinado(x, x + 0.09, 6.365, 1.5, 6.645, 4.6, 'metal', 0x9fa09b);
    inclinado(x, x + 0.09, 6.645, 4.6, 6.345, 7.7, 'metal', 0x9fa09b);
  }
  // exposed steel posts on the roof
  for (const [x, z, y] of [[2.6, 1.3, 7.7], [4.7, 1.5, 7.5], [6.0, 1.3, 7.8], [8.0, 1.3, 7.6], [8.15, 1.6, 7.9]]) {
    caja(x, x + 0.06, 5.6, y, z, z + 0.06, 'metal', 0x4b3a30);
  }

  // ---------- Party walls: slab lines ----------
  caja(0, 0.02, 2.8, 2.95, 1, 16.8, 'concreto', 0x7b7265);
  pano('izq', 1, 16.8, 2.8, 2.95, 0, 'concreto', 0x7b7265);
  pano('der', 1, 21.1, 2.8, 2.95, 12, 'concreto', 0x7b7265);

  // ---------- Rear ----------
  const VB = {vidrio: VID, marco: 0xb9a878, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1};
  ventana('fondo', 0.8, 2.6, 3.9, 5.1, 16.8, VB);
  ventana('fondo', 3.6, 5.4, 3.9, 5.1, 16.8, VB);
  ventana('fondo', 0.8, 2.6, 1.0, 2.3, 16.8, VB);
  caja(3.9, 4.9, 0, 2.2, 16.8, 16.85, 'metal', 0x6b5a45);
  ventana('fondo', 7.2, 8.8, 3.9, 5.1, 21.1, VB);
  ventana('fondo', 9.8, 11.4, 3.9, 5.1, 21.1, VB);
  ventana('fondo', 7.2, 8.8, 1.0, 2.3, 21.1, VB);
  ventana('fondo', 9.8, 11.4, 1.0, 2.3, 21.1, VB);
  ventana('izq', 18, 19.8, 3.9, 5.1, 6.4, VB);
}
