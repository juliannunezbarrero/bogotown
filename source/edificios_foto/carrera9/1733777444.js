export const medidas = { ancho: 15, fondo: 24.4, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5f48, WHITE = 0xd9d8d0, CREAM = 0xc4c0b4, GREY = 0x8b8982;
  const GLASS = 0x2f3b42, FRAME = 0xe2e1da, DARK = 0x3a3835, ROOF = 0x77736b;
  const W = 15, ZF = 13, XW = 8.5, ZB = 24.2, XM = 8.6;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.8, 1.1, ZF, 'liso', CREAM);            // recessed ground floor
  caja(0, W, 2.8, 3.35, 0, ZF, 'liso', WHITE);           // continuous white band
  caja(0, XM, 3.35, 6.0, 0, ZF, 'ladrillo', BRICK);      // brick upper floor, left
  caja(XM, W, 3.35, 5.7, 1.5, ZF, 'ladrillo', BRICK);    // set back upper floor, right
  caja(0, XW, 0, 5.6, ZF, ZB, 'ladrillo', BRICK);        // rear wing

  // ---------- Ground floor piers and plinth ----------
  caja(0, 0.3, 0, 2.8, 0, 1.1, 'ladrillo', BRICK);
  caja(XM - 0.2, XM + 0.2, 0, 2.8, 0, 1.1, 'ladrillo', BRICK);
  caja(W - 0.3, W, 0, 2.8, 0, 1.1, 'liso', WHITE);
  caja(0.3, 3.0, 0, 0.45, 1.02, 1.1, 'concreto', GREY);
  caja(4.4, XM - 0.2, 0, 0.45, 1.02, 1.1, 'concreto', GREY);

  // ---------- Ground floor, left house ----------
  ventana('frente', 0.7, 2.8, 0.8, 2.35, 1.1, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  caja(3.2, 4.2, 0, 2.2, 1.03, 1.1, 'liso', 0x5b4030);
  ventana('frente', 3.2, 4.2, 2.25, 2.65, 1.1, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 4.7, 8.0, 0.8, 2.35, 1.1, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});

  // ---------- Ground floor, right: garage, door, window ----------
  caja(9.1, 11.7, 0, 2.35, 1.03, 1.1, 'metal', WHITE);
  for (let i = 1; i < 8; i++) {
    const x = 9.1 + i * 2.6 / 8;
    caja(x - 0.02, x + 0.02, 0.05, 2.3, 1.0, 1.04, 'metal', 0xa9a8a2);
  }
  caja(12.0, 12.9, 0, 2.2, 1.03, 1.1, 'liso', DARK);
  ventana('frente', 13.15, 14.5, 0.8, 2.35, 1.1, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});

  // ---------- White bar fence on the front line ----------
  const reja = (a, b) => {
    caja(a, b, 0, 0.3, 0.06, 0.2, 'concreto', GREY);
    caja(a, b, 0.42, 0.48, 0.1, 0.16, 'metal', WHITE);
    caja(a, b, 1.95, 2.02, 0.1, 0.16, 'metal', WHITE);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.018, x + 0.018, 0.3, 2.1, 0.11, 0.15, 'metal', WHITE);
    }
  };
  reja(0.3, 3.0);
  reja(4.4, XM - 0.2);
  reja(XM + 0.2, W - 0.3);
  // entrance gate posts and gate
  caja(3.0, 3.18, 0, 2.2, 0.04, 0.22, 'liso', WHITE);
  caja(4.22, 4.4, 0, 2.2, 0.04, 0.22, 'liso', WHITE);
  caja(3.18, 4.22, 0, 0.9, 0.1, 0.15, 'metal', WHITE);
  caja(3.18, 4.22, 1.95, 2.02, 0.1, 0.15, 'metal', WHITE);
  for (let i = 1; i < 6; i++) {
    const x = 3.18 + i * 1.04 / 6;
    caja(x - 0.018, x + 0.018, 0.9, 1.95, 0.11, 0.15, 'metal', WHITE);
  }

  // ---------- Upper floor, left brick volume ----------
  const up = [[0.7, 2.5], [3.3, 5.1], [5.9, 7.9]];
  for (const [a, b] of up) {
    ventana('frente', a, b, 4.1, 5.5, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.98, 4.08, -0.12, 0, 'concreto', WHITE);
  }

  // ---------- Upper floor, right: terrace behind a white parapet ----------
  caja(XM, W, 3.35, 4.15, 0, 0.15, 'liso', WHITE);
  caja(W - 0.15, W, 3.35, 4.15, 0.15, 1.5, 'liso', WHITE);
  techo(XM, W - 0.15, 0.15, 1.5, 3.37, 'concreto', GREY);
  ventana('frente', 9.1, 11.5, 3.45, 5.35, 1.5, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('frente', 12.3, 14.5, 4.1, 5.35, 1.5, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});

  // ---------- Roof edges ----------
  const borde = (x0, x1, z0, z1, y, h) => {
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, 'liso', WHITE);
    caja(x0, x1, y, y + h, z1 - t, z1, 'liso', WHITE);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', WHITE);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', WHITE);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
  };
  borde(0, XM, 0, ZF, 6.0, 0.3);
  caja(XM, W, 5.7, 5.95, 0.9, 1.7, 'liso', WHITE);       // eave over the terrace
  borde(XM, W, 1.5, ZF, 5.7, 0.3);
  borde(0, XW, ZF, ZB, 5.6, 0.3);

  // roof elements, set back from the street
  caja(5.6, 8.0, 6.0, 6.8, 8.6, 11.4, 'liso', CREAM);
  caja(5.5, 8.1, 6.8, 6.9, 8.5, 11.5, 'concreto', GREY);
  caja(2.0, 3.6, 6.0, 6.35, 6.0, 7.6, 'metal', 0x9a9c9a);
  techo(2.1, 3.5, 6.1, 7.5, 6.37, 'vidrio', 0x7d8f98);
  caja(11.0, 12.4, 5.7, 6.1, 6.5, 7.9, 'metal', 0x9a9c9a);
  techo(11.1, 12.3, 6.6, 7.8, 6.12, 'vidrio', 0x7d8f98);

  // ---------- Party walls: floor line ----------
  pano('izq', 0, ZF, 2.8, 3.35, 0, 'liso', WHITE);
  pano('der', 0, ZF, 2.8, 3.35, W, 'liso', WHITE);

  // ---------- Back of the front volume, over the patio ----------
  ventana('fondo', 9.2, 11.4, 0.1, 2.3, ZF, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 12.3, 14.2, 0.9, 2.3, ZF, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('fondo', 9.2, 11.4, 4.0, 5.3, ZF, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 12.3, 14.2, 4.0, 5.3, ZF, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});

  // ---------- Rear wing ----------
  caja(XW, XW + 0.06, 2.8, 3.1, ZF, ZB, 'liso', WHITE);
  caja(0, XW, 2.8, 3.1, ZB, ZB + 0.06, 'liso', WHITE);
  for (let i = 0; i < 3; i++) {
    const z = 14.0 + i * 3.4;
    ventana('der', z, z + 2.0, 0.9, 2.3, XW, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    ventana('der', z, z + 2.0, 3.9, 5.2, XW, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
  for (let i = 0; i < 2; i++) {
    const x = 1.2 + i * 3.8;
    ventana('fondo', x, x + 2.2, 0.9, 2.3, ZB, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    ventana('fondo', x, x + 2.2, 3.9, 5.2, ZB, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
}
