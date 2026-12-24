export const medidas = { ancho: 20.2, fondo: 10.4, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, LADO = 0xd3d6da, LAD = 0xa4563c, LAD2 = 0x8f4a35;
  const GRIS = 0x8d9094, VID = 0x2b333b, MARCO = 0x3a3d40, LOSA = 0xc9c7c1;
  const N = 5, H = 2.66, T = N * H, P = T + 0.5;
  const X0 = 0.05, X1 = 19.95, ZF = 1.12, ZB = 9.5, ZL = 8.8;
  const C0 = 6.15, C1 = 13.85, CZ = 0.12;
  const B0 = 3.8, B1 = 16.9, BZ = 10.3;

  // Main volumes: white body, brick rear strip, rear bay
  caja(X0, X1, 0, T, ZF, ZL, 'liso', BLANCO);
  caja(X0, X1, 0, T, ZL, ZB, 'ladrillo', LAD);
  caja(B0, B1, 0, T, ZB, BZ, 'ladrillo', LAD);

  // Projecting brick centre, with recessed entrance on the ground floor
  const E0 = 8.9, E1 = 11.1, EH = 2.4;
  caja(C0, E0, 0, EH, CZ, ZF, 'ladrillo', LAD);
  caja(E1, C1, 0, EH, CZ, ZF, 'ladrillo', LAD);
  caja(C0, C1, EH, T, CZ, ZF, 'ladrillo', LAD);
  ventana('frente', E0 + 0.1, E1 - 0.1, 0.05, 2.3, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // Slightly shaded side walls
  pano('der', ZF, ZL, 0, P, X1 + 0.015, 'liso', LADO);
  pano('izq', ZF, ZL, 0, P, X0 - 0.015, 'liso', LADO);

  // Parapets
  const w = 0.2;
  caja(X0, C0, T, P, ZF, ZF + w, 'liso', BLANCO);
  caja(C1, X1, T, P, ZF, ZF + w, 'liso', BLANCO);
  caja(C0, C1, T, P, CZ, CZ + w, 'ladrillo', LAD);
  caja(C0, C0 + w, T, P, CZ + w, ZF + w, 'ladrillo', LAD);
  caja(C1 - w, C1, T, P, CZ + w, ZF + w, 'ladrillo', LAD);
  for (const x of [X0, X1 - w]) {
    caja(x, x + w, T, P, ZF + w, ZL, 'liso', BLANCO);
    caja(x, x + w, T, P, ZL, ZB, 'ladrillo', LAD);
  }
  caja(X0 + w, B0, T, P, ZB - w, ZB, 'ladrillo', LAD);
  caja(B1, X1 - w, T, P, ZB - w, ZB, 'ladrillo', LAD);
  caja(B0, B1, T, P, BZ - w, BZ, 'ladrillo', LAD);
  caja(B0, B0 + w, T, P, ZB - w, BZ - w, 'ladrillo', LAD);
  caja(B1 - w, B1, T, P, ZB - w, BZ - w, 'ladrillo', LAD);

  // Dark metal copings
  const c = 0.07;
  caja(X0, C0, P, P + c, ZF - 0.02, ZF + w, 'metal', GRIS);
  caja(C1, X1, P, P + c, ZF - 0.02, ZF + w, 'metal', GRIS);
  caja(C0, C1, P, P + c, CZ - 0.03, CZ + w, 'metal', GRIS);
  caja(X0, X0 + w, P, P + c, ZF + w, ZB, 'metal', GRIS);
  caja(X1 - w, X1 + 0.03, P, P + c, ZF + w, ZB, 'metal', GRIS);
  caja(B0, B1, P, P + c, BZ - w, BZ + 0.02, 'metal', GRIS);

  // Roof finish, stair bulkhead and vents
  techo(X0 + w, X1 - w, ZF + w, ZB - w, T + 0.02, 'concreto', 0x85837e);
  caja(8.3, 11.7, T, 15.25, 4.6, 7.8, 'ladrillo', LAD2);
  caja(8.2, 11.8, 15.25, 15.4, 4.5, 7.9, 'concreto', LOSA);
  ventana('frente', 9.4, 10.4, T + 0.05, T + 1.75, 4.6, {vidrio: VID, marco: MARCO});
  caja(4.2, 4.8, T, T + 0.9, 6, 6.6, 'concreto', LOSA);
  caja(15.6, 16.2, T, T + 0.9, 6, 6.6, 'concreto', LOSA);

  // Storey by storey
  for (let i = 0; i < N; i++) {
    const y = i * H, a = y + 0.85, b = y + 2.35;
    const op = {vidrio: VID, marco: MARCO, nx: 2, ny: 1};

    // White wings: two window columns each
    for (const [u, v] of [[0.9, 2.6], [3.7, 5.3], [14.6, 16.2], [17.3, 19.0]]) {
      ventana('frente', u, v, a, b, ZF, op);
      caja(u - 0.06, v + 0.06, a - 0.1, a, ZF - 0.09, ZF, 'concreto', LOSA);
    }

    // Brick centre: wide side windows, stair window over the entrance
    for (const [u, v] of [[6.6, 8.5], [11.5, 13.4]]) {
      ventana('frente', u, v, a, b, CZ, op);
      caja(u - 0.06, v + 0.06, a - 0.1, a, CZ - 0.09, CZ, 'concreto', LOSA);
    }
    if (i > 0) {
      ventana('frente', 9.3, 10.7, a, b, CZ, op);
      pano('frente', C0, C1, y - 0.1, y + 0.1, CZ - 0.015, 'concreto', LOSA);
    }

    // Sides: nearly blank walls with one narrow window column
    ventana('der', 3.8, 4.5, y + 0.95, y + 2.25, X1 + 0.015, {vidrio: VID, marco: MARCO});
    ventana('izq', 3.8, 4.5, y + 0.95, y + 2.25, X0 - 0.015, {vidrio: VID, marco: MARCO});

    // Rear facade
    rejilla(B0 + 0.4, B1 - 0.4, a, b, 5, 1, (u, v, q, r) => {
      ventana('fondo', u, v, q, r, BZ, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
    }, {margenX: 0.4, margenY: 0});
    ventana('fondo', 1.2, 2.7, a, b, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
    ventana('fondo', 17.7, 19.1, a, b, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
    if (i > 0) pano('fondo', B0, B1, y - 0.1, y + 0.1, BZ + 0.015, 'concreto', LOSA);
  }

  // Entrance canopy
  caja(E0 - 0.25, E1 + 0.25, EH, EH + 0.14, -0.7, CZ, 'concreto', LOSA);

  // Low plinth along the wings
  caja(X0, C0, 0, 0.35, ZF - 0.05, ZF, 'concreto', GRIS);
  caja(C1, X1, 0, 0.35, ZF - 0.05, ZF, 'concreto', GRIS);
}
