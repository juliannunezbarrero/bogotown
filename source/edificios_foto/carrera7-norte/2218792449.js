export const medidas = { ancho: 11.4, fondo: 9.4, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d20, PANEL = 0x26282c, FASCIA = 0x15171a, OSCURO = 0x0f1012;
  const NARANJA = 0xe8963a, AMARILLO = 0xe0ac22, ACERO = 0xa3a8aa, PLATA = 0xb9bcbc;
  const VID = 0x20262a, TECHO = 0x2c2f33, TECHO2 = 0x313439;

  // Oblique side lines of the lot
  const xL = z => 1.4 - 0.1489 * Math.max(0, z);
  const xR = z => 11.4 - 0.2043 * Math.max(0, z);
  const ZB = 9.25;

  // ---------- Massing ----------
  caja(1.46, 9.42, 0, 4.1, 0.45, 9.2, 'liso', NEGRO);
  caja(1.42, 11.3, 0, 4.1, 0.3, 0.45, 'liso', OSCURO);

  // Side walls following the lot, with details in slight relief
  const lateral = (lado, z0, z1, y0, y1, off, mat, col) => {
    const f = lado === 'izq' ? (z => xL(z) + off) : (z => xR(z) - off);
    cuad([f(z0), y0, z0], [f(z1), y0, z1], [f(z1), y1, z1], [f(z0), y1, z0], mat, col);
  };
  for (const lado of ['izq', 'der']) {
    lateral(lado, 0.05, ZB, 0, 4.2, 0.06, 'liso', NEGRO);
    lateral(lado, 0.35, ZB, 0.15, 2.7, 0.045, 'liso', PANEL);
    lateral(lado, 0.05, ZB, 0, 0.15, 0.04, 'concreto', 0x55565a);
    lateral(lado, 0.05, ZB, 4.0, 4.2, 0.02, 'metal', 0x3a3d41);
    for (let i = 0; i < 5; i++) {
      const z = 0.05 + i * 2.23;
      lateral(lado, z, z + 0.26, 0, 4.1, 0.03, 'liso', FASCIA);
    }
  }

  // Back wall
  const bl = xL(ZB) + 0.06, br = xR(ZB) - 0.06;
  cuad([bl, 0, ZB], [br, 0, ZB], [br, 4.2, ZB], [bl, 4.2, ZB], 'liso', NEGRO);
  pano('fondo', bl + 0.1, br - 0.1, 0.15, 2.7, 9.265, 'liso', PANEL);
  pano('fondo', 4.1, 5.2, 0, 2.2, 9.28, 'metal', 0x3d4145);
  for (const x of [1.3, 6.7]) {
    pano('fondo', x, x + 1.6, 3.0, 3.6, 9.275, 'metal', 0x34373b);
    for (let j = 0; j < 4; j++)
      pano('fondo', x + 0.05, x + 1.55, 3.06 + j * 0.13, 3.12 + j * 0.13, 9.285, 'metal', 0x121315);
  }

  // ---------- Main facade ----------
  // End piers
  caja(1.4, 1.85, 0, 3.1, 0, 0.3, 'liso', NEGRO);
  caja(10.95, 11.34, 0, 3.1, 0, 0.3, 'liso', NEGRO);
  // Low concrete base
  caja(1.4, 11.38, 0, 0.09, -0.3, 0.06, 'concreto', 0x77787a);

  // Large blind panels
  for (const [a, b] of [[3.1, 5.25], [7.55, 9.7]]) {
    caja(a, b, 0.09, 3.1, 0.03, 0.3, 'liso', PANEL);
    pano('frente', a, b, 2.7, 2.735, 0.018, 'liso', OSCURO);
    pano('frente', a, b, 2.735, 3.1, 0.02, 'liso', 0x202226);
    pano('frente', a, a + 0.05, 0.09, 3.1, 0.015, 'liso', OSCURO);
    pano('frente', b - 0.05, b, 0.09, 3.1, 0.015, 'liso', OSCURO);
  }

  // Louvres above the glazed bays
  for (const [a, b] of [[1.85, 3.1], [5.25, 7.55], [9.7, 10.95]]) {
    caja(a, b, 2.5, 3.1, 0.17, 0.3, 'metal', OSCURO);
    for (let j = 0; j < 6; j++)
      caja(a, b, 2.53 + j * 0.095, 2.575 + j * 0.095, 0.08, 0.17, 'metal', 0x303338);
  }

  // Side glazing
  ventana('frente', 1.95, 3.1, 0.09, 2.5, 0.28, {vidrio: VID, marco: 0x2b2d30, grosor: 0.06, nx: 2, ny: 1});
  caja(1.85, 1.95, 0.09, 2.5, 0.06, 0.3, 'metal', AMARILLO);
  ventana('frente', 9.7, 10.95, 0.09, 2.5, 0.28, {vidrio: VID, marco: 0x2b2d30, grosor: 0.06, nx: 2, ny: 1});

  // Entrance: two glazed leaves in silver aluminium
  ventana('frente', 5.27, 6.4, 0.09, 2.5, 0.26, {vidrio: VID, marco: PLATA, grosor: 0.07});
  ventana('frente', 6.4, 7.53, 0.09, 2.5, 0.26, {vidrio: VID, marco: PLATA, grosor: 0.07});
  caja(6.29, 6.51, 0.09, 2.5, 0.16, 0.3, 'metal', PLATA);
  caja(6.39, 6.41, 0.09, 2.5, 0.15, 0.16, 'metal', 0x6d7173);
  pano('frente', 6.62, 6.92, 1.28, 1.5, 0.235, 'liso', 0xf0f0ec);

  // Black fascia and orange strip
  caja(1.4, 11.36, 3.1, 4.1, -0.12, 0.3, 'liso', FASCIA);
  caja(1.4, 11.38, 3.05, 3.19, -0.2, 0.1, 'liso', NARANJA);
  for (const x of [3.1, 5.2, 7.75, 9.7])
    pano('frente', x, x + 0.02, 3.19, 4.1, -0.125, 'liso', 0x292b2f);

  // Smart Fit logo
  caja(5.42, 7.6, 3.21, 4.09, -0.15, -0.12, 'liso', 0x090a0b);
  aviso('frente', 5.5, 6.68, 3.46, 3.86, -0.165, 'smart', {fondo: 0x090a0b, tinta: 0xffffff});
  aviso('frente', 6.68, 7.42, 3.42, 4.07, -0.165, 'fit', {fondo: 0x090a0b, tinta: 0xf5a11c});
  const S = 10;
  const sx = t => 6.68 + 0.76 * t;
  const sy = t => 3.42 - 0.13 * (1 - (2 * t - 1) * (2 * t - 1));
  const sw = t => 0.012 + 0.055 * (1 - (2 * t - 1) * (2 * t - 1));
  for (let i = 0; i < S; i++) {
    const a = i / S, b = (i + 1) / S;
    cuad([sx(a), sy(a), -0.175], [sx(b), sy(b), -0.175],
         [sx(b), sy(b) + sw(b), -0.175], [sx(a), sy(a) + sw(a), -0.175], 'liso', 0xf5a11c);
  }

  // ---------- Arched roof ----------
  const N = 24, ZF = -0.5, ZT = 9.3, G = 0.16;
  const yA = t => 4.2 + 0.85 * (1 - (2 * t - 1) * (2 * t - 1));
  const px = (t, z) => xL(z) + t * (xR(z) - xL(z));
  const cortes = [ZF, 0, 1.2, 2.4, 3.6, 4.8, 6.0, 7.2, 8.4, ZT];
  for (let i = 0; i < N; i++) {
    const a = i / N, b = (i + 1) / N, ya = yA(a), yb = yA(b);
    // Metal roof sheets
    for (let k = 0; k < cortes.length - 1; k++) {
      const z0 = cortes[k], z1 = cortes[k + 1];
      cuad([px(a, z0), ya, z0], [px(b, z0), yb, z0], [px(b, z1), yb, z1], [px(a, z1), ya, z1],
           'metal', k % 2 ? TECHO : TECHO2);
    }
    // Front edge, soffit and back edge
    cuad([px(a, ZF), ya - G, ZF], [px(b, ZF), yb - G, ZF], [px(b, ZF), yb, ZF], [px(a, ZF), ya, ZF], 'metal', 0x17191b);
    cuad([px(a, ZF), ya - G, ZF], [px(b, ZF), yb - G, ZF], [px(b, 0.3), yb - G, 0.3], [px(a, 0.3), ya - G, 0.3], 'metal', 0x222427);
    cuad([px(a, ZT), ya - G, ZT], [px(b, ZT), yb - G, ZT], [px(b, ZT), yb, ZT], [px(a, ZT), ya, ZT], 'metal', 0x17191b);
    // Recessed glazed tympanum in front, solid one at the back
    cuad([px(a, 0.28), 4.04, 0.28], [px(b, 0.28), 4.04, 0.28], [px(b, 0.28), yb, 0.28], [px(a, 0.28), ya, 0.28], 'vidrio', 0x596267);
    cuad([px(a, ZB), 4.1, ZB], [px(b, ZB), 4.1, ZB], [px(b, ZB), yb, ZB], [px(a, ZB), ya, ZB], 'metal', PANEL);
  }

  // Exposed steel truss under the arch
  const ZC = 0.12;
  const barra = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 - nx, y0 - ny, ZC], [x1 - nx, y1 - ny, ZC], [x1 + nx, y1 + ny, ZC], [x0 + nx, y0 + ny, ZC], 'metal', ACERO);
  };
  caja(1.9, 10.9, 4.1, 4.15, 0.09, 0.15, 'metal', ACERO);
  const M = 12;
  const tx = i => 1.4 + 10 * i / M;
  const ty = i => yA(i / M) - G - 0.03;
  for (let i = 1; i < M; i++) {
    barra(tx(i), 4.1, tx(i), ty(i) + 0.03, 0.045);
    if (i < M - 1) barra(tx(i), ty(i), tx(i + 1), ty(i + 1), 0.06);
    if (i < M / 2) barra(tx(i), 4.13, tx(i + 1), ty(i + 1), 0.05);
    if (i > M / 2) barra(tx(i), 4.13, tx(i - 1), ty(i - 1), 0.05);
  }
}
