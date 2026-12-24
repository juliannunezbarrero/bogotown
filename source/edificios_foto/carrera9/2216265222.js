export const medidas = { ancho: 10.1, fondo: 15.2, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a4b38, BR2 = 0x6f3a2d, CR = 0xd6cdb8, TE = 0x8c3d31, TE2 = 0x6e2e27;
  const MA = 0x4a2c25, GL = 0x3c4a52, CO = 0xa59d8e, BL = 0xe4e0d6;
  const X0 = 0.3, X1 = 9.9, Z0 = 4.0, Z1 = 14.5, WX = 5.05, WZ = 0.35;
  const op = { vidrio: GL, marco: BL, nx: 2 };

  // main two-storey volume: brick ground floor, cream upper floor
  caja(X0, X1, 0, 3.0, Z0, Z1, 'ladrillo', BR);
  caja(X0, X1, 3.0, 5.8, Z0, Z1, 'liso', CR);
  // single-storey front wing
  caja(WX, X1, 0, 2.8, WZ, Z0, 'ladrillo', BR);
  // plinths
  caja(X0 - 0.04, WX, 0, 0.3, Z0 - 0.04, Z0 + 0.1, 'concreto', CO);
  caja(WX - 0.04, X1 + 0.04, 0, 0.3, WZ - 0.04, WZ + 0.1, 'concreto', CO);
  // slab line between storeys
  caja(X0 - 0.05, WX, 2.92, 3.1, Z0 - 0.07, Z0 + 0.1, 'concreto', CO);
  caja(X1 - 0.1, X1 + 0.05, 2.92, 3.1, Z0, Z1, 'concreto', CO);
  caja(X0 - 0.05, X0 + 0.1, 2.92, 3.1, Z0, Z1, 'concreto', CO);
  caja(X0, X1, 2.92, 3.1, Z1 - 0.1, Z1 + 0.05, 'concreto', CO);

  // lean-to tiled roof on the front wing
  const lz = 0.05, ly = 2.8, hy = 4.1;
  const wy = z => ly + (hy - ly) * (z - lz) / (Z0 - lz);
  cuad([WX - 0.1, ly, lz], [X1 + 0.15, ly, lz], [X1 + 0.15, hy, Z0], [WX - 0.1, hy, Z0], 'liso', TE);
  for (const x of [WX, X1]) {
    cuad([x, 2.8, WZ], [x, 2.8, Z0], [x, wy(Z0), Z0], [x, wy(WZ), WZ], 'ladrillo', BR);
  }
  pano('frente', WX, X1, 2.8, wy(WZ), WZ, 'ladrillo', BR);
  caja(WX - 0.1, X1 + 0.15, 2.68, 2.82, lz, WZ + 0.02, 'liso', TE2);
  for (let i = 0; i <= 17; i++) {
    const x = WX - 0.08 + i * 0.29;
    cuad([x, ly + 0.05, lz], [x + 0.09, ly + 0.05, lz], [x + 0.09, hy + 0.05, Z0], [x, hy + 0.05, Z0], 'liso', TE2);
    cuad([x, ly, lz], [x, ly + 0.05, lz], [x, hy + 0.05, Z0], [x, hy, Z0], 'liso', TE2);
    cuad([x + 0.09, ly, lz], [x + 0.09, ly + 0.05, lz], [x + 0.09, hy + 0.05, Z0], [x + 0.09, hy, Z0], 'liso', TE2);
  }

  // main gabled tile roof, ridge parallel to the street
  const EF = 3.75, EB = 14.75, RZ = 9.25, EY = 5.75, RY = 7.6, RX0 = 0.22, RX1 = 10.06;
  const ry = z => EY + (RY - EY) * (z < RZ ? (z - EF) / (RZ - EF) : (EB - z) / (EB - RZ));
  cuad([RX0, EY, EF], [RX1, EY, EF], [RX1, RY, RZ], [RX0, RY, RZ], 'liso', TE);
  cuad([RX0, EY, EB], [RX1, EY, EB], [RX1, RY, RZ], [RX0, RY, RZ], 'liso', TE);
  for (const x of [X0, X1]) {
    cuad([x, 5.7, Z0], [x, 5.7, RZ], [x, ry(RZ), RZ], [x, ry(Z0), Z0], 'liso', CR);
    cuad([x, 5.7, RZ], [x, 5.7, Z1], [x, ry(Z1), Z1], [x, ry(RZ), RZ], 'liso', CR);
  }
  caja(RX0, RX1, 5.62, 5.77, EF, Z0 + 0.02, 'liso', TE2);
  caja(RX0, RX1, 5.62, 5.77, Z1 - 0.02, EB, 'liso', TE2);
  caja(RX0, RX1, RY - 0.08, RY + 0.08, RZ - 0.12, RZ + 0.12, 'liso', TE2);
  for (let i = 0; i <= 32; i++) {
    const x = RX0 + 0.02 + i * 0.302;
    for (const e of [EF, EB]) {
      cuad([x, EY + 0.04, e], [x + 0.09, EY + 0.04, e], [x + 0.09, RY + 0.04, RZ], [x, RY + 0.04, RZ], 'liso', TE2);
    }
  }

  // brick chimney
  caja(8.2, 9.1, 5.5, 8.3, 6.2, 6.9, 'ladrillo', BR);
  caja(8.12, 9.18, 8.3, 8.45, 6.12, 6.98, 'concreto', CO);

  // front wing: two wide windows with sills and lintels
  for (const a of [5.55, 7.75]) {
    ventana('frente', a, a + 1.65, 0.95, 2.3, WZ, { vidrio: GL, marco: BL, nx: 3 });
    caja(a - 0.1, a + 1.75, 0.84, 0.95, WZ - 0.12, WZ + 0.05, 'concreto', CO);
    caja(a - 0.1, a + 1.75, 2.3, 2.45, WZ - 0.06, WZ + 0.05, 'concreto', CO);
  }
  ventana('izq', 1.3, 2.7, 0.95, 2.3, WX, op);

  // set-back left part: garage and entrance
  caja(0.6, 3.2, 0, 2.35, Z0 - 0.05, Z0 + 0.05, 'metal', MA);
  for (let i = 1; i < 9; i++) {
    caja(0.6 + i * 0.29 - 0.02, 0.6 + i * 0.29 + 0.02, 0.05, 2.3, Z0 - 0.08, Z0, 'metal', BR2);
  }
  caja(0.5, 3.3, 2.35, 2.5, Z0 - 0.1, Z0 + 0.05, 'concreto', CO);
  caja(3.7, 4.65, 0, 2.2, Z0 - 0.06, Z0 + 0.05, 'liso', MA);
  ventana('frente', 4.2, 4.5, 0.9, 1.95, Z0 - 0.06, { vidrio: GL, marco: BR2, grosor: 0.04, saliente: 0.03 });
  caja(3.55, 4.8, 2.35, 2.47, Z0 - 0.22, Z0 + 0.05, 'concreto', CO);

  // upper floor, front
  for (const [a, b] of [[0.8, 2.2], [2.9, 4.3]]) {
    ventana('frente', a, b, 3.9, 5.2, Z0, op);
    caja(a - 0.08, b + 0.08, 3.8, 3.9, Z0 - 0.12, Z0 + 0.05, 'concreto', CO);
  }
  for (const [a, b] of [[5.5, 6.9], [7.9, 9.3]]) {
    ventana('frente', a, b, 4.35, 5.3, Z0, op);
  }

  // side facades
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    for (const z of [5.5, 8.6, 11.7]) {
      ventana(cara, z, z + 1.3, 3.9, 5.2, p, op);
      ventana(cara, z, z + 1.3, 1.0, 2.3, p, op);
    }
  }

  // back facade
  rejilla(X0, X1, 3.1, 5.6, 4, 1, (a0, a1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.7, c + 0.7, 3.9, 5.2, Z1, op);
  });
  ventana('fondo', 0.8, 2.2, 1.0, 2.3, Z1, op);
  ventana('fondo', 7.9, 9.3, 1.0, 2.3, Z1, op);
  ventana('fondo', 3.6, 6.4, 0.1, 2.3, Z1, { vidrio: GL, marco: BL, nx: 4 });
}
