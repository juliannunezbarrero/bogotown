export const medidas = { ancho: 6.1, fondo: 16.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xd3d0c7, lateral = 0xbdb9af, zocalo = 0x77736b;
  const teja = 0x77716c, borde = 0xe0ddd5, marco = 0xe6e5e0, vidrio = 0x46545c;
  const madera = 0x5b4030;

  // Dimensions: main block and front wing following the L-shaped lot
  const X0 = 0.12, X1 = 6.08, XA = 2.6;
  const ZF = 0.12, ZM = 3.75, ZB = 16.18;
  const HA = 4.85, HM = 5.4, HC = 6.9, ZC = (ZM + ZB) / 2;

  // Main volumes
  caja(X0, X1, 0, HM, ZM, ZB, 'liso', muro);
  caja(XA, X1, 0, HA, ZF, ZM, 'liso', muro);

  // Gabled roof of the main block
  inclinado(X0, X1, HM, ZM, HC, ZC, 'liso', teja);
  inclinado(X0, X1, HM, ZB, HC, ZC, 'liso', teja);
  for (const x of [X0, X1]) {
    cuad([x, HM, ZM], [x, HM, ZB], [x, HC, ZC], [x, (HM + HC) / 2, (ZM + ZC) / 2], 'liso', lateral);
  }
  caja(X0, X1, HC - 0.08, 7.0, ZC - 0.12, ZC + 0.12, 'liso', 0x686360);

  // Sloped roof of the front wing
  inclinado(XA, X1, HA, ZF, HM, ZM, 'liso', teja);
  for (const x of [XA, X1]) {
    cuad([x, HA, ZF], [x, HA, ZM], [x, HM, ZM], [x, (HA + HM) / 2, (ZF + ZM) / 2], 'liso', lateral);
  }

  // Roof tile ribs
  for (let i = 0; i <= 12; i++) {
    const x = X0 + 0.04 + i * (X1 - X0 - 0.14) / 12;
    inclinado(x, x + 0.06, HM + 0.03, ZM, HC + 0.03, ZC, 'liso', 0x67615d);
    inclinado(x, x + 0.06, HM + 0.03, ZB, HC + 0.03, ZC, 'liso', 0x67615d);
    if (x > XA) inclinado(x, x + 0.06, HA + 0.03, ZF, HM + 0.03, ZM, 'liso', 0x67615d);
  }

  // Eaves, floor band and plinth
  caja(XA, X1, HA - 0.18, HA, 0.0, ZF, 'liso', borde);
  caja(X0, XA, HM - 0.18, HM, ZM - 0.1, ZM, 'liso', borde);
  caja(X0, X1, HM - 0.18, HM, ZB, 16.29, 'liso', borde);
  caja(XA, X1, 2.5, 2.64, 0.04, ZF, 'liso', borde);
  caja(XA, X1, 0, 0.4, 0.06, ZF, 'concreto', zocalo);
  caja(X0, XA, 0, 0.4, ZM - 0.05, ZM, 'concreto', zocalo);

  // Front wing windows
  ventana('frente', 3.05, 5.65, 0.85, 2.2, ZF, {vidrio, marco, nx: 3, ny: 1});
  ventana('frente', 3.05, 5.65, 3.15, 4.4, ZF, {vidrio, marco, nx: 3, ny: 1});
  caja(2.95, 5.75, 0.75, 0.85, 0.02, ZF, 'concreto', borde);
  caja(2.95, 5.75, 3.05, 3.15, 0.02, ZF, 'concreto', borde);

  // Recessed entrance
  caja(0.45, 1.45, 0, 2.2, ZM - 0.08, ZM, 'liso', madera);
  for (let i = 0; i < 3; i++) {
    pano('frente', 0.57, 1.33, 0.25 + i * 0.63, 0.75 + i * 0.63, ZM - 0.09, 'liso', 0x6d4d39);
  }
  caja(1.27, 1.33, 0.98, 1.12, ZM - 0.13, ZM - 0.08, 'metal', 0xb5b2aa);
  ventana('frente', 1.7, 2.35, 0.95, 2.2, ZM, {vidrio, marco});
  caja(0.2, XA, 2.42, 2.55, ZM - 0.09, ZM, 'concreto', borde);
  ventana('frente', 0.6, 2.1, 3.25, 4.6, ZM, {vidrio, marco, nx: 2, ny: 1});

  // Side windows of the front wing, overlooking the setback
  ventana('izq', 1.2, 2.6, 0.95, 2.2, XA, {vidrio, marco, nx: 2, ny: 1});
  ventana('izq', 1.2, 2.6, 3.15, 4.4, XA, {vidrio, marco, nx: 2, ny: 1});

  // Blank party walls
  pano('izq', ZM, ZB, 0, HM, X0 - 0.01, 'liso', lateral);
  pano('der', ZF, ZM, 0, HA, X1 + 0.01, 'liso', lateral);
  pano('der', ZM, ZB, 0, HM, X1 + 0.01, 'liso', lateral);

  // Rear facade
  ventana('fondo', 0.7, 2.5, 3.2, 4.55, ZB, {vidrio, marco, nx: 2, ny: 1});
  ventana('fondo', 3.6, 5.4, 3.2, 4.55, ZB, {vidrio, marco, nx: 2, ny: 1});
  ventana('fondo', 3.3, 5.5, 0.1, 2.25, ZB, {vidrio, marco, nx: 3, ny: 1});
  ventana('fondo', 0.8, 2.2, 1.0, 2.2, ZB, {vidrio, marco, nx: 2, ny: 1});
  caja(X0, X1, 2.5, 2.64, ZB, 16.26, 'liso', borde);
}
