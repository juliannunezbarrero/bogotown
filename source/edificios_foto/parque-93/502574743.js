export const medidas = { ancho: 16.0, fondo: 30.7, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa56f58, BR2 = 0x8c5946, BRL = 0xb07a62, NEGRO = 0x202124;
  const VID = 0x8f9da3, VCORT = 0xb4bab8, VOSC = 0x46525a, GRIS = 0x8b8780;
  const B = 2.7;            // underside of the brick upper floors
  const H = 11.3, H2 = 12.1; // front and rear roof heights
  const pisos = [3.5, 6.15, 8.8];

  // ---------- Upper volumes ----------
  caja(4.3, 15.0, B, H, 0, 1.7, 'ladrillo', BR);
  caja(4.3, 15.3, B, H, 1.7, 8.0, 'ladrillo', BR);
  caja(3.9, 4.3, 0, H - 0.6, 0.6, 8.0, 'ladrillo', BR);
  caja(3.9, 15.9, B, H2, 8.0, 30.6, 'ladrillo', BR);
  caja(0, 3.9, 0, H, 9.8, 30.6, 'ladrillo', BR);

  // Soffits
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, B - 0.01, z0], [x1, B - 0.01, z0], [x1, B - 0.01, z1], [x0, B - 0.01, z1], 'liso', 0x9a9288);
  sof(4.3, 15.0, 0, 1.7);
  sof(4.3, 15.3, 1.7, 8.0);
  sof(3.9, 15.9, 8.0, 30.6);

  // ---------- Ground floor ----------
  caja(4.3, 11.5, 0, B, 0.7, 8.0, 'ladrillo', BR2);
  caja(11.5, 14.0, 0, B, 2.0, 8.0, 'ladrillo', BR2);
  caja(3.9, 14.0, 0, B, 8.0, 30.6, 'ladrillo', BR2);
  // Corner pier and columns along the driveway
  caja(14.35, 15.0, 0, B, 0.02, 0.95, 'ladrillo', BR);
  caja(14.0, 14.35, 0, B, 0.6, 2.6, 'ladrillo', BR2);
  caja(4.3, 4.75, 0, B, 0.02, 0.7, 'ladrillo', BR);
  for (let i = 0; i < 5; i++) {
    const z = 8.05 + i * 5.5;
    caja(15.3, 15.85, 0, B, z, z + 0.5, 'ladrillo', BR2);
  }
  // Ground-floor windows behind the garden
  ventana('frente', 5.0, 7.3, 0.9, 2.4, 0.7, {vidrio: VOSC, marco: NEGRO, nx: 3});
  ventana('frente', 7.8, 10.1, 0.9, 2.4, 0.7, {vidrio: VOSC, marco: NEGRO, nx: 3});
  // Wrought-iron grille next to the entrance
  pano('frente', 10.5, 11.3, 0.1, 2.45, 0.68, 'liso', 0x15171a);
  for (let i = 0; i <= 6; i++) {
    const x = 10.5 + i * 0.128;
    caja(x, x + 0.03, 0.1, 2.45, 0.62, 0.7, 'metal', NEGRO);
  }
  for (let i = 0; i < 4; i++) {
    caja(10.5, 11.3, 0.15 + i * 0.74, 0.19 + i * 0.74, 0.61, 0.7, 'metal', NEGRO);
  }
  // Recessed glazed entrance, raised landing
  caja(11.5, 14.35, 0, 0.18, 0.05, 2.0, 'concreto', 0xc4c0b6);
  ventana('frente', 12.1, 13.9, 0.18, 2.5, 2.0, {vidrio: 0x77807d, marco: 0x5e5a54, nx: 2});
  caja(12.93, 12.96, 0.9, 1.6, 1.88, 2.0, 'metal', 0xc0c0bc);
  aviso('frente', 12.3, 12.85, 1.95, 2.25, 1.92, 'EDIFICIO', {fondo: 0xd8d2bd, tinta: 0x333333});
  // Address lettering
  aviso('frente', 11.7, 13.7, 2.88, 3.08, -0.02, 'CRA. 10 Nº 93-66', {fondo: BR, tinta: 0x2a1d18});

  // Driveway gate with diagonal slats
  caja(15.0, 15.06, 0, 2.65, 0.82, 0.9, 'metal', NEGRO);
  caja(15.82, 15.9, 0, 2.65, 0.82, 0.9, 'metal', NEGRO);
  caja(15.0, 15.9, 0.05, 0.13, 0.82, 0.9, 'metal', NEGRO);
  caja(15.0, 15.9, 2.57, 2.65, 0.82, 0.9, 'metal', NEGRO);
  for (let i = 0; i < 10; i++) {
    const y = 0.7 + i * 0.19;
    cuad([15.03, y, 0.86], [15.87, y - 0.58, 0.86], [15.87, y - 0.46, 0.86], [15.03, y + 0.12, 0.86], 'metal', NEGRO);
  }

  // ---------- Main facade: 3 floors x 3 wide windows ----------
  const cols = [[4.5, 6.95], [7.6, 10.05], [10.75, 13.2]];
  for (let f = 0; f < 3; f++) {
    const y = pisos[f];
    for (let c = 0; c < 3; c++) {
      const a = cols[c][0], b = cols[c][1];
      ventana('frente', a, b, y, y + 1.45, 0, {vidrio: (c + f) % 2 === 0 ? VCORT : VID, marco: NEGRO, grosor: 0.06});
      // Narrow side lights
      caja(a + 0.3, a + 0.35, y, y + 1.45, -0.05, 0, 'metal', NEGRO);
      caja(b - 0.35, b - 0.3, y, y + 1.45, -0.05, 0, 'metal', NEGRO);
      // Brick sill and header
      caja(a - 0.08, b + 0.08, y - 0.13, y, -0.09, 0, 'ladrillo', BR2);
      pano('frente', a - 0.05, b + 0.05, y + 1.46, y + 1.66, -0.012, 'ladrillo', BRL);
    }
  }
  // For-sale notices seen in the windows
  aviso('frente', 4.9, 5.85, 9.6, 10.1, -0.07, 'VENDO', {fondo: 0xe9e9e6, tinta: 0x9a2a35});

  // ---------- Right side ----------
  const lado = (p, a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, p, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, nx: b - a > 0.9 ? 2 : 1});
    caja(p, p + 0.07, y0 - 0.1, y0, a - 0.05, b + 0.05, 'ladrillo', BR2);
  };
  const colsC = [[9.5, 10.8], [12.1, 12.5], [13.4, 13.8], [15.3, 16.7], [18.0, 18.4],
                 [19.7, 21.1], [22.5, 22.9], [24.2, 25.6], [27.4, 28.8]];
  for (let f = 0; f < 3; f++) {
    const y = pisos[f];
    lado(15.0, 0.65, 1.02, y + 0.2, y + 1.3);
    lado(15.3, 3.5, 3.87, y + 0.2, y + 1.3);
    lado(15.3, 5.7, 6.7, y + 0.05, y + 1.4);
    for (let c = 0; c < colsC.length; c++) {
      lado(15.9, colsC[c][0], colsC[c][1], y + 0.05, y + 1.4);
    }
  }

  // ---------- Left side and set-back left wing ----------
  for (let f = 0; f < 3; f++) {
    const y = pisos[f];
    ventana('frente', 0.8, 3.1, y, y + 1.45, 9.8, {vidrio: VID, marco: NEGRO, nx: 2});
    caja(0.72, 3.18, y - 0.13, y, 9.72, 9.8, 'ladrillo', BR2);
    ventana('izq', 3.2, 3.6, y + 0.2, y + 1.3, 3.9, {vidrio: VOSC, marco: NEGRO, grosor: 0.05});
    ventana('izq', 6.0, 7.2, y + 0.05, y + 1.4, 3.9, {vidrio: VOSC, marco: NEGRO, nx: 2});
  }
  ventana('frente', 0.8, 3.1, 0.9, 2.3, 9.8, {vidrio: VOSC, marco: NEGRO, nx: 2});

  // ---------- Back ----------
  const colsF = [[0.9, 3.1], [4.9, 7.1], [8.7, 10.9], [12.5, 14.7]];
  for (let f = 0; f < 3; f++) {
    const y = pisos[f];
    for (let c = 0; c < 4; c++) {
      ventana('fondo', colsF[c][0], colsF[c][1], y, y + 1.4, 30.6, {vidrio: VID, marco: NEGRO, nx: 2});
      caja(colsF[c][0] - 0.05, colsF[c][1] + 0.05, y - 0.1, y, 30.6, 30.67, 'ladrillo', BR2);
    }
  }
  ventana('fondo', 5.0, 6.0, 0.05, 2.2, 30.6, {vidrio: VOSC, marco: NEGRO});
  ventana('fondo', 8.7, 10.9, 0.9, 2.2, 30.6, {vidrio: VOSC, marco: NEGRO, nx: 2});

  // ---------- Roof ----------
  techo(4.55, 14.75, 0.25, 1.7, H + 0.02, 'concreto', GRIS);
  techo(4.55, 15.05, 1.7, 8.0, H + 0.02, 'concreto', GRIS);
  techo(4.15, 15.65, 8.25, 30.35, H2 + 0.02, 'concreto', GRIS);
  techo(0.25, 3.9, 10.05, 30.35, H + 0.02, 'concreto', GRIS);

  const R = {alto: 0.5, color: 0x25303c, cada: 1.5};
  baranda('frente', 4.35, 14.95, H, 0.08, R);
  baranda('der', 0.08, 1.8, H, 14.92, R);
  baranda('frente', 14.92, 15.22, H, 1.8, {alto: 0.5, color: 0x25303c, cada: 0.3});
  baranda('der', 1.8, 8.0, H, 15.22, R);
  baranda('izq', 0.08, 8.0, H, 4.38, R);
  baranda('frente', 0.08, 3.9, H, 9.88, R);

  // Stair bulkhead and brick chimneys
  caja(7.0, 10.6, H2, 13.1, 15.0, 19.5, 'ladrillo', BR);
  techo(6.95, 10.65, 14.95, 19.55, 13.12, 'concreto', GRIS);
  ventana('frente', 7.5, 8.4, H2 + 0.05, 12.95, 15.0, {vidrio: VOSC, marco: NEGRO});
  const chim = (x, z, y) => {
    caja(x, x + 0.8, y, 13.2, z, z + 0.8, 'ladrillo', BR2);
    caja(x - 0.08, x + 0.88, 13.2, 13.35, z - 0.08, z + 0.88, 'concreto', 0x9b8f84);
    caja(x + 0.2, x + 0.6, 13.35, 13.5, z + 0.2, z + 0.6, 'ladrillo', BR2);
  };
  chim(1.4, 12.5, H);
  chim(4.6, 22.0, H2);
  chim(12.6, 24.5, H2);
}
