export const medidas = { ancho: 35.2, fondo: 14.2, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xab9b8d, JUNTA = 0x83766b, LAD = 0xa3643f, PARDO = 0x86695a;
  const VID = 0x5d807c, VIDALTO = 0x86aebb, OSC = 0x2c3438, MARCO = 0x8b918e, ALU = 0x9a9c99;
  const VERDE = 0x86c221, AZUL = 0x1f4fae, BLANCO = 0xf2f4ee;
  const W = 35.1, F = 14.1;      // outer planes of the right side and the back
  const XC = 34.85, ZC = 0.35;   // recessed glass planes
  const B0 = 3.6, H = 3.6, BANDA = 1.4, VH = 2.2, N = 6, TOP = 26.4;

  // ---------- massing ----------
  caja(0, 34.5, 0, B0, 0.7, F, 'concreto', PARDO);
  caja(0, XC, B0, 25.9, ZC, F, 'concreto', PIEDRA);
  // soffits of the overhanging upper floors
  cuad([0, B0, 0], [W, B0, 0], [W, B0, 0.7], [0, B0, 0.7], 'liso', 0x94816f);
  cuad([34.5, B0, 0.7], [W, B0, 0.7], [W, B0, F], [34.5, B0, F], 'liso', 0x94816f);

  // ---------- main facade: stone grid with recessed windows ----------
  const vanos = [[1.35, 4.75]];
  for (let i = 0; i < 7; i++) vanos.push([5.95 + 4.2 * i, 8.95 + 4.2 * i]);

  for (let k = 0; k <= N; k++) {
    const y0 = B0 + H * k;
    const y1 = k === N ? TOP : y0 + BANDA;
    caja(0, XC, y0, y1, 0, ZC, 'concreto', PIEDRA);
    pano('frente', 0, XC, y1 - 0.025, y1, -0.006, 'liso', JUNTA);
    for (const v of vanos) {
      const m = (v[0] + v[1]) / 2;
      for (const x of [v[0], m, v[1]]) {
        pano('frente', x - 0.012, x + 0.012, y0, y1 - 0.03, -0.006, 'liso', JUNTA);
      }
    }
  }
  for (let k = 0; k < N; k++) {
    const y0 = B0 + H * k + BANDA, y1 = y0 + VH;
    const ym = (y0 + y1) / 2;
    let x = 0;
    for (let i = 0; i <= vanos.length; i++) {
      const fin = i < vanos.length ? vanos[i][0] : XC;
      caja(x, fin, y0, y1, 0, ZC, 'concreto', PIEDRA);
      pano('frente', x, fin, ym - 0.012, ym + 0.012, -0.006, 'liso', JUNTA);
      if (i < vanos.length) x = vanos[i][1];
    }
    const col = k < 2 ? VID : (k < 3 ? 0x73999b : VIDALTO);
    for (let i = 0; i < vanos.length; i++) {
      let a = vanos[i][0];
      const b = vanos[i][1];
      if (i === 0) {
        // brick return inside the first opening
        caja(a, a + 1, y0, y1, 0.18, ZC, 'ladrillo', LAD);
        a += 1;
      }
      ventana('frente', a, b, y0, y1, ZC, {vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.05});
      // shadowed head and light sill
      pano('frente', a, b, y1 - 0.12, y1, ZC - 0.07, 'liso', 0x3b3632);
      caja(a, b, y0, y0 + 0.05, 0.08, ZC, 'liso', 0xbdb2a6);
    }
  }

  // ---------- right side: corner, brick slot and ribbon windows ----------
  caja(XC, W, B0, TOP, 0, 0.9, 'concreto', PIEDRA);
  caja(XC, W - 0.1, B0, TOP, 0.9, 1.6, 'ladrillo', LAD);
  for (let k = 0; k <= N; k++) {
    const y0 = B0 + H * k;
    const y1 = k === N ? TOP : y0 + BANDA;
    caja(XC, W, y0, y1, 1.6, F, 'concreto', PIEDRA);
    for (let i = 0; i <= 6; i++) {
      const z = 2.2 + 1.85 * i;
      pano('der', z - 0.012, z + 0.012, y0, y1, W + 0.006, 'liso', JUNTA);
    }
    pano('der', 0, 0.9, y0, y0 + 0.025, W + 0.006, 'liso', JUNTA);
    pano('der', 0, 0.9, y1 - 0.025, y1, W + 0.006, 'liso', JUNTA);
    if (k < N) {
      const t = y1 + VH;
      caja(XC, W, y1, t, 1.6, 2.2, 'concreto', PIEDRA);
      caja(XC, W, y1, t, 13.3, F, 'concreto', PIEDRA);
      ventana('der', 2.2, 13.3, y1, t, XC, {vidrio: k < 2 ? VID : VIDALTO, marco: 0x59605f, grosor: 0.06, saliente: 0.05, nx: 7});
      pano('der', 2.2, 13.3, t - 0.12, t, XC + 0.07, 'liso', 0x3b3632);
    }
  }

  // ---------- left side: blank party wall with floor joints ----------
  pano('izq', 0.7, F, 0, B0, -0.0, 'ladrillo', LAD);
  for (let k = 0; k <= N; k++) {
    const y = B0 + H * k;
    pano('izq', 0, F, y, y + 0.03, 0, 'liso', JUNTA);
  }

  // ---------- back ----------
  for (let k = 0; k < N; k++) {
    const y0 = B0 + H * k + BANDA;
    for (let i = 1; i < vanos.length; i++) {
      ventana('fondo', vanos[i][0], vanos[i][1], y0 + 0.2, y0 + VH, F, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
    }
    pano('fondo', 0, XC, y0 - BANDA, y0 - BANDA + 0.03, F + 0.01, 'liso', JUNTA);
  }
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 3 + i * 8.2, 6 + i * 8.2, 1.2, 2.9, F, {vidrio: OSC, marco: MARCO, saliente: 0.05, nx: 2});
  }

  // ---------- ground floor, main street ----------
  const ZG = 0.7, YT = 3.05;
  caja(0, 2.3, 0, B0, 0.08, ZG, 'ladrillo', LAD);
  for (const p of [[9.1, 10], [17.6, 18.45], [26, 27]]) {
    caja(p[0], p[1], 0, B0, 0.15, ZG, 'concreto', 0x98785f);
  }
  caja(33.65, W, 0, B0, 0.08, 1.6, 'ladrillo', LAD);
  // lintels above the shopfronts and low plinths
  for (const t of [[2.3, 9.1], [10, 17.6], [18.45, 26], [27, 33.65]]) {
    caja(t[0], t[1], YT, B0, 0.5, ZG, 'liso', PARDO);
    caja(t[0], t[1], 0, 0.1, 0.55, ZG, 'liso', 0x6f5a4d);
  }
  const vit = (a, b, c) => ventana('frente', a, b, 0.1, YT, ZG, {vidrio: c || OSC, marco: ALU, grosor: 0.05, saliente: 0.05});
  // bay A
  vit(2.3, 4.5); vit(4.5, 6.8); vit(6.8, 9.1);
  // bay B: glass door, side light, poster, window
  vit(10, 11.2); vit(11.2, 12.3); vit(12.3, 14.9); vit(14.9, 17.6);
  pano('frente', 10.98, 11.03, 0.9, 1.7, 0.63, 'metal', 0xc8cac8);
  pano('frente', 10.05, 11.15, 2.5, 2.57, 0.64, 'metal', ALU);
  // bay C
  vit(18.45, 20.95); vit(20.95, 23.45); vit(23.45, 26);
  // bay D
  vit(27, 29.1); vit(29.1, 31.3); vit(31.3, 33.65, 0xb9c0b9);
  // frosted stripes on bay A
  for (const v of [[2.38, 4.42], [6.88, 9.02]]) {
    for (const y of [1.0, 1.85]) pano('frente', v[0], v[1], y, y + 0.16, 0.66, 'liso', 0x7d8888);
  }

  // Poster 1: Credilibranza
  const P = 0.635, Q = 0.625, R = 0.615;
  pano('frente', 4.56, 6.74, 0.16, 2.99, P, 'liso', BLANCO);
  pano('frente', 4.56, 6.74, 1.65, 2.99, Q, 'liso', 0xc9b7a4);
  for (const g of [[4.75, 0.6, 0x57463d], [5.42, 0.4, 0x8d9aa0], [5.95, 0.65, 0xa8784e]]) {
    pano('frente', g[0], g[0] + g[1], 1.65, 2.35, R, 'liso', g[2]);
    pano('frente', g[0] + g[1] * 0.25, g[0] + g[1] * 0.75, 2.35, 2.72, R, 'liso', 0xd9a585);
  }
  aviso('frente', 4.56, 6.74, 1.3, 1.65, Q, 'CREDILIBRANZA', {fondo: 0x2c7a74, tinta: 0xffffff});
  pano('frente', 4.9, 6.4, 1.0, 1.05, Q, 'liso', 0x8aa8a4);
  pano('frente', 4.9, 6.4, 0.82, 0.87, Q, 'liso', 0x8aa8a4);
  pano('frente', 5.5, 5.85, 0.28, 0.48, Q, 'liso', VERDE);

  // Poster 2: Banca Movil
  pano('frente', 12.36, 14.84, 0.16, 2.99, P, 'liso', BLANCO);
  cuad([12.36, 2.99, Q], [14.84, 2.99, Q], [14.84, 2.35, Q], [12.36, 2.85, Q], 'liso', VERDE);
  cuad([12.36, 0.16, Q], [14.84, 0.16, Q], [14.84, 0.5, Q], [12.36, 0.24, Q], 'liso', VERDE);
  cuad([13.7, 0.16, R], [14.84, 0.16, R], [14.84, 0.45, R], [14.1, 0.42, R], 'liso', AZUL);
  aviso('frente', 12.45, 13.55, 1.85, 2.1, Q, 'BANCA', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 12.45, 13.55, 1.55, 1.85, Q, 'Móvil', {fondo: BLANCO, tinta: 0x6fae1c});
  pano('frente', 13.95, 14.75, 1.05, 1.55, Q, 'liso', 0xd6a183);
  pano('frente', 14.05, 14.5, 1.25, 2.2, R, 'liso', 0x20252a);
  pano('frente', 14.1, 14.45, 1.35, 2.1, R - 0.01, 'liso', 0x9ccf58);
  pano('frente', 12.7, 14.2, 0.85, 0.9, Q, 'liso', 0x9aa5a8);
  pano('frente', 12.7, 14.2, 0.7, 0.75, Q, 'liso', 0x9aa5a8);

  // Poster 3: Servibanca
  pano('frente', 21.01, 23.39, 0.16, 2.99, P, 'liso', 0x8fbd2c);
  aviso('frente', 21.2, 23.2, 2.55, 2.9, Q, 'servibanca', {fondo: 0x8fbd2c, tinta: 0x15200c});
  for (let i = 0; i < 6; i++) {
    pano('frente', 21.15, 22.5 - (i % 2) * 0.2, 2.2 - i * 0.24, 2.27 - i * 0.24, Q, 'liso', 0xe6f0cf);
  }
  pano('frente', 22.65, 23.3, 0.55, 1.6, Q, 'liso', 0xf0efe9);
  pano('frente', 22.75, 23.2, 1.6, 2.15, Q, 'liso', 0x3a2a22);
  pano('frente', 22.84, 23.1, 1.65, 2.02, R, 'liso', 0xd9a585);
  pano('frente', 21.01, 23.39, 0.16, 0.5, Q, 'liso', BLANCO);

  // Poster 4: Tarjeta de credito
  pano('frente', 29.16, 31.24, 0.16, 2.99, P, 'liso', BLANCO);
  pano('frente', 29.16, 31.24, 1.8, 2.99, Q, 'liso', 0x8a7768);
  pano('frente', 29.4, 30.0, 1.8, 2.45, R, 'liso', 0xe9e2da);
  pano('frente', 29.55, 29.85, 2.45, 2.8, R, 'liso', 0xd9a585);
  pano('frente', 30.05, 30.6, 1.8, 2.3, R, 'liso', 0xb7a79c);
  pano('frente', 30.15, 30.42, 2.3, 2.62, R, 'liso', 0xcf9a78);
  aviso('frente', 29.16, 31.24, 1.55, 1.85, R, 'TARJETA DE', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 29.16, 31.24, 1.25, 1.55, R, 'CRÉDITO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 30.2, 30.6, 1.0, 1.15, Q, 'VISA', {fondo: BLANCO, tinta: AZUL});
  pano('frente', 30.72, 31.05, 1.0, 1.15, Q, 'liso', 0xd97a2a);
  pano('frente', 30.3, 30.65, 0.7, 0.9, Q, 'liso', VERDE);
  pano('frente', 30.72, 31.05, 0.7, 0.9, Q, 'liso', 0x2b2b2b);
  pano('frente', 29.95, 30.4, 0.25, 0.42, Q, 'liso', VERDE);

  // ---------- ground floor, right side ----------
  caja(34.5, W, 0, B0, 7.4, 8.4, 'ladrillo', LAD);
  caja(34.5, W, 0, B0, 12.4, F, 'ladrillo', LAD);
  for (const t of [[1.6, 7.4], [8.4, 12.4]]) {
    caja(34.5, 34.7, YT, B0, t[0], t[1], 'liso', PARDO);
    caja(34.5, 34.65, 0, 0.1, t[0], t[1], 'liso', 0x6f5a4d);
  }
  ventana('der', 1.6, 3.4, 0.1, YT, 34.5, {vidrio: 0xa9b4ae, marco: ALU, saliente: 0.05});
  ventana('der', 3.4, 5.5, 0.1, YT, 34.5, {vidrio: OSC, marco: ALU, saliente: 0.05, nx: 2});
  ventana('der', 5.5, 7.4, 0.1, YT, 34.5, {vidrio: 0x8f9c96, marco: ALU, saliente: 0.05});
  ventana('der', 8.4, 12.4, 0.1, YT, 34.5, {vidrio: OSC, marco: 0x5c4a3e, saliente: 0.05, nx: 4});
  pano('der', 3.6, 4.3, 2.2, 2.8, 34.57, 'liso', VERDE);
  pano('der', 2.2, 2.75, 1.4, 2.1, 34.57, 'liso', BLANCO);

  // ---------- GNB Sudameris signs ----------
  aviso('frente', 30.35, 32.3, 4.4, 4.92, -0.03, 'BANCO', {fondo: PIEDRA, tinta: 0x34405f});
  aviso('frente', 32.3, 33.6, 4.4, 4.92, -0.03, 'GNB', {fondo: PIEDRA, tinta: 0x1b4fc4});
  aviso('frente', 30.95, 33.65, 3.85, 4.38, -0.03, 'SUDAMERIS', {fondo: PIEDRA, tinta: 0x7fb81c});
  caja(33.7, 35.08, 3.85, 4.92, -0.12, 0, 'liso', VERDE);
  aviso('der', 4.6, 6.1, 4.4, 4.92, W + 0.03, 'BANCO', {fondo: PIEDRA, tinta: 0x34405f});
  aviso('der', 6.1, 7.2, 4.4, 4.92, W + 0.03, 'GNB', {fondo: PIEDRA, tinta: 0x1b4fc4});
  aviso('der', 5.0, 7.25, 3.85, 4.38, W + 0.03, 'SUDAMERIS', {fondo: PIEDRA, tinta: 0x7fb81c});
  caja(W, W + 0.07, 3.85, 4.92, 7.3, 8.65, 'liso', VERDE);
  // white tree of the logo: stacked slabs forming the crown, plus trunk and ground
  const arbol = [[-0.5, 0.5, 0.4, 0.58], [-0.42, 0.42, 0.58, 0.74], [-0.25, 0.27, 0.74, 0.9], [-0.07, 0.07, 0.17, 0.4], [-0.25, 0.25, 0.11, 0.17]];
  for (const h of arbol) {
    pano('frente', 34.39 + h[0], 34.39 + h[1], 3.85 + h[2], 3.85 + h[3], -0.13, 'liso', 0xf4f8ec);
    pano('der', 7.975 + h[0], 7.975 + h[1], 3.85 + h[2], 3.85 + h[3], W + 0.08, 'liso', 0xf4f8ec);
  }

  // ---------- roof: parapets and set-back glazed top storey ----------
  caja(0, 0.3, 25.9, TOP, ZC, F, 'concreto', PIEDRA);
  caja(0.3, XC, 25.9, TOP, F - 0.3, F, 'concreto', PIEDRA);
  techo(0.3, XC, ZC, F - 0.3, 25.92, 'concreto', 0x85817b);
  const X0 = 1.6, X1 = 33.4, Z0 = 1.6, Z1 = 12.6, YP = 29.5;
  caja(X0, X1, 25.9, YP, Z0, Z1, 'liso', 0x8d9596);
  rejilla(X0, X1, 26.0, YP - 0.1, 8, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, Z0, {vidrio: VIDALTO, marco: 0x6d7678, grosor: 0.05, saliente: 0.05, nx: 2});
    ventana('fondo', a, b, c, d, Z1, {vidrio: VIDALTO, marco: 0x6d7678, grosor: 0.05, saliente: 0.05, nx: 2});
  });
  ventana('izq', Z0, Z1, 26.0, YP - 0.1, X0, {vidrio: VIDALTO, marco: 0x6d7678, saliente: 0.05, nx: 6});
  ventana('der', Z0, Z1, 26.0, YP - 0.1, X1, {vidrio: VIDALTO, marco: 0x6d7678, saliente: 0.05, nx: 6});
  caja(X0 - 0.15, X1 + 0.15, YP, YP + 0.22, Z0 - 0.15, Z1 + 0.15, 'metal', 0x9da3a3);
  // brick lift / stair core and rooftop equipment
  caja(13.5, 20.5, YP + 0.2, 30.9, 7.2, 12.2, 'ladrillo', LAD);
  caja(13.4, 20.6, 30.85, 31, 7.1, 12.3, 'concreto', PIEDRA);
  caja(24, 26.5, YP + 0.2, 30.6, 8, 10.5, 'metal', 0x8e9290);
  caja(7, 9, YP + 0.2, 30.5, 8, 10, 'metal', 0x8e9290);
}
