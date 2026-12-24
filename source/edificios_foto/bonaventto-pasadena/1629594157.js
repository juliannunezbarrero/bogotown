export const medidas = { ancho: 25.1, fondo: 9.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeea, W2 = 0xe2e2dd, OLD = 0xd3d2cb, DARK = 0x1c1e21, GL = 0x3d4a52,
        FR = 0xd9dad8, STONE = 0xb99a68, GREY = 0x8d8b84, ZB = 8.9;
  const Y1 = 2.75, Y2 = 3.2, Y3 = 5.55, Y4 = 5.9;

  // ---------- GROUND FLOOR MASSING ----------
  caja(0.9, 5.2, 0, Y1, 0.1, 5.2, 'liso', 0x2a2c2e);
  caja(1.7, 5.2, 0, Y1, 5.2, ZB, 'concreto', W2);
  caja(5.2, 6.6, 0, Y1, 1.1, ZB, 'concreto', W2);
  caja(6.6, 17, 0, Y1, 0, ZB, 'concreto', W2);

  // ---------- INTERMEDIATE SLAB / WHITE BAND ----------
  caja(0.1, 9.6, Y1, Y2, -0.14, 5.2, 'liso', W);
  caja(9.6, 17, Y1, Y2, -0.05, 5.2, 'liso', W);
  caja(1.65, 17, Y1, Y2, 5.2, ZB, 'liso', W);

  // ---------- UPPER FLOOR MASSING ----------
  caja(0.55, 6, Y2, Y3, 0, 5.2, 'concreto', W);
  caja(1.7, 6, Y2, Y3, 5.2, ZB, 'concreto', W);
  caja(6, 9.5, Y2, Y3, 1.2, ZB, 'concreto', W2);
  caja(9.5, 17, Y2, Y3, 0, ZB, 'concreto', W);

  // ---------- ROOF SLAB ----------
  caja(0, 17.6, Y3, Y4, -0.5, 5.2, 'liso', W);
  caja(1.1, 17.6, Y3, Y4, 5.2, ZB, 'liso', W);
  techo(0.25, 17.4, -0.25, 5.0, Y4 + 0.01, 'concreto', 0x9b9a95);
  techo(1.35, 17.4, 5.0, 8.75, Y4 + 0.01, 'concreto', 0x9b9a95);
  // weathered fascia towards the yard
  pano('der', -0.45, ZB, Y3 + 0.02, Y4 - 0.03, 17.61, 'concreto', 0xaaa79e);
  // chimney
  caja(11.2, 12.7, Y4, 6.8, 5.6, 6.9, 'concreto', 0x7d7a72);
  caja(11.05, 12.85, 6.8, 7.0, 5.45, 7.05, 'concreto', 0x6b6861);

  // ---------- MAIN FACADE, LEFT PART (corner) ----------
  // corner piers framing the garage
  caja(0.45, 0.95, 0, Y1, -0.06, 0.25, 'liso', W);
  caja(0.45, 0.95, 0, Y1, 4.95, 5.2, 'liso', W);
  // ribbed white panels with dark joints
  for (let i = 0; i < 7; i++) {
    const a = 1.05 + i * 0.6;
    caja(a, a + 0.46, 0, Y1, -0.06, 0.1, 'liso', W);
    caja(a + 0.18, a + 0.28, 0, Y1, -0.11, -0.06, 'liso', W2);
  }
  // small horizontal window in the textured wall
  ventana('frente', 1.7, 3.3, 4.65, 5.1, 0, {vidrio: 0x74818a, marco: FR, nx: 2});
  // street plate
  pano('frente', 0.75, 1.3, 3.27, 3.5, -0.02, 'liso', 0x2f6b55);
  // recessed entrance
  pano('frente', 5.45, 6.4, 0, 2.3, 1.08, 'metal', 0x4a3b30);
  ventana('frente', 5.45, 6.4, 2.32, 2.7, 1.1, {vidrio: GL, marco: FR, grosor: 0.05});
  caja(5.3, 6.5, 0, 0.12, 0.6, 1.1, 'concreto', GREY);

  // balcony loggia
  ventana('frente', 6.3, 9.2, Y2 + 0.05, 5.35, 1.2, {vidrio: 0x27333b, marco: 0x55585a, nx: 4});
  baranda('frente', 6.0, 9.5, Y2, -0.06, {alto: 0.9, color: DARK, cada: 0.14});

  // ---------- MAIN FACADE, RIGHT PART ----------
  caja(9.5, 9.75, Y2, Y3, -0.12, 0, 'liso', W);
  ventana('frente', 10.6, 12.4, 3.95, 5.2, 0, {vidrio: GL, marco: FR, nx: 3});
  ventana('frente', 13.7, 15.3, 3.95, 5.2, 0, {vidrio: GL, marco: FR, nx: 3});
  // painted brick courses on the lower wall
  for (let k = 1; k < 14; k++)
    pano('frente', 6.65, 16.95, k * 0.19, k * 0.19 + 0.018, -0.012, 'liso', 0xc3c3bd);
  ventana('frente', 7.8, 9.2, 1.35, 2.3, 0, {vidrio: GL, marco: FR, nx: 2});
  ventana('frente', 11.2, 12.8, 1.35, 2.3, 0, {vidrio: GL, marco: FR, nx: 2});
  caja(11.05, 12.95, 1.15, 1.3, -0.3, 0, 'concreto', OLD);
  caja(11.05, 12.95, 2.35, 2.45, -0.3, 0, 'concreto', OLD);

  // ---------- LEFT FACADE: GARAGE AND PROJECTING PANEL ----------
  pano('izq', 0.25, 4.95, 0, Y1, 0.89, 'metal', DARK);
  for (let i = 0; i < 15; i++) {
    const z = 0.3 + i * 0.31;
    caja(0.8, 0.9, 0.06, 2.65, z, z + 0.16, 'metal', 0x25282b);
  }
  caja(0.78, 0.9, 1.3, 1.38, 0.25, 4.95, 'metal', DARK);
  // big window, high strip and narrow window
  ventana('izq', 3.4, 4.8, Y2 + 0.1, 5.4, 0.55, {vidrio: 0x66757c, marco: FR, nx: 2});
  ventana('izq', 0.75, 3.35, 5.1, 5.5, 0.55, {vidrio: 0x27333b, marco: 0x55585a, grosor: 0.04});
  ventana('izq', 0.28, 0.72, Y2 + 0.3, 5.4, 0.55, {vidrio: 0x35434b, marco: FR, grosor: 0.05});
  caja(0.2, 0.55, Y2, 5.15, 0.75, 3.45, 'concreto', W);
  caja(0.3, 0.55, Y2, Y3, 4.95, 5.2, 'liso', W);

  // ---------- LEFT FACADE: SET BACK STONE SECTION ----------
  caja(1.15, 1.7, 0, Y3, 8.6, ZB, 'liso', W);
  ventana('izq', 8.12, 8.55, 3.0, 5.4, 1.7, {vidrio: GL, marco: FR, grosor: 0.05, ny: 3, saliente: 0.1});
  caja(1.5, 1.7, 1.5, Y3, 6.4, 8.05, 'concreto', STONE);
  // irregular stone cladding
  const tones = [0xc7a873, 0xa98a5a, 0xd2b888, 0x9c7c50, 0xbd9c62];
  rejilla(6.42, 8.03, 1.52, 5.53, 5, 11, (a0, a1, y0, y1, i, j) => {
    const s = (j % 2) * 0.07;
    pano('izq', a0 + s * 0.5, a1 - 0.05 + s * 0.5, y0, y1, 1.485, 'concreto', tones[(i * 3 + j * 2 + (i * j) % 3) % 5]);
  }, {margenX: 0.02, margenY: 0.02});
  ventana('izq', 5.25, 6.35, 4.95, 5.5, 1.7, {vidrio: GL, marco: FR});
  caja(1.55, 1.7, 4.55, 4.92, 5.2, 6.4, 'liso', W);
  ventana('izq', 5.25, 6.35, 2.6, 4.5, 1.6, {vidrio: 0x35434b, marco: FR});
  caja(1.6, 1.7, 2.6, 4.5, 5.2, 6.4, 'liso', W2);
  aviso('izq', 5.35, 6.3, 3.2, 3.95, 1.5, 'ARRIENDO', {fondo: 0xf3f0ea, tinta: 0xc8281e});
  caja(1.5, 1.6, 3.2, 3.95, 5.35, 6.3, 'liso', 0xf3f0ea);
  caja(1.15, 1.7, 2.0, 2.5, 5.2, 7.1, 'liso', W);
  // entrance under the planter
  pano('izq', 5.4, 6.3, 0, 1.98, 1.68, 'metal', 0x4a3b30);
  ventana('izq', 6.7, 8.2, 0.5, 1.4, 1.7, {vidrio: GL, marco: FR, nx: 3});

  // ---------- LOW SIDE BODY WITH THE SERVICE GATE ----------
  caja(17, 18, 0, 2.95, 0, 5.9, 'concreto', W2);
  caja(17, 18.05, 2.95, 3.08, -0.05, 5.9, 'metal', 0xa7a9a8);
  // gate facing the yard
  caja(18, 18.05, 0, 2.35, 2.7, 4.9, 'metal', W2);
  for (let i = 0; i < 8; i++)
    pano('der', 2.78 + i * 0.27, 2.8 + i * 0.27, 0.05, 2.3, 18.06, 'liso', 0x8f908c);
  pano('der', 5.0, 5.6, 2.45, 2.85, 18.01, 'liso', 0x2b2d2e);
  caja(18, 18.06, 0.5, 0.95, 0.4, 0.8, 'metal', 0xa5a7a5);
  pano('der', 0, 5.7, 0, 0.3, 18.008, 'concreto', 0xa3a198);

  // ---------- UPPER FLOOR FACING THE YARD ----------
  ventana('der', 1.3, 2.2, Y2 + 0.05, 5.4, 17, {vidrio: 0x2d383f, marco: 0x5b5550});
  caja(17, 17.3, Y2, Y3, 2.3, 2.6, 'liso', W2);
  ventana('der', 2.65, 3.5, Y2 + 0.05, 5.4, 17, {vidrio: 0x2d383f, marco: 0x6b4a35});
  ventana('der', 3.5, 5.6, 4.95, 5.45, 17, {vidrio: 0x27333b, marco: 0x55585a, grosor: 0.04});
  caja(17, 17.35, Y2, 4.95, 3.5, 5.6, 'concreto', W);
  caja(17, 17.3, Y2, Y3, 5.6, 5.85, 'liso', W2);
  ventana('der', 5.9, 6.7, Y2 + 0.3, 5.4, 17, {vidrio: 0x2d383f, marco: 0x5b5550});
  ventana('der', 6.7, 8.4, 4.95, 5.45, 17, {vidrio: 0x27333b, marco: 0x55585a, grosor: 0.04});
  caja(17, 17.35, Y2, 4.95, 6.7, 8.4, 'concreto', W);
  caja(17, 17.4, Y2, Y3, 8.55, ZB, 'liso', W2);

  // ---------- SET BACK SINGLE-STOREY WING ----------
  caja(17, 25.1, 0, 2.95, 5.9, ZB, 'concreto', OLD);
  // damp stains and dark vertical joint
  pano('frente', 21.0, 25.1, 0.25, 1.5, 5.885, 'concreto', 0x85837a);
  pano('frente', 21.0, 25.1, 1.5, 2.0, 5.885, 'concreto', 0xaeaca3);
  pano('frente', 18.05, 25.1, 0, 0.25, 5.88, 'concreto', 0x6d6c62);
  pano('frente', 20.75, 20.98, 0, 2.3, 5.87, 'concreto', 0x45443f);
  // corrugated lean-to roof
  caja(18.0, 25.1, 2.9, 3.0, 5.8, 6.0, 'metal', 0x96958e);
  inclinado(17, 25.1, 3.0, 5.8, 3.45, 8.7, 'metal', 0xa09f98);
  for (let i = 0; i < 28; i++) {
    const x = 18.1 + i * 0.25;
    inclinado(x, x + 0.11, 3.025, 5.8, 3.475, 8.7, 'metal', i % 5 === 2 ? 0x8a7d70 : 0xc0bfb8);
  }
  cuad([25.1, 2.95, 5.9], [25.1, 2.95, 8.7], [25.1, 3.45, 8.7], [25.1, 3.0, 5.8], 'concreto', OLD);
  // terracotta block wall closing the back
  caja(17, 25.1, 2.95, 4.85, 8.68, ZB, 'ladrillo', 0xb9694a);
  caja(21.5, 25.1, 4.85, 5.1, 8.68, ZB, 'ladrillo', 0xb9694a);
  pano('frente', 21.5, 25.1, 3.45, 3.72, 8.665, 'concreto', 0x77756f);

  // ---------- BACK (plain party wall with a few openings) ----------
  ventana('fondo', 4, 5.2, 4.1, 5.1, ZB, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 8, 9.2, 4.1, 5.1, ZB, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 13, 14.2, 4.1, 5.1, ZB, {vidrio: GL, marco: FR, nx: 2});
}
