export const medidas = { ancho: 21.2, fondo: 24.7, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e4, AZ = 0x26336b, AZ2 = 0x35447f, NE = 0x17181b, GR = 0xb9b8b2,
        TEJA = 0xa9654a, TEJA2 = 0x8a4c38, ROJO = 0x8a2529, VID = 0x5f7480, VOSC = 0x27323a, MET = 0x8f918f;

  // tiled gable, ridge parallel to the street
  function tejado(x0, x1, z0, z1, y0, y1, muro) {
    const zm = (z0 + z1) / 2, ym = (y0 + y1) / 2;
    inclinado(x0, x1, y0, z0, y1, zm, 'ladrillo', TEJA);
    inclinado(x0, x1, y1, zm, y0, z1, 'ladrillo', TEJA);
    for (const x of [x0 + 0.12, x1 - 0.12]) {
      cuad([x, y0, z0], [x, y0, zm], [x, y1, zm], [x, ym, (z0 + zm) / 2], 'liso', muro);
      cuad([x, y0, z1], [x, y0, zm], [x, y1, zm], [x, ym, (z1 + zm) / 2], 'liso', muro);
    }
    caja(x0, x1, y1 - 0.08, y1 + 0.07, zm - 0.12, zm + 0.12, 'ladrillo', TEJA2);
    // tile ribs on the street slope
    const n = Math.floor((x1 - x0) / 0.3);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.08) * i / n;
      inclinado(x, x + 0.08, y0 + 0.04, z0, y1 + 0.04, zm, 'ladrillo', TEJA2);
    }
  }

  // ===== TROYA: main volumes =====
  caja(0.1, 5.2, 0, 6.2, 5.75, 16.5, 'liso', BL);        // left wing
  caja(5.2, 6.65, 0, 5.75, 5.75, 9, 'liso', BL);         // entrance strip
  caja(4.8, 10.6, 5.7, 7.2, 6.0, 9, 'liso', BL);         // upper storey, set back
  caja(6.65, 10.6, 0, 7.15, 5.1, 9, 'liso', BL);         // right bay body
  caja(4.8, 10.6, 0, 7.0, 9, 17, 'liso', BL);            // rear body
  caja(0.1, 12.8, 0, 5.4, 16.5, 24.35, 'liso', BL);      // back wing
  caja(0.1, 12.8, 5.4, 5.6, 16.5, 24.35, 'concreto', GR);

  // --- left wing: lower wall, ledge, blue frame ---
  caja(0.1, 5.2, 0, 2.4, 5.62, 5.75, 'liso', BL);
  caja(0.1, 5.2, 2.4, 3.05, 5.56, 5.75, 'liso', AZ);
  inclinado(0.1, 5.2, 3.05, 5.56, 3.2, 5.76, 'liso', AZ2);
  caja(0.1, 0.55, 3.05, 6.3, 5.6, 5.75, 'liso', AZ);
  caja(0.1, 5.2, 5.55, 6.35, 5.56, 5.95, 'liso', AZ);
  caja(4.8, 5.2, 3.05, 5.55, 5.62, 5.75, 'liso', BL);
  caja(0.1, 0.3, 6.2, 6.35, 5.95, 8, 'liso', AZ);
  pano('izq', 5.62, 9, 5.55, 6.35, 0.09, 'liso', AZ);
  pano('izq', 5.62, 9, 2.4, 3.05, 0.09, 'liso', AZ);
  ventana('frente', 0.55, 3.3, 3.2, 5.55, 5.72, {vidrio: VID, marco: NE, grosor: 0.08});
  ventana('frente', 3.42, 4.8, 3.2, 5.55, 5.72, {vidrio: VID, marco: NE, grosor: 0.08});
  caja(3.28, 3.44, 3.15, 5.6, 5.6, 5.75, 'metal', NE);
  // service door and meter box
  caja(0.45, 1.85, 0, 2.3, 5.57, 5.63, 'metal', NE);
  caja(3.7, 4.35, 0.75, 1.45, 5.58, 5.63, 'metal', 0xcfd0cd);
  caja(3.76, 4.29, 0.81, 1.39, 5.56, 5.59, 'metal', 0xdcdcd8);
  caja(4.08, 4.18, 1.1, 1.22, 5.55, 5.57, 'metal', 0x444444);
  // tiled roof behind the blue parapet
  tejado(0.1, 4.85, 6.4, 16.4, 6.2, 7.3, BL);

  // --- entrance strip ---
  pano('frente', 5.28, 6.6, 0, 2.4, 5.73, 'metal', 0x0d0e10);
  for (let i = 0; i < 18; i++) caja(5.28, 6.6, 0.05 + i * 0.13, 0.1 + i * 0.13, 5.68, 5.74, 'metal', 0x2c2d31);
  for (const x of [5.25, 6.3, 6.56]) caja(x, x + 0.06, 0, 2.4, 5.64, 5.75, 'metal', NE);
  aviso('frente', 5.6, 6.2, 1.9, 2.1, 5.64, 'ABIERTO', {fondo: NE, tinta: 0xf0f0f0});
  caja(5.62, 6.18, 1.88, 2.12, 5.65, 5.74, 'metal', NE);
  caja(5.2, 6.65, 2.4, 2.95, 5.0, 5.75, 'liso', AZ);
  inclinado(5.2, 6.65, 2.95, 5.0, 3.15, 5.74, 'liso', 0x8d97b5);
  aviso('frente', 5.75, 6.1, 2.6, 2.75, 4.97, '121', {fondo: 0x1c2a3a, tinta: 0xd8d8b0});
  // roller shutter
  pano('frente', 5.4, 6.5, 3.2, 5.25, 5.73, 'metal', 0x6d6e6e);
  for (let i = 0; i < 19; i++) caja(5.4, 6.5, 3.22 + i * 0.107, 3.29 + i * 0.107, 5.68, 5.74, 'metal', 0xa7a7a4);
  caja(5.2, 5.4, 3.1, 5.35, 5.6, 5.75, 'liso', BL);
  caja(6.5, 6.65, 3.1, 5.35, 5.6, 5.75, 'liso', BL);
  caja(5.2, 6.65, 5.25, 5.4, 5.6, 5.75, 'liso', BL);
  caja(5.1, 6.7, 5.4, 5.75, 5.52, 6.05, 'liso', AZ);

  // --- upper louvred window ---
  ventana('frente', 4.95, 6.55, 6.0, 7.05, 5.98, {vidrio: VOSC, marco: NE, nx: 2});
  for (let i = 0; i < 9; i++) caja(4.95, 6.55, 6.06 + i * 0.11, 6.09 + i * 0.11, 5.87, 5.91, 'metal', NE);
  for (let i = 0; i < 6; i++) caja(4.95 + i * 0.314, 4.98 + i * 0.314, 6.0, 7.05, 5.86, 6.0, 'metal', NE);

  // --- right bay: base, band, shop window ---
  caja(6.65, 10.6, 2.45, 3.2, 5.0, 5.1, 'liso', AZ);
  pano('der', 5.0, 6.4, 2.45, 3.2, 10.62, 'liso', AZ);
  caja(6.65, 10.6, 3.2, 3.3, 4.85, 5.1, 'metal', NE);
  caja(6.65, 6.8, 3.2, 5.35, 4.85, 5.1, 'metal', NE);
  caja(9.05, 9.2, 3.2, 5.35, 4.85, 5.1, 'metal', NE);
  caja(10.35, 10.6, 3.2, 5.35, 4.85, 5.1, 'metal', NE);
  ventana('frente', 6.8, 9.05, 3.3, 5.3, 5.0, {vidrio: VID, marco: NE});
  ventana('frente', 9.2, 10.35, 3.3, 5.3, 5.0, {vidrio: VID, marco: NE});
  caja(10.5, 10.64, 0, 3.2, 5.02, 5.15, 'metal', NE);    // downpipe
  // curved black awning
  const N = 7, perf = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N * Math.PI / 2;
    perf.push([5.25 + 1.0 * Math.sin(t), 5.12 - 0.62 * Math.cos(t)]);
  }
  for (let i = 0; i < N; i++) {
    const a = perf[i], b = perf[i + 1];
    inclinado(6.6, 10.62, a[0], a[1], b[0], b[1], 'metal', 0x1d1e22);
    for (const x of [6.6, 10.62]) cuad([x, 5.25, 5.12], [x, a[0], a[1]], [x, b[0], b[1]], [x, (b[0] + 5.25) / 2, 5.12], 'metal', NE);
    for (let k = 0; k <= 5; k++) {
      const x = 6.6 + k * 0.794;
      inclinado(x, x + 0.05, a[0] + 0.02, a[1] - 0.02, b[0] + 0.02, b[1] - 0.02, 'metal', 0x3a3b40);
    }
  }
  caja(6.6, 10.62, 5.2, 5.3, 4.5, 5.12, 'metal', NE);

  // --- TROYA sign and blue crown ---
  caja(6.75, 10.2, 6.3, 7.1, 5.0, 5.1, 'liso', AZ);
  aviso('frente', 6.8, 10.15, 6.33, 7.07, 4.97, 'TROYA', {fondo: AZ, tinta: 0xf1efe6});
  caja(4.7, 10.65, 7.15, 7.8, 4.75, 5.1, 'liso', AZ);
  caja(4.7, 10.65, 7.15, 7.75, 5.1, 9, 'liso', AZ);
  techo(4.75, 10.6, 5.1, 8.9, 7.77, 'concreto', 0x85868a);
  caja(4.7, 10.65, 7.76, 7.83, 4.72, 5.2, 'metal', AZ2);

  // ===== RESTAURANT (middle right, recessed) =====
  caja(10.6, 16.8, 0, 2.45, 7.4, 19.9, 'liso', BL);
  caja(10.6, 16.8, 2.45, 4.6, 6.3, 19.9, 'liso', BL);
  caja(10.6, 16.8, 2.35, 2.6, 6.15, 7.5, 'liso', 0xd9d9d5);
  caja(10.6, 16.8, 4.55, 4.7, 5.95, 8.2, 'concreto', 0xc9c8c2);
  caja(10.6, 16.8, 4.7, 5.35, 5.95, 6.15, 'concreto', 0xd3d2cc); // terrace parapet
  caja(10.6, 16.8, 5.35, 5.42, 5.9, 6.2, 'concreto', 0x9a9992);
  caja(16.62, 16.8, 4.7, 5.35, 6.15, 8.2, 'concreto', 0xd3d2cc);
  // upper storey
  caja(10.6, 16.5, 4.6, 7.0, 8.2, 17, 'liso', BL);
  ventana('frente', 14.4, 16.1, 5.55, 6.75, 8.2, {vidrio: VOSC, marco: ROJO, nx: 3, ny: 2});
  ventana('frente', 11.9, 13.0, 5.55, 6.75, 8.2, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 2});
  ventana('der', 9.2, 10.8, 5.5, 6.7, 16.5, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 2});
  ventana('der', 13, 14.6, 5.5, 6.7, 16.5, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 2});
  // long tiled roof covering Troya's rear and the restaurant
  tejado(4.7, 16.8, 7.6, 17.6, 6.98, 8.6, BL);
  caja(10.6, 16.8, 6.86, 7.0, 7.58, 8.25, 'liso', 0x6b4030);
  for (let i = 0; i < 20; i++) caja(10.65 + i * 0.31, 10.83 + i * 0.31, 6.96, 7.08, 7.52, 7.75, 'ladrillo', TEJA);
  caja(4.7, 16.8, 6.86, 7.0, 16.9, 17.6, 'liso', 0x6b4030);

  // ground floor: barred window and garage gate
  ventana('frente', 11.0, 13.0, 1.5, 2.3, 7.4, {vidrio: VOSC, marco: NE});
  for (let i = 0; i < 13; i++) caja(11.05 + i * 0.155, 11.08 + i * 0.155, 1.5, 2.3, 7.28, 7.42, 'metal', NE);
  caja(13.3, 16.5, 0, 2.3, 7.33, 7.42, 'metal', 0xd6d6d2);
  for (const x of [14.36, 15.43]) caja(x, x + 0.03, 0, 2.3, 7.31, 7.34, 'metal', 0x8b8b88);
  caja(16.5, 16.65, 0, 2.4, 7.25, 7.42, 'metal', NE);
  caja(13.15, 13.3, 0, 2.4, 7.28, 7.42, 'metal', 0x55565a);

  // projecting glass display case with vertical TROYA sign
  caja(11.0, 13.0, 2.4, 2.52, 5.55, 6.3, 'metal', 0xc6c7c4);
  caja(11.0, 13.0, 4.45, 4.57, 5.55, 6.3, 'metal', 0xc6c7c4);
  caja(11.06, 12.94, 2.52, 4.45, 5.62, 6.3, 'vidrio', 0x7f9295);
  for (const x of [11.0, 12.94]) caja(x, x + 0.06, 2.45, 4.5, 5.55, 5.62, 'metal', 0x9a9c9a);
  caja(11.6, 12.4, 2.62, 4.4, 5.56, 5.63, 'liso', 0x24403f);
  const L = 'TROYA';
  for (let i = 0; i < 5; i++) aviso('frente', 11.72, 12.28, 4.02 - i * 0.34, 4.35 - i * 0.34, 5.53, L[i], {fondo: 0x24403f, tinta: 0xe2e4dc});

  // red restaurant window
  ventana('frente', 13.2, 16.45, 2.75, 4.45, 6.3, {vidrio: VOSC, marco: ROJO, grosor: 0.1, nx: 6, ny: 4});
  caja(13.95, 15.7, 3.58, 3.92, 6.2, 6.3, 'liso', 0x2d3331);
  aviso('frente', 13.97, 15.68, 3.6, 3.9, 6.17, 'CANTARES', {fondo: 0x2d3331, tinta: 0xe0d9bd});
  caja(13.95, 15.7, 3.13, 3.37, 6.2, 6.3, 'liso', 0x2d3331);
  aviso('frente', 13.97, 15.68, 3.15, 3.35, 6.17, 'BAR RESTAURANTE', {fondo: 0x2d3331, tinta: 0xe0d9bd});

  // black kitchen exhaust duct
  caja(11.55, 11.67, 4.5, 5.6, 5.8, 5.92, 'metal', NE);
  caja(10.7, 11.7, 5.4, 6.2, 6.4, 7.2, 'metal', 0x202125);
  caja(11.0, 11.4, 4.7, 5.4, 6.6, 7.0, 'metal', NE);
  caja(11.7, 12.3, 5.5, 6.0, 6.5, 7.1, 'metal', 0x2b2c30);
  caja(11.65, 12.25, 5.9, 7.75, 6.5, 7.1, 'metal', 0x34363a);
  for (const y of [6.3, 6.9, 7.45]) caja(11.61, 12.29, y, y + 0.05, 6.46, 7.14, 'metal', 0x55575b);
  caja(11.35, 12.25, 7.75, 8.2, 6.5, 7.1, 'metal', 0x34363a);
  caja(12.35, 12.95, 4.7, 5.7, 6.5, 7.1, 'metal', 0x4a4b4d);

  // ===== SINGLE-STOREY WHITE VOLUME projecting to the street =====
  caja(18.4, 21.0, 0, 3.9, 0.35, 2.6, 'liso', BL);
  caja(16.9, 21.0, 0, 3.9, 2.6, 19.9, 'liso', BL);
  caja(16.86, 21.05, 3.85, 4.6, 0.25, 7.5, 'concreto', 0xd0cfc9);
  techo(16.95, 20.95, 0.4, 7.4, 4.62, 'concreto', 0x8e8d88);
  caja(16.9, 21.0, 3.9, 4.1, 7.5, 19.9, 'concreto', GR);
  // corrugated metal roof on top
  inclinado(16.9, 21.0, 4.6, 2.8, 5.1, 7.4, 'metal', MET);
  pano('fondo', 16.9, 21.0, 4.1, 5.1, 7.4, 'liso', BL);
  for (const x of [16.9, 21.0]) cuad([x, 4.6, 2.8], [x, 4.6, 7.4], [x, 5.1, 7.4], [x, 4.85, 5.1], 'liso', BL);
  for (let i = 0; i < 14; i++) inclinado(16.95 + i * 0.3, 17.03 + i * 0.3, 4.63, 2.8, 5.13, 7.4, 'metal', 0x6f7271);
  // porch: steps, column, low wall, door
  for (let i = 0; i < 6; i++) caja(17.1, 18.4, 0, 0.2 * (i + 1), 0.35 + i * 0.27, 2.6, 'ladrillo', 0x8d5a48);
  caja(16.9, 17.1, 0, 3.9, 0.35, 0.6, 'liso', BL);
  caja(16.9, 17.1, 0, 1.7, 0.6, 2.6, 'liso', BL);
  caja(17.3, 18.2, 1.2, 3.4, 2.53, 2.62, 'metal', 0x3a2522);
  ventana('frente', 17.42, 18.08, 2.3, 3.25, 2.53, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 2});
  // front window and rental sign
  ventana('frente', 18.8, 20.7, 1.5, 3.6, 0.35, {vidrio: VOSC, marco: ROJO, grosor: 0.1, nx: 3, ny: 3});
  caja(18.9, 20.6, 2.45, 3.45, 0.25, 0.35, 'liso', 0x9c2427);
  aviso('frente', 18.92, 20.58, 2.97, 3.43, 0.23, 'ARRIENDO', {fondo: 0x9c2427, tinta: 0xffffff});
  aviso('frente', 18.92, 20.58, 2.47, 2.95, 0.23, '745 1167', {fondo: 0x9c2427, tinta: 0xffffff});
  pano('frente', 18.4, 21.0, 0, 0.35, 0.33, 'concreto', 0xa7a29a);
  // side facing the restaurant forecourt
  ventana('izq', 5.0, 5.8, 2.3, 3.7, 16.9, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 3});
  ventana('izq', 4.1, 4.6, 0.9, 1.7, 16.9, {vidrio: VOSC, marco: ROJO, nx: 2, ny: 2, saliente: 0.04});

  // ===== Rear facades (inferred) =====
  rejilla(0.6, 12.3, 0, 5.4, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 1) caja(a0 + 0.8, a1 - 0.8, 0, 2.2, 24.33, 24.4, 'metal', 0x55565a);
    else ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.95, y0 + 2.2, 24.35, {vidrio: VOSC, marco: 0xd8d8d4, nx: 2});
  }, {margenX: 0, margenY: 0});
  rejilla(13.2, 20.7, 0, 3.6, 3, 1, (a0, a1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, 1.0, 2.3, 19.9, {vidrio: VOSC, marco: 0xd8d8d4, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 13.6, 15.4, 5.3, 6.5, 17, {vidrio: VOSC, marco: ROJO, nx: 3, ny: 2});
  // rear parapets
  caja(0.1, 12.8, 5.6, 5.85, 24.15, 24.35, 'liso', BL);
  caja(0.1, 0.3, 5.6, 5.85, 17.6, 24.15, 'liso', BL);
  caja(12.6, 12.8, 5.6, 5.85, 17.6, 24.15, 'liso', BL);
}
