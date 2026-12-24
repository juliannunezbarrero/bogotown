export const medidas = { ancho: 27.9, fondo: 31.2, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', BR = 0xa9623f, BR2 = 0x9c5838, OSC = 0x4a2a1e;
  const CO = 0x77776c, GL = 0x9fb0b8, GD = 0x39434a, MA = 0x6f695a, RE = 0x8b8468, SOF = 0xb3a795;
  const B = 3.2, H = 2.8;
  const yb = i => B + H * i;
  const sill = i => yb(i) + 0.9;
  const head = i => yb(i) + 2.6;
  const vid = k => [0x9fb0b8, 0xb4bfc2, 0x8799a4, 0xa9b7bc][k % 4];

  // ---------- helpers ----------
  function tapa(pts, y, mat, col){
    const P = q => [q[0], y, q[1]];
    let k = 1;
    while (k < pts.length - 1){
      if (k + 2 < pts.length){
        cuad(P(pts[0]), P(pts[k]), P(pts[k + 1]), P(pts[k + 2]), mat, col);
        k += 2;
      } else {
        const a = pts[0], b = pts[k + 1];
        cuad(P(a), P(pts[k]), P(b), P([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), mat, col);
        k += 1;
      }
    }
  }
  function prisma(pts, y0, y1, mat, col){
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    tapa(pts, y0, mat, col);
    tapa(pts, y1, mat, col);
  }
  // glass facet between two plan points, with a frame on its outer side
  function faceta(a, b, y0, y1, ref, col){
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'vidrio', col);
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    let nx = -dz / l, nz = dx / l;
    if (nx * ((a[0] + b[0]) / 2 - ref[0]) + nz * ((a[1] + b[1]) / 2 - ref[1]) < 0){ nx = -nx; nz = -nz; }
    const o = 0.03, g = 0.08;
    const P = (t, y) => [a[0] + dx * t / l + nx * o, y, a[1] + dz * t / l + nz * o];
    const F = (t0, t1, v0, v1) => cuad(P(t0, v0), P(t1, v0), P(t1, v1), P(t0, v1), 'metal', MA);
    F(0, l, y0, y0 + g);
    F(0, l, y1 - g, y1);
    F(0, g, y0, y1);
    F(l - g, l, y0, y1);
  }
  function bahia(banda, vidrios, n, yTop, ref, s){
    for (let i = 0; i <= n; i++){
      prisma(banda, i === 0 ? B : head(i - 1), i === n ? yTop : sill(i), L, BR);
      if (i < n){
        for (let k = 0; k < vidrios.length - 1; k++)
          faceta(vidrios[k], vidrios[k + 1], sill(i), head(i), ref, i === s ? GD : vid(i + s));
      }
    }
  }
  function bloque(cara, a0, a1, y0, y1, p, d){
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + d, L, BR);
    else caja(p, p + d, y0, y1, a0, a1, L, BR);
  }
  // wall with real bands and piers; windows recessed by d
  function muro(cara, a0, a1, p, d, vs, n, yTop){
    for (let i = 0; i <= n; i++)
      bloque(cara, a0, a1, i === 0 ? B : head(i - 1), i === n ? yTop : sill(i), p, d);
    for (let i = 0; i < n; i++){
      let c = a0;
      for (let k = 0; k <= vs.length; k++){
        const e = k < vs.length ? vs[k][0] : a1;
        if (e - c > 0.05) bloque(cara, c, e, sill(i), head(i), p, d);
        if (k < vs.length){
          ventana(cara, vs[k][0], vs[k][1], sill(i), head(i), p + d, {vidrio: vid(i + k), marco: MA, nx: 2});
          c = vs[k][1];
        }
      }
    }
  }
  // toothed brick joints
  function dientes(cara, a, p, y0, y1){
    for (let y = y0; y < y1 - 0.15; y += 0.32) pano(cara, a - 0.06, a + 0.06, y, y + 0.14, p - 0.012, 'liso', OSC);
  }
  // fin with independent corner heights
  function aleta(x0, x1, z0, z1, y0, h00, h10, h11, h01){
    const A = [x0, h00, z0], Bq = [x1, h10, z0], C = [x1, h11, z1], D = [x0, h01, z1];
    const g = q => [q[0], y0, q[2]];
    cuad(g(A), g(Bq), Bq, A, L, BR);
    cuad(g(Bq), g(C), C, Bq, L, BR);
    cuad(g(C), g(D), D, C, L, BR);
    cuad(g(D), g(A), A, D, L, BR);
    cuad(A, Bq, C, D, L, BR2);
  }
  const sofito = (x0, x1, z0, z1) =>
    cuad([x0, 3.19, z0], [x1, 3.19, z0], [x1, 3.19, z1], [x0, 3.19, z1], 'liso', SOF);

  // ---------- main masses ----------
  caja(1.1, 27.8, B, 14.4, 4.2, 17.2, L, BR);
  caja(2.8, 27.8, 14.4, 17.2, 4.2, 17.2, L, BR);
  caja(3.7, 13.3, B, 14.4, 0.35, 4.2, L, BR);
  caja(5.3, 13.4, 14.4, 16.9, 2.4, 4.2, L, BR);
  caja(13.4, 19.7, B, 17.2, 1.35, 4.2, L, BR);
  caja(19.7, 27.8, B, 17.2, 1.6, 4.2, L, BR);
  caja(8.8, 27.8, B, 17.2, 17.2, 19.2, L, BR);
  caja(5.7, 27.8, B, 17.2, 19.2, 22.8, L, BR);
  caja(1.2, 27.8, B, 14.4, 22.8, 31.1, L, BR);
  caja(3, 27.8, 14.4, 17.2, 22.8, 31.1, L, BR);

  // ---------- ground floor ----------
  caja(3.4, 19.7, 0, B, 3.6, 17.2, L, BR2);
  caja(13.4, 19.7, 0, B, 2.4, 3.6, L, BR2);
  caja(19.7, 27.8, 0, B, 0.9, 17.2, L, BR);
  caja(8.8, 27.8, 0, B, 17.2, 19.2, L, BR);
  caja(5.7, 27.8, 0, B, 19.2, 22.8, L, BR);
  caja(2.8, 27.8, 0, B, 22.8, 31.1, L, BR2);
  sofito(3.5, 27.8, 0.13, 4.2);
  sofito(0.1, 3.6, 4.2, 8.4);
  sofito(0.9, 3.6, 8.4, 17.2);
  sofito(1.0, 3.0, 23.1, 31.1);
  ventana('frente', 5, 9, 0.15, 2.9, 3.6, {vidrio: GD, marco: 0x2b2825, nx: 5, ny: 2});
  ventana('frente', 9.4, 13.2, 0.15, 2.9, 3.6, {vidrio: GD, marco: 0x2b2825, nx: 5, ny: 2});
  ventana('frente', 14, 19, 0.6, 2.8, 2.4, {vidrio: GD, marco: 0x2b2825, nx: 5, ny: 2});
  ventana('izq', 5, 10, 0.15, 2.9, 3.4, {vidrio: GD, marco: 0x2b2825, nx: 6, ny: 2});
  ventana('izq', 11, 16, 0.5, 2.8, 3.4, {vidrio: GD, marco: 0x2b2825, nx: 5});
  ventana('izq', 24, 30, 0.8, 2.7, 2.8, {vidrio: GD, marco: 0x2b2825, nx: 6});
  // pillars
  const pil = [[1.3, 2.5, 3, 4.2], [3.7, 4.9, 0.6, 1.8], [11.9, 13.1, 0.5, 1.9], [0.7, 1.7, 8.2, 9.3],
    [0.95, 1.9, 12.6, 13.6], [0.95, 1.9, 16.3, 17.2], [1.1, 2, 26.9, 27.8], [1.1, 2, 30.2, 31.1]];
  for (const q of pil) caja(q[0], q[1], 0, B, q[2], q[3], L, BR);
  // garage door
  pano('frente', 23.3, 27.5, 0, 2.95, 0.88, 'metal', 0x6d5c49);
  for (let i = 0; i <= 20; i++){
    const x = 23.33 + i * 0.204;
    caja(x, x + 0.06, 0.1, 2.9, 0.82, 0.88, 'metal', 0x857158);
  }
  caja(23.3, 27.5, 1.45, 1.55, 0.8, 0.88, 'metal', 0x57483a);

  // ---------- corner tower ----------
  const Q = [[0.02, 4.2], [0.66, 2.92], [2.42, 0.51], [3.5, 0.05]];
  bahia([[3.5, 4.2], Q[0], Q[1], Q[2], Q[3]],
    [[0.22, 4.2], [0.82, 3.02], [2.52, 0.72], [3.5, 0.27]], 5, 17.9, [3.5, 4.2], 3);
  prisma([[4.2, 5], [0.02, 5], Q[0], Q[1], Q[2], Q[3], [4.2, 0.06]], 17.9, 18.5, L, BR);
  caja(3.5, 5.3, B, 17.9, 0.07, 4.2, L, BR);
  caja(0.02, 3, B, 17.9, 4.2, 7, L, BR);
  for (let i = 0; i < 4; i++)
    ventana('frente', 4.15, 4.8, yb(i) + 1.05, yb(i) + 2.4, 0.07, {vidrio: 0x6d7d86, marco: MA});
  dientes('frente', 3.62, 0.07, B + 0.1, 17.8);
  dientes('frente', 5.2, 0.07, B + 0.1, 17.8);
  dientes('izq', 4.32, 0.02, B + 0.1, 17.8);
  dientes('izq', 6.9, 0.02, B + 0.1, 17.8);
  // stepped piers beside the tower
  caja(0.22, 3, B, 17.6, 7, 7.7, L, BR);
  caja(0.45, 3, B, 17.3, 7.7, 8.4, L, BR);
  dientes('izq', 7.6, 0.22, B + 0.1, 17.5);
  dientes('izq', 8.3, 0.45, B + 0.1, 17.2);

  // ---------- main facade, left part ----------
  for (let i = 0; i <= 4; i++)
    caja(5.3, 13.4, i === 0 ? B : head(i - 1), i === 4 ? 15.1 : sill(i), 0.1, 1.4, L, BR);
  for (let i = 0; i < 4; i++){
    const y0 = sill(i), y1 = head(i);
    caja(5.3, 6.4, y0, y1, 0.1, 0.4, L, BR);
    caja(9.1, 9.7, y0, y1, 0.1, 0.4, L, BR);
    ventana('frente', 6.4, 9.1, y0, y1, 0.35, {vidrio: vid(i), marco: MA});
    ventana('frente', 6.4, 6.75, y0, y1, 0.34, {vidrio: 0x7d8c94, marco: MA});
    ventana('frente', 9.7, 13.3, y0, y1, 0.35, {vidrio: i === 3 ? GD : vid(i + 1), marco: MA});
    ventana('frente', 9.7, 10.05, y0, y1, 0.34, {vidrio: 0x7d8c94, marco: MA});
    ventana('der', 0.4, 1.33, y0, y1, 13.3, {vidrio: vid(i + 2), marco: MA});
  }
  baranda('frente', 5.35, 13.35, 15.1, 0.2, {alto: 0.65, color: RE, cada: 0.3});
  baranda('der', 0.2, 1.3, 15.1, 13.33, {alto: 0.65, color: RE, cada: 0.35});
  // penthouse behind the terrace, concrete eave
  ventana('frente', 6, 9.4, 14.7, 16.7, 2.4, {vidrio: GD, marco: MA, nx: 3});
  ventana('frente', 9.8, 13, 14.7, 16.7, 2.4, {vidrio: GD, marco: MA, nx: 3});
  caja(6, 13.6, 16.9, 17.4, 1.6, 4.3, 'concreto', CO);
  cuad([6, 16.9, 1.6], [13.6, 16.9, 1.6], [13.6, 16.9, 2.5], [6, 16.9, 2.5], 'concreto', CO);
  aleta(5.3, 5.65, 0.4, 4.2, 14.4, 17.9, 17.9, 16.4, 16.4);

  // ---------- main facade, recessed middle ----------
  muro('frente', 13.4, 19.7, 1.1, 0.25, [[13.9, 15.5], [16.2, 18.9]], 5, 17.6);
  baranda('frente', 14.4, 19.6, 17.6, 1.2, {alto: 0.6, color: RE, cada: 0.3});
  baranda('frente', 13.95, 15.45, sill(4), 1.15, {alto: 0.5, color: RE, cada: 0.25});
  aleta(13.5, 14.3, 1.5, 3.6, 17.1, 18.8, 18.8, 17.9, 17.9);
  aleta(19.8, 20.6, 2.6, 4, 17.1, 18.4, 18.4, 18.75, 18.75);

  // ---------- main facade, right bay with balconies ----------
  bahia([[19.7, 1.6], [19.7, 1.1], [20.6, 0.12], [27.85, 0.12], [27.85, 1.6]],
    [[19.88, 1.35], [20.72, 0.32], [23.2, 0.32], [24, 1.6]], 4, 15.2, [22, 1.6], 3);
  for (let i = 0; i < 4; i++){
    const y0 = sill(i), a = i < 2 ? 1.68 : 0.65;
    ventana('frente', 25, 27.3, yb(i) + 0.92, yb(i) + 2.45, 1.6, {vidrio: GD, marco: MA, nx: 2});
    baranda('frente', 23.4, 27.8, y0, 0.2, {alto: a, color: RE, cada: 0.22});
    baranda('der', 0.2, 1.55, y0, 27.78, {alto: a, color: RE, cada: 0.3});
  }
  baranda('frente', 20.65, 23.4, sill(0), 0.17, {alto: 1.68, color: RE, cada: 0.22});
  dientes('frente', 19.6, 1.1, B + 0.1, 17.2);
  for (let i = 0; i <= 4; i++) dientes('frente', 20.68, 0.12, i === 0 ? B + 0.05 : head(i - 1) + 0.05, i === 4 ? 15.1 : sill(i));
  // right penthouse
  caja(23.6, 27.8, 14.4, 17.1, 0.45, 1.65, L, BR);
  ventana('frente', 25.2, 27.7, 15.25, 16.85, 0.45, {vidrio: GL, marco: MA, nx: 2});
  ventana('der', 0.55, 1.5, 15.25, 16.85, 27.8, {vidrio: GL, marco: MA, saliente: 0.04});
  ventana('frente', 20.5, 23.2, 15.2, 16.8, 1.6, {vidrio: GD, marco: MA, nx: 2});
  baranda('frente', 20.6, 23.6, 15.2, 0.2, {alto: 0.65, color: RE, cada: 0.25});
  caja(19.6, 27.88, 17.1, 17.75, -0.25, 2.6, 'concreto', CO);
  cuad([19.6, 17.1, -0.25], [27.88, 17.1, -0.25], [27.88, 17.1, 1.7], [19.6, 17.1, 1.7], 'liso', 0x5d4a3e);

  // ---------- left side: front wing ----------
  bahia([[1.3, 12.9], [0.9, 12.9], [0.08, 12.2], [0.08, 9.2], [0.7, 8.4], [1.3, 8.4]],
    [[1.08, 12.85], [0.28, 12.1], [0.28, 9.3], [0.9, 8.42]], 4, 14.3, [1.3, 10.6], 3);
  muro('izq', 12.9, 17.2, 0.85, 0.25, [[13.4, 16.4]], 4, 14.3);
  for (let i = 0; i < 4; i++)
    baranda('izq', 13.42, 16.38, sill(i), 0.92, {alto: 0.55, color: 0x4b4a42, cada: 0.25});
  prisma([[2.8, 8.4], [0.7, 8.4], [0.08, 9.2], [0.12, 15.2], [0.82, 17.2], [2.8, 17.2]], 14.2, 15.1, L, BR);
  baranda('izq', 9.2, 15.2, 15.1, 0.2, {alto: 0.65, color: RE, cada: 0.3});
  ventana('izq', 8.8, 12.6, 15.1, 16.8, 2.8, {vidrio: GD, marco: MA, nx: 3});
  ventana('izq', 14.2, 16.5, 15.1, 16.8, 2.8, {vidrio: GD, marco: MA, nx: 2});
  aleta(1.5, 3.4, 13, 13.6, 14.9, 18.7, 17.6, 17.6, 18.7);
  aleta(0.83, 3.2, 16.8, 17.2, 14.2, 17.9, 17.2, 17.2, 17.9);
  dientes('izq', 17.05, 0.85, B + 0.1, 17);

  // ---------- light well ----------
  for (let i = 0; i < 5; i++)
    ventana('izq', 17.5, 18.8, yb(i) + 0.8, yb(i) + 2.4, 8.8, {vidrio: GD, marco: 0x35322d});

  // ---------- left side: recessed balconies between fins ----------
  aleta(4.22, 8.9, 19.2, 19.5, 0, 17.9, 16.9, 16.9, 17.9);
  for (let i = 0; i < 5; i++){
    const y0 = i === 0 ? B : yb(i) - 0.25, y1 = yb(i) + 0.6;
    prisma([[5.8, 22.8], [4.9, 22.8], [4.24, 21.9], [4.24, 19.5], [5.8, 19.5]], y0, y1, L, BR);
    baranda('izq', 19.55, 21.9, y1, 4.32, {alto: i === 0 ? 1.95 : 0.7, color: RE, cada: 0.22});
    ventana('izq', 19.9, 22.5, y1, yb(i) + 2.45, 5.7, {vidrio: i % 2 ? GL : GD, marco: MA, nx: 2});
  }
  aleta(0.82, 6.5, 22.8, 23.15, 0, 18.75, 17.2, 17.2, 18.75);
  dientes('izq', 22.97, 0.82, B + 0.1, 18.6);

  // ---------- left side: rear wing ----------
  bahia([[1.4, 27.3], [1.1, 27.3], [0.45, 26.6], [0.35, 23.9], [0.9, 23.15], [1.4, 23.15]],
    [[1.19, 27.2], [0.65, 26.5], [0.55, 24], [1.15, 23.2]], 4, 14.3, [1.4, 25.2], 5);
  muro('izq', 27.3, 31.1, 0.95, 0.25, [[27.9, 30.4]], 4, 14.3);
  for (let i = 0; i < 4; i++)
    baranda('izq', 27.92, 30.38, sill(i), 1.02, {alto: i === 0 ? 1.68 : 0.55, color: 0x4b4a42, cada: 0.25});
  baranda('izq', 24, 26.5, sill(0), 0.52, {alto: 1.68, color: 0x4b4a42, cada: 0.22});
  prisma([[3, 23.15], [0.9, 23.15], [0.35, 23.9], [0.93, 31.1], [3, 31.1]], 14.2, 15.1, L, BR);
  baranda('izq', 24, 31, 15.1, 1.02, {alto: 0.65, color: RE, cada: 0.3});
  ventana('izq', 23.6, 26.6, 15.1, 16.8, 3, {vidrio: GD, marco: MA, nx: 3});
  ventana('izq', 27.6, 30.6, 15.1, 16.8, 3, {vidrio: GD, marco: MA, nx: 3});
  caja(2.2, 3.4, 16.9, 17.5, 23.15, 31.1, 'concreto', CO);
  aleta(1.8, 3.6, 26.8, 27.4, 14.9, 18.6, 17.6, 17.6, 18.6);
  dientes('izq', 30.95, 0.95, B + 0.1, 14.2);

  // ---------- back ----------
  rejilla(2, 27.2, B, yb(5), 6, 5, (a0, a1, y0, y1, i, j) => {
    if (i === 0 && y0 > 14) return;
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 0.9, y0 + 2.5, 31.1, {vidrio: vid(i + j), marco: MA, nx: 2});
  });
  // ---------- right side: mostly blank with small windows ----------
  for (let i = 0; i < 5; i++){
    ventana('der', 6, 6.9, yb(i) + 1, yb(i) + 2.4, 27.8, {vidrio: 0x6d7d86, marco: MA});
    ventana('der', 11.5, 13.5, yb(i) + 0.9, yb(i) + 2.5, 27.8, {vidrio: vid(i), marco: MA, nx: 2});
    ventana('der', 19, 19.9, yb(i) + 1, yb(i) + 2.4, 27.8, {vidrio: 0x6d7d86, marco: MA});
    ventana('der', 25, 27, yb(i) + 0.9, yb(i) + 2.5, 27.8, {vidrio: vid(i + 1), marco: MA, nx: 2});
  }

  // ---------- roof ----------
  techo(5.4, 27.6, 4.3, 17.2, 17.23, 'concreto', 0x8f8a80);
  techo(9, 27.6, 17.2, 22.8, 17.23, 'concreto', 0x8f8a80);
  techo(3.4, 27.6, 23.2, 30.9, 17.23, 'concreto', 0x8f8a80);
  caja(27.55, 27.8, 17.2, 17.7, 2.6, 31.1, L, BR);
  caja(3.4, 27.55, 17.2, 17.7, 30.85, 31.1, L, BR);
  caja(8.8, 9.05, 17.2, 17.7, 17.2, 19.2, L, BR);
  caja(2.8, 8.8, 17.2, 17.6, 16.95, 17.2, L, BR);
  caja(2.8, 3.05, 17.2, 17.6, 8.4, 17.2, L, BR);
  caja(13, 18, 17.2, 18.7, 10, 14.5, L, BR2);
  techo(12.98, 18.02, 9.98, 14.52, 18.72, 'concreto', CO);
  caja(15, 19, 17.2, 18.4, 23, 26, L, BR2);
}
