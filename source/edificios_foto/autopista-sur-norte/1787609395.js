export const medidas = { ancho: 18.8, fondo: 33.8, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9bea8, BEIGE2 = 0xb8ac96, JUNTA = 0x9c917d;
  const LAMA = 0x9aa3b2, OSCURO = 0x2b3242, GRIS = 0x858c94, MARCO = 0x5f676f;
  const VID = 0x8397a5, VIDOSC = 0x35444c, AMAR = 0xb5aa88, MORADO = 0x4b2b4c, AMARILLO = 0xf0b41c;
  const Y0 = 4.4, H = 3.45, N = 7, YT = Y0 + H * N; // 28.55

  // ---------- MASSING ----------
  // main tower body
  caja(1.5, 13.6, 0, 29.4, 1.5, 28.3, 'concreto', BEIGE);
  // tall light pier between the glass box and the louvre screen
  caja(1.5, 2.6, 29.4, 30.4, 1.5, 4.2, 'concreto', BEIGE);
  // left glass volume (upper floors) over a slightly recessed ground floor
  caja(0.3, 1.6, Y0, 29.4, 2.6, 28.2, 'liso', 0x737b82);
  caja(0.5, 1.6, 0, Y0, 2.7, 28.1, 'concreto', BEIGE);
  // rear wing, seen from the street above the low annex
  caja(1.45, 18.75, 0, 28.7, 26, 33.6, 'concreto', BEIGE);
  // low annex on the right, with terrace
  caja(13.6, 18.75, 0, 4.9, 1.55, 26, 'concreto', BEIGE);
  caja(18.45, 18.75, 4.9, 7.0, 1.55, 26, 'concreto', BEIGE2);

  // ---------- LOUVRE SCREEN ----------
  caja(2.4, 13.7, Y0, 29.7, 0.4, 1.6, 'liso', OSCURO);
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    pano('frente', 2.7, 13.0, y + 0.5, y + H - 0.25, 0.38, 'vidrio', 0x3c485c);
  }
  // support posts behind the louvres
  for (let i = 0; i <= 8; i++) {
    const x = 2.5 + i * 1.33;
    caja(x, x + 0.07, Y0, 28.6, 0.24, 0.42, 'metal', 0x4a5262);
  }
  const NL = 81, paso = (28.6 - Y0) / NL;
  for (let i = 0; i < NL; i++) {
    const y = Y0 + i * paso;
    caja(2.22, 13.88, y, y + 0.165, 0.16, 1.52, 'metal', LAMA);
    // longer return on the right side
    caja(13.55, 13.88, y, y + 0.165, 1.52, 3.0, 'metal', LAMA);
  }
  pano('der', 1.6, 3.0, Y0, 28.6, 13.64, 'liso', OSCURO);
  // corner trims and the vertical slit near the right edge
  caja(2.2, 2.3, Y0, 30.0, 0.13, 0.24, 'metal', 0x3d4452);
  caja(13.8, 13.9, Y0, 30.0, 0.13, 0.24, 'metal', 0x59616f);
  caja(13.28, 13.36, Y0, 28.6, 0.13, 0.24, 'metal', 0xc3cad3);
  caja(13.36, 13.44, Y0, 28.6, 0.13, 0.24, 'liso', OSCURO);
  // soffit edge
  caja(2.2, 13.9, 4.22, Y0, 0.13, 1.6, 'metal', 0x5c636d);
  // side louvres beside the crown sign
  for (let i = 0; i < 5; i++) {
    const y = 28.62 + i * 0.28;
    caja(2.22, 2.75, y, y + 0.15, 0.2, 1.52, 'metal', LAMA);
    caja(13.4, 13.88, y, y + 0.15, 0.2, 3.0, 'metal', LAMA);
  }
  // crown sign
  const AZUL = 0x5877ad;
  caja(2.65, 13.45, 28.6, 29.85, 0.13, 0.45, 'liso', AZUL);
  aviso('frente', 3.75, 5.8, 28.75, 29.7, 0.11, 'salud', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 5.9, 7.6, 28.8, 29.35, 0.11, 'Colsubsidio', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 8.0, 13.2, 28.75, 29.65, 0.11, 'Clínica Cardiovascular', {fondo: AZUL, tinta: 0xffffff});
  cuad([2.85, 29.22, 0.1], [3.25, 29.7, 0.1], [3.65, 29.7, 0.1], [3.25, 29.22, 0.1], 'liso', AMARILLO);
  cuad([2.85, 29.22, 0.1], [3.25, 29.22, 0.1], [3.65, 28.75, 0.1], [3.25, 28.75, 0.1], 'liso', 0xe39a16);

  // ---------- LEFT GLASS VOLUME ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    // slab band wrapping the corner
    caja(0.12, 1.55, y - 0.02, y + 0.32, 2.45, 28.28, 'metal', GRIS);
    // long curtain wall
    ventana('izq', 2.65, 28.15, y + 0.32, y + H - 0.02, 0.3,
      {vidrio: f === 0 ? 0x71877f : VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 20, ny: 1});
    // yellowish return facing the street
    ventana('frente', 0.32, 1.5, y + 0.32, y + 2.5, 2.6,
      {vidrio: AMAR, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    ventana('frente', 0.32, 1.5, y + 2.5, y + H - 0.02, 2.6,
      {vidrio: 0x82745f, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  }
  // opened sashes scattered over the curtain wall [floor, bay]
  const abiertas = [[0, 11], [0, 12], [0, 15], [2, 8], [3, 7], [3, 10], [3, 13], [4, 8], [4, 17],
    [5, 7], [5, 8], [5, 14], [6, 6], [6, 11], [6, 18]];
  for (const [f, b] of abiertas) {
    const w = 25.5 / 20, z = 2.65 + b * w, y = Y0 + f * H + 2.2;
    cuad([0.25, y + 0.55, z + 0.05], [0.25, y + 0.55, z + w - 0.05],
      [0.03, y, z + w - 0.05], [0.03, y, z + 0.05], 'vidrio', 0xb9c7d0);
  }
  // crown band with lettering
  const BANDA = 0x8791a0;
  caja(0.12, 1.55, YT, 29.6, 2.45, 28.28, 'metal', BANDA);
  aviso('izq', 3.2, 13.2, YT + 0.12, 29.5, 0.1, 'Clínica Cardiovascular', {fondo: BANDA, tinta: 0xf4f6f8});
  aviso('izq', 21.2, 26.6, YT + 0.12, 29.5, 0.1, 'salud Colsubsidio', {fondo: BANDA, tinta: 0xf4f6f8});
  cuad([0.09, 29.05, 27.8], [0.09, 29.45, 27.4], [0.09, 29.05, 26.95], [0.09, 28.7, 27.4], 'liso', AMARILLO);

  // ---------- GROUND FLOOR, LEFT SIDE ----------
  ventana('izq', 3.6, 8.6, 0.7, 3.5, 0.5, {vidrio: 0x55666a, marco: 0xb9bdbd, nx: 4, ny: 1});
  caja(0.32, 0.52, 3.55, 4.2, 3.4, 8.8, 'liso', MORADO);
  aviso('izq', 3.6, 8.6, 3.6, 4.15, 0.3, 'droguería Colsubsidio', {fondo: MORADO, tinta: 0xf6e7c0});
  ventana('izq', 9.2, 16.8, 0.7, 3.7, 0.5, {vidrio: 0x55666a, marco: 0x7d8385, nx: 6, ny: 1});
  ventana('izq', 18.6, 21.8, 0.05, 3.3, 0.5, {vidrio: VIDOSC, marco: 0x7d8385, nx: 4, ny: 1});
  caja(0.1, 0.55, 3.35, 3.55, 18.3, 22.1, 'metal', GRIS);
  ventana('izq', 23.4, 27.2, 0.9, 3.5, 0.5, {vidrio: 0x55666a, marco: 0x7d8385, nx: 3, ny: 1});
  caja(0.15, 0.52, 0, 0.55, 3.2, 17.2, 'concreto', 0x474a50);
  ventana('frente', 0.65, 1.4, 1.0, 3.4, 2.7, {vidrio: 0x55666a, marco: 0xb9bdbd});

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  // stone joints
  for (let j = 1; j <= 4; j++) {
    const y = j * 0.88;
    pano('frente', 1.5, 2.25, y, y + 0.025, 1.49, 'liso', JUNTA);
    pano('frente', 10.3, 13.4, y, y + 0.025, 1.49, 'liso', JUNTA);
  }
  for (const x of [11.3, 12.4, 13.38]) pano('frente', x, x + 0.025, 0, 4.2, 1.485, 'liso', JUNTA);
  // pharmacy display window
  ventana('frente', 2.3, 5.8, 0.75, 3.6, 1.5, {vidrio: 0x9fb0b6, marco: 0xd5d8d8, nx: 4, ny: 1});
  pano('frente', 2.45, 5.65, 0.85, 1.35, 1.41, 'liso', 0xd9dcda);
  // entrance
  ventana('frente', 5.9, 10.2, 2.75, 3.6, 1.5, {vidrio: 0x5b6b70, marco: 0xc9cccc, nx: 4, ny: 1});
  ventana('frente', 5.9, 7.3, 0.05, 2.75, 1.5, {vidrio: 0x5b6b70, marco: 0xc9cccc, nx: 1, ny: 2});
  ventana('frente', 7.3, 9.1, 0.05, 2.75, 1.5, {vidrio: VIDOSC, marco: 0xc9cccc, nx: 2, ny: 1});
  ventana('frente', 9.1, 10.2, 0.05, 2.75, 1.5, {vidrio: 0x8fa0a6, marco: 0xc9cccc, nx: 1, ny: 3});
  // sign fascia
  caja(2.2, 10.25, 3.62, 4.22, 1.2, 1.55, 'liso', MORADO);
  aviso('frente', 5.0, 8.6, 3.66, 4.18, 1.18, 'droguería Colsubsidio', {fondo: MORADO, tinta: 0xf6e7c0});
  pano('frente', 2.25, 3.6, 3.66, 4.18, 1.18, 'liso', 0xd6a63a);
  cuad([2.65, 3.92, 1.16], [2.95, 4.13, 1.16], [3.25, 3.92, 1.16], [2.95, 3.71, 1.16], 'liso', 0xf6efe0);
  cuad([9.2, 3.66, 1.17], [9.6, 4.18, 1.17], [10.2, 4.18, 1.17], [10.2, 3.66, 1.17], 'liso', 0xd6a63a);
  // dark planters with small hoop rail
  caja(2.3, 5.8, 0, 0.6, 0.55, 1.52, 'concreto', 0x454952);
  caja(10.3, 13.85, 0, 0.6, 0.55, 1.52, 'concreto', 0x454952);
  techo(2.4, 5.7, 0.65, 1.45, 0.62, 'liso', 0x3d4a30);
  techo(10.4, 13.75, 0.65, 1.45, 0.62, 'liso', 0x3d4a30);
  baranda('frente', 2.35, 5.75, 0.6, 0.62, {alto: 0.32, color: 0x24272b, cada: 0.3});
  baranda('frente', 10.35, 13.8, 0.6, 0.62, {alto: 0.32, color: 0x24272b, cada: 0.3});

  // ---------- ANNEX ----------
  pano('frente', 13.9, 18.75, 0, 0.9, 1.53, 'concreto', 0x454952);
  ventana('frente', 13.95, 18.5, 1.05, 3.75, 1.55, {vidrio: 0xb4cbd0, marco: 0xd0d6d6, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1});
  pano('frente', 13.9, 18.75, 4.12, 4.16, 1.53, 'liso', JUNTA);
  for (const x of [15.1, 16.3, 17.5]) pano('frente', x, x + 0.025, 4.16, 4.9, 1.53, 'liso', JUNTA);
  techo(13.65, 18.45, 1.6, 26, 4.92, 'concreto', 0x8e8a82);
  baranda('frente', 13.95, 18.45, 4.9, 1.7, {alto: 1.05, color: 0xa9b0b5, cada: 0.7});
  // terrace equipment
  const equipos = [[14.3, 15.2, 1.4, 3.4], [15.5, 16.3, 1.5, 3.8], [16.6, 17.6, 2.0, 3.6], [14.6, 16.0, 1.6, 7.5], [16.4, 17.8, 1.8, 9.5]];
  for (const [a, b, h, z] of equipos) {
    caja(a, b, 4.9, 4.9 + h, z, z + 1.0, 'metal', 0xb9c0c4);
    pano('frente', a + 0.12, b - 0.12, 5.1, 4.75 + h, z - 0.02, 'liso', 0x7f888e);
  }

  // ---------- TOWER RIGHT SIDE ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    const yb = f === 0 ? 5.3 : y + 0.4;
    ventana('der', 5.2, 24.8, yb, y + H - 0.1, 13.6,
      {vidrio: 0x4d625f, marco: 0x3d474b, grosor: 0.06, saliente: 0.06, nx: 14, ny: 2});
    if (f > 0) caja(13.55, 13.78, y - 0.08, y + 0.38, 5.1, 24.9, 'metal', 0x6e777a);
  }

  // ---------- REAR WING, STREET FACE ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    const yb = f === 0 ? 5.3 : y + 0.75;
    ventana('frente', 13.95, 17.5, yb, y + H - 0.2, 26,
      {vidrio: VIDOSC, marco: 0x6b6152, nx: 4, ny: 2});
    if (f > 0) caja(13.65, 17.7, y - 0.12, y + 0.68, 25.85, 26.05, 'concreto', 0xd0c5af);
  }
  caja(17.7, 18.1, 4.9, 28.7, 25.8, 26.05, 'concreto', BEIGE2);
  // overhanging cornice
  caja(13.6, 18.78, 28.7, 29.0, 25.3, 33.7, 'concreto', 0x8b857a);
  caja(1.45, 13.6, 28.7, 29.4, 28.2, 33.7, 'concreto', BEIGE);

  // ---------- BACK AND REAR SIDES ----------
  rejilla(2.2, 18.0, Y0, YT, 5, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.3, 33.6, {vidrio: 0x52656c, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 7.5, 11.5, 0.05, 3.1, 33.6, {vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1});
  ventana('fondo', 2.6, 6.4, 1.1, 3.1, 33.6, {vidrio: 0x52656c, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 12.8, 17.6, 1.1, 3.1, 33.6, {vidrio: 0x52656c, marco: MARCO, nx: 3, ny: 1});
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    ventana('izq', 29.6, 32.4, y + 0.9, y + H - 0.3, 1.45, {vidrio: 0x52656c, marco: MARCO, nx: 2, ny: 1});
    // slab joints on the right party wall
    pano('der', 26, 33.6, y, y + 0.05, 18.765, 'liso', JUNTA);
  }

  // ---------- ROOF ----------
  techo(1.6, 13.5, 1.7, 28.2, 29.42, 'concreto', 0x86847f);
  techo(13.8, 18.6, 25.5, 33.5, 29.02, 'concreto', 0x86847f);
  // parapets
  caja(13.35, 13.6, 29.4, 30.0, 3.0, 28.3, 'concreto', BEIGE);
  caja(1.5, 1.7, 29.4, 29.9, 4.2, 28.3, 'concreto', BEIGE);
  caja(1.5, 13.6, 29.4, 29.9, 28.1, 28.3, 'concreto', BEIGE);
  caja(2.6, 13.6, 29.4, 29.9, 1.4, 1.65, 'concreto', BEIGE);
  // lift / plant room and equipment
  caja(5.2, 11.2, 29.4, 31.7, 14, 21, 'concreto', BEIGE2);
  caja(5.0, 11.4, 31.7, 31.9, 13.8, 21.2, 'concreto', 0x55575a);
  ventana('der', 15, 17.2, 30.1, 31.2, 11.2, {vidrio: 0x3c474c, marco: MARCO, nx: 2, ny: 1});
  rejilla(3.4, 12.2, 6, 11, 3, 2, (a0, a1, z0, z1) => {
    caja(a0, a1, 29.4, 30.5, z0, z1, 'metal', 0xaab0b3);
    techo(a0 + 0.3, a1 - 0.3, z0 + 0.3, z1 - 0.3, 30.52, 'liso', 0x565d62);
  }, {margenX: 0.5, margenY: 0.5});
  // antennas by the front pier
  caja(1.7, 1.76, 30.4, 32.4, 2.6, 2.66, 'metal', 0x555b60);
  caja(2.2, 2.26, 30.4, 31.5, 3.2, 3.26, 'metal', 0x555b60);
  caja(1.95, 2.0, 30.4, 31.2, 3.8, 3.85, 'metal', 0x555b60);
  caja(1.55, 1.95, 31.5, 31.55, 2.61, 2.65, 'metal', 0x555b60);
  // rear wing rooftop units
  caja(14.6, 15.8, 29.0, 30.1, 27, 28.2, 'metal', 0xb4babd);
  caja(16.3, 17.3, 29.0, 29.9, 27.2, 28.2, 'metal', 0xb4babd);
}
