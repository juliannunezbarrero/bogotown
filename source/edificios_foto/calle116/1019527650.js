export const medidas = { ancho: 10.2, fondo: 27.1, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 27.1;
  const NEGRO = 0x25262a, NEGRO2 = 0x303136, OSC = 0x17181a, ROJO = 0x7d3029;
  const ORO = 0xc4963a, NARANJA = 0xd6a35b, GRIS = 0xb9b8b2, BLANCO = 0xd8dad8;
  const xa = 1.6, xb = 8.55;          // bay opening
  const yP = 4.4, yV = 6.0, yB = 7.4, yT = 9.0;
  const zF = 1.2, zR = 6.5;           // front block depth, workshop recess depth
  const roofF = 6.6, roofB = 5.6;     // sloping roof heights, front and back
  const yr = z => roofF + (roofB - roofF) * (z - zF) / (D - zF);

  // ---------- FRONT BLOCK ----------
  caja(0, 0.14, 0, yT, 0, zF, 'liso', ROJO);
  caja(0.14, xa, 0, yV, 0, zF, 'liso', NEGRO);
  caja(xb, W, 0, yV, 0, zF, 'liso', NEGRO);
  caja(0.14, W, yV, yT, 0, zF, 'liso', NEGRO);
  caja(xa, xb, yP, yV, 0.28, zF, 'liso', OSC);

  // clerestory: four large panes with white frames
  const pw = (xb - xa) / 4;
  for (let i = 0; i < 4; i++) {
    ventana('frente', xa + i * pw, xa + (i + 1) * pw, yP + 0.08, yV - 0.02, 0.27,
      {vidrio: 0x8fa09f, marco: BLANCO, grosor: 0.07, saliente: 0.08});
  }
  caja(xa, xb, yP - 0.1, yP + 0.08, 0.1, 0.4, 'metal', BLANCO);

  // left pier relief
  caja(0.14, 0.42, 0, yV, -0.08, 0, 'liso', NEGRO2);
  caja(1.32, xa, 0, yV, -0.08, 0, 'liso', NEGRO2);
  caja(0.14, xa, 0, 0.4, -0.12, 0, 'liso', OSC);

  // right pillar with stepped mouldings
  caja(xb, xb + 0.3, 0, yV, -0.08, 0, 'liso', NEGRO2);
  caja(W - 0.3, W, 0, yV, -0.08, 0, 'liso', NEGRO2);
  caja(xb + 0.3, W - 0.3, 0, 0.5, -0.12, 0, 'liso', NEGRO2);
  for (let k = 0; k < 3; k++) {
    caja(xb + 0.42, W - 0.42, 0.75 + k * 1.75, 2.25 + k * 1.75, -0.05, 0, 'liso', 0x292a2f);
  }
  caja(xb - 0.06, W, yV - 0.2, yV, -0.16, 0, 'liso', NEGRO2);
  caja(xb + 0.68, xb + 0.97, 3.5, 3.79, -0.08, -0.05, 'liso', 0xb8705c);
  caja(xb + 0.68, xb + 0.97, 2.62, 2.72, -0.03, 0, 'liso', BLANCO);

  // black band mouldings
  caja(0.14, W, yV, yV + 0.12, -0.1, 0, 'liso', NEGRO2);
  caja(0.14, W, yB - 0.12, yB, -0.1, 0, 'liso', OSC);

  // ---------- SIGN BAND ----------
  caja(0.14, W, yB, yT, -0.14, 0, 'liso', NARANJA);
  const grad = [0xc9b5a4, 0xccb39b, 0xceb090, 0xd0ad84, 0xd2a977, 0xd4a66a];
  const gw = (3.9 - 0.14) / grad.length;
  for (let i = 0; i < grad.length; i++) {
    pano('frente', 0.14 + i * gw, 0.14 + (i + 1) * gw, yB, yT, -0.15, 'liso', grad[i]);
  }
  caja(0, 0.16, yB - 0.3, yT, -0.17, 0, 'liso', ORO);
  caja(0.16, W, yT - 0.07, yT, -0.18, 0, 'liso', 0xd9c3a0);
  aviso('frente', 4.0, 10.05, 7.62, 8.78, -0.16, 'Tullanta.com', {fondo: NARANJA, tinta: 0x1d1c1e});

  // gold icons: oil can, tyre, battery
  const zi = -0.05, yi = 6.72;
  caja(5.05, 5.5, yi - 0.14, yi + 0.1, zi, 0, 'liso', NARANJA);
  caja(5.18, 5.36, yi + 0.1, yi + 0.18, zi, 0, 'liso', NARANJA);
  cuad([5.5, yi - 0.08, zi], [5.82, yi + 0.13, zi], [5.8, yi + 0.18, zi], [5.5, yi + 0.06, zi], 'liso', NARANJA);
  caja(4.9, 5.05, yi - 0.02, yi + 0.08, zi, 0, 'liso', NARANJA);
  const R = 0.25, cx = 7.35;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([cx + R * Math.cos(a), yi + R * Math.sin(a), zi],
         [cx + R * Math.cos(b), yi + R * Math.sin(b), zi],
         [cx + 0.11 * Math.cos(b), yi + 0.11 * Math.sin(b), zi],
         [cx + 0.11 * Math.cos(a), yi + 0.11 * Math.sin(a), zi], 'liso', NARANJA);
  }
  caja(cx - 0.06, cx + 0.06, yi - 0.06, yi + 0.06, zi, 0, 'liso', NARANJA);
  caja(cx, cx + 0.42, yi - 0.27, yi - 0.19, zi, 0, 'liso', NARANJA);
  caja(9.12, 9.68, yi - 0.24, yi + 0.1, zi, 0, 'liso', NARANJA);
  caja(9.2, 9.32, yi + 0.1, yi + 0.2, zi, 0, 'liso', NARANJA);
  caja(9.48, 9.6, yi + 0.1, yi + 0.2, zi, 0, 'liso', NARANJA);
  caja(9.22, 9.58, yi - 0.09, yi - 0.04, zi - 0.02, zi, 'liso', NEGRO);

  // raised gold parapet behind the sign
  caja(7.2, W - 0.08, 5.6, 9.32, zF, 2.7, 'liso', 0xb08a3e);
  caja(7.05, W, 9.32, 9.5, zF - 0.15, 2.85, 'liso', ORO);

  // ---------- REAR HALL ----------
  caja(0, W, 0, 5.5, zR, D, 'liso', ROJO);
  caja(0, 0.2, 0, 5.5, zF, zR, 'liso', ROJO);
  caja(W - 0.2, W, 0, 5.5, zF, zR, 'liso', ROJO);
  caja(0.2, W - 0.2, yP, 5.5, zF, zR, 'liso', OSC);
  for (const x of [0, W]) {
    cuad([x, 5.5, zF], [x, 5.5, D], [x, roofB, D], [x, roofF, zF], 'liso', ROJO);
  }
  pano('fondo', 0, W, 5.5, roofB, D, 'liso', ROJO);

  // sloping sheet roof, seams, skylights and light copings
  inclinado(0, W, roofF, zF, roofB, D, 'metal', 0xa3a7a8);
  for (let i = 1; i < 17; i++) {
    const x = i * 0.6;
    inclinado(x - 0.03, x + 0.03, roofF + 0.03, zF, roofB + 0.03, D, 'metal', 0x858a8c);
  }
  for (const z of [7, 13, 19]) {
    for (const x of [2.43, 6.63]) {
      inclinado(x, x + 1.14, yr(z) + 0.04, z, yr(z + 3) + 0.04, z + 3, 'vidrio', 0xb9c8ca);
    }
  }
  for (const x of [0, W - 0.22]) {
    inclinado(x, x + 0.22, roofF + 0.07, zF, roofB + 0.07, D, 'concreto', GRIS);
  }
  for (const x of [0, W]) {
    cuad([x, roofF - 0.1, zF], [x, roofB - 0.1, D], [x, roofB + 0.07, D], [x, roofF + 0.07, zF], 'concreto', GRIS);
  }
  caja(0, W, roofB - 0.12, roofB + 0.07, D - 0.2, D, 'concreto', GRIS);

  // parapet caps and rear bracing
  caja(0, W, yT, yT + 0.06, 0, zF - 0.15, 'metal', 0x9a8a6c);
  for (const x of [1.2, 3.6, 6.0]) {
    caja(x, x + 0.12, 6.3, 8.6, zF, zF + 0.15, 'metal', 0x6c6f72);
  }

  // back facade: service door and high windows
  caja(0, W, 0, 0.35, D - 0.02, D, 'concreto', 0x77736c);
  pano('fondo', 1.2, 2.3, 0, 2.2, D, 'metal', 0x4b4e52);
  rejilla(3.2, 9.4, 3.4, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: 0x6f7f84, marco: 0x55585b, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});

  // ---------- OPEN WORKSHOP RECESS ----------
  techo(0.2, W - 0.2, zF, zR, 0.02, 'concreto', 0x74716b);
  techo(xa, xb, 0, zF, 0.02, 'concreto', 0x85817a);
  pano('frente', 0.2, W - 0.2, 0, yP, zR - 0.02, 'liso', 0x292b2e);
  pano('der', zF, zR, 0, yP, 0.22, 'liso', 0x34363a);
  pano('izq', zF, zR, 0, yP, W - 0.22, 'liso', 0x34363a);
  // roller shutter boxes and guides
  caja(xa, xb, yP - 0.38, yP - 0.1, 0.5, zF, 'metal', 0x3a3c40);
  caja(xa, xa + 0.08, 0, yP - 0.1, 0.3, 0.45, 'metal', 0x6b6e72);
  caja(xb - 0.08, xb, 0, yP - 0.1, 0.3, 0.45, 'metal', 0x8b8e90);
  // tyre and parts racks on the back wall
  for (let i = 0; i <= 4; i++) {
    const x = 4.7 + i * 1.1;
    caja(x, x + 0.07, 0, 3.7, zR - 0.6, zR - 0.02, 'metal', 0x4b4d50);
  }
  for (let j = 0; j < 4; j++) {
    const y = 0.4 + j * 1.0;
    caja(4.7, 9.17, y, y + 0.07, zR - 0.6, zR - 0.02, 'metal', 0x55585b);
    if (j < 3) for (let i = 0; i < 12; i++) {
      const x = 4.84 + i * 0.355;
      caja(x, x + 0.23, y + 0.07, y + 0.68, zR - 0.55, zR - 0.05, 'liso', i % 4 === 3 ? 0x4a3b36 : 0x111214);
    }
  }
  // red scissor lift
  caja(1.9, 4.3, 0, 0.16, 3.0, 5.2, 'metal', 0x8e2822);
  caja(2.1, 2.3, 0.16, 0.95, 3.3, 4.9, 'metal', 0xa52f27);
  caja(3.9, 4.1, 0.16, 0.95, 3.3, 4.9, 'metal', 0xa52f27);
  caja(1.8, 4.4, 0.95, 1.12, 3.0, 5.2, 'metal', 0xb0342b);
  // interior light tubes
  for (const x of [2.6, 5.0, 7.4]) {
    caja(x, x + 1.2, yP - 0.08, yP, 2.8, 2.95, 'liso', 0xeef0ea);
  }
}
