export const medidas = { ancho: 10.5, fondo: 24.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.5, D = 13, B = 24.75;
  const blanco = 0xe4e2dc, crema = 0xd9d5ca, sucio = 0xb9b4a9, gris = 0x85837e;
  const teja = 0x7d6354, teja2 = 0x927464, teja3 = 0x68544a;
  const negro = 0x24221f, vidOsc = 0x2b3134, alu = 0xa9aba8;

  // ---------- Massing ----------
  caja(0, W, 0, 6.3, 0.3, D, 'liso', blanco);
  caja(0, W, 3.6, 6.3, 0, 0.3, 'liso', blanco);
  caja(0, W, 0, 3.4, D, B, 'liso', crema);
  // rear low roof with parapet
  techo(0, W, D, B, 3.42, 'concreto', 0x8f8c86);
  caja(0, 0.15, 3.4, 3.7, D, B, 'liso', crema);
  caja(W - 0.15, W, 3.4, 3.7, D, B, 'liso', crema);
  caja(0.15, W - 0.15, 3.4, 3.7, B - 0.15, B, 'liso', crema);
  caja(3.8, 6.4, 3.42, 3.75, 17, 20, 'metal', alu);
  techo(3.9, 6.3, 17.1, 19.9, 3.77, 'vidrio', 0x7f979c);

  // ---------- Ground floor front layer (openings are recessed) ----------
  caja(0, 1.4, 0, 3.6, 0, 0.3, 'liso', blanco);
  caja(1.4, 2.5, 0, 0.3, 0, 0.3, 'liso', sucio);
  caja(1.4, 2.5, 2.6, 3.6, 0, 0.3, 'liso', blanco);
  caja(2.5, 2.8, 0, 2.6, 0, 0.3, 'concreto', gris);
  caja(2.5, 6.65, 2.6, 3.6, 0, 0.3, 'liso', crema);
  caja(4.4, 4.55, 0, 2.6, 0.05, 0.3, 'liso', 0x55524d);
  caja(4.55, 6.65, 0, 0.15, 0, 0.3, 'concreto', gris);
  caja(6.65, 7.0, 0, 3.6, -0.08, 0.3, 'concreto', 0x7b7974);
  caja(7.0, 10.2, 2.6, 3.6, 0, 0.3, 'liso', crema);
  caja(7.0, 10.2, 0, 0.12, 0.02, 0.3, 'concreto', gris);
  caja(10.2, W, 0, 3.6, 0, 0.3, 'liso', blanco);
  // panel joints
  for (const x of [1.4, 2.52, 4.0]) pano('frente', x, x + 0.025, 2.62, 3.58, -0.008, 'liso', 0x9b978e);
  // stained base
  pano('frente', 0, 1.4, 0, 0.18, -0.008, 'liso', sucio);
  pano('frente', 10.2, W, 0, 0.18, -0.008, 'liso', sucio);

  // narrow display window
  ventana('frente', 1.4, 2.5, 0.3, 2.6, 0.2, {vidrio: 0x5b6562, marco: 0x6d6c67, grosor: 0.05});
  // double entrance door
  ventana('frente', 2.8, 4.4, 0.02, 2.6, 0.24, {vidrio: vidOsc, marco: negro, grosor: 0.1, nx: 2});
  caja(2.88, 4.32, 2.1, 2.17, 0.16, 0.24, 'metal', negro);
  caja(3.5, 3.54, 0.9, 1.4, 0.1, 0.2, 'metal', alu);
  caja(3.66, 3.7, 0.9, 1.4, 0.1, 0.2, 'metal', alu);
  // barred windows
  ventana('frente', 4.55, 6.65, 0.15, 2.6, 0.25, {vidrio: 0x394143, marco: negro, nx: 2});
  ventana('frente', 7.0, 10.2, 0.12, 2.6, 0.25, {vidrio: vidOsc, marco: negro, nx: 4});
  function reja(a, b, y0, y1, n){
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, 0.1, 0.122, 'metal', negro);
    }
    for (const y of [y0, y0 + (y1 - y0) * 0.36, y0 + (y1 - y0) * 0.7, y1 - 0.04])
      caja(a, b, y, y + 0.035, 0.09, 0.2, 'metal', negro);
  }
  reja(4.55, 6.65, 0.15, 2.6, 16);
  reja(7.0, 10.2, 0.12, 2.6, 24);
  // plywood panel in the right-hand door
  caja(9.2, 9.88, 0.35, 2.05, 0.06, 0.12, 'liso', 0xb09a68);
  caja(9.12, 9.2, 0.12, 2.6, 0.06, 0.2, 'metal', negro);
  caja(9.88, 9.96, 0.12, 2.6, 0.06, 0.2, 'metal', negro);

  // ---------- Signs ----------
  caja(7.25, 9.55, 2.66, 3.54, -0.05, 0, 'liso', 0xf0eeea);
  aviso('frente', 7.27, 9.53, 3.12, 3.52, -0.06, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc3202a});
  aviso('frente', 7.27, 9.53, 2.68, 3.11, -0.06, '318 506 93 96', {fondo: 0xf0eeea, tinta: 0x1c1c1c});
  caja(4.15, 5.15, 2.78, 3.42, -0.04, 0, 'liso', 0xf0eeea);
  aviso('frente', 4.45, 5.13, 3.24, 3.4, -0.05, 'SE VENDE', {fondo: 0xc8252d, tinta: 0xffffff});
  aviso('frente', 4.17, 5.13, 2.94, 3.22, -0.05, 'RE/MAX', {fondo: 0xf0eeea, tinta: 0x1f3f86});
  aviso('frente', 4.45, 5.13, 2.8, 2.92, -0.05, 'INMOBILIARIA', {fondo: 0x24458c, tinta: 0xffffff});
  aviso('frente', 4.7, 5.4, 2.08, 2.36, 0.085, 'VENDO', {fondo: 0xeeeeea, tinta: 0xc3202a});
  aviso('frente', 4.7, 5.4, 1.82, 2.08, 0.085, '312 584', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 4.98, 6.08, 1.5, 1.74, 0.085, 'VENDO', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 4.98, 6.08, 1.24, 1.5, 0.085, '312 584 7232', {fondo: 0xeeeeea, tinta: 0x222222});
  aviso('frente', 7.15, 8.2, 1.98, 2.36, 0.085, 'VENDO', {fondo: 0xe2e2de, tinta: 0x333333});
  aviso('frente', 7.15, 8.2, 1.6, 1.98, 0.085, '312 584 7232', {fondo: 0xe2e2de, tinta: 0x333333});
  aviso('frente', 3.78, 4.08, 1.85, 2.12, 0.165, 'AVISO', {fondo: 0xe8e8e4, tinta: 0x333333});
  // address plaque and small notice on the left wall
  caja(0.45, 0.98, 2.68, 3.1, -0.03, 0, 'concreto', 0xa59a86);
  aviso('frente', 0.48, 0.95, 2.71, 3.07, -0.04, 'N 20-31', {fondo: 0xb5aa95, tinta: 0x4c4439});
  aviso('frente', 0.72, 1.04, 1.42, 1.98, -0.015, 'SE VENDE', {fondo: 0xc4c1ba, tinta: 0x8c3b3b});

  // ---------- Canopy with clay tiles ----------
  caja(0, W, 3.6, 3.72, -1.3, 0, 'concreto', 0xb5b0a6);
  caja(0, W, 3.6, 4.02, -1.36, -1.22, 'liso', 0xcac5ba);
  pano('frente', 0, W, 3.6, 3.66, -1.367, 'liso', 0x9c968b);
  pano('frente', 0, 0.35, 3.66, 4.0, -1.367, 'concreto', 0x98928a);
  for (const x of [0, W])
    cuad([x, 3.7, -1.3], [x, 3.7, 0], [x, 4.64, 0], [x, 4.02, -1.3], 'liso', crema);
  function tejas(n, y0, z0, y1, z1, h){
    inclinado(0, W, y0, z0, y1, z1, 'liso', teja3);
    const p = W / n;
    for (let i = 0; i < n; i++) {
      const a = i * p + p * 0.12, b = (i + 1) * p - p * 0.12, m = (a + b) / 2;
      const c = (i * 7) % 5 < 2 ? teja2 : teja;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  }
  tejas(44, 4.03, -1.44, 4.62, 0, 0.09);
  // tile course shadows on the canopy
  for (let k = 1; k < 4; k++) {
    const z = -1.44 + k * 0.36, y = 4.03 + k * 0.1475;
    inclinado(0, W, y + 0.045, z, y + 0.055, z + 0.03, 'liso', teja3);
  }
  // tile ends along the canopy edge
  for (let i = 0; i < 44; i++) {
    const m = (i + 0.5) * W / 44;
    caja(m - 0.055, m + 0.055, 4.0, 4.07, -1.45, -1.36, 'liso', i % 3 ? teja2 : teja);
  }
  // flashing against the wall
  caja(0, W, 4.6, 4.69, -0.05, 0, 'liso', sucio);
  // ceiling lamp
  caja(5.3, 5.5, 3.5, 3.6, -0.7, -0.5, 'metal', 0x4a4844);

  // ---------- Upper floor ----------
  const beige = 0x9a9682;
  ventana('frente', 0.65, 1.62, 4.75, 5.95, 0, {vidrio: beige, marco: 0x77736a, nx: 2, grosor: 0.05});
  ventana('frente', 1.62, 4.8, 4.75, 5.95, 0, {vidrio: beige, marco: 0x77736a, nx: 5, grosor: 0.05});
  ventana('frente', 4.8, 5.6, 4.75, 5.95, 0, {vidrio: beige, marco: 0x77736a, nx: 2, grosor: 0.05});
  // decorative lattice behind the frames
  function celosia(a, b, nx){
    rejilla(a, b, 4.8, 5.9, nx, 5, (x0, x1, y0, y1, i, j) => {
      if ((i + j) % 2 === 0) pano('frente', x0, x1, y0, y0 + 0.025, -0.02, 'liso', 0x6b675c);
      pano('frente', x0, x0 + 0.018, y0, y1, -0.02, 'liso', 0x6b675c);
    }, {margenX: 0, margenY: 0});
  }
  celosia(0.7, 1.58, 6);
  celosia(4.85, 5.35, 4);
  pano('frente', 5.36, 5.55, 4.8, 5.9, -0.025, 'vidrio', 0x22282b);
  // large banner over the window
  caja(1.65, 4.75, 4.98, 6.08, -0.12, 0, 'liso', 0xb9c2bd);
  const lineas = [
    'ASESORIAS JURIDICAS CIRCUITO DE BOGOTA',
    'DERECHO CIVIL - FAMILIA - LABORAL',
    'TRAMITES ANTE NOTARIAS Y JUZGADOS',
    'MATRICULA INMOBILIARIA - ESCRITURAS',
    'SUCESIONES - PERTENENCIAS - CONTRATOS',
    'CEDULA CATASTRAL - AVALUOS'
  ];
  for (let i = 0; i < 6; i++)
    aviso('frente', 1.68, 4.72, 6.05 - (i + 1) * 0.173, 6.05 - i * 0.173, -0.13, lineas[i], {fondo: 0xb9c2bd, tinta: 0x46504d});
  aviso('frente', 3.7, 4.6, 4.8, 5.06, -0.14, 'SE VENDE', {fondo: 0xe6e6e2, tinta: 0x6a6a68});
  // right window: narrow pane plus two wide ones
  ventana('frente', 6.4, 6.8, 4.72, 5.9, 0, {vidrio: 0x7f9696, marco: alu, grosor: 0.045});
  ventana('frente', 6.8, 9.1, 4.72, 5.9, 0, {vidrio: 0x8ba3a3, marco: alu, grosor: 0.045, nx: 2});
  caja(0.6, 5.65, 4.69, 4.75, -0.08, 0, 'liso', crema);
  caja(6.35, 9.15, 4.66, 4.72, -0.08, 0, 'liso', crema);
  // end pier, downpipe, cables
  caja(9.85, W, 4.69, 6.3, -0.07, 0, 'liso', 0xdad7cf);
  caja(9.72, 9.79, 4.69, 6.25, -0.08, 0, 'metal', 0xcfccc4);
  caja(0.12, 0.19, 4.69, 6.25, -0.08, 0, 'metal', 0x6d6a64);
  caja(0.28, 0.31, 4.69, 6.25, -0.04, 0, 'metal', 0x3a3835);
  caja(0.05, 1.4, 3.42, 3.45, -0.03, 0, 'metal', 0x3a3835);
  caja(9.6, 10.4, 3.4, 3.43, -0.04, 0, 'metal', 0x2c2a28);
  caja(10.28, 10.31, 2.3, 3.43, -0.04, 0, 'metal', 0x2c2a28);

  // ---------- Main tiled gable roof ----------
  caja(0, W, 6.2, 6.32, -0.18, 0, 'liso', sucio);
  tejas(44, 6.33, -0.26, 7.4, 6.4, 0.09);
  tejas(44, 6.33, D + 0.2, 7.4, 6.6, 0.09);
  caja(0, W, 7.36, 7.52, 6.35, 6.65, 'liso', teja2);
  for (const x of [0.01, W - 0.01])
    cuad([x, 6.28, 0], [x, 6.28, D], [x, 7.38, 6.6], [x, 7.38, 6.4], 'liso', crema);
  for (let i = 0; i < 44; i++) {
    const m = (i + 0.5) * W / 44;
    caja(m - 0.06, m + 0.06, 6.3, 6.39, -0.27, -0.15, 'liso', i % 3 ? teja3 : teja);
  }

  // mast and satellite dish at the left end
  caja(0.1, 0.14, 6.25, 7.68, 0.3, 0.34, 'metal', 0x4a4845);
  for (const y of [6.8, 7.1, 7.4]) caja(0.02, 0.32, y, y + 0.025, 0.305, 0.335, 'metal', 0x4a4845);
  caja(0.63, 0.67, 6.25, 6.92, 0.38, 0.42, 'metal', 0x5a5854);
  const cx = 0.65, cy = 6.95, cz = 0.36, r = 0.34;
  const pt = (k) => {
    const t = k * Math.PI / 4, u = Math.cos(t) * r, v = Math.sin(t) * r;
    return [cx + u * 0.85, cy + v * 0.8 + u * 0.35, cz + v * 0.55];
  };
  for (let k = 0; k < 8; k += 2)
    cuad([cx, cy - 0.04, cz + 0.05], pt(k), pt(k + 1), pt(k + 2), 'metal', 0x8b8a87);

  // ---------- Rear ----------
  for (const x of [1.0, 4.3, 7.6])
    ventana('fondo', x, x + 1.9, 4.4, 5.7, D, {vidrio: 0x7c8f90, marco: alu, nx: 2});
  ventana('fondo', 1.0, 3.4, 1.0, 2.4, B, {vidrio: 0x74868a, marco: alu, nx: 3});
  ventana('fondo', 7.0, 9.4, 1.0, 2.4, B, {vidrio: 0x74868a, marco: alu, nx: 3});
  caja(4.7, 5.7, 0, 2.2, B, B + 0.05, 'metal', 0x5d5a55);
}
