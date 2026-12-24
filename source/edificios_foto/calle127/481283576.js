export const medidas = { ancho: 8.1, fondo: 19.2, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfdf, BLANCO2 = 0xcfd1d1, ZOCALO = 0x8d8c88;
  const TEJA = 0x8b8b87, TEJA2 = 0x74746f, CAFE = 0x3b2c27, VID = 0x39424a;
  const PUERTA = 0x2c2220, PUERTA2 = 0x3d302c, NEGRO = 0x17181b, GRIS = 0x4b4e52;

  // ---------- Ground floor: left wing, recessed entrance, right wing ----------
  caja(0.1, 3.1, 0, 2.9, 0, 17.2, 'liso', BLANCO);
  caja(3.1, 4.6, 0, 2.9, 2.8, 17.2, 'liso', BLANCO2);
  caja(4.6, 8.1, 0, 2.9, 0.9, 17.2, 'liso', BLANCO);
  caja(7.1, 8.1, 0, 2.9, 17.2, 19.2, 'liso', BLANCO2);
  techo(7.1, 8.1, 17.2, 19.2, 2.92, 'concreto', TEJA);

  // ---------- Upper floor, front volume ----------
  caja(0.1, 8.1, 2.9, 5.7, 0, 6, 'liso', BLANCO);
  caja(0.1, 8.1, 5.58, 5.74, -0.14, 0.05, 'concreto', 0xa3a39f);
  caja(4.4, 8.1, 2.9, 6.88, 6, 9, 'liso', BLANCO2);
  techo(4.4, 8.1, 6, 9, 6.9, 'concreto', TEJA);

  // corrugated sloping roof and its side walls
  const yT = z => 5.76 + (z + 0.14) * 1.14 / 6.14;
  inclinado(0.1, 8.1, yT(-0.14), -0.14, yT(6), 6, 'concreto', TEJA);
  for (let i = 0; i < 26; i++) {
    const x = 0.25 + i * 0.3;
    inclinado(x, x + 0.09, yT(-0.14) + 0.02, -0.14, yT(6) + 0.02, 6, 'concreto', TEJA2);
  }
  for (const x of [0.1, 8.1]) {
    cuad([x, 5.7, 0], [x, 5.7, 6], [x, yT(6), 6], [x, yT(0), 0], 'liso', BLANCO2);
  }
  // overlap line between the roof sheets
  inclinado(0.1, 8.1, yT(2.9) + 0.03, 2.9, yT(3.0) + 0.03, 3.0, 'concreto', 0x5f5f5b);

  // ---------- Taller rear volume (left) ----------
  caja(0.1, 4.4, 2.9, 8.2, 6, 17.2, 'liso', BLANCO);
  const zc = 11.6, yr = 9.2;
  inclinado(0.1, 4.4, 8.22, 6, yr, zc, 'concreto', TEJA);
  inclinado(0.1, 4.4, yr, zc, 8.22, 17.2, 'concreto', TEJA);
  for (const x of [0.1, 4.4]) {
    cuad([x, 8.2, 6], [x, 8.2, zc], [x, yr, zc], [x, 8.22, 6], 'liso', BLANCO2);
    cuad([x, 8.2, zc], [x, 8.2, 17.2], [x, 8.22, 17.2], [x, yr, zc], 'liso', BLANCO2);
  }
  for (let i = 0; i < 14; i++) {
    const x = 0.2 + i * 0.3;
    inclinado(x, x + 0.09, 8.24, 6, yr + 0.02, zc, 'concreto', TEJA2);
    inclinado(x, x + 0.09, yr + 0.02, zc, 8.24, 17.2, 'concreto', TEJA2);
  }
  caja(0.1, 4.4, 8.15, 8.32, 5.94, 6.1, 'concreto', 0xb5b5b1);

  // ---------- Rear volume (right) ----------
  caja(4.4, 8.1, 2.9, 7.7, 9, 17.2, 'liso', BLANCO2);
  techo(4.4, 8.1, 9, 17.2, 7.73, 'concreto', TEJA);
  caja(4.4, 8.1, 7.65, 7.83, 8.94, 9.1, 'concreto', 0xb5b5b1);

  // ---------- Front windows: low, wide, with grilles ----------
  for (const [a, b] of [[1.35, 3.3], [4.9, 6.8]]) {
    ventana('frente', a, b, 4.65, 5.33, 0, {vidrio: VID, marco: CAFE, grosor: 0.07, nx: 6, ny: 2});
    caja(a - 0.06, b + 0.06, 4.56, 4.64, -0.1, 0.02, 'concreto', 0xb9b9b5);
  }
  // window in the taller volume, above the roof
  ventana('frente', 1.0, 2.25, 6.98, 7.95, 6, {vidrio: VID, marco: CAFE, grosor: 0.09, nx: 3, ny: 2});
  ventana('frente', 5.0, 6.6, 7.0, 7.5, 9, {vidrio: VID, marco: CAFE, nx: 3, ny: 1});

  // ---------- Ground floor doors ----------
  const porton = (a, b, h, z) => {
    pano('frente', a, b, 0.02, h, z - 0.02, 'metal', PUERTA);
    const n = Math.round((b - a) / 0.22), d = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.04, a + i * d);
      caja(x, x + 0.04, 0.02, h, z - 0.06, z, 'metal', PUERTA2);
    }
    caja(a, b, h - 0.06, h + 0.04, z - 0.08, z, 'metal', PUERTA2);
    caja(a, b, 1.15, 1.23, z - 0.07, z, 'metal', PUERTA2);
  };
  porton(0.3, 3.0, 2.45, 0);
  porton(4.75, 7.85, 2.4, 0.9);
  // recessed entrance
  pano('frente', 3.2, 4.1, 0.02, 2.1, 2.77, 'metal', PUERTA2);
  ventana('frente', 3.2, 4.5, 2.18, 2.7, 2.8, {vidrio: VID, marco: CAFE, nx: 3, ny: 1});
  ventana('frente', 4.15, 4.5, 0.3, 2.1, 2.8, {vidrio: VID, marco: CAFE, nx: 1, ny: 3});
  // plinths
  caja(0.1, 0.3, 0, 0.35, -0.03, 0.02, 'concreto', ZOCALO);
  caja(7.85, 8.1, 0, 0.35, 0.86, 0.92, 'concreto', ZOCALO);

  // dark awning over the right side
  inclinado(3.5, 7.95, 2.62, -1.0, 3.2, 0, 'metal', GRIS);
  caja(3.5, 7.95, 2.52, 2.63, -1.02, -0.96, 'metal', 0x3a3d41);
  for (const x of [3.5, 7.95]) {
    cuad([x, 2.55, -1.0], [x, 2.9, 0], [x, 3.2, 0], [x, 2.62, -1.0], 'metal', GRIS);
  }

  // downpipe, lamp and stained edge
  caja(0.14, 0.23, 0.1, 5.6, -0.09, 0.01, 'metal', 0xb8babb);
  caja(4.05, 4.2, 3.72, 3.9, -0.16, 0.01, 'metal', 0x55585b);
  pano('frente', 0.25, 8.05, 5.46, 5.58, -0.012, 'liso', 0xb7b8b5);

  // ---------- Black billboard on the roof ----------
  caja(4.75, 8.1, 6.45, 9.55, 5.0, 5.14, 'liso', NEGRO);
  for (const x of [4.95, 6.4, 7.85]) {
    caja(x, x + 0.08, 6.6, 9.3, 5.14, 5.24, 'metal', 0x3c3e41);
    cuad([x, 9.0, 5.2], [x + 0.08, 9.0, 5.2], [x + 0.08, 6.9, 6.3], [x, 6.9, 6.3], 'metal', 0x3c3e41);
  }
  for (const [a, b] of [[5.35, 6.55], [6.7, 7.9]]) {
    aviso('frente', a, b, 8.05, 8.5, 4.97, 'VENDO', {fondo: 0xd9b98a, tinta: 0xc8202a});
    pano('frente', a, b, 7.68, 8.02, 4.97, 'liso', 0xc3c04a);
    for (let k = 0; k < 6; k++) {
      const x = a + 0.1 + k * 0.17;
      pano('frente', x, x + 0.1, 7.76, 7.94, 4.955, 'liso', 0x25261f);
    }
  }

  // ---------- Razor wire coils ----------
  const alambre = (x0, x1, y, z, r) => {
    const paso = 0.27, n = Math.floor((x1 - x0 - 2 * r) / paso);
    for (let i = 0; i <= n; i++) {
      const cx = x0 + r + i * paso, cy = y + r - 0.02;
      for (let k = 0; k < 7; k++) {
        const t0 = k * Math.PI * 2 / 7 - Math.PI / 2, t1 = (k + 1) * Math.PI * 2 / 7 - Math.PI / 2;
        const p = (t, q) => [cx + Math.cos(t) * q, cy + Math.sin(t) * q, z + Math.cos(t) * 0.08];
        cuad(p(t0, r), p(t1, r), p(t1, r - 0.018), p(t0, r - 0.018), 'metal', 0x9a9d9f);
      }
    }
    caja(x0, x1, y + r, y + r + 0.015, z - 0.008, z + 0.008, 'metal', 0x8a8d8f);
    for (let x = x0; x <= x1 - 0.03; x += (x1 - x0 - 0.03) / 4) {
      caja(x, x + 0.03, y - 0.05, y + 2 * r, z - 0.015, z + 0.015, 'metal', 0x6f7274);
    }
  };
  alambre(0.15, 8.05, 5.76, -0.02, 0.21);
  alambre(0.15, 4.35, 8.32, 6.03, 0.2);

  // ---------- Right side: blank party wall with small high windows ----------
  ventana('izq', 6.9, 7.9, 7.15, 7.8, 0.1, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
  ventana('der', 7.0, 8.2, 7.15, 7.9, 4.4, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});

  // ---------- Back ----------
  for (const [a, b] of [[0.9, 2.3], [2.8, 4.0], [5.0, 6.6]]) {
    ventana('fondo', a, b, 3.9, 5.1, 17.2, {vidrio: VID, marco: CAFE, nx: 2, ny: 2});
  }
  ventana('fondo', 1.2, 3.2, 6.4, 7.5, 17.2, {vidrio: VID, marco: CAFE, nx: 3, ny: 1});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 17.2, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
  pano('fondo', 4.2, 5.1, 0.02, 2.1, 17.22, 'metal', PUERTA2);
}
