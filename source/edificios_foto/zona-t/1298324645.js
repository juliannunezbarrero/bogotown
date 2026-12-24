export const medidas = { ancho: 10.2, fondo: 24.0, alto: 9.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, CARBON = 0x3a3b40, ROJO = 0x7b3427, ROJO2 = 0x532a25;
  const CREMA = 0xd9d5c8, BLANCO = 0xebe6e0, ROSA = 0xc26a86, ROSAC = 0xe6cbc6;
  const VID = 0x59666c, VIDC = 0x8b989f, MENTA = 0x8fc9bf, LAM = 0x92959a;
  const F = 4.3; // set-back plane of the main facade

  // ---------- massing ----------
  caja(0.1, 10.1, 0, 6.2, F, 16.9, 'liso', CARBON);
  caja(0.1, 2.4, 0, 6.2, 16.9, 20.1, 'concreto', 0xb5b1a8);
  caja(7.45, 10.1, 0, 6.2, 16.9, 22.85, 'concreto', 0xb5b1a8);
  techo(0.12, 10.08, 4.5, 16.88, 6.22, 'concreto', 0x77787a);
  techo(0.12, 2.38, 16.9, 20.08, 6.22, 'concreto', 0x77787a);
  techo(7.47, 10.08, 16.9, 22.8, 6.22, 'concreto', 0x77787a);
  // parapets
  caja(9.95, 10.1, 6.2, 6.45, 4.4, 22.85, 'liso', NEGRO);
  caja(0.1, 0.25, 6.2, 6.45, 4.4, 20.1, 'liso', NEGRO);
  caja(7.45, 10.1, 6.2, 6.45, 22.7, 22.85, 'liso', NEGRO);
  caja(0.1, 2.4, 6.2, 6.45, 19.95, 20.1, 'liso', NEGRO);

  // ---------- second storey, front ----------
  caja(0.1, 10.1, 5.72, 6.08, 4.12, F, 'liso', CARBON);
  caja(0.1, 10.1, 6.08, 6.32, 3.95, 4.45, 'liso', NEGRO);
  caja(0.1, 0.24, 3.95, 5.72, 4.1, F, 'liso', NEGRO);
  caja(9.96, 10.1, 3.95, 5.72, 4.1, F, 'liso', NEGRO);
  const vent = (a, b, y0) => {
    ventana('frente', a, b, y0, 5.66, F, {vidrio: VID, marco: ROJO, grosor: 0.13, saliente: 0.1});
  };
  vent(0.28, 1.4, 4.5);
  vent(1.43, 2.55, 4.5);
  vent(2.58, 3.66, 4.5);
  vent(4.1, 5.15, 4.5);
  vent(5.35, 6.6, 4.5);
  vent(6.82, 7.84, 4.5);
  vent(7.87, 8.88, 4.5);
  vent(8.91, 9.93, 4.5);
  // timber slats under the windows
  for (let i = 0; i < 5; i++) {
    const y = 3.98 + i * 0.1;
    caja(0.25, 3.68, y, y + 0.07, 4.2, F, 'liso', ROJO2);
    caja(4.06, 5.3, y, y + 0.07, 4.2, F, 'liso', ROJO2);
  }
  caja(5.3, 9.96, 3.95, 4.46, 4.14, F, 'liso', NEGRO);

  // ---------- Blush-Bar shopfront ----------
  caja(0.1, 3.7, 0, 3.95, 4.22, F, 'liso', BLANCO);
  caja(0.1, 3.7, 3.12, 3.95, 4.14, 4.22, 'liso', ROSAC);
  aviso('frente', 0.5, 3.3, 3.28, 3.9, 4.12, 'Blush-Bar', {fondo: ROSAC, tinta: 0x9a7430});
  ventana('frente', 0.3, 1.33, 0.8, 2.72, 4.22, {vidrio: VID, marco: BLANCO, grosor: 0.08});
  ventana('frente', 1.45, 2.42, 0.05, 2.72, 4.22, {vidrio: 0x3c464a, marco: 0xf4f1ec, grosor: 0.13, saliente: 0.09});
  ventana('frente', 2.54, 3.48, 0.8, 2.72, 4.22, {vidrio: VID, marco: BLANCO, grosor: 0.08});
  caja(2.2, 2.24, 1.0, 1.5, 4.08, 4.15, 'metal', 0xb59a5a);
  // lower panels and plinth
  caja(0.35, 1.28, 0.2, 0.68, 4.19, 4.22, 'liso', 0xf6f2ee);
  caja(2.58, 3.44, 0.2, 0.68, 4.19, 4.22, 'liso', 0xf6f2ee);
  caja(0.1, 1.42, 0, 0.12, 4.16, 4.22, 'liso', 0xd4cfc8);
  caja(2.46, 3.7, 0, 0.12, 4.16, 4.22, 'liso', 0xd4cfc8);
  // window stickers
  pano('frente', 0.42, 0.62, 1.65, 2.3, 4.14, 'liso', 0xd98fa6);
  pano('frente', 0.7, 0.9, 1.45, 2.1, 4.14, 'liso', 0x7f97c9);
  pano('frente', 0.98, 1.2, 1.1, 1.8, 4.14, 'liso', 0xd9727f);
  pano('frente', 0.42, 0.85, 0.9, 1.1, 4.14, 'liso', 0xd8b84a);
  pano('frente', 2.66, 3.36, 2.3, 2.6, 4.14, 'liso', 0xd9b56a);
  pano('frente', 2.66, 3.36, 0.9, 1.1, 4.14, 'liso', 0xd8b84a);
  // pink awning
  inclinado(0.1, 3.66, 2.98, 3.62, 3.26, 4.14, 'liso', ROSA);
  pano('frente', 0.1, 3.66, 2.78, 2.98, 3.62, 'liso', 0xb25a78);
  for (const x of [0.1, 3.66])
    cuad([x, 2.78, 3.62], [x, 2.78, 4.22], [x, 3.26, 4.14], [x, 2.98, 3.62], 'liso', 0xb25a78);

  // ---------- white pillar and round sign ----------
  caja(3.7, 4.05, 0, 6.8, 3.85, F, 'liso', CREMA);
  const disco = (cx, cy, r, z, n, mat, col) => {
    const p = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat, col);
  };
  const SX = 3.87, SY = 5.15, SR = 0.55;
  disco(SX, SY, SR, 3.68, 24, 'liso', 0xe9e8ec);
  disco(SX, SY, SR, 3.8, 24, 'liso', 0xcfced2);
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12, b = (i + 1) * Math.PI / 12;
    const xa = SX + SR * Math.cos(a), ya = SY + SR * Math.sin(a);
    const xb = SX + SR * Math.cos(b), yb = SY + SR * Math.sin(b);
    cuad([xa, ya, 3.68], [xb, yb, 3.68], [xb, yb, 3.8], [xa, ya, 3.8], 'liso', 0x55555a);
  }
  caja(3.8, 3.94, 5.0, 5.3, 3.79, 3.86, 'metal', NEGRO);
  disco(SX, SY + 0.2, 0.17, 3.66, 12, 'liso', 0x17171a);
  pano('frente', SX - 0.05, SX + 0.07, SY - 0.03, SY + 0.1, 3.66, 'liso', 0x17171a);
  aviso('frente', SX - 0.38, SX + 0.38, SY - 0.24, SY - 0.05, 3.66, 'LA NEGRA', {fondo: 0xe9e8ec, tinta: 0x17171a});

  // ---------- central entrance ----------
  caja(4.05, 5.2, 2.65, 3.95, 4.18, F, 'liso', CREMA);
  caja(4.05, 4.16, 0, 2.65, 4.18, F, 'liso', CREMA);
  caja(4.16, 5.12, 0, 2.6, 4.25, F, 'liso', 0x3b2a24);
  caja(4.62, 4.65, 0.05, 2.58, 4.23, 4.25, 'liso', 0x241a17);
  caja(4.95, 5.0, 1.0, 1.25, 4.2, 4.25, 'metal', 0xa8a29a);
  // climbing plant fixed to the pillar and door lintel
  const VERDE = [0x47662f, 0x587a3a, 0x3b5629];
  for (let i = 0; i < 9; i++) {
    const y = 0.45 + i * 0.3, d = (i % 3) * 0.05;
    caja(3.6 - d, 4.02 + d * 0.6, y, y + 0.36, 3.72 - d, 3.95, 'liso', VERDE[i % 3]);
  }
  for (let i = 0; i < 7; i++) {
    const x = 3.6 + i * 0.22, d = ((i * 2) % 3) * 0.06;
    caja(x, x + 0.27, 2.82 - d, 3.2 + d * 0.5, 3.8 - d, 4.2, 'liso', VERDE[(i + 1) % 3]);
  }
  caja(3.6, 4.05, 0, 0.5, 3.6, 3.86, 'metal', 0x7d4a30);

  // ---------- La Taqueria: projecting ground-floor terrace ----------
  const TX0 = 5.2, TX1 = 10.1;
  caja(TX0, TX1, 0, 3.2, 0.25, F, 'liso', 0x26282a);
  // mint plank front
  for (let i = 0; i < 5; i++)
    caja(TX0, TX1, 0.04 + i * 0.255, 0.28 + i * 0.255, 0.12, 0.25, 'liso', i % 2 ? MENTA : 0x97cfc5);
  caja(TX0, TX1, 0, 1.3, 0.17, 0.25, 'liso', 0x5f9088);
  // glass screen and upper opening
  rejilla(TX0 + 0.05, TX1 - 0.05, 1.34, 2.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  }, {margenX: 0.01, margenY: 0});
  rejilla(TX0 + 0.05, TX1 - 0.05, 2.5, 3.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: 0x353d3f, marco: NEGRO, grosor: 0.05});
  }, {margenX: 0.01, margenY: 0});
  for (let i = 0; i < 12; i++) {
    const x = TX0 + 0.3 + i * 0.37, h = 0.14 + (i % 3) * 0.06;
    caja(x, x + 0.33, 2.44, 2.44 + h, 0.17, 0.25, 'liso', VERDE[i % 3]);
  }
  pano('frente', 8.35, 9.0, 1.65, 2.1, 0.15, 'liso', 0xdfeeea);
  // terrace sides
  for (const s of [['izq', TX0], ['der', TX1]]) {
    ventana(s[0], 0.35, 4.1, 1.34, 3.1, s[1], {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    pano(s[0], 0.25, 4.15, 0.04, 1.3, s[1] + (s[0] === 'izq' ? -0.03 : 0.03), 'liso', MENTA);
  }
  // awning and sign
  caja(TX0, TX1, 3.1, 3.24, 0.06, 0.3, 'metal', NEGRO);
  caja(TX0, TX1, 3.24, 3.92, 0.1, 0.25, 'liso', 0xc9c5bd);
  inclinado(TX0, TX1, 3.92, 0.1, 4.2, 4.2, 'liso', 0xd2cec6);
  for (const x of [TX0, TX1])
    cuad([x, 3.18, 0.2], [x, 3.18, F], [x, 4.2, 4.2], [x, 3.92, 0.1], 'liso', 0xbdb9b1);
  aviso('frente', 5.75, 10.05, 3.28, 3.88, 0.07, 'LA TAQUERÍA', {fondo: 0x99958f, tinta: 0xffffff});
  // steel struts from the upper facade down to the awning
  const tirante = (x) => {
    const w = 0.05, h = 0.12, ya = 3.88, za = 0.35, yb = 6.05, zb = 4.15;
    const l = x - w, r = x + w;
    cuad([l, ya, za], [l, yb, zb], [l, yb + h, zb], [l, ya + h, za], 'metal', NEGRO);
    cuad([r, ya, za], [r, yb, zb], [r, yb + h, zb], [r, ya + h, za], 'metal', NEGRO);
    cuad([l, ya + h, za], [r, ya + h, za], [r, yb + h, zb], [l, yb + h, zb], 'metal', NEGRO);
    cuad([l, ya, za], [r, ya, za], [r, yb, zb], [l, yb, zb], 'metal', NEGRO);
  };
  tirante(5.3);
  tirante(7.5);
  tirante(7.8);
  tirante(9.75);
  tirante(10.03);

  // ---------- left roof terrace ----------
  caja(0.1, 0.24, 6.3, 7.5, 4.1, 4.24, 'liso', NEGRO);
  caja(2.42, 2.6, 6.3, 7.5, 4.1, 4.28, 'liso', NEGRO);
  caja(0.1, 2.6, 7.32, 7.5, 4.1, 4.28, 'liso', NEGRO);
  caja(0.1, 0.24, 7.32, 7.5, 4.28, 6.5, 'liso', NEGRO);
  caja(2.46, 2.6, 7.32, 7.5, 4.28, 6.5, 'liso', NEGRO);
  caja(0.1, 2.6, 6.2, 7.5, 6.5, 12, 'liso', 0xb9b4a6);
  techo(0.1, 2.6, 6.5, 12, 7.52, 'metal', LAM);
  ventana('frente', 0.5, 2.2, 6.3, 7.25, 6.5, {vidrio: VID, marco: ROJO, nx: 2});
  // coloured stools on display
  const bancos = [0x9b2f35, 0xc98f2e, 0xb5762d, 0x6d3d86, 0x2f7f92];
  for (let i = 0; i < 5; i++) {
    const x = 0.42 + i * 0.4, c = bancos[i];
    caja(x, x + 0.3, 6.85, 6.93, 4.6, 4.9, 'liso', c);
    caja(x + 0.02, x + 0.08, 6.2, 6.85, 4.62, 4.68, 'liso', c);
    caja(x + 0.22, x + 0.28, 6.2, 6.85, 4.62, 4.68, 'liso', c);
    caja(x + 0.02, x + 0.08, 6.2, 6.85, 4.82, 4.88, 'liso', c);
    caja(x + 0.22, x + 0.28, 6.2, 6.85, 4.82, 4.88, 'liso', c);
    caja(x + 0.06, x + 0.24, 6.42, 6.48, 4.63, 4.67, 'liso', c);
  }

  // ---------- glazed gable attic ----------
  const XC = 5.05, GL = 2.65, GR = 7.45, GZ = 4.75, GB = 16.5;
  const AP = 9.6, EX = 2.65, EY = 6.75, M = (AP - EY) / EX; // roof slope
  const yT = x => AP - M * Math.abs(x - XC);
  caja(GL, GR, 6.2, 6.95, GZ, GB, 'liso', NEGRO);
  // front glass and rear wall
  for (const g of [[GL, -1], [GR, 1]]) {
    const xm = (g[0] + XC) / 2;
    cuad([g[0], 6.9, GZ], [XC, 6.9, GZ], [XC, yT(XC) - 0.05, GZ], [xm, yT(xm) - 0.05, GZ], 'vidrio', VIDC);
    cuad([g[0], 6.9, GB], [XC, 6.9, GB], [XC, yT(XC) - 0.05, GB], [xm, yT(xm) - 0.05, GB], 'liso', 0xb5b1a8);
  }
  // lower row of panes
  ventana('frente', 2.85, XC - 0.04, 6.34, 6.92, GZ, {vidrio: VIDC, marco: ROJO, grosor: 0.08, saliente: 0.08});
  ventana('frente', XC + 0.04, 7.25, 6.34, 6.92, GZ, {vidrio: VIDC, marco: ROJO, grosor: 0.08, saliente: 0.08});
  // red timber frame
  caja(2.8, 7.3, 6.9, 7.03, GZ - 0.1, GZ, 'liso', ROJO);
  caja(XC - 0.07, XC + 0.07, 6.32, 8.45, GZ - 0.1, GZ, 'liso', ROJO);
  const hw = (AP - 0.32 - 8.5) / M;
  caja(XC - hw, XC + hw, 8.36, 8.5, GZ - 0.1, GZ, 'liso', ROJO);
  const ZF = 4.4;
  for (const s of [-1, 1]) {
    const xe = XC + s * EX;
    const xr = XC + s * 2.3;
    // sloped red frame following the roof
    cuad([XC, AP - 0.26, GZ - 0.09], [xr, yT(xr) - 0.26, GZ - 0.09],
         [xr, yT(xr) - 0.46, GZ - 0.09], [XC, AP - 0.46, GZ - 0.09], 'liso', ROJO);
    // roof plane, black verge and soffit
    cuad([XC, AP, ZF], [xe, EY, ZF], [xe, EY, GB + 0.2], [XC, AP, GB + 0.2], 'metal', LAM);
    cuad([XC, AP, ZF], [xe, EY, ZF], [xe, EY - 0.24, ZF], [XC, AP - 0.24, ZF], 'liso', NEGRO);
    cuad([XC, AP, GB + 0.2], [xe, EY, GB + 0.2], [xe, EY - 0.24, GB + 0.2], [XC, AP - 0.24, GB + 0.2], 'liso', NEGRO);
    cuad([XC, AP - 0.24, ZF], [xe, EY - 0.24, ZF], [xe, EY - 0.24, GB + 0.2], [XC, AP - 0.24, GB + 0.2], 'liso', NEGRO);
    cuad([xe, EY, ZF], [xe, EY - 0.24, ZF], [xe, EY - 0.24, GB + 0.2], [xe, EY, GB + 0.2], 'liso', NEGRO);
    // dark front edge strip and corrugation lines
    cuad([XC, AP + 0.02, ZF], [xe, EY + 0.02, ZF], [xe, EY + 0.02, ZF + 0.3], [XC, AP + 0.02, ZF + 0.3], 'liso', NEGRO);
    for (let i = 0; i < 23; i++) {
      const z = ZF + 0.75 + i * 0.5;
      cuad([XC, AP + 0.02, z], [xe, EY + 0.02, z], [xe, EY + 0.02, z + 0.07], [XC, AP + 0.02, z + 0.07], 'metal', 0x6f7276);
    }
  }
  caja(XC - 0.09, XC + 0.09, AP - 0.08, AP + 0.04, ZF, GB + 0.2, 'metal', 0x55585c);
  ventana('fondo', 4.1, 6.0, 7.05, 8.0, GB, {vidrio: VID, marco: ROJO, nx: 2});

  // satellite dish to the right of the gable
  caja(8.08, 8.14, 6.2, 6.95, 4.8, 4.86, 'metal', 0x4a4b4e);
  disco(8.11, 6.95, 0.33, 4.78, 12, 'metal', 0x47484c);
  caja(8.09, 8.13, 6.93, 6.97, 4.5, 4.82, 'metal', 0x2d2e31);

  // ---------- rear facades (inferred) ----------
  for (const y of [0.9, 4.1]) {
    ventana('fondo', 3.6, 5.0, y, y + 1.4, 16.9, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 5.4, 6.8, y, y + 1.4, 16.9, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 0.6, 1.9, y, y + 1.4, 20.1, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 8.0, 9.6, y, y + 1.4, 22.85, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 18.2, 20.6, y, y + 1.4, 7.45, {vidrio: VID, marco: NEGRO, nx: 3});
  }
}
