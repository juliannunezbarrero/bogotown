export const medidas = { ancho: 13.5, fondo: 24.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, BLANCO2 = 0xcfcdc6, NEGRO = 0x1d1d20, LADR = 0x8a4a38;
  const PISO = 0x9c5a48, VID = 0x39434a, MARCO = 0xb9b8b2;
  const GRIS = [0x77736c, 0x6b6862, 0x827d74, 0x716a62, 0x8a857b];
  const CAFE = [0x7a6256, 0x6b574d, 0x86695a, 0x75665c, 0x8d7767];
  const ROJO = [0xa4553f, 0x95493a, 0xb0634a];

  // clay tile slope: base plane plus raised ribs, eave (A) to ridge (B)
  function tejas(x0, x1, zA, yA, zB, yB, filas, paso, col, tmax) {
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12, c = (a + b) / 2;
      const tm = tmax ? tmax(b) : 1;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = Math.min((j + 1) / filas, tm);
        if (t1 - t0 < 0.02) continue;
        const ya = yA + (yB - yA) * t0, yb = yA + (yB - yA) * t1;
        const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
        const k = col(i, j, c), h0 = 0.1, h1 = 0.07;
        cuad([a, ya, za], [c, ya + h0, za], [c, yb + h1, zb], [a, yb, zb], 'liso', k);
        cuad([c, ya + h0, za], [b, ya, za], [b, yb, zb], [c, yb + h1, zb], 'liso', k);
      }
    }
  }
  const gris = (i, j) => GRIS[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
  const cafe = (i, j) => CAFE[(i * 3 + j * 7 + ((i * j) % 3)) % 5];

  // ---------- ground and front patio ----------
  caja(0, 13.5, 0, 0.08, 0, 5, 'ladrillo', PISO);
  caja(0, 13.5, 0, 0.08, 20, 24.9, 'concreto', 0x8f8b84);

  // ---------- main volumes ----------
  caja(0, 13.5, 0, 3.0, 5, 6.3, 'liso', BLANCO);
  caja(0, 13.5, 0, 3.7, 6.3, 20, 'liso', BLANCO2);
  techo(0, 13.5, 6.3, 20, 3.72, 'concreto', 0x85817a);
  caja(0, 12, 3.7, 5.35, 6.3, 14.7, 'liso', BLANCO);
  // back yard walls
  caja(0, 0.15, 0, 2.5, 20, 24.9, 'ladrillo', LADR);
  caja(13.35, 13.5, 0, 2.5, 20, 24.9, 'ladrillo', LADR);
  caja(0.15, 13.35, 0, 2.5, 24.75, 24.9, 'ladrillo', LADR);

  // ---------- upper roof, hipped on the right ----------
  caja(0, 12.3, 5.33, 5.47, 5.9, 15.1, 'liso', 0xc9c6be);
  caja(0, 12.3, 5.36, 5.48, 5.8, 5.9, 'metal', 0x8b8984);
  const E = 5.48, R = 7.2;
  cuad([0, E, 5.85], [12.3, E, 5.85], [9, R, 10.5], [0, R, 10.5], 'liso', 0x55524d);
  cuad([0, E, 15.1], [12.3, E, 15.1], [9, R, 10.5], [0, R, 10.5], 'liso', 0x625f59);
  cuad([12.3, E, 5.85], [9, R, 10.5], [12.3, E, 15.1], [12.3, E, 10.5], 'liso', 0x6b6862);
  cuad([0, E, 5.85], [0, R, 10.5], [0, E, 15.1], [0, E, 10.5], 'liso', BLANCO2);
  const lim = (x) => (x <= 9 ? 1 : (12.3 - x) / 3.3);
  tejas(0, 12.3, 5.85, E, 10.5, R, 5, 0.27,
    (i, j) => ((i === 8 || i === 9 || i === 10) && j === 3 ? 0xb9b39c : gris(i, j)), lim);
  tejas(0, 12.3, 15.1, E, 10.5, R, 1, 0.41, gris, lim);
  caja(0, 9, R - 0.06, R + 0.12, 10.4, 10.6, 'liso', 0x7d7870);
  // hip ridges
  cuad([8.9, R + 0.11, 10.5], [9.1, R + 0.11, 10.5], [12.3, E + 0.12, 5.95], [12.1, E + 0.12, 5.85], 'liso', 0x8a857b);
  cuad([8.9, R + 0.11, 10.5], [9.1, R + 0.11, 10.5], [12.3, E + 0.12, 15.0], [12.1, E + 0.12, 15.1], 'liso', 0x8a857b);

  // chimneys and antennas
  caja(3.2, 3.68, 5.45, 7.5, 7.3, 8.1, 'concreto', 0xb3a88f);
  caja(3.15, 3.73, 7.5, 7.6, 7.25, 8.15, 'concreto', 0x8f8776);
  caja(10, 10.5, 5.45, 7.55, 8.6, 9.3, 'concreto', 0x8d7c6b);
  caja(9.95, 10.55, 7.55, 7.65, 8.55, 9.35, 'concreto', 0x6e6257);
  caja(3.42, 3.46, 7.55, 8.5, 7.7, 7.74, 'metal', 0x77777a);
  caja(9.0, 9.04, 6.5, 8.55, 9.4, 9.44, 'metal', 0x77777a);
  caja(8.6, 9.44, 8.35, 8.38, 9.4, 9.43, 'metal', 0x77777a);
  caja(8.75, 9.29, 8.15, 8.18, 9.4, 9.43, 'metal', 0x77777a);

  // ---------- upper windows with security bars ----------
  const altas = [[0.55, 3.0], [4.1, 6.9], [9.2, 11.2]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 4.05, 5.15, 6.3, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    caja(a - 0.1, b + 0.1, 3.93, 4.03, 6.15, 6.3, 'liso', BLANCO2);
    const n = Math.round((b - a - 0.7) / 0.14);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.35 + (b - a - 0.7) * i / n;
      pano('frente', x - 0.012, x + 0.012, 4.05, 5.15, 6.2, 'metal', 0xc4c4c0);
    }
    caja(a, b, 4.55, 4.58, 6.19, 6.3, 'metal', 0xc4c4c0);
  }
  caja(3.5, 3.58, 3.75, 5.35, 6.22, 6.3, 'metal', 0xc8c6c0);
  caja(7.9, 7.98, 3.75, 5.35, 6.22, 6.3, 'metal', 0xc8c6c0);

  // ---------- ground floor tiled lean-to ----------
  cuad([0, 3.05, 4.4], [13.5, 3.05, 4.4], [13.5, 3.88, 6.3], [0, 3.88, 6.3], 'liso', 0x54443c);
  tejas(0, 13.5, 4.4, 3.05, 6.3, 3.88, 4, 0.27, (i, j, x) => {
    if (x > 7.6 && x < 9.9) return ROJO[(i + j * 2) % 3];
    if (x > 6 && x < 7.6 && (i * 3 + j) % 4 === 0) return ROJO[(i + j) % 3];
    return cafe(i, j);
  });
  for (const x of [0, 13.5]) {
    cuad([x, 3.0, 4.4], [x, 3.05, 4.4], [x, 3.88, 6.3], [x, 3.0, 6.3], 'liso', BLANCO2);
  }
  caja(0, 13.5, 2.9, 3.02, 4.45, 5, 'liso', 0xd2cfc7);
  caja(0, 7.7, 2.92, 3.05, 4.36, 4.45, 'metal', 0xdad8d2);
  caja(5.42, 5.5, 0.08, 2.95, 4.9, 5, 'metal', 0xd5d3cd);

  // ---------- garage ----------
  caja(0, 0.45, 0.08, 2.9, 4.88, 5, 'ladrillo', 0x5e3a30);
  caja(5.08, 5.4, 0.08, 2.9, 4.88, 5, 'ladrillo', 0x7a4334);
  caja(0.45, 5.08, 2.76, 2.9, 4.9, 5, 'liso', 0x563a33);
  caja(0.45, 5.08, 0.08, 2.32, 4.93, 5, 'metal', 0xd9d9d8);
  for (let i = 0; i <= 22; i++) {
    const x = 0.5 + i * 4.5 / 22;
    pano('frente', x, x + 0.02, 0.12, 2.3, 4.922, 'liso', 0xb0b0ae);
  }
  for (const x of [1.0, 2.05, 2.75, 3.8]) caja(x, x + 0.04, 0.1, 2.3, 4.9, 4.94, 'metal', 0xc3c3c1);
  caja(1.0, 2.09, 2.0, 2.04, 4.9, 4.94, 'metal', 0xc3c3c1);
  // lattice above the door
  pano('frente', 0.45, 5.08, 2.32, 2.76, 4.97, 'liso', 0x2a2b2d);
  caja(0.45, 5.08, 2.3, 2.36, 4.9, 5, 'metal', 0xe0e0de);
  caja(0.45, 5.08, 2.71, 2.77, 4.9, 5, 'metal', 0xe0e0de);
  for (let i = 0; i < 24; i++) {
    const a = 0.46 + i * 4.6 / 24, b = a + 4.6 / 24;
    cuad([a, 2.36, 4.93], [a + 0.03, 2.36, 4.93], [b, 2.71, 4.93], [b - 0.03, 2.71, 4.93], 'metal', 0xdededc);
    cuad([b - 0.03, 2.36, 4.93], [b, 2.36, 4.93], [a + 0.03, 2.71, 4.93], [a, 2.71, 4.93], 'metal', 0xdededc);
  }
  caja(2.2, 3.4, 1.4, 2.22, 4.88, 4.94, 'liso', 0x24241f);
  aviso('frente', 2.24, 3.36, 1.82, 2.18, 4.87, 'ARRIENDO 180m', { fondo: 0xd6d3a0, tinta: 0x33332c });
  aviso('frente', 2.24, 3.36, 1.44, 1.8, 4.87, '320 889 9673', { fondo: 0x22221f, tinta: 0xf5f5ee });

  // ---------- cafe entrance between garage and portal ----------
  ventana('frente', 5.65, 6.5, 0.95, 2.6, 5, { vidrio: 0x2b3236, marco: 0xd5d5d2, nx: 3, ny: 2 });
  ventana('frente', 6.65, 7.5, 0.1, 2.45, 5, { vidrio: 0x22282b, marco: NEGRO, nx: 2, ny: 1 });
  for (let i = 0; i <= 8; i++) {
    const x = 5.68 + i * 0.1;
    caja(x, x + 0.02, 0.9, 2.6, 4.88, 4.9, 'metal', NEGRO);
  }
  caja(5.62, 6.54, 0.9, 0.94, 4.87, 5, 'metal', NEGRO);
  caja(5.62, 6.54, 2.58, 2.62, 4.87, 5, 'metal', NEGRO);
  // vertical black sign
  caja(6.2, 6.5, 0.95, 2.2, 4.8, 4.9, 'liso', 0x17181b);
  for (let i = 0; i < 7; i++) pano('frente', 6.29, 6.41, 1.05 + i * 0.16, 1.14 + i * 0.16, 4.79, 'liso', 0xd8d8d8);
  // awning and lantern
  cuad([6.6, 2.62, 5], [7.6, 2.62, 5], [7.6, 2.42, 4.45], [6.6, 2.42, 4.45], 'metal', 0xe4e4e0);
  caja(6.52, 6.56, 2.6, 2.64, 4.65, 5, 'metal', NEGRO);
  caja(6.45, 6.63, 2.32, 2.6, 4.6, 4.78, 'metal', 0x2c2c2c);
  // brick planter and white meter box
  caja(5.4, 5.6, 0.08, 0.75, 1.6, 5, 'ladrillo', 0x8e4d3a);
  caja(5.38, 5.62, 0.75, 0.8, 1.58, 5, 'concreto', 0x9c8f83);
  caja(7.3, 7.7, 0.08, 0.95, 1.5, 2.1, 'liso', 0xe2e2de);
  caja(6.6, 7.0, 0.08, 0.4, 2.2, 2.6, 'liso', 0x9a4b36);
  caja(6.55, 7.05, 0.4, 0.65, 2.15, 2.65, 'liso', 0x4f6b3a);

  // ---------- front iron fence ----------
  for (let i = 0; i <= 50; i++) {
    const x = 0.06 + i * 7.5 / 50;
    caja(x, x + 0.022, 0.08, i % 2 ? 1.72 : 1.86, 0.08, 0.102, 'metal', NEGRO);
  }
  for (const y of [0.18, 0.72, 1.5]) caja(0, 7.7, y, y + 0.04, 0.07, 0.11, 'metal', NEGRO);
  caja(0, 0.08, 0, 1.9, 0.04, 0.14, 'metal', NEGRO);
  caja(2.35, 2.47, 0, 1.95, 0.03, 0.15, 'metal', NEGRO);
  caja(5.1, 5.16, 0, 1.75, 0.05, 0.13, 'metal', NEGRO);
  caja(7.58, 7.7, 0, 2.0, 0.03, 0.15, 'metal', 0x2b2a2b);
  caja(2.5, 3.05, 1.42, 1.72, 0.03, 0.25, 'metal', 0x232326);
  pano('frente', 2.6, 2.95, 1.6, 1.63, 0.025, 'metal', 0x8c8c8c);

  // ---------- restaurant portal ----------
  caja(7.7, 7.9, 0, 2.0, 0, 0.5, 'ladrillo', 0x84503f);
  caja(7.7, 7.9, 2.0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(7.9, 8.45, 0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(12.95, 13.5, 0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(7.7, 7.9, 0, 2.5, 0.5, 5, 'liso', BLANCO2);
  caja(13.3, 13.5, 0, 2.5, 0.5, 5, 'liso', BLANCO2);
  caja(7.7, 13.5, 2.68, 3.0, 0, 1.5, 'liso', BLANCO);
  caja(7.7, 13.5, 2.92, 3.02, -0.4, 1.8, 'liso', 0xcac6bc);
  // portal roof
  cuad([7.7, 3.03, -0.45], [13.5, 3.03, -0.45], [13.5, 3.62, 0.7], [7.7, 3.62, 0.7], 'liso', 0x5a463c);
  cuad([7.7, 3.03, 1.85], [13.5, 3.03, 1.85], [13.5, 3.62, 0.7], [7.7, 3.62, 0.7], 'liso', 0x5a463c);
  tejas(7.7, 13.5, -0.45, 3.03, 0.7, 3.62, 3, 0.26, cafe);
  tejas(7.7, 13.5, 1.85, 3.03, 0.7, 3.62, 1, 0.26, cafe);
  caja(7.7, 13.5, 3.57, 3.74, 0.6, 0.8, 'liso', 0x7b6558);
  for (const x of [7.7, 13.5]) {
    cuad([x, 3.02, -0.45], [x, 3.62, 0.7], [x, 3.02, 1.85], [x, 3.02, 0.7], 'liso', BLANCO);
  }
  // signs
  aviso('frente', 11.0, 11.9, 2.72, 2.89, -0.01, '52-24', { fondo: 0xdedcd5, tinta: 0x2a2a2a });
  caja(9.1, 12.75, 2.22, 2.68, 0.02, 0.1, 'liso', 0xaebcc0);
  aviso('frente', 9.15, 12.3, 2.25, 2.65, 0.01, 'Restaurante Alemán', { fondo: 0xb9c5c7, tinta: 0x33475a });
  pano('frente', 12.4, 12.66, 2.32, 2.58, 0.01, 'liso', 0x4d7fa6);
  pano('frente', 12.47, 12.59, 2.39, 2.51, 0.005, 'liso', 0xe6e6e0);
  aviso('frente', 13.05, 13.4, 2.05, 2.4, -0.01, '70', { fondo: 0xdedcd5, tinta: 0x55555a });

  // gate: closed left leaf
  caja(8.45, 8.55, 0, 2.68, 0.15, 0.25, 'metal', NEGRO);
  caja(12.85, 12.95, 0, 2.68, 0.15, 0.25, 'metal', NEGRO);
  caja(8.45, 12.95, 2.6, 2.68, 0.15, 0.25, 'metal', NEGRO);
  caja(10.6, 10.7, 0, 2.2, 0.15, 0.25, 'metal', NEGRO);
  for (const y of [0.15, 1.0, 2.1]) caja(8.5, 10.65, y, y + 0.06, 0.16, 0.24, 'metal', NEGRO);
  for (let i = 1; i < 14; i++) {
    const x = 8.5 + i * 2.1 / 14;
    caja(x, x + 0.05, 0.08, 2.15, 0.18, 0.22, 'metal', NEGRO);
  }
  // open right leaf folded inwards
  for (const y of [0.15, 1.0, 2.1]) caja(12.86, 12.92, y, y + 0.06, 0.2, 2.2, 'metal', NEGRO);
  for (let i = 0; i <= 13; i++) {
    const z = 0.22 + i * 1.93 / 13;
    caja(12.87, 12.91, 0.08, 2.15, z, z + 0.05, 'metal', NEGRO);
  }
  // fixed inner grille
  for (let i = 0; i <= 10; i++) {
    const x = 11.4 + i * 0.145;
    caja(x, x + 0.04, 0.08, 2.15, 2.16, 2.2, 'metal', NEGRO);
  }
  caja(11.4, 12.92, 2.1, 2.16, 2.15, 2.21, 'metal', NEGRO);
  caja(11.4, 12.92, 1.0, 1.06, 2.15, 2.21, 'metal', NEGRO);

  // poster on the closed leaf
  caja(9.0, 10.25, 0.72, 2.1, 0.1, 0.18, 'liso', 0x5b2a1e);
  pano('frente', 9.03, 10.22, 1.2, 2.07, 0.09, 'liso', 0xd9b998);
  aviso('frente', 9.2, 10.1, 1.78, 1.94, 0.08, 'Restaurante', { fondo: 0xd9b998, tinta: 0x5a1f18 });
  aviso('frente', 9.2, 10.1, 1.6, 1.78, 0.08, 'Alemán', { fondo: 0xd9b998, tinta: 0x5a1f18 });
  pano('frente', 9.08, 9.5, 1.2, 1.6, 0.08, 'liso', 0x7c2f2a);
  pano('frente', 9.5, 10.1, 1.22, 1.42, 0.08, 'liso', 0xa8622f);
  aviso('frente', 9.05, 10.2, 0.95, 1.18, 0.09, 'Venga y disfrute nuestros', { fondo: 0x5b2a1e, tinta: 0xf3e6cf });
  aviso('frente', 9.05, 10.2, 0.76, 0.95, 0.09, 'auténticos platos alemanes', { fondo: 0x5b2a1e, tinta: 0xf0c25a });

  // restaurant front at the end of the passage
  ventana('frente', 8.3, 10.1, 0.9, 2.5, 5, { vidrio: VID, marco: 0x4a3328, nx: 3, ny: 2 });
  ventana('frente', 10.5, 11.7, 0.1, 2.5, 5, { vidrio: 0x2b3236, marco: 0x4a3328, nx: 2, ny: 2 });
  ventana('frente', 12.0, 13.1, 0.9, 2.5, 5, { vidrio: VID, marco: 0x4a3328, nx: 2, ny: 2 });

  // ---------- right side and back ----------
  ventana('der', 8.2, 9.4, 4.1, 5.1, 12, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 11.4, 12.6, 4.1, 5.1, 12, { vidrio: VID, marco: MARCO, nx: 2 });
  for (const [a, b] of [[0.8, 2.8], [4.6, 6.6], [8.8, 10.8]]) {
    ventana('fondo', a, b, 4.1, 5.1, 14.7, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', a, b, 1.0, 2.4, 20, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  ventana('fondo', 11.6, 12.6, 0.1, 2.3, 20, { vidrio: VID, marco: 0x4a3328, nx: 1, ny: 2 });
  caja(0, 13.5, 3.7, 3.9, 19.85, 20, 'liso', BLANCO2);
}
