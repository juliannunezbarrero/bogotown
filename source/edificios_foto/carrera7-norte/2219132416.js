export const medidas = { ancho: 21.4, fondo: 42.5, alto: 35.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c614a, BR2 = 0x8d5542, BR3 = 0xa86c53;
  const WH = 0xc9cbc8, FR = 0xb9bcba, GL = 0x5d7282, GD = 0x3c4a55, ROOF = 0x8f8a82, DK = 0x2b2d30;
  const FH = 2.8, N = 11, H = FH * N, CT = 35.1;

  // axes of the slightly rotated main block: u along the front, d into the lot
  const L = (u, d) => [2.95 + 0.997 * u - 0.077 * d, 0.2 + 0.077 * u + 0.997 * d];

  // vertical prism, points ordered front-left, front-right, back-right, back-left
  function prisma(p, y0, y1, color, roofColor){
    const n = p.length;
    for (let i = 0; i < n; i++){
      const a = p[i], b = p[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', color);
    }
    const t = q => [q[0], y1, q[1]];
    cuad(t(p[0]), t(p[1]), t(p[2]), t(p[3]), 'concreto', roofColor || ROOF);
    if (n === 5){
      const m = [(p[4][0] + p[0][0]) / 2, (p[4][1] + p[0][1]) / 2];
      cuad(t(p[0]), t(p[3]), t(p[4]), t(m), 'concreto', roofColor || ROOF);
    }
  }
  // point on the wall P->Q, t metres along it and o metres outward
  function pt(P, Q, t, o, y){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], l = Math.sqrt(dx * dx + dz * dz);
    return [P[0] + dx / l * t + dz / l * o, y, P[1] + dz / l * t - dx / l * o];
  }
  const largo = (P, Q) => Math.sqrt((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2);
  function plano(P, Q, t0, t1, y0, y1, o, mat, col){
    cuad(pt(P, Q, t0, o, y0), pt(P, Q, t1, o, y0), pt(P, Q, t1, o, y1), pt(P, Q, t0, o, y1), mat, col);
  }
  // box along a wall, from offset o0 (inner) to o1 (outer)
  function bloque(P, Q, t0, t1, y0, y1, o0, o1, mat, col){
    plano(P, Q, t0, t1, y0, y1, o1, mat, col);
    plano(P, Q, t0, t1, y0, y1, o0, mat, col);
    for (const t of [t0, t1])
      cuad(pt(P, Q, t, o0, y0), pt(P, Q, t, o1, y0), pt(P, Q, t, o1, y1), pt(P, Q, t, o0, y1), mat, col);
    for (const y of [y0, y1])
      cuad(pt(P, Q, t0, o0, y), pt(P, Q, t1, o0, y), pt(P, Q, t1, o1, y), pt(P, Q, t0, o1, y), mat, col);
  }
  // window on an oblique wall
  function vent(P, Q, t0, t1, y0, y1, o, nx, vid){
    plano(P, Q, t0, t1, y0, y1, o + 0.03, 'metal', FR);
    const g = 0.07, w = (t1 - t0 - g) / nx;
    for (let i = 0; i < nx; i++)
      plano(P, Q, t0 + g + i * w, t0 + (i + 1) * w, y0 + g, y1 - g, o + 0.055, 'vidrio', vid || GL);
  }
  // open brick frame crowning a tower
  function corona(p, y0, y1, color){
    for (let i = 0; i < p.length; i++){
      const a = p[i], b = p[(i + 1) % p.length], l = largo(a, b);
      bloque(a, b, 0, l, y1 - 0.55, y1, -0.45, 0, 'ladrillo', color);
      bloque(a, b, 0, 0.5, y0, y1 - 0.55, -0.45, 0, 'ladrillo', color);
      bloque(a, b, l - 0.5, l, y0, y1 - 0.55, -0.45, 0, 'ladrillo', color);
    }
  }

  // ---------- MASSING ----------
  prisma([L(1, 1.4), L(14.84, 1.4), L(14.13, 21), L(1, 21)], 0, H, BR2);
  const TA = [L(0, 0), L(5, 0), L(5, 6.5), L(0, 6.5)];
  prisma(TA, 0, H + 1.6, BR3);
  corona(TA, H + 1.6, CT, BR3);
  const TB = [L(13, 0), [18.2, 1.4], [20.5, 4.4], [18.4, 6.65], L(13, 6)];
  prisma(TB, 0, H + 1.6, BR);
  corona(TB, H + 1.6, CT, BR);
  const TC = [[12.5, 20.5], [18.1, 21.98], [16.2, 27.2], [10.5, 25.9]];
  prisma(TC, 0, H + 1.4, BR);
  corona(TC, H + 1.4, CT - 0.3, BR);
  const TD = [[1.7, 16.2], [9.2, 17], [9.2, 23.45], [0.3, 20.55]];
  prisma(TD, 0, H + 1, BR3);
  const CN = [[9.3, 21], [15.5, 21.5], [16.1, 29.5], [8.7, 30]];
  prisma(CN, 0, H, BR2);
  const HW = FH * 8;
  const W = [[7.6, 30], [21.2, 28.75], [19.65, 42.3], [6.0, 42.3]];
  prisma(W, 0, HW, BR);
  for (let i = 0; i < 4; i++){
    const a = W[i], b = W[(i + 1) % 4];
    bloque(a, b, 0, largo(a, b), HW, HW + 0.7, -0.25, 0, 'ladrillo', BR);
  }
  corona([[17, 29.3], [21.1, 28.9], [20.55, 33.5], [16.6, 33.9]], HW, HW + 3.2, BR);

  // ---------- FRONT ----------
  const F0 = L(0, 0), F1 = L(13, 0);
  prisma([L(9.4, 0), L(13, 0), L(13, 2), L(9.4, 2)], 0, H + 0.7, BR);
  bloque(F0, F1, 5, 6.6, 0, H + 1.1, -1.6, 0.3, 'ladrillo', BR3);
  for (let f = 0; f < N; f++){
    const y = f * FH;
    vent(F0, F1, 2.4, 3.4, y + 0.6, y + 2.6, 0, 1);
    vent(F0, F1, 9.9, 12.2, y + 0.9, y + 2.5, 0, 3);
    if (f > 0){
      bloque(F0, F1, 6.6, 9.4, y - 0.2, y + 0.95, -0.2, 0, 'ladrillo', BR);
      bloque(F0, F1, 6.6, 9.4, y - 0.2, y, -1.45, -0.2, 'concreto', 0xa39a8e);
      vent(F0, F1, 6.8, 9.2, y + 0.1, y + 2.5, -1.4, 2, GD);
    }
  }
  // entrance in the recess
  vent(F0, F1, 6.8, 9.2, 0.05, 2.5, -1.4, 3, GD);
  bloque(F0, F1, 6.6, 9.6, 2.6, 2.8, -1.4, 0.75, 'concreto', 0xb5aca0);
  bloque(F0, F1, 6.6, 9.4, H, H + 0.7, -1.6, -1.3, 'ladrillo', BR);

  // ---------- RIGHT SIDE: window bands between the towers ----------
  const R0 = L(15.85, 5.5), R1 = L(15.2, 19.5), RL = largo(R0, R1);
  bloque(R0, R1, 4.2, 10, 0, H, -1.3, -0.15, 'liso', WH);
  for (let f = 0; f < N; f++){
    const y = f * FH, a = y + 1.05, b = y + FH - 0.02;
    bloque(R0, R1, 0, RL, f ? y - 0.12 : 0, y + 1.0, -1.25, 0, 'ladrillo', BR);
    vent(R0, R1, 0.9, 2.5, a, b - 0.2, -1.2, 2, GD);
    vent(R0, R1, 2.55, 4.15, a, b - 0.2, -1.2, 2, GD);
    vent(R0, R1, 4.25, 6.3, a, b - 0.15, -0.15, 2);
    // siding joints on the white panel
    for (let k = 1; k < 4; k++)
      plano(R0, R1, 6.35, 8.15, y + 1 + k * 0.42, y + 1.03 + k * 0.42, -0.13, 'liso', 0x9da19f);
    vent(R0, R1, 8.2, 9.95, a, b - 0.15, -0.15, 2);
    vent(R0, R1, 10.1, 11.85, a, b - 0.2, -1.2, 2);
    vent(R0, R1, 11.95, 13.7, a, b - 0.2, -1.2, 2, GD);
  }
  bloque(R0, R1, 4.0, RL, H - 0.12, H + 0.6, -1.25, 0, 'ladrillo', BR);
  bloque(R0, R1, 0, 4.0, H - 0.12, H + 0.6, -1.4, -1.15, 'ladrillo', BR);
  // junction with the rear tower
  prisma([L(13.5, 19.3), L(15.2, 19.3), [16.5, 21.4], [14.5, 21.4]], 0, H + 0.6, BR);

  // ---------- LEFT SIDE ----------
  const I0 = L(0, 16.2), I1 = L(0, 6.5), IL = largo(I0, I1);
  bloque(I0, I1, 0, 4.8, 0, H, -1.1, -0.15, 'liso', WH);
  bloque(I0, I1, 7.8, IL, 0, H, -1.1, -0.15, 'liso', WH);
  bloque(I0, I1, 7.1, 7.8, 0, H + 1, -1.1, 0.1, 'ladrillo', BR3);
  for (let f = 0; f < N; f++){
    const y = f * FH, a = y + 1.05, b = y + FH - 0.17;
    bloque(I0, I1, 0, IL, f ? y - 0.12 : 0, y + 1.0, -1.05, 0, 'ladrillo', BR3);
    vent(I0, I1, 0.15, 1.9, a, b, -0.15, 2);
    vent(I0, I1, 3.0, 4.75, a, b, -0.15, 2);
    vent(I0, I1, 4.9, 7.0, a, b, -1.0, 2, GD);
    vent(I0, I1, 7.9, IL - 0.05, a, b, -0.15, 2);
  }
  bloque(I0, I1, 0, IL, H - 0.12, H + 0.6, -1.05, 0, 'ladrillo', BR3);

  // ---------- REAR FACES ----------
  for (let f = 0; f < N; f++){
    const y = f * FH;
    vent(TD[2], TD[3], 1.6, 3.6, y + 0.95, y + 2.45, 0, 2);
    vent(TD[2], TD[3], 5.4, 7.4, y + 0.95, y + 2.45, 0, 2);
    vent(CN[3], CN[0], 1.4, 4.6, y + 0.95, y + 2.45, 0, 3);
    if (f >= 8) vent(CN[2], CN[3], 2, 5.4, y + 1.1, y + 2.5, 0, 3);
  }
  for (let f = 0; f < 8; f++){
    const y = f * FH;
    for (const e of [1, 2, 3]){
      const a = W[e], b = W[(e + 1) % 4], l = largo(a, b), s = l / 3;
      for (let k = 0; k < 3; k++)
        vent(a, b, k * s + 0.9, (k + 1) * s - 0.9, y + 0.95, y + 2.45, 0, 2);
    }
    vent(W[0], W[1], 10, 12, y + 0.95, y + 2.45, 0, 2);
  }

  // ---------- ROOF ----------
  caja(10.6, 14.2, H, H + 2.1, 16.2, 19.6, 'ladrillo', BR2);
  techo(10.5, 14.3, 16.1, 19.7, H + 2.12, 'concreto', ROOF);
  caja(6.2, 9.6, H, H + 1.9, 10.2, 14, 'ladrillo', BR2);
  techo(6.1, 9.7, 10.1, 14.1, H + 1.92, 'concreto', ROOF);
  caja(14.7, 14.95, H, H + 2.9, 12.6, 12.85, 'metal', DK);
  caja(14.7, 14.95, H, H + 2.9, 13.2, 13.45, 'metal', DK);
  caja(14.5, 15.15, H, H + 0.7, 12.4, 13.65, 'concreto', ROOF);
  // terrace railing at the front, between the towers
  for (const h of [1.05, 1.45])
    bloque(F0, F1, 9.4, 13, H + h, H + h + 0.05, -0.15, -0.1, 'metal', 0x77797a);
  for (let k = 0; k < 5; k++){
    const t = 9.45 + k * 0.86;
    bloque(F0, F1, t, t + 0.05, H + 0.7, H + 1.5, -0.15, -0.1, 'metal', 0x77797a);
  }
}
