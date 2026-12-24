export const medidas = { ancho: 21.2, fondo: 26.0, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5140, BRD = 0x74412f, BRL = 0xa5644a, CR = 0xcdc2a6, CRD = 0xb0a588;
  const WH = 0xe2e1da, SH = 0xc3c5c1, SHD = 0x8d918f, GL = 0x3d4a54, WOOD = 0x6e4228;
  const TILE = 0xa9674f, TILE2 = 0xbf8068, DARK = 0x1d1d1f;
  const X0 = 0.4, X1 = 20.7, ZB = 10.7;
  const P0 = 7.95, P1 = 12.95; // entrance recess

  // ---------- main volumes ----------
  caja(X0, P0, 0, 3.6, 0, ZB, 'ladrillo', BR);
  caja(P1, X1, 0, 3.6, 0, ZB, 'ladrillo', BR);
  caja(P0, P1, 0, 3.6, 0.9, ZB, 'ladrillo', BR);
  caja(X0, X1, 3.6, 10.3, 0, ZB, 'ladrillo', BR);

  // low rear wing
  caja(11.8, X1, 0, 4.2, ZB, 25.7, 'ladrillo', BR);
  caja(11.7, 20.8, 4.2, 4.4, ZB, 25.8, 'concreto', CRD);
  techo(11.8, X1, ZB, 25.7, 4.42, 'concreto', 0x8b8780);
  for (let i = 0; i < 4; i++) {
    const z = 12.6 + i * 3.4;
    ventana('izq', z, z + 1.5, 1.1, 2.9, 11.8, {vidrio: GL, marco: WH, nx: 2, ny: 2});
  }
  for (let i = 0; i < 3; i++) {
    const x = 13.0 + i * 2.8;
    ventana('fondo', x, x + 1.5, 1.1, 2.9, 25.7, {vidrio: GL, marco: WH, nx: 2, ny: 2});
  }

  // ---------- roof: hip on the left, gable on the right ----------
  const RY = 14.2, RZ = 5.6, EY = 10.3, EZ = 0.4, HX = 5.8, LX = 0.7;
  const roofY = z => EY + (z - EZ) / (RZ - EZ) * (RY - EY);
  const EB = 10.85, EBY = 10.25;
  cuad([LX, EY, EZ], [20.45, EY, EZ], [20.45, RY, RZ], [HX, RY, RZ], 'liso', TILE);
  cuad([LX, EBY, EB], [20.45, EBY, EB], [20.45, RY, RZ], [HX, RY, RZ], 'liso', TILE);
  cuad([LX, EY, EZ], [LX, EBY, EB], [HX, RY, RZ + 0.03], [HX, RY, RZ - 0.03], 'liso', TILE);
  for (let x = 1.1; x < 20.3; x += 0.4) {
    const t = Math.min(1, (x - LX) / (HX - LX));
    const zt = EZ + t * (RZ - EZ), yt = EY + t * (RY - EY);
    const zb = EB + t * (RZ - EB), yb = EBY + t * (RY - EBY);
    const h = 0.03;
    cuad([x, EY + h, EZ], [x + 0.16, EY + h, EZ], [x + 0.16, yt + h, zt], [x, yt + h, zt], 'liso', TILE2);
    cuad([x, EBY + h, EB], [x + 0.16, EBY + h, EB], [x + 0.16, yb + h, zb], [x, yb + h, zb], 'liso', TILE2);
  }
  caja(HX, 20.45, RY - 0.1, RY + 0.08, RZ - 0.12, RZ + 0.12, 'liso', TILE2);

  // right gable wall, raised above the tiles
  caja(20.4, X1, 10.3, 10.6, 0, ZB, 'ladrillo', BR);
  for (const x of [20.4, X1]) {
    cuad([x, 10.6, 0.4], [x, 14.3, 5.5], [x, 14.3, 5.7], [x, 10.6, ZB], 'ladrillo', x === X1 ? BRL : BR);
  }
  cuad([20.36, 10.61, 0.4], [20.76, 10.61, 0.4], [20.76, 14.32, 5.5], [20.36, 14.32, 5.5], 'concreto', CRD);
  cuad([20.36, 14.32, 5.5], [20.76, 14.32, 5.5], [20.76, 14.32, 5.7], [20.36, 14.32, 5.7], 'concreto', CRD);
  cuad([20.36, 14.32, 5.7], [20.76, 14.32, 5.7], [20.76, 10.61, ZB], [20.36, 10.61, ZB], 'concreto', CRD);
  cuad([20.74, 10.47, 0.4], [20.74, 10.61, 0.4], [20.74, 14.32, 5.5], [20.74, 14.18, 5.5], 'concreto', CRD);
  cuad([20.74, 14.18, 5.7], [20.74, 14.32, 5.7], [20.74, 10.61, ZB], [20.74, 10.47, ZB], 'concreto', CRD);

  // right party wall: weathered brick, repaired patches, attic openings
  pano('der', 0.55, ZB, 5.2, 10.6, X1 + 0.01, 'ladrillo', BRL);
  pano('der', 0.55, ZB, 0, 5.2, X1 + 0.01, 'ladrillo', 0xa67360);
  pano('der', 2.4, 4.6, 5.6, 8.5, X1 + 0.02, 'ladrillo', 0xb37d64);
  pano('der', 4.3, 4.5, 11.9, 12.6, X1 + 0.02, 'liso', DARK);
  pano('der', 5.9, 6.1, 11.9, 12.6, X1 + 0.02, 'liso', DARK);
  ventana('der', 7.1, 7.9, 10.6, 11.3, X1, {vidrio: 0x20262b, marco: BRD, grosor: 0.06});

  // ---------- cornice and parapet ----------
  caja(0.3, 20.8, 9.4, 9.65, -0.12, 0, 'concreto', CR);
  caja(0.2, 20.85, 9.8, 9.95, -0.6, 0.1, 'concreto', CR);
  caja(0.1, 20.95, 9.95, 10.1, -0.75, 0.1, 'concreto', CRD);
  caja(X0, X1, 9.65, 9.8, -0.1, 0, 'concreto', CR);
  for (let i = 0; i < 41; i++) {
    const x = 0.45 + i * 0.5;
    caja(x, x + 0.16, 9.65, 9.8, -0.5, -0.1, 'concreto', CR);
  }
  // return on the right corner
  caja(X1, 20.95, 9.65, 10.1, 0, 0.55, 'concreto', CR);
  // full return along the left side
  caja(0.28, X0, 9.4, 9.65, 0, ZB, 'concreto', CR);
  caja(0.12, X0, 9.8, 9.95, 0, ZB, 'concreto', CR);
  caja(0.05, X0, 9.95, 10.1, 0, ZB, 'concreto', CRD);
  for (let i = 0; i < 21; i++) {
    const z = 0.2 + i * 0.5;
    caja(0.17, X0, 9.65, 9.8, z, z + 0.16, 'concreto', CR);
  }
  // rear eave
  caja(X0, X1, 10.05, 10.25, ZB, 10.85, 'concreto', CRD);
  // brick parapet
  caja(X0, 20.4, 10.1, 10.6, 0, 0.35, 'ladrillo', BR);
  caja(X0, 0.7, 10.1, 10.6, 0.35, ZB, 'ladrillo', BR);
  caja(0.34, 20.76, 10.6, 10.7, -0.06, 0.41, 'concreto', CRD);
  caja(0.34, 0.76, 10.6, 10.7, 0.41, ZB, 'concreto', CRD);

  // ---------- arched brick dormers ----------
  for (const c of [2.9, 5.2, 10.45, 15.7, 18.2]) {
    const w = 0.75, z0 = 1.1, z1 = 2.9, yb = 11.55, rise = 0.33, n = 6;
    caja(c - w, c + w, 10.35, yb, z0, z1, 'ladrillo', BR);
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      const h0 = yb + 0.05 + rise * (1 - u0 * u0), h1 = yb + 0.05 + rise * (1 - u1 * u1);
      const a = c + u0 * (w + 0.08), b = c + u1 * (w + 0.08);
      cuad([a, h0, z0 - 0.12], [b, h1, z0 - 0.12], [b, h1, z1], [a, h0, z1], 'liso', 0x8c5746);
      cuad([a, yb - 0.04, z0 - 0.02], [b, yb - 0.04, z0 - 0.02], [b, h1, z0 - 0.02], [a, h0, z0 - 0.02], 'ladrillo', BRL);
      cuad([a, h0 - 0.1, z0 - 0.12], [b, h1 - 0.1, z0 - 0.12], [b, h1, z0 - 0.12], [a, h0, z0 - 0.12], 'liso', BRD);
    }
    ventana('frente', c - 0.5, c + 0.5, 10.85, 11.55, z0, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  }

  // ---------- chimneys ----------
  for (const c of [7.4, 13.5]) {
    caja(c - 0.65, c + 0.65, 10.4, 12.9, 1.4, 2.5, 'ladrillo', BR);
    caja(c - 0.72, c + 0.72, 12.9, 13.05, 1.33, 2.57, 'ladrillo', BRD);
    caja(c - 0.8, c + 0.8, 13.05, 13.22, 1.25, 2.65, 'ladrillo', BR);
    caja(c - 0.88, c + 0.88, 13.22, 13.36, 1.17, 2.73, 'concreto', 0x4c4845);
  }

  // ---------- brick quoins ----------
  for (let k = 0; k < 18; k++) {
    const y = 0.75 + k * 0.48;
    if (y > 3.1 && y < 4.05) continue;
    const y1 = y + 0.38;
    if (y1 > 9.4) continue;
    caja(X0 - 0.06, X0 + 0.55, y, y1, -0.08, 0.55, 'ladrillo', BRD);
    caja(X1 - 0.55, X1 + 0.06, y, y1, -0.08, 0.55, 'ladrillo', BRD);
    if (y > 4) {
      caja(7.3, 7.72, y, y1, -0.08, 0, 'ladrillo', BRD);
      caja(13.18, 13.6, y, y1, -0.08, 0, 'ladrillo', BRD);
    }
  }

  // ---------- upper windows ----------
  function postigo(a, b, y0, y1) {
    caja(a, b, y0, y1, -0.09, 0, 'liso', SH);
    const n = 9, d = (y1 - y0 - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.1 + i * d;
      pano('frente', a + 0.06, b - 0.06, y, y + d * 0.42, -0.1, 'liso', SHD);
    }
  }
  function hueco(c, y0, y1) {
    const w = 0.55, n = 4, rise = 0.16;
    ventana('frente', c - w, c + w, y0, y1, 0, {vidrio: GL, marco: WH, grosor: 0.08, nx: 2, ny: 3});
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      const h0 = y1 + 0.02 + rise * (1 - u0 * u0), h1 = y1 + 0.02 + rise * (1 - u1 * u1);
      cuad([c + u0 * w, y1 - 0.02, -0.05], [c + u1 * w, y1 - 0.02, -0.05],
           [c + u1 * w, h1, -0.05], [c + u0 * w, h0, -0.05], 'liso', WH);
    }
    caja(c - 0.08, c + 0.08, y1 + 0.16, y1 + 0.34, -0.07, 0, 'concreto', CR);
    postigo(c - 1.03, c - 0.58, y0, y1 + 0.03);
    postigo(c + 0.58, c + 1.03, y0, y1 + 0.03);
  }
  const lados = [1.98, 4.1, 6.22, 14.7, 16.8, 18.95];
  const centro = [8.95, 11.95];
  for (const c of lados) {
    hueco(c, 4.85, 6.4);
    caja(c - 0.68, c + 0.68, 4.75, 4.85, -0.14, 0, 'concreto', CR);
  }
  for (const c of lados.concat(centro)) {
    hueco(c, 7.5, 9.02);
    caja(c - 0.68, c + 0.68, 7.4, 7.5, -0.14, 0, 'concreto', CR);
  }
  for (const c of centro) hueco(c, 4.05, 6.4);
  // grooved brick courses of the central bay
  for (let i = 0; i < 5; i++) {
    const y = 7.7 + i * 0.34;
    caja(10.02, 10.88, y, y + 0.07, -0.04, 0, 'ladrillo', BRD);
  }

  // ---------- stone band above the ground floor ----------
  caja(0.3, 20.8, 3.6, 3.88, -0.12, 0, 'concreto', CR);
  caja(0.24, 20.86, 3.88, 4.0, -0.2, 0, 'concreto', CRD);
  caja(X1, 20.86, 3.6, 4.0, 0, 0.55, 'concreto', CR);
  caja(0.24, X0, 3.6, 4.0, 0, 0.55, 'concreto', CR);

  // ---------- portico and balcony ----------
  caja(7.75, 13.15, 3.6, 4.02, -1.1, 0, 'concreto', CR);
  caja(7.68, 13.22, 3.9, 4.04, -1.18, 0, 'concreto', CRD);
  baranda('frente', 7.8, 13.1, 4.04, -1.05, {alto: 0.95, color: DARK, cada: 0.14});
  baranda('izq', -1.05, 0, 4.04, 7.8, {alto: 0.95, color: DARK, cada: 0.14});
  baranda('der', -1.05, 0, 4.04, 13.1, {alto: 0.95, color: DARK, cada: 0.14});
  for (const c of [8.2, 12.7]) {
    const z = -0.75, r = 0.21, n = 10;
    caja(c - 0.3, c + 0.3, 0, 0.3, z - 0.3, z + 0.3, 'concreto', CR);
    caja(c - 0.29, c + 0.29, 3.42, 3.6, z - 0.29, z + 0.29, 'concreto', CR);
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, t = r * 0.86;
      cuad([c + r * Math.cos(a), 0.3, z + r * Math.sin(a)], [c + r * Math.cos(b), 0.3, z + r * Math.sin(b)],
           [c + t * Math.cos(b), 3.42, z + t * Math.sin(b)], [c + t * Math.cos(a), 3.42, z + t * Math.sin(a)], 'concreto', CR);
    }
  }
  caja(P0, P1, 0, 0.14, -0.4, 0.9, 'concreto', CRD);
  caja(P0 - 0.15, P0 + 0.12, 0, 3.6, -0.1, 0.12, 'concreto', CR);
  caja(P1 - 0.12, P1 + 0.15, 0, 3.6, -0.1, 0.12, 'concreto', CR);
  // timber entrance with sidelights and fanlight
  caja(9.2, 11.7, 0.14, 3.2, 0.8, 0.9, 'liso', WOOD);
  ventana('frente', 9.3, 9.85, 0.8, 2.4, 0.8, {vidrio: GL, marco: WOOD});
  ventana('frente', 11.05, 11.6, 0.8, 2.4, 0.8, {vidrio: GL, marco: WOOD});
  ventana('frente', 9.95, 10.95, 0.25, 2.4, 0.8, {vidrio: 0x2c3238, marco: 0x8a5632, nx: 2, ny: 1, grosor: 0.1});
  ventana('frente', 9.3, 11.6, 2.5, 3.1, 0.8, {vidrio: GL, marco: WOOD, nx: 4, ny: 1});

  // ---------- shopfronts ----------
  function zocalo(a, b) { caja(a, b, 0, 0.7, -0.1, 0, 'concreto', CR); }
  function vitrina(a, b, y1) {
    zocalo(a, b);
    ventana('frente', a, b, 0.7, y1, 0, {vidrio: 0x2f3a41, marco: WOOD, grosor: 0.11, saliente: 0.08, nx: 1, ny: 1});
  }
  function puerta(a, b, y1) {
    caja(a, b, 0, 0.1, -0.12, 0, 'concreto', CRD);
    ventana('frente', a, b, 0.1, 2.4, 0, {vidrio: 0x22292e, marco: WOOD, grosor: 0.13, saliente: 0.08, nx: 2, ny: 1});
    ventana('frente', a, b, 2.4, y1, 0, {vidrio: 0x2f3a41, marco: WOOD, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
  }
  function pilastra(a, b) {
    caja(a, b, 0, 3.6, -0.14, 0, 'concreto', CR);
    caja(a - 0.04, b + 0.04, 0, 0.7, -0.18, 0, 'concreto', CRD);
  }
  // left premises
  zocalo(X0 - 0.05, 1.05);
  pilastra(1.05, 1.3);
  vitrina(1.3, 2.4, 2.9);
  pilastra(2.4, 2.65);
  puerta(2.65, 3.95, 2.9);
  pilastra(3.95, 4.2);
  vitrina(4.2, 5.3, 2.9);
  pilastra(5.3, 5.55);
  vitrina(5.55, 6.65, 2.9);
  pilastra(6.65, 6.9);
  zocalo(6.9, 7.75);
  caja(1.3, 6.65, 2.95, 3.55, -0.1, 0, 'liso', DARK);
  aviso('frente', 2.65, 5.3, 2.98, 3.52, -0.16, 'BARBERIA', {fondo: 0x1d1d1f, tinta: 0xe8e6df});
  // barber pole beside the portico
  caja(7.2, 7.38, 1.3, 2.4, -0.26, 0, 'liso', 0xe6e6e6);
  for (let i = 0; i < 4; i++) {
    const y = 1.36 + i * 0.27;
    pano('frente', 7.2, 7.38, y, y + 0.1, -0.27, 'liso', i % 2 ? 0x27488f : 0xb3262b);
  }
  // right premises
  zocalo(13.15, 14.0);
  pilastra(14.0, 14.25);
  vitrina(14.25, 15.35, 2.9);
  pilastra(15.35, 15.6);
  vitrina(15.6, 16.65, 2.9);
  pilastra(16.65, 16.9);
  puerta(16.9, 18.2, 2.9);
  pilastra(18.2, 18.45);
  vitrina(18.45, 19.7, 2.9);
  pilastra(19.7, 19.95);
  zocalo(19.95, X1 + 0.05);
  caja(14.25, 19.7, 2.95, 3.55, -0.1, 0, 'liso', DARK);
  caja(16.55, 18.55, 2.75, 3.7, -0.32, 0, 'liso', 0xc99a2e);
  aviso('frente', 16.63, 18.47, 2.83, 3.62, -0.33, 'KANFE', {fondo: 0x1a1613, tinta: 0xe0a62f});

  // ---------- left side (driveway) ----------
  caja(X0 - 0.08, X0, 0, 0.7, 0.55, ZB, 'concreto', CR);
  for (const z of [2.6, 5.4, 8.2]) {
    for (const y of [4.85, 7.5]) {
      ventana('izq', z - 0.5, z + 0.5, y, y + 1.5, X0, {vidrio: GL, marco: WH, nx: 2, ny: 3});
      caja(X0 - 0.12, X0, y - 0.1, y, z - 0.62, z + 0.62, 'concreto', CR);
    }
  }
  ventana('izq', 4.9, 5.9, 1.3, 2.8, X0, {vidrio: GL, marco: WH, nx: 2, ny: 2});

  // ---------- back ----------
  for (let i = 0; i < 7; i++) {
    const c = 2.0 + i * 2.8;
    for (const y of [4.95, 7.6]) {
      ventana('fondo', c - 0.55, c + 0.55, y, y + 1.45, ZB, {vidrio: GL, marco: WH, nx: 2, ny: 2});
      caja(c - 0.65, c + 0.65, y - 0.1, y, ZB, ZB + 0.1, 'concreto', CR);
    }
    if (c < 11) ventana('fondo', c - 0.55, c + 0.55, 1.1, 2.7, ZB, {vidrio: GL, marco: WH, nx: 2, ny: 2});
  }
}
