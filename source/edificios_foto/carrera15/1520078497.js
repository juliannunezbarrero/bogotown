export const medidas = { ancho: 13.4, fondo: 31.2, alto: 7.15 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, D = 31.2;
  const BLANCO = 0xe6e7e6, BLANCO2 = 0xd3d6d7, ZOCALO = 0x8b8984, TEJA = 0xc9cdce, NERV = 0xaeb4b6;
  const MADERA = 0x3b2c25, LISTON = 0x59443a, NEGRO = 0x1d1e20, VID = 0x39454b, LETRA = 0xf3f3f0;
  const xa = 4.35, xb = 8.1; // entrance bay

  // ---------- main volumes ----------
  caja(0, W, 0, 4.2, 1.4, D, 'liso', BLANCO);
  caja(0, xa, 0, 4.5, 0, 1.4, 'liso', BLANCO);
  caja(xb, W, 0, 4.5, 0, 1.4, 'liso', BLANCO);
  caja(xa, xb, 2.65, 4.5, 0, 1.4, 'liso', BLANCO);
  // entrance soffit
  cuad([xa, 2.64, 0], [xb, 2.64, 0], [xb, 2.64, 1.4], [xa, 2.64, 1.4], 'liso', 0xb9b2a6);

  // projecting coping along the front, side and rear parapets
  caja(0, W, 4.5, 4.72, -0.25, 0.3, 'liso', 0xf0f1f0);
  caja(0, W, 4.42, 4.5, -0.12, 0.02, 'liso', BLANCO2);
  cuad([0, 4.5, -0.25], [W, 4.5, -0.25], [W, 4.5, 0], [0, 4.5, 0], 'liso', BLANCO2);
  caja(0, 0.15, 4.2, 4.45, 0.3, D, 'liso', BLANCO2);
  caja(W - 0.15, W, 4.2, 4.45, 0.3, D, 'liso', BLANCO2);
  caja(0.15, W - 0.15, 4.2, 4.45, D - 0.15, D, 'liso', BLANCO2);

  // ---------- plinth and entrance steps ----------
  caja(0, xa, 0, 0.3, -0.05, 0.02, 'concreto', ZOCALO);
  caja(xb, W, 0, 0.3, -0.05, 0.02, 'concreto', ZOCALO);
  caja(1.75, 12.0, 0, 0.13, -0.6, 0, 'concreto', 0x96938c);
  caja(xa, xb, 0, 0.26, -0.3, 1.4, 'concreto', 0xa29e96);

  // ---------- left service door with black metal gate ----------
  pano('frente', 0.5, 1.65, 0.05, 2.35, -0.055, 'liso', 0x55585a);
  for (const x of [0.5, 0.78, 1.04, 1.32, 1.6]) caja(x, x + 0.05, 0.05, 2.35, -0.11, -0.05, 'metal', NEGRO);
  for (const y of [0.05, 0.45, 0.85, 1.25, 1.65, 2.05, 2.3]) caja(0.5, 1.65, y, y + 0.05, -0.12, -0.05, 'metal', NEGRO);

  // ---------- shop windows ----------
  ventana('frente', 1.85, 4.05, 0.32, 2.62, 0, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 8.6, 11.95, 0.32, 2.62, 0, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});

  // ---------- recessed entrance ----------
  ventana('frente', xa + 0.05, xb - 0.05, 0.26, 2.62, 1.4, {vidrio: 0x4a4038, marco: 0x2a2523, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
  caja(xa, xa + 0.07, 0.26, 2.65, -0.03, 0.06, 'metal', NEGRO);
  caja(xb - 0.07, xb, 0.26, 2.65, -0.03, 0.06, 'metal', NEGRO);

  // ---------- slatted timber sign panel ----------
  caja(xa, xb, 2.65, 4.42, -0.1, 0, 'liso', MADERA);
  const n = 30, paso = (xb - xa) / n;
  for (let i = 0; i < n; i++) {
    const x = xa + i * paso + 0.025;
    caja(x, x + paso * 0.55, 2.67, 4.4, -0.15, -0.1, 'liso', LISTON);
  }
  caja(xa, xb, 2.6, 2.67, -0.16, 0, 'metal', NEGRO);

  // white letters
  const zl = -0.165, y0 = 3.0, y1 = 4.1;
  const trazo = (ax, ay, bx, by, g) =>
    cuad([ax, ay, zl], [ax + g, ay, zl], [bx + g, by, zl], [bx, by, zl], 'liso', LETRA);
  // A
  trazo(4.95, y0, 5.33, y1, 0.2);
  trazo(5.71, y0, 5.33, y1, 0.2);
  cuad([5.14, 3.28, zl], [5.72, 3.28, zl], [5.66, 3.44, zl], [5.2, 3.44, zl], 'liso', LETRA);
  // K
  caja(6.15, 6.34, y0, y1, zl, -0.1, 'liso', LETRA);
  trazo(6.34, 3.5, 6.78, y1, 0.23);
  trazo(6.8, y0, 6.4, 3.6, 0.23);
  // I
  caja(7.25, 7.44, y0, y1, zl, -0.1, 'liso', LETRA);

  // ---------- small facade details ----------
  caja(8.26, 8.46, 2.4, 2.62, -0.03, 0, 'liso', 0x3d4a96);      // address plaque
  caja(12.2, 12.6, 4.08, 4.24, -0.22, 0, 'metal', 0x4a4d50);    // floodlight
  caja(0.1, 0.18, 0.3, 4.42, -0.08, 0, 'metal', 0xc4c7c8);      // downpipe
  caja(0.25, 4.2, 4.2, 4.24, -0.03, 0, 'liso', 0x9a9d9e);       // cable tray
  caja(8.3, 12.2, 4.2, 4.24, -0.03, 0, 'liso', 0x9a9d9e);

  // ---------- front roof: ridge parallel to street, hipped at right ----------
  const L = 0.15, R = W - 0.15, zf = 0.3, zr = 10, zv = 20, ye = 4.2, yr = 6.9, xh = 10.4;
  cuad([L, ye, zf], [R, ye, zf], [xh, yr, zr], [L, yr, zr], 'metal', TEJA);
  cuad([L, ye, zv], [R, ye, zv], [xh, yr, zr], [L, yr, zr], 'metal', TEJA);
  cuad([R, ye, zf], [xh, yr, zr], [R, ye, zv], [R, ye, zr], 'metal', 0xbfc4c6);
  cuad([L, ye, zf], [L, yr, zr], [L, ye, zv], [L, ye, zr], 'liso', BLANCO2);
  for (let x = 0.5; x < 13; x += 0.45) {
    const t = x <= xh ? 1 : (R - x) / (R - xh);
    const yt = ye + (yr - ye) * t + 0.025;
    inclinado(x, x + 0.06, ye + 0.025, zf, yt, zf + (zr - zf) * t, 'metal', NERV);
    inclinado(x, x + 0.06, ye + 0.025, zv, yt, zv - (zv - zr) * t, 'metal', NERV);
  }
  caja(L, xh, yr - 0.06, yr + 0.05, zr - 0.15, zr + 0.15, 'metal', BLANCO2);

  // ---------- raised clerestory volume ----------
  const c0 = 4.7, c1 = 9.2, cz = 3.5, cb = 8;
  caja(c0, c1, 4.2, 6.15, cz, cb, 'liso', BLANCO);
  ventana('frente', c0 + 0.2, c1 - 0.2, 5.4, 5.98, cz, {vidrio: 0x55636a, marco: 0xe2e4e4, grosor: 0.05, saliente: 0.04, nx: 6, ny: 1});
  inclinado(c0 - 0.2, c1 + 0.25, 6.15, cz - 0.35, 7.1, cb, 'metal', 0xd2d6d7);
  inclinado(c0 - 0.2, c1 + 0.25, 6.8, zr, 7.1, cb, 'metal', TEJA);
  for (const x of [c0, c1]) {
    cuad([x, 6.15, cz], [x, 7.08, cb], [x, 6.15, cb], [x, 6.15, 6], 'liso', BLANCO2);
    cuad([x, 6.0, cb], [x, 7.08, cb], [x, 6.8, zr], [x, 6.0, zr], 'liso', BLANCO2);
  }
  caja(c0 - 0.2, c1 + 0.25, 6.05, 6.17, cz - 0.38, cz + 0.02, 'metal', 0x4b4e50);
  // dark verge flashing on both sides
  for (const x of [c0 - 0.2, c1 + 0.13])
    inclinado(x, x + 0.12, 6.18, cz - 0.35, 7.13, cb, 'metal', 0x4b4e50);
  for (let x = c0 + 0.2; x < c1; x += 0.45)
    inclinado(x, x + 0.05, 6.17, cz - 0.35, 7.12, cb, 'metal', NERV);

  // ---------- rear roof ----------
  const zm = 25.5, y2 = 6.1, ze = D - 0.15;
  inclinado(L, R, ye, zv, y2, zm, 'metal', TEJA);
  inclinado(L, R, ye, ze, y2, zm, 'metal', TEJA);
  for (const x of [L, R])
    cuad([x, ye, zv], [x, y2, zm], [x, ye, ze], [x, ye, zm], 'liso', BLANCO2);
  for (let x = 0.6; x < 13; x += 0.9) {
    inclinado(x, x + 0.06, ye + 0.025, zv, y2 + 0.025, zm, 'metal', NERV);
    inclinado(x, x + 0.06, ye + 0.025, ze, y2 + 0.025, zm, 'metal', NERV);
  }
  caja(L, R, y2 - 0.06, y2 + 0.05, zm - 0.15, zm + 0.15, 'metal', BLANCO2);

  // ---------- back facade (inferred); sides are blank party walls ----------
  ventana('fondo', 1.2, 3.6, 1.3, 2.7, D, {vidrio: VID, marco: 0x6d7173, saliente: 0, nx: 3, ny: 1});
  ventana('fondo', 9.6, 12.0, 1.3, 2.7, D, {vidrio: VID, marco: 0x6d7173, saliente: 0, nx: 3, ny: 1});
  pano('fondo', 5.9, 7.5, 0, 2.4, D, 'metal', 0x5b5f62);
}
