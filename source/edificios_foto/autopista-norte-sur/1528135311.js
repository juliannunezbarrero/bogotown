export const medidas = { ancho: 34.8, fondo: 65.2, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x965a41, GRIS = 0x8b897f, GRIS2 = 0x6f6e67;
  const LOSA = 0x77756e, ACERO = 0x8d9190, NEGRO = 0x2c2e30;
  const VID = 0x55636b, CORT = 0xa9afae, MARCO = 0xd0cfc8;
  const N = 7, H = 2.7, B = 0.3, T = B + N * H; // 19.2
  const X0 = 0.3, X1 = 34.5, ZF = 1, ZB = 16;
  const WX0 = 8.4, WX1 = 26.4, WZ = 60;

  // ---- Main volumes ----
  caja(X0, X1, 0, T, ZF, ZB, 'ladrillo', LAD);
  caja(WX0, WX1, 0, T, ZB, WZ, 'ladrillo', LAD);
  techo(X0, X1, ZF, ZB, T + 0.02, 'concreto', LOSA);
  techo(WX0, WX1, ZB, WZ, T + 0.02, 'concreto', LOSA);

  // ---- Main facade: brick bays alternating with recessed grey strips ----
  const M = (X1 - X0) / 6;
  for (let m = 0; m < 6; m++) {
    const a = X0 + m * M, b = a + M, izq = m % 2 === 0;
    const b0 = izq ? a : b - 3.3, b1 = b0 + 3.3;
    const r0 = izq ? b1 : a, r1 = izq ? b : b0;
    const bc = (b0 + b1) / 2, rc = (r0 + r1) / 2;
    const acceso = m === 2;
    caja(b0, b1, 0, T + 0.6, 0.1, ZF, 'ladrillo', m % 3 === 1 ? LAD2 : LAD);
    caja(b0, b1, T + 0.6, T + 0.75, 0.05, ZF + 0.2, 'concreto', GRIS);
    caja(r0, r1, 0, T + 0.4, ZF - 0.12, ZF + 0.1, 'concreto', GRIS);
    for (let f = 0; f < N; f++) {
      const y = B + f * H;
      // window in the brick bay with a grey sill panel
      ventana('frente', bc - 1.05, bc + 1.05, y + 0.95, y + 2.35, 0.1,
        {vidrio: (f * 2 + m) % 3 === 0 ? CORT : VID, marco: MARCO, nx: 2});
      caja(bc - 1.15, bc + 1.15, y + 0.8, y + 0.94, 0.02, 0.12, 'concreto', GRIS);
      // slab edge in the recess
      caja(r0, r1, y + H - 0.22, y + H, 0.55, ZF, 'concreto', GRIS2);
      if (!(acceso && f === 0)) {
        ventana('frente', rc - 0.9, rc + 0.9, y + 0.85, y + 2.3, ZF - 0.12,
          {vidrio: (f + m) % 4 === 0 ? CORT : VID, marco: MARCO, nx: 2});
      }
    }
    if (acceso) {
      ventana('frente', rc - 1.05, rc + 1.05, 0.05, 2.4, ZF - 0.12,
        {vidrio: 0x46545a, marco: NEGRO, nx: 2});
      caja(r0 - 0.4, r1 + 0.4, 2.55, 2.75, -0.9, ZF, 'concreto', GRIS);
      caja(r0, r1, 0, 0.1, -0.5, ZF, 'concreto', GRIS2);
    }
  }
  // concrete plinth
  for (const [x, w] of [[X0, 0.1], [X1 - 0.1, 0.1]])
    caja(x, x + w, 0, T + 0.6, 0.05, ZF + 0.1, 'concreto', GRIS);

  // ---- Generic side and rear elevations ----
  const cara = (c, a0, a1, n, p) => {
    const s = (c === 'izq') ? -1 : 1, q = p + s * 0.05;
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const cen = a0 + (i + 0.5) * paso;
      const gris = i % 2 === 1;
      if (gris) {
        const u = cen - 1.2, v = cen + 1.2;
        if (c === 'fondo') caja(u, v, 0, T, p - 0.05, q, 'concreto', GRIS);
        else caja(Math.min(p, q), Math.max(p, q), 0, T, u, v, 'concreto', GRIS);
      }
      for (let f = 0; f < N; f++) {
        const y = B + f * H;
        ventana(c, cen - 0.85, cen + 0.85, y + 0.9, y + 2.3, gris ? q : p,
          {vidrio: (f * 3 + i) % 4 === 0 ? CORT : VID, marco: MARCO});
      }
    }
    // thin slab lines
    for (let f = 1; f <= N; f++) {
      const y = B + f * H;
      pano(c, a0, a1, y - 0.2, y, p + s * 0.03, 'concreto', GRIS);
    }
  };
  cara('izq', ZF + 0.3, ZB, 4, X0);
  cara('der', ZF + 0.3, ZB, 4, X1);
  cara('izq', ZB + 0.4, WZ, 8, WX0);
  cara('der', ZB + 0.4, WZ, 8, WX1);
  cara('fondo', WX0, WX1, 5, WZ);
  cara('fondo', X0, WX0 - 0.3, 2, ZB);
  cara('fondo', WX1 + 0.3, X1, 2, ZB);

  // ---- Parapets ----
  const P = T + 0.6;
  caja(X0, X0 + 0.2, T, P, ZF, ZB, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, T, P, ZF, ZB, 'ladrillo', LAD);
  caja(X0, WX0, T, P, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(WX1, X1, T, P, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(WX0, WX0 + 0.2, T, P, ZB, WZ, 'ladrillo', LAD);
  caja(WX1 - 0.2, WX1, T, P, ZB, WZ, 'ladrillo', LAD);
  caja(WX0, WX1, T, P, WZ - 0.2, WZ, 'ladrillo', LAD);

  // ---- Set-back penthouse level ----
  const A = T + 2.7;
  caja(1.6, 33.2, T, A, 4, 14, 'ladrillo', LAD);
  caja(1.4, 33.4, A, A + 0.25, 3.8, 14.2, 'concreto', GRIS);
  caja(10.2, 24.6, T, A, 14, 57, 'ladrillo', LAD);
  caja(10, 24.8, A, A + 0.25, 14.2, 57.2, 'concreto', GRIS);
  for (let m = 0; m < 6; m++) {
    const c = X0 + (m + 0.5) * M, k = Math.min(Math.max(c, 3.4), 31.4);
    ventana('frente', k - 1.5, k + 1.5, T + 0.15, T + 2.3, 4,
      {vidrio: VID, marco: ACERO, nx: 3});
  }
  for (let i = 0; i < 6; i++) {
    const z = 19 + i * 6.8;
    ventana('izq', z - 1, z + 1, T + 0.9, T + 2.3, 10.2, {vidrio: VID, marco: MARCO});
    ventana('der', z - 1, z + 1, T + 0.9, T + 2.3, 24.6, {vidrio: VID, marco: MARCO});
  }
  ventana('izq', 7.5, 10.5, T + 0.8, T + 2.3, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 7.5, 10.5, T + 0.8, T + 2.3, 33.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Grey steel terrace pergolas ----
  for (let m = 0; m < 6; m++) {
    const a = X0 + m * M + 0.25, b = X0 + (m + 1) * M - 0.25;
    for (const x of [a, (a + b) / 2, b])
      caja(x - 0.05, x + 0.05, T, A, 1.35, 1.45, 'metal', ACERO);
    caja(a - 0.05, b + 0.05, A - 0.12, A, 1.3, 1.45, 'metal', ACERO);
    for (let i = 0; i < 6; i++) {
      const x = a + (b - a) * i / 5;
      caja(x - 0.04, x + 0.04, A - 0.1, A + 0.02, 1.35, 4.05, 'metal', ACERO);
    }
    baranda('frente', a, b, T, 1.4, {alto: 1.15, color: ACERO, cada: 0.6});
  }

  // ---- Brick stair towers, flues, antenna and dish ----
  const R = A + 0.25;
  for (const x of [7, 23.5]) {
    caja(x, x + 4.2, A, R + 1.4, 6, 11, 'ladrillo', LAD2);
    caja(x - 0.12, x + 4.32, R + 1.4, R + 1.58, 5.88, 11.12, 'concreto', GRIS);
  }
  caja(14, 20, A, R + 1.2, 34, 39, 'ladrillo', LAD2);
  caja(13.9, 20.1, R + 1.2, R + 1.36, 33.9, 39.1, 'concreto', GRIS);
  for (const x of [5.2, 16.8, 29.6]) {
    caja(x, x + 0.5, T, R + 0.7, 3.5, 4.02, 'metal', NEGRO);
    caja(x - 0.08, x + 0.58, R + 0.7, R + 0.82, 3.42, 4.1, 'metal', NEGRO);
  }
  const Q = R + 1.58;
  caja(24.5, 24.56, Q - 0.05, Q + 1.4, 7, 7.06, 'metal', ACERO);
  caja(23.9, 25.16, Q + 1.2, Q + 1.25, 7, 7.06, 'metal', ACERO);
  caja(24.1, 24.96, Q + 0.9, Q + 0.95, 7, 7.06, 'metal', ACERO);
  caja(26.6, 26.7, Q - 0.05, Q + 0.45, 7, 7.1, 'metal', ACERO);
  cuad([26.25, Q + 0.25, 6.95], [27.05, Q + 0.25, 6.95],
       [27.05, Q + 0.95, 7.2], [26.25, Q + 0.95, 7.2], 'metal', GRIS2);
}
