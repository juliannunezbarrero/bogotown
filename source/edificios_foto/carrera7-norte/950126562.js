export const medidas = { ancho: 20.2, fondo: 14.3, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5603f, LAD2 = 0x93523a, CON = 0xaaa193, GRIS = 0x85827b;
  const VID = 0x36424a, MAR = 0x2b2a28, BLANCO = 0xd9dcdc;
  const H = 2.8;
  const HR = 11.5, HB = 12.0, HD = 11.6;

  // ---------- Main volumes ----------
  caja(0.05, 3.4, 0, HR, 4.2, 13.5, 'ladrillo', LAD);          // recessed left wing
  caja(3.4, 8.6, 0, HB, 2.85, 13.5, 'ladrillo', LAD);          // projecting glazed bay
  caja(8.6, 11.0, 0, HB, 2.85, 10.6, 'ladrillo', LAD);         // bay, next to the tower
  caja(16.4, 19.5, 0, HD, 1.9, 11.2, 'ladrillo', LAD);         // right wing
  caja(19.5, 19.88, 0, HD - 0.4, 7.25, 9.3, 'ladrillo', LAD2); // small side projection

  // Front tower with a recessed vertical glass slot
  const T0 = 0.65, TB = 8.0, TY = 12.9;
  caja(11.0, 16.4, 0, TY, 1.25, TB, 'ladrillo', LAD);
  caja(11.0, 11.4, 0, TY, T0, 1.25, 'ladrillo', LAD);
  caja(13.0, 16.4, 0, TY, T0, 1.25, 'ladrillo', LAD);
  caja(11.4, 13.0, TY - 0.3, TY, T0, 1.25, 'ladrillo', LAD);
  // Lower block behind the tower
  caja(11.0, 16.4, 0, HD, TB, 10.6, 'ladrillo', LAD);

  // ---------- Tower's sloping top, rising to the right ----------
  const yL = 13.3, yR = 15.1;
  cuad([11.0, TY, T0], [16.4, TY, T0], [16.4, yR, T0], [11.0, yL, T0], 'ladrillo', LAD);
  cuad([11.0, TY, TB], [16.4, TY, TB], [16.4, yR, TB], [11.0, yL, TB], 'ladrillo', LAD);
  pano('izq', T0, TB, TY, yL, 11.0, 'ladrillo', LAD);
  pano('der', T0, TB, TY, yR, 16.4, 'ladrillo', LAD);
  cuad([11.0, yL, T0], [16.4, yR, T0], [16.4, yR, TB], [11.0, yL, TB], 'metal', BLANCO);
  // Pale metal edge along the slope
  cuad([11.0, yL - 0.18, T0 - 0.02], [16.4, yR - 0.18, T0 - 0.02],
       [16.4, yR + 0.04, T0 - 0.02], [11.0, yL + 0.04, T0 - 0.02], 'metal', BLANCO);
  cuad([11.0, yL + 0.04, T0 - 0.02], [16.4, yR + 0.04, T0 - 0.02],
       [16.4, yR + 0.04, T0 + 0.2], [11.0, yL + 0.04, T0 + 0.2], 'metal', BLANCO);
  // Stepped brick teeth on the left wall of the tower
  for (let i = 0; i < 5; i++) {
    const z = T0 + 0.03 + i * 1.5;
    caja(11.02, 11.35, yL - 0.1, yL + 0.65, z, z + 0.55, 'ladrillo', LAD2);
  }

  // Sloping skylight over the bay, leaning on the tower
  const sz0 = 4.0, sz1 = 8.0;
  cuad([8.4, HB + 0.05, sz0], [11.0, 13.2, sz0], [11.0, 13.2, sz1], [8.4, HB + 0.05, sz1], 'metal', BLANCO);
  cuad([8.4, HB, sz0], [11.0, HB, sz0], [11.0, 13.2, sz0], [8.4, HB + 0.05, sz0], 'ladrillo', LAD);
  cuad([8.4, HB, sz1], [11.0, HB, sz1], [11.0, 13.2, sz1], [8.4, HB + 0.05, sz1], 'ladrillo', LAD);

  // ---------- Flat roofs and copings ----------
  techo(0.05, 3.4, 4.2, 13.5, HR + 0.02, 'concreto', GRIS);
  techo(3.4, 8.6, 2.85, 13.5, HB + 0.02, 'concreto', GRIS);
  techo(8.6, 11.0, 2.85, 10.6, HB + 0.02, 'concreto', GRIS);
  techo(16.4, 19.5, 1.9, 11.2, HD + 0.02, 'concreto', GRIS);
  techo(11.0, 16.4, TB, 10.6, HD + 0.02, 'concreto', GRIS);
  const c = 0.2, ch = 0.28;
  caja(0.05, 3.4, HR, HR + ch, 4.2, 4.2 + c, 'concreto', CON);
  caja(0.05, 0.05 + c, HR, HR + ch, 4.2 + c, 13.5, 'concreto', CON);
  caja(0.05 + c, 3.4, HR, HR + ch, 13.5 - c, 13.5, 'concreto', CON);
  caja(3.4, 11.0, HB, HB + ch, 2.85, 2.85 + c, 'concreto', CON);
  caja(3.4, 3.4 + c, HB, HB + ch, 2.85 + c, 13.5, 'concreto', CON);
  caja(3.4 + c, 8.6, HB, HB + ch, 13.5 - c, 13.5, 'concreto', CON);
  caja(8.6 - c, 8.6, HB, HB + ch, 10.6, 13.5 - c, 'concreto', CON);
  caja(8.6, 11.0, HB, HB + ch, 10.6 - c, 10.6, 'concreto', CON);
  caja(16.4, 19.5, HD, HD + ch, 1.9, 1.9 + c, 'concreto', CON);
  caja(19.5 - c, 19.5, HD, HD + ch, 1.9 + c, 11.2, 'concreto', CON);
  caja(16.4, 19.5 - c, HD, HD + ch, 11.2 - c, 11.2, 'concreto', CON);
  caja(11.0, 16.4, HD, HD + ch, 10.6 - c, 10.6, 'concreto', CON);

  // Stair head and chimney
  caja(4.4, 7.2, HB, HB + 1.7, 8.8, 11.8, 'ladrillo', LAD2);
  techo(4.4, 7.2, 8.8, 11.8, HB + 1.72, 'concreto', GRIS);
  pano('frente', 5.2, 6.1, HB + 0.05, HB + 1.55, 8.77, 'metal', 0x55534f);
  caja(17.6, 18.4, HD, HD + 1.5, 7.6, 8.4, 'ladrillo', LAD2);
  caja(17.52, 18.48, HD + 1.5, HD + 1.62, 7.52, 8.48, 'concreto', CON);

  // ---------- Main facade: upper storeys ----------
  for (let k = 1; k < 4; k++) {
    const y = k * H;
    // recessed left wing
    ventana('frente', 0.6, 2.95, y + 0.9, y + 2.3, 4.2, {vidrio: VID, marco: MAR, nx: 2});
    // wide corner glazing on the bay
    ventana('frente', 3.46, 9.9, y + 0.7, y + 2.5, 2.85, {vidrio: VID, marco: MAR, nx: 4});
    ventana('izq', 2.92, 4.1, y + 0.7, y + 2.5, 3.4, {vidrio: VID, marco: MAR});
    pano('frente', 3.4, 11.0, y + 0.52, y + 0.64, 2.83, 'concreto', CON);
    // right wing
    ventana('frente', 16.85, 19.05, y + 0.95, y + 2.2, 1.9, {vidrio: VID, marco: MAR, nx: 2});
    pano('frente', 16.85, 19.05, y + 0.8, y + 0.9, 1.87, 'concreto', CON);
  }

  // Recessed glass slot of the tower
  ventana('frente', 11.44, 12.96, 8.75, 12.5, 1.25, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
  ventana('frente', 11.44, 12.96, 5.95, 8.05, 1.25, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 11.44, 12.96, 3.15, 5.25, 1.25, {vidrio: VID, marco: MAR, nx: 2, ny: 2});

  // ---------- Ground floor ----------
  ventana('frente', 0.6, 2.95, 0.9, 2.3, 4.2, {vidrio: VID, marco: MAR, nx: 2});
  // pale garage doors under the bay
  for (let i = 0; i < 2; i++) {
    const a = 3.85 + i * 3.3;
    pano('frente', a, a + 2.9, 0.05, 2.35, 2.82, 'metal', 0xd0d0ca);
    for (let j = 1; j < 5; j++) {
      pano('frente', a, a + 2.9, 0.05 + j * 0.46, 0.09 + j * 0.46, 2.8, 'metal', 0x92938f);
    }
  }
  // entrance at the foot of the slot
  ventana('frente', 11.44, 12.96, 0.05, 2.35, 1.25, {vidrio: VID, marco: MAR, nx: 2});
  caja(11.4, 13.0, 2.5, 2.65, 0.7, 1.25, 'concreto', CON);
  ventana('frente', 14.0, 15.6, 0.9, 2.2, T0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 16.85, 19.05, 0.95, 2.2, 1.9, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Rear facade ----------
  for (let k = 0; k < 4; k++) {
    const y = k * H, o = {vidrio: VID, marco: MAR, nx: 2};
    ventana('fondo', 0.7, 2.7, y + 0.9, y + 2.3, 13.5, o);
    ventana('fondo', 4.0, 5.8, y + 0.9, y + 2.3, 13.5, o);
    ventana('fondo', 6.5, 8.1, y + 0.9, y + 2.3, 13.5, o);
    ventana('fondo', 9.4, 11.4, y + 0.9, y + 2.3, 10.6, o);
    ventana('fondo', 13.0, 15.2, y + 0.9, y + 2.3, 10.6, o);
    ventana('fondo', 17.0, 18.9, y + 0.9, y + 2.3, 11.2, o);
  }

  // ---------- Side walls: mostly blank, with concrete slab bands ----------
  for (let k = 1; k < 4; k++) {
    const y = k * H;
    pano('izq', 4.2, 13.5, y - 0.12, y + 0.12, 0.03, 'concreto', CON);
    pano('der', 1.9, 7.25, y - 0.12, y + 0.12, 19.52, 'concreto', CON);
    pano('der', 9.3, 11.2, y - 0.12, y + 0.12, 19.52, 'concreto', CON);
    ventana('der', 4.2, 5.2, y + 1.1, y + 2.1, 19.5, {vidrio: VID, marco: MAR});
  }
}
