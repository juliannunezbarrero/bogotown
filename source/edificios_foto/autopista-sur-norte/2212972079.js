export const medidas = { ancho: 6.0, fondo: 13.2, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694f, LAD2 = 0x96593f, CON = 0xb9b2a6, BLANCO = 0xd9d8d2;
  const MARCO = 0xd4d5d1, VID = 0x8d9ba3, PERS = 0xb4b8b5, CUB = 0x7d7a75, OSC = 0x4a3a30;

  // ---------- Volumes ----------
  caja(2.6, 6.0, 0, 6.0, 0, 13.2, 'ladrillo', LAD);       // front/right body
  caja(0, 2.6, 0, 5.7, 3.6, 9.8, 'ladrillo', LAD);        // set-back left body
  caja(0, 2.6, 0, 5.7, 10.6, 13.2, 'ladrillo', LAD);      // rear left body

  // ---------- Roofs ----------
  techo(2.75, 5.85, 0.15, 13.05, 6.02, 'concreto', CUB);
  techo(0.15, 2.6, 3.75, 9.65, 5.72, 'concreto', CUB);
  techo(0.15, 2.6, 10.75, 13.05, 5.72, 'concreto', CUB);

  // Parapet with coping
  const muro = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, y + h, y + h + 0.07, z0, z1, 'concreto', CON);
  };
  muro(2.6, 6.0, 0, 0.15, 6.0, 0.28);
  muro(2.6, 6.0, 13.05, 13.2, 6.0, 0.28);
  muro(2.6, 2.75, 0.15, 13.05, 6.0, 0.28);
  muro(5.85, 6.0, 0.15, 13.05, 6.0, 0.28);
  muro(0, 2.6, 3.6, 3.75, 5.7, 0.25);
  muro(0, 2.6, 9.65, 9.8, 5.7, 0.25);
  muro(0, 0.15, 3.75, 9.65, 5.7, 0.25);
  muro(0, 2.6, 10.6, 10.75, 5.7, 0.25);
  muro(0, 2.6, 13.05, 13.2, 5.7, 0.25);
  muro(0, 0.15, 10.75, 13.05, 5.7, 0.25);
  // Projecting edge of the front coping
  caja(2.6, 6.0, 6.26, 6.35, -0.06, 0, 'concreto', CON);
  caja(0, 2.6, 5.93, 6.02, 3.61, 3.7, 'concreto', CON);

  // ---------- Brick chimney at the junction of both bodies ----------
  caja(2.58, 3.45, 0, 6.95, 2.4, 3.6, 'ladrillo', LAD2);
  caja(2.58, 3.5, 6.95, 7.05, 2.38, 3.6, 'concreto', CON);
  caja(2.72, 3.32, 7.05, 7.25, 2.55, 3.45, 'ladrillo', LAD2);
  caja(2.66, 3.38, 7.25, 7.35, 2.5, 3.5, 'concreto', 0x8f8a82);

  // ---------- Main facade, right body ----------
  // Upper floor: wide window
  ventana('frente', 2.95, 5.75, 3.6, 5.45, 0, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 3, ny: 1});
  pano('frente', 3.05, 5.65, 5.0, 5.34, -0.03, 'liso', PERS);          // rolled blind
  caja(2.88, 5.82, 3.48, 3.6, -0.12, 0, 'concreto', BLANCO);           // sill
  caja(2.88, 5.82, 5.45, 5.55, -0.07, 0, 'concreto', CON);             // lintel
  // Light band between storeys
  caja(2.6, 6.0, 2.72, 2.9, -0.1, 0, 'concreto', BLANCO);
  // Ground floor: wide window
  ventana('frente', 2.95, 5.75, 0.6, 2.62, 0, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 3, ny: 1});
  caja(2.88, 5.82, 0.48, 0.6, -0.12, 0, 'concreto', BLANCO);
  // Plinth
  caja(2.6, 6.0, 0, 0.25, -0.05, 0, 'concreto', 0x8e877c);

  // ---------- Main facade, set-back left body: tall blind-covered window ----------
  ventana('frente', 0.5, 2.15, 0.95, 5.2, 3.6, {vidrio: 0xa3adb0, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  for (let i = 0; i < 24; i++) {
    const y = 1.12 + i * 0.168;
    pano('frente', 0.6, 1.28, y, y + 0.1, 3.57, 'liso', PERS);
    pano('frente', 1.37, 2.05, y, y + 0.1, 3.57, 'liso', PERS);
  }
  caja(0.42, 2.23, 0.83, 0.95, 3.49, 3.6, 'concreto', BLANCO);
  caja(0.42, 2.23, 5.2, 5.3, 3.53, 3.6, 'concreto', CON);
  caja(0, 2.58, 0, 0.25, 3.56, 3.6, 'concreto', 0x8e877c);

  // ---------- Left return of the front body: entrance ----------
  caja(2.56, 2.6, 0, 2.25, 1.0, 2.05, 'liso', MARCO);
  pano('izq', 1.08, 1.97, 0.05, 2.17, 2.55, 'liso', OSC);
  pano('izq', 1.7, 1.86, 0.5, 1.95, 2.545, 'vidrio', VID);
  caja(2.55, 2.6, 2.32, 2.42, 0.9, 2.15, 'concreto', BLANCO);

  // ---------- Back facade ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.03, nx: 2, ny: 1};
  ventana('fondo', 3.2, 5.4, 3.7, 5.2, 13.17, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1});
  ventana('fondo', 3.2, 5.4, 0.2, 2.35, 13.17, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1});
  ventana('fondo', 0.6, 2.0, 3.7, 5.0, 13.17, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});
  ventana('fondo', 0.6, 2.0, 1.0, 2.35, 13.17, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});

  // ---------- Small side light well ----------
  ventana('fondo', 0.7, 1.9, 3.8, 5.0, 9.8, op);
  ventana('fondo', 0.7, 1.9, 1.0, 2.2, 9.8, op);
  ventana('frente', 0.7, 1.9, 3.8, 5.0, 10.6, op);
  ventana('frente', 0.7, 1.9, 1.0, 2.2, 10.6, op);

  // ---------- Roof details ----------
  caja(4.0, 5.2, 6.0, 6.22, 6.2, 7.8, 'concreto', CON);                // skylight
  techo(4.1, 5.1, 6.3, 7.7, 6.24, 'vidrio', VID);
  caja(3.4, 3.6, 6.0, 6.6, 10.0, 10.2, 'metal', 0x9a9c9c);             // vent
}
