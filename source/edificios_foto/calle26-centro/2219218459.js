export const medidas = { ancho: 6.1, fondo: 16.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 3.75;
  const OLIVA = 0x74803a, OSCURO = 0x27321f, PLATA = 0xc3c5c6, NEGRO = 0x1b1c1e;
  const TEJA = 0x9a5a42, TEJA2 = 0x7d4636, LADR = 0xa8583d, CONC = 0x9b9284;

  // ---------- Volumes ----------
  // Front boundary wall, following the stepped and oblique outline
  caja(0, 3, 0, H, 0.3, 1.4, 'ladrillo', 0x6d5a48);
  caja(3, 6.1, 0, H, 1.1, 1.4, 'ladrillo', 0x6d5a48);
  // Low house behind the wall
  caja(0, 6.1, 0, 3.4, 1.4, 10.7, 'ladrillo', 0x8a6a55);
  // Taller brick volume at the back
  caja(0.7, 6.1, 0, 6.1, 10.7, 16.2, 'ladrillo', LADR);

  // ---------- Front wall skins ----------
  const zw = (x, der) => der ? 1.1 - (x - 3) * 0.0322 : 0.3 - x * 0.1;
  // free quad on the wall; points are [x, y]
  const q = (der, a, b, c, d, off, col) => {
    const P = p => [p[0], p[1], zw(p[0], der) - off];
    cuad(P(a), P(b), P(c), P(d), 'liso', col);
  };
  const r = (der, x0, x1, y0, y1, off, col) =>
    q(der, [x0, y0], [x1, y0], [x1, y1], [x0, y1], off, col);
  // brush stroke between two points
  const trazo = (der, x0, y0, x1, y1, w, off, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q(der, [x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], off, col);
  };

  r(false, 0, 3, 0, H, 0, OLIVA);
  r(true, 3, 6.1, 0, H, 0, 0x4e602c);
  // closing pieces of the oblique wedges
  cuad([3, 0, 0], [3, 0, 1.1], [3, H, 1.1], [3, H, 0], 'liso', 0x3c4a28);
  cuad([0, H, 0.3], [3, H, 0], [3, H, 0.32], [0, H, 0.32], 'concreto', 0x6a5648);
  cuad([3, H, 1.1], [6.1, H, 1.0], [6.1, H, 1.12], [3, H, 1.12], 'concreto', 0x6a5648);
  cuad([6.1, 0, 1.0], [6.1, 0, 1.1], [6.1, H, 1.1], [6.1, H, 1.0], 'liso', OSCURO);

  // Mural background: yellow-green light, darker towards the right
  const fondoIzq = [0x9a8645, 0xa39a48, 0x8c9440, 0x98a044, 0x7f8c3a, 0x6d7d34];
  for (let i = 0; i < 6; i++) {
    r(false, i * 0.5, (i + 1) * 0.5, 1.5, 3.4, 0.015, fondoIzq[i]);
  }
  const fondoDer = [0x7f9638, 0x8ea33c, 0x71883a, 0x55702f, 0x3b5028, 0x2c3d24];
  for (let i = 0; i < 6; i++) {
    const a = 3 + i * 3.1 / 6;
    r(true, a, a + 3.1 / 6, 0.9, 3.4, 0.015, fondoDer[i]);
  }
  // Dark undergrowth and weathered top band
  r(false, 0, 3, 0, 0.35, 0.02, 0x3a4327);
  r(true, 3, 6.1, 0, 0.9, 0.02, OSCURO);
  r(false, 0, 3, 3.5, H, 0.02, 0x57473a);
  r(true, 3, 6.1, 3.55, H, 0.02, 0x46482f);

  // Painted trees
  const arbolesIzq = [[0.25, 0.1], [0.75, 0.07], [1.3, 0.12], [1.85, 0.08], [2.4, 0.13], [2.8, 0.08]];
  for (const [x, w] of arbolesIzq) {
    trazo(false, x, 1.2, x + 0.05, 3.45, w, 0.035, 0x47502c);
    trazo(false, x + 0.03, 2.6, x + 0.16, 3.4, w * 0.5, 0.04, 0x47502c);
    trazo(false, x + 0.03, 2.4, x - 0.15, 3.3, w * 0.5, 0.04, 0x47502c);
  }
  q(true, [3.3, 0.6], [4.25, 0.6], [3.95, 1.6], [3.62, 1.6], 0.035, 0x2b3a3a);
  q(true, [3.62, 1.6], [3.95, 1.6], [4.02, 3.5], [3.68, 3.5], 0.035, 0x2f4040);
  trazo(true, 3.75, 2.4, 3.2, 3.45, 0.13, 0.04, 0x2f4040);
  trazo(true, 3.9, 2.3, 4.5, 3.45, 0.13, 0.04, 0x2f4040);
  trazo(true, 5.0, 0.7, 5.05, 3.5, 0.16, 0.035, 0x25331f);
  trazo(true, 5.65, 0.7, 5.6, 3.5, 0.24, 0.035, 0x1f2b1d);
  trazo(true, 5.03, 2.5, 5.35, 3.4, 0.08, 0.04, 0x25331f);

  // Pink figure at the left end
  q(false, [0.05, 0.45], [0.5, 0.35], [0.55, 1.9], [0.12, 1.95], 0.05, 0x4b3440);
  q(false, [0.1, 0.52], [0.44, 0.45], [0.48, 1.8], [0.17, 1.86], 0.065, 0xb98a98);
  trazo(false, 0.15, 1.2, 0.46, 1.45, 0.06, 0.08, 0x4b3440);

  // Large silver lettering: black outline, then fill
  q(false, [0.5, 0.35], [2.95, 0.12], [2.55, 1.0], [0.62, 1.2], 0.05, NEGRO);
  q(false, [0.6, 1.0], [2.5, 0.9], [2.4, 2.15], [0.8, 2.0], 0.05, NEGRO);
  q(false, [0.58, 0.45], [2.85, 0.2], [2.4, 0.8], [0.68, 0.98], 0.065, PLATA);
  const letras = [
    [[0.7, 0.8], [1.02, 0.8], [1.12, 1.85], [0.86, 1.9]],
    [[0.95, 1.5], [1.35, 1.6], [1.35, 1.88], [0.98, 1.85]],
    [[1.15, 0.75], [1.4, 0.75], [1.5, 2.02], [1.27, 1.98]],
    [[1.48, 0.75], [1.74, 0.75], [1.68, 1.96], [1.46, 1.7]],
    [[1.82, 0.7], [2.1, 0.7], [2.36, 2.08], [2.1, 2.05]],
    [[2.12, 0.7], [2.42, 0.65], [2.02, 2.05], [1.78, 2.0]]
  ];
  for (const l of letras) q(false, l[0], l[1], l[2], l[3], 0.065, PLATA);
  trazo(false, 0.95, 0.8, 1.15, 1.3, 0.05, 0.08, NEGRO);
  trazo(false, 1.4, 0.7, 1.47, 1.4, 0.05, 0.08, NEGRO);
  trazo(false, 1.78, 0.65, 1.86, 1.25, 0.05, 0.08, NEGRO);
  trazo(false, 0.7, 0.6, 1.3, 0.66, 0.04, 0.08, NEGRO);
  aviso('frente', 2.15, 2.6, 0.3, 0.5, -0.06, '2025', { fondo: PLATA, tinta: NEGRO });

  // Thin white tags on the right part
  const tags = [
    [3.12, 0.95, 3.4, 1.65], [3.12, 0.95, 3.5, 1.0], [3.2, 1.35, 3.55, 1.45],
    [3.5, 1.0, 3.65, 1.6], [3.65, 1.6, 3.72, 1.0], [3.72, 1.0, 4.02, 1.65],
    [3.1, 0.8, 4.1, 0.9],
    [4.75, 1.3, 4.78, 1.8], [4.78, 1.8, 4.9, 1.45], [4.9, 1.45, 5.02, 1.8], [5.02, 1.8, 5.05, 1.3],
    [5.12, 1.3, 5.3, 1.8], [5.12, 1.8, 5.3, 1.3],
    [5.42, 1.75, 5.75, 1.8], [5.75, 1.8, 5.45, 1.25], [5.45, 1.25, 5.85, 1.3],
    [4.65, 1.1, 4.9, 1.12], [4.72, 0.65, 4.74, 1.1], [4.95, 0.65, 4.97, 1.1],
    [5.12, 0.65, 5.14, 1.1], [5.14, 1.1, 5.3, 0.95], [5.4, 0.65, 5.43, 1.1], [5.58, 0.65, 5.62, 1.1]
  ];
  for (const t of tags) trazo(true, t[0], t[1], t[2], t[3], 0.04, 0.06, 0xd0d5cc);
  // Round grey emblem
  const cx = 4.38, cy = 1.55;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
    q(true, [cx, cy], [cx + 0.25 * Math.cos(a), cy + 0.36 * Math.sin(a)],
      [cx + 0.25 * Math.cos(b), cy + 0.36 * Math.sin(b)],
      [cx + 0.25 * Math.cos(c), cy + 0.36 * Math.sin(c)], 0.05, i % 2 ? 0x8f9283 : 0x7d8174);
  }
  aviso('frente', 5.2, 5.8, 3.12, 3.4, 0.95, 'TEOA', { fondo: 0x2c3d24, tinta: 0xd9d58a });

  // Brick coping on the wall
  caja(0, 3, H, H + 0.08, 0.3, 0.6, 'ladrillo', 0x70493a);
  caja(3, 6.1, H, H + 0.08, 1.1, 1.4, 'ladrillo', 0x70493a);
  techo(0, 3, 0.6, 1.4, H + 0.01, 'concreto', 0x786d60);

  // ---------- Clay tile gable roof ----------
  const zr = 6.0, yr = 4.75, ya = 3.42;
  inclinado(0, 6.1, ya, 1.4, yr, zr, 'liso', TEJA);
  inclinado(0, 6.1, ya, 10.7, yr, zr, 'liso', TEJA);
  for (let i = 0; i < 20; i++) {
    const x = 0.06 + i * 0.305;
    const c = i % 3 === 0 ? 0xae6b50 : TEJA2;
    inclinado(x, x + 0.13, ya + 0.04, 1.4, yr + 0.04, zr, 'liso', c);
    inclinado(x, x + 0.13, ya + 0.04, 10.7, yr + 0.04, zr, 'liso', c);
  }
  caja(0, 6.1, yr - 0.08, yr + 0.1, zr - 0.13, zr + 0.13, 'liso', 0x8a4d3a);
  for (const x of [0.01, 6.09]) {
    cuad([x, 3.38, 1.4], [x, 3.38, 10.7], [x, yr, zr + 0.03], [x, yr, zr - 0.03], 'ladrillo', 0x8f5f49);
  }
  // Teal corrugated sheet patch
  const pend = z => ya + (yr - ya) * (z - 1.4) / (zr - 1.4);
  inclinado(0.3, 2.4, pend(1.7) + 0.08, 1.7, pend(3.7) + 0.08, 3.7, 'metal', 0x6fa39b);
  for (let i = 0; i < 7; i++) {
    const x = 0.36 + i * 0.29;
    inclinado(x, x + 0.1, pend(1.7) + 0.11, 1.7, pend(3.7) + 0.11, 3.7, 'metal', 0x9cc4bc);
  }

  // ---------- Rear brick volume ----------
  // Concrete frame and window strip looking over the roof to the street
  pano('frente', 0.7, 6.1, 5.75, 6.1, 10.67, 'concreto', CONC);
  pano('frente', 0.7, 6.1, 4.12, 4.3, 10.67, 'concreto', CONC);
  rejilla(0.8, 6.0, 4.4, 5.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 10.7, { vidrio: 0x58666c, marco: 0xb9b5aa, nx: 3, ny: 2 });
  }, { margenX: 0.12, margenY: 0 });
  // Slab bands on the party walls
  for (const y of [2.9, 5.85]) {
    pano('izq', 10.7, 16.2, y, y + 0.22, 0.68, 'concreto', CONC);
    pano('der', 10.7, 16.2, y, y + 0.22, 6.1, 'concreto', CONC);
    pano('fondo', 0.7, 6.1, y, y + 0.22, 16.22, 'concreto', CONC);
  }
  // Back windows, two storeys, and service door
  rejilla(0.8, 6.0, 3.95, 5.25, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.2, { vidrio: 0x58666c, marco: 0xb9b5aa, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });
  ventana('fondo', 1.1, 2.4, 1.1, 2.3, 16.2, { vidrio: 0x58666c, marco: 0xb9b5aa, nx: 2 });
  ventana('fondo', 2.9, 4.2, 1.1, 2.3, 16.2, { vidrio: 0x58666c, marco: 0xb9b5aa, nx: 2 });
  caja(4.8, 5.7, 0, 2.2, 16.15, 16.21, 'metal', 0x4b4f50);

  // Flat roof with parapet
  techo(0.7, 6.1, 10.7, 16.2, 6.11, 'concreto', 0x85807a);
  caja(0.7, 6.1, 6.1, 6.4, 10.7, 10.85, 'ladrillo', LADR);
  caja(0.7, 6.1, 6.1, 6.4, 16.05, 16.2, 'ladrillo', LADR);
  caja(0.7, 0.85, 6.1, 6.4, 10.85, 16.05, 'ladrillo', LADR);
  caja(5.95, 6.1, 6.1, 6.4, 10.85, 16.05, 'ladrillo', LADR);
  caja(0.7, 6.1, 6.4, 6.5, 10.7, 10.85, 'concreto', CONC);
  caja(0.7, 6.1, 6.4, 6.5, 16.05, 16.2, 'concreto', CONC);
  caja(0.7, 0.85, 6.4, 6.5, 10.85, 16.05, 'concreto', CONC);
  caja(5.95, 6.1, 6.4, 6.5, 10.85, 16.05, 'concreto', CONC);
}
