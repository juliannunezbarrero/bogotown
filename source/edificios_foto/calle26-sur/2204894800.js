export const medidas = { ancho: 44.5, fondo: 79.2, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b9093, GRIS2 = 0x7b8084, JUNTA = 0x737a7e, CLARO = 0xb4b9bb;
  const BASE = 0x62676c, OSCURO = 0x2b2e33, MARCO = 0x23272e, BLANCO = 0xd2d5d3;
  const VID = 0x3b4352, SOF = 3.1, TOP = 13.8, ROOF = 13.2;
  const ZR = 76.3; // back of the rear left wing (rear lot line)

  // The street front is oblique: it follows the lot line
  const zf = x => 3.7 - 0.08333 * (x - 0.1);
  const P = (x, y, d) => [x, y, zf(x) + d];
  const F = (a0, a1, y0, y1, d, mat, col) =>
    cuad(P(a0, y0, d), P(a1, y0, d), P(a1, y1, d), P(a0, y1, d), mat, col);

  // Oblique glazed opening on the ground floor
  function vitrina(a0, a1, y0, y1, d, nx, marco, vid) {
    F(a0, a1, y0, y1, d - 0.03, 'vidrio', vid);
    const g = 0.1, e = d - 0.07;
    F(a0, a1, y0, y0 + g, e, 'metal', marco);
    F(a0, a1, y1 - g, y1, e, 'metal', marco);
    F(a0, a0 + g, y0, y1, e, 'metal', marco);
    F(a1 - g, a1, y0, y1, e, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      F(x - 0.03, x + 0.03, y0, y1, e, 'metal', marco);
    }
  }

  function parapeto(x0, x1, z0, z1, y0, y1) {
    const t = 0.3;
    caja(x0, x1, y0, y1, z0, z0 + t, 'liso', GRIS);
    caja(x0, x1, y0, y1, z1 - t, z1, 'liso', GRIS);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'liso', GRIS);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'liso', GRIS);
  }

  // Cantilevered upper volume with a large splayed window
  function volumen(x0, x1, zb, z1, aletas) {
    caja(x0, x1, SOF, ROOF, zb, z1, 'liso', GRIS);
    techo(x0 + 0.3, x1 - 0.3, zb + 0.3, z1 - 0.3, ROOF + 0.02, 'concreto', 0x777a7a);
    parapeto(x0, x1, zb, z1, ROOF, TOP);

    // Shell between the box and the oblique front
    cuad(P(x0, TOP, 0), P(x1, TOP, 0), [x1, TOP, zb], [x0, TOP, zb], 'liso', GRIS);
    cuad(P(x0, SOF, 0), P(x1, SOF, 0), [x1, SOF, zb], [x0, SOF, zb], 'liso', GRIS2);
    for (const x of [x0, x1])
      cuad(P(x, SOF, 0), [x, SOF, zb], [x, TOP, zb], P(x, TOP, 0), 'liso', GRIS2);

    const o0 = x0 + 1.75, o1 = x1 - 1.75, oy0 = 4.35, oy1 = 12.75;
    const g0 = x0 + 2.3, g1 = x1 - 2.3, gy0 = 4.95, gy1 = 12.25, D = 0.45;
    F(x0, x1, SOF, oy0, 0, 'liso', GRIS);
    F(x0, x1, oy1, TOP, 0, 'liso', GRIS);
    F(x0, o0, oy0, oy1, 0, 'liso', GRIS);
    F(o1, x1, oy0, oy1, 0, 'liso', GRIS);

    // Cladding joints
    const j = 0.012, dj = -0.025;
    for (let y = SOF + 0.6; y < TOP - 0.1; y += 0.6) {
      if (y < oy0 - 0.05 || y > oy1 + 0.05) F(x0, x1, y - j, y + j, dj, 'liso', JUNTA);
      else {
        F(x0, o0, y - j, y + j, dj, 'liso', JUNTA);
        F(o1, x1, y - j, y + j, dj, 'liso', JUNTA);
      }
    }
    const n = Math.round((x1 - x0) / 0.6);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      if (x < o0 - 0.05 || x > o1 + 0.05) F(x - j, x + j, SOF, TOP, dj, 'liso', JUNTA);
      else {
        F(x - j, x + j, SOF, oy0, dj, 'liso', JUNTA);
        F(x - j, x + j, oy1, TOP, dj, 'liso', JUNTA);
      }
    }
    // Metal cap
    F(x0, x1, TOP - 0.1, TOP, -0.03, 'metal', 0x6f757a);

    // Splayed surround
    cuad(P(o0, oy0, 0), P(o1, oy0, 0), P(g1, gy0, D), P(g0, gy0, D), 'liso', CLARO);
    cuad(P(o0, oy1, 0), P(o1, oy1, 0), P(g1, gy1, D), P(g0, gy1, D), 'liso', 0xa1a7aa);
    cuad(P(o0, oy0, 0), P(o0, oy1, 0), P(g0, gy1, D), P(g0, gy0, D), 'liso', 0xa9afb1);
    cuad(P(o1, oy0, 0), P(o1, oy1, 0), P(g1, gy1, D), P(g1, gy0, D), 'liso', CLARO);
    const t = 0.07;
    F(o0 - t, o1 + t, oy0 - t, oy0, -0.04, 'liso', BLANCO);
    F(o0 - t, o1 + t, oy1, oy1 + t, -0.04, 'liso', BLANCO);
    F(o0 - t, o0, oy0, oy1, -0.04, 'liso', BLANCO);
    F(o1, o1 + t, oy0, oy1, -0.04, 'liso', BLANCO);

    // Curtain wall: 11 columns by 4 rows
    const NX = 11, NY = 4, tonos = [0x2c323d, 0x343b48, 0x465064, 0x4a5c80];
    const w = (g1 - g0) / NX, h = (gy1 - gy0) / NY;
    for (let r = 0; r < NY; r++)
      for (let c = 0; c < NX; c++)
        F(g0 + c * w, g0 + (c + 1) * w, gy0 + r * h, gy0 + (r + 1) * h, D, 'vidrio',
          tonos[r] + ((c * 5 + r * 3) % 4) * 0x020202);
    for (let c = 0; c <= NX; c++) {
      const x = Math.min(Math.max(g0 + c * w, g0 + 0.03), g1 - 0.03);
      F(x - 0.03, x + 0.03, gy0, gy1, D - 0.04, 'metal', MARCO);
    }
    for (let r = 0; r <= NY; r++) {
      const y = Math.min(Math.max(gy0 + r * h, gy0 + 0.035), gy1 - 0.035);
      F(g0, g1, y - 0.035, y + 0.035, D - 0.045, 'metal', MARCO);
    }
    // Pale edges of the opening sashes
    for (const [c, r0, r1, an] of aletas) {
      const x = g0 + c * w + 0.06;
      F(x, x + an, gy0 + r0 * h, gy0 + r1 * h, D - 0.07, 'metal', 0xa6adb2);
    }
  }

  // Recessed ground floor
  function planta(x0, x1, zb, z1) {
    const d = 1.9;
    caja(x0, x1, 0, SOF, zb, z1, 'liso', BASE);
    F(x0, x1, 0, SOF, d, 'liso', BASE);
    for (const x of [x0, x1])
      cuad(P(x, 0, d), [x, 0, zb], [x, SOF, zb], P(x, SOF, d), 'liso', BASE);
    F(x0, x1, 0, 0.18, d - 0.03, 'concreto', 0x4c5054);
  }

  // Large framed window on the side and rear elevations
  function ventanal(cara, a0, a1, y0, y1, p, nx, ny) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx, ny});
    const b = 0.4, s = 0.14;
    const q = (u0, u1, v0, v1) => {
      if (cara === 'der') caja(p, p + s, v0, v1, u0, u1, 'liso', CLARO);
      else if (cara === 'izq') caja(p - s, p, v0, v1, u0, u1, 'liso', CLARO);
      else caja(u0, u1, v0, v1, p, p + s, 'liso', CLARO);
    };
    q(a0 - b, a1 + b, y0 - b, y0);
    q(a0 - b, a1 + b, y1, y1 + b);
    q(a0 - b, a0, y0, y1);
    q(a1, a1 + b, y0, y1);
  }

  // ---------- Main volumes ----------
  volumen(0.25, 18.9, 4.6, 18.1, [[2, 0, 1, 0.1], [2, 2, 4, 0.05], [5, 1, 4, 0.12], [8, 0, 1, 0.26]]);
  volumen(25.5, 44.3, 3.0, 46, [[3, 0, 3, 0.1], [7, 0, 2, 0.12], [9, 0, 3, 0.07]]);
  planta(1.9, 17.4, 5.8, 18.1);
  planta(27.3, 43, 3.8, 46);

  // ---------- Recessed glass connector ----------
  caja(18.9, 25.5, 0, 13.2, 6.4, 40, 'liso', GRIS2);
  techo(19.1, 25.3, 6.7, 39.8, 13.22, 'concreto', 0x74787a);
  caja(18.9, 25.5, 13.2, 13.45, 6.4, 6.7, 'metal', 0x555c64);
  caja(18.9, 25.5, 13.2, 13.6, 39.7, 40, 'liso', GRIS);
  ventana('frente', 18.95, 25.45, 1.65, 13.15, 6.4, {vidrio: 0x34435a, marco: MARCO, grosor: 0.06, nx: 5, ny: 6});
  pano('frente', 18.9, 25.5, 0, 1.6, 6.36, 'liso', 0x83898d);
  // Dark vertical slot in the side of the right volume
  pano('izq', 4.7, 6.35, SOF, 11.3, 25.46, 'liso', OSCURO);
  // Side entrances under the overhangs
  caja(17.4, 18.9, 0, SOF, 7, 18.1, 'liso', OSCURO);
  caja(25.5, 27.3, 0, SOF, 7, 40, 'liso', OSCURO);
  ventana('frente', 17.5, 18.8, 0.05, 2.5, 7, {vidrio: 0x252a30, marco: 0x55595e, nx: 2});
  ventana('frente', 25.65, 27.15, 0.05, 2.5, 7, {vidrio: 0x252a30, marco: 0x55595e, nx: 2});
  pano('frente', 17.6, 18.7, 2.6, 2.95, 6.96, 'liso', 0xb9b93a);

  // ---------- Left ground floor ----------
  vitrina(3.2, 6.1, 0.22, 2.45, 1.9, 2, BLANCO, 0x59636a);
  vitrina(6.1, 7.05, 0.05, 2.45, 1.9, 2, 0x34383c, 0x1d2126);
  vitrina(7.05, 8.2, 0.22, 2.45, 1.9, 1, BLANCO, 0x4d575e);
  F(3.9, 5.8, 2.55, 2.88, 1.8, 'liso', 0x23407f);
  F(4.2, 5.5, 2.68, 2.76, 1.77, 'liso', 0xd5dcea);
  F(6.1, 7.1, 2.55, 2.85, 1.8, 'liso', 0x8f979c);
  F(9.35, 9.85, 0, SOF, 1.86, 'liso', OSCURO);
  vitrina(11, 16, 0.25, 2.5, 1.9, 1, BLANCO, 0x2d3230);
  for (let i = 1; i < 9; i++) {
    const y = 0.3 + i * 0.235;
    F(11.1, 15.9, y - 0.012, y + 0.012, 1.85, 'metal', 0x4b4f49);
  }
  aviso('frente', 12.0, 12.85, 1.45, 2.2, 4.45, 'VENDE', {fondo: 0x7097b4, tinta: 0xffffff});
  F(12.87, 13.6, 1.45, 2.2, 1.81, 'liso', 0xdde2e4);

  // ---------- Right ground floor ----------
  const locales = [[27.7, 30.4, 3], [30.9, 33.8, 2], [35.6, 38.3, 2], [38.9, 41.7, 3]];
  for (const [a, b, n] of locales) vitrina(a, b, 0.2, 2.6, 1.9, n, 0x3a3f44, 0x343c42);
  F(34.4, 34.9, 0, SOF, 1.86, 'liso', OSCURO);
  F(29.3, 30.2, 2.2, 2.45, 1.79, 'liso', 0xd3b430);
  F(31.6, 32.6, 2.2, 2.45, 1.79, 'liso', 0xd3b430);
  F(36.1, 37.0, 2.2, 2.45, 1.79, 'liso', 0xd3b430);
  F(39.3, 40.2, 1.5, 2.1, 1.79, 'liso', 0xd9dcda);

  // ---------- Rear left wing, running to the back of the lot ----------
  caja(0.25, 14.5, 0, 9.9, 18.1, ZR, 'liso', GRIS2);
  techo(0.5, 14.2, 18.2, ZR - 0.3, 9.92, 'concreto', 0x777a7a);
  parapeto(0.25, 14.5, 18.1, ZR, 9.9, 10.4);

  // ---------- Side elevations ----------
  ventanal('der', 5, 20, 4.95, 12.25, 44.3, 11, 4);
  ventanal('der', 26, 41, 4.95, 12.25, 44.3, 11, 4);
  for (let i = 0; i < 8; i++)
    ventana('der', 5.5 + i * 5, 9 + i * 5, 0.5, 2.6, 43, {vidrio: VID, marco: 0x3a3f44, nx: 3});
  ventanal('izq', 7.2, 16, 4.95, 12.25, 0.25, 6, 4);
  for (let i = 0; i < 9; i++) {
    const z = 20 + i * 6;
    ventana('izq', z, z + 4, 0.9, 2.6, 0.25, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', z, z + 4, 4.3, 6.0, 0.25, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', z, z + 4, 7.4, 9.1, 0.25, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', z, z + 4, 4.3, 6.0, 14.5, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', z, z + 4, 7.4, 9.1, 14.5, {vidrio: VID, marco: MARCO, nx: 3});
  }
  // Side joints
  for (let y = 4.3; y < 13.5; y += 1.2) {
    for (const [a, b] of [[3.1, 4.5], [20.5, 25.5], [41.5, 45.9]])
      pano('der', a, b, y - 0.015, y + 0.015, 44.32, 'liso', JUNTA);
    pano('izq', 3.1, 4.6, y - 0.015, y + 0.015, 25.44, 'liso', JUNTA);
  }

  // ---------- Rear elevations ----------
  ventanal('fondo', 28, 41.8, 4.95, 12.25, 46, 10, 4);
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 28.3 + i * 4.8, 31.8 + i * 4.8, 0.6, 2.6, 46, {vidrio: VID, marco: MARCO, nx: 3});
    for (const y of [0.9, 4.3, 7.4])
      ventana('fondo', 1.5 + i * 4.3, 4.6 + i * 4.3, y, y + 1.7, ZR, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 19.6, 24.8, 3.6, 12.4, 40, {vidrio: VID, marco: MARCO, nx: 4, ny: 5});
  ventana('fondo', 21, 23.4, 0.05, 2.5, 40, {vidrio: 0x252a30, marco: 0x55595e, nx: 2});
  ventana('fondo', 15.2, 18.4, 7.5, 12.2, 18.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});

  // ---------- Roof ----------
  caja(20.3, 24.2, 13.2, 15, 24, 29, 'liso', GRIS2);
  caja(31, 33.4, ROOF, 14.3, 22, 25, 'metal', 0x9a9fa1);
  caja(36, 38.4, ROOF, 14.3, 22, 25, 'metal', 0x9a9fa1);
  caja(5, 7.2, ROOF, 14.2, 12, 14.4, 'metal', 0x9a9fa1);
  caja(6, 8.4, 9.9, 11, 52, 55, 'metal', 0x9a9fa1);
  // Antenna
  caja(16.9, 17.3, ROOF, 13.5, 9.8, 10.2, 'concreto', 0x777a7a);
  caja(17.06, 17.14, 13.5, 16.4, 9.96, 10.04, 'metal', 0x50555a);
  caja(17.08, 17.12, 16.4, 18.3, 9.98, 10.02, 'metal', 0x50555a);
  // Small roof-edge floodlights
  caja(0.4, 0.7, TOP, 14.0, 3.9, 4.2, 'metal', 0x4c5156);
  caja(29.2, 29.6, TOP, 14.02, 1.7, 2.0, 'metal', 0x4c5156);
  caja(43.7, 44.0, TOP, 14.0, 0.4, 0.7, 'metal', 0x4c5156);
}
