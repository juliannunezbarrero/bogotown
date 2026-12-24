export const medidas = { ancho: 10.1, fondo: 24.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1;
  const BLANCO = 0xe9eaec, MURO = 0xdcdee1, SOMBRA = 0xc6c9cd, JUNTA = 0xb4b8bd;
  const VID = 0x5d6b75, OSC = 0x343b42, MARCO = 0xd5d8da, GRIS = 0x8f9296;
  const AZUL = 0x1f2f9c, NARANJA = 0xf0a21e;

  // ---------- Ground floor, set back under the upper storey ----------
  const zg = 1.1;
  caja(0, 0.5, 0, 2.7, zg, 7.6, 'liso', MURO);
  caja(0.5, 1.7, 0, 2.7, 2.9, 7.6, 'liso', SOMBRA);
  caja(1.7, W, 0, 2.7, zg, 7.6, 'liso', MURO);

  // ---------- Upper storey ----------
  caja(0, W, 2.7, 6.2, 0.15, 7.6, 'liso', BLANCO);
  // soffit of the overhang and of the entrance passage
  cuad([0, 2.69, 0], [W, 2.69, 0], [W, 2.69, 2.9], [0, 2.69, 2.9], 'liso', SOMBRA);

  // front skin around the recessed windows
  const w1 = [0.45, 3.65, 3.9], w2 = [3.85, 6.45, 3.1], w3 = [6.8, 9.95, 4.3];
  const yt = 5.5;
  caja(0, w1[0], 2.7, yt, 0, 0.15, 'liso', BLANCO);
  caja(w1[1], w2[0], 2.7, yt, 0, 0.15, 'liso', BLANCO);
  caja(w2[1], w3[0], 2.7, yt, 0, 0.15, 'liso', BLANCO);
  caja(w3[1], W, 2.7, yt, 0, 0.15, 'liso', BLANCO);
  for (const w of [w1, w2, w3]) {
    caja(w[0], w[1], 2.7, w[2], 0, 0.15, 'liso', BLANCO);
  }

  // projecting parapet band
  caja(0, W, yt, 6.55, -0.12, 0.15, 'liso', 0xf0f1f2);
  cuad([0, yt, -0.12], [W, yt, -0.12], [W, yt, 0.15], [0, yt, 0.15], 'liso', SOMBRA);
  caja(0, W, 6.55, 6.6, -0.14, 0.18, 'liso', 0xd2d4d6);
  for (const x of [1.9, 5.1, 8.3]) {
    pano('frente', x, x + 0.015, yt, 6.55, -0.125, 'liso', JUNTA);
  }

  // horizontal cladding joints
  for (const y of [3.1, 3.5]) {
    pano('frente', 0, w2[0], y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', w2[1], W, y, y + 0.02, -0.006, 'liso', JUNTA);
  }
  for (const y of [3.9, 4.3, 4.7, 5.1]) {
    pano('frente', 0, w1[0], y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', w1[1], w2[0], y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', w2[1], w3[0], y, y + 0.02, -0.006, 'liso', JUNTA);
  }

  // upper windows: wide central pane with narrow side lights
  const zv = 0.14;
  const o = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06 };
  for (const w of [w1, w3]) {
    ventana('frente', w[0], w[0] + 0.3, w[2], yt, zv, o);
    ventana('frente', w[0] + 0.3, w[1] - 0.3, w[2], yt, zv, o);
    ventana('frente', w[1] - 0.3, w[1], w[2], yt, zv, o);
  }
  const ym = 3.95;
  for (const r of [[w2[2], ym], [ym, yt]]) {
    ventana('frente', w2[0], w2[0] + 0.32, r[0], r[1], zv, o);
    ventana('frente', w2[0] + 0.32, w2[1] - 0.32, r[0], r[1], zv, o);
    ventana('frente', w2[1] - 0.32, w2[1], r[0], r[1], zv, o);
  }
  // sills
  caja(w1[0], w1[1], w1[2] - 0.06, w1[2], -0.05, 0.1, 'liso', MARCO);
  caja(w2[0], w2[1], w2[2] - 0.06, w2[2], -0.05, 0.1, 'liso', MARCO);

  // ---------- SM logo ----------
  function trazo(pts, x, y, s, g, p, col) {
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = x + pts[i][0] * s, ay = y + pts[i][1] * s;
      const bx = x + pts[i + 1][0] * s, by = y + pts[i + 1][1] * s;
      const dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy);
      const h = g * s / 2, nx = -dy / L * h, ny = dx / L * h;
      const ex = dx / L * h * 0.4, ey = dy / L * h * 0.4;
      cuad([ax + nx - ex, ay + ny - ey, p], [bx + nx + ex, by + ny + ey, p],
           [bx - nx + ex, by - ny + ey, p], [ax - nx - ex, ay - ny - ey, p], 'liso', col);
    }
  }
  function logo(x, y, s, p) {
    trazo([[46, 56], [20, 50], [11, 40], [40, 29], [44, 20], [25, 9], [2, 5]], x, y, s, 9, p, NARANJA);
    trazo([[34, 16], [43, 52], [56, 27], [69, 54], [78, 12]], x, y, s, 9, p - 0.006, AZUL);
    const cx = x + 42 * s, cy = y + 68 * s, r = 8.5 * s, k = r * 0.414;
    cuad([cx - k, cy + r, p], [cx + k, cy + r, p], [cx + r, cy + k, p], [cx - r, cy + k, p], 'liso', AZUL);
    cuad([cx - r, cy + k, p], [cx + r, cy + k, p], [cx + r, cy - k, p], [cx - r, cy - k, p], 'liso', AZUL);
    cuad([cx - r, cy - k, p], [cx + r, cy - k, p], [cx + k, cy - r, p], [cx - k, cy - r, p], 'liso', AZUL);
  }

  // projecting sign box
  const S0 = 6.6, SP = -0.35, PANEL = 0xe4e6ea;
  caja(S0, W, 2.75, 4.35, SP, 0, 'liso', PANEL);
  cuad([S0, 2.75, SP], [W, 2.75, SP], [W, 2.75, 0], [S0, 2.75, 0], 'liso', SOMBRA);
  logo(6.72, 2.9, 0.0165, SP - 0.015);
  aviso('frente', 8.08, 10.05, 3.42, 3.98, SP - 0.01, 'SERVIMMED', { fondo: PANEL, tinta: AZUL });
  aviso('frente', 9.05, 10.05, 2.98, 3.36, SP - 0.01, 'IPS-SA', { fondo: PANEL, tinta: NARANJA });
  // small logo on the central window
  logo(4.95, 4.35, 0.0055, 0.07);

  // ---------- Ground floor front details ----------
  // entrance passage door
  pano('frente', 0.6, 1.6, 0, 2.3, 2.88, 'liso', 0x77736f);
  ventana('frente', 0.72, 1.48, 0.1, 2.2, 2.87, { vidrio: OSC, marco: GRIS, ny: 2 });
  // reception window with counter
  ventana('frente', 2.1, 3.9, 1.15, 2.4, zg, { vidrio: OSC, marco: MARCO, nx: 3 });
  caja(2.0, 4.0, 1.0, 1.12, zg - 0.3, zg, 'liso', MARCO);
  caja(2.1, 3.9, 0, 1.0, zg - 0.2, zg, 'liso', SOMBRA);
  // central door
  ventana('frente', 5.2, 6.15, 0.02, 2.35, zg, { vidrio: OSC, marco: MARCO, nx: 2 });
  // small yellow notice
  pano('frente', 6.35, 6.65, 2.05, 2.35, zg - 0.02, 'liso', 0xd9a932);
  // white folding doors with narrow vertical lights
  caja(6.95, 9.75, 0, 2.45, zg - 0.06, zg, 'liso', 0xeeeeec);
  rejilla(7.0, 9.7, 0.35, 2.3, 8, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, zg - 0.075, 'vidrio', OSC);
  }, { margenX: 0.08, margenY: 0 });
  for (let i = 1; i < 4; i++) {
    const x = 7.0 + i * 0.675;
    pano('frente', x - 0.01, x + 0.01, 0, 2.45, zg - 0.08, 'liso', GRIS);
  }
  // plinth
  caja(4.05, 5.1, 0, 0.18, zg - 0.03, zg, 'liso', GRIS);
  caja(6.2, 6.9, 0, 0.18, zg - 0.03, zg, 'liso', GRIS);

  // ---------- Rear volumes, following the light wells ----------
  const H = 6.0, HP = 6.3, MB = 0xd6d6d3, RF = 0x9b9c99;
  caja(0, 4.9, 0, H, 7.6, 10.1, 'concreto', MB);
  caja(4.9, 6.8, 0, H, 7.6, 10.3, 'concreto', MB);
  caja(4.9, W, 0, H, 10.3, 13.5, 'concreto', MB);
  caja(0.1, W, 0, H, 13.5, 24.0, 'concreto', MB);

  // roof surfaces
  techo(0.15, W - 0.15, 0.18, 7.45, 6.22, 'concreto', RF);
  techo(0.12, 4.9, 7.6, 9.98, H + 0.02, 'concreto', RF);
  techo(4.9, 6.68, 7.6, 10.3, H + 0.02, 'concreto', RF);
  techo(4.9, W - 0.12, 10.42, 13.5, H + 0.02, 'concreto', RF);
  techo(0.22, W - 0.12, 13.62, 23.88, H + 0.02, 'concreto', RF);

  // front block parapets
  caja(0, 0.15, 6.2, 6.55, 0.15, 7.6, 'liso', BLANCO);
  caja(W - 0.15, W, 6.2, 6.55, 0.15, 7.6, 'liso', BLANCO);
  caja(0.15, W - 0.15, 6.2, 6.55, 7.45, 7.6, 'liso', BLANCO);
  // rear parapets
  caja(0, 0.12, H, HP, 7.6, 10.1, 'concreto', MB);
  caja(0.12, 4.9, H, HP, 9.98, 10.1, 'concreto', MB);
  caja(6.68, 6.8, H, HP, 7.6, 10.42, 'concreto', MB);
  caja(6.8, W, H, HP, 10.3, 10.42, 'concreto', MB);
  caja(4.9, 5.02, H, HP, 10.1, 13.62, 'concreto', MB);
  caja(0.1, 4.9, H, HP, 13.5, 13.62, 'concreto', MB);
  caja(0.1, 0.22, H, HP, 13.62, 24.0, 'concreto', MB);
  caja(W - 0.12, W, H, HP, 10.42, 24.0, 'concreto', MB);
  caja(0.22, W - 0.12, H, HP, 23.88, 24.0, 'concreto', MB);

  // light-well windows
  const b = { vidrio: VID, marco: MARCO, nx: 2 };
  for (const y of [1.0, 3.9]) {
    ventana('fondo', 0.8, 2.2, y, y + 1.3, 10.1, b);
    ventana('fondo', 2.9, 4.3, y, y + 1.3, 10.1, b);
    ventana('frente', 0.8, 2.2, y, y + 1.3, 13.5, b);
    ventana('frente', 2.9, 4.3, y, y + 1.3, 13.5, b);
    ventana('izq', 11.2, 12.6, y, y + 1.3, 4.9, b);
    ventana('fondo', 7.6, 9.3, y, y + 1.3, 7.6, b);
    ventana('frente', 7.6, 9.3, y, y + 1.3, 10.3, b);
    ventana('der', 8.3, 9.6, y, y + 1.3, 6.8, b);
  }

  // back facade
  rejilla(0.5, 9.7, 3.7, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.0, b);
  }, { margenX: 0.35, margenY: 0 });
  for (const x of [0.85, 5.45, 7.75]) {
    ventana('fondo', x, x + 1.6, 1.0, 2.4, 24.0, b);
  }
  ventana('fondo', 3.4, 4.4, 0.02, 2.3, 24.0, { vidrio: OSC, marco: GRIS });
  pano('fondo', 0.1, W, 2.8, 2.86, 24.01, 'liso', JUNTA);

  // ---------- Rooftop equipment ----------
  caja(6.3, 7.2, 6.2, 7.1, 4.6, 5.5, 'liso', 0x2c2f33);
  caja(7.6, 8.4, 6.2, 6.95, 4.7, 5.5, 'liso', 0x3a3d41);
  caja(2.0, 3.6, 6.2, 6.5, 3.6, 5.0, 'liso', MARCO);
  techo(2.1, 3.5, 3.7, 4.9, 6.52, 'vidrio', 0x8fa3ae);
  caja(3.8, 6.2, H, 6.4, 17.0, 19.4, 'liso', MARCO);
  techo(3.9, 6.1, 17.1, 19.3, 6.42, 'vidrio', 0x8fa3ae);
}
