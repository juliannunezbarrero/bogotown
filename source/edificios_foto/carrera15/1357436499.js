export const medidas = { ancho: 49.2, fondo: 21.6, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa3998a, FIN = 0xaaa091, SPAN = 0x9a8468, MUL = 0x7d6c58, SIDE = 0xaaa59b;
  const DARK = 0x2e2c2a, GLASS = 0x56636d, GLASS2 = 0x7f8c94, GREEN = 0x2f7f6c;
  const XL = 0.1, XR = 49.15, FW = 0.55, N = 8;
  const PASO = (XR - XL - FW) / N;
  const ZB = 20.1;

  // Body in three depth layers that follow the slightly tapering lot
  function cuerpo(y0, y1, zf, col){
    if (zf < 2) caja(XL, XR, y0, y1, zf, 2, 'concreto', col);
    caja(0.55, 48.9, y0, y1, 2, 10, 'concreto', col);
    caja(1.02, 48.68, y0, y1, 10, ZB, 'concreto', col);
  }
  cuerpo(0, 4.0, 1.6, 0x77716a);
  cuerpo(4.0, 13.7, 0.5, SIDE);
  cuerpo(13.7, 16.5, 2, SIDE);
  cuerpo(16.5, 17.0, 0.7, CON);

  // Projecting fins, with a chamfered foot over the pavement
  for (let i = 0; i <= N; i++){
    const a = XL + i * PASO, b = a + FW;
    caja(a, b, 0, 4.0, 0.8, 1.7, 'concreto', 0x8a8378);
    const A = [[0.6, 4.0], [-0.2, 4.0], [-0.8, 5.1], [0.6, 5.1]];
    cuad([a, A[0][1], A[0][0]], [a, A[1][1], A[1][0]], [a, A[2][1], A[2][0]], [a, A[3][1], A[3][0]], 'concreto', FIN);
    cuad([b, A[0][1], A[0][0]], [b, A[1][1], A[1][0]], [b, A[2][1], A[2][0]], [b, A[3][1], A[3][0]], 'concreto', FIN);
    cuad([a, 4.0, -0.2], [b, 4.0, -0.2], [b, 5.1, -0.8], [a, 5.1, -0.8], 'concreto', FIN);
    cuad([a, 4.0, -0.2], [b, 4.0, -0.2], [b, 4.0, 0.6], [a, 4.0, 0.6], 'concreto', 0x7d766c);
    caja(a, b, 5.1, 13.7, -0.8, 0.6, 'concreto', FIN);
    caja(a, b, 13.7, 17.6, -0.8, 2.0, 'concreto', FIN);
  }

  for (let i = 0; i < N; i++){
    const a = XL + i * PASO + FW, b = XL + (i + 1) * PASO;
    const w = (b - a) / 4, m = (a + b) / 2;

    // Horizontal concrete beams between fins
    caja(a, b, 4.0, 4.5, 0.0, 0.5, 'concreto', CON);
    caja(a, b, 7.0, 7.75, 0.0, 0.5, 'concreto', SPAN);
    caja(a, b, 10.05, 10.8, 0.0, 0.5, 'concreto', SPAN);
    caja(a, b, 13.1, 14.1, 0.0, 0.5, 'concreto', SPAN);
    caja(a, b, 16.3, 17.05, 0.5, 0.9, 'concreto', SPAN);

    // Second storey: large panes, some covered from inside
    const tapado = i === 0 || i === 2;
    ventana('frente', a + 0.05, m - 0.04, 4.55, 6.95, 0.5, {vidrio: tapado ? 0x65503f : GLASS, marco: 0x4a4038, grosor: 0.09});
    ventana('frente', m + 0.04, b - 0.05, 4.55, 6.95, 0.5, {vidrio: tapado ? 0x5c4a3b : (i % 3 === 1 ? 0x48515a : GLASS2), marco: 0x4a4038, grosor: 0.09});

    // Third and fourth storeys: narrow vertical windows between deep mullions
    for (let f = 0; f < 2; f++){
      const y0 = f ? 10.8 : 7.75, y1 = f ? 13.1 : 10.05;
      rejilla(a, b, y0, y1, 4, 1, (c0, c1, d0, d1, j) => {
        const claro = (i * 3 + j * 2 + f) % 5 < 2;
        pano('frente', c0, c1, d0, d0 + 0.42, 0.46, 'liso', 0x51483f);
        ventana('frente', c0 + 0.1, c1 - 0.1, d0 + 0.44, d1 - 0.03, 0.5, {vidrio: claro ? 0xa3adb2 : GLASS, marco: 0x3d3732, nx: 2});
      });
      for (let j = 1; j < 4; j++){
        const x = a + j * w;
        caja(x - 0.09, x + 0.09, y0 - 0.3, y1, -0.12, 0.5, 'concreto', MUL);
      }
    }
    // Exposed joist ends under the terrace beam
    for (let j = 1; j < 4; j++){
      const x = a + j * w;
      caja(x - 0.09, x + 0.09, 13.1, 13.55, -0.15, 0.1, 'concreto', MUL);
      caja(x - 0.07, x + 0.07, 14.1, 16.4, 0.55, 0.72, 'concreto', MUL);
      caja(x - 0.07, x + 0.07, 13.7, 14.1, 0.45, 0.72, 'concreto', MUL);
    }

    // Set-back top storey with its terrace
    rejilla(a, b, 13.85, 16.4, 4, 1, (c0, c1, d0, d1, j) => {
      ventana('frente', c0 + 0.05, c1 - 0.05, d0, d1, 2, {vidrio: (i + j) % 3 ? 0x4a555e : GLASS2, marco: 0x3a3531, ny: 2});
    });
    baranda('frente', a, b, 14.1, 0.2, {alto: 0.75, color: 0x3a3632, cada: 0.45});

    // Ground floor: green sign band and recessed shopfronts
    caja(a, b, 3.1, 4.0, 0.95, 1.6, 'liso', GREEN);
    pano('frente', a, b, 3.1, 3.18, 0.93, 'liso', 0xd5ddd7);
    if (i === 0 || i === 4 || i === 7){
      // glazed shop with a door
      ventana('frente', a + 0.1, a + 3.6, 0.45, 3.0, 1.6, {vidrio: 0x3f4c50, marco: 0x55585a, nx: 3});
      ventana('frente', a + 3.75, b - 0.1, 0.05, 3.0, 1.6, {vidrio: 0x38454a, marco: 0x55585a, nx: 2});
      caja(a, a + 3.7, 0, 0.45, 1.45, 1.6, 'concreto', 0x5e5750);
    } else if (i === 2 || i === 6){
      // roller shutters
      for (let k = 0; k < 2; k++){
        const s0 = k ? m + 0.1 : a + 0.1, s1 = k ? b - 0.1 : m - 0.1;
        caja(s0, s1, 0, 3.05, 1.5, 1.6, 'metal', 0x5d605f);
        for (let q = 1; q < 9; q++) pano('frente', s0, s1, q * 0.34, q * 0.34 + 0.04, 1.48, 'metal', 0x414443);
      }
    } else {
      // dark glazing over a low base with entrance
      ventana('frente', a + 0.1, b - 1.7, 1.15, 3.0, 1.6, {vidrio: 0x46534f, marco: 0x3b3e3c, nx: 4});
      caja(a, b - 1.65, 0, 1.1, 1.4, 1.6, 'concreto', 0x6b5443);
      ventana('frente', b - 1.55, b - 0.1, 0.05, 3.0, 1.6, {vidrio: 0x2f393b, marco: 0x8a8d8c, nx: 2});
    }
  }

  // Signs
  const bx = i => XL + i * PASO + FW;
  for (const i of [1, 3, 4, 5]) aviso('frente', bx(i) + 1.2, bx(i) + 4.2, 3.25, 3.92, 0.92, 'Notaría', {fondo: GREEN, tinta: 0xe9f2ec});
  caja(bx(2) + 0.2, bx(2) + 5.2, 2.4, 3.08, 1.2, 1.6, 'liso', 0x3a2a22);
  aviso('frente', bx(2) + 0.2, bx(2) + 5.2, 2.4, 3.08, 1.18, 'LA MEJOR', {fondo: 0x3a2a22, tinta: 0xf08a35});
  caja(bx(5) + 0.3, bx(5) + 1.8, 1.4, 2.9, 1.2, 1.6, 'liso', 0x292827);
  aviso('frente', bx(5) + 0.4, bx(5) + 1.7, 1.5, 2.8, 1.18, 'BON', {fondo: 0xf0eee8, tinta: 0x252525});
  // Blue and white banner hung on the second storey
  caja(bx(3) + 0.3, bx(3) + 3.2, 4.1, 4.75, -0.06, 0.02, 'liso', 0x2b4b9b);
  caja(bx(3) + 3.2, bx(3) + 4.8, 4.1, 4.75, -0.06, 0.02, 'liso', 0xe3e5e8);

  // Party walls: blank concrete with visible slab lines
  for (const y of [4.0, 7.2, 10.25, 13.3]){
    pano('izq', 2, 10, y, y + 0.35, 0.53, 'concreto', 0x8d877d);
    pano('izq', 10, ZB, y, y + 0.35, 1.0, 'concreto', 0x8d877d);
    pano('der', 2, 10, y, y + 0.35, 48.92, 'concreto', 0x8d877d);
    pano('der', 10, ZB, y, y + 0.35, 48.7, 'concreto', 0x8d877d);
  }

  // Back facade: plain and regular
  const pisos = [[4.9, 6.7], [8.1, 9.9], [11.1, 12.9], [14.2, 16.0]];
  for (const [y0, y1] of pisos){
    rejilla(2.5, 47.5, y0, y1, 12, 1, (c0, c1, d0, d1) => {
      ventana('fondo', c0 + 0.55, c1 - 0.55, d0, d1, ZB, {vidrio: GLASS, marco: 0x4a4640, nx: 2});
    });
  }
  for (const y of [4.0, 7.2, 10.25, 13.3]) pano('fondo', 1.02, 48.68, y, y + 0.35, ZB + 0.02, 'concreto', 0x8d877d);
  caja(8, 10.4, 0, 2.6, ZB - 0.1, ZB + 0.05, 'metal', 0x55595a);
  caja(30, 33.5, 0, 3.0, ZB - 0.1, ZB + 0.05, 'metal', 0x606463);

  // Roof: membrane, parapets, stair core, tank and skylights
  techo(0.8, 48.6, 2.1, 10, 17.02, 'liso', 0x77736c);
  techo(1.2, 48.5, 10, 19.9, 17.02, 'liso', 0x77736c);
  caja(0.55, 0.8, 17, 17.45, 2, 10, 'concreto', CON);
  caja(48.65, 48.9, 17, 17.45, 2, 10, 'concreto', CON);
  caja(1.02, 1.27, 17, 17.45, 10, ZB, 'concreto', CON);
  caja(48.43, 48.68, 17, 17.45, 10, ZB, 'concreto', CON);
  caja(1.27, 48.43, 17, 17.45, ZB - 0.25, ZB, 'concreto', CON);
  caja(21, 27, 17, 19.1, 11, 16, 'concreto', SIDE);
  caja(20.8, 27.2, 19.1, 19.3, 10.8, 16.2, 'concreto', CON);
  ventana('frente', 22, 23, 17.1, 19.0, 11, {vidrio: 0x3b4448, marco: 0x55585a});
  caja(34, 36.5, 17, 18.5, 13, 15.5, 'concreto', 0x96918a);
  for (const x of [9, 14, 40]){
    caja(x, x + 2.2, 17, 17.35, 8, 11, 'concreto', CON);
    techo(x + 0.15, x + 2.05, 8.15, 10.85, 17.37, 'vidrio', GLASS2);
  }
}
