export const medidas = { ancho: 13.0, fondo: 25.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, CREMA = 0xc4c0b6, GRIS = 0x8f8e89, NEGRO = 0x1b1c1e,
        ROJO = 0xa8302b, VID = 0x4c5a62, MARCO = 0x55585a, LAMINA = 0xd3d6d6;

  // ---------- Volumes ----------
  // low front showroom
  caja(0.1, 9.5, 0, 2.9, 0.6, 4.2, 'liso', BLANCO);
  // two-storey main body, left part (taller) and right part
  caja(0.1, 6.0, 0, 5.9, 4.1, 15.4, 'concreto', BLANCO);
  caja(6.0, 12.9, 0, 5.3, 4.2, 15.4, 'concreto', CREMA);
  // rear wings following the lot
  caja(0.1, 3.85, 0, 3.2, 15.4, 17.7, 'concreto', CREMA);
  caja(10.6, 12.9, 0, 3.1, 15.4, 25.4, 'concreto', CREMA);

  // ---------- Red sloped roof over the front showroom ----------
  inclinado(0.1, 8.3, 2.95, 0.4, 3.75, 4.1, 'metal', ROJO);
  cuad([0.1, 2.9, 0.6], [0.1, 2.9, 4.1], [0.1, 3.75, 4.1], [0.1, 2.99, 0.6], 'liso', BLANCO);
  caja(0.1, 8.3, 2.78, 2.98, 0.38, 0.62, 'metal', ROJO);
  for (let i = 0; i <= 16; i++) {
    const x = 0.12 + i * 0.505;
    cuad([x, 2.99, 0.4], [x + 0.06, 2.99, 0.4], [x + 0.06, 3.79, 4.1], [x, 3.79, 4.1], 'metal', 0x84241f);
  }

  // ---------- White plain wall next to the orange shop ----------
  caja(8.3, 9.5, 0, 4.9, 0.4, 4.2, 'liso', 0xe2e0da);
  caja(8.26, 9.54, 4.88, 4.98, 0.36, 4.2, 'concreto', GRIS);

  // ---------- Ground floor: white corrugated sheet enclosure ----------
  caja(0.1, 2.6, 0, 2.55, 0.4, 0.62, 'metal', LAMINA);
  for (let i = 0; i < 13; i++) {
    const x = 0.14 + i * 0.19;
    caja(x, x + 0.08, 0.05, 2.5, 0.35, 0.41, 'metal', 0xe4e6e5);
  }
  caja(0.1, 2.6, 2.5, 2.6, 0.34, 0.62, 'metal', 0xa9acac);

  // entrance: dark glazed door
  caja(2.6, 3.8, 0, 2.8, 0.46, 0.62, 'metal', NEGRO);
  ventana('frente', 2.68, 3.72, 0.08, 2.15, 0.46, {vidrio: 0x2c3438, marco: 0x26282a, nx: 2, ny: 1});
  aviso('frente', 2.65, 3.75, 2.25, 2.72, 0.44, 'DK', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- Large black advertising hoarding ----------
  caja(3.8, 8.3, 0, 3.05, 0.3, 0.62, 'liso', 0x25272a);
  caja(3.8, 8.3, 0, 0.12, 0.26, 0.31, 'concreto', 0x6b6965);
  aviso('frente', 3.95, 6.6, 2.62, 2.92, 0.28, 'VEHÍCULOS ASEGURABLES', {fondo: 0x25272a, tinta: 0xf2f2f2});
  const lineas = ['COMPRA Y VENTA', 'RECIBIMOS TU CARRO', 'CRÉDITO FÁCIL', 'TRASPASOS', 'PERITAJE'];
  for (let i = 0; i < lineas.length; i++) {
    const y = 2.27 - i * 0.29;
    pano('frente', 4.0, 4.1, y + 0.05, y + 0.15, 0.28, 'liso', 0xd9772e);
    aviso('frente', 4.18, 5.9, y, y + 0.21, 0.28, lineas[i], {fondo: 0x25272a, tinta: 0xd8d8d8});
  }
  aviso('frente', 3.95, 6.6, 0.35, 0.72, 0.28, 'VEHÍCULOS CON GARANTÍA', {fondo: 0x25272a, tinta: 0xf2f2f2});
  // printed car picture on the hoarding
  pano('frente', 6.2, 8.15, 1.0, 2.5, 0.285, 'liso', 0x3b4046);
  pano('frente', 6.3, 8.05, 1.3, 1.72, 0.27, 'liso', 0xb9c0c7);
  cuad([6.6, 1.72, 0.27], [7.8, 1.72, 0.27], [7.5, 2.12, 0.27], [6.9, 2.12, 0.27], 'liso', 0xaab2ba);
  cuad([6.75, 1.74, 0.255], [7.65, 1.74, 0.255], [7.43, 2.05, 0.255], [6.97, 2.05, 0.255], 'liso', 0x20262c);
  pano('frente', 6.45, 6.8, 1.12, 1.42, 0.255, 'liso', 0x111214);
  pano('frente', 7.55, 7.9, 1.12, 1.42, 0.255, 'liso', 0x111214);
  pano('frente', 6.95, 7.4, 1.42, 1.58, 0.255, 'liso', 0x30353a);

  // SALA DE VENTAS / DIKAR sign over the hoarding
  caja(5.2, 8.3, 3.0, 4.65, 0.24, 0.5, 'metal', NEGRO);
  aviso('frente', 5.6, 7.9, 4.22, 4.55, 0.22, 'SALA DE VENTAS', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 5.3, 8.2, 3.38, 4.18, 0.22, 'DIKAR', {fondo: NEGRO, tinta: 0xffffff});
  pano('frente', 5.8, 7.7, 3.16, 3.24, 0.22, 'liso', 0xd8d8d8);
  for (const x of [5.3, 6.7, 8.1]) {
    caja(x, x + 0.07, 2.9, 4.55, 0.48, 0.62, 'metal', MARCO);
  }

  // ---------- Upper storey, main facade ----------
  // left part: wide windows under a projecting slab
  caja(0.1, 6.0, 3.7, 3.86, 3.85, 4.12, 'concreto', GRIS);
  rejilla(0.4, 5.7, 4.15, 5.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.1, {vidrio: VID, marco: 0xe6e6e2, nx: 3, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  caja(0.05, 6.15, 5.65, 5.85, 3.45, 4.2, 'concreto', 0xb2afa6);
  // right part, mostly behind the signs
  rejilla(6.3, 9.3, 3.85, 4.85, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 10.0, 12.4, 3.6, 4.8, 4.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 10.0, 12.4, 0.9, 2.3, 4.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Big DIKAR.COM rooftop sign ----------
  caja(6.05, 12.7, 5.15, 7.05, 4.06, 4.26, 'metal', NEGRO);
  aviso('frente', 7.75, 12.6, 5.4, 6.8, 4.04, 'DIKAR.COM', {fondo: NEGRO, tinta: 0xffffff});
  // round DK logo
  const disco = (cx, cy, r, z, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(6.95, 6.1, 0.68, 4.045, 0xf2f2f2);
  disco(6.95, 6.1, 0.57, 4.03, NEGRO);
  aviso('frente', 6.55, 7.35, 5.86, 6.34, 4.015, 'DK', {fondo: NEGRO, tinta: 0xffffff});
  // sign bracing down to the roof
  for (const x of [6.3, 8.4, 10.5, 12.5]) {
    caja(x, x + 0.08, 5.28, 6.9, 4.24, 4.34, 'metal', MARCO);
    cuad([x, 6.7, 4.3], [x + 0.08, 6.7, 4.3], [x + 0.08, 5.3, 5.7], [x, 5.3, 5.7], 'metal', MARCO);
  }

  // ---------- Roofs ----------
  const pretil = (x0, x1, z0, z1, y, h, c) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.15, 'concreto', c);
    caja(x0, x1, y, y + h, z1 - 0.15, z1, 'concreto', c);
    caja(x0, x0 + 0.15, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
    caja(x1 - 0.15, x1, y, y + h, z0 + 0.15, z1 - 0.15, 'concreto', c);
  };
  techo(0.2, 5.9, 4.2, 15.3, 5.92, 'concreto', 0x77756f);
  pretil(0.1, 6.0, 4.1, 15.4, 5.88, 0.3, BLANCO);
  // corrugated fibre-cement roof on the right part
  inclinado(6.0, 12.9, 5.32, 5.8, 5.75, 10.0, 'metal', 0x85847f);
  inclinado(6.0, 12.9, 5.75, 10.0, 5.32, 15.4, 'metal', 0x7d7c77);
  cuad([12.9, 5.3, 5.8], [12.9, 5.3, 15.4], [12.9, 5.75, 10.0], [12.9, 5.32, 5.8], 'liso', CREMA);
  for (let i = 0; i < 12; i++) {
    const x = 6.3 + i * 0.57;
    cuad([x, 5.35, 5.8], [x + 0.07, 5.35, 5.8], [x + 0.07, 5.78, 10.0], [x, 5.78, 10.0], 'metal', 0x6d6c68);
  }
  techo(0.15, 3.8, 15.45, 17.65, 3.22, 'concreto', 0x7b7973);
  techo(10.65, 12.85, 15.45, 25.35, 3.12, 'metal', 0x85847f);
  pretil(0.1, 3.85, 15.4, 17.7, 3.18, 0.2, CREMA);
  pretil(10.6, 12.9, 15.4, 25.4, 3.08, 0.2, CREMA);
  // stair housing and water tank
  caja(1.2, 3.6, 5.88, 6.95, 10.8, 13.6, 'concreto', CREMA);
  caja(1.1, 3.7, 6.92, 7.05, 10.7, 13.7, 'concreto', GRIS);
  caja(4.2, 5.2, 5.88, 6.8, 11.5, 12.5, 'liso', 0x2f3a44);

  // ---------- Left side ----------
  caja(0.04, 0.12, 3.0, 3.16, 4.1, 15.4, 'concreto', GRIS);
  rejilla(4.8, 14.8, 3.95, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: 0xe6e6e2, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});

  // ---------- Right side: blank party wall with structure lines ----------
  for (let i = 0; i < 4; i++) {
    const z = 4.4 + i * 3.55;
    caja(12.88, 12.95, 0, 5.25, z, z + 0.28, 'concreto', 0xaaa69c);
  }
  caja(12.88, 12.95, 2.85, 3.05, 4.2, 15.4, 'concreto', 0xaaa69c);

  // ---------- Back ----------
  ventana('fondo', 4.3, 5.8, 3.9, 5.0, 15.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  rejilla(6.3, 10.3, 3.7, 4.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  ventana('fondo', 6.6, 8.2, 1.0, 2.2, 15.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 4.5, 5.4, 0, 2.15, 15.42, 'metal', 0x5b5e60);
  ventana('fondo', 1.0, 2.8, 1.1, 2.2, 17.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 11.1, 12.4, 1.1, 2.2, 25.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // patio side of the rear wing
  rejilla(16.2, 24.8, 1.0, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 10.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
}
