export const medidas = { ancho: 15.1, fondo: 31.1, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcabc96, MURO2 = 0xc2b38b, CLARO = 0xddd3b6, ALERO = 0x75645d;
  const MARCO = 0x5a3329, VID = 0x39444a, BLANCO = 0xe6e4de, TEJA = 0x6b5047, GRIS = 0x9a958a;

  // window with a projecting light sill
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: nx || 1, ny: ny || 1});
    const s = 0.12, b0 = a0 - 0.1, b1 = a1 + 0.1;
    if (cara === 'frente') caja(b0, b1, y0 - 0.12, y0, p - s, p + 0.02, 'liso', CLARO);
    if (cara === 'fondo') caja(b0, b1, y0 - 0.12, y0, p - 0.02, p + s, 'liso', CLARO);
    if (cara === 'izq') caja(p - s, p + 0.02, y0 - 0.12, y0, b0, b1, 'liso', CLARO);
    if (cara === 'der') caja(p - 0.02, p + s, y0 - 0.12, y0, b0, b1, 'liso', CLARO);
  };

  // ---------- MASSING ----------
  // ground and second storeys
  caja(1.3, 15.0, 0, 5.4, 0.6, 23.5, 'concreto', MURO);
  caja(1.3, 12.1, 0, 5.4, 23.5, 25.8, 'concreto', MURO);
  // third storey, cantilevered over the front and left side
  caja(0.9, 13.9, 5.3, 8.1, 0.0, 23.5, 'concreto', MURO);
  caja(0.9, 12.1, 5.3, 8.1, 23.5, 25.8, 'concreto', MURO);
  // front bays
  caja(0.5, 5.0, 5.25, 8.1, -0.4, 5.6, 'concreto', MURO);
  caja(9.3, 13.9, 5.25, 8.1, -0.4, 0.1, 'concreto', MURO);
  // left side bays
  caja(0.5, 1.0, 5.25, 8.1, 8.6, 15.0, 'concreto', MURO);
  caja(0.5, 1.0, 5.25, 8.1, 17.8, 24.4, 'concreto', MURO);
  // low rear volume
  caja(3.7, 9.4, 0, 5.4, 25.8, 31.0, 'concreto', MURO2);
  caja(3.65, 9.45, 5.4, 5.6, 25.8, 31.05, 'liso', ALERO);
  techo(3.75, 9.35, 25.9, 30.95, 5.62, 'concreto', GRIS);

  // plinth
  caja(1.24, 6.8, 0, 0.3, 0.54, 0.62, 'concreto', 0x9f9684);
  caja(12.1, 15.0, 0, 0.3, 0.54, 0.62, 'concreto', 0x9f9684);
  caja(1.24, 1.32, 0, 0.3, 0.54, 25.8, 'concreto', 0x9f9684);

  // ---------- EAVE AND PARAPET ----------
  caja(0.35, 14.4, 8.02, 8.12, -0.75, 23.5, 'liso', CLARO);
  caja(0.2, 14.6, 8.1, 8.42, -0.9, 23.5, 'liso', ALERO);
  caja(0.3, 12.15, 8.1, 8.42, 23.5, 26.0, 'liso', ALERO);
  techo(0.5, 14.4, -0.6, 23.4, 8.44, 'concreto', GRIS);
  techo(0.5, 12.0, 23.4, 25.8, 8.44, 'concreto', GRIS);
  caja(0.32, 14.5, 8.42, 9.2, -0.78, -0.58, 'concreto', MURO);
  caja(0.32, 0.52, 8.42, 9.2, -0.58, 25.9, 'concreto', MURO);
  caja(14.3, 14.5, 8.42, 9.2, -0.58, 23.45, 'concreto', MURO);
  caja(12.1, 14.5, 8.42, 9.2, 23.25, 23.45, 'concreto', MURO);
  caja(11.92, 12.12, 8.42, 9.2, 23.25, 25.9, 'concreto', MURO);
  caja(0.52, 12.12, 8.42, 9.2, 25.7, 25.9, 'concreto', MURO);
  // coping
  caja(0.27, 14.55, 9.2, 9.28, -0.84, -0.54, 'liso', ALERO);
  caja(0.27, 0.57, 9.2, 9.28, -0.54, 25.95, 'liso', ALERO);
  caja(14.25, 14.55, 9.2, 9.28, -0.54, 23.5, 'liso', ALERO);
  caja(12.12, 14.55, 9.2, 9.28, 23.2, 23.5, 'liso', ALERO);
  caja(11.87, 12.17, 9.2, 9.28, 23.2, 25.95, 'liso', ALERO);
  caja(0.57, 11.87, 9.2, 9.28, 25.65, 25.95, 'liso', ALERO);

  // ---------- SET-BACK ATTIC WITH DOUBLE GABLE ----------
  const ax0 = 2.4, ax1 = 14.2, az0 = 2.4, az1 = 22.9;
  caja(ax0, ax1, 8.42, 10.3, az0, az1, 'concreto', MURO);
  const perfil = [[1.9, 10.4], [8.5, 12.0], [14.0, 10.9], [19.0, 11.9], [23.4, 10.6]];
  const alturaEn = (z) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (z <= b[0]) return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]);
    }
    return perfil[perfil.length - 1][1];
  };
  const cortes = [az0, 8.5, 14.0, 19.0, az1];
  for (const x of [ax0, ax1]) {
    for (let i = 0; i < cortes.length - 1; i++) {
      const a = cortes[i], b = cortes[i + 1];
      cuad([x, 10.28, a], [x, 10.28, b], [x, alturaEn(b) - 0.1, b], [x, alturaEn(a) - 0.1, a], 'concreto', MURO);
    }
  }
  pano('frente', ax0, ax1, 10.28, alturaEn(az0) - 0.1, az0, 'concreto', MURO);
  pano('fondo', ax0, ax1, 10.28, alturaEn(az1) - 0.1, az1, 'concreto', MURO);
  const rx0 = 1.7, rx1 = 14.5, g = 0.22;
  for (let i = 0; i < perfil.length - 1; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    cuad([rx0, ya, za], [rx1, ya, za], [rx1, yb, zb], [rx0, yb, zb], 'concreto', TEJA);
    cuad([rx0, ya - g, za], [rx1, ya - g, za], [rx1, yb - g, zb], [rx0, yb - g, zb], 'liso', CLARO);
    for (const x of [rx0, rx1])
      cuad([x, ya - g, za], [x, yb - g, zb], [x, yb, zb], [x, ya, za], 'liso', TEJA);
  }
  pano('frente', rx0, rx1, 10.4 - g, 10.4, 1.9, 'liso', ALERO);
  pano('fondo', rx0, rx1, 10.6 - g, 10.6, 23.4, 'liso', ALERO);
  // attic windows
  for (const [a, b, n] of [[2.9, 5.3, 3], [6.0, 8.2, 2], [9.0, 11.4, 3], [12.0, 13.8, 2]])
    ventana('frente', a, b, 8.95, 10.1, az0, {vidrio: VID, marco: MARCO, nx: n});
  for (const [a, b, n] of [[2.9, 4.9, 2], [5.6, 7.9, 2], [9.1, 11.4, 2], [12.2, 13.8, 2], [14.8, 16.8, 2], [17.5, 18.8, 1], [19.4, 22.3, 3]])
    ventana('izq', a, b, 8.95, 10.2, ax0, {vidrio: VID, marco: MARCO, nx: n});
  // upper panes following the gables
  for (const [a, b, h] of [[7.0, 8.35, 11.25], [8.65, 10.0, 11.25], [17.7, 18.85, 11.2], [19.15, 20.3, 11.2]])
    ventana('izq', a, b, 10.5, h, ax0, {vidrio: VID, marco: MARCO});
  for (const [a, b] of [[4, 6], [10, 12], [17, 19]])
    ventana('der', a, b, 9.0, 10.1, ax1, {vidrio: VID, marco: MARCO, nx: 2});
  for (const [a, b] of [[3.4, 5.6], [7, 9.2], [10.6, 12.8]])
    ventana('fondo', a, b, 9.0, 10.1, az1, {vidrio: VID, marco: MARCO, nx: 2});
  // sale banners
  aviso('izq', 5.9, 7.5, 9.35, 9.95, ax0 - 0.1, 'SE VENDE', {fondo: 0xe2bd2c, tinta: 0x222222});
  aviso('frente', 3.1, 5.0, 9.4, 9.95, az0 - 0.1, 'SE VENDE', {fondo: 0xe2bd2c, tinta: 0x222222});

  // ---------- MAIN FACADE: THIRD STOREY ----------
  ventana('frente', 0.6, 4.9, 6.55, 7.9, -0.4, {vidrio: VID, marco: MARCO, grosor: 0.09});
  for (const x of [2.05, 2.45, 4.45]) caja(x - 0.04, x + 0.04, 6.6, 7.85, -0.46, -0.39, 'liso', MARCO);
  caja(0.42, 5.05, 6.4, 6.55, -0.52, -0.38, 'liso', CLARO);
  ventana('frente', 9.4, 13.8, 6.55, 7.9, -0.4, {vidrio: VID, marco: MARCO, grosor: 0.09});
  for (const x of [9.85, 11.7, 12.05]) caja(x - 0.04, x + 0.04, 6.6, 7.85, -0.46, -0.39, 'liso', MARCO);
  caja(9.25, 13.98, 6.4, 6.55, -0.52, -0.38, 'liso', CLARO);
  // small central windows with a shared sill
  ventana('frente', 6.15, 6.65, 7.0, 7.85, 0, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.25, 8.3, 7.0, 7.85, 0, {vidrio: VID, marco: MARCO});
  caja(6.05, 8.4, 6.88, 7.0, -0.12, 0.02, 'liso', CLARO);
  // corner returns of the bay windows
  ventana('izq', -0.3, 1.5, 6.55, 7.9, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', -0.3, 1.3, 6.55, 7.9, 13.9, {vidrio: VID, marco: MARCO, nx: 2});
  // white terrace at the right end
  caja(13.9, 15.05, 5.3, 5.5, -0.2, 8.0, 'liso', BLANCO);
  caja(13.9, 15.05, 5.5, 6.45, -0.2, -0.05, 'liso', BLANCO);
  caja(14.9, 15.05, 5.5, 6.45, -0.05, 8.0, 'liso', BLANCO);
  caja(13.9, 15.05, 5.5, 6.45, 7.85, 8.0, 'liso', BLANCO);
  techo(13.9, 15.0, 8.0, 23.5, 5.42, 'concreto', GRIS);

  // ---------- MAIN FACADE: SECOND STOREY ----------
  vent('frente', 2.0, 4.9, 3.7, 5.1, 0.6);
  for (const x of [2.45, 4.45]) caja(x - 0.03, x + 0.03, 3.75, 5.05, 0.54, 0.61, 'liso', MARCO);
  ventana('frente', 6.15, 6.65, 4.25, 5.1, 0.6, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.25, 8.35, 4.25, 5.1, 0.6, {vidrio: VID, marco: MARCO});
  caja(6.05, 8.45, 4.13, 4.25, 0.48, 0.62, 'liso', CLARO);
  vent('frente', 9.3, 11.8, 3.7, 5.1, 0.6);
  for (const x of [9.7, 11.4]) caja(x - 0.03, x + 0.03, 3.75, 5.05, 0.54, 0.61, 'liso', MARCO);
  vent('frente', 13.0, 14.85, 3.7, 5.1, 0.6);
  caja(13.32, 13.38, 3.75, 5.05, 0.54, 0.61, 'liso', MARCO);

  // ---------- MAIN FACADE: GROUND STOREY ----------
  // wide window: white shutter on the left, barred pane on the right
  vent('frente', 1.9, 4.7, 1.0, 2.4, 0.6, 2);
  caja(1.98, 3.6, 1.07, 2.33, 0.52, 0.61, 'liso', BLANCO);
  for (let i = 1; i < 4; i++) caja(1.98 + i * 0.4, 2.0 + i * 0.4, 1.07, 2.33, 0.5, 0.53, 'liso', 0xb9b7b0);
  for (let i = 0; i < 3; i++) {
    const a = 3.7 + i * 0.31, b = a + 0.31;
    cuad([a, 1.07, 0.53], [a + 0.03, 1.07, 0.53], [b, 2.33, 0.53], [b - 0.03, 2.33, 0.53], 'metal', BLANCO);
    cuad([b - 0.03, 1.07, 0.53], [b, 1.07, 0.53], [a + 0.03, 2.33, 0.53], [a, 2.33, 0.53], 'metal', BLANCO);
  }
  // small barred window
  vent('frente', 5.6, 6.4, 1.0, 2.4, 0.6);
  for (let i = 1; i < 5; i++) caja(5.6 + i * 0.16 - 0.012, 5.6 + i * 0.16 + 0.012, 1.05, 2.35, 0.51, 0.54, 'metal', BLANCO);
  for (const y of [1.45, 1.95]) caja(5.65, 6.35, y, y + 0.025, 0.51, 0.54, 'metal', BLANCO);
  // white entrance door with poster
  caja(6.85, 8.45, 0, 2.55, 0.52, 0.62, 'liso', MARCO);
  caja(6.93, 7.62, 0.05, 2.47, 0.48, 0.53, 'liso', BLANCO);
  caja(7.68, 8.37, 0.05, 2.47, 0.48, 0.53, 'liso', BLANCO);
  pano('frente', 7.7, 8.35, 1.0, 2.2, 0.47, 'liso', 0xc9aa98);
  caja(7.5, 7.55, 1.0, 1.25, 0.44, 0.49, 'metal', 0x777777);
  // hairdresser shopfront
  ventana('frente', 8.9, 12.0, 0.05, 2.5, 0.6, {vidrio: 0x2b3337, marco: MARCO, grosor: 0.1, nx: 4});
  caja(8.9, 10.5, 2.05, 2.12, 0.53, 0.61, 'liso', MARCO);
  caja(8.8, 12.1, 0, 0.08, 0.3, 0.62, 'concreto', 0xb39c86);
  pano('frente', 10.6, 11.1, 0.9, 1.7, 0.52, 'liso', BLANCO);
  // right window
  vent('frente', 13.2, 14.7, 1.0, 2.4, 0.6, 3);
  // sign with logo
  caja(10.5, 14.65, 2.6, 3.45, 0.42, 0.62, 'liso', 0x171717);
  pano('frente', 10.53, 11.33, 2.63, 3.42, 0.41, 'liso', 0xe4e1da);
  cuad([10.7, 2.97, 0.4], [11.2, 2.97, 0.4], [11.2, 3.34, 0.4], [10.85, 3.25, 0.4], 'liso', 0xb0a48f);
  aviso('frente', 10.58, 11.28, 2.66, 2.92, 0.39, 'JOSEPP', {fondo: 0xe4e1da, tinta: 0x55514c});
  aviso('frente', 11.4, 14.6, 2.65, 3.4, 0.41, 'PELUQUERIA', {fondo: 0x171717, tinta: 0xf3f1ea});
  // barber pole
  caja(10.27, 10.41, 2.65, 3.2, 0.42, 0.62, 'liso', 0xf0f0f0);
  caja(10.26, 10.42, 2.75, 2.86, 0.41, 0.6, 'liso', 0xb8322d);
  caja(10.26, 10.42, 2.98, 3.09, 0.41, 0.6, 'liso', 0x2d4f96);

  // ---------- LEFT SIDE (SIDE STREET) ----------
  for (const [a, b, n] of [[2.4, 5.2, 3], [9.1, 11.6, 3], [12.5, 14.5, 2], [18.3, 20.6, 3], [21.5, 23.9, 3]])
    vent('izq', a, b, 6.55, 7.85, 0.5, n);
  vent('izq', 6.4, 7.8, 6.7, 7.85, 0.9, 2);
  vent('izq', 15.7, 17.1, 6.7, 7.85, 0.9, 2);
  for (const [a, b, n] of [[1.3, 3.0, 2], [4.0, 6.6, 3], [8.6, 11.3, 3], [12.6, 14.8, 2], [16.0, 18.2, 2], [19.2, 21.4, 2], [22.4, 24.8, 3]])
    vent('izq', a, b, 3.7, 5.05, 1.3, n);
  for (const [a, b, n] of [[1.5, 3.1, 2], [4.2, 6.4, 3], [8.8, 11.0, 3], [16.0, 18.0, 2], [19.4, 21.4, 2], [22.6, 24.6, 2]])
    vent('izq', a, b, 1.0, 2.4, 1.3, n);
  caja(1.22, 1.32, 0, 2.4, 12.9, 14.1, 'liso', MARCO);
  ventana('izq', 13.05, 13.95, 1.2, 2.25, 1.22, {vidrio: VID, marco: MARCO});

  // ---------- RIGHT SIDE (mostly party wall) ----------
  for (const [a, b] of [[3.5, 5.7], [10.5, 12.3], [16.5, 18.7]])
    vent('der', a, b, 6.6, 7.8, 13.9, 2);
  caja(14.98, 15.05, 2.8, 2.95, 0.7, 23.4, 'liso', CLARO);

  // ---------- BACK ----------
  for (const [a, b] of [[1.8, 4.2], [5.4, 7.8], [9.2, 11.4]])
    vent('fondo', a, b, 6.55, 7.8, 25.8, 2);
  vent('fondo', 9.9, 11.7, 3.7, 5.0, 25.8, 2);
  vent('fondo', 9.9, 11.7, 1.0, 2.4, 25.8, 2);
  vent('fondo', 12.7, 14.5, 3.7, 5.0, 23.5, 2);
  vent('fondo', 12.7, 14.5, 1.0, 2.4, 23.5, 2);
  for (const [a, b] of [[4.2, 6.1], [7.0, 8.9]]) {
    vent('fondo', a, b, 3.7, 5.0, 31.0 - 0.02, 2);
  }
  vent('fondo', 4.2, 6.1, 1.0, 2.4, 30.98, 2);
  caja(7.4, 8.5, 0, 2.3, 30.98, 31.06, 'liso', MARCO);
  vent('izq', 27.2, 29.4, 3.7, 5.0, 3.7, 2);
}
