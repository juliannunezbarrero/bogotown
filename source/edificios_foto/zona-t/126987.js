export const medidas = { ancho: 10.2, fondo: 15.7, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, F = 15.7;
  const BLANCO = 0xe4e3e1, BLANCO2 = 0xd6d6d6, LADR = 0x8a5140, NEGRO = 0x1b1b1d;
  const GRIS = 0x8d9394, MADERA = 0x6e452b, AMAR = 0xd8b52c, VID = 0x2b3034;
  const S = 2.65, C = 5.65;

  // ---------- Upper storey ----------
  caja(0, W, S, 5.9, 0.4, F, 'liso', BLANCO);
  // front wall skin, leaving both window openings recessed
  const L0 = 0.38, L1 = 3.25, LB = 3.97, LT = 5.05;
  const R0 = 6.5, R1 = 9.75, RB = 3.87, RT = 5.2;
  caja(0, L0, S, C, 0, 0.4, 'liso', BLANCO);
  caja(L0, L1, S, LB, 0, 0.4, 'liso', BLANCO);
  caja(L0, L1, LT, C, 0, 0.4, 'liso', BLANCO);
  caja(L0, L1, LB, LT, 0.17, 0.4, 'liso', BLANCO2);
  caja(L1, R0, S, C, 0, 0.4, 'liso', BLANCO);
  caja(R0, R1, S, RB, 0, 0.4, 'liso', BLANCO);
  caja(R0, R1, RT, C, 0, 0.4, 'liso', BLANCO);
  caja(R1, W, S, C, 0, 0.4, 'liso', BLANCO);
  // undersides: lintels and overhang / passage ceiling
  cuad([L0, LT - 0.003, 0], [L1, LT - 0.003, 0], [L1, LT - 0.003, 0.17], [L0, LT - 0.003, 0.17], 'liso', 0xbdbcba);
  cuad([R0, RT - 0.003, 0], [R1, RT - 0.003, 0], [R1, RT - 0.003, 0.4], [R0, RT - 0.003, 0.4], 'liso', 0xbdbcba);
  cuad([0, S - 0.004, 0], [W, S - 0.004, 0], [W, S - 0.004, F], [0, S - 0.004, F], 'liso', 0xa9a8a5);

  // brick coping
  caja(0, W, C, C + 0.1, -0.07, 0.36, 'ladrillo', LADR);

  // set-back high parapet, side and rear parapets, roof
  caja(0, W, C, 7.2, 0.35, 0.55, 'liso', BLANCO2);
  caja(0, 0.18, 5.9, 6.7, 0.55, F, 'liso', BLANCO2);
  caja(W - 0.18, W, 5.9, 6.7, 0.55, F, 'liso', BLANCO2);
  caja(0.18, W - 0.18, 5.9, 6.7, F - 0.18, F, 'liso', BLANCO2);
  techo(0.18, W - 0.18, 0.55, F - 0.18, 5.92, 'concreto', 0x8b8984);
  caja(5.5, 7.5, 5.9, 6.5, 7, 9, 'concreto', 0xa3a09a);
  techo(5.6, 7.4, 7.1, 8.9, 6.51, 'vidrio', 0x7d8c92);

  // razor wire helix on top of the parapet
  const paso = 0.27, seg = 8, r = 0.2;
  const total = Math.floor(9.9 / paso) * seg;
  const pt = (i) => {
    const a = (i / seg) * Math.PI * 2;
    return [0.14 + (i / seg) * paso, 7.395 - r * Math.cos(a), 0.45 + 0.17 * Math.sin(a)];
  };
  for (let i = 0; i < total; i++) {
    const p = pt(i), q = pt(i + 1);
    cuad(p, q, [q[0] + 0.018, q[1] + 0.01, q[2]], [p[0] + 0.018, p[1] + 0.01, p[2]], 'metal', 0x92979a);
  }
  for (let i = 0; i < 5; i++) {
    const x = 0.12 + i * 2.48;
    caja(x, x + 0.03, 7.18, 7.6, 0.44, 0.47, 'metal', 0x777b7d);
  }

  // ---------- Upper windows with security bars ----------
  ventana('frente', L0 + 0.02, L1 - 0.02, LB + 0.04, LT - 0.02, 0.17, {vidrio: VID, marco: 0x4a4a48, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});
  ventana('frente', R0 + 0.12, R1 - 0.12, RB + 0.05, RT - 0.04, 0.4, {vidrio: VID, marco: 0x55524c, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  const reja = (a0, a1, y0, y1, z, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.018) * i / n;
      caja(x, x + 0.018, y0, y1, z, z + 0.018, 'metal', NEGRO);
    }
    for (let j = 0; j < 4; j++) {
      const y = y0 + 0.05 + (y1 - y0 - 0.12) * j / 3;
      caja(a0, a1, y, y + 0.02, z - 0.008, z + 0.022, 'metal', NEGRO);
    }
  };
  reja(L0, L1, LB, LT, 0.05, 22);
  reja(R0, R1, RB, RT, 0.24, 24);
  caja(L0 - 0.04, L1 + 0.04, LB - 0.06, LB + 0.015, -0.05, 0.17, 'ladrillo', 0x9a5a45);
  caja(R0 - 0.02, R1 + 0.02, RB - 0.06, RB + 0.015, -0.05, 0.4, 'ladrillo', 0x9a5a45);

  // peeling paint and small wall fittings
  pano('frente', 2.35, 3.1, 5.36, 5.5, -0.006, 'concreto', 0xcfccc6);
  pano('frente', 2.55, 3.25, 5.24, 5.37, -0.007, 'concreto', 0xc8c5bf);
  pano('frente', 1.8, 2.05, 6.72, 6.82, 0.344, 'concreto', 0xbab8b4);
  caja(0.32, 0.54, 2.98, 3.22, -0.02, 0, 'liso', 0xcfcfcd);
  caja(5.2, 5.24, 5.75, 6.15, 0.3, 0.35, 'metal', 0x55585a);
  caja(5.12, 5.24, 6.12, 6.16, 0.26, 0.35, 'metal', 0x55585a);

  // coiled black cable at the left edge
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const f = (t, q) => [0.21 + q * Math.cos(t), 4.02 + q * Math.sin(t), -0.012];
    cuad(f(a, 0.19), f(b, 0.19), f(b, 0.145), f(a, 0.145), 'liso', NEGRO);
  }

  // floodlight
  caja(4.78, 4.84, 5.14, 5.28, -0.04, 0, 'metal', 0x5b5d5e);
  caja(4.795, 4.825, 5.2, 5.23, -0.4, 0, 'metal', 0x5b5d5e);
  caja(4.62, 5.0, 5.17, 5.27, -0.7, -0.36, 'metal', 0x4b4d4e);
  cuad([4.65, 5.165, -0.67], [4.97, 5.165, -0.67], [4.97, 5.165, -0.39], [4.65, 5.165, -0.39], 'liso', 0xe5e2d0);

  // two slanted poles with checkered parking flags
  const bandera = (x, y) => {
    caja(x - 0.07, x + 0.07, y - 0.07, y + 0.07, -0.035, 0, 'metal', NEGRO);
    const dy = 1.0, dz = -0.95;
    cuad([x - 0.018, y, 0], [x + 0.018, y, 0], [x + 0.018, y + dy, dz], [x - 0.018, y + dy, dz], 'metal', 0x2a2a2a);
    cuad([x, y - 0.018, 0], [x, y + 0.018, 0], [x, y + dy + 0.018, dz], [x, y + dy - 0.018, dz], 'metal', 0x2a2a2a);
    const nu = 5, nv = 4;
    const P = (u, v) => {
      const t = 0.55 + 0.45 * u / nu;
      const h = v / nv;
      return [x + 0.06 * h * Math.sin(u * 1.7), y + dy * t - 0.48 * h, dz * t + 0.08 * h];
    };
    for (let u = 0; u < nu; u++) for (let v = 0; v < nv; v++)
      cuad(P(u, v), P(u + 1, v), P(u + 1, v + 1), P(u, v + 1), 'liso', (u + v) % 2 ? AMAR : 0x22221e);
  };
  bandera(4.25, 4.02);
  bandera(4.3, 2.83);

  // ---------- Ground floor ----------
  const G0 = 0.65, G1 = 4.85;
  // left pier / party wall
  caja(0, G0, 0, S, 0.3, F, 'liso', BLANCO2);
  caja(0, 0.2, 0, S, 0.22, 0.3, 'concreto', 0xb5a78e);
  // right block, with recessed shop door
  const D0 = 7.75, D1 = 8.78;
  caja(G1, W, 0, S, 1.15, F, 'liso', BLANCO2);
  caja(G1, D0, 0, S, 0.55, 1.15, 'liso', BLANCO2);
  caja(D1, W, 0, S, 0.55, 1.15, 'liso', BLANCO2);
  caja(D0, D1, 2.38, S, 0.55, 1.15, 'liso', 0x3a2a20);
  caja(9.86, W, 0, S, 0.12, 0.55, 'liso', BLANCO);

  // drive-through passage to the rear car park
  techo(G0, G1, 0.3, F, 0.015, 'concreto', 0x55544f);
  pano('der', 3.3, F, 0, 1.1, G0 + 0.008, 'liso', 0x70332e);
  pano('izq', 1.2, F, 0, 1.1, G1 - 0.008, 'liso', 0x5a5b5c);
  for (let i = 0; i < 4; i++) {
    const z = 3 + i * 3.4;
    caja(G0, G1, S - 0.22, S, z, z + 0.25, 'concreto', 0x8f8d88);
  }
  // slatted grey gate leaf folded against the left wall
  caja(G0, G0 + 0.06, 0.05, 2.55, 0.4, 3.2, 'metal', GRIS);
  for (let i = 0; i < 12; i++) {
    const y = 0.2 + i * 0.19;
    caja(G0 + 0.06, G0 + 0.085, y, y + 0.05, 0.45, 3.15, 'metal', 0xb0b5b5);
  }
  aviso('der', 0.9, 2.2, 1.45, 2.05, G0 + 0.095, 'PARQUEADERO', {fondo: 0xd99a25, tinta: 0x1c1c1c});

  // white corrugated folding gate
  caja(G1, 5.82, 0, 2.6, 0.38, 0.55, 'metal', 0xc9c8c1);
  for (let i = 0; i < 6; i++) {
    const x = G1 + 0.02 + i * 0.178;
    caja(x, x + 0.045, 0.04, 2.58, 0.34, 0.38, 'metal', 0xdedcd5);
  }
  for (let j = 0; j < 4; j++) {
    const y = 0.08 + j * 0.8;
    caja(G1, 5.82, y, y + 0.05, 0.33, 0.38, 'metal', 0xb3b0a7);
  }
  pano('frente', G1 + 0.02, 5.8, 0, 0.13, 0.325, 'metal', 0x8b6748);
  caja(5.46, 5.64, 2.25, 2.45, 0.31, 0.38, 'liso', 0x274a86);

  // shopfront: warm timber interior tone behind the glass
  caja(5.86, 9.86, 0, 0.1, 0.44, 0.55, 'concreto', 0xa9a69f);
  caja(5.86, D0, 2.5, S, 0.47, 0.55, 'liso', 0x7a5136);
  caja(D1, 9.86, 2.5, S, 0.47, 0.55, 'liso', 0x7a5136);
  ventana('frente', 5.9, 7.7, 0.1, 2.5, 0.55, {vidrio: 0x7b5033, marco: 0xc6c5c0, grosor: 0.05, saliente: 0.06, nx: 1, ny: 1});
  ventana('frente', 8.83, 9.84, 0.1, 2.5, 0.55, {vidrio: 0x7b5033, marco: 0xc6c5c0, grosor: 0.05, saliente: 0.06, nx: 1, ny: 1});
  // door surround, dark recess, open timber leaf
  caja(D0 - 0.05, D0 + 0.03, 0, 2.55, 0.46, 0.6, 'metal', 0xd0cfca);
  caja(D1 - 0.03, D1 + 0.05, 0, 2.55, 0.46, 0.6, 'metal', 0xd0cfca);
  caja(D0, D1, 2.36, 2.6, 0.46, 0.55, 'liso', NEGRO);
  aviso('frente', D0 + 0.08, D1 - 0.08, 2.41, 2.55, 0.45, 'Cra. 14 No. 79 - 31', {fondo: 0x1b1b1d, tinta: 0xe8e8e8});
  caja(D0, D1, 0, 0.06, 0.5, 1.15, 'concreto', 0x8d8a84);
  pano('frente', D0, D1, 0.06, 2.38, 1.14, 'liso', 0x1f1713);
  ventana('frente', D0 + 0.12, D1 - 0.22, 0.1, 2.3, 1.13, {vidrio: 0x2a211b, marco: 0x4b2f1e, grosor: 0.07});
  caja(D1 - 0.09, D1 - 0.03, 0.06, 2.36, 0.58, 1.15, 'liso', MADERA);
  pano('der', 0.56, 1.14, 0.06, 2.36, D0 + 0.006, 'liso', MADERA);

  // ---------- ALFONSO BORJA sign ----------
  caja(5.72, 10.12, 2.7, 3.7, -0.12, 0, 'liso', 0x19191b);
  aviso('frente', 6.35, 9.5, 3.08, 3.64, -0.13, 'ALFONSO BORJA', {fondo: 0x19191b, tinta: 0xe9e7e2});
  pano('frente', 5.76, 10.08, 3.03, 3.05, -0.128, 'liso', 0xd8d8d5);
  aviso('frente', 8.65, 9.5, 2.83, 3.0, -0.13, 'SASTRERIA', {fondo: 0x19191b, tinta: 0xe9e7e2});

  // ---------- Rear facade (inferred) ----------
  rejilla(0.4, 9.8, 3.7, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, {vidrio: VID, marco: 0x6a6c6c, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0.05});
  ventana('fondo', 7.6, 9.3, 1.0, 2.2, F, {vidrio: VID, marco: 0x6a6c6c, nx: 2, ny: 1});
  pano('fondo', 5.7, 6.65, 0, 2.15, F - 0.0 , 'metal', 0x6f7678);
}
