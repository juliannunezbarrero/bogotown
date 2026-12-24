export const medidas = { ancho: 16.7, fondo: 8.4, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.7, D = 8.4;
  const NEGRO = 0x2a2b32, NERV = 0x363740, MURO = 0x24252a, BANDA = 0x303138;
  const ROJO = 0xc92f3a, ROJO2 = 0xa92630, CLARO = 0xc9c9c2, GRIS = 0x8b8c8c;
  const VID = 0x2b363b, MARCO = 0x17181b;
  const PX0 = 7.4, PX1 = 11.2; // red portal

  // main volume, set back behind the bands
  caja(0.3, W - 0.02, 0, 6.6, 0.3, D - 0.02, 'liso', MURO);
  techo(0.3, W - 0.2, 0.3, D - 0.2, 6.62, 'concreto', 0x77787a);

  // upper fascia / parapet
  caja(0.04, W, 5.5, 7.0, 0.04, 0.34, 'metal', NEGRO);
  caja(0.04, 0.34, 5.5, 7.0, 0.34, D, 'metal', NEGRO);
  caja(W - 0.25, W, 5.5, 7.0, 0.34, D, 'liso', NEGRO);
  caja(0.34, W - 0.25, 5.5, 7.0, D - 0.25, D, 'liso', NEGRO);
  // vertical ribs of the metal cladding
  for (let x = 0.2; x < W - 0.1; x += 0.4) {
    if (x > PX0 - 0.1 && x < PX1 + 0.05) continue;
    caja(x, x + 0.07, 5.52, 6.94, 0, 0.05, 'metal', NERV);
  }
  for (let z = 0.25; z < D - 0.1; z += 0.4) {
    caja(0, 0.05, 5.52, 6.94, z, z + 0.07, 'metal', NERV);
  }

  // band between storeys
  caja(0.04, W, 2.8, 3.75, 0.04, 0.32, 'liso', BANDA);
  caja(0.04, 0.32, 2.8, 3.75, 0.32, D, 'liso', BANDA);
  caja(0.02, PX0, 2.8, 2.9, 0, 0.1, 'metal', GRIS);
  caja(PX1, W, 2.8, 2.9, 0, 0.1, 'metal', GRIS);

  // corner and end piers
  caja(0.06, 0.45, 0, 5.5, 0.06, 0.45, 'liso', NEGRO);
  caja(W - 0.35, W, 0, 5.5, 0.06, 0.4, 'liso', NEGRO);
  caja(0.06, 0.4, 0, 5.5, D - 0.35, D, 'liso', NEGRO);

  // main facade, left section
  rejilla(0.5, 7.3, 3.8, 5.45, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.03});
  rejilla(0.5, 6.5, 0.7, 2.78, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0.02});
  // red panel beside the portal
  caja(6.55, PX0, 0, 2.8, 0.08, 0.32, 'liso', ROJO2);

  // light slatted plinth
  const zocalo = (x0, x1) => {
    caja(x0, x1, 0, 0.68, 0.14, 0.32, 'liso', 0x55565a);
    for (let i = 0; i < 4; i++) {
      caja(x0, x1, 0.06 + i * 0.16, 0.15 + i * 0.16, 0.06, 0.15, 'metal', CLARO);
    }
  };
  zocalo(0.45, 6.55);
  zocalo(PX1, W - 0.35);

  // main facade, right section
  rejilla(PX1 + 0.1, W - 0.4, 3.8, 5.45, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.1, margenY: 0.03});
  rejilla(PX1 + 0.1, W - 0.4, 0.7, 2.78, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.06, margenY: 0.02});

  // projecting red portal, higher than the parapet
  caja(PX0, PX0 + 0.75, 0, 7.5, -1.2, 1.6, 'liso', ROJO);
  caja(PX1 - 0.75, PX1, 0, 7.5, -1.2, 1.6, 'liso', ROJO);
  caja(PX0 + 0.75, PX1 - 0.75, 6.35, 7.5, -1.2, 1.6, 'liso', ROJO);
  // recessed dark glazing within the portal
  const g0 = PX0 + 0.75, g1 = PX1 - 0.75;
  caja(g0, g1, 2.75, 6.35, -0.7, 0.32, 'liso', MURO);
  ventana('frente', g0 + 0.03, g1 - 0.03, 3.4, 6.32, -0.7, {vidrio: 0x222b30, marco: MARCO, nx: 2, ny: 2});
  caja(g0, g1, 2.75, 3.35, -0.85, -0.7, 'liso', 0x1b1c20);
  // entrance
  caja(g0, g1, 0, 0.12, -1.0, 0.3, 'concreto', GRIS);
  ventana('frente', g0 + 0.05, g1 - 0.05, 0.12, 2.72, 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(g0, g1, 0.12, 2.75, 0.03, 0.32, 'liso', MURO);
  const cx = (g0 + g1) / 2;
  caja(cx - 0.14, cx - 0.1, 0.9, 1.7, -0.08, 0.03, 'metal', CLARO);
  caja(cx + 0.1, cx + 0.14, 0.9, 1.7, -0.08, 0.03, 'metal', CLARO);

  // left facade: ribbon window above
  rejilla(0.5, D - 0.4, 3.8, 5.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.07, margenY: 0.03});
  // glass near the corner, light horizontal louvres toward the back
  rejilla(0.5, 4.5, 0.35, 2.78, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0.02});
  caja(0.12, 0.32, 0, 0.33, 0.45, 4.55, 'concreto', GRIS);
  caja(0.16, 0.32, 0, 2.8, 4.55, D - 0.35, 'metal', 0x8f908c);
  for (let i = 0; i < 14; i++) {
    caja(0.07, 0.17, 0.08 + i * 0.19, 0.2 + i * 0.19, 4.55, D - 0.35, 'metal', CLARO);
  }

  // right side: party wall with a slim cap
  pano('der', 0.4, D - 0.02, 0, 5.5, W - 0.005, 'liso', 0x34353a);

  // inferred back: sober, few openings
  pano('fondo', 0.4, W - 0.02, 0, 5.5, D - 0.01, 'concreto', 0x55565a);
  rejilla(1, W - 1, 4.0, 5.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  caja(2, 3, 0, 2.2, D - 0.05, D, 'metal', 0x3c3d42);

  // parapet flashing
  caja(0.02, PX0, 6.94, 7.04, 0.02, 0.36, 'metal', 0x44454d);
  caja(PX1, W, 6.94, 7.04, 0.02, 0.36, 'metal', 0x44454d);
  caja(0.02, 0.36, 6.94, 7.04, 0.36, D, 'metal', 0x44454d);

  // low rooftop equipment, hidden behind the parapet
  caja(3.2, 4.4, 6.6, 7.2, 5.2, 6.2, 'metal', 0x9a9c9c);
  caja(12.6, 13.8, 6.6, 7.2, 5.2, 6.2, 'metal', 0x9a9c9c);
  caja(8.4, 9.8, 6.6, 6.85, 4.2, 5.6, 'metal', 0x6f7173);
}
