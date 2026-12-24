export const medidas = { ancho: 20.0, fondo: 35.9, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x94705f, BR2 = 0x876455, BRO = 0xa9714f, WH = 0xd3d0c2, DK = 0x1d1e20;
  const G = [0x5d6062, 0x6b6a66, 0x55595c, 0x716e69];
  const W = 1.2, H = 14.2, P = 2.55, B0 = 3.75, WHT = 2.05;

  // ---------- main massing ----------
  caja(0, 20, 0, H, 4, 22, 'ladrillo', BR);
  caja(0, 20, 2.95, H, W, 4, 'ladrillo', BR);
  caja(0, 8.3, 0, 2.95, W, 4, 'ladrillo', BR);
  caja(9.5, 10.5, 0, 2.95, W, 4, 'ladrillo', BR2);
  caja(13.3, 20, 0, 2.95, W, 4, 'ladrillo', BR);
  // rear wing
  caja(3, 17, 0, H, 22, 35.7, 'ladrillo', BRO);

  // ---------- roof ----------
  techo(0.2, 19.8, 1.4, 21.8, H + 0.02, 'concreto', 0x8b8881);
  techo(3.2, 16.8, 21.8, 35.5, H + 0.02, 'concreto', 0x8b8881);
  caja(0, 20, H, 14.5, W, W + 0.2, 'ladrillo', BR);
  caja(0, 0.2, H, 14.5, W + 0.2, 22, 'ladrillo', BR);
  caja(19.8, 20, H, 14.5, 5, 22, 'ladrillo', BR);
  caja(0, 3, H, 14.5, 21.8, 22, 'ladrillo', BR);
  caja(17, 20, H, 14.5, 21.8, 22, 'ladrillo', BR);
  caja(3, 3.2, H, 14.5, 22, 35.7, 'ladrillo', BRO);
  caja(16.8, 17, H, 14.5, 22, 35.7, 'ladrillo', BRO);
  caja(3.2, 16.8, H, 14.5, 35.5, 35.7, 'ladrillo', BRO);
  caja(0, 5.8, 14.5, 14.56, W - 0.04, W + 0.24, 'metal', 0x77787a);
  caja(12.9, 18.1, 14.5, 14.56, W - 0.04, W + 0.24, 'metal', 0x77787a);
  // chimneys
  caja(7.2, 8.3, H, 15.75, 3.2, 5.4, 'ladrillo', BR2);
  caja(7.1, 8.4, 15.75, 15.95, 3.1, 5.5, 'concreto', 0x6f6259);
  caja(11.2, 12.0, H, 15.6, 3.2, 4.1, 'ladrillo', BR2);
  caja(11.1, 12.1, 15.6, 15.8, 3.1, 4.2, 'concreto', 0x6f6259);
  // stair / lift head
  caja(8.4, 12.4, H, 16.0, 13, 17.5, 'liso', 0xb9b7ae);
  techo(8.5, 12.3, 13.1, 17.4, 16.02, 'concreto', 0x8b8881);
  ventana('frente', 9.2, 11.6, 14.9, 15.6, 13, {vidrio: 0x55595c, marco: DK, nx: 3});
  // aerial
  caja(6.7, 6.75, H, 16.5, 3.4, 3.45, 'metal', 0x6a6a6a);
  caja(6.0, 7.45, 16.3, 16.34, 3.4, 3.44, 'metal', 0x6a6a6a);
  for (let i = 0; i < 5; i++) {
    const x = 6.1 + i * 0.3;
    caja(x, x + 0.03, 16.3, 16.33, 3.05, 3.8, 'metal', 0x6a6a6a);
  }

  // window with the narrow opening sash in the middle and a low rail
  const vent = (a0, a1, y0, y1, p, k, sash) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: G[k % 4], marco: DK, grosor: 0.06});
    const c = a0 + (a1 - a0) * sash;
    caja(c - 0.17, c - 0.11, y0, y1, p - 0.06, p, 'metal', DK);
    caja(c + 0.11, c + 0.17, y0, y1, p - 0.06, p, 'metal', DK);
    caja(a0, a1, y0 + 0.5, y0 + 0.54, p - 0.05, p, 'metal', DK);
  };

  // ---------- projecting white bays ----------
  // left narrow bay (5 rows)
  const zL = 0.6;
  caja(1.8, 3.3, 0, 1.15, zL, W, 'ladrillo', BR);
  caja(1.8, 3.3, 1.15, 14.5, zL, W, 'liso', WH);
  // central big bay (4 rows, above the canopy)
  const zC = 0.1;
  caja(5.8, 12.9, 3.6, 14.65, zC, W, 'liso', WH);
  caja(5.75, 12.95, 14.65, 14.72, zC - 0.05, W + 0.2, 'metal', 0x8d8c86);
  // right bay (5 rows)
  const zR = 0.3;
  caja(15.7, 18.1, 0, 1.15, zR, W, 'ladrillo', BR);
  caja(15.7, 18.1, 1.15, 14.7, zR, W, 'liso', WH);
  // white bands of the second narrow window column
  caja(3.8, 5.1, 3.6, 14.5, W - 0.08, W, 'liso', WH);

  for (let i = 0; i < 4; i++) {
    const y0 = B0 + i * P, y1 = y0 + WHT;
    vent(1.84, 3.26, y0, y1, zL, i + 1, 0.3);
    ventana('der', zL + 0.06, W - 0.03, y0, y1, 3.3, {vidrio: G[i % 4], marco: DK, grosor: 0.05});
    ventana('izq', zL + 0.06, W - 0.03, y0, y1, 1.8, {vidrio: G[i % 4], marco: DK, grosor: 0.05});
    vent(3.84, 5.06, y0, y1, W - 0.08, i + 2, 0.3);
    vent(5.84, 9.12, y0, y1, zC, i, 0.5);
    vent(9.38, 12.86, y0, y1, zC, i + 1, 0.5);
    ventana('der', zC + 0.06, W - 0.03, y0, y1, 12.9, {vidrio: G[(i + 1) % 4], marco: DK, grosor: 0.05});
    ventana('izq', zC + 0.06, W - 0.03, y0, y1, 5.8, {vidrio: G[i % 4], marco: DK, grosor: 0.05});
    vent(15.74, 18.06, y0, y1, zR, i + 3, 0.62);
    ventana('izq', zR + 0.06, W - 0.03, y0, y1, 15.7, {vidrio: G[(i + 3) % 4], marco: DK, grosor: 0.05});
    // horizontal strip windows
    ventana('frente', 13.0, 15.4, y0 + 1.1, y0 + 1.8, W, {vidrio: 0x3f4447, marco: DK, grosor: 0.06, nx: 4});
    caja(12.95, 15.45, y0 + 1.0, y0 + 1.1, W - 0.07, W, 'ladrillo', BR2);
  }
  // small flues on the brick wall
  caja(13.1, 13.35, 12.0, 12.2, W - 0.15, W, 'metal', 0x2b2b2b);
  caja(13.2, 13.4, 10.75, 11.3, W - 0.25, W, 'metal', 0x2b2b2b);

  // ---------- right splayed brick wall and tall fin ----------
  const T = 15.2;
  caja(18.1, 20, 0, T, 0.9, 5, 'ladrillo', BR);
  caja(19.7, 20, 0, T, -0.3, 0.9, 'ladrillo', BRO);
  cuad([18.1, 0, 0.9], [19.7, 0, -0.3], [19.7, T, -0.3], [18.1, T, 0.9], 'ladrillo', BR);
  cuad([18.1, T, 0.9], [19.7, T, -0.3], [19.7, T, 0.9], [18.9, T, 0.9], 'concreto', 0x7d6a5e);
  techo(18.1, 20, 0.9, 5, T + 0.02, 'concreto', 0x7d6a5e);
  // left edge pier
  caja(0, 0.35, 0, 14.75, 0.85, W + 0.2, 'ladrillo', BRO);

  // ---------- ground floor ----------
  vent(1.84, 3.26, 1.2, 3.1, zL, 2, 0.5);
  vent(15.74, 18.06, 1.2, 2.9, zR, 2, 0.62);
  ventana('frente', 4.2, 5.0, 2.05, 2.8, W, {vidrio: 0x2c3032, marco: DK});
  ventana('frente', 6.5, 8.1, 1.1, 2.9, W, {vidrio: 0x4b4f50, marco: DK, nx: 3});
  ventana('frente', 13.45, 14.35, 1.15, 2.9, W, {vidrio: 0x4b4f50, marco: DK, nx: 2});
  ventana('frente', 14.6, 15.5, 1.15, 2.9, W, {vidrio: 0x44484a, marco: DK, nx: 2});
  aviso('frente', 4.2, 6.3, 1.5, 1.95, W - 0.03, 'AV 116 48-53', {fondo: BR, tinta: 0x1c1a19});

  // entrance: steps and recessed glazed door
  for (let i = 0; i < 4; i++) {
    caja(8.3, 9.5, 0, 0.17 * (i + 1), 0.2 + i * 0.32, 4, 'ladrillo', 0x9a5d49);
  }
  ventana('frente', 8.38, 9.42, 0.68, 2.85, 4, {vidrio: 0x33383a, marco: DK, nx: 2});
  caja(9.5, 10.5, 0, 2.95, -0.2, W, 'ladrillo', BR2);
  // garage opening
  pano('frente', 10.5, 13.3, 0, 2.95, 3.97, 'metal', 0x202122);
  for (let i = 1; i < 8; i++) {
    const x = 10.5 + i * 0.35;
    caja(x - 0.02, x + 0.02, 0, 2.95, 3.9, 3.97, 'metal', 0x35373a);
  }

  // planters
  caja(3.6, 8.3, 0, 1.0, 0, W, 'ladrillo', BR);
  caja(3.55, 8.3, 1.0, 1.06, -0.04, W, 'ladrillo', BR2);
  caja(13.3, 18.1, 0, 1.05, -0.3, W, 'ladrillo', BR);
  caja(13.3, 18.1, 1.05, 1.11, -0.34, W, 'ladrillo', BR2);
  for (let i = 0; i < 7; i++) {
    const a = 5.2 + i * 0.42, b = 13.5 + i * 0.32;
    caja(a, a + 0.25, 1.06, 1.2, 0.2, 0.5, 'liso', i % 2 ? 0x4c5a35 : 0x9a4038);
    caja(b, b + 0.22, 1.11, 1.25, -0.1, 0.2, 'liso', i % 2 ? 0x9a4038 : 0x4c5a35);
  }
  // basement vent
  pano('frente', 16.2, 17.7, 0.25, 0.75, -0.32, 'metal', 0x1a1a1b);
  for (let i = 0; i < 7; i++) {
    const x = 16.2 + i * 0.24;
    caja(x, x + 0.05, 0.25, 0.75, -0.36, -0.3, 'metal', 0x3a3a3c);
  }

  // brick canopy with the building name
  caja(3.9, 16.2, 2.95, 3.68, -1.0, W, 'ladrillo', BR);
  caja(3.87, 16.23, 3.68, 3.74, -1.04, W, 'concreto', 0x85705f);
  caja(3.95, 16.15, 2.9, 2.95, -0.95, W, 'liso', 0xa8a294);
  aviso('frente', 6.4, 8.3, 3.38, 3.64, -1.03, 'EDIFICIO', {fondo: BR, tinta: 0x1f1b19});
  aviso('frente', 7.0, 10.3, 3.0, 3.36, -1.03, 'RIO PRADO', {fondo: BR, tinta: 0x1f1b19});

  // ---------- back and rear wing ----------
  for (let f = 0; f < 5; f++) {
    const y0 = 1.1 + f * 2.6, y1 = y0 + 1.4;
    rejilla(3.6, 16.4, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 35.7, {vidrio: 0x5d6062, marco: DK, nx: 3});
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 0.7, 2.3, y0, y1, 22, {vidrio: 0x5d6062, marco: DK, nx: 2});
    ventana('fondo', 17.7, 19.3, y0, y1, 22, {vidrio: 0x5d6062, marco: DK, nx: 2});
    for (let i = 0; i < 3; i++) {
      const z = 24 + i * 4;
      ventana('izq', z, z + 2, y0, y1, 3, {vidrio: 0x5d6062, marco: DK, nx: 2});
      ventana('der', z, z + 2, y0, y1, 17, {vidrio: 0x5d6062, marco: DK, nx: 2});
    }
    if (f > 0) caja(3, 17, y0 - 0.55, y0 - 0.3, 35.7, 35.78, 'liso', WH);
  }
}
