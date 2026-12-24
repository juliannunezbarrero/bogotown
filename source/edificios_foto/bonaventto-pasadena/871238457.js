export const medidas = { ancho: 8.9, fondo: 22.0, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa05f48, BRICK2 = 0x965843, WHITE = 0xe4e1da, FASCIA = 0xd3d0c8;
  const ROOF = 0x8d8780, GLASS = 0x5d6c74, FRAME = 0xeeece6, DARK = 0x3a3431;
  const X0 = 0.1, X1 = 8.8, XR = 2.5;   // XR: where the recessed entrance bay ends
  const ZF = 0.1, ZR = 1.0;             // main facade / recessed bay
  const ZM = 11.9, ZP = 16.4, ZB = 21.7; // patio start, patio end, back
  const YB = 5.0, T = 0.3;
  // top of the roof: a half gable, low on the left, ridge on the right party line
  const ry = x => 5.15 + (x - X0) * (2.05 / (X1 - X0));

  // ---- main volumes
  caja(XR, X1, 0, YB, ZF, ZM, 'ladrillo', BRICK);
  caja(X0, XR, 0, YB, ZR, ZM, 'ladrillo', BRICK);
  caja(X0, 4.9, 0, YB, ZM, ZP, 'ladrillo', BRICK2);
  caja(X0, X1, 0, 3.0, ZP, ZB, 'ladrillo', BRICK2);

  // ---- sloping gable walls above the boxes
  const gable = (a, b, z, c) => cuad(
    [a, YB - 0.02, z], [b, YB - 0.02, z], [b, ry(b) - 0.1, z], [a, ry(a) - 0.1, z], 'ladrillo', c);
  gable(XR, X1, ZF, BRICK);
  gable(X0, XR, ZR, BRICK);
  gable(X0, X1, ZM, BRICK2);
  gable(X0, 4.9, ZP, BRICK2);
  const side = (x, z0, z1, c) => cuad(
    [x, YB - 0.02, z0], [x, YB - 0.02, z1], [x, ry(x) - 0.1, z1], [x, ry(x) - 0.1, z0], 'ladrillo', c);
  side(XR, ZF, ZR, BRICK);
  side(X1, ZF, ZM, BRICK2);
  side(X0, ZR, ZP, BRICK2);
  side(4.9, ZM, ZP, BRICK2);

  // ---- sloped roof slabs with thick pale fascia
  const slab = (a, b, z0, z1) => {
    const ya = ry(a), yb = ry(b);
    cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'concreto', ROOF);
    cuad([a, ya - T, z0], [b, yb - T, z0], [b, yb - T, z1], [a, ya - T, z1], 'liso', WHITE);
    cuad([a, ya - T, z0], [b, yb - T, z0], [b, yb, z0], [a, ya, z0], 'liso', FASCIA);
    cuad([a, ya - T, z1], [b, yb - T, z1], [b, yb, z1], [a, ya, z1], 'liso', FASCIA);
    cuad([a, ya - T, z0], [a, ya - T, z1], [a, ya, z1], [a, ya, z0], 'liso', FASCIA);
    cuad([b, yb - T, z0], [b, yb - T, z1], [b, yb, z1], [b, yb, z0], 'liso', FASCIA);
  };
  slab(X0, X1, -0.3, ZM);
  slab(X0, 4.9, ZM, ZP);
  // raised seams along the slope
  for (let i = 1; i < 12; i++) {
    const z = -0.3 + i * (ZM + 0.3) / 12;
    cuad([X0, ry(X0) + 0.015, z - 0.04], [X1, ry(X1) + 0.015, z - 0.04],
         [X1, ry(X1) + 0.015, z + 0.04], [X0, ry(X0) + 0.015, z + 0.04], 'concreto', 0x77716a);
  }
  // ridge cap on the party line
  caja(X1 - 0.2, X1, ry(X1) - 0.1, ry(X1) + 0.04, -0.3, ZM, 'concreto', FASCIA);

  // ---- main facade windows, white frames and projecting sills
  const win = { vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.06 };
  ventana('frente', 3.9, 6.8, 3.6, 4.95, ZF, { ...win, nx: 4, ny: 1 });
  caja(3.75, 6.95, 3.46, 3.6, ZF - 0.14, ZF + 0.02, 'liso', WHITE);
  ventana('frente', 3.9, 6.8, 0.8, 2.4, ZF, { ...win, nx: 4, ny: 1 });
  caja(3.75, 6.95, 0.67, 0.8, ZF - 0.14, ZF + 0.02, 'liso', WHITE);

  // ---- recessed entrance bay
  ventana('frente', 0.95, 1.7, 3.45, 4.6, ZR, { ...win, nx: 1, ny: 1 });
  caja(0.85, 1.8, 3.33, 3.45, ZR - 0.12, ZR + 0.02, 'liso', WHITE);
  caja(0.6, 2.1, 0, 0.15, ZR - 0.15, ZR + 0.02, 'concreto', 0x9b958b);
  caja(0.75, 1.65, 0.15, 2.3, ZR - 0.05, ZR + 0.02, 'liso', 0x5b3b2a);
  caja(0.67, 0.75, 0.15, 2.38, ZR - 0.08, ZR + 0.02, 'liso', FRAME);
  caja(1.65, 1.73, 0.15, 2.38, ZR - 0.08, ZR + 0.02, 'liso', FRAME);
  caja(0.75, 1.65, 2.3, 2.38, ZR - 0.08, ZR + 0.02, 'liso', FRAME);
  caja(1.5, 1.56, 1.1, 1.25, ZR - 0.1, ZR - 0.04, 'metal', 0xb8b4aa);
  ventana('frente', 1.78, 2.15, 0.35, 2.3, ZR, { ...win, grosor: 0.05, nx: 1, ny: 3 });

  // ---- low concrete plinth
  caja(XR, X1, 0, 0.2, ZF - 0.04, ZF + 0.02, 'concreto', 0x8f8880);

  // ---- patio elevations (inferred)
  ventana('fondo', 5.6, 7.9, 3.6, 4.9, ZM, { ...win, nx: 3, ny: 1 });
  caja(5.5, 8.0, 3.48, 3.6, ZM - 0.02, ZM + 0.12, 'liso', WHITE);
  ventana('fondo', 5.6, 7.9, 0.15, 2.4, ZM, { ...win, nx: 3, ny: 1 });
  ventana('der', 13.1, 15.1, 3.6, 4.8, 4.9, { ...win, nx: 2, ny: 1 });
  ventana('der', 13.1, 15.1, 0.9, 2.3, 4.9, { ...win, nx: 2, ny: 1 });
  ventana('frente', 5.8, 7.8, 0.9, 2.3, ZP, { ...win, nx: 2, ny: 1 });

  // ---- single-storey back volume: flat roof with a coping
  techo(X0, X1, ZP, ZB, 3.02, 'concreto', ROOF);
  caja(X0, X1, 3.0, 3.25, ZB - 0.15, ZB, 'concreto', FASCIA);
  caja(X0, X0 + 0.15, 3.0, 3.25, ZP, ZB - 0.15, 'concreto', FASCIA);
  caja(X1 - 0.15, X1, 3.0, 3.25, ZP, ZB - 0.15, 'concreto', FASCIA);
  caja(4.9, X1 - 0.15, 3.0, 3.25, ZP, ZP + 0.15, 'concreto', FASCIA);
  ventana('fondo', 1.2, 3.2, 3.7, 4.8, ZP, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 1.3, 3.3, 0.9, 2.3, ZB, { ...win, nx: 2, ny: 1 });
  ventana('fondo', 5.6, 7.6, 0.9, 2.3, ZB, { ...win, nx: 2, ny: 1 });
  caja(4.0, 4.9, 0, 2.2, ZB - 0.02, ZB + 0.04, 'metal', DARK);
}
