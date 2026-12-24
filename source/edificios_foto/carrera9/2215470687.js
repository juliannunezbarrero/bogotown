export const medidas = { ancho: 14.7, fondo: 10.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.7, D = 10.1, F = 1.6, H = 7.0;
  const BR = 0xa9674f, BR2 = 0x95563f, BR3 = 0xb9775c, CON = 0x9b948a;
  const BL = 0xcfcdc4, MUSGO = 0x47443b, NEGRO = 0x24262a, TINTA = 0x1d1e22, AZUL = 0x5a6f9c;

  // main brick volume and the raised part at the right
  caja(0, W, 0, H, F, D, 'ladrillo', BR);
  caja(11.6, W, H, 8.5, F, D, 'ladrillo', BR2);
  // stepped raking brick edge
  for (let i = 0; i < 5; i++) {
    caja(9.1 + i * 0.5, 9.6 + i * 0.5, H, H + 0.25 * (i + 1), F, F + 0.3, 'ladrillo', BR2);
    caja(9.1 + i * 0.5, 9.6 + i * 0.5, H, H + 0.25 * (i + 1), D - 0.3, D, 'ladrillo', BR2);
  }

  // exposed concrete frame on the front
  caja(0, W, 3.25, 3.5, F - 0.04, F, 'concreto', CON);
  caja(0, W, 5.75, 5.93, F - 0.04, F, 'concreto', CON);
  for (const x of [0, 4.8, 9.6, 14.45]) {
    caja(x, x + 0.25, 0, H, F - 0.05, F, 'concreto', CON);
  }
  // exposed concrete frame on the back and sides
  caja(0.05, W - 0.05, 3.25, 3.5, D - 0.02, D - 0.001, 'concreto', CON);
  pano('fondo', 0, W, 3.25, 3.5, D, 'concreto', CON);
  for (const x of [0, 4.8, 9.6, 14.45]) pano('fondo', x, x + 0.25, 0, H, D, 'concreto', CON);
  pano('izq', F, D, 3.25, 3.5, 0, 'concreto', CON);
  pano('der', F, D, 3.25, 3.5, W, 'concreto', CON);
  for (const z of [F, 5.7, D - 0.25]) {
    pano('izq', z, z + 0.25, 0, H, 0, 'concreto', CON);
    pano('der', z, z + 0.25, 0, H, W, 'concreto', CON);
  }

  // uneven brick tones
  rejilla(0.3, 14.4, 3.55, 5.7, 12, 5, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 6;
    if (k < 2) pano('frente', a0, a1, y0, y1, F - 0.012, 'ladrillo', k ? BR3 : BR2);
  }, {margenX: 0.04, margenY: 0.03});
  rejilla(0.3, 14.4, 5.98, 6.95, 10, 2, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 4) % 5 < 2) pano('frente', a0, a1, y0, y1, F - 0.012, 'ladrillo', BR2);
  }, {margenX: 0.05, margenY: 0.04});

  // modest openings
  const vent = {vidrio: 0x47535a, marco: 0x55524c, grosor: 0.06, nx: 2};
  for (const x of [0.8, 2.9]) {
    ventana('frente', x, x + 1.5, 1.0, 2.5, F, vent);
    caja(x - 0.1, x + 1.6, 0.88, 1.0, F - 0.1, F, 'concreto', CON);
  }
  for (const x of [1.7, 6.6, 11.4]) {
    ventana('frente', x, x + 1.5, 4.0, 5.2, F - 0.015, vent);
    caja(x - 0.1, x + 1.6, 3.88, 4.0, F - 0.1, F, 'concreto', CON);
    caja(x - 0.1, x + 1.6, 5.2, 5.34, F - 0.07, F, 'concreto', CON);
  }
  for (const x of [2.4, 7.0, 11.7]) {
    ventana('fondo', x, x + 0.8, 4.4, 5.2, D - 0.08, {vidrio: 0x47535a, marco: 0x6b665e});
  }

  // roofs: fibre cement with ribs and brick parapets
  techo(0, 11.6, F, D, H + 0.02, 'metal', 0x858580);
  for (let x = 0.5; x < 11.3; x += 0.6) {
    caja(x, x + 0.1, H, H + 0.07, F + 0.3, D - 0.3, 'metal', 0x777872);
  }
  caja(0, 9.1, H, H + 0.22, F, F + 0.18, 'concreto', CON);
  caja(0, 9.1, H, H + 0.22, D - 0.18, D, 'concreto', CON);
  caja(0, 0.18, H, H + 0.22, F + 0.18, D - 0.18, 'concreto', CON);
  caja(11.6, W, 8.5, 8.62, F, D, 'concreto', 0x8a857b);
  for (let x = 11.9; x < 14.5; x += 0.6) {
    caja(x, x + 0.1, 8.62, 8.68, F + 0.2, D - 0.2, 'metal', 0x777872);
  }

  // grassy strip behind the street wall
  caja(0, W, 0, 0.1, 0.05, F, 'liso', 0x55733a);
  for (let i = 0; i < 6; i++) {
    const x = 0.4 + i * 0.72;
    caja(x, x + 0.45, 0.1, 0.65 + (i % 3) * 0.2, 0.6, 1.05, 'liso', i % 2 ? 0x3f5a2c : 0x4b6834);
  }

  // whitewashed street wall with stained coping
  const WX = 4.7, WH = 2.85;
  caja(WX, W, 0, WH, 0, 0.2, 'concreto', BL);
  caja(WX - 0.05, W, WH, WH + 0.13, -0.06, 0.26, 'concreto', MUSGO);
  caja(W - 0.2, W, 0, WH, 0.2, F, 'concreto', BL);
  caja(0, 0.2, 0, WH, 0, F, 'concreto', BL);
  caja(0, 0.25, WH, WH + 0.13, -0.05, F, 'concreto', MUSGO);
  for (const x of [WX, 7.2, 9.7, 12.2, 14.45]) {
    caja(x, x + 0.25, 0, WH, -0.05, 0, 'concreto', 0xbdbab0);
  }
  pano('frente', WX, W, 0, 0.28, -0.056, 'concreto', 0x85837a);
  for (let i = 0; i < 22; i++) {
    const x = WX + 0.1 + i * 0.44;
    pano('frente', x, x + 0.1 + (i % 3) * 0.07, WH - 0.15 - ((i * 7) % 5) * 0.1, WH, -0.058, 'liso', 0x77746a);
  }

  // black fence and gate
  caja(0.2, WX, 0, 0.4, 0, 0.2, 'concreto', 0xaaa69b);
  baranda('frente', 0.2, WX, 0.4, 0.1, {alto: 2.2, color: NEGRO, cada: 0.14});
  for (const x of [0.2, 1.65, 3.15, 4.6]) caja(x, x + 0.08, 0.4, 2.7, 0.05, 0.15, 'metal', NEGRO);
  caja(0.2, WX, 1.4, 1.46, 0.07, 0.13, 'metal', NEGRO);

  // graffiti: strokes and a round black face
  const trazo = (x0, y0, x1, y1, g, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2, z = -0.015;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  const linea = (pts, ox, oy, g, c) => {
    for (let i = 1; i < pts.length; i++) {
      trazo(ox + pts[i - 1][0], oy + pts[i - 1][1], ox + pts[i][0], oy + pts[i][1], g, c);
    }
  };
  const disco = (cx, cy, rx, ry, z, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = -0.98 + 1.96 * i / n, t1 = -0.98 + 1.96 * (i + 1) / n;
      const w0 = rx * Math.sqrt(1 - t0 * t0), w1 = rx * Math.sqrt(1 - t1 * t1);
      cuad([cx - w0, cy + ry * t0, z], [cx + w0, cy + ry * t0, z],
           [cx + w1, cy + ry * t1, z], [cx - w1, cy + ry * t1, z], 'liso', c);
    }
  };
  disco(10.95, 1.5, 0.62, 0.72, -0.012, TINTA);
  disco(10.95, 1.32, 0.4, 0.42, -0.02, BL);
  disco(10.8, 1.42, 0.09, 0.08, -0.028, TINTA);
  disco(11.1, 1.42, 0.09, 0.08, -0.028, TINTA);
  disco(10.95, 1.12, 0.17, 0.06, -0.028, TINTA);
  const garabato = [[0, 0.1], [0.15, 0.9], [0.4, 0.3], [0.6, 1.1], [0.8, 0.2], [1.1, 0.8], [1.3, 0.15], [1.6, 0.95]];
  linea(garabato, 5.2, 0.7, 0.05, AZUL);
  linea([[0, 0.4], [0.5, 0], [1.1, 0.25], [1.7, 0.05]], 5.15, 0.65, 0.04, AZUL);
  linea(garabato, 7.65, 0.75, 0.05, 0x4a4d55);
  linea([[0, 0.9], [0.5, 1.25], [1.1, 1.05], [1.6, 1.3]], 7.65, 0.7, 0.04, 0x4a4d55);
  linea([[0, 0], [0.3, 0.6], [0.55, 0.1], [0.6, 0.8]], 11.5, 0.75, 0.05, TINTA);
  linea(garabato, 12.6, 0.7, 0.04, 0x33353a);
}
