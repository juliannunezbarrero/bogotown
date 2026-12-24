export const medidas = { ancho: 13.0, fondo: 20.3, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xf0f0ee, BL2 = 0xe4e4e2, GRIS = 0xcfcdc9, LADB = 0xe9e8e4;
  const MAD = 0x8a4522, MAD2 = 0xa65f32, MADO = 0x55290f, NEG = 0x222222;
  const TEJ = [0xa8583c, 0x96492f, 0xb56a4a, 0x8a4430];
  const TB = 0x6e3424;
  const E = 0.284; // roof slope
  const yT = (z) => 5.72 + (z + 0.4) * E; // main roof height at depth z

  // Clay tile slope: dark base plus ridged rolls in overlapping courses
  function tejas(x0, x1, y0, z0, y1, z1, filas, paso, h) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TB);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const d = (x1 - x0) / n;
    for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * d, b = a + d, m = (a + b) / 2;
        const c = TEJ[(i * 7 + j * 5 + ((i * j) % 3)) % 4];
        cuad([a, ya + 0.02, za], [m, ya + h + 0.03, za], [m, yb + h, zb], [a, yb + 0.005, zb], 'liso', c);
        cuad([m, ya + h + 0.03, za], [b, ya + 0.02, za], [b, yb + 0.005, zb], [m, yb + h, zb], 'liso', c);
      }
    }
  }
  function gablete(x, za, ya, zb, yb, base, color) {
    cuad([x, base, za], [x, ya, za], [x, yb, zb], [x, base, zb], 'liso', color);
  }

  // ---------- MASSING ----------
  // Left volume: recessed ground floor, projecting upper floor
  caja(0, 7.4, 0, 2.7, 1.2, 16.8, 'liso', BL);
  caja(0, 7.4, 2.7, 5.4, 0, 16.8, 'liso', BL);
  cuad([0, 2.69, 0], [7.4, 2.69, 0], [7.4, 2.69, 1.25], [0, 2.69, 1.25], 'liso', BL2);
  // Right volume, set back
  caja(7.4, 12.9, 0, 4.7, 1.9, 16.8, 'liso', BL);
  // Taller rear part above the right volume
  caja(7.4, 12.9, 4.7, 5.4, 6.5, 16.8, 'liso', BL);
  pano('frente', 7.4, 12.9, 5.4, yT(6.5) - 0.02, 6.5, 'liso', BL);
  // Rear wing
  caja(0, 4.5, 0, 4.7, 16.8, 20.1, 'liso', BL2);

  // ---------- LEFT ROOF AND MAIN RIDGE ----------
  const zr = 9, yr = yT(9);
  caja(0, 7.4, 5.3, 5.74, -0.5, 0.35, 'liso', 0xf6f6f4);
  cuad([0, 5.29, -0.5], [7.4, 5.29, -0.5], [7.4, 5.29, 0.02], [0, 5.29, 0.02], 'liso', GRIS);
  tejas(0, 7.4, 5.74, -0.4, yr, zr, 10, 0.27, 0.07);
  tejas(7.4, 12.9, yT(6.2), 6.2, yr, zr, 3, 0.27, 0.07);
  cuad([7.4, yT(6.2) - 0.02, 6.2], [12.9, yT(6.2) - 0.02, 6.2], [12.9, yT(6.2) - 0.02, 6.5], [7.4, yT(6.2) - 0.02, 6.5], 'liso', TB);
  tejas(0, 12.9, 5.4, 16.8, yr, zr, 2, 0.4, 0.07);
  caja(0, 12.9, yr - 0.06, yr + 0.12, zr - 0.12, zr + 0.12, 'liso', TEJ[1]);
  // Gables
  gablete(0.005, 0, yT(0), zr, yr, 5.3, BL);
  gablete(0.005, zr, yr, 16.8, 5.41, 5.3, BL);
  gablete(7.4, 0, yT(0), 6.5, yT(6.5), 5.3, BL2);
  gablete(12.895, 6.5, yT(6.5), zr, yr, 5.3, BL);
  gablete(12.895, zr, yr, 16.8, 5.41, 5.3, BL);
  // Tiled rake edge along the visible side wall
  cuad([7.42, 5.62, -0.4], [7.42, 5.82, -0.4], [7.42, yT(6.5) + 0.09, 6.5], [7.42, yT(6.5) - 0.12, 6.5], 'liso', TEJ[1]);

  // ---------- CLERESTORY ON THE ROOF ----------
  caja(2.2, 6.2, 7.0, 8.6, 5.5, 9, 'liso', BL);
  gablete(2.2, 5.5, 8.62, 9, 9.1, 8.55, BL);
  gablete(6.2, 5.5, 8.62, 9, 9.1, 8.55, BL);
  pano('fondo', 2.2, 6.2, 8.55, 9.1, 9, 'liso', BL);
  tejas(2.05, 6.35, 8.6, 5.2, 9.14, 9.05, 4, 0.27, 0.07);
  caja(2.05, 6.35, 8.5, 8.6, 5.2, 5.55, 'liso', TB);
  ventana('frente', 2.8, 3.8, 7.75, 8.3, 5.5, {vidrio: 0x6f7a7c, marco: 0xdddddd, nx: 2});
  ventana('frente', 4.5, 5.6, 7.75, 8.3, 5.5, {vidrio: 0x6f7a7c, marco: 0xdddddd, nx: 2});

  // ---------- RIGHT LOWER ROOF ----------
  caja(7.4, 12.9, 4.42, 4.9, 1.35, 2.1, 'liso', 0xf6f6f4);
  cuad([7.4, 4.41, 1.35], [12.9, 4.41, 1.35], [12.9, 4.41, 1.92], [7.4, 4.41, 1.92], 'liso', GRIS);
  const yB = 4.92 + 5.1 * E;
  tejas(7.4, 12.9, 4.92, 1.4, yB, 6.5, 6, 0.27, 0.07);
  gablete(12.895, 1.9, 4.92 + 0.5 * E, 6.5, yB, 4.65, BL);
  // White flashing where the roof meets the side wall
  cuad([7.43, 4.92, 1.4], [7.43, 5.1, 1.4], [7.43, yB + 0.18, 6.5], [7.43, yB, 6.5], 'liso', 0xf6f6f4);

  // ---------- LEFT UPPER FLOOR ----------
  function ventanaTriple(a0, a1, y0, y1, p, l, vid) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: 0xf4f4f4, grosor: 0.07});
    caja(a0 + l - 0.03, a0 + l + 0.03, y0, y1, p - 0.05, p + 0.02, 'liso', 0xf4f4f4);
    caja(a1 - l - 0.03, a1 - l + 0.03, y0, y1, p - 0.05, p + 0.02, 'liso', 0xf4f4f4);
  }
  ventanaTriple(0.55, 2.6, 3.95, 5.05, 0, 0.42, 0x8d9a94);
  ventanaTriple(3.95, 6.25, 3.95, 5.05, 0, 0.42, 0x74654c);
  caja(0.45, 2.7, 3.85, 3.94, -0.1, 0.05, 'liso', 0xf6f6f4);
  caja(3.85, 6.35, 3.85, 3.94, -0.1, 0.05, 'liso', 0xf6f6f4);
  // Tall narrow window on the side return
  ventana('der', 0.6, 1.1, 3.7, 5.1, 7.4, {vidrio: 0x4a5250, marco: 0xe2e2e2});

  // ---------- LEFT GROUND FLOOR ----------
  caja(0, 1.3, 0, 2.69, 1.12, 1.25, 'ladrillo', LADB);
  caja(3.6, 4.15, 0, 2.69, 1.08, 1.25, 'ladrillo', LADB);
  caja(7.08, 7.4, 0, 2.69, 1.0, 1.95, 'ladrillo', LADB);
  caja(1.3, 3.6, 0, 0.42, 1.12, 1.25, 'liso', BL);
  caja(1.25, 3.65, 0.42, 0.5, 1.03, 1.25, 'liso', 0xf6f6f4);
  ventanaTriple(1.35, 3.55, 0.5, 2.6, 1.2, 0.4, 0x6e5a40);
  // Window grille
  for (let i = 1; i < 14; i++) {
    const x = 1.35 + i * 2.2 / 14;
    caja(x - 0.01, x + 0.01, 0.5, 2.6, 1.11, 1.13, 'metal', 0xd8d5cc);
  }
  // Doorstep
  caja(3.6, 7.4, 0, 0.14, 0.35, 1.22, 'concreto', 0xc9b98f);
  // Timber entrance
  pano('frente', 4.15, 7.08, 0.14, 2.62, 1.17, 'liso', MAD);
  caja(4.15, 7.08, 2.5, 2.66, 1.08, 1.2, 'liso', MADO);
  const postes = [4.15, 4.68, 5.42, 6.16, 7.0];
  for (let i = 0; i < postes.length; i++) {
    caja(postes[i], postes[i] + 0.08, 0.14, 2.5, 1.08, 1.2, 'liso', MADO);
  }
  function hojaVidrio(a0, a1, y0) {
    pano('frente', a0, a1, y0, 2.38, 1.14, 'vidrio', 0x3b3a36);
    const n = 5, h = (2.38 - y0) / n, m = (a0 + a1) / 2;
    for (let j = 0; j < n; j++) {
      const y = y0 + j * h, w = 0.012, zz = 1.12;
      // Diamond-pattern ironwork
      cuad([m - w, y, zz], [m + w, y, zz], [a0 + 2 * w, y + h / 2, zz], [a0, y + h / 2, zz], 'metal', NEG);
      cuad([m - w, y, zz], [m + w, y, zz], [a1, y + h / 2, zz], [a1 - 2 * w, y + h / 2, zz], 'metal', NEG);
      cuad([a0, y + h / 2, zz], [a0 + 2 * w, y + h / 2, zz], [m + w, y + h, zz], [m - w, y + h, zz], 'metal', NEG);
      cuad([a1 - 2 * w, y + h / 2, zz], [a1, y + h / 2, zz], [m + w, y + h, zz], [m - w, y + h, zz], 'metal', NEG);
    }
  }
  hojaVidrio(4.29, 4.62, 0.3);
  hojaVidrio(4.9, 5.28, 0.72);
  hojaVidrio(5.64, 6.02, 0.72);
  pano('frente', 4.9, 5.28, 0.28, 0.6, 1.14, 'liso', MAD2);
  pano('frente', 5.64, 6.02, 0.28, 0.6, 1.14, 'liso', MAD2);
  caja(5.33, 5.37, 1.05, 1.35, 1.06, 1.18, 'metal', 0xb59a56);
  rejilla(6.27, 6.98, 0.25, 2.42, 2, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.14, 'liso', MAD2);
  }, {margenX: 0.04, margenY: 0.05});

  // ---------- RIGHT UPPER FLOOR ----------
  ventanaTriple(7.95, 12.55, 2.95, 4.36, 1.9, 0.42, 0x94713c);
  caja(7.85, 12.65, 2.84, 2.95, 1.8, 1.95, 'liso', 0xf6f6f4);

  // ---------- TILED CANOPY OVER THE GARAGE ----------
  tejas(7.42, 12.88, 2.27, 1.36, 2.68, 1.9, 1, 0.29, 0.09);
  cuad([7.42, 2.25, 1.36], [12.88, 2.25, 1.36], [12.88, 2.25, 1.92], [7.42, 2.25, 1.92], 'liso', BL2);
  cuad([12.88, 2.25, 1.36], [12.88, 2.29, 1.36], [12.88, 2.68, 1.9], [12.88, 2.25, 1.9], 'liso', TEJ[0]);
  cuad([7.42, 2.25, 1.36], [7.42, 2.29, 1.36], [7.42, 2.68, 1.9], [7.42, 2.25, 1.9], 'liso', TEJ[0]);

  // ---------- GARAGE ----------
  pano('frente', 7.6, 12.6, 0, 1.98, 1.87, 'liso', MAD);
  caja(7.55, 12.65, 1.95, 2.04, 1.8, 1.92, 'liso', MADO);
  // Louvred vents
  rejilla(7.65, 12.55, 1.52, 1.94, 10, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.85, 'liso', MADO);
    for (let k = 0; k < 4; k++) {
      const y = y0 + (k + 0.3) * (y1 - y0) / 4;
      pano('frente', a0 + 0.03, a1 - 0.03, y, y + 0.04, 1.835, 'liso', MAD2);
    }
  }, {margenX: 0.05, margenY: 0.04});
  // Glazed strip
  rejilla(7.65, 12.55, 1.02, 1.5, 10, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.85, 'vidrio', 0xa3aaa6);
  }, {margenX: 0.04, margenY: 0.03});
  // Lower timber panels
  rejilla(7.65, 12.55, 0.06, 1.0, 10, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.85, 'liso', (i + j) % 2 ? 0xb0703f : 0xa8653a);
  }, {margenX: 0.04, margenY: 0.04});
  for (let i = 0; i <= 5; i++) {
    const x = 7.6 + i * 0.98;
    caja(x, x + 0.07, 0, 1.97, 1.81, 1.9, 'liso', MADO);
  }

  // ---------- AIR CONDITIONER AND PIPES ----------
  caja(7.4, 8.15, 5.3, 5.9, 1.5, 1.9, 'metal', 0xd9d8d2);
  pano('frente', 7.52, 7.98, 5.37, 5.83, 1.485, 'liso', 0x55575a);
  for (let k = 0; k < 5; k++) {
    pano('frente', 7.52, 7.98, 5.42 + k * 0.09, 5.44 + k * 0.09, 1.475, 'metal', 0xc8c8c4);
  }
  caja(7.45, 7.52, 4.85, 5.32, 1.55, 1.85, 'metal', 0x8a8a88);
  caja(8.0, 8.07, 4.85, 5.32, 1.55, 1.85, 'metal', 0x8a8a88);
  caja(7.52, 7.58, 2.6, 4.45, 1.83, 1.92, 'liso', 0xdededa);

  // ---------- BACK ----------
  tejas(0, 4.5, 4.7, 20.15, 5.35, 16.8, 2, 0.45, 0.06);
  gablete(0.005, 16.8, 5.35, 20.1, 4.72, 4.65, BL2);
  gablete(4.495, 16.8, 5.35, 20.1, 4.72, 4.65, BL2);
  ventana('fondo', 1.0, 3.4, 3.1, 4.3, 20.1, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
  ventana('fondo', 1.0, 3.4, 0.3, 2.3, 20.1, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
  ventana('fondo', 5.4, 7.8, 3.6, 4.9, 16.8, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
  ventana('fondo', 9.2, 11.8, 3.6, 4.9, 16.8, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
  ventana('fondo', 5.4, 7.8, 0.2, 2.3, 16.8, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
  ventana('fondo', 9.2, 11.8, 0.9, 2.3, 16.8, {vidrio: 0x75807f, marco: 0xf0f0f0, nx: 3});
}
