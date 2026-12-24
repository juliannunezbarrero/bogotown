export const medidas = { ancho: 16.6, fondo: 23.9, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa88562, BR2 = 0x9c7a59, CR = 0xd8d5c4, DK = 0x2c2b31, FR = 0xc6cac8;
  const GL = 0x8fa3ad, GR = 0xb4cac8, RF = 0x8b8880, DF = 0x4a4c50;
  const H = 2.8, Y0 = 3.1, YF = 11.5, YR = 14.7, YP = 15.1;
  const XS = 14.9;

  // ---------- brick base (blind wall towards the street) ----------
  caja(0.75, 15.8, 0, Y0, 1.2, 11.7, 'ladrillo', BR);
  caja(5, 15.8, 0, Y0, 11.7, 16.7, 'ladrillo', BR);
  caja(0.55, 15.55, 0, Y0, 16.7, 23.7, 'ladrillo', BR);
  caja(15.5, 16.5, 0, Y0, 2.15, 22.6, 'ladrillo', BR);
  // coping of the terrace on the right side
  caja(15, 16.55, Y0, Y0 + 0.15, 2.15, 22.6, 'liso', CR);
  caja(15, 15.8, Y0, Y0 + 0.15, 1.2, 2.15, 'liso', CR);

  // ---------- upper body, with the light well on the left ----------
  caja(0.75, XS, Y0, YR, 1.6, 11.7, 'ladrillo', BR);
  caja(5, XS, Y0, YR, 11.7, 16.7, 'ladrillo', BR);
  caja(0.55, XS, Y0, YR, 16.7, 23.7, 'ladrillo', BR);
  // cream wall at the back of the loggias
  caja(0.75, 13.2, Y0, YR, 1.5, 1.62, 'liso', CR);

  // ---------- brick corner tower ----------
  caja(13.2, 15, 0, 15.3, 1.2, 4.5, 'ladrillo', BR);
  caja(13.15, 15.05, 15.3, 15.38, 1.15, 4.55, 'concreto', 0x9a8c78);
  caja(15, 15.25, 14.75, 14.87, 2, 2.12, 'metal', DF);
  caja(15, 15.25, 14.75, 14.87, 3.6, 3.72, 'metal', DF);

  // ---------- front, three projecting floors ----------
  caja(0.75, 13.1, 2.95, Y0, 0.4, 1.6, 'liso', DK); // dark soffit
  caja(12.75, 13.2, Y0, YF, 0.9, 1.6, 'liso', DK);  // dark column by the tower
  caja(6.9, 8.0, Y0, YF, 0.3, 1.6, 'liso', DK);     // dark vertical strip
  caja(0.75, 1.5, Y0, YF, 0.3, 1.6, 'liso', DK);    // dark left end
  for (let i = 0; i < 3; i++) {
    const y = Y0 + H * i, s = y + 0.45, t = y + H;
    // slabs
    caja(10.6, 13.1, y, s, 0.12, 1.6, 'liso', CR);
    caja(8.0, 10.6, y, s, 0.3, 1.6, 'liso', i === 0 ? DK : CR);
    caja(1.5, 6.9, y, s, 0.2, 1.6, 'liso', CR);
    // glazed bay
    caja(8.05, 10.55, s, t, 0.4, 1.6, 'vidrio', GL);
    ventana('frente', 8.02, 10.58, s, t - 0.03, 0.4, {vidrio: GL, marco: FR, grosor: 0.09, nx: 3, ny: 2});
    ventana('der', 0.42, 1.48, s, t - 0.03, 10.55, {vidrio: GL, marco: FR, grosor: 0.07, nx: 1, ny: 2});
    // right corner balcony
    ventana('frente', 10.8, 12.65, s, t - 0.25, 1.5, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    baranda('frente', 10.65, 13.05, s, 0.2, {alto: 0.95, color: FR, vidrio: GR});
    baranda('der', 0.2, 0.95, s, 13.03, {alto: 0.95, color: FR, vidrio: GR});
    // central balcony
    ventana('frente', 4.2, 6.6, s, t - 0.25, 1.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
    baranda('frente', 3.95, 6.88, s, 0.28, {alto: 0.95, color: FR, vidrio: GR});
    // cream pier and left bay
    caja(3.3, 3.9, s, t, 0.25, 1.6, 'liso', CR);
    caja(1.5, 3.3, s, t, 0.4, 1.6, 'vidrio', GL);
    ventana('frente', 1.52, 3.28, s, t - 0.03, 0.4, {vidrio: GL, marco: FR, grosor: 0.09, nx: 2, ny: 2});
  }

  // ---------- top floor: projecting brick frame ----------
  const a = 12.2, b = 14.5;
  caja(0.75, 13.2, YF, a, 0.05, 1.6, 'ladrillo', BR);
  caja(0.75, 13.2, b, YP, 0.05, 1.6, 'ladrillo', BR);
  caja(12.85, 13.2, a, b, 0.05, 0.45, 'ladrillo', BR);
  caja(0.75, 1.1, a, b, 0.05, 1.6, 'ladrillo', BR);
  caja(0.75, 13.22, YP, YP + 0.06, 0.03, 1.6, 'concreto', 0x9a8c78);
  // corner loggia
  ventana('frente', 10.95, 12.8, a, b - 0.15, 1.5, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  baranda('frente', 10.7, 12.85, a, 0.25, {alto: 0.65, color: FR, vidrio: GR});
  baranda('der', 0.45, 1.2, a, 13.05, {alto: 0.65, color: FR, vidrio: GR});
  // glazed box
  caja(8.3, 10.7, a, b, 0.35, 1.6, 'vidrio', GL);
  ventana('frente', 8.3, 10.7, a, b, 0.35, {vidrio: GL, marco: FR, grosor: 0.09, nx: 3, ny: 2});
  ventana('der', 0.4, 1.48, a, b, 10.7, {vidrio: GL, marco: FR, nx: 1, ny: 1});
  // cream panels
  caja(7.2, 8.3, a, b, 0.2, 1.6, 'liso', CR);
  caja(3.7, 4.4, a, b, 0.2, 1.6, 'liso', CR);
  // central loggia
  ventana('frente', 4.7, 6.9, a, b - 0.15, 1.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  baranda('frente', 4.4, 7.2, a, 0.25, {alto: 0.65, color: FR, vidrio: GR});
  // left glazing
  caja(1.1, 3.7, a, b, 0.35, 1.6, 'vidrio', GL);
  ventana('frente', 1.1, 3.7, a, b, 0.35, {vidrio: GL, marco: FR, grosor: 0.09, nx: 3, ny: 2});

  // ---------- right side ----------
  const lev = [3.1, 5.9, 8.7, 11.6];
  for (let i = 0; i < 4; i++) {
    const y = lev[i], s = y + 0.4, t = i < 3 ? lev[i + 1] : 14.35;
    // slit windows of the brick tower
    ventana('der', 3.95, 4.25, s + 0.2, t - 0.2, 15, {vidrio: 0x3c444a, marco: DF, grosor: 0.04, saliente: 0.03});
    for (let k = 0; k < 2; k++) {
      const z0 = 4.6 + k * 8.8, zm = z0 + 3.7, z1 = z0 + 8.8;
      // slabs
      caja(XS - 0.05, 15.4, y, s, z0, zm, 'liso', CR);
      caja(XS - 0.05, 16.15, y, s, zm, z1 - 0.2, 'liso', CR);
      // glazed volume
      caja(XS - 0.05, 15.3, s, t, z0, zm, 'liso', CR);
      ventana('der', z0 + 0.12, zm - 0.12, s, t - 0.05, 15.3, {vidrio: GL, marco: FR, grosor: 0.08, nx: 3, ny: 2});
      // balcony
      pano('der', zm, z1 - 0.2, s, t, XS + 0.02, 'liso', CR);
      ventana('der', zm + 0.4, z1 - 0.7, s, t - 0.25, XS + 0.02, {vidrio: GL, marco: FR, nx: 4, ny: 1});
      baranda('der', zm + 0.05, z1 - 0.25, s, 16.08, {alto: 0.95, color: FR, vidrio: GR});
      baranda('frente', 15.32, 16.08, s, zm + 0.06, {alto: 0.95, color: FR, vidrio: GR});
      baranda('fondo', 15, 16.08, s, z1 - 0.26, {alto: 0.95, color: FR, vidrio: GR});
      // dividing fin at the end of each balcony
      caja(XS - 0.05, 15.6, s, t, z1 - 0.2, z1, 'liso', CR);
    }
  }
  caja(XS - 0.05, 16.2, 14.35, 14.75, 4.5, 22.2, 'liso', CR); // roof overhang

  // side base: high windows and entrance
  for (let k = 0; k < 5; k++) {
    if (k === 2) continue;
    const z = 4 + k * 3.6;
    ventana('der', z, z + 2, 1.7, 2.6, 16.5, {vidrio: 0x55636b, marco: DF, nx: 3, ny: 1});
  }
  ventana('der', 11.2, 13.2, 0.05, 2.5, 16.5, {vidrio: 0x55636b, marco: DF, nx: 2, ny: 1});

  // ---------- back ----------
  for (let i = 0; i < 4; i++) {
    const y = lev[i];
    caja(0.55, XS, y, y + 0.25, 23.6, 23.76, 'liso', CR);
    rejilla(1.1, 14.4, y + 0.3, y + 2.6, 4, 1, (a0, a1, y0, y1, c) => {
      const low = c === 1 || c === 2;
      ventana('fondo', a0, a1, low ? y0 : y0 + 0.75, y1, 23.7, {vidrio: GL, marco: FR, nx: low ? 3 : 2, ny: 1});
      if (low) baranda('fondo', a0, a1, y0, 23.82, {alto: 0.95, color: FR, vidrio: GR});
    }, {margenX: 0.5, margenY: 0});
    // light well windows
    ventana('izq', 12.6, 15.8, y + 0.95, y + 2.5, 5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
    ventana('fondo', 1.8, 3.8, y + 0.95, y + 2.5, 11.7, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('frente', 1.8, 3.8, y + 0.95, y + 2.5, 16.7, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }
  ventana('fondo', 6.5, 8.5, 0.05, 2.4, 23.7, {vidrio: 0x55636b, marco: DF, nx: 2, ny: 1});

  // ---------- roof and parapets ----------
  techo(0.95, 14.7, 1.6, 11.5, YR + 0.02, 'concreto', RF);
  techo(5.2, 14.7, 11.5, 16.9, YR + 0.02, 'concreto', RF);
  techo(0.75, 14.7, 16.9, 23.5, YR + 0.02, 'concreto', RF);
  caja(0.75, 0.95, YR, YP, 1.6, 11.7, 'ladrillo', BR2);
  caja(0.75, 5.2, YR, YP, 11.5, 11.7, 'ladrillo', BR2);
  caja(5, 5.2, YR, YP, 11.7, 16.7, 'ladrillo', BR2);
  caja(0.55, 5.2, YR, YP, 16.7, 16.9, 'ladrillo', BR2);
  caja(0.55, 0.75, YR, YP, 16.9, 23.7, 'ladrillo', BR2);
  caja(0.75, XS, YR, YP, 23.5, 23.7, 'ladrillo', BR2);
  caja(14.7, XS, YR, YP, 4.5, 23.5, 'liso', CR);
  // set-back stair and lift housing
  caja(7.5, 11, YR, 16.3, 12, 16, 'ladrillo', BR2);
  caja(7.4, 11.1, 16.3, 16.4, 11.9, 16.1, 'concreto', RF);
  ventana('der', 13.2, 14.1, YR + 0.05, 16.1, 11, {vidrio: 0x55636b, marco: DF});
}
