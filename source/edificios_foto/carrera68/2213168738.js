export const medidas = { ancho: 19.9, fondo: 14.9, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x35363a, NEGRO2 = 0x26272a, GRIS = 0xa3a4a5, GRISB = 0x86857f;
  const ROJO = 0xcf2329, AMAR = 0xf0ac1e, TEJA = 0x9a5a45, AZULT = 0x7488a6;
  const VID = 0x3a444c, BLANCO = 0xd9dad8;

  // ================= LEFT DARK VOLUME (x 0..6) =================
  const PF = 0.4;
  caja(0, 6, 3.0, 6.5, PF, 14.9, 'liso', NEGRO);
  caja(0, 3.8, 0, 3.0, PF, 14.9, 'liso', NEGRO2);
  caja(3.8, 6, 0, 3.0, 1.7, 14.9, 'liso', NEGRO);
  // parapet
  caja(0, 6, 6.5, 6.8, PF, 0.6, 'liso', NEGRO);
  caja(0, 6, 6.5, 6.8, 14.7, 14.9, 'liso', NEGRO);
  caja(0, 0.2, 6.5, 6.8, 0.6, 14.7, 'liso', NEGRO);
  caja(5.8, 6, 6.5, 6.8, 0.6, 14.7, 'liso', NEGRO);
  techo(0.2, 5.8, 0.6, 14.7, 6.52, 'concreto', 0x77777a);
  // ledge between floors and shallow facade joints
  caja(0, 3.8, 2.95, 3.12, 0.31, PF, 'liso', 0x1e1f21);
  caja(0, 6, 3.72, 3.78, 0.36, PF, 'liso', 0x222326);
  pano('frente', 0, 6, 5.93, 5.96, PF - 0.01, 'liso', 0x242528);
  // upper windows
  pano('frente', 0, 0.6, 4.3, 5.4, PF - 0.015, 'liso', 0xb9b9b5);
  ventana('frente', 1.0, 1.55, 4.3, 5.4, PF, {vidrio: VID, marco: 0x1c1d1f, ny: 2});
  ventana('frente', 2.5, 3.05, 4.3, 5.4, PF, {vidrio: VID, marco: 0x1c1d1f, ny: 2});
  ventana('frente', 5.25, 5.82, 3.95, 5.5, PF, {vidrio: VID, marco: 0x1c1d1f, ny: 2});
  // blue double door
  caja(0.6, 2.45, 0, 2.85, 0.34, PF, 'liso', 0x4d78b8);
  for (let i = 0; i < 4; i++) {
    const a = 0.72 + i * 0.42;
    pano('frente', a, a + 0.34, 0.2, 1.15, 0.33, 'liso', 0x7fa8e0);
    pano('frente', a, a + 0.34, 1.3, 2.3, 0.33, 'liso', 0x7fa8e0);
    pano('frente', a, a + 0.34, 2.45, 2.72, 0.33, 'vidrio', 0x34485f);
  }
  pano('frente', 1.51, 1.54, 0.05, 2.35, 0.325, 'liso', 0x2f5590);
  // end of the neighbouring shop window
  ventana('frente', 0.05, 0.48, 0.8, 2.6, PF, {vidrio: 0x20272b, marco: 0x18191a});
  // pilaster and small blue sign
  caja(3.5, 3.8, 0, 3.0, 0.32, PF, 'liso', NEGRO2);
  caja(3.52, 3.78, 2.35, 2.8, 0.26, 0.32, 'liso', 0x2f62b5);
  // recessed entrance
  ventana('frente', 4.1, 5.0, 0.05, 2.5, 1.7, {vidrio: 0x2b3338, marco: 0x17181a, nx: 2, ny: 3});
  pano('frente', 5.2, 5.75, 1.3, 2.4, 1.68, 'vidrio', VID);
  // blue water tanks on the roof
  for (const [cx, cz] of [[3.9, 4.6], [5.1, 4.8]]) {
    const N = 10, rb = 0.42, rt = 0.54, y0 = 6.5, y1 = 7.85;
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + rb * ca, y0, cz + rb * sa], [cx + rb * cb, y0, cz + rb * sb],
           [cx + rt * cb, y1, cz + rt * sb], [cx + rt * ca, y1, cz + rt * sa], 'liso', 0x2360b0);
      cuad([cx + rt * ca, y1, cz + rt * sa], [cx + rt * cb, y1, cz + rt * sb],
           [cx + 0.12 * cb, y1 + 0.13, cz + 0.12 * sb], [cx + 0.12 * ca, y1 + 0.13, cz + 0.12 * sa], 'liso', 0x1d4f94);
    }
    techo(cx - 0.13, cx + 0.13, cz - 0.13, cz + 0.13, y1 + 0.13, 'liso', 0x1d4f94);
  }
  // rear windows of the dark volume
  for (const y of [1.1, 4.2]) {
    ventana('fondo', 0.9, 2.3, y, y + 1.2, 14.84, {vidrio: VID, marco: 0x1c1d1f, nx: 2, saliente: 0.04});
    ventana('fondo', 3.6, 5.0, y, y + 1.2, 14.84, {vidrio: VID, marco: 0x1c1d1f, nx: 2, saliente: 0.04});
  }

  // ================= OXXO VOLUME (x 6..19.6), slightly oblique front =================
  const XL = 6.1, XR = 19.6, XS = 14.6, ZB = 14.8;
  const YL = 6.6, YP = 8.5, YS = 6.9, YR = 6.05;
  const zw = x => 2.0 - 0.0362 * (x - 6.1);
  // rectangle on the oblique facade, d metres in front of it
  const q = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, zw(x0) - d], [x1, y0, zw(x1) - d], [x1, y1, zw(x1) - d], [x0, y1, zw(x0) - d], m, c);
  // box following the oblique facade, projecting from d0 to d1
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    q(x0, x1, y0, y1, d1, m, c);
    for (const y of [y0, y1])
      cuad([x0, y, zw(x0) - d0], [x1, y, zw(x1) - d0], [x1, y, zw(x1) - d1], [x0, y, zw(x0) - d1], m, c);
    for (const x of [x0, x1])
      cuad([x, y0, zw(x) - d0], [x, y0, zw(x) - d1], [x, y1, zw(x) - d1], [x, y1, zw(x) - d0], m, c);
  };
  const vent = (x0, x1, y0, y1, nx, ny, marco, vidrio) => {
    const g = 0.07;
    q(x0, x1, y0, y1, 0.02, 'vidrio', vidrio);
    ob(x0, x1, y0, y0 + g, 0, 0.07, 'metal', marco);
    ob(x0, x1, y1 - g, y1, 0, 0.07, 'metal', marco);
    ob(x0, x0 + g, y0, y1, 0, 0.07, 'metal', marco);
    ob(x1 - g, x1, y0, y1, 0, 0.07, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      q(x - 0.025, x + 0.025, y0, y1, 0.05, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(x0, x1, y - 0.025, y + 0.025, 0.05, 'metal', marco);
    }
  };

  // solid core
  caja(6.0, XR, 0, 6.0, 2.45, ZB, 'liso', GRIS);
  // return walls closing the oblique front
  cuad([XR, 0, zw(XR)], [XR, 0, 2.45], [XR, 6.05, 2.45], [XR, 6.05, zw(XR)], 'liso', GRIS);
  cuad([XL, 0, zw(XL)], [XL, 0, 2.45], [XL, 6.6, 2.45], [XL, 6.6, zw(XL)], 'liso', GRIS);
  // ground floor front, with a recessed entrance
  const D0 = 12.4, D1 = 15.0;
  q(XL, 8.2, 0, 3.15, 0, 'liso', AMAR);
  q(8.2, D0, 0, 3.15, 0, 'liso', GRISB);
  q(D1, XR, 0, 3.15, 0, 'liso', GRISB);
  q(D0, D1, 2.6, 3.15, 0, 'liso', GRISB);
  for (const x of [D0, D1])
    cuad([x, 0, zw(x)], [x, 0, 2.45], [x, 2.6, 2.45], [x, 2.6, zw(x)], 'liso', 0x6d6c68);
  cuad([D0, 2.6, zw(D0)], [D1, 2.6, zw(D1)], [D1, 2.6, 2.45], [D0, 2.6, 2.45], 'liso', 0x6d6c68);
  // upper front: two unequal gable halves
  cuad([XL, 3.15, zw(XL)], [XS, 3.15, zw(XS)], [XS, YP, zw(XS)], [XL, YL, zw(XL)], 'liso', GRIS);
  cuad([XS, 3.15, zw(XS)], [XR, 3.15, zw(XR)], [XR, YR, zw(XR)], [XS, YS, zw(XS)], 'liso', GRIS);
  // back gable
  cuad([6.0, 5.95, ZB], [XS, 5.95, ZB], [XS, YP, ZB], [6.0, YL, ZB], 'liso', GRIS);
  cuad([XS, 5.95, ZB], [XR, 5.95, ZB], [XR, YR, ZB], [XS, YS, ZB], 'liso', GRIS);
  // left side strip and high step wall
  cuad([6.0, 5.95, 2.45], [6.0, 5.95, ZB], [6.0, YL, ZB], [6.0, YL, 2.45], 'liso', GRIS);
  cuad([XS, 6.0, zw(XS)], [XS, 6.0, ZB], [XS, YP, ZB], [XS, YP, zw(XS)], 'liso', GRIS);
  cuad([XR, 5.95, 2.4], [XR, 5.95, ZB], [XR, YR, ZB], [XR, YR, 2.4], 'liso', GRIS);

  // roofs: tilted slabs with tiled edges
  const faldon = (x0, y0, x1, y1, col) => {
    const t = 0.16, f0 = zw(x0) - 0.17, f1 = zw(x1) - 0.17, b = 14.9;
    cuad([x0, y0 + t, f0], [x1, y1 + t, f1], [x1, y1 + t, b], [x0, y0 + t, b], 'liso', col);
    cuad([x0, y0, f0], [x1, y1, f1], [x1, y1, b], [x0, y0, b], 'liso', 0x8d8a85);
    cuad([x0, y0, f0], [x1, y1, f1], [x1, y1 + t, f1], [x0, y0 + t, f0], 'liso', TEJA);
    cuad([x0, y0, b], [x1, y1, b], [x1, y1 + t, b], [x0, y0 + t, b], 'liso', TEJA);
    cuad([x0, y0, f0], [x0, y0, b], [x0, y0 + t, b], [x0, y0 + t, f0], 'liso', TEJA);
    cuad([x1, y1, f1], [x1, y1, b], [x1, y1 + t, b], [x1, y1 + t, f1], 'liso', TEJA);
    // tile ribs running down the slope
    for (let z = 2.4; z < 14.7; z += 0.6)
      cuad([x0, y0 + t + 0.015, z], [x1, y1 + t + 0.015, z], [x1, y1 + t + 0.015, z + 0.1], [x0, y0 + t + 0.015, z + 0.1], 'liso', col === TEJA ? 0x7f4938 : 0x5f7391);
  };
  faldon(XL, YL, XS + 0.12, YP + 0.02, TEJA);
  faldon(XS, YS, 19.88, YR - 0.02, AZULT);
  // clerestory along the step, facing right
  ventana('der', 2.3, 10.2, 7.3, 8.3, XS, {vidrio: 0x56646c, marco: 0x6c7072, nx: 7});

  // red band around the corner
  ob(XL, XR, 3.12, 3.92, 0, 0.1, 'liso', ROJO);
  caja(XR, 19.75, 3.12, 3.92, zw(XR) - 0.1, 12.6, 'liso', ROJO);
  ob(XL, XR, 3.05, 3.12, 0, 0.08, 'liso', 0x8d1a1e);
  // front OXXO sign
  caja(12.95, 15.05, 3.14, 3.9, 1.575, 1.76, 'liso', 0xe9b13a);
  aviso('frente', 13.02, 14.98, 3.2, 3.84, 1.56, 'OXXO', {fondo: 0xd3222a, tinta: 0xffffff});
  // side OXXO sign
  caja(19.75, 19.8, 3.14, 3.9, 6.0, 8.1, 'liso', 0xe9b13a);
  aviso('der', 6.07, 8.03, 3.2, 3.84, 19.815, 'OXXO', {fondo: 0xd3222a, tinta: 0xffffff});

  // ground floor openings on the front
  vent(8.45, 11.4, 1.0, 2.4, 4, 3, BLANCO, 0x46525a);
  vent(16.2, 19.1, 1.0, 2.4, 4, 3, BLANCO, 0x46525a);
  ob(8.35, 11.5, 2.6, 2.95, 0, 0.12, 'metal', 0x9b9a96);
  ob(16.1, 19.2, 2.6, 2.95, 0, 0.12, 'metal', 0x9b9a96);
  ob(12.3, 15.1, 2.65, 2.95, 0, 0.12, 'metal', 0x9b9a96);
  ob(8.4, 11.45, 0.92, 1.0, 0, 0.1, 'concreto', 0x99978f);
  ob(16.15, 19.15, 0.92, 1.0, 0, 0.1, 'concreto', 0x99978f);
  // glazed entrance in the recess
  ventana('frente', D0 + 0.05, D1 - 0.05, 0.03, 2.55, 2.45, {vidrio: 0x2e373c, marco: 0x4a4c4e, nx: 4});
  pano('frente', 13.0, 14.4, 2.1, 2.3, 2.37, 'liso', ROJO);
  // panels on the yellow wall and poster beside the door
  ob(6.55, 7.65, 0.1, 2.35, 0, 0.04, 'liso', 0xd9931a);
  q(6.75, 7.45, 1.35, 2.1, 0.05, 'liso', 0xe8dcc0);
  ob(11.65, 12.2, 0.5, 2.2, 0, 0.04, 'liso', 0x9fc4e4);
  q(11.72, 12.13, 1.45, 2.05, 0.05, 'liso', 0xc83a78);

  // upper windows on the front
  vent(8.3, 10.7, 4.3, 5.55, 3, 1, 0x4a4d50, 0x4a565e);
  vent(14.95, 19.0, 4.25, 5.6, 3, 1, 0x3c3e40, 0x3f4a50);
  for (let i = 0; i < 7; i++) {
    const y = 4.39 + i * 0.165;
    ob(15.02, 18.93, y, y + 0.07, 0.02, 0.09, 'metal', 0xc9cac8);
  }

  // ================= RIGHT SIDE =================
  pano('der', 2.45, 12.6, 0, 3.1, XR + 0.01, 'liso', GRISB);
  caja(XR, XR + 0.07, 2.65, 3.12, 2.6, 12.6, 'liso', AMAR);
  for (const z of [4.0, 6.3, 8.6, 10.9])
    caja(XR, XR + 0.09, 0, 2.65, z, z + 0.45, 'liso', AMAR);
  for (const z of [4.55, 6.85, 9.15])
    ventana('der', z, z + 1.65, 0.9, 2.5, XR + 0.01, {vidrio: 0x46525a, marco: BLANCO, nx: 2, ny: 2});
  ventana('der', 2.3, 5.4, 4.25, 5.6, XR, {vidrio: VID, marco: 0x55585a, nx: 3});
  ventana('der', 7.3, 9.4, 4.25, 5.6, XR, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('der', 11.2, 13.3, 4.25, 5.6, XR, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('der', 13.0, 14.0, 0.03, 2.3, XR, {vidrio: 0x2e373c, marco: 0x4a4c4e});

  // ================= BACK (inferred) =================
  rejilla(6.8, 18.8, 4.2, 5.5, 4, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.8, c + 0.8, y0, y1, ZB, {vidrio: VID, marco: 0x55585a, nx: 2, saliente: 0.05});
  });
  ventana('fondo', 8.0, 9.6, 1.1, 2.3, ZB, {vidrio: VID, marco: 0x55585a, nx: 2, saliente: 0.05});
  pano('fondo', 14.0, 15.1, 0, 2.2, ZB + 0.02, 'metal', 0x5b5e60);
}
