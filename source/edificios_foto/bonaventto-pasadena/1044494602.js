export const medidas = { ancho: 12.8, fondo: 23.3, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb07a5e, L2 = 0x9c654b, L3 = 0xa8705a, VERDE = 0x24402f, BLANCO = 0xe9e8e2;
  const CORT = 0xb4bcb9, OSC = 0x2c3436, BEIGE = 0xcfc4b2;
  const F = 0.12, M = 0.24, N = 0.42; // facade plane, arch step, recessed plane
  const H = 8.3, T = 8.8, ZB = 15.35, ZF = 23.1, XB = 7.75;

  // ---------- main volumes ----------
  caja(4.3, 12.8, 0, H, N, ZB, 'ladrillo', L);
  caja(0, 4.3, 2.7, H, N, ZB, 'ladrillo', L);
  caja(0, 4.3, 0, 2.7, 5.5, ZB, 'ladrillo', L);
  caja(0, 0.2, 0, 2.7, N, 5.5, 'ladrillo', L);
  caja(XB, 12.8, 0, H, ZB, ZF, 'ladrillo', L);

  // ---------- front brick skin, with real openings ----------
  caja(0, 4.4, 2.7, H, F, N, 'ladrillo', L);
  caja(0, 0.2, 0, 2.7, F, N, 'ladrillo', L);
  caja(4.2, 4.4, 0, 2.7, F, N, 'ladrillo', L);
  caja(4.4, 5.35, 8.0, H, F, N, 'ladrillo', L);
  caja(5.35, 6.0, 0, H, F, N, 'ladrillo', L);
  caja(8.8, 12.8, 0, H, F, N, 'ladrillo', L);

  // ---------- stepped brick arch, full height ----------
  const cx = 7.4, cy = 6.8, R1 = 1.4, R2 = 1.12, R3 = 0.93, n = 20;
  caja(6.0, cx - R2, 0, cy, M, N, 'ladrillo', L3);
  caja(cx + R2, 8.8, 0, cy, M, N, 'ladrillo', L3);
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
    const ca = Math.cos(a), cb = Math.cos(b), sa = Math.sin(a), sb = Math.sin(b);
    const P = (r, c, s, z) => [cx + r * c, cy + r * s, z];
    // wall above the arch and outer reveal
    cuad(P(R1, ca, sa, F), P(R1, cb, sb, F), [cx + R1 * cb, H, F], [cx + R1 * ca, H, F], 'ladrillo', L);
    cuad(P(R1, ca, sa, F), P(R1, cb, sb, F), P(R1, cb, sb, M), P(R1, ca, sa, M), 'ladrillo', L2);
    // second ring and inner reveal
    cuad(P(R2, ca, sa, M), P(R2, cb, sb, M), P(R1, cb, sb, M), P(R1, ca, sa, M), 'ladrillo', L3);
    cuad(P(R2, ca, sa, M), P(R2, cb, sb, M), P(R2, cb, sb, N), P(R2, ca, sa, N), 'ladrillo', L2);
    // arched glass and frame
    cuad([cx + R3 * ca, 6.5, N - 0.02], [cx + R3 * cb, 6.5, N - 0.02], P(R3, cb, sb, N - 0.02), P(R3, ca, sa, N - 0.02), 'vidrio', CORT);
    cuad(P(R3 - 0.07, ca, sa, N - 0.05), P(R3 - 0.07, cb, sb, N - 0.05), P(R3, cb, sb, N - 0.05), P(R3, ca, sa, N - 0.05), 'metal', VERDE);
  }
  caja(cx - R3, cx + R3, 6.45, 6.53, N - 0.08, N, 'metal', VERDE);
  caja(cx - R3, cx - R3 + 0.07, 6.5, cy, N - 0.05, N, 'metal', VERDE);
  caja(cx + R3 - 0.07, cx + R3, 6.5, cy, N - 0.05, N, 'metal', VERDE);
  caja(cx - 0.5, cx - 0.46, 6.5, 7.55, N - 0.05, N, 'metal', VERDE);
  caja(cx + 0.46, cx + 0.5, 6.5, 7.55, N - 0.05, N, 'metal', VERDE);

  // centre windows inside the arch
  ventana('frente', 6.42, 8.38, 3.9, 5.5, N, {vidrio: 0xc3c9c5, marco: VERDE, nx: 1, ny: 1});
  caja(6.72, 6.77, 3.95, 5.45, N - 0.06, N, 'metal', VERDE);
  caja(8.03, 8.08, 3.95, 5.45, N - 0.06, N, 'metal', VERDE);
  ventana('frente', 6.42, 8.38, 0.95, 2.65, N, {vidrio: CORT, marco: BLANCO, nx: 2, ny: 1});

  // ---------- left windows ----------
  ventana('frente', 0.65, 3.12, 6.25, 7.85, F, {vidrio: CORT, marco: VERDE});
  caja(0.97, 1.02, 6.3, 7.8, F - 0.06, F, 'metal', VERDE);
  caja(2.04, 2.09, 6.72, 7.8, F - 0.06, F, 'metal', VERDE);
  caja(0.7, 3.07, 6.68, 6.73, F - 0.06, F, 'metal', VERDE);
  ventana('frente', 0.65, 3.12, 4.1, 5.5, F, {vidrio: 0xc6cbc7, marco: VERDE});
  caja(0.97, 1.02, 4.15, 5.45, F - 0.06, F, 'metal', VERDE);
  caja(2.04, 2.09, 4.15, 5.45, F - 0.06, F, 'metal', VERDE);
  ventana('frente', 0.65, 3.12, 3.55, 4.12, F, {vidrio: CORT, marco: VERDE, nx: 4, ny: 1});

  // ---------- right windows with projecting brick surrounds ----------
  const marcoLadrillo = (a0, a1, y0, y1) => {
    const g = 0.14, z = 0.03;
    caja(a0 - g, a1 + g, y1, y1 + g, z, F, 'ladrillo', L2);
    caja(a0 - g, a1 + g, y0 - g, y0, z, F, 'ladrillo', L2);
    caja(a0 - g, a0, y0, y1, z, F, 'ladrillo', L2);
    caja(a1, a1 + g, y0, y1, z, F, 'ladrillo', L2);
  };
  [[6.6, 7.8, CORT], [3.95, 5.35, 0xc6cbc7], [1.0, 2.5, CORT]].forEach(([y0, y1, c], k) => {
    marcoLadrillo(9.7, 12.4, y0, y1);
    ventana('frente', 9.7, 12.4, y0, y1, F, {vidrio: c, marco: k === 0 ? BLANCO : VERDE});
    if (k > 0) {
      caja(10.02, 10.07, y0, y1, F - 0.06, F, 'metal', VERDE);
      caja(12.03, 12.08, y0, y1, F - 0.06, F, 'metal', VERDE);
    } else {
      caja(10.02, 10.06, y0, y1, F - 0.06, F, 'metal', VERDE);
      caja(12.04, 12.08, y0, y1, F - 0.06, F, 'metal', VERDE);
    }
  });

  // white security bars on the ground floor
  const rejas = (a0, a1, y0, y1, z0, z1, q) => {
    for (let i = 0; i <= q; i++) {
      const x = a0 + (a1 - a0) * i / q;
      caja(x - 0.015, x + 0.015, y0, y1, z0, z1, 'metal', BLANCO);
    }
    caja(a0, a1, y0 + 0.08, y0 + 0.12, z0, z1, 'metal', BLANCO);
    caja(a0, a1, y1 - 0.12, y1 - 0.08, z0, z1, 'metal', BLANCO);
  };
  rejas(6.45, 8.35, 0.95, 2.65, N - 0.12, N, 14);
  rejas(9.74, 12.36, 1.0, 2.5, 0.01, F, 19);

  // ---------- stair strip: recess, dark windows, four white tubes ----------
  [[6.75, 7.9], [3.95, 5.3], [0.9, 2.6]].forEach(([y0, y1]) => {
    ventana('frente', 4.44, 5.31, y0, y1, N, {vidrio: OSC, marco: VERDE, nx: 3, ny: 2});
  });
  for (let i = 0; i < 4; i++) {
    const x = 4.43 + i * 0.265;
    caja(x, x + 0.1, 0, 8.05, 0.03, 0.17, 'liso', BLANCO);
  }

  // ---------- garage / entrance recess ----------
  cuad([0.2, 2.69, F], [4.2, 2.69, F], [4.2, 2.69, 5.5], [0.2, 2.69, 5.5], 'liso', 0x8b8378);
  pano('izq', F, 5.5, 0, 2.69, 4.19, 'liso', BEIGE);
  cuad([4.19, 0, N], [4.19, 0, 5.5], [4.19, 2.69, 5.5], [4.19, 2.69, N], 'liso', BEIGE);
  cuad([0.21, 0, F], [0.21, 0, 5.5], [0.21, 2.69, 5.5], [0.21, 2.69, F], 'ladrillo', L2);
  techo(0.2, 4.2, F, 5.5, 0.02, 'ladrillo', 0x9a5f4c);
  pano('frente', 0.2, 4.2, 0, 2.69, 5.48, 'liso', 0x4b443e);
  ventana('frente', 2.9, 3.95, 0.02, 2.25, 5.47, {vidrio: OSC, marco: VERDE, nx: 2, ny: 1});
  caja(0.2, 4.2, 2.7, 2.78, 0.07, F, 'ladrillo', L2);

  // lettering, small sale sign, wall lamps
  aviso('frente', 0.35, 1.45, 3.1, 3.42, F - 0.015, 'Guimar', {fondo: L, tinta: 0x4a2c1c});
  aviso('frente', 1.6, 2.5, 2.82, 3.08, F - 0.015, 'Calle', {fondo: L, tinta: 0x4a2c1c});
  aviso('frente', 6.75, 7.25, 3.15, 3.42, N - 0.015, 'VENDO', {fondo: 0xe2c02e, tinta: 0x222222});
  [5.68, 9.2].forEach(x => {
    caja(x - 0.09, x + 0.09, 2.3, 2.55, 0.0, F, 'metal', 0x1f5a3a);
    caja(x - 0.06, x + 0.06, 2.2, 2.3, 0.02, F, 'liso', 0xe6e2d0);
  });

  // ---------- parapet with soldier-course coping ----------
  caja(0, 12.8, H, T, 0.04, 0.34, 'ladrillo', L2);
  for (let i = 0; i < 64; i++) {
    const x = 0.1 + i * 0.2;
    pano('frente', x - 0.012, x + 0.012, H + 0.03, T - 0.08, 0.03, 'liso', 0x7c4f3c);
  }
  caja(0, 12.8, T - 0.06, T, 0.01, 0.36, 'ladrillo', 0x8a5641);
  caja(0, 0.2, H, T, 0.34, ZB, 'ladrillo', L2);
  caja(12.6, 12.8, H, T, 0.34, ZF, 'ladrillo', L2);
  caja(0.2, XB, H, T, ZB - 0.2, ZB, 'ladrillo', L2);
  caja(XB, XB + 0.2, H, T, ZB - 0.2, ZF, 'ladrillo', L2);
  caja(XB + 0.2, 12.6, H, T, ZF - 0.2, ZF, 'ladrillo', L2);

  // ---------- roof ----------
  techo(0.2, 12.6, 0.34, ZB - 0.2, H + 0.03, 'concreto', 0x8f8b84);
  techo(XB + 0.2, 12.6, ZB - 0.2, ZF - 0.2, H + 0.03, 'concreto', 0x8f8b84);
  // dark tank and dish seen above the parapet
  caja(6.5, 7.4, H, 9.45, 1.7, 2.6, 'liso', 0x24282a);
  caja(6.6, 7.3, 9.45, 9.58, 1.8, 2.5, 'liso', 0x1c2022);
  caja(7.38, 7.46, H, 9.6, 2.1, 2.18, 'metal', 0x55595a);
  cuad([7.2, 9.5, 2.0], [7.75, 9.62, 2.0], [7.8, 9.85, 2.35], [7.25, 9.73, 2.35], 'metal', 0x6b7070);
  // skylight over the stairs
  caja(4.4, 6.0, H, 8.75, 6.5, 8.5, 'concreto', 0xa39d92);
  techo(4.5, 5.9, 6.6, 8.4, 8.77, 'vidrio', 0x8fa3a8);

  // ---------- back and courtyard faces (inferred) ----------
  for (let k = 0; k < 3; k++) {
    const y0 = 0.95 + k * 2.75, y1 = y0 + 1.45;
    ventana('fondo', 0.8, 3.2, y0, y1, ZB, {vidrio: CORT, marco: VERDE, nx: 3, ny: 1});
    ventana('fondo', 4.6, 6.9, y0, y1, ZB, {vidrio: CORT, marco: VERDE, nx: 3, ny: 1});
    ventana('fondo', 8.4, 10.0, y0, y1, ZF, {vidrio: CORT, marco: VERDE, nx: 2, ny: 1});
    ventana('fondo', 10.7, 12.2, y0, y1, ZF, {vidrio: CORT, marco: VERDE, nx: 2, ny: 1});
    ventana('izq', 17.0, 18.6, y0, y1, XB, {vidrio: CORT, marco: VERDE, nx: 2, ny: 1});
    ventana('izq', 20.0, 21.6, y0, y1, XB, {vidrio: CORT, marco: VERDE, nx: 2, ny: 1});
  }
}
