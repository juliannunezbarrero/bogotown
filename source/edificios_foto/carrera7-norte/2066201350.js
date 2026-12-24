export const medidas = { ancho: 22.9, fondo: 13.9, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f543d, LAD2 = 0x7d4735, CREMA = 0xcdb993, CREMA2 = 0xb9a681;
  const LOSA = 0xd2c8b2, VID = 0x34424a, MARCO = 0x3a3734, BLANCO = 0xd8d4c8;
  const PB = 2.7, HP = 2.6, N = 5, Y0 = 2.95, H = PB + HP * N + 0.25;
  const TOP = H + 0.65;

  // Upper volumes: [x0, x1, z0, z1]
  const vols = [
    [5.0, 17.6, 0.08, 13.65],
    [0.12, 5.0, 2.1, 7.1],
    [1.22, 5.0, 7.1, 12.55],
    [17.6, 22.1, 2.05, 12.35],
    [22.1, 22.45, 2.05, 7.0]
  ];
  vols.forEach((v, i) => {
    const [x0, x1, z0, z1] = v;
    caja(x0, x1, Y0, H, z0, z1, 'ladrillo', LAD);
    // cream slab over the open ground floor
    caja(x0, x1, PB - 0.15, Y0, z0, z1, 'concreto', LOSA);
    cuad([x0, PB - 0.15, z0], [x1, PB - 0.15, z0], [x1, PB - 0.15, z1], [x0, PB - 0.15, z1], 'liso', CREMA2);
    techo(x0, x1, z0, z1, H + 0.01, 'concreto', 0x77736b);
  });

  // Parapets with concrete coping, following the outline
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, TOP - 0.1, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, TOP - 0.1, TOP, z0, z1, 'concreto', LOSA);
  };
  const g = 0.18;
  par(5.0, 17.6, 0.08, 0.08 + g);
  par(5.0, 17.6, 13.65 - g, 13.65);
  par(5.0, 5.0 + g, 0.08 + g, 2.1);
  par(17.6 - g, 17.6, 0.08 + g, 2.05);
  par(5.0, 5.0 + g, 12.55, 13.65 - g);
  par(17.6 - g, 17.6, 12.35, 13.65 - g);
  par(0.12, 5.0, 2.1, 2.1 + g);
  par(0.12, 0.12 + g, 2.1 + g, 7.1 - g);
  par(0.12, 1.22 + g, 7.1 - g, 7.1);
  par(1.22, 1.22 + g, 7.1, 12.55 - g);
  par(1.22, 5.0, 12.55 - g, 12.55);
  par(17.6, 22.45, 2.05, 2.05 + g);
  par(22.45 - g, 22.45, 2.05 + g, 7.0 - g);
  par(22.1 - g, 22.45, 7.0 - g, 7.0);
  par(22.1 - g, 22.1, 7.0, 12.35 - g);
  par(17.6, 22.1, 12.35 - g, 12.35);

  // Stair / lift housing and water tank room
  caja(9.2, 13.6, H, 18.5, 6.0, 10.2, 'ladrillo', LAD2);
  caja(9.1, 13.7, 18.5, 18.7, 5.9, 10.3, 'concreto', LOSA);
  pano('frente', 12.2, 13.1, H + 0.05, H + 2.05, 5.98, 'metal', 0x5b5d5c);
  ventana('frente', 9.8, 11.2, H + 1.0, H + 1.7, 6.0, {vidrio: VID, marco: MARCO});

  // Recessed ground floor
  caja(5.6, 17.0, 0, PB - 0.1, 2.0, 13.4, 'liso', CREMA);
  caja(1.7, 5.6, 0, PB - 0.1, 3.6, 12.2, 'liso', CREMA);
  caja(17.0, 21.7, 0, PB - 0.1, 3.6, 12.0, 'liso', CREMA);

  // Pilotis
  const col = (x, z) => caja(x, x + 0.4, 0, PB - 0.1, z, z + 0.4, 'concreto', CREMA);
  [5.0, 8.05, 11.1, 14.15, 17.2].forEach(x => { col(x, 0.08); col(x, 13.25); });
  [[0.12, 2.1], [2.6, 2.1], [0.12, 6.7], [1.22, 12.15], [19.7, 2.05], [22.05, 2.05],
   [22.05, 6.6], [21.7, 11.95], [4.6, 2.1], [17.6, 2.05]].forEach(c => col(c[0], c[1]));

  // Ground floor openings: entrance, windows and garage doors
  ventana('frente', 11.7, 13.9, 0.05, 2.35, 2.0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(11.4, 14.2, 2.38, 2.5, 1.2, 2.0, 'concreto', LOSA);
  ventana('frente', 14.8, 16.7, 0.8, 2.2, 2.0, {vidrio: VID, marco: BLANCO, nx: 2});
  [5.9, 8.75].forEach(x => {
    pano('frente', x, x + 2.5, 0.05, 2.3, 1.98, 'metal', 0x6a5b4a);
    for (let k = 1; k < 5; k++) pano('frente', x, x + 2.5, k * 0.45, k * 0.45 + 0.03, 1.96, 'liso', 0x40372f);
  });
  ventana('frente', 2.2, 4.8, 0.9, 2.2, 3.6, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 18.2, 21.0, 0.9, 2.2, 3.6, {vidrio: VID, marco: BLANCO, nx: 3});
  rejilla(6.0, 16.8, 0.9, 2.2, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 13.4, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.45, margenY: 0});

  // Small plate on the brick just above the slab
  pano('frente', 2.2, 3.1, 3.4, 3.72, 2.07, 'liso', 0xd9cfae);
  pano('frente', 2.3, 3.0, 3.53, 3.59, 2.05, 'liso', 0x4a4338);

  // Cream rendered front of the set-back right wing, brick strip at its edge
  pano('frente', 17.6, 21.7, Y0, H, 2.03, 'liso', CREMA);

  for (let f = 0; f < N; f++) {
    const y = Y0 + f * HP, s = y + 0.85, t = y + 2.25;
    // Main facade: broad blank brick, windows grouped at the right end
    ventana('frente', 13.0, 16.9, y + 0.6, t, 0.08, {vidrio: VID, marco: MARCO, nx: 4, saliente: 0.05});
    caja(12.9, 17.0, y + 0.48, y + 0.6, 0.01, 0.12, 'concreto', LOSA);
    // Right wing
    ventana('frente', 18.2, 21.1, s, t, 2.03, {vidrio: VID, marco: BLANCO, nx: 3});
    caja(18.1, 21.2, s - 0.1, s, 1.95, 2.06, 'concreto', LOSA);
    if (f > 0) caja(17.6, 21.7, y - 0.12, y, 1.98, 2.06, 'concreto', CREMA2);

    // Right side
    ventana('der', 3.0, 5.8, s, t, 22.45, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('der', 7.7, 8.7, y + 1.3, t, 22.1, {vidrio: VID, marco: BLANCO});
    ventana('der', 9.6, 11.6, s, t, 22.1, {vidrio: VID, marco: BLANCO, nx: 2});
    // Left side
    ventana('izq', 3.6, 5.6, s, t, 0.12, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 8.0, 8.9, y + 1.3, t, 1.22, {vidrio: VID, marco: MARCO});
    ventana('izq', 9.8, 11.7, s, t, 1.22, {vidrio: VID, marco: MARCO, nx: 2});

    // Back
    ventana('fondo', 5.7, 8.3, s, t, 13.65, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', 9.2, 10.1, y + 1.3, t, 13.65, {vidrio: VID, marco: BLANCO});
    ventana('fondo', 12.5, 13.4, y + 1.3, t, 13.65, {vidrio: VID, marco: BLANCO});
    ventana('fondo', 14.3, 16.9, s, t, 13.65, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', 2.0, 4.3, s, t, 12.55, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 18.5, 21.2, s, t, 12.35, {vidrio: VID, marco: BLANCO, nx: 3});
  }
}
