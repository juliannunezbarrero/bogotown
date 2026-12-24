export const medidas = { ancho: 20.1, fondo: 38.4, alto: 15.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbc6b0, BLANCO = 0xd3d0c4, TERRA = 0x9a4f33, MURO = 0x7a352b;
  const MARCO = 0x3d2b23, REJA = 0x4a342b, GRIS = 0x8b8a84;
  const OSC = 0x2b3035, MED = 0x6b6e6d, CLARO = 0xa3a49d;
  const HEAD0 = 3.0, PASO = 2.6, N = 5, ZV = 0.3, TOP = 13.85;
  const head = i => HEAD0 + PASO * i;

  // ---------- main volumes ----------
  caja(0.05, 19.85, 0, TOP, ZV, 15, 'concreto', CREMA);
  caja(3, 17, 0, TOP, 15, 22, 'concreto', CREMA);
  caja(1, 19, 0, TOP, 22, 38, 'concreto', CREMA);
  techo(0.05, 19.85, ZV, 15, TOP + 0.02, 'concreto', GRIS);
  techo(3, 17, 15, 22, TOP + 0.02, 'concreto', GRIS);
  techo(1, 19, 22, 38, TOP + 0.02, 'concreto', GRIS);

  // right side skin, behind the glazed corner
  caja(19.85, 20.0, 0, TOP, 1.3, 15, 'concreto', CREMA);

  // roof parapets
  const P = TOP + 0.3;
  caja(0.05, 0.25, TOP, P, 0.6, 15, 'concreto', CREMA);
  caja(19.8, 20.0, TOP, P, 0.6, 15, 'concreto', CREMA);
  caja(0.25, 3.2, TOP, P, 14.8, 15, 'concreto', CREMA);
  caja(16.8, 19.8, TOP, P, 14.8, 15, 'concreto', CREMA);
  caja(3, 3.2, TOP, P, 15, 22, 'concreto', CREMA);
  caja(16.8, 17, TOP, P, 15, 22, 'concreto', CREMA);
  caja(1, 1.2, TOP, P, 22, 38, 'concreto', CREMA);
  caja(18.8, 19, TOP, P, 22, 38, 'concreto', CREMA);
  caja(1.2, 18.8, TOP, P, 37.8, 38, 'concreto', CREMA);
  caja(1.2, 3, TOP, P, 22, 22.2, 'concreto', CREMA);
  caja(17, 18.8, TOP, P, 22, 22.2, 'concreto', CREMA);

  // set-back rooftop volume
  caja(1.6, 13.8, TOP, 15.3, 3.6, 14, 'concreto', CREMA);
  caja(1.2, 14.2, 15.3, 15.52, 3.1, 14.4, 'concreto', BLANCO);
  for (let k = 0; k < 6; k++) {
    const a = 1.9 + k * 1.95;
    ventana('frente', a, a + 1.8, 14.3, 15.2, 3.6, {vidrio: OSC, marco: MARCO, nx: 2});
  }

  // ---------- main facade: vertical elements ----------
  caja(0.05, 1.1, 0, 14.25, -0.45, ZV, 'concreto', TERRA);
  caja(5.2, 6.4, 0, 13.45, 0.08, ZV, 'concreto', TERRA);
  caja(13.8, 15.2, 0, 13.45, 0.08, ZV, 'concreto', TERRA);
  const cols = [[4.75, 5.2], [9.9, 10.3], [15.2, 15.6]];
  for (const c of cols) caja(c[0], c[1], 0, 13.98, -0.45, ZV, 'concreto', BLANCO);

  // projecting roof slab
  caja(1.1, 20.05, 13.45, 13.93, -0.4, 0.6, 'concreto', BLANCO);
  caja(19.85, 20.05, 13.45, 13.93, 0.6, 1.3, 'concreto', BLANCO);

  // ---------- spandrels ----------
  const hC = 1.68, hL = 1.33;
  const bays = [
    [1.1, 4.75, hL], [6.4, 9.9, hC], [10.3, 13.8, hC], [15.6, 20.0, hL]
  ];
  for (let i = 0; i < N; i++) {
    for (const b of bays) {
      const y0 = i === 0 ? 0 : head(i - 1);
      caja(b[0], b[1], y0, head(i) - b[2], 0, ZV, 'concreto', CREMA);
    }
    // spandrel return at the right corner
    caja(19.85, 20.0, i === 0 ? 0 : head(i - 1), head(i) - hL, ZV, 1.3, 'concreto', CREMA);
  }

  // ---------- main facade windows ----------
  const panes = (cuts, y0, y1, tones) => {
    for (let k = 0; k < cuts.length - 1; k++) {
      ventana('frente', cuts[k], cuts[k + 1], y0, y1, ZV,
        {vidrio: tones[k % tones.length], marco: MARCO, grosor: 0.05, saliente: 0.07});
    }
  };
  const tL1 = [[OSC, CLARO, OSC], [MED, CLARO, CLARO], [CLARO, CLARO, CLARO], [OSC, OSC, OSC], [OSC, OSC, OSC]];
  const tL2 = [[OSC, OSC], [MED, OSC], [CLARO, MED], [OSC, OSC], [OSC, OSC]];
  const tC1 = [[OSC], [MED, OSC, OSC, MED], [MED, CLARO, CLARO, MED], [OSC], [OSC]];
  const tC2 = [[CLARO], [MED, CLARO, MED, MED], [MED], [MED, OSC, CLARO, CLARO], [OSC, MED, MED, OSC]];
  const tR1 = [[CLARO], [MED], [CLARO], [CLARO], [MED]];
  const tR2 = [[CLARO], [MED, OSC, MED], [CLARO, CLARO, MED], [MED], [MED, OSC, CLARO]];
  for (let i = 0; i < N; i++) {
    const h = head(i), s = h - hL, c = h - hC;
    panes([1.1, 1.38, 2.62, 2.9], s, h, tL1[i]);
    caja(2.9, 3.2, s, h, 0.12, ZV, 'concreto', TERRA);
    panes([3.2, 4.4, 4.75], s, h, tL2[i]);
    panes([6.4, 6.72, 8.12, 9.58, 9.9], c, h, tC1[i]);
    panes([10.3, 10.62, 12.02, 13.45, 13.8], c, h, tC2[i]);
    panes([15.6, 16.95], s, h, tR1[i]);
    caja(16.95, 17.27, s, h, 0.12, ZV, 'concreto', TERRA);
    panes([17.27, 17.5, 18.75, 19.85], s, h, tR2[i]);
    // glazed corner return
    ventana('der', 0.32, 1.28, s, h, 19.85, {vidrio: MED, marco: MARCO, grosor: 0.05});
  }

  // ---------- ground floor security grilles ----------
  const reja = (a0, a1, y0, y1, n, color) => {
    for (let k = 1; k < n; k++) {
      const x = a0 + (a1 - a0) * k / n;
      caja(x - 0.012, x + 0.012, y0, y1, 0.19, 0.24, 'metal', color);
    }
    for (let k = 1; k < 5; k++) {
      const y = y0 + (y1 - y0) * k / 5;
      caja(a0, a1, y - 0.012, y + 0.012, 0.19, 0.24, 'metal', color);
    }
  };
  const BL = 0xc9c8c0;
  reja(1.1, 2.9, HEAD0 - hL, HEAD0, 10, BL);
  reja(3.2, 4.75, HEAD0 - hL, HEAD0, 9, BL);
  reja(6.4, 9.9, HEAD0 - hC, HEAD0, 18, 0x8a7a6c);
  reja(10.3, 13.8, HEAD0 - hC, HEAD0, 18, BL);
  reja(15.6, 16.95, HEAD0 - hL, HEAD0, 7, BL);
  reja(17.27, 19.85, HEAD0 - hL, HEAD0, 13, BL);

  // diamond grille, second storey, centre-left window
  {
    const a0 = 6.72, a1 = 9.58, y0 = head(1) - hC + 0.05, y1 = head(1) - 0.05;
    const h = y1 - y0, z = 0.225, w = 0.014;
    for (let s = a0 - h + 0.12; s < a1 - 0.05; s += 0.26) {
      const x0 = Math.max(s, a0), x1 = Math.min(s + h, a1);
      if (x1 - x0 < 0.06) continue;
      const u0 = x0 - s, u1 = x1 - s;
      cuad([x0, y0 + u0 - w, z], [x1, y0 + u1 - w, z], [x1, y0 + u1 + w, z], [x0, y0 + u0 + w, z], 'liso', BL);
      cuad([x0, y1 - u0 - w, z], [x1, y1 - u1 - w, z], [x1, y1 - u1 + w, z], [x0, y1 - u0 + w, z], 'liso', BL);
    }
  }

  // ---------- building name ----------
  const letrero = {fondo: CREMA, tinta: 0x2a2623};
  aviso('frente', 18.2, 19.5, 3.78, 4.08, -0.015, 'EL ESCORIAL', letrero);
  aviso('frente', 17.9, 19.8, 3.47, 3.77, -0.015, 'AV CLL 116N 52-61', letrero);
  aviso('frente', 18.2, 19.6, 3.16, 3.46, -0.015, 'ANTES 40A33', letrero);

  // ---------- raised front terrace, wall and fence ----------
  caja(0.05, 20.05, 0, 0.75, -1.35, 0.05, 'ladrillo', 0x8a4a3c);
  caja(0.05, 20.05, 0, 0.95, -1.48, -1.33, 'concreto', MURO);
  caja(0.05, 20.05, 1.1, 1.17, -1.44, -1.38, 'metal', REJA);
  caja(0.05, 20.05, 1.85, 1.93, -1.44, -1.38, 'metal', REJA);
  for (let k = 0; k <= 88; k++) {
    const x = 0.1 + k * 0.226, g = k % 22 === 0 ? 0.035 : 0.016;
    caja(x - g, x + g, 0.95, 2.08, -1.41 - g, -1.41 + g, 'metal', REJA);
  }
  const macetas = [0x2b3145, 0xa8a499, 0xa93a2a];
  for (let k = 0; k < 15; k++) {
    const x = 0.95 + k * 1.3;
    caja(x - 0.17, x + 0.17, 0.75, 1.12, -1.0, -0.66, 'liso', macetas[k % 3]);
    caja(x - 0.25, x + 0.25, 1.12, 1.36, -1.08, -0.58, 'liso', 0x74863a);
  }

  // ---------- right side ----------
  for (let i = 0; i < N; i++) {
    const h = head(i);
    ventana('der', 3.6, 4.4, h - 1.3, h, 20.0, {vidrio: OSC, marco: MARCO});
    ventana('der', 6.2, 7.4, h - 1.3, h, 20.0, {vidrio: MED, marco: MARCO, nx: 2});
    if (i > 0) ventana('der', 9.3, 10.5, h - 1.3, h, 20.0, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('der', 12.4, 13.6, h - 1.3, h, 20.0, {vidrio: MED, marco: MARCO, nx: 2});
    // light court
    ventana('der', 16.6, 18.0, h - 1.3, h, 17, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('der', 19.2, 20.6, h - 1.3, h, 17, {vidrio: MED, marco: MARCO, nx: 2});
    ventana('izq', 17.6, 19.4, h - 1.3, h, 3, {vidrio: OSC, marco: MARCO, nx: 2});
    // rear block sides
    for (let k = 0; k < 4; k++) {
      const z = 23.6 + k * 3.6;
      ventana('der', z, z + 1.6, h - 1.3, h, 19, {vidrio: k % 2 ? MED : OSC, marco: MARCO, nx: 2});
    }
    ventana('izq', 26, 27.2, h - 1.3, h, 1, {vidrio: OSC, marco: MARCO});
    ventana('izq', 32, 33.2, h - 1.3, h, 1, {vidrio: OSC, marco: MARCO});
  }
  // side entrance
  ventana('der', 9.0, 10.8, 0.1, 2.5, 20.0, {vidrio: OSC, marco: MARCO, grosor: 0.09, nx: 2});

  // ---------- back facade ----------
  caja(9.2, 10.8, 0, 13.6, 38, 38.15, 'concreto', TERRA);
  rejilla(1.4, 9.0, 0, 13, 2, 1, (a0, a1) => {
    for (let i = 0; i < N; i++)
      ventana('fondo', a0, a1, head(i) - 1.5, head(i), 38, {vidrio: i % 2 ? MED : OSC, marco: MARCO, nx: 3});
  }, {margenX: 0.3, margenY: 0});
  rejilla(11.0, 18.6, 0, 13, 2, 1, (a0, a1) => {
    for (let i = 0; i < N; i++)
      ventana('fondo', a0, a1, head(i) - 1.5, head(i), 38, {vidrio: i % 2 ? OSC : MED, marco: MARCO, nx: 3});
  }, {margenX: 0.3, margenY: 0});
}
