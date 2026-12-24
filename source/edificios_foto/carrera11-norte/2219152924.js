export const medidas = { ancho: 20, fondo: 34, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LADOSC = 0x8a5340, TAN = 0xb9906a, TAN2 = 0xad8560;
  const CON = 0x99978b, CONOSC = 0x77756d, ALU = 0xc6cac9, TECHO = 0x85807a, OSC = 0x3a3634;
  const VID = [0xaeb9bf, 0x8f9da5, 0xc0c8ca, 0x74838c];
  const W = 20, F = 4.5, B = 6.0, Z1 = 18, Z2 = 21.5, Z3 = 31.5;
  const Y0 = 2.9, H = 2.6, TOP = 19.6, LOSA = 19.2, RT = 16.9;

  // underside panel (boxes have no bottom face)
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ===== FRONT BLOCK =====
  caja(0, W, Y0, LOSA, B, Z1, 'liso', TAN);
  techo(0.2, W - 0.2, B, Z1 - 0.2, LOSA + 0.01, 'concreto', TECHO);
  caja(4.25, 15.75, Y0, LOSA, F + 0.15, B, 'ladrillo', LAD);
  bajo(0, W, F, Z1, Y0 - 0.01, 'liso', 0x8d8983);

  // side fins framing the balconies
  for (const [a, b] of [[0, 0.25], [W - 0.25, W]]) {
    caja(a, b, 0, TOP, F, B, 'liso', TAN);
    pano('frente', a, b, 0, TOP, F - 0.01, 'ladrillo', LAD);
  }
  pano('der', F, B, Y0, 18.6, 0.26, 'ladrillo', LAD);
  pano('izq', F, B, Y0, 18.6, W - 0.26, 'ladrillo', LAD);

  // brick pilasters
  for (const x of [4.25, 9.65, 15.05]) caja(x, x + 0.7, Y0, 18.55, F, F + 0.15, 'ladrillo', LAD);
  // brick band under the first windows and top band
  caja(4.95, 15.05, Y0, 3.85, F, F + 0.15, 'ladrillo', LAD);
  pano('frente', 4.25, 15.75, Y0, 3.12, F - 0.01, 'ladrillo', LADOSC);
  caja(0.25, W - 0.25, 18.6, TOP, F, B, 'ladrillo', LAD);
  bajo(0.25, 4.25, F, B, 18.59, 'liso', 0xa9a59c);
  bajo(15.75, W - 0.25, F, B, 18.59, 'liso', 0xa9a59c);
  caja(4.25, 15.75, TOP, 19.9, F, F + 0.3, 'ladrillo', LAD);
  caja(0, W, TOP, TOP + 0.06, F, F + 0.25, 'concreto', 0xa58a72);
  // parapets
  caja(0, 0.2, LOSA, TOP, B, Z1, 'liso', TAN);
  caja(W - 0.2, W, LOSA, TOP, B, Z1, 'liso', TAN);
  caja(0.2, W - 0.2, LOSA, TOP, Z1 - 0.2, Z1, 'ladrillo', LAD);

  // six upper storeys
  for (let i = 0; i < 6; i++) {
    const y = Y0 + H * i;
    // window bays
    [4.95, 10.35].forEach((x, k) => {
      const w0 = y + 1.0, w1 = y + 2.65;
      const xm = x + 2.35;
      const gA = VID[(i * 3 + k) % 4], gB = VID[(i + k * 2 + 1) % 4];
      ventana('frente', x + 0.03, xm - 0.04, w0, w1, F + 0.15, {vidrio: gA, marco: ALU, grosor: 0.06, saliente: 0.06});
      ventana('frente', xm + 0.04, x + 4.67, w0, w1, F + 0.15, {vidrio: gB, marco: ALU, grosor: 0.06, saliente: 0.06});
      // narrow opening sashes beside the central mullion, and low rail
      const p = F + 0.1;
      pano('frente', xm - 0.56, xm - 0.49, w0 + 0.05, w1 - 0.05, p, 'metal', ALU);
      pano('frente', xm + 0.49, xm + 0.56, w0 + 0.05, w1 - 0.05, p, 'metal', ALU);
      pano('frente', x + 0.08, xm - 0.08, w0 + 0.3, w0 + 0.35, p, 'metal', ALU);
      pano('frente', xm + 0.08, x + 4.62, w0 + 0.3, w0 + 0.35, p, 'metal', ALU);
      // concrete spandrel above
      if (i < 5) caja(x, x + 4.7, w1, w1 + 0.95, F + 0.05, F + 0.15, 'concreto', CON);
      else caja(x, x + 4.7, w1, 18.6, F, F + 0.15, 'ladrillo', LAD);
    });
    // recessed balconies
    [[0.25, 4.25], [15.75, 19.75]].forEach(([a, b], k) => {
      caja(a, b, y, y + 0.7, F, B, 'concreto', CON);
      bajo(a, b, F, B, y - 0.02, 'liso', 0xa9a59c);
      const izquierda = k === 0;
      pano(izquierda ? 'izq' : 'der', F + 0.15, B, y + 0.7, i < 5 ? y + H : 18.6,
        izquierda ? 4.24 : 15.76, 'ladrillo', LAD);
      pano('frente', a, b, y + 0.7, i < 5 ? y + H : 18.6, B - 0.01, 'ladrillo', LAD);
      const d0 = izquierda ? a + 0.75 : a + 0.15;
      ventana('frente', d0, d0 + 3.1, y + 0.72, y + 2.5, B - 0.02,
        {vidrio: VID[(i + k + 1) % 4], marco: ALU, grosor: 0.06, saliente: 0.05, nx: 3});
      baranda('frente', a, b, y + 0.7, F + 0.08, {alto: 0.85, color: 0xb4b6b4, cada: 1.0});
      for (let r = 1; r < 6; r++)
        caja(a, b, y + 0.7 + r * 0.13, y + 0.725 + r * 0.13, F + 0.07, F + 0.095, 'metal', 0xb4b6b4);
    });
  }

  // ===== OPEN GROUND FLOOR =====
  caja(0, 0.3, 0, Y0, B, Z1, 'liso', TAN);
  caja(W - 0.3, W, 0, Y0, B, Z1, 'liso', TAN);
  pano('der', F, 10, 0, Y0, 0.31, 'ladrillo', LADOSC);
  pano('izq', F, 10, 0, Y0, W - 0.31, 'ladrillo', LADOSC);
  caja(0.3, W - 0.3, 0, Y0, 10, Z1, 'ladrillo', LADOSC);
  // brick piers
  caja(0.3, 1.0, 0, Y0, F + 0.2, F + 1.0, 'ladrillo', LAD);
  caja(W - 1.0, W - 0.3, 0, Y0, F + 0.2, F + 1.0, 'ladrillo', LAD);
  for (const x of [4.25, 9.65, 15.05]) {
    caja(x, x + 0.7, 0, Y0, F + 0.2, F + 0.9, 'ladrillo', LAD);
    caja(x, x + 0.7, 0, Y0, 8, 8.7, 'ladrillo', LAD);
  }
  // low brick wall beside the ramp
  caja(4.4, 4.75, 0, 1.0, F + 0.9, 10, 'ladrillo', LAD);
  // dark ramp opening on the left
  pano('frente', 1.0, 4.2, 0, 2.6, 9.98, 'liso', 0x2a2625);
  // louvred garage door
  pano('frente', 5.4, 9.4, 0, 2.6, 9.97, 'metal', OSC);
  for (let k = 0; k < 13; k++)
    caja(5.45, 9.35, 0.1 + k * 0.19, 0.18 + k * 0.19, 9.92, 9.97, 'metal', 0x6b625c);
  caja(5.25, 5.4, 0, 2.7, 9.88, 10, 'liso', 0xb5afa6);
  caja(9.4, 9.55, 0, 2.7, 9.88, 10, 'liso', 0xb5afa6);
  // glazed lobby entrance
  ventana('frente', 10.5, 14.8, 0.05, 2.6, 9.98, {vidrio: 0x4d5a60, marco: 0x55524e, nx: 4});
  ventana('frente', 15.9, 18.8, 0.9, 2.5, 9.98, {vidrio: 0x5c686d, marco: ALU, nx: 2});

  // ===== SLOPING SIDE WALLS OF THE FORECOURT =====
  for (const [a, b, dentro] of [[0, 0.25, 'der'], [W - 0.25, W, 'izq']]) {
    caja(a, b, 0, 2.5, 0, F, 'liso', TAN);
    const yA = 2.9, yB = 5.2;
    for (const x of [a, b])
      cuad([x, 2.5, 0], [x, 2.5, F], [x, yB, F], [x, yA, 0], 'liso', TAN);
    cuad([a, 2.5, 0], [b, 2.5, 0], [b, yA, 0], [a, yA, 0], 'liso', TAN);
    inclinado(a, b, yA, 0, yB, F, 'concreto', TAN2);
    pano(dentro, 0, F, 0, 0.9, dentro === 'der' ? b + 0.01 : a - 0.01, 'ladrillo', LAD);
    pano('frente', a, b, 0, 0.9, -0.01, 'ladrillo', LAD);
  }

  // ===== NARROW CORE BETWEEN BLOCKS =====
  const C0 = 3.6, C1 = 16.4;
  caja(C0, C1, 0, 20.1, Z1, Z2, 'ladrillo', LAD);
  techo(C0, C1, Z1, Z2, 20.11, 'concreto', TECHO);
  caja(5, 6.2, 20.1, 20.8, 18.8, 20, 'ladrillo', LAD);
  caja(13.4, 14.4, 20.1, 20.6, 18.8, 19.8, 'ladrillo', LAD);
  // light-well boundary walls
  caja(0, 0.25, 0, 5, Z1, Z2, 'liso', TAN);
  caja(W - 0.25, W, 0, 5, Z1, Z2, 'liso', TAN);
  // brick back face of the front block inside the wells
  pano('fondo', 0.02, C0, Y0, TOP, Z1 + 0.01, 'ladrillo', LAD);
  pano('fondo', C1, W - 0.02, Y0, TOP, Z1 + 0.01, 'ladrillo', LAD);

  // ===== REAR BLOCK (one storey lower) =====
  caja(0, W, 0, RT, Z2, Z3, 'liso', TAN);
  techo(0.05, W - 0.05, Z2, Z3, RT + 0.01, 'concreto', TECHO);
  pano('frente', 0.02, C0, 0, RT, Z2 - 0.01, 'ladrillo', LAD);
  pano('frente', C1, W - 0.02, 0, RT, Z2 - 0.01, 'ladrillo', LAD);
  pano('fondo', 0.02, W - 0.02, 0, RT, Z3 + 0.01, 'ladrillo', LAD);
  // brick rooftop room and terrace railings
  caja(C0, C1, RT, 19.4, Z2, 25, 'ladrillo', LAD);
  techo(C0, C1, Z2, 25, 19.41, 'concreto', TECHO);
  ventana('fondo', 5, 9, RT + 0.1, RT + 2.1, 25, {vidrio: VID[1], marco: ALU, nx: 3});
  ventana('fondo', 11, 15, RT + 0.1, RT + 2.1, 25, {vidrio: VID[1], marco: ALU, nx: 3});
  caja(0, C0, RT, RT + 0.45, Z2, Z2 + 0.2, 'ladrillo', LAD);
  caja(C1, W, RT, RT + 0.45, Z2, Z2 + 0.2, 'ladrillo', LAD);
  const rej = {alto: 1.05, color: 0x59636b, cada: 0.5};
  baranda('der', Z2 + 0.2, Z3 - 0.05, RT, W - 0.1, rej);
  baranda('izq', Z2 + 0.2, Z3 - 0.05, RT, 0.1, rej);
  baranda('fondo', 0.1, W - 0.1, RT, Z3 - 0.1, rej);

  // windows inside the side wells
  for (let i = 0; i < 6; i++) {
    const y = Y0 + H * i + 0.95;
    const g = VID[(i + 1) % 4];
    if (i < 5) {
      for (const a of [1.0, 17.2]) {
        ventana('frente', a, a + 1.8, y, y + 1.45, Z2 - 0.02, {vidrio: g, marco: ALU, nx: 2});
        caja(a - 0.05, a + 1.85, y - 0.1, y, Z2 - 0.1, Z2, 'concreto', CON);
      }
    }
    ventana('izq', 19, 20.5, y + 0.2, y + 1.3, C0, {vidrio: VID[3], marco: ALU, nx: 2});
    ventana('der', 19, 20.5, y + 0.2, y + 1.3, C1, {vidrio: VID[3], marco: ALU, nx: 2});
  }

  // back facade: inferred, same rhythm as the front
  rejilla(0.6, W - 0.6, Y0, Y0 + H * 5, 4, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.95, y0 + 2.45, Z3 + 0.02,
      {vidrio: VID[(i + j) % 4], marco: ALU, nx: 3});
    pano('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.1, y0 + 0.9, Z3 + 0.03, 'concreto', CON);
  });
  for (const a of [1.2, 6, 10.8, 15.6])
    ventana('fondo', a, a + 3.2, 0.1, 2.3, Z3 + 0.02, {vidrio: VID[3], marco: ALU, nx: 3});

  // low rear patio walls
  caja(0, 0.2, 0, 2.8, Z3, 34, 'liso', TAN);
  caja(W - 0.2, W, 0, 2.8, Z3, 34, 'liso', TAN);
  caja(0.2, W - 0.2, 0, 2.8, 33.8, 34, 'liso', TAN);
}
