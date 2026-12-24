// The hedge hides the building in every photo: no facade, storey count or colour can be read from them.
// This is an inferred low two-storey house: nothing built shows above the greenery, and the plan follows the lot.
export const medidas = { ancho: 15, fondo: 21, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d5c8, LADR = 0x9a5f45, TEJA = 0x8a4a35, CONC = 0x9b968a;
  const MARCO = 0xe8e6df, VID = 0x4a5a62, MAD = 0x5a3d2b, MET = 0x3c3f40;
  const F = 0.15;

  // Main volumes, following the L-shaped lot
  caja(0, 15, 0, 5.4, F, 12.3, 'liso', MURO);
  caja(0, 4.1, 0, 5.1, 12.3, 13.65, 'liso', MURO);
  caja(7.35, 15, 0, 5.1, 12.3, 20.85, 'liso', MURO);

  // Front plinth, brick bay and floor band
  caja(0, 9.3, 0, 0.5, 0.07, F, 'concreto', CONC);
  caja(0, 5.4, 0.5, 5.2, 0.05, F, 'ladrillo', LADR);
  caja(5.4, 15, 2.6, 2.78, 0.03, F, 'concreto', CONC);

  // Front ground floor
  ventana('frente', 0.9, 4.5, 0.95, 2.3, 0.05, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.8, 4.6, 0.83, 0.95, -0.08, 0.05, 'concreto', CONC);
  ventana('frente', 5.8, 7.2, 0.95, 2.3, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // Entrance
  caja(7.7, 8.8, 0, 2.25, 0.02, F, 'liso', MAD);
  ventana('frente', 8.88, 9.25, 0.55, 2.25, F, {vidrio: VID, marco: MARCO});
  caja(7.4, 9.5, 2.45, 2.6, -0.8, F, 'concreto', CONC);
  // Garage door
  caja(10.2, 14.2, 0, 2.35, 0.06, F, 'metal', 0x7b7d78);
  for (let i = 1; i < 8; i++) {
    caja(10.2, 14.2, i * 0.29, i * 0.29 + 0.04, 0.02, 0.06, 'metal', MET);
  }

  // Front upper floor
  ventana('frente', 0.9, 4.5, 3.3, 4.75, 0.05, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.8, 4.6, 3.18, 3.3, -0.08, 0.05, 'concreto', CONC);
  rejilla(5.6, 14.8, 3.3, 4.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, 0.0, F, 'concreto', CONC);
  }, {margenX: 0.4, margenY: 0});

  // Pitched tile roof with front eave
  const ZA = -0.45, ZB = 12.3, ZM = 5.9, E = 5.4, R = 7.2;
  caja(0, 15, 5.2, E, ZA, F, 'liso', MAD);
  cuad([0, E, ZA], [15, E, ZA], [15, R, ZM - 0.12], [0, R, ZM - 0.12], 'ladrillo', TEJA);
  cuad([15, E, ZB], [0, E, ZB], [0, R, ZM + 0.12], [15, R, ZM + 0.12], 'ladrillo', TEJA);
  caja(0, 15, R - 0.08, R + 0.08, ZM - 0.14, ZM + 0.14, 'ladrillo', 0x7a402e);
  for (const x of [0.02, 14.98]) {
    cuad([x, E, ZA], [x, E, ZB], [x, R, ZM + 0.12], [x, R, ZM - 0.12], 'liso', MURO);
  }
  // Chimney
  caja(11.6, 12.4, 5.4, 7.75, 7.2, 7.9, 'ladrillo', LADR);
  caja(11.5, 12.5, 7.75, 7.9, 7.1, 8.0, 'concreto', CONC);

  // Flat rear roofs with parapets
  techo(7.35, 15, 12.3, 20.85, 5.12, 'concreto', 0x85827a);
  caja(7.35, 7.5, 5.1, 5.4, 12.3, 20.85, 'concreto', CONC);
  caja(14.85, 15, 5.1, 5.4, 12.3, 20.85, 'concreto', CONC);
  caja(7.5, 14.85, 5.1, 5.4, 20.7, 20.85, 'concreto', CONC);
  caja(0, 4.1, 5.1, 5.22, 12.3, 13.65, 'concreto', CONC);

  // Rear and courtyard openings; the outer sides stay as blank party walls
  for (const y of [0.95, 3.4]) {
    ventana('fondo', 1.0, 3.1, y, y + 1.3, 13.65, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 4.8, 6.6, y, y + 1.3, 12.3, {vidrio: VID, marco: MARCO, nx: 2});
    for (const x of [8.2, 11.9]) {
      ventana('fondo', x, x + 2.2, y, y + 1.3, 20.85, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (const z of [14.0, 17.4]) {
      ventana('izq', z, z + 1.9, y, y + 1.3, 7.35, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  caja(10.7, 11.6, 0, 2.2, 20.85, 20.92, 'metal', MET);
}
