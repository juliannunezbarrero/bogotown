export const medidas = { ancho: 37.8, fondo: 25, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272b, GRIS = 0x4b4e53, BLANCO = 0xd6d4ce, CLARO = 0xb9b8b3;
  const ROJO = 0xb3202a, VID = 0x5f7378, VOSC = 0x2f3b42, MARCO = 0xc4c8c8, BAR = 0xa9bdbb;
  const X0 = 0.3, X1 = 37.5, ZB = 24.7;

  // underside of projecting slabs
  const soffit = (x0, x1, z0, z1, y, color) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 3.3, 2.4, ZB, 'liso', GRIS);
  caja(X0, X1, 3.3, 11.0, 1.8, ZB, 'liso', GRIS);
  caja(X0, X1, 11.0, 14.2, 2.4, ZB, 'liso', CLARO);

  // ---------- Projecting slabs ----------
  caja(X0, X1, 3.3, 3.9, 0.2, 1.8, 'liso', NEGRO);
  soffit(X0, X1, 0.2, 2.4, 3.29, 0x8d8e8c);
  caja(4.4, 36.4, 7.0, 7.5, 0.2, 1.8, 'liso', BLANCO);
  soffit(4.4, 36.4, 0.2, 1.8, 6.99, BLANCO);
  caja(X0, 23, 10.35, 11.0, 0.1, 1.8, 'liso', NEGRO);
  caja(23, X1, 10.4, 11.0, 0.2, 1.8, 'liso', BLANCO);
  soffit(4.4, 36.4, 0.2, 1.8, 10.34, BLANCO);

  // ---------- Large white roof slab ----------
  caja(0, 37.8, 14.2, 15.5, 0, 25, 'liso', BLANCO);
  soffit(0, 37.8, 0, 2.4, 14.19, 0xc6c4be);
  pano('frente', 0, 37.8, 14.2, 14.32, -0.01, 'liso', 0x9b9a96);
  techo(0.4, 37.4, 0.4, 24.6, 15.52, 'concreto', 0x9a9994);

  // ---------- Left black portal with red panel ----------
  caja(X0, 1.3, 3.3, 10.35, 0.1, 1.8, 'liso', NEGRO);
  caja(1.3, 4.1, 3.9, 10.35, 0.8, 1.8, 'liso', ROJO);
  caja(4.1, 4.4, 3.9, 10.35, 0.2, 1.8, 'liso', NEGRO);
  for (let i = 1; i < 4; i++) {
    pano('frente', 1.3, 4.1, 3.9 + i * 1.6, 3.94 + i * 1.6, 0.78, 'liso', 0x7d161e);
  }

  // ---------- Right dark end wall ----------
  caja(36.4, X1, 3.9, 10.4, 0.2, 1.8, 'liso', GRIS);

  // ---------- Second and third floor glazing ----------
  const pisos = [[3.95, 6.95], [7.55, 10.3]];
  for (const [y0, y1] of pisos) {
    rejilla(4.5, 36.3, y0, y1, 9, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, 1.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, grosor: 0.08});
    }, {margenX: 0.04, margenY: 0});
  }
  for (const y of [3.9, 7.5]) {
    baranda('frente', 4.4, 26.4, y, 0.3, {alto: 1.1, color: MARCO, vidrio: BAR});
    baranda('frente', 33.2, 36.4, y, 0.3, {alto: 1.1, color: MARCO, vidrio: BAR});
  }
  // slim posts behind the balustrades
  for (const x of [10.4, 17.4, 24.4]) {
    caja(x - 0.12, x + 0.12, 3.9, 7.0, 0.9, 1.14, 'metal', BLANCO);
    caja(x - 0.12, x + 0.12, 7.5, 10.35, 0.9, 1.14, 'metal', BLANCO);
  }

  // ---------- Top floor: set back, red columns ----------
  const cols = [0.6, 3.4, 10.4, 17.4, 24.4, 31.4, 37.2];
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i] + 0.25, b = cols[i + 1] - 0.25;
    const n = Math.max(1, Math.round((b - a) / 1.6));
    ventana('frente', a, b, 11.1, 14.05, 2.4, {vidrio: VOSC, marco: MARCO, nx: n, ny: 1, grosor: 0.08});
  }
  for (const x of cols) {
    caja(x - 0.2, x + 0.2, 11.0, 14.2, 1.95, 2.4, 'liso', ROJO);
  }
  baranda('frente', 0.4, 37.4, 11.0, 0.35, {alto: 1.1, color: MARCO, vidrio: BAR});
  baranda('izq', 0.35, 2.4, 11.0, 0.4, {alto: 1.1, color: MARCO, vidrio: BAR});
  baranda('der', 0.35, 2.4, 11.0, 37.4, {alto: 1.1, color: MARCO, vidrio: BAR});

  // ---------- Ground floor ----------
  const gcols = [3.4, 10.4, 17.4, 24.4, 31.4];
  for (const x of gcols) caja(x - 0.2, x + 0.2, 0, 3.3, 0.7, 1.1, 'liso', ROJO);
  const tramos = [[0.6, 3.3], [3.5, 10.3], [10.5, 17.3], [21.5, 24.3], [24.5, 31.3], [31.5, 34.8]];
  for (const [a, b] of tramos) {
    ventana('frente', a, b, 0.15, 3.15, 2.4, {vidrio: VOSC, marco: 0x6a6e72, nx: Math.max(2, Math.round((b - a) / 1.7)), ny: 1});
  }
  // entrance
  caja(17.4, 17.7, 0, 3.3, 2.1, 2.4, 'liso', BLANCO);
  caja(21.1, 21.4, 0, 3.3, 2.1, 2.4, 'liso', BLANCO);
  ventana('frente', 17.75, 21.05, 2.45, 3.2, 2.4, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('frente', 17.75, 19.38, 0.03, 2.4, 2.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 19.42, 21.05, 0.03, 2.4, 2.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(19.2, 19.27, 0.9, 1.6, 2.28, 2.4, 'metal', 0xe0e0e0);
  caja(19.53, 19.6, 0.9, 1.6, 2.28, 2.4, 'metal', 0xe0e0e0);
  // white wall at the right end
  caja(35, X1, 0, 3.3, 0.4, 2.4, 'liso', BLANCO);

  // ---------- Large etched glass logo ----------
  caja(26.4, 33.2, 3.9, 10.4, 0.1, 0.2, 'vidrio', 0x91a5a3);
  const ZL = 0.075, TINTA = 0xdfe8e5;
  for (const x of [26.4, 33.12]) caja(x, x + 0.08, 3.9, 10.4, 0.06, 0.2, 'metal', MARCO);
  for (const x of [28.1, 29.8, 31.5]) pano('frente', x - 0.02, x + 0.02, 3.9, 10.4, 0.092, 'metal', 0x748684);
  pano('frente', 26.48, 33.12, 7.13, 7.17, 0.092, 'metal', 0x748684);
  const trazo = (xa, ya, xb, yb, w) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, ZL], [xb + nx, yb + ny, ZL], [xb - nx, yb - ny, ZL], [xa - nx, ya - ny, ZL], 'liso', TINTA);
  };
  const linea = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w);
  };
  // guard's tall hat
  linea([[28.4, 7.5], [27.4, 9.0], [27.7, 9.45], [30.6, 9.5], [31.9, 9.35], [32.2, 8.9], [31.4, 7.9]], 0.2);
  linea([[28.4, 7.5], [29.6, 8.0], [31.4, 7.9]], 0.18);
  // face in profile
  linea([[31.3, 7.9], [31.35, 7.3], [31.75, 6.85], [31.4, 6.7], [31.45, 6.3], [31.0, 6.0], [30.3, 6.05]], 0.16);
  // chin strap, neck and shoulders
  linea([[29.6, 8.0], [29.8, 7.0], [30.3, 6.05], [30.2, 5.6]], 0.16);
  linea([[28.4, 7.5], [28.5, 6.5], [27.4, 5.7]], 0.2);
  cuad([28.7, 7.5, ZL], [29.45, 7.8, ZL], [29.6, 6.9, ZL], [28.8, 6.5, ZL], 'liso', TINTA);
  cuad([27.5, 5.6, ZL], [28.7, 6.3, ZL], [30.0, 5.9, ZL], [30.4, 5.6, ZL], 'liso', TINTA);
  aviso('frente', 27.2, 32.4, 9.68, 10.25, ZL, 'HOME', {fondo: 0x91a5a3, tinta: 0xf0f4f2});
  aviso('frente', 27.0, 32.6, 4.2, 5.4, ZL, 'SENTRY', {fondo: 0x91a5a3, tinta: 0xffffff});

  // ---------- Left side: largely blank ----------
  for (const y of [3.3, 7.0, 10.6]) pano('izq', 1.8, ZB, y, y + 0.3, 0.28, 'liso', CLARO);
  for (const [y0, y1] of [[4.7, 6.4], [8.3, 10.0], [11.8, 13.6]]) {
    rejilla(5, 23, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, X0, {vidrio: VOSC, marco: MARCO, nx: 2});
    }, {margenX: 0.9, margenY: 0});
  }

  // ---------- Right side ----------
  for (const y of [3.3, 7.0, 10.6]) pano('der', 1.8, ZB, y, y + 0.3, 37.52, 'liso', CLARO);
  ventana('der', 2.7, 6.5, 11.1, 14.05, X1, {vidrio: VOSC, marco: MARCO, nx: 3});
  for (const [y0, y1] of [[4.6, 6.5], [8.2, 10.1]]) {
    rejilla(3, 23.5, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('der', a0, a1, b0, b1, X1, {vidrio: VOSC, marco: MARCO, nx: 2});
    }, {margenX: 0.7, margenY: 0});
  }
  rejilla(7, 23.5, 11.8, 13.6, 4, 1, (a0, a1, b0, b1) => {
    ventana('der', a0, a1, b0, b1, X1, {vidrio: VOSC, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});

  // ---------- Back ----------
  for (const y of [3.3, 7.0, 10.6]) pano('fondo', X0, X1, y, y + 0.3, ZB + 0.02, 'liso', CLARO);
  for (const [y0, y1] of [[4.6, 6.5], [8.2, 10.1], [11.7, 13.6]]) {
    rejilla(1, 36.8, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VOSC, marco: MARCO, nx: 3});
    }, {margenX: 0.5, margenY: 0});
  }
  pano('fondo', 5, 9, 0, 2.9, ZB + 0.03, 'metal', 0x85898b);
  for (let i = 1; i < 7; i++) pano('fondo', 5, 9, i * 0.41, i * 0.41 + 0.04, ZB + 0.05, 'metal', 0x606467);
  pano('fondo', 27, 28.1, 0, 2.2, ZB + 0.03, 'metal', 0x5d6265);

  // ---------- Roof equipment ----------
  caja(5, 9.5, 15.5, 16.4, 16, 21, 'liso', CLARO);
  for (const x of [14, 19, 24]) {
    caja(x, x + 2.6, 15.5, 15.8, 9, 15, 'metal', CLARO);
    techo(x + 0.15, x + 2.45, 9.15, 14.85, 15.82, 'vidrio', VID);
  }
  for (const x of [28.5, 31]) {
    caja(x, x + 1.5, 15.5, 16.3, 18, 19.5, 'metal', 0x9da1a2);
    techo(x + 0.25, x + 1.25, 18.25, 19.25, 16.32, 'metal', 0x44484a);
  }
}
