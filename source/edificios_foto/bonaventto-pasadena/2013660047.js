export const medidas = { ancho: 24.2, fondo: 9.8, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e5e9, F = 0xd6d8da, M = 0xeceded, S = 0xc4c7cb, R = 0xa9aaa8;
  const G = 0x87939a, GD = 0x5d6b76, N = 0x1d1e21;

  // box attached to a wall plane, projecting outwards
  function sal(cara, a0, a1, y0, y1, p, out, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - out, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + out, mat, col);
    else if (cara === 'izq') caja(p - out, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + out, y0, y1, a0, a1, mat, col);
  }
  // window with plaster surround, divided at the given fractions
  function vent(cara, a0, a1, y0, y1, p, cortes, vidrio){
    const b = 0.1, o = 0.09;
    sal(cara, a0 - b, a1 + b, y1, y1 + b, p, o, 'liso', M);
    sal(cara, a0 - b, a1 + b, y0 - b, y0, p, o + 0.03, 'liso', M);
    sal(cara, a0 - b, a0, y0, y1, p, o, 'liso', M);
    sal(cara, a1, a1 + b, y0, y1, p, o, 'liso', M);
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++)
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        {vidrio: vidrio, marco: 0xd9dbdc, grosor: 0.045, saliente: 0.05});
  }

  // ---------- LEFT (CORNER) BLOCK ----------
  caja(0.35, 9.7, 0, 5.65, 0, 9.8, 'concreto', W);
  // overhanging flat roof with deep fascia
  caja(0, 10.1, 5.6, 6.05, -0.6, 9.8, 'concreto', F);
  techo(0.15, 9.95, -0.45, 9.7, 6.06, 'concreto', R);
  // sloping soffit
  cuad([0.35, 5.42, -0.01], [9.7, 5.42, -0.01], [10.05, 5.6, -0.5], [0.05, 5.6, -0.5], 'liso', S);
  // rooftop upstand
  caja(4.5, 5.9, 6.05, 6.4, 0.9, 2.2, 'concreto', F);
  // seam between storeys
  caja(0.35, 9.7, 2.95, 3.0, -0.04, 0, 'liso', S);
  // main street windows
  vent('frente', 0.95, 3.95, 1.05, 2.65, 0, [0.09, 0.92], G);
  vent('frente', 6.4, 8.9, 4.1, 5.3, 0, [0.19, 0.76], G);

  // side street facade
  caja(0.31, 0.35, 2.95, 3.02, 0, 9.8, 'liso', S);
  vent('izq', 5.1, 8.1, 4.05, 5.2, 0.35, [0.22, 0.83], G);
  vent('izq', 0.8, 3.8, 4.05, 5.2, 0.35, [0.2, 0.82], G);
  caja(0, 0.35, 2.82, 2.95, 3.6, 8.1, 'concreto', F);
  vent('izq', 5.95, 7.95, 1.0, 2.35, 0.35, [0.25, 0.5, 0.75], G);
  vent('izq', 0.8, 3.4, 0.9, 2.5, 0.35, [0.25, 0.8], G);
  // entrance
  sal('izq', 4.65, 5.7, 0, 2.35, 0.35, 0.05, 'liso', M);
  sal('izq', 4.73, 5.62, 0.05, 2.27, 0.3, 0.03, 'metal', 0xc9cccd);
  ventana('izq', 4.88, 5.47, 0.9, 2.12, 0.27, {vidrio: GD, marco: 0xd9dbdc, grosor: 0.05, saliente: 0.03, ny: 2});

  // ---------- SET-BACK MIDDLE BLOCK AND TERRACE ----------
  caja(9.7, 15.9, 0, 5.4, 3, 9.8, 'concreto', W);
  caja(9.7, 15.0, 5.3, 5.65, 2.6, 9.8, 'concreto', F);
  caja(15.0, 15.9, 5.3, 5.65, 6.4, 9.8, 'concreto', F);
  techo(10.1, 14.9, 2.75, 9.7, 5.66, 'concreto', R);
  vent('frente', 10.9, 14.3, 3.55, 5.0, 3, [0.36, 0.72], GD);
  // terrace over the ground floor
  caja(9.7, 15, 0, 3.0, 0.3, 3, 'concreto', W);
  techo(9.7, 15, 0.3, 3, 3.01, 'concreto', 0x9b8f86);
  // low base wall and white planter parapet
  caja(9.7, 15, 0, 0.75, 0, 0.3, 'concreto', W);
  caja(9.7, 15, 2.95, 3.4, 0, 0.3, 'concreto', W);
  // dark opening behind the creeper
  pano('frente', 9.7, 15, 0.75, 2.95, 0.29, 'metal', N);
  for (let i = 0; i < 18; i++) {
    const x = 9.8 + i * 0.3;
    caja(x, x + 0.04, 0.75, 2.95, 0.18, 0.22, 'metal', N);
  }
  // climbing plant covering the opening
  const V = [0x2c3b25, 0x35462b, 0x263322, 0x40502f, 0x3a3040];
  caja(9.85, 14.9, 0.85, 2.92, -0.12, 0.25, 'concreto', V[0]);
  for (let i = 0; i < 17; i++) for (let j = 0; j < 7; j++) {
    const k = (i * 7 + j * 11 + i * j * 3) % 10;
    const x = 9.78 + i * 0.3, y = 0.6 + j * 0.32 + (k % 3) * 0.05;
    caja(x, x + 0.31, y, y + 0.33, -0.16 - k * 0.018, 0.02, 'concreto', V[(k + i) % 5]);
  }
  // plants in the planter
  for (let i = 0; i < 12; i++) {
    const x = 9.8 + i * 0.26, h = 0.08 + ((i * 5) % 4) * 0.04;
    caja(x, x + 0.27, 3.38, 3.4 + h, 0.06, 0.27, 'concreto', V[(i * 3) % 4]);
  }
  // electric fence at the right end of the terrace
  for (let i = 0; i < 2; i++) caja(14.5 + i * 0.4, 14.53 + i * 0.4, 3.4, 4.5, 0.12, 0.15, 'metal', 0x55585a);
  for (let j = 0; j < 5; j++) caja(14.5, 15, 3.55 + j * 0.2, 3.565 + j * 0.2, 0.125, 0.14, 'metal', 0x55585a);

  // ---------- RIGHT BLOCK ----------
  caja(15, 24.2, 0, 5.65, 0.3, 6.4, 'concreto', W);
  caja(19.5, 24.2, 0, 5.65, 6.4, 9.7, 'concreto', W);
  // front skin, leaving the garage recessed
  caja(15, 15.8, 0, 2.6, 0, 0.3, 'concreto', W);
  caja(21, 24.2, 0, 2.6, 0, 0.3, 'concreto', W);
  caja(15, 24.2, 2.6, 5.65, 0, 0.3, 'concreto', W);
  // roof and fascia
  caja(14.65, 24.2, 5.6, 6.05, -0.45, 6.4, 'concreto', F);
  caja(19.5, 24.2, 5.6, 6.05, 6.4, 9.7, 'concreto', F);
  techo(14.8, 24, -0.3, 6.3, 6.06, 'concreto', R);
  techo(19.6, 24, 6.3, 9.6, 6.06, 'concreto', R);
  cuad([15, 5.45, -0.01], [24.2, 5.45, -0.01], [24.2, 5.6, -0.38], [14.7, 5.6, -0.38], 'liso', S);
  // raised party wall with sloping front end
  caja(23.95, 24.2, 6.05, 6.65, 0.3, 9.7, 'concreto', F);
  cuad([23.95, 6.05, -0.45], [24.2, 6.05, -0.45], [24.2, 6.65, 0.3], [23.95, 6.65, 0.3], 'concreto', F);
  cuad([23.95, 6.05, -0.45], [23.95, 6.65, 0.3], [23.95, 6.05, 0.3], [23.95, 6.05, -0.45], 'concreto', F);
  cuad([24.2, 6.05, -0.45], [24.2, 6.65, 0.3], [24.2, 6.05, 0.3], [24.2, 6.05, -0.45], 'concreto', F);

  // upper windows
  vent('frente', 16.75, 18.55, 3.85, 5.0, 0, [0.72], G);
  vent('frente', 19.6, 20.65, 4.45, 4.95, 0, [], GD);
  vent('frente', 21.85, 23.7, 3.85, 5.0, 0, [0.74], 0x9aa3a8);
  // high window looking onto the terrace
  vent('izq', 0.9, 2.65, 4.4, 5.05, 15, [0.5], GD);

  // garage door: dark steel bars
  pano('frente', 15.8, 21, 0, 2.6, 0.29, 'metal', N);
  for (let i = 0; i < 35; i++) {
    const x = 15.84 + i * 0.149;
    caja(x, x + 0.06, 0.06, 2.55, 0.18, 0.29, 'metal', 0x2b2c30);
  }
  for (const y of [0.04, 1.2, 2.48]) caja(15.8, 21, y, y + 0.08, 0.15, 0.29, 'metal', N);
  for (const x of [15.8, 18.36, 20.92]) caja(x, x + 0.08, 0, 2.6, 0.13, 0.29, 'metal', N);

  // louvred vent
  sal('frente', 22.28, 22.86, 1.98, 2.56, 0, 0.04, 'liso', M);
  pano('frente', 22.33, 22.81, 2.03, 2.51, -0.045, 'metal', 0x6d6f70);
  for (let i = 0; i < 7; i++)
    caja(22.33, 22.81, 2.04 + i * 0.068, 2.075 + i * 0.068, -0.075, -0.04, 'metal', 0xd2d4d4);
  // small lamp bracket under the eave
  caja(23.5, 23.55, 5.25, 5.3, -0.3, 0, 'metal', 0xb5b8ba);
  caja(23.44, 23.61, 5.2, 5.3, -0.42, -0.28, 'metal', 0xd0d2d2);

  // ---------- REAR LIGHT WELL ----------
  vent('fondo', 16.6, 18.8, 3.95, 5.05, 6.4, [0.5], G);
  vent('fondo', 16.6, 18.8, 1.0, 2.3, 6.4, [0.5], G);
}
