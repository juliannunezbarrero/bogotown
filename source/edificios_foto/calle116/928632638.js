export const medidas = { ancho: 17.3, fondo: 33.2, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.3, ZF = 20, ZT = 33.2;
  const BL = 0xd6d5d1, BL2 = 0xc6c5c1, SOMBRA = 0x8f8f8c, PERS = 0xd3d1cd;
  const NEGRO = 0x1c1d20, GRIS = 0x77797b, ROJO = 0xc9202f, VERDE = 0x12553f;

  // ---------- main volumes ----------
  caja(0, W, 0, 6.35, 0.3, ZF, 'concreto', BL);
  caja(0, W, 0, 3.9, ZF, ZT, 'concreto', BL2);
  techo(0.2, W - 0.2, 0.3, ZF - 0.2, 6.37, 'concreto', 0x8b8a86);
  techo(0.2, W - 0.2, ZF, ZT - 0.2, 3.92, 'concreto', 0x85847f);

  // ---------- front wall, with real openings ----------
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, 0, 0.3, 'concreto', BL);
  muro(0, W, 5.8, 6.35);
  muro(0, 0.8, 3.95, 5.8);
  muro(2.8, W, 3.95, 5.8);
  muro(0, W, 3.4, 3.95);
  // left section (access to the offices)
  muro(0, 0.55, 2.7, 3.4);
  muro(2.5, 2.75, 2.7, 3.4);
  muro(0, 2.75, 2.4, 2.7);
  muro(0, 1.45, 0, 2.4);
  muro(2.45, 2.75, 0, 2.4);
  // shops
  muro(2.75, W, 2.9, 3.4);
  muro(2.75, 5.05, 0, 0.65);
  muro(5.05, 5.12, 0, 2.9);
  muro(7.2, 7.3, 0, 2.9);
  muro(9.5, 10, 0, 2.9);
  muro(10, 12.5, 2.45, 2.9);
  muro(12.5, 12.6, 0, 2.9);
  muro(15.1, 15.25, 0, 2.9);
  muro(15.25, 16.3, 0, 0.6);
  muro(15.25, 16.3, 2.55, 2.9);
  muro(16.3, W, 0, 2.9);

  // ---------- parapets and coping ----------
  caja(0, W, 6.35, 6.62, 0, 0.25, 'concreto', BL);
  caja(0, W, 6.62, 6.86, -0.14, 0.32, 'concreto', 0xdededa);
  caja(0, W, 6.2, 6.26, -0.05, 0, 'concreto', BL2);
  caja(0, 0.2, 6.35, 6.7, 0.25, ZF, 'concreto', BL2);
  caja(W - 0.2, W, 6.35, 6.7, 0.25, ZF, 'concreto', BL);
  caja(0.2, W - 0.2, 6.35, 6.7, ZF - 0.2, ZF, 'concreto', BL2);
  caja(0, 0.2, 6.7, 7.4, 1.4, 5.5, 'concreto', 0xa5a49e);
  caja(0, 0.2, 3.9, 4.3, ZF, ZT, 'concreto', BL2);
  caja(W - 0.2, W, 3.9, 4.3, ZF, ZT, 'concreto', BL2);
  caja(0.2, W - 0.2, 3.9, 4.3, ZT - 0.2, ZT, 'concreto', BL2);

  // ---------- upper left window (CIMCOL) ----------
  pano('frente', 0.8, 2.8, 3.95, 5.8, 0.28, 'liso', 0x9ba19f);
  ventana('frente', 0.8, 2.8, 3.95, 5.8, 0.24, {vidrio: 0xaeb8b6, marco: 0xa9aba9, grosor: 0.06});
  caja(1.06, 1.1, 4.0, 5.75, 0.17, 0.25, 'metal', 0xa9aba9);
  aviso('frente', 1.4, 2.7, 4.42, 4.68, 0.17, 'CIMCOL S.A.', {fondo: 0xaeb8b6, tinta: 0x5f8a50});
  aviso('frente', 1.5, 2.65, 4.26, 4.4, 0.17, 'www.cimcolsa.com', {fondo: 0xaeb8b6, tinta: 0x7b9b6c});
  [[1.82, 5.05], [1.96, 5.3], [2.1, 5.45], [2.24, 5.15]].forEach(t =>
    cuad([t[0], 4.75, 0.17], [t[0] + 0.09, 4.75, 0.17], [t[0] + 0.09, t[1], 0.17], [t[0], t[1] - 0.12, 0.17], 'liso', 0x86ad62));
  caja(0.72, 2.8, 3.89, 3.95, -0.06, 0.1, 'concreto', BL2);

  // ---------- transom, door, meters ----------
  ventana('frente', 0.55, 2.5, 2.7, 3.4, 0.2, {vidrio: 0x3e4a48, marco: 0x5a4a40, grosor: 0.05, nx: 4});
  for (let i = 1; i < 14; i++) {
    const x = 0.55 + i * 1.95 / 14;
    caja(x - 0.01, x + 0.01, 2.7, 3.4, 0.1, 0.13, 'metal', 0x5b5f5c);
  }
  caja(1.45, 2.45, 0, 0.08, -0.12, 0.3, 'concreto', 0x9c9a92);
  caja(1.45, 2.45, 0.08, 2.4, 0.2, 0.3, 'liso', 0x633522);
  for (let i = 1; i < 7; i++) {
    const x = 1.45 + i / 7;
    caja(x - 0.008, x + 0.008, 0.1, 2.33, 0.19, 0.2, 'liso', 0x43210f);
  }
  caja(1.45, 1.52, 0.08, 2.4, 0.05, 0.2, 'liso', 0x4f2a1b);
  caja(2.38, 2.45, 0.08, 2.4, 0.05, 0.2, 'liso', 0x4f2a1b);
  caja(1.52, 2.38, 2.33, 2.4, 0.05, 0.2, 'liso', 0x4f2a1b);
  caja(1.57, 1.62, 1.1, 1.25, 0.14, 0.2, 'metal', 0xb9a878);
  // meter cabinet behind bars
  caja(0.27, 1.0, 0.7, 2.05, -0.04, 0, 'metal', 0xa39c93);
  rejilla(0.31, 0.96, 0.95, 2.0, 3, 3, (a, b, c, d, i, j) => {
    if ((i + j) % 4 !== 3) pano('frente', a, b, c, d, -0.05, 'liso', j === 0 ? 0x7c4b3c : 0x3c3b3a);
  }, {margenX: 0.04, margenY: 0.07});
  for (let i = 0; i <= 5; i++) {
    const x = 0.28 + i * 0.14;
    caja(x - 0.01, x + 0.01, 0.7, 2.05, -0.075, -0.04, 'metal', 0x75736f);
  }
  caja(1.13, 1.33, 1.82, 1.95, -0.05, 0, 'metal', 0x37393b);
  caja(1.17, 1.3, 1.25, 1.72, -0.04, 0, 'metal', 0xb8bbbd);
  pano('frente', 1.19, 1.28, 1.5, 1.66, -0.05, 'liso', 0x45494c);
  aviso('frente', 1.17, 1.5, 2.45, 2.57, -0.015, '70-28', {fondo: 0x3f6c66, tinta: 0xffffff});
  caja(0.03, 0.42, 0.03, 0.52, -0.02, 0, 'ladrillo', 0x7d4436);

  // ---------- shutters ----------
  const persiana = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 0.24, 'liso', SOMBRA);
    caja(a, b, y0, y1, 0.25, 0.3, 'metal', PERS);
    const n = Math.round((y1 - y0) / 0.135), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a, b, y0 + i * h + 0.018, y0 + (i + 1) * h, 0.2, 0.25, 'liso', PERS);
    caja(a, a + 0.05, y0, y1, 0.13, 0.25, 'metal', BL2);
    caja(b - 0.05, b, y0, y1, 0.13, 0.25, 'metal', BL2);
    caja(a, b, y0, y0 + 0.08, 0.16, 0.25, 'metal', 0xb4b3af);
  };
  persiana(5.12, 7.2, 0, 2.9);
  persiana(7.3, 9.5, 0, 2.9);
  persiana(12.6, 15.1, 0, 2.9);
  // perforated shutter over the low wall
  pano('frente', 2.75, 5.05, 0.65, 2.9, 0.26, 'liso', 0x6b6d6d);
  for (let i = 0; i < 18; i++) {
    const y = 0.65 + i * 0.125;
    caja(2.75, 5.05, y, y + 0.068, 0.18, 0.27, 'liso', 0xe0dfdb);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 2.75 + i * 2.25 / 8;
    caja(x, x + 0.05, 0.65, 2.9, 0.16, 0.27, 'liso', 0xe0dfdb);
  }

  // ---------- emove entrance and shop window ----------
  ventana('frente', 10, 12.5, 0, 2.45, 0.24, {vidrio: 0x1d2529, marco: NEGRO, grosor: 0.08, nx: 3});
  caja(10.08, 12.42, 2.08, 2.14, 0.17, 0.25, 'metal', NEGRO);
  caja(11.6, 11.64, 0.9, 1.4, 0.12, 0.2, 'metal', 0xb0b3b5);
  aviso('frente', 11.72, 12.3, 1.62, 1.95, 0.165, 'HORARIO', {fondo: 0x20272a, tinta: 0xe8e8e8});
  pano('frente', 11.27, 11.56, 1.35, 1.75, 0.165, 'liso', 0xd9d9d6);
  pano('frente', 11.3, 11.53, 1.05, 1.28, 0.165, 'liso', 0x3d73b9);
  pano('frente', 10.5, 10.75, 1.45, 1.6, 0.165, 'liso', 0xe4e4e0);
  ventana('frente', 15.25, 16.3, 0.6, 2.55, 0.2, {vidrio: 0x7d8b89, marco: 0xe2e2de, grosor: 0.07});
  pano('frente', 15.75, 16.05, 0.75, 1.0, 0.12, 'liso', 0xc9b52c);
  caja(9.62, 9.88, 2.45, 2.7, -0.03, 0, 'liso', 0xe0b51e);

  // ---------- drawing helpers for the banners ----------
  const disco = (cx, cy, r, z, col, n = 16) => {
    const p = i => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n / 2; i++) cuad(p(i), p(i + 1), p(n - i - 1), p((n - i) % n), 'liso', col);
  };
  const barra = (x0, y0, x1, y1, g, z, col) => {
    const l = Math.hypot(x1 - x0, y1 - y0), u = -(y1 - y0) / l * g / 2, v = (x1 - x0) / l * g / 2;
    cuad([x0 + u, y0 + v, z], [x1 + u, y1 + v, z], [x1 - u, y1 - v, z], [x0 - u, y0 - v, z], 'liso', col);
  };
  const Z1 = -0.09, Z2 = -0.1, Z3 = -0.11;

  // ---------- white scooter banner ----------
  caja(2.82, 9.85, 3.86, 6.06, -0.08, 0, 'liso', 0xdfe2e4);
  pano('frente', 4.1, 8.8, 3.9, 3.98, Z1, 'liso', 0xc3c7ca);
  [[4.5, 4.45, 0.5], [8.24, 4.48, 0.52]].forEach(r => {
    disco(r[0], r[1], r[2], Z1, NEGRO);
    disco(r[0], r[1], r[2] * 0.66, Z2, 0x74787b);
    for (let k = 0; k < 3; k++) {
      const a = k * Math.PI / 3 + 0.3, c = Math.cos(a) * r[2] * 0.66, s = Math.sin(a) * r[2] * 0.66;
      barra(r[0] - c, r[1] - s, r[0] + c, r[1] + s, 0.08, Z3, NEGRO);
    }
    disco(r[0], r[1], 0.13, Z3, NEGRO, 8);
  });
  barra(4.05, 5.02, 4.75, 5.05, 0.13, Z2, NEGRO);
  barra(4.7, 5.05, 5.1, 4.62, 0.14, Z2, NEGRO);
  barra(4.02, 5.12, 4.12, 4.85, 0.08, Z2, NEGRO);
  barra(4.55, 4.47, 5.2, 4.55, 0.14, Z2, NEGRO);
  barra(5.0, 4.56, 7.45, 4.54, 0.27, Z2, NEGRO);
  barra(5.6, 4.54, 6.6, 4.52, 0.05, Z3, ROJO);
  barra(7.35, 4.56, 7.95, 5.3, 0.2, Z2, NEGRO);
  barra(8.02, 5.22, 7.5, 6.04, 0.17, Z2, NEGRO);
  barra(7.92, 5.3, 8.24, 4.48, 0.15, Z3, 0x2b2d30);
  barra(7.85, 5.08, 8.45, 5.02, 0.12, Z3, NEGRO);
  barra(7.93, 5.28, 8.05, 5.22, 0.14, Z3, 0xd8842b);
  barra(7.35, 5.98, 7.72, 6.0, 0.07, Z3, NEGRO);
  // QR speech bubble
  pano('frente', 3.12, 3.95, 5.18, 5.85, Z1, 'liso', 0xb9cf95);
  cuad([3.35, 5.18, Z1], [3.6, 5.18, Z1], [3.45, 5.02, Z1], [3.4, 5.02, Z1], 'liso', 0xb9cf95);
  aviso('frente', 3.16, 3.91, 5.71, 5.83, Z2, 'COTIZA TU SCOOTER', {fondo: 0xb9cf95, tinta: 0x2c3a24});
  rejilla(3.3, 3.77, 5.23, 5.69, 7, 7, (a, b, c, d, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 4 < 2 || ((i < 2 || i > 4) && j > 4)) pano('frente', a, b, c, d, Z2, 'liso', 0x2c3a24);
  });

  // ---------- photographic banner on the right ----------
  caja(9.85, 16.2, 3.86, 6.06, -0.08, 0, 'liso', 0x8a7660);
  pano('frente', 9.85, 16.2, 5.55, 6.06, Z1, 'liso', 0x5b4a40);
  pano('frente', 9.85, 16.2, 5.28, 5.55, Z1, 'liso', 0x74523f);
  pano('frente', 9.85, 16.2, 3.86, 4.15, Z1, 'liso', 0x9b8a72);
  disco(12.75, 4.62, 0.46, Z2, NEGRO);
  disco(12.75, 4.62, 0.2, Z3, 0x55585b, 10);
  cuad([12.45, 5.15, Z2], [13.35, 5.2, Z2], [15.3, 4.3, Z2], [14.1, 4.1, Z2], 'liso', 0x25282c);
  cuad([12.85, 5.0, Z3], [13.3, 5.03, Z3], [14.7, 4.42, Z3], [14.1, 4.32, Z3], 'liso', 0x4c5157);
  barra(12.5, 5.15, 12.75, 5.8, 0.12, Z3, NEGRO);
  barra(12.72, 5.8, 13.25, 5.75, 0.12, Z3, NEGRO);
  barra(13.25, 5.78, 13.45, 5.1, 0.12, Z3, NEGRO);
  disco(15.05, 5.2, 0.78, Z2, 0x17181b);
  barra(14.0, 6.03, 14.75, 4.5, 0.26, Z3, NEGRO);
  disco(15.1, 4.42, 0.38, Z3, NEGRO);
  disco(14.45, 4.2, 0.09, -0.12, 0xe9f1ff, 8);
  disco(15.4, 4.2, 0.09, -0.12, 0xe9f1ff, 8);

  // ---------- red sign ----------
  caja(2.68, 9.45, 2.93, 3.82, -0.12, 0, 'liso', ROJO);
  const S = -0.135;
  barra(2.92, 3.56, 3.12, 3.24, 0.08, S, 0xffffff);
  barra(3.12, 3.24, 3.36, 3.56, 0.08, S, 0xffffff);
  barra(2.92, 3.54, 3.36, 3.54, 0.07, S, 0xffffff);
  aviso('frente', 3.42, 4.2, 3.13, 3.67, S, 'niu', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 4.3, 5.7, 3.16, 3.64, S, 'BOGOTÁ', {fondo: ROJO, tinta: 0xf2c9cc});
  cuad([6.4, 3.62, S], [7.45, 3.62, S], [7.12, 3.08, S], [6.75, 3.08, S], 'liso', 0x25262a);
  barra(6.5, 3.7, 7.35, 3.7, 0.08, S, 0xe4e4e4);
  aviso('frente', 6.45, 7.4, 3.3, 3.58, -0.145, 'VSETT', {fondo: 0x25262a, tinta: 0xffffff});
  disco(7.82, 3.57, 0.2, S, 0xf2f2f2, 12);
  barra(7.78, 3.46, 7.88, 3.68, 0.06, -0.145, ROJO);
  aviso('frente', 8.1, 9.3, 3.46, 3.7, S, 'Segway-Ninebot', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.6, 9.3, 3.02, 3.32, S, 'DUALTRON', {fondo: ROJO, tinta: 0xffffff});

  // ---------- emove sign and small awning ----------
  const PL = 0xb9c1bf;
  caja(9.45, 16.3, 2.95, 3.85, -0.16, 0, 'liso', PL);
  aviso('frente', 10.4, 13.1, 3.28, 3.8, -0.175, 'emove', {fondo: PL, tinta: VERDE});
  aviso('frente', 11.05, 12.65, 3.03, 3.24, -0.175, "SCOOTER'S & BIKES", {fondo: PL, tinta: VERDE});
  inclinado(9.5, 16.3, 2.72, -0.65, 2.95, 0, 'metal', GRIS);
  cuad([9.5, 2.7, -0.65], [16.3, 2.7, -0.65], [16.3, 2.9, 0], [9.5, 2.9, 0], 'metal', 0x55585a);
  caja(9.5, 16.3, 2.66, 2.74, -0.68, -0.63, 'metal', 0x8d9193);
  [9.5, 12.52, 16.26].forEach(x =>
    cuad([x, 2.7, -0.65], [x, 2.95, 0], [x, 2.7, 0], [x, 2.68, -0.6], 'metal', GRIS));

  // ---------- fascia lamps and roof floodlights ----------
  [[6.1, 0x4c4a45], [9.65, 0xc9c8c2], [12.95, 0x34363a]].forEach(l => {
    caja(l[0] - 0.16, l[0] + 0.16, 6.38, 6.58, -0.22, 0, 'metal', l[1]);
    pano('frente', l[0] - 0.12, l[0] + 0.12, 6.41, 6.54, -0.23, 'vidrio', 0xb9bdb8);
  });
  [3.05, 7.25].forEach(x => {
    caja(x - 0.025, x + 0.025, 6.8, 7.52, -0.08, -0.03, 'metal', 0x6d6f70);
    caja(x - 0.24, x + 0.24, 7.5, 7.7, -0.35, 0, 'metal', 0x55585a);
    pano('frente', x - 0.19, x + 0.19, 7.53, 7.67, -0.36, 'vidrio', 0xc4c8c4);
  });
  // downpipe on the left edge
  caja(0, 0.07, 0, 6.6, -0.06, 0, 'metal', 0xa5a6a4);

  // ---------- roof ----------
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 4.5;
    caja(6.5, 10.5, 6.35, 6.6, z, z + 1.6, 'concreto', BL2);
    techo(6.6, 10.4, z + 0.1, z + 1.5, 6.62, 'vidrio', 0x7f9196);
  }
  caja(13.4, 14.8, 6.35, 7.2, 14, 15.2, 'metal', 0x9b9fa0);

  // ---------- back (inferred) ----------
  rejilla(0.6, W - 0.6, 4.6, 5.8, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, ZF, {vidrio: 0x5d6c70, marco: 0xb5b6b3, nx: 2}), {margenX: 0.6, margenY: 0});
  rejilla(0.6, W - 3.2, 1.1, 2.6, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, ZT - 0.07, {vidrio: 0x5d6c70, marco: 0xb5b6b3, nx: 2, saliente: 0.05}), {margenX: 0.6, margenY: 0});
  pano('fondo', 14.8, 15.8, 0, 2.2, ZT, 'metal', 0x6f7375);
}
