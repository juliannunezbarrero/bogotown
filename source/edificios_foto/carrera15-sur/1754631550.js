export const medidas = { ancho: 11, fondo: 23.8, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, D = 10.95, B = 23.7, R = 1.8;
  const cx = L + R, cz = R, N = 10;
  const LAD = 0xb06a4c, LAD2 = 0xa86246;
  const OSC = 0x8d8576, CLA = 0xb8af9c, BANDA = 0xa39c8e;
  const VID = 0x4a5a66, MARCO = 0x4b4d4e, BLANCO = 0xe4e4de;
  const BR = 9.4;   // start of the brick strip on the right
  const BZ = 23.2;  // start of the brick return at the back

  const pt = (r, i, y) => {
    const t = (Math.PI / 2) * i / N;
    return [cx - r * Math.cos(t), y, cz - r * Math.sin(t)];
  };
  const arco = (y0, y1, r, mat, col) => {
    for (let i = 0; i < N; i++)
      cuad(pt(r, i, y0), pt(r, i + 1, y0), pt(r, i + 1, y1), pt(r, i, y1), mat, col);
  };
  const anillo = (y, r0, r1, mat, col) => {
    for (let i = 0; i < N; i++)
      cuad(pt(r0, i, y), pt(r0, i + 1, y), pt(r1, i + 1, y), pt(r1, i, y), mat, col);
  };
  const abanico = (y, r, mat, col) => {
    for (let i = 0; i < N; i += 2)
      cuad([cx, y, cz], pt(r, i, y), pt(r, i + 1, y), pt(r, i + 2, y), mat, col);
  };
  // full-width layer
  const capa = (y0, y1, mat, col) => {
    caja(cx, D, y0, y1, 0, B, mat, col);
    caja(L, cx, y0, y1, cz, B, mat, col);
    arco(y0, y1, R, mat, col);
  };
  // plaster layer, stopping at the brick strip and the brick back
  const capaRev = (y0, y1, ins, mat, col) => {
    caja(cx, BR, y0, y1, ins, BZ, mat, col);
    caja(L + ins, cx, y0, y1, cz, BZ, mat, col);
  };

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  const G = 0.9, H1 = 3.5;
  caja(L + G, D, 0, H1, G, B, 'concreto', 0x4a4540);
  // soffit
  cuad([cx, H1, 0], [D, H1, 0], [D, H1, G], [cx, H1, G], 'liso', 0x8a8478);
  cuad([L, H1, cz], [L + G, H1, cz], [L + G, H1, B], [L, H1, B], 'liso', 0x8a8478);
  abanico(H1, R, 'liso', 0x8a8478);

  // corner premises
  ventana('frente', 1.2, 4.6, 0.35, 3.0, G, {vidrio: 0x23282c, marco: 0x1f1f20, nx: 4, ny: 1});
  caja(4.65, 4.95, 0, H1, 0, G, 'concreto', CLA);
  // roller shutter
  pano('frente', 5.0, 8.65, 0.3, 3.3, G - 0.03, 'metal', 0x3a3432);
  for (let i = 0; i < 20; i++)
    caja(5.0, 8.65, 0.36 + i * 0.147, 0.41 + i * 0.147, G - 0.07, G, 'metal', 0x2b2726);
  caja(4.95, 8.7, 3.2, H1, G - 0.35, G, 'metal', 0x2a2625);
  // brick paved platform and steps
  caja(4.95, 8.7, 0, 0.3, 0, G, 'ladrillo', 0xa9694c);
  caja(4.95, 8.7, 0, 0.15, -0.35, 0, 'ladrillo', 0xb0745a);
  // brick block with the residents' entrance
  caja(8.7, D, 0, H1, 0, G, 'ladrillo', LAD);
  caja(9.45, 10.55, 0, 0.15, -0.3, 0, 'concreto', 0x8d8478);
  ventana('frente', 9.5, 10.5, 0.15, 2.55, 0, {vidrio: 0x1c2022, marco: 0x1a1a1a, nx: 2, ny: 1});
  for (let i = 1; i < 8; i++)
    caja(9.5 + i * 0.125 - 0.012, 9.5 + i * 0.125 + 0.012, 0.2, 2.5, -0.05, 0, 'metal', 0x151515);
  caja(8.8, 10.6, 2.72, 3.38, -0.08, 0, 'metal', 0x191817);
  aviso('frente', 8.83, 10.57, 2.75, 3.35, -0.09, 'EDIFICIO OCHENTA', {fondo: 0x1d1b1a, tinta: 0xe9e4d8});
  caja(8.95, 9.2, 1.0, 1.6, -0.05, 0, 'metal', 0xcfcfca);

  // blue corner awning
  const AZ = 0x25357f, AZ2 = 0x1c2963;
  inclinado(L, 4.8, 2.65, -1.42, 3.5, 0, 'liso', AZ);
  pano('frente', L, 4.8, 2.4, 2.65, -1.42, 'liso', AZ2);
  cuad([L, 2.65, -1.42], [L, 3.5, 0], [L, 3.3, 0], [L, 2.4, -1.42], 'liso', AZ2);
  cuad([4.8, 2.65, -1.42], [4.8, 3.5, 0], [4.8, 3.3, 0], [4.8, 2.4, -1.42], 'liso', AZ2);
  inclinado(L, cx, 3.5, 0, 3.5, cz, 'liso', AZ);
  for (const x of [L + 0.03, 2.4, 4.7])
    caja(x, x + 0.06, 0, 2.66, -1.42, -1.36, 'metal', 0x2c2c2e);
  caja(cx, 4.8, 3.5, 3.6, -0.08, 0, 'metal', 0x2f55a8);

  // side street ground floor
  for (let i = 0; i < 9; i++) {
    const a = 2.0 + i * 2.35;
    if (i === 5 || i === 8) {
      pano('izq', a + 0.35, a + 1.95, 0, 2.7, L + G - 0.03, 'metal', 0x2d2a29);
      caja(L + G - 0.08, L + G, 2.7, 2.8, a + 0.3, a + 2.0, 'metal', 0x1e1e1e);
    } else {
      ventana('izq', a + 0.25, a + 2.05, 0.45, 2.8, L + G, {vidrio: 0x262b2f, marco: 0x1f1f20, nx: 2, ny: 1});
    }
    if (i % 2 === 0) caja(L + 0.1, L + G, 0, H1, a - 0.15, a + 0.15, 'concreto', 0x7c7467);
  }
  const toldoIzq = (z0, z1, col, col2) => {
    cuad([L, 2.75, z0], [L, 2.75, z1], [L + G, 3.45, z1], [L + G, 3.45, z0], 'liso', col);
    pano('izq', z0, z1, 2.5, 2.75, L, 'liso', col2);
    for (const z of [z0, z1])
      cuad([L, 2.5, z], [L, 2.75, z], [L + G, 3.45, z], [L + G, 3.2, z], 'liso', col2);
  };
  toldoIzq(cz, 6.7, AZ, AZ2);
  toldoIzq(8.9, 18.4, 0x232325, 0x19191b);

  // ---------- SECOND AND THIRD FLOORS (plaster) ----------
  const Y3 = 9.9;
  caja(BR, D, H1, Y3, 0, B, 'ladrillo', LAD);
  caja(L, BR, H1, Y3, BZ, B, 'ladrillo', LAD);
  capaRev(H1, 4.5, 0, 'concreto', CLA);
  arco(H1, 4.5, R, 'concreto', CLA);
  capaRev(4.5, Y3, 0.15, 'concreto', CLA);
  arco(7.0, Y3, R, 'concreto', OSC);
  anillo(7.0, R, R - 0.15, 'concreto', OSC);
  anillo(4.5, R, R - 0.15, 'concreto', CLA);

  // ribbon window turning the rounded corner
  arco(4.5, 7.0, R - 0.15, 'vidrio', VID);
  for (let i = 0; i < N; i++) {
    for (const y of [4.5, 6.62])
      cuad(pt(R - 0.09, i, y), pt(R - 0.09, i + 1, y), pt(R - 0.09, i + 1, y + 0.08), pt(R - 0.09, i, y + 0.08), 'metal', MARCO);
    cuad(pt(R - 0.03, i, 6.7), pt(R - 0.03, i + 1, 6.7), pt(R - 0.03, i + 1, 7.0), pt(R - 0.03, i, 7.0), 'metal', 0x77756f);
  }
  anillo(6.7, R - 0.03, R - 0.15, 'metal', 0x77756f);
  for (const i of [0, 3, 7, 10]) {
    const p = pt(R - 0.12, i, 0);
    caja(p[0] - 0.04, p[0] + 0.04, 4.5, 6.7, p[2] - 0.04, p[2] + 0.04, 'metal', MARCO);
  }
  ventana('frente', cx, 7.0, 4.5, 6.7, 0.15, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
  ventana('izq', cz, 13.1, 4.5, 6.7, L + 0.15, {vidrio: VID, marco: MARCO, nx: 10, ny: 1});
  // louvred strip above the ribbon
  caja(cx, 7.05, 6.7, 7.0, 0.03, 0.15, 'metal', 0x77756f);
  caja(L + 0.03, L + 0.15, 6.7, 7.0, cz, 13.15, 'metal', 0x77756f);
  for (let k = 0; k < 3; k++) {
    caja(cx, 7.05, 6.74 + k * 0.09, 6.77 + k * 0.09, 0, 0.03, 'metal', 0x55534f);
    caja(L, L + 0.03, 6.74 + k * 0.09, 6.77 + k * 0.09, cz, 13.15, 'metal', 0x55534f);
  }

  // front pilasters and third-floor windows
  caja(cx, 2.0, 7.0, Y3, 0, 0.15, 'concreto', OSC);
  caja(2.95, 3.65, 7.0, Y3, 0, 0.15, 'concreto', OSC);
  caja(4.9, 5.75, 7.0, Y3, 0, 0.15, 'concreto', OSC);
  caja(7.05, 7.7, 4.5, Y3, 0, 0.15, 'concreto', OSC);
  for (const w of [[2.03, 2.92], [3.7, 4.85], [5.8, 7.0]]) {
    ventana('frente', w[0], w[1], 8.2, 9.55, 0.15, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    caja(w[0], w[1], 9.15, 9.2, 0.08, 0.15, 'metal', MARCO);
    caja(w[0], w[1], 8.12, 8.2, 0.03, 0.15, 'concreto', BANDA);
  }
  // light projecting bay on the right
  caja(7.7, BR, H1 - 0.1, Y3, -0.14, 0.15, 'concreto', 0xc6beac);
  cuad([7.7, H1 - 0.1, -0.14], [BR, H1 - 0.1, -0.14], [BR, H1 - 0.1, 0.15], [7.7, H1 - 0.1, 0.15], 'concreto', CLA);
  for (const y of [4.9, 8.1]) {
    ventana('frente', 8.05, 9.36, y, y + 1.55, -0.14, {vidrio: 0x3f4c56, marco: MARCO, nx: 2, ny: 1});
    caja(8.05, 9.36, y + 1.1, y + 1.15, -0.2, -0.14, 'metal', MARCO);
  }

  // left side: 9 bays, dark pilasters and light infill
  const zc = i => 3.0 + i * 2.35;
  caja(L, L + 0.15, 7.0, Y3, cz, zc(0) - 0.62, 'concreto', OSC);
  for (let i = 0; i < 9; i++) {
    const z1 = i < 8 ? zc(i + 1) - 0.62 : BZ;
    caja(L, L + 0.15, i >= 4 ? 4.5 : 7.0, Y3, zc(i) + 0.62 + (i === 4 ? 0.13 : 0), z1, 'concreto', OSC);
    ventana('izq', zc(i) - 0.6, zc(i) + 0.6, 8.2, 9.55, L + 0.15, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    caja(L + 0.08, L + 0.15, 9.15, 9.2, zc(i) - 0.6, zc(i) + 0.6, 'metal', MARCO);
    caja(L + 0.03, L + 0.15, 8.12, 8.2, zc(i) - 0.6, zc(i) + 0.6, 'concreto', BANDA);
    if (i >= 5)
      ventana('izq', zc(i) - 0.6, zc(i) + 0.6, 4.95, 6.4, L + 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  // shop sign over the side street
  caja(L - 0.06, L, 3.55, 4.2, 7.0, 9.0, 'metal', 0x1c1a19);
  aviso('izq', 7.03, 8.97, 3.58, 4.17, L - 0.07, 'Katacho', {fondo: 0x1c1a19, tinta: 0xf08a35});

  // ---------- FOURTH FLOOR (brick) ----------
  capa(Y3, 12.3, 'ladrillo', LAD);
  abanico(Y3, R, 'concreto', OSC);
  const v4 = (cara, a0, a1, p) =>
    ventana(cara, a0, a1, 10.4, 11.9, p, {vidrio: 0x5b6c7a, marco: BLANCO, grosor: 0.09, nx: 1, ny: 4});
  // concrete surrounds
  for (const w of [[5.8, 7.0], [8.05, 9.3]]) {
    caja(w[0] - 0.12, w[1] + 0.12, 10.28, 12.02, -0.03, 0, 'concreto', BANDA);
    v4('frente', w[0], w[1], -0.03);
  }
  for (const i of [0, 2, 4, 5, 7, 8]) {
    caja(L - 0.03, L, 10.28, 12.02, zc(i) - 0.72, zc(i) + 0.72, 'concreto', BANDA);
    v4('izq', zc(i) - 0.6, zc(i) + 0.6, L - 0.03);
  }

  // concrete band and brick parapet
  capa(12.3, 12.8, 'concreto', BANDA);
  capa(12.8, 13.3, 'ladrillo', LAD2);
  const T = 14.2, E = 0.2;
  caja(cx, D, 13.3, T, 0, E, 'ladrillo', LAD2);
  caja(L, L + E, 13.3, T, cz, B, 'ladrillo', LAD2);
  caja(D - E, D, 13.3, T, E, B, 'ladrillo', LAD2);
  caja(L + E, D - E, 13.3, T, B - E, B, 'ladrillo', LAD2);
  arco(13.3, T, R, 'ladrillo', LAD2);
  arco(13.3, T, R - E, 'ladrillo', LAD2);
  anillo(T, R, R - E, 'ladrillo', LAD2);

  // ---------- ROOF ----------
  techo(cx, D - E, E, B - E, 13.33, 'concreto', 0x77736c);
  techo(L + E, cx, cz, B - E, 13.33, 'concreto', 0x77736c);
  abanico(13.33, R - E, 'concreto', 0x77736c);
  // stair and tank housing
  caja(6.8, D - E, 13.3, 15.4, 13.5, 18.5, 'ladrillo', LAD2);
  caja(6.7, D - 0.1, 15.4, 15.55, 13.4, 18.6, 'concreto', BANDA);
  pano('izq', 15.0, 15.9, 13.35, 15.3, 6.77, 'metal', 0x5a5c5c);
  ventana('frente', 8.0, 9.2, 14.3, 15.0, 13.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // antennas
  for (const a of [[8.0, 14.2], [9.0, 14.6], [10.0, 14.2]]) {
    caja(a[0], a[0] + 0.07, 15.5, 16.6, a[1], a[1] + 0.07, 'metal', 0x8b8d8e);
    caja(a[0] - 0.08, a[0] + 0.15, 15.85, 16.55, a[1] - 0.08, a[1], 'metal', 0xd4d5d3);
  }
  caja(2.6, 3.8, 13.3, 14.0, 16.5, 17.5, 'metal', 0x8f9192);

  // ---------- RIGHT PARTY WALL ----------
  // whitewashed patch visible above the neighbour
  cuad([D + 0.02, 10.2, 3.2], [D + 0.02, 10.2, 13.0], [D + 0.02, 11.9, 13.0], [D + 0.02, 13.1, 3.2], 'liso', 0xc9c8c2);
  // downpipes on the brick strip
  caja(10.45, 10.53, H1, 12.3, -0.09, 0, 'metal', 0x9a5f48);
  caja(10.72, 10.84, H1, 13.6, -0.12, 0, 'metal', 0xcfc9bd);
  for (let k = 0; k < 5; k++)
    caja(10.4, 10.9, 4.2 + k * 1.9, 4.26 + k * 1.9, -0.13, 0, 'metal', 0x6d6a65);

  // ---------- BACK ----------
  rejilla(0.8, 10.3, 4.2, 12.3, 4, 3, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 0.65, m + 0.65, y0 + 0.75, y0 + 2.1, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  pano('fondo', 4.8, 5.9, 0, 2.3, B + 0.02, 'metal', 0x4c4e4f);
}
