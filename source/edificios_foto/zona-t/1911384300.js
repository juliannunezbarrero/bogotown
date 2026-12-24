export const medidas = { ancho: 10.0, fondo: 13.3, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 13.3;
  const ZU = 2.6;   // front of the upper stone band
  const ZC = 3.0;   // front of the main volume
  const PIEDRA = 0xa8a196, MURO = 0xb0a695, JUNTA = 0x7b756b;
  const MARRON = 0x4a2c28, MARRON2 = 0x5d3832, OSCURO = 0x2b2322;
  const TEJA = 0xb98284, TEJA2 = 0xa36d70, ROJO = 0x8f4448;
  const VID = 0x39434a, MARCO = 0x4b3a30;

  // ---------- main volume ----------
  caja(0, W, 0, 7.0, ZC, D, 'concreto', MURO);
  techo(0.15, W - 0.15, ZC, D - 0.15, 7.02, 'concreto', 0x85817a);
  caja(0, 0.15, 7.0, 7.3, ZC, D, 'concreto', MURO);
  caja(W - 0.15, W, 7.0, 7.3, ZC, D, 'concreto', MURO);
  caja(0.15, W - 0.15, 7.0, 7.3, D - 0.15, D, 'concreto', MURO);
  caja(6.6, 8.6, 7.0, 7.45, 8.5, 10.5, 'concreto', 0x8f8a82);

  // ---------- upper floor front ----------
  caja(0, 1.24, 0, 6.27, 2.7, ZC, 'concreto', MURO);
  caja(8.8, W, 0, 6.27, 2.7, ZC, 'concreto', MURO);
  caja(9.12, 9.17, 4.75, 6.27, 2.68, 2.7, 'concreto', JUNTA);
  caja(1.0, 1.04, 4.75, 6.27, 2.68, 2.7, 'concreto', JUNTA);
  caja(1.24, 8.8, 4.4, 4.86, 2.7, ZC, 'liso', ROJO);
  caja(1.24, 8.8, 4.86, 4.92, 2.64, ZC, 'metal', MARCO);
  // stone-clad parapet band
  caja(0, W, 6.27, 7.6, ZU, ZC, 'concreto', JUNTA);
  const tonos = [0xa8a196, 0xb0a99d, 0x9f998e, 0xaba498, 0xa49c90];
  for (let r = 0; r < 3; r++) {
    const y0 = 6.29 + r * 0.435;
    let x = 0.01, k = r * 2;
    while (x < W - 0.02) {
      const w = [0.95, 0.62, 1.1, 0.78, 0.88][k % 5];
      let x1 = x + w;
      if (x1 > W - 0.35) x1 = W - 0.01;
      pano('frente', x, x1 - 0.018, y0, y0 + 0.417, ZU - 0.015, 'concreto', tonos[(k * 3 + r) % 5]);
      x = x1; k++;
    }
  }
  caja(0, W, 7.56, 7.62, ZU - 0.03, ZC + 0.02, 'concreto', PIEDRA);

  // window strip: three large panes separated by narrow folded sashes
  const grandes = [[1.52, 3.28], [3.62, 5.87], [6.25, 8.3]];
  for (const g of grandes) {
    ventana('frente', g[0], g[1], 4.92, 6.27, ZC, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.08});
  }
  const angostas = [[1.24, 1.52], [3.28, 3.62], [5.87, 6.25], [8.3, 8.8]];
  for (const a of angostas) {
    ventana('frente', a[0], a[1], 4.92, 6.27, ZC, {vidrio: 0x5a5346, marco: MARCO, grosor: 0.05, saliente: 0.16, nx: 2, ny: 1});
  }
  for (const x of [3.28, 3.62, 5.87, 6.25]) {
    caja(x - 0.03, x + 0.03, 4.92, 6.27, 2.78, ZC, 'metal', MARCO);
  }

  // floodlights on the parapet
  for (const x of [2.4, 7.3]) {
    caja(x - 0.03, x + 0.03, 7.6, 7.72, 2.72, 2.78, 'metal', 0x333333);
    caja(x - 0.2, x + 0.2, 7.68, 7.95, 2.62, 2.76, 'metal', 0x2f3032);
    pano('frente', x - 0.16, x + 0.16, 7.72, 7.91, 2.61, 'vidrio', 0xb9bdb8);
  }

  // ---------- ground floor wall behind the porch ----------
  caja(1.24, 8.8, 0, 4.4, 2.8, ZC, 'liso', OSCURO);
  ventana('frente', 0.3, 2.6, 0.7, 2.8, 2.7 - 0.01, {vidrio: 0x2b3236, marco: MARRON, nx: 3, ny: 1, saliente: 0.05});
  ventana('frente', 2.75, 5.0, 0.7, 2.8, 2.8, {vidrio: 0x2b3236, marco: MARRON, nx: 3, ny: 1});
  pano('frente', 5.4, 6.9, 0.08, 2.6, 2.785, 'liso', 0x14161c);
  caja(5.3, 5.4, 0, 2.7, 2.72, 2.8, 'metal', MARRON);
  caja(6.9, 7.0, 0, 2.7, 2.72, 2.8, 'metal', MARRON);
  caja(5.3, 7.0, 2.6, 2.7, 2.72, 2.8, 'metal', MARRON);
  ventana('frente', 7.2, 8.75, 0.7, 2.8, 2.8, {vidrio: 0x2b3236, marco: MARRON, nx: 2, ny: 1});

  // ---------- porch ----------
  caja(0, W, 0, 0.08, 0, 2.8, 'liso', 0x9a4a38);
  for (let i = 1; i < 6; i++) {
    caja(5.3, 7.0, 0.08, 0.085, i * 0.45, i * 0.45 + 0.015, 'liso', 0x6e3328);
  }

  // structural posts
  const postes = [0, 1.95, 3.6, 5.18, 7.02, 8.55, 9.88];
  for (const x of postes) {
    caja(x, x + 0.12, 0, 3.45, 0, 0.12, 'metal', MARRON2);
  }
  // rails and eave beam
  caja(0, W, 2.8, 2.9, 0, 0.12, 'metal', MARRON2);
  caja(0, W, 3.38, 3.54, 0, 0.12, 'metal', MARRON2);
  caja(0.12, 5.18, 0.2, 0.27, 0.02, 0.09, 'metal', MARRON2);
  caja(7.14, 9.88, 0.2, 0.27, 0.02, 0.09, 'metal', MARRON2);
  caja(0.12, 5.18, 2.5, 2.56, 0.02, 0.09, 'metal', MARRON2);
  caja(7.14, 9.88, 2.5, 2.56, 0.02, 0.09, 'metal', MARRON2);

  // transom glazing
  for (let i = 0; i < postes.length - 1; i++) {
    ventana('frente', postes[i] + 0.12, postes[i + 1], 2.9, 3.38, 0.08,
      {vidrio: 0x3a3f42, marco: MARRON, grosor: 0.04, saliente: 0.03});
  }
  // spikes along the rail
  for (let i = 0; i < 58; i++) {
    const x = 0.14 + i * 0.168;
    caja(x, x + 0.025, 2.9, 3.0, 0.0, 0.025, 'metal', MARRON2);
  }
  // vertical bars
  const barras = (a, b, n) => {
    const p = (b - a) / n;
    for (let i = 1; i < n; i++) {
      const x = a + i * p;
      caja(x - 0.02, x + 0.02, 0.08, 2.8, 0.03, 0.07, 'metal', MARRON2);
    }
  };
  barras(0.12, 1.95, 12);
  barras(2.07, 3.6, 10);
  barras(3.72, 5.18, 10);
  barras(7.14, 8.55, 9);
  barras(8.67, 9.88, 8);

  // tan panels in the right-hand end of the fence
  rejilla(8.67, 9.88, 0.27, 2.5, 5, 8, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.025, a1 - 0.025, y0 + 0.03, y1 - 0.03, 0.025, 'liso', 0xa57f61);
  }, {margenX: 0, margenY: 0});
  caja(8.67, 9.88, 0.27, 2.5, 0.03, 0.08, 'metal', MARRON);

  // entrance frame
  caja(5.3, 5.36, 0, 2.8, 0.01, 0.1, 'metal', MARRON);
  caja(6.96, 7.02, 0, 2.8, 0.01, 0.1, 'metal', MARRON);
  // open gate leaf, folded into the porch
  caja(6.96, 7.01, 0.15, 0.22, 0.1, 1.5, 'metal', MARRON2);
  caja(6.96, 7.01, 2.6, 2.67, 0.1, 1.5, 'metal', MARRON2);
  for (let i = 0; i < 9; i++) {
    const z = 0.14 + i * 0.165;
    caja(6.965, 7.005, 0.08, 2.67, z, z + 0.04, 'metal', MARRON2);
  }

  // porch sides
  const lados = [[0, 0.06], [W - 0.06, W]];
  for (const l of lados) {
    caja(l[0], l[1], 0.08, 0.35, 0.12, 2.7, 'metal', MARRON);
    caja(l[0], l[1], 2.8, 2.9, 0.12, 2.7, 'metal', MARRON2);
    caja(l[0], l[1], 3.38, 3.52, 0.12, 2.7, 'metal', MARRON2);
    for (let i = 1; i < 15; i++) {
      const z = 0.12 + i * 0.172;
      caja(l[0] + 0.01, l[1] - 0.01, 0.3, 2.85, z - 0.02, z + 0.02, 'metal', MARRON2);
    }
    caja(l[0], l[1], 2.8, 3.5, 1.3, 1.38, 'metal', MARRON2);
  }
  for (const x of [0.02, W - 0.02]) {
    cuad([x, 2.9, 0.1], [x, 2.9, 2.7], [x, 3.4, 2.7], [x, 3.4, 0.1], 'vidrio', 0x3a3f42);
    cuad([x, 3.45, 0], [x, 3.45, 2.7], [x, 4.6, 2.65], [x, 3.58, 0], 'liso', MARRON);
  }

  // ---------- pink corrugated awning ----------
  const ye = 3.5, ze = -0.3, yt = 4.65, zt = 2.7;
  inclinado(0, W, ye, ze, yt, zt, 'metal', TEJA);
  cuad([0, ye - 0.03, ze], [W, ye - 0.03, ze], [W, yt - 0.03, zt], [0, yt - 0.03, zt], 'metal', 0x6d4645);
  for (let i = 0; i < 40; i++) {
    const x = 0.03 + i * 0.25;
    inclinado(x, x + 0.05, ye + 0.03, ze, yt + 0.03, zt, 'metal', 0xc99596);
    inclinado(x + 0.05, x + 0.085, ye + 0.012, ze, yt + 0.012, zt, 'metal', TEJA2);
  }
  caja(0, W, ye - 0.1, ye + 0.03, ze, ze + 0.05, 'metal', 0x71413f);
  // rafters tying the eave to the porch beam
  for (const x of postes) {
    caja(x + 0.02, x + 0.1, 3.42, 3.5, ze + 0.03, 0.1, 'metal', MARRON2);
  }
  // flashing against the wall
  caja(0, W, 4.6, 4.76, 2.6, 2.72, 'metal', ROJO);

  // downpipe at the left corner
  caja(0.13, 0.21, 0, 3.45, -0.07, 0.01, 'metal', MARRON2);

  // ---------- yellow restaurant banner ----------
  caja(1.7, 3.35, 1.7, 2.82, -0.04, 0.03, 'liso', 0xd8d548);
  pano('frente', 1.73, 2.3, 2.03, 2.79, -0.046, 'liso', 0x8d8172);
  pano('frente', 1.8, 2.22, 2.1, 2.38, -0.05, 'liso', 0xc9c1ae);
  pano('frente', 1.86, 2.1, 2.42, 2.66, -0.05, 'liso', 0x5d6a4c);
  aviso('frente', 2.55, 3.3, 2.6, 2.8, -0.05, 'UOSO', {fondo: 0xd8d548, tinta: 0xb03a25});
  aviso('frente', 2.32, 3.33, 2.4, 2.6, -0.05, 'RESTAURANTE', {fondo: 0xd8d548, tinta: 0xb03a25});
  // round logo, built as an octagon
  const cx = 2.85, cy = 2.16, R = 0.2, q = 0.083;
  cuad([cx - q, cy - R, -0.05], [cx + q, cy - R, -0.05], [cx + q, cy + R, -0.05], [cx - q, cy + R, -0.05], 'liso', 0x25272b);
  cuad([cx - R, cy - q, -0.05], [cx - q, cy - R, -0.05], [cx - q, cy + R, -0.05], [cx - R, cy + q, -0.05], 'liso', 0x25272b);
  cuad([cx + q, cy - R, -0.05], [cx + R, cy - q, -0.05], [cx + R, cy + q, -0.05], [cx + q, cy + R, -0.05], 'liso', 0x25272b);
  aviso('frente', cx - 0.15, cx + 0.15, cy - 0.06, cy + 0.06, -0.056, 'UOSO', {fondo: 0x25272b, tinta: 0xe8e6dc});
  aviso('frente', 1.73, 3.32, 1.73, 1.93, -0.05, 'DOMICILIOS 322 844 35 09', {fondo: 0xd8d548, tinta: 0x2a2a22});

  // ---------- back facade (inferred) ----------
  for (const a of [1.0, 4.0, 7.0]) {
    ventana('fondo', a, a + 2.0, 4.6, 5.9, D - 0.07, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.06});
    caja(a, a + 2.0, 4.52, 4.6, D - 0.1, D, 'concreto', PIEDRA);
  }
  pano('fondo', 1.0, 3.0, 4.6, 5.9, D, 'vidrio', VID);
  pano('fondo', 4.0, 6.0, 4.6, 5.9, D, 'vidrio', VID);
  pano('fondo', 7.0, 9.0, 4.6, 5.9, D, 'vidrio', VID);
  pano('fondo', 1.0, 3.6, 1.0, 2.5, D, 'vidrio', VID);
  pano('fondo', 6.6, 7.6, 0, 2.3, D, 'metal', MARRON);
}
