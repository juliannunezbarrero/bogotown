export const medidas = { ancho: 14.7, fondo: 17.7, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x80594a, TEJA = 0x37363a, BLANCO = 0xdcdcd8, OSC = 0x2c2a2a;
  const VID = 0x4a5660, CON = 0x9a958c, MAD = 0x4d3425;
  const W = { vidrio: VID, marco: OSC };
  const WB = { vidrio: VID, marco: 0xf0f0ec };

  // Main volumes: front body and set-back right wing
  caja(0, 9.2, 0, 5.3, 0.2, 16.1, 'ladrillo', LAD);
  caja(9.2, 14.0, 0, 5.3, 4.3, 17.55, 'ladrillo', LAD);

  // Steep dark roofs with their brick gable ends
  function cubierta(x0, x1, z0, za, zb, z1, y0, y1) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, za], [x0, y1, za], 'liso', TEJA);
    cuad([x0, y1, za], [x1, y1, za], [x1, y1, zb], [x0, y1, zb], 'liso', 0x454448);
    cuad([x0, y1, zb], [x1, y1, zb], [x1, y0, z1], [x0, y0, z1], 'liso', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, y0, z0], [x, y0, z1], [x, y1, zb], [x, y1, za], 'ladrillo', LAD);
    }
    // standing seams / tile courses on the front slope
    const n = 9;
    for (let i = 1; i < n; i++) {
      const t = i / n, y = y0 + (y1 - y0) * t, z = z0 + (za - z0) * t;
      caja(x0, x1, y - 0.03, y + 0.03, z - 0.04, z + 0.08, 'liso', 0x2d2c30);
    }
    caja(x0, x1, y1 - 0.05, y1 + 0.08, za - 0.08, za + 0.12, 'metal', OSC);
    caja(x0, x1, y1 - 0.05, y1 + 0.08, zb - 0.12, zb + 0.08, 'metal', OSC);
  }
  cubierta(0, 9.2, 0.2, 4.2, 8.2, 16.1, 5.3, 9.0);
  cubierta(9.2, 14.0, 4.3, 8.2, 10.8, 17.55, 5.3, 8.2);

  // Eaves and slab bands
  caja(0, 9.2, 5.12, 5.36, -0.1, 0.35, 'liso', OSC);
  caja(9.2, 14.0, 5.12, 5.36, 4.18, 4.45, 'liso', OSC);
  caja(0, 9.2, 5.12, 5.34, 16.0, 16.16, 'liso', OSC);
  caja(9.2, 14.0, 5.12, 5.34, 17.45, 17.62, 'liso', OSC);
  caja(0, 9.2, 2.6, 2.8, 0.1, 0.3, 'concreto', CON);
  caja(9.2, 14.0, 2.6, 2.8, 4.2, 4.4, 'concreto', CON);
  caja(0, 9.2, 0, 0.3, 0.12, 0.3, 'concreto', 0x77736c);

  // White dormers cutting through the main roof
  caja(0.9, 4.7, 5.3, 8.0, 0.8, 3.3, 'liso', BLANCO);
  caja(0.8, 4.8, 7.98, 8.14, 0.65, 3.4, 'liso', OSC);
  ventana('frente', 1.3, 4.3, 6.15, 7.65, 0.8, { ...W, nx: 3 });
  caja(6.0, 8.3, 5.3, 7.5, 1.0, 2.8, 'liso', BLANCO);
  caja(5.9, 8.4, 7.48, 7.62, 0.85, 2.9, 'liso', OSC);
  ventana('frente', 6.35, 7.95, 6.2, 7.2, 1.0, { ...W, nx: 2 });
  // wing dormer
  caja(10.3, 13.0, 5.3, 7.4, 4.9, 7.3, 'liso', BLANCO);
  caja(10.2, 13.1, 7.38, 7.52, 4.75, 7.4, 'liso', OSC);
  ventana('frente', 10.7, 12.6, 6.05, 7.05, 4.9, { ...W, nx: 2 });

  // Second storey: projecting white bay and windows
  caja(0.7, 4.9, 2.8, 5.12, -0.4, 0.3, 'liso', BLANCO);
  ventana('frente', 1.1, 4.5, 3.4, 4.8, -0.4, { ...W, nx: 3 });
  ventana('frente', 5.7, 8.5, 3.3, 4.8, 0.2, { ...WB, nx: 3 });
  ventana('frente', 10.0, 13.2, 3.3, 4.8, 4.3, { ...WB, nx: 3 });

  // Ground floor: living-room window, entrance and garage
  ventana('frente', 0.9, 4.7, 0.7, 2.35, 0.2, { ...WB, nx: 4 });
  caja(5.6, 6.7, 0, 2.25, 0.12, 0.25, 'liso', MAD);
  ventana('frente', 6.8, 7.3, 0.3, 2.25, 0.2, W);
  caja(5.3, 7.6, 2.42, 2.6, -0.7, 0.3, 'concreto', CON);
  caja(5.4, 7.5, 0, 0.14, -0.4, 0.25, 'concreto', CON);
  ventana('frente', 7.9, 8.7, 1.2, 2.25, 0.2, WB);
  caja(9.8, 13.4, 0, 2.35, 4.22, 4.35, 'liso', MAD);
  for (let i = 1; i < 8; i++) {
    caja(9.8, 13.4, i * 0.29, i * 0.29 + 0.03, 4.19, 4.24, 'liso', 0x33231a);
  }

  // Exposed side of the front body, over the recess
  ventana('der', 1.3, 3.0, 3.4, 4.7, 9.2, { ...WB, nx: 2 });

  // Right side: sparse small windows; the left side is a blank party wall
  for (const z of [7.2, 11.0, 14.6]) {
    ventana('der', z, z + 1.3, 3.5, 4.7, 14.0, { ...WB, nx: 2 });
    ventana('der', z, z + 1.3, 1.0, 2.2, 14.0, { ...WB, nx: 2 });
  }

  // Back
  rejilla(0.5, 8.7, 2.9, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.2, 16.1, { ...WB, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  ventana('fondo', 1.0, 4.6, 0.1, 2.3, 16.1, { ...W, nx: 4 });
  ventana('fondo', 5.8, 8.0, 0.9, 2.3, 16.1, { ...WB, nx: 2 });
  ventana('fondo', 10.2, 13.0, 3.3, 4.8, 17.55, { ...WB, nx: 3 });
  ventana('fondo', 10.2, 13.0, 0.9, 2.3, 17.55, { ...WB, nx: 3 });

  // Rear skylights following the roof slope
  for (const x of [2.0, 5.8]) {
    const yA = 9.0 - 3.7 * (2.0 / 7.9) + 0.06, yB = 9.0 - 3.7 * (3.6 / 7.9) + 0.06;
    cuad([x, yA, 10.2], [x + 1.3, yA, 10.2], [x + 1.3, yB, 11.8], [x, yB, 11.8], 'vidrio', VID);
  }

  // Brick chimney and vent
  caja(7.7, 8.7, 8.0, 9.75, 5.2, 6.1, 'ladrillo', LAD);
  caja(7.6, 8.8, 9.75, 9.9, 5.1, 6.2, 'concreto', CON);
  caja(12.6, 13.2, 7.8, 8.9, 9.2, 9.8, 'ladrillo', LAD);
  caja(12.5, 13.3, 8.9, 9.02, 9.1, 9.9, 'concreto', CON);
}
