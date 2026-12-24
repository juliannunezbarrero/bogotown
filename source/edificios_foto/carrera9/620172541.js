export const medidas = { ancho: 21.1, fondo: 8.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb8b0a8, LETRERO = 0x8e8b8a, BLANCO = 0xe6e5e2, NEGRO = 0x23252a;
  const VID = 0x39434a, TEJA = 0x9c5f49, TEJA2 = 0x7d4838;

  // ---------- helpers ----------
  // sloped surface made of alternating strips (tiles, striped canvas)
  const franjas = (x0, x1, za, ya, zb, yb, paso, mat, c1, c2) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      cuad([a, ya, za], [b, ya, za], [b, yb, zb], [a, yb, zb], mat, i % 2 ? c2 : c1);
    }
  };
  // gable end on plane x = p
  const hastial = (p, z0, zc, z1, ye, yr, yb, mat, col) => {
    cuad([p, yb, z0], [p, yb, zc], [p, yr, zc], [p, ye, z0], mat, col);
    cuad([p, yb, zc], [p, yb, z1], [p, ye, z1], [p, yr, zc], mat, col);
  };
  const barrotes = (x0, x1, y0, y1, z, paso, col) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(x1 - 0.015, Math.max(x0 + 0.015, x0 + i * w));
      caja(c - 0.015, c + 0.015, y0, y1, z - 0.015, z + 0.015, 'metal', col);
    }
    caja(x0, x1, y1 - 0.05, y1, z - 0.025, z + 0.025, 'metal', col);
    caja(x0, x1, y0, y0 + 0.05, z - 0.025, z + 0.025, 'metal', col);
  };

  // ================= 1. "DOÑA DICHA" (two storeys, grey) =================
  const D = 8.8;
  caja(0.1, D, 0, 6.0, 0, 8.0, 'liso', GRIS);
  hastial(0.1, 0, 4.05, 8.0, 6.0, 6.75, 5.95, 'liso', GRIS);
  hastial(D, 0, 4.05, 8.0, 6.0, 6.75, 5.95, 'liso', GRIS);
  cuad([0.03, 6.02, 0], [D + 0.05, 6.02, 0], [D + 0.05, 6.8, 4.05], [0.03, 6.8, 4.05], 'metal', 0x8d8a84);
  cuad([0.03, 6.02, 8.06], [D + 0.05, 6.02, 8.06], [D + 0.05, 6.8, 4.05], [0.03, 6.8, 4.05], 'metal', 0x8d8a84);
  // gable verge trim
  cuad([0.03, 5.9, 0], [0.03, 6.68, 4.05], [0.03, 6.8, 4.05], [0.03, 6.02, 0], 'liso', 0x9a958a);
  cuad([0.03, 5.9, 8.06], [0.03, 6.68, 4.05], [0.03, 6.8, 4.05], [0.03, 6.02, 8.06], 'liso', 0x9a958a);

  // deep sign parapet
  caja(0.05, D, 5.85, 7.3, -0.12, 1.25, 'liso', LETRERO);
  caja(0.05, D, 5.78, 5.86, -0.17, 0.05, 'liso', 0xa8a39d);
  caja(0.05, D, 7.24, 7.3, -0.16, 1.27, 'liso', 0x9b9896);
  aviso('frente', 2.9, 7.3, 6.0, 7.18, -0.135, 'Doña dicha', {fondo: LETRERO, tinta: 0x1d1c20});
  // small floodlights on the parapet
  for (const x of [1.2, 4.4, 7.9]) caja(x, x + 0.14, 7.0, 7.12, -0.4, -0.11, 'metal', 0x55565a);

  // three tall windows with white frames and dark bars
  for (const c of [1.95, 4.65, 7.2]) {
    const a = c - 0.63, b = c + 0.63;
    ventana('frente', a, b, 3.75, 5.72, 0, {vidrio: VID, marco: 0xf0efec, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1});
    for (let i = 1; i < 8; i++) {
      const x = a + 0.08 + i * (b - a - 0.16) / 8;
      caja(x - 0.012, x + 0.012, 3.83, 5.64, -0.11, -0.02, 'metal', NEGRO);
    }
    for (const y of [4.3, 5.1]) caja(a + 0.08, b - 0.08, y, y + 0.03, -0.12, -0.02, 'metal', NEGRO);
    caja(a - 0.05, b + 0.05, 3.67, 3.75, -0.12, 0, 'liso', 0xd8d4cd);
  }
  // white downpipe at the corner
  caja(0.12, 0.23, 0, 5.8, -0.11, 0.01, 'liso', 0xe3e1dc);

  // dark glazed ground floor
  ventana('frente', 0.5, 2.6, 0.5, 2.7, 0, {vidrio: 0x2b3233, marco: 0x3a332c, nx: 3, ny: 1});
  ventana('frente', 2.8, 4.9, 0.5, 2.7, 0, {vidrio: 0x2b3233, marco: 0x3a332c, nx: 3, ny: 1});
  ventana('frente', 5.2, 6.6, 0.03, 2.6, 0, {vidrio: 0x242a2c, marco: 0x2c2723, nx: 2, ny: 1});
  ventana('frente', 6.9, 8.6, 0.5, 2.7, 0, {vidrio: 0x2b3233, marco: 0x3a332c, nx: 2, ny: 1});

  // two striped awnings
  for (const [a, b] of [[0.12, 4.78], [4.86, 8.95]]) {
    franjas(a, b, -1.45, 2.65, 0, 3.6, 0.17, 'liso', 0x5d5953, 0xc4bcad);
    franjas(a, b, -1.45, 2.43, -1.45, 2.66, 0.17, 'liso', 0x4d4a46, 0xaaa395);
    for (const x of [a, b])
      cuad([x, 2.43, -1.45], [x, 2.65, -1.45], [x, 3.6, 0], [x, 2.9, 0], 'liso', 0x5a5650);
    caja(a, b, 2.6, 2.65, -1.44, -1.38, 'metal', 0x3a3a3a);
    // string lights
    for (let x = a + 0.3; x < b - 0.1; x += 0.5)
      caja(x - 0.035, x + 0.035, 2.34, 2.44, -1.47, -1.41, 'liso', 0xffdf9a);
  }

  // terrace enclosure at the pavement: dark panels, posts, white gates
  const panel = (a, b) => {
    caja(a, b, 0, 0.3, -1.4, -1.3, 'liso', 0x3b3d38);
    caja(a, b, 0.3, 1.95, -1.37, -1.33, 'vidrio', 0x3c4744);
    caja(a, b, 1.95, 2.01, -1.39, -1.31, 'metal', NEGRO);
    const n = Math.max(1, Math.round((b - a) / 1.1));
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.03, Math.max(a + 0.03, a + i * (b - a) / n));
      caja(x - 0.03, x + 0.03, 0, 2.6, -1.42, -1.36, 'metal', NEGRO);
    }
  };
  panel(0.15, 4.45);
  panel(7.2, 8.8);
  // terrace side
  caja(0.13, 0.19, 0, 0.3, -1.35, 0, 'liso', 0x3b3d38);
  caja(0.14, 0.18, 0.3, 1.95, -1.35, 0, 'vidrio', 0x3c4744);
  // food poster
  pano('frente', 2.55, 3.95, 0.55, 1.85, -1.43, 'liso', 0x9fb3ba);
  pano('frente', 2.75, 3.75, 0.75, 1.35, -1.44, 'liso', 0xb98a4e);
  pano('frente', 2.9, 3.6, 0.95, 1.18, -1.45, 'liso', 0xe6d3a4);
  caja(2.55, 3.95, 0.5, 0.56, -1.44, -1.33, 'metal', NEGRO);
  caja(2.55, 3.95, 1.84, 1.9, -1.44, -1.33, 'metal', NEGRO);
  // white gate leaves
  barrotes(4.5, 5.3, 0, 2.1, -1.36, 0.13, 0xf2f2f0);
  barrotes(6.35, 7.15, 0, 2.1, -1.36, 0.13, 0xf2f2f0);

  // left side: blank wall with old pipe and stain
  pano('izq', 5.0, 5.22, 0, 4.7, 0.09, 'liso', 0x8f8365);
  caja(0.03, 0.11, 0, 4.7, 5.07, 5.15, 'liso', 0x9c8a62);
  caja(0.05, 0.11, 4.66, 4.7, 5.1, 7.9, 'metal', 0x6d6a66);
  caja(0.03, 0.11, 0, 5.95, 0.28, 0.34, 'metal', 0x77736e);

  // ================= 2. WHITE HOUSE, TWO-STOREY PART =================
  const W = 13.3;
  caja(D, W, 0, 2.95, 0, 8.0, 'liso', BLANCO);
  caja(D, W, 2.9, 5.35, 0.5, 8.0, 'liso', BLANCO);
  techo(D, W, 0, 0.5, 2.96, 'liso', 0xa7a29b);
  hastial(W, 0.5, 4.2, 8.0, 5.35, 6.42, 5.3, 'liso', BLANCO);
  franjas(D, W + 0.2, 0.05, 5.3, 4.2, 6.5, 0.16, 'ladrillo', TEJA, TEJA2);
  franjas(D, W + 0.2, 8.08, 5.36, 4.2, 6.5, 0.32, 'ladrillo', TEJA, TEJA2);
  caja(D, W + 0.2, 6.44, 6.56, 4.1, 4.3, 'ladrillo', TEJA2);
  // eaves
  caja(D, W + 0.2, 5.2, 5.29, 0.05, 0.55, 'liso', 0x5e4336);
  // upper window with grille
  ventana('frente', 9.85, 11.95, 3.75, 4.95, 0.5, {vidrio: 0x30383d, marco: 0x2b2c2e, nx: 4, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 9.85 + i * 2.1 / 12;
    caja(x - 0.012, x + 0.012, 3.8, 4.9, 0.4, 0.49, 'metal', NEGRO);
  }
  ventana('der', 2.0, 2.8, 4.45, 5.05, W, {vidrio: 0x30383d, marco: 0x4a4642});
  // chimney and water tank
  caja(9.15, 9.85, 5.6, 6.85, 2.4, 3.0, 'liso', 0xd9d6d0);
  caja(9.08, 9.92, 6.85, 6.93, 2.33, 3.07, 'liso', 0xb5b0a8);
  caja(10.9, 11.6, 5.9, 7.0, 3.2, 3.9, 'liso', 0x26282b);
  caja(11.0, 11.5, 7.0, 7.1, 3.3, 3.8, 'liso', 0x1c1d20);

  // ground floor under the maroon canopy
  ventana('frente', 9.2, 10.9, 0.9, 2.5, 0, {vidrio: 0x2e3638, marco: 0x2b2c2e, nx: 3, ny: 1});
  ventana('frente', 11.7, 13.0, 0.03, 2.5, 0, {vidrio: 0x2a3032, marco: 0x2b2c2e, nx: 2, ny: 1});
  cuad([9.0, 2.75, -1.35], [13.75, 2.75, -1.35], [13.75, 3.25, 0.5], [9.0, 3.25, 0.5], 'metal', 0x7c3a3a);
  caja(9.0, 13.75, 2.66, 2.76, -1.37, -1.31, 'metal', 0x6a2f30);
  for (let x = 9.4; x < 13.7; x += 0.4)
    cuad([x, 2.765, -1.35], [x + 0.05, 2.765, -1.35], [x + 0.05, 3.265, 0.5], [x, 3.265, 0.5], 'metal', 0x935050);
  // pavement front: low wall, menu boards, black gate
  caja(8.85, 11.5, 0, 0.75, -1.35, -1.2, 'liso', BLANCO);
  barrotes(8.9, 10.2, 0.75, 2.66, -1.28, 0.14, NEGRO);
  caja(10.25, 11.45, 0.75, 2.45, -1.33, -1.24, 'liso', 0xd9d2b4);
  pano('frente', 10.33, 11.37, 1.65, 2.37, -1.34, 'liso', 0xc9b45c);
  pano('frente', 10.33, 11.37, 0.83, 1.57, -1.34, 'liso', 0x8d9a5c);
  pano('frente', 10.5, 11.2, 1.8, 2.15, -1.35, 'liso', 0xefe6cb);
  pano('frente', 10.5, 11.2, 1.0, 1.35, -1.35, 'liso', 0xb87a45);
  for (const x of [8.9, 11.55, 13.65]) caja(x - 0.04, x + 0.04, 0, 2.7, -1.34, -1.26, 'metal', NEGRO);
  barrotes(11.6, 13.6, 0.0, 2.45, -1.3, 0.14, NEGRO);
  caja(11.6, 13.6, 1.05, 1.11, -1.33, -1.27, 'metal', NEGRO);

  // ================= 3. WHITE HOUSE, SINGLE-STOREY PART =================
  const X = 21.0;
  caja(W, X, 0, 3.15, 0.8, 8.0, 'liso', BLANCO);
  hastial(X, 0.8, 4.4, 8.0, 3.15, 4.42, 3.1, 'liso', BLANCO);
  franjas(W, 21.08, 0.5, 3.12, 4.4, 4.5, 0.16, 'ladrillo', 0xa5644c, TEJA2);
  franjas(W, 21.08, 8.08, 3.16, 4.4, 4.5, 0.32, 'ladrillo', 0xa5644c, TEJA2);
  caja(W, 21.08, 4.44, 4.56, 4.3, 4.5, 'ladrillo', TEJA2);
  caja(W, 21.08, 3.02, 3.11, 0.5, 0.85, 'liso', 0x5e4336);
  // glazed front behind the terrace
  rejilla(13.8, 20.2, 0.9, 2.55, 4, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, 0.8, {vidrio: 0x30383b, marco: 0x2b2c2e, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});

  // pale canopy
  cuad([13.75, 2.72, -1.35], [20.7, 2.72, -1.35], [20.7, 3.08, 0.8], [13.75, 3.08, 0.8], 'metal', 0xd3d6d0);
  caja(13.75, 20.7, 2.62, 2.73, -1.38, -1.31, 'metal', 0xc2c5c0);
  for (let x = 14.4; x < 20.6; x += 0.65)
    cuad([x, 2.735, -1.35], [x + 0.05, 2.735, -1.35], [x + 0.05, 3.095, 0.8], [x, 3.095, 0.8], 'metal', 0xb3b8b3);

  // low white wall with black railing
  caja(13.7, 20.0, 0, 1.1, -1.35, -1.2, 'liso', BLANCO);
  caja(13.7, 20.0, 1.1, 1.15, -1.38, -1.17, 'liso', 0xcfcdc8);
  for (const x of [15.4, 19.0]) {
    caja(x, x + 0.4, 0.4, 0.8, -1.37, -1.34, 'metal', 0x2f3134);
    caja(x + 0.06, x + 0.34, 0.46, 0.74, -1.385, -1.36, 'metal', 0x55585b);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 13.76 + i * 1.545;
    caja(x - 0.04, x + 0.04, 1.1, 2.66, -1.32, -1.24, 'metal', NEGRO);
  }
  for (const y of [1.4, 1.7, 2.0, 2.3])
    caja(13.75, 19.95, y, y + 0.035, -1.3, -1.26, 'metal', NEGRO);
  // end gate and side return
  barrotes(20.05, 21.0, 0, 2.4, -1.28, 0.13, NEGRO);
  caja(20.95, 21.05, 0, 2.4, -1.32, 0.85, 'liso', 0xd6d4cf);

  // ================= BACK (inferred) =================
  for (const c of [2.2, 6.4]) {
    ventana('fondo', c - 0.6, c + 0.6, 3.9, 5.1, 8.0, {vidrio: VID, marco: 0xe8e6e2, nx: 2});
    ventana('fondo', c - 0.6, c + 0.6, 1.0, 2.2, 8.0, {vidrio: VID, marco: 0xe8e6e2, nx: 2});
  }
  ventana('fondo', 10.4, 11.7, 3.7, 4.8, 8.0, {vidrio: VID, marco: 0x4a4642, nx: 2});
  ventana('fondo', 10.6, 11.5, 0.03, 2.1, 8.0, {vidrio: VID, marco: 0x4a4642});
  for (const c of [15.2, 18.6])
    ventana('fondo', c - 0.6, c + 0.6, 1.0, 2.1, 8.0, {vidrio: VID, marco: 0x4a4642, nx: 2});
}
