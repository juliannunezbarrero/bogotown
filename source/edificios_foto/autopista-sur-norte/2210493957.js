export const medidas = { ancho: 17.1, fondo: 23.0, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94705a, LAD2 = 0x7d5d4b, OSC = 0x34312f, ZINC = 0xa9adb0, ZINC2 = 0x8b9093;
  const AZUL = 0x2b3a4e, AZUL2 = 0x23303f, VID = 0x3d4a50, MARCO = 0x25282a, CREMA = 0xb9ad9a;

  // ---------- Brick pavilion ----------
  caja(4.2, 12.2, 0, 3.5, 1.7, 10, 'liso', OSC);
  caja(4.2, 12.2, 3.4, 7.0, 0.6, 10, 'ladrillo', LAD);
  caja(4.2, 12.2, 3.25, 3.5, 0.5, 1.8, 'liso', 0x2a2725);
  for (const x of [4.2, 6.75, 9.35, 11.85]) caja(x, x + 0.35, 0, 3.4, 0.65, 1.0, 'ladrillo', LAD2);
  caja(4.2, 12.2, 0, 0.15, 0.6, 1.8, 'concreto', 0x8d8a84);
  // recessed ground floor shopfront
  ventana('frente', 4.6, 6.7, 0.5, 2.9, 1.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 7.0, 9.2, 0.15, 2.9, 1.7, {vidrio: VID, marco: 0x4a3a30, nx: 2, ny: 1});
  ventana('frente', 9.6, 11.8, 0.5, 2.9, 1.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // three tilted awning windows on the upper floor
  for (const x of [4.95, 7.45, 9.95]) {
    ventana('frente', x, x + 1.35, 4.3, 6.1, 0.6, {vidrio: 0x20282d, marco: MARCO, grosor: 0.09});
    inclinado(x + 0.05, x + 1.3, 4.5, 0.12, 6.05, 0.52, 'vidrio', 0x4b585f);
    cuad([x + 0.05, 4.5, 0.12], [x + 0.05, 4.4, 0.55], [x + 0.05, 6.0, 0.55], [x + 0.05, 6.05, 0.5], 'metal', MARCO);
    cuad([x + 1.3, 4.5, 0.12], [x + 1.3, 4.4, 0.55], [x + 1.3, 6.0, 0.55], [x + 1.3, 6.05, 0.5], 'metal', MARCO);
    caja(x - 0.08, x + 1.43, 4.14, 4.28, 0.5, 0.65, 'concreto', 0x8a7768);
  }
  // red sign beneath the eave
  caja(5.3, 9.3, 6.25, 6.88, 0.42, 0.62, 'liso', 0xa52a27);
  aviso('frente', 5.35, 9.25, 6.28, 6.85, 0.41, 'Burgers', {fondo: 0xb02c28, tinta: 0xf5ead8});

  // metal hipped roof with small cap
  caja(3.9, 12.6, 6.9, 7.06, 0.1, 10.3, 'metal', 0x74787a);
  const ax0 = 8.0, ax1 = 8.4, az0 = 5.0, az1 = 5.4, ay = 10.6, ey = 7.06;
  cuad([3.9, ey, 0.1], [12.6, ey, 0.1], [ax1, ay, az0], [ax0, ay, az0], 'metal', ZINC);
  cuad([12.6, ey, 10.3], [3.9, ey, 10.3], [ax0, ay, az1], [ax1, ay, az1], 'metal', ZINC);
  cuad([3.9, ey, 10.3], [3.9, ey, 0.1], [ax0, ay, az0], [ax0, ay, az1], 'metal', ZINC2);
  cuad([12.6, ey, 0.1], [12.6, ey, 10.3], [ax1, ay, az1], [ax1, ay, az0], 'metal', ZINC2);
  caja(7.95, 8.45, 10.5, 10.8, 4.95, 5.45, 'metal', ZINC2);
  // raised standing seams on the front slope
  for (let i = 1; i < 12; i++) {
    const x = 3.9 + 8.7 * i / 12, t = 0.96;
    const xt = x + (8.2 - x) * t, yt = ey + (ay - ey) * t, zt = 0.1 + 4.9 * t;
    cuad([x - 0.025, ey + 0.03, 0.1], [x + 0.025, ey + 0.03, 0.1],
         [xt + 0.015, yt + 0.03, zt], [xt - 0.015, yt + 0.03, zt], 'metal', 0x8f9497);
  }

  // ---------- Left glazed wing ----------
  caja(0.2, 4.2, 0, 3.3, 1.3, 9.8, 'liso', 0x4a403a);
  caja(0.2, 4.2, 3.2, 3.5, 0.6, 9.8, 'concreto', 0x6b645d);
  caja(0.2, 4.2, 3.5, 5.6, 1.0, 9.8, 'liso', 0x3b4241);
  for (const x of [0.2, 2.1, 3.95]) caja(x, x + 0.2, 0, 3.3, 0.65, 0.85, 'metal', OSC);
  ventana('frente', 0.5, 2.1, 0.4, 2.8, 1.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 2.4, 4.0, 0.4, 2.8, 1.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 0.3, 4.1, 3.6, 5.5, 1.0, {vidrio: 0x5b6a6b, marco: MARCO, nx: 5, ny: 2});
  baranda('frente', 0.25, 4.15, 3.5, 0.66, {alto: 0.95, color: 0x3a3d3d, vidrio: 0x6e7f80});
  for (let i = 0; i < 3; i++) {
    const z = 1.3 + i * 2.8;
    ventana('izq', z, z + 2.5, 3.7, 5.4, 0.2, {vidrio: 0x5b6a6b, marco: MARCO, nx: 3, saliente: 0.04});
    ventana('izq', z + 0.3, z + 2.2, 1.0, 2.7, 0.2, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }
  // lean-to roof and its end infills
  cuad([0.2, 5.55, 1.0], [4.2, 5.55, 1.0], [4.2, 6.8, 1.0], [0.2, 5.75, 1.0], 'liso', 0x59605f);
  cuad([0.2, 5.55, 9.8], [4.2, 5.55, 9.8], [4.2, 6.8, 9.8], [0.2, 5.75, 9.8], 'ladrillo', LAD2);
  cuad([0.2, 5.55, 1.0], [0.2, 5.55, 9.8], [0.2, 5.75, 9.8], [0.2, 5.75, 1.0], 'metal', ZINC2);
  cuad([0.15, 5.75, 0.3], [4.22, 6.82, 0.3], [4.22, 6.82, 9.85], [0.15, 5.75, 9.85], 'metal', ZINC);
  cuad([0.15, 5.57, 0.3], [4.22, 6.64, 0.3], [4.22, 6.82, 0.3], [0.15, 5.75, 0.3], 'metal', 0x6d7274);
  for (const x of [0.25, 2.15, 3.95]) caja(x, x + 0.1, 3.5, 5.72 + (x - 0.15) * 0.263, 0.62, 0.72, 'metal', OSC);
  // extraction chimney
  caja(2.5, 3.3, 6.0, 8.5, 4.4, 5.2, 'metal', 0xc3c5c4);
  caja(2.3, 3.5, 8.5, 8.75, 4.2, 5.4, 'metal', 0x969b9c);
  caja(2.6, 3.2, 8.75, 9.2, 4.5, 5.1, 'metal', 0xc9cbca);
  caja(0.9, 2.0, 5.7, 6.75, 6.2, 8.2, 'metal', 0xb7babb);

  // ---------- Dark blue volume on the right ----------
  caja(12.2, 17.0, 0, 3.1, 2.0, 22.5, 'liso', 0x55534f);
  caja(12.2, 17.0, 3.0, 6.7, 1.2, 22.5, 'metal', AZUL);
  caja(12.2, 17.0, 6.7, 6.82, 1.15, 22.55, 'metal', AZUL2);
  for (let i = 0; i < 16; i++) {
    const x = 12.35 + i * 0.29;
    caja(x, x + 0.08, 3.1, 6.68, 1.15, 1.22, 'metal', AZUL2);
  }
  for (let i = 0; i < 26; i++) {
    const z = 1.5 + i * 0.8;
    caja(16.98, 17.05, 3.1, 6.68, z, z + 0.1, 'metal', AZUL2);
  }
  ventana('frente', 12.45, 14.1, 0.1, 2.8, 2.0, {vidrio: 0x6b7c7c, marco: 0xc5c8c6, nx: 2});
  ventana('frente', 14.2, 16.8, 0.1, 2.8, 2.0, {vidrio: 0x6b7c7c, marco: 0xc5c8c6, nx: 3, ny: 2});
  caja(12.3, 17.0, 2.95, 3.15, 0.45, 2.1, 'metal', 0xb9bcba);
  caja(16.75, 16.95, 0, 3.0, 0.55, 0.75, 'metal', 0x4b4f50);
  caja(12.4, 12.6, 0, 3.0, 0.55, 0.75, 'metal', 0x4b4f50);
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 4.5;
    ventana('der', z, z + 2.2, 0.9, 2.5, 17.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }

  // ---------- Rear block ----------
  caja(4.2, 12.2, 0, 5.7, 10, 22.4, 'ladrillo', LAD);
  caja(4.2, 12.2, 5.6, 5.8, 10, 22.45, 'concreto', CREMA);
  cuad([4.2, 5.8, 10.0], [4.2, 5.8, 22.45], [8.2, 6.7, 22.45], [8.2, 6.7, 10.0], 'metal', ZINC);
  cuad([12.2, 5.8, 10.0], [12.2, 5.8, 22.45], [8.2, 6.7, 22.45], [8.2, 6.7, 10.0], 'metal', ZINC2);
  cuad([4.2, 5.7, 22.42], [8.2, 5.7, 22.42], [8.2, 6.7, 22.42], [4.2, 5.8, 22.42], 'ladrillo', LAD2);
  cuad([12.2, 5.7, 22.42], [8.2, 5.7, 22.42], [8.2, 6.7, 22.42], [12.2, 5.8, 22.42], 'ladrillo', LAD2);
  for (let i = 0; i < 3; i++) {
    const z = 11.2 + i * 3.7;
    ventana('izq', z, z + 1.6, 3.7, 5.0, 4.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', z, z + 1.6, 1.0, 2.4, 4.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const x of [5.0, 7.5, 10.0])
    ventana('fondo', x, x + 1.4, 3.7, 5.0, 22.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.8, 11.4, 1.0, 2.4, 22.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.2, 6.4, 0, 2.3, 22.35, 22.47, 'metal', 0x4a4e50);
  // rooftop equipment
  caja(10.0, 11.3, 5.9, 7.5, 12.0, 13.3, 'metal', 0xb9bcbc);
  caja(13.6, 15.2, 6.8, 7.7, 11.0, 13.0, 'metal', 0x9da2a3);
}
