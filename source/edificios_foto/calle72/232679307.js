export const medidas = { ancho: 19.9, fondo: 10.5, alto: 32.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9745a, BR2 = 0x8f5f49, BR3 = 0x7d5341;
  const GL = 0x5d6f80, GL2 = 0x7f929c, DK = 0x2b2a2b, MET = 0x34373a;
  const CON = 0x9b948a, TAN = 0x8d7d6b;
  const L = 2.9, R = 19.8, D = 10.4;      // tower limits
  const G = 3.4, H = 2.8;                 // ground floor height, storey height
  const X1 = 6.3, X2 = 10.2, X3 = 14.0, S0 = 16.4, S1 = 19.4;
  const T1 = 12.8, T2 = 21.2, T3 = 26.8, TOP = 32.1;
  const base = k => G + (k - 2) * H;

  // ---------- ground floor (recessed) and low left annex ----------
  caja(L, R, 0, G, 1.6, D, 'ladrillo', BR2);
  caja(0, L, 0, 3.6, 1.6, D, 'ladrillo', BR);
  caja(0, L, 3.6, 3.9, 1.6, 1.85, 'ladrillo', BR2);
  caja(0, 0.25, 3.6, 3.9, 1.85, D, 'ladrillo', BR2);
  caja(0.25, L, 3.6, 3.9, D - 0.25, D, 'ladrillo', BR2);
  techo(0.25, L, 1.85, D - 0.25, 3.62, 'concreto', CON);
  // entrance steps
  caja(L, R, 0, 0.3, 0.9, 1.6, 'concreto', 0x8a8179);
  caja(L, R, 0, 0.15, 0.5, 0.9, 'concreto', 0x8a8179);
  // right pier down to the ground
  caja(18.8, R, 0, G, 0, 1.6, 'ladrillo', BR);

  // openings with louvred transoms
  const local = (a0, a1) => {
    ventana('frente', a0, a1, 0.3, 2.35, 1.6, {vidrio: 0x3c444a, marco: 0x4a4b48, nx: 4, ny: 1});
    pano('frente', a0, a1, 2.4, 3.1, 1.57, 'metal', 0x6e706c);
    for (let i = 0; i < 5; i++) {
      caja(a0, a1, 2.42 + i * 0.14, 2.48 + i * 0.14, 1.5, 1.6, 'metal', 0xa3a49e);
    }
  };
  local(0.5, 2.5);
  local(3.5, 5.5);
  local(7.1, 9.2);
  // service door
  caja(11.2, 12.4, 0.3, 2.8, 1.54, 1.6, 'metal', 0x201d1c);
  caja(12.2, 12.26, 1.2, 1.5, 1.48, 1.56, 'metal', 0x8a8a86);
  // glazed lobby
  ventana('frente', 14.2, 18.75, 0.3, 3.2, 1.6, {vidrio: 0x3a4a4c, marco: DK, nx: 5, ny: 1});
  caja(14.2, 18.75, 2.45, 2.52, 1.52, 1.6, 'metal', DK);
  aviso('frente', 15.5, 17.6, 2.0, 3.0, 1.48, 'ARRIENDO ESTA PROPIEDAD 3102682095', {fondo: 0xe9e4dc, tinta: 0xb3262a});
  caja(15.5, 17.6, 2.0, 3.0, 1.49, 1.6, 'liso', 0xe0dbd2);
  aviso('frente', 18.95, 19.65, 2.65, 2.95, -0.02, '11-85', {fondo: BR, tinta: 0x1c1816});

  // ---------- stepped cores ----------
  caja(L + 0.3, X1, G, T1 - 0.8, 0.3, D, 'ladrillo', BR);
  caja(X1, X2, G, T2 - 0.8, 0.3, D, 'ladrillo', BR);
  caja(X2, X3, G, T2 - 0.8, 0.3, D, 'ladrillo', BR);
  caja(X2, X3, T2 - 0.8, T3 - 0.8, 0.3, 2.0, 'ladrillo', BR);
  caja(X3, R, G, T3, 0.7, D, 'ladrillo', BR);
  caja(X3, S0, G, T3, 0, 0.7, 'ladrillo', BR);
  caja(S1, R, G, T3, 0, 0.7, 'ladrillo', BR);
  // soffit over the recessed ground floor
  cuad([L, G - 0.01, 0], [R, G - 0.01, 0], [R, G - 0.01, 1.6], [L, G - 0.01, 1.6], 'concreto', 0x6d625a);
  // header course at the bottom of the overhang
  caja(L, S0, G, G + 0.24, -0.04, 0, 'ladrillo', BR2);

  // ---------- brick skin with stepped, recessed windows ----------
  const b = (s, a0, a1, y0, y1, d0, d1, c) => {
    if (s === 'frente') caja(a0, a1, y0, y1, d0, d1, 'ladrillo', c);
    else caja(L + d0, L + d1, y0, y1, a0, a1, 'ladrillo', c);
  };
  const columna = (s, c0, c1, w0, w1, kMax, yTop) => {
    const o0 = w0 - 0.22, o1 = w1 + 0.22;
    b(s, c0, o0, G, yTop, 0, 0.3, BR);
    b(s, o1, c1, G, yTop, 0, 0.3, BR);
    let prev = G;
    for (let k = 2; k <= kMax; k++) {
      const y0 = base(k) + 1.0, y1 = y0 + 1.5;
      b(s, o0, o1, prev, y0, 0, 0.3, BR);
      b(s, o0, w0, y0, y1 + 0.22, 0.14, 0.3, BR2);
      b(s, w1, o1, y0, y1 + 0.22, 0.14, 0.3, BR2);
      b(s, w0, w1, y1, y1 + 0.22, 0.14, 0.3, BR3);
      ventana(s, w0, w1, y0, y1, s === 'frente' ? 0.3 : L + 0.3, {vidrio: GL, marco: DK, grosor: 0.08});
      prev = y1 + 0.22;
    }
    b(s, o0, o1, prev, yTop, 0, 0.3, BR);
  };
  columna('frente', L, X1, 3.75, 5.45, 4, T1);
  columna('frente', X1, X2, 7.35, 9.05, 7, T2);
  columna('frente', X2, X3, 10.95, 12.65, 9, T3);
  // left side: three windows per storey
  columna('izq', 0.3, 3.7, 1.35, 2.95, 4, T1);
  columna('izq', 3.7, 7.0, 4.55, 6.15, 4, T1);
  columna('izq', 7.0, D, 7.8, 9.4, 4, T1);

  // ---------- terraces ----------
  techo(L + 0.3, X1, 0.3, D, T1 - 0.78, 'concreto', CON);
  caja(L + 0.3, X1, T1 - 0.8, T1, D - 0.3, D, 'ladrillo', BR);
  techo(X1, X3, 0.3, D, T2 - 0.78, 'concreto', CON);
  caja(X1, X1 + 0.3, T2 - 0.8, T2, 0.3, D, 'ladrillo', BR);
  caja(X1 + 0.3, X3, T2 - 0.8, T2, D - 0.3, D, 'ladrillo', BR);
  techo(X2, X3, 0.3, 2.0, T3 - 0.78, 'concreto', CON);
  caja(X2, X2 + 0.3, T3 - 0.8, T3, 0.3, 1.94, 'ladrillo', BR);

  baranda('frente', L + 0.1, X1, T1, 0.15, {alto: 0.55, color: 0x55585a, cada: 0.6});
  baranda('izq', 0.15, D - 0.1, T1, L + 0.15, {alto: 0.75, color: 0x8b8f90, cada: 0.5});
  baranda('frente', X1 + 0.1, X2, T2, 0.15, {alto: 0.4, color: DK, cada: 0.8});
  baranda('izq', 0.15, 2.0, T2, X1 + 0.15, {alto: 0.4, color: DK, cada: 0.8});
  baranda('frente', X2 + 0.1, X3, T3, 0.15, {alto: 0.35, color: DK, cada: 0.8});

  // front pergola, white translucent cover
  const yT = T1 - 0.8;
  caja(3.25, 3.33, yT, 14.9, 0.4, 0.48, 'metal', 0x55585a);
  caja(3.25, 3.33, yT, 15.4, 2.8, 2.88, 'metal', 0x55585a);
  caja(3.2, X1, 14.82, 14.9, 0.38, 0.46, 'metal', 0x55585a);
  caja(3.2, X1, 15.32, 15.4, 2.8, 2.88, 'metal', 0x55585a);
  inclinado(3.1, X1, 14.91, 0.35, 15.42, 2.9, 'liso', 0xd6d8d2);
  cuad([3.1, 14.87, 0.35], [X1, 14.87, 0.35], [X1, 15.38, 2.9], [3.1, 15.38, 2.9], 'liso', 0xc4c7c1);
  for (let i = 0; i < 4; i++) {
    const x = 3.1 + i * 1.04;
    cuad([x, 14.93, 0.35], [x + 0.06, 14.93, 0.35], [x + 0.06, 15.44, 2.9], [x, 15.44, 2.9], 'metal', 0x6b6e6f);
  }
  // two awnings along the left terrace
  for (let i = 0; i < 2; i++) {
    const z0 = 3.9 + i * 3.3, z1 = z0 + 2.4;
    cuad([3.0, 14.4, z0], [3.0, 14.4, z1], [X1, 15.2, z1], [X1, 15.2, z0], 'liso', i ? 0xa9b0b0 : 0x59636a);
    caja(3.22, 3.3, yT, 14.46, z0 + 0.05, z0 + 0.13, 'metal', 0x55585a);
    caja(3.22, 3.3, yT, 14.46, z1 - 0.13, z1 - 0.05, 'metal', 0x55585a);
  }
  // windows of the set-back wall over the left terrace
  for (let k = 5; k <= 7; k++) {
    for (let j = 0; j < 3; j++) {
      const z = 1.4 + j * 3.2, y = base(k) + 1.0;
      if (k === 5) ventana('izq', z, z + 1.5, yT + 0.1, y + 1.3, X1, {vidrio: GL, marco: DK, nx: 2});
      else {
        ventana('izq', z, z + 1.5, y, y + 1.5, X1, {vidrio: GL, marco: DK});
        caja(X1 - 0.08, X1, y + 1.5, y + 1.7, z - 0.15, z + 1.65, 'ladrillo', BR2);
      }
    }
  }

  // ---------- vertical glass strip ----------
  for (let k = 2; k <= 9; k++) {
    const y = base(k);
    ventana('frente', S0, S1, y, y + 0.85, 0.7, {vidrio: GL2, marco: MET, grosor: 0.06, nx: 3, ny: 1});
    ventana('frente', S0, S1, y + 0.85, y + H, 0.7, {vidrio: 0x51677a, marco: MET, grosor: 0.06, nx: 3, ny: 1});
  }
  ventana('frente', S0, S1, base(10), T3, 0.7, {vidrio: GL2, marco: MET, grosor: 0.06, nx: 3, ny: 1});

  // ---------- glass crown behind the steps ----------
  const gx = 7.3, gz = 2.0, gb = 9.9, gy = T2 - 0.8, gt = 31.9;
  caja(gx, X3, gy, gt, gz, gb, 'vidrio', 0x6d818c);
  techo(gx, X3, gz, gb, gt + 0.02, 'concreto', CON);
  const n = 8;
  for (let i = 0; i <= n; i++) {
    const y = gy + (gt - gy - 0.08) * i / n;
    caja(gx, X3, y, y + 0.08, gz - 0.06, gz, 'metal', MET);
    caja(gx - 0.06, gx, y, y + 0.08, gz, gb, 'metal', MET);
    caja(gx, X3, y, y + 0.08, gb, gb + 0.06, 'metal', MET);
  }
  for (let i = 1; i <= 5; i++) {
    const x = gx + (X3 - gx) * i / 6;
    caja(x - 0.03, x + 0.03, gy, gt, gz - 0.07, gz, 'metal', MET);
    caja(x - 0.03, x + 0.03, gy, gt, gb, gb + 0.07, 'metal', MET);
  }
  for (let i = 1; i <= 6; i++) {
    const z = gz + (gb - gz) * i / 7;
    caja(gx - 0.07, gx, gy, gt, z - 0.03, z + 0.03, 'metal', MET);
  }
  // corner column and rear fin
  caja(gx - 0.15, gx + 0.3, gy, gt + 0.05, gz - 0.15, gz + 0.3, 'concreto', TAN);
  caja(gx - 0.3, gx + 0.1, gy, gt - 0.3, gb - 0.25, gb + 0.05, 'concreto', 0x55504b);

  // ---------- top brick block over the glass strip ----------
  const RY = 31.6;
  caja(X3, R, T3, RY, 0, D, 'ladrillo', BR);
  cuad([S0, T3 - 0.01, 0], [S1, T3 - 0.01, 0], [S1, T3 - 0.01, 0.7], [S0, T3 - 0.01, 0.7], 'ladrillo', BR3);
  caja(X3, R, RY, TOP, 0, 0.25, 'ladrillo', BR);
  caja(X3, R, RY, TOP, D - 0.25, D, 'ladrillo', BR);
  caja(X3, X3 + 0.25, RY, TOP, 0.25, D - 0.25, 'ladrillo', BR);
  caja(R - 0.25, R, RY, TOP, 0.25, D - 0.25, 'ladrillo', BR);
  techo(X3 + 0.25, R - 0.25, 0.25, D - 0.25, RY + 0.02, 'concreto', CON);
  // big window and its brick surround
  ventana('frente', 15.1, 18.5, 27.7, 30.6, 0, {vidrio: 0x71838d, marco: DK, grosor: 0.09, nx: 3, ny: 2});
  caja(14.88, 15.1, 27.5, 30.82, -0.07, 0, 'ladrillo', BR2);
  caja(18.5, 18.72, 27.5, 30.82, -0.07, 0, 'ladrillo', BR2);
  caja(15.1, 18.5, 30.6, 30.82, -0.07, 0, 'ladrillo', BR2);
  caja(15.1, 18.5, 27.5, 27.7, -0.07, 0, 'ladrillo', BR2);
  // roof: machine room and light railing
  caja(14.8, 18.0, RY, 32.6, 5.2, 9.0, 'ladrillo', BR2);
  techo(14.8, 18.0, 5.2, 9.0, 32.62, 'concreto', CON);
  baranda('frente', X3 + 0.1, R - 0.1, TOP, 0.12, {alto: 0.45, color: 0x55585a, cada: 0.9});
  baranda('der', 0.12, D - 0.12, TOP, R - 0.12, {alto: 0.45, color: 0x55585a, cada: 0.9});

  // ---------- right side (inferred): mostly blank brick, small windows ----------
  for (let k = 2; k <= 11; k++) {
    const y = base(k) + 1.2;
    ventana('der', 3.4, 4.3, y, y + 1.0, R, {vidrio: GL, marco: DK});
    ventana('der', 7.2, 8.1, y, y + 1.0, R, {vidrio: GL, marco: DK});
  }

  // ---------- back (inferred): same rhythm as the front ----------
  const cols = [[3.75, 5.45, 4], [7.35, 9.05, 7], [10.95, 12.65, 7], [15.0, 16.7, 11], [17.5, 19.2, 11]];
  for (const [a0, a1, km] of cols) {
    for (let k = 2; k <= km; k++) {
      const y = base(k) + 1.0;
      ventana('fondo', a0, a1, y, y + 1.5, D, {vidrio: GL, marco: DK});
    }
  }
  ventana('fondo', 7.4, 9.0, 0.9, 2.5, D, {vidrio: GL, marco: DK, nx: 2});
  caja(11.3, 12.3, 0, 2.3, D, D + 0.05, 'metal', 0x4a4b48);
}
