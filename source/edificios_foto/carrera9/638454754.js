export const medidas = { ancho: 14.0, fondo: 8.7, alto: 6.65 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc9a59a, ROSA2 = 0xd3b1a5, ROSAOSC = 0xb08d83;
  const LAD = 0x8a5a45, LADOSC = 0x5f4a40, NEGRO = 0x2a292c, TEJA = 0x625f5e;
  const BEIGE = 0x9a9178, VID = 0x3b444a, MARCO = 0x25272a, LAMINA = 0x6b5a50;

  // ---------- MAIN VOLUME ----------
  caja(2.9, 10.9, 0, 5.88, 1.5, 8.6, 'liso', ROSA);
  // projecting upper bay at the right corner
  caja(7.8, 10.9, 2.7, 5.88, 1.1, 1.5, 'liso', ROSA2);

  // ---------- LEFT WING (shop below, room above) ----------
  caja(0, 3.8, 2.65, 5.93, 0.3, 4.3, 'liso', ROSA);
  caja(0, 3.8, 0, 2.65, 0.85, 4.3, 'liso', ROSA);
  caja(0, 0.35, 0, 2.65, 0.3, 0.85, 'liso', ROSA);
  caja(3.4, 3.8, 0, 2.65, 0.3, 0.85, 'liso', ROSA);
  caja(0.35, 3.4, 0, 0.1, 0.3, 0.85, 'concreto', 0x8f8b84);
  // beige surround of the shopfront
  caja(0.25, 3.5, 2.45, 2.9, 0.22, 0.3, 'liso', BEIGE);
  caja(0.25, 0.42, 0, 2.45, 0.22, 0.3, 'liso', BEIGE);
  caja(3.3, 3.5, 0, 2.45, 0.22, 0.3, 'liso', BEIGE);
  // half-raised rolling shutter
  caja(0.35, 3.4, 2.12, 2.65, 0.42, 0.6, 'metal', 0xa39a80);
  for (let k = 0; k < 4; k++) {
    caja(0.42, 3.3, 2.16 + k * 0.08, 2.19 + k * 0.08, 0.39, 0.42, 'metal', 0x7d755f);
  }
  // glazed shopfront and its grille
  ventana('frente', 0.4, 2.55, 0.12, 2.12, 0.85, {vidrio: 0x2c3236, marco: 0x3a3a3a, nx: 3, ny: 1});
  ventana('frente', 2.6, 3.36, 0.12, 2.12, 0.85, {vidrio: 0x2c3236, marco: 0xc9c7c0, nx: 1, ny: 1});
  baranda('frente', 0.42, 3.3, 0.1, 0.5, {alto: 2.02, color: 0x34363a, cada: 0.2});

  // upper window, brick panel and sign, inside a projecting pink frame
  pano('frente', 0.4, 3.4, 3.05, 4.2, 0.28, 'ladrillo', LAD);
  ventana('frente', 0.4, 3.4, 4.24, 5.55, 0.29, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  caja(0.25, 0.4, 2.95, 5.7, 0.14, 0.3, 'liso', ROSA2);
  caja(3.4, 3.55, 2.95, 5.7, 0.14, 0.3, 'liso', ROSA2);
  caja(0.4, 3.4, 5.57, 5.7, 0.14, 0.3, 'liso', ROSA2);
  caja(0.4, 3.4, 2.95, 3.05, 0.14, 0.3, 'liso', ROSA2);
  caja(0.75, 3.05, 3.08, 4.12, 0.22, 0.3, 'liso', 0xb9cfae);
  aviso('frente', 0.75, 3.05, 3.08, 4.12, 0.21, 'Cafetería y Repostería', {fondo: 0xc3d6b8, tinta: 0x2f6b35});

  // ---------- CENTRE: stair windows, window, niche, entrance ----------
  ventana('frente', 4.05, 4.55, 5.08, 5.45, 1.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 4.05, 4.55, 4.35, 4.98, 1.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 4.05, 4.55, 3.78, 4.2, 1.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.0, 7.15, 4.12, 5.45, 1.5, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  caja(4.92, 7.23, 4.02, 4.12, 1.38, 1.5, 'liso', ROSA2);

  // turquoise arched niche
  caja(6.12, 6.62, 2.88, 3.72, 1.42, 1.5, 'liso', 0x5fa79e);
  caja(6.18, 6.56, 3.72, 3.84, 1.42, 1.5, 'liso', 0x5fa79e);
  caja(6.27, 6.47, 3.84, 3.92, 1.42, 1.5, 'liso', 0x5fa79e);
  pano('frente', 6.23, 6.51, 2.94, 3.7, 1.41, 'liso', 0x3d7f7a);

  // slab over the entrance
  caja(5.0, 7.8, 2.7, 2.88, 0.95, 1.5, 'liso', ROSA2);
  // entrance door
  caja(5.45, 6.6, 0, 0.16, 1.15, 1.5, 'concreto', 0x8c8780);
  caja(5.5, 6.55, 0.16, 2.4, 1.44, 1.5, 'liso', 0x33292a);
  pano('frente', 5.6, 6.0, 0.28, 2.3, 1.43, 'liso', 0x45383a);
  pano('frente', 6.05, 6.45, 0.28, 2.3, 1.43, 'liso', 0x45383a);
  caja(6.36, 6.41, 1.1, 1.3, 1.38, 1.44, 'metal', 0xb0a890);

  // ground floor right: brick pier, window, brick plinth
  caja(7.45, 7.95, 0, 2.7, 1.42, 1.5, 'ladrillo', LAD);
  ventana('frente', 8.4, 10.2, 1.0, 2.35, 1.5, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  caja(8.0, 10.9, 0, 0.9, 1.44, 1.5, 'ladrillo', LAD);

  // ---------- UPPER RIGHT BAY ----------
  pano('frente', 8.2, 10.35, 3.08, 4.1, 1.08, 'ladrillo', LAD);
  ventana('frente', 8.2, 10.35, 4.14, 5.45, 1.09, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  caja(8.06, 8.2, 2.96, 5.58, 0.95, 1.1, 'liso', ROSA2);
  caja(10.35, 10.49, 2.96, 5.58, 0.95, 1.1, 'liso', ROSA2);
  caja(8.2, 10.35, 5.47, 5.58, 0.95, 1.1, 'liso', ROSA2);
  caja(8.2, 10.35, 2.96, 3.08, 0.95, 1.1, 'liso', ROSA2);
  caja(8.35, 9.55, 3.62, 4.22, 0.98, 1.1, 'liso', 0xd8c832);
  aviso('frente', 8.35, 9.55, 3.62, 4.22, 0.97, 'SE VENDE', {fondo: 0xe0d030, tinta: 0x2a2a20});

  // ---------- RIGHT SIDE, UPPER FLOOR ----------
  ventana('der', 5.3, 7.9, 3.95, 5.3, 10.9, {vidrio: VID, marco: MARCO, nx: 6, ny: 1});
  caja(10.9, 10.98, 4.0, 4.65, 6.1, 7.5, 'liso', 0xd8c832);
  aviso('der', 6.1, 7.5, 4.0, 4.65, 10.99, 'SE VENDE', {fondo: 0xe0d030, tinta: 0x2a2a20});
  caja(10.9, 10.97, 4.75, 5.15, 5.45, 5.75, 'liso', 0xd5d5d0);
  // downpipes
  caja(10.9, 11.0, 3.2, 5.88, 2.75, 2.85, 'metal', NEGRO);
  caja(10.9, 11.0, 3.2, 5.88, 8.35, 8.45, 'metal', NEGRO);
  caja(3.8, 3.89, 0, 5.88, 1.38, 1.47, 'metal', NEGRO);

  // ---------- RIGHT ANNEX (low, corrugated lean-to roof) ----------
  caja(10.9, 13.5, 0, 2.7, 2.45, 8.6, 'ladrillo', LADOSC);
  // pink ledge around it
  caja(10.9, 13.68, 1.98, 2.16, 2.32, 8.6, 'liso', ROSAOSC);
  // dark panel band above the ledge
  pano('frente', 10.95, 13.5, 2.16, 2.7, 2.43, 'liso', 0x3a3532);
  pano('der', 2.45, 8.6, 2.16, 2.7, 13.52, 'liso', 0x3a3532);
  for (let i = 0; i <= 7; i++) {
    const z = 2.47 + i * 0.86;
    caja(13.5, 13.57, 2.16, 2.7, z, z + 0.07, 'liso', 0x24211f);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 10.95 + i * 0.82;
    caja(x, x + 0.07, 2.16, 2.7, 2.39, 2.45, 'liso', 0x24211f);
  }
  // windows below the ledge
  ventana('frente', 11.4, 13.0, 0.95, 1.9, 2.45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  rejilla(2.8, 8.3, 0.95, 1.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 13.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  // gable infill under the sloping roof
  cuad([10.9, 2.7, 2.45], [13.5, 2.7, 2.45], [13.5, 2.8, 2.45], [10.9, 3.25, 2.45], 'liso', 0x3a3532);
  cuad([10.9, 2.7, 8.6], [13.5, 2.7, 8.6], [13.5, 2.8, 8.6], [10.9, 3.25, 8.6], 'liso', ROSAOSC);
  cuad([13.5, 2.7, 2.45], [13.5, 2.7, 8.6], [13.5, 2.8, 8.6], [13.5, 2.8, 2.45], 'liso', 0x3a3532);
  // corrugated sheet and ribs
  cuad([10.9, 3.25, 2.3], [13.78, 2.75, 2.3], [13.78, 2.75, 8.68], [10.9, 3.25, 8.68], 'metal', LAMINA);
  for (let i = 0; i < 21; i++) {
    const z = 2.32 + i * 0.3;
    cuad([10.9, 3.275, z], [13.78, 2.775, z], [13.78, 2.775, z + 0.13], [10.9, 3.275, z + 0.13],
      'metal', i % 4 === 1 ? 0x85604c : 0x7d706a);
  }
  // sheet edges
  cuad([10.9, 3.19, 2.3], [13.78, 2.69, 2.3], [13.78, 2.78, 2.3], [10.9, 3.28, 2.3], 'metal', NEGRO);
  cuad([13.78, 2.69, 2.3], [13.78, 2.69, 8.68], [13.78, 2.78, 8.68], [13.78, 2.78, 2.3], 'metal', NEGRO);

  // ---------- BACK AND LEFT SIDES (inferred) ----------
  rejilla(3.3, 10.6, 4.1, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 4.0, 5.6, 1.0, 2.2, 8.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});
  caja(7.2, 8.15, 0, 2.2, 8.6, 8.65, 'liso', 0x4a3c38);
  ventana('izq', 5.6, 7.0, 4.1, 5.2, 2.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.04});

  // ---------- ROOFS: dark eaves and low tiled hips ----------
  caja(2.9, 11.15, 5.86, 6.02, 0.7, 8.7, 'liso', NEGRO);
  caja(0, 4.15, 5.92, 6.08, -0.15, 4.35, 'liso', NEGRO);

  const cadera = (x0, x1, z0, z1, y0, a0, a1, b0, b1, y1) => {
    cuad([x0, y0, z0], [x1, y0, z0], [a1, y1, b0], [a0, y1, b0], 'concreto', TEJA);
    cuad([x1, y0, z1], [x0, y0, z1], [a0, y1, b1], [a1, y1, b1], 'concreto', TEJA);
    cuad([x0, y0, z1], [x0, y0, z0], [a0, y1, b0], [a0, y1, b1], 'concreto', 0x585554);
    cuad([x1, y0, z0], [x1, y0, z1], [a1, y1, b1], [a1, y1, b0], 'concreto', 0x6b6765);
    techo(a0, a1, b0, b1, y1, 'concreto', 0x4d4a49);
  };
  cadera(2.95, 11.1, 0.75, 8.65, 6.02, 6.0, 8.0, 4.6, 4.8, 6.62);
  cadera(0.03, 4.1, -0.1, 4.3, 6.08, 1.9, 2.2, 2.0, 2.2, 6.42);
}
