export const medidas = { ancho: 19.1, fondo: 17.0, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f8c80, GRIS2 = 0x7d7b70, CLARO = 0xb9b5a6, LAD = 0x9a5f45, LAD2 = 0xa9694b;
  const VID = 0x39434a, MAR = 0x3a3b3a, REJA = 0x26282a, TECHO = 0x6c6a64;
  const N = 5, H = 2.6, ALT = N * H, PAR = ALT + 0.8;

  // ---- main volumes (staggered plan) ----
  caja(0.1, 9.5, 0, ALT, 0.6, 13, 'concreto', GRIS);
  caja(9.5, 19.0, 0, ALT, 4, 16.85, 'ladrillo', LAD2);

  // ---- front wing: brick strips between projecting grey piers ----
  caja(1.0, 2.8, 0, ALT, 0.45, 0.6, 'ladrillo', LAD);
  caja(7.2, 8.6, 0, ALT, 0.45, 0.6, 'ladrillo', LAD);
  caja(0, 1.0, 0, PAR, 0, 0.7, 'concreto', GRIS);
  caja(2.8, 3.4, 0, PAR + 0.3, 0, 0.7, 'concreto', CLARO);
  caja(3.4, 4.0, 0, PAR, 0.25, 0.7, 'concreto', GRIS2);
  caja(8.6, 9.5, 0, PAR, 0, 0.7, 'concreto', GRIS);

  for (let f = 0; f < N; f++) {
    const y = f * H;
    // narrow windows in the brick strips
    ventana('frente', 1.75, 2.7, y + 0.75, y + 2.25, 0.45, {vidrio: VID, marco: MAR, ny: 2});
    ventana('frente', 7.35, 8.15, y + 0.75, y + 2.25, 0.45, {vidrio: VID, marco: MAR, ny: 2});
    // projecting grey sill panel and wide three-part window
    caja(4.0, 7.2, y, y + 0.8, 0.3, 0.6, 'concreto', f % 2 ? GRIS : GRIS2);
    caja(4.0, 7.2, y + 2.3, y + H, 0.3, 0.6, 'concreto', GRIS);
    ventana('frente', 4.6, 6.9, y + 0.8, y + 2.3, 0.6, {vidrio: VID, marco: MAR, nx: 3});
    // thin floor lines on the brick
    caja(1.0, 2.8, y + 2.48, y + H, 0.4, 0.45, 'concreto', GRIS2);
    caja(7.2, 8.6, y + 2.48, y + H, 0.4, 0.45, 'concreto', GRIS2);
  }
  // security grille on the ground floor window
  baranda('frente', 4.1, 7.1, 0.8, 0.34, {alto: 1.45, color: REJA, cada: 0.16});

  // ---- return wall of the front wing, facing the entrance court ----
  caja(9.5, 9.58, 0, ALT, 0.7, 4, 'ladrillo', LAD);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('der', 1.6, 3.0, y + 0.8, y + 2.25, 9.58, {vidrio: VID, marco: MAR, nx: 2});
    caja(9.58, 9.64, y + 2.45, y + H, 0.7, 4, 'concreto', CLARO);
  }

  // ---- recessed brick wing ----
  caja(12.7, 13.2, 0, PAR + 0.3, 3.4, 4.1, 'concreto', CLARO);
  caja(18.3, 19.1, 0, PAR, 3.4, 4.6, 'concreto', GRIS);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    caja(9.64, 12.7, y + 2.35, y + H, 3.85, 4, 'liso', 0xc9c5b8);
    caja(13.2, 18.3, y + 2.35, y + H, 3.85, 4, 'liso', 0xc9c5b8);
    if (f > 0) ventana('frente', 10.4, 12.0, y + 0.8, y + 2.25, 4, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 13.7, 15.9, y + 0.8, y + 2.25, 4, {vidrio: VID, marco: MAR, nx: 3});
    ventana('frente', 16.7, 17.8, y + 0.8, y + 2.25, 4, {vidrio: VID, marco: MAR, nx: 2});
  }
  baranda('frente', 13.4, 18.2, 0.6, 3.86, {alto: 1.7, color: REJA, cada: 0.18});
  caja(13.2, 18.3, 0, 0.6, 3.7, 4, 'concreto', GRIS);

  // entrance: brick steps, glazed door, canopy
  caja(10.0, 12.4, 0, 0.15, 2.5, 4, 'ladrillo', LAD);
  caja(10.0, 12.4, 0.15, 0.3, 2.85, 4, 'ladrillo', LAD);
  caja(10.0, 12.4, 0.3, 0.45, 3.2, 4, 'ladrillo', LAD);
  ventana('frente', 10.4, 12.0, 0.45, 2.3, 4, {vidrio: 0x2c3438, marco: REJA, nx: 2});
  caja(9.58, 12.7, 2.35, 2.55, 2.6, 4, 'concreto', CLARO);

  // low garden wall enclosing the court
  caja(9.5, 10.1, 0, 0.95, 0.25, 0.5, 'concreto', GRIS);
  caja(12.3, 19.1, 0, 0.95, 0.25, 0.5, 'concreto', GRIS);
  caja(18.85, 19.1, 0, 0.95, 0.5, 3.4, 'concreto', GRIS);

  // ---- left side: mostly blank, small service windows ----
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('izq', 4.2, 5.0, y + 1.1, y + 2.2, 0.1, {vidrio: VID, marco: MAR});
    ventana('izq', 8.4, 9.6, y + 0.85, y + 2.25, 0.1, {vidrio: VID, marco: MAR, nx: 2});
  }
  caja(0.02, 0.1, 0, ALT, 5.8, 7.6, 'ladrillo', LAD);

  // ---- right side ----
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('der', 7.0, 8.2, y + 0.85, y + 2.25, 19.0, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 12.2, 13.0, y + 1.1, y + 2.2, 19.0, {vidrio: VID, marco: MAR});
    caja(19.0, 19.05, y + 2.4, y + H, 4.6, 16.85, 'concreto', CLARO);
  }

  // ---- back ----
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('fondo', 1.2, 3.2, y + 0.85, y + 2.25, 13, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 4.4, 5.2, y + 1.1, y + 2.2, 13, {vidrio: VID, marco: MAR});
    ventana('fondo', 6.4, 8.4, y + 0.85, y + 2.25, 13, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 10.6, 12.6, y + 0.85, y + 2.25, 16.85, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 13.9, 14.7, y + 1.1, y + 2.2, 16.85, {vidrio: VID, marco: MAR});
    ventana('fondo', 16.0, 18.0, y + 0.85, y + 2.25, 16.85, {vidrio: VID, marco: MAR, nx: 3});
    caja(9.5, 19.0, y + 2.4, y + H, 16.85, 16.9, 'concreto', CLARO);
  }

  // ---- roofs and parapets ----
  techo(0.3, 9.5, 0.8, 12.8, ALT + 0.03, 'concreto', TECHO);
  techo(9.5, 18.8, 4.2, 16.65, ALT + 0.03, 'concreto', TECHO);
  // front wing parapet
  caja(1.0, 2.8, ALT, PAR - 0.1, 0.45, 0.7, 'ladrillo', LAD);
  caja(4.0, 7.2, ALT, PAR - 0.1, 0.3, 0.7, 'concreto', GRIS);
  caja(7.2, 8.6, ALT, PAR - 0.1, 0.45, 0.7, 'ladrillo', LAD);
  caja(0.1, 0.3, ALT, PAR - 0.1, 0.7, 13, 'concreto', GRIS);
  caja(0.3, 9.5, ALT, PAR - 0.1, 12.8, 13, 'concreto', GRIS);
  caja(9.3, 9.5, ALT, PAR - 0.1, 0.7, 4.0, 'concreto', GRIS);
  // recessed wing parapet
  caja(9.5, 12.7, ALT, PAR - 0.1, 4, 4.2, 'ladrillo', LAD2);
  caja(13.2, 18.3, ALT, PAR - 0.1, 4, 4.2, 'ladrillo', LAD2);
  caja(18.8, 19.0, ALT, PAR - 0.1, 4.6, 16.85, 'ladrillo', LAD2);
  caja(9.5, 18.8, ALT, PAR - 0.1, 16.65, 16.85, 'ladrillo', LAD2);
  caja(9.5, 9.7, ALT, PAR - 0.1, 13, 16.65, 'ladrillo', LAD2);
  // copings
  caja(1.0, 2.8, PAR - 0.1, PAR, 0.4, 0.75, 'concreto', CLARO);
  caja(4.0, 7.2, PAR - 0.1, PAR, 0.25, 0.75, 'concreto', CLARO);
  caja(7.2, 8.6, PAR - 0.1, PAR, 0.4, 0.75, 'concreto', CLARO);
  caja(9.5, 12.7, PAR - 0.1, PAR, 3.95, 4.25, 'concreto', CLARO);
  caja(13.2, 18.3, PAR - 0.1, PAR, 3.95, 4.25, 'concreto', CLARO);

  // stair and water tank tower
  caja(7.8, 11.8, ALT, 15.75, 7.2, 11.2, 'concreto', GRIS);
  caja(7.7, 11.9, 15.75, 15.9, 7.1, 11.3, 'concreto', CLARO);
  ventana('frente', 9.0, 10.6, ALT + 1.3, ALT + 2.1, 7.2, {vidrio: VID, marco: MAR, nx: 2});
  pano('der', 8.6, 9.5, ALT + 0.03, ALT + 2.1, 11.82, 'metal', 0x55585a);
  // chimneys / vents
  caja(3.0, 3.7, ALT, ALT + 1.5, 8.0, 8.7, 'ladrillo', LAD);
  caja(15.6, 16.3, ALT, ALT + 1.5, 10.0, 10.7, 'ladrillo', LAD);
}
