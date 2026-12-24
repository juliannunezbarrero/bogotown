export const medidas = { ancho: 35.5, fondo: 30.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5644, LAD2 = 0x854535, CON = 0xb9ab9b, CUB = 0xa89c8e;
  const VID = 0x27323a, MAR = 0x3a3532, MET = 0x8d9092;
  const X0 = 0.1, X1 = 35.4, ZB = 30.2, H = 4.4;
  const E0 = 20.5, E1 = 25.4, ZR = 1.8;

  // ---- Lower brick volume, with a recessed entrance ----
  caja(X0, E0, 0, H, 0, ZR, 'ladrillo', LAD);
  caja(E1, X1, 0, H, 0, ZR, 'ladrillo', LAD);
  caja(E0, E1, 2.9, H, 0, ZR, 'ladrillo', LAD);
  caja(X0, X1, 0, H, ZR, ZB, 'ladrillo', LAD);
  techo(X0, X1, 0, ZB, H + 0.01, 'concreto', CUB);

  // Parapet and coping
  const P = H + 0.3;
  caja(X0, X1, H, P, 0, 0.25, 'ladrillo', LAD);
  caja(X0, X1, H, P, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, H, P, 0.25, ZB - 0.25, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, H, P, 0.25, ZB - 0.25, 'ladrillo', LAD);
  caja(0.02, 35.48, P, P + 0.1, -0.07, 0.3, 'ladrillo', LAD2);
  caja(0.02, 35.48, P, P + 0.1, ZB - 0.3, ZB + 0.06, 'ladrillo', LAD2);
  caja(0.02, 0.4, P, P + 0.1, 0.3, ZB - 0.3, 'ladrillo', LAD2);
  caja(35.1, 35.48, P, P + 0.1, 0.3, ZB - 0.3, 'ladrillo', LAD2);

  // Projecting brick courses and plinth
  caja(X0, X1, 3.05, 3.2, -0.06, 0, 'ladrillo', LAD2);
  caja(X0, E0, 0, 0.35, -0.05, 0, 'concreto', 0x81756b);
  caja(E1, X1, 0, 0.35, -0.05, 0, 'concreto', 0x81756b);

  // ---- Entrance ----
  ventana('frente', E0 + 0.1, E0 + 1.45, 0.1, 2.8, ZR, {vidrio: VID, marco: MAR, nx: 1, ny: 2});
  ventana('frente', E0 + 1.55, E1 - 1.55, 0.05, 2.8, ZR, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('frente', E1 - 1.45, E1 - 0.1, 0.1, 2.8, ZR, {vidrio: VID, marco: MAR, nx: 1, ny: 2});
  caja(E0 + 1.35, E0 + 1.65, 0, 2.9, 0.1, 0.4, 'ladrillo', LAD2);
  caja(E1 - 1.65, E1 - 1.35, 0, 2.9, 0.1, 0.4, 'ladrillo', LAD2);
  caja(E0 - 0.2, E1 + 0.2, 2.8, 2.98, -0.7, 0.05, 'concreto', CON);

  // ---- Main facade windows ----
  function hueco(a, w, y0, y1){
    ventana('frente', a, a + w, y0, y1, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    caja(a - 0.1, a + w + 0.1, y0 - 0.12, y0, -0.1, 0, 'concreto', CON);
  }
  for (let i = 0; i < 9; i++) hueco(0.95 + i * 2.15, 1.35, 1.05, 2.65);
  for (let i = 0; i < 4; i++) hueco(26.3 + i * 2.25, 1.35, 1.05, 2.65);

  // Wall lamps on both sides of the entrance
  for (const x of [E0 - 0.45, E1 + 0.35]) {
    caja(x, x + 0.14, 2.3, 2.6, -0.14, 0, 'metal', 0xd5d2c8);
  }

  // ---- Upper set-back volume, left wing with a row of square windows ----
  const UZ = 8, UB = 23, UX = 15.3, UR = 30.8;
  caja(X0, UX, H, 7.1, UZ, UB, 'ladrillo', LAD);
  caja(X0, UX, 7.1, 7.25, UZ - 0.1, UB + 0.1, 'concreto', CON);
  techo(X0, UX, UZ - 0.1, UB + 0.1, 7.26, 'concreto', CUB);
  for (let i = 0; i < 9; i++) {
    const a = 0.8 + i * 1.6;
    ventana('frente', a, a + 0.95, 5.55, 6.5, UZ, {vidrio: VID, marco: MAR});
    ventana('fondo', a, a + 0.95, 5.55, 6.5, UB, {vidrio: VID, marco: MAR});
  }

  // ---- Upper central hall: blank brick and pale sloping roof ----
  caja(UX, UR, H, 6.45, UZ, UB, 'ladrillo', LAD);
  caja(UX, UR, 6.45, 6.6, UZ - 0.15, UB, 'concreto', CON);
  caja(UX, UR, 6.6, 7.5, UZ + 2.6, UB, 'ladrillo', LAD);
  inclinado(UX, UR, 6.6, UZ - 0.15, 7.5, UZ + 2.6, 'concreto', CON);
  for (const x of [UX, UR]) {
    cuad([x, 6.6, UZ - 0.15], [x, 6.6, UZ + 2.6], [x, 7.5, UZ + 2.6], [x, 7.5, UZ + 2.6], 'ladrillo', LAD);
  }
  caja(UX, UR, 7.5, 7.6, UZ + 2.55, UB, 'concreto', CUB);
  // Roof seams
  for (let i = 1; i < 8; i++) {
    const x = UX + i * (UR - UX) / 8;
    cuad([x - 0.04, 6.615, UZ - 0.15], [x + 0.04, 6.615, UZ - 0.15],
         [x + 0.04, 7.515, UZ + 2.6], [x - 0.04, 7.515, UZ + 2.6], 'concreto', 0x93877a);
  }
  // Right-hand step
  caja(UR, 32.2, H, 5.5, UZ + 1, UB - 1, 'ladrillo', LAD);
  caja(UR, 32.3, 5.5, 5.62, UZ + 0.9, UB - 0.9, 'concreto', CON);

  // ---- Side facades ----
  for (let i = 0; i < 9; i++) {
    const a = 2 + i * 3.05;
    ventana('izq', a, a + 1.35, 1.05, 2.65, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('der', a, a + 1.35, 1.05, 2.65, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  for (let i = 0; i < 6; i++) {
    const a = UZ + 1 + i * 2.35;
    ventana('izq', a, a + 0.95, 5.55, 6.5, X0, {vidrio: VID, marco: MAR});
  }

  // ---- Back facade ----
  for (let i = 0; i < 14; i++) {
    if (i === 7) continue;
    const a = 1.1 + i * 2.45;
    ventana('fondo', a, a + 1.35, 1.05, 2.65, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  pano('fondo', 18.2, 19.7, 0, 2.4, ZB + 0.03, 'metal', 0x55524e);

  // ---- Rooftop equipment ----
  caja(4, 5.6, 7.25, 7.55, 14, 15.6, 'metal', MET);
  caja(9, 10.4, 7.25, 7.55, 17, 18.4, 'metal', MET);
  caja(27, 28.6, H, 5.3, 25.2, 26.6, 'metal', MET);
}
