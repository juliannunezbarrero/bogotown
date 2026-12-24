export const medidas = { ancho: 8.6, fondo: 28.3, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa98260, BR2 = 0x94694a, GL = 0x3b4246, GL2 = 0x4b5254, FR = 0x2b2826;
  const WH = 0xe6e8ea, BL = 0x4a88cb, INK = 0x2b5ca6, GR = 0x8b8a85, DK = 0x26282a;
  const TOP = 9.2, ROOF = 8.7, W0 = 4.15, W1 = 8.55;

  // ---- Massing: projecting left half, set-back right half, lower rear wing
  caja(0, 3.9, 0, ROOF, 0.15, 3.05, 'ladrillo', BR);
  caja(0, 8.6, 0, ROOF, 3.05, 18, 'ladrillo', BR);
  caja(0, 8.6, 0, 6.2, 18, 28.1, 'ladrillo', BR2);
  techo(0.15, 3.85, 0.2, 3.05, ROOF + 0.02, 'concreto', GR);
  techo(0.15, 8.45, 3.05, 17.85, ROOF + 0.02, 'concreto', GR);
  techo(0.15, 8.45, 18, 27.95, 6.22, 'concreto', GR);

  // ---- Brick frame: piers and top band, in front of the glazing
  caja(0, 0.38, 0, W1, 0, 0.15, 'ladrillo', BR);
  caja(7.85, 8.6, 0, W1, 2.9, 3.05, 'ladrillo', BR);
  caja(0, 4.0, W1, TOP, 0, 0.15, 'ladrillo', BR);
  caja(3.9, 4.0, W1, TOP, 0.15, 3.05, 'ladrillo', BR);
  caja(4.0, 8.6, W1, TOP, 2.9, 3.05, 'ladrillo', BR);
  // coping
  caja(0, 4.05, TOP, TOP + 0.07, -0.05, 0.2, 'concreto', 0x8a7059);
  caja(3.8, 4.05, TOP, TOP + 0.07, 0.2, 2.85, 'concreto', 0x8a7059);
  caja(3.8, 8.6, TOP, TOP + 0.07, 2.85, 3.1, 'concreto', 0x8a7059);
  // side and rear parapets
  caja(0, 0.15, ROOF, TOP, 0.15, 18, 'ladrillo', BR);
  caja(8.45, 8.6, ROOF, TOP, 3.05, 18, 'ladrillo', BR);
  caja(0.15, 8.45, ROOF, TOP, 17.85, 18, 'ladrillo', BR);
  caja(0, 0.15, 6.2, 6.7, 18, 28.1, 'ladrillo', BR2);
  caja(8.45, 8.6, 6.2, 6.7, 18, 28.1, 'ladrillo', BR2);
  caja(0.15, 8.45, 6.2, 6.7, 27.95, 28.1, 'ladrillo', BR2);

  // ---- Two-storey dark curtain wall
  const rows = [W0, 5.65, 7.0, W1];
  const curtain = (cara, xs, p) => {
    for (let i = 0; i < xs.length - 1; i++)
      for (let j = 0; j < 3; j++)
        ventana(cara, xs[i], xs[i + 1], rows[j], rows[j + 1], p,
          {vidrio: j === 1 ? GL2 : GL, marco: FR, grosor: 0.05, saliente: 0.05});
  };
  curtain('frente', [0.38, 1.65, 2.8, 3.9], 0.15);
  curtain('der', [0.15, 1.15, 2.1, 3.05], 3.9);
  curtain('frente', [3.98, 4.85, 5.35, 6.4, 6.95, 7.85], 3.05);
  // corner post and floor line
  caja(3.86, 3.98, W0, W1, 0.07, 0.19, 'metal', FR);
  caja(0.38, 3.9, 5.6, 5.7, 0.06, 0.15, 'metal', FR);
  caja(3.98, 7.85, 5.6, 5.7, 2.96, 3.05, 'metal', FR);
  caja(3.9, 3.99, 5.6, 5.7, 0.19, 2.96, 'metal', FR);

  // ---- Sign fascia: white around the projecting half, blue on the right
  const S0 = 3.0, S1 = 4.15;
  caja(0.3, 4.15, S0, S1, -0.2, 0.15, 'liso', WH);
  caja(3.9, 4.15, S0, S1, 0.15, 2.75, 'liso', WH);
  caja(3.9, 8.55, S0, S1, 2.75, 3.05, 'liso', BL);
  aviso('frente', 1.25, 3.95, 3.15, 3.95, -0.215, 'CEMDI', {fondo: WH, tinta: INK});
  aviso('der', 0.75, 2.6, 3.15, 3.95, 4.165, 'CEMDI', {fondo: WH, tinta: INK});
  aviso('frente', 5.5, 8.4, 3.58, 3.95, 2.735, 'CENTRO DE EXCELENCIA PARA', {fondo: BL, tinta: 0xf2f6fa});
  aviso('frente', 5.5, 8.4, 3.2, 3.57, 2.735, 'EL MANEJO DE LA DIABETES', {fondo: BL, tinta: 0xf2f6fa});
  // logo: little blue figure with raised arms
  const zl = -0.215;
  cuad([0.78, 3.75, zl], [0.9, 3.63, zl], [1.02, 3.75, zl], [0.9, 3.98, zl], 'liso', INK);
  cuad([0.72, 3.6, zl], [1.02, 3.6, zl], [0.98, 3.22, zl], [0.8, 3.22, zl], 'liso', INK);
  cuad([0.5, 3.78, zl], [0.57, 3.84, zl], [0.8, 3.58, zl], [0.74, 3.48, zl], 'liso', INK);
  cuad([1.0, 3.58, zl], [1.18, 3.5, zl], [1.18, 3.4, zl], [0.98, 3.46, zl], 'liso', INK);

  // ---- Ground floor, left half: poster window, dark entrance, light door
  caja(0.38, 2.3, 0, 0.55, 0.03, 0.15, 'ladrillo', BR2);
  ventana('frente', 0.45, 2.25, 0.55, 2.95, 0.15, {vidrio: 0x8fa9b5, marco: 0x5a5550, nx: 2});
  pano('frente', 0.55, 1.3, 0.7, 2.5, 0.125, 'liso', 0xb9cdd6);
  pano('frente', 0.75, 1.15, 0.75, 1.55, 0.115, 'liso', 0xe4e6e6);
  pano('frente', 0.8, 1.1, 1.55, 2.1, 0.115, 'liso', 0xb98a70);
  pano('frente', 0.76, 1.14, 2.02, 2.3, 0.105, 'liso', 0x3b2c26);
  pano('frente', 1.45, 2.15, 0.75, 1.3, 0.125, 'liso', 0x5b8fc0);
  ventana('frente', 2.3, 3.05, 0, 2.95, 0.15, {vidrio: DK, marco: FR, ny: 2});
  ventana('frente', 3.05, 3.85, 0, 2.95, 0.15, {vidrio: 0x98a3a5, marco: 0xc9cbca, ny: 2});
  pano('frente', 3.2, 3.7, 1.25, 1.85, 0.125, 'liso', WH);
  caja(2.95, 3.0, 0.9, 1.4, 0.05, 0.15, 'metal', 0xb5b7b8);

  // return side of the projecting half
  ventana('der', 0.2, 1.2, 0, 2.95, 3.9, {vidrio: 0x4d5355, marco: 0x8d8f8f, ny: 2});
  ventana('der', 1.2, 2.1, 0, 2.95, 3.9, {vidrio: DK, marco: 0x8d8f8f, ny: 2});
  ventana('der', 2.1, 2.95, 0, 2.95, 3.9, {vidrio: 0x4d5355, marco: 0x8d8f8f, ny: 2});

  // ---- Ground floor, right half: white columns and poster window
  caja(4.0, 4.35, 0, S0, 2.85, 3.05, 'liso', 0xdcdcd8);
  caja(7.95, 8.4, 0, S0, 2.78, 2.9, 'liso', 0xdcdcd8);
  caja(4.35, 7.85, 0, 0.6, 2.93, 3.05, 'ladrillo', BR2);
  ventana('frente', 4.45, 7.75, 0.6, 2.95, 3.05, {vidrio: 0x7f98a3, marco: 0x5a5550, nx: 3});
  pano('frente', 4.6, 5.45, 0.8, 2.4, 3.025, 'liso', 0xa9c2ce);
  pano('frente', 4.85, 5.2, 0.85, 1.5, 3.015, 'liso', 0xe2e4e4);
  pano('frente', 4.9, 5.15, 1.5, 1.95, 3.015, 'liso', 0xb58870);
  pano('frente', 5.7, 6.5, 0.8, 1.5, 3.025, 'liso', 0x5b8fc0);
  pano('frente', 6.75, 7.6, 0.8, 2.2, 3.025, 'liso', 0xb7c6c9);

  // ---- Rear facades
  rejilla(0.6, 8.0, 0.5, 6.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0 + 0.6, y1 - 0.5, 28.1, {vidrio: GL, marco: 0x55504a, nx: 2});
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i < 3; i++)
    ventana('fondo', 0.9 + i * 2.5, 2.7 + i * 2.5, 6.95, 8.3, 18, {vidrio: GL, marco: 0x55504a, nx: 2});

  // ---- Roof: stair housing, water tank, skylight, small equipment
  caja(5.2, 8.2, ROOF, 10.5, 12, 15.5, 'ladrillo', BR2);
  caja(5.1, 8.3, 10.5, 10.6, 11.9, 15.6, 'concreto', GR);
  ventana('izq', 12.6, 13.5, ROOF + 0.02, 10.3, 5.2, {vidrio: DK, marco: 0x6a6660});
  caja(1.2, 2.6, ROOF, 9.9, 13, 14.4, 'liso', 0x35393c);
  caja(2.2, 4.4, ROOF, 9.0, 7, 9.5, 'metal', 0x9a9c9c);
  techo(2.3, 4.3, 7.1, 9.4, 9.02, 'vidrio', 0x7d9096);
  caja(3.0, 3.06, ROOF, 9.85, 2.0, 2.06, 'metal', 0x4a4a4a);
  caja(2.85, 3.2, 9.6, 9.85, 1.9, 2.15, 'metal', 0x5a5a5a);
  caja(0.5, 0.55, ROOF, 10.4, 1.2, 1.25, 'metal', 0x4a4a4a);
  caja(3.0, 6.0, 6.2, 6.6, 21, 24, 'metal', 0x9a9c9c);
  techo(3.1, 5.9, 21.1, 23.9, 6.62, 'vidrio', 0x7d9096);
}
