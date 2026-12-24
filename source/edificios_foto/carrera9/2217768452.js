export const medidas = { ancho: 17.8, fondo: 15.7, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---- plan: oblique street front, straight left side, rear-left wing ----
  const XL = 4.36, XB = 4.56, XR = 17.72, ZB = 14.5, ZW = 11.5;
  const A = [XL, 0.2], B = [XR, 5.07];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
  const INS = 0.22;
  // front plane: s along facade, y height, o outward offset
  const P = (s, y, o) => [A[0] + dx * s + dz * o, y, A[1] + dz * s - dx * o];
  const s0 = (XB - XL + dz * INS) / dx;
  const s1 = (XR - XL + dz * INS) / dx;
  const c0 = P(s0, 0, -INS), c1 = P(s1, 0, -INS);
  const Y1 = 2.75, Y2 = 3.45, Y3 = 5.0, Y4 = 7.8, YE = 7.95, YR = 8.42;

  const GRIS = 0xa3a7a4, NAR = 0xb9764e, OLIVA = 0x5b5d54, BLANCO = 0xd3d6d6;
  const ALU = 0xc3c8ca, VID = 0x66747a, VID2 = 0x59666a, NEGRO = 0x1d1d20;
  const LADR = 0x9c5b41, ROSA = 0xc48d88, JUNTA = 0x858986;

  const fq = (a, b, y0, y1, o, mat, col) =>
    cuad(P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o), mat, col);
  const fbox = (a, b, y0, y1, o0, o1, mat, col) => {
    fq(a, b, y0, y1, o1, mat, col);
    cuad(P(a, y0, o0), P(a, y0, o1), P(a, y1, o1), P(a, y1, o0), mat, col);
    cuad(P(b, y0, o0), P(b, y0, o1), P(b, y1, o1), P(b, y1, o0), mat, col);
    cuad(P(a, y1, o0), P(b, y1, o0), P(b, y1, o1), P(a, y1, o1), mat, col);
    cuad(P(a, y0, o0), P(b, y0, o0), P(b, y0, o1), P(a, y0, o1), mat, col);
  };

  // ---- solid core ----
  caja(XB + 0.08, XR - 0.08, 0, 7.75, 5.4, ZB - 0.08, 'liso', 0x6d7070);

  // ---- front walls ----
  fq(s0, s1, 0, Y1, -INS, 'concreto', OLIVA);
  fq(0, L, Y1, Y2, 0, 'liso', NAR);
  fq(0, L, Y2, Y3, 0, 'liso', GRIS);
  fq(s0, s1, Y3, Y4 + 0.05, -INS, 'liso', 0x4a5255);
  // soffits and ledges of the projecting band
  cuad(P(0, Y1, 0), P(L, Y1, 0), P(s1, Y1, -INS), P(s0, Y1, -INS), 'liso', 0x8a5a3e);
  cuad(P(0, Y3, 0), P(L, Y3, 0), P(s1, Y3, -INS), P(s0, Y3, -INS), 'metal', 0x7d807e);
  cuad([XL, Y1, A[1]], [XB, Y1, c0[2]], [XB, Y1, ZW], [XL, Y1, ZW], 'liso', 0x8a5a3e);
  cuad([XL, Y3, A[1]], [XB, Y3, c0[2]], [XB, Y3, ZW], [XL, Y3, ZW], 'metal', 0x7d807e);
  // band joints and cap line
  for (const s of [3.9, 6.65, 9.55, 12.75]) fq(s, s + 0.02, Y1, Y3, 0.008, 'liso', JUNTA);
  fq(0, L, 4.18, 4.195, 0.008, 'liso', JUNTA);
  fbox(0, L, Y3 - 0.05, Y3 + 0.02, -0.05, 0.03, 'metal', 0x747876);
  fq(0, L, Y2 - 0.02, Y2 + 0.01, 0.01, 'liso', 0x7c6250);

  // ---- left side walls ----
  pano('izq', c0[2], ZW, 0, Y1, XB, 'concreto', ROSA);
  pano('izq', A[1], ZW, Y1, Y2, XL, 'liso', 0xc07f62);
  pano('izq', A[1], ZW, Y2, Y3, XL, 'liso', GRIS);
  pano('izq', c0[2], ZW, Y3, YE, XB, 'liso', 0xbfc4c4);
  for (const z of [2.9, 5.8, 8.7]) pano('izq', z, z + 0.02, Y1, Y3, XL - 0.008, 'liso', JUNTA);

  // ---- right side (party wall: brick piers, white wall, grey panels) ----
  const DZ = ZB - c1[2];
  pano('der', c1[2], ZB, 0, 2.1, XR, 'ladrillo', LADR);
  pano('der', c1[2], ZB, 2.1, Y1, XR, 'liso', 0xd2d2cc);
  pano('der', B[1], ZB, Y1, Y3, XR, 'liso', 0xd2d2cc);
  pano('der', c1[2], ZB, Y3, YE, XR, 'liso', 0x979c9b);
  pano('der', c1[2] + DZ * 0.13, c1[2] + DZ * 0.39, 0.1, 2.08, XR + 0.015, 'liso', 0xa5a9ab);
  pano('der', c1[2] + DZ * 0.54, c1[2] + DZ * 0.79, 0.1, 2.08, XR + 0.015, 'liso', 0xa5a9ab);
  pano('der', c1[2], ZB, Y3 - 0.03, Y3 + 0.02, XR + 0.012, 'liso', 0x7f8382);
  pano('der', c1[2], ZB, YE - 0.1, YE, XR + 0.02, 'metal', 0x6d716f);
  for (const f of [0.27, 0.32, 0.6]) pano('der', c1[2] + DZ * f, c1[2] + DZ * f + 0.025, Y3, YE - 0.1, XR + 0.01, 'liso', 0x858a89);
  pano('der', c1[2], ZB, 6.85, 6.87, XR + 0.01, 'liso', 0x858a89);

  // ---- back ----
  pano('fondo', XB, XR, 0, YE, ZB, 'concreto', 0x9a9c97);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 5.6 + i * 3, 7.4 + i * 3, 5.6, 7.1, ZB, { vidrio: VID, marco: ALU, nx: 2 });
  }

  // ---- rear-left wing ----
  const WX = 0.18, WH = 8.1;
  caja(WX, XB, 0, 3.0, ZW, 15.35, 'concreto', ROSA);
  caja(WX, XB, 3.0, WH, ZW, 15.35, 'liso', 0xb9bebe);
  techo(WX, XB, ZW, 15.35, WH + 0.01, 'concreto', 0x7b7e7c);
  pano('frente', WX, XL, 4.95, 5.0, ZW - 0.012, 'liso', 0x858a89);
  pano('izq', ZW, 15.35, 4.95, 5.0, WX - 0.012, 'liso', 0x858a89);
  pano('frente', WX, XL, WH - 0.1, WH, ZW - 0.015, 'metal', 0x8b908f);
  pano('izq', ZW, 15.35, WH - 0.1, WH, WX - 0.015, 'metal', 0x8b908f);
  ventana('frente', 0.75, 3.6, 5.1, 7.8, ZW, { vidrio: 0x8b989c, marco: ALU, nx: 3, ny: 2 });
  ventana('izq', 12.1, 14.6, 5.1, 7.8, WX, { vidrio: 0x8b989c, marco: ALU, nx: 3, ny: 2 });

  // ---- low gable roof, ridge running front to back ----
  const sm = L / 2, xm = (XL + XR) / 2;
  const ROOF = 0x686c6a;
  cuad(P(0, YE, 0), P(sm, YR, 0), [xm, YR, ZB], [XL, YE, ZB], 'metal', ROOF);
  cuad(P(sm, YR, 0), P(L, YE, 0), [XR, YE, ZB], [xm, YR, ZB], 'metal', ROOF);
  // eave underside
  cuad(P(0, Y4 + 0.04, 0), P(L, Y4 + 0.04, 0), P(s1, Y4 + 0.04, -INS), P(s0, Y4 + 0.04, -INS), 'metal', 0x858a8a);
  cuad([XL, YE, A[1]], [XB, YE, c0[2]], [XB, YE, ZB], [XL, YE, ZB], 'metal', 0x858a8a);
  // front gable strip and corrugated dark edge
  const ry = s => YE + (YR - YE) * (1 - Math.abs(s - sm) / sm);
  const tira = (a, b, ya0, ya1, yb0, yb1, o, mat, col) =>
    cuad(P(a, ya0, o), P(b, yb0, o), P(b, yb1, o), P(a, ya1, o), mat, col);
  tira(0, sm, Y4 + 0.04, YE, Y4 + 0.04, YR, 0, 'liso', 0x7a7f7f);
  tira(sm, L, Y4 + 0.04, YR, Y4 + 0.04, YE, 0, 'liso', 0x7a7f7f);
  tira(0, sm, YE - 0.1, YE + 0.03, YR - 0.1, YR + 0.03, 0.02, 'metal', 0x454947);
  tira(sm, L, YR - 0.1, YR + 0.03, YE - 0.1, YE + 0.03, 0.02, 'metal', 0x454947);
  cuad([XB, YE, ZB], [XR, YE, ZB], [xm, YR, ZB], [xm - 0.01, YR, ZB], 'concreto', 0x9a9c97);
  // leftover brackets of the old parapet
  for (let i = 0; i < 16; i++) {
    const s = 0.35 + i * 0.89;
    if (s < L - 0.1) fbox(s, s + 0.05, Y4 + 0.05, ry(s) + 0.1, 0, 0.05, 'metal', BLANCO);
  }
  // translucent roof sheets
  const ty = x => YE + (YR - YE) * (1 - Math.abs(x - xm) / (xm - XL)) + 0.02;
  for (const x of [6.2, 9.0, 12.2, 15.0]) {
    cuad([x, ty(x), 6], [x + 0.9, ty(x + 0.9), 6], [x + 0.9, ty(x + 0.9), 13.5], [x, ty(x), 13.5], 'liso', 0xcfd6d4);
  }

  // ---- front curtain wall: paired mullions every two panes ----
  const YT = 5.55, og = -0.17, of0 = -INS, of1 = -0.08;
  const dobles = [3.65, 7.25, 10.95];
  const bordes = [s0 + 0.05, 1.95, 3.65, 5.43, 7.25, 9.0, 10.95, 12.45, 13.65, 14.02];
  for (let i = 0; i < bordes.length - 1; i++) {
    fq(bordes[i], bordes[i + 1], Y3 + 0.03, YT, og, 'vidrio', VID2);
    fq(bordes[i], bordes[i + 1], YT, Y4 - 0.05, og, 'vidrio', VID);
  }
  fq(14.02, s1, Y3, Y4 + 0.04, og, 'liso', 0x8f9594);
  for (const s of [1.95, 5.43, 9.0, 12.45, 13.65, 14.02]) fbox(s - 0.04, s + 0.04, Y3, Y4, of0, of1, 'metal', ALU);
  for (const s of dobles) {
    fbox(s - 0.18, s - 0.1, Y3, Y4, of0, of1, 'metal', ALU);
    fbox(s + 0.1, s + 0.18, Y3, Y4, of0, of1, 'metal', ALU);
    fq(s - 0.1, s + 0.1, Y3, Y4, og + 0.02, 'vidrio', 0x7d8a8e);
  }
  fbox(s0, s0 + 0.13, Y3, Y4, of0, of1, 'metal', BLANCO);
  fbox(s1 - 0.1, s1 - 0.02, Y3, Y4, of0, of1, 'metal', 0x9ba09f);
  fbox(s0, 14.05, YT - 0.035, YT + 0.035, of0, of1 - 0.01, 'metal', ALU);
  fbox(s0, s1 - 0.02, Y4 - 0.09, Y4 + 0.04, of0, of1 + 0.01, 'metal', ALU);
  fbox(s0, 14.05, Y3, Y3 + 0.05, of0, of1 - 0.01, 'metal', ALU);

  // ---- left side glazing ----
  const zs = [0.6, 1.15, 2.7, 4.35, 6.0, 7.75, 9.45, 11.2];
  for (let i = 0; i < zs.length - 1; i++) {
    ventana('izq', zs[i], zs[i + 1], 5.5, 7.75, XB, { vidrio: VID, marco: ALU, grosor: 0.06 });
    pano('izq', zs[i] + 0.04, zs[i + 1] - 0.04, 5.06, 5.46, XB - 0.012, 'liso', 0xa9b3b4);
  }
  pano('izq', c0[2], ZW, 7.8, YE, XB - 0.03, 'metal', BLANCO);

  // ---- graffiti helpers ----
  const FB = (s, y, o) => P(s, y, o);
  const FG = (s, y, o) => P(s, y, o - INS);
  const LB = (z, y, o) => [XL - o, y, z];
  const LG = (z, y, o) => [XB - o, y, z];
  const RW = (z, y, o) => [XR + o, y, z];
  const poli = (F, q, col, o) =>
    cuad(F(q[0], q[1], o), F(q[2], q[3], o), F(q[4], q[5], o), F(q[6], q[7], o), 'liso', col);
  const rect = (F, a, b, y0, y1, col, o) => poli(F, [a, y0, b, y0, b, y1, a, y1], col, o);
  const mancha = (F, a, b, y0, y1, col, o) => {
    const k = (b - a) * 0.26, h = (y1 - y0) * 0.27;
    poli(F, [a + k, y0, b - k, y0, b, y0 + h, a, y0 + h], col, o);
    rect(F, a, b, y0 + h, y1 - h, col, o);
    poli(F, [a, y1 - h, b, y1 - h, b - k, y1, a + k, y1], col, o);
  };
  const letra = (F, a, b, y0, y1, borde, relleno, g) => {
    mancha(F, a, b, y0, y1, borde, 0.014);
    mancha(F, a + g, b - g, y0 + g, y1 - g, relleno, 0.026);
  };

  // ---- front ground floor: two roller shutters ----
  const cortina = (a, b, y0, base, raya) => {
    fbox(a - 0.08, b + 0.08, 2.36, Y1, -INS, -0.04, 'metal', NEGRO);
    fq(a, b, y0, 2.36, -INS + 0.01, 'metal', base);
    for (let y = y0 + 0.08; y < 2.32; y += 0.12) fq(a, b, y, y + 0.02, -INS + 0.034, 'metal', raya);
    fbox(a - 0.06, a, y0, 2.36, -INS, -INS + 0.06, 'metal', 0x2a2a2c);
    fbox(b, b + 0.06, y0, 2.36, -INS, -INS + 0.06, 'metal', 0x2a2a2c);
    fbox(a - 0.06, b + 0.06, y0 - 0.06, y0, -INS, -INS + 0.07, 'concreto', 0x8a8578);
  };
  cortina(0.65, 3.78, 0.4, 0x8d6e50, 0x5a4433);
  cortina(4.22, 7.05, 0.5, 0x242428, 0x4a4a50);
  // tan lettering on shutter 1
  for (let i = 0; i < 4; i++) letra(FG, 0.75 + i * 0.75, 1.47 + i * 0.75, 0.75, 2.2, 0x2a201b, 0xb98f65, 0.09);
  // black bubble letters with white outline on shutter 2
  for (let i = 0; i < 4; i++) letra(FG, 4.35 + i * 0.6, 4.98 + i * 0.6, 0.72, 2.1, 0xb9bcc0, 0x1b1b1f, 0.05);
  rect(FG, 4.25, 7.0, 0.52, 0.6, 0x6a4775, 0.04);
  // yellow tag on shutter header
  for (let i = 0; i < 3; i++) poli(FB, [5.78 + i * 0.2, 2.45, 5.95 + i * 0.2, 2.5, 6.0 + i * 0.2, 2.6, 5.85 + i * 0.2, 2.56], 0xc3c45a, -0.03);
  // purple/teal strip between shutters
  rect(FG, 3.88, 4.06, 0.3, 1.3, 0x4f9a98, 0.012);
  rect(FG, 3.88, 4.06, 1.3, 2.1, 0x8a6a9c, 0.012);
  // lower scribbles
  for (let i = 0; i < 6; i++) mancha(FG, 4.3 + i * 0.45, 4.65 + i * 0.45, 0.08, 0.38, i % 2 ? 0xb9bdb8 : 0x4a8f8f, 0.012);

  // silver piece
  poli(FG, [7.3, 0.35, 9.35, 0.25, 9.5, 1.3, 7.3, 1.45], 0x17171a, 0.012);
  poli(FG, [7.3, 1.4, 9.5, 1.25, 9.2, 2.12, 7.4, 2.1], 0x17171a, 0.012);
  for (let i = 0; i < 3; i++) {
    const a = 7.4 + i * 0.67;
    poli(FG, [a, 1.42, a + 0.55, 1.38, a + 0.48, 2.02, a + 0.08, 2.04], 0xb4b4ae, 0.025);
    poli(FG, [a, 0.42, a + 0.58, 0.4, a + 0.56, 1.32, a + 0.06, 1.34], 0xb4b4ae, 0.025);
    rect(FG, a + 0.24, a + 0.33, 0.55, 1.1, 0x17171a, 0.036);
    rect(FG, a + 0.24, a + 0.31, 1.6, 2.03, 0x17171a, 0.036);
  }
  // meter cabinet
  fbox(8.63, 9.42, 1.02, 1.86, -INS, -INS + 0.05, 'metal', 0x8d8f8a);
  fq(9.02, 9.035, 1.04, 1.84, -INS + 0.056, 'liso', 0x3a3a3a);
  poli(FG, [8.7, 1.1, 9.0, 1.1, 9.3, 1.8, 9.1, 1.8], 0x2a2a2c, 0.058);
  // black tag above
  for (let i = 0; i < 5; i++) poli(FG, [7.65 + i * 0.27, 2.25, 7.72 + i * 0.27, 2.25, 7.85 + i * 0.27, 2.56, 7.79 + i * 0.27, 2.56], 0x17171a, 0.012);

  // purple piece with blue clouds
  const MOR = 0x927596, AZO = 0x1d1c3c, CEL = 0x6f9fc6;
  for (const c of [[9.75, 10.2, 1.5, 2.1], [10.9, 11.3, 2.05, 2.35], [12.3, 12.7, 2.0, 2.35], [13.3, 13.65, 1.45, 2.1], [13.5, 13.8, 0.7, 1.4], [9.6, 9.95, 0.3, 0.9], [11.6, 12.1, 0.08, 0.35]])
    mancha(FG, c[0], c[1], c[2], c[3], CEL, 0.01);
  const pieza = [
    [10.0, 1.45, 11.3, 1.25, 11.2, 2.2, 9.95, 2.25],
    [9.45, 0.9, 10.2, 0.45, 11.3, 1.4, 9.55, 1.6],
    [10.0, 0.2, 11.0, 0.15, 11.5, 1.15, 10.2, 0.95],
    [11.4, 1.55, 12.5, 1.5, 12.45, 2.2, 11.3, 2.15],
    [11.1, 0.25, 12.5, 0.4, 12.3, 1.6, 11.6, 1.6],
    [12.4, 0.95, 13.2, 1.0, 13.3, 2.15, 12.6, 2.1],
    [12.35, 0.4, 13.45, 0.65, 13.5, 1.2, 12.4, 1.15]
  ];
  for (const q of pieza) {
    const cx = (q[0] + q[2] + q[4] + q[6]) / 4, cy = (q[1] + q[3] + q[5] + q[7]) / 4;
    poli(FG, q, AZO, 0.02);
    poli(FG, q.map((v, i) => i % 2 ? cy + (v - cy) * 0.87 : cx + (v - cx) * 0.89), MOR, 0.032);
  }
  poli(FG, [10.45, 1.55, 10.75, 1.5, 10.7, 1.9, 10.55, 1.95], AZO, 0.044);
  rect(FG, 11.85, 12.0, 0.75, 1.25, AZO, 0.044);
  mancha(FG, 9.6, 9.85, 1.2, 1.45, AZO, 0.044);
  letra(FG, 13.85, 14.15, 0.5, 1.2, 0xc98aa8, 0x6a6a62, 0.06);

  // ---- graffiti on the grey band (front) ----
  for (let i = 0; i < 3; i++) letra(FB, 0.3 + i * 0.82, 1.15 + i * 0.82, 3.5, 4.72, 0x1e1e20, 0xa9abb0, 0.08);
  // silver bubble piece with green halo
  poli(FB, [3.2, 3.62, 5.55, 3.5, 5.3, 4.6, 4.1, 4.66], 0x3b6b41, 0.01);
  poli(FB, [3.27, 3.68, 4.1, 3.6, 4.1, 4.58, 3.75, 4.42], 0x5b5963, 0.02);
  poli(FB, [3.38, 3.74, 4.0, 3.86, 4.0, 4.44, 3.72, 4.3], 0xa9a8b2, 0.03);
  letra(FB, 3.95, 4.75, 3.52, 4.62, 0x4a4852, 0xb4b3bc, 0.06);
  letra(FB, 4.68, 5.55, 3.5, 4.6, 0x4a4852, 0xb4b3bc, 0.09);
  rect(FB, 4.3, 4.38, 3.6, 3.95, 0x4a4852, 0.04);
  mancha(FB, 4.95, 5.18, 3.72, 4.1, 0x4a4852, 0.042);
  // helmeted rabbit
  poli(FB, [5.72, 4.4, 6.05, 4.5, 6.12, 4.85, 5.9, 4.82], 0x3b6b41, 0.012);
  poli(FB, [6.3, 4.5, 6.72, 4.4, 6.6, 4.88, 6.35, 4.86], 0x3b6b41, 0.012);
  letra(FB, 5.65, 6.78, 3.5, 4.65, 0x4a4852, 0xb9b8c0, 0.06);
  rect(FB, 5.86, 6.55, 4.08, 4.36, 0x3d4a55, 0.036);
  rect(FB, 5.93, 6.48, 4.13, 4.31, 0x7fb0c6, 0.046);
  rect(FB, 6.05, 6.16, 3.66, 3.84, 0x8fb3d6, 0.042);
  rect(FB, 6.2, 6.31, 3.66, 3.84, 0x8fb3d6, 0.042);
  mancha(FB, 6.12, 6.25, 3.9, 4.0, 0x3b6b41, 0.042);
  // cat
  poli(FB, [7.3, 4.3, 7.65, 4.4, 7.5, 4.58, 7.32, 4.55], 0x24303a, 0.012);
  poli(FB, [7.8, 4.4, 8.2, 4.25, 8.08, 4.66, 7.95, 4.6], 0x24303a, 0.012);
  letra(FB, 7.28, 8.24, 3.68, 4.52, 0x24303a, 0xb9c2c6, 0.05);
  poli(FB, [7.5, 4.22, 7.85, 4.22, 7.88, 4.55, 7.42, 4.5], 0x24303a, 0.036);
  for (const e of [7.5, 7.85]) rect(FB, e, e + 0.17, 4.05, 4.08, 0x24303a, 0.036);
  rect(FB, 7.6, 7.9, 3.8, 3.825, 0x24303a, 0.036);
  for (let i = 0; i < 3; i++) {
    const y = 3.86 + i * 0.11;
    rect(FB, 7.12, 7.42, y, y + 0.018, 0x24303a, 0.04);
    rect(FB, 8.08, 8.42, y, y + 0.018, 0x24303a, 0.04);
  }
  // black piece with cream outline
  const CREMA = 0xb39c78, NG = 0x29282a;
  letra(FB, 8.93, 10.35, 4.05, 4.7, CREMA, NG, 0.04);
  letra(FB, 8.95, 10.45, 3.52, 4.2, CREMA, NG, 0.04);
  rect(FB, 9.35, 10.0, 4.1, 4.15, CREMA, 0.036);
  letra(FB, 10.4, 10.88, 4.22, 4.7, CREMA, NG, 0.03);
  letra(FB, 10.38, 10.9, 3.52, 4.24, CREMA, NG, 0.03);
  letra(FB, 10.84, 11.3, 3.52, 4.72, CREMA, NG, 0.03);
  poli(FB, [11.2, 4.0, 11.4, 4.0, 11.75, 4.68, 11.4, 4.7], NG, 0.03);
  poli(FB, [11.3, 3.55, 11.65, 3.55, 11.5, 4.2, 11.2, 4.2], NG, 0.03);
  letra(FB, 11.7, 12.25, 3.52, 4.25, CREMA, NG, 0.03);
  letra(FB, 11.85, 12.5, 4.25, 4.72, CREMA, NG, 0.03);
  // black strokes on the orange strip
  for (let i = 0; i < 4; i++) poli(FB, [7.55 + i * 0.2, 2.82, 7.68 + i * 0.2, 2.8, 8.1 + i * 0.09, 3.2, 8.0 + i * 0.09, 3.22], 0x3a2a24, 0.012);

  // ---- left side ground floor: painted shutters and door ----
  const persiana = (a, b, y0, y1, col, raya) => {
    caja(XB - 0.06, XB + 0.02, y1, y1 + 0.14, a - 0.06, b + 0.06, 'metal', 0x9c6a68);
    pano('izq', a, b, y0, y1, XB - 0.012, 'metal', col);
    for (let y = y0 + 0.1; y < y1; y += 0.15) pano('izq', a, b, y, y + 0.02, XB - 0.02, 'metal', raya);
  };
  persiana(0.75, 3.3, 0.25, 2.35, 0xcf9a9c, 0xa87678);
  persiana(3.9, 4.9, 0.1, 2.3, 0xb87c7c, 0x8e5c5e);
  persiana(5.4, 6.4, 0.05, 2.3, 0x8d6468, 0x6a484c);
  persiana(7.0, 9.3, 0.25, 2.3, 0x6d8fa8, 0x4d6c86);
  const cols = [0xd8b0b0, 0x5f86a6, 0xc8645c, 0xe0d2cc, 0x8a5f78, 0xd98f62];
  for (let i = 0; i < 9; i++) {
    const a = 0.6 + i * 1.18;
    poli(LG, [a, 0.25 + (i % 3) * 0.2, a + 0.8, 0.15, a + 0.95, 1.2 + (i % 2) * 0.5, a + 0.2, 1.5], cols[i % 6], 0.03);
  }
  poli(LG, [0.45, 0.02, 1.1, 0.02, 0.75, 0.9, 0.5, 1.1], 0x35507a, 0.042);
  // left band graffiti
  for (let i = 0; i < 5; i++) letra(LB, 0.8 + i * 0.72, 1.6 + i * 0.72, 3.5, 4.75, 0x222225, 0xb4b7ba, 0.08);
  for (let i = 0; i < 3; i++) letra(LB, 5.1 + i * 0.5, 5.55 + i * 0.5, 3.6, 4.4, 0x55585a, 0xadb1b0, 0.05);
  for (let i = 0; i < 4; i++) letra(LB, 7.3 + i * 0.8, 8.05 + i * 0.8, 3.5, 4.7, 0x1f1f22, i === 0 ? 0xc99360 : 0xb9bcbe, 0.09);

  // wing graffiti
  const WF = (x, y, o) => [x, y, ZW - o];
  for (let i = 0; i < 4; i++) letra(WF, 0.4 + i * 0.95, 1.25 + i * 0.95, 3.3, 4.6, 0x3a3a3e, 0xb5b8b8, 0.08);
  for (let i = 0; i < 4; i++) mancha(WF, 0.35 + i * 0.98, 1.2 + i * 0.98, 0.5, 2.3, cols[(i + 3) % 6], 0.012);

  // ---- right side mural: purple bird character and tags ----
  mancha(RW, 6.3, 8.0, 2.52, 2.66, 0xaaa9a4, 0.01);
  letra(RW, 6.4, 7.85, 2.6, 3.75, 0x1d1b2c, 0x5f5590, 0.06);
  letra(RW, 6.75, 7.75, 3.45, 4.05, 0x1d1b2c, 0xb9b9c2, 0.05);
  poli(RW, [7.0, 2.95, 7.12, 2.9, 7.2, 3.2, 7.08, 3.25], 0x1d1b2c, 0.036);
  for (let i = 0; i < 3; i++) poli(RW, [7.3 + i * 0.12, 4.0, 7.34 + i * 0.12, 4.0, 7.6 + i * 0.16, 4.25, 7.55 + i * 0.16, 4.25], 0x1d1b2c, 0.03);
  for (let i = 0; i < 4; i++) {
    poli(RW, [5.35 + i * 0.2, 3.05, 5.4 + i * 0.2, 3.05, 5.48 + i * 0.2, 3.45, 5.43 + i * 0.2, 3.45], 0x2a2a2c, 0.012);
    rect(RW, 8.6 + i * 0.45, 8.95 + i * 0.45, 2.3, 2.34, 0x3a3a3c, 0.012);
  }
}
