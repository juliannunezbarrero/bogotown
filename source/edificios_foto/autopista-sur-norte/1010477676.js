export const medidas = { ancho: 45.5, fondo: 86, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3623f, BR2 = 0x8d5236, BRC = 0xb0714e, OSC = 0x26282a, VID = 0x2e3a42;
  const GRIS = 0x737a74, GRIS2 = 0x5c635e, CUB = 0x8a8078, TEJA = 0x9c5a3c;
  const H = 7.65;

  // Local frame on any wall line; a = left end seen from outside, d = outward offset
  function linea(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az);
    const tx = (bx - ax) / L, tz = (bz - az) / L, nx = tz, nz = -tx;
    const P = (u, y, d) => [ax + tx * u + nx * d, y, az + tz * u + nz * d];
    const quad = (u0, u1, y0, y1, d, m, c) =>
      cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
    const box = (u0, u1, y0, y1, d0, d1, m, c) => {
      quad(u0, u1, y0, y1, d1, m, c);
      cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
      cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
      cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
      cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
    };
    const vent = (u0, u1, y0, y1, n) => {
      quad(u0, u1, y0, y1, 0.03, 'vidrio', VID);
      box(u0, u1, y0, y0 + 0.08, 0, 0.08, 'metal', OSC);
      box(u0, u1, y1 - 0.08, y1, 0, 0.08, 'metal', OSC);
      for (let i = 0; i <= n; i++){
        const u = u0 + 0.04 + (u1 - u0 - 0.08) * i / n;
        box(u - 0.04, u + 0.04, y0, y1, 0, 0.08, 'metal', OSC);
      }
    };
    return { L, P, quad, box, vent };
  }

  // Corbelled brick cornice with dentils
  function cornisa(ax, az, bx, bz, top, sal, dent){
    const w = linea(ax, az, bx, bz);
    w.box(0, w.L, top - 0.62, top - 0.48, -0.05, sal * 0.45, 'ladrillo', BR2);
    w.box(0, w.L, top - 0.26, top + 0.04, -0.05, sal, 'ladrillo', BRC);
    if (dent){
      const n = Math.max(2, Math.round(w.L / 0.55));
      for (let i = 0; i < n; i++){
        const u = (i + 0.25) * w.L / n;
        w.box(u, u + 0.26, top - 0.48, top - 0.26, -0.02, sal * 0.75, 'ladrillo', BRC);
      }
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.3, 34.3, 0, H - 0.1, 13.6, 42.0, 'ladrillo', BR);
  techo(0.4, 34.2, 13.7, 41.9, H - 0.07, 'concreto', CUB);
  caja(23.4, 34.4, 0, 7.4, 41.9, 46.5, 'ladrillo', BR);
  techo(23.5, 34.3, 42.0, 46.4, 7.43, 'concreto', CUB);
  caja(0.3, 7.4, 0, 6.9, 41.9, 55.1, 'ladrillo', BR);
  techo(0.4, 7.3, 42.0, 55.0, 6.93, 'concreto', CUB);
  caja(0.3, 24.4, 0, 7.2, 55.0, 85.4, 'ladrillo', BR);
  techo(0.4, 24.3, 55.1, 85.3, 7.23, 'concreto', CUB);

  // ---------- MAIN FACADE, slightly oblique ----------
  const F = linea(0.3, 11.42, 28.95, 13.06);
  const L = F.L;
  cuad([0.3, H - 0.1, 11.42], [28.95, H - 0.1, 13.06], [28.95, H - 0.1, 13.65], [0.3, H - 0.1, 13.65], 'concreto', CUB);
  pano('izq', 11.42, 13.6, 0, H - 0.1, 0.3, 'ladrillo', BR);
  F.box(0, L, 0, 0.8, -0.3, 0, 'ladrillo', BR);
  F.box(0, L, 3.0, 4.5, -0.3, 0, 'ladrillo', BR);
  F.box(0, L, 6.75, H - 0.1, -0.3, 0, 'ladrillo', BR);
  const vanos = [[1.2, 15.9], [21.2, 28.4]];
  for (const [y0, y1] of [[0.8, 3.0], [4.5, 6.75]]){
    F.box(0, 1.2, y0, y1, -0.3, 0, 'ladrillo', BR);
    F.box(15.9, 21.2, y0, y1, -0.3, 0, 'ladrillo', BR);
    F.box(28.4, L, y0, y1, -0.3, 0, 'ladrillo', BR);
    for (const [a, b] of vanos){
      F.quad(a, b, y0, y1, -0.22, 'vidrio', VID);
      F.box(a, b, y0, y0 + 0.08, -0.24, -0.1, 'metal', OSC);
      F.box(a, b, y1 - 0.1, y1, -0.24, -0.1, 'metal', OSC);
      const n = Math.round((b - a) / 1.22);
      for (let i = 0; i <= n; i++){
        const g = i % 3 === 0 ? 0.09 : 0.035;
        const u = a + g + (b - a - 2 * g) * i / n;
        F.box(u - g, u + g, y0, y1, -0.24, -0.08, 'metal', OSC);
      }
      F.box(a - 0.1, b + 0.1, y0 - 0.12, y0, -0.02, 0.09, 'ladrillo', BR2);
    }
  }
  cornisa(0.3, 11.42, 28.95, 13.06, H, 0.3, true);

  // ---------- PROJECTING ENTRANCE BODY AND TOWER ----------
  caja(28.95, 34.3, 0, H - 0.1, 0.9, 13.8, 'ladrillo', BR);
  techo(29.0, 34.25, 5.6, 13.7, H - 0.07, 'concreto', CUB);
  caja(28.95, 32.2, H - 0.15, 9.3, 0.9, 5.5, 'ladrillo', BR);
  caja(28.95, 29.5, 0, 9.3, 0.3, 0.92, 'ladrillo', BR);
  caja(31.65, 32.2, 0, 9.3, 0.3, 0.92, 'ladrillo', BR);
  caja(29.5, 31.65, 7.3, 9.3, 0.3, 0.92, 'ladrillo', BR);
  caja(29.5, 31.65, 2.9, 4.2, 0.3, 0.92, 'ladrillo', BR);
  ventana('frente', 29.5, 31.65, 4.2, 7.3, 0.9, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 29.5, 31.65, 0.05, 2.9, 0.9, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  caja(28.88, 32.27, 9.2, 9.42, 0.2, 5.58, 'ladrillo', BRC);
  techo(29.1, 32.1, 0.4, 5.4, 9.44, 'concreto', CUB);
  ventana('frente', 32.4, 34.1, 4.7, 6.75, 0.9, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 32.4, 34.1, 0.9, 2.9, 0.9, {vidrio: VID, marco: OSC, nx: 2});
  cornisa(32.2, 0.9, 34.3, 0.9, H, 0.18, true);
  cornisa(34.3, 0.9, 34.3, 13.2, H, 0.16, true);
  cornisa(28.95, 13.0, 28.95, 5.5, H, 0.13, true);
  for (let i = 0; i < 4; i++){
    const z = 1.6 + i * 2.8;
    ventana('der', z, z + 2.2, 4.7, 6.75, 34.3, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', z, z + 2.2, 0.9, 2.9, 34.3, {vidrio: VID, marco: OSC, nx: 2});
    if (i > 0) ventana('izq', z, z + 1.8, 4.7, 6.75, 28.95, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- RIGHT BRICK BODY WITH ROUND WINDOW ----------
  const ax = 34.3, az = 13.17, bx = 41.0, bz = 20.36;
  const D = linea(ax, az, bx, bz);
  D.quad(0, D.L, 0, H - 0.1, 0, 'ladrillo', BR);
  pano('der', bz, 28.05, 0, H - 0.1, 41.0, 'ladrillo', BR);
  pano('fondo', 34.3, 41.0, 0, H - 0.1, 28.05, 'ladrillo', BR);
  cuad([ax, H - 0.1, az], [bx, H - 0.1, bz], [bx, H - 0.1, 28.05], [ax, H - 0.1, 28.05], 'concreto', CUB);
  cornisa(ax, az, bx, bz, H, 0.28, true);
  cornisa(41.0, bz, 41.0, 28.05, H, 0.25, true);
  D.vent(0.5, 2.9, 4.6, 6.7, 2);
  D.vent(0.8, 3.6, 0.9, 2.9, 3);
  D.vent(5.0, 7.8, 0.9, 2.9, 3);
  {
    const uc = 6.3, yc = 5.0, R = 1.0, R2 = 1.26, N = 24;
    const C = (r, i, d) => {
      const t = i * 2 * Math.PI / N;
      return D.P(uc + Math.cos(t) * r, yc + Math.sin(t) * r, d);
    };
    for (let i = 0; i < N; i += 2)
      cuad(D.P(uc, yc, 0.04), C(R, i, 0.04), C(R, i + 1, 0.04), C(R, i + 2, 0.04), 'vidrio', 0x3f5f80);
    for (let i = 0; i < N; i++){
      cuad(C(R, i, 0.12), C(R2, i, 0.12), C(R2, i + 1, 0.12), C(R, i + 1, 0.12), 'ladrillo', BR2);
      cuad(C(R2, i, 0), C(R2, i, 0.12), C(R2, i + 1, 0.12), C(R2, i + 1, 0), 'ladrillo', BR2);
      cuad(C(R, i, 0), C(R, i, 0.12), C(R, i + 1, 0.12), C(R, i + 1, 0), 'ladrillo', BR2);
    }
    D.box(uc - 0.03, uc + 0.03, yc - R, yc + R, 0, 0.09, 'metal', OSC);
    D.box(uc - R, uc + R, yc - 0.03, yc + 0.03, 0, 0.09, 'metal', OSC);
  }
  ventana('der', 21.4, 23.6, 0.9, 2.9, 41.0, {vidrio: VID, marco: OSC, nx: 2});

  // Low hipped tile roof and black flue
  {
    const x0 = 30, x1 = 40, z0 = 20.2, z1 = 27.2, y0 = H - 0.12, y1 = 9.1, zm = 23.7;
    const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y0, z1], d = [x0, y0, z1];
    const e = [33.5, y1, zm], f = [36.5, y1, zm], ab = [x0, y0, zm], cb = [x1, y0, zm];
    cuad(a, b, f, e, 'ladrillo', TEJA);
    cuad(d, c, f, e, 'ladrillo', TEJA);
    cuad(a, ab, d, e, 'ladrillo', TEJA);
    cuad(b, cb, c, f, 'ladrillo', TEJA);
    caja(33.4, 36.6, 9.0, 9.18, 23.6, 23.8, 'ladrillo', BR2);
  }
  caja(36.6, 36.95, H - 0.15, 10.1, 17.6, 17.95, 'metal', 0x1d1e20);
  caja(36.5, 37.05, 10.05, 10.3, 17.5, 18.05, 'metal', 0x1d1e20);

  // ---------- GREY CONCRETE / GLASS BODY, RIGHT REAR ----------
  caja(34.3, 44.7, 0, 7.0, 28.0, 46.5, 'concreto', GRIS);
  caja(34.3, 44.95, 6.95, 7.25, 27.9, 46.6, 'metal', GRIS2);
  techo(34.5, 44.7, 28.2, 46.3, 7.27, 'concreto', 0x83857f);
  ventana('frente', 41.2, 44.5, 5.6, 6.8, 28.0, {vidrio: VID, marco: GRIS2, nx: 4});
  ventana('frente', 41.2, 44.5, 0.1, 3.0, 28.0, {vidrio: VID, marco: OSC, nx: 4});
  for (let i = 0; i < 6; i++){
    const z = 28.45 + i * 3.0;
    ventana('der', z, z + 2.5, 4.3, 6.7, 44.7, {vidrio: VID, marco: GRIS2, nx: 2, ny: 2});
    ventana('der', z, z + 2.5, 0.8, 3.0, 44.7, {vidrio: VID, marco: GRIS2, nx: 2});
    caja(44.65, 44.88, 0, 7.0, z - 0.38, z - 0.12, 'concreto', 0x868b85);
  }

  // Dark pergola on slender posts
  caja(41.0, 45.1, 5.15, 5.4, 24.45, 24.65, 'metal', OSC);
  caja(41.0, 45.1, 5.15, 5.4, 27.8, 28.0, 'metal', OSC);
  caja(44.9, 45.1, 5.15, 5.4, 24.45, 28.0, 'metal', OSC);
  for (let i = 0; i < 12; i++){
    const x = 41.05 + i * 0.33;
    caja(x, x + 0.1, 5.35, 5.52, 24.4, 28.0, 'metal', OSC);
  }
  caja(41.2, 41.35, 0, 5.2, 24.48, 24.63, 'metal', OSC);
  caja(43.1, 43.25, 0, 5.2, 24.48, 24.63, 'metal', OSC);
  caja(44.92, 45.07, 0, 5.2, 24.48, 24.63, 'metal', OSC);

  // ---------- LEFT SIDE ----------
  cornisa(0.3, 42.0, 0.3, 11.42, H, 0.25, false);
  for (let i = 0; i < 6; i++){
    const z = 15 + i * 4.4;
    ventana('izq', z, z + 2.6, 4.6, 6.6, 0.3, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', z, z + 2.6, 0.9, 2.9, 0.3, {vidrio: VID, marco: OSC, nx: 2});
  }
  for (let i = 0; i < 3; i++){
    const z = 43.2 + i * 3.8;
    ventana('izq', z, z + 2.4, 4.2, 6.0, 0.3, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', z, z + 2.4, 4.2, 6.0, 7.4, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', z, z + 2.4, 0.2, 2.8, 7.4, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- REAR WING ----------
  cornisa(0.3, 85.4, 0.3, 55.0, 7.25, 0.22, false);
  cornisa(24.4, 55.0, 24.4, 85.4, 7.25, 0.22, false);
  cornisa(24.4, 85.4, 0.3, 85.4, 7.25, 0.22, false);
  cornisa(7.4, 55.0, 24.4, 55.0, 7.25, 0.2, false);
  for (let i = 0; i < 7; i++){
    const z = 56.4 + i * 4.1;
    for (const [y0, y1] of [[0.9, 2.9], [4.3, 6.3]]){
      ventana('der', z, z + 2.8, y0, y1, 24.4, {vidrio: VID, marco: OSC, nx: 2});
      ventana('izq', z, z + 2.8, y0, y1, 0.3, {vidrio: VID, marco: OSC, nx: 2});
    }
  }
  rejilla(1.2, 23.5, 0.6, 6.7, 6, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 85.4, {vidrio: VID, marco: OSC, nx: 2}), {margenX: 0.6, margenY: 0.45});
  rejilla(8.2, 23.8, 0.6, 6.7, 4, 2, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 55.0, {vidrio: VID, marco: OSC, nx: 2}), {margenX: 0.6, margenY: 0.45});

  // Courtyard and back faces of the front wing
  rejilla(8.2, 22.8, 0.6, 6.7, 4, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 42.0, {vidrio: VID, marco: OSC, nx: 2}), {margenX: 0.6, margenY: 0.45});
  rejilla(24.0, 44.2, 0.6, 6.6, 6, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 46.5, {vidrio: VID, marco: OSC, nx: 2}), {margenX: 0.6, margenY: 0.45});
  cornisa(23.3, 42.0, 7.4, 42.0, H, 0.18, false);

  // ---------- ROOFTOP DETAILS ----------
  for (let i = 0; i < 4; i++){
    const x = 5 + i * 5.6;
    caja(x, x + 2.6, H - 0.15, H + 0.25, 25, 28, 'metal', GRIS2);
    techo(x + 0.15, x + 2.45, 25.15, 27.85, H + 0.28, 'vidrio', 0x50626c);
  }
  caja(9, 13, 7.15, 8.3, 66, 70, 'ladrillo', BR2);
  caja(16, 18, 7.15, 8.0, 74, 76, 'metal', 0x9a9c9a);
}
