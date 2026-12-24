export const medidas = { ancho: 19.9, fondo: 36.8, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694b, LAD2 = 0x96593f, OCRE = 0xc19c62, OCRE2 = 0xa98650;
  const GRIS = 0x8d8a83, MARCO = 0x2d2927, OSC = 0x25211f, CONC = 0xa39c90;
  const VID = [0x8d9ca5, 0xc3c9ca, 0xa9b4b9, 0x75858f, 0xd0d2cf];
  const Y1 = 4.2, H = 2.8, TOP = 21.0;
  const vid = (i, j) => VID[(i * 3 + j * 2 + i * j) % VID.length];
  const base = (k) => Y1 + H * k;

  // ---------- Ground floor ----------
  caja(0, 4.7, 0, Y1, 5, 13.2, 'ladrillo', LAD2);
  caja(4.7, 16.5, 0, Y1, 1.3, 13.2, 'ladrillo', LAD);
  caja(0, 0.45, 0, Y1, 0.5, 5, 'ladrillo', LAD);
  caja(4.2, 4.7, 0, Y1, 0.5, 5, 'ladrillo', LAD);
  caja(0.45, 4.2, 3.4, Y1, 0.5, 0.9, 'ladrillo', LAD);
  // garage door, set deep in the opening
  pano('frente', 0.45, 4.2, 0, 3.4, 4.97, 'metal', OSC);
  for (let i = 0; i < 9; i++) caja(0.5 + i * 0.44, 0.55 + i * 0.44, 0, 3.4, 4.9, 5, 'metal', 0x4a4541);

  // ---------- Upper volumes ----------
  caja(0, 9.2, Y1, TOP, 0.5, 13.2, 'ladrillo', LAD);
  caja(9.2, 16.5, Y1, base(5), 0, 13.2, 'ladrillo', LAD);
  caja(9.2, 16.5, base(5), TOP, 2, 13.2, 'ladrillo', LAD2);
  caja(0, 15.1, 0, TOP, 13.2, 19.3, 'ladrillo', LAD);
  caja(0, 16.7, 0, TOP, 19.3, 36.4, 'ladrillo', LAD);
  // soffits
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(0, 4.7, 0.5, 5, Y1 - 0.01, OCRE2);
  sof(4.7, 9.2, 0.5, 1.3, Y1 - 0.01, OCRE2);
  sof(9.2, 16.5, 0, 1.3, Y1 - 0.01, OCRE2);

  // ---------- Left half: two brick bays ----------
  caja(0, 6.2, 20.4, 21.6, 0.42, 0.75, 'liso', OCRE);
  caja(0, 9.2, 21.55, 21.65, 0.32, 0.8, 'concreto', 0x86785f);
  for (let k = 0; k < 6; k++) {
    const y = base(k);
    ventana('frente', 0.4, 2.9, y + 0.65, y + 2.15, 0.5, {vidrio: vid(0, k), marco: MARCO, nx: 3});
    ventana('frente', 3.4, 5.9, y + 0.65, y + 2.15, 0.5, {vidrio: vid(1, k), marco: MARCO, nx: 3});
    caja(0.35, 2.95, y + 0.55, y + 0.64, 0.4, 0.52, 'ladrillo', LAD2);
    caja(3.35, 5.95, y + 0.55, y + 0.64, 0.4, 0.52, 'ladrillo', LAD2);
  }

  // ---------- Ochre bay ----------
  caja(6.2, 9.2, Y1, 21.6, 0.3, 0.75, 'liso', OCRE);
  for (let k = 1; k < 6; k++) {
    const y = base(k);
    ventana('frente', 6.4, 9.1, y + 0.4, y + 2.2, 0.3, {vidrio: vid(2, k), marco: MARCO, nx: 3});
  }
  caja(6.2, 9.2, Y1, 7.0, 0.0, 0.32, 'liso', OCRE);
  sof(6.2, 9.2, 0, 0.5, Y1 - 0.01, OCRE2);
  ventana('frente', 6.4, 9.1, 4.9, 6.75, 0.0, {vidrio: 0xc3c9ca, marco: MARCO, nx: 3});

  // ---------- Full-height ochre pillar ----------
  caja(9.2, 10.4, Y1, 22.5, -0.3, 2.2, 'liso', OCRE);
  caja(9.12, 10.48, 22.4, 22.6, -0.38, 2.28, 'concreto', 0x7d705c);
  // slanted foot of the pillar
  cuad([9.2, Y1, -0.3], [10.4, Y1, -0.3], [10.4, 3.1, 1.3], [9.2, 3.1, 1.3], 'liso', OCRE2);
  cuad([9.2, Y1, -0.3], [9.2, Y1, 1.3], [9.2, 3.1, 1.3], [9.2, 3.65, 0.5], 'liso', OCRE);
  cuad([10.4, Y1, -0.3], [10.4, Y1, 1.3], [10.4, 3.1, 1.3], [10.4, 3.65, 0.5], 'liso', OCRE);

  // ---------- Right half ----------
  for (let k = 1; k < 5; k++) {
    const y = base(k);
    ventana('frente', 10.55, 13.1, y + 0.45, y + 2.15, 0, {vidrio: vid(3, k), marco: MARCO, nx: 3});
    ventana('frente', 13.7, 16.0, y + 0.65, y + 2.15, 0, {vidrio: vid(4, k), marco: MARCO, nx: 3});
    caja(13.65, 16.05, y + 0.55, y + 0.64, -0.1, 0.02, 'ladrillo', LAD2);
  }
  // projecting second floor
  caja(10.4, 16.5, Y1, 7.1, -0.4, 0.02, 'liso', OCRE);
  sof(10.4, 16.5, -0.4, 0, Y1 - 0.01, OCRE2);
  ventana('frente', 10.6, 13.3, 4.9, 6.8, -0.4, {vidrio: 0xc3c9ca, marco: MARCO, nx: 3});
  ventana('frente', 13.6, 16.3, 4.9, 6.8, -0.4, {vidrio: 0xa9b4b9, marco: MARCO, nx: 3});

  // recessed top floor with terrace
  techo(10.4, 16.5, 0, 2, 18.22, 'concreto', CONC);
  caja(10.4, 16.5, 18.0, 19.15, -0.06, 0.2, 'liso', OCRE);
  caja(16.25, 16.5, 18.2, TOP, 0.2, 2.0, 'liso', OCRE);
  caja(15.9, 16.5, 19.15, 20.3, -0.04, 0.3, 'liso', OCRE);
  caja(10.4, 16.5, 20.3, 21.15, -0.06, 0.35, 'liso', OCRE);
  caja(10.4, 16.5, 20.8, 21.0, 0.35, 2.0, 'liso', OCRE2);
  sof(10.4, 16.5, 0, 2, 20.29, OCRE2);
  caja(10.4, 16.5, 21.15, 21.23, -0.12, 0.42, 'concreto', 0x86785f);
  ventana('frente', 10.7, 13.2, 18.4, 20.25, 2, {vidrio: 0x75858f, marco: MARCO, nx: 3});
  ventana('frente', 13.5, 16.0, 18.4, 20.25, 2, {vidrio: 0x8d9ca5, marco: MARCO, nx: 3});

  // ---------- Entrance level ----------
  caja(4.7, 16.5, 0, 1.0, 0.3, 1.32, 'ladrillo', LAD2);
  techo(4.7, 16.5, 0.3, 1.3, 1.015, 'concreto', CONC);
  for (let s = 0; s < 6; s++)
    caja(8.9, 13.4, 0, 0.167 * (s + 1), -1.5 + s * 0.3, 0.32, 'concreto', s % 2 ? 0xa59c8e : 0x978e80);
  // brick stair cheeks and planters
  for (const x of [8.6, 13.4]) {
    caja(x, x + 0.3, 0, 0.75, -1.5, -0.6, 'ladrillo', LAD);
    caja(x, x + 0.3, 0, 1.35, -0.6, 0.5, 'ladrillo', LAD);
    caja(x - 0.03, x + 0.33, 1.35, 1.42, -0.63, 0.5, 'concreto', CONC);
    caja(x - 0.03, x + 0.33, 0.75, 0.82, -1.5, -0.6, 'concreto', CONC);
  }
  caja(4.9, 8.6, 0, 0.7, -0.9, 0.32, 'ladrillo', LAD);
  techo(5.0, 8.6, -0.8, 0.3, 0.72, 'liso', 0x56713a);
  caja(13.7, 16.5, 0, 0.7, -0.9, 0.32, 'ladrillo', LAD);
  techo(13.7, 16.4, -0.8, 0.3, 0.72, 'liso', 0x56713a);
  baranda('frente', 4.9, 8.6, 1.0, 0.36, {alto: 0.8, color: 0x3a3633, cada: 0.3});
  // ground-floor window, door and grilled window
  ventana('frente', 5.9, 9.0, 1.5, 3.5, 1.3, {vidrio: 0xa9b4b9, marco: MARCO, nx: 4});
  caja(10.9, 13.3, 1.0, 3.6, 1.2, 1.32, 'metal', OSC);
  ventana('frente', 11.0, 13.2, 1.02, 3.5, 1.2, {vidrio: 0x47535a, marco: 0x1d1a19, nx: 3});
  caja(11.95, 12.01, 1.8, 2.5, 1.08, 1.2, 'metal', 0xb8b4aa);
  ventana('frente', 13.7, 14.8, 1.5, 3.5, 1.3, {vidrio: 0x56636a, marco: MARCO, nx: 4, ny: 5, grosor: 0.05});
  ventana('frente', 15.1, 16.3, 2.7, 3.5, 1.3, {vidrio: 0x75858f, marco: MARCO, nx: 2});
  // wall lamps
  for (const x of [5.4, 10.65]) {
    caja(x - 0.03, x + 0.03, 2.75, 2.81, 1.05, 1.32, 'metal', OSC);
    caja(x - 0.13, x + 0.13, 2.81, 3.07, 0.98, 1.24, 'liso', 0xe9e6da);
  }

  // ---------- Two-storey wing on the right ----------
  caja(16.5, 19.85, 0, Y1, 0.4, 13.1, 'ladrillo', LAD);
  caja(16.5, 19.85, Y1, 7.3, 0.1, 13.1, 'liso', OCRE);
  sof(16.5, 19.85, 0.1, 0.4, Y1 - 0.01, OCRE2);
  ventana('frente', 16.8, 19.5, 4.9, 6.8, 0.1, {vidrio: 0xc3c9ca, marco: MARCO, nx: 3});
  ventana('frente', 16.8, 18.0, 2.7, 3.5, 0.4, {vidrio: 0x75858f, marco: MARCO, nx: 2});
  ventana('frente', 18.3, 19.5, 2.7, 3.5, 0.4, {vidrio: 0x75858f, marco: MARCO, nx: 2});
  techo(16.5, 19.85, 0.1, 13.1, 7.32, 'concreto', GRIS);
  caja(16.5, 19.85, 7.3, 7.6, 0.1, 0.3, 'liso', OCRE);
  caja(19.65, 19.85, 7.3, 7.6, 0.3, 13.1, 'liso', OCRE);
  caja(16.5, 19.65, 7.3, 7.6, 12.9, 13.1, 'liso', OCRE);
  pano('der', 0.4, 13.1, 0, Y1, 19.86, 'ladrillo', LAD2);

  // ---------- Right side ----------
  caja(16.4, 16.56, 20.2, 21.5, 2, 13.2, 'liso', OCRE);
  for (let k = 2; k < 6; k++) {
    const y = base(k);
    ventana('der', 3.4, 4.5, y + 0.8, y + 2.0, 16.5, {vidrio: vid(1, k), marco: MARCO, nx: 2});
    ventana('der', 8.6, 9.7, y + 0.8, y + 2.0, 16.5, {vidrio: vid(3, k), marco: MARCO, nx: 2});
  }
  for (let k = 0; k < 6; k++) {
    const y = base(k);
    ventana('der', 15.0, 17.4, y + 0.65, y + 2.15, 15.1, {vidrio: vid(2, k), marco: MARCO, nx: 3});
    for (let i = 0; i < 4; i++) {
      const z = 20.8 + i * 4;
      ventana('der', z, z + 2.3, y + 0.65, y + 2.15, 16.7, {vidrio: vid(i, k), marco: MARCO, nx: 2});
    }
    // side of the rear block facing the street
    ventana('frente', 15.5, 16.4, y + 0.8, y + 2.0, 19.3, {vidrio: vid(4, k), marco: MARCO});
  }
  caja(16.6, 16.77, 20.4, 21.5, 19.3, 36.4, 'liso', OCRE);
  caja(15.0, 15.16, 20.4, 21.5, 13.2, 19.3, 'liso', OCRE);
  caja(15.1, 16.77, 20.4, 21.5, 19.22, 19.42, 'liso', OCRE);

  // ---------- Back ----------
  for (let k = 0; k < 6; k++) {
    const y = base(k);
    for (let i = 0; i < 5; i++) {
      const x = 0.7 + i * 3.2;
      ventana('fondo', x, x + 2.4, y + 0.65, y + 2.15, 36.4, {vidrio: vid(i, k), marco: MARCO, nx: 2});
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 1.2 + i * 4;
    ventana('fondo', x, x + 2.2, 1.0, 3.2, 36.4, {vidrio: 0x75858f, marco: MARCO, nx: 2});
  }
  caja(0, 16.77, 20.4, 21.5, 36.25, 36.45, 'liso', OCRE);

  // ---------- Left party wall and roof ----------
  caja(0, 0.2, TOP, 21.5, 0.75, 36.3, 'concreto', GRIS);
  techo(0.2, 9.2, 0.75, 13.2, 21.03, 'concreto', GRIS);
  techo(9.2, 16.4, 2, 13.2, 21.03, 'concreto', GRIS);
  techo(0.2, 15.0, 13.2, 19.3, 21.03, 'concreto', GRIS);
  techo(0.2, 16.6, 19.3, 36.25, 21.03, 'concreto', GRIS);
  caja(15.0, 16.5, TOP, 21.5, 13.0, 13.2, 'liso', OCRE);
  // stair and lift housing, rooflights
  caja(5.5, 9.8, TOP, 22.6, 14.2, 18.4, 'ladrillo', LAD2);
  techo(5.5, 9.8, 14.2, 18.4, 22.62, 'concreto', CONC);
  pano('frente', 7.0, 7.9, 21.03, 22.45, 14.18, 'metal', 0x5a5752);
  caja(3.0, 4.6, TOP, 21.35, 7, 8.6, 'vidrio', 0x8d9ca5);
  caja(7.0, 8.6, TOP, 21.35, 26, 27.6, 'vidrio', 0x8d9ca5);
  // corner antenna
  caja(0.2, 0.26, 21.5, 22.9, 0.55, 0.61, 'metal', 0x6d6a66);
  caja(0.03, 0.55, 22.45, 22.49, 0.56, 0.6, 'metal', 0x6d6a66);
}
