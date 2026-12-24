export const medidas = { ancho: 12.1, fondo: 25.9, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa89a83, MARRON = 0x4c3830, OSC = 0x33291f, OLIVA = 0x82754c, OLIVA2 = 0x6b603d;
  const VID = 0x2b3033, ZINC = 0xb4b8ba, ZINC2 = 0x8f9496, OCRE = 0xb98650, BLANCO = 0xd8d6cf;

  // ---------- MAIN TWO-STOREY VOLUME ----------
  const zf = 7.1, zb = 18.2, xl = 0.15, xr = 12.05, yt = 5.75;
  caja(xl, xr, 0, yt, zf, zb, 'liso', BEIGE);

  // eaves, fascia and gutter
  caja(0.1, 12.1, yt - 0.02, yt + 0.12, 6.86, 18.35, 'liso', MARRON);
  caja(0.1, 12.1, yt + 0.06, yt + 0.17, 6.82, 6.95, 'metal', OSC);

  // low pitched roof
  const ye = yt + 0.12, yc = 6.6, zc = 12.6;
  inclinado(0.1, 12.1, ye, 6.88, yc, zc, 'liso', 0x77706a);
  inclinado(0.1, 12.1, yc, zc, ye, 18.35, 'liso', 0x77706a);
  for (const x of [0.12, 12.08]) {
    cuad([x, ye, 6.88], [x, ye, 18.35], [x, yc, zc + 0.02], [x, yc, zc - 0.02], 'liso', BEIGE);
  }
  caja(0.1, 12.1, yc - 0.06, yc + 0.07, zc - 0.12, zc + 0.12, 'liso', 0x625b55);

  // upper ribbon of dark windows
  const w0 = 4.0, w1 = 5.4;
  pano('frente', 0.4, 11.72, w0 - 0.08, w1 + 0.08, zf - 0.015, 'liso', MARRON);
  const vanos = [[0.5, 1.45, 2], [1.6, 2.8, 2], [3.08, 5.42, 4], [5.82, 8.65, 4], [8.95, 11.62, 3]];
  for (const [a, b, n] of vanos) {
    ventana('frente', a, b, w0, w1, zf - 0.02, {vidrio: VID, marco: 0x3e302a, grosor: 0.06, saliente: 0.05, nx: n, ny: 1});
  }
  // brown piers and window sill
  for (const [a, b] of [[1.46, 1.59], [2.81, 3.07], [8.66, 8.94]]) {
    caja(a, b, w0 - 0.08, w1 + 0.08, zf - 0.09, zf + 0.02, 'liso', 0x65473a);
  }
  caja(0.4, 11.72, w0 - 0.15, w0 - 0.06, zf - 0.12, zf + 0.02, 'liso', 0x5a463b);
  // downpipe between windows, brown end posts
  caja(5.56, 5.68, 0, yt, zf - 0.12, zf + 0.02, 'metal', 0x46362f);
  caja(11.84, 12.05, 0, yt, zf - 0.12, zf + 0.02, 'liso', 0x553a30);
  caja(0.15, 0.3, 0, yt, zf - 0.1, zf + 0.02, 'liso', 0x553a30);
  // grey flashing above the carport roof
  caja(4.65, 11.84, 3.2, 3.42, zf - 0.1, zf + 0.02, 'metal', ZINC2);

  // ground floor, left part facing the recessed garden
  ventana('frente', 0.6, 2.5, 0.9, 2.4, zf, {vidrio: VID, marco: 0x4c3830, nx: 3, ny: 1});
  caja(3.0, 4.0, 0, 2.3, zf - 0.05, zf + 0.02, 'liso', 0x5b3a27);
  // ground floor inside the carport
  ventana('frente', 5.95, 8.5, 0.9, 2.4, zf, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  caja(9.1, 10.1, 0, 2.3, zf - 0.05, zf + 0.02, 'liso', 0x5b3a27);
  ventana('frente', 10.4, 11.6, 0.9, 2.4, zf, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // ---------- CARPORT ----------
  const gx0 = 4.65, gx1 = 12.05;
  caja(gx0, gx0 + 0.15, 0, 2.75, 0.2, zf, 'liso', BLANCO);
  caja(gx1 - 0.15, gx1, 0, 2.75, 0.2, zf, 'liso', OCRE);
  // triangular fillers up to the roof
  cuad([gx0 + 0.05, 2.7, 0.2], [gx0 + 0.05, 2.7, zf], [gx0 + 0.05, 3.27, zf], [gx0 + 0.05, 2.9, 0.2], 'liso', BLANCO);
  cuad([gx1 - 0.05, 2.7, 0.2], [gx1 - 0.05, 2.7, zf], [gx1 - 0.05, 3.27, zf], [gx1 - 0.05, 2.9, 0.2], 'liso', OCRE);
  techo(gx0, gx1, 0.1, zf, 0.02, 'concreto', 0x77736b);

  // sloping corrugated roof: soffit, sheet and ribs
  const ra = 2.93, rb = 3.3, rz0 = 0.02, rz1 = zf;
  cuad([4.62, ra - 0.05, rz0], [12.1, ra - 0.05, rz0], [12.1, rb - 0.05, rz1], [4.62, rb - 0.05, rz1], 'liso', 0x5d5648);
  inclinado(4.62, 12.1, ra, rz0, rb, rz1, 'metal', ZINC);
  for (let i = 0; i < 30; i++) {
    const x = 4.68 + i * 0.247;
    inclinado(x, x + 0.09, ra + 0.015, rz0, rb + 0.015, rz1, 'metal', i % 3 ? ZINC2 : 0xcfd2d2);
  }
  // overlap joints between the sheets
  for (const t of [0.33, 0.66]) {
    const z = rz0 + (rz1 - rz0) * t, y = ra + (rb - ra) * t;
    caja(4.62, 12.1, y - 0.04, y + 0.025, z - 0.03, z + 0.03, 'metal', 0x7d8284);
  }
  // front edge of the roof and header beams
  caja(4.62, 12.1, 2.84, 2.95, 0.0, 0.14, 'metal', 0x5c4d3a);
  caja(gx0, gx1, 2.58, 2.86, 0.06, 0.26, 'metal', OLIVA);
  caja(gx0, gx1, 2.68, 2.73, 0.03, 0.08, 'metal', OLIVA2);

  // ---------- STREET GATE ----------
  caja(gx0, gx0 + 0.2, 0, 2.6, 0.04, 0.28, 'metal', OLIVA);
  caja(11.4, gx1, 0, 2.86, 0.05, 0.28, 'metal', OLIVA2);
  caja(11.4, 11.58, 0, 2.6, 0.01, 0.12, 'metal', OLIVA);
  caja(11.84, 11.94, 0, 2.6, 0.01, 0.12, 'metal', OLIVA);
  // rails
  caja(gx0 + 0.15, 11.45, 0.06, 0.2, 0.08, 0.2, 'metal', OLIVA);
  caja(gx0 + 0.15, 11.45, 2.46, 2.6, 0.08, 0.2, 'metal', OLIVA);
  caja(gx0 + 0.15, 11.45, 1.3, 1.35, 0.13, 0.2, 'metal', OLIVA2);
  // vertical slats, wide and narrow alternating
  const n = 23, g0 = gx0 + 0.2, paso = (11.4 - g0) / n;
  for (let i = 0; i < n; i++) {
    const x = g0 + (i + 0.5) * paso;
    caja(x - 0.055, x + 0.035, 0.1, 2.5, 0.07, 0.15, 'metal', OLIVA);
    caja(x + 0.055, x + 0.085, 0.1, 2.5, 0.1, 0.17, 'metal', 0x9a8c60);
  }
  // leaf division
  caja(6.0, 6.1, 0.05, 2.58, 0.05, 0.19, 'metal', OLIVA2);
  // reddish brown sheet behind the lower half
  caja(gx0 + 0.15, 11.45, 0, 1.36, 0.2, 0.24, 'liso', 0x57372b);

  // white lattice inside the carport
  caja(6.4, 9.9, 1.28, 1.34, 3.0, 3.06, 'metal', BLANCO);
  caja(6.4, 9.9, 1.88, 1.94, 3.0, 3.06, 'metal', BLANCO);
  for (const x of [6.4, 8.12, 9.84]) caja(x, x + 0.06, 0, 1.94, 3.0, 3.06, 'metal', BLANCO);
  for (let i = 0; i < 10; i++) {
    const a = 6.43 + i * 0.344, b = a + 0.344;
    cuad([a, 1.3, 3.02], [a + 0.04, 1.3, 3.02], [b, 1.9, 3.02], [b - 0.04, 1.9, 3.02], 'metal', BLANCO);
    cuad([b - 0.04, 1.3, 3.04], [b, 1.3, 3.04], [a + 0.04, 1.9, 3.04], [a, 1.9, 3.04], 'metal', BLANCO);
  }

  // yellow planning notice, tied to the gate
  caja(7.2, 8.65, 1.5, 2.56, 0.035, 0.08, 'liso', 0xc9b838);
  aviso('frente', 7.22, 8.63, 2.2, 2.54, 0.03, 'ARQ. ADRIANA LOPEZ MONCAYO', {fondo: 0xd0bf3c, tinta: 0x3a3a20});
  aviso('frente', 7.22, 8.63, 1.95, 2.2, 0.03, 'Curadora Urbana N° 1 Bogotá D.C.', {fondo: 0xd0bf3c, tinta: 0x3a3a20});
  for (let i = 0; i < 5; i++) {
    pano('frente', 7.35, 8.5 - (i % 2) * 0.12, 1.6 + i * 0.065, 1.62 + i * 0.065, 0.03, 'liso', 0x77702f);
  }
  // house number plate
  caja(7.85, 8.17, 2.63, 2.8, 0.02, 0.08, 'metal', 0x24443a);
  aviso('frente', 7.86, 8.16, 2.64, 2.79, 0.015, '91-37', {fondo: 0x24443a, tinta: 0xe8e8e0});

  // ---------- REAR WING ----------
  const wx = 7.7, wz = 25.75, wy = 5.3;
  caja(wx, xr, 0, wy, 18.1, wz, 'liso', 0xa09480);
  caja(wx - 0.05, 12.1, wy - 0.02, wy + 0.14, 18.2, 25.8, 'liso', MARRON);
  techo(wx, xr, 18.3, 25.7, wy + 0.15, 'concreto', 0x827d74);

  // rear and courtyard windows
  for (const y of [0.95, 3.75]) {
    ventana('fondo', 1.0, 3.2, y, y + 1.3, zb, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', 4.3, 6.6, y, y + 1.3, zb, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', 8.5, 11.2, y, y + 1.3, wz, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('izq', 19.3, 21.3, y, y + 1.3, wx, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
    ventana('izq', 22.6, 24.6, y, y + 1.3, wx, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  }
  // floor line on exposed rear walls
  caja(xl, wx, 2.85, 2.97, zb - 0.02, zb + 0.04, 'liso', MARRON);
  caja(wx - 0.04, wx + 0.02, 2.85, 2.97, zb, wz, 'liso', MARRON);
  caja(wx, xr, 2.85, 2.97, wz - 0.02, wz + 0.04, 'liso', MARRON);
}
