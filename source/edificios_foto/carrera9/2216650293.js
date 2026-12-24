export const medidas = { ancho: 6.2, fondo: 15.7, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x6a4036, BR2 = 0x874a3a, BRD = 0x54332c;
  const W = 0xe4e4e0, W2 = 0xcfd0cd, GL = 0x4e5a62, DK = 0x24262a;
  const R = 6.15;

  // ---------- main volumes ----------
  caja(0, R, 0, 2.75, 0.3, 9.2, 'ladrillo', BR);
  caja(0, R, 2.75, 8.2, 0, 9.2, 'ladrillo', BR);
  caja(0, 3.7, 0, 8.0, 9.2, 11.4, 'ladrillo', BR2);
  caja(0, 6.0, 0, 8.0, 11.4, 15.6, 'ladrillo', BR2);
  techo(0.05, R - 0.05, 0.05, 4.5, 8.22, 'concreto', 0x8d8780);
  // rear roof parapets
  caja(0, 0.12, 8.0, 8.5, 9.2, 15.6, 'ladrillo', BR2);
  caja(5.88, 6.0, 8.0, 8.5, 11.4, 15.6, 'ladrillo', BR2);
  caja(0.12, 5.88, 8.0, 8.5, 15.48, 15.6, 'ladrillo', BR2);
  caja(3.7, 5.88, 8.0, 8.5, 11.4, 11.52, 'ladrillo', BR2);
  caja(3.58, 3.7, 8.0, 8.5, 9.2, 11.4, 'ladrillo', BR2);
  techo(0.12, 5.88, 11.52, 15.48, 8.03, 'concreto', 0x86817a);

  // ---------- ground floor piers ----------
  caja(0, 0.25, 0, 2.75, 0, 0.3, 'ladrillo', BR);
  caja(2.95, 3.25, 0, 2.75, 0, 0.3, 'ladrillo', BRD);
  caja(5.8, R, 0, 2.75, 0, 0.3, 'ladrillo', BR);
  caja(0.25, 2.95, 2.55, 2.75, 0.08, 0.3, 'liso', W2);

  // white garage gate: four leaves with tall narrow glazed slots
  caja(0.25, 2.95, 0, 2.55, 0.18, 0.3, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const a = 0.25 + i * 0.675;
    caja(a + 0.01, a + 0.05, 0.05, 2.5, 0.14, 0.18, 'metal', W2);
    caja(a + 0.625, a + 0.665, 0.05, 2.5, 0.14, 0.18, 'metal', W2);
    pano('frente', a + 0.12, a + 0.555, 0.95, 2.35, 0.17, 'vidrio', DK);
    for (let k = 1; k < 4; k++) {
      const x = a + 0.12 + k * 0.109;
      caja(x - 0.018, x + 0.018, 0.95, 2.35, 0.145, 0.18, 'metal', W);
    }
    caja(a + 0.1, a + 0.575, 0.2, 0.8, 0.155, 0.18, 'liso', 0xdadad6);
  }
  caja(1.52, 1.68, 1.05, 1.17, 0.12, 0.18, 'metal', 0x77797a);

  // shop opening
  ventana('frente', 3.25, 5.8, 0.05, 2.7, 0.29, {vidrio: 0x3a3d40, marco: W, grosor: 0.08, nx: 3});
  caja(3.25, 5.8, 0, 0.06, 0.02, 0.3, 'concreto', 0x9a958c);
  // folded-open white door leaves
  cuad([3.27, 0.05, 0.25], [3.02, 0.05, -0.6], [3.02, 2.6, -0.6], [3.27, 2.6, 0.25], 'liso', W);
  cuad([3.23, 1.0, 0.05], [3.06, 1.0, -0.52], [3.06, 2.4, -0.52], [3.23, 2.4, 0.05], 'metal', W2);
  caja(5.35, 5.8, 0.05, 2.6, 0.16, 0.26, 'liso', W);
  pano('frente', 5.43, 5.72, 0.95, 2.4, 0.15, 'vidrio', DK);

  // ---------- F & M sign ----------
  caja(2.9, 5.95, 2.72, 3.66, -0.1, 0.02, 'metal', 0x55565a);
  pano('frente', 2.93, 5.92, 2.75, 3.63, -0.105, 'liso', 0xdcdcdc);
  aviso('frente', 3.6, 5.6, 2.78, 2.98, -0.112, 'Peluquería y Spa de Uñas', {fondo: 0xdcdcdc, tinta: 0x222222});
  // red brush stroke
  cuad([3.72, 3.08, -0.112], [5.5, 3.02, -0.112], [5.62, 3.5, -0.112], [3.95, 3.58, -0.112], 'liso', 0xc92f3a);
  cuad([3.55, 3.2, -0.114], [3.95, 3.1, -0.114], [4.0, 3.52, -0.114], [3.75, 3.46, -0.114], 'liso', 0xc92f3a);
  cuad([5.4, 3.1, -0.114], [5.78, 3.24, -0.114], [5.7, 3.42, -0.114], [5.4, 3.5, -0.114], 'liso', 0xc92f3a);
  aviso('frente', 4.1, 5.3, 3.08, 3.5, -0.12, 'F & M', {fondo: 0xc92f3a, tinta: 0x101010});
  // small swallows and contact lines
  cuad([3.05, 3.5, -0.112], [3.2, 3.42, -0.112], [3.36, 3.48, -0.112], [3.2, 3.46, -0.112], 'liso', 0x333333);
  cuad([3.2, 3.34, -0.112], [3.34, 3.27, -0.112], [3.48, 3.36, -0.112], [3.34, 3.31, -0.112], 'liso', 0x333333);
  pano('frente', 3.08, 3.45, 3.0, 3.04, -0.112, 'liso', 0x555555);
  pano('frente', 3.08, 3.45, 2.9, 2.94, -0.112, 'liso', 0x555555);
  pano('frente', 2.98, 3.05, 2.89, 3.05, -0.112, 'liso', 0x4aa564);

  // ---------- windows of storeys 2 and 3 ----------
  const wins = [[0.45, 2.75], [3.45, 5.65]];
  const lattice = (a0, a1, y0, y1) => {
    const h = y1 - y0, s = 0.27, w = 0.013, z = -0.05;
    for (let c = a0 - h + s / 2; c < a1; c += s) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + h);
      if (xb - xa < 0.06) continue;
      const ya = y0 + xa - c, yb = y0 + xb - c;
      cuad([xa, ya - w, z], [xb, yb - w, z], [xb, yb + w, z], [xa, ya + w, z], 'liso', W);
      const yc = y1 - (xa - c), yd = y1 - (xb - c);
      cuad([xa, yc - w, z], [xb, yd - w, z], [xb, yd + w, z], [xa, yc + w, z], 'liso', W);
    }
  };
  for (const [a0, a1] of wins) {
    // storey 2, with diamond security grilles
    ventana('frente', a0, a1, 3.82, 5.12, 0, {vidrio: 0x7d868a, marco: W, grosor: 0.07});
    lattice(a0 + 0.06, a1 - 0.06, 3.88, 5.06);
    // storey 3
    ventana('frente', a0, a1, 6.3, 7.65, 0, {vidrio: GL, marco: W, grosor: 0.07});
    for (const f of [0.22, 0.78]) {
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.03, x + 0.03, 3.86, 5.08, -0.06, 0, 'metal', W);
      caja(x - 0.03, x + 0.03, 6.34, 7.61, -0.06, 0, 'metal', W);
    }
    // pale curtains seen behind the central panes
    pano('frente', a0 + 0.62, a1 - 0.62, 6.37, 7.58, -0.02, 'vidrio', 0x8d979c);
    caja(a0 - 0.05, a1 + 0.05, 6.22, 6.3, -0.09, 0, 'ladrillo', BRD);
    caja(a0 - 0.05, a1 + 0.05, 3.75, 3.82, -0.09, 0, 'ladrillo', BRD);
  }

  // decorative brick bands
  const soldier = (y0, y1) => {
    caja(0, R, y0 - 0.05, y0, -0.05, 0, 'ladrillo', BRD);
    caja(0, R, y1, y1 + 0.05, -0.05, 0, 'ladrillo', BRD);
    pano('frente', 0, R, y0, y1, -0.01, 'ladrillo', BR2);
    for (let i = 0; i < 30; i++) {
      const x = 0.06 + i * 0.205;
      caja(x, x + 0.09, y0, y1, -0.035, 0, 'ladrillo', BR2);
    }
  };
  soldier(5.72, 6.02);
  soldier(7.76, 7.92);
  soldier(5.2, 5.33);
  // brick relief on the pier between windows
  for (let i = 0; i < 5; i++) {
    caja(2.9, 3.3, 3.95 + i * 0.23, 4.03 + i * 0.23, -0.03, 0, 'ladrillo', BR2);
    caja(2.9, 3.3, 6.42 + i * 0.23, 6.5 + i * 0.23, -0.03, 0, 'ladrillo', BR2);
  }
  // little wall lamp
  caja(3.05, 3.17, 6.15, 6.33, -0.14, 0, 'liso', W2);

  // white slab ledges
  caja(0, R, 5.42, 5.6, -0.16, 0, 'liso', W);
  caja(0, R, 7.98, 8.14, -0.16, 0, 'liso', W2);
  caja(0, R, 8.14, 8.36, -0.24, 0.12, 'liso', W);

  // ---------- open roofed terrace ----------
  // white balustrade between brick piers
  caja(0.35, 5.75, 8.36, 8.44, -0.16, 0.06, 'liso', W);
  caja(0.35, 5.75, 9.14, 9.24, -0.18, 0.06, 'liso', W);
  for (let i = 0; i < 34; i++) {
    const x = 0.38 + i * 0.158;
    caja(x, x + 0.105, 8.44, 9.14, -0.13, 0.0, 'liso', i % 2 ? W : 0xd6d7d5);
  }
  // corner piers
  caja(0, 0.35, 8.2, 10.28, 0, 0.35, 'ladrillo', BR);
  caja(5.75, R, 8.2, 10.28, 0, 0.35, 'ladrillo', BR);
  // party wall at left, low wall at right
  caja(0, 0.15, 8.2, 10.3, 0.35, 4.5, 'ladrillo', BR);
  caja(R - 0.15, R, 8.2, 9.25, 0.35, 4.5, 'ladrillo', BR);
  caja(R - 0.15, R, 9.25, 10.34, 2.4, 2.55, 'metal', 0x4a4038);
  // enclosed rear part of the top storey
  caja(0, R, 8.2, 10.42, 4.5, 9.2, 'ladrillo', BR);
  ventana('frente', 0.7, 2.6, 9.0, 10.0, 4.5, {vidrio: DK, marco: 0x6b5a48, nx: 3});
  ventana('frente', 3.3, 4.2, 8.25, 10.1, 4.5, {vidrio: DK, marco: 0x6b5a48});

  // shed roof
  const ry = z => 10.33 + (z + 0.35) * 0.3 / 9.55;
  inclinado(0, R, ry(-0.35) + 0.08, -0.35, ry(9.2) + 0.08, 9.2, 'metal', 0x8b8780);
  cuad([0, ry(-0.35), -0.35], [R, ry(-0.35), -0.35], [R, ry(9.2), 9.2], [0, ry(9.2), 9.2], 'liso', 0x4b3b31);
  for (const x of [0, R]) {
    cuad([x, ry(-0.35), -0.35], [x, ry(9.2), 9.2], [x, ry(9.2) + 0.08, 9.2], [x, ry(-0.35) + 0.08, -0.35], 'metal', W2);
    cuad([x, 10.4, 4.5], [x, 10.4, 9.2], [x, ry(9.2), 9.2], [x, ry(4.5), 4.5], 'ladrillo', BR);
  }
  cuad([0, 10.4, 9.2], [R, 10.4, 9.2], [R, ry(9.2) + 0.08, 9.2], [0, ry(9.2) + 0.08, 9.2], 'ladrillo', BR);
  // front gutter and beams
  caja(0, R, 10.29, 10.43, -0.45, -0.33, 'metal', 0xc9cac8);
  caja(0, R, 10.14, 10.35, 0.05, 0.2, 'liso', 0x4a3a30);
  caja(0.15, R, 10.2, 10.38, 2.4, 2.55, 'liso', 0x4a3a30);
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 0.94;
    cuad([x, 10.24, -0.33], [x, 10.36, 4.5], [x, ry(4.5), 4.5], [x, ry(-0.33), -0.33], 'liso', 0x65503f);
  }
  // translucent yellowish sheet, seen from below
  cuad([0.6, ry(0.6) - 0.012, 0.6], [1.5, ry(0.6) - 0.012, 0.6], [1.5, ry(2.3) - 0.012, 2.3], [0.6, ry(2.3) - 0.012, 2.3], 'liso', 0xb9a574);
  // corrugation ribs on top
  for (let i = 0; i <= 12; i++) {
    const x = 0.04 + i * 0.5;
    inclinado(x, x + 0.06, ry(-0.35) + 0.095, -0.35, ry(9.2) + 0.095, 9.2, 'metal', 0xa5a29b);
  }

  // ---------- downpipes ----------
  caja(R - 0.1, R - 0.02, 0, 7.98, -0.08, 0, 'metal', W2);
  caja(0.02, 0.1, 0, 7.98, -0.08, 0, 'metal', W2);

  // ---------- light well and back ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.6;
    ventana('fondo', 4.3, 5.5, y, y + 1.2, 9.2, {vidrio: GL, marco: W, nx: 2});
    ventana('der', 9.7, 10.9, y, y + 1.2, 3.7, {vidrio: GL, marco: W, nx: 2});
    ventana('frente', 4.3, 5.5, y, y + 1.2, 11.4, {vidrio: GL, marco: W, nx: 2});
    if (f > 0) {
      ventana('fondo', 0.6, 2.5, y, y + 1.3, 15.6, {vidrio: GL, marco: W, nx: 3});
      ventana('fondo', 3.5, 5.4, y, y + 1.3, 15.6, {vidrio: GL, marco: W, nx: 3});
      caja(0, 6.0, y - 0.55, y - 0.4, 15.6, 15.65, 'concreto', 0xb5b0a7);
    }
  }
  ventana('fondo', 0.6, 2.5, 1.0, 2.2, 15.6, {vidrio: GL, marco: W, nx: 3});
  caja(3.9, 4.9, 0, 2.2, 15.6, 15.65, 'metal', W2);
  ventana('fondo', 4.2, 5.6, 8.9, 9.9, 9.2, {vidrio: GL, marco: W, nx: 2});
}
