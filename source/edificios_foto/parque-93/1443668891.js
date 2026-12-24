export const medidas = { ancho: 19, fondo: 35.7, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa97c60, C = 0x98958b, W = 0xe9e9e6, G = 0x39444d, M = 0x8f9190, D = 0x3a3d40;
  const BLUE = 0x1458b5, DARKG = 0x1d2328;

  // horizontal soffit (boxes have no underside)
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const br = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', B);
    bajo(x0, x1, z0, z1, y0, 'ladrillo', B);
  };
  const op = { vidrio: G, marco: M, grosor: 0.06, saliente: 0.05 };

  // ---------- MAIN VOLUMES ----------
  caja(5, 14.7, 3, 15.4, 0.6, 20, 'ladrillo', B);
  caja(3.3, 5, 3, 14.9, 2.1, 20, 'ladrillo', B);
  caja(0, 19, 0, 15.2, 20, 35.6, 'ladrillo', B);
  caja(5, 15, 0, 3, 3, 20, 'liso', W);
  caja(0, 5, 0, 3, 8.15, 20, 'liso', W);
  bajo(5, 15, 0, 3, 3, 'liso', 0xd8d8d4);
  bajo(3, 5, 1.8, 8.15, 3, 'liso', 0xc9c7c0);

  // ---------- MAIN FACADE ----------
  // second storey brickwork, mirrored about x = 10
  const mir = (a, b, f) => { f(a, b); f(20 - b, 20 - a); };
  mir(5, 6.9, (a, b) => br(a, b, 4.1, 6.7, 0, 0.6));
  mir(7.6, 8.4, (a, b) => br(a, b, 4.1, 6.7, 0, 0.6));
  mir(6.9, 7.6, (a, b) => {
    br(a, b, 4.1, 4.7, 0, 0.6);
    br(a, b, 6.3, 6.7, 0, 0.6);
    ventana('frente', a, b, 4.7, 6.3, 0.52, op);
  });
  // central concrete recess and vertical strip
  pano('frente', 8.4, 11.6, 4.1, 6.7, 0.56, 'concreto', C);
  br(8.4, 11.6, 4.1, 4.55, 0, 0.6);
  pano('frente', 9.4, 10.6, 6.7, 13.2, 0.4, 'concreto', C);
  caja(9.4, 10.6, 6.7, 13.2, 0.42, 0.6, 'concreto', C);
  bajo(9.4, 10.6, 0.4, 0.6, 6.7, 'concreto', C);
  for (const y of [7.5, 10.5]) caja(9.4, 10.6, y, y + 0.04, 0.38, 0.42, 'concreto', 0x66645e);
  mir(8.6, 9.8, (a, b) => {
    ventana('frente', a, b, 4.65, 6.2, 0.5, op);
    caja(a + 0.05, b - 0.05, 5.7, 5.76, 0.4, 0.5, 'metal', 0xc8cacb);
  });
  // brick frame of upper storeys
  mir(5, 6.3, (a, b) => br(a, b, 7.4, 13.2, 0, 0.6));
  mir(8.9, 9.4, (a, b) => br(a, b, 7.4, 13.2, 0, 0.6));
  mir(5, 9.4, (a, b) => br(a, b, 6.7, 7.4, 0, 0.6));
  mir(6.3, 8.9, (a, b) => {
    pano('frente', a, b, 7.4, 13.2, 0.55, 'concreto', C);
    br(a, b, 7.65, 7.85, 0.05, 0.6);
    br(a, b, 10.45, 10.7, 0.05, 0.6);
    const m = (a + b) / 2;
    for (const y of [7.42, 10.2, 12.95]) {
      pano('frente', a + 0.08, m - 0.14, y, y + 0.22, 0.52, 'vidrio', DARKG);
      pano('frente', m + 0.14, b - 0.08, y, y + 0.22, 0.52, 'vidrio', DARKG);
    }
    for (const y of [7.87, 10.72]) {
      ventana('frente', a + 0.08, m - 0.14, y, y + 1.32, 0.5, op);
      ventana('frente', m + 0.14, b - 0.08, y, y + 1.32, 0.5, op);
    }
  });
  // top storey and ribbon window
  br(5, 15, 13.2, 13.7, 0, 0.6);
  br(5, 15, 13.7, 16, 0.25, 0.6);
  {
    const xs = [6.3, 7.9, 8.2, 10, 11.8, 12.1, 13.7];
    for (let i = 0; i < 6; i++)
      ventana('frente', xs[i], xs[i + 1], 13.8, 14.9, 0.24,
        { vidrio: 0x465562, marco: 0xb9bbb9, grosor: 0.06, saliente: 0.05 });
  }

  // ---------- SIDE FACADES ----------
  const lado = (cara, X0, X1, z0, z1, bays, top) => {
    const s = cara === 'der' ? 1 : -1;
    const P = cara === 'der' ? X0 : X1;
    const b = (a0, a1, y0, y1) => br(X0, X1, y0, y1, a0, a1);
    b(z0, z1, 3, 7.4);
    b(z0, z1, 13.2, 13.8);
    b(z0, z1, 14.9, top);
    let prev = z0;
    for (const [a, e] of bays) {
      b(prev, a, 7.4, 13.2);
      b(prev, a, 13.8, 14.9);
      prev = e;
      const m = (a + e) / 2;
      pano(cara, a, e, 7.4, 13.2, P + s * 0.04, 'concreto', C);
      b(a, e, 7.65, 7.85);
      b(a, e, 10.45, 10.7);
      for (const y of [7.42, 10.2, 12.95])
        pano(cara, a + 0.1, e - 0.1, y, y + 0.22, P + s * 0.07, 'vidrio', DARKG);
      for (const y of [7.87, 10.72]) {
        ventana(cara, a + 0.12, m - 0.25, y, y + 1.32, P + s * 0.08, op);
        ventana(cara, m + 0.25, e - 0.12, y, y + 1.32, P + s * 0.08, op);
      }
      ventana(cara, a, e, 13.8, 14.9, P + s * 0.08,
        { vidrio: 0x465562, marco: M, grosor: 0.06, saliente: 0.05, nx: 3 });
    }
    b(prev, z1, 7.4, 13.2);
    b(prev, z1, 13.8, 14.9);
  };
  lado('der', 14.7, 15, 0.6, 20, [[2.2, 6.4], [7.4, 11.6], [12.6, 16.8]], 16);
  lado('izq', 3, 3.3, 2.1, 20, [[2.9, 6.7], [7.8, 11.6], [12.8, 16.6]], 15.2);

  // ---------- SET-BACK LEFT TOWER, FRONT ----------
  br(3, 3.6, 3, 15.2, 1.8, 2.1);
  br(4.4, 5, 3, 15.2, 1.8, 2.1);
  br(3.6, 4.4, 3, 4.3, 1.8, 2.1);
  br(3.6, 4.4, 14.8, 15.2, 1.8, 2.1);
  pano('frente', 3.6, 4.4, 4.3, 14.8, 2.03, 'concreto', C);
  [[4.3, 6.3], [7.4, 9.2], [10.2, 12], [13, 14.6]].forEach(([a, b], i) =>
    ventana('frente', 3.62, 4.38, a, b, 1.98,
      { vidrio: G, marco: 0xb0b2b0, grosor: 0.06, saliente: 0.05, nx: i === 0 ? 2 : 1, ny: i === 0 ? 2 : 1 }));
  // projecting glazed bay on the left side
  caja(2.2, 3, 9.4, 12.6, 13.4, 16, 'vidrio', 0x8fa3a6);
  bajo(2.2, 3, 13.4, 16, 9.4, 'concreto', C);
  caja(2.15, 3, 12.6, 12.72, 13.35, 16.05, 'metal', M);

  // ---------- GARAGE AND LEFT GLASS VOLUME ----------
  pano('frente', 0.1, 4.95, 0, 2.95, 8.1, 'metal', 0xa9adaf);
  for (let i = 0; i <= 8; i++) {
    const x = 0.1 + i * 0.595;
    caja(x, x + 0.05, 0, 2.95, 8.04, 8.15, 'metal', D);
  }
  caja(0.1, 4.95, 2.45, 2.5, 8.04, 8.15, 'metal', D);
  caja(0.1, 4.95, 2.88, 2.95, 8.04, 8.15, 'metal', D);
  for (let i = 0; i < 16; i++) {
    const x = 0.2 + i * 0.29;
    cuad([x, 2.52, 8.06], [x + 0.05, 2.52, 8.06], [x + 0.27, 2.86, 8.06], [x + 0.22, 2.86, 8.06], 'metal', D);
  }
  caja(2.35, 2.75, 0, 2.45, 8.05, 8.15, 'metal', 0x1f2123);
  br(0, 3, 3, 4.2, 8, 20);
  caja(0.5, 2.2, 3.65, 3.8, 7.99, 8.05, 'concreto', C);
  caja(0, 3, 4.2, 7.4, 14, 20, 'ladrillo', B);
  const LG = 0x7f9598;
  cuad([0.05, 4.2, 8.1], [3, 4.2, 8.1], [3, 7.4, 8.1], [0.05, 6.6, 8.1], 'vidrio', LG);
  cuad([0.05, 4.2, 8.1], [0.05, 4.2, 14], [0.05, 6.6, 14], [0.05, 6.6, 8.1], 'vidrio', LG);
  cuad([0.05, 6.6, 8.1], [3, 7.4, 8.1], [3, 7.4, 14], [0.05, 6.6, 14], 'vidrio', 0xa5b5b6);
  caja(0, 3, 4.2, 4.28, 8.02, 8.12, 'metal', 0xc3c6c6);
  caja(0, 3, 6.05, 6.12, 8.02, 8.12, 'metal', 0xc3c6c6);
  caja(0, 0.08, 4.2, 6.6, 8.02, 8.12, 'metal', 0xc3c6c6);
  caja(2.9, 3, 4.2, 7.4, 8.02, 8.12, 'metal', 0xc3c6c6);
  cuad([0, 6.55, 8.05], [3, 7.35, 8.05], [3, 7.45, 8.05], [0, 6.65, 8.05], 'metal', 0xc3c6c6);
  for (const z of [10, 12]) caja(0, 0.08, 4.2, 6.6, z, z + 0.07, 'metal', 0xc3c6c6);

  // ---------- GROUND FLOOR, ENTRANCE ----------
  caja(5, 8.2, 0, 3, 0.6, 3, 'liso', W);
  caja(12, 15, 0, 3, 0.1, 3, 'liso', W);
  caja(8.2, 12, 0, 0.48, 0, 3, 'concreto', 0x55595d);
  caja(6.2, 12.6, 0, 0.16, -1.2, 0.1, 'concreto', 0x55595d);
  caja(6.9, 12.4, 0.16, 0.32, -0.8, 0.1, 'concreto', 0x5b5f63);
  caja(7.6, 12.2, 0.32, 0.48, -0.4, 0.1, 'concreto', 0x606468);
  ventana('frente', 8.25, 11.95, 0.48, 2.95, 2.93,
    { vidrio: 0x20282d, marco: 0x5c6063, grosor: 0.07, nx: 4 });
  // logo wall
  aviso('frente', 5.7, 7.6, 1.45, 1.85, 0.56, 'MedPlus', { fondo: W, tinta: 0x2467b3 });
  aviso('frente', 5.8, 7.5, 1.28, 1.42, 0.56, 'MEDICINA PREPAGADA', { fondo: W, tinta: 0x7a8790 });
  cuad([6.5, 2.25, 0.55], [6.75, 1.93, 0.55], [6.85, 2.2, 0.55], [6.65, 2.5, 0.55], 'liso', 0x3a9ccc);
  cuad([6.65, 2.5, 0.55], [6.85, 2.2, 0.55], [7.1, 2.3, 0.55], [7.0, 2.55, 0.55], 'liso', 0xe5b83c);
  cuad([6.75, 1.93, 0.55], [7.02, 2.0, 0.55], [7.1, 2.3, 0.55], [6.85, 2.2, 0.55], 'liso', 0x8256a0);
  // street address
  aviso('frente', 12.9, 14.7, 2.5, 2.8, 0.06, 'Carrera 14', { fondo: W, tinta: 0x222222 });
  aviso('frente', 12.9, 14.7, 2.15, 2.45, 0.06, 'No 93 B-15', { fondo: W, tinta: 0x222222 });

  // ---------- BLUE SIGN ----------
  caja(5, 15, 3, 4.1, 0, 0.6, 'liso', W);
  caja(5.05, 14.95, 3, 4.12, -0.18, 0, 'liso', BLUE);
  bajo(5.05, 14.95, -0.18, 0, 3, 'liso', 0x0d3c80);
  aviso('frente', 8, 12, 3.38, 4.05, -0.2, 'MedPlus', { fondo: BLUE, tinta: 0xffffff });
  aviso('frente', 8.4, 11.6, 3.1, 3.34, -0.2, 'MEDICINA PREPAGADA', { fondo: BLUE, tinta: 0xffffff });
  const aro = (cx, cy, r, col, z) => {
    const n = 14, q = r - 0.055;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', col);
    }
  };
  for (const x of [5.75, 13.4]) {
    aro(x, 3.5, 0.36, 0xc5d93a, -0.2);
    aro(x + 0.45, 3.42, 0.32, 0xe0d53a, -0.205);
    aro(x + 0.35, 3.65, 0.4, 0x36a5df, -0.21);
    aro(x + 0.85, 3.6, 0.42, 0x36a5df, -0.215);
  }

  // ---------- RIGHT LOW WING ----------
  caja(15, 19, 0, 3.2, 7.2, 20, 'liso', W);
  br(15, 19, 3.2, 4, 6.9, 20);
  caja(15, 19, 4, 7.4, 10, 20, 'ladrillo', B);
  caja(18.3, 19, 0, 3.2, 6.9, 7.2, 'ladrillo', B);
  caja(18.3, 19, 4, 5.6, 6.9, 7.3, 'ladrillo', B);
  caja(17.7, 18.3, 0, 3.2, 6.95, 7.2, 'concreto', C);
  ventana('frente', 15.15, 17.6, 0.5, 3, 7.15, { vidrio: G, marco: 0xc3c6c6, nx: 3, ny: 2 });
  ventana('frente', 15, 19, 4, 6.6, 7.3, { vidrio: 0x52666f, marco: 0xc3c6c6, nx: 3 });
  inclinado(15, 19, 6.6, 7.25, 7.4, 10, 'vidrio', 0xa5b5b6);
  cuad([19, 4, 7.3], [19, 4, 10], [19, 7.4, 10], [19, 6.6, 7.3], 'vidrio', 0x52666f);
  for (const x of [15, 16.3, 17.6, 18.93])
    cuad([x, 6.62, 7.25], [x + 0.07, 6.62, 7.25], [x + 0.07, 7.43, 10], [x, 7.43, 10], 'metal', 0xc3c6c6);
  // blue hands on the glass
  for (const s of [-1, 1]) {
    const X = u => 16.75 + s * u, z = 7.21, H = 0x35a9e0;
    cuad([X(0.08), 4.5, z], [X(0.55), 4.35, z], [X(0.8), 4.95, z], [X(0.2), 5.2, z], 'liso', H);
    [[0.2, 5.15, 0.22, 5.85], [0.38, 5.08, 0.55, 5.9], [0.55, 5.02, 0.85, 5.75], [0.7, 4.92, 1.12, 5.45]]
      .forEach(([a, y, b, t]) =>
        cuad([X(a - 0.02), y, z], [X(a + 0.12), y - 0.05, z], [X(b + 0.12), t, z], [X(b), t + 0.04, z], 'liso', H));
  }
  // planter greenery
  for (let i = 0; i < 8; i++)
    caja(15.1 + i * 0.39, 15.42 + i * 0.39, 4, 4.18 + (i * 3 % 4) * 0.07, 6.93, 7.15, 'liso', i % 2 ? 0x59713b : 0x6e8247);

  // ---------- BACK FACADE ----------
  rejilla(1, 18, 3.6, 15, 5, 4, (a0, a1, y0) => {
    const y = y0 + 0.8;
    pano('fondo', a0 + 0.25, a1 - 0.25, y - 0.2, y + 1.65, 35.62, 'concreto', C);
    ventana('fondo', a0 + 0.4, a1 - 0.4, y, y + 1.4, 35.63, { vidrio: G, marco: M, saliente: 0.05, nx: 2 });
  });
  ventana('fondo', 8, 11, 0, 2.6, 35.62, { vidrio: DARKG, marco: M, saliente: 0.05, nx: 3 });

  // ---------- ROOF ----------
  techo(5.3, 14.7, 0.6, 19.7, 15.43, 'concreto', 0x777770);
  techo(3.3, 5, 2.1, 20, 14.93, 'concreto', 0x777770);
  techo(0.3, 18.7, 20.3, 35.3, 15.23, 'concreto', 0x777770);
  caja(5, 5.3, 15.4, 16, 0.6, 20, 'ladrillo', B);
  caja(5.3, 14.7, 15.4, 16, 19.7, 20, 'ladrillo', B);
  const K = 0x77716a;
  caja(5, 15, 16, 16.09, 0.2, 0.62, 'concreto', K);
  caja(5, 5.32, 16, 16.09, 0.62, 20, 'concreto', K);
  caja(14.68, 15, 16, 16.09, 0.62, 20, 'concreto', K);
  caja(3, 5, 15.2, 15.28, 1.8, 2.12, 'concreto', K);
  caja(3, 3.32, 15.2, 15.28, 2.12, 20, 'concreto', K);
  caja(0, 19, 15.2, 15.6, 35.3, 35.6, 'ladrillo', B);
  caja(0, 0.3, 15.2, 15.6, 20, 35.3, 'ladrillo', B);
  caja(18.7, 19, 15.2, 15.6, 20, 35.3, 'ladrillo', B);
  // rooftop light metal and glass structure
  caja(11, 14.4, 15.4, 17.25, 10, 15, 'metal', 0xa9b0b3);
  caja(10.9, 14.5, 17.25, 17.4, 9.9, 15.1, 'metal', 0xc3c7c8);
  ventana('der', 10.2, 14.8, 16.1, 17.1, 14.4, { vidrio: 0x6d838c, marco: 0xc3c7c8, nx: 4 });
  ventana('frente', 11.2, 14.2, 16.1, 17.1, 10, { vidrio: 0x6d838c, marco: 0xc3c7c8, nx: 3 });
  // vents with caps
  for (const [x, z] of [[6.2, 1.3], [13.4, 1.3]]) {
    caja(x - 0.11, x + 0.11, 15.4, 16.85, z - 0.11, z + 0.11, 'metal', 0x54575a);
    caja(x - 0.27, x + 0.27, 16.8, 16.95, z - 0.27, z + 0.27, 'metal', D);
    bajo(x - 0.27, x + 0.27, z - 0.27, z + 0.27, 16.8, 'metal', D);
    caja(x - 0.16, x + 0.16, 16.95, 17.05, z - 0.16, z + 0.16, 'metal', D);
  }
  // roof plants peeking over the parapet
  for (let i = 0; i < 7; i++)
    caja(7.2 + i * 0.75, 7.65 + i * 0.75, 15.4, 16.15 + (i * 2 % 3) * 0.08, 0.7, 1, 'liso', 0x6f8050);
  for (let i = 0; i < 4; i++)
    caja(3.5 + i * 0.36, 3.8 + i * 0.36, 14.9, 15.35 + (i % 2) * 0.12, 2.2, 2.5, 'liso', 0x6f8050);
}
