export const medidas = { ancho: 10.1, fondo: 24.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eaec, BL2 = 0xd9dbde, AZ = 0x2b3f86, GR = 0x8e9093, OSC = 0x2c3036;
  const VID = 0x8f9ca6, MAR = 0xc9ccd0, TINTA = 0xf4f6fa;
  const L = 0.1, R = 10.0, RT = 9.6;

  // ---------- Main volumes ----------
  caja(L, R, 0, 3.0, 1.6, 10.3, 'liso', BL);          // recessed ground floor
  caja(L, R, 3.0, 6.1, 0.4, 10.3, 'liso', BL);        // upper floor
  caja(L, RT, 0, 6.0, 10.3, 13.6, 'liso', BL);        // middle
  caja(5.85, RT, 0, 6.0, 13.6, 18.9, 'liso', BL);     // beside the patio
  caja(L, RT, 0, 6.0, 18.9, 24.6, 'liso', BL);        // rear

  // side strip with sloping top
  caja(RT, R, 0, 4.5, 10.3, 14.4, 'liso', BL);
  cuad([R, 4.5, 10.3], [R, 4.5, 14.4], [R, 4.6, 14.4], [R, 5.85, 10.3], 'liso', BL);
  cuad([RT, 4.5, 14.4], [R, 4.5, 14.4], [R, 4.6, 14.4], [RT, 4.6, 14.4], 'liso', BL);
  inclinado(RT, R, 5.85, 10.3, 4.6, 14.4, 'liso', BL2);

  // ---------- Upper front wall with deep window recesses ----------
  const vx = [[2.1, 3.7], [4.5, 6.1], [8.1, 9.6]];
  caja(L, R, 3.0, 3.55, 0, 0.4, 'liso', BL);
  caja(L, R, 5.45, 6.1, 0, 0.4, 'liso', BL);
  let px = L;
  for (const [a, b] of vx) {
    caja(px, a, 3.55, 5.45, 0, 0.4, 'liso', BL);
    px = b;
    ventana('frente', a + 0.03, b - 0.03, 3.58, 5.42, 0.4, {vidrio: VID, marco: MAR, grosor: 0.06});
    pano('frente', a + 0.2, b - 0.2, 3.75, 4.35, 0.35, 'liso', 0xc4c1ba);
    pano('frente', a + 0.3, b - 0.45, 4.12, 4.2, 0.34, 'liso', 0x6d7480);
    pano('frente', a + 0.3, b - 0.6, 3.92, 3.98, 0.34, 'liso', 0x6d7480);
  }
  caja(px, R, 3.55, 5.45, 0, 0.4, 'liso', BL);

  // ---------- Sign crown ----------
  const S0 = 5.7, S1 = 7.9;
  caja(L, 10.06, S0, S1, -0.12, 0.13, 'liso', AZ);
  caja(9.8, 10.06, S0, S1, 0.13, 10.3, 'liso', AZ);
  caja(L, 0.35, 6.1, S1, 0.13, 10.3, 'liso', BL);
  caja(0.35, 9.8, 6.0, S1, 10.05, 10.3, 'liso', BL2);
  caja(L, 10.06, S1, S1 + 0.05, -0.12, 0.15, 'metal', 0x3b4d92);
  caja(9.78, 10.06, S1, S1 + 0.05, 0.15, 10.3, 'metal', 0x3b4d92);
  techo(0.35, 9.8, 0.13, 10.05, 6.12, 'concreto', GR);

  // front lettering
  aviso('frente', 0.45, 4.6, 6.78, 7.45, -0.14, 'LA CAROLINA', {fondo: AZ, tinta: TINTA});
  aviso('frente', 2.6, 4.55, 6.3, 6.68, -0.14, 'Salud digestiva', {fondo: AZ, tinta: TINTA});
  aviso('frente', 5.9, 9.6, 6.78, 7.45, -0.14, 'MEDICAL IPS', {fondo: AZ, tinta: TINTA});
  aviso('frente', 5.95, 8.2, 6.3, 6.68, -0.14, 'Bienestar integral', {fondo: AZ, tinta: TINTA});
  // side lettering
  aviso('der', 0.6, 4.75, 6.78, 7.45, 10.07, 'LA CAROLINA', {fondo: AZ, tinta: TINTA});
  aviso('der', 2.8, 4.7, 6.3, 6.68, 10.07, 'Salud digestiva', {fondo: AZ, tinta: TINTA});
  aviso('der', 6.05, 9.75, 6.78, 7.45, 10.07, 'MEDICAL IPS', {fondo: AZ, tinta: TINTA});
  aviso('der', 6.1, 8.35, 6.3, 6.68, 10.07, 'Bienestar integral', {fondo: AZ, tinta: TINTA});

  // round logo: pt maps (u, v) to the relevant face
  const sector = (pt, cu, cv, r, g0, g1, n, col) => {
    const st = (g1 - g0) / (2 * n);
    const q = (g) => pt(cu + r * Math.cos(g), cv + r * Math.sin(g));
    for (let i = 0; i < n; i++) {
      const g = g0 + 2 * i * st;
      cuad(pt(cu, cv), q(g), q(g + st), q(g + 2 * st), 'liso', col);
    }
  };
  const logo = (cara, cu, cv) => {
    const capa = (d) => cara === 'frente'
      ? (u, v) => [u, v, -0.14 - d]
      : (u, v) => [10.065 + d, v, u];
    const P = Math.PI;
    sector(capa(0.005), cu, cv, 0.6, 0, 2 * P, 10, 0xf1ede8);
    sector(capa(0.012), cu, cv, 0.55, P * 0.45, P * 1.3, 5, 0xd98a55);
    sector(capa(0.012), cu, cv, 0.55, -P * 0.4, P * 0.38, 5, 0x5f8fc8);
    sector(capa(0.02), cu + 0.08, cv - 0.12, 0.24, 0, 2 * P, 6, 0xf1ede8);
    sector(capa(0.027), cu + 0.05, cv - 0.16, 0.14, 0, 2 * P, 6, 0xd98a55);
  };
  logo('frente', 5.25, 6.88);
  logo('der', 5.4, 6.88);

  // ---------- Ground floor front ----------
  caja(L, 0.45, 0, 3.0, 0, 1.6, 'liso', BL);
  caja(9.65, R, 0, 3.0, 0, 1.6, 'liso', BL);
  ventana('frente', 0.8, 3.2, 0.7, 2.6, 1.6, {vidrio: 0x55636d, marco: 0xe0e2e4, nx: 3});
  ventana('frente', 3.8, 5.8, 0.05, 2.6, 1.6, {vidrio: 0x55636d, marco: 0xe0e2e4, nx: 2});
  ventana('frente', 6.4, 9.2, 0.7, 2.75, 1.6, {vidrio: 0x55636d, marco: 0xe0e2e4, nx: 3});
  // curved thin canopy below the upper floor
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = L + (R - L) * i / N, b = L + (R - L) * (i + 1) / N;
    const s = 0.3 + 0.5 * Math.sin(Math.PI * (i + 0.5) / N);
    caja(a, b, 2.86, 3.06, -s, 0.05, 'liso', BL2);
  }

  // ---------- White slatted enclosure ----------
  const F0 = -0.52, F1 = -0.42;
  caja(L, R, 0, 0.95, F0, F1, 'liso', BL);
  pano('frente', L, R, 0.95, 2.5, F1, 'liso', OSC);
  pano('fondo', L, R, 0.95, 2.5, F1 + 0.01, 'liso', OSC);
  for (let k = 0; k < 7; k++) {
    const y = 1.08 + k * 0.205;
    caja(L, R, y, y + 0.11, F0 + 0.02, F1, 'metal', 0xeceef0);
  }
  caja(L, R, 2.46, 2.58, F0, F1, 'metal', BL);
  for (const x of [L, 2.5, 4.95, 7.4, R - 0.12]) {
    caja(x, x + 0.12, 0, 2.58, F0 - 0.03, F1, 'metal', BL);
  }
  caja(L, L + 0.1, 0, 2.58, F1, 0, 'liso', BL);
  caja(R - 0.1, R, 0, 2.58, F1, 0, 'liso', BL);

  // ---------- Right side windows ----------
  const poster = (a, b, y0, y1) => {
    pano('der', a + 0.25, b - 0.25, y0 + 0.2, y0 + (y1 - y0) * 0.45, R + 0.045, 'liso', 0xc4c1ba);
    pano('der', a + 0.35, b - 0.7, y0 + 0.42, y0 + 0.5, R + 0.052, 'liso', 0x6d7480);
  };
  ventana('der', 1.5, 4.5, 3.6, 5.45, R, {vidrio: VID, marco: MAR});
  poster(1.5, 4.5, 3.6, 5.45);
  ventana('der', 6.2, 8.5, 3.6, 5.4, R, {vidrio: VID, marco: MAR});
  poster(6.2, 8.5, 3.6, 5.4);
  ventana('der', 10.6, 12.8, 2.9, 4.3, R, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 3.0, 4.7, 1.5, 2.9, R, {vidrio: 0x66747f, marco: MAR, nx: 2});
  ventana('der', 6.05, 7.0, 1.6, 2.9, R, {vidrio: 0x66747f, marco: MAR});
  ventana('der', 11.6, 13.5, 0.35, 1.55, R, {vidrio: 0x66747f, marco: MAR, nx: 2});
  for (const [a, b] of [[15.2, 17.2], [19.3, 21.3], [22.6, 24.2]]) {
    ventana('der', a, b, 3.5, 4.9, RT, {vidrio: VID, marco: MAR, nx: 2});
  }
  // plinth
  caja(R, R + 0.04, 0, 0.25, 0, 14.4, 'concreto', 0xa3a5a7);
  caja(RT, RT + 0.04, 0, 0.25, 14.4, 24.6, 'concreto', 0xa3a5a7);

  // ---------- Patio and back (inferred) ----------
  ventana('fondo', 1.2, 2.8, 3.6, 5.0, 13.6, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 3.6, 5.2, 3.6, 5.0, 13.6, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 1.2, 2.8, 0.9, 2.3, 13.6, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 15.2, 17.2, 3.6, 5.0, 5.85, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 15.2, 17.2, 0.9, 2.3, 5.85, {vidrio: VID, marco: MAR, nx: 2});
  rejilla(0.6, 9.1, 0.3, 5.7, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.6, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.55, margenY: 0.6});

  // ---------- Rear roof, copings and equipment ----------
  techo(L, RT, 10.3, 13.6, 6.01, 'concreto', GR);
  techo(5.85, RT, 13.6, 18.9, 6.01, 'concreto', GR);
  techo(L, RT, 18.9, 24.6, 6.01, 'concreto', GR);
  caja(RT - 0.15, RT, 6.0, 6.2, 10.3, 24.6, 'liso', BL);
  caja(L, L + 0.15, 6.0, 6.2, 10.3, 13.6, 'liso', BL);
  caja(L + 0.15, 5.85, 6.0, 6.2, 13.45, 13.6, 'liso', BL);
  caja(5.85, 6.0, 6.0, 6.2, 13.45, 19.05, 'liso', BL);
  caja(L, 5.85, 6.0, 6.2, 18.9, 19.05, 'liso', BL);
  caja(L, L + 0.15, 6.0, 6.2, 19.05, 24.6, 'liso', BL);
  caja(L + 0.15, RT - 0.15, 6.0, 6.2, 24.45, 24.6, 'liso', BL);
  caja(8.3, 9.3, 6.0, 7.2, 10.6, 11.7, 'metal', 0x7f8286);
  caja(8.4, 9.2, 6.0, 6.7, 16.6, 17.5, 'metal', 0xc6c9cc);

  // gooseneck camera pole behind the corner sign
  caja(9.6, 9.66, 6.1, 8.55, 0.4, 0.46, 'metal', 0x55585c);
  caja(9.6, 9.92, 8.5, 8.56, 0.4, 0.46, 'metal', 0x55585c);
  caja(9.84, 9.96, 8.34, 8.5, 0.37, 0.49, 'metal', 0x3a3d41);
}
