export const medidas = { ancho: 14.8, fondo: 17.4, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5545, LADOSC = 0x84463a, LADMURO = 0xb5714f, LADMURO2 = 0xa86546;
  const GRIS = 0x99958a, JUNTA = 0x66635c, CREMA = 0xd2cdc2, MARCO = 0xa9a59a;
  const AZUL = 0x20264a, AZUL2 = 0x2b3360, VID = 0x4d5a62, OSC = 0x3b3738, CONC = 0x9c9a94;
  const XR = 13.9, H = 14.3;

  // ---------- Main volumes, with the two light wells ----------
  caja(0, XR, 0, H, 0, 0.3, 'ladrillo', LAD);
  caja(0, XR, 0, H, 0.3, 4.4, 'liso', GRIS);
  caja(0, 10.5, 0, H, 4.4, 5.2, 'liso', GRIS);
  caja(3.5, 10.5, 0, H, 5.2, 7.7, 'liso', GRIS);
  caja(10.5, 13.6, 0, 3.4, 4.4, 7.7, 'concreto', CONC);
  caja(13.6, XR, 0, H, 4.4, 7.7, 'liso', GRIS);
  caja(0.2, XR, 0, H, 7.7, 12.8, 'liso', GRIS);
  caja(0.2, 13.4, 0, 13.4, 12.8, 17.0, 'liso', OSC);
  caja(13.4, XR, 0, 4.6, 12.8, 16.9, 'ladrillo', LADMURO2);

  // Joints of the large grey side wall
  for (let k = 0; k < 11; k++) {
    const y = 4.95 + k * 0.88;
    caja(XR - 0.01, XR + 0.012, y, y + 0.035, 0.3, 12.8, 'liso', JUNTA);
  }
  // Dark cladding of the rear volume
  for (let k = 0; k < 14; k++) {
    const y = 4.9 + k * 0.6;
    caja(13.39, 13.44, y, y + 0.06, 12.8, 17.0, 'metal', 0x29272a);
  }
  caja(13.39, 13.5, 4.6, 13.4, 14.8, 14.92, 'metal', 0x29272a);

  // ---------- Projecting brick bands with a chamfered right end ----------
  const PZ = -0.9, XC = 12.95;
  const bandas = [3.5, 6.3, 9.1, 11.9];
  const altoBanda = 1.15;
  function chaflan(y0, y1, mat, color, d) {
    cuad([XC, y0, PZ - d], [XR, y0, -d], [XR, y1, -d], [XC, y1, PZ - d], mat, color);
  }
  for (const y of bandas) {
    const yt = y + altoBanda;
    // light soffit
    caja(0, XC, y - 0.12, y, PZ + 0.04, 0, 'liso', CREMA);
    cuad([XC, y - 0.12, PZ + 0.04], [XR, y - 0.12, 0], [13.4, y - 0.12, 0], [XC, y - 0.12, 0], 'liso', CREMA);
    chaflan(y - 0.12, y, 'liso', CREMA, 0);
    // brick band
    caja(0, XC, y, yt, PZ, 0, 'ladrillo', LAD);
    chaflan(y, yt, 'ladrillo', LAD, 0);
    // soldier course along the bottom
    caja(0, XC, y, y + 0.27, PZ - 0.015, PZ, 'ladrillo', LADOSC);
    chaflan(y, y + 0.27, 'ladrillo', LADOSC, 0.015);
    // coping
    caja(0, XC, yt, yt + 0.05, PZ - 0.03, 0, 'concreto', 0x77716b);
    cuad([XC, yt + 0.05, PZ - 0.03], [XR, yt + 0.05, 0], [13.4, yt + 0.05, 0], [XC, yt + 0.05, 0], 'concreto', 0x77716b);
    // small projecting light boxes
    for (let i = 0; i < 4; i++) {
      const x = 1.5 + i * 3.4;
      caja(x, x + 0.32, y + 0.5, y + 0.57, PZ - 0.26, PZ, 'metal', 0x4a4843);
      caja(x + 0.05, x + 0.27, y + 0.57, y + 0.68, PZ - 0.2, PZ, 'metal', 0x38362f);
    }
  }

  // ---------- Upper-floor windows: wide pane + narrow casement with transom ----------
  function modulo(a, b, y0, y1) {
    const m = a + (b - a) * 0.68;
    const yt = y1 - 0.36;
    ventana('frente', a, m, y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    ventana('frente', m, b, y0, yt, 0, {vidrio: 0x3d474d, marco: MARCO, grosor: 0.07, saliente: 0.09});
    ventana('frente', m, b, yt, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }
  const X0 = 0.3, X1 = 13.4;
  function corrida(y0, y1) {
    const w = (X1 - X0) / 6;
    for (let i = 0; i < 6; i++) modulo(X0 + i * w, X0 + (i + 1) * w, y0, y1);
  }
  corrida(4.7, 6.16);
  // third storey: brick piers between windows
  const wb = (X1 - X0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * wb;
    caja(a, a + 0.35, 7.5, 8.98, -0.14, 0, 'ladrillo', LAD);
    modulo(a + 0.35, a + wb, 7.5, 8.96);
  }
  corrida(10.3, 11.76);
  corrida(13.1, 14.2);

  // Window grilles and rental signs on the second storey
  baranda('frente', 6.9, 13.35, 4.7, -0.13, {alto: 1.4, color: 0xb9b5a8, cada: 0.17});
  aviso('frente', 10.9, 11.8, 5.2, 5.85, -0.16, 'ARRIENDA', {fondo: 0xe9e9ea, tinta: 0x2b3a7a});
  aviso('frente', 7.2, 7.9, 5.2, 5.7, -0.16, 'ARRIENDA', {fondo: 0xe9e9ea, tinta: 0x2b3a7a});
  aviso('frente', 2.75, 3.6, 5.35, 5.85, -0.08, 'ARRIENDO', {fondo: 0x7fc4b4, tinta: 0xffffff});
  aviso('frente', 5.0, 5.8, 5.35, 5.85, -0.08, 'ARRIENDO', {fondo: 0x7fc4b4, tinta: 0xffffff});

  // ---------- Ground floor ----------
  function garaje(a, b, cols, trans) {
    caja(a, b, 0, 3.36, -0.03, 0, 'liso', CREMA);
    caja(a, a + 0.14, 0, 3.36, -0.12, 0, 'liso', CREMA);
    caja(b - 0.14, b, 0, 3.36, -0.12, 0, 'liso', CREMA);
    caja(a, b, 2.6, 2.74, -0.12, 0, 'liso', CREMA);
    caja(a + 0.14, b - 0.14, 0.04, 2.6, -0.06, 0, 'liso', AZUL);
    rejilla(a + 0.2, b - 0.2, 0.1, 2.55, cols, 5, (p, q, r, s) => {
      caja(p, q, r, s, -0.085, -0.06, 'liso', AZUL2);
      caja(p + 0.09, q - 0.09, r + 0.08, s - 0.08, -0.11, -0.085, 'liso', AZUL);
    }, {margenX: 0.06, margenY: 0.05});
    const w = (b - a - 0.28) / trans;
    for (let i = 0; i < trans; i++) {
      ventana('frente', a + 0.14 + i * w, a + 0.14 + (i + 1) * w, 2.74, 3.34, -0.03,
        {vidrio: 0x343c3e, marco: CREMA, grosor: 0.05, ny: i === 3 ? 3 : 1});
    }
  }
  garaje(7.2, 13.2, 7, 5);
  garaje(0.5, 4.6, 5, 3);
  // pedestrian entrance
  caja(5.1, 6.5, 0, 0.15, -0.35, 0, 'concreto', CONC);
  caja(5.2, 6.4, 0.15, 2.6, -0.04, 0, 'liso', CREMA);
  ventana('frente', 5.25, 6.05, 0.15, 2.45, -0.04, {vidrio: 0x3a4447, marco: 0xe0ddd5, grosor: 0.09, ny: 3});
  ventana('frente', 6.05, 6.38, 0.15, 2.45, -0.04, {vidrio: 0x3a4447, marco: 0xe0ddd5, grosor: 0.05, ny: 3});
  ventana('frente', 5.2, 6.4, 2.7, 3.34, 0, {vidrio: 0x343c3e, marco: CREMA, nx: 2});
  caja(6.75, 6.95, 1.35, 1.65, -0.07, 0, 'metal', 0x55524d);

  // ---------- Brick wall with the METROPOLITANO sign ----------
  const MX = 14.76, MZ = -0.35, MH = 4.85;
  caja(XR, MX, 0, MH, MZ, 16.85, 'ladrillo', LADMURO);
  caja(XR, MX + 0.012, MH - 0.27, MH, MZ - 0.012, 16.85, 'ladrillo', LADMURO2);
  caja(XR, MX + 0.012, 0.3, 0.55, MZ - 0.012, 16.85, 'ladrillo', LADMURO2);
  caja(XR, MX + 0.03, 0, 0.16, MZ - 0.02, 5, 'concreto', 0xaaa8a2);
  caja(XR, MX + 0.03, 0, 0.1, 5, 16.85, 'concreto', 0xaaa8a2);
  aviso('der', 4.6, 9.4, 2.85, 3.55, MX + 0.015, 'METROPOLITANO', {fondo: LADMURO, tinta: 0x2b2624});
  // security camera
  caja(MX, MX + 0.03, 4.3, 4.55, 0.2, 0.34, 'metal', 0xdedede);
  // downpipe at the junction with the facade
  caja(13.76, 13.84, 0, 3.5, -0.09, 0, 'metal', 0x6d625b);

  // ---------- Roof ----------
  caja(0, XR, H - 0.05, H + 0.12, -0.85, 0.3, 'metal', 0x77756f);
  caja(0, XR, H - 0.12, H + 0.02, -0.9, -0.8, 'metal', 0x5c5a56);
  techo(0.15, 13.7, 0.3, 4.4, H + 0.02, 'concreto', 0x85817a);
  techo(0.35, 13.7, 7.7, 12.65, H + 0.02, 'concreto', 0x85817a);
  caja(13.72, XR, H, H + 0.25, 0.3, 12.8, 'concreto', 0x7d7a73);
  caja(0, 0.15, H, H + 0.25, 0.3, 5.2, 'concreto', 0x7d7a73);
  caja(0.2, 0.35, H, H + 0.25, 7.7, 12.8, 'concreto', 0x7d7a73);
  caja(0.2, XR, H, H + 0.25, 12.65, 12.8, 'concreto', 0x7d7a73);
  // small roof elements visible above the side wall
  caja(13.2, 13.75, H, 14.85, 5.6, 6.3, 'concreto', 0x6d6a66);
  caja(13.0, 13.7, H, 15.2, 9.3, 10.0, 'concreto', 0xb5b2aa);
  caja(12.95, 13.75, 15.2, 15.3, 9.25, 10.05, 'metal', 0x77756f);
  caja(5.0, 8.0, H, 15.2, 8.2, 11.2, 'liso', GRIS);
  caja(4.9, 8.1, 15.2, 15.3, 8.1, 11.3, 'concreto', 0x7d7a73);

  // ---------- Back and light wells (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = 4.7 + f * 2.4;
    rejilla(0.8, 12.8, y, y + 1.3, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 17.0, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.45, margenY: 0});
    const yp = 4.8 + f * 2.5;
    ventana('izq', 5.7, 7.2, yp, yp + 1.2, 3.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 5.0, 7.1, yp, yp + 1.2, 10.5, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 2, 4.5, 1, 2.4, 17.0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(8, 9, 0, 2.2, 17.0, 17.05, 'metal', 0x4a4843);
}
