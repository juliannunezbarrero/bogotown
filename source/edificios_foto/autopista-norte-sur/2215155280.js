export const medidas = { ancho: 15.1, fondo: 41.9, alto: 10.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.1, ZB = 11.2, ZF = 41.2;
  const LAD = 0xa86c4e, VINO = 0x8a4448, CONC = 0xa39c90, REVOQUE = 0xb9b4aa;
  const AZUL = 0x22406f, AZULOSC = 0x1b2a45, ROJO = 0xc01f30, BLANCO = 0xe9e9e6;
  const TEJA = 0x8b8c88, VID = 0x5f7078, OSC = 0x24221f;
  const Y1 = 4.1, YT = 7.4, YP = 8.6;
  const ry = z => 10.5 - (z + 0.6) * 1.6 / 12;

  // filled ellipse and ring on the front plane
  const disco = (cx, cy, rx, ry2, z, color, n = 24) => {
    const p = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry2 * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
  };
  const arco = (cx, cy, rx, ry2, g, t0, t1, z, color, n = 16) => {
    const p = (i, d) => {
      const t = t0 + (t1 - t0) * i / n;
      return [cx + (rx - d) * Math.cos(t), cy + (ry2 - d) * Math.sin(t), z];
    };
    for (let i = 0; i < n; i++) cuad(p(i, 0), p(i + 1, 0), p(i + 1, g), p(i, g), 'liso', color);
  };

  // ---------- GROUND FLOOR MASSING ----------
  caja(0, 0.3, 0, Y1, 0.1, ZB, 'concreto', CONC);
  caja(14.75, W, 0, Y1, 0.1, ZB, 'concreto', CONC);
  caja(5.2, 14.75, 0, Y1, 0.6, ZB, 'concreto', 0x55565a);
  caja(0.3, 5.2, 0, Y1, 5, ZB, 'concreto', 0x3a3733);
  caja(0.3, 5.2, 0, 0.04, 0.1, 5, 'concreto', 0x8a857c);
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, 5], [0, Y1, 5], 'concreto', 0x5a5650);

  // ---------- UPPER FLOOR ----------
  caja(0.04, W - 0.04, Y1, YT, 0, 1.2, 'ladrillo', LAD);
  caja(0, W, Y1, YT, 1.2, ZB, 'concreto', REVOQUE);
  caja(0, W, Y1, 4.6, -0.06, 1.2, 'liso', VINO);
  caja(0, W, 7.0, 7.42, -0.06, 1.2, 'liso', VINO);
  // terrace parapet
  caja(0.04, W - 0.04, YT, YP, 0, 0.22, 'ladrillo', LAD);
  caja(0, W, YP - 0.07, YP + 0.03, -0.04, 0.26, 'concreto', 0xa58f7e);
  caja(0.04, 0.24, YT, YP, 0.22, ZB, 'ladrillo', LAD);
  caja(W - 0.24, W - 0.04, YT, YP, 0.22, ZB, 'ladrillo', LAD);
  caja(0.04, W - 0.04, YT, ry(ZB) - 0.02, ZB - 0.2, ZB, 'concreto', REVOQUE);
  techo(0.24, W - 0.24, 0.22, ZB - 0.2, YT + 0.03, 'concreto', 0x8d8880);
  // side walls that follow the slope of the roof
  for (const x of [0.04, 0.24])
    cuad([x, YP, 2], [x, YP, ZB], [x, ry(ZB), ZB], [x, ry(2), 2], 'ladrillo', LAD);
  cuad([0.04, YP, 2], [0.24, YP, 2], [0.24, ry(2), 2], [0.04, ry(2), 2], 'ladrillo', LAD);
  for (const x of [W - 0.24, W - 0.04])
    cuad([x, YP, 2.6], [x, YP, ZB], [x, ry(ZB), ZB], [x, ry(2.6), 2.6], 'concreto', REVOQUE);
  cuad([W - 0.24, YP, 2.6], [W - 0.04, YP, 2.6], [W - 0.04, ry(2.6), 2.6], [W - 0.24, ry(2.6), 2.6], 'concreto', REVOQUE);

  // ---------- TERRACE METAL ROOF ----------
  const zr0 = -0.6, zr1 = 11.4;
  cuad([0, ry(zr0), zr0], [W, ry(zr0), zr0], [W, ry(zr1), zr1], [0, ry(zr1), zr1], 'metal', TEJA);
  const nr = 38, pr = W / nr;
  for (let i = 0; i < nr; i++) {
    const a = i * pr + 0.1, b = a + 0.18, m = (a + b) / 2;
    const r = 0.055;
    cuad([a, ry(zr0), zr0], [m, ry(zr0) + r, zr0], [m, ry(zr1) + r, zr1], [a, ry(zr1), zr1], 'metal', TEJA);
    cuad([m, ry(zr0) + r, zr0], [b, ry(zr0), zr0], [b, ry(zr1), zr1], [m, ry(zr1) + r, zr1], 'metal', 0x7b7c79);
  }
  caja(0, W, ry(zr0) - 0.1, ry(zr0), zr0, zr0 + 0.05, 'metal', 0x777875);
  // purlins
  for (const z of [0.1, 2.2, 4.4, 6.6, 8.8])
    caja(0.05, W - 0.05, ry(z) - 0.16, ry(z + 0.08), z, z + 0.08, 'metal', 0x6a6b69);
  // posts and rafters
  for (const x of [0.12, 5.15, 10.1, W - 0.24]) {
    caja(x, x + 0.13, YP, ry(0.2), 0.06, 0.19, 'metal', 0xe2e3e2);
    for (const d of [0, 0.1])
      cuad([x + d, ry(zr0) - 0.14, zr0 + 0.05], [x + d, ry(ZB) - 0.14, ZB], [x + d, ry(ZB), ZB], [x + d, ry(zr0), zr0 + 0.05], 'metal', 0x70716f);
  }
  caja(0.1, 0.24, YP, ry(1.9), 1.7, 1.84, 'metal', 0xe2e3e2);
  caja(W - 0.24, W - 0.1, YP, ry(2.4), 2.2, 2.34, 'metal', 0xe2e3e2);
  for (const x of [5.2, 10.15])
    caja(x, x + 0.12, YT, ry(6.72), 6.6, 6.72, 'metal', 0xd0d1d0);

  // ---------- SECOND FLOOR WINDOW BAND ----------
  const v0 = 5.55, v1 = 6.95;
  const mv = { vidrio: VID, marco: 0xdededb, grosor: 0.06 };
  caja(0.55, 14.95, v0 - 0.07, v0, -0.08, 0, 'liso', 0xd6d3cc);
  ventana('frente', 0.6, 1.4, v0, v1, 0, mv);
  ventana('frente', 1.4, 5.2, v0, v1, 0, { ...mv, nx: 2 });
  ventana('frente', 5.2, 6.0, v0, v1, 0, mv);
  ventana('frente', 11.2, 11.65, v0, v1, 0, mv);
  ventana('frente', 11.65, 13.05, v0, v1, 0, mv);
  ventana('frente', 13.05, 14.4, v0, v1, 0, mv);
  // louvre
  caja(14.4, 14.95, v0, v1, -0.04, 0, 'metal', 0x77797a);
  for (let i = 0; i < 11; i++)
    caja(14.43, 14.92, v0 + 0.04 + i * 0.123, v0 + 0.11 + i * 0.123, -0.08, -0.04, 'metal', 0xd9dad8);

  // church sign
  const CEL = 0x1f7fc4;
  caja(6.0, 11.2, v0, v1, -0.08, 0, 'liso', CEL);
  aviso('frente', 8.2, 10.7, 6.2, 6.72, -0.09, 'Iglesia Red IN', { fondo: CEL, tinta: 0xffffff });
  aviso('frente', 8.2, 10.4, 5.8, 6.16, -0.09, 'Cruzada Cristiana', { fondo: CEL, tinta: 0xffffff });
  const TAU = Math.PI * 2;
  arco(7.45, 6.26, 0.58, 0.58, 0.06, 0, TAU, -0.095, 0xffffff, 24);
  disco(7.45, 6.26, 0.46, 0.46, -0.092, 0xe8f2fa, 20);
  arco(7.45, 6.36, 0.34, 0.34, 0.07, Math.PI, TAU, -0.098, CEL, 10);
  arco(7.45, 6.2, 0.36, 0.3, 0.06, Math.PI, TAU, -0.098, CEL, 10);
  disco(7.45, 6.45, 0.1, 0.1, -0.098, CEL, 10);

  // ---------- RED COVAL SIGN ----------
  caja(1.3, 14.8, Y1, 5.45, -0.35, 0, 'liso', ROJO);
  caja(1.24, 1.3, Y1 - 0.02, 5.47, -0.36, 0, 'metal', 0xdcdcda);
  caja(14.8, 14.86, Y1 - 0.02, 5.47, -0.36, 0, 'metal', 0xdcdcda);
  caja(1.3, 14.8, 5.45, 5.48, -0.36, 0, 'metal', 0xc9c4c0);
  cuad([1.24, Y1 - 0.02, -0.35], [14.86, Y1 - 0.02, -0.35], [14.86, Y1 - 0.02, 0], [1.24, Y1 - 0.02, 0], 'metal', 0x6b6664);
  disco(9.05, 4.78, 1.55, 0.63, -0.36, 0xf4f3f0, 32);
  aviso('frente', 8.05, 10.3, 4.56, 5.02, -0.37, 'COVAL', { fondo: 0xf4f3f0, tinta: 0xb81d2e });
  arco(8.35, 4.78, 0.55, 0.42, 0.055, Math.PI * 0.35, Math.PI * 1.75, -0.38, 0xb81d2e, 18);

  // floodlight and camera
  caja(0.62, 0.68, 4.75, 5.05, -0.2, 0, 'metal', 0xd0d0ce);
  caja(0.5, 0.8, 5.0, 5.14, -0.32, -0.12, 'metal', 0xe4e4e2);
  caja(1.45, 1.65, 6.96, 7.08, -0.3, -0.06, 'metal', 0xe4e4e2);

  // ---------- COLUMNS ----------
  const cols = [[5.2, 5.72], [8.0, 8.3], [10.35, 10.65]];
  for (const [a, b] of cols) caja(a, b, 0, Y1, 0.12, 0.62, 'concreto', CONC);
  caja(5.72, 5.78, 0, Y1, 0.45, 0.62, 'metal', AZUL);

  // ---------- LARGE WAREHOUSE ENTRANCE ----------
  caja(0.3, 0.46, 0, Y1, 0.3, 0.6, 'metal', AZUL);
  caja(5.06, 5.2, 0, Y1, 0.3, 0.6, 'metal', AZUL);
  caja(0.3, 5.2, 3.58, Y1, 0.25, 0.65, 'metal', AZULOSC);
  for (let i = 0; i < 4; i++)
    caja(0.46, 5.06, 3.62 + i * 0.12, 3.68 + i * 0.12, 0.22, 0.25, 'metal', AZUL);
  pano('frente', 0.3, 5.2, 0.04, Y1, 4.98, 'liso', OSC);
  pano('der', 0.65, 5, 0.04, Y1, 0.31, 'liso', 0x4a4038);
  pano('izq', 0.65, 5, 0.04, Y1, 5.19, 'liso', 0x6b2a2a);
  caja(3.0, 3.3, 0, Y1, 2.4, 2.7, 'concreto', 0x8b857a);
  caja(3.3, 5.19, 0, Y1, 3.2, 5, 'liso', 0x6d1f25);
  aviso('frente', 3.45, 5.1, 2.35, 2.8, 3.18, 'Eternit', { fondo: 0xb3202c, tinta: 0xffffff });
  ventana('frente', 3.4, 5.12, 0.1, 2.2, 3.2, { vidrio: 0x6a7376, marco: 0xd8d8d5, nx: 3, ny: 3, grosor: 0.05 });
  caja(0.31, 1.0, 0, 3.0, 2.6, 5, 'liso', 0x5d4631);
  for (let i = 0; i < 3; i++)
    caja(0.31, 1.05, 0.8 + i * 0.85, 0.9 + i * 0.85, 2.5, 5, 'metal', 0xa8542a);

  // ---------- THREE SHOP WINDOWS ----------
  const vitrina = (a, b, t1, c1, t2, c2, tinta2) => {
    caja(a, b, 3.8, Y1, 0.45, 0.6, 'metal', AZULOSC);
    caja(a, b, 0, 0.1, 0.45, 0.6, 'concreto', 0x8d887f);
    ventana('frente', a, b, 0.1, 3.8, 0.6, { vidrio: 0x4c5b62, marco: AZUL, grosor: 0.07, nx: 2 });
    caja(a + 0.05, b - 0.05, 2.95, 3.76, 0.5, 0.6, 'liso', c1);
    caja(a + 0.05, b - 0.05, 2.1, 2.9, 0.5, 0.6, 'liso', c2);
    aviso('frente', a + 0.62, b - 0.1, 3.38, 3.62, 0.49, t1[0], { fondo: c1, tinta: 0xffffff });
    aviso('frente', a + 0.62, b - 0.1, 3.1, 3.34, 0.49, t1[1], { fondo: c1, tinta: 0xffffff });
    if (t2.length === 1) {
      aviso('frente', a + 0.62, b - 0.1, 2.36, 2.64, 0.49, t2[0], { fondo: c2, tinta: tinta2 });
    } else {
      aviso('frente', a + 0.3, b - 0.1, 2.52, 2.82, 0.49, t2[0], { fondo: c2, tinta: tinta2 });
      aviso('frente', a + 0.3, b - 0.1, 2.18, 2.46, 0.49, t2[1], { fondo: c2, tinta: tinta2 });
    }
    arco(a + 0.34, 3.36, 0.21, 0.21, 0.035, 0, TAU, 0.485, 0xffffff, 14);
    // white rail behind the glass, seen as a horizontal bar
    caja(a + 0.07, b - 0.07, 0.86, 0.91, 0.52, 0.6, 'metal', 0xd5d8d8);
  };
  vitrina(5.78, 8.0, ['REDES E', 'INFRAESTRUCTURA'], 0xc9683a, ['ACABADOS'], 0x1f5fae, 0xffffff);
  arco(6.12, 2.5, 0.21, 0.21, 0.035, 0, TAU, 0.485, 0xffffff, 14);
  vitrina(8.3, 10.35, ['HERRAMIENTAS,', 'ALAMBRES Y OTROS'], 0x5b3a86, ['IMPERMEABILIZANTES,', 'ADHESIVOS Y PINTURAS'], 0xd9b02c, 0xffffff);
  vitrina(10.65, 12.28, ['ELEMENTOS DE', 'CONSTRUCCION'], 0xb02a35, ['PBX 9100', 'mitiendacoval.com'], 0xb9bec2, 0x2b3a55);
  // white panel at the right half of the third window
  caja(11.5, 12.2, 0.12, 2.05, 0.53, 0.6, 'liso', 0xdfe3e3);
  // small stickers on the columns
  pano('frente', 5.3, 5.62, 2.95, 3.15, 0.11, 'liso', 0xe6e6e6);
  pano('frente', 8.06, 8.24, 2.7, 3.0, 0.11, 'liso', 0xc8452f);

  // ---------- DOORS ON THE RIGHT ----------
  caja(12.28, 14.75, 0, Y1, 0.45, 0.6, 'metal', AZULOSC);
  // lattice transom
  const reja = (a, b, y0, y1, color) => {
    pano('frente', a, b, y0, y1, 0.44, 'vidrio', 0x3a444a);
    const n = 4, h = (y1 - y0) / 3, w = (b - a) / n, g = 0.03;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const x0 = a + i * w, x1 = x0 + w, q0 = y0 + j * h, q1 = q0 + h;
      cuad([x0, q0, 0.43], [x0 + g, q0, 0.43], [x1, q1, 0.43], [x1 - g, q1, 0.43], 'metal', color);
      cuad([x1 - g, q0, 0.43], [x1, q0, 0.43], [x0 + g, q1, 0.43], [x0, q1, 0.43], 'metal', color);
    }
  };
  const puerta = (a, b, y1, color, linea) => {
    caja(a, b, 0.05, y1, 0.39, 0.45, 'metal', color);
    for (let i = 1; i < 5; i++) {
      const x = a + (b - a) * i / 5;
      pano('frente', x - 0.012, x + 0.012, 0.1, y1 - 0.05, 0.38, 'metal', linea);
    }
    for (const y of [0.95, 1.7])
      caja(a, b, y, y + 0.05, 0.36, 0.39, 'metal', color);
    caja(b - 0.14, b - 0.08, 1.1, 1.3, 0.34, 0.39, 'metal', 0x9a9a96);
  };
  // blue door
  puerta(12.36, 13.15, 2.3, 0x24529a, 0x17386e);
  reja(12.36, 13.15, 2.35, 3.8, 0x4a6fa8);
  caja(12.42, 12.72, 2.75, 3.2, 0.38, 0.45, 'liso', 0xe3d36a);
  // white door of the church
  puerta(13.38, 14.28, 2.3, 0xdcdedd, 0xa9adad);
  reja(13.38, 14.28, 2.35, 3.1, 0xe2e4e3);
  caja(13.38, 14.28, 3.14, 3.88, 0.38, 0.45, 'liso', BLANCO);
  disco(13.83, 3.6, 0.2, 0.2, 0.37, 0x2a6fb2, 16);
  arco(13.83, 3.63, 0.13, 0.13, 0.035, Math.PI, TAU, 0.36, 0xffffff, 8);
  aviso('frente', 13.44, 14.22, 3.18, 3.36, 0.37, 'Iglesia Red IN', { fondo: BLANCO, tinta: 0x2a5f98 });

  // ---------- REAR WAREHOUSE (inferred) ----------
  const E = 6.3, R = 7.35, M = W / 2;
  caja(0, W, 0, E, ZB, ZF, 'ladrillo', 0x9c6a50);
  cuad([0, E, ZB], [M, R, ZB], [M, R, ZF], [0, E, ZF], 'metal', 0x92948f);
  cuad([M, R, ZB], [W, E, ZB], [W, E, ZF], [M, R, ZF], 'metal', 0x92948f);
  cuad([M, R, ZF], [0, E, ZF], [M, E, ZF], [W, E, ZF], 'ladrillo', 0x9c6a50);
  caja(M - 0.15, M + 0.15, R - 0.06, R + 0.04, ZB, ZF, 'metal', 0x7d7f7b);
  // translucent roof sheets
  const yt = x => E + (R - E) * (1 - Math.abs(x - M) / M) + 0.025;
  for (let i = 0; i < 5; i++) {
    const z = 14 + i * 5.4;
    for (const [a, b] of [[1.6, 6.2], [8.9, 13.5]])
      cuad([a, yt(a), z], [b, yt(b), z], [b, yt(b), z + 0.9], [a, yt(a), z + 0.9], 'liso', 0xc9d2cf);
  }
  // back facade
  rejilla(0.8, W - 0.8, 4.3, 5.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: VID, marco: 0xc9c9c5, nx: 3 });
  }, { margenX: 0.3, margenY: 0.05 });
  caja(5.4, 9.7, 0, 3.6, ZF, ZF + 0.08, 'metal', 0x5e6c80);
  for (let i = 1; i < 12; i++)
    pano('fondo', 5.4, 9.7, i * 0.3, i * 0.3 + 0.03, ZF + 0.09, 'metal', 0x46525f);
  caja(0, W, E - 0.12, E, ZF, ZF + 0.1, 'concreto', CONC);
}
