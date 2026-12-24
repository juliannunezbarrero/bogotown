export const medidas = { ancho: 11.6, fondo: 11.3, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9da0, AZUL = 0x3f7fb5, AZUL2 = 0x2f689e, ROJO = 0xbf6a5c, ROJO2 = 0xa95a4e;
  const OSC = 0x2e2c2b, LAM = 0xa3a8aa, LAM2 = 0x83888a, CEM = 0x8f8c86, LAD = 0x96604a;
  const R = z => 3.3 + 0.2 * (z + 0.35);            // roof plane
  const F = x => 0.8 - (x - 4.1) * 0.8 / 7.5;       // oblique street front
  const E = x => F(x) - 0.35;                       // eave line
  const D = z => 11.6 - 2.8 * z / 11.3;             // oblique right side
  const ZT = 9;

  // ---- main volumes ----
  caja(0, 2.4, 0, 3.65, 1.9, ZT, 'liso', AZUL);
  caja(2.4, 6.1, 0, 4.3, 5, ZT, 'liso', AZUL);
  caja(6.1, 8.8, 0, 3.4, 0.65, ZT, 'concreto', GRIS);
  caja(0, 6, 0, 5.65, ZT, 11.05, 'concreto', 0x6c6d70);
  caja(6, 8.8, 0, 4.9, ZT, 11.05, 'ladrillo', LAD);
  caja(0, 6, 5.62, 5.7, ZT, 11.05, 'concreto', 0x7d7e80);

  // ---- grey rendered street wall ----
  cuad([6.1, 0, F(6.1)], [11.6, 0, 0], [11.6, R(0), 0], [6.1, R(F(6.1)), F(6.1)], 'liso', GRIS);
  cuad([6.1, 0, F(6.1) - 0.015], [11.6, 0, -0.015], [11.6, 0.22, -0.015], [6.1, 0.22, F(6.1) - 0.015], 'liso', 0x85878a);
  cuad([6.1, 0, F(6.1)], [6.1, 0, 5], [6.1, R(5), 5], [6.1, R(F(6.1)), F(6.1)], 'liso', 0x7f8588);

  // ---- right side, following the oblique boundary ----
  cuad([11.6, 0, 0], [D(ZT), 0, ZT], [D(ZT), R(ZT), ZT], [11.6, R(0), 0], 'concreto', 0x94938f);
  cuad([D(ZT), 0, ZT], [D(11.05), 0, 11.05], [D(11.05), 4.9, 11.05], [D(ZT), 4.9, ZT], 'ladrillo', LAD);
  cuad([8.8, 4.9, ZT], [D(ZT), 4.9, ZT], [D(11.05), 4.9, 11.05], [8.8, 4.9, 11.05], 'concreto', CEM);
  pano('fondo', 6, D(ZT), 4.9, R(ZT), ZT, 'ladrillo', LAD);

  // ---- upper parts of left side and garage side ----
  cuad([0, 3.65, 1.9], [0, 3.65, ZT], [0, R(ZT), ZT], [0, R(1.9), 1.9], 'ladrillo', LAD);
  cuad([2.4, 3.6, 1.9], [2.4, 3.6, 5], [2.4, R(5), 5], [2.4, R(1.9), 1.9], 'liso', AZUL2);

  // ---- roof: red corrugated sheets, grey sheets over the blue bay ----
  const XG = 2.1, ZG = 4;
  cuad([XG, R(E(XG)), E(XG)], [11.6, R(E(11.6)), E(11.6)], [11.6, R(0), 0], [XG, R(0), 0], 'liso', ROJO);
  cuad([XG, R(0), 0], [11.6, R(0), 0], [D(ZT), R(ZT), ZT], [XG, R(ZT), ZT], 'liso', ROJO);
  inclinado(0, XG, R(1.4), 1.4, R(ZG), ZG, 'metal', 0xa9aaa6);
  inclinado(0, XG, R(ZG), ZG, R(ZT), ZT, 'liso', ROJO);
  const costilla = (x, z0, z1, c) => {
    const w = 0.07, h = 0.05;
    cuad([x - w, R(z0), z0], [x, R(z0) + h, z0], [x, R(z1) + h, z1], [x - w, R(z1), z1], 'liso', c);
    cuad([x, R(z0) + h, z0], [x + w, R(z0), z0], [x + w, R(z1), z1], [x, R(z1) + h, z1], 'liso', c);
  };
  for (let x = XG + 0.12; x < 11.5; x += 0.3) {
    costilla(x, E(x), Math.min(ZT, (11.52 - x) * 11.3 / 2.8), ROJO2);
  }
  for (let x = 0.12; x < XG - 0.05; x += 0.3) {
    costilla(x, 1.4, ZG, 0x8f918e);
    costilla(x, ZG, ZT, ROJO2);
  }
  // eave edges
  cuad([XG, R(E(XG)), E(XG)], [11.6, R(E(11.6)), E(11.6)], [11.6, R(E(11.6)) - 0.09, E(11.6)], [XG, R(E(XG)) - 0.09, E(XG)], 'liso', 0x7d443b);
  cuad([0, R(1.4), 1.4], [XG, R(1.4), 1.4], [XG, R(1.4) - 0.08, 1.4], [0, R(1.4) - 0.08, 1.4], 'metal', 0x777a78);
  cuad([XG, R(E(XG)), E(XG)], [XG, R(1.9), 1.9], [XG, R(1.9) - 0.12, 1.9], [XG, R(E(XG)) - 0.12, E(XG)], 'liso', 0x8f8c84);
  // dark shadow band beneath the eave on the grey wall
  cuad([6.1, R(F(6.1)) - 0.14, F(6.1) - 0.02], [11.6, R(0) - 0.14, -0.02], [11.6, R(0) - 0.02, -0.02], [6.1, R(F(6.1)) - 0.02, F(6.1) - 0.02], 'liso', 0x4b4848);

  // ---- blue entrance bay ----
  caja(0, 2.4, 0, 0.3, 1.86, 1.92, 'liso', AZUL2);
  caja(0.35, 1.6, 0.2, 2.55, 1.84, 1.92, 'liso', 0x2b5f94);
  caja(0.45, 1.5, 0.25, 2.47, 1.81, 1.86, 'metal', 0x3a78b0);
  rejilla(0.5, 1.45, 0.4, 1.5, 2, 2, (a, b, c, d) => {
    caja(a, b, c, d, 1.79, 1.82, 'metal', 0x326da5);
  }, { margenX: 0.05, margenY: 0.06 });
  ventana('frente', 0.54, 0.94, 1.6, 2.35, 1.81, { vidrio: 0x7f99a8, marco: AZUL2, grosor: 0.04, saliente: 0.03, ny: 2 });
  ventana('frente', 1.01, 1.41, 1.6, 2.35, 1.81, { vidrio: 0x7f99a8, marco: AZUL2, grosor: 0.04, saliente: 0.03, ny: 2 });
  caja(1.37, 1.42, 1.3, 1.5, 1.75, 1.81, 'metal', 0xb8b8b0);
  ventana('frente', 0.3, 2.0, 2.65, 3.4, 1.9, { vidrio: 0xc9c5b2, marco: 0xd8d4c4, nx: 3 });
  caja(2.22, 2.4, 0, 3.6, 1.82, 1.92, 'liso', AZUL2);
  // entrance steps
  caja(0.25, 1.85, 0, 0.2, 1.45, 1.9, 'concreto', CEM);
  caja(0.25, 2.1, 0, 0.1, 1.05, 1.5, 'concreto', 0x99968f);

  // ---- open garage, really recessed ----
  techo(2.4, 6.1, 1.9, 5, 0.03, 'concreto', 0x777470);
  techo(4.1, 6.1, 0.8, 1.9, 0.03, 'concreto', 0x827f7a);
  pano('frente', 2.4, 6.1, 2.7, 4.3, 4.98, 'liso', OSC);
  pano('frente', 5.0, 5.95, 0.03, 2.2, 4.97, 'liso', 0x24303a);
  ventana('frente', 3.0, 4.7, 1.1, 2.3, 4.98, { vidrio: 0x3a4a55, marco: 0x274f78, nx: 3, ny: 2 });
  // rafters under the roof
  for (let i = 0; i < 5; i++) {
    const x = 2.7 + i * 0.78, z0 = E(x) + 0.12;
    cuad([x, R(z0) - 0.01, z0], [x, R(5) - 0.01, 5], [x, R(5) - 0.14, 5], [x, R(z0) - 0.14, z0], 'liso', 0x4a3a30);
  }
  // steel lattice above the gate
  caja(2.4, 6.1, 2.7, 2.78, 1.93, 2.0, 'metal', 0x3c3a39);
  caja(2.4, 6.1, 3.2, 3.25, 1.93, 2.0, 'metal', 0x3c3a39);
  caja(2.4, 6.1, 3.65, 3.74, 1.93, 2.0, 'metal', 0x3c3a39);
  for (let i = 0; i <= 14; i++) {
    const x = 2.42 + i * 0.26;
    caja(x, x + 0.03, 2.75, 3.7, 1.95, 1.98, 'metal', 0x45413f);
  }
  // timber brace from the blue wall to the eave
  cuad([2.42, 2.85, 1.88], [2.42, 3.0, 1.88], [3.3, R(E(3.3)) - 0.02, 0.62], [3.3, R(E(3.3)) - 0.17, 0.62], 'liso', 0x9a948a);
  // gate posts
  caja(2.36, 2.46, 0, 3.7, 1.86, 1.96, 'metal', 0x55585a);
  caja(6.02, 6.12, 0, 3.4, 0.6, 0.7, 'metal', 0x55585a);

  // ---- corrugated metal gate leaves, standing open ----
  const hoja = (ax, az, bx, bz, h, c1, c2) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, n = 22;
    const P = (t, o, y) => [ax + ux * t + nx * o, y, az + uz * t + nz * o];
    for (let i = 0; i < n; i++) {
      const t0 = L * i / n, t1 = L * (i + 1) / n;
      const o0 = i % 2 ? 0.03 : -0.03;
      cuad(P(t0, o0, 0.03), P(t1, -o0, 0.03), P(t1, -o0, h), P(t0, o0, h), 'metal', i % 2 ? c1 : c2);
    }
    for (const o of [-0.045, 0.045]) {
      for (const y of [0.05, h * 0.5, h - 0.08]) {
        cuad(P(0, o, y), P(L, o, y), P(L, o, y + 0.07), P(0, o, y + 0.07), 'metal', LAM2);
      }
      cuad(P(0, o, 0.03), P(0.06, o, 0.03), P(0.06, o, h), P(0, o, h), 'metal', LAM2);
      cuad(P(L - 0.06, o, 0.03), P(L, o, 0.03), P(L, o, h), P(L - 0.06, o, h), 'metal', LAM2);
    }
  };
  hoja(2.42, 1.88, 3.95, 0.35, 2.65, LAM, 0x8e9496);
  hoja(6.06, 0.66, 4.35, 1.75, 2.6, 0x8d8f8c, 0x777a78);

  // ---- caged meter box on the grey wall ----
  caja(6.25, 6.65, 1.45, 2.2, 0.36, 0.62, 'metal', 0x6d706c);
  for (let i = 0; i < 5; i++) {
    const x = 6.26 + i * 0.09;
    caja(x, x + 0.02, 1.45, 2.2, 0.33, 0.37, 'metal', 0x2f3230);
  }
  caja(6.25, 6.65, 1.8, 1.83, 0.33, 0.37, 'metal', 0x2f3230);

  // ---- back (inferred) ----
  ventana('fondo', 1.2, 2.6, 1.2, 2.3, 11.05, { vidrio: 0x55646c, marco: 0x8a8d8e, nx: 2 });
  ventana('fondo', 3.6, 5.0, 1.2, 2.3, 11.05, { vidrio: 0x55646c, marco: 0x8a8d8e, nx: 2 });
  ventana('fondo', 6.8, 7.9, 1.3, 2.3, 11.05, { vidrio: 0x55646c, marco: 0x8a8d8e, nx: 2 });
}
