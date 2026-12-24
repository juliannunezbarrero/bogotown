export const medidas = { ancho: 10.2, fondo: 27.1, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 27.1;
  const ROJO = 0x8f2a26, ROJO_OSC = 0x6f1d1b, ROJO_CLARO = 0xa23a33;
  const CREMA = 0xcdb78c, NEGRO = 0x29282b, POSTE = 0x1b1a1c;
  const LILA = 0x9a80bd, LILA_OSC = 0x5d4680;
  const MURO = 0xa8a196, CUBIERTA = 0x85827c;

  // ---- Main volume ----
  caja(0, W, 0, 5.8, 0.3, D, 'concreto', MURO);

  // Low gabled roof hidden behind the parapet
  const zm = 13.7, yr = 6.6;
  inclinado(0, W, 5.82, 0.3, yr, zm, 'metal', CUBIERTA);
  inclinado(0, W, 5.82, D, yr, zm, 'metal', CUBIERTA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.78, 0.3], [x, 5.78, D], [x, yr, zm], [x, yr, zm], 'concreto', MURO);
  }
  // Translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const x = 1.7 + i * 2.9;
    cuad([x, 5.99, 3], [x + 0.9, 5.99, 3], [x + 0.9, 6.45, 11], [x, 6.45, 11], 'liso', 0xb9bdb8);
    cuad([x, 5.99, 24.2], [x + 0.9, 5.99, 24.2], [x + 0.9, 6.45, 16.3], [x, 6.45, 16.3], 'liso', 0xb9bdb8);
  }

  // ---- Red corrugated sloping fascia ----
  const yb = 4.9, yt = 7.0, zb = -0.7, zt = -0.05;
  caja(0, W, yb, yt, 0, 0.3, 'liso', ROJO_OSC);
  inclinado(0, W, yb, zb, yt, zt, 'metal', ROJO);
  cuad([0, yb, zb], [W, yb, zb], [W, yb, 0.3], [0, yb, 0.3], 'liso', 0x3a2523);
  for (const x of [0, W]) {
    cuad([x, yb, zb], [x, yb, 0.3], [x, yt, 0.3], [x, yt, zt], 'metal', ROJO_OSC);
  }
  const nR = 51, paso = W / nR;
  for (let i = 0; i < nR; i++) {
    const x = i * paso;
    cuad([x + 0.03, yb, zb - 0.015], [x + 0.09, yb, zb - 0.015],
         [x + 0.09, yt, zt - 0.015], [x + 0.03, yt, zt - 0.015], 'metal', ROJO_OSC);
    cuad([x + 0.11, yb, zb - 0.02], [x + 0.14, yb, zb - 0.02],
         [x + 0.14, yt, zt - 0.02], [x + 0.11, yt, zt - 0.02], 'metal', ROJO_CLARO);
  }
  caja(0, W, yt - 0.05, yt + 0.05, -0.1, 0.3, 'metal', ROJO_OSC);
  caja(0, W, yb - 0.06, yb + 0.05, -0.74, -0.64, 'metal', ROJO_OSC);

  // ---- Cream end pillars, base and lintel ----
  caja(0, 0.55, 0, yb, -0.05, 0.32, 'liso', CREMA);
  caja(W - 0.55, W, 0, yb, -0.05, 0.32, 'liso', CREMA);
  caja(0, 0.57, 0, 0.5, -0.07, 0.32, 'concreto', 0x77706a);
  caja(W - 0.57, W, 0, 0.5, -0.07, 0.32, 'concreto', 0x77706a);
  caja(0.55, W - 0.55, 4.72, yb, 0.08, 0.32, 'metal', POSTE);
  caja(0.55, W - 0.55, 0, 0.1, 0.1, 0.32, 'concreto', 0x6b6762);

  // ---- Four bays: dark metal doors below, dark glazing above ----
  const X0 = 0.55, B = (W - 1.1) / 4, yMid = 2.55;
  for (let i = 0; i <= 4; i++) {
    const x = Math.min(Math.max(X0 + i * B, X0 + 0.07), W - 0.62);
    caja(x - 0.07, x + 0.07, 0, 4.75, 0.08, 0.32, 'metal', POSTE);
  }
  caja(X0, W - X0, yMid - 0.08, yMid + 0.08, 0.14, 0.32, 'metal', POSTE);

  const colorPuerta = [0x2b2d31, 0xb9ada0, 0x2c2a28, 0x35302f];
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * B + 0.08, b = X0 + (i + 1) * B - 0.08, m = (a + b) / 2;
    ventana('frente', a, b, yMid + 0.08, 4.72, 0.3,
      {vidrio: 0x2b2c33, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    caja(a, b, 0.1, yMid - 0.08, 0.24, 0.31, 'metal', colorPuerta[i]);
    caja(m - 0.025, m + 0.025, 0.1, yMid - 0.08, 0.2, 0.25, 'metal', POSTE);
    if (i !== 1) {
      for (let k = 1; k < 8; k++) {
        const y = 0.1 + k * 0.29;
        pano('frente', a, b, y, y + 0.025, 0.235, 'metal', 0x1f1f21);
      }
    }
    caja(m + 0.07, m + 0.11, 1.0, 1.25, 0.18, 0.25, 'metal', 0x8b8b88);
  }

  // ---- Graffiti ----
  const trazo = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z],
         [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  // Big lilac letters: U, K, A (dark outline behind)
  const letra = (lista, ox) => {
    for (const s of lista) trazo(ox + s[0], s[1], ox + s[2], s[3], s[4] + 0.1, 0.215, LILA_OSC);
    for (const s of lista) trazo(ox + s[0], s[1], ox + s[2], s[3], s[4], 0.2, LILA);
  };
  letra([
    [0.5, 4.6, 0.5, 3.0, 0.55],
    [0.35, 2.98, 1.75, 2.98, 0.5],
    [1.6, 4.6, 1.6, 3.0, 0.48],
    [0.2, 4.45, 0.85, 4.45, 0.3]
  ], X0);
  letra([
    [0.5, 4.6, 0.5, 2.75, 0.5],
    [0.65, 3.55, 1.75, 4.5, 0.42],
    [0.75, 3.75, 1.8, 2.85, 0.45]
  ], X0 + B);
  letra([
    [1.1, 4.55, 0.45, 2.78, 0.48],
    [1.15, 4.55, 1.8, 2.78, 0.48],
    [0.7, 3.3, 1.55, 3.3, 0.28]
  ], X0 + 2 * B);

  // Bay 4 top: outlined lilac lettering in two rows
  const o4 = X0 + 3 * B;
  const L2 = 0xa99bc0;
  for (let k = 0; k < 4; k++) {
    const x = o4 + 0.28 + k * 0.46;
    trazo(x, 3.85, x, 4.5, 0.08, 0.2, L2);
    trazo(x, 4.46, x + 0.32, 4.46, 0.08, 0.2, L2);
    trazo(x + 0.3, 4.46, x + (k % 2 ? 0.3 : 0.08), 3.88, 0.08, 0.2, L2);
  }
  trazo(o4 + 0.3, 2.8, o4 + 0.3, 3.65, 0.13, 0.2, L2);
  trazo(o4 + 0.36, 3.2, o4 + 0.7, 3.62, 0.12, 0.2, L2);
  trazo(o4 + 0.36, 3.25, o4 + 0.72, 2.82, 0.12, 0.2, L2);
  rombo(o4 + 1.05, 3.22, 0.27, 0.42, 0.2, L2);
  rombo(o4 + 1.05, 3.22, 0.13, 0.22, 0.19, NEGRO);
  trazo(o4 + 1.42, 2.82, o4 + 1.42, 3.62, 0.12, 0.2, L2);
  trazo(o4 + 1.98, 3.58, o4 + 1.64, 3.36, 0.11, 0.2, L2);
  trazo(o4 + 1.64, 3.36, o4 + 1.98, 3.08, 0.11, 0.2, L2);
  trazo(o4 + 1.98, 3.08, o4 + 1.64, 2.84, 0.11, 0.2, L2);

  function rombo(cx, cy, rx, ry, z, c) {
    cuad([cx - rx, cy, z], [cx, cy - ry, z], [cx + rx, cy, z], [cx, cy + ry, z], 'liso', c);
  }

  // Bay 1 bottom: pale cyan spiky tag
  const CIAN = 0x7fb6bd;
  const c1x = X0 + 1.12, c1y = 1.3;
  for (let k = 0; k < 14; k++) {
    const t = k * Math.PI * 2 / 14, r = k % 2 ? 0.88 : 0.6;
    trazo(c1x + Math.cos(t) * 0.12, c1y + Math.sin(t) * 0.12,
          c1x + Math.cos(t + 0.25) * r, c1y + Math.sin(t + 0.25) * r,
          0.08, 0.185, k % 3 ? CIAN : 0xb7d3d3);
  }
  rombo(c1x, c1y, 0.38, 0.3, 0.18, 0x5d98a4);

  // Bay 2 bottom: pale door with diamond pattern
  rejilla(X0 + B + 0.12, X0 + 2 * B - 0.12, 0.18, 2.4, 4, 4, (a0, a1, y0, y1, i, j) => {
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2, rx = (a1 - a0) * 0.46, ry = (y1 - y0) * 0.46;
    rombo(cx, cy, rx, ry, 0.19, (i + j) % 2 ? 0x8a5a50 : 0x6e625c);
    rombo(cx, cy, rx * 0.72, ry * 0.72, 0.18, 0xd8cec0);
    rombo(cx, cy, rx * 0.3, ry * 0.3, 0.17, 0x7b4f48);
  }, {margenX: 0, margenY: 0});

  // Bay 3 bottom: yellow monster face
  const c3 = X0 + 2.5 * B;
  const AM = 0xb5a43c;
  pano('frente', c3 - 0.62, c3 + 0.62, 0.75, 1.75, 0.19, 'liso', AM);
  for (let k = 0; k < 5; k++) {
    const x = c3 - 0.5 + k * 0.25;
    trazo(x, 1.7, x + (k - 2) * 0.09, 2.2, 0.13, 0.188, k % 2 ? AM : 0x6f7d3a);
  }
  for (const s of [-1, 1]) {
    rombo(c3 + s * 0.29, 1.45, 0.24, 0.22, 0.18, 0xe4dfcf);
    rombo(c3 + s * 0.29, 1.45, 0.09, 0.1, 0.17, 0x151515);
    trazo(c3 + s * 0.6, 1.2, c3 + s * 0.92, 0.7, 0.13, 0.188, 0x7a6c2d);
  }
  pano('frente', c3 - 0.45, c3 + 0.45, 0.88, 1.13, 0.18, 'liso', 0x3a1f22);
  for (let k = 0; k < 5; k++) {
    pano('frente', c3 - 0.4 + k * 0.17, c3 - 0.29 + k * 0.17, 0.98, 1.13, 0.17, 'liso', 0xe4dfcf);
  }

  // Bay 4 bottom: orange bubble letters with cyan figure below
  const NAR = 0xd9825a;
  pano('frente', o4 + 0.15, o4 + 2.12, 1.38, 2.32, 0.19, 'liso', 0x7a3428);
  for (let k = 0; k < 5; k++) {
    const x = o4 + 0.2 + k * 0.385;
    pano('frente', x, x + 0.33, 1.45 + (k % 2) * 0.05, 2.2 + (k % 2) * 0.07, 0.18, 'liso', NAR);
    pano('frente', x + 0.12, x + 0.2, 1.68, 1.98, 0.17, 'liso', 0xf0d2bc);
  }
  rombo(o4 + 1.0, 0.8, 0.45, 0.5, 0.18, 0x6fb0b0);
  rombo(o4 + 1.0, 0.86, 0.2, 0.22, 0.17, 0xd9e2dc);
  rombo(o4 + 1.65, 0.75, 0.3, 0.42, 0.18, NAR);
  trazo(o4 + 0.3, 0.4, o4 + 0.6, 1.2, 0.12, 0.18, 0xcfc8bd);

  // ---- Blank party walls with concrete frame ----
  for (let i = 0; i < 6; i++) {
    const z = 0.4 + i * 5.24;
    pano('izq', z, z + 0.35, 0, 5.75, 0, 'concreto', 0x928c82);
    pano('der', z, z + 0.35, 0, 5.75, W, 'concreto', 0x928c82);
  }

  // ---- Back facade ----
  const zf = D - 0.12;
  rejilla(0.6, W - 0.6, 3.5, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, zf + 0.02,
      {vidrio: 0x4a555c, marco: 0x4a4a4a, nx: 3, ny: 1, saliente: 0.08});
    pano('fondo', a0 + 0.2, a1 - 0.2, y0, y1, D, 'vidrio', 0x4a555c);
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.0, 2.0, 0, 2.2, D, 'metal', 0x4c4a48);
  pano('fondo', 5.6, 8.8, 0, 2.8, D, 'metal', 0x77756f);
}
