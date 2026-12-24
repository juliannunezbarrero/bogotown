export const medidas = { ancho: 29.8, fondo: 14.6, alto: 24.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x8a5b49, L2 = 0x7d5142, L3 = 0x6f483b;
  const M = 0x2b2826, BL = 0xd9d6cd, GR = 0x8d8a84;
  const claro = 0xb4bfc4, medio = 0x8c9ba5, osc = 0x4a5459;
  const Z = 2.1, ZB = 14.5, X0 = 0.1, X1 = 29.7;
  const YB = 3.8, YR = 21.7, YP = 22.1;
  const N = 6, H = 2.85, S0 = 5.15, HV = 1.6;
  const ZG = 3.4;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YB, ZG, ZB, 'ladrillo', L2);
  caja(1.0, 9.9, YB, YR, Z, ZB, 'ladrillo', L);
  caja(9.9, 15.1, YB, YR, 3.3, ZB, 'ladrillo', L);
  caja(15.1, 28.8, YB, YR, Z, ZB, 'ladrillo', L);
  // side strips behind the corner windows
  caja(X0, 1.0, YB, YR, 4.2, ZB, 'ladrillo', L);
  caja(28.8, X1, YB, YR, 6.2, 8.4, 'ladrillo', L);
  caja(28.8, 29.2, YB, YR, 8.4, 10, 'ladrillo', L2);
  caja(28.8, X1, YB, YR, 10, ZB, 'ladrillo', L);

  // glazed corners: brick bands with recessed glass between them
  const esquina = (xa, xb, zb, izq) => {
    let y = YB;
    for (let i = 0; i < N; i++) {
      const s = S0 + i * H, t = s + HV;
      caja(xa, xb, y, s, Z, zb, 'ladrillo', L);
      const ga = izq ? xa + 0.14 : xa, gb = izq ? xb : xb - 0.14;
      caja(ga, gb, s, t, Z + 0.14, zb, 'vidrio', i % 3 === 1 ? medio : claro);
      const e = izq ? ga - 0.03 : gb - 0.04;
      caja(e, e + 0.07, s, t, Z + 0.11, Z + 0.18, 'metal', M);
      caja(e, e + 0.07, s, t, zb - 0.55, zb - 0.48, 'metal', M);
      caja(e, e + 0.07, s, t, zb - 0.08, zb, 'metal', M);
      caja(ga, gb, s, s + 0.06, Z + 0.1, Z + 0.16, 'metal', M);
      caja(ga, gb, t - 0.06, t, Z + 0.1, Z + 0.16, 'metal', M);
      caja(e, e + 0.07, s, s + 0.06, Z + 0.14, zb, 'metal', M);
      caja(e, e + 0.07, t - 0.06, t, Z + 0.14, zb, 'metal', M);
      y = t;
    }
    caja(xa, xb, y, YR, Z, zb, 'ladrillo', L);
  };
  esquina(X0, 1.0, 4.2, true);
  esquina(28.8, X1, 6.2, false);

  // oblique brick wall between the stair tower and the right wing
  cuad([12.9, YB, 3.3], [15.1, YB, Z], [15.1, YP, Z], [12.9, YP, 3.3], 'ladrillo', L2);
  cuad([12.9, YP, 3.3], [15.1, YP, Z], [15.1, YP, 3.3], [14, YP, 3.3], 'ladrillo', L2);
  cuad([12.9, YB, 3.3], [15.1, YB, Z], [15.1, YB, 3.3], [14, YB, 3.3], 'liso', BL);

  // white slab edge / soffit above the recessed ground floor
  caja(X0, 9.9, 3.7, 3.82, Z - 0.05, ZG, 'liso', BL);
  caja(15.1, X1, 3.7, 3.82, Z - 0.05, ZG, 'liso', BL);

  // ---------- Roof and parapets ----------
  const g = 0.25;
  techo(X0 + g, 9.9, Z + g, ZB - g, YR + 0.02, 'concreto', GR);
  techo(9.9, 15.1, 3.3 + g, ZB - g, YR + 0.02, 'concreto', GR);
  techo(15.1, 29.2 - g, Z + g, ZB - g, YR + 0.02, 'concreto', GR);
  caja(X0, 9.9, YR, YP, Z, Z + g, 'ladrillo', L);
  caja(9.9, 15.1, YR, YP, 3.3, 3.3 + g, 'ladrillo', L);
  caja(15.1, X1, YR, YP, Z, Z + g, 'ladrillo', L);
  caja(X0, X1, YR, YP, ZB - g, ZB, 'ladrillo', L);
  caja(X0, X0 + g, YR, YP, Z + g, ZB - g, 'ladrillo', L);
  caja(X1 - g, X1, YR, YP, Z + g, 8.4, 'ladrillo', L);
  caja(29.2 - g, 29.2, YR, YP, 8.4, 10, 'ladrillo', L);
  caja(X1 - g, X1, YR, YP, 10, ZB - g, 'ladrillo', L);
  caja(29.2, X1 - g, YR, YP, 8.4 - g, 8.4, 'ladrillo', L);
  caja(29.2, X1 - g, YR, YP, 10, 10 + g, 'ladrillo', L);

  // stair / lift head
  caja(9.8, 13.8, YR, 23.7, 4.3, 9.2, 'ladrillo', L);
  techo(9.9, 13.7, 4.4, 9.1, 23.72, 'concreto', GR);
  ventana('fondo', 11, 12.6, 22.3, 23.2, 9.2, {vidrio: osc, marco: M, nx: 2});

  // chimneys with corbelled, perforated caps
  const chimenea = (a, b, z0, z1, y0, top) => {
    caja(a, b, y0, top - 0.85, z0, z1, 'ladrillo', L);
    caja(a - 0.08, b + 0.08, top - 0.85, top - 0.62, z0 - 0.08, z1 + 0.08, 'ladrillo', L3);
    caja(a + 0.08, b - 0.08, top - 0.62, top - 0.2, z0 + 0.08, z1 - 0.08, 'liso', 0x1d1917);
    const n = 4, w = 0.18;
    for (let i = 0; i < n; i++) {
      const x = a + (b - a - w) * i / (n - 1);
      caja(x, x + w, top - 0.62, top - 0.2, z0, z0 + w, 'ladrillo', L);
      caja(x, x + w, top - 0.62, top - 0.2, z1 - w, z1, 'ladrillo', L);
    }
    caja(a - 0.08, b + 0.08, top - 0.2, top, z0 - 0.08, z1 + 0.08, 'ladrillo', L3);
  };
  chimenea(8.1, 9.9, 1.65, 3.3, YB, 24.0);
  chimenea(13.75, 15.1, 3.35, 4.9, YR, 24.8);

  // ---------- Glazed stair tower ----------
  const TY = 21.2;
  caja(9.9, 12.9, 0, 1.2, 2.3, ZG, 'ladrillo', L2);
  caja(9.9, 12.9, 1.2, TY, 2.3, ZG, 'vidrio', 0x65777f);
  [9.9, 11.05, 12.2, 12.87].forEach(x =>
    caja(x, x + 0.07, 1.2, TY, 2.24, 2.32, 'metal', M));
  caja(12.86, 12.94, 1.2, TY, 2.74, 2.81, 'metal', M);
  const barra = y => caja(9.9, 12.94, y, y + 0.07, 2.24, 3.3, 'metal', M);
  barra(1.2);
  barra(2.6);
  for (let i = 0; i <= N; i++) {
    const y = 3.75 + i * H;
    barra(y);
    if (i < N) {
      barra(y + 1.05);
      // darker spandrel panes at slab level
      pano('frente', 9.97, 12.87, y + 0.07, y + 1.05, 2.285, 'vidrio', 0x3d4a50);
    }
  }
  caja(9.9, 13.0, TY, TY + 0.12, 2.1, 3.3, 'metal', M);

  // ---------- Main facade windows ----------
  const vent = (a, b, y0, y1, p, col, izq, der) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: col, marco: M});
    if (izq) caja(a + 0.38, a + 0.45, y0, y1, p - 0.05, p, 'metal', M);
    if (der) caja(b - 0.45, b - 0.38, y0, y1, p - 0.05, p, 'metal', M);
  };
  const colI = [claro, osc, claro, claro, medio, medio];
  const colA = [claro, osc, claro, osc, claro, medio];
  const colB = [claro, claro, claro, osc, medio, medio];
  const colC = [claro, claro, claro, medio, claro, osc];
  for (let i = 0; i < N; i++) {
    const s = S0 + i * H, t = s + HV;
    vent(4.4, 7.85, s, t, Z, colI[i], true, true);
    vent(16.7, 20.4, s, t, Z, colA[i], true, true);
    vent(21.3, 24.0, s, t, Z, colB[i], false, true);
    vent(26.2, 28.4, s, t, Z, colC[i], false, true);
  }
  // dark panel joining the two top-floor windows
  const st = S0 + 5 * H;
  caja(20.4, 21.3, st, st + HV, Z - 0.04, Z, 'liso', 0x40332d);

  // ---------- Ground floor ----------
  ventana('frente', 0.2, 1.1, 1.5, 3.6, ZG, {vidrio: claro, marco: M});
  ventana('frente', 2.0, 4.4, 1.5, 3.6, ZG, {vidrio: claro, marco: M, nx: 3});
  caja(1.15, 1.75, 1.2, 3.7, 2.6, ZG, 'ladrillo', L);
  // entrance
  ventana('frente', 5.9, 9.85, 1.2, 3.65, ZG, {vidrio: 0x39434a, marco: M, nx: 3});
  caja(8.35, 8.4, 1.9, 2.6, ZG - 0.12, ZG, 'metal', 0xb0a070);
  // slatted windows of the right wing
  [[16.6, 20.7], [21.5, 25.1]].forEach(([a, b]) => {
    ventana('frente', a, b, 1.75, 3.6, ZG, {vidrio: 0xaaa99a, marco: M});
    for (let k = 1; k < 8; k++) {
      const y = 1.75 + k * 0.23;
      caja(a + 0.07, b - 0.07, y, y + 0.035, ZG - 0.04, ZG, 'metal', 0x4b463e);
    }
    caja(a + 0.45, a + 0.52, 1.75, 3.6, ZG - 0.06, ZG, 'metal', M);
    caja(b - 0.52, b - 0.45, 1.75, 3.6, ZG - 0.06, ZG, 'metal', M);
  });
  caja(28.8, X1, 0, 3.7, 2.5, ZG, 'ladrillo', L);

  // raised brick planters and terrace
  const PB = 1.2, PZ = 0.8;
  caja(X0, 5.3, 0, PB, 2.15, ZG, 'ladrillo', L);
  caja(5.3, 6.0, 0, PB, PZ, ZG, 'ladrillo', L);
  caja(9.6, 17.0, 0, PB, PZ, 2.3, 'ladrillo', L);
  caja(12.9, 17.0, 0, PB, 2.3, ZG, 'ladrillo', L);
  techo(X0 + 0.2, 5.1, 2.35, ZG, PB + 0.02, 'concreto', 0xd4d3cf);
  techo(9.8, 16.8, 1.0, 2.2, PB + 0.02, 'concreto', 0xd4d3cf);
  techo(13.0, 16.8, 2.2, ZG, PB + 0.02, 'concreto', 0xd4d3cf);
  caja(17.0, X1, 0, 0.35, PZ, ZG, 'ladrillo', 0x8f5f4e);

  // marble steps
  const NP = 7;
  for (let k = 0; k < NP; k++) {
    caja(6.0, 9.6, k * PB / NP, (k + 1) * PB / NP, PZ + k * 0.26, ZG,
      'concreto', k % 2 ? 0x9ca1a3 : 0xb1b5b5);
  }
  // green handrail with brass top
  const V = 0x23523c;
  for (let k = 0; k < NP; k++) {
    const y = (k + 1) * PB / NP, z = PZ + k * 0.26 + 0.1;
    caja(8.28, 8.32, y, y + 0.92, z, z + 0.04, 'metal', V);
  }
  const ya = PB / NP, yb = PB, za = PZ + 0.1, zb = PZ + 6 * 0.26 + 0.14;
  cuad([8.3, ya + 0.84, za], [8.3, yb + 0.84, zb], [8.3, yb + 0.94, zb], [8.3, ya + 0.94, za], 'metal', 0x9a8748);
  cuad([8.3, ya + 0.2, za], [8.3, yb + 0.2, zb], [8.3, yb + 0.5, zb], [8.3, ya + 0.5, za], 'metal', V);

  // ---------- Right side ----------
  for (let i = 0; i < N; i++) {
    const s = S0 + i * H, t = s + HV;
    ventana('der', 7.0, 7.75, s + 0.6, t, X1, {vidrio: medio, marco: M});
    ventana('der', 8.85, 9.5, s - 0.1, t, 29.2, {vidrio: osc, marco: M});
    ventana('der', 11.0, 13.7, s, t, X1, {vidrio: i % 2 ? medio : claro, marco: M, nx: 2});
  }
  ventana('der', 4.2, 7.2, 1.6, 3.5, X1, {vidrio: medio, marco: M, nx: 4});
  ventana('der', 10.8, 13.8, 1.6, 3.5, X1, {vidrio: claro, marco: M, nx: 3});
  caja(29.6, 29.76, 3.7, 3.82, ZG, ZB, 'liso', BL);

  // ---------- Left side (inferred) ----------
  for (let i = 0; i < N; i++) {
    const s = S0 + i * H, t = s + HV;
    ventana('izq', 6.4, 7.2, s + 0.6, t, X0, {vidrio: medio, marco: M});
    ventana('izq', 10.4, 12.6, s, t, X0, {vidrio: i % 2 ? claro : medio, marco: M, nx: 2});
  }
  ventana('izq', 5.0, 6.6, 1.7, 3.4, X0, {vidrio: claro, marco: M, nx: 4});

  // ---------- Back (inferred) ----------
  rejilla(1.2, 28.6, S0 - 0.6, S0 - 0.6 + N * H, 7, N, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2, w = i % 3 === 0 ? 0.6 : 1.25;
    const s = S0 + j * H;
    ventana('fondo', c - w, c + w, i % 3 === 0 ? s + 0.5 : s, s + HV, ZB,
      {vidrio: (i + j) % 3 ? claro : medio, marco: M, nx: i % 3 === 0 ? 1 : 2});
  });
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 3 + i * 5.2, 5.4 + i * 5.2, 1.2, 3.1, ZB, {vidrio: osc, marco: M, nx: 2});
  }
}
