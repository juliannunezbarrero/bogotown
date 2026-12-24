export const medidas = { ancho: 21.0, fondo: 33.6, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a6650, BR2 = 0x875643, BR3 = 0xa8735a, CREMA = 0xc9bfa9, VERDE = 0x3f6b42;
  const VID = 0x4b5054, BANDA = 0x5e4d45, MARCO = 0x2f2c2a, MULL = 0x9a917c, GRIS = 0x8b8781, NEGRO = 0x26262a;
  const H = 2.75, F = i => 3.9 + H * i;
  const CX = 8.95, CZ = 5.91, R = 5.36, TA = 0.856;
  const P = (r, t, y) => [CX + r * Math.sin(t), y, CZ - r * Math.cos(t)];

  const arco = (r, y0, y1, t0, t1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad(P(r, a, y0), P(r, b, y0), P(r, b, y1), P(r, a, y1), mat, col);
    }
  };
  const anillo = (r0, r1, y, t0, t1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad(P(r0, a, y), P(r0, b, y), P(r1, b, y), P(r1, a, y), mat, col);
    }
  };
  const abanico = (r, y, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = P(r, -TA + 2 * TA * i / n, y), b = P(r, -TA + 2 * TA * (i + 1) / n, y);
      cuad(a, b, [b[0], y, 5.9], [a[0], y, 5.9], mat, col);
    }
  };
  const viga = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  };

  // ---------- MAIN VOLUMES ----------
  caja(3.6, 4.95, 0, 19.7, 2.1, 5.9, 'ladrillo', BR);
  caja(4.95, 12.9, 3.0, 19.7, 2.6, 5.9, 'ladrillo', BR2);
  caja(3.6, 16.9, 0, 19.7, 5.9, 11.6, 'ladrillo', BR);
  caja(3.6, 16.2, 0, 19.7, 11.6, 13.4, 'ladrillo', BR);
  caja(16.2, 16.9, 0, 4.9, 11.6, 13.4, 'ladrillo', BR);
  viga(16.2, 16.9, 17.2, 19.7, 11.6, 13.4, 'ladrillo', BR);
  caja(3.6, 16.9, 0, 19.7, 13.4, 16.2, 'ladrillo', BR);
  caja(3.6, 16.9, 0, 19.3, 16.2, 27, 'ladrillo', BR);

  // ---------- STEPPED BRICK CORNICE ----------
  const bandas = [[0, 0.4, 0.03, BR2], [0.4, 0.8, 0.06, BR3], [0.8, 1.2, 0.1, BR]];
  bandas.forEach(([a, b, e, c]) => {
    const y0 = 19.7 + a, y1 = 19.7 + b;
    caja(3.6 - e, 4.95, y0, y1, 2.1 - e, 5.9, 'ladrillo', c);
    caja(12.95, 16.9 + e, y0, y1, 2.1 - e, 5.9, 'ladrillo', c);
    caja(3.6 - e, 16.9 + e, y0, y1, 5.9, 16.2, 'ladrillo', c);
    caja(3.6 - e, 16.9 + e, y0 - 0.4, y1 - 0.4, 16.2, 27 + e, 'ladrillo', c);
    arco(R + e * 2.6, y0, y1, -TA, TA, 20, 'ladrillo', c);
    anillo(R, R + e * 2.6, y0, -TA, TA, 20, 'ladrillo', BR2);
  });
  abanico(R + 0.26, 20.9, 20, 'concreto', GRIS);
  techo(5, 16.6, 6, 16.1, 20.92, 'concreto', GRIS);
  techo(3.9, 16.6, 16.4, 26.7, 20.52, 'concreto', GRIS);
  cuad([12.9, 19.69, 2.1], [16.9, 19.69, 2.1], [16.9, 19.69, 5.9], [12.9, 19.69, 5.9], 'liso', VERDE);

  // ---------- CURVED CURTAIN WALL ----------
  const N = 14, T1 = Math.PI / 2;
  for (let f = 0; f < 6; f++) {
    const y0 = F(f) + 0.4;
    if (f < 5) {
      arco(R, y0, y0 + 1.95, -TA, T1, N, 'vidrio', f % 2 ? 0x474c50 : VID);
      arco(R, y0 + 1.95, y0 + H, -TA, T1, N, 'vidrio', BANDA);
    } else {
      arco(R, y0, 19.7, -TA, T1, N, 'vidrio', 0x565b5e);
    }
    arco(R + 0.025, y0 + 1.93, y0 + 1.98, -TA, T1, N, 'metal', 0x4a4540);
  }
  for (let i = 0; i <= N; i++) {
    const p = P(R + 0.02, -TA + (T1 + TA) * i / N, 0);
    caja(p[0] - 0.04, p[0] + 0.04, 4.25, 19.7, p[2] - 0.04, p[2] + 0.04, 'metal', MULL);
  }
  aviso('frente', 8.45, 9.4, 4.75, 5.4, 0.47, 'ARRIENDO 380 MTS', { fondo: 0xd8d6d0, tinta: 0x333333 });

  // cream fascia and brick mouldings below the glass
  arco(R + 0.12, 3.0, 3.65, -TA, TA, 20, 'concreto', CREMA);
  arco(R + 0.06, 3.65, 3.85, -TA, TA, 20, 'ladrillo', BR2);
  arco(R + 0.13, 3.85, 4.07, -TA, TA, 20, 'ladrillo', BR3);
  arco(R + 0.2, 4.07, 4.3, -TA, TA, 20, 'ladrillo', BR);
  anillo(R - 0.05, R + 0.2, 4.3, -TA, TA, 20, 'ladrillo', BR2);
  anillo(R + 0.06, R + 0.2, 3.85, -TA, TA, 20, 'ladrillo', BR2);
  abanico(R + 0.12, 3.0, 20, 'concreto', 0xa39b8b);

  // ---------- GROUND FLOOR UNDER THE CURVE ----------
  caja(5.6, 12.2, 0, 3.0, 1.9, 5.9, 'ladrillo', BR);
  caja(4.95, 5.6, 0, 3.0, 2.3, 5.9, 'ladrillo', BR);
  ventana('frente', 5.7, 7.9, 0.05, 2.9, 1.9, { vidrio: 0x30363a, marco: MULL, nx: 2, ny: 1 });
  ventana('frente', 7.9, 8.85, 0.05, 2.9, 1.9, { vidrio: 0x3a4044, marco: MULL, ny: 2 });
  aviso('frente', 8.0, 8.75, 2.1, 2.4, 1.82, 'R AUTOS', { fondo: 0x30363a, tinta: 0xffffff });
  // garage door
  pano('frente', 9.4, 12.15, 0, 2.95, 1.88, 'metal', 0x9c957c);
  pano('frente', 9.5, 12.05, 2.35, 2.85, 1.86, 'metal', 0xaaa38a);
  for (let i = 0; i < 6; i++) pano('frente', 9.55, 12.0, 0.4 + i * 0.32, 0.49 + i * 0.32, 1.86, 'liso', 0x35332c);
  aviso('frente', 10.6, 11.0, 1.75, 1.95, 1.84, 'GARAJE', { fondo: 0xd8c132, tinta: 0x222222 });

  // brick mass with the street number
  caja(12.2, 14.3, 0, 5.9, 2.3, 5.9, 'ladrillo', BR);
  caja(12.85, 14.32, 0, 1.7, 2.24, 3.4, 'concreto', CREMA);
  aviso('frente', 13.05, 14.15, 2.7, 3.05, 2.27, '122-56', { fondo: BR, tinta: 0x1d1a18 });

  // ---------- OPEN CORNER FRAME ----------
  caja(16.0, 16.9, 0, 19.7, 2.1, 3.1, 'ladrillo', BR);
  caja(16.15, 16.9, 0, 6.3, 3.1, 4.2, 'ladrillo', BR);
  [2, 4].forEach(i => viga(13.1, 16.0, F(i) - 0.35, F(i) + 0.35, 2.1, 2.8, 'ladrillo', BR3));
  viga(13.3, 16.0, 5.9, 6.5, 2.05, 2.9, 'concreto', CREMA);
  for (let i = 1; i < 6; i++) viga(16.3, 16.9, F(i) - 0.35, F(i) + 0.35, 3.1, 5.9, 'ladrillo', BR);
  // green back wall of the recess
  pano('frente', 14.3, 16.9, 0, 19.7, 5.87, 'liso', VERDE);
  for (let i = 0; i < 6; i++) {
    ventana('frente', 14.4, 16.2, F(i) + 0.4, F(i) + 2.35, 5.86, { vidrio: 0x42494e, marco: MARCO, nx: 2 });
    caja(14.3, 16.88, F(i) - 0.3, F(i) + 0.2, 5.6, 5.9, 'liso', VERDE);
  }
  ventana('frente', 14.5, 16.2, 0.05, 2.9, 5.86, { vidrio: 0x30363a, marco: MARCO, nx: 2 });

  // ---------- RIGHT FACADE ----------
  const vent = (cara, a, b, i, p) => {
    ventana(cara, a, b, F(i) + 0.85, F(i) + 2.2, p, { vidrio: i % 2 ? 0x59636a : 0x687178, marco: MARCO, nx: 2 });
  };
  for (let i = 0; i < 6; i++) {
    pano('der', 5.9, 6.5, F(i) + 0.35, F(i) + 2.4, 16.92, 'liso', VERDE);
    ventana('der', 6.5, 7.6, F(i) + 0.35, F(i) + 2.4, 16.9, { vidrio: 0x5b666c, marco: MARCO, ny: 2 });
    [8.2, 9.9].forEach(z => {
      vent('der', z, z + 1.05, i, 16.9);
      caja(16.88, 16.98, F(i) + 2.2, F(i) + 2.32, z - 0.08, z + 1.13, 'liso', 0x4a3a33);
    });
    [17.2, 19.7, 22.2, 24.7].forEach(z => {
      vent('der', z, z + 1.35, i, 16.9);
      caja(16.88, 16.98, F(i) + 2.2, F(i) + 2.32, z - 0.08, z + 1.43, 'liso', 0x4a3a33);
    });
  }
  // tall recessed glass slot
  ventana('der', 11.62, 13.38, 4.9, 17.2, 16.2, { vidrio: 0x4e5a5e, marco: MARCO, nx: 2, ny: 9 });
  pano('der', 12.3, 12.6, 17.7, 19.4, 16.92, 'liso', 0x51382f);

  // ground floor of the side, before the low wing
  pano('der', 5.9, 6.4, 0, 2.95, 16.92, 'liso', VERDE);
  ventana('der', 6.5, 8.5, 0.5, 2.9, 16.9, { vidrio: 0x2e3438, marco: MARCO, nx: 3 });
  caja(16.8, 16.95, 3.2, 3.6, 6.4, 8.8, 'ladrillo', BR2);
  caja(16.8, 17.0, 3.6, 4.0, 6.4, 8.8, 'ladrillo', BR3);
  caja(16.8, 16.95, 4.0, 4.4, 6.4, 8.8, 'ladrillo', BR);

  // ---------- LOW RIGHT WING ----------
  caja(16.9, 20.8, 0, 3.9, 8.95, 33.5, 'ladrillo', BR);
  [[3.1, 3.45, 0.06, BR2], [3.45, 3.8, 0.1, BR3], [3.8, 4.15, 0.06, BR2], [4.15, 4.5, 0.12, BR]].forEach(([a, b, e, c]) => {
    caja(16.9, 20.8 + e, a, b, 8.95 - e, 9.25, 'ladrillo', c);
    caja(20.5, 20.8 + e, a, b, 9.25, 33.5, 'ladrillo', c);
  });
  techo(16.9, 20.5, 9.25, 33.4, 3.93, 'concreto', GRIS);
  ventana('frente', 17.05, 17.8, 0.4, 2.95, 8.95, { vidrio: 0x2e3438, marco: MARCO });
  pano('frente', 18.3, 20.6, 0.05, 2.95, 8.92, 'vidrio', NEGRO);
  for (let i = 0; i < 9; i++) pano('frente', 18.3, 20.6, 0.3 + i * 0.29, 0.36 + i * 0.29, 8.89, 'metal', 0x5b554e);
  // air conditioning unit on the wing roof
  caja(17.0, 17.6, 3.9, 5.0, 12.3, 13.2, 'metal', 0xb9b8b0);

  // ---------- STAIR / LIFT TOWER ----------
  caja(14.0, 17.6, 0, 24.3, 13.4, 16.2, 'ladrillo', BR);
  [[21.5, 21.7, 0.06], [21.7, 21.9, 0.12], [24.0, 24.3, 0.1]].forEach(([a, b, e]) =>
    caja(14.0 - e, 17.6 + e, a, b + 0.01, 13.4 - e, 16.2 + e, 'ladrillo', BR2));
  caja(14.3, 17.2, 24.3, 26.6, 13.7, 15.9, 'ladrillo', 0x8a5c4b);
  ventana('der', 14.4, 15.3, 22.6, 23.6, 17.6, { vidrio: 0x3b4246, marco: MARCO });
  caja(15.7, 15.75, 26.6, 27.8, 14.7, 14.75, 'metal', 0x777777);

  // ---------- ROOF: GREEN PENTHOUSE ----------
  caja(8.0, 14.0, 20.9, 23.3, 6.2, 13.4, 'liso', 0x7d8a78);
  techo(7.9, 14.05, 6.1, 13.4, 23.33, 'metal', 0x4c6b50);
  cuad([16.6, 20.95, 5.9], [16.6, 20.95, 13.4], [14.0, 23.35, 13.4], [14.0, 23.35, 5.9], 'metal', 0x486b4c);
  cuad([14.0, 20.9, 5.95], [16.6, 20.9, 5.95], [16.6, 20.97, 5.95], [14.0, 23.33, 5.95], 'liso', 0x486b4c);
  ventana('frente', 8.4, 13.6, 21.0, 23.0, 6.2, { vidrio: 0x5b666a, marco: 0x55534e, nx: 5 });
  [7.0, 9.2, 11.4].forEach(z => {
    const q = (x, zz) => [x, 20.95 + (16.6 - x) * 2.4 / 2.6 + 0.05, zz];
    cuad(q(15.9, z), q(15.9, z + 0.9), q(14.7, z + 0.9), q(14.7, z), 'liso', 0xdedfd9);
    cuad([15.82, q(15.82, 0)[1] + 0.02, z + 0.08], [15.82, q(15.82, 0)[1] + 0.02, z + 0.82],
      [14.78, q(14.78, 0)[1] + 0.02, z + 0.82], [14.78, q(14.78, 0)[1] + 0.02, z + 0.08], 'vidrio', 0x8b999e);
  });

  // slanted glazed canopy over the corner
  inclinado(12.9, 16.5, 21.9, 2.4, 23.3, 6.2, 'vidrio', 0xb4bab6);
  [12.9, 14.1, 15.3, 16.45].forEach(x => {
    caja(x, x + 0.06, 20.9, 21.92, 2.4, 2.46, 'metal', 0x3a3a3c);
    cuad([x, 21.94, 2.4], [x + 0.07, 21.94, 2.4], [x + 0.07, 23.34, 6.2], [x, 23.34, 6.2], 'metal', 0x3a3a3c);
  });
  caja(12.9, 16.51, 21.86, 21.96, 2.36, 2.44, 'metal', 0x3a3a3c);
  baranda('frente', 13.0, 16.8, 20.9, 2.25, { alto: 0.6, color: 0x3a3a3c, cada: 0.6 });
  baranda('der', 2.3, 13.3, 20.9, 16.8, { alto: 0.5, color: 0x3a3a3c, cada: 1.0 });

  // curved glazed screen with cross bracing
  const NP = 12, rp = R - 0.05, rq = R - 0.45;
  for (let i = 0; i < NP; i++) {
    const a = -TA + 2 * TA * i / NP, b = -TA + 2 * TA * (i + 1) / NP;
    cuad(P(rp, a, 20.9), P(rp, b, 20.9), P(rq, b, 22.3), P(rq, a, 22.3), 'vidrio', 0xb4bab6);
    const o = 0.03;
    cuad(P(rp + o, a, 20.92), P(rp + o, a, 21.0), P(rq + o, b, 22.3), P(rq + o, b, 22.22), 'metal', 0x4a4a4a);
    cuad(P(rp + o, b, 20.92), P(rp + o, b, 21.0), P(rq + o, a, 22.3), P(rq + o, a, 22.22), 'metal', 0x4a4a4a);
    cuad(P(rq + o, a, 22.24), P(rq + o, b, 22.24), P(rq + o, b, 22.36), P(rq + o, a, 22.36), 'metal', 0x333335);
    cuad(P(rp + o, a, 20.9), P(rp + o, a + 0.013, 20.9), P(rq + o, a + 0.013, 22.3), P(rq + o, a, 22.3), 'metal', 0x333335);
  }

  // ---------- LEFT FACADE ----------
  caja(2.9, 3.6, 0, 19.3, 18.5, 25.5, 'ladrillo', BR);
  caja(2.8, 3.6, 19.3, 20.3, 18.4, 25.6, 'ladrillo', BR2);
  for (let i = 0; i < 6; i++) {
    [7.5, 10.2, 12.9, 15.6].forEach(z => { if (i > 0) vent('izq', z, z + 1.1, i, 3.6); });
    [19.4, 21.5, 23.6].forEach(z => vent('izq', z, z + 1.1, i, 2.9));
  }

  // ---------- BACK FACADE ----------
  for (let i = 0; i < 6; i++)
    [4.6, 7.1, 9.6, 12.1, 14.6].forEach(x => vent('fondo', x, x + 1.4, i, 27));
  caja(0.1, 16.9, 0, 3.9, 27, 33.5, 'ladrillo', BR);
  techo(0.2, 16.9, 27.1, 33.4, 3.93, 'concreto', GRIS);
  [1.5, 5.0, 8.5, 12.0, 15.5].forEach(x =>
    ventana('fondo', x, x + 1.8, 1.1, 2.7, 33.5, { vidrio: 0x4b5559, marco: MARCO, nx: 2 }));

  // ---------- LEFT ANNEX (R AUTOS, 122-62) ----------
  caja(0.12, 3.6, 0, 3.9, 2.4, 14, 'ladrillo', BR);
  caja(0.12, 3.6, 0, 3.6, 14, 27, 'ladrillo', BR2);
  techo(0.2, 2.9, 14.1, 27, 3.63, 'concreto', GRIS);
  caja(0.12, 3.6, 2.45, 2.95, 2.3, 2.5, 'concreto', CREMA);
  ventana('frente', 0.5, 3.3, 0.05, 2.4, 2.4, { vidrio: 0x2e3438, marco: MULL, nx: 4 });
  aviso('frente', 1.4, 2.4, 2.58, 2.82, 2.27, '122-62', { fondo: CREMA, tinta: 0x222222 });
  aviso('frente', 0.8, 3.0, 3.2, 3.65, 2.37, 'R AUTOS', { fondo: BR, tinta: 0xe4e4e0 });
  caja(0.2, 3.6, 3.9, 5.7, 2.6, 13.8, 'liso', 0x6c6a66);
  ventana('frente', 0.22, 3.55, 3.95, 5.65, 2.6, { vidrio: 0x68747a, marco: MARCO, nx: 3 });
  ventana('izq', 2.8, 13.6, 4.0, 5.6, 0.2, { vidrio: 0x5d686d, marco: MARCO, nx: 8, saliente: 0.04 });
  const NA = 8, ya = k => 5.7 + 0.6 * Math.sin(Math.PI * k / NA), xa = k => 0.14 + 3.46 * k / NA;
  for (let k = 0; k < NA; k++) {
    const x0 = xa(k), x1 = xa(k + 1), y0 = ya(k), y1 = ya(k + 1);
    cuad([x0, y0, 2.45], [x1, y1, 2.45], [x1, y1, 13.9], [x0, y0, 13.9], 'metal', 0x6f7274);
    cuad([x0, 5.68, 2.58], [x1, 5.68, 2.58], [x1, y1, 2.58], [x0, y0, 2.58], 'vidrio', 0x68747a);
    cuad([x0, y0 - 0.1, 2.44], [x1, y1 - 0.1, 2.44], [x1, y1 + 0.03, 2.44], [x0, y0 + 0.03, 2.44], 'metal', 0x3a3836);
    cuad([x0, 5.68, 13.85], [x1, 5.68, 13.85], [x1, y1, 13.85], [x0, y0, 13.85], 'liso', 0x6c6a66);
  }
}
