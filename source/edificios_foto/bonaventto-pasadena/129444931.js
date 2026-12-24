export const medidas = { ancho: 9.0, fondo: 23.7, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, REJA = 0xf0f0ee, LAD = 0x9a5a42, TEJA = 0x99978f, TEJA2 = 0x7d7b75;
  const VIGA = 0xb9b7b0, GRIS = 0xa5a39c, VID = 0x3d4a52;

  // ---------- main volumes ----------
  caja(0.1, 9, 0, 4.6, 5, 17.55, 'liso', BLANCO);
  caja(0.1, 3.9, 0, 2.85, 1.8, 5.05, 'ladrillo', LAD);
  caja(6.75, 9, 0, 2.7, 17.5, 23.55, 'liso', 0xd9d8d3);
  caja(6.72, 9, 2.7, 2.8, 17.5, 23.58, 'concreto', GRIS);

  // upper white front wall and its left cheek
  pano('frente', 2.6, 9, 4.4, 5.5, 5, 'liso', BLANCO);
  cuad([2.6, 4.5, 5], [2.6, 5.5, 5], [2.6, 7.2, 10], [2.6, 7.1, 10], 'liso', BLANCO);

  // brick side of the front wing, following the roof slope
  cuad([3.91, 0, 1.8], [3.91, 0, 5], [3.91, 4.58, 5], [3.91, 2.9, 1.8], 'ladrillo', LAD);
  // left gable
  cuad([0.09, 0, 1.8], [0.09, 0, 10], [0.09, 7.2, 10], [0.09, 2.9, 1.8], 'ladrillo', LAD);
  cuad([0.09, 0, 10], [0.09, 0, 17.55], [0.09, 4.9, 17.55], [0.09, 7.2, 10], 'ladrillo', LAD);
  // right party gable
  cuad([9, 4.6, 5], [9, 4.6, 10], [9, 7.2, 10], [9, 5.5, 5], 'liso', BLANCO);
  cuad([9, 4.6, 10], [9, 4.6, 17.55], [9, 4.9, 17.55], [9, 7.2, 10], 'liso', BLANCO);
  pano('fondo', 0.1, 9, 4.55, 4.9, 17.55, 'liso', BLANCO);

  // ---------- corrugated roofs ----------
  function ondulado(x0, x1, ya, za, yb, zb, filas) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.26)), w = (x1 - x0) / n;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y0 = ya + (yb - ya) * t0 + 0.05, y1 = ya + (yb - ya) * t1 + 0.01;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        cuad([a, y0, z0], [m, y0 + 0.07, z0], [m, y1 + 0.07, z1], [a, y1, z1], 'concreto', TEJA);
        cuad([m, y0 + 0.07, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.07, z1], 'concreto', TEJA2);
      }
    }
  }
  ondulado(0.1, 2.6, 2.69, 1.4, 7.2, 10, 6);
  ondulado(2.6, 4.05, 2.69, 1.4, 4.6, 5.04, 3);
  ondulado(2.5, 9, 5.36, 4.6, 7.2, 10, 4);
  ondulado(0.1, 9, 4.9, 17.55, 7.2, 10, 4);
  caja(0.1, 9, 7.17, 7.33, 9.88, 10.12, 'concreto', 0x86847d);

  // eaves, fascias and soffits
  caja(2.5, 9, 5.25, 5.42, 4.55, 4.68, 'liso', 0xd6d6d3);
  caja(2.5, 9, 5.3, 5.36, 4.62, 5.02, 'liso', 0xdededb);
  caja(0.1, 4.05, 2.55, 2.74, 1.38, 1.48, 'liso', 0xdcdcd8);
  caja(0.1, 4.0, 2.62, 2.7, 1.44, 1.84, 'liso', 0xd2d2ce);
  cuad([4.05, 2.55, 1.4], [4.05, 4.48, 5], [4.05, 4.66, 5], [4.05, 2.74, 1.4], 'liso', 0xdcdcd8);

  // ---------- upper windows ----------
  ventana('frente', 3.0, 3.7, 4.74, 5.16, 5, {vidrio: VID, marco: 0xf2f2f0, nx: 2, grosor: 0.05});
  ventana('frente', 4.3, 6.3, 4.2, 5.16, 5, {vidrio: 0x57493f, marco: 0xf2f2f0, nx: 4, grosor: 0.06});
  caja(4.2, 6.4, 4.08, 4.18, 4.88, 5.02, 'liso', 0xf0f0ee);

  // ---------- ground floor behind the yard ----------
  caja(4.55, 8.45, 2.3, 2.42, 4.9, 5.02, 'liso', 0xd2d2ce);
  caja(4.6, 7.2, 0, 2.3, 4.94, 5.02, 'liso', 0xdfe1e2);
  for (let i = 1; i < 6; i++) pano('frente', 4.62, 7.18, i * 0.38, i * 0.38 + 0.03, 4.93, 'liso', 0xa9acae);
  for (let i = 1; i < 4; i++) pano('frente', 4.6 + i * 0.65, 4.63 + i * 0.65, 0.05, 2.28, 4.925, 'liso', 0xb4b7b9);
  caja(7.45, 8.4, 0, 2.3, 4.94, 5.02, 'liso', 0xcfd0ce);
  ventana('frente', 7.6, 8.25, 1.3, 2.1, 4.94, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.03});
  // shallow arched moulding over the garage
  const arco = [];
  for (let i = 0; i <= 8; i++) arco.push([4.6 + i * 0.35, 2.75 + 0.3 * Math.sin(Math.PI * i / 8)]);
  for (let i = 0; i < 8; i++) {
    const p = arco[i], q = arco[i + 1];
    cuad([p[0], p[1], 4.98], [q[0], q[1], 4.98], [q[0], q[1] + 0.07, 4.98], [p[0], p[1] + 0.07, 4.98], 'liso', 0xbdbdb8);
  }

  // front wing window with white bars
  ventana('frente', 0.7, 2.9, 0.9, 2.2, 1.8, {vidrio: VID, marco: REJA, nx: 3, ny: 2});
  caja(0.6, 3.0, 0.78, 0.88, 1.68, 1.82, 'liso', REJA);
  // left side windows
  ventana('izq', 4.4, 5.6, 1.0, 2.2, 0.09, {vidrio: VID, marco: REJA, nx: 3, saliente: 0.02});
  ventana('izq', 11.5, 12.7, 3.2, 4.3, 0.09, {vidrio: VID, marco: REJA, nx: 2, saliente: 0.02});
  // rear windows and door
  ventana('fondo', 0.9, 2.7, 3.1, 4.2, 17.55, {vidrio: VID, marco: REJA, nx: 3, saliente: 0.03});
  ventana('fondo', 3.9, 5.7, 3.1, 4.2, 17.55, {vidrio: VID, marco: REJA, nx: 3, saliente: 0.03});
  ventana('fondo', 7.1, 8.5, 3.2, 4.2, 17.55, {vidrio: VID, marco: REJA, nx: 2, saliente: 0.03});
  ventana('fondo', 0.9, 2.7, 0.9, 2.2, 17.55, {vidrio: VID, marco: REJA, nx: 3, saliente: 0.03});
  ventana('fondo', 4.0, 5.8, 0.05, 2.2, 17.55, {vidrio: VID, marco: REJA, nx: 2, saliente: 0.03});
  ventana('izq', 19.2, 20.6, 1.0, 2.1, 6.75, {vidrio: VID, marco: REJA, nx: 2, saliente: 0.03});

  // ---------- front yard ----------
  const fz = x => 0.03 + (x - 0.1) * 0.1124;   // slightly oblique street line
  function barra(x0, x1, y0, y1, d0, d1, mat, col) {
    const a = fz(x0), b = fz(x1);
    const A = [x0, y0, a + d0], B = [x1, y0, b + d0], C = [x1, y1, b + d0], D = [x0, y1, a + d0];
    const E = [x0, y0, a + d1], F = [x1, y0, b + d1], G = [x1, y1, b + d1], H = [x0, y1, a + d1];
    cuad(A, B, C, D, mat, col);
    cuad(F, E, H, G, mat, col);
    cuad(D, C, G, H, mat, col);
    cuad(E, F, B, A, mat, col);
    cuad(E, A, D, H, mat, col);
    cuad(B, F, G, C, mat, col);
  }
  // brick paving
  cuad([0.12, 0.04, 0.05], [9, 0.04, 1.04], [9, 0.04, 5], [0.12, 0.04, 5], 'ladrillo', 0x9b6e5e);
  barra(0.12, 9, 0, 0.05, 0.01, 0.3, 'concreto', 0x8f7468);
  // side walls of the yard
  caja(8.86, 9, 0, 2.95, 1.05, 5.02, 'liso', 0xdededa);
  caja(0.11, 0.25, 0, 2.0, 0.1, 1.85, 'ladrillo', LAD);

  // brick piers and the low brick wall
  barra(3.2, 3.7, 0, 2.77, 0.04, 0.4, 'ladrillo', 0x8a4c38);
  barra(8.55, 8.95, 0, 2.77, 0.04, 0.4, 'ladrillo', 0x8a4c38);
  barra(0.12, 0.4, 0, 2.77, 0.04, 0.4, 'ladrillo', 0x8a4c38);
  barra(0.4, 3.2, 0, 0.55, 0.06, 0.26, 'ladrillo', 0x8a4c38);
  // weathered top beam
  barra(0.12, 8.98, 2.75, 2.99, 0.03, 0.42, 'concreto', VIGA);
  barra(0.12, 8.98, 2.99, 3.03, 0.01, 0.45, 'concreto', 0x99978f);
  for (let i = 0; i < 24; i++) {
    const x = 0.35 + i * 0.36, h = 0.08 + 0.035 * ((i * 7) % 4);
    const z = 0.02;
    cuad([x, 2.99 - h, fz(x) + z], [x + 0.06, 2.99 - h, fz(x + 0.06) + z], [x + 0.09, 2.99, fz(x + 0.09) + z], [x - 0.02, 2.99, fz(x - 0.02) + z], 'liso', 0x8d8b84);
  }

  // left fixed grille
  for (const y of [0.62, 1.15, 2.05, 2.5]) barra(0.38, 3.22, y, y + 0.06, 0.14, 0.18, 'metal', REJA);
  for (let i = 0; i < 19; i++) {
    const x = 0.5 + i * 0.146;
    caja(x, x + 0.045, 0.5, 2.72, fz(x) + 0.12, fz(x) + 0.16, 'metal', REJA);
  }

  // double driveway gate
  const hojas = [[3.72, 6.1], [6.14, 8.53]];
  for (const [a, b] of hojas) {
    barra(a, a + 0.09, 0.05, 2.6, 0.1, 0.18, 'metal', REJA);
    barra(b - 0.09, b, 0.05, 2.6, 0.1, 0.18, 'metal', REJA);
    barra(a, b, 0.16, 0.27, 0.11, 0.17, 'metal', REJA);
    barra(a, b, 2.36, 2.44, 0.11, 0.17, 'metal', REJA);
    const n = 14, w = (b - a - 0.18) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.09 + i * w - 0.02;
      caja(x, x + 0.042, 0.1, 2.6, fz(x) + 0.09, fz(x) + 0.13, 'metal', REJA);
    }
  }
  // hinges fix the leaves to the piers, latch joins them
  for (const y of [0.4, 2.2]) {
    barra(3.66, 3.8, y, y + 0.1, 0.11, 0.17, 'metal', 0xc9c9c6);
    barra(8.46, 8.6, y, y + 0.1, 0.11, 0.17, 'metal', 0xc9c9c6);
  }
  barra(6.02, 6.22, 1.15, 1.3, 0.08, 0.19, 'metal', 0xc4c4c0);
  // house number plate
  aviso('frente', 6.0, 6.34, 2.79, 2.94, fz(6.0) + 0.015, '103 # 82', {fondo: 0x1f4a3c, tinta: 0xf2f2ee});

  // ---------- roof equipment ----------
  // blue satellite dish by the left end of the upper eave
  caja(2.68, 2.73, 5.3, 5.95, 4.85, 4.9, 'metal', 0x777a7c);
  const disco = [];
  for (let i = 0; i < 8; i++) {
    const t = Math.PI * (i + 0.5) / 4;
    disco.push([2.7 + 0.36 * Math.cos(t), 5.95 + 0.36 * Math.sin(t), 4.84 + 0.1 * Math.sin(t)]);
  }
  cuad(disco[0], disco[1], disco[2], disco[3], 'metal', 0x46687c);
  cuad(disco[0], disco[3], disco[4], disco[7], 'metal', 0x46687c);
  cuad(disco[4], disco[5], disco[6], disco[7], 'metal', 0x46687c);
  // water tank just behind the ridge
  caja(7.8, 8.6, 6.75, 7.62, 10.25, 11.05, 'concreto', 0x77736b);
  caja(7.74, 8.66, 7.62, 7.72, 10.19, 11.11, 'concreto', 0x69665f);
  // small TV aerial
  caja(7.3, 7.34, 7.1, 7.76, 9.98, 10.02, 'metal', 0x55575a);
  caja(7.08, 7.56, 7.62, 7.65, 9.98, 10.02, 'metal', 0x55575a);
}
