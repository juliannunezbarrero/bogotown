export const medidas = { ancho: 12.3, fondo: 10.4, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa8946c, BEIGE2 = 0xb39c66, OSC = 0x2b2e33, PIZ = 0x3d434c;
  const LADO = 0x9a958a, OLIVA = 0x8c8763, BLANCO = 0xd8d4ca, NEGRO = 0x17181a;
  const VID = 0x46525c, CORT = 0x8b979b, VERDE = 0x5f8078;
  const B = 10.3; // back wall plane

  // ---------- MASSING ----------
  caja(2.4, 12.3, 0, 4.9, 1.3, B, 'concreto', LADO);
  caja(2.4, 12.3, 4.9, 11.1, 0.25, B, 'concreto', LADO);
  caja(0, 2.4, 0, 4.9, 1.6, B, 'concreto', LADO);
  caja(0, 2.4, 4.9, 10.9, 0.6, B, 'concreto', LADO);
  // semi-basement in front of the recessed shop
  caja(4.9, 12.3, 0, 1.9, 0.5, 1.3, 'liso', OLIVA);

  // ---------- UPPER FACADE: projecting bands ----------
  const banda = (y0, y1) => caja(2.65, 12.0, y0, y1, 0, 0.25, 'concreto', BEIGE);
  banda(4.9, 6.1);
  banda(7.7, 8.8);
  banda(10.2, 11.3);
  caja(2.65, 12.0, 11.3, 11.42, -0.08, 0.35, 'liso', OSC);
  for (const y of [6.1, 8.8]) caja(2.65, 12.0, y, y + 0.06, -0.04, 0.25, 'metal', OSC);
  for (const y of [7.62, 10.12, 4.82]) caja(2.65, 12.0, y, y + 0.08, 0.02, 0.27, 'metal', OSC);
  // dark vertical piers
  caja(2.4, 2.65, 0, 11.42, -0.06, 0.25, 'liso', PIZ);
  caja(2.4, 2.65, 0, 4.9, 0.25, 1.6, 'liso', PIZ);
  caja(12.0, 12.3, 1.9, 11.42, -0.06, 0.25, 'liso', PIZ);
  caja(12.0, 12.3, 1.9, 4.9, 0.25, 1.3, 'liso', PIZ);
  caja(12.0, 12.3, 0, 1.9, -0.06, 0.5, 'liso', OLIVA);

  // ribbon windows, irregular rhythm
  const cinta = (xs, y0, y1, cols) => {
    for (let i = 0; i < xs.length - 1; i++)
      ventana('frente', xs[i], xs[i + 1], y0, y1, 0.25, {vidrio: cols[i], marco: OSC, grosor: 0.05});
  };
  cinta([2.65, 3.0, 4.75, 6.4, 6.85, 8.5, 9.2, 12.0], 8.86, 10.12,
        [NEGRO, VID, VID, NEGRO, VID, 0x65717a, VID]);
  cinta([2.65, 3.1, 4.9, 6.8, 7.25, 7.7, 9.6, 12.0], 6.16, 7.62,
        [VID, CORT, CORT, VID, 0x6b777d, CORT, CORT]);
  // stout piers in the middle of each ribbon
  caja(6.36, 6.48, 8.86, 10.12, 0.08, 0.25, 'metal', OSC);
  caja(6.79, 6.91, 8.86, 10.12, 0.08, 0.25, 'metal', OSC);
  caja(7.19, 7.31, 6.16, 7.62, 0.08, 0.25, 'metal', OSC);

  // ---------- LEFT STAIR BAY ----------
  const cols = [[0.25, 0.83], [0.97, 1.53], [1.67, 2.25]];
  for (const [a, b] of [[0, 0.25], [0.83, 0.97], [1.53, 1.67], [2.25, 2.4]])
    caja(a, b, 4.9, 10.9, 0.38, 0.6, 'liso', PIZ);
  for (const [a, b] of cols) {
    for (const [y0, y1] of [[4.98, 6.45], [7.6, 8.95], [10.05, 10.8]])
      caja(a, b, y0, y1, 0.48, 0.6, 'concreto', BEIGE2);
    for (const [y0, y1] of [[6.45, 7.6], [8.95, 10.05]])
      ventana('frente', a, b, y0, y1, 0.6, {vidrio: 0x3b4650, marco: OSC, grosor: 0.05});
  }
  caja(0, 2.4, 10.8, 11.12, 0.3, 0.65, 'concreto', BEIGE);
  caja(0, 2.4, 11.12, 11.22, 0.24, 0.7, 'liso', OSC);
  caja(0, 2.4, 4.8, 4.98, 0.35, 1.6, 'liso', OSC);
  caja(0, 0.22, 0, 4.8, 0.38, 1.6, 'liso', PIZ);

  // main entrance: dark barred gate above the white steps
  pano('frente', 0.22, 2.4, 2.2, 4.8, 1.58, 'liso', NEGRO);
  ventana('frente', 0.3, 2.32, 2.2, 4.75, 1.56, {vidrio: 0x23282c, marco: 0x111214, nx: 3, ny: 2});
  for (let i = 0; i < 11; i++) {
    const x = 0.42 + i * 0.178;
    caja(x, x + 0.03, 2.2, 4.72, 1.46, 1.56, 'metal', 0x101113);
  }
  for (let i = 0; i < 13; i++) {
    const z = -1.4 + i * 0.22, y = (i + 1) * 2.2 / 13;
    caja(0.22, 2.4, 0, y, z, i === 12 ? 1.6 : z + 0.22, 'liso', i % 2 ? BLANCO : 0xcbc7bd);
  }

  // ---------- STEPS TO THE SHOPS ----------
  for (let i = 0; i < 11; i++) {
    const z = -1.3 + i * 0.2, y = (i + 1) * 1.9 / 11;
    caja(2.65, 4.75, 0, y, z, i === 10 ? 1.3 : z + 0.2, 'liso', i % 2 ? BLANCO : 0xcbc7bd);
  }
  caja(4.75, 4.9, 0, 1.9, 0.0, 1.3, 'liso', OLIVA);
  // sloped handrail
  for (const [z, y] of [[-1.2, 0.17], [-0.2, 1.03], [0.75, 1.9]])
    caja(4.62, 4.66, y - 0.05, y + 0.9, z, z + 0.04, 'metal', 0xb8bab8);
  cuad([4.64, 1.02, -1.2], [4.64, 1.08, -1.2], [4.64, 2.81, 0.79], [4.64, 2.74, 0.79], 'metal', 0xb8bab8);

  // ---------- RAISED GROUND FLOOR, SHOPFRONTS ----------
  pano('frente', 2.65, 9.5, 1.9, 4.9, 1.28, 'liso', NEGRO);
  ventana('frente', 3.65, 4.95, 1.95, 4.3, 1.27, {vidrio: 0x2c3438, marco: OSC, nx: 2});
  ventana('frente', 5.05, 6.0, 1.92, 4.3, 1.27, {vidrio: 0x20272b, marco: 0x111214});
  ventana('frente', 6.1, 7.9, 1.95, 4.3, 1.27, {vidrio: 0x303a3c, marco: OSC, nx: 2});
  ventana('frente', 8.0, 9.4, 1.92, 4.3, 1.27, {vidrio: 0x242b2e, marco: OSC, nx: 2});
  ventana('frente', 2.75, 9.4, 4.38, 4.82, 1.27, {vidrio: 0x3a4a38, marco: OSC, nx: 9});

  // vertical red TATTOO lettering on its dark panel
  caja(2.95, 3.5, 2.35, 4.45, 1.1, 1.3, 'liso', NEGRO);
  const letras = ['T', 'A', 'T', 'T', 'O', 'O'];
  for (let i = 0; i < 6; i++)
    aviso('frente', 3.02, 3.43, 4.06 - i * 0.33, 4.38 - i * 0.33, 1.08, letras[i], {fondo: NEGRO, tinta: 0xff3b2e});

  // projecting display window on the right
  caja(9.5, 12.0, 1.9, 4.9, 0.4, 1.3, 'liso', 0x24262a);
  ventana('frente', 9.6, 10.7, 2.1, 4.25, 0.4, {vidrio: 0x3a4346, marco: OSC});
  ventana('frente', 10.7, 11.95, 2.1, 4.25, 0.4, {vidrio: 0x2f383c, marco: OSC});
  ventana('frente', 9.6, 11.95, 4.3, 4.78, 0.4, {vidrio: 0x4b6040, marco: OSC, nx: 4});
  ventana('izq', 0.5, 1.22, 2.1, 4.25, 9.5, {vidrio: 0x3a4346, marco: OSC});
  // portrait poster
  caja(9.95, 10.65, 2.2, 3.65, 0.31, 0.4, 'liso', 0xb9bdba);
  pano('frente', 10.17, 10.45, 2.95, 3.42, 0.3, 'liso', 0xd9b7a4);
  pano('frente', 10.12, 10.5, 3.36, 3.55, 0.295, 'liso', 0x2a2322);
  pano('frente', 10.05, 10.57, 2.25, 2.92, 0.3, 'liso', 0xcfa995);
  aviso('frente', 11.15, 11.7, 3.1, 3.7, 0.3, 'OPEN', {fondo: 0x1d3a2a, tinta: 0x9be06a});
  caja(11.13, 11.72, 3.08, 3.72, 0.31, 0.4, 'liso', NEGRO);

  // balcony parapet, railing and hanging planter
  caja(4.9, 9.5, 1.75, 2.3, 0.0, 0.5, 'liso', 0x9a9068);
  caja(9.5, 12.0, 1.75, 2.0, 0.1, 0.5, 'liso', 0xbcb7a6);
  baranda('frente', 4.9, 9.5, 2.3, 0.4, {alto: 0.65, color: 0x1d1f21, cada: 0.25});
  const hojas = [0x3f5a2c, 0x56733a, 0x6f8445, 0x34502a];
  for (let i = 0; i < 26; i++) {
    const x = 5.05 + i * 0.115, h = 0.25 + ((i * 7) % 5) * 0.09, d = ((i * 5) % 4) * 0.06;
    caja(x, x + 0.17, 2.0 - d, 2.3 + h, -0.1 - d * 0.5, 0.22, 'liso', hojas[(i * 3) % 4]);
  }
  aviso('frente', 8.35, 9.05, 1.82, 2.27, -0.03, '1988', {fondo: 0x3a2520, tinta: 0xd9c9a4});

  // semi-basement openings
  ventana('frente', 6.5, 7.8, 0.35, 1.65, 0.5, {vidrio: 0x23292c, marco: OSC, nx: 2});
  ventana('frente', 7.95, 9.3, 0.35, 1.65, 0.5, {vidrio: 0x23292c, marco: OSC, nx: 2});
  ventana('frente', 9.6, 11.9, 0.6, 1.7, 0.5, {vidrio: 0x1e2427, marco: OSC, nx: 4});
  caja(9.38, 9.52, 0, 1.75, 0.2, 0.5, 'liso', OLIVA);

  // planter at pavement level with sansevierias
  caja(4.9, 9.6, 0, 0.38, -0.75, 0.5, 'liso', 0x77745a);
  techo(5.0, 9.5, -0.67, 0.45, 0.39, 'liso', 0x3b3226);
  for (let i = 0; i < 62; i++) {
    const x = 5.05 + i * 0.071, z = -0.58 + ((i * 7) % 6) * 0.12;
    const h = 0.6 + ((i * 11) % 7) * 0.08, t = (((i * 5) % 7) - 3) * 0.04;
    cuad([x, 0.36, z], [x + 0.09, 0.36, z + 0.02], [x + 0.06 + t, 0.38 + h, z], [x + 0.03 + t, 0.38 + h, z],
         'liso', i % 3 ? 0x6e8248 : 0xa3a65c);
  }

  // ---------- SIGNS ----------
  caja(4.65, 6.95, 4.98, 5.98, -0.12, 0, 'liso', 0x202123);
  aviso('frente', 4.7, 6.9, 5.03, 5.93, -0.13, 'TATTOO', {fondo: 0x202123, tinta: 0xd8cda6});
  caja(7.95, 11.95, 5.02, 5.92, -0.14, 0, 'liso', 0x25282a);
  aviso('frente', 8.3, 11.9, 5.06, 5.88, -0.15, 'Maria Sativa', {fondo: 0x25282a, tinta: 0xf4f4ee});
  pano('frente', 7.97, 8.12, 5.04, 5.9, -0.15, 'liso', 0x5f9a3c);

  // ---------- ROOF: parapets and set-back top floor ----------
  techo(2.65, 12.05, 0.35, 10.1, 11.12, 'concreto', 0x77756e);
  techo(0.2, 2.4, 0.7, 10.1, 10.92, 'concreto', 0x77756e);
  caja(12.08, 12.3, 11.1, 11.42, 0.25, B, 'concreto', LADO);
  caja(0, 0.2, 10.9, 11.22, 0.7, B, 'concreto', LADO);
  caja(0.2, 2.4, 10.9, 11.22, B - 0.2, B, 'concreto', LADO);
  caja(2.4, 12.08, 11.1, 11.42, B - 0.2, B, 'concreto', LADO);

  // greenish glass terrace enclosure
  caja(2.5, 6.9, 11.1, 12.75, 1.1, 5.4, 'vidrio', VERDE);
  ventana('frente', 2.5, 6.9, 11.35, 12.7, 1.1, {vidrio: VERDE, marco: OSC, nx: 6, grosor: 0.06});
  ventana('izq', 1.1, 5.4, 11.35, 12.7, 2.5, {vidrio: VERDE, marco: OSC, nx: 5, grosor: 0.06});
  caja(2.42, 6.98, 12.72, 12.82, 1.02, 5.4, 'metal', OSC);
  techo(2.55, 6.85, 1.15, 5.4, 12.83, 'vidrio', 0x7b958d);
  for (let i = 1; i < 6; i++) {
    const x = 2.5 + i * 4.4 / 6;
    caja(x - 0.03, x + 0.03, 12.8, 12.87, 1.05, 5.4, 'metal', OSC);
  }

  // masonry top floor
  caja(2.5, 11.0, 11.1, 13.0, 5.4, 9.6, 'concreto', BEIGE);
  caja(6.9, 11.0, 11.1, 13.0, 3.0, 5.4, 'concreto', BEIGE);
  caja(6.75, 11.15, 13.0, 13.14, 2.75, 5.3, 'liso', OSC);
  caja(2.4, 11.15, 13.0, 13.14, 5.3, 9.75, 'liso', OSC);
  ventana('frente', 7.2, 10.7, 11.5, 12.7, 3.0, {vidrio: VID, marco: OSC, nx: 4});
  ventana('der', 4.0, 6.0, 11.7, 12.7, 11.0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 3.2, 5.8, 11.6, 12.6, 9.6, {vidrio: VID, marco: OSC, nx: 3});
  ventana('fondo', 7.4, 10.0, 11.6, 12.6, 9.6, {vidrio: VID, marco: OSC, nx: 3});

  // roof plants and TV antenna on the stair bay
  for (let i = 0; i < 5; i++)
    caja(0.25 + i * 0.16, 0.45 + i * 0.16, 10.9, 11.45 + ((i * 3) % 4) * 0.1, 0.72, 0.95, 'liso', hojas[i % 4]);
  caja(1.88, 1.92, 10.9, 13.2, 1.4, 1.44, 'metal', 0x6d7073);
  caja(1.45, 2.35, 13.0, 13.03, 1.4, 1.44, 'metal', 0x6d7073);
  for (let i = 0; i < 5; i++)
    caja(1.5 + i * 0.19, 1.52 + i * 0.19, 13.0, 13.03, 1.15, 1.69, 'metal', 0x6d7073);

  // ---------- BACK ----------
  for (const [y0, y1] of [[2.7, 4.2], [6.1, 7.6], [8.8, 10.1]]) {
    rejilla(2.8, 11.9, y0, y1, 4, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, B, {vidrio: VID, marco: OSC, nx: 2}), {margenX: 0.3, margenY: 0});
    ventana('fondo', 0.75, 1.65, y0 + 0.3, y1, B, {vidrio: VID, marco: OSC});
  }
  for (const y of [4.9, 7.95, 10.5])
    caja(0, 12.3, y, y + 0.12, B, B + 0.05, 'liso', 0x85807a);
  pano('fondo', 5.6, 6.6, 0, 2.1, B + 0.02, 'metal', 0x4a4d50);
}
