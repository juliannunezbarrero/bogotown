export const medidas = { ancho: 13.0, fondo: 23.7, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, ROJO = 0xc0393b, GRIS = 0x8b8e90, OSCURO = 0x2b2e31;
  const ACERO = 0xc3c5c3, VID = 0x5c6a70, VIDOSC = 0x343d42, MARCO = 0xb9bcbc;
  const X0 = 0.05, X1 = 12.9, ZB = 23.6;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.7, 1.4, ZB, 'liso', BLANCO);
  caja(X0, X1, 3.7, 10.0, 0.5, ZB, 'liso', BLANCO);
  // ground-floor shopfront blocks, leaving the entrance recessed
  caja(0.75, 3.3, 0, 3.7, 0.5, 1.4, 'liso', BLANCO);
  caja(5.9, 12.25, 0, 3.7, 0.5, 1.4, 'liso', BLANCO);

  // ---------- red portal frame ----------
  caja(X0, 0.75, 0, 6.7, 0, 1.4, 'liso', ROJO);
  caja(5.25, 5.9, 0, 6.7, 0, 1.4, 'liso', ROJO);
  caja(12.25, X1, 0, 6.7, 0, 1.4, 'liso', ROJO);
  caja(X0, X1, 6.7, 7.9, 0, 0.5, 'liso', ROJO);

  // ---------- white top storey ----------
  caja(X0, X1, 7.9, 10.0, 0.08, 0.5, 'liso', BLANCO);
  caja(X0, X1, 9.92, 10.05, 0.0, 0.5, 'metal', GRIS);

  // small black-framed window
  ventana('frente', 0.95, 2.2, 8.2, 9.6, 0.08, {vidrio: VID, marco: 0x1f2022, grosor: 0.14, saliente: 0.14, nx: 2, ny: 2});
  // long sliding windows
  ventana('frente', 2.7, 5.75, 8.25, 9.65, 0.08, {vidrio: 0x9aa7ab, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 6.15, 9.1, 8.25, 9.65, 0.08, {vidrio: VIDOSC, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 9.1, 12.2, 8.25, 9.65, 0.08, {vidrio: 0x7f8d92, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
  caja(2.6, 5.85, 8.13, 8.23, -0.04, 0.08, 'liso', 0xc9c9c5);
  caja(6.05, 12.3, 8.13, 8.23, -0.04, 0.08, 'liso', 0xc9c9c5);

  // ---------- double-height glazing ----------
  caja(0.75, 5.25, 3.6, 3.95, 0.3, 0.5, 'liso', 0xd2d3d0);
  caja(5.9, 12.25, 3.6, 3.95, 0.3, 0.5, 'liso', 0xd2d3d0);
  ventana('frente', 0.75, 5.25, 3.95, 6.7, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 2});
  ventana('frente', 5.9, 12.25, 3.95, 6.7, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 5, ny: 2});

  // ground floor
  caja(0.75, 3.3, 0, 0.4, 0.4, 0.5, 'concreto', 0xb9b8b2);
  caja(5.9, 12.25, 0, 0.4, 0.4, 0.5, 'concreto', 0xb9b8b2);
  ventana('frente', 0.8, 3.25, 0.4, 3.6, 0.5, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.95, 12.2, 0.4, 3.6, 0.5, {vidrio: VIDOSC, marco: MARCO, nx: 5, ny: 1});
  // display poster
  pano('frente', 2.2, 3.05, 0.6, 2.2, 0.45, 'liso', 0xd8cfc6);
  // entrance: step, glass doors, transom
  caja(3.3, 5.25, 0, 0.15, 0.4, 1.4, 'concreto', 0xa8a7a2);
  ventana('frente', 3.35, 5.2, 0.15, 2.6, 1.4, {vidrio: 0x262d31, marco: 0x8f9394, nx: 2, ny: 1});
  ventana('frente', 3.35, 5.2, 2.6, 3.6, 1.4, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  caja(4.18, 4.22, 0.95, 1.6, 1.28, 1.4, 'metal', 0xd5d7d8);
  caja(4.33, 4.37, 0.95, 1.6, 1.28, 1.4, 'metal', 0xd5d7d8);

  // ---------- ESTRA sign with its swoosh ----------
  aviso('frente', 2.15, 4.25, 7.02, 7.84, -0.04, 'ESTRA', {fondo: ROJO, tinta: 0xf0f0ee});
  const n = 14, cx = 3.25, cy = 7.36, rx = 1.12, ry = 0.42;
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI * (1.0 + 1.2 * i / n), t1 = Math.PI * (1.0 + 1.2 * (i + 1) / n);
    const g0 = 0.015 + 0.055 * Math.sin(Math.PI * i / n);
    const g1 = 0.015 + 0.055 * Math.sin(Math.PI * (i + 1) / n);
    const q = (t, g) => [cx + (rx - g) * Math.cos(t), cy + (ry - g) * Math.sin(t), -0.06];
    cuad(q(t0, 0), q(t1, 0), q(t1, g1), q(t0, g0), 'liso', 0xe6e6e4);
  }

  // ---------- attic below the sloping roof ----------
  const yr = (x, z) => 11.4 - 0.035 * x - 0.02 * z;
  const za = 0.65;
  cuad([X0, 10, za], [X1, 10, za], [X1, yr(X1, za), za], [X0, yr(X0, za), za], 'metal', 0x53585a);
  cuad([X0, 10, ZB], [X1, 10, ZB], [X1, yr(X1, ZB), ZB], [X0, yr(X0, ZB), ZB], 'liso', BLANCO);
  cuad([X0, 10, 0.1], [X0, 10, ZB], [X0, yr(X0, ZB), ZB], [X0, yr(X0, 0.1), 0.1], 'metal', 0x767b7e);
  cuad([X1, 10, 0.1], [X1, 10, ZB], [X1, yr(X1, ZB), ZB], [X1, yr(X1, 0.1), 0.1], 'liso', BLANCO);

  // exposed steel truss
  const zt = 0.18, np = 8, tx0 = 0.1, tx1 = 12.85, dx = (tx1 - tx0) / np;
  const barra = (xa, ya, xb, yb, w, z, c) => {
    const l = Math.hypot(xb - xa, yb - ya), ux = -(yb - ya) / l * w / 2, uy = (xb - xa) / l * w / 2;
    cuad([xa + ux, ya + uy, z], [xb + ux, yb + uy, z], [xb - ux, yb - uy, z], [xa - ux, ya - uy, z], 'metal', c);
  };
  caja(tx0, tx1, 10.05, 10.17, 0.12, 0.3, 'metal', ACERO);
  barra(tx0, yr(tx0, zt) - 0.07, tx1, yr(tx1, zt) - 0.07, 0.14, zt - 0.03, ACERO);
  for (let i = 0; i <= np; i++) {
    const x = tx0 + i * dx;
    const a = Math.max(tx0, x - 0.05), b = Math.min(tx1, x + 0.05);
    caja(a, b, 10.05, yr(x, zt), 0.14, 0.26, 'metal', ACERO);
    if (i < np) {
      const xb = x + dx;
      barra(x, 10.14, xb, yr(xb, zt) - 0.08, 0.11, zt - 0.05, ACERO);
      barra(x, yr(x, zt) - 0.08, xb, 10.14, 0.11, zt - 0.06, 0xb4b7b6);
    }
  }

  // ---------- roof slab ----------
  const rx0 = 0, rx1 = 13, rz0 = -0.5, rz1 = 23.7, e = 0.15;
  const P = (x, z, d) => [x, yr(x, z) + d, z];
  cuad(P(rx0, rz0, e), P(rx1, rz0, e), P(rx1, rz1, e), P(rx0, rz1, e), 'metal', 0x9a9d9e);
  cuad(P(rx0, rz0, 0), P(rx1, rz0, 0), P(rx1, rz1, 0), P(rx0, rz1, 0), 'metal', 0x6e7274);
  cuad(P(rx0, rz0, 0), P(rx1, rz0, 0), P(rx1, rz0, e), P(rx0, rz0, e), 'metal', 0x74787a);
  cuad(P(rx0, rz1, 0), P(rx1, rz1, 0), P(rx1, rz1, e), P(rx0, rz1, e), 'metal', 0x74787a);
  cuad(P(rx0, rz0, 0), P(rx0, rz1, 0), P(rx0, rz1, e), P(rx0, rz0, e), 'metal', 0x74787a);
  cuad(P(rx1, rz0, 0), P(rx1, rz1, 0), P(rx1, rz1, e), P(rx1, rz0, e), 'metal', 0x74787a);
  // sheet seams
  for (let i = 1; i < 24; i++) {
    const z = i;
    cuad(P(rx0, z, e + 0.015), P(rx1, z, e + 0.015), P(rx1, z + 0.08, e + 0.015), P(rx0, z + 0.08, e + 0.015), 'metal', 0x818587);
  }
  // rafter ends under the eave
  for (let i = 0; i <= np; i++) {
    const x = Math.min(12.78, Math.max(0.15, tx0 + i * dx));
    caja(x - 0.05, x + 0.05, yr(x, 0) - 0.12, yr(x, 0) + 0.05, -0.42, 0.65, 'metal', GRIS);
  }

  // ---------- right side ----------
  ventana('der', 1.1, 2.5, 8.2, 9.65, X1, {vidrio: VIDOSC, marco: 0x4a4d4f, nx: 2, ny: 1});
  pano('der', 1.4, ZB, 0, 0.5, X1 + 0.02, 'concreto', 0xa9a8a3);

  // ---------- back ----------
  rejilla(0.6, 12.4, 4.2, 9.7, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.55});
  pano('fondo', 1.2, 4.2, 0, 3.0, ZB + 0.03, 'metal', 0x7c8184);
  ventana('fondo', 6.0, 7.1, 0.05, 2.4, ZB, {vidrio: VIDOSC, marco: OSCURO});
  ventana('fondo', 8.2, 11.6, 1.2, 2.8, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
}
