export const medidas = { ancho: 10, fondo: 14.3, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e6, W2 = 0xd3d4d7, NEG = 0x18191b, GRIS = 0x8b8d90;
  const VID = 0xa9b6b8, VOSC = 0x2c3336, MET = 0xa3a6a8;
  const Z = 4.0;   // upper floor plane, set back behind the ground-floor extension
  const F = 3.86;  // projecting frames of the upper facade

  // round sign facing the street, with thickness
  function disco(cx, cy, z0, z1, r, mat, cara, canto) {
    const n = 12, pts = [];
    for (let k = 0; k < n; k++) {
      const a = (k + 0.5) * Math.PI * 2 / n;
      pts.push([cx + r * Math.sin(a), cy + r * Math.cos(a)]);
    }
    for (let k = 0; k < n / 2 - 1; k++) {
      const a = pts[k], b = pts[k + 1], c = pts[n - 2 - k], d = pts[n - 1 - k];
      for (const z of [z0, z1]) {
        cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], mat, cara);
      }
    }
    for (let k = 0; k < n; k++) {
      const a = pts[k], b = pts[(k + 1) % n];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'metal', canto);
    }
  }

  // ---------- MAIN VOLUME ----------
  caja(0, 10, 0, 5.35, Z, 14.3, 'liso', W);
  techo(0.15, 9.85, Z + 0.15, 14.15, 5.37, 'concreto', 0x96938d);
  // parapets
  caja(0, 10, 5.35, 5.75, Z, Z + 0.18, 'liso', W);
  caja(0, 0.15, 5.35, 5.75, Z + 0.18, 14.3, 'liso', W2);
  caja(9.85, 10, 5.35, 5.75, Z + 0.18, 14.3, 'liso', W2);
  caja(5, 9.85, 5.35, 5.75, 14.15, 14.3, 'liso', W2);

  // ---------- UPPER FACADE ----------
  // left bay: stone/brick surround inside a white frame
  pano('frente', 0.3, 2.78, 3.0, 5.4, Z - 0.02, 'ladrillo', 0x8a7659);
  caja(0, 0.3, 2.75, 5.75, F, Z, 'liso', W);
  caja(0.3, 2.78, 5.38, 5.75, F, Z, 'liso', W);
  ventana('frente', 0.72, 1.28, 3.52, 5.36, Z - 0.03, {vidrio: VID, marco: 0xe2e2e0, grosor: 0.06});
  ventana('frente', 1.28, 2.74, 3.52, 5.36, Z - 0.03, {vidrio: VID, marco: 0xe2e2e0, grosor: 0.06});
  caja(0.66, 2.78, 3.44, 3.52, F, Z, 'liso', W);
  caja(0, 2.78, 2.9, 3.0, F, Z, 'liso', W2);

  // blank central bay, slightly forward and higher
  caja(2.78, 6.15, 2.75, 5.92, F - 0.04, Z + 0.18, 'liso', W);
  // box frame low on the central bay
  caja(3.1, 4.3, 4.0, 4.1, F - 0.22, F - 0.04, 'liso', W);
  caja(4.18, 4.3, 2.75, 4.0, F - 0.22, F - 0.04, 'liso', W2);

  // right bay
  caja(6.15, 10, 5.44, 5.75, F - 0.04, Z, 'liso', W);
  caja(9.15, 9.6, 2.75, 5.44, F + 0.06, Z, 'liso', W);
  caja(9.6, 10, 2.75, 5.44, F - 0.04, Z, 'liso', W);
  caja(6.15, 9.15, 2.75, 3.9, F + 0.06, Z, 'liso', W);
  caja(6.15, 9.6, 2.95, 3.06, F - 0.03, F + 0.06, 'concreto', 0xc6c4c0);
  caja(6.15, 9.2, 3.88, 3.97, F - 0.08, Z, 'liso', 0xf0f0f0);
  ventana('frente', 6.2, 8.72, 3.97, 5.4, Z - 0.03, {vidrio: VID, marco: 0xd8dadb, grosor: 0.05});
  ventana('frente', 8.72, 9.12, 3.97, 5.4, Z - 0.03, {vidrio: VID, marco: 0xd8dadb, grosor: 0.05});
  // blind slats behind the glass, read as fine lines
  for (let i = 1; i < 7; i++) {
    const y = 3.97 + i * 0.2;
    caja(6.26, 7.6, y, y + 0.012, Z - 0.05, Z - 0.02, 'liso', 0xc6cecf);
  }

  // ---------- EXTRACTION DUCT ----------
  caja(2.8, 3.1, 2.75, 7.1, F - 0.34, F - 0.04, 'liso', 0xdededf);
  {
    const a = [2.8, 3.1, F - 0.34, F - 0.04], b = [2.65, 3.25, F - 0.49, F + 0.11];
    const y0 = 7.1, y1 = 7.5;
    cuad([a[0], y0, a[2]], [a[1], y0, a[2]], [b[1], y1, b[2]], [b[0], y1, b[2]], 'metal', 0xc9cbcc);
    cuad([a[0], y0, a[3]], [a[1], y0, a[3]], [b[1], y1, b[3]], [b[0], y1, b[3]], 'metal', 0xc9cbcc);
    cuad([a[0], y0, a[2]], [a[0], y0, a[3]], [b[0], y1, b[3]], [b[0], y1, b[2]], 'metal', 0xc9cbcc);
    cuad([a[1], y0, a[2]], [a[1], y0, a[3]], [b[1], y1, b[3]], [b[1], y1, b[2]], 'metal', 0xc9cbcc);
    caja(2.65, 3.25, 7.5, 7.58, F - 0.49, F + 0.11, 'metal', MET);
    caja(2.75, 3.15, 7.58, 7.95, F - 0.39, F + 0.01, 'metal', 0x7f8384);
    caja(2.68, 3.22, 7.72, 7.8, F - 0.46, F + 0.08, 'metal', MET);
    caja(2.7, 3.2, 7.95, 8.15, F - 0.44, F + 0.06, 'metal', MET);
  }

  // ---------- ROOF ----------
  // security wire on the parapet
  baranda('frente', 0.05, 2.75, 5.75, Z + 0.09, {alto: 0.4, color: GRIS, cada: 0.3});
  baranda('frente', 3.2, 6.1, 5.92, Z + 0.09, {alto: 0.35, color: GRIS, cada: 0.3});
  baranda('frente', 6.2, 9.95, 5.75, Z + 0.09, {alto: 0.4, color: GRIS, cada: 0.3});
  // satellite dish
  caja(6.0, 6.07, 5.9, 6.6, Z + 0.02, Z + 0.09, 'metal', 0x3f5b70);
  cuad([5.75, 6.55, 3.85], [6.32, 6.55, 3.85], [6.32, 6.75, 4.3], [5.75, 6.75, 4.3], 'metal', 0x6d8799);
  caja(6.0, 6.07, 6.5, 6.66, Z + 0.02, Z + 0.09, 'metal', 0x3f5b70);
  // rear raised volume with a low pitched roof
  caja(0, 5, 5.35, 7.0, 8.5, 14.3, 'liso', 0xdcd6c6);
  cuad([0, 7.0, 8.5], [5, 7.0, 8.5], [5, 7.55, 11.4], [0, 7.55, 11.4], 'metal', 0x9a8f7c);
  cuad([0, 7.0, 14.3], [5, 7.0, 14.3], [5, 7.55, 11.4], [0, 7.55, 11.4], 'metal', 0x9a8f7c);
  for (const x of [0, 5]) {
    cuad([x, 7.0, 8.5], [x, 7.0, 11.4], [x, 7.55, 11.4], [x, 7.27, 9.95], 'liso', 0xdcd6c6);
    cuad([x, 7.0, 14.3], [x, 7.0, 11.4], [x, 7.55, 11.4], [x, 7.27, 12.85], 'liso', 0xdcd6c6);
  }
  ventana('frente', 0.8, 2.2, 5.9, 6.75, 8.5, {vidrio: VOSC, marco: 0xd8d8d6, nx: 2});
  caja(3.2, 4.0, 5.37, 6.95, 8.44, 8.5, 'metal', 0x5b5d5f);
  // terrace shelter
  for (const x of [5.3, 7.9]) for (const z of [8.7, 11.2]) {
    caja(x, x + 0.08, 5.35, 7.25, z, z + 0.08, 'metal', 0x4a3a30);
  }
  caja(5.1, 8.2, 7.25, 7.33, 8.5, 11.5, 'metal', 0x6a4c3a);
  // water tank
  caja(5.4, 6.4, 5.35, 6.0, 12.2, 13.2, 'concreto', 0xb5b1a9);
  caja(5.5, 6.3, 6.0, 6.9, 12.3, 13.1, 'liso', 0x222426);
  caja(5.65, 6.15, 6.9, 7.0, 12.45, 12.95, 'liso', 0x222426);

  // ---------- GLAZED SHOP EXTENSION ----------
  caja(2.65, 10, 0, 2.7, 0.06, Z, 'liso', NEG);
  caja(2.6, 10, 2.7, 2.82, -0.08, Z, 'metal', 0x2a2b2d);
  techo(2.65, 10, 0, F - 0.05, 2.83, 'metal', 0x55585a);
  caja(2.65, 10, 0, 0.1, 0, 0.06, 'metal', NEG);
  caja(2.65, 10, 2.56, 2.7, 0, 0.06, 'metal', NEG);
  caja(2.65, 2.98, 0, 2.7, -0.02, 0.06, 'metal', NEG);
  // beige blind bay
  pano('frente', 2.98, 4.22, 0.1, 2.56, 0.04, 'vidrio', 0xb79c7c);
  // clear glazing
  pano('frente', 4.3, 5.48, 0.1, 2.56, 0.04, 'vidrio', 0x4a5254);
  pano('frente', 6.6, 10, 0.1, 2.56, 0.04, 'vidrio', 0x4a5254);
  for (const x of [4.22, 5.26, 7.72, 8.84, 9.92]) {
    caja(x, x + 0.08, 0.1, 2.56, 0, 0.06, 'metal', NEG);
  }
  // door
  caja(5.48, 5.58, 0, 2.7, -0.04, 0.06, 'metal', NEG);
  caja(6.5, 6.6, 0, 2.7, -0.04, 0.06, 'metal', NEG);
  ventana('frente', 5.58, 6.5, 0.05, 2.5, 0.05, {vidrio: 0x3d474b, marco: NEG, grosor: 0.08});
  caja(6.43, 6.47, 0.85, 1.2, -0.06, 0.02, 'metal', 0xc4c6c7);
  aviso('frente', 5.72, 6.32, 0.16, 0.38, 0.02, 'DB', {fondo: 0x2b3032, tinta: 0xd4d4cf});
  aviso('frente', 6.1, 6.34, 1.52, 1.7, 0.02, 'ABIERTO', {fondo: 0x1b1c1e, tinta: 0xf0f0f0});
  // side text and poster
  aviso('frente', 6.75, 7.65, 1.3, 2.1, 0.02, 'HUEVOS DEL NORTE', {fondo: 0xd9ad2c, tinta: 0x3a2412});
  // left side of the shop, facing the passage
  pano('izq', 0.2, 2.2, 0.1, 2.5, 2.64, 'vidrio', 0x3b4244);

  // gold round sign
  disco(2.85, 2.95, -0.36, -0.24, 0.27, 'liso', 0xb39a55, 0xd8d6cc);
  disco(2.85, 2.95, -0.38, -0.36, 0.2, 'liso', 0xd2bd77, 0x5a4a22);
  caja(2.83, 2.87, 2.82, 3.08, -0.4, -0.38, 'liso', 0x2d2615);
  caja(2.83, 2.87, 2.72, 2.8, -0.3, 0.06, 'metal', NEG);

  // ---------- LEFT TERRACE: AWNING, FENCE AND GATE ----------
  caja(0, 2.65, 0, 0.08, 0, Z, 'concreto', 0x9b6a58);
  inclinado(0, 2.65, 2.5, -0.3, 3.05, F, 'liso', 0xd9dadb);
  cuad([0, 2.38, -0.3], [2.65, 2.38, -0.3], [2.65, 2.5, -0.3], [0, 2.5, -0.3], 'liso', 0xe8e8e8);
  cuad([0, 2.38, -0.3], [0, 2.5, -0.3], [0, 3.05, F], [0, 2.93, F], 'liso', 0xd0d1d2);
  caja(0, 2.65, 2.42, 2.5, 0, 0.07, 'metal', NEG);
  for (const x of [0, 1.58, 2.58]) caja(x, x + 0.07, 0, 2.5, 0, 0.07, 'metal', NEG);
  caja(0, 0.07, 0, 2.95, Z - 0.1, Z, 'metal', NEG);
  // terrace fence
  caja(0.07, 1.58, 0.1, 0.16, 0.01, 0.06, 'metal', NEG);
  caja(0.07, 1.58, 0.95, 1.01, 0.01, 0.06, 'metal', NEG);
  for (let i = 1; i < 11; i++) {
    const x = 0.07 + i * 0.137;
    caja(x - 0.012, x + 0.012, 0.08, 2.44, 0.02, 0.05, 'metal', NEG);
  }
  // gate
  caja(1.65, 2.58, 0.12, 0.18, 0.0, 0.05, 'metal', NEG);
  caja(1.65, 2.58, 2.2, 2.26, 0.0, 0.05, 'metal', NEG);
  for (let i = 1; i < 8; i++) {
    const x = 1.65 + i * 0.116;
    caja(x - 0.017, x + 0.017, 0.08, 2.44, 0.01, 0.05, 'metal', NEG);
  }
  caja(1.72, 1.98, 1.1, 1.38, -0.03, 0.05, 'metal', 0x222325);
  // recessed ground-floor wall
  ventana('frente', 0.2, 1.5, 0.7, 2.3, Z, {vidrio: VOSC, marco: NEG, nx: 2});
  ventana('frente', 1.7, 2.5, 0.08, 2.3, Z, {vidrio: VOSC, marco: NEG});
  // Peruvian flag on the edge of the awning
  const by0 = 1.8, by1 = 2.42;
  pano('frente', 0.1, 0.38, by0, by1, -0.29, 'liso', 0xc4262e);
  pano('frente', 0.38, 0.66, by0, by1, -0.29, 'liso', 0xeeeeee);
  pano('frente', 0.66, 0.94, by0, by1, -0.29, 'liso', 0xc4262e);
  // restaurant's round red sign
  disco(1.25, 2.55, -0.38, -0.3, 0.24, 'liso', 0xa32a30, 0xd8d0c8);

  // ---------- BACK ----------
  rejilla(0.5, 9.5, 3.7, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 14.3, {vidrio: VID, marco: 0xd8dadb, nx: 2});
  });
  ventana('fondo', 0.8, 3.0, 0.9, 2.3, 14.3, {vidrio: VID, marco: 0xd8dadb, nx: 3});
  ventana('fondo', 6.4, 9.0, 0.9, 2.3, 14.3, {vidrio: VID, marco: 0xd8dadb, nx: 3});
  caja(4.4, 5.4, 0, 2.2, 14.25, 14.3, 'metal', 0x5b5d5f);
  pano('fondo', 4.4, 5.4, 0, 2.2, 14.3, 'metal', 0x5b5d5f);
  ventana('fondo', 1.5, 3.5, 5.8, 6.7, 14.24, {vidrio: VID, marco: 0xd8dadb, nx: 2});
}
