export const medidas = { ancho: 27.0, fondo: 8.9, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd6d3ca, CON = 0xb9b4a8, GRIS = 0x6f7678, TEJA = 0xc9bcae, BLANCO = 0xe6e4de;
  const X0 = 0.12, XM = 10.05, X1 = 26.78, ZI = 2.35, ZF = 8.83, H = 7.3;

  // Main volumes (L-shaped plan)
  caja(X0, XM, 0, H, 0, ZI, 'ladrillo', BL);
  caja(XM, X1, 0, H, 0, ZF, 'ladrillo', BL);

  // Shallow curved roof
  const arco = x => {
    const t = (x - 13.45) / 13.33;
    return H + 1.1 * Math.max(0, 1 - t * t);
  };
  const xs = [];
  for (let i = 0; i <= 8; i++) xs.push(X0 + (XM - X0) * i / 8);
  for (let i = 1; i <= 14; i++) xs.push(XM + (X1 - XM) * i / 14);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], ya = arco(a), yb = arco(b);
    const zb = i < 8 ? ZI : ZF;
    const col = i % 2 ? TEJA : 0xc2b4a6;
    cuad([a, ya + 0.04, -0.2], [b, yb + 0.04, -0.2], [b, yb + 0.04, zb], [a, ya + 0.04, zb], 'metal', col);
    // front and back gables under the curve
    cuad([a, H, 0], [b, H, 0], [b, yb + 0.04, 0], [a, ya + 0.04, 0], 'liso', BLANCO);
    cuad([a, H, zb], [b, H, zb], [b, yb + 0.04, zb], [a, ya + 0.04, zb], 'liso', CON);
    // white edge of the roof
    cuad([a, ya - 0.14, -0.2], [b, yb - 0.14, -0.2], [b, yb + 0.05, -0.2], [a, ya + 0.05, -0.2], 'liso', BLANCO);
    cuad([a, ya - 0.14, -0.2], [b, yb - 0.14, -0.2], [b, yb - 0.14, 0], [a, ya - 0.14, 0], 'liso', CON);
  }
  // Inner side of the higher roof at the step in the plan
  cuad([XM, H, ZI], [XM, H, ZF], [XM, arco(XM) + 0.04, ZF], [XM, arco(XM) + 0.04, ZI], 'liso', CON);

  // Weathered concrete beam, plinth and columns
  caja(X0, X1, 3.4, 3.85, -0.08, 0, 'concreto', 0xc8c3b8);
  caja(5.4, 20.4, 0, 0.4, -0.05, 0, 'concreto', 0x99958c);
  for (const x of [X0, 5.05, 11.6, 19.9, 26.43]) {
    caja(x, x + 0.35, 0, 3.4, -0.07, 0, 'concreto', CON);
  }
  // Damp stains under the beam
  for (let i = 0; i < 9; i++) {
    const x = 6 + i * 1.5;
    pano('frente', x, x + 0.18 + (i % 3) * 0.1, 2.75 + (i % 4) * 0.12, 3.4, -0.015, 'liso', 0xb5afa3);
  }

  // Grey metal gate on the left
  caja(1.0, 4.8, 0, 3.1, -0.06, 0, 'metal', GRIS);
  caja(0.9, 4.9, 3.1, 3.22, -0.1, 0, 'metal', 0x50575a);
  for (let i = 0; i <= 4; i++) {
    const x = 1.0 + i * 0.94;
    caja(x, x + 0.04, 0, 3.1, -0.09, -0.06, 'metal', 0x565d60);
  }
  // Graffiti stroke on the gate
  const g = 0x2d3032;
  cuad([3.2, 2.1, -0.1], [3.8, 2.1, -0.1], [3.8, 2.02, -0.1], [3.2, 2.02, -0.1], 'liso', g);
  cuad([3.72, 2.1, -0.1], [3.8, 2.1, -0.1], [3.28, 1.2, -0.1], [3.2, 1.2, -0.1], 'liso', g);
  cuad([3.2, 1.28, -0.1], [3.9, 1.28, -0.1], [3.9, 1.2, -0.1], [3.2, 1.2, -0.1], 'liso', g);

  // Large football banner
  const B0 = 4.2, B1 = 18.6, zb = -0.12;
  caja(B0, B1, 3.8, 7.25, zb, 0, 'liso', 0x34402f);
  pano('frente', B0, 11.2, 5.55, 7.25, zb - 0.01, 'liso', 0x3b4038);
  pano('frente', 11.2, 14.4, 5.55, 7.25, zb - 0.01, 'liso', 0x65516f);
  pano('frente', 14.4, B1, 5.55, 7.25, zb - 0.01, 'liso', 0x51408a);
  pano('frente', B0, B1, 5.3, 5.55, zb - 0.01, 'liso', 0x77734f);
  pano('frente', B0, B1, 4.65, 5.3, zb - 0.01, 'liso', 0x4c5b35);
  // Stadium floodlights
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = 5.0 + c * 0.62 + r * 0.05, y = 5.8 + r * 0.36, q = 0.15;
    const p = [];
    for (let k = 0; k < 8; k++) {
      const t = Math.PI * k / 4;
      p.push([x + q * Math.cos(t), y + q * Math.sin(t), zb - 0.02]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', 0xe9ebe4);
    cuad(p[0], p[3], p[4], p[7], 'liso', 0xe9ebe4);
    cuad(p[4], p[5], p[6], p[7], 'liso', 0xe9ebe4);
  }
  // White player silhouette
  const s = (a, b, c, d) => cuad(
    [a[0], a[1], zb - 0.03], [b[0], b[1], zb - 0.03],
    [c[0], c[1], zb - 0.03], [d[0], d[1], zb - 0.03], 'liso', 0xe4e0e6);
  s([14.0, 6.75], [14.25, 7.1], [14.55, 7.0], [14.4, 6.65]);
  s([13.4, 5.95], [14.2, 5.85], [14.7, 6.65], [13.8, 6.75]);
  s([12.2, 6.4], [12.25, 6.5], [13.9, 6.7], [13.7, 6.45]);
  s([14.4, 6.6], [14.6, 6.4], [15.8, 6.75], [15.7, 6.9]);
  s([13.4, 6.0], [13.8, 5.85], [12.7, 4.8], [12.45, 4.85]);
  s([13.7, 5.95], [14.2, 5.9], [13.9, 5.2], [13.65, 5.2]);
  // Lettering
  aviso('frente', 10.8, 14.9, 4.38, 4.95, zb - 0.045, 'Reservas', {fondo: 0x4c5b35, tinta: 0xe0313b});
  aviso('frente', 10.8, 15.6, 3.92, 4.35, zb - 0.045, '314 375 6148', {fondo: 0x9a805f, tinta: 0xf2f2f2});
  aviso('frente', 4.5, 7.9, 3.92, 4.3, zb - 0.045, 'SAN ANTONIO', {fondo: 0x34402f, tinta: 0xd94a45});
  // WhatsApp badge
  pano('frente', 16.3, 17.0, 4.05, 4.75, zb - 0.03, 'liso', 0xe8f0e8);
  pano('frente', 16.37, 16.93, 4.12, 4.68, zb - 0.04, 'liso', 0x3aa655);

  // Glazing on the right-hand part of the facade
  rejilla(19.4, 26.3, 4.7, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x4b5a60, marco: 0x5c6163, nx: 4, ny: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, -0.12, 0, 'concreto', CON);
  }, {margenX: 0.25, margenY: 0});
  // Pedestrian entrance and ground-floor window
  caja(20.8, 22.0, 0, 2.4, -0.05, 0, 'metal', 0x4f575b);
  ventana('frente', 20.95, 21.85, 1.4, 2.25, -0.05, {vidrio: 0x46545a, marco: 0x3d4447, nx: 2});
  caja(20.6, 22.2, 2.5, 2.62, -0.6, 0, 'concreto', CON);
  ventana('frente', 22.9, 25.8, 1.1, 2.5, 0, {vidrio: 0x4b5a60, marco: 0x5c6163, nx: 4, ny: 2});
  caja(22.8, 25.9, 1.0, 1.1, -0.12, 0, 'concreto', CON);

  // Rear: high windows and service door
  rejilla(10.8, 26.2, 5.0, 6.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x4b5a60, marco: 0x5c6163, nx: 3, saliente: 0.04});
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 13, 14.1, 0, 2.3, ZF + 0.02, 'metal', GRIS);

  // Side party walls: concrete bands
  pano('der', 0.05, ZF, 3.4, 3.85, X1 + 0.01, 'concreto', CON);
  pano('izq', 0.05, ZI, 3.4, 3.85, X0 - 0.01, 'concreto', CON);
}
