export const medidas = { ancho: 13.3, fondo: 30.1, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X = 5.5, W = 13.3, B = 29.9, R = 12.9, H = 13.5;
  const LAD = 0xa8906f, LAD2 = 0x94694c, CON = 0xa3a49e, CON2 = 0x8a8a84;
  const OSC = 0x2b2f35, PIZ = 0x4a515c, NEG = 0x1d1f22;
  const VID = 0x9db3b4, VOS = 0x4c5b5a;

  // ---------- Main volumes ----------
  caja(X, W, 5.8, R, 0, B, 'ladrillo', LAD);
  caja(X, W, 0, 5.8, 0.5, B, 'ladrillo', LAD);
  // ground floor piers framing the recessed shopfront
  caja(X, X + 1.0, 0, 5.8, 0, 0.5, 'ladrillo', LAD);
  caja(X + 6.3, W, 0, 5.8, 0, 0.5, 'ladrillo', LAD);
  caja(X + 1.0, X + 6.3, 0, 0.12, -0.3, 0.5, 'concreto', CON2);

  // ---------- Roof and parapet ----------
  techo(X + 0.25, W - 0.25, 0.25, B - 0.25, R + 0.02, 'concreto', 0x77776f);
  caja(X, W, R, H, 0, 0.25, 'concreto', CON);
  caja(X, W, R, H, B - 0.25, B, 'concreto', CON2);
  caja(X, X + 0.25, R, H, 0.25, B - 0.25, 'concreto', CON);
  caja(W - 0.25, W, R, H, 0.25, B - 0.25, 'ladrillo', LAD);
  // small roof housing visible behind the right corner
  caja(X + 6.4, W - 0.25, R, 14.65, 0.8, 3.2, 'ladrillo', LAD2);
  caja(X + 6.3, W - 0.15, 14.65, 14.8, 0.7, 3.3, 'metal', OSC);
  // rear stair housing and rooftop equipment
  caja(X + 4.2, W - 0.25, R, 14.7, 23, 27.5, 'ladrillo', LAD);
  caja(X + 2, X + 3.6, R, 13.9, 12, 14, 'metal', 0x9a9d9e);
  caja(X + 2, X + 3.6, R, 13.9, 15, 17, 'metal', 0x9a9d9e);

  // ---------- Main facade: projecting concrete frame ----------
  const F = -0.35;
  caja(X, X + 0.65, 7.0, H, F, 0, 'concreto', CON);
  caja(X + 5.75, X + 6.35, 7.0, H, F, 0, 'concreto', CON);
  caja(X + 0.65, X + 5.75, 12.9, H, F, 0, 'concreto', CON);
  caja(X + 0.65, X + 5.75, 7.0, 7.3, F, 0, 'concreto', CON2);
  // large glazed display box, 3 x 2 panes
  ventana('frente', X + 0.65, X + 5.75, 7.3, 12.9, -0.06,
    {vidrio: VID, marco: 0x6d7675, grosor: 0.05, saliente: 0.05, nx: 3, ny: 2});
  // darker screen visible across the middle of the glass
  rejilla(X + 1.15, X + 5.15, 8.75, 11.25, 3, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.09, 'vidrio', 0x7d8798);
  }, {margenX: 0.03, margenY: 0.03});

  // slate-coloured steel strip at the right edge
  caja(W - 0.3, W, 0, H, -0.12, 0, 'metal', PIZ);
  // coping over the brick strip
  caja(X + 6.35, W - 0.3, H - 0.18, H, -0.06, 0, 'concreto', CON2);

  // ---------- Front canopy with slats ----------
  caja(X + 0.7, X + 7.0, 6.45, 6.85, -1.35, -1.23, 'metal', OSC);
  caja(X + 0.7, X + 7.0, 6.45, 6.85, -0.12, 0, 'metal', OSC);
  for (let i = 0; i < 5; i++) {
    const x = X + 0.7 + i * 1.545;
    caja(x, x + 0.12, 6.45, 6.82, -1.23, -0.12, 'metal', OSC);
  }
  for (let i = 0; i < 6; i++) {
    const z = -1.1 + i * 0.165;
    caja(X + 0.82, X + 6.88, 6.6, 6.72, z, z + 0.07, 'metal', 0x3a3f46);
  }

  // ---------- Recessed shopfront ----------
  ventana('frente', X + 1.0, X + 6.3, 2.95, 5.8, 0.5,
    {vidrio: VOS, marco: OSC, grosor: 0.07, nx: 3, ny: 2});
  ventana('frente', X + 1.0, X + 3.7, 0.12, 2.95, 0.5,
    {vidrio: VOS, marco: OSC, nx: 3, ny: 1});
  ventana('frente', X + 3.7, X + 5.3, 0.12, 2.95, 0.5,
    {vidrio: 0x2f3838, marco: NEG, grosor: 0.1, saliente: 0.09, nx: 2, ny: 1});
  ventana('frente', X + 5.3, X + 6.3, 0.12, 2.95, 0.5,
    {vidrio: VOS, marco: OSC});
  // door handles
  caja(X + 4.36, X + 4.4, 0.9, 1.7, 0.38, 0.5, 'metal', 0xc0c4c6);
  caja(X + 4.6, X + 4.64, 0.9, 1.7, 0.38, 0.5, 'metal', 0xc0c4c6);
  // DUNKIN' sign
  caja(X + 1.3, X + 5.3, 3.5, 4.5, 0.38, 0.5, 'liso', 0x46524f);
  aviso('frente', X + 1.3, X + 5.3, 3.5, 4.5, 0.37, "DUNKIN'", {fondo: 0x46524f, tinta: 0xff4a2e});
  // Baskin Robbins sign above the door
  caja(X + 4.1, X + 4.95, 2.5, 2.95, 0.36, 0.5, 'liso', 0x1c2c6b);
  aviso('frente', X + 4.1, X + 4.95, 2.5, 2.95, 0.35, 'BR', {fondo: 0x1c2c6b, tinta: 0xff8fb0});
  // street number and wall lamp
  aviso('frente', X + 6.45, X + 7.4, 2.75, 3.15, -0.02, '8-80', {fondo: LAD, tinta: 0x1a1a1a});
  caja(X + 6.75, X + 6.9, 3.5, 3.8, -0.15, 0, 'metal', NEG);

  // ---------- Left side facade ----------
  // ground floor shopfront behind the brick corner
  rejilla(5, 21, 0.3, 5.6, 6, 1, (a0, a1) => {
    ventana('izq', a0, a1, 0.3, 2.9, X, {vidrio: VOS, marco: OSC, nx: 2, ny: 1});
    ventana('izq', a0, a1, 3.0, 5.6, X, {vidrio: 0x6d7f7d, marco: OSC, nx: 2, ny: 1});
  }, {margenX: 0.06, margenY: 0});
  caja(X - 0.14, X, 3.45, 4.4, 6, 9.8, 'liso', 0x46524f);
  aviso('izq', 6, 9.8, 3.45, 4.4, X - 0.15, "DUNKIN'", {fondo: 0x46524f, tinta: 0xff4a2e});
  // concrete corner return and frame around the upper glazing
  caja(X - 0.15, X, 7.0, H, 0, 0.65, 'concreto', CON);
  caja(X - 0.15, X, R, H, 0.65, B, 'concreto', CON);
  caja(X - 0.25, X, 7.0, 7.3, 4.6, 21.4, 'concreto', CON2);
  caja(X - 0.25, X, 7.3, R, 4.6, 5, 'concreto', CON);
  caja(X - 0.25, X, 7.3, R, 21, 21.4, 'concreto', CON);
  caja(X - 0.18, X, 9.9, 10.25, 5, 21, 'concreto', CON2);
  rejilla(5, 21, 7.3, 9.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X, {vidrio: VID, marco: 0x59615f, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0.04});
  rejilla(5, 21, 10.25, 12.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X, {vidrio: VID, marco: 0x59615f, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0.04});
  // service end of the side facade
  for (const y of [1.2, 4.2, 7.6, 10.6]) {
    ventana('izq', 23.2, 24.6, y, y + 1.4, X, {vidrio: VOS, marco: OSC, nx: 2});
    ventana('izq', 26.4, 27.8, y, y + 1.4, X, {vidrio: VOS, marco: OSC, nx: 2});
  }
  // side slatted canopy
  caja(X - 1.6, X - 1.48, 6.2, 6.55, 4, 21.5, 'metal', OSC);
  caja(X - 0.1, X, 6.2, 6.55, 4, 21.5, 'metal', OSC);
  for (let i = 0; i <= 44; i++) {
    const z = 4 + i * 0.395;
    caja(X - 1.48, X - 0.1, 6.28, 6.46, z, z + 0.1, 'metal', 0x3a3f46);
  }

  // ---------- Back facade ----------
  for (const y of [4.0, 7.6, 10.6]) {
    rejilla(X + 0.6, W - 0.6, y, y + 1.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: VOS, marco: OSC, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', X + 1, X + 2.2, 0, 2.3, B + 0.02, 'metal', PIZ);

  // ---------- Right party wall: slab lines ----------
  pano('der', 0.3, B, 6.5, 6.8, W, 'concreto', CON2);

  // ---------- Terrace: deck, low wall and glass screen ----------
  const Z = -1.45, T = 15;
  caja(0, X, 0, 0.12, Z, T, 'concreto', 0x7d7770);
  caja(X, W, 0, 0.12, Z, 0, 'ladrillo', 0x8a5f4a);
  const x1 = X + 2.2;
  caja(0, x1, 0, 0.6, Z, Z + 0.2, 'concreto', CON2);
  caja(0, 0.2, 0, 0.6, Z + 0.2, T, 'concreto', CON2);
  caja(0.2, X, 0, 0.6, T - 0.2, T, 'concreto', CON2);
  baranda('frente', 0.1, x1 - 0.05, 0.6, Z + 0.1, {alto: 1.35, color: NEG, vidrio: 0x8b9896});
  baranda('izq', Z + 0.15, T - 0.1, 0.6, 0.1, {alto: 1.35, color: NEG, vidrio: 0x8b9896});
  for (let i = 0; i <= 6; i++) {
    const x = 0.04 + i * (x1 - 0.14) / 6;
    caja(x, x + 0.09, 0.6, 2.1, Z + 0.05, Z + 0.15, 'metal', NEG);
  }
  for (let i = 1; i <= 12; i++) {
    const z = Z + 0.05 + i * (T - Z - 0.2) / 12;
    caja(0.05, 0.15, 0.6, 2.1, z, z + 0.09, 'metal', NEG);
  }
}
