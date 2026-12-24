export const medidas = { ancho: 11.2, fondo: 31.6, alto: 33.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LAD2 = 0x96593d, GRIS = 0x74777b, OSC = 0x3b3e47, PIEDRA = 0x34343a;
  const ALU = 0xc4c8ca, VID = 0x9fb2bd, VOSC = 0x27323a, MARCO = 0x5a5d60, CONC = 0xa7a49b;
  const P = 2.9, Y0 = 4.7, HG = 1.8, N = 9; // upper storeys: glass from Y0 + k*P
  const TOP = 30.3, CR = 30.9;

  // ---------- MASSING ----------
  caja(0, 10, 0, TOP, 2.6, 10, 'ladrillo', LAD);            // front tower
  caja(0, 10, 3.5, 15.2, 1.2, 2.6, 'ladrillo', LAD);        // front layer, lower floors
  caja(4.4, 10, 15.2, TOP, 1.2, 2.6, 'ladrillo', LAD);      // front layer beside open terraces
  caja(0.9, 10, 0, TOP, 10, 20, 'ladrillo', LAD);           // middle body
  caja(0.9, 9.4, 0, 27.4, 20, 31.4, 'ladrillo', LAD);       // rear body

  // ---------- GROUND FLOOR ----------
  caja(0, 4.9, 0, 3.5, 1.8, 2.6, 'ladrillo', LAD2);
  caja(7.6, 10, 0, 3.5, 1.2, 2.6, 'ladrillo', LAD);
  caja(0, 0.7, 0, 3.5, 1.2, 1.8, 'ladrillo', LAD);
  caja(3.9, 4.9, 0, 3.5, 1.2, 1.8, 'ladrillo', LAD);
  caja(0.7, 3.9, 0, 0.6, 1.35, 1.8, 'ladrillo', LAD2);
  ventana('frente', 0.7, 3.9, 0.6, 3.45, 1.8, {vidrio: VOSC, marco: ALU, grosor: 0.06, nx: 1, ny: 4});
  // recessed entrance
  caja(4.9, 7.6, 0, 0.75, 0.6, 2.6, 'concreto', CONC);
  pano('frente', 4.9, 7.6, 0.75, 3.5, 2.58, 'liso', PIEDRA);
  caja(4.9, 5.4, 0.75, 3.5, 2.2, 2.6, 'concreto', PIEDRA);
  ventana('frente', 5.45, 7.55, 0.75, 3.2, 2.56, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  caja(6.42, 6.47, 1.3, 2.4, 2.44, 2.56, 'metal', ALU);
  // entrance steps
  for (let i = 0; i < 5; i++) {
    caja(4.7 - (4 - i) * 0.15, 7.9 + (4 - i) * 0.15, i * 0.15, (i + 1) * 0.15, -0.9 + i * 0.36, 1.2, 'concreto', i % 2 ? CONC : 0xb5b2a9);
  }
  aviso('frente', 8.55, 9.65, 2.0, 2.4, 1.18, '8-29', {fondo: LAD, tinta: 0x3a2b25});

  // ---------- PROJECTING FRONT BAY ----------
  // brick parapet of the second floor
  caja(0.1, 8.9, 3.5, 4.6, 0, 1.2, 'ladrillo', LAD);
  caja(0.1, 8.9, 3.5, 3.78, -0.04, 0, 'ladrillo', LAD2);
  caja(0.05, 8.95, 4.6, 4.7, -0.05, 1.2, 'concreto', OSC);

  for (let k = 0; k < N; k++) {
    const y = Y0 + k * P, y1 = y + HG;
    const abierto = k >= 4;
    const v = k === 0 ? VOSC : VID;
    const xi = abierto ? 4.4 : 0.35;
    caja(xi, 8.65, y, y1, 0.3, 1.2, 'liso', OSC);
    if (!abierto) {
      ventana('frente', 0.35, 4.42, y, y1, 0.3, {vidrio: v, marco: ALU, grosor: 0.08, nx: 2, ny: 1});
      caja(0.4, 4.4, y + 0.26, y + 0.31, 0.22, 0.3, 'metal', ALU);
      ventana('izq', 0.32, 1.18, y, y1, 0.35, {vidrio: v, marco: ALU});
    } else {
      // open terrace on the left half
      ventana('frente', 0.4, 4.2, y, y1, 2.6, {vidrio: VOSC, marco: MARCO, nx: 3});
      baranda('frente', 0.25, 4.4, y, 0.2, {alto: 0.35, color: MARCO, cada: 1});
      ventana('izq', 0.35, 1.18, y, y1, 4.4, {vidrio: v, marco: ALU});
      caja(0.15, 0.35, y, y1, 2.4, 2.6, 'ladrillo', LAD);
    }
    ventana('frente', 4.42, 8.65, y, y1, 0.3, {vidrio: v, marco: ALU, grosor: 0.08, nx: 2, ny: 1});
    caja(4.45, 8.6, y + 0.26, y + 0.31, 0.22, 0.3, 'metal', ALU);
    caja(4.34, 4.5, y, y1, 0.18, 0.32, 'metal', ALU);
    ventana('der', 0.32, 1.18, y, y1, 8.65, {vidrio: v, marco: ALU});

    // spandrel band: two granite strips with a dark groove
    const zb = k >= 3 ? 2.6 : 1.2;
    if (k < N - 1) {
      caja(0.1, 8.9, y1, y1 + 0.45, 0, zb, 'concreto', GRIS);
      caja(0.2, 8.8, y1 + 0.45, y1 + 0.77, 0.1, zb, 'liso', OSC);
      caja(0.04, 8.96, y1 + 0.77, y1 + 1.1, -0.06, zb, 'concreto', GRIS);
    } else {
      caja(0.1, 8.9, y1, CR, 0, zb, 'ladrillo', LAD);
      caja(0.04, 8.96, CR, CR + 0.12, -0.06, zb, 'concreto', GRIS);
    }
  }

  // ---------- RIGHT SIDE ----------
  // dark ground-floor opening
  ventana('der', 3.4, 5.8, 0.5, 3.2, 10, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 3});
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * P;
    const op = {vidrio: VID, marco: MARCO};
    if (k === 0 || k === 1 || k === 3) {
      ventana('der', 4.2, 4.8, y + 0.1, y + 1.6, 10, op);
      ventana('der', 5.4, 6.0, y + 0.1, y + 1.6, 10, op);
    } else {
      ventana('der', 3.4, 6.0, y + 0.2, y + 1.6, 10, {vidrio: VID, marco: MARCO, nx: 3});
      if (k > 3) {
        caja(10, 10.05, y + 0.1, y + 1.7, 7.4, 8.8, 'concreto', GRIS);
        ventana('der', 7.5, 8.7, y + 0.2, y + 1.6, 10.05, op);
      }
    }
    // balconies on the lower floors, windows above
    if (k >= 1 && k <= 3) {
      const b = y - 0.75;
      ventana('der', 9.9, 12.5, b + 0.15, y + 1.55, 10, {vidrio: VOSC, marco: MARCO, nx: 3});
      caja(10, 10.95, b - 0.1, b + 0.1, 9.7, 12.8, 'concreto', GRIS);
      caja(10.83, 10.95, b + 0.1, b + 0.75, 9.7, 12.8, 'concreto', GRIS);
      caja(10, 10.83, b + 0.1, b + 0.75, 9.7, 9.82, 'concreto', GRIS);
      caja(10, 10.83, b + 0.1, b + 0.75, 12.68, 12.8, 'concreto', GRIS);
      baranda('der', 9.75, 12.75, b + 0.75, 10.89, {alto: 0.35, color: 0x2c2d30, cada: 0.6});
      if (k === 3) caja(10.55, 10.83, b + 0.7, b + 1.15, 9.9, 12.6, 'liso', 0x46582f);
    } else {
      ventana('der', 10.4, 12.3, y + 0.2, y + 1.6, 10, {vidrio: VID, marco: MARCO, nx: 2});
    }
    // stair strip between the two pilasters
    ventana('der', 14.75, 16.25, y - 0.3, y + 1.6, 10.12, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('der', 18.1, 19.4, y + 0.2, y + 1.6, 10, op);
    // rear body
    if (k < 8) {
      ventana('der', 21, 23.4, y + 0.1, y + 1.6, 9.4, {vidrio: VID, marco: MARCO, nx: 3});
      ventana('der', 28.9, 30.4, y + 0.2, y + 1.6, 9.4, op);
      const b = y - 0.75;
      ventana('der', 24.8, 27.4, b + 0.15, y + 1.55, 9.4, {vidrio: VOSC, marco: MARCO, nx: 3});
      caja(9.4, 10.2, b - 0.1, b + 0.1, 24.6, 27.6, 'concreto', GRIS);
      caja(10.08, 10.2, b + 0.1, b + 0.75, 24.6, 27.6, 'concreto', GRIS);
      caja(9.4, 10.08, b + 0.1, b + 0.75, 24.6, 24.72, 'concreto', GRIS);
      baranda('der', 24.65, 27.55, b + 0.75, 10.14, {alto: 0.35, color: 0x2c2d30, cada: 0.7});
    }
  }
  caja(10, 10.12, 0, TOP, 14, 17, 'concreto', 0xb4b1a8);
  caja(10, 10.6, 0, 31.4, 13.1, 14.1, 'ladrillo', LAD);
  caja(10, 10.6, 0, 31.4, 16.9, 17.8, 'ladrillo', LAD);

  // ---------- LOW SIDE WING WITH PLANTED TERRACE ----------
  caja(10, 11.2, 0, 3.0, 10.4, 16, 'ladrillo', LAD2);
  caja(10.85, 11.2, 0, 3.0, 9, 10.4, 'ladrillo', LAD);
  caja(10, 11.2, 3.0, 3.75, 9, 16, 'ladrillo', LAD);
  caja(10, 11.2, 3.75, 3.95, 8.95, 16, 'concreto', GRIS);
  caja(10.7, 11.15, 3.95, 4.4, 9.05, 15.9, 'liso', 0x46582f);
  caja(10.05, 10.7, 3.95, 4.35, 9.05, 9.5, 'liso', 0x3f522b);
  ventana('frente', 10.05, 10.82, 0.1, 2.7, 10.4, {vidrio: VOSC, marco: 0x8a4a2c, grosor: 0.09, ny: 8});

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * P;
    ventana('izq', 6.4, 7.8, y + 0.2, y + 1.6, 0, {vidrio: VID, marco: MARCO, nx: 2});
    const b = y - 0.75;
    ventana('izq', 10.9, 13.3, b + 0.15, y + 1.55, 0.9, {vidrio: VOSC, marco: MARCO, nx: 3});
    caja(0.05, 0.9, b - 0.1, b + 0.1, 10.6, 13.6, 'concreto', GRIS);
    caja(0.05, 0.17, b + 0.1, b + 0.8, 10.6, 13.6, 'concreto', GRIS);
    caja(0.17, 0.9, b + 0.1, b + 0.8, 13.48, 13.6, 'concreto', GRIS);
    ventana('izq', 15.5, 17.3, y + 0.2, y + 1.6, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
    if (k < 8) {
      ventana('izq', 21.5, 23.7, y + 0.2, y + 1.6, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('izq', 26.8, 28.4, y + 0.2, y + 1.6, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- BACK ----------
  for (let k = 0; k < 8; k++) {
    const y = Y0 + k * P;
    ventana('fondo', 1.7, 4.5, y, y + 1.6, 31.4, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.8, 8.6, y, y + 1.6, 31.4, {vidrio: VID, marco: MARCO, nx: 3});
    caja(0.9, 9.4, y + 1.85, y + 2.05, 31.4, 31.48, 'concreto', GRIS);
  }
  ventana('fondo', 2, 4.4, 0.9, 2.8, 31.4, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 6.4, 7.5, 0.05, 2.4, 31.4, {vidrio: VOSC, marco: MARCO});

  // ---------- ROOF ----------
  techo(0.2, 9.8, 2.7, 9.9, TOP + 0.02, 'concreto', 0x8b8780);
  techo(1.1, 9.8, 10, 19.8, TOP + 0.02, 'concreto', 0x8b8780);
  techo(1.1, 9.2, 20.1, 31.2, 27.42, 'concreto', 0x8b8780);
  // parapets
  caja(8.9, 10, TOP, CR + 0.12, 1.2, 1.4, 'ladrillo', LAD);
  caja(9.8, 10, TOP, CR + 0.12, 1.4, 20, 'ladrillo', LAD);
  caja(0, 0.2, TOP, CR + 0.12, 2.6, 10, 'ladrillo', LAD);
  caja(0, 1.1, TOP, CR + 0.12, 9.8, 10, 'ladrillo', LAD);
  caja(0.9, 1.1, TOP, CR + 0.12, 10, 20, 'ladrillo', LAD);
  caja(1.1, 9.8, TOP, CR + 0.12, 19.8, 20, 'ladrillo', LAD);
  caja(0.9, 1.1, 27.4, 28.2, 20, 31.4, 'ladrillo', LAD);
  caja(9.2, 9.4, 27.4, 28.2, 20, 31.4, 'ladrillo', LAD);
  caja(1.1, 9.2, 27.4, 28.2, 31.2, 31.4, 'ladrillo', LAD);
  ventana('fondo', 3.5, 6.5, 28.3, 29.8, 20, {vidrio: VID, marco: MARCO, nx: 3});
  // lift and stair machine room
  caja(5.2, 9.8, TOP, 33, 13.4, 17.6, 'ladrillo', LAD);
  caja(5.1, 9.9, 33, 33.2, 13.3, 17.7, 'concreto', GRIS);
  ventana('frente', 6.4, 8.4, 31.4, 32.4, 13.4, {vidrio: VOSC, marco: MARCO, nx: 2});
  caja(2.2, 3.6, TOP, 31.3, 14, 15.4, 'metal', 0x9a9d9e);
}
