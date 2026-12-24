export const medidas = { ancho: 15.6, fondo: 22.4, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8f897e, CON2 = 0x989287, PIL = 0x8a8478, JUNTA = 0x5b574f;
  const NEGRO = 0x1d1f21, VID = 0x74828c, VOSC = 0x3a3530, MADERA = 0x7a5230, TOLDO = 0x22262c;
  const W = 0.5, R = 15.55, B = 22.3;      // wall planes: left, right, back
  const YG = 3.45, YS = 11.6, YP = 12.85;  // ground floor top, soffit, parapet top

  // ---------- MASSING ----------
  caja(1.0, R, 0, YG, 0.5, B, 'concreto', PIL);
  caja(W, R, YG, YS, 0, B, 'concreto', CON);
  // undersides over the ground floor recesses
  cuad([W, YG, 0], [R, YG, 0], [R, YG, 0.5], [W, YG, 0.5], 'liso', 0x4a4640);
  cuad([W, YG, 0.5], [1.0, YG, 0.5], [1.0, YG, B], [W, YG, B], 'liso', 0x4a4640);

  // projecting crown (front and left)
  caja(0, 15.6, YS, 12.4, -0.5, 22.4, 'concreto', CON2);
  cuad([0, YS, -0.5], [15.6, YS, -0.5], [15.6, YS, 0], [0, YS, 0], 'concreto', 0x6f6a61);
  cuad([0, YS, 0], [W, YS, 0], [W, YS, 22.4], [0, YS, 22.4], 'concreto', 0x6f6a61);
  caja(0, 15.6, 12.4, YP, -0.5, -0.28, 'concreto', CON2);
  caja(0, 15.6, 12.4, YP, 22.18, 22.4, 'concreto', CON2);
  caja(0, 0.22, 12.4, YP, -0.28, 22.18, 'concreto', CON2);
  caja(15.38, 15.6, 12.4, YP, -0.28, 22.18, 'concreto', CON2);
  techo(0.22, 15.38, -0.28, 22.18, 12.42, 'concreto', 0x77736b);

  // set-back roof slab, chimney and low rail
  caja(2.7, 15.1, 12.4, 13.2, 0.9, 20.5, 'concreto', 0x7d786f);
  caja(2.6, 15.2, 13.2, 13.3, 0.8, 20.6, 'metal', 0x5d6062);
  caja(7.2, 7.85, 13.2, 13.82, 1.3, 2.1, 'concreto', 0x89847a);
  caja(7.15, 7.9, 13.82, 13.9, 1.25, 2.15, 'concreto', 0x77736a);
  caja(10.5, 13.2, 13.3, 13.75, 13, 16, 'concreto', 0x89847a);
  baranda('frente', 0.15, 15.45, YP, -0.39, {alto: 0.22, color: 0x4a4d50, cada: 1.5});
  baranda('izq', -0.3, 22.2, YP, 0.11, {alto: 0.22, color: 0x4a4d50, cada: 1.5});

  // ---------- UPPER STOREYS ----------
  const pisos = [4.35, 7.15, 9.95];
  const chicas = [[5.24, 6.83], [7.56, 8.70], [9.07, 10.21]];
  const lado = [[0.85, 2.75], [3.35, 5.3], [5.95, 7.9], [9.2, 11.15], [11.8, 13.75], [15.3, 17.25], [17.9, 19.85]];
  for (let k = 0; k < 3; k++) {
    const y0 = pisos[k], y1 = y0 + 1.58;
    // horizontal joints at sill and head
    for (const y of [y0 - 0.03, y1 + 0.02]) {
      if (y > YS - 0.1) continue;
      pano('frente', W, R, y, y + 0.03, -0.012, 'liso', JUNTA);
      pano('der', 0, B, y, y + 0.03, R + 0.012, 'liso', JUNTA);
    }
    for (const [a, b] of chicas)
      ventana('frente', a, b, y1 - 0.6, y1, 0, {vidrio: 0x59646b, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', 11.8, 14.9, y0, y1, 0, {vidrio: VID, marco: NEGRO, grosor: 0.08, nx: 2, ny: 1});
    for (const [a, b] of lado)
      ventana('izq', a, b, y0 - 0.05, y1, W, {vidrio: 0x8b99a3, marco: NEGRO, grosor: 0.07, nx: 2, ny: 1});
    // inferred back
    for (const [a, b] of [[1.6, 4.2], [5.2, 7.0], [8.6, 10.4], [11.4, 14.0]])
      ventana('fondo', a, b, y0, y1, B, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }

  // ---------- GROUND FLOOR, FRONT ----------
  caja(W, 1.5, 0, YG, 0, 0.95, 'concreto', PIL);
  caja(8.03, 9.2, 0, YG, 0, 0.5, 'concreto', PIL);
  caja(14.6, R, 0, YG, 0, 0.5, 'concreto', PIL);
  caja(1.5, 6.95, 0, 0.4, 0.05, 0.5, 'concreto', 0x77736a);
  caja(9.2, 14.6, 0, 0.4, 0.05, 0.5, 'concreto', 0x77736a);
  caja(6.95, 8.03, 0, 0.12, 0.02, 0.5, 'concreto', 0x77736a);
  ventana('frente', 1.6, 6.85, 0.4, 3.4, 0.5, {vidrio: VOSC, marco: NEGRO, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 9.3, 14.5, 0.4, 3.4, 0.5, {vidrio: VOSC, marco: NEGRO, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 7.0, 7.98, 0.12, 3.4, 0.5, {vidrio: 0x2c2420, marco: 0x3a2a1e, grosor: 0.1, nx: 2, ny: 1});
  // timber reveals and window counters
  for (const x of [1.5, 6.85, 9.2, 14.5]) caja(x, x + 0.1, 0.4, YG, 0.08, 0.5, 'liso', MADERA);
  for (const [a, b] of [[1.6, 6.85], [9.3, 14.5]]) {
    caja(a, b, 1.15, 1.22, 0.14, 0.5, 'liso', 0x9a6b3c);
    pano('frente', a, b, 1.45, 1.6, 0.43, 'vidrio', 0x8d9496);
  }

  // corrugated sign, front
  caja(3.85, 11.5, 3.55, 4.27, -0.05, 0, 'metal', 0x8e9497);
  const n = 48, paso = 7.65 / n;
  for (let i = 0; i < n; i++) {
    const x = 3.85 + i * paso;
    caja(x, x + paso * 0.5, 3.55, 4.27, -0.085, -0.05, 'metal', i % 3 ? 0xb4babd : 0xa2a8ab);
  }
  aviso('frente', 6.45, 8.95, 3.6, 4.23, -0.1, "TOSTAO'", {fondo: 0xa9afb2, tinta: 0x2a211b});

  // awning over the main street
  inclinado(0, 15.6, 3.17, -1.4, 3.5, 0, 'liso', TOLDO);
  caja(0, 15.6, 3.47, 3.55, -0.14, 0, 'metal', 0xc9cccd);
  caja(0, 15.6, 3.13, 3.19, -1.46, -1.38, 'metal', 0xd5d7d7);
  caja(0, 15.6, 2.93, 3.13, -1.44, -1.4, 'liso', TOLDO);
  for (const x of [0.7, 4.3, 7.9, 11.5, 15.2])
    cuad([x, 3.12, -1.4], [x + 0.06, 3.12, -1.4], [x + 0.06, 3.3, 0], [x, 3.3, 0], 'metal', 0x3a3d40);

  // ---------- GROUND FLOOR, LEFT ----------
  for (const [a, b] of [[5.3, 6.1], [8.3, 9.2], [11.2, 11.9], [13.8, 15.2], [17.3, 17.9], [20, B]])
    caja(W, 1.0, 0, YG, a, b, 'concreto', PIL);
  const vitrinas = [[0.95, 2.9], [6.1, 8.3], [9.2, 11.2], [11.9, 13.8], [15.2, 17.3], [17.9, 20]];
  for (const [a, b] of vitrinas) {
    caja(W + 0.05, 1.0, 0, 0.3, a, b, 'concreto', 0x77736a);
    ventana('izq', a + 0.03, b - 0.03, 0.3, 3.4, 1.0, {vidrio: 0x4d5558, marco: NEGRO, grosor: 0.07, nx: 2, ny: 1});
  }
  // cafe entrance and posters
  caja(W + 0.05, 1.0, 0, 0.12, 2.9, 5.3, 'concreto', 0x77736a);
  ventana('izq', 2.95, 5.25, 0.12, 3.4, 1.0, {vidrio: 0x2c2420, marco: 0x2a211b, grosor: 0.1, nx: 3, ny: 1});
  pano('izq', 2.05, 2.65, 1.3, 2.7, 0.92, 'liso', 0xd9d3c4);
  pano('izq', 1.15, 1.65, 0.7, 1.4, 0.92, 'liso', 0xd59a45);

  // corrugated sign, left
  caja(W - 0.05, W, 3.52, 4.22, 1.0, 6.2, 'metal', 0x8e9497);
  const m = 32, pz = 5.2 / m;
  for (let i = 0; i < m; i++) {
    const z = 1.0 + i * pz;
    caja(W - 0.085, W - 0.05, 3.52, 4.22, z, z + pz * 0.5, 'metal', i % 3 ? 0xb4babd : 0xa2a8ab);
  }
  aviso('izq', 2.5, 4.8, 3.56, 4.18, W - 0.1, "TOSTAO'", {fondo: 0xa9afb2, tinta: 0x2a211b});

  // dark canopy over the rear shops
  caja(0.02, W, 3.3, 3.5, 9.0, 21.5, 'metal', 0x25282a);
  cuad([0.02, 3.3, 9.0], [W, 3.3, 9.0], [W, 3.3, 21.5], [0.02, 3.3, 21.5], 'liso', 0x1b1d1f);
  aviso('izq', 18.0, 19.9, 2.75, 3.25, 0.92, 'Bienestar', {fondo: 0x2f7d4f, tinta: 0xffffff});

  // round blade sign "MALU" near the corner
  const cx = 0.25, cy = 4.9, r = 0.24, h = 0.1;
  caja(0.2, W, cy - 0.04, cy + 0.04, 0.32, 0.38, 'metal', NEGRO);
  caja(W - 0.05, W, cy - 0.22, cy + 0.22, 0.27, 0.43, 'metal', NEGRO);
  for (const z of [0.29, 0.41]) {
    cuad([cx - r, cy - h, z], [cx + r, cy - h, z], [cx + r, cy + h, z], [cx - r, cy + h, z], 'liso', 0xe6e6df);
    cuad([cx - r, cy + h, z], [cx + r, cy + h, z], [cx + h, cy + r, z], [cx - h, cy + r, z], 'liso', 0xe6e6df);
    cuad([cx - h, cy - r, z], [cx + h, cy - r, z], [cx + r, cy - h, z], [cx - r, cy - h, z], 'liso', 0xe6e6df);
  }
  const oct = [[r, -h], [r, h], [h, r], [-h, r], [-r, h], [-r, -h], [-h, -r], [h, -r]];
  for (let i = 0; i < 8; i++) {
    const a = oct[i], b = oct[(i + 1) % 8];
    cuad([cx + a[0], cy + a[1], 0.29], [cx + b[0], cy + b[1], 0.29], [cx + b[0], cy + b[1], 0.41], [cx + a[0], cy + a[1], 0.41], 'metal', NEGRO);
  }
  aviso('frente', cx - 0.2, cx + 0.2, cy - 0.08, cy + 0.08, 0.28, 'MALÚ', {fondo: 0xe6e6df, tinta: 0x2f4a45});
  caja(0.06, W, 4.46, 4.58, 0.32, 0.38, 'metal', NEGRO);

  // security camera at the corner
  caja(0.25, W, 6.5, 6.56, 0.5, 0.56, 'metal', 0xd8d8d4);
  caja(0.18, 0.32, 6.54, 6.7, 0.4, 0.66, 'liso', 0xe4e4e0);

  // ---------- BACK, GROUND FLOOR ----------
  ventana('fondo', 2.0, 5.0, 1.0, 2.8, B, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  pano('fondo', 7.0, 8.2, 0, 2.3, B + 0.02, 'metal', 0x3b3e40);
  ventana('fondo', 10.5, 13.5, 1.0, 2.8, B, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
}
