export const medidas = { ancho: 19.1, fondo: 13.9, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xaaa292, CLARO = 0xbdb6a6, OSC = 0x77716a, GRIS = 0x8b8378, LAD = 0xb06a4c;
  const NEGRO = 0x24282c, MAD = 0xa88a62, ZINC = 0xb4bbc1, ACERO = 0x8d969d;
  const N = [0, 3.1, 5.95, 8.65, 11.35];
  const T = 14.0;   // underside of the top formwork
  const XR = 16.3;  // right end of the main volume

  // ---------- base and ground floor (recessed) ----------
  caja(0, 19.1, 0, 0.1, 0, 13.9, 'concreto', OSC);
  caja(2.2, 16.25, 0.1, 2.8, 1.8, 13.0, 'concreto', 0x5b5650);
  for (const x of [1.2, 5.7, 9.9, 15.3]) caja(x - 0.2, x + 0.2, 0.1, 2.8, 0.7, 1.2, 'concreto', CON);
  for (const z of [4.8, 8.6, 12.4]) caja(1.0, 1.4, 0.1, 2.8, z - 0.25, z + 0.25, 'concreto', CON);

  // ---------- slabs with exposed edges ----------
  for (let i = 1; i < 5; i++) {
    caja(0.1, XR, N[i] - 0.36, N[i], i === 1 ? 0.04 : 0, 13.9, 'concreto', CLARO);
    if (i > 1) {
      const yb = N[i] - 0.58, yt = N[i] - 0.36;
      for (let x = 1.2; x < 16; x += 1.58) caja(x - 0.09, x + 0.09, yb, yt, 0.4, 3.2, 'concreto', CON);
      for (let z = 1.6; z < 13; z += 1.8) caja(0.5, 4.2, yb, yt, z - 0.1, z + 0.1, 'concreto', CON);
    }
  }

  // ---------- storey 2: grey brick facade ----------
  const y1 = N[1], y2 = N[2] - 0.36;
  caja(2.7, 16.25, y1, y2, 0.35, 13.0, 'concreto', GRIS);
  caja(0.1, XR, 2.74, 4.35, 0, 0.35, 'ladrillo', GRIS);
  caja(0.1, XR, 2.7, 2.96, -0.03, 0.3, 'ladrillo', 0x9a9082);
  const V = [[2.4, 3.2], [3.6, 5.85], [6.2, 8.0], [8.25, 9.3], [10.05, 11.05], [11.4, 13.2], [13.5, 15.6]];
  let prev = 0.1;
  V.forEach((v, i) => {
    const brick = i === 4 || i === 5 || i === 6;
    caja(prev, v[0], 4.35, y2, brick ? 0.05 : 0, 0.35, 'ladrillo', brick ? LAD : (i === 2 || i === 3 ? 0xa39a88 : GRIS));
    ventana('frente', v[0], v[1], 4.35, y2, 0.34, {vidrio: NEGRO, marco: 0x8c8373, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
    const n = v[1] - v[0] > 1.5 ? 2 : 1;
    for (let k = 1; k <= n; k++) {
      const x = v[0] + (v[1] - v[0]) * k / (n + 1);
      caja(x - 0.03, x + 0.03, 4.35, y2, 0.2, 0.26, 'metal', ACERO);
    }
    prev = v[1];
  });
  caja(prev, XR, 4.35, y2, 0, 0.35, 'ladrillo', GRIS);
  caja(3.4, 15.8, y2 - 0.08, y2 + 0.03, -0.05, 0.1, 'metal', 0xc3c5c3);

  // storey 2, left side: open bays, partitions, rubble, tarpaulin
  caja(0.1, 0.32, y1 - 0.42, y1 + 0.16, 0.36, 13.7, 'ladrillo', 0x9b8b70);
  caja(0.8, 1.25, y1, y2, 1.45, 1.95, 'concreto', CLARO);
  caja(0.8, 1.25, y1, y2, 12.2, 12.7, 'concreto', CLARO);
  for (const z of [5.4, 8.0, 10.6]) caja(0.45, 2.75, y1, y2, z - 0.09, z + 0.09, 'ladrillo', z < 6 ? 0x9a7a62 : LAD);
  caja(0.15, 0.3, y1, y1 + 0.95, 8.1, 13.4, 'ladrillo', LAD);
  cuad([0.14, 5.0, 5.4], [0.14, 5.2, 7.7], [0.06, 3.1, 7.9], [0.06, 3.0, 5.3], 'liso', 0xd6d3cd);
  cuad([0.06, 3.1, 5.4], [0.06, 3.1, 6.9], [0.03, 2.3, 6.3], [0.03, 2.4, 5.7], 'liso', 0xcbc7bf);
  cuad([0.35, 3.1, 2.0], [0.35, 3.1, 5.0], [1.4, 3.75, 4.2], [1.4, 3.7, 2.6], 'concreto', 0xa58c76);
  caja(0.14, 0.2, 3.85, 3.97, 0.3, 5.45, 'liso', MAD);
  caja(0.14, 0.2, 3.55, 3.63, 0.3, 5.45, 'liso', 0xc2b18e);
  for (const z of [0.5, 2.9, 5.2]) caja(0.2, 0.28, 3.1, 4.05, z - 0.04, z + 0.04, 'liso', MAD);

  // ---------- storey 3: brick partitions, open front ----------
  const y3 = N[3] - 0.36;
  caja(2.8, 16.1, N[2], y3, 2.8, 13.0, 'ladrillo', LAD);
  const P = [3.6, 5.9, 8.0, 9.7, 11.2, 13.35, 15.7];
  P.forEach((x, i) => {
    caja(x - 0.08, x + 0.08, N[2], y3, 0.45, 2.85, 'ladrillo', LAD);
    if (i < P.length - 1) ventana('frente', x + 0.2, P[i + 1] - 0.2, N[2] + 0.1, y3 - 0.25, 2.8, {vidrio: NEGRO, marco: 0x7a5a48, saliente: 0.04});
  });
  for (const z of [4.95, 7.35, 10.3]) caja(0.45, 2.85, N[2], y3, z - 0.09, z + 0.09, 'ladrillo', LAD);
  for (const z of [1.6, 12.45]) caja(0.8, 1.25, N[2], y3, z - 0.25, z + 0.25, 'concreto', CLARO);
  caja(0.6, 1.1, N[2], N[2] + 0.75, 6.0, 6.6, 'liso', 0xd2d5d4);
  caja(0.5, 0.56, N[2], y3, 0.5, 0.56, 'metal', 0xc8552f);

  // work platform wrapped in tarpaulin along the main facade
  caja(0.5, 16.45, 5.68, 5.78, -0.9, 0.02, 'liso', MAD);
  const nt = 14;
  for (let i = 0; i < nt; i++) {
    const a = 0.5 + 15.95 * i / nt, b = 0.5 + 15.95 * (i + 1) / nt;
    const ha = 6.82 + 0.09 * Math.sin(i * 1.9), hb = 6.82 + 0.09 * Math.sin((i + 1) * 1.9);
    const c = i % 3 === 0 ? 0xc4c5c6 : (i % 3 === 1 ? 0xd2d3d3 : 0xb8babc);
    cuad([a, 5.7, -0.88], [b, 5.7, -0.88], [b, hb, -0.72], [a, ha, -0.72], 'liso', c);
    cuad([a, ha, -0.72], [b, hb, -0.72], [b, hb - 0.25, 0], [a, ha - 0.25, 0], 'liso', 0xcfd0d0);
  }
  for (const x of [0.5, 16.45]) cuad([x, 5.7, -0.88], [x, 5.7, 0], [x, 6.55, 0], [x, 6.82, -0.72], 'liso', 0xbcbec0);
  for (let i = 0; i < 5; i++) {
    const x = 1.6 + i * 3.5;
    caja(x - 0.06, x + 0.06, 5.56, 5.7, -1.05, 0.05, 'liso', 0x80613f);
  }

  // ---------- storey 4: concrete columns, deep recess ----------
  const y4 = N[4] - 0.36;
  caja(4.2, 16.1, N[3], y4, 3.4, 11.6, 'concreto', OSC);
  for (const x of [1.2, 5.7, 9.9, 15.3]) {
    caja(x - 0.22, x + 0.22, N[3], y4, 1.3, 1.85, 'concreto', CLARO);
    caja(x - 0.22, x + 0.22, N[3], y4, 12.2, 12.7, 'concreto', CLARO);
  }
  caja(0.98, 1.42, N[3], y4, 6.8, 7.35, 'concreto', CLARO);
  for (const v of [[4.5, 6.8], [7.1, 9.6], [10.2, 12.4], [12.7, 15.0]])
    ventana('frente', v[0], v[1], N[3] + 0.1, y4 - 0.25, 3.4, {vidrio: NEGRO, marco: OSC, saliente: 0.04});
  for (const z of [3.8, 5.6, 7.6, 9.4]) {
    caja(0.6, 0.65, N[3], N[3] + 0.8, z, z + 0.05, 'metal', 0xd5d8d8);
    caja(0.6, 0.65, N[3], N[3] + 0.8, z + 0.3, z + 0.35, 'metal', 0xd5d8d8);
  }
  for (const x of [4.0, 7.4, 10.4, 13.2]) {
    caja(x, x + 0.05, N[3], N[3] + 0.8, 0.4, 0.45, 'metal', 0xd5d8d8);
    caja(x + 0.35, x + 0.4, N[3], N[3] + 0.8, 0.4, 0.45, 'metal', 0xd5d8d8);
    caja(x, x + 0.4, N[3] + 0.72, N[3] + 0.78, 0.4, 0.45, 'metal', 0xd5d8d8);
  }

  // ---------- storey 5: shoring props under plywood formwork ----------
  const RZ = 11.1;
  for (const x of [1.4, 5.7, 9.9, 15.3]) for (const z of [1.7, 7.0, 10.6])
    caja(x - 0.22, x + 0.22, N[4], T, z - 0.25, z + 0.25, 'concreto', CON);
  caja(9.0, 13.0, N[4], T, 7.2, 10.8, 'concreto', OSC);
  for (let i = 0; i < 17; i++) {
    const x = 0.6 + i * 0.96;
    caja(x - 0.03, x + 0.03, N[4], T, 0.45, 0.51, 'metal', i % 4 === 1 ? 0x4e6f8e : ACERO);
    if (i % 2 === 0) caja(x + 0.27, x + 0.33, N[4], T, 2.8, 2.86, 'metal', ACERO);
    if (i % 2 === 0) caja(x + 0.17, x + 0.23, N[4], T, 5.2, 5.26, 'metal', ACERO);
  }
  for (let i = 0; i < 12; i++) {
    const z = 1.2 + i * 0.85;
    caja(0.5, 0.56, N[4], T, z - 0.03, z + 0.03, 'metal', i % 5 === 2 ? 0x4e6f8e : ACERO);
    if (i % 2 === 1) caja(2.6, 2.66, N[4], T, z - 0.03, z + 0.03, 'metal', ACERO);
    if (i % 2 === 0) caja(16.0, 16.06, N[4], T, z - 0.03, z + 0.03, 'metal', ACERO);
  }
  for (let i = 0; i < 13; i++) {
    const z = -0.4 + i * 0.93;
    caja(0.15, 16.5, T - 0.13, T, z, z + 0.09, 'liso', 0x6f5842);
  }
  caja(0.1, 16.6, T, T + 0.1, -0.5, RZ, 'liso', 0x8f7359);
  techo(0.15, 16.55, -0.45, RZ - 0.05, T + 0.11, 'concreto', 0xa1978a);
  // rear terrace edge protection
  baranda('izq', 11.2, 13.7, N[4], 0.3, {alto: 0.95, color: ACERO, cada: 1.2});
  baranda('fondo', 0.3, 16.0, N[4], 13.75, {alto: 0.95, color: ACERO, cada: 1.5});
  // column starter bars
  for (const x of [1.4, 5.7, 9.9, 15.3]) for (const z of [1.7, 7.0, 10.6])
    for (let i = 0; i < 6; i++) {
      const bx = x - 0.16 + (i % 3) * 0.16, bz = z - 0.15 + (i > 2 ? 0.3 : 0);
      caja(bx - 0.013, bx + 0.013, T + 0.05, 15.2 + (i % 3) * 0.15, bz - 0.013, bz + 0.013, 'metal', 0x75695f);
    }

  // ---------- recessed right wing (four storeys) ----------
  const W0 = 16.2, W1 = 19.0, WZ = 1.6;
  caja(W0, W1, 0.1, N[4] - 0.05, WZ + 0.5, 13.6, 'concreto', 0x918a7e);
  caja(18.55, W1, 0.1, N[4] - 0.05, WZ, WZ + 0.55, 'concreto', CLARO);
  caja(W0, 16.5, 0.1, N[4] - 0.05, WZ + 0.05, WZ + 0.55, 'concreto', CON);
  for (let i = 1; i < 5; i++) {
    caja(W0, W1 + 0.04, N[i] - 0.42, N[i], WZ - 0.04, WZ + 0.55, 'concreto', CLARO);
    if (i < 4) {
      if (i < 3) caja(16.4, 18.6, N[i], N[i] + 0.95, WZ + 0.06, WZ + 0.52, 'ladrillo', 0xbd7350);
      ventana('frente', 16.5, 18.55, N[i] + (i < 3 ? 0.95 : 0.05), N[i + 1] - 0.42, WZ + 0.48, {vidrio: NEGRO, marco: OSC, saliente: 0.04});
    }
  }
  pano('frente', 16.5, 18.55, 0.1, N[1] - 0.42, WZ + 0.48, 'liso', 0x3b3936);
  // toothed brick joint between facade and wing
  for (let i = 0; i < 14; i++)
    caja(XR - 0.05, XR + 0.13, 2.95 + i * 0.2, 3.05 + i * 0.2, 0.03, 0.3, 'ladrillo', GRIS);
  // party wall: brick infill between concrete bands
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++)
    pano('der', 2.4 + k * 3.75, 5.8 + k * 3.75, N[i] + 0.12, N[i + 1] - 0.45, W1 + 0.015, 'ladrillo', LAD);
  techo(W0 + 0.05, W1, WZ + 0.05, 13.55, N[4] + 0.01, 'concreto', 0x9c958a);

  // scaffold over the wing
  for (const x of [16.75, 18.6]) for (const z of [2.3, 4.3])
    caja(x - 0.03, x + 0.03, N[4] - 0.1, 14.3, z - 0.03, z + 0.03, 'metal', ACERO);
  for (const y of [12.1, 12.9, 13.7]) {
    caja(16.6, 18.85, y, y + 0.07, 2.2, 3.1, 'liso', MAD);
    for (const z of [2.3, 4.3]) caja(16.75, 18.6, y - 0.05, y, z - 0.025, z + 0.025, 'metal', ACERO);
    for (const x of [16.75, 18.6]) caja(x - 0.025, x + 0.025, y - 0.05, y, 2.3, 4.3, 'metal', ACERO);
  }
  cuad([16.75, 11.35, 2.3], [16.82, 11.35, 2.3], [18.6, 13.7, 2.3], [18.53, 13.7, 2.3], 'metal', ACERO);
  cuad([18.6, 11.35, 2.3], [18.53, 11.35, 2.3], [16.75, 13.7, 2.3], [16.82, 13.7, 2.3], 'metal', ACERO);

  // ---------- back ----------
  for (const x of [1.2, 5.7, 9.9, 15.3]) for (let i = 0; i < 3; i++)
    caja(x - 0.2, x + 0.2, i ? N[i] : 0.1, N[i + 1] - 0.36, 12.95, 13.35, 'concreto', CLARO);
  for (let i = 1; i < 3; i++) for (const x of [3.3, 6.8, 11.2, 13.3])
    ventana('fondo', x, x + 1.6, N[i] + 0.9, N[i] + 2.2, 13.0, {vidrio: NEGRO, marco: OSC});

  // ---------- site hoarding ----------
  const zinc = (cara, a0, a1, h, p, col) => {
    const n = Math.round(h / 0.17), d = 0.05;
    const q = (a, y, o) => cara === 'frente' ? [a, y, p + o] : [p + o, y, a];
    for (let i = 0; i < n; i++) {
      const ya = 0.08 + (h - 0.08) * i / n, yb = 0.08 + (h - 0.08) * (i + 1) / n, ym = (ya + yb) / 2;
      cuad(q(a0, ya, d), q(a1, ya, d), q(a1, ym, 0), q(a0, ym, 0), 'metal', i % 5 === 3 ? 0x8f979e : col);
      cuad(q(a0, ym, 0), q(a1, ym, 0), q(a1, yb, d), q(a0, yb, d), 'metal', 0x9aa2a9);
    }
    for (const a of [a0, a1 - 0.08]) {
      if (cara === 'frente') caja(a, a + 0.08, 0.05, h + 0.06, p - 0.02, p + 0.1, 'liso', MAD);
      else caja(p - 0.02, p + 0.1, 0.05, h + 0.06, a, a + 0.08, 'liso', MAD);
    }
  };
  zinc('frente', 0.05, 1.0, 2.3, 0.03, ZINC);
  caja(1.0, 5.4, 0.05, 2.15, 0.03, 0.18, 'ladrillo', 0xb9714f);
  caja(5.4, 7.2, 0.05, 2.2, 0.02, 0.12, 'liso', 0xb59a72);
  for (const x of [5.85, 6.3, 6.75]) caja(x - 0.012, x + 0.012, 0.1, 2.18, 0.005, 0.03, 'liso', 0x6b563b);
  [[7.2, 9.4, 2.5], [9.4, 11.3, 2.3], [11.3, 13.3, 2.15], [13.3, 15.6, 2.15], [15.6, 17.4, 2.3], [17.4, 19.05, 2.3]]
    .forEach((f, i) => zinc('frente', f[0], f[1], f[2], 0.03, i % 2 ? 0xc0c6ca : ZINC));
  for (let i = 0; i < 6; i++)
    zinc('izq', 0.15 + i * 2.27, 0.15 + (i + 1) * 2.27, 2.25 + (i % 2) * 0.12, 0.03, i % 2 ? ZINC : 0xc0c6ca);
  aviso('frente', 1.15, 2.6, 0.75, 1.75, 0.015, 'ARQ. ANA MARIA CADENA TOBON', {fondo: 0xd9dadd, tinta: 0x30343c});
  aviso('frente', 2.7, 4.2, 0.75, 1.75, 0.015, 'ARQ. ANA MARIA CADENA TOBON', {fondo: 0xe3d53a, tinta: 0x3a3a20});
  aviso('frente', 5.48, 5.98, 1.9, 2.13, 0.0, 'CRA 45 A No. 105 - 15', {fondo: 0x1e2a2c, tinta: 0xffffff});
  aviso('frente', 6.05, 6.45, 1.95, 2.12, 0.0, '105 - 15', {fondo: 0x2f6b55, tinta: 0xffffff});
}
