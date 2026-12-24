export const medidas = { ancho: 22.3, fondo: 37.9, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa98a70, BR2 = 0x8d6f58, BRL = 0xb39a7e, LADO = 0xa88d68;
  const MURO = 0xa85540, MURO2 = 0x97492f, TAPA = 0x7c4335;
  const CREMA = 0xb9a88c, OSC = 0x3b3936, ZINC = 0xaeb0ac, ZINC2 = 0x8e918e;
  const BLANCO = 0xdfe3e4, AZUL = 0x2a4fb5;

  // ---------- main gabled brick hall ----------
  const X0 = 0.2, X1 = 11.6, XM = 5.9, ZF = 3.3, ZB = 37.6, E = 6.6, A = 8.5;
  caja(X0, X1, 0, E, ZF, ZB, 'ladrillo', BR);
  for (const z of [ZF, ZB]) {
    cuad([X0, E, z], [XM, E, z], [XM, A, z], [(X0 + XM) / 2, (E + A) / 2, z], 'ladrillo', BR);
    cuad([XM, E, z], [X1, E, z], [(X1 + XM) / 2, (E + A) / 2, z], [XM, A, z], 'ladrillo', BR);
  }
  // sloped roof with overhangs
  const m = (A - E) / (XM - X0);
  const ry = (x) => A + 0.08 - m * Math.abs(x - XM);
  const RL = 0.05, RR = 11.75, RZ0 = 3.08, RZ1 = 37.7;
  for (const xe of [RL, RR]) {
    cuad([xe, ry(xe), RZ0], [XM, ry(XM), RZ0], [XM, ry(XM), RZ1], [xe, ry(xe), RZ1], 'metal', ZINC);
    for (const z of [RZ0, RZ1]) {
      cuad([xe, ry(xe) - 0.14, z], [XM, ry(XM) - 0.14, z], [XM, ry(XM), z], [xe, ry(xe), z], 'liso', OSC);
    }
    cuad([xe, ry(xe) - 0.14, RZ0], [xe, ry(xe) - 0.14, RZ1], [xe, ry(xe), RZ1], [xe, ry(xe), RZ0], 'liso', OSC);
    const xi = xe === RL ? X0 : X1;
    cuad([xe, ry(xe) - 0.14, RZ0], [xi, ry(xi) - 0.14, RZ0], [xi, ry(xi) - 0.14, RZ1], [xe, ry(xe) - 0.14, RZ1], 'liso', OSC);
    // sheet joints
    for (let z = 3.9; z < 37.4; z += 0.9) {
      cuad([xe, ry(xe) + 0.03, z], [XM, ry(XM) + 0.03, z], [XM, ry(XM) + 0.03, z + 0.1], [xe, ry(xe) + 0.03, z + 0.1], 'metal', ZINC2);
    }
  }
  caja(XM - 0.16, XM + 0.16, A - 0.05, A + 0.16, RZ0 + 0.05, RZ1 - 0.05, 'metal', ZINC2);

  // front: base, cornice, brick courses
  caja(X0, X1, 0, 0.6, ZF - 0.1, ZF, 'ladrillo', BR2);
  caja(X0 - 0.04, X1 + 0.04, 6.02, 6.16, ZF - 0.18, ZF, 'concreto', CREMA);
  caja(X0, X1, 6.16, 6.3, ZF - 0.1, ZF, 'ladrillo', BR2);
  caja(X0 - 0.04, X1 + 0.04, 6.3, 6.42, ZF - 0.16, ZF, 'ladrillo', BR2);
  for (let x = X0 + 0.1; x < X1 - 0.15; x += 0.3) {
    caja(x, x + 0.14, 6.18, 6.3, ZF - 0.15, ZF - 0.1, 'ladrillo', BRL);
  }

  // five windows and the brick piers between them
  const W = [[0.5, 1.75], [2.68, 4.0], [4.95, 6.22], [7.1, 8.42], [9.4, 10.68]];
  const vid = [0x4b5a62, 0x36424a, 0x8d9793, 0xb9c4c0, 0x3b464b];
  let prev = X0;
  for (let i = 0; i < 5; i++) {
    const a = W[i][0], b = W[i][1];
    const pa = i === 0 ? X0 : prev + 0.2, pb = a - 0.16;
    if (pb - pa > 0.1) caja(pa, pb, 0.6, 6.02, ZF - 0.13, ZF, 'ladrillo', BR);
    prev = b;
    ventana('frente', a, b, 4.5, 5.72, ZF, {vidrio: vid[i], marco: 0x77746c, grosor: 0.06, saliente: 0.04, nx: 5, ny: 3});
    if (i === 1 || i === 2 || i === 4) {
      pano('frente', a + 0.07, b - 0.07, i === 2 ? 5.02 : 5.4, 5.65, ZF - 0.05, 'liso', 0xc6cbc6);
    }
    caja(a - 0.12, b + 0.12, 5.74, 5.96, ZF - 0.09, ZF, 'ladrillo', BR2);
    caja(a - 0.12, b + 0.12, 4.38, 4.49, ZF - 0.17, ZF, 'concreto', CREMA);
  }
  caja(prev + 0.2, X1, 0.6, 6.02, ZF - 0.13, ZF, 'ladrillo', BR);

  // round window in the gable
  const cy = 7.25, N = 16, zr = ZF - 0.1, ro = 0.63, ri = 0.44;
  const pt = (r, i, z) => {
    const t = i * 2 * Math.PI / N;
    return [XM + r * Math.cos(t), cy + r * Math.sin(t), z];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(ri, i, zr), pt(ro, i, zr), pt(ro, i + 1, zr), pt(ri, i + 1, zr), 'ladrillo', i % 2 ? BR2 : 0x7d6553);
    cuad(pt(ro, i, zr), pt(ro, i, ZF), pt(ro, i + 1, ZF), pt(ro, i + 1, zr), 'ladrillo', BR2);
    cuad(pt(ri, i, zr), pt(ri, i, ZF), pt(ri, i + 1, ZF), pt(ri, i + 1, zr), 'ladrillo', BR2);
  }
  for (let i = 0; i < N; i += 2) {
    cuad([XM, cy, ZF - 0.03], pt(ri, i, ZF - 0.03), pt(ri, i + 1, ZF - 0.03), pt(ri, i + 2, ZF - 0.03), 'vidrio', 0x4a4f50);
  }
  caja(XM - ri, XM + ri, cy - 0.03, cy + 0.03, ZF - 0.07, ZF, 'metal', 0x6d675e);
  caja(XM - 0.06, XM + 0.06, 7.9, 8.36, ZF - 0.1, ZF, 'concreto', 0x6f6253);

  // long sides
  pano('der', ZF, ZB, 0, 6.5, X1 + 0.015, 'ladrillo', LADO);
  pano('izq', ZF, ZB, 0, 6.5, X0 - 0.015, 'ladrillo', BRL);
  const B = 8, paso = (ZB - ZF) / B;
  for (let i = 0; i <= B; i++) {
    const z = Math.min(ZB - 0.3, ZF + i * paso);
    caja(X1, X1 + 0.12, 0, 6.35, z, z + 0.3, 'ladrillo', BR2);
    caja(X0 - 0.12, X0, 0, 6.35, z, z + 0.3, 'ladrillo', BR2);
    if (i > 0 && i < B) caja(X1 + 0.12, X1 + 0.2, 0, 6.35, z + 0.1, z + 0.2, 'metal', AZUL);
    if (i < B) {
      const a = z + 1.15, b = z + paso - 0.85;
      ventana('der', a, b, 4.5, 5.8, X1 + 0.02, {vidrio: i === 0 ? 0xa9b5b3 : 0x3f4a4f, marco: 0x6f6c66, nx: 4, ny: 2});
      caja(X1, X1 + 0.12, 4.36, 4.48, a - 0.1, b + 0.1, 'concreto', CREMA);
      ventana('izq', a, b, 4.5, 5.8, X0 - 0.02, {vidrio: 0x56636a, marco: 0xc9c7bf, nx: 3, ny: 2});
      caja(X0 - 0.12, X0, 4.36, 4.48, a - 0.1, b + 0.1, 'concreto', CREMA);
      if (z > 11) {
        ventana('der', a, b, i === 4 ? 0.05 : 1.1, 2.8, X1 + 0.02, {vidrio: 0x3f4a4f, marco: 0x6f6c66, nx: 4, ny: 2});
      }
    }
  }
  caja(X1, X1 + 0.13, 6.35, 6.48, ZF, ZB, 'metal', 0x77797a);
  caja(X0 - 0.13, X0, 6.35, 6.48, ZF, ZB, 'metal', 0x77797a);

  // back
  caja(X0, X1, 6.02, 6.16, ZB, ZB + 0.1, 'concreto', CREMA);
  for (let i = 0; i < 5; i++) {
    ventana('fondo', W[i][0], W[i][1], 4.5, 5.72, ZB, {vidrio: 0x46535a, marco: 0x77746c, nx: 4, ny: 3});
  }
  caja(4.4, 7.4, 0, 3.2, ZB, ZB + 0.08, 'metal', 0x5b6468);

  // ---------- low annex with white corrugated roof ----------
  const SX0 = 8.4, SX1 = 19.2;
  caja(SX0, X1, 0, 3.0, 0.75, ZF, 'ladrillo', MURO);
  caja(X1, SX1, 0, 3.0, 0.75, 10.65, 'ladrillo', LADO);
  const F0 = 0.42, R = 6.0, F1 = 10.75, h0 = 3.06, hR = 4.2;
  const sy = (z) => h0 + (hR - h0) * (z - F0) / (R - F0);
  const HX = 17.6; // ridge ends here, hipped right end
  inclinado(SX0, X1, h0, F0, sy(ZF), ZF, 'metal', BLANCO);
  inclinado(X1, HX, h0, F0, hR, R, 'metal', BLANCO);
  inclinado(X1, HX, hR, R, h0, F1, 'metal', ZINC);
  cuad([HX, h0, F0], [SX1 + 0.1, h0, F0], [(HX + SX1 + 0.1) / 2, (h0 + hR) / 2, (F0 + R) / 2], [HX, hR, R], 'metal', BLANCO);
  cuad([HX, h0, F1], [SX1 + 0.1, h0, F1], [(HX + SX1 + 0.1) / 2, (h0 + hR) / 2, (F1 + R) / 2], [HX, hR, R], 'metal', ZINC);
  cuad([SX1 + 0.1, h0, F0], [SX1 + 0.1, h0, R], [SX1 + 0.1, h0, F1], [HX, hR, R], 'liso', 0x8a6a58);
  cuad([SX0, 3.0, F0 + 0.3], [SX0, 3.0, ZF], [SX0, sy(ZF), ZF], [SX0, sy(F0 + 0.3), F0 + 0.3], 'ladrillo', MURO);
  cuad([X1 + 0.02, 3.0, ZF], [X1 + 0.02, 3.0, F1], [X1 + 0.02, hR, R], [X1 + 0.02, sy(ZF), ZF], 'ladrillo', LADO);
  // ribs
  for (let x = SX0 + 0.05; x < HX - 0.1; x += 0.42) {
    const corto = x + 0.07 < X1;
    inclinado(x, x + 0.07, h0 + 0.03, F0, (corto ? sy(ZF) : hR) + 0.03, corto ? ZF : R, 'metal', 0xb4babd);
    if (!corto) inclinado(x, x + 0.07, hR + 0.03, R, h0 + 0.03, F1, 'metal', ZINC2);
  }
  // translucent greenish sheet
  inclinado(13.8, 15.0, h0 + 0.045, F0, hR + 0.045, R, 'liso', 0xa5a58c);
  caja(X1, HX, hR - 0.05, hR + 0.07, R - 0.12, R + 0.12, 'metal', 0xc9cdce);
  // black water tank
  caja(15.45, 16.35, 4.0, 4.95, 5.78, 6.32, 'liso', 0x1d1e20);
  caja(15.63, 16.17, 4.0, 4.95, 5.6, 6.5, 'liso', 0x1d1e20);
  caja(15.65, 16.15, 4.95, 5.05, 5.8, 6.3, 'liso', 0x2a2b2d);
  // annex openings to the yards
  ventana('der', 2.2, 4.2, 1.1, 2.5, SX1, {vidrio: 0x46535a, marco: 0x6f6c66, nx: 3});
  ventana('der', 6.6, 8.6, 1.1, 2.5, SX1, {vidrio: 0x46535a, marco: 0x6f6c66, nx: 3});
  caja(SX1, SX1 + 0.06, 0, 2.3, 4.9, 5.9, 'metal', 0x4d5357);
  ventana('fondo', 13.4, 15.4, 1.1, 2.5, 10.65, {vidrio: 0x46535a, marco: 0x6f6c66, nx: 3});
  ventana('fondo', 16.4, 18.4, 1.1, 2.5, 10.65, {vidrio: 0x46535a, marco: 0x6f6c66, nx: 3});

  // ---------- red brick street wall, following the oblique front ----------
  const linea = (x) => 0.7 * (1 - x / 22);
  const P = [0, 1.5, 5.0, 8.4, 12.0, 15.6, 19.2, 21.66];
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = i < P.length - 1 ? P[i + 1] : 22;
    const alto = a < 8.3 ? 3.65 : 3.0;
    const zl = linea(a) + 0.01;
    if (i < P.length - 1) {
      caja(a, b, 0, alto - 0.12, zl + 0.12, zl + 0.42, 'ladrillo', MURO);
      caja(a, b, alto - 0.12, alto, zl + 0.06, zl + 0.46, 'ladrillo', TAPA);
      caja(a, b, alto - 0.22, alto - 0.12, zl + 0.09, zl + 0.12, 'ladrillo', MURO2);
      // worn plaster at the foot
      pano('frente', a + 0.9, a + 1.4, 0.35, 0.5, zl + 0.11, 'liso', 0xbd8262);
      caja(a + 0.36, b, 0, 0.12, zl + 0.08, zl + 0.12, 'concreto', 0x8a6a58);
    }
    const w = i === P.length - 1 ? 0.34 : 0.36;
    caja(a, a + w, 0, alto - 0.12, zl, zl + 0.42, 'ladrillo', MURO2);
    caja(a, a + w, alto - 0.12, alto + 0.01, zl, zl + 0.46, 'ladrillo', TAPA);
  }
  // step where the taller stretch ends
  caja(8.2, 8.4, 2.9, 3.65, linea(8.2) + 0.08, 0.95, 'ladrillo', MURO2);

  // side and rear yard walls
  caja(0.02, 0.3, 0, 3.6, 0.85, ZF, 'ladrillo', MURO);
  caja(21.7, 22.0, 0, 3.0, 0.3, 10.9, 'ladrillo', MURO);
  caja(SX1, 22.0, 0, 3.0, 10.65, 10.9, 'ladrillo', MURO);
  // paved yards
  caja(0.3, SX0, 0, 0.06, 0.85, ZF, 'concreto', 0x8f8a80);
  caja(SX1, 21.7, 0, 0.06, 0.4, 10.65, 'concreto', 0x8f8a80);

  // fence posts and wires, blue net mast
  caja(8.62, 8.68, 2.9, 4.9, 0.6, 0.66, 'metal', 0x25272a);
  caja(19.3, 19.36, 2.9, 4.7, 0.3, 0.36, 'metal', 0x25272a);
  caja(21.3, 21.42, 0, 6.7, 0.5, 0.62, 'metal', AZUL);
  for (let k = 0; k < 4; k++) {
    const y = 3.35 + k * 0.38;
    cuad([8.65, y, 0.63], [19.33, y, 0.33], [19.33, y + 0.015, 0.33], [8.65, y + 0.015, 0.63], 'metal', 0x4a4d50);
  }
}
