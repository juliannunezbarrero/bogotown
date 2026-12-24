export const medidas = { ancho: 18.7, fondo: 11.7, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9adb3, OSC = 0x34373d, ROJO = 0xc9252a, NEGRO = 0x1d1e21, BLANCO = 0xd9dadb;
  const AMAR = 0xe8b71c, VID = 0x5d6b76, VOSC = 0x20272d, MARCO = 0xb9bdc0, TECHO = 0x8b9488;

  // round window made of a triangle fan
  function disco(cara, a, y, p, r, mat, col){
    const n = 12;
    const pt = (t, q) => cara === 'der'
      ? [p, y + q * Math.sin(t), a + q * Math.cos(t)]
      : [a + q * Math.cos(t), y + q * Math.sin(t), p];
    for (let i = 0; i < n; i += 2){
      const s = Math.PI * 2 / n;
      cuad(pt(0, 0), pt(i * s, r), pt((i + 1) * s, r), pt((i + 2) * s, r), mat, col);
    }
  }

  // ---------- MASSING ----------
  // ground floor (shop openings recessed)
  caja(0.3, 17.4, 0, 3.2, 1.0, 11.6, 'liso', GRIS);
  caja(0.3, 7.75, 0, 3.2, 0.3, 1.0, 'liso', NEGRO);
  caja(0.3, 15.9, 2.55, 3.2, 0, 1.0, 'liso', NEGRO);
  // second floor
  caja(0.3, 17.4, 3.2, 5.6, 0, 11.6, 'liso', GRIS);
  // third floor
  caja(0.3, 15.9, 5.6, 8.3, 0, 11.6, 'liso', GRIS);
  // red corner volume, two storeys
  caja(15.9, 18.5, 0, 5.6, 0, 9.55, 'liso', ROJO);
  // set-back red third floor on the corner
  caja(15.9, 17.6, 5.6, 7.25, 0.02, 7.5, 'liso', ROJO);
  // dark party side of the third floor
  pano('der', 0, 11.6, 5.6, 8.3, 15.93, 'liso', OSC);
  // rear attic block
  caja(12.5, 17.4, 5.6, 9.5, 4.5, 9.5, 'liso', OSC);
  caja(12.5, 17.4, 9.5, 10.1, 4.5, 4.7, 'liso', 0x7d8892);
  cuad([17.4, 9.5, 4.5], [17.4, 10.1, 4.5], [17.4, 9.5, 9.5], [17.4, 9.5, 9.5], 'liso', OSC);
  cuad([12.5, 9.5, 4.5], [12.5, 10.1, 4.5], [12.5, 9.5, 9.5], [12.5, 9.5, 9.5], 'liso', OSC);
  inclinado(12.4, 17.5, 10.14, 4.35, 9.52, 9.6, 'metal', TECHO);
  caja(12.4, 17.5, 10.06, 10.16, 4.35, 4.55, 'metal', 0x9aa39a);
  // small red tower at the rear of the side street
  caja(16.5, 18.4, 5.6, 8.2, 7.6, 9.55, 'liso', ROJO);
  caja(16.4, 18.48, 8.2, 8.3, 7.5, 9.58, 'metal', TECHO);

  // ---------- THIRD FLOOR, MAIN FACADE ----------
  // dark projecting piers
  caja(2.7, 5.0, 5.25, 8.3, -0.12, 0, 'liso', OSC);
  caja(10.0, 12.1, 5.25, 8.3, -0.12, 0, 'liso', OSC);
  caja(14.85, 15.93, 3.75, 8.3, -0.12, 0, 'liso', OSC);
  const altas = [[0.35, 2.45, 3], [5.35, 7.4, 3], [7.6, 9.7, 3], [12.85, 14.75, 3]];
  for (const [a, b, n] of altas){
    ventana('frente', a, b, 6.2, 7.55, 0, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    ventana('frente', a, b, 7.55, 8.12, 0, {vidrio: 0x77838c, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, 6.1, 6.2, -0.1, 0, 'concreto', 0x8f9398);
  }
  aviso('frente', 1.0, 1.9, 6.5, 7.35, -0.08, ' ', {fondo: 0xc9a94a, tinta: 0x333333});
  // white slab edge between floors
  for (const [a, b] of [[0.3, 2.7], [5.0, 10.0], [12.1, 14.85]])
    caja(a, b, 5.25, 5.37, -0.08, 0, 'liso', 0xc3c6ca);

  // ---------- SECOND FLOOR, MAIN FACADE ----------
  // vacant premises: large framed shop windows
  caja(0.3, 7.75, 5.15, 5.3, -0.2, 0, 'liso', BLANCO);
  caja(0.3, 7.75, 3.15, 3.28, -0.2, 0, 'liso', BLANCO);
  for (const x of [0.3, 3.82, 7.6]) caja(x, x + 0.15, 3.2, 5.2, -0.2, 0, 'liso', BLANCO);
  ventana('frente', 0.45, 1.0, 3.28, 5.15, -0.02, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 1.0, 3.82, 3.28, 5.15, -0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 3.97, 7.1, 3.28, 5.15, -0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.1, 7.6, 3.28, 5.15, -0.02, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  aviso('frente', 0.95, 2.7, 4.72, 5.12, -0.1, 'VENDO', {fondo: 0xe9d437, tinta: 0xc22a22});
  aviso('frente', 0.95, 2.7, 4.46, 4.72, -0.1, '3142641684', {fondo: 0xe9d437, tinta: 0x181818});
  aviso('frente', 0.95, 2.7, 4.2, 4.46, -0.1, '3108071791', {fondo: 0xe9d437, tinta: 0x181818});
  aviso('frente', 2.8, 3.6, 4.5, 4.95, -0.1, 'ARRIENDO', {fondo: 0xe8e8e8, tinta: 0xb8322c});
  aviso('frente', 4.0, 4.95, 3.32, 3.48, -0.1, '3142641684', {fondo: 0xe8e8e8, tinta: 0x181818});
  aviso('frente', 4.95, 6.2, 4.38, 4.7, -0.1, 'LOCAL', {fondo: 0xe6e23a, tinta: 0x222222});
  aviso('frente', 5.1, 7.45, 3.83, 4.38, -0.1, 'ARRIENDO', {fondo: 0xf0f0ec, tinta: 0xd23a26});
  aviso('frente', 5.1, 7.45, 3.4, 3.83, -0.1, '3108071791', {fondo: 0xf0f0ec, tinta: 0x181818});

  // Equipmaster: glazed left bay and two poster bays
  ventana('frente', 7.95, 9.95, 3.85, 5.22, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('frente', 8.1, 9.8, 4.02, 4.4, -0.08, 'liso', 0xc9a02c);
  ventana('frente', 10.05, 12.05, 3.85, 5.22, 0, {vidrio: 0xe6e6e6, marco: MARCO});
  pano('frente', 10.12, 11.98, 3.92, 5.15, -0.08, 'liso', 0xe9e9e7);
  aviso('frente', 10.65, 11.98, 4.8, 5.15, -0.1, 'FORTE', {fondo: 0xcf2a2c, tinta: 0xffffff});
  for (const x of [10.4, 11.25]){
    pano('frente', x, x + 0.5, 4.3, 4.62, -0.1, 'liso', x < 11 ? 0x2f7d3c : 0xc4342e);
    pano('frente', x - 0.08, x + 0.58, 4.1, 4.2, -0.1, 'liso', 0x333333);
  }
  ventana('frente', 12.2, 14.8, 3.85, 5.22, 0, {vidrio: 0xb8322c, marco: MARCO});
  pano('frente', 12.27, 14.73, 3.92, 5.15, -0.08, 'liso', 0xc23430);
  aviso('frente', 12.5, 14.55, 4.72, 5.1, -0.1, 'YORKING', {fondo: 0xc23430, tinta: 0xffffff});
  pano('frente', 12.27, 14.73, 3.92, 4.12, -0.1, 'liso', 0x7a5a36);
  for (const x of [12.45, 13.25, 14.05]) pano('frente', x, x + 0.6, 4.08, 4.5, -0.11, 'liso', 0xe4bd1f);

  // ---------- GROUND FLOOR: VACANT PREMISES ----------
  caja(0.3, 0.6, 0, 3.2, -0.03, 0.3, 'liso', 0x9a9da1);
  caja(7.55, 7.9, 0, 3.2, -0.03, 1.0, 'liso', NEGRO);
  caja(0.3, 7.9, 2.55, 3.15, -0.06, 0, 'liso', NEGRO);
  caja(0.6, 7.55, 0, 0.12, 0, 0.3, 'concreto', 0x77736c);
  ventana('frente', 0.65, 3.3, 0.12, 2.5, 0.3, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 3.3, 4.7, 0.12, 2.5, 0.3, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.7, 7.5, 0.12, 2.5, 0.3, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  for (let i = 0; i <= 46; i++){
    const x = 0.62 + i * 0.149;
    caja(x, x + 0.03, 0.1, 2.57, 0.05, 0.08, 'metal', 0xcfd0cc);
  }
  for (const y of [0.18, 0.95, 1.75, 2.4]) caja(0.6, 7.55, y, y + 0.05, 0.045, 0.085, 'metal', 0xcfd0cc);
  aviso('frente', 3.4, 4.3, 1.3, 2.05, 0.03, 'ARRIENDO', {fondo: 0xe3dfdc, tinta: 0xc23a34});
  aviso('frente', 5.0, 5.5, 1.45, 1.9, 0.03, 'ARRIENDO', {fondo: 0xe3d53a, tinta: 0x2a5a9a});
  disco('frente', 7.72, 2.45, -0.05, 0.13, 'liso', 0xe6d21f);

  // ---------- GROUND FLOOR: EQUIPMASTER ----------
  caja(11.6, 11.85, 0, 2.6, -0.02, 1.0, 'liso', AMAR);
  caja(14.7, 14.95, 0, 2.6, -0.02, 1.0, 'liso', AMAR);
  caja(14.95, 15.95, 0, 2.75, -0.02, 1.0, 'liso', 0x2b2c30);
  caja(7.9, 8.05, 0, 2.6, -0.02, 1.0, 'liso', ROJO);
  // rolled shutters over the openings
  caja(7.9, 11.6, 2.3, 2.75, -0.05, 0.3, 'metal', ROJO);
  caja(11.6, 14.95, 2.3, 2.75, -0.05, 0.3, 'metal', AMAR);
  ventana('frente', 8.05, 11.6, 0.05, 2.3, 1.0, {vidrio: VOSC, marco: 0x55585c, nx: 3, ny: 1});
  ventana('frente', 11.85, 14.7, 0.05, 2.3, 1.0, {vidrio: VOSC, marco: 0x55585c, nx: 3, ny: 1});
  aviso('frente', 10.6, 11.4, 0.5, 2.1, 0.9, 'STIHL', {fondo: 0xd8472a, tinta: 0xffffff});
  caja(10.6, 11.4, 0.05, 2.1, 0.91, 1.0, 'liso', 0xd8472a);
  aviso('frente', 15.05, 15.85, 2.1, 2.5, -0.05, 'Toyama', {fondo: 0x17181a, tinta: 0xffffff});
  pano('frente', 15.1, 15.8, 0.5, 2.0, -0.04, 'liso', 0x4b4e52);

  // main sign band
  caja(7.9, 9.0, 2.75, 3.8, -0.2, 0, 'liso', 0xd3332d);
  aviso('frente', 8.0, 8.9, 3.2, 3.55, -0.22, 'chindaiwa', {fondo: 0xd3332d, tinta: 0xffffff});
  caja(9.0, 17.3, 2.72, 3.85, -0.28, 0, 'liso', 0xf0f0f0);
  aviso('frente', 9.9, 12.1, 3.28, 3.78, -0.3, 'EQUIP', {fondo: 0xf0f0f0, tinta: 0x17181a});
  aviso('frente', 12.1, 16.1, 3.28, 3.78, -0.3, 'MASTER.CO', {fondo: 0xf0f0f0, tinta: 0xc9252a});
  aviso('frente', 9.9, 16.1, 2.98, 3.22, -0.3, '300 213 3659  (601) 702 1615  www.equipmaster.com.co', {fondo: 0xf0f0f0, tinta: 0x222222});
  function herramienta(cara, a, p, s){
    pano(cara, a, a + 0.55, 3.2, 3.62, p, 'liso', ROJO);
    pano(cara, a + 0.1, a + 0.2, 3.02, 3.2, p, 'liso', NEGRO);
    pano(cara, a + 0.38, a + 0.48, 3.02, 3.2, p, 'liso', NEGRO);
  }
  herramienta('frente', 16.4, -0.3);
  cuad([9.3, 3.1, -0.3], [9.42, 3.1, -0.3], [9.7, 3.7, -0.3], [9.58, 3.7, -0.3], 'liso', 0xe06a22);
  const marcas = [['Husqvarna', 0x24407c], ['HONDA', 0xc9252a], ['FORTE', 0xc9252a], ['DeWALT', 0xe8b71c],
                  ['BOSCH', 0xd8d8d8], ['HYUNDAI', 0x24407c], ['DUCATI', 0xc9252a]];
  marcas.forEach((m, i) => {
    const w = 8.2 / 7, a = 9.05 + i * w;
    aviso('frente', a, a + w - 0.04, 2.75, 2.94, -0.3, m[0], {fondo: m[1], tinta: i === 3 || i === 4 ? 0x181818 : 0xffffff});
  });

  // ---------- RED CORNER ----------
  ventana('frente', 15.98, 17.55, 6.05, 7.15, 0.02, {vidrio: 0x3c3f4c, marco: 0x6b5a5c, nx: 3, ny: 1});
  ventana('der', 0.1, 1.0, 6.05, 7.15, 17.6, {vidrio: 0x3c3f4c, marco: 0x6b5a5c});
  caja(17.0, 18.5, 5.6, 6.0, 0, 0.12, 'liso', 0xd5423f);
  caja(18.38, 18.5, 5.6, 5.8, 0.1, 7.6, 'liso', ROJO);
  caja(15.85, 17.75, 7.25, 7.35, -0.12, 7.6, 'metal', 0xa39b55);
  disco('der', 3.7, 6.55, 17.63, 0.42, 'liso', 0x25262a);
  disco('der', 3.7, 6.55, 17.65, 0.3, 'vidrio', VID);
  techo(17.6, 18.38, 0.12, 7.6, 5.63, 'concreto', 0x85807a);

  // side street: upper poster windows
  caja(18.5, 18.62, 5.38, 5.48, 0.2, 6.5, 'metal', 0xb5a84a);
  const tonos = [0x3c86a8, 0xd8d8d8, 0xb8322c, 0x5fae3c, 0xc7cdd0, 0xd9b52c];
  for (let i = 0; i < 6; i++){
    const a = 0.3 + i * 1.02;
    ventana('der', a, a + 1.02, 4.02, 5.35, 18.5, {vidrio: 0x8d9aa2, marco: 0xc3c6c8, saliente: 0.05});
    pano('der', a + 0.22, a + 0.8, 4.18, 4.8, 18.57, 'liso', tonos[i]);
    pano('der', a + 0.35, a + 0.65, 4.8, 5.08, 18.57, 'liso', i % 2 ? 0x2b2d30 : 0xe0b622);
  }
  // side street sign
  caja(18.5, 18.6, 2.75, 3.85, 0.1, 6.9, 'liso', 0xf0f0f0);
  aviso('der', 0.9, 2.8, 3.3, 3.76, 18.62, 'EQUIP', {fondo: 0xf0f0f0, tinta: 0x17181a});
  aviso('der', 2.8, 6.0, 3.3, 3.76, 18.62, 'MASTER.CO', {fondo: 0xf0f0f0, tinta: 0xc9252a});
  aviso('der', 0.9, 6.0, 3.0, 3.24, 18.62, '300 213 3659  (601) 702 1615', {fondo: 0xf0f0f0, tinta: 0x222222});
  herramienta('der', 6.15, 18.62);
  pano('der', 0.15, 6.85, 2.78, 2.93, 18.62, 'liso', 0x24407c);
  // low strip windows
  ventana('der', 2.0, 5.9, 1.55, 2.5, 18.5, {vidrio: 0x7d8b95, marco: 0xc3c6c8, nx: 5, ny: 1});
  ventana('der', 6.5, 8.2, 1.55, 2.5, 18.5, {vidrio: 0x7d8b95, marco: 0xc3c6c8, nx: 2, ny: 1});
  for (let i = 0; i < 5; i++)
    pano('der', 2.2 + i * 0.77, 2.6 + i * 0.77, 1.7, 2.15, 18.58, 'liso', i % 2 ? 0xd8d8d8 : 0x2f3338);
  ventana('der', 7.75, 9.4, 4.1, 5.3, 18.5, {vidrio: VOSC, marco: 0x5a5a5c, nx: 2, ny: 1});
  ventana('der', 7.8, 9.35, 6.7, 7.9, 18.4, {vidrio: VID, marco: 0x7a7d80, nx: 3, ny: 1});

  // ---------- ATTIC ----------
  ventana('frente', 13.2, 17.1, 9.1, 9.95, 4.5, {vidrio: 0x7f8c95, marco: 0x9da6ac, nx: 5, ny: 1});
  disco('frente', 16.5, 8.2, 4.47, 0.3, 'liso', 0x8b9299);
  disco('frente', 16.5, 8.2, 4.45, 0.22, 'vidrio', VID);
  // red chimney
  caja(17.38, 17.68, 7.3, 10.85, 4.4, 4.7, 'metal', 0xb8252b);
  caja(17.3, 17.76, 10.85, 10.97, 4.32, 4.78, 'metal', 0x8f1f24);
  caja(17.25, 17.75, 7.3, 7.7, 4.25, 4.85, 'metal', 0x2b2c30);
  // flag
  caja(12.7, 12.76, 9.4, 12.2, 4.6, 4.66, 'metal', 0xb0b0b0);
  cuad([12.76, 11.6, 4.63], [12.76, 12.15, 4.63], [13.7, 11.75, 4.5], [13.7, 11.2, 4.5], 'liso', 0xf0c21c);
  cuad([12.76, 11.32, 4.63], [12.76, 11.6, 4.63], [13.7, 11.2, 4.5], [13.7, 10.92, 4.5], 'liso', 0x2646a0);
  cuad([12.76, 11.04, 4.63], [12.76, 11.32, 4.63], [13.7, 10.92, 4.5], [13.7, 10.64, 4.5], 'liso', 0xc92a2a);

  // ---------- MAIN ROOF ----------
  caja(0.3, 15.95, 8.3, 8.4, -0.2, 0.15, 'metal', 0xa7ada2);
  inclinado(0.3, 12.5, 8.4, 0.1, 8.85, 5.8, 'metal', TECHO);
  inclinado(0.3, 12.5, 8.85, 5.8, 8.32, 11.6, 'metal', TECHO);
  inclinado(12.5, 15.9, 8.4, 0.1, 8.7, 4.5, 'metal', TECHO);
  techo(12.5, 15.9, 9.5, 11.6, 8.33, 'metal', TECHO);
  cuad([0.3, 8.3, 0], [0.3, 8.85, 5.8], [0.3, 8.3, 11.6], [0.3, 8.3, 11.6], 'liso', GRIS);
  cuad([12.5, 8.3, 0], [12.5, 8.85, 5.8], [12.5, 8.3, 11.6], [12.5, 8.3, 11.6], 'liso', GRIS);
  cuad([15.9, 8.3, 0], [15.9, 8.4, 0.1], [15.9, 8.7, 4.5], [15.9, 8.3, 4.5], 'liso', OSC);
  // small gabled skylights
  for (const c of [5.9, 12.0]){
    const z0 = 1.6, z1 = 4.4, b = 8.35, t = 9.5;
    cuad([c - 1.1, b, z0], [c, t, z0], [c + 1.1, b, z0], [c + 1.1, b, z0], 'liso', OSC);
    cuad([c - 0.6, b + 0.25, z0 - 0.03], [c, t - 0.3, z0 - 0.03], [c + 0.6, b + 0.25, z0 - 0.03], [c + 0.6, b + 0.25, z0 - 0.03], 'vidrio', VID);
    cuad([c - 1.1, b, z1], [c, t, z1], [c + 1.1, b, z1], [c + 1.1, b, z1], 'liso', OSC);
    cuad([c - 1.2, b, z0 - 0.15], [c, t + 0.05, z0 - 0.15], [c, t + 0.05, z1], [c - 1.2, b, z1], 'metal', 0x9db09c);
    cuad([c + 1.2, b, z0 - 0.15], [c, t + 0.05, z0 - 0.15], [c, t + 0.05, z1], [c + 1.2, b, z1], 'metal', 0x9db09c);
  }

  // ---------- BACK (inferred) ----------
  for (let f = 0; f < 3; f++){
    const y = [1.1, 3.9, 6.4][f];
    for (let i = 0; i < 5; i++){
      const a = 1.2 + i * 3.0;
      ventana('fondo', a, a + 1.6, y, y + 1.2, 11.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  caja(0.3, 17.4, 3.1, 3.25, 11.6, 11.66, 'concreto', 0x8f9398);
  caja(0.3, 17.4, 5.5, 5.65, 11.6, 11.66, 'concreto', 0x8f9398);
}
