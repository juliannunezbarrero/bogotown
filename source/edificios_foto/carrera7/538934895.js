export const medidas = { ancho: 27.1, fondo: 39.1, alto: 33.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa4694c, BR2 = 0x94593f, BR3 = 0xb37a5c, TE = 0x86604f, MA = 0x2a2624;
  const VID = [0x7c8c94, 0xa9b0b0, 0x5f7078, 0x8fa0a6, 0xb4b8b4];
  const H = 2.8;
  const vid = (i, k) => i === 0 ? 0x37323f : VID[(i * 3 + k * 2) % 5];

  // Oblique facade: s runs along it, o is the distance out of the wall plane
  const cara = (ox, oz, dx, dz) => (s, o) => [ox + dx * s + dz * o, oz + dz * s - dx * o];
  const v = (p, y) => [p[0], y, p[1]];
  const muro = (a, b, y0, y1, mat, col) => cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), mat, col);
  const tapa = (pts, c, y, mat, col) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      cuad(v(c, y), v(a, y), v(m, y), v(b, y), mat, col);
    }
  };
  const centro = pts => {
    let x = 0, z = 0;
    for (const p of pts) { x += p[0]; z += p[1]; }
    return [x / pts.length, z / pts.length];
  };
  const prisma = (pts, y0, y1, yT, mat, col, colT, c) => {
    for (let i = 0; i < pts.length; i++) muro(pts[i], pts[(i + 1) % pts.length], y0, y1, mat, col);
    tapa(pts, c || centro(pts), yT, mat, colT);
  };
  const bloque = (F, s0, s1, o0, o1, y0, y1, mat, col, base) => {
    const q = [F(s0, o1), F(s1, o1), F(s1, o0), F(s0, o0)];
    for (let i = 0; i < 4; i++) muro(q[i], q[(i + 1) % 4], y0, y1, mat, col);
    cuad(v(q[0], y1), v(q[1], y1), v(q[2], y1), v(q[3], y1), mat, col);
    if (base) cuad(v(q[0], y0), v(q[1], y0), v(q[2], y0), v(q[3], y0), mat, col);
  };
  const vent = (F, s0, s1, y0, y1, o, col, divs, sill) => {
    muro(F(s0, o + 0.03), F(s1, o + 0.03), y0, y1, 'metal', MA);
    muro(F(s0 + 0.08, o + 0.06), F(s1 - 0.08, o + 0.06), y0 + 0.08, y1 - 0.08, 'vidrio', col);
    for (const d of divs) {
      const s = s0 + (s1 - s0) * d;
      muro(F(s - 0.04, o + 0.09), F(s + 0.04, o + 0.09), y0 + 0.04, y1 - 0.04, 'metal', MA);
    }
    if (sill) {
      bloque(F, s0 - 0.1, s1 + 0.1, o - 0.05, o + 0.16, y0 - 0.14, y0, 'ladrillo', BR3, true);
      bloque(F, s0 - 0.1, s1 + 0.1, o - 0.05, o + 0.16, y1, y1 + 0.14, 'ladrillo', BR2, true);
    }
  };

  const f1 = cara(12.5, 0, 0.8192, 0.5736);
  const D = f1(12.4, 0);
  const f2 = cara(D[0], D[1], 0.3746, 0.9272);
  const C = [13, 11];

  // ---------- Main tower, floors 1 to 9 ----------
  prisma([[0.1, 1.5], [6, 1.5], [6, 2.1], [10, 2.1], [12.5, 0], D, f2(5.5, 0), [16, 22], [4, 22], [0.1, 18]],
    0, 25.2, 25.2, 'ladrillo', BR, TE, C);

  // ---------- Tenth floor with its terraces ----------
  caja(0.1, 6, 25.2, 29.2, 1.5, 18, 'ladrillo', BR);
  prisma([[6, 4.5], [10, 4.5], [10, 2.1], [12.5, 0], D, f2(0.9, 0), f2(0.9, -1.4), f2(4.6, -1.4), [16, 22], [6, 22]],
    25.2, 29.2, 28.5, 'ladrillo', BR, TE, C);
  caja(6, 10, 25.2, 26.1, 2.1, 2.3, 'ladrillo', BR);
  caja(6.2, 9.8, 25.2, 26.35, 2.35, 2.9, 'liso', 0x4d5b35);
  ventana('frente', 6.6, 9.4, 26.1, 27.9, 4.5, { vidrio: 0x5f7078, marco: MA, nx: 3 });
  bloque(f2, 0.9, 5.5, -0.2, 0, 25.2, 26.1, 'ladrillo', BR);
  vent(f2, 1.3, 4.3, 25.4, 27.7, -1.4, 0x3f484c, [0.33, 0.66], false);

  // ---------- Penthouse, chimney fins ----------
  prisma([f2(0.8, 0), f2(4.6, 0), f2(4.6, -5), f2(0.8, -5)], 28, 31.4, 31.4, 'ladrillo', BR, TE);
  tapa([f2(0.8, 0), f2(4.6, 0), f2(4.6, -5), f2(0.8, -5)], f2(2.7, -2.5), 28, 'ladrillo', BR2);
  vent(f2, 1.3, 4.2, 28.9, 30.5, 0, 0x8fa0a6, [0.15, 0.85], true);
  bloque(f2, 0, 0.9, -3.2, 0.25, 0, 33.5, 'ladrillo', BR);
  bloque(f1, 2.6, 3.5, -4.2, -1.8, 28.4, 31.6, 'ladrillo', BR);
  caja(8, 13, 28.4, 31, 11, 16, 'ladrillo', BR2);
  bloque(f1, 7, 11, -2.6, -2, 28.4, 29.7, 'liso', 0x4d5b35);

  // Roof railing on the front corner
  muro(f1(0.1, -0.1), f1(11.8, -0.1), 29.68, 29.74, 'metal', MA);
  muro(f1(0.1, -0.1), f1(11.8, -0.1), 29.42, 29.46, 'metal', MA);
  for (let s = 0.1; s < 11.9; s += 1.3) muro(f1(s, -0.1), f1(s + 0.06, -0.1), 29.1, 29.74, 'metal', MA);

  // ---------- Street front: pairs of small windows in the recess ----------
  for (let i = 0; i < 9; i++) {
    const y = i * H + 0.8, g = i === 0 ? 0x66777c : VID[(i * 2) % 5];
    ventana('frente', 6.25, 8.05, y, y + 1.35, 2.1, { vidrio: g, marco: MA, nx: 2 });
    ventana('frente', 8.65, 9.75, y, y + 1.35, 2.1, { vidrio: g, marco: MA });
    caja(6, 10, y - 0.16, y - 0.02, 1.96, 2.1, 'ladrillo', BR3);
    caja(6, 10, y + 1.38, y + 1.55, 1.96, 2.1, 'ladrillo', BR2);
  }
  ventana('frente', 4.5, 5.4, 26.3, 27.5, 1.5, { vidrio: 0x5f7078, marco: MA });
  // Fine concrete joints on the blank wall
  for (const y of [8.35, 16.75, 25.15]) pano('frente', 0.1, 6, y, y + 0.06, 1.48, 'concreto', 0x9a7763);

  // ---------- Medium window column beside the corner ----------
  for (let i = 0; i < 10; i++) {
    const y = i * H + 0.75;
    vent(f1, 0.9, 4.7, y, y + 1.65, 0, vid(i, 0), [0.12, 0.88], true);
  }

  // ---------- Large projecting bay ----------
  prisma([f1(5.4, -0.1), f1(5.9, 0.5), f1(12, 0.5), f1(12.35, -0.1)], 0, 25.2, 25.2, 'ladrillo', BR2, TE);
  const bay = [f1(5.2, -0.1), f1(5.8, 0.8), f1(12.1, 0.8), f1(12.4, -0.1)];
  for (let i = 0; i < 10; i++) {
    const a = i === 0 ? 0 : i * H - 0.4, b = i * H + 0.75;
    for (let k = 0; k < 3; k++) muro(bay[k], bay[k + 1], a, b, 'ladrillo', BR);
    cuad(v(bay[0], b), v(bay[1], b), v(bay[2], b), v(bay[3], b), 'ladrillo', BR3);
    if (i > 0) cuad(v(bay[0], a), v(bay[1], a), v(bay[2], a), v(bay[3], a), 'ladrillo', BR2);
    if (i < 9) {
      const t = b + 1.65;
      vent(f1, 5.95, 11.75, b, t, 0.5, vid(i, 1), [0.09, 0.5, 0.91], false);
      // Glass wrapping round the left corner of the bay
      muro(f1(5.36, -0.07), f1(5.86, 0.53), b, t, 'metal', MA);
      muro(f1(5.36, 0.0), f1(5.82, 0.55), b + 0.08, t - 0.08, 'vidrio', vid(i, 1));
    }
  }
  vent(f1, 6, 11.7, 26.1, 27.4, 0, 0x55646a, [0.33, 0.66], true);

  // ---------- Medium column to the right of the fin ----------
  for (let i = 0; i < 9; i++) {
    const y = i * H + 0.75;
    vent(f2, 1.35, 4.9, y, y + 1.65, 0, vid(i, 2), [0.13, 0.5, 0.87], true);
  }

  // ---------- Lower right wing, eight floors and glazed terrace ----------
  const e = f2(12.8, -0.6);
  const ala = [f2(5, -0.6), e, [24.5, 26], [16, 26], [15, 18]];
  prisma(ala, 0, 23.0, 22.4, 'ladrillo', BR, TE);
  for (let i = 0; i < 8; i++) {
    const y = i * H + 0.85;
    vent(f2, 6.2, 11.9, y, y + 1.45, -0.6, vid(i, 3), [0.25, 0.5, 0.75], true);
  }
  const L = Math.sqrt((24.5 - e[0]) * (24.5 - e[0]) + (26 - e[1]) * (26 - e[1]));
  const f3 = cara(e[0], e[1], (24.5 - e[0]) / L, (26 - e[1]) / L);
  for (let i = 0; i < 8; i++) {
    const y = i * H + 0.85;
    vent(f3, 1.2, 2.3, y, y + 1.45, 0, vid(i, 1), [], false);
    vent(f3, 4.2, 5.8, y, y + 1.45, 0, vid(i, 4), [0.5], false);
  }
  prisma([f2(5.3, -2.2), f2(11.6, -2.2), f2(11.6, -6), f2(5.3, -6)], 22.4, 25, 25, 'vidrio', 0x6f8188, TE);
  for (let s = 5.6; s < 11.7; s += 1.45) bloque(f2, s, s + 0.08, -2.25, -2.15, 22.4, 25, 'metal', MA);
  bloque(f2, 5.2, 12.5, -6.2, -0.75, 25, 25.22, 'metal', 0x3a3836, true);
  bloque(f2, 12.2, 12.32, -0.98, -0.86, 22.4, 25, 'metal', MA);
  bloque(f2, 8.8, 8.92, -0.98, -0.86, 22.4, 25, 'metal', MA);
  muro(f2(5.6, -0.65), f2(12.75, -0.65), 22.95, 23.65, 'vidrio', 0x9fb2b8);
  muro(f2(5.6, -0.64), f2(12.75, -0.64), 23.62, 23.7, 'metal', MA);

  // ---------- Rear volume ----------
  caja(4, 14, 0, 22.4, 21.5, 39, 'ladrillo', BR);
  caja(4, 14, 22.4, 23.1, 38.8, 39, 'ladrillo', BR);
  caja(4, 4.2, 22.4, 23.1, 22, 38.8, 'ladrillo', BR);
  caja(13.8, 14, 22.4, 23.1, 22, 38.8, 'ladrillo', BR);
  techo(4.2, 13.8, 22, 38.8, 22.43, 'concreto', TE);
  caja(7, 10.5, 22.4, 24.8, 28, 32, 'ladrillo', BR2);
  for (let i = 0; i < 8; i++) {
    const y = i * H + 0.85, t = y + 1.45;
    ventana('fondo', 4.8, 8.4, y, t, 39, { vidrio: vid(i, 0), marco: MA, nx: 3 });
    ventana('fondo', 9.6, 13.2, y, t, 39, { vidrio: vid(i, 2), marco: MA, nx: 3 });
    ventana('izq', 24.5, 27.5, y, t, 4, { vidrio: vid(i, 1), marco: MA, nx: 2 });
    ventana('izq', 32, 36, y, t, 4, { vidrio: vid(i, 3), marco: MA, nx: 3 });
    ventana('der', 27.5, 31, y, t, 14, { vidrio: vid(i, 4), marco: MA, nx: 2 });
    ventana('der', 33.5, 37, y, t, 14, { vidrio: vid(i, 0), marco: MA, nx: 2 });
  }
  // Mostly blank left side of the tower
  for (let i = 0; i < 10; i++) {
    const y = i * H + 0.95;
    ventana('izq', 11, 12.2, y, y + 1.2, 0.1, { vidrio: vid(i, 2), marco: MA });
  }
}
