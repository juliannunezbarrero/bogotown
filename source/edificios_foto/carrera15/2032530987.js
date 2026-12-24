export const medidas = { ancho: 15.7, fondo: 24.9, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5f7f66, VERDE2 = 0x587660, OSC = 0x363c37, GRIS = 0x8f8d87, GRIS2 = 0x77756f;
  const MARCO = 0xd3d5d2, BLANCO = 0xd9d9d5, LAD = 0x96563f, CORT = 0xb4bab8, NEGRO = 0x1b1d1f;
  const L = 0.1, R = 15.5, B0 = 1.35, B1 = 5.7, S = 7.9, W0 = 9.95, W1 = 13.35;
  const Y0 = 3.5, YT = 12.4, ZC = 0.45, ZR = 0.7, ZW = 0.3, ZB = 3.2;
  const pisos = [[4.7, 6.1], [7.35, 8.75], [10.0, 11.4]];
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- ground floor volumes ----------
  caja(L, 5.8, 0, Y0, 0.9, 10.2, 'concreto', GRIS);
  caja(9.7, R, 0, Y0, 0.9, 10.2, 'concreto', GRIS);
  caja(5.8, 9.7, 0, Y0, 5, 10.2, 'concreto', 0x4a4a47);

  // ---------- upper volumes ----------
  caja(L, R, Y0, YT, ZB, 10.2, 'concreto', VERDE);
  caja(B0, B1, Y0, YT, 0, ZB, 'concreto', VERDE);
  caja(B1, S, Y0, 11.55, ZR, ZB, 'concreto', VERDE2);
  caja(B1, S, 11.55, YT, 0, ZB, 'concreto', VERDE);
  soffit(B1, S, 0, ZR, 11.55, 0x3f5245);
  // right block with recessed window column
  caja(S, W0, Y0, YT, 0, ZB, 'concreto', VERDE);
  caja(W1, R, Y0, YT, 0, ZB, 'concreto', VERDE);
  caja(W0, W1, Y0, 4.65, 0, ZB, 'concreto', VERDE);
  caja(W0, W1, 4.65, 11.55, ZW, ZB, 'concreto', VERDE2);
  caja(W0, W1, 11.55, YT, 0, ZB, 'concreto', VERDE);
  soffit(W0, W1, 0, ZW, 11.55, 0x3f5245);
  // left corner, with open balcony on the third storey
  caja(L, B0, Y0, 6.45, ZC, ZB, 'concreto', VERDE);
  caja(L, B0, 6.45, 7.35, ZC, ZC + 0.15, 'concreto', VERDE);
  caja(L, L + 0.15, 6.45, 7.35, ZC + 0.15, ZB, 'concreto', VERDE);
  caja(L, B0, 8.85, YT, ZC, ZB, 'concreto', VERDE);
  soffit(L, B0, ZC, ZB, 8.85, BLANCO);
  pano('frente', L, B0, 6.45, 8.85, ZB - 0.02, 'liso', BLANCO);
  pano('izq', ZC, ZB, 6.45, 8.85, B0 - 0.02, 'liso', BLANCO);
  ventana('izq', 1.2, 2.9, 6.5, 8.6, B0 - 0.03, {vidrio: 0x7d888c, marco: MARCO, nx: 2});
  caja(L - 0.05, B0, 7.35, 7.42, ZC - 0.07, ZC + 0.18, 'concreto', OSC);
  caja(L - 0.05, L + 0.18, 7.35, 7.42, ZC + 0.18, ZB, 'concreto', OSC);

  // undersides of the overhang
  soffit(L, B0, ZC, 0.9, Y0, GRIS2);
  soffit(B0, B1, 0, 0.9, Y0, GRIS2);
  soffit(B1, S, ZR, 0.9, Y0, GRIS2);
  soffit(S, R, 0, 0.9, Y0, GRIS2);
  soffit(5.8, 9.7, 0.9, 5, Y0, 0x5a5955);

  // ---------- rear volumes (lot notch on the right) ----------
  caja(L, 11.15, 0, YT, 10.2, 15.25, 'concreto', VERDE);
  caja(L, R, 0, YT, 15.25, 24.5, 'concreto', VERDE);

  // ---------- main facade windows ----------
  const tira = (a0, a1, y0, y1, p, fr, vid) => {
    let a = a0;
    fr.forEach((f, i) => {
      const b = a + f * (a1 - a0);
      ventana('frente', a, b, y0, y1, p, {
        vidrio: vid[i], marco: MARCO, grosor: 0.05, saliente: i % 2 ? 0.08 : 0.05
      });
      a = b;
    });
  };
  const vBahia = [0xaeb4b0, 0xc3c8c6, 0xb7c2ca];
  const vDer = [0x5b5853, 0xc0c5c5, 0x9fb2c2];
  pisos.forEach(([y0, y1], k) => {
    const c = vBahia[k], d = vDer[k];
    // projecting bay: wide / narrow / wide / narrow / wide
    tira(B0 + 0.03, B1 - 0.05, y0, y1, 0, [0.28, 0.08, 0.26, 0.08, 0.30], [c, 0x8d9694, c, 0x8d9694, c]);
    ventana('izq', 0.03, ZC - 0.02, y0, y1, B0, {vidrio: c, marco: MARCO, grosor: 0.04, saliente: 0.03});
    ventana('der', 0.03, ZR - 0.05, y0, y1, B1, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.03});
    caja(B0 - 0.06, B1 + 0.07, y0 - 0.08, y0, -0.12, 0.05, 'concreto', OSC);
    caja(B1, B1 + 0.07, y0 - 0.08, y0, 0.05, ZR, 'concreto', OSC);
    // small window in the recessed strip
    ventana('frente', 6.3, 7.12, y0 - 0.05, y1, ZR, {vidrio: k === 2 ? 0x4b5254 : CORT, marco: MARCO, grosor: 0.06});
    caja(6.22, 7.2, y0 - 0.13, y0 - 0.05, ZR - 0.1, ZR + 0.02, 'concreto', OSC);
    // right window: wide / narrow / narrow / wide
    tira(W0 + 0.02, W1 - 0.02, y0, y1, ZW, [0.40, 0.11, 0.10, 0.39], [d, 0x8f9999, 0xb9c4c6, d]);
    caja(W0 - 0.12, W1 + 0.12, y0 - 0.08, y0, -0.09, ZW + 0.02, 'concreto', OSC);
    if (k === 1) {
      pano('frente', W0 + 0.09, W0 + 1.28, 8.18, 8.22, ZW - 0.03, 'liso', 0x9da3a3);
      pano('frente', W0 + 2.14, W1 - 0.09, 8.18, 8.22, ZW - 0.03, 'liso', 0x9da3a3);
    }
    // corner windows wrapping onto the left side (storeys 2 and 4)
    if (k !== 1) {
      ventana('frente', L + 0.02, B0 - 0.05, y0, y1, ZC, {vidrio: c, marco: MARCO, grosor: 0.05, nx: k === 0 ? 4 : 2});
      ventana('izq', ZC + 0.02, ZB, y0, y1, L, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4});
      caja(L - 0.07, B0, y0 - 0.08, y0, ZC - 0.1, ZC + 0.02, 'concreto', OSC);
      caja(L - 0.07, L + 0.02, y0 - 0.08, y0, ZC + 0.02, ZB + 0.05, 'concreto', OSC);
    }
  });
  // horizontal blinds of the top storey bay
  [[0.0, 0.28], [0.36, 0.62], [0.70, 1.0]].forEach(([f0, f1]) => {
    const w = B1 - B0 - 0.08, a = B0 + 0.03;
    for (let i = 0; i < 9; i++) {
      const y = 10.12 + i * 0.135;
      pano('frente', a + f0 * w + 0.07, a + f1 * w - 0.07, y, y + 0.045, -0.025, 'liso', 0xdde2e4);
    }
  });

  // ---------- glazed attic along the front ----------
  const ZA = 0.15, YA = 13.55, ZP = 4, YP = 14.2;
  caja(B0 - 0.03, R + 0.05, YT, YT + 0.09, -0.08, ZA + 0.1, 'concreto', OSC);
  caja(L - 0.05, B0, YT, YT + 0.09, ZC - 0.08, ZC + 0.2, 'concreto', OSC);
  caja(B0, R - 0.03, YT, YA, ZA, ZP, 'vidrio', 0xb5bdc0);
  caja(L + 0.05, B0, YT, YA, ZC + 0.1, ZP, 'vidrio', 0xb5bdc0);
  const NP = 15;
  rejilla(B0, R - 0.03, YT + 0.09, YA, NP, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, ZA, {vidrio: i % 3 === 1 ? 0xd0d6d8 : 0xbcc5c9, marco: MARCO, grosor: 0.045});
    // diagonal roof bars seen through the glass
    cuad([a0 + 0.12, y0 + 0.1, ZA - 0.03], [a0 + 0.17, y0 + 0.1, ZA - 0.03],
         [a1 - 0.12, y1 - 0.1, ZA - 0.03], [a1 - 0.17, y1 - 0.1, ZA - 0.03], 'metal', 0xe2e4e2);
  }, {margenX: 0, margenY: 0});
  ventana('frente', L + 0.05, B0, YT + 0.09, YA, ZC + 0.1, {vidrio: 0xbcc5c9, marco: MARCO, grosor: 0.045, nx: 2});
  ventana('izq', ZC + 0.1, ZP, YT + 0.09, YA, L + 0.05, {vidrio: 0xbcc5c9, marco: MARCO, grosor: 0.045, saliente: 0.05, nx: 5});
  // metal head rail
  caja(B0 - 0.05, R, YA, YA + 0.08, ZA - 0.1, ZA + 0.06, 'metal', 0x8b8f90);
  caja(L, B0, YA, YA + 0.08, ZC, ZC + 0.16, 'metal', 0x8b8f90);
  caja(L, L + 0.1, YA, YA + 0.08, ZC + 0.16, ZP, 'metal', 0x8b8f90);
  // sloped glass roof
  inclinado(B0, R - 0.03, YA + 0.04, ZA, YP, ZP, 'vidrio', 0xa9b2b5);
  inclinado(L + 0.05, B0, YA + 0.04, ZC + 0.1, YP, ZP, 'vidrio', 0xa9b2b5);
  for (let i = 0; i <= NP; i++) {
    const x = B0 + i * (R - 0.08 - B0) / NP;
    inclinado(x, x + 0.05, YA + 0.07, ZA, YP + 0.03, ZP, 'metal', MARCO);
  }
  cuad([R - 0.01, YT, ZA], [R - 0.01, YT, ZP], [R - 0.01, YP, ZP], [R - 0.01, YA, ZA], 'vidrio', 0xb5bdc0);
  cuad([L + 0.04, YA, ZC + 0.1], [L + 0.04, YA, ZP], [L + 0.04, YP, ZP], [L + 0.04, YA + 0.05, ZC + 0.1], 'vidrio', 0xb5bdc0);
  // open sashes
  [B0 + 0.02, 3.75, 6.1, 8.9, 11.2, 13.6].forEach((x) => {
    const e = x + 0.16, z1 = -0.32;
    cuad([x, 12.55, ZA - 0.02], [e, 12.55, z1], [e, 13.5, z1], [x, 13.5, ZA - 0.02], 'vidrio', 0xccd3d5);
    cuad([x, 13.45, ZA - 0.02], [e, 13.45, z1], [e, 13.52, z1], [x, 13.52, ZA - 0.02], 'metal', BLANCO);
    cuad([x, 12.52, ZA - 0.02], [e, 12.52, z1], [e, 12.58, z1], [x, 12.58, ZA - 0.02], 'metal', BLANCO);
    caja(e - 0.02, e + 0.02, 12.52, 13.52, z1 - 0.02, z1 + 0.02, 'metal', BLANCO);
  });

  // ---------- roofs ----------
  caja(L, R, YT, YP, ZP, 10.2, 'concreto', VERDE);
  techo(L + 0.15, R - 0.15, ZP + 0.15, 10.05, YP + 0.02, 'concreto', 0x85847e);
  caja(L, R, YP, YP + 0.08, ZP, ZP + 0.15, 'concreto', OSC);
  caja(L, L + 0.15, YP, YP + 0.08, ZP + 0.15, 10.2, 'concreto', OSC);
  caja(R - 0.15, R, YP, YP + 0.08, ZP + 0.15, 10.2, 'concreto', OSC);
  caja(2.2, 2.9, YP, 14.6, 7.5, 8.2, 'concreto', GRIS);
  techo(L + 0.15, 11, 10.2, 15.25, YT + 0.02, 'concreto', 0x85847e);
  techo(L + 0.15, R - 0.15, 15.25, 24.35, YT + 0.02, 'concreto', 0x85847e);
  caja(L, L + 0.15, YT, YT + 0.35, 10.2, 24.5, 'concreto', VERDE);
  caja(L + 0.15, R, YT, YT + 0.35, 24.35, 24.5, 'concreto', VERDE);
  caja(R - 0.15, R, YT, YT + 0.35, 15.25, 24.35, 'concreto', VERDE);
  caja(11, 11.15, YT, YT + 0.35, 10.2, 15.25, 'concreto', VERDE);
  caja(11.15, R - 0.15, YT, YT + 0.35, 15.25, 15.4, 'concreto', VERDE);
  ventana('fondo', 3, 6, 12.8, 13.9, 10.2, {vidrio: 0x7d898e, marco: MARCO, nx: 3});
  ventana('fondo', 9, 12, 12.8, 13.9, 10.2, {vidrio: 0x7d898e, marco: MARCO, nx: 3});

  // ---------- side, courtyard and back windows ----------
  pisos.forEach(([y0, y1]) => {
    [7.2, 9.0, 17.5, 20.5].forEach((z) => {
      ventana('izq', z, z + 0.95, y0 + 0.5, y1, L, {vidrio: 0x5d686b, marco: MARCO, saliente: 0.05, nx: 2});
    });
    ventana('der', 11.2, 14.2, y0, y1, 11.15, {vidrio: 0x7d898e, marco: MARCO, nx: 3});
    ventana('fondo', 12, 14.6, y0, y1, 10.2, {vidrio: 0x7d898e, marco: MARCO, nx: 2});
    ventana('frente', 12, 14.6, y0, y1, 15.25, {vidrio: 0x7d898e, marco: MARCO, nx: 2});
    [[1.2, 4.6], [6.4, 7.4], [9.2, 12.6]].forEach(([a, b]) => {
      ventana('fondo', a, b, y0, y1, 24.5, {vidrio: 0x7d898e, marco: MARCO, nx: b - a > 2 ? 4 : 1});
      caja(a - 0.08, b + 0.08, y0 - 0.08, y0, 24.48, 24.58, 'concreto', OSC);
    });
  });
  ventana('fondo', 2, 4.4, 1.1, 2.6, 24.5, {vidrio: 0x5d686b, marco: MARCO, nx: 3});
  pano('fondo', 6.4, 7.4, 0, 2.2, 24.52, 'metal', 0x5c605f);

  // ---------- terraces and steps ----------
  const PZ = 0x807f79;
  [[L, 5.75], [9.4, R]].forEach(([a, b]) => {
    caja(a, b, 0, 0.5, 0, 0.9, 'concreto', PZ);
    caja(a, b, 0, 0.34, -0.35, 0, 'concreto', 0x74736d);
    caja(a, b, 0, 0.17, -0.7, -0.35, 'concreto', 0x6b6a65);
  });
  // ramp to the lobby, and stepped brick walls flanking the garage ramp
  inclinado(7.95, 9.4, 0.02, -0.8, 0.5, 1, 'concreto', 0x8b8a84);
  caja(7.95, 9.7, 0, 0.5, 1, 5, 'concreto', PZ);
  caja(7.95, 9.7, 0.5, 0.67, 3, 5, 'concreto', 0x9a7a62);
  caja(7.95, 9.7, 0.67, 0.84, 3.4, 5, 'concreto', 0x9a7a62);
  caja(5.75, 6.0, 0, 0.78, 0, 0.9, 'ladrillo', LAD);
  caja(5.75, 6.0, 0, 0.42, -0.75, 0, 'ladrillo', LAD);
  caja(7.7, 7.95, 0, 0.85, 0.4, 3, 'ladrillo', LAD);
  caja(7.7, 7.95, 0, 0.6, -0.3, 0.4, 'ladrillo', LAD);
  caja(7.7, 7.95, 0, 0.35, -0.9, -0.3, 'ladrillo', LAD);
  pano('izq', -0.3, 3, 0, 0.5, 7.68, 'liso', 0x3f5a3c);
  techo(5.8, 7.7, 0.9, 5, 0.02, 'concreto', 0x34353a);
  // back of the passage: garage door and glazed lobby door
  pano('frente', 5.85, 7.7, 0, 2.6, 4.97, 'metal', 0x25282a);
  for (let i = 1; i < 6; i++) pano('frente', 5.85, 7.7, i * 0.43, i * 0.43 + 0.03, 4.95, 'metal', 0x44484a);
  ventana('frente', 8.05, 9.6, 0.84, 3.0, 5, {vidrio: 0x343b3e, marco: 0x6b6e6e, nx: 3});
  // lobby handrail posts
  for (let i = 0; i < 5; i++) caja(7.8, 7.84, 0.8, 1.75, 0.6 + i * 0.55, 0.64 + i * 0.55, 'metal', 0xb9bcbc);
  caja(7.8, 7.84, 1.75, 1.79, 0.6, 2.84, 'metal', 0xb9bcbc);

  // ---------- left shops ----------
  const G = 0.9;
  // hardware store
  pano('frente', 0.15, 1.35, 0.5, 2.9, G - 0.01, 'liso', NEGRO);
  ventana('frente', 0.15, 1.12, 0.5, 2.9, G - 0.01, {vidrio: 0x3b4543, marco: 0x4a4e4e, nx: 2});
  caja(L, 1.75, 2.92, 3.48, G - 0.12, G, 'liso', 0xe3cf1c);
  aviso('frente', L + 0.02, 1.73, 3.12, 3.46, G - 0.14, 'FERRETERO EL VIRREY', {fondo: 0xe8d31e, tinta: 0xb3261c});
  aviso('frente', L + 0.02, 1.73, 2.94, 3.11, G - 0.14, '320 230 30 36 - 548 57 05', {fondo: 0xe8d31e, tinta: 0x2b3a7a});
  caja(1.14, 1.5, 0.55, 2.85, G - 0.08, G, 'liso', 0xe6d443);
  [[2.3, 2.6, 0x2d4f9a], [1.85, 2.15, 0xb3392c], [1.4, 1.7, 0x2f6fa8], [0.85, 1.2, 0x3a4f86]].forEach(([a, b, c]) =>
    pano('frente', 1.19, 1.45, a, b, G - 0.09, 'liso', c));
  // LUXURY hairdresser
  caja(1.85, 5.15, 2.88, 3.48, G - 0.12, G, 'liso', 0x15151b);
  aviso('frente', 2.65, 4.45, 3.02, 3.46, G - 0.14, 'LUXURY', {fondo: 0x15151b, tinta: 0xb9b4ff});
  aviso('frente', 1.9, 2.6, 2.9, 3.02, G - 0.14, '300 692 0895', {fondo: 0x15151b, tinta: 0xd8d8d8});
  aviso('frente', 4.4, 5.1, 2.9, 3.02, G - 0.14, '315 697 8640', {fondo: 0x15151b, tinta: 0xd8d8d8});
  ventana('frente', 1.88, 3.0, 0.5, 2.85, G, {vidrio: 0x272c2f, marco: 0xaeb2b2, grosor: 0.05, nx: 2});
  caja(2.4, 2.43, 1.2, 1.9, G - 0.13, G, 'metal', 0xd0d2d2);
  ventana('frente', 3.25, 4.95, 1.2, 2.72, G, {vidrio: 0x2f3b3c, marco: 0xb4b5b0, grosor: 0.08});
  for (let i = 0; i < 6; i++) {
    const y = 1.62 + i * 0.16;
    pano('frente', 3.45, 3.8 + (i % 3) * 0.08, y, y + 0.05, G - 0.04, 'liso', 0xc9d3d0);
    pano('frente', 4.1, 4.55 + (i % 2) * 0.14, y, y + 0.05, G - 0.04, 'liso', 0xc9d3d0);
  }
  pano('frente', 3.35, 4.85, 1.32, 1.5, G - 0.04, 'liso', 0x8a4a55);
  caja(3.2, 5.0, 0.95, 1.18, G - 0.1, G, 'liso', 0xb3b1ab);

  // ---------- right premises: grilled windows and folding gate ----------
  const REJ = 0xc4c8c4;
  [[10.2, 11.4], [13.95, 15.2]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.95, 2.8, G, {vidrio: 0x36433f, marco: BLANCO, grosor: 0.06});
    const n = 8, w = (b - a - 0.12) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.06 + i * w;
      pano('frente', x - 0.01, x + 0.01, 1.0, 2.75, G - 0.05, 'metal', REJ);
    }
    for (let i = 0; i < n; i++) {
      const x = a + 0.06 + i * w, u = i % 2 ? 1.75 : 1.5, v = i % 2 ? 1.5 : 1.75;
      cuad([x, u, G - 0.055], [x + w, v, G - 0.055], [x + w, v + 0.03, G - 0.055], [x, u + 0.03, G - 0.055], 'metal', REJ);
    }
    pano('frente', a + 0.1, a + 0.28, 2.5, 2.68, G - 0.06, 'liso', 0xa8483a);
  });
  // darker recessed-looking door bay between the piers
  pano('frente', 11.7, 13.65, 0.5, 3.48, G - 0.01, 'concreto', 0x5f5b54);
  ventana('frente', 11.75, 13.6, 0.5, 2.75, G - 0.01, {vidrio: 0x3a4340, marco: 0xb5b8b4, grosor: 0.06, nx: 2});
  const nx = 12, ny = 5, gw = 1.73 / nx, gh = 2.1 / ny;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const x = 11.81 + i * gw, y = 0.57 + j * gh, z = G - 0.075;
      cuad([x, y, z], [x + 0.018, y, z], [x + gw, y + gh, z], [x + gw - 0.018, y + gh, z], 'metal', REJ);
      cuad([x + gw - 0.018, y, z], [x + gw, y, z], [x + 0.018, y + gh, z], [x, y + gh, z], 'metal', REJ);
    }
  }
  // pier joints
  [9.72, 11.62, 13.68].forEach((x) => pano('frente', x, x + 0.03, 0.5, 3.48, G - 0.015, 'concreto', 0x6a6862));
}
