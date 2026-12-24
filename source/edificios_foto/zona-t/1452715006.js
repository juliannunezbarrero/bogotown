export const medidas = { ancho: 10, fondo: 14, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa9a59b, CON2 = 0x8f8b82, LAD = 0x8a5a45, LAD2 = 0x74503f;
  const MAD = 0x8a6a45, MAD2 = 0x6b4f33, GUA = 0xb08a4a, GUA2 = 0x94713a;
  const LAM = 0xb4b4b0, LAM2 = 0x92928f, AZUL = 0x2f62b8, AZUL2 = 0x4a7fd0;
  const NEG = 0x17181b, CEL = 0x3f9ad6, OSC = 0x1d2022;
  const W = 9.9;

  // thin pole between two points (two crossed strips)
  const palo = (x0, y0, z0, x1, y1, z1, w, mat, col) => {
    const h = w / 2;
    cuad([x0 - h, y0, z0], [x0 + h, y0, z0], [x1 + h, y1, z1], [x1 - h, y1, z1], mat, col);
    cuad([x0, y0, z0 - h], [x0, y0, z0 + h], [x1, y1, z1 + h], [x1, y1, z1 - h], mat, col);
  };

  // ---------- Rear enclosed volumes ----------
  caja(0.02, W - 0.02, 0, 7.2, 5, 9.5, 'ladrillo', LAD2);
  caja(7.05, W, 0, 7.6, 9.5, 14, 'ladrillo', LAD);
  caja(7.05, W, 7.6, 7.75, 9.5, 14, 'concreto', CON2);
  caja(6, 9.75, 7.6, 10.25, 6, 9.5, 'ladrillo', LAD);

  // ---------- Party walls ----------
  caja(0, 0.15, 0, 7.2, 1.4, 5, 'ladrillo', LAD);
  caja(W - 0.15, W, 0, 10.25, 2, 9.5, 'ladrillo', LAD);
  caja(0, 0.15, 7.6, 8.6, 5, 9.5, 'ladrillo', LAD);
  caja(0.15, 6, 7.6, 8.6, 9.35, 9.5, 'ladrillo', LAD);

  // ---------- Slabs ----------
  caja(0, W, 0, 0.12, 0.08, 5, 'concreto', CON2);
  caja(0, W, 4.0, 4.4, 0.2, 9.55, 'concreto', CON);
  caja(0, W, 7.2, 7.6, 0.2, 9.55, 'concreto', CON);
  caja(2.7, 7.6, 7.25, 7.78, 0.02, 0.35, 'concreto', 0xb5b1a7);
  caja(0, 2.7, 7.12, 7.45, 0.1, 0.3, 'concreto', CON2);
  // exposed beams under the slabs
  for (const y of [3.75, 6.95]) {
    for (let i = 0; i < 6; i++) {
      const x = 0.3 + i * 1.82;
      caja(x, x + 0.22, y, y + 0.27, 0.5, 5, 'concreto', CON2);
    }
    caja(0.15, W - 0.15, y, y + 0.27, 2.6, 2.85, 'concreto', CON2);
  }

  // ---------- Columns ----------
  const pisos = [[0, 4.0], [4.4, 7.2], [7.6, 10.42]];
  for (const [a, b] of pisos) {
    caja(0.12, 0.85, a, b, 0.5, 1.4, 'concreto', CON);
    caja(9.2, 9.75, a, b, 0.6, 1.3, 'concreto', CON);
    caja(3.4, 3.9, a, b, 4.4, 5, 'concreto', CON);
    caja(6.6, 7.1, a, b, 4.4, 5, 'concreto', CON);
  }
  caja(0.15, 0.65, 7.6, 10.42, 5, 5.6, 'concreto', CON);
  caja(0.15, 0.65, 7.6, 10.42, 8.8, 9.35, 'concreto', CON);
  caja(3.4, 3.9, 7.6, 10.42, 8.8, 9.35, 'concreto', CON);

  // ---------- Dark recessed openings ----------
  const vanos = [[0.4, 3.2], [4.1, 6.4], [7.3, 9.5]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 4.5, 6.9, 5, {vidrio: OSC, marco: CON2, grosor: 0.1, nx: 2, ny: 1});
    ventana('frente', a, b, 0.4, 3.65, 5, {vidrio: OSC, marco: CON2, grosor: 0.1, nx: 2, ny: 1});
  }
  ventana('frente', 6.5, 9.3, 8.2, 9.9, 6, {vidrio: OSC, marco: CON2, grosor: 0.1, nx: 2, ny: 1});

  // ---------- Rear windows ----------
  for (const y of [1.2, 5.2]) {
    rejilla(0.5, 6.7, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 9.5, {vidrio: 0x2a3034, marco: CON2, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
    ventana('fondo', 7.7, 9.3, y, y + 1.4, 14, {vidrio: 0x2a3034, marco: CON2, nx: 2, ny: 1});
  }

  // ---------- Timber formwork and top slab ----------
  const ZF = -0.75, ZB = 9.55;
  caja(0, W, 10.42, 10.52, ZF, ZB, 'liso', MAD);
  caja(0.1, W - 0.1, 10.52, 10.7, ZF + 0.25, ZB, 'concreto', CON2);
  caja(0, W, 10.36, 10.6, ZF - 0.05, ZF, 'liso', MAD2);
  for (let i = 0; i < 23; i++) {
    const x = 0.06 + i * 0.442;
    caja(x, x + 0.08, 10.27, 10.42, ZF, 5.9, 'liso', i % 3 ? MAD2 : 0x9a7a50);
  }
  const filas = [0.05, 1.7, 3.2, 4.7];
  for (const z of filas) caja(0.05, W - 0.05, 10.14, 10.27, z - 0.06, z + 0.06, 'liso', MAD2);

  // ---------- Bamboo props, top storey ----------
  for (let f = 0; f < 4; f++) {
    for (let i = 0; i < 9; i++) {
      const x = 0.95 + i * 1.0 + (f % 2) * 0.35;
      if (x > 9.6) continue;
      const d = ((i * 7 + f * 3) % 5 - 2) * 0.09;
      const zb = f === 0 ? 0.32 : filas[f];
      palo(x - d, 7.58, zb, x + d, 10.2, filas[f], 0.1, 'liso', (i + f) % 3 ? GUA : GUA2);
    }
  }
  // diagonal braces
  palo(0.3, 7.58, 0.35, 1.7, 10.2, 0.05, 0.07, 'liso', GUA2);
  palo(2.2, 7.58, 1.7, 4.4, 10.2, 1.7, 0.07, 'liso', GUA2);
  palo(6.2, 7.58, 1.7, 4.2, 10.2, 1.7, 0.07, 'liso', GUA2);
  palo(8.8, 7.58, 3.2, 6.6, 10.2, 3.2, 0.07, 'liso', GUA2);

  // ---------- Bamboo props, middle storey ----------
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 8; i++) {
      const x = 1.1 + i * 1.08 + (f % 2) * 0.4;
      const d = ((i * 3 + f * 2) % 5 - 2) * 0.1;
      const z = [0.4, 1.9, 3.5][f];
      palo(x - d, 4.38, z, x + d, 7.22, z, 0.1, 'liso', (i + f) % 3 ? GUA : GUA2);
    }
  }
  // ground storey props seen above the hoarding
  for (let i = 0; i < 6; i++) {
    const x = 1.4 + i * 1.45;
    palo(x, 0.1, 1.2, x + 0.1, 4.02, 1.2, 0.1, 'liso', GUA2);
  }
  // rubble and formwork boards on the slab edges
  caja(1.2, 1.7, 4.4, 4.58, 0.3, 0.6, 'ladrillo', LAD);
  caja(5.6, 6.3, 4.4, 4.55, 0.3, 0.6, 'liso', MAD);
  caja(8.6, 9.1, 4.4, 4.95, 0.6, 1.0, 'liso', 0x2b2d33);
  caja(8.5, 9.3, 6.4, 7.2, 0.5, 0.56, 'liso', 0x9b8f88);

  // ---------- Site ladder up to the first slab ----------
  palo(6.75, 0.1, 0.9, 7.25, 4.6, 0.15, 0.1, 'liso', 0xa58a62);
  palo(7.45, 0.1, 0.9, 7.95, 4.6, 0.15, 0.1, 'liso', 0xa58a62);
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.6) / 11.4, x = 6.75 + 0.5 * t, y = 0.1 + 4.5 * t, z = 0.9 - 0.75 * t;
    caja(x - 0.05, x + 0.75, y, y + 0.07, z - 0.05, z + 0.05, 'liso', 0xa58a62);
  }

  // ---------- Corrugated metal hoarding ----------
  const HZ = 0;
  const pan = [[0, 1.5, 2.75, 0x77797a], [1.5, 3.5, 3.1, LAM], [3.5, 5.4, 3.2, 0xbcbcb7],
               [5.4, 7.6, 3.15, 0xaaaaa7], [7.6, W, 3.2, LAM]];
  pan.forEach(([a, b, h, c], k) => {
    caja(a, b, 0, h, HZ, 0.08, 'metal', c);
    for (let y = 0.2; y < h - 0.05; y += 0.24)
      pano('frente', a, b, y, y + 0.045, HZ - 0.008, 'liso', k ? LAM2 : 0x5f6162);
    pano('frente', b - 0.04, b, 0, h, HZ - 0.01, 'liso', 0x7c7c79);
  });
  // side return
  caja(W - 0.08, W, 0, 3.2, 0.08, 2, 'metal', LAM);
  for (let y = 0.2; y < 3.1; y += 0.24)
    pano('der', 0, 2, y, y + 0.045, W + 0.008, 'liso', LAM2);
  // corner post and plywood patch
  caja(W - 0.12, W, 0, 4.0, -0.06, 0.02, 'liso', MAD);
  pano('frente', 7.7, 9.3, 0, 0.75, -0.02, 'liso', 0x8d7257);
  pano('frente', 7.9, 8.9, 0.3, 0.62, -0.026, 'liso', 0x6f5640);

  // ---------- Graffiti ----------
  const trazo = (x0, y0, x1, y1, w, col, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const letras = [
    [0.4, 2.45, 1.7, 2.5, 0.28], [1.6, 2.5, 1.3, 0.5, 0.26], [0.4, 1.5, 0.95, 0.6, 0.26],
    [1.3, 0.45, 2.6, 0.4, 0.2], [2.5, 2.5, 3.0, 1.55, 0.3], [3.0, 1.55, 3.9, 2.5, 0.28],
    [3.9, 2.5, 5.2, 2.55, 0.22], [4.8, 2.5, 4.55, 1.75, 0.34], [3.6, 1.2, 5.0, 1.25, 0.28],
    [4.85, 1.2, 4.6, 0.4, 0.3], [5.45, 2.6, 6.0, 1.3, 0.34], [6.0, 1.35, 6.9, 0.35, 0.3],
    [5.3, 0.35, 6.9, 0.32, 0.22]
  ];
  for (const [a, b, c, d, w] of letras) trazo(a, b, c, d, w + 0.16, CEL, -0.018);
  for (const [a, b, c, d, w] of letras) trazo(a, b, c, d, w, NEG, -0.028);
  // tag
  const firma = [[6.6, 2.75, 6.7, 2.1], [6.6, 2.7, 7.2, 2.8], [6.65, 2.4, 7.1, 2.5], [7.2, 2.8, 7.35, 2.1],
    [7.35, 2.1, 7.8, 2.65], [7.8, 2.65, 8.0, 2.15], [8.0, 2.15, 9.2, 2.5], [6.7, 2.05, 9.0, 2.25]];
  for (const [a, b, c, d] of firma) trazo(a, b, c, d, 0.09, NEG, -0.03);
  // small skull
  trazo(5.55, 1.15, 6.15, 1.15, 0.06, NEG, -0.034);
  trazo(5.55, 0.7, 6.15, 0.7, 0.06, NEG, -0.034);
  pano('frente', 5.62, 6.08, 0.72, 1.12, -0.032, 'liso', 0xc4c4c0);
  pano('frente', 5.67, 5.8, 0.88, 1.03, -0.036, 'liso', NEG);
  pano('frente', 5.9, 6.03, 0.88, 1.03, -0.036, 'liso', NEG);
  aviso('frente', 7.0, 9.1, 0.88, 1.2, -0.03, 'EXCUSADO', {fondo: LAM, tinta: NEG});
  // side-return tag
  for (const [z0, y0, z1, y1] of [[0.4, 1.7, 0.7, 2.6], [0.7, 2.6, 0.9, 1.8], [0.9, 1.8, 1.3, 2.5], [0.3, 1.9, 1.6, 2.2]])
    cuad([W + 0.02, y0, z0], [W + 0.02, y0 + 0.1, z0], [W + 0.02, y1 + 0.1, z1], [W + 0.02, y1, z1], 'liso', NEG);

  // ---------- Blue safety mesh, right corner ----------
  const ys = [3.1, 4.4, 6.0, 7.6, 9.2, 10.72];
  const zf = [0.0, 0.06, 0.0, -0.05, -0.4, -0.82];
  const xi = [9.5, 9.45, 9.4, 9.2, 9.1, 8.9];
  for (let i = 0; i < 5; i++) {
    const a = ys[i], b = ys[i + 1];
    cuad([xi[i], a, zf[i]], [W, a, zf[i]], [W, b, zf[i + 1]], [xi[i + 1], b, zf[i + 1]], 'liso', i % 2 ? AZUL : 0x376cc2);
    cuad([W + 0.03, a, zf[i]], [W + 0.03, a, 2.1], [W + 0.03, b, 2.1], [W + 0.03, b, zf[i + 1]], 'liso', i % 2 ? 0x376cc2 : AZUL);
    // folds
    for (const t of [0.3, 0.68]) {
      const z0 = zf[i] + (2.1 - zf[i]) * t, z1 = zf[i + 1] + (2.1 - zf[i + 1]) * t;
      cuad([W + 0.045, a, z0], [W + 0.045, a, z0 + 0.09], [W + 0.045, b, z1 + 0.09], [W + 0.045, b, z1], 'liso', AZUL2);
    }
  }
  techo(8.9, W, -0.82, 0.3, 10.73, 'liso', AZUL);

  // ---------- Rooftop: scaffold, bricks, starter bars ----------
  const ax = [6.2, 7.8], az = [1.2, 2.4];
  for (const x of ax) for (const z of az) caja(x, x + 0.06, 10.7, 12.1, z, z + 0.06, 'metal', 0x77736b);
  for (const y of [11.25, 11.95]) {
    for (const z of az) caja(6.2, 7.86, y, y + 0.05, z, z + 0.05, 'metal', 0x77736b);
    for (const x of ax) caja(x, x + 0.05, y, y + 0.05, 1.2, 2.46, 'metal', 0x77736b);
  }
  palo(6.23, 10.7, 1.22, 7.83, 12.0, 1.22, 0.05, 'metal', 0x77736b);
  palo(7.5, 10.7, 1.22, 7.9, 12.28, 1.22, 0.06, 'liso', GUA2);
  caja(5.6, 6.4, 10.7, 11.15, 1.5, 2.2, 'ladrillo', 0xb0623f);
  caja(1.0, 1.9, 10.7, 11.0, 6.5, 7.3, 'ladrillo', 0xa8603f);
  for (const [x, z] of [[0.45, 0.95], [9.4, 0.95], [3.65, 4.7], [6.85, 4.7], [0.45, 9.1], [3.65, 9.1], [9.4, 9.1]])
    for (const d of [-0.14, 0.14]) {
      caja(x + d - 0.015, x + d + 0.015, 10.7, 11.5, z - 0.12, z - 0.09, 'metal', 0x5d4638);
      caja(x + d - 0.015, x + d + 0.015, 10.7, 11.4, z + 0.09, z + 0.12, 'metal', 0x5d4638);
    }
}
