export const medidas = { ancho: 14.8, fondo: 10.1, alto: 18.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5a43, BR2 = 0x7d4c39, W = 0xd6d5d0, W2 = 0xc3c2bd;
  const G = 0x3d4a55, M = 0x2e2b2a, TEJA = 0x8b867c, DARK = 0x3a2c28;
  const F = 0.1, B = 10.0, R = 13.8, RB = 14.7;
  const op = { vidrio: G, marco: M, nx: 2 };

  // main brick massing, following the notch at the right front corner
  caja(0.1, R, 0, 12.6, F, 2.2, 'ladrillo', BR);
  caja(0.1, RB, 0, 12.6, 2.2, B, 'ladrillo', BR);
  // right tower rises to the parapet
  caja(10.0, R, 12.6, 14.5, F, 2.2, 'ladrillo', BR);
  caja(10.0, RB, 12.6, 14.5, 2.2, B, 'ladrillo', BR);
  // recessed attic storey
  caja(0.1, 10.0, 12.6, 14.2, 1.4, B, 'ladrillo', BR2);

  // ground floor
  caja(0.1, R, 0, 0.3, 0.04, F, 'concreto', 0x77726a);
  // wide garage door
  pano('frente', 6.6, 13.0, 0.05, 2.45, 0.03, 'metal', DARK);
  for (let i = 0; i <= 20; i++) {
    const x = 6.6 + i * 0.315;
    caja(x, x + 0.06, 0.05, 2.45, -0.02, F, 'metal', 0x54403a);
  }
  caja(6.5, 13.1, 2.45, 2.62, -0.04, F, 'concreto', 0x6b5a50);
  caja(9.75, 9.95, 0, 2.45, -0.04, F, 'ladrillo', BR2);
  // entrance and ground floor windows on the left
  ventana('frente', 0.7, 2.1, 0.05, 2.4, 0.04, { vidrio: 0x2d3539, marco: 0x3b3431, nx: 2 });
  caja(0.5, 2.3, 2.45, 2.6, -0.5, F, 'concreto', W2);
  ventana('frente', 2.9, 4.3, 0.95, 2.35, F, op);
  ventana('frente', 4.7, 6.1, 0.95, 2.35, F, op);

  // first floor windows
  ventana('frente', 0.5, 2.2, 3.05, 4.4, F, op);
  ventana('frente', 2.6, 4.8, 3.05, 4.4, F, op);
  ventana('frente', 5.1, 7.3, 3.05, 4.4, F, op);
  ventana('frente', 10.3, 12.9, 3.05, 4.4, F, op);
  caja(0.1, R, 2.78, 2.92, 0.0, F, 'concreto', W2);

  // slightly projecting upper bay on the left
  caja(0.1, 7.7, 4.6, 12.6, -0.3, F, 'ladrillo', BR);
  // long white band between first and second floors
  caja(0.1, 7.7, 4.6, 5.75, -0.38, -0.3, 'liso', W);
  caja(7.7, 10.1, 4.6, 5.75, 0.02, F, 'liso', W);
  caja(10.1, R, 4.6, 4.7, 0.02, F, 'liso', W);

  const ys = [5.75, 8.3, 10.85];
  for (let k = 0; k < 3; k++) {
    const y = ys[k];
    ventana('frente', 0.5, 2.2, y, y + 1.35, -0.3, op);
    ventana('frente', 2.6, 4.8, y, y + 1.35, -0.3, op);
    ventana('frente', 5.1, 7.3, y, y + 1.35, -0.3, op);
    ventana('frente', 10.3, 12.9, y, y + 1.35, F, op);
    if (k < 2) {
      // white spandrels between window rows
      caja(0.1, 7.7, y + 1.4, y + 2.5, -0.38, -0.3, 'liso', W);
      caja(10.25, 12.95, y + 1.4, y + 2.5, 0.02, F, 'liso', W);
    }
  }

  // terrace in front of the attic
  caja(0.1, 7.7, 12.6, 13.45, -0.38, -0.18, 'liso', W);
  caja(0.1, 0.3, 12.6, 13.45, -0.18, 1.4, 'liso', W);
  caja(7.5, 7.7, 12.6, 13.45, -0.18, 0.3, 'liso', W);
  caja(7.7, 10.0, 12.6, 13.3, F, 0.3, 'ladrillo', BR);
  techo(0.3, 10.0, 0.3, 1.4, 12.62, 'concreto', 0x99948a);
  ventana('frente', 0.8, 3.2, 12.7, 13.95, 1.4, op);
  ventana('frente', 3.8, 6.2, 12.7, 13.95, 1.4, op);
  ventana('frente', 7.0, 9.4, 12.7, 13.95, 1.4, op);

  // main pitched roof
  const ZR = 5.6;
  inclinado(0.1, 10.0, 13.86, 0.9, 17.0, ZR, 'concreto', TEJA);
  inclinado(0.1, 10.0, 14.2, B, 17.0, ZR, 'concreto', TEJA);
  caja(0.1, 10.0, 13.78, 13.9, 0.86, 1.4, 'concreto', W2);
  for (const x of [0.1, 10.0]) {
    cuad([x, 14.2, 1.4], [x, 14.2, ZR], [x, 14.2, B], [x, 17.0, ZR], 'ladrillo', BR2);
  }
  caja(0.1, 10.0, 16.92, 17.06, ZR - 0.12, ZR + 0.12, 'concreto', 0x77736b);
  // tile ribs on the visible slope
  for (let i = 0; i <= 22; i++) {
    const x = 0.15 + i * 0.44;
    inclinado(x, x + 0.09, 13.91, 0.9, 17.05, ZR, 'concreto', 0x706c64);
  }

  // lower roof over the right tower, behind its brick parapet
  inclinado(10.0, R, 14.5, 1.0, 15.6, ZR, 'concreto', TEJA);
  inclinado(R, RB, 14.8, 2.25, 15.6, ZR, 'concreto', TEJA);
  inclinado(10.0, RB, 14.5, B, 15.6, ZR, 'concreto', TEJA);
  cuad([RB, 14.5, 2.25], [RB, 14.5, B], [RB, 15.6, ZR], [RB, 14.8, 2.25], 'ladrillo', BR2);
  cuad([R, 14.5, 2.25], [RB, 14.5, 2.25], [RB, 14.8, 2.25], [R, 14.8, 2.25], 'ladrillo', BR2);
  caja(10.0, R, 14.5, 14.6, F, 0.35, 'concreto', 0x8a7a6e);
  caja(R - 0.25, R, 14.5, 14.6, 0.35, 2.2, 'concreto', 0x8a7a6e);

  // black water tanks on a brick base behind the ridge
  caja(0.5, 5.3, 14.3, 16.75, 6.2, 7.8, 'ladrillo', BR2);
  for (let i = 0; i < 3; i++) {
    const c = 1.3 + i * 1.6, z = 7.0;
    caja(c - 0.6, c + 0.6, 16.75, 17.75, z - 0.3, z + 0.3, 'liso', 0x25262a);
    caja(c - 0.3, c + 0.3, 16.75, 17.75, z - 0.6, z + 0.6, 'liso', 0x25262a);
    caja(c - 0.45, c + 0.45, 16.75, 17.8, z - 0.45, z + 0.45, 'liso', 0x25262a);
    caja(c - 0.2, c + 0.2, 17.8, 17.95, z - 0.2, z + 0.2, 'liso', 0x35363a);
  }
  // chimney
  caja(6.6, 7.3, 15.0, 17.5, 6.0, 6.6, 'ladrillo', BR);
  caja(6.5, 7.4, 17.5, 17.6, 5.9, 6.7, 'concreto', W2);

  // right side: mostly blank brick wall with floor lines and small windows
  for (const y of [2.8, 5.35, 7.9, 10.45, 12.6]) {
    caja(RB, RB + 0.03, y, y + 0.12, 2.2, B, 'concreto', 0x9b8474);
  }
  for (const y of [3.4, 5.95, 8.5, 11.05]) {
    ventana('der', 6.6, 7.6, y, y + 0.9, RB, { vidrio: G, marco: M });
  }

  // rear facade
  rejilla(0.6, 14.2, 2.8, 13.0, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.65, y0 + 1.95, B, op);
  });
  ventana('fondo', 1.2, 2.3, 0.05, 2.2, B, { vidrio: 0x2d3539, marco: M });
  ventana('fondo', 5.0, 7.0, 1.0, 2.2, B, op);
  ventana('fondo', 9.0, 11.0, 1.0, 2.2, B, op);
}
