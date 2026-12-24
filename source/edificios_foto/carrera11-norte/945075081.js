export const medidas = { ancho: 18.7, fondo: 13.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdedd, BL2 = 0xc9cccb, OSC = 0x25282b, VID = 0x46525a, GRIS = 0x8f8d86;
  const X0 = 0.25, X1 = 18.6, ZF = 1.8, ZB = 12.8, ZM = 7.2, XS = 7.6;
  const EAVE = 6.0, CUM = 7.35;

  // ---------- main volumes ----------
  caja(X0, X1, 0, EAVE, ZF, ZB, 'liso', BL);
  // right-hand section: upper storey projects slightly
  caja(XS, X1, 3.0, 5.9, 1.35, ZF + 0.05, 'liso', BL);
  caja(XS - 0.05, X1, 5.68, 6.12, 1.22, 1.6, 'liso', 0xe6e8e7);
  caja(XS - 0.05, X1, 2.86, 3.08, 1.25, ZF + 0.05, 'liso', BL2);
  // left-hand section trims
  caja(X0, XS, 5.8, 5.98, 1.55, ZF + 0.05, 'liso', BL2);
  caja(X0, XS, 3.2, 3.32, 1.72, ZF + 0.05, 'liso', BL2);
  caja(XS - 0.12, XS + 0.12, 0, 5.95, 1.3, ZF + 0.05, 'liso', BL2);

  // ---------- gable walls ----------
  for (const [gx, col] of [[X0 - 0.01, 0xc9d0bd], [X1 + 0.01, BL]]) {
    cuad([gx, 5, ZF], [gx, EAVE, ZF], [gx, CUM, ZM], [gx, 5, ZM], 'liso', col);
    cuad([gx, 5, ZM], [gx, CUM, ZM], [gx, EAVE, ZB], [gx, 5, ZB], 'liso', col);
  }

  // ---------- corrugated gable roof ----------
  const zA = 1.5, zC = 13.0, yA = 5.98;
  inclinado(0.12, 18.68, yA, zA, CUM + 0.03, ZM, 'concreto', GRIS);
  inclinado(0.12, 18.68, CUM + 0.03, ZM, yA, zC, 'concreto', 0x86847d);
  for (let i = 0; i < 46; i++) {
    const x = 0.2 + i * 0.4;
    const c = i % 3 === 0 ? 0x77756f : (i % 3 === 1 ? 0xa09d95 : 0x838078);
    inclinado(x, x + 0.13, yA + 0.02, zA, CUM + 0.05, ZM, 'concreto', c);
    inclinado(x, x + 0.13, CUM + 0.05, ZM, yA + 0.02, zC, 'concreto', c);
  }
  // sheet overlaps and replaced sheets
  const yr = z => yA + (CUM + 0.03 - yA) * (z - zA) / (ZM - zA);
  for (const z of [3.3, 5.2])
    inclinado(0.12, 18.68, yr(z) + 0.03, z, yr(z + 0.09) + 0.03, z + 0.09, 'concreto', 0x605e59);
  for (const [a, b, z0, z1, c] of [[2.2, 3.1, 3.4, 5.1, 0xb9b7b0], [6.2, 7.1, 1.6, 3.2, 0x6f665c], [9.8, 10.7, 5.3, 7.0, 0xbdbbb4], [13.4, 14.3, 3.4, 5.1, 0x746c62]])
    inclinado(a, b, yr(z0) + 0.035, z0, yr(z1) + 0.035, z1, 'concreto', c);
  caja(0.12, 18.68, CUM - 0.06, CUM + 0.12, ZM - 0.15, ZM + 0.15, 'concreto', 0x9c9992);
  // white verge on the graffiti gable
  cuad([0.13, yA - 0.16, zA], [0.13, yA + 0.05, zA], [0.13, CUM + 0.08, ZM], [0.13, CUM - 0.14, ZM], 'liso', 0xe2e3df);
  cuad([0.13, CUM - 0.14, ZM], [0.13, CUM + 0.08, ZM], [0.13, yA + 0.05, zC], [0.13, yA - 0.16, zC], 'liso', 0xe2e3df);
  // brick chimney
  caja(16.4, 17.0, 6.3, 7.78, 5.0, 5.6, 'ladrillo', 0x8a6a58);
  caja(16.32, 17.08, 7.78, 7.9, 4.92, 5.68, 'concreto', 0x77736c);

  // ---------- upper storey, main facade ----------
  const blanca = {vidrio: VID, marco: 0xe9ebea, grosor: 0.07, nx: 9, ny: 2};
  ventana('frente', 0.85, 3.55, 3.75, 5.3, ZF, blanca);
  ventana('frente', 4.5, 6.9, 3.75, 5.3, ZF, {...blanca, nx: 8});
  for (const [a, b, n] of [[7.95, 10.2, 4], [10.65, 12.95, 4], [13.3, 15.8, 4], [17.1, 18.2, 2]]) {
    ventana('frente', a, b, 3.8, 5.3, 1.35, {vidrio: 0x39434a, marco: 0x5a5d5e, grosor: 0.06, nx: n, ny: 2});
    caja(a - 0.08, b + 0.08, 3.68, 3.77, 1.24, 1.4, 'concreto', 0xb9bab6);
  }
  for (const x of [10.42, 13.12, 16.1])
    caja(x - 0.09, x + 0.09, 3.08, 5.68, 1.28, 1.4, 'liso', BL2);

  // ---------- ground storey, right-hand section ----------
  for (const [a, b, n] of [[10.65, 12.95, 4], [13.3, 15.8, 4], [17.1, 18.2, 2]])
    ventana('frente', a, b, 1.2, 2.6, ZF, {vidrio: 0x39434a, marco: 0x5a5d5e, grosor: 0.06, nx: n, ny: 2});
  caja(16.05, 16.9, 0, 2.2, ZF - 0.05, ZF + 0.02, 'metal', 0x3a3d40);

  // ---------- front lean-to sheds ----------
  caja(X0, 10.2, 0, 2.4, 0.05, ZF + 0.02, 'liso', BL2);
  for (const x of [X0, 10.2])
    cuad([x, 2.3, 0.05], [x, 2.46, 0.05], [x, 3.04, ZF], [x, 2.3, ZF], 'liso', BL2);
  inclinado(X0, 5.2, 2.42, -0.15, 3.08, ZF, 'metal', 0x2b2d30);
  inclinado(5.2, 10.35, 2.42, -0.15, 3.08, ZF, 'concreto', 0x9a9892);
  for (let i = 0; i <= 4; i++) {
    const x = 0.27 + i * 1.21;
    inclinado(x, x + 0.07, 2.45, -0.15, 3.11, ZF, 'metal', 0x6a6d70);
  }
  for (let i = 0; i < 13; i++) {
    const x = 5.3 + i * 0.39;
    inclinado(x, x + 0.12, 2.44, -0.15, 3.1, ZF, 'concreto', i % 2 ? 0x7b7973 : 0xb0aea7);
  }
  caja(X0, 10.2, 2.3, 2.42, -0.12, 0.08, 'metal', 0x55585a);
  // shed openings
  caja(0.8, 3.0, 0, 2.15, 0, 0.08, 'metal', 0x34373a);
  for (let i = 1; i < 7; i++)
    pano('frente', 0.85, 2.95, i * 0.3, i * 0.3 + 0.03, -0.01, 'metal', 0x5b5f62);
  ventana('frente', 3.5, 4.9, 0.95, 2.05, 0.05, {vidrio: VID, marco: 0xe4e6e5, nx: 4, ny: 2});
  caja(5.5, 6.4, 0, 2.1, 0, 0.08, 'metal', 0x4b5053);
  ventana('frente', 6.9, 9.6, 0.95, 2.05, 0.05, {vidrio: VID, marco: 0xe4e6e5, nx: 6, ny: 2});

  // ---------- street enclosure, right-hand section ----------
  caja(10.2, 12.1, 0, 2.1, 0, 0.18, 'liso', BL);
  caja(12.1, 15.2, 0, 2.15, 0.04, 0.14, 'metal', OSC);
  for (const x of [12.1, 13.65, 15.1])
    caja(x, x + 0.1, 0, 2.2, 0, 0.18, 'metal', 0x17191b);
  pano('frente', 12.6, 13.2, 1.3, 1.7, 0.03, 'liso', 0xd9dbd9);
  caja(15.2, X1, 0, 0.6, 0, 0.18, 'liso', BL);
  baranda('frente', 15.2, X1, 0.6, 0.09, {alto: 1.45, color: 0xe3e5e4, cada: 0.16});
  caja(18.42, X1, 0, 2.1, 0, ZF + 0.02, 'liso', BL);

  // ---------- left side: block wall below, painted gable above ----------
  caja(0.05, X0 + 0.02, 0, 2.95, 0, 12.9, 'concreto', 0x807565);
  caja(0, X0 + 0.02, 2.95, 3.1, 0, 12.9, 'concreto', 0xa9b89d);
  for (let j = 1; j < 7; j++)
    pano('izq', 0, 12.9, j * 0.42, j * 0.42 + 0.025, 0.04, 'concreto', 0x5e564b);
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 14; i++) {
      const z = 0.4 + i * 0.9 + (j % 2) * 0.42;
      pano('izq', z, z + 0.025, j * 0.42, Math.min(j * 0.42 + 0.42, 2.94), 0.04, 'concreto', 0x5e564b);
    }

  // irregular six-sided paint patch
  const mancha = (z, y, w, h, px, c, s) => {
    cuad([px, y - h * 0.5, z - w * 0.3], [px, y + s * h, z - w * 0.5], [px, y + h * 0.5, z - w * 0.2], [px, y + h * 0.42, z + w * 0.05], 'liso', c);
    cuad([px, y - h * 0.5, z - w * 0.3], [px, y + h * 0.42, z + w * 0.05], [px, y + h * 0.2, z + w * 0.5], [px, y - h * 0.42, z + w * 0.35], 'liso', c);
  };
  const letras = (z0, n, paso, y, h, px, cols, borde) => {
    for (let i = 0; i < n; i++) {
      const z = z0 + i * paso, yy = y + ((i % 3) - 1) * 0.1, s = ((i % 4) - 1.5) * 0.12;
      mancha(z, yy, paso * 1.3, h, px, borde, s);
      mancha(z, yy, paso * 1.0, h * 0.82, px - 0.012, cols[i % cols.length], s);
      mancha(z + 0.06, yy + 0.05, paso * 0.3, h * 0.36, px - 0.024, borde, -s);
    }
  };
  // upper mural: pink/violet letters at the back, green letters, figure near the street
  letras(8.6, 5, 0.85, 4.25, 1.6, 0.22, [0xb28aa5, 0x8d8fa8, 0xc7a3a9, 0x7e95a0], 0x43404c);
  letras(4.4, 5, 0.75, 4.35, 1.9, 0.22, [0x6f9a4b, 0x94b562, 0x4f7a45], 0x2b3b2c);
  mancha(2.75, 4.35, 1.3, 1.9, 0.22, 0x3b4248, 0.1);
  mancha(2.75, 4.7, 0.95, 0.95, 0.205, 0xb8bdb6, 0.05);
  mancha(2.75, 3.85, 0.8, 0.7, 0.205, 0x86a38d, -0.05);
  for (const z of [2.55, 2.95]) {
    mancha(z, 4.8, 0.28, 0.34, 0.19, 0xf0f0ea, 0);
    mancha(z, 4.78, 0.11, 0.14, 0.178, 0x151515, 0);
  }
  // lower mural: blue-grey tags and cartoon characters
  letras(7.6, 6, 0.8, 1.5, 1.4, 0.03, [0x8fa3ad, 0x6d8796, 0xa9b0ad], 0x3a444b);
  for (const [z, c1, c2] of [[5.7, 0x1d1d1f, 0xd8d3c4], [3.7, 0xd9a52c, 0x3d7fa8], [1.7, 0x2f7f93, 0xd87a35]]) {
    mancha(z, 1.35, 1.45, 2.3, 0.03, 0x1a1a1c, 0.08);
    mancha(z, 1.8, 1.1, 1.05, 0.021, c1 === 0x1d1d1f ? 0xc9b24a : c1, 0.05);
    mancha(z, 0.75, 0.95, 0.75, 0.021, c2, -0.05);
    for (const d of [-0.22, 0.22]) {
      mancha(z + d, 1.92, 0.34, 0.42, 0.013, 0xf2f1ea, 0);
      mancha(z + d, 1.88, 0.13, 0.18, 0.006, 0x111111, 0);
    }
    mancha(z, 1.45, 0.5, 0.16, 0.013, 0xa8322c, 0);
  }

  // ---------- right side (inferred, mostly blank) ----------
  for (const z of [3.2, 6.4])
    ventana('der', z, z + 1.5, 3.8, 5.2, X1 + 0.01, {vidrio: 0x39434a, marco: 0x5a5d5e, saliente: 0.05, nx: 2, ny: 2});
  pano('der', ZF, ZB, 0, 0.7, X1 + 0.015, 'concreto', 0xa3a39e);

  // ---------- back (inferred) ----------
  rejilla(1.0, 17.8, 3.6, 5.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x39434a, marco: 0x8b8e8e, nx: 3, ny: 2});
  }, {margenX: 0.7, margenY: 0.1});
  for (const x of [2.0, 9.0, 14.5])
    ventana('fondo', x, x + 1.6, 1.1, 2.4, ZB, {vidrio: 0x39434a, marco: 0x8b8e8e, nx: 2, ny: 2});
  caja(6.0, 7.0, 0, 2.1, ZB - 0.02, ZB + 0.06, 'metal', 0x4b5053);
  caja(X0, X1, 3.0, 3.12, ZB - 0.02, ZB + 0.06, 'liso', BL2);
}
