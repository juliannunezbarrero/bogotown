export const medidas = { ancho: 27.5, fondo: 29.5, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, GRIS = 0x9a9ea6, GRISOSC = 0x646a74, CORN = 0xa9adb4;
  const NARANJA = 0xe2683a, AZUL = 0x3d95d6, ROSA = 0xee8f8c, LADR = 0x9c5a42, VERDE = 0x1d5b41;
  const OSC = 0x1b1c1f, BLANCO = 0xf0eeea, TERRA = 0x7d4d40, VID = 0x39434a;
  const XW = 8.3, XG = 16.8, XR = 27.25;
  // flat mural shape on the front plane
  const forma = (pts, z, col) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', col);

  // ===== LEFT BLACK VOLUME (blank wall, set back) =====
  caja(0.05, XW, 0, 5.45, 0.9, 25.4, 'liso', NEGRO);
  caja(0.05, XW, 5.45, 5.6, 0.85, 1.15, 'liso', 0x222327);
  caja(0.05, 0.3, 5.45, 5.6, 1.15, 25.4, 'liso', 0x222327);
  caja(0.3, XW, 5.45, 5.6, 25.15, 25.4, 'liso', 0x222327);
  techo(0.3, XW, 1.15, 25.15, 5.47, 'concreto', 0x74767a);
  pano('frente', 0.05, XW, 4.2, 4.23, 0.88, 'liso', 0x44464b);
  // large gate drawn on the black wall
  caja(3.1, 6.1, 0.05, 2.25, 0.86, 0.9, 'metal', 0x303136);
  for (const x of [3.1, 4.55, 6.07]) pano('frente', x, x + 0.03, 0.05, 2.25, 0.845, 'liso', 0x131417);
  pano('frente', 3.1, 6.1, 2.22, 2.25, 0.845, 'liso', 0x131417);
  caja(0.35, 0.85, 0.2, 0.75, 0.75, 0.9, 'metal', 0x222328);
  // rooftop equipment and leaning duct
  caja(4.0, 5.2, 5.45, 6.1, 4, 5.2, 'concreto', 0x8a8780);
  caja(6.4, 7.0, 5.45, 6.0, 5, 5.8, 'metal', 0x8d9094);
  cuad([7.75, 5.3, 0.84], [8.2, 5.3, 0.84], [7.75, 6.85, 0.84], [7.3, 6.85, 0.84], 'metal', 0x55585e);
  cuad([7.75, 5.3, 1.3], [8.2, 5.3, 1.3], [7.75, 6.85, 1.3], [7.3, 6.85, 1.3], 'metal', 0x55585e);
  cuad([7.75, 5.3, 0.84], [7.75, 5.3, 1.3], [7.3, 6.85, 1.3], [7.3, 6.85, 0.84], 'metal', 0x4b4e54);
  cuad([8.2, 5.3, 0.84], [8.2, 5.3, 1.3], [7.75, 6.85, 1.3], [7.75, 6.85, 0.84], 'metal', 0x4b4e54);
  cuad([7.3, 6.85, 0.84], [7.75, 6.85, 0.84], [7.75, 6.85, 1.3], [7.3, 6.85, 1.3], 'metal', 0x3c3f44);

  // ===== MAIN VOLUMES =====
  caja(XW, XR, 0, 2.5, 1.3, 25.4, 'concreto', 0x6e625b);
  caja(XW, XR, 2.5, 5.2, 0.4, 25.4, 'liso', GRIS);
  caja(XW, XR, 5.2, 6.2, 0.9, 25.4, 'liso', GRISOSC);
  caja(13.4, XR, 0, 5.4, 25.4, 29.1, 'liso', GRIS);
  techo(13.4, XR, 25.4, 29.1, 5.42, 'concreto', 0x7d7f82);

  // ===== WOW FACADE: upper skin with recessed windows =====
  caja(XW, XG, 5.05, 6.85, 0, 0.9, 'liso', NARANJA);
  caja(XW, XG, 2.5, 3.6, 0, 0.4, 'liso', NARANJA);
  caja(XW, 10.0, 3.6, 5.05, 0, 0.4, 'liso', AZUL);
  caja(10.75, 11.1, 3.6, 5.05, 0, 0.4, 'liso', NARANJA);
  caja(13.3, 13.65, 3.6, 5.05, 0, 0.4, 'liso', NARANJA);
  caja(15.9, XG, 3.6, 5.05, 0, 0.4, 'liso', ROSA);
  pano('frente', 10.0, 10.75, 3.6, 5.05, 0.38, 'liso', 0xb84c28);
  ventana('frente', 11.1, 13.3, 3.65, 5.0, 0.32, {vidrio: VID, marco: OSC, grosor: 0.08});
  ventana('frente', 13.65, 15.9, 3.65, 5.0, 0.32, {vidrio: VID, marco: OSC, grosor: 0.08});
  aviso('frente', 11.4, 13.0, 4.35, 4.7, 0.2, 'STAND UP SHOW', {fondo: 0x2d3338, tinta: 0xd8d8d8});

  // mural
  const m1 = -0.015, m2 = -0.03, m3 = -0.045;
  forma([[8.3, 5.05], [10.1, 5.05], [9.0, 5.75], [8.3, 6.85]], m1, AZUL);
  forma([[8.3, 2.5], [9.9, 2.5], [9.7, 3.6], [8.3, 3.6]], m1, AZUL);
  forma([[8.3, 2.55], [8.75, 2.5], [8.65, 3.3], [8.3, 3.7]], m2, ROSA);
  forma([[9.6, 5.05], [11.2, 5.05], [10.9, 5.45], [9.9, 5.6]], m2, 0xf39a4a);
  forma([[11.9, 5.15], [13.4, 5.1], [13.2, 5.6], [12.2, 5.65]], m1, 0xf08a35);
  forma([[13.0, 6.3], [15.4, 6.15], [15.7, 6.85], [12.6, 6.85]], m1, ROSA);
  forma([[14.1, 5.05], [15.6, 5.05], [15.3, 5.75], [14.3, 5.9]], m1, ROSA);
  forma([[10.4, 6.6], [12.2, 6.45], [12.5, 6.85], [10.2, 6.85]], m1, 0x34333c);
  // guitar and arm
  forma([[15.0, 5.45], [16.0, 5.3], [16.75, 5.95], [15.5, 6.2]], m2, 0x2f7fc4);
  forma([[15.2, 5.55], [15.95, 5.45], [16.45, 5.9], [15.55, 6.05]], m3, 0xc9e4f2);
  forma([[15.4, 6.0], [16.0, 5.75], [16.8, 6.35], [16.8, 6.65]], -0.055, 0x8a4a2e);
  forma([[15.9, 5.05], [16.8, 5.05], [16.8, 5.6], [16.2, 5.3]], m1, 0x25262d);
  // right column stripes
  forma([[16.1, 3.6], [16.8, 3.6], [16.8, 4.3], [16.3, 4.15]], m1, AZUL);
  forma([[15.9, 4.6], [16.8, 4.3], [16.8, 5.05], [15.9, 5.05]], m1, 0x55aede);
  for (let i = 0; i < 4; i++) pano('frente', 16.05 + i * 0.04, 16.6, 4.0 + i * 0.14, 4.07 + i * 0.14, m2, 'liso', BLANCO);
  // lower band
  forma([[10.0, 3.1], [13.0, 3.0], [13.5, 3.6], [10.5, 3.6]], m1, 0xef8a4a);
  forma([[12.9, 2.95], [15.0, 3.1], [14.7, 3.5], [13.2, 3.45]], m2, 0x25262d);
  forma([[14.7, 3.15], [16.8, 3.1], [16.8, 3.6], [15.2, 3.6]], m1, 0xe2574a);
  forma([[15.6, 3.15], [16.8, 3.12], [16.8, 3.35], [15.8, 3.4]], m2, AZUL);
  aviso('frente', 13.7, 14.6, 3.2, 3.42, m3, 'CANADA', {fondo: 0x25262d, tinta: 0xf39a4a});
  aviso('frente', 13.0, 14.0, 5.18, 5.42, m3, 'CANADA', {fondo: 0x3d95d6, tinta: 0xffffff});
  // small stars
  for (const s of [[8.65, 5.35], [10.2, 3.3], [11.5, 5.3], [14.6, 6.6], [9.9, 5.8]]) {
    forma([[s[0] - 0.13, s[1]], [s[0], s[1] - 0.13], [s[0] + 0.13, s[1]], [s[0], s[1] + 0.13]], -0.06, BLANCO);
  }
  // lettering
  aviso('frente', 8.85, 11.6, 5.75, 6.6, -0.07, 'WOW', {fondo: 0xd9623a, tinta: 0xffffff});
  aviso('frente', 12.6, 14.8, 5.7, 6.2, -0.07, 'SHOW', {fondo: 0xe2683a, tinta: 0xffffff});
  aviso('frente', 12.0, 14.6, 6.28, 6.62, -0.07, 'Restaurante Bar', {fondo: 0x34333c, tinta: 0xffffff});
  // theatre masks beside the name
  forma([[11.75, 5.75], [12.0, 5.55], [12.3, 5.75], [12.15, 6.1]], -0.075, 0xf2c14e);
  pano('frente', 11.9, 12.15, 5.72, 5.77, -0.085, 'liso', OSC);
  // poster
  caja(8.5, 9.85, 2.95, 4.9, -0.1, 0, 'metal', OSC);
  pano('frente', 8.58, 9.77, 3.03, 4.82, -0.115, 'liso', 0x26304a);
  aviso('frente', 8.65, 9.7, 4.35, 4.72, -0.13, 'MAGICA WOW', {fondo: 0x26304a, tinta: 0x7fd0f0});
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++)
    pano('frente', 8.67 + i * 0.27, 8.88 + i * 0.27, 3.45 + j * 0.43, 3.8 + j * 0.43, -0.13, 'liso', [0xc23b34, 0xe0a070, 0x3a6fb8, 0xd8b04a][(i + j * 2) % 4]);
  pano('frente', 8.7, 9.65, 3.1, 3.35, -0.13, 'liso', 0xb8322c);

  // ===== WOW GROUND FLOOR =====
  caja(XW, 10.1, 0, 2.5, 0, 1.3, 'liso', AZUL);
  pano('frente', 8.75, 9.85, 0.05, 2.15, -0.015, 'liso', 0x3388c8);
  for (const x of [8.73, 9.84]) pano('frente', x, x + 0.03, 0.05, 2.18, -0.025, 'liso', 0x1c4f7c);
  forma([[8.85, 0.7], [9.2, 0.45], [9.4, 0.95], [8.9, 1.45]], -0.03, 0xc8553a);
  forma([[9.3, 0.6], [9.65, 0.5], [9.8, 1.1], [9.25, 1.2]], -0.04, 0xf2d06a);
  pano('frente', 8.95, 9.05, 1.1, 1.17, -0.045, 'liso', OSC);
  pano('frente', 9.2, 9.3, 1.0, 1.07, -0.045, 'liso', OSC);
  pano('frente', 9.38, 9.47, 0.97, 1.03, -0.055, 'liso', OSC);
  pano('frente', 9.6, 9.69, 0.97, 1.03, -0.055, 'liso', OSC);
  pano('frente', 9.42, 9.65, 0.68, 0.76, -0.055, 'liso', OSC);
  forma([[9.3, 1.6], [9.75, 1.55], [9.7, 1.95], [9.4, 1.85]], -0.03, 0xf39a4a);
  caja(10.1, 10.6, 0, 2.5, 0, 1.3, 'ladrillo', LADR);
  // recessed restaurant front
  ventana('frente', 10.65, 13.0, 0.9, 2.45, 1.28, {vidrio: 0x22282a, marco: OSC, nx: 3});
  pano('frente', 10.6, 13.05, 0, 0.9, 1.27, 'ladrillo', LADR);
  caja(13.05, 13.5, 0, 2.5, 0.05, 0.5, 'liso', 0xd9d8d3);
  caja(13.5, 13.7, 0, 2.5, 0.3, 1.3, 'ladrillo', LADR);
  // Subway entrance
  ventana('frente', 13.72, 14.75, 0.05, 2.4, 0.6, {vidrio: 0x31403a, marco: 0x2a2c2d});
  ventana('frente', 14.75, 15.8, 0.05, 2.4, 0.6, {vidrio: 0x31403a, marco: 0x2a2c2d});
  caja(13.7, 15.85, 2.4, 2.5, 0.5, 1.3, 'metal', 0x2a2c2d);
  caja(13.7, 15.85, 0, 0.05, 0.5, 1.3, 'concreto', 0x77736c);
  aviso('frente', 14.0, 14.5, 1.75, 1.98, 0.5, 'Abierto', {fondo: 0x24453a, tinta: 0xffffff});
  pano('frente', 13.95, 14.6, 0.45, 1.6, 0.5, 'liso', 0x2c6b3d);
  pano('frente', 14.05, 14.5, 0.8, 1.15, 0.49, 'liso', 0xd9a545);
  caja(15.85, XG, 0, 2.5, 0, 1.3, 'ladrillo', LADR);
  pano('frente', 16.1, 16.6, 1.0, 1.9, -0.02, 'liso', 0xe8d8b8);
  pano('frente', 16.17, 16.53, 1.15, 1.55, -0.03, 'liso', 0xc8622f);
  // Subway signs
  caja(10.85, 12.95, 2.8, 3.4, -0.2, 0, 'metal', 0x16241d);
  aviso('frente', 10.9, 12.9, 2.84, 3.36, -0.215, 'SUBWAY', {fondo: 0x1d3a2a, tinta: 0xf2c21c});
  caja(14.1, 16.8, 2.65, 3.08, -0.12, 0, 'metal', VERDE);
  aviso('frente', 14.5, 16.4, 2.69, 3.04, -0.135, 'SUBWAY', {fondo: VERDE, tinta: 0xf2c21c});
  // green awning
  inclinado(9.95, 14.05, 2.35, -1.48, 2.85, -0.01, 'liso', 0x2a6b50);
  cuad([9.95, 2.34, -1.48], [14.05, 2.34, -1.48], [14.05, 2.83, -0.01], [9.95, 2.83, -0.01], 'liso', 0x1f5540);
  pano('frente', 9.95, 14.05, 2.15, 2.36, -1.485, 'liso', VERDE);
  cuad([11.0, 2.51, -1.05], [13.0, 2.51, -1.05], [13.0, 2.66, -0.6], [11.0, 2.66, -0.6], 'liso', 0xe6e4c8);
  cuad([9.95, 2.35, -1.48], [9.95, 2.85, -0.01], [9.95, 2.6, -0.01], [9.95, 2.15, -1.48], 'liso', VERDE);
  cuad([14.05, 2.35, -1.48], [14.05, 2.85, -0.01], [14.05, 2.6, -0.01], [14.05, 2.15, -1.48], 'liso', VERDE);
  for (const x of [10.15, 12.0, 13.8]) caja(x, x + 0.06, 0, 2.38, -1.44, -1.38, 'metal', 0xd0d2d2);
  // terrace enclosure
  caja(10.1, 14.0, 0, 0.06, -1.48, 1.3, 'concreto', 0x7b756d);
  caja(10.1, 14.0, 0, 0.35, -1.48, -1.3, 'metal', 0x565a59);
  caja(10.1, 10.25, 0, 0.35, -1.3, 0, 'metal', 0x565a59);
  caja(13.85, 14.0, 0, 0.35, -1.3, 0, 'metal', 0x565a59);
  baranda('frente', 10.1, 14.0, 0.35, -1.4, {alto: 0.85, color: 0x5a605c, vidrio: 0x4f6a4a});
  baranda('izq', -1.38, 0, 0.35, 10.17, {alto: 0.85, color: 0x5a605c, vidrio: 0x4f6a4a});
  baranda('der', -1.38, 0, 0.35, 13.93, {alto: 0.85, color: 0x5a605c, vidrio: 0x4f6a4a});
  const carteles = [[10.7, 0xe5c45a, 'POLLO'], [11.75, 0x2f8a3c, 'PROMO'], [12.8, 0x5e9a34, 'SUBWAY']];
  for (const c of carteles) {
    caja(c[0], c[0] + 0.85, 0.3, 1.18, -1.48, -1.44, 'liso', c[1]);
    aviso('frente', c[0] + 0.05, c[0] + 0.8, 0.88, 1.13, -1.49, c[2], {fondo: c[1], tinta: 0xffffff});
    pano('frente', c[0] + 0.15, c[0] + 0.7, 0.45, 0.78, -1.49, 'liso', 0xc98a3f);
  }
  for (let i = 0; i < 2; i++) {
    pano('der', -1.35 + i * 0.68, -0.72 + i * 0.68, 0.1, 1.25, 14.02, 'liso', i ? 0x202322 : 0x2f8a3c);
    pano('der', -1.25 + i * 0.68, -0.82 + i * 0.68, 0.35, 0.7, 14.035, 'liso', 0xd99a3a);
  }

  // ===== GREY SECTION: upper floor =====
  caja(XG, XR, 2.5, 3.85, 0, 0.4, 'liso', GRIS);
  caja(XG, 17.0, 3.85, 5.2, 0, 0.4, 'liso', GRIS);
  caja(19.6, 21.0, 3.85, 5.2, 0, 0.4, 'liso', GRIS);
  caja(26.0, XR, 3.85, 5.2, 0, 0.4, 'liso', GRIS);
  ventana('frente', 17.0, 19.6, 3.87, 5.18, 0.15, {vidrio: 0x2f3b40, marco: OSC, grosor: 0.09});
  aviso('frente', 17.35, 19.2, 4.72, 4.98, 0.04, 'ELLOS ESTAN AQUI', {fondo: 0x2c3639, tinta: 0xd8d8d8});
  aviso('frente', 17.4, 18.6, 4.0, 4.22, 0.04, 'Stand Up Show', {fondo: 0x2c3639, tinta: 0xd8d8d8});
  ventana('frente', 21.0, 26.0, 3.87, 5.18, 0.2, {vidrio: 0x7d7b70, marco: 0xb0aea6, grosor: 0.05, nx: 4});
  aviso('frente', 22.95, 24.1, 4.5, 4.85, 0.08, 'SE ARRIENDA', {fondo: 0xf0eeea, tinta: 0xc8332c});
  aviso('frente', 22.95, 24.1, 4.12, 4.5, 0.08, '314-2485954', {fondo: 0xf0eeea, tinta: 0x1a1a1a});
  // projecting cornice slab and set-back dark parapet
  caja(XG, 27.3, 5.2, 5.68, -0.4, 0.9, 'concreto', CORN);
  caja(XG, 27.3, 5.68, 5.72, -0.43, 0.9, 'liso', 0x8b8f96);
  caja(XG, XR, 5.7, 6.9, 0.88, 1.1, 'liso', GRISOSC);
  pano('frente', XG, XR, 6.84, 6.9, 0.865, 'metal', 0x4d525a);
  // service conduit
  caja(XG, XR, 3.12, 3.16, -0.04, 0, 'metal', 0x6f7379);

  // ===== CAFE (middle premises) =====
  caja(XG, 20.55, 2.55, 3.1, -0.06, 0, 'ladrillo', 0xb08a66);
  for (let i = 0; i < 18; i++) pano('frente', 16.86 + i * 0.205, 16.9 + i * 0.205, 2.57, 3.08, -0.07, 'liso', 0x8a674b);
  caja(17.75, 18.15, 2.65, 3.15, -0.16, -0.06, 'liso', 0xf0e6dc);
  caja(17.7, 18.2, 3.15, 3.35, -0.16, 0, 'liso', 0xf6f2ea);
  pano('frente', 17.82, 18.08, 2.72, 2.86, -0.17, 'liso', 0xc23a34);
  for (let i = 0; i < 5; i++) caja(18.35 + i * 0.22, 18.5 + i * 0.22, 2.8, 3.05, -0.12, -0.06, 'liso', 0xc23a34);
  inclinado(16.75, 20.6, 2.2, -1.4, 2.75, -0.07, 'liso', 0xa5a29f);
  cuad([16.75, 2.19, -1.4], [20.6, 2.19, -1.4], [20.6, 2.73, -0.07], [16.75, 2.73, -0.07], 'liso', 0x817e7b);
  pano('frente', 16.75, 20.6, 1.98, 2.21, -1.405, 'liso', 0x96928f);
  ventana('frente', 16.85, 19.2, 0.95, 2.45, 1.28, {vidrio: 0x4b3a2c, marco: 0x2c2420, nx: 2, ny: 2});
  caja(16.85, 19.2, 0, 0.95, 0.75, 1.3, 'ladrillo', 0x8a5038);
  caja(16.85, 19.2, 0.95, 1.02, 0.7, 1.3, 'liso', 0xc9a777);
  ventana('frente', 19.25, 20.5, 0.05, 2.45, 1.28, {vidrio: 0x26282a, marco: 0x2c2420});
  caja(19.3, 20.4, 0, 1.15, 0.5, 1.0, 'liso', 0x232426);

  // ===== RIGHT SHOP =====
  caja(20.5, 21.2, 0, 2.5, 0, 1.3, 'ladrillo', LADR);
  caja(26.6, XR, 0, 2.5, 0, 1.3, 'ladrillo', 0xa95d40);
  caja(20.55, XR, 2.42, 3.02, -0.08, 0, 'liso', TERRA);
  caja(21.2, 26.6, 2.38, 2.5, 0.25, 1.3, 'metal', OSC);
  caja(21.2, 26.6, 0, 0.08, 0.25, 1.3, 'concreto', 0x6d6a66);
  const cortes = [21.2, 22.75, 23.6, 25.45, 26.6];
  for (let i = 0; i < 4; i++) ventana('frente', cortes[i], cortes[i + 1], 0.08, 2.38, 0.45,
    {vidrio: i % 2 ? 0x30383c : 0x4b565b, marco: 0x18191b, grosor: i % 2 ? 0.11 : 0.06});
  for (const x of [23.42, 25.62]) caja(x, x + 0.04, 0.9, 1.4, 0.3, 0.45, 'metal', 0xb8babb);
  aviso('frente', 22.7, 23.5, 1.9, 2.15, 0.3, 'SE ARRIENDA', {fondo: 0xf0eeea, tinta: 0xc8332c});
  aviso('frente', 22.7, 23.5, 1.6, 1.9, 0.3, '310 609 8024', {fondo: 0xf0eeea, tinta: 0x1a1a1a});
  pano('frente', 23.75, 24.02, 1.6, 1.85, 0.33, 'liso', 0xe3c52f);

  // ===== RIGHT SIDE (pedestrian street) =====
  pano('der', 1.3, 25.4, 0, 2.5, 27.265, 'ladrillo', 0xa95d40);
  pano('der', 0, 29.1, 2.5, 2.95, 27.27, 'liso', TERRA);
  for (let i = 0; i < 5; i++) {
    const z = 3 + i * 4.5;
    ventana('der', z, z + 2.4, 3.8, 5.0, 27.25, {vidrio: 0x56636a, marco: 0x3a3d40, saliente: 0.04, nx: 2});
  }
  pano('der', 11.5, 12.7, 0, 2.2, 27.28, 'metal', 0x3b3e42);

  // ===== BACK =====
  for (let i = 0; i < 4; i++) {
    const x = 14.4 + i * 3.2;
    ventana('fondo', x, x + 1.8, 3.4, 4.6, 29.1, {vidrio: 0x56636a, marco: 0x4a4d50, saliente: 0.05, nx: 2});
  }
  pano('fondo', 18.8, 20.0, 0, 2.2, 29.12, 'metal', 0x4a4d50);
  ventana('fondo', 9.4, 11.6, 3.4, 4.6, 25.4, {vidrio: 0x56636a, marco: 0x4a4d50, nx: 2, saliente: 0.05});

  // ===== ROOF =====
  caja(XW, XW + 0.22, 6.2, 6.6, 0.9, 25.4, 'liso', GRISOSC);
  caja(XR - 0.22, XR, 6.2, 6.6, 1.1, 25.4, 'liso', GRISOSC);
  caja(XW + 0.22, XR - 0.22, 6.2, 6.6, 25.18, 25.4, 'liso', GRISOSC);
  techo(XW + 0.22, XR - 0.22, 0.95, 25.18, 6.22, 'concreto', 0x7b7d80);
  // low-pitched sheet roof hidden behind the parapets
  inclinado(9.2, 26.4, 6.23, 4, 6.75, 13, 'metal', 0x8b9094);
  inclinado(9.2, 26.4, 6.75, 13, 6.23, 22, 'metal', 0x81868a);
  for (const x of [9.2, 26.4]) cuad([x, 6.2, 4], [x, 6.2, 22], [x, 6.75, 13], [x, 6.75, 13], 'metal', 0x767b80);
  caja(22.5, 23.7, 6.2, 6.8, 2, 3.1, 'metal', 0xa2a5a7);
  caja(11.0, 12.0, 6.2, 6.75, 2, 3, 'metal', 0x96999b);
}
