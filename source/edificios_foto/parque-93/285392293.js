export const medidas = { ancho: 23.6, fondo: 34.6, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.6, D = 34.6;
  const PIEDRA = 0xa8a196, PIEDRA2 = 0xb3aca0, JUNTA = 0x8b857b, REMATE = 0x5a5650;
  const MARCO = 0x55524d, VID = 0x8fa0aa, OSC = 0x2c3032, MADERA = 0x5a2e1c;
  const LAD = 0x9a5f45, ACERO = 0xa4a7a8;
  const ZB = 9;            // depth of the banded front block
  const S = 3.4, H = 3.0, BANDA = 1.3, N = 5, ROOF = 19.0, TOP = 19.7;

  // ---------- Main volumes ----------
  caja(1.9, W - 1.9, S, ROOF - 0.05, 0.3, ZB, 'concreto', PIEDRA2);
  caja(0.3, W - 0.3, S, ROOF - 0.08, 2.0, ZB - 0.05, 'concreto', PIEDRA2);
  caja(1.0, W - 1.0, 0, ROOF, ZB - 0.1, D - 0.3, 'concreto', PIEDRA2);

  // ---------- Stone bands of the front block ----------
  for (let k = 0; k <= N; k++) {
    const y0 = S + k * H;
    const y1 = k === N ? ROOF : y0 + BANDA;
    caja(0.05, W - 0.05, y0, y1, 0.05, ZB, 'concreto', PIEDRA);
    if (k < N) caja(0, W, y1 - 0.02, y1 + 0.05, 0, ZB, 'metal', REMATE);
    for (let j = 1; j <= 3; j++) {
      const yj = y0 + j * 0.325;
      if (yj + 0.02 > y1) continue;
      pano('frente', 0.05, W - 0.05, yj, yj + 0.02, 0.035, 'liso', JUNTA);
      pano('izq', 0.05, ZB, yj, yj + 0.02, 0.035, 'liso', JUNTA);
      pano('der', 0.05, ZB, yj, yj + 0.02, W - 0.035, 'liso', JUNTA);
    }
    // rear bands
    caja(0.95, W - 0.95, y0, y1, D - 0.5, D - 0.02, 'concreto', PIEDRA);
  }

  // ---------- Parapets and roof ----------
  caja(0.05, W - 0.05, ROOF, TOP, 0.05, 0.3, 'concreto', PIEDRA);
  caja(0.05, 0.3, ROOF, TOP, 0.3, ZB, 'concreto', PIEDRA);
  caja(W - 0.3, W - 0.05, ROOF, TOP, 0.3, ZB, 'concreto', PIEDRA);
  caja(0.3, 1.25, ROOF, TOP, ZB - 0.25, ZB, 'concreto', PIEDRA);
  caja(W - 1.25, W - 0.3, ROOF, TOP, ZB - 0.25, ZB, 'concreto', PIEDRA);
  caja(1.0, 1.25, ROOF, TOP, ZB, D - 0.02, 'concreto', PIEDRA);
  caja(W - 1.25, W - 1.0, ROOF, TOP, ZB, D - 0.02, 'concreto', PIEDRA);
  caja(1.25, W - 1.25, ROOF, TOP, D - 0.27, D - 0.02, 'concreto', PIEDRA);
  caja(0, W, TOP, TOP + 0.06, 0, 0.34, 'metal', REMATE);
  caja(0, 0.34, TOP, TOP + 0.06, 0.34, ZB, 'metal', REMATE);
  caja(W - 0.34, W, TOP, TOP + 0.06, 0.34, ZB, 'metal', REMATE);
  techo(0.3, W - 0.3, 0.3, ZB - 0.25, ROOF + 0.03, 'concreto', 0x85817a);
  techo(1.25, W - 1.25, ZB - 0.25, D - 0.27, ROOF + 0.03, 'concreto', 0x85817a);
  // lift core, plant and skylights
  caja(9.2, 14.4, ROOF, 21.5, 14, 20, 'concreto', PIEDRA2);
  caja(9.1, 14.5, 21.45, 21.6, 13.9, 20.1, 'liso', REMATE);
  ventana('frente', 10, 11, ROOF + 0.1, 21.1, 14, {vidrio: OSC, marco: MARCO});
  caja(15.6, 17.4, ROOF, 20.3, 15, 17, 'liso', 0xb9b9b4);
  caja(6.0, 7.8, ROOF, 20.3, 15, 17, 'liso', 0xb9b9b4);
  caja(4, 7, ROOF, ROOF + 0.35, 23, 26, 'vidrio', VID);
  caja(16.6, 19.6, ROOF, ROOF + 0.35, 23, 26, 'vidrio', VID);

  // ---------- Upper floors ----------
  const P0 = 11.05, P1 = 12.55; // central stone pier
  for (let k = 0; k < N; k++) {
    const y0 = S + BANDA + k * H + 0.05, y1 = S + (k + 1) * H;
    const v = (a, b, c, o) => ventana('frente', a, b, y0, y1, 0.3,
      Object.assign({vidrio: c, marco: MARCO, grosor: 0.05}, o || {}));

    // left apartment
    if (k === 0) {
      v(1.9, 4.2, 0x59615f);
      v(4.2, 7.95, 0xaaa99a);
      v(7.95, 10.6, 0x6d7678);
    } else if (k === 1) {
      v(1.9, 8.8, 0x7d8a90);
      v(8.8, 10.6, 0x6b6961);
    } else {
      v(1.9, 10.6, VID);
    }
    v(10.6, P0, k < 2 ? 0x596063 : VID);

    // right apartment
    v(P1, 13.0, k < 2 ? 0x3b3c3b : VID);
    if (k === 0) {
      v(13.0, 15.2, 0x40362f);
      v(15.2, 16.7, 0x40362f);
      v(16.7, 17.1, 0x5c5248);
      v(17.1, W - 1.9, 0x40362f, {nx: 2});
      for (let j = 1; j < 11; j++) {
        const yb = y0 + j * (y1 - y0) / 11;
        pano('frente', 13.08, 16.62, yb, yb + 0.02, 0.24, 'liso', 0x65574b);
        pano('frente', 17.18, W - 1.98, yb, yb + 0.02, 0.24, 'liso', 0x65574b);
      }
    } else if (k === 1) {
      v(13.0, 14.0, 0x3c4040);
      v(14.0, 16.0, 0xa3a6a6, {nx: 4});
      v(16.0, 19.0, 0x4a4d4d);
      v(19.0, W - 1.9, 0xa3a6a6, {nx: 5});
    } else {
      v(13.0, W - 1.9, 0xb4bec4, {nx: 3});
    }

    // pier coursing
    for (let j = 1; j < 6; j++) {
      const yj = y0 + j * 0.28;
      pano('frente', P0 + 0.05, P1 - 0.05, yj, yj + 0.015, 0.285, 'liso', JUNTA);
    }

    // casements standing ajar beside the pier
    if (k > 0) {
      cuad([P0, y0 + 0.05, 0.3], [P0 - 0.16, y0 + 0.05, -0.1],
           [P0 - 0.16, y1 - 0.05, -0.1], [P0, y1 - 0.05, 0.3], 'vidrio', 0x77858c);
      caja(P0 - 0.19, P0 - 0.13, y0 - 0.02, y1, -0.13, -0.07, 'metal', MARCO);
      caja(P0 - 0.19, P0 - 0.13, y0 - 0.02, y0 + 0.04, -0.1, 0.3, 'metal', MARCO);
      if (k > 1) {
        cuad([P1, y0 + 0.05, 0.3], [P1 + 0.12, y0 + 0.05, 0.0],
             [P1 + 0.12, y1 - 0.05, 0.0], [P1, y1 - 0.05, 0.3], 'vidrio', 0x77858c);
      }
    }

    // open corners: glazed returns and horizontal tubes
    ventana('izq', 0.35, 1.98, y0, y1, 1.9, {vidrio: VID, marco: MARCO});
    ventana('der', 0.35, 1.98, y0, y1, W - 1.9, {vidrio: VID, marco: MARCO});
    ventana('frente', 0.35, 1.85, y0, y1, 2.0, {vidrio: 0x74828a, marco: MARCO});
    ventana('frente', W - 1.85, W - 0.35, y0, y1, 2.0, {vidrio: 0x74828a, marco: MARCO});
    for (let j = 0; j < 5; j++) {
      const yr = y0 + 0.2 + j * 0.31;
      caja(0.3, 1.93, yr, yr + 0.05, 0.3, 0.35, 'metal', ACERO);
      caja(W - 1.93, W - 0.3, yr, yr + 0.05, 0.3, 0.35, 'metal', ACERO);
      caja(0.3, 0.35, yr, yr + 0.05, 0.35, 2.03, 'metal', ACERO);
      caja(W - 0.35, W - 0.3, yr, yr + 0.05, 0.35, 2.03, 'metal', ACERO);
    }
    caja(0.3, 0.35, y0 - 0.03, y1 + 0.02, 0.3, 0.35, 'metal', ACERO);
    caja(W - 0.35, W - 0.3, y0 - 0.03, y1 + 0.02, 0.3, 0.35, 'metal', ACERO);

    // sides
    const lados = [['izq', 0.3, 1.0], ['der', W - 0.3, W - 1.0]];
    for (const [c, pa, pb] of lados) {
      ventana(c, 2.1, 5.6, y0, y1, pa, {vidrio: VID, marco: MARCO, nx: 2});
      for (const z of [12, 17, 22, 27.5]) {
        ventana(c, z, z + 2.0, y0, y1 - 0.1, pb, {vidrio: 0x74828a, marco: MARCO, nx: 2});
      }
    }
    // back
    ventana('fondo', 1.8, 10.8, y0, y1, D - 0.3, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('fondo', 12.8, W - 1.8, y0, y1, D - 0.3, {vidrio: VID, marco: MARCO, nx: 4});
  }

  // ---------- Ground floor ----------
  const G = 0.45; // raised lobby level
  caja(9.0, W - 1.0, 0, S, 2.6, ZB, 'concreto', 0x9c9283);
  caja(1.0, 9.05, 0, S, 6.5, ZB, 'concreto', 0x8f877a);
  caja(1.0, 2.7, 0, S, 1.0, 6.6, 'concreto', PIEDRA2);
  caja(2.7, 4.2, 0, S, 3.0, 6.6, 'ladrillo', LAD);
  for (let j = 1; j < 10; j++) {
    const yj = j * 0.33;
    pano('frente', 1.0, 2.7, yj, yj + 0.02, 0.985, 'liso', JUNTA);
    pano('frente', 9.0, 11.9, yj + 0.1, yj + 0.115, 2.585, 'liso', 0x857c6f);
    pano('izq', 1.0, 6.5, yj, yj + 0.02, 0.985, 'liso', JUNTA);
    pano('izq', 2.6, 6.5, yj + 0.1, yj + 0.115, 8.985, 'liso', 0x857c6f);
  }
  caja(1.0, 9.0, 0, 0.05, 0, 6.55, 'ladrillo', 0x9c6a55);

  // garage door, two slatted leaves in a dark brown frame
  caja(4.4, 8.8, 0, 3.05, 6.38, 6.55, 'liso', 0x3c241c);
  for (const a of [4.65, 6.95]) {
    pano('frente', a, a + 1.65, 0.12, 2.85, 6.365, 'metal', 0x55585a);
    for (let j = 0; j < 15; j++) {
      const ys = 0.15 + j * 0.18;
      caja(a, a + 1.65, ys, ys + 0.11, 6.33, 6.39, 'metal', 0xa9acad);
    }
  }

  // lobby plinth and entrance steps
  caja(9.0, W - 0.6, 0, G, 0, 2.7, 'concreto', 0x9b958b);
  techo(12.6, 20.4, 0.02, 2.6, G + 0.01, 'liso', 0x806b58);
  caja(13.4, 20.4, 0, 0.3, -0.45, 0.02, 'concreto', 0xa7a298);
  caja(13.4, 20.4, 0, 0.15, -0.9, -0.43, 'concreto', 0xa7a298);

  // engraved name on the stone wall
  aviso('frente', 9.25, 9.95, 2.7, 3.1, 2.57, 'LA', {fondo: 0x9c9283, tinta: 0xd0c9bb});
  aviso('frente', 9.25, 11.75, 2.2, 2.68, 2.57, 'MORALEJA', {fondo: 0x9c9283, tinta: 0xd0c9bb});
  aviso('frente', 9.25, 10.5, 1.82, 2.18, 2.57, '93-07', {fondo: 0x9c9283, tinta: 0xd0c9bb});

  // lobby glazing
  ventana('frente', 11.95, 16.8, G, S - 0.05, 2.6, {vidrio: 0x39443f, marco: 0x4a4c48, grosor: 0.05, nx: 2});

  // timber entrance
  for (const x of [16.8, 17.35, 19.1, 19.75]) {
    caja(x, x + 0.24, G - 0.02, S + 0.02, 2.15, 2.65, 'liso', MADERA);
  }
  caja(16.8, 19.99, S - 0.22, S + 0.02, 2.2, 2.65, 'liso', MADERA);
  ventana('frente', 17.59, 19.1, G, S - 0.22, 2.6, {vidrio: 0x2f302d, marco: MADERA, nx: 2, ny: 2});
  pano('frente', 17.04, 17.35, G, S - 0.22, 2.56, 'vidrio', OSC);
  pano('frente', 19.34, 19.75, G, S - 0.22, 2.56, 'vidrio', OSC);
  caja(18.42, 18.47, 1.0, 2.9, 2.46, 2.61, 'metal', 0xb8b4a8);
  ventana('frente', 19.99, 21.3, G, S - 0.05, 2.6, {vidrio: 0x2b302e, marco: MARCO});

  // soffit lights set into the overhang
  for (const x of [6, 10.5, 14.5, 18.4]) {
    caja(x, x + 0.18, S - 0.03, S + 0.02, 1.4, 1.58, 'liso', 0xe8e2cf);
  }

  // ground floor sides and back
  for (const z of [12, 17, 22, 27.5]) {
    ventana('izq', z, z + 2.0, 1.4, 2.8, 1.0, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('der', z, z + 2.0, 1.4, 2.8, W - 1.0, {vidrio: OSC, marco: MARCO, nx: 2});
  }
  ventana('fondo', 2.5, 10.5, 0.2, 2.9, D - 0.3, {vidrio: 0x4c5759, marco: MARCO, nx: 4});
  ventana('fondo', 13.1, 21.1, 0.2, 2.9, D - 0.3, {vidrio: 0x4c5759, marco: MARCO, nx: 4});
}
