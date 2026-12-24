export const medidas = { ancho: 75.0, fondo: 73.2, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5a42, GREY = 0x8b949b, DGREY = 0x6d767d, ROOF = 0x4a74b4, RIB = 0x345a96;
  const BLUE = 0x2349a6, DBLUE = 0x1a3a8a, BLOCK = 0xa39f95, WHITE = 0xc3c9d0, GLASS = 0x5d6a70, FLAT = 0x85888a;

  // ---------- 1. FRONT BRICK BAR ----------
  // blank brick section at the left end
  caja(0.3, 8.3, 0, 3.2, 0, 11.2, 'ladrillo', BRICK);
  caja(0.2, 8.3, 3.2, 3.35, -0.06, 11.2, 'concreto', GREY);
  caja(0.25, 8.3, 0, 0.25, -0.05, 0.1, 'concreto', DGREY);
  // main one-storey pavilion
  const X0 = 8.3, X1 = 73.5;
  caja(X0, X1, 0, 3.2, 0, 11.2, 'ladrillo', BRICK);
  caja(X0, X1, 0, 0.22, -0.05, 0.1, 'concreto', DGREY);
  caja(X0, X1 + 0.06, 2.62, 3.2, -0.08, 11.2, 'concreto', GREY);
  caja(X0 - 0.3, 73.85, 3.2, 3.36, -0.42, 11.25, 'metal', 0x99a3ab);

  // hipped blue metal roof
  const ex0 = X0 - 0.3, ex1 = 73.85, ez0 = -0.42, ez1 = 11.25, ey = 3.36;
  const rx0 = ex0 + 6, rx1 = ex1 - 6, rz = 5.5, ry = 4.95;
  cuad([ex0, ey, ez0], [ex1, ey, ez0], [rx1, ry, rz], [rx0, ry, rz], 'metal', ROOF);
  cuad([ex1, ey, ez1], [ex0, ey, ez1], [rx0, ry, rz], [rx1, ry, rz], 'metal', ROOF);
  const mz = (ez0 + ez1) / 2;
  cuad([ex0, ey, ez1], [ex0, ey, mz], [ex0, ey, ez0], [rx0, ry, rz], 'metal', ROOF);
  cuad([ex1, ey, ez0], [ex1, ey, mz], [ex1, ey, ez1], [rx1, ry, rz], 'metal', ROOF);
  // standing seams
  for (let x = ex0 + 1; x < ex1 - 0.5; x += 1.0) {
    const t = Math.min(1, (x - ex0) / 6, (ex1 - x) / 6);
    const yt = ey + (ry - ey) * t;
    inclinado(x - 0.05, x + 0.05, ey + 0.03, ez0, yt + 0.03, ez0 + (rz - ez0) * t, 'metal', RIB);
    inclinado(x - 0.05, x + 0.05, yt + 0.03, ez1 + (rz - ez1) * t, ey + 0.03, ez1, 'metal', RIB);
  }
  caja(rx0, rx1, ry - 0.08, ry + 0.06, rz - 0.15, rz + 0.15, 'metal', RIB);
  // roof vent stacks
  for (const vx of [27, 51]) {
    caja(vx - 0.25, vx + 0.25, 3.7, 5.3, 2.6, 3.1, 'metal', 0x9aa3a8);
    caja(vx - 0.38, vx + 0.38, 5.3, 5.5, 2.47, 3.23, 'metal', 0x828b90);
  }

  // bays: grey columns, two barred windows per bay
  const NB = 8, bw = (X1 - X0) / NB;
  for (let i = 0; i <= NB; i++) {
    const c = Math.min(X1 - 0.18, Math.max(X0 + 0.18, X0 + i * bw));
    caja(c - 0.18, c + 0.18, 0, 3.2, -0.16, 0.1, 'concreto', GREY);
  }
  for (let i = 0; i < NB; i++) {
    const b = X0 + i * bw;
    for (const o of [0.5, bw / 2 + 0.38]) {
      const a = b + o, e = a + 3.2;
      ventana('frente', a, e, 1.15, 2.55, 0, {vidrio: GLASS, marco: 0x8d979d, grosor: 0.09, saliente: 0.08, nx: 6, ny: 3});
      caja(a - 0.08, e + 0.08, 1.0, 1.15, -0.16, 0.05, 'concreto', GREY);
    }
  }
  // right gable end of the pavilion
  for (const z of [0.9, 6.2]) {
    ventana('der', z, z + 3.2, 1.15, 2.55, X1, {vidrio: GLASS, marco: 0x8d979d, grosor: 0.09, nx: 5, ny: 3});
    caja(X1 - 0.05, X1 + 0.14, 1.0, 1.15, z - 0.08, z + 3.28, 'concreto', GREY);
  }
  caja(X1 - 0.1, X1 + 0.12, 0, 3.2, 5.0, 5.35, 'concreto', GREY);

  // ---------- 2. LOW CENTRAL VOLUME ----------
  caja(0.3, 56.6, 0, 3.5, 11.2, 30.4, 'ladrillo', BRICK);
  techo(0.3, 17.8, 11.3, 30.4, 3.53, 'concreto', FLAT);
  // shallow blue gable
  inclinado(18, 56.6, 3.52, 11.4, 4.5, 21, 'metal', ROOF);
  inclinado(18, 56.6, 4.5, 21, 3.52, 30.4, 'metal', ROOF);
  for (const gx of [18, 56.6]) {
    cuad([gx, 3.5, 11.4], [gx, 3.5, 21], [gx, 3.5, 30.4], [gx, 4.5, 21], 'metal', GREY);
  }
  for (let x = 20; x < 56; x += 2) {
    inclinado(x - 0.05, x + 0.05, 3.55, 11.4, 4.53, 21, 'metal', RIB);
  }
  for (let x = 23; x < 55; x += 5.4) {
    ventana('fondo', x, x + 2.6, 1.1, 2.5, 30.4, {vidrio: GLASS, marco: GREY, nx: 4, ny: 2});
  }

  // ---------- 3. LEFT WING ----------
  caja(0.3, 17.7, 0, 3.5, 30.4, 46.3, 'ladrillo', BRICK);
  caja(3.1, 17.7, 0, 3.5, 46.3, 53.7, 'ladrillo', BRICK);
  cuad([0.3, 0, 46.3], [3.1, 0, 73.0], [3.1, 3.5, 73.0], [0.3, 3.5, 46.3], 'ladrillo', BRICK);
  cuad([0.3, 3.5, 46.3], [3.1, 3.5, 73.0], [3.1, 3.5, 60], [3.1, 3.5, 46.3], 'concreto', FLAT);
  techo(0.3, 17.7, 30.4, 46.3, 3.53, 'concreto', FLAT);
  caja(0.2, 0.45, 3.4, 3.7, 0, 46.3, 'concreto', GREY);
  for (let z = 3; z < 45; z += 6) {
    caja(0.18, 0.4, 0, 3.5, z - 0.18, z + 0.18, 'concreto', GREY);
    if (z > 12) ventana('izq', z + 1.4, z + 4.6, 1.4, 2.6, 0.3, {vidrio: GLASS, marco: GREY, nx: 4, ny: 2});
  }
  // rooftop shed and blue water tanks
  caja(9.5, 14, 3.5, 5.7, 23, 27, 'liso', 0xc9c7bf);
  caja(9.2, 14.3, 5.7, 5.9, 22.7, 27.3, 'concreto', 0x8f8d86);
  ventana('frente', 10.2, 11.8, 4.3, 5.2, 23, {vidrio: GLASS, marco: DGREY, nx: 2});
  for (let i = 0; i < 3; i++) {
    caja(3 + i * 1.8, 4.5 + i * 1.8, 3.5, 5.1, 23.5, 25, 'liso', 0x2c5c9c);
  }
  // open steel canopy
  const STEEL = 0x777d7c;
  for (const z of [32, 39, 46]) {
    for (const x of [3, 10, 17.2]) caja(x - 0.1, x + 0.1, 3.5, 7.5, z - 0.1, z + 0.1, 'metal', STEEL);
    caja(2.6, 17.6, 6.7, 6.82, z - 0.06, z + 0.06, 'metal', STEEL);
    caja(2.6, 17.6, 7.4, 7.52, z - 0.06, z + 0.06, 'metal', STEEL);
    for (let i = 0; i < 10; i++) {
      const a = 2.6 + i * 1.5, up = i % 2 === 0;
      const ya = up ? 6.76 : 7.42, yb = up ? 7.42 : 6.76;
      cuad([a, ya, z], [a + 1.5, yb, z], [a + 1.5, yb + 0.08, z], [a, ya + 0.08, z], 'metal', STEEL);
    }
  }
  for (const x of [3, 10, 17.2]) caja(x - 0.06, x + 0.06, 6.8, 6.92, 32, 46, 'metal', STEEL);
  caja(2.4, 17.7, 7.5, 7.64, 31.4, 46.2, 'metal', 0x8a8b84);

  // ---------- 4. RIGHT WHITE / BLUE PANELLED VOLUME ----------
  const RX = 73.7;
  caja(62.7, RX, 0, 2.9, 11.2, 31.2, 'liso', WHITE);
  caja(62.7, RX + 0.05, 2.9, 4.5, 11.3, 31.2, 'metal', BLUE);
  techo(62.8, RX - 0.1, 11.4, 31.1, 4.53, 'concreto', FLAT);
  for (let z = 12.5; z < 31; z += 1.25) {
    pano('der', z - 0.03, z + 0.03, 2.9, 4.5, RX + 0.07, 'metal', DBLUE);
    pano('der', z - 0.02, z + 0.02, 0, 2.9, RX + 0.02, 'liso', 0x9ea6ae);
  }
  ventana('der', 13, 17, 1.2, 2.3, RX, {vidrio: 0x20262b, marco: 0xe2e4e5, nx: 3});
  aviso('der', 17.6, 18.9, 2.05, 2.7, RX + 0.08, 'P1', {fondo: 0xe8e8e4, tinta: 0x222222});
  caja(RX - 0.05, RX + 0.1, 0, 2.5, 25, 27.6, 'metal', DBLUE);
  ventana('der', 20.5, 23.5, 1.2, 2.3, RX, {vidrio: GLASS, marco: GREY, nx: 3});
  for (let x = 64; x < 72; x += 3.2) {
    ventana('fondo', x, x + 1.8, 1.2, 2.3, 31.2, {vidrio: GLASS, marco: GREY, nx: 2});
  }

  // ---------- 5. BLUE BOX (right wing, deeper in the lot) ----------
  const BX0 = 60.0, BX1 = 74.6;
  caja(BX0, BX1, 0, 3.6, 38.95, 48, 'liso', WHITE);
  caja(BX0, BX1 + 0.08, 3.6, 8.7, 38.9, 48, 'metal', BLUE);
  caja(BX0, BX1, 0, 5.4, 48, 53.7, 'concreto', BLOCK);
  techo(BX0 + 0.1, BX1 - 0.1, 39, 47.9, 8.73, 'concreto', FLAT);
  for (let x = BX0 + 1.2; x < BX1; x += 1.2) {
    pano('frente', x - 0.03, x + 0.03, 3.6, 8.7, 38.87, 'metal', DBLUE);
  }
  for (let z = 40; z < 48; z += 1.2) {
    pano('der', z - 0.03, z + 0.03, 5.6, 8.7, BX1 + 0.1, 'metal', DBLUE);
    pano('izq', z - 0.03, z + 0.03, 3.6, 8.7, BX0 - 0.02, 'metal', DBLUE);
  }
  caja(BX1 - 0.1, BX1 + 0.1, 4.0, 5.6, 39.3, 47.7, 'liso', WHITE);
  rejilla(39.5, 47.5, 4.2, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, BX1 + 0.1, {vidrio: GLASS, marco: 0xd5d9dc, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  caja(BX1 - 0.05, BX1 + 0.1, 0, 2.7, 42, 44.6, 'metal', DBLUE);
  ventana('frente', 62, 65, 1.1, 2.4, 38.95, {vidrio: GLASS, marco: GREY, nx: 3});
  ventana('frente', 69, 72, 1.1, 2.4, 38.95, {vidrio: GLASS, marco: GREY, nx: 3});

  // ---------- 6. TALL REAR BLOCK ----------
  const TX0 = 20, TX1 = 60, TZ0 = 53.7, TZ1 = 72.9;
  caja(3.1, TX0, 0, 5.2, TZ0, TZ1, 'concreto', BLOCK);
  techo(3.2, TX0, TZ0 + 0.1, TZ1 - 0.1, 5.23, 'metal', ROOF);
  caja(TX0, TX1, 0, 9.6, TZ0, TZ1, 'concreto', BLOCK);
  caja(TX0 - 0.1, TX1 + 0.1, 9.6, 11.5, TZ0 - 0.1, TZ1 + 0.1, 'metal', BLUE);
  caja(TX0 - 0.12, TX1 + 0.12, 9.52, 9.64, TZ0 - 0.13, TZ1 + 0.12, 'metal', 0xd4d8dc);
  // shallow metal roof on top
  inclinado(TX0, TX1, 11.5, TZ0, 11.75, 63.3, 'metal', ROOF);
  inclinado(TX0, TX1, 11.75, 63.3, 11.5, TZ1, 'metal', ROOF);
  for (let x = TX0 + 1; x < TX1; x += 1) {
    pano('frente', x - 0.03, x + 0.03, 9.66, 11.5, TZ0 - 0.12, 'metal', DBLUE);
    if (x % 2 === 0) pano('fondo', x - 0.03, x + 0.03, 9.66, 11.5, TZ1 + 0.12, 'metal', DBLUE);
  }
  for (let z = TZ0 + 1; z < TZ1; z += 1.5) {
    pano('izq', z - 0.03, z + 0.03, 9.66, 11.5, TX0 - 0.12, 'metal', DBLUE);
  }
  // small windows in pairs, with sills; the right end stays blank
  const small = (cara, c, y, p) => {
    ventana(cara, c - 0.6, c + 0.6, y, y + 1.1, p, {vidrio: 0x4a5358, marco: 0xc4c4be, grosor: 0.08, ny: 2});
  };
  for (const c of [25.3, 31.4, 38.4, 44.1, 49.7]) {
    for (const d of [-1.2, 1.2]) {
      small('frente', c + d, 7.2, TZ0);
      caja(c + d - 0.7, c + d + 0.7, 7.05, 7.18, TZ0 - 0.14, TZ0 + 0.05, 'concreto', 0xbab7ae);
      small('frente', c + d, 3.6, TZ0);
      small('fondo', c + d, 7.2, TZ1);
      small('fondo', c + d, 3.6, TZ1);
    }
  }
  for (const z of [57, 59.4, 66, 68.4]) small('izq', z, 7.2, TX0);
  // courtyard and rear service doors
  for (const x of [28, 41, 53]) {
    caja(x - 1.8, x + 1.8, 0, 3.1, TZ0 - 0.08, TZ0 + 0.1, 'metal', DGREY);
    caja(x - 1.8, x + 1.8, 0, 3.1, TZ1 - 0.1, TZ1 + 0.08, 'metal', DGREY);
  }

  // plain masonry block to the right of the tall one
  caja(TX1, 74.7, 0, 10.1, TZ0, TZ1, 'concreto', BLOCK);
  caja(TX1 + 0.1, 74.78, 10.1, 10.3, TZ0 - 0.06, TZ1 + 0.06, 'concreto', 0x8c8981);
  for (const c of [61.6, 64.1, 67.5, 70, 72.8]) {
    small('frente', c, 7.3, TZ0);
    small('fondo', c, 7.3, TZ1);
    small('fondo', c, 3.6, TZ1);
  }
  for (const z of [55.6, 58, 61.6, 64, 67.6, 70]) {
    small('der', z, 7.3, 74.7);
    small('der', z, 3.6, 74.7);
  }
  // left low rear block windows
  for (const c of [6, 10.5, 15]) small('fondo', c, 2.4, TZ1);

  // rooftop equipment
  caja(64, 67, 10.3, 11.5, 60, 63, 'metal', 0xa5aaad);
  caja(66, 68, 8.7, 9.7, 42, 44, 'metal', 0xa5aaad);
}
