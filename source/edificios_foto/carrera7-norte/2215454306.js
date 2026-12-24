export const medidas = { ancho: 7.6, fondo: 20.6, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.6, D = 20.6, S = 6.0; // S: setback of the upper floors behind the garage
  const CONC = 0xa39b8d, BEIGE = 0xb9ad98, BRICK = 0xa9765c, WHITE = 0xd9d9d4;
  const GATE = 0x85734a, GATED = 0x6b5c39, DARK = 0x1d1c1c, ZINC = 0x7d8385, ALU = 0xb4b6b3;

  // ---------- main rear volume ----------
  caja(0, W, 0, 10.4, S + 0.1, D, 'concreto', CONC);

  // ---------- front garage volume ----------
  caja(0, 0.25, 0, 4.0, 0, S + 0.1, 'liso', WHITE);
  caja(W - 0.25, W, 0, 4.0, 0, S + 0.1, 'concreto', CONC);
  caja(0, W, 4.0, 4.15, 0, S + 0.1, 'concreto', 0x77746d);
  techo(0.25, W - 0.25, 0, S + 0.1, 0.03, 'concreto', 0x8b8880);
  pano('frente', 0.25, W - 0.25, 0.03, 4.0, S + 0.08, 'ladrillo', 0x4a3f3a);
  pano('der', 0.02, S, 0.03, 4.0, 0.27, 'ladrillo', 0x5a4c45);
  pano('izq', 0.02, S, 0.03, 4.0, W - 0.27, 'ladrillo', 0x5a4c45);
  // interior column and roof beams
  caja(3.0, 3.2, 0, 4.0, 4.2, 4.4, 'concreto', 0x55504a);
  for (let i = 0; i < 3; i++) caja(0.25, W - 0.25, 3.8, 4.0, 1.4 + i * 1.5, 1.52 + i * 1.5, 'metal', 0x4a4a48);

  // sloped sheet roof over the garage
  inclinado(0, W, 4.2, -0.25, 4.65, S, 'metal', ZINC);
  cuad([0.01, 4.1, 0], [0.01, 4.1, S], [0.01, 4.65, S], [0.01, 4.22, 0], 'liso', WHITE);
  cuad([W - 0.01, 4.1, 0], [W - 0.01, 4.1, S], [W - 0.01, 4.65, S], [W - 0.01, 4.22, 0], 'concreto', CONC);
  for (let i = 0; i <= 18; i++) {
    const x = 0.03 + i * (W - 0.12) / 18;
    inclinado(x, x + 0.06, 4.23, -0.25, 4.68, S, 'metal', 0x92989a);
  }
  // grey eave and lintel
  caja(0, W, 3.95, 4.22, -0.3, 0.05, 'metal', 0x747a7b);
  caja(0, W, 3.9, 3.96, -0.33, 0.05, 'metal', 0x4f5454);
  caja(0.25, W - 0.25, 3.72, 3.95, 0, 0.15, 'metal', 0x3f3d39);

  // steel gate leaf, possibly standing ajar: from (xa,za) to (xb,zb)
  function hoja(xa, za, xb, zb) {
    const P = (t, y, o) => [xa + (xb - xa) * t, y, za + (zb - za) * t - o];
    const q = (t0, t1, y0, y1, o, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), 'metal', c);
    q(0, 1, 0.06, 2.35, 0, GATE);
    q(0, 1, 2.35, 2.47, 0, GATED);
    q(0, 1, 3.6, 3.74, 0, GATE);
    q(0, 0.07, 2.4, 3.7, 0, GATE);
    q(0.93, 1, 2.4, 3.7, 0, GATE);
    q(0.03, 0.97, 3.0, 3.06, 0, GATED);
    for (let i = 1; i < 7; i++) q(i / 7 - 0.022, i / 7 + 0.022, 2.4, 3.65, 0, 0xa3956c);
    for (let i = 1; i < 9; i++) q(i / 9 - 0.007, i / 9 + 0.007, 0.1, 2.35, 0.012, GATED);
    q(0, 1, 0.06, 0.16, 0.014, GATED);
  }
  hoja(0.25, 0.04, 1.6, 0.04);
  hoja(6.5, 0.0, 5.25, -0.55);
  caja(5.62, 5.7, 1.25, 1.45, -0.44, -0.33, 'metal', 0xc0bdb2); // lock

  // fixed white door and grille beside the gate
  caja(6.44, 6.54, 0, 3.95, 0, 0.12, 'metal', GATED);
  caja(6.54, W - 0.25, 0, 2.55, 0.03, 0.1, 'metal', 0xcfd0cb);
  caja(6.54, W - 0.25, 1.93, 1.98, 0.0, 0.04, 'metal', 0xa6a8a4);
  caja(6.92, 6.95, 0.05, 1.93, 0.01, 0.04, 'metal', 0xa6a8a4);
  pano('frente', 6.54, W - 0.25, 2.55, 3.75, 0.1, 'liso', DARK);
  for (let i = 0; i < 7; i++) {
    const x = 6.57 + i * 0.123;
    caja(x, x + 0.02, 2.55, 3.75, 0.06, 0.1, 'metal', 0x57564f);
  }
  for (let j = 0; j < 3; j++) caja(6.54, W - 0.25, 2.8 + j * 0.35, 2.82 + j * 0.35, 0.05, 0.1, 'metal', 0x57564f);
  // stained foot of the concrete pillar
  pano('frente', W - 0.25, W, 0, 0.5, -0.01, 'concreto', 0x7f786c);

  // ---------- upper facade ----------
  caja(0, W, 4.1, 5.3, S, S + 0.1, 'concreto', BEIGE);
  caja(0, W, 5.3, 6.65, S + 0.02, S + 0.1, 'concreto', 0xa69c8a);
  caja(0, W, 6.65, 7.8, S, S + 0.1, 'ladrillo', 0xbcae99);
  caja(0, W, 7.8, 9.1, S + 0.02, S + 0.1, 'ladrillo', 0xa58570);
  caja(0, W, 9.1, 10.4, S, S + 0.1, 'ladrillo', BRICK);
  // slab edges and sills
  caja(0, W, 6.62, 6.76, S - 0.05, S + 0.1, 'concreto', 0xa79f91);
  caja(0, W, 9.08, 9.22, S - 0.05, S + 0.1, 'concreto', 0x9d9384);
  caja(0.5, 7.0, 5.22, 5.3, S - 0.07, S + 0.1, 'concreto', 0xc0b6a4);
  caja(0.7, 7.05, 7.74, 7.82, S - 0.07, S + 0.1, 'concreto', 0xb5aa98);
  caja(0, W, 10.32, 10.42, S - 0.04, S + 0.16, 'concreto', 0x9d9384);
  // concrete edge columns
  caja(0, 0.25, 4.1, 11.5, S - 0.03, S + 0.15, 'concreto', 0x9f978a);
  caja(W - 0.25, W, 4.1, 11.5, S - 0.03, S + 0.15, 'concreto', 0x9f978a);
  // ventilation blocks
  [3.4, 4.55].forEach(x => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
      pano('frente', x + i * 0.12, x + 0.07 + i * 0.12, 7.2 + j * 0.16, 7.31 + j * 0.16, S - 0.01, 'liso', 0x3d352f);
  });
  // patches of paler mortar on the brick
  [[0.9, 9.45, 0.8], [2.8, 9.9, 0.6], [4.3, 9.4, 0.9], [6.1, 9.8, 0.7]].forEach(m =>
    pano('frente', m[0], m[0] + m[2], m[1], m[1] + 0.22, S - 0.01, 'ladrillo', 0xb98e75));

  // glazing: adjacent panes, each with its own curtain tone
  function banda(a0, a1, y0, y1, tonos) {
    const n = tonos.length, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      ventana('frente', a0 + i * w, a0 + (i + 1) * w, y0, y1, S,
        {vidrio: tonos[i], marco: ALU, grosor: 0.045, saliente: 0.05});
  }
  // second floor
  banda(0.55, 3.15, 5.3, 6.6, [0x7b8580, 0x9a9c62, 0x8f9460, 0x59625f]);
  banda(3.32, 4.4, 5.3, 6.6, [0x7d8783, 0x68716f]);
  banda(4.55, 6.95, 5.3, 6.6, [0x565e5e, 0xa3a9a8, 0x7c8583, 0x596160]);
  // third floor
  banda(0.8, 3.35, 7.82, 9.06, [0xb9bfc1, 0xc6cacb, 0xc2c6c7, 0xaab1b3]);
  banda(3.55, 4.5, 7.82, 9.06, [0x6c7675, 0x5b6564]);
  banda(4.7, 7.0, 7.82, 9.06, [0x8b9596, 0xc3c7c7, 0xb9bfbf, 0x68716f]);

  // ---------- open top floor ----------
  const Z4 = 8.8;
  caja(0, W, 10.4, 11.5, Z4, D, 'ladrillo', 0x967260);
  caja(0, 0.15, 10.4, 11.5, S + 0.1, Z4, 'ladrillo', 0x967260);
  caja(W - 0.15, W, 10.4, 11.5, S + 0.1, Z4, 'ladrillo', 0x967260);
  pano('frente', 0.15, W - 0.15, 10.4, 11.5, Z4 - 0.02, 'liso', 0x292626);
  techo(0.15, W - 0.15, S + 0.12, Z4, 10.42, 'concreto', 0x5d5851);
  caja(2.95, 3.12, 10.4, 11.5, S, S + 0.15, 'concreto', 0x9f978a);
  caja(4.05, 4.6, 10.4, 11.5, S, S + 0.15, 'concreto', 0xaaa396);
  [5.2, 6.3].forEach(x => caja(x, x + 0.06, 10.4, 11.5, S + 0.03, S + 0.1, 'metal', ALU));
  caja(0.25, W - 0.25, 11.42, 11.5, S, S + 0.12, 'metal', 0x8d918f);

  // roof sheet with eave and ribs
  caja(0, W, 11.5, 11.7, S - 0.3, D, 'metal', 0x8f9594);
  caja(0, W, 11.62, 11.74, S - 0.36, S - 0.28, 'metal', 0xb3b8b7);
  for (let i = 0; i <= 15; i++) {
    const x = 0.05 + i * (W - 0.18) / 15;
    caja(x, x + 0.08, 11.7, 11.76, S - 0.3, D, 'metal', 0x9da3a2);
  }

  // white drainpipe on the left edge
  caja(0.06, 0.16, 4.2, 11.5, S - 0.13, S - 0.03, 'liso', 0xdcdcd6);
  for (let i = 0; i < 4; i++) caja(0.03, 0.19, 5.0 + i * 1.8, 5.06 + i * 1.8, S - 0.14, S - 0.03, 'metal', 0x8a8a86);

  // ---------- party walls: exposed structure and brick infill ----------
  const zs = [S + 0.15, 9.7, 13.3, 16.9, D - 0.02];
  const ys = [[4.75, 6.6], [6.85, 9.05], [9.3, 10.35]];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const a = zs[i] + 0.15, b = zs[i + 1] - 0.15;
    // almost flush with the lot limits: thin infill set on the structure
    pano('izq', a, b, ys[j][0], ys[j][1], 0, 'ladrillo', j === 0 ? 0xb3a591 : 0x9d725c);
    pano('der', a, b, ys[j][0], ys[j][1], W, 'ladrillo', 0x9d725c);
  }

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = [1.2, 5.3, 7.85][f];
    rejilla(0.6, W - 0.6, y, y + 1.25, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07,
        {vidrio: 0x68726f, marco: ALU, grosor: 0.05, saliente: 0.06, nx: 2});
      caja(a0, a1, y0, y1, D - 0.12, D - 0.07, 'vidrio', 0x68726f);
    }, {margenX: 0.3, margenY: 0});
  }
}
