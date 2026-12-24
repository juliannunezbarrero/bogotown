export const medidas = { ancho: 10.1, fondo: 18.2, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.15, X1 = 9.95, Z0 = 0, Z1 = 18.05, XM = 5.05;
  const EAVE = 6.7, RIDGE = 7.55;
  const WALL = 0xd9dad5, BASE = 0xb4b5b0, DARK = 0x3b3835, TRIM = 0x4e4640;
  const ROOF = 0x8d8f8d, RIB = 0x7b7d7b, GLASS = 0x6d8292, GLASSD = 0x3f4d57, FRAME = 0xa9b0b2;

  // main volume
  caja(X0, X1, 0, EAVE, Z0, Z1, 'liso', WALL);

  // front and back gables
  const ym = (EAVE + RIDGE) / 2;
  for (const z of [Z0, Z1]) {
    cuad([X0, EAVE, z], [XM, EAVE, z], [XM, RIDGE, z], [(X0 + XM) / 2, ym, z], 'liso', WALL);
    cuad([X1, EAVE, z], [XM, EAVE, z], [XM, RIDGE, z], [(X1 + XM) / 2, ym, z], 'liso', WALL);
  }

  // gabled roof, with slim dark verges
  const RF = -0.22, RB = 18.2, T = 0.1;
  const slope = (RIDGE - EAVE) / (XM - X0);
  const yr = (x) => RIDGE + 0.01 - Math.abs(x - XM) * slope;
  for (const xe of [0, 10.1]) {
    const ye = yr(xe), yt = yr(XM);
    cuad([xe, ye + T, RF], [XM, yt + T, RF], [XM, yt + T, RB], [xe, ye + T, RB], 'metal', ROOF);
    cuad([xe, ye, RF], [XM, yt, RF], [XM, yt, RB], [xe, ye, RB], 'metal', TRIM);
    cuad([xe, ye, RF], [XM, yt, RF], [XM, yt + T, RF], [xe, ye + T, RF], 'metal', TRIM);
    cuad([xe, ye, RB], [XM, yt, RB], [XM, yt + T, RB], [xe, ye + T, RB], 'metal', TRIM);
    cuad([xe, ye, RF], [xe, ye, RB], [xe, ye + T, RB], [xe, ye + T, RF], 'metal', TRIM);
    // sheet joints
    for (let i = 1; i < 18; i++) {
      const z = RF + i * (RB - RF) / 18;
      cuad([xe, ye + T + 0.012, z - 0.03], [XM, yt + T + 0.012, z - 0.03],
           [XM, yt + T + 0.012, z + 0.03], [xe, ye + T + 0.012, z + 0.03], 'metal', RIB);
    }
  }
  caja(XM - 0.12, XM + 0.12, RIDGE + 0.04, RIDGE + 0.14, RF, RB, 'metal', RIB);

  // eaves gutters
  caja(0.01, X0, EAVE - 0.12, EAVE - 0.01, 0, 18.1, 'metal', DARK);
  caja(X1, 10.09, EAVE - 0.12, EAVE - 0.01, 0, 18.1, 'metal', DARK);

  // continuous clerestory on the main gable: 12 panes
  const W0 = 0.27, W1 = 9.48, WY0 = 5.95, WY1 = 6.6, N = 12;
  const pw = (W1 - W0) / N;
  for (let i = 0; i < N; i++) {
    const open = i === 6 || i === 7 || i === 8;
    ventana('frente', W0 + i * pw, W0 + (i + 1) * pw, WY0, WY1, Z0,
      {vidrio: open ? GLASSD : GLASS, marco: FRAME, grosor: 0.04, saliente: 0.04, nx: open ? 2 : 1, ny: 1});
  }
  caja(W0 - 0.04, W1 + 0.04, WY0 - 0.07, WY0, -0.07, Z0, 'liso', 0xc3c5c1);

  // clerestory on the left side, in bays between piers
  const bays = 6, bz = (17.8 - 0.3) / bays;
  for (let b = 0; b < bays; b++) {
    const a = 0.3 + b * bz + 0.14, w = (bz - 0.28) / 2;
    for (let k = 0; k < 2; k++) {
      ventana('izq', a + k * w, a + (k + 1) * w, WY0, WY1 - 0.04, X0,
        {vidrio: (b + k) % 3 === 0 ? GLASSD : GLASS, marco: FRAME, grosor: 0.04, saliente: 0.04});
    }
  }

  // clerestory on the back
  for (let i = 0; i < N; i++) {
    const a = 0.45 + i * 9.2 / N;
    ventana('fondo', a, a + 9.2 / N, WY0, WY1, Z1,
      {vidrio: GLASS, marco: FRAME, grosor: 0.04, saliente: 0.04});
  }

  // dark downpipes at the corners
  caja(0.05, 0.17, 0, EAVE - 0.05, -0.08, 0.06, 'metal', DARK);
  caja(0.04, X0, 0, EAVE - 0.05, 17.8, 17.92, 'metal', DARK);
  caja(X1, 10.06, 0, EAVE - 0.05, 0.1, 0.22, 'metal', DARK);
  caja(X1, 10.06, 0, EAVE - 0.05, 17.8, 17.92, 'metal', DARK);

  // left side: upper floor openings and ground floor
  ventana('izq', 1.3, 2.5, 2.9, 4.0, X0, {vidrio: GLASSD, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 2});
  ventana('izq', 8.2, 10.6, 2.9, 4.4, X0, {vidrio: GLASSD, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 3});
  ventana('izq', 13.8, 15.0, 2.9, 4.0, X0, {vidrio: GLASSD, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 2});
  caja(0.09, X0, 0, 2.2, 4.6, 5.6, 'metal', 0x54595b);
  ventana('izq', 8.2, 10.6, 1.0, 2.1, X0, {vidrio: GLASSD, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 3});

  // base course on the front, interrupted by the openings
  caja(0.17, 1.2, 0, 0.35, -0.03, Z0, 'concreto', BASE);
  caja(4.8, 6.6, 0, 0.35, -0.03, Z0, 'concreto', BASE);
  caja(7.6, X1, 0, 0.35, -0.03, Z0, 'concreto', BASE);

  // inferred ground floor behind the yard wall: metal gate and service door
  caja(1.2, 4.8, 0, 2.7, -0.05, Z0, 'metal', 0x747b7e);
  for (let i = 1; i < 9; i++) {
    caja(1.2, 4.8, i * 0.3 - 0.015, i * 0.3 + 0.015, -0.075, -0.05, 'metal', 0x5d6467);
  }
  caja(1.1, 1.2, 0, 2.8, -0.08, Z0, 'metal', DARK);
  caja(4.8, 4.9, 0, 2.8, -0.08, Z0, 'metal', DARK);
  caja(1.1, 4.9, 2.7, 2.8, -0.08, Z0, 'metal', DARK);
  caja(6.6, 7.6, 0, 2.2, -0.05, Z0, 'metal', 0x54595b);
  caja(7.42, 7.48, 1.0, 1.15, -0.09, -0.05, 'metal', 0xb8bcbd);

  // back service door
  caja(4.5, 5.6, 0, 2.2, Z1, 18.11, 'metal', 0x54595b);
}
