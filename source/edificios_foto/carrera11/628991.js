export const medidas = { ancho: 13.3, fondo: 16.9, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a55, BR2 = 0x9c6748, BRD = 0x855640, PALE = 0xc9a585;
  const TEJ = 0x9a5b42, TEJ2 = 0x84493a, OSC = 0x4a3a34, GUT = 0x6c727a;
  const MARCO = 0x969ba0, VID = 0x5d6d7a, BLANCO = 0xcfd0cc, NEGRO = 0x1d1f21, ROJO = 0x8e2f22;

  // corrugated clay tile slope: a0->a1 is the eave, b0->b1 the ridge
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const tejas = (a0, a1, b0, b1, n) => {
    const N = n * 2;
    for (let i = 0; i < N; i++) {
      const e0 = i % 2 ? 0.05 : 0, e1 = i % 2 ? 0 : 0.05;
      const p = mix(a0, a1, i / N), q = mix(a0, a1, (i + 1) / N);
      const r = mix(b0, b1, (i + 1) / N), s = mix(b0, b1, i / N);
      p[1] += e0; s[1] += e0; q[1] += e1; r[1] += e1;
      cuad(p, q, r, s, 'liso', i % 2 ? TEJ2 : TEJ);
    }
  };

  // ===== MAIN GABLED VOLUME =====
  const F = 0.15, X0 = 3.2, X1 = 10.2, XM = 6.7, YE = 5.4, YR = 8.4, YC = 7.25, HC = 1.418, ZF = -0.08;
  caja(X0, X1, 0, 5.5, 0.45, 10.1, 'ladrillo', BR);
  // front skin, leaving the entrance recessed
  caja(X0, 4.5, 0, 5.5, F, 0.45, 'ladrillo', BR);
  caja(5.9, X1, 0, 5.5, F, 0.45, 'ladrillo', BR);
  caja(4.5, 5.9, 2.4, 5.5, F, 0.45, 'ladrillo', BR);
  // clipped front gable
  cuad([X0, 5.5, F], [X1, 5.5, F], [XM + HC, 7.2, F], [XM - HC, 7.2, F], 'ladrillo', BR);
  // rear gable
  cuad([X0, 5.5, 10.1], [XM, 5.5, 10.1], [X1, 5.5, 10.1], [XM, 8.33, 10.1], 'ladrillo', BR2);

  // roof slopes
  tejas([10.4, YE, 1.5], [10.4, YE, 9.8], [XM, YR, 1.5], [XM, YR, 13.2], 26);
  tejas([10.4, YE, ZF], [10.4, YE, 1.5], [XM + HC, YC, ZF], [XM, YR, 1.5], 5);
  tejas([3.0, YE, 1.5], [3.0, YE, 10.15], [XM, YR, 1.5], [XM, YR, 10.15], 26);
  tejas([3.0, YE, ZF], [3.0, YE, 1.5], [XM - HC, YC, ZF], [XM, YR, 1.5], 5);
  cuad([4.95, 6.98, 10.1], [4.95, 6.98, 11.6], [XM, YR, 13.2], [XM, YR, 10.1], 'liso', TEJ);
  // front half-hip
  tejas([XM - HC, YC, ZF], [XM + HC, YC, ZF], [XM - 0.03, YR, 1.5], [XM + 0.03, YR, 1.5], 8);
  caja(XM - 0.1, XM + 0.1, 8.32, 8.5, 1.45, 13.2, 'liso', TEJ2);
  // barge boards, eaves and soffits
  cuad([10.4, YE, ZF], [XM + HC, YC, ZF], [XM + HC, YC - 0.17, ZF], [10.4, YE - 0.17, ZF], 'liso', OSC);
  cuad([3.0, YE, ZF], [XM - HC, YC, ZF], [XM - HC, YC - 0.17, ZF], [3.0, YE - 0.17, ZF], 'liso', OSC);
  cuad([10.4, YE - 0.17, ZF], [XM + HC, YC - 0.17, ZF], [XM + HC, YC - 0.17, F], [10.4, YE - 0.17, F], 'liso', OSC);
  cuad([3.0, YE - 0.17, ZF], [XM - HC, YC - 0.17, ZF], [XM - HC, YC - 0.17, F], [3.0, YE - 0.17, F], 'liso', OSC);
  caja(XM - HC, XM + HC, YC - 0.17, YC, ZF, F + 0.05, 'liso', OSC);
  caja(X1 - 0.02, 10.4, 5.26, 5.41, 0, 9.8, 'metal', GUT);
  caja(3.0, X0 + 0.02, 5.26, 5.41, 0, 2.0, 'metal', GUT);
  // three dark triangular notches under the clipped gable
  for (let i = 0; i < 3; i++) {
    const c = XM - 0.85 + i * 0.85;
    cuad([c - 0.27, 7.07, F - 0.02], [c, 7.07, F - 0.02], [c + 0.27, 7.07, F - 0.02], [c, 6.78, F - 0.02], 'liso', 0x35241d);
  }

  // brick courses and pale patch
  caja(X0, 4.5, 0, 0.35, F - 0.04, F, 'ladrillo', BRD);
  caja(5.9, X1, 0, 0.35, F - 0.04, F, 'ladrillo', BRD);
  pano('frente', 9.05, 9.95, 5.0, 5.47, F - 0.012, 'ladrillo', PALE);

  // upper windows
  const up = [[3.8, 5.4], [7.45, 9.0]];
  for (const [a, b] of up) {
    ventana('frente', a, b, 4.1, 5.3, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
    caja(a - 0.1, b + 0.1, 3.99, 4.1, F - 0.08, F, 'ladrillo', BRD);
    pano('frente', a - 0.08, b + 0.08, 5.3, 5.48, F - 0.01, 'ladrillo', BR2);
  }
  // ground floor window
  ventana('frente', 6.75, 9.75, 0.9, 2.35, F, {vidrio: VID, marco: MARCO, nx: 7, ny: 3});
  caja(6.6, 9.9, 0.76, 0.9, F - 0.1, F, 'ladrillo', BRD);
  pano('frente', 6.65, 9.85, 2.35, 2.57, F - 0.01, 'ladrillo', BR2);
  // narrow window on the side, next to the corner
  ventana('der', 0.4, 1.0, 0.9, 2.35, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 3});

  // red panelled door in its recess
  pano('frente', 4.5, 5.9, 0, 2.4, 0.44, 'liso', ROJO);
  caja(4.5, 4.58, 0, 2.4, 0.36, 0.45, 'liso', 0x6d2219);
  caja(5.82, 5.9, 0, 2.4, 0.36, 0.45, 'liso', 0x6d2219);
  caja(4.5, 5.9, 2.32, 2.4, 0.36, 0.45, 'liso', 0x6d2219);
  caja(5.18, 5.22, 0, 2.35, 0.41, 0.45, 'liso', 0x5a1a13);
  rejilla(4.62, 5.78, 0.15, 2.25, 2, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.41, 0.45, 'liso', 0x9c3728);
  }, {margenX: 0.07, margenY: 0.08});
  caja(4.5, 5.9, 0, 0.1, F, 0.45, 'concreto', 0x8c8880);

  // sign and logo
  caja(3.9, 8.35, 2.72, 3.75, 0.0, F, 'metal', 0x3a3d40);
  pano('frente', 3.95, 8.3, 2.77, 3.7, -0.01, 'liso', 0xd9dcdc);
  aviso('frente', 5.4, 7.9, 3.08, 3.68, -0.02, 'asc', {fondo: 0xd9dcdc, tinta: 0x17191b});
  aviso('frente', 5.4, 7.9, 2.8, 3.07, -0.02, 'AGENCIA', {fondo: 0xd9dcdc, tinta: 0x33383c});
  cuad([4.72, 3.85, -0.03], [4.98, 3.85, -0.03], [5.36, 2.95, -0.03], [5.08, 2.95, -0.03], 'liso', 0xe8a21c);
  cuad([4.7, 3.8, -0.035], [4.84, 3.5, -0.035], [4.5, 2.95, -0.035], [4.2, 2.95, -0.035], 'liso', 0x3f9a50);
  cuad([4.2, 2.93, -0.035], [4.42, 2.74, -0.035], [5.36, 2.74, -0.035], [5.1, 2.93, -0.035], 'liso', 0x2563b5);

  // ===== CHIMNEY =====
  caja(9.0, 10.15, 5.4, 6.9, 3.8, 5.1, 'ladrillo', 0x95553f);
  caja(9.08, 10.07, 6.9, 7.1, 3.9, 5.0, 'ladrillo', 0x95553f);
  caja(9.16, 9.99, 7.1, 7.85, 4.0, 4.9, 'ladrillo', 0x95553f);
  caja(9.08, 10.07, 7.85, 7.98, 3.92, 4.98, 'ladrillo', BRD);
  caja(9.35, 9.8, 7.98, 8.14, 4.2, 4.7, 'metal', 0x33363a);
  caja(9.2, 9.95, 8.14, 8.21, 4.05, 4.85, 'metal', 0x2b2e31);

  // ===== LEFT SET-BACK WING =====
  caja(0.25, X0, 0, 5.15, 2.05, 10.05, 'ladrillo', BR2);
  tejas([0.22, 5.1, 1.88], [3.05, 5.1, 1.88], [0.22, 7.4, 6.05], [5.45, 7.4, 6.05], 12);
  tejas([0.22, 5.1, 10.12], [3.05, 5.1, 10.12], [0.22, 7.4, 6.05], [5.45, 7.4, 6.05], 12);
  cuad([0.25, 5.1, 2.05], [0.25, 5.1, 6.05], [0.25, 5.1, 10.05], [0.25, 7.36, 6.05], 'ladrillo', BR2);
  caja(0.22, 5.4, 7.34, 7.48, 5.96, 6.14, 'liso', TEJ2);
  caja(0.22, X0, 4.98, 5.11, 1.88, 2.06, 'metal', GUT);
  ventana('frente', 0.95, 2.45, 3.85, 4.9, 2.05, {vidrio: VID, marco: BLANCO, nx: 3, ny: 3});
  ventana('frente', 0.95, 2.45, 0.9, 2.35, 2.05, {vidrio: VID, marco: BLANCO, nx: 3, ny: 3});
  caja(0.85, 2.55, 3.75, 3.85, 1.97, 2.05, 'ladrillo', BRD);
  caja(0.85, 2.55, 0.8, 0.9, 1.97, 2.05, 'ladrillo', BRD);
  // small rear annex
  caja(0.28, 2.1, 0, 2.8, 10.05, 12.05, 'ladrillo', BR2);
  inclinado(0.28, 2.1, 2.82, 12.1, 3.4, 10.05, 'liso', TEJ);
  ventana('fondo', 0.75, 1.6, 1.1, 2.1, 12.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('fondo', 0.8, 1.9, 3.8, 4.8, 10.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});

  // ===== RIGHT: GATED PORCH WITH TILED PENT ROOF =====
  const G = 2.9;
  caja(X1, 13.15, 0, 3.85, 4.4, 10.1, 'ladrillo', BR2);
  techo(X1, 13.15, 4.4, 9.95, 3.87, 'concreto', 0x85786c);
  pano('frente', X1, 13.0, 0, 2.75, 4.38, 'liso', 0x3b332e);
  caja(12.95, 13.15, 0, 2.95, G, 4.4, 'ladrillo', BR2);
  caja(X1, 10.42, 0, 2.7, G - 0.1, G + 0.15, 'liso', BLANCO);
  caja(12.93, 13.15, 0, 2.7, G - 0.1, G + 0.15, 'liso', BLANCO);
  caja(X1, 13.15, 2.7, 2.95, G - 0.12, G + 0.15, 'liso', BLANCO);
  tejas([X1, 2.93, 2.55], [13.18, 2.93, 2.55], [X1, 3.95, 4.5], [13.18, 3.95, 4.5], 13);
  caja(X1, 13.18, 2.84, 2.94, 2.55, 2.82, 'liso', OSC);
  cuad([13.15, 2.9, 2.9], [13.15, 2.9, 3.6], [13.15, 2.9, 4.4], [13.15, 3.88, 4.4], 'ladrillo', BR2);
  // wrought iron gate with arched head
  for (let i = 0; i <= 18; i++) {
    const x = 10.45 + i * 0.1365;
    caja(x - 0.012, x + 0.012, 0, 2.71, G, G + 0.025, 'metal', 0xb9bbb8);
  }
  for (const y of [0.12, 1.1, 1.95]) caja(10.42, 12.93, y, y + 0.05, G - 0.01, G + 0.035, 'metal', 0xb9bbb8);
  caja(11.64, 11.71, 0, 2.7, G - 0.02, G + 0.04, 'metal', 0xb9bbb8);
  for (let i = 0; i < 10; i++) {
    const xa = 10.42 + i * 0.251, xb = xa + 0.251;
    const ya = 2.05 + 0.5 * Math.sin(Math.PI * i / 10), yb = 2.05 + 0.5 * Math.sin(Math.PI * (i + 1) / 10);
    cuad([xa, ya, G - 0.01], [xb, yb, G - 0.01], [xb, yb + 0.05, G - 0.01], [xa, ya + 0.05, G - 0.01], 'metal', 0xb9bbb8);
  }

  // ===== REAR CROSS WING =====
  const Z0 = 10.0, Z1 = 16.4, ZM = 13.2;
  caja(4.95, 13.15, 0, 5.5, Z0, Z1, 'ladrillo', BR2);
  tejas([X1, YE, 9.8], [12.95, YE, 9.8], [XM, YR, ZM], [12.95, YR, ZM], 14);
  tejas([4.9, YE, 16.55], [12.95, YE, 16.55], [4.9, YR, ZM], [12.95, YR, ZM], 28);
  cuad([4.95, 6.98, 11.6], [4.95, 6.98, 11.62], [4.95, YR, ZM], [XM, YR, ZM], 'liso', TEJ);
  caja(4.9, 12.95, 8.32, 8.48, ZM - 0.09, ZM + 0.09, 'liso', TEJ2);
  cuad([4.95, 5.5, Z0], [4.95, 5.5, ZM], [4.95, 5.5, Z1], [4.95, 8.33, ZM], 'ladrillo', BR2);
  caja(X1, 12.95, 5.26, 5.41, 9.8, Z0 + 0.02, 'metal', GUT);
  caja(4.95, 12.95, 5.26, 5.41, Z1 - 0.02, 16.55, 'metal', GUT);
  // brick parapet gable on the right
  for (const x of [12.93, 13.15]) {
    cuad([x, 5.4, 9.85], [x, 5.4, ZM], [x, 5.4, 16.5], [x, 8.53, ZM], 'ladrillo', BR);
  }
  cuad([12.93, 5.4, 9.85], [13.15, 5.4, 9.85], [13.15, 8.53, ZM], [12.93, 8.53, ZM], 'ladrillo', BRD);
  cuad([12.93, 5.4, 16.5], [13.15, 5.4, 16.5], [13.15, 8.53, ZM], [12.93, 8.53, ZM], 'ladrillo', BRD);
  // windows over the patio, side and back
  ventana('frente', 11.0, 12.4, 4.15, 5.2, Z0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 3});
  ventana('der', 10.8, 11.6, 4.1, 5.3, 13.15, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});
  ventana('der', 12.8, 13.6, 5.7, 6.8, 13.15, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});
  for (const a of [5.7, 8.3, 10.9]) {
    ventana('fondo', a, a + 1.5, 3.9, 5.1, Z1, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
    if (a !== 8.3) ventana('fondo', a, a + 1.5, 0.95, 2.35, Z1, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
    caja(a - 0.08, a + 1.58, 3.8, 3.9, Z1, Z1 + 0.07, 'ladrillo', BRD);
  }
  caja(8.5, 9.6, 0, 2.25, Z1, Z1 + 0.05, 'liso', 0x5b3a2a);

  // downpipes
  caja(10.2, 10.29, 0, 5.3, 2.45, 2.54, 'metal', GUT);
  caja(3.08, 3.2, 0, 5.0, 1.93, 2.05, 'metal', GUT);
}
