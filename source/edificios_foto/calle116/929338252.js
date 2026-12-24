export const medidas = { ancho: 20.0, fondo: 38.1, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcfc8b6, BLANCO = 0xdedcd3, LAD = 0x8a4a3a, LAD2 = 0x71392d;
  const GRIS = 0x8b8a85, MARCO = 0x4a4038, OSC = 0x2f3840, CORT = 0xa9adab, MEDIO = 0x59636a;
  const H = 13.95, HP = 14.25;

  // ---------- Main volumes, following the lot outline ----------
  caja(0, 20, 0, H, 0, 19.4, 'liso', MURO);
  caja(7.15, 20, 0, H, 19.4, 23.4, 'liso', MURO);
  caja(3.45, 20, 0, H, 23.4, 26.65, 'liso', MURO);
  caja(0.15, 20, 0, H, 26.65, 38, 'liso', MURO);

  // roof surfaces
  techo(0.2, 19.8, 0.2, 19.2, H + 0.02, 'concreto', GRIS);
  techo(7.35, 19.8, 19.2, 23.4, H + 0.02, 'concreto', GRIS);
  techo(3.65, 19.8, 23.4, 26.85, H + 0.02, 'concreto', GRIS);
  techo(0.35, 19.8, 26.85, 37.8, H + 0.02, 'concreto', GRIS);

  // parapets
  caja(0, 20, H, HP, 0, 0.2, 'liso', MURO);
  caja(0, 0.2, H, HP, 0.2, 19.4, 'liso', BLANCO);
  caja(19.8, 20, H, HP, 0.2, 37.8, 'liso', MURO);
  caja(0.2, 7.15, H, HP, 19.2, 19.4, 'liso', MURO);
  caja(7.15, 7.35, H, HP, 19.2, 23.4, 'liso', MURO);
  caja(3.45, 7.35, H, HP, 23.4, 23.6, 'liso', MURO);
  caja(3.45, 3.65, H, HP, 23.6, 26.65, 'liso', MURO);
  caja(0.15, 3.65, H, HP, 26.65, 26.85, 'liso', MURO);
  caja(0.15, 0.35, H, HP, 26.85, 37.8, 'liso', BLANCO);
  caja(0.15, 20, H, HP, 37.8, 38, 'liso', MURO);

  // whitewashed blank party wall on the left, with peeling patch by the pier
  pano('izq', 0.6, 19.4, 0, HP, -0.0, 'liso', BLANCO);

  // ---------- Brick piers and central tower ----------
  caja(0, 1.15, 0, 14.5, -0.55, 0.6, 'ladrillo', LAD);
  inclinado(0, 1.15, 14.5, -0.55, 14.75, 0.6, 'ladrillo', LAD2);
  caja(0, 1.15, 14.5, 14.75, 0.45, 0.6, 'ladrillo', LAD2);
  caja(18.6, 20, 0, 14.6, -0.55, 0.8, 'ladrillo', LAD);
  caja(18.6, 20, 14.6, 14.85, -0.2, 0.8, 'ladrillo', LAD2);

  caja(7.8, 11.8, 0, 16.7, -0.8, 3.6, 'ladrillo', LAD);
  caja(7.74, 11.86, 16.7, 16.88, -0.86, 3.66, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++) {
    const a = 8.08 + i * 0.75;
    pano('frente', a, a + 0.46, 16.3, 16.56, -0.815, 'liso', 0x1d1614);
  }
  for (let i = 0; i < 4; i++) {
    const a = -0.3 + i * 0.95;
    pano('izq', a, a + 0.5, 16.3, 16.56, 7.785, 'liso', 0x1d1614);
    pano('der', a, a + 0.5, 16.3, 16.56, 11.815, 'liso', 0x1d1614);
  }

  // ---------- Main facade windows: four upper floors ----------
  const tops = [5.5, 8.1, 10.7, 13.3];
  const g1 = [MEDIO, OSC, CORT, CORT];
  const g2 = [OSC, OSC, OSC, MEDIO];
  const g3 = [CORT, OSC, CORT, MEDIO];
  const g4 = [MEDIO, CORT, MEDIO, CORT];
  for (let f = 0; f < 4; f++) {
    const t = tops[f];
    ventana('frente', 1.2, 3.2, t - 1.35, t, 0, {vidrio: g1[f], marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 5.4, 7.78, t - 1.8, t, 0, {vidrio: g2[f], marco: MARCO, nx: 3, ny: 1});
    ventana('frente', 11.85, 14.25, t - 1.8, t, 0, {vidrio: g3[f], marco: MARCO, nx: 3, ny: 1});
    ventana('frente', 16.5, 18.55, t - 1.35, t, 0, {vidrio: g4[f], marco: MARCO, nx: 2, ny: 1});
    // low transom bar and sills
    caja(5.4, 7.78, t - 1.42, t - 1.37, -0.06, 0, 'metal', MARCO);
    caja(11.85, 14.25, t - 1.42, t - 1.37, -0.06, 0, 'metal', MARCO);
    caja(1.2, 3.25, t - 1.43, t - 1.35, -0.1, 0, 'liso', 0xb5ae9d);
    caja(5.35, 7.8, t - 1.88, t - 1.8, -0.1, 0, 'liso', 0xb5ae9d);
    caja(11.8, 14.3, t - 1.88, t - 1.8, -0.1, 0, 'liso', 0xb5ae9d);
    caja(16.45, 18.6, t - 1.43, t - 1.35, -0.1, 0, 'liso', 0xb5ae9d);
  }
  // drawn blinds, first floor right of the tower
  for (let k = 0; k < 7; k++) {
    const y = 3.82 + k * 0.23;
    pano('frente', 11.95, 14.15, y, y + 0.14, -0.05, 'liso', 0xd3d4ce);
  }
  for (let k = 0; k < 3; k++) {
    const y = 7.35 + k * 0.22;
    pano('frente', 11.95, 14.15, y, y + 0.14, -0.05, 'liso', 0xd3d4ce);
  }
  // for-sale signs
  aviso('frente', 5.6, 6.5, 6.75, 7.2, -0.07, 'SE VENDE', {fondo: 0xd8d23c, tinta: 0xb03028});
  aviso('frente', 6.55, 7.6, 6.75, 7.2, -0.07, 'VENDO', {fondo: 0xe9e9e6, tinta: 0xc02a2a});
  aviso('frente', 1.45, 2.2, 6.85, 7.3, -0.07, 'SE VENDE', {fondo: 0xd8d23c, tinta: 0xb03028});

  // ---------- Ground floor ----------
  ventana('frente', 1.2, 3.2, 1.3, 2.85, 0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.4, 7.78, 0.1, 2.85, 0, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 11.85, 14.25, 0.9, 2.85, 0, {vidrio: MEDIO, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 16.5, 18.55, 1.3, 2.85, 0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});

  // front enclosure: painted wall with iron railing
  caja(0, 20, 0, 0.08, -1.4, 0, 'concreto', 0x86847d);
  caja(0, 20, 0, 1.45, -1.4, -1.22, 'liso', 0xb9b3a2);
  baranda('frente', 0, 20, 1.45, -1.31, {alto: 1.3, color: 0x2b2523, cada: 0.17});
  for (let i = 0; i <= 8; i++) {
    const x = i * 2.49;
    caja(x, x + 0.07, 1.45, 2.85, -1.35, -1.28, 'metal', 0x2b2523);
  }
  // graffiti
  const G = -1.415;
  aviso('frente', 0.3, 4.7, 0.12, 1.35, G, 'CUSK', {fondo: 0xa9aaa2, tinta: 0x5f7774});
  aviso('frente', 4.9, 10.7, 0.08, 1.42, G, 'ZESK', {fondo: 0x35303a, tinta: 0xaab0bd});
  pano('frente', 10.8, 13.2, 0.15, 1.3, G, 'liso', 0x7fa7a6);
  aviso('frente', 13.3, 16.4, 0.1, 1.4, G, 'OSMO', {fondo: 0x79aaa9, tinta: 0x35565c});
  aviso('frente', 16.8, 19.8, 0.1, 1.35, G, 'SOB', {fondo: 0x22252c, tinta: 0x3b62a0});

  // ---------- Penthouse right of the tower ----------
  caja(11.8, 15.8, H, 16.0, 0.5, 6.5, 'liso', MURO);
  cuad([11.8, 16.0, 6.5], [15.8, 16.0, 6.5], [15.8, H, 10], [11.8, H, 10], 'concreto', 0x9a8f82);
  cuad([15.8, H, 6.5], [15.8, 16.0, 6.5], [15.8, H, 10], [15.8, H, 10], 'liso', MURO);
  cuad([11.8, H, 6.5], [11.8, 16.0, 6.5], [11.8, H, 10], [11.8, H, 10], 'liso', MURO);
  ventana('frente', 11.9, 15.35, 14.3, 15.45, 0.5, {vidrio: MEDIO, marco: 0x6b655c, nx: 3, ny: 1});
  for (let k = 0; k < 5; k++) {
    const y = 14.38 + k * 0.21;
    pano('frente', 12.0, 15.25, y, y + 0.1, 0.45, 'liso', 0xc3c5c0);
  }

  // ---------- Terrace with red canopy left of the tower ----------
  caja(3.6, 7.8, H, 15.95, 4.6, 9, 'liso', MURO);
  techo(3.6, 7.8, 4.6, 9, 15.97, 'concreto', GRIS);
  ventana('frente', 4.1, 7.4, 14.0, 15.6, 4.6, {vidrio: OSC, marco: 0xd8d6d0, nx: 4, ny: 1});
  cuad([3.5, 15.95, 0.3], [7.8, 15.95, 0.3], [7.8, 16.2, 4.8], [3.5, 16.2, 4.8], 'liso', 0x7a2f27);
  caja(3.5, 7.8, 15.83, 15.98, 0.25, 0.35, 'metal', 0x6b2822);
  for (const x of [3.55, 5.6, 7.7]) {
    caja(x, x + 0.07, H, 15.95, 0.3, 0.37, 'metal', 0xd2d0ca);
  }
  caja(3.55, 3.62, 15.83, 15.93, 0.3, 4.65, 'metal', 0x6b2822);
  caja(3.55, 3.62, 15.9, 16.18, 4.55, 4.65, 'metal', 0x6b2822);
  baranda('frente', 3.5, 7.8, HP, 0.1, {alto: 0.5, color: 0xd5d3cc, cada: 0.2});

  // ---------- Roof details ----------
  caja(0.9, 3.0, H, 15.1, 7, 10, 'liso', 0xbdb7a8);
  // TV antenna
  caja(2.4, 2.45, H, 15.9, 3, 3.05, 'metal', 0x55565a);
  caja(1.8, 3.05, 15.6, 15.64, 3, 3.04, 'metal', 0x55565a);
  for (let i = 0; i < 6; i++) {
    const x = 1.82 + i * 0.23;
    caja(x, x + 0.03, 15.6, 15.64, 2.7, 3.35, 'metal', 0x55565a);
  }
  // chimneys, stair core and water tank house
  caja(17.1, 17.7, H, 14.95, 3, 3.6, 'liso', 0xb7b0a0);
  caja(17.0, 17.8, 14.95, 15.05, 2.9, 3.7, 'metal', 0x55524d);
  caja(9, 13, H, 16.1, 14, 19, 'liso', MURO);
  techo(9, 13, 14, 19, 16.12, 'concreto', GRIS);
  caja(16.5, 17.1, H, 15, 29, 29.6, 'ladrillo', LAD);
  caja(5.2, 5.8, H, 15, 31, 31.6, 'ladrillo', LAD);

  // ---------- Courtyards and back facade ----------
  const pisos = [2.85, 5.5, 8.1, 10.7, 13.3];
  for (let f = 0; f < 5; f++) {
    const t = pisos[f];
    const v = f % 2 ? CORT : MEDIO;
    ventana('fondo', 1.0, 2.8, t - 1.35, t, 19.4, {vidrio: v, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.4, 6.4, t - 1.35, t, 19.4, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 20.5, 22.3, t - 1.35, t, 7.15, {vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 24.3, 25.8, t - 1.35, t, 3.45, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 1.4, 3.4, t - 1.35, t, 38, {vidrio: v, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 5.4, 7.7, t - 1.8, t, 38, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 11.9, 14.2, t - 1.8, t, 38, {vidrio: MEDIO, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 16.4, 18.4, t - 1.35, t, 38, {vidrio: v, marco: MARCO, nx: 2, ny: 1});
  }
  // brick strip on the back, flush with the wall
  pano('fondo', 8, 11.6, 0, HP, 38.02, 'ladrillo', LAD);
}
