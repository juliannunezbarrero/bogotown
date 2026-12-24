export const medidas = { ancho: 5, fondo: 10, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5540, BR2 = 0x86452f, CON = 0xaaa698, CON2 = 0x949184, STAIN = 0x5f5d55, CAP = 0x8f9184, DARK = 0x1b1d1e;
  const cx = 2.5, cz = 2.88;
  // point at radius r, tangential offset t, height y, angle a
  const P = (r, t, y, a) => [cx + r * Math.cos(a) - t * Math.sin(a), y, cz + r * Math.sin(a) + t * Math.cos(a)];
  // radial tapered prism: bottom (ri0..ro0 at y0), top (ri1..ro1 at y1)
  const prisma = (a, ri0, ro0, y0, ri1, ro1, y1, w0, w1, mat, col) => {
    const b = [P(ri0, -w0, y0, a), P(ro0, -w0, y0, a), P(ro0, w0, y0, a), P(ri0, w0, y0, a)];
    const t = [P(ri1, -w1, y1, a), P(ro1, -w1, y1, a), P(ro1, w1, y1, a), P(ri1, w1, y1, a)];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(b[i], b[j], t[j], t[i], mat, col);
    }
    cuad(t[0], t[1], t[2], t[3], mat, col);
    cuad(b[0], b[1], b[2], b[3], mat, col);
  };

  // base slab joining all the parts
  caja(0, 5, 0, 0.06, 0, 10, 'concreto', 0x8b897f);

  // ---------- WATER TANK ----------
  const N = 16, R = 2.08, yB = 5.35, yT = 8.15;
  for (let i = 0; i < N; i++) {
    const a = i * Math.PI * 2 / N, b = (i + 1) * Math.PI * 2 / N;
    const ring = (r0, y0, r1, y1, col) =>
      cuad(P(r0, 0, y0, a), P(r0, 0, y0, b), P(r1, 0, y1, b), P(r1, 0, y1, a), 'concreto', col);
    ring(R, yB + 0.45, R, yT, i % 3 === 0 ? 0xa39f92 : CON);
    // lower ring beam
    ring(R + 0.05, yB, R + 0.05, yB + 0.45, CON2);
    ring(R + 0.05, yB + 0.45, R, yB + 0.45, STAIN);
    // underside
    ring(R + 0.05, yB, 0.3, yB, 0x77756b);
    // top rim and shallow roof
    ring(R, yT - 0.12, R + 0.05, yT - 0.12, CON2);
    ring(R + 0.05, yT - 0.12, R + 0.05, yT, 0x7c7a70);
    ring(R + 0.05, yT, 0.3, yT + 0.2, 0x8c897d);
    // damp streaks
    const p0 = P(R + 0.008, 0, 0, a), p1 = P(R + 0.008, 0, 0, b);
    const q0 = P(R + 0.058, 0, 0, a), q1 = P(R + 0.058, 0, 0, b);
    const mancha = (A, B, f0, f1, y0, y1, col) => {
      const m = (f, y) => [A[0] + (B[0] - A[0]) * f, y, A[2] + (B[2] - A[2]) * f];
      cuad(m(f0, y0), m(f1, y0), m(f1, y1), m(f0, y1), 'concreto', col);
    };
    for (let k = 0; k < 4; k++) {
      const f = 0.12 + k * 0.2 + ((i * 3 + k) % 4) * 0.02;
      const len = 0.35 + ((i * 7 + k * 5) % 6) * 0.22;
      mancha(p0, p1, f, f + 0.05 + (k % 2) * 0.04, yT - 0.12 - len, yT - 0.12, 0x858277);
      const l2 = 0.14 + ((i * 5 + k * 3) % 5) * 0.06;
      mancha(q0, q1, f, f + 0.12, yB + 0.45 - l2, yB + 0.45, STAIN);
    }
  }
  caja(cx - 0.36, cx + 0.36, yT + 0.12, yT + 0.27, cz - 0.36, cz + 0.36, 'concreto', CON2);
  caja(cx - 0.36, cx + 0.36, yB - 0.35, yB + 0.05, cz - 0.36, cz + 0.36, 'concreto', CON2);

  // eight inclined legs continuing as ribs up the tank
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 8 + k * Math.PI / 4;
    prisma(a, 2.02, 2.46, 0, 1.82, 2.32, yB, 0.19, 0.17, 'concreto', CON);
    prisma(a, 1.95, 2.32, yB, 1.98, 2.2, yT + 0.03, 0.17, 0.14, 'concreto', 0xb0ac9f);
    // radial beams below the tank
    prisma(a, 0.25, 1.95, yB - 0.32, 0.25, 1.95, yB + 0.02, 0.1, 0.1, 'concreto', 0x858277);
  }

  // ladder rungs on the front leg
  const al = -3 * Math.PI / 8;
  const rad = y => y < yB ? 2.46 - 0.14 * y / yB : 2.32 - 0.12 * (y - yB) / (yT + 0.03 - yB);
  for (let y = 0.6; y < 8.0; y += 0.34) {
    const r = rad(y);
    prisma(al, r - 0.03, r + 0.07, y, r - 0.03, r + 0.07, y + 0.03, 0.15, 0.15, 'metal', 0x4a4b49);
  }

  // camera mast and electrical box
  const m = P(2.1, 0, 0, al);
  caja(m[0] - 0.025, m[0] + 0.025, 7.9, 9.25, m[2] - 0.025, m[2] + 0.025, 'metal', 0x9a9d9c);
  caja(m[0] - 0.09, m[0] + 0.09, 9.2, 9.4, m[2] - 0.09, m[2] + 0.09, 'metal', 0x5c6365);
  prisma(al, 2.15, 2.38, 7.2, 2.15, 2.38, 7.45, 0.1, 0.1, 'metal', 0xb9bbb7);

  // star-shaped metal frame on top of the tank
  const sx = cx + 0.1, sz = cz;
  const barra = (x0, y0, x1, y1) => {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * 0.018, ny = (x1 - x0) / L * 0.018;
    cuad([x0 - nx, y0 - ny, sz], [x1 - nx, y1 - ny, sz], [x1 + nx, y1 + ny, sz], [x0 + nx, y0 + ny, sz], 'metal', 0x5b5d5c);
  };
  const st = [];
  for (let i = 0; i < 5; i++) {
    const a = Math.PI / 2 + i * Math.PI * 4 / 5;
    st.push([sx + 0.55 * Math.cos(a), 8.78 + 0.55 * Math.sin(a)]);
  }
  for (let i = 0; i < 5; i++) {
    const p = st[i], q = st[(i + 1) % 5];
    barra(p[0], p[1], q[0], q[1]);
  }
  caja(sx - 0.02, sx + 0.02, 8.3, 9.32, sz - 0.02, sz + 0.02, 'metal', 0x5b5d5c);

  // ---------- PERIMETER BRICK WALL ----------
  const H = 2.65;
  // fence bay on the left
  caja(0, 1.7, 0, 0.72, 0, 0.3, 'ladrillo', BR);
  caja(0, 1.7, 0.72, 0.8, 0, 0.32, 'ladrillo', BR2);
  caja(0, 1.7, 0.78, 2.5, 0.2, 0.26, 'metal', DARK);
  ventana('frente', 0.02, 1.68, 0.82, 2.48, 0.2, {vidrio: 0x1d2822, marco: DARK, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  baranda('frente', 0, 1.7, 0.8, 0.1, {alto: 1.7, color: DARK, cada: 0.12});
  // brick bay on the front
  caja(2.3, 4.4, 0, H - 0.2, 0.04, 0.3, 'ladrillo', BR);
  caja(2.3, 4.4, H - 0.2, H, 0.01, 0.33, 'ladrillo', BR2);
  for (let x = 2.38; x < 4.38; x += 0.1) pano('frente', x, x + 0.012, H - 0.2, H, 0.004, 'liso', 0x5f3325);
  // side wall
  caja(4.72, 4.97, 0, H - 0.2, 0.55, 6.3, 'ladrillo', BR);
  caja(4.69, 5, H - 0.2, H, 0.55, 6.3, 'ladrillo', BR2);
  // piers with concrete caps and balls
  const pilar = (x0, x1) => {
    const z0 = 0, z1 = 0.6, xm = (x0 + x1) / 2, zm = 0.3, y = H - 0.05, t = y + 0.4, s = 0.12;
    caja(x0, x1, 0, y, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y, y + 0.1, z0, z1, 'concreto', CAP);
    const b = [[x0, y + 0.1, z0], [x1, y + 0.1, z0], [x1, y + 0.1, z1], [x0, y + 0.1, z1]];
    const u = [[xm - s, t, zm - s], [xm + s, t, zm - s], [xm + s, t, zm + s], [xm - s, t, zm + s]];
    for (let i = 0; i < 4; i++) cuad(b[i], b[(i + 1) % 4], u[(i + 1) % 4], u[i], 'concreto', CAP);
    techo(xm - s, xm + s, zm - s, zm + s, t, 'concreto', CAP);
    // faceted ball
    const r = 0.14, yc = t + 0.12, lv = [-1.1, -0.4, 0.4, 1.1];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) {
      const q = (e, n) => [xm + r * Math.cos(e) * Math.cos(n * Math.PI / 4), yc + r * Math.sin(e), zm + r * Math.cos(e) * Math.sin(n * Math.PI / 4)];
      cuad(q(lv[j], i), q(lv[j], i + 1), q(lv[j + 1], i + 1), q(lv[j + 1], i), 'concreto', CAP);
    }
    const c = r * Math.cos(1.1) * 0.8;
    techo(xm - c, xm + c, zm - c, zm + c, yc + r * Math.sin(1.1), 'concreto', CAP);
  };
  pilar(1.7, 2.3);
  pilar(4.4, 5);

  // graffiti strokes on the front wall
  const trazo = (pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * w, ny = (x1 - x0) / L * w;
      cuad([x0 - nx, y0 - ny, 0.03], [x1 - nx, y1 - ny, 0.03], [x1 + nx, y1 + ny, 0.03], [x0 + nx, y0 + ny, 0.03], 'liso', col);
    }
  };
  trazo([[2.5, 0.95], [2.42, 1.65], [2.55, 1.8], [2.7, 1.3], [2.88, 1.85], [3.0, 1.7], [2.85, 1.0]], 0.018, 0x2a2523);
  trazo([[3.0, 1.0], [3.2, 1.75], [3.35, 1.05], [3.5, 1.7], [3.55, 1.2]], 0.018, 0x2a2523);
  trazo([[3.7, 1.35], [3.95, 1.95], [4.2, 1.35], [3.7, 1.75], [4.2, 1.75], [3.7, 1.35]], 0.02, 0x4b6f9c);
  trazo([[3.75, 0.7], [3.75, 1.15], [4.0, 0.95], [4.15, 1.15], [4.15, 0.7]], 0.02, 0x4b6f9c);

  // ---------- GATEHOUSE (behind, facing the side street) ----------
  const gx0 = 0.5, gx1 = 4.65, gz0 = 6.3, gz1 = 9.65, gh = 2.65;
  caja(gx0, gx1, 0, gh, gz0, gz1, 'ladrillo', BR);
  caja(gx0 - 0.03, gx1 + 0.03, 0, 0.25, gz0 - 0.03, gz1 + 0.03, 'concreto', 0x7f7c72);
  // concrete roof slab with sloping fascia
  caja(0.2, 5, gh, gh + 0.22, 6.0, 10, 'concreto', CAP);
  const f0 = [[0.2, 6.0], [5, 6.0], [5, 10], [0.2, 10]], f1 = [[0.6, 6.4], [4.6, 6.4], [4.6, 9.6], [0.6, 9.6]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([f0[i][0], gh + 0.22, f0[i][1]], [f0[j][0], gh + 0.22, f0[j][1]],
         [f1[j][0], gh + 0.5, f1[j][1]], [f1[i][0], gh + 0.5, f1[i][1]], 'concreto', 0x7e8076);
  }
  techo(0.6, 4.6, 6.4, 9.6, gh + 0.5, 'concreto', 0x88867b);
  // large dark window with sill and security bars
  ventana('der', 7.15, 9.05, 1.0, 2.4, gx1, {vidrio: 0x2b3535, marco: 0x222625, nx: 3, ny: 1});
  caja(gx1 - 0.02, gx1 + 0.15, 0.88, 0.99, 7.05, 9.15, 'concreto', CAP);
  baranda('der', 7.15, 9.05, 0.99, gx1 + 0.1, {alto: 0.35, color: 0xc5c8c5, cada: 0.3});
  // concrete lintel
  caja(gx1 - 0.02, gx1 + 0.06, 2.45, gh, gz0, gz1, 'concreto', CAP);
  // remaining faces
  ventana('frente', 1.4, 2.9, 1.0, 2.3, gz0, {vidrio: 0x2b3535, marco: 0x222625, nx: 2, ny: 1});
  ventana('fondo', 2.7, 4.0, 1.0, 2.3, gz1, {vidrio: 0x2b3535, marco: 0x222625, nx: 2, ny: 1});
  caja(1.0, 1.9, 0, 2.15, gz1 - 0.02, gz1 + 0.05, 'metal', 0x3c4341);
  ventana('izq', 7.6, 8.4, 1.5, 2.2, gx0, {vidrio: 0x2b3535, marco: 0x222625});
  // small security camera on the roof edge
  caja(4.7, 4.76, gh + 0.2, gh + 0.55, 8.3, 8.36, 'metal', 0xd8dad8);
  caja(4.66, 4.94, gh + 0.5, gh + 0.62, 8.27, 8.39, 'metal', 0xd8dad8);
}
