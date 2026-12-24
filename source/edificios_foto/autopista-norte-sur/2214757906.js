// Building modelled: the dark "Impala CrossFit" front plus the white "Case una res" wing.
// They share one roof, and their garage recess matches the cadastral notch (x 0.9-4.2).
// The red marks also overlap the casino on the left, treated here as a neighbour.
export const medidas = { ancho: 10.0, fondo: 33.7, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const R = 9.95;
  const NEGRO = 0x1d1e21, NEGRO2 = 0x26272b, BLANCO = 0xd9dadb, GRIS = 0x8f9294;
  const VID = 0x39444c, ROJO = 0xe0432a, MADERA = 0x8c5c48, VERDE = 0x39452f;
  const LADR = 0x4a3a34, TEJA = 0x8b8c88, TEJA2 = 0x7b7c79, REPISA = 0x9c4a3a;

  // ---------- GROUND FLOOR, RIGHT: restaurant ----------
  caja(4.2, 7.05, 0, 3.05, 0, 9, 'liso', NEGRO);
  caja(8.5, R, 0, 3.05, 0, 9, 'liso', NEGRO);
  caja(7.05, 8.5, 2.55, 3.05, 0, 0.9, 'liso', NEGRO);
  caja(7.05, 8.5, 0, 3.05, 0.9, 9, 'liso', 0x151517);
  cuad([7.05, 2.55, 0], [8.5, 2.55, 0], [8.5, 2.55, 0.9], [7.05, 2.55, 0.9], 'liso', 0x141416);
  ventana('frente', 7.1, 8.45, 0.05, 2.5, 0.9, {vidrio: 0x2a2624, marco: 0x3a2c25, nx: 2, ny: 1});
  // door frame
  caja(7.0, 7.07, 0, 2.6, -0.03, 0.02, 'metal', 0x34353a);
  caja(8.48, 8.55, 0, 2.6, -0.03, 0.02, 'metal', 0x34353a);
  caja(7.0, 8.55, 2.55, 2.62, -0.03, 0.02, 'metal', 0x34353a);
  // black panel joints
  for (const x of [4.95, 5.65, 6.35, 9.2]) pano('frente', x, x + 0.025, 0.1, 2.95, -0.012, 'liso', 0x3a3b40);
  pano('frente', 4.25, 6.98, 1.5, 1.525, -0.014, 'liso', 0x3a3b40);
  pano('frente', 8.57, R, 1.5, 1.525, -0.014, 'liso', 0x3a3b40);
  // menu board
  caja(8.88, 9.68, 0, 1.25, -0.08, 0.01, 'liso', 0x5b3b2a);
  aviso('frente', 8.94, 9.62, 0.12, 1.18, -0.095, 'BUENAS CARNES', {fondo: 0x18191a, tinta: 0xe8e4d0});
  // wooden sign fascia
  caja(4.35, R, 3.0, 3.62, -0.2, 0.5, 'liso', MADERA);
  cuad([4.35, 3.0, -0.2], [R, 3.0, -0.2], [R, 3.0, 0], [4.35, 3.0, 0], 'liso', 0x5a3b30);
  caja(4.35, R, 3.62, 3.69, -0.24, 0.5, 'liso', 0xc9c4bd);
  aviso('frente', 5.8, 9.2, 3.05, 3.58, -0.22, 'Case una res', {fondo: MADERA, tinta: 0xd8342a});
  // small bull mascot over the sign
  caja(9.48, 9.78, 3.08, 3.6, -0.32, -0.19, 'liso', 0x9a5a2c);
  caja(9.52, 9.74, 3.6, 3.85, -0.32, -0.12, 'liso', 0xa86632);

  // ---------- GROUND FLOOR, LEFT: kiosk and garage recess ----------
  caja(0, 1.0, 0, 3.05, 0, 9, 'liso', NEGRO2);
  pano('frente', 0.03, 0.98, 0.05, 1.25, -0.015, 'ladrillo', LADR);
  caja(0, 1.06, 1.25, 1.35, -0.16, 0.05, 'liso', REPISA);
  caja(0.04, 0.96, 1.4, 2.55, -0.04, 0.02, 'metal', 0x4c5a40);
  for (let i = 0; i < 8; i++) {
    const x = 0.09 + i * 0.112;
    caja(x, x + 0.04, 1.42, 2.53, -0.065, -0.03, 'metal', 0x62704f);
  }
  caja(0.42, 0.82, 0.35, 0.75, -0.05, 0.01, 'metal', 0x5d7488); // meter box
  // kiosk side towards the garage
  pano('der', 0.05, 4.05, 0.05, 1.25, 1.015, 'ladrillo', LADR);
  caja(0.95, 1.16, 1.25, 1.35, 0, 3.9, 'liso', REPISA);
  pano('der', 0.15, 3.8, 1.4, 2.5, 1.02, 'metal', 0x3f4a38);
  for (let i = 0; i < 12; i++) {
    const z = 0.2 + i * 0.3;
    caja(1.0, 1.05, 1.42, 2.48, z, z + 0.05, 'metal', 0x59664a);
  }
  // inside the passage
  pano('der', 4.3, 5.8, 0.02, 2.4, 1.02, 'liso', 0xbfc3c4);
  pano('der', 5.03, 5.07, 0.02, 2.4, 1.03, 'liso', 0x70767a);
  pano('frente', 1.0, 4.2, 0, 3.05, 8.97, 'liso', 0x0d0d0f);
  cuad([1.0, 3.02, 0], [4.2, 3.02, 0], [4.2, 3.02, 9], [1.0, 3.02, 9], 'liso', 0x161618);
  techo(1.0, 4.2, 0, 9, 0.015, 'concreto', 0x77706a);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 14; j++) {
    if ((i + j) % 2 === 0) techo(1.0 + i * 0.4, 1.4 + i * 0.4, j * 0.4, j * 0.4 + 0.4, 0.025, 'concreto', 0x4b4541);
  }
  // roll-up shutter guides
  caja(1.0, 1.08, 0, 2.6, -0.03, 0.06, 'metal', VERDE);
  caja(4.12, 4.22, 0, 2.6, -0.03, 0.06, 'metal', VERDE);
  // green fascia
  caja(0, 4.3, 2.58, 3.12, -0.28, 0.06, 'metal', VERDE);
  cuad([0, 2.58, -0.28], [4.3, 2.58, -0.28], [4.3, 2.58, 0.06], [0, 2.58, 0.06], 'metal', 0x252d20);
  caja(0, 4.3, 2.98, 3.12, -0.5, -0.2, 'metal', 0x4d5a42);
  aviso('frente', 1.25, 2.3, 2.63, 2.93, -0.295, 'GRAFF', {fondo: 0x2d3527, tinta: 0xd2b43c});
  aviso('frente', 2.45, 2.98, 2.63, 2.93, -0.295, 'PARQUEO', {fondo: 0x2f6b3b, tinta: 0xe6eee2});
  aviso('frente', 3.05, 4.2, 2.63, 2.93, -0.295, 'STREET', {fondo: 0x2d3527, tinta: 0xc9ccc4});

  // ---------- IMPALA BANNER ----------
  caja(0, 4.35, 3.12, 4.72, -0.5, 0.12, 'liso', 0x17191d);
  cuad([0, 3.12, -0.5], [4.35, 3.12, -0.5], [4.35, 3.12, 0.12], [0, 3.12, 0.12], 'liso', 0x101114);
  const B = -0.515;
  pano('frente', 0.03, 0.85, 3.17, 4.67, B, 'liso', 0x35505f);
  cuad([0.85, 3.17, B], [1.25, 3.17, B], [0.95, 4.67, B], [0.85, 4.67, B], 'liso', 0x273c49);
  pano('frente', 3.45, 4.32, 3.17, 4.67, B, 'liso', 0x3d5f73);
  cuad([3.1, 3.17, B], [3.45, 3.17, B], [3.45, 4.67, B], [3.3, 4.67, B], 'liso', 0x273c49);
  // athlete silhouettes
  cuad([0.12, 3.35, B - 0.01], [0.6, 3.3, B - 0.01], [0.75, 3.95, B - 0.01], [0.3, 4.15, B - 0.01], 'liso', 0x18242d);
  cuad([3.6, 3.3, B - 0.01], [4.1, 3.3, B - 0.01], [4.15, 4.1, B - 0.01], [3.7, 4.15, B - 0.01], 'liso', 0x17232c);
  pano('frente', 3.8, 4.02, 4.13, 4.42, B - 0.01, 'liso', 0x17232c);
  aviso('frente', 1.1, 3.02, 3.48, 4.08, B - 0.012, 'IMPALA', {fondo: 0x17191d, tinta: 0xf2f2f2});
  aviso('frente', 1.7, 2.4, 3.23, 3.43, B - 0.012, 'BOGOTÁ', {fondo: 0x17191d, tinta: 0xe0e0e0});
  aviso('frente', 2.55, 3.4, 4.3, 4.6, B - 0.014, '@impalabogota', {fondo: 0x17191d, tinta: 0xe0e0e0});
  // impala horns
  const H = B - 0.02;
  cuad([1.98, 4.08, H], [2.12, 4.08, H], [1.86, 4.32, H], [1.76, 4.34, H], 'liso', 0xf2f2f2);
  cuad([1.76, 4.34, H], [1.86, 4.32, H], [1.76, 4.57, H], [1.72, 4.57, H], 'liso', 0xf2f2f2);
  cuad([2.06, 4.08, H], [2.2, 4.08, H], [2.08, 4.32, H], [1.98, 4.32, H], 'liso', 0xf2f2f2);
  cuad([1.98, 4.32, H], [2.08, 4.32, H], [2.02, 4.59, H], [1.97, 4.59, H], 'liso', 0xf2f2f2);

  // ---------- UPPER FLOORS: white body ----------
  caja(1.25, R, 3.05, 7.6, 0.5, 9, 'liso', BLANCO);
  cuad([1.0, 3.05, 0.1], [4.3, 3.05, 0.1], [4.3, 3.05, 0.6], [1.0, 3.05, 0.6], 'liso', NEGRO);
  // front parapet and taller stepped wall on the right
  caja(4.5, 8.6, 7.5, 7.75, 0.42, 0.75, 'liso', BLANCO);
  caja(8.6, R, 7.5, 8.5, 0.42, 1.6, 'liso', BLANCO);
  caja(8.6, R, 8.5, 8.55, 0.38, 1.64, 'liso', 0xb9bbbc);
  caja(8.72, R, 3.65, 7.55, 0.42, 0.52, 'liso', BLANCO);
  // white spandrel projecting between both window bands
  caja(4.85, 8.72, 4.6, 5.92, 0.28, 0.52, 'liso', 0xe2e3e4);
  cuad([4.85, 4.6, 0.28], [8.72, 4.6, 0.28], [8.72, 4.6, 0.5], [4.85, 4.6, 0.5], 'liso', 0x9a9c9e);
  // third floor strip window with grey surround
  caja(4.9, 8.72, 7.2, 7.3, 0.28, 0.52, 'liso', 0xb4b7b9);
  cuad([4.9, 7.2, 0.28], [8.72, 7.2, 0.28], [8.72, 7.2, 0.5], [4.9, 7.2, 0.5], 'liso', 0x9a9c9e);
  caja(8.62, 8.72, 5.92, 7.2, 0.28, 0.52, 'liso', 0xb4b7b9);
  ventana('frente', 5.0, 5.55, 5.96, 7.18, 0.5, {vidrio: VID, marco: 0x232528});
  ventana('frente', 5.55, 8.1, 5.96, 7.18, 0.5, {vidrio: VID, marco: 0x232528, nx: 2});
  ventana('frente', 8.1, 8.6, 5.96, 7.18, 0.5, {vidrio: VID, marco: 0x232528});
  aviso('frente', 6.88, 7.62, 6.58, 7.02, 0.43, 'ARRIENDA', {fondo: 0xf0eeee, tinta: 0xd02c3c});
  aviso('frente', 6.75, 7.62, 6.36, 6.56, 0.43, '317 4032872', {fondo: 0xf0eeee, tinta: 0x222222});
  // second floor strip window with dark verticals
  pano('frente', 4.4, 8.72, 3.66, 4.6, 0.485, 'liso', 0x202226);
  ventana('frente', 4.9, 8.68, 3.72, 4.57, 0.47, {vidrio: 0x2c343a, marco: 0x1f2124, nx: 4});
  for (let i = 0; i < 22; i++) {
    const x = 5.0 + i * 0.165;
    caja(x, x + 0.02, 3.68, 4.6, 0.38, 0.41, 'metal', 0x18191b);
  }

  // ---------- UPPER FLOORS: dark CrossFit volume ----------
  caja(1.25, 2.45, 3.05, 8.4, 0.1, 2.6, 'liso', NEGRO2);
  caja(1.22, 2.48, 8.4, 8.45, 0.07, 2.63, 'liso', 0x35363b);
  caja(2.45, 4.4, 3.05, 7.6, 0.35, 2.2, 'liso', NEGRO);
  caja(2.3, 4.42, 7.1, 7.66, -0.02, 2.2, 'liso', NEGRO2);
  cuad([2.45, 7.1, -0.02], [4.42, 7.1, -0.02], [4.42, 7.1, 0.35], [2.45, 7.1, 0.35], 'liso', 0x141518);
  ventana('frente', 2.5, 2.85, 5.98, 7.08, 0.35, {vidrio: VID, marco: 0x141518});
  ventana('frente', 2.85, 3.9, 5.98, 7.08, 0.35, {vidrio: 0x46525a, marco: 0x141518});
  ventana('frente', 3.9, 4.28, 5.98, 7.08, 0.35, {vidrio: VID, marco: 0x141518});
  caja(4.28, 4.42, 5.95, 7.1, 0.0, 0.4, 'liso', NEGRO2);
  // sign panel
  caja(1.65, 4.6, 4.95, 5.96, -0.08, 0.5, 'liso', 0x18191c);
  cuad([1.65, 4.95, -0.08], [4.6, 4.95, -0.08], [4.6, 4.95, 0.5], [1.65, 4.95, 0.5], 'liso', 0x111214);
  aviso('frente', 2.35, 3.5, 5.58, 5.88, -0.095, 'IMPALA', {fondo: 0x18191c, tinta: 0xf4f4f4});
  aviso('frente', 1.95, 4.25, 5.02, 5.57, -0.095, 'CrossFit', {fondo: 0x18191c, tinta: ROJO});
  cuad([2.85, 5.88, -0.1], [3.05, 5.88, -0.1], [2.85, 6.1, -0.1], [2.72, 6.25, -0.1], 'liso', ROJO);
  // antenna on the tower
  caja(1.45, 1.49, 8.4, 9.78, 0.9, 0.94, 'metal', 0x55585c);
  caja(1.34, 1.6, 9.5, 9.53, 0.9, 0.94, 'metal', 0x55585c);

  // ---------- KITCHEN DUCT AND EXTRACTOR ----------
  caja(9.28, 9.82, 3.69, 8.72, 0.08, 0.5, 'metal', 0x25272b);
  for (let i = 0; i < 6; i++) caja(9.25, 9.85, 4.3 + i * 0.8, 4.35 + i * 0.8, 0.05, 0.5, 'metal', 0x3a3d42);
  const cx = 9.52, cz = 0.36, N = 10;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', col);
    }
  };
  anillo(0.22, 8.7, 0.22, 8.86, 0x8f9393);
  anillo(0.22, 8.86, 0.41, 9.25, 0xa9adac);
  anillo(0.41, 9.25, 0.36, 9.32, 0x858988);
  anillo(0.36, 9.32, 0.36, 9.58, 0xb4b7b5);
  anillo(0.4, 9.58, 0.3, 9.72, 0xa2a6a5);
  anillo(0.3, 9.72, 0.02, 9.78, 0xb9bcba);

  // ---------- CORRUGATED FRONT ROOF ----------
  const zA = 0.6, zC = 5.6, zB = 9, yA = 7.6, yC = 9.1;
  const n = 48, x0 = 1.25, paso = (R - x0) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso, b = a + paso;
    const ha = i % 2 ? 0.06 : 0, hb = i % 2 ? 0 : 0.06, c = i % 2 ? TEJA : TEJA2;
    cuad([a, yA + ha, zA], [b, yA + hb, zA], [b, yC + hb, zC], [a, yC + ha, zC], 'liso', c);
    cuad([a, yC + ha, zC], [b, yC + hb, zC], [b, yA + hb, zB], [a, yA + ha, zB], 'liso', c);
  }
  caja(x0, R, yC - 0.02, yC + 0.1, zC - 0.12, zC + 0.12, 'liso', 0x777874);
  // gable walls on both sides
  for (const x of [x0, R]) {
    cuad([x, 7.55, zA], [x, 7.55, zC], [x, yC + 0.03, zC], [x, yA + 0.03, zA], 'liso', x === R ? BLANCO : GRIS);
    cuad([x, 7.55, zC], [x, 7.55, zB], [x, yA + 0.03, zB], [x, yC + 0.03, zC], 'liso', x === R ? BLANCO : GRIS);
  }
  // translucent roof sheets
  const yr = z => yA + (yC - yA) * (z - zA) / (zC - zA) + 0.075;
  for (const x of [3.6, 6.4, 8.2]) inclinado(x, x + 0.75, yr(3.6), 3.6, yr(4.5), 4.5, 'liso', 0xd5dad8);

  // ---------- REAR HALL (inferred) ----------
  const L = 9.9, M = 4.95, Z1 = 33.55, yE = 5.7, yR = 7.1;
  caja(0, L, 0, yE, 9, Z1, 'ladrillo', 0x9a6a50);
  for (const z of [9.01, Z1]) {
    cuad([0, yE, z], [M, yE, z], [M, yR, z], [0, yE, z], 'ladrillo', 0x9a6a50);
    cuad([M, yE, z], [L, yE, z], [L, yE, z], [M, yR, z], 'ladrillo', 0x9a6a50);
  }
  const tramos = 24, dz = (Z1 - 9) / tramos;
  for (let i = 0; i < tramos; i++) {
    const a = 9 + i * dz, b = a + dz, c = i % 2 ? TEJA : TEJA2;
    const luz = i % 6 === 3;
    cuad([0, yE + 0.02, a], [0, yE + 0.02, b], [M, yR + 0.02, b], [M, yR + 0.02, a], 'liso', luz ? 0xc9cfcd : c);
    cuad([L, yE + 0.02, a], [L, yE + 0.02, b], [M, yR + 0.02, b], [M, yR + 0.02, a], 'liso', luz ? 0xc9cfcd : c);
  }
  caja(M - 0.15, M + 0.15, yR - 0.05, yR + 0.1, 9, Z1, 'liso', 0x777874);
  // party walls: concrete frame
  for (let i = 0; i <= 5; i++) {
    const z = 9.1 + i * 4.8;
    pano('izq', z, z + 0.3, 0, yE, -0 + 0.0 - 0.0 === 0 ? 0 : 0, 'concreto', 0x8d8a84);
    caja(L - 0.1, L + 0.02, 0, yE, z, z + 0.3, 'concreto', 0x8d8a84);
  }
  // rear facade
  caja(0, L, 2.95, 3.2, Z1 - 0.1, Z1 + 0.05, 'concreto', 0x8d8a84);
  rejilla(0.5, 9.4, 3.6, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: 0x4a4d50, nx: 3});
  }, {margenX: 0.3, margenY: 0.05});
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, Z1, {vidrio: VID, marco: 0x4a4d50, nx: 3});
  ventana('fondo', 6.6, 8.8, 1.0, 2.4, Z1, {vidrio: VID, marco: 0x4a4d50, nx: 3});
  caja(4.3, 5.4, 0, 2.3, Z1 - 0.05, Z1 + 0.05, 'metal', 0x55595c);
}
