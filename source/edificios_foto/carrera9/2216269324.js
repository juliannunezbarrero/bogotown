export const medidas = { ancho: 18, fondo: 18.5, alto: 31.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8745a, BRICK2 = 0x94604a, BEIGE = 0xc6c0a9, BEIGE2 = 0xb5af99;
  const ROOF = 0x85827b, GLASS = 0x4c5a63, FRAME = 0x55534e, LINE = 0xa29d89;
  const FH = 2.65, TOP = 29.5, LOW = 16.5, MID = 20;

  // ---------- Tower, front body ----------
  caja(4.6, 9.7, 0, MID, 0.6, 7.5, 'ladrillo', BRICK);
  caja(4.6, 9.7, MID, TOP, 0.6, 7.5, 'concreto', BEIGE);
  // recessed pale strip
  caja(9.7, 11, 0, MID, 0.95, 7.5, 'ladrillo', BRICK);
  caja(9.7, 11, MID, TOP - 0.25, 0.95, 7.5, 'concreto', BEIGE2);
  pano('frente', 9.7, 11, LOW, MID, 0.93, 'concreto', BEIGE2);
  // brick corner
  caja(11, 11.9, 0, TOP - 0.3, 0.7, 7.5, 'ladrillo', BRICK2);

  // ---------- Tower, rear body ----------
  caja(4.6, 10.6, 0, MID, 7.5, 17.25, 'ladrillo', BRICK);
  caja(4.6, 10.6, MID, TOP - 0.3, 7.5, 17.25, 'concreto', BEIGE);

  // ---------- Lower brick block, right ----------
  caja(11.9, 17.8, 0, 15.4, 0.6, 7.5, 'ladrillo', BRICK);
  caja(11.9, 17.8, 15.4, LOW - 0.35, 0.55, 7.5, 'concreto', BEIGE);
  caja(11.9, 17.85, LOW - 0.35, LOW, 0.5, 0.8, 'concreto', BEIGE2);
  caja(17.55, 17.85, LOW - 0.35, LOW, 0.8, 7.5, 'concreto', BEIGE2);
  caja(11.9, 17.55, LOW - 0.35, LOW, 7.2, 7.5, 'concreto', BEIGE2);
  techo(11.9, 17.55, 0.8, 7.2, LOW - 0.32, 'concreto', ROOF);

  // ---------- Set-back left wing ----------
  caja(0.1, 4.6, 0, 15.4, 10.2, 17.25, 'ladrillo', BRICK);
  caja(0.1, 4.6, 15.4, LOW, 10.2, 17.25, 'concreto', BEIGE);
  techo(0.3, 4.6, 10.4, 17.05, LOW + 0.02, 'concreto', ROOF);

  // ---------- Panel joints on the pale walls ----------
  for (let y = MID + 2.65; y < TOP - 1; y += FH) {
    pano('frente', 4.6, 9.7, y, y + 0.04, 0.585, 'liso', LINE);
    pano('izq', 0.6, 17.25, y, y + 0.04, 4.585, 'liso', LINE);
  }
  pano('frente', 7.15, 7.19, MID, TOP, 0.585, 'liso', LINE);
  caja(4.6, 9.7, MID - 0.12, MID + 0.08, 0.54, 0.6, 'concreto', BEIGE2);

  // ---------- Narrow windows in the recess ----------
  for (let i = 3; i < 11; i++) {
    const y = i * FH;
    ventana('frente', 9.8, 10.4, y + 0.8, y + 2.3, 0.92, {vidrio: GLASS, marco: FRAME, grosor: 0.05});
  }

  // ---------- Right side of the tower: stacked windows ----------
  for (let i = 6; i < 11; i++) {
    const y = i * FH;
    [[1.3, 2.9], [3.5, 5.1], [5.6, 7.1]].forEach(([a, b]) => {
      ventana('der', a, b, y + 1.0, y + 2.4, 11.9, {vidrio: GLASS, marco: FRAME, nx: 2});
    });
    if (i > 6) caja(11.9, 11.98, y - 0.05, y + 0.15, 0.7, 7.5, 'concreto', BEIGE2);
  }
  for (let i = 0; i < 11; i++) {
    const y = i * FH;
    for (let k = 0; k < 3; k++) {
      const z = 8.3 + k * 3;
      ventana('der', z, z + 1.7, y + 1.0, y + 2.35, 10.6, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    // back facade of the tower
    ventana('fondo', 5.2, 7.0, y + 1.0, y + 2.35, 17.25, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('fondo', 8.1, 9.9, y + 1.0, y + 2.35, 17.25, {vidrio: GLASS, marco: FRAME, nx: 2});
  }

  // ---------- Windows of the left wing and the low block's rear ----------
  for (let i = 0; i < 6; i++) {
    const y = i * FH;
    if (i === 0) {
      caja(1.9, 3.0, 0, 2.2, 10.14, 10.2, 'metal', 0x3a3d40);
    } else {
      ventana('frente', 0.6, 1.9, y + 0.9, y + 2.25, 10.2, {vidrio: GLASS, marco: FRAME, nx: 2});
      ventana('frente', 2.7, 4.0, y + 0.9, y + 2.25, 10.2, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    ventana('fondo', 1.4, 3.2, y + 0.9, y + 2.25, 17.25, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('fondo', 12.7, 14.3, y + 0.9, y + 2.25, 7.5, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('fondo', 15.4, 17.0, y + 0.9, y + 2.25, 7.5, {vidrio: GLASS, marco: FRAME, nx: 2});
  }

  // ---------- Tower roof ----------
  techo(4.6, 9.7, 0.6, 7.5, TOP + 0.01, 'concreto', ROOF);
  techo(4.6, 10.6, 7.5, 17.25, TOP - 0.28, 'concreto', ROOF);
  caja(4.6, 9.7, TOP, TOP + 0.25, 0.58, 0.8, 'concreto', BEIGE2);
  caja(4.6, 4.8, TOP, TOP + 0.25, 0.8, 7.5, 'concreto', BEIGE2);
  caja(4.6, 4.8, TOP - 0.3, TOP + 0.1, 7.5, 17.25, 'concreto', BEIGE2);
  caja(10.4, 10.6, TOP - 0.3, TOP + 0.1, 7.5, 17.25, 'concreto', BEIGE2);
  caja(4.8, 10.4, TOP - 0.3, TOP + 0.1, 17.05, 17.25, 'concreto', BEIGE2);
  caja(6, 9.2, TOP - 0.3, 31.2, 10.5, 14.5, 'concreto', BEIGE2);
  techo(5.95, 9.25, 10.45, 14.55, 31.22, 'concreto', ROOF);

  // ---------- Painted front wall with sloping cap ----------
  const W = 0.1;
  caja(4.5, 17.9, 0, 5.2, W, 0.6, 'liso', 0xbcc6ce);
  inclinado(4.5, 17.9, 5.2, W, 6.2, 0.6, 'concreto', 0xa69c89);
  caja(4.5, 17.9, 5.1, 5.24, 0.04, W, 'concreto', 0x9a917f);
  [4.5, 17.9].forEach(x => cuad([x, 5.2, W], [x, 5.2, 0.6], [x, 6.2, 0.6], [x, 5.7, 0.35], 'concreto', 0xa69c89));
  for (let x = 6.7; x < 17.5; x += 2.23) {
    cuad([x, 5.22, W - 0.01], [x + 0.05, 5.22, W - 0.01], [x + 0.05, 6.21, 0.58], [x, 6.21, 0.58], 'concreto', 0x857c6c);
  }
  pano('frente', 4.5, 17.9, 0, 0.35, W - 0.01, 'liso', 0x9da7ad);

  // ---------- Graffiti ----------
  const PINK = 0xd58fa6, BLUE = 0x3d6299, DARK = 0x292b40, PALE = 0xe6b5c3;
  // chamfered blob made of three quads
  const blob = (a, b, y0, y1, c, z, col) => {
    cuad([a + c, y0, z], [b - c, y0, z], [b, y0 + c, z], [a, y0 + c, z], 'liso', col);
    cuad([a, y0 + c, z], [b, y0 + c, z], [b, y1 - c, z], [a, y1 - c, z], 'liso', col);
    cuad([a, y1 - c, z], [b, y1 - c, z], [b - c, y1, z], [a + c, y1, z], 'liso', col);
  };
  const letters = [
    [4.75, 6.95, 0.75, 4.45, 0.7],
    [7.1, 9.2, 0.95, 4.2, 0.55],
    [9.35, 11.4, 1.05, 4.4, 0.6],
    [11.55, 13.6, 1.15, 4.2, 0.45],
    [13.75, 16.0, 1.15, 4.35, 0.75]
  ];
  letters.forEach(([a, b, y0, y1, c]) => blob(a - 0.2, b + 0.2, y0 - 0.2, y1 + 0.2, c, 0.08, BLUE));
  letters.forEach(([a, b, y0, y1, c]) => {
    blob(a - 0.06, b + 0.06, y0 - 0.06, y1 + 0.06, c, 0.065, DARK);
    blob(a, b, y0, y1, c, 0.05, PINK);
    pano('frente', a + c, b - c, y1 - 0.25, y1 - 0.13, 0.035, 'liso', PALE);
    // dark drips along the foot of each letter
    for (let k = 0; k < 6; k++) {
      const x = a + c + (b - a - 2 * c) * k / 6;
      const h = 0.35 + ((k * 3) % 4) * 0.13;
      cuad([x, y0 + 0.05, 0.035], [x + 0.11, y0 + 0.05, 0.035], [x + 0.07, y0 + h, 0.035], [x + 0.04, y0 + h, 0.035], 'liso', DARK);
    }
  });
  // letter counters
  blob(5.55, 6.2, 2.2, 3.1, 0.25, 0.03, DARK);
  blob(7.85, 8.5, 2.3, 3.0, 0.2, 0.03, DARK);
  blob(10.05, 10.75, 2.6, 3.4, 0.25, 0.03, DARK);
  pano('frente', 12.35, 13.6, 2.75, 2.95, 0.03, 'liso', DARK);
  pano('frente', 12.35, 13.6, 1.95, 2.12, 0.03, 'liso', DARK);
  blob(14.5, 15.3, 2.2, 3.05, 0.28, 0.03, DARK);
  // small round tags at the right
  blob(16.35, 17.55, 2.75, 3.95, 0.35, 0.08, BLUE);
  blob(16.48, 17.42, 2.88, 3.82, 0.28, 0.06, PINK);
  blob(16.35, 17.45, 1.45, 2.55, 0.33, 0.08, BLUE);
  blob(16.48, 17.32, 1.58, 2.42, 0.26, 0.06, PINK);
  pano('frente', 16.68, 17.12, 1.95, 2.05, 0.04, 'liso', DARK);
  pano('frente', 16.85, 16.95, 1.78, 2.22, 0.04, 'liso', DARK);
  blob(16.7, 17.2, 3.12, 3.58, 0.14, 0.04, DARK);

  // small plate on the brick wall above the painted wall
  caja(5.0, 5.55, 7.6, 8.0, 0.55, 0.6, 'liso', 0xd9d6ca);

  // downpipe where the tower meets the low block
  caja(12.0, 12.12, 6.2, 15.4, 0.5, 0.6, 'metal', 0x8b7a6c);
}
