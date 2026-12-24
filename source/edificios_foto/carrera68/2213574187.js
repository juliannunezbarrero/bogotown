export const medidas = { ancho: 9.0, fondo: 22.1, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 3.9;   // upper facade and shutter plane
  const S = 4.75;  // recessed shopfront plane
  const W = 8.7;   // width of the upper block
  const NEGRO = 0x2b2b2d, NEGRO2 = 0x37373a, GRISOSC = 0x434344;
  const BEIGE = 0xb9b0a0, JUNTA = 0xa39a8b, NARANJA = 0xb4704e;
  const ALU = 0xb9bcbc, VID = 0x46525a;

  // ---------- Massing ----------
  caja(0, W, 0, 6.1, S, 17, 'concreto', NEGRO);
  caja(0.02, 8.9, 0, 8.4, 5.3, 17, 'concreto', GRISOSC);
  caja(0, W, 6.1, 14.2, F + 0.35, 11, 'concreto', NEGRO2);
  caja(0, W, 8.3, 12.4, 11, 13, 'concreto', NEGRO2);
  caja(0, W, 8.3, 10.2, 13, 15.6, 'concreto', NEGRO2);
  caja(0.02, 8.9, 0, 4.5, 17, 21.95, 'concreto', NEGRO);
  caja(0, W, 6.1, 14.2, F, F + 0.35, 'concreto', BEIGE);

  // Roof surfaces
  techo(0.15, W - 0.15, F + 0.3, 10.9, 14.22, 'concreto', 0x77756f);
  techo(0.15, W - 0.15, 11.05, 12.9, 12.42, 'concreto', 0x6d6b67);
  techo(0.15, W - 0.15, 13.05, 15.5, 10.22, 'concreto', 0x6d6b67);
  techo(0.15, 8.75, 15.65, 16.9, 8.42, 'concreto', 0x6d6b67);
  techo(0.15, 8.75, 17.05, 21.8, 4.52, 'concreto', 0x74726d);

  // ---------- Upper facade ----------
  caja(0, 0.4, 6.1, 14.2, F - 0.07, F + 0.3, 'ladrillo', NARANJA);
  caja(W - 0.4, W, 6.1, 14.2, F - 0.07, F + 0.3, 'ladrillo', NARANJA);
  caja(0.4, W - 0.4, 6.1, 6.2, F - 0.04, F + 0.1, 'concreto', JUNTA);

  // Fine cladding joints
  for (let i = 1; i < 14; i++) {
    const y = 6.2 + i * 0.57;
    pano('frente', 3.68, W - 0.4, y, y + 0.015, F - 0.008, 'liso', JUNTA);
  }
  [5.98, 8.14].forEach(x => pano('frente', x, x + 0.015, 6.2, 14.1, F - 0.008, 'liso', JUNTA));

  // Dark curtain wall, three storeys high
  ventana('frente', 0.42, 3.65, 6.5, 13.35, F, {
    vidrio: 0x29333b, marco: 0x33373a, grosor: 0.06, saliente: 0.05, nx: 5, ny: 9
  });
  // Opening sashes in the curtain wall
  [[8.15, 8.85], [10.45, 11.1], [12.35, 13.05]].forEach(r =>
    ventana('frente', 1.72, 2.98, r[0], r[1], F - 0.04, {
      vidrio: 0x202930, marco: 0x4b5052, grosor: 0.05, saliente: 0.05
    }));
  caja(1.75, 2.95, 10.48, 10.55, F - 0.2, F, 'metal', 0x9da2a4);

  // 2 x 3 windows with lower sash and safety bars
  const filas = [[7.3, 8.75], [9.75, 11.25], [12.1, 13.65]];
  const cols = [[3.95, 5.38], [6.62, 8.02]];
  filas.forEach((f, j) => cols.forEach((c, i) => {
    const cortina = j === 1 || (j === 2 && i === 1);
    ventana('frente', c[0], c[1], f[0], f[1], F, {
      vidrio: cortina ? 0x8d918e : VID, marco: ALU, grosor: 0.06, saliente: 0.05
    });
    const yt = f[0] + 0.5;
    caja(c[0], c[1], yt, yt + 0.06, F - 0.07, F, 'metal', ALU);
    caja(c[0], c[1], f[0] + 0.26, f[0] + 0.29, F - 0.08, F, 'metal', ALU);
    pano('frente', c[0] + 0.06, c[1] - 0.06, f[0] + 0.06, f[0] + 0.26, F - 0.025, 'vidrio', 0x2d363b);
    caja(c[0] - 0.06, c[1] + 0.06, f[0] - 0.07, f[0], F - 0.1, F, 'concreto', 0x8f887b);
  }));
  // Tilted open sash, lower right window
  inclinado(6.7, 7.94, 7.36, F - 0.3, 7.8, F - 0.02, 'vidrio', 0x7d898d);
  caja(6.68, 7.96, 7.33, 7.38, F - 0.32, F, 'metal', ALU);

  // ---------- Eave and roof railing ----------
  caja(0, 8.9, 14.2, 14.3, F - 0.7, F + 0.45, 'metal', 0x77736b);
  caja(0, 8.9, 14.14, 14.3, F - 0.75, F - 0.67, 'metal', 0x4b4844);
  for (let i = 0; i <= 8; i++) {
    const x = 0.1 + i * 1.06;
    caja(x, x + 0.05, 14.1, 14.2, F - 0.68, F, 'metal', 0x45423f);
  }
  baranda('frente', 0.05, 8.85, 14.3, F - 0.62, { alto: 0.65, color: 0x55524e, cada: 0.2 });
  // Side and back parapets
  caja(0, 0.15, 14.2, 14.45, F + 0.45, 11, 'concreto', NEGRO2);
  caja(W - 0.15, W, 14.2, 14.45, F + 0.45, 11, 'concreto', NEGRO2);
  caja(0.15, W - 0.15, 14.2, 14.45, 10.85, 11, 'concreto', NEGRO2);

  // ---------- Second-floor shopfront ----------
  caja(0, 8.8, 2.55, 2.85, F + 0.25, S + 0.05, 'concreto', 0x8a5a45);
  [[0, 0.4], [3.75, 4.1], [8.4, 8.7]].forEach(c =>
    caja(c[0], c[1], 2.5, 6.1, S - 0.22, S + 0.1, 'liso', 0x242427));
  caja(0.4, 8.4, 5.95, 6.1, S - 0.2, S + 0.1, 'liso', 0x242427);
  ventana('frente', 0.45, 3.72, 2.9, 5.93, S, {
    vidrio: 0x5b6d6b, marco: 0x3a3d3e, grosor: 0.07, nx: 2, ny: 1
  });
  // Small graffiti-style banner
  aviso('frente', 2.2, 3.68, 5.1, 5.88, S - 0.08, 'AR', { fondo: 0xd5d6d6, tinta: 0x3a3a42 });

  // Traffic-sign decals on the glass
  pano('frente', 2.45, 3.66, 3.0, 4.9, S - 0.07, 'liso', 0x25282b);
  const rombo = (x, y, r, col) => cuad(
    [x - r, y, S - 0.09], [x, y - r, S - 0.09], [x + r, y, S - 0.09], [x, y + r, S - 0.09], 'liso', col);
  rombo(2.78, 4.5, 0.27, 0xe2b522);
  rombo(2.78, 3.4, 0.27, 0xd2542c);
  rombo(3.34, 3.4, 0.27, 0xe2b522);
  aviso('frente', 3.12, 3.55, 4.3, 4.75, S - 0.09, 'P', { fondo: 0x2660a8, tinta: 0xffffff });
  aviso('frente', 3.12, 3.55, 3.8, 4.15, S - 0.09, 'PARE', { fondo: 0xc23530, tinta: 0xffffff });

  // Large AUTORANGEL banner
  caja(4.15, 8.36, 2.92, 5.93, S - 0.12, S + 0.05, 'liso', 0x27323c);
  const B = S - 0.135;
  // steering wheel / car image, right-hand side
  pano('frente', 6.25, 8.3, 3.55, 4.72, B, 'liso', 0x56636c);
  cuad([6.7, 3.75, B - 0.01], [7.0, 3.6, B - 0.01], [8.1, 4.45, B - 0.01], [7.8, 4.65, B - 0.01], 'liso', 0x171b20);
  cuad([7.2, 4.5, B - 0.012], [7.35, 4.65, B - 0.012], [8.2, 3.85, B - 0.012], [8.0, 3.7, B - 0.012], 'liso', 0x8f999e);
  // white header with pitched red outline
  cuad([4.2, 5.35, B], [8.3, 5.35, B], [6.8, 5.88, B], [5.7, 5.88, B], 'liso', 0xe4e4e4);
  cuad([4.2, 5.35, B - 0.01], [4.2, 5.43, B - 0.01], [5.7, 5.92, B - 0.01], [5.7, 5.85, B - 0.01], 'liso', 0xb92f33);
  cuad([8.3, 5.35, B - 0.01], [8.3, 5.43, B - 0.01], [6.8, 5.92, B - 0.01], [6.8, 5.85, B - 0.01], 'liso', 0xb92f33);
  aviso('frente', 5.15, 7.35, 5.45, 5.72, B - 0.02, 'CENTRO DE ENSEÑANZA AUTOMOVILÍSTICA', { fondo: 0xe4e4e4, tinta: 0x25272c });
  aviso('frente', 4.2, 6.75, 4.92, 5.42, B - 0.02, 'AUTORANGEL', { fondo: 0xe4e4e4, tinta: 0x214d9b });
  aviso('frente', 6.75, 8.3, 4.92, 5.42, B - 0.02, 'S.A.S.', { fondo: 0xe4e4e4, tinta: 0xb92f33 });
  aviso('frente', 4.2, 5.9, 4.68, 4.9, B - 0.02, '319 593 4438', { fondo: 0x27323c, tinta: 0xffffff });
  aviso('frente', 4.55, 5.2, 4.22, 4.62, B - 0.02, 'A2', { fondo: 0x3f6683, tinta: 0xffffff });
  aviso('frente', 4.3, 4.9, 3.77, 4.17, B - 0.02, 'B1', { fondo: 0x3f6683, tinta: 0xffffff });
  aviso('frente', 4.98, 5.58, 3.77, 4.17, B - 0.02, 'C1', { fondo: 0x3f6683, tinta: 0xffffff });
  ['TEÓRICAS', 'PRÁCTICAS', 'TALLER'].forEach((t, i) =>
    aviso('frente', 5.75 + i * 0.86, 6.5 + i * 0.86, 3.72, 3.9, B - 0.025, t, { fondo: 0x4b7da0, tinta: 0xffffff }));
  aviso('frente', 4.25, 6.2, 3.5, 3.7, B - 0.02, 'INCLUYE CLASES', { fondo: 0x27323c, tinta: 0xffffff });
  aviso('frente', 4.25, 6.8, 3.26, 3.47, B - 0.02, 'ASESORAMIENTO EN CURSOS', { fondo: 0x27323c, tinta: 0xd5dade });
  aviso('frente', 4.25, 8.25, 2.97, 3.23, B - 0.02, 'COMUNÍCATE AL: 319 593 4438', { fondo: 0x1d252d, tinta: 0xffffff });

  // ---------- Ground floor: black shutters and entrance ----------
  caja(0, 3.55, 0, 2.5, F + 0.05, S + 0.05, 'metal', 0x1f2022);
  caja(4.55, 8.8, 0, 2.5, F + 0.05, S + 0.05, 'metal', 0x1f2022);
  caja(3.55, 4.55, 2.2, 2.5, F + 0.05, S + 0.05, 'metal', 0x1f2022);
  caja(0, 8.85, 2.45, 2.58, F - 0.05, S + 0.05, 'metal', 0x2d2d2f);
  caja(0, 8.8, 0, 0.1, F, S + 0.05, 'concreto', 0x55524e);
  // Slats
  for (let i = 0; i < 14; i++) {
    const y = 0.18 + i * 0.16;
    caja(0.12, 3.45, y, y + 0.05, F + 0.015, F + 0.06, 'metal', 0x303134);
    caja(4.68, 8.68, y, y + 0.05, F + 0.015, F + 0.06, 'metal', 0x303134);
  }
  [0, 1.75, 3.45, 4.55, 6.6, 8.68].forEach(x =>
    caja(x, x + 0.12, 0, 2.47, F, F + 0.08, 'metal', 0x29292b));
  // Recessed entrance door
  pano('frente', 3.55, 4.55, 0.1, 2.2, S - 0.02, 'metal', 0x111113);
  ventana('frente', 3.7, 4.4, 1.2, 2.1, S - 0.02, { vidrio: 0x20272b, marco: 0x2c2d2f, grosor: 0.05 });
  // Signs on the shutters
  aviso('frente', 5.75, 6.95, 1.0, 1.75, F - 0.01, 'SE ARRIENDA 3223483505', { fondo: 0xe3e7ec, tinta: 0x24509a });
  aviso('frente', 2.95, 3.35, 2.0, 2.35, F - 0.01, 'AVISO', { fondo: 0xd8d6c5, tinta: 0x333333 });
  aviso('frente', 4.85, 5.2, 1.95, 2.35, F - 0.01, 'AVISO', { fondo: 0xe5e2d2, tinta: 0x7a5a20 });
  [0.2, 8.15].forEach(x => aviso('frente', x, x + 0.26, 2.05, 2.31, F - 0.01, '!', { fondo: 0xe0b72a, tinta: 0x222222 }));
  // Thin posts above the enclosure
  [0.3, 2.5, 4.6, 6.6, 8.5].forEach(x =>
    caja(x, x + 0.04, 2.55, 3.2, F + 0.03, F + 0.07, 'metal', 0x303030));
  caja(0.3, 8.54, 3.14, 3.17, F + 0.035, F + 0.065, 'metal', 0x303030);

  // ---------- Right side ----------
  [6.3, 8.7].forEach(z => caja(W - 0.05, W + 0.14, 8.4, 14.2, z, z + 0.3, 'concreto', 0x29292b));
  caja(W - 0.05, W + 0.05, 11.1, 11.22, F + 0.4, 11, 'concreto', 0x303033);
  ventana('der', 9.5, 9.95, 10.6, 11.1, W, { vidrio: 0x7e8788, marco: 0x75777a, grosor: 0.05 });
  ventana('der', 10.3, 10.75, 10.6, 11.1, W, { vidrio: 0x7e8788, marco: 0x75777a, grosor: 0.05 });
  // Openings along the top of the low party wall
  [[9.0, 9.35], [11.0, 11.5], [12.4, 13.3], [14.4, 14.9]].forEach(h =>
    pano('der', h[0], h[1], 7.7, 8.15, 8.915, 'liso', 0x101012));
  // Formwork seams
  [2.8, 5.6].forEach(y => pano('der', 5.3, 17, y, y + 0.03, 8.912, 'liso', 0x353537));

  // ---------- Left side ----------
  [6.4, 8.8].forEach(z => pano('izq', z, z + 0.3, 6.1, 14.2, -0.0, 'liso', 0x242426));

  // ---------- Back ----------
  ventana('fondo', 1.2, 2.7, 12.65, 13.75, 11, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 5.9, 7.4, 12.65, 13.75, 11, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 1.2, 2.7, 10.6, 11.8, 13, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 5.9, 7.4, 10.6, 11.8, 13, { vidrio: VID, marco: ALU, nx: 2 });
  rejilla(0.7, 8.2, 5.1, 7.5, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 17, { vidrio: VID, marco: ALU, nx: 2 }), { margenX: 0.45, margenY: 0.45 });
  ventana('fondo', 1.0, 2.8, 1.2, 2.6, 21.95, { vidrio: VID, marco: ALU, nx: 2 });
  pano('fondo', 5.8, 6.8, 0, 2.2, 21.97, 'metal', 0x4a4c4e);

  // ---------- Rooftop equipment ----------
  // White cabinet on a plinth
  caja(6.5, 7.5, 14.2, 14.7, 7.2, 8.1, 'concreto', 0x77756f);
  caja(6.6, 7.4, 14.7, 15.9, 7.25, 8.05, 'liso', 0xc9c8c2);
  // Telecom mast: three legs, braces and panel antennas
  const patas = [[4.0, 9.2], [5.0, 9.2], [4.5, 10.0]];
  patas.forEach(p => caja(p[0] - 0.04, p[0] + 0.04, 14.2, 17.2, p[1] - 0.04, p[1] + 0.04, 'metal', 0x8c8f90));
  [14.9, 15.7, 16.5, 17.1].forEach(y => {
    caja(3.96, 5.04, y, y + 0.05, 9.17, 9.23, 'metal', 0x8c8f90);
    caja(4.46, 4.54, y, y + 0.05, 9.17, 10.04, 'metal', 0x8c8f90);
  });
  for (let k = 0; k < 3; k++) {
    const y = 14.25 + k * 0.85;
    cuad([4.0, y, 9.2], [4.05, y, 9.2], [5.0, y + 0.8, 9.2], [4.95, y + 0.8, 9.2], 'metal', 0x8c8f90);
  }
  caja(3.4, 5.6, 16.0, 16.06, 9.16, 9.24, 'metal', 0x8c8f90);
  caja(3.4, 5.6, 16.8, 16.86, 9.16, 9.24, 'metal', 0x8c8f90);
  caja(3.25, 3.52, 15.5, 17.4, 9.05, 9.25, 'liso', 0xc6c8c6);
  caja(5.48, 5.75, 15.5, 17.4, 9.05, 9.25, 'liso', 0xc6c8c6);
  caja(4.37, 4.63, 15.4, 17.1, 9.98, 10.18, 'liso', 0xc6c8c6);
  caja(4.485, 4.515, 17.1, 18.2, 9.185, 9.215, 'metal', 0x77797a);
}
