export const medidas = { ancho: 22.8, fondo: 20.5, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22.8, D = 20.5;
  const BEIGE = 0xb5a68f, GRIS = 0x8f8f8d, VERDE = 0x24523f, VERDE_OSC = 0x173a2c, VERDE_CL = 0x33664f;
  const ALU = 0xb9bcbe, ALU_OSC = 0x8b8f92, VID = 0x25302e, OSC = 0x24272a;
  const AM = 0xe9cf6c, AM_OSC = 0xc49f3c;
  const X0 = 1.15, X1 = W - 1.15, M = (X1 - X0) / 13;
  const XG = X0 + 4 * M;              // end of the garage opening
  const YV = 5.5, YL = 6.2, YT = 8.2; // glass top, louvre top, parapet top
  const YB = 7.3, ZG = 7;             // roof slab, garage recess depth

  // ---------- Massing ----------
  caja(0, X0, 0, YB, 0, D, 'concreto', GRIS);
  caja(XG, W, 0, YB, 0, D, 'concreto', GRIS);
  caja(X0, XG, 0, YB, ZG, D, 'concreto', GRIS);
  caja(X0, XG, 5.2, YB, 0, ZG, 'concreto', GRIS);

  // ---------- Roof: low metal gable behind parapets ----------
  techo(0, W, 0, D, YB + 0.01, 'concreto', 0x7d7d7b);
  caja(0, 0.2, YB, 8.05, 0.25, D, 'concreto', GRIS);
  caja(W - 0.2, W, YB, 8.05, 0.25, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, YB, 7.6, D - 0.2, D, 'concreto', GRIS);
  inclinado(0.2, W - 0.2, 7.35, 0.25, 8.0, 10.3, 'metal', 0xa9adae);
  inclinado(0.2, W - 0.2, 8.0, 10.3, 7.35, D - 0.2, 'metal', 0xa9adae);
  caja(0.2, W - 0.2, 7.94, 8.05, 10.15, 10.45, 'metal', 0x94989a);
  for (let i = 1; i < 15; i++) {
    const x = 0.2 + i * (W - 0.4) / 15;
    cuad([x, 7.38, 0.25], [x + 0.06, 7.38, 0.25], [x + 0.06, 8.03, 10.3], [x, 8.03, 10.3], 'metal', 0x8d9193);
    cuad([x, 8.03, 10.3], [x + 0.06, 8.03, 10.3], [x + 0.06, 7.38, D - 0.2], [x, 7.38, D - 0.2], 'metal', 0x8d9193);
  }

  // ---------- Beige end piers ----------
  for (const [a, b] of [[0, X0], [X1, W]]) {
    caja(a, b, 0, YL, -0.08, 0, 'liso', BEIGE);
    for (let k = 1; k < 7; k++) pano('frente', a, b, k * 0.89, k * 0.89 + 0.02, -0.085, 'liso', 0x85796a);
    pano('frente', a, b, 0, 0.12, -0.086, 'liso', 0x827b70);
  }

  // ---------- Green standing-seam fascia ----------
  const ZF = -0.25;
  caja(0, W, YL, YT, ZF, 0.25, 'metal', VERDE);
  cuad([0, YL, ZF], [W, YL, ZF], [W, YL, 0], [0, YL, 0], 'metal', VERDE_OSC);
  const nr = 50;
  for (let i = 0; i <= nr; i++) {
    const x = 0.015 + i * (W - 0.06) / nr;
    caja(x, x + 0.03, YL, YT, ZF - 0.05, ZF, 'metal', i % 2 ? VERDE_OSC : VERDE_CL);
  }
  caja(0, W, YT - 0.06, YT + 0.03, ZF - 0.07, 0.28, 'metal', VERDE_CL);
  caja(0, W, YL - 0.02, YL + 0.06, ZF - 0.06, ZF, 'metal', VERDE_OSC);

  // ---------- Continuous louvre strip ----------
  pano('frente', X0, X1, YV, YL, -0.01, 'liso', 0x3a3d3f);
  for (let k = 0; k < 9; k++) {
    const y = YV + 0.07 + k * 0.07;
    caja(X0, X1, y, y + 0.038, -0.09, 0, 'metal', 0xa9adaf);
  }
  for (let i = 0; i <= 13; i++) {
    const x = Math.min(X1 - 0.03, Math.max(X0 + 0.03, X0 + i * M));
    caja(x - 0.03, x + 0.03, YV, YL, -0.13, 0, 'metal', ALU);
  }
  caja(X0, X1, YV - 0.05, YV + 0.06, -0.15, 0, 'metal', ALU);

  // ---------- Curtain wall: three bays of three modules ----------
  const YC = 0.18, YM = 3.9;
  caja(XG, X1, 0, YC, -0.16, 0, 'concreto', 0xa09c94);
  for (let i = 0; i < 9; i++) {
    const a = XG + i * M, b = a + M;
    pano('frente', a, b, YC, YM, -0.02, 'vidrio', VID);
    pano('frente', a, b, YM, YV, -0.02, 'vidrio', 0x1f2a29);
  }
  for (let i = 0; i <= 9; i++) {
    const grueso = i % 3 === 0;
    const junta = i === 2 || i === 7;
    const h = grueso ? 0.065 : (junta ? 0.012 : 0.035);
    const s = grueso ? 0.16 : (junta ? 0.035 : 0.1);
    let x = XG + i * M;
    if (i === 9) x = X1 - h;
    caja(x - h, x + h, YC, YV, -s, 0, 'metal', junta ? 0x56605f : ALU);
  }
  caja(XG, X1, YM - 0.04, YM + 0.04, -0.12, 0, 'metal', ALU);
  caja(XG, X1, YC, YC + 0.07, -0.12, 0, 'metal', ALU);
  // green branded safety strip
  caja(XG, X1, 2.5, 2.63, -0.04, 0, 'liso', 0x2f9a45);
  for (let i = 0; i < 18; i++) {
    const a = XG + i * M / 2;
    aviso('frente', a + 0.1, a + M / 2 - 0.1, 2.505, 2.625, -0.045, 'Dollarcity', { fondo: 0x2f9a45, tinta: 0xf0e36a });
  }
  // small notice beside the garage
  aviso('frente', XG + 0.12, XG + 0.52, 0.55, 1.1, -0.06, 'Horario', { fondo: 0x1f7a4a, tinta: 0xffffff });
  aviso('frente', XG + 0.2, XG + 0.45, 1.14, 1.38, -0.06, 'P', { fondo: 0x2b9a68, tinta: 0xffffff });

  // ---------- Garage opening (real recess) ----------
  caja(X0, X0 + 0.12, 0, YV, -0.14, 0.12, 'metal', ALU);
  caja(X0 + 0.12, X0 + 0.24, 0, 5.2, 0.05, 0.2, 'metal', ALU_OSC);
  caja(XG - 0.16, XG - 0.065, 0, 5.2, -0.1, 0.15, 'metal', ALU_OSC);
  caja(X0, XG, 5.12, YV, -0.12, 0.1, 'metal', ALU);
  for (let k = 0; k < 4; k++) pano('frente', X0 + 0.12, XG - 0.07, 5.17 + k * 0.08, 5.19 + k * 0.08, -0.125, 'metal', 0x6e7274);
  techo(X0, XG, 0, ZG, 0.03, 'concreto', 0x8b8984);
  cuad([X0, 5.19, 0.1], [XG, 5.19, 0.1], [XG, 5.19, ZG], [X0, 5.19, ZG], 'liso', 0x35322f);
  for (let k = 1; k < 5; k++) caja(X0, XG, 5.0, 5.2, k * 1.4, k * 1.4 + 0.1, 'metal', 0x45464a);
  // left inner wall with posters
  pano('der', 0.12, ZG, 0, 5.2, X0 + 0.01, 'concreto', 0x85807a);
  aviso('der', 1.7, 2.6, 1.25, 2.1, X0 + 0.03, 'PARQUEADERO MOTOS', { fondo: 0x1d3f8a, tinta: 0xffffff });
  aviso('der', 3.8, 4.5, 1.35, 2.0, X0 + 0.03, 'BICICLETAS', { fondo: 0x14503a, tinta: 0xffffff });
  // lattice column
  const zc = 5.0, xa = X0 + 0.05, xb = X0 + 0.5;
  caja(xa, xa + 0.06, 0, 5.2, zc, zc + 0.08, 'metal', 0x777b7e);
  caja(xb, xb + 0.06, 0, 5.2, zc, zc + 0.08, 'metal', 0x777b7e);
  for (let k = 0; k < 10; k++) {
    const y = k * 0.52, l = k % 2 ? xb : xa, r = k % 2 ? xa : xb;
    cuad([l, y, zc], [l + 0.05, y, zc], [r + 0.05, y + 0.52, zc], [r, y + 0.52, zc], 'metal', 0x777b7e);
  }
  // back wall of the recess: screen, storage shed, store entrance
  pano('frente', X0, XG, 0, 5.2, ZG - 0.01, 'liso', 0x6e645a);
  pano('frente', 4.0, XG - 0.1, 3.4, 4.9, ZG - 0.03, 'liso', 0x14181f);
  caja(2.7, 4.7, 0, 2.5, 5.9, ZG, 'liso', 0x9b968d);
  caja(2.95, 4.3, 0, 2.2, 5.86, 5.9, 'metal', 0x85888a);
  for (let k = 1; k < 11; k++) pano('frente', 2.95, 4.3, k * 0.2, k * 0.2 + 0.025, 5.85, 'metal', 0x5c6063);
  ventana('frente', 4.8, XG - 0.05, 0.05, 2.7, ZG - 0.02, { vidrio: VID, marco: ALU_OSC, nx: 3, ny: 1 });
  // inner side of the shop: glazed
  pano('izq', 0.15, ZG, 0, 5.2, XG - 0.01, 'liso', 0x6e645a);
  ventana('izq', 0.4, 6.7, 0.1, 3.9, XG - 0.02, { vidrio: VID, marco: ALU_OSC, nx: 4, ny: 2 });

  // ---------- "Dollarcity" thick channel letters ----------
  const ZL = ZF - 0.33, B = 6.85;
  const bloque = (x0, x1, y0, y1) => {
    caja(x0, x1, B + y0, B + y1, ZL, ZF, 'liso', AM_OSC);
    pano('frente', x0, x1, B + y0, B + y1, ZL - 0.006, 'liso', AM);
    cuad([x0, B + y0, ZL], [x1, B + y0, ZL], [x1, B + y0, ZF], [x0, B + y0, ZF], 'liso', AM_OSC);
  };
  const arco = (cx, cy, ro, so, ri, si, g0, g1, n) => {
    const zf = ZL - 0.006;
    const P = (r, s, g, z) => {
      const t = g * Math.PI / 180;
      return [cx + r * Math.cos(t), B + cy + s * Math.sin(t), z];
    };
    for (let k = 0; k < n; k++) {
      const a = g0 + (g1 - g0) * k / n, b = g0 + (g1 - g0) * (k + 1) / n;
      cuad(P(ri, si, a, zf), P(ro, so, a, zf), P(ro, so, b, zf), P(ri, si, b, zf), 'liso', AM);
      cuad(P(ro, so, a, zf), P(ro, so, a, ZF), P(ro, so, b, ZF), P(ro, so, b, zf), 'liso', AM_OSC);
      cuad(P(ri, si, a, zf), P(ri, si, a, ZF), P(ri, si, b, ZF), P(ri, si, b, zf), 'liso', AM_OSC);
    }
    if (Math.abs(g1 - g0) < 359) {
      for (const g of [g0, g1]) cuad(P(ri, si, g, zf), P(ro, so, g, zf), P(ro, so, g, ZF), P(ri, si, g, ZF), 'liso', AM_OSC);
    }
  };
  let x = 6.55;
  // D
  bloque(x, x + 0.43, 0, 1.2);
  arco(x + 0.42, 0.6, 0.84, 0.6, 0.34, 0.25, -90, 90, 14);
  x += 1.31;
  // o
  arco(x + 0.62, 0.47, 0.62, 0.49, 0.2, 0.18, 0, 360, 24);
  x += 1.29;
  // l l
  bloque(x, x + 0.48, 0, 1.2); x += 0.54;
  bloque(x, x + 0.48, 0, 1.2); x += 0.54;
  // a
  arco(x + 0.56, 0.47, 0.56, 0.49, 0.18, 0.18, 0, 360, 24);
  bloque(x + 0.76, x + 1.18, 0, 0.95);
  x += 1.24;
  // r
  bloque(x, x + 0.43, 0, 0.95);
  arco(x + 0.88, 0.4, 0.62, 0.56, 0.45, 0.16, 85, 180, 8);
  x += 0.98;
  // c
  arco(x + 0.62, 0.47, 0.62, 0.49, 0.2, 0.17, 42, 318, 20);
  x += 1.2;
  // i
  bloque(x, x + 0.43, 0, 0.85);
  arco(x + 0.215, 1.09, 0.23, 0.19, 0.01, 0.01, 0, 360, 14);
  x += 0.5;
  // t
  bloque(x + 0.2, x + 0.62, 0.4, 1.2);
  bloque(x, x + 0.95, 0.64, 0.93);
  arco(x + 0.64, 0.42, 0.44, 0.43, 0.03, 0.08, 180, 305, 9);
  x += 1.0;
  // y
  bloque(x, x + 0.41, 0.44, 0.95);
  bloque(x + 0.72, x + 1.13, -0.06, 0.95);
  arco(x + 0.565, 0.45, 0.565, 0.45, 0.155, 0.12, 180, 360, 12);
  arco(x + 0.565, -0.05, 0.565, 0.36, 0.155, 0.06, 200, 360, 11);

  // ---------- Floodlights on the parapet ----------
  for (const lx of [2.4, 7.95, 14.6, 20.6]) {
    caja(lx - 0.03, lx + 0.03, YT, YT + 0.2, -0.05, 0.01, 'metal', 0x55585a);
    caja(lx - 0.17, lx + 0.17, YT + 0.15, YT + 0.38, -0.2, 0.02, 'metal', 0x3b3e40);
    pano('frente', lx - 0.14, lx + 0.14, YT + 0.18, YT + 0.35, -0.205, 'vidrio', 0xb8bdbd);
  }

  // ---------- Party walls: blank with panel joints ----------
  for (const y of [2.4, 4.8]) {
    pano('izq', 0, D, y, y + 0.03, -0.0 + 0, 'concreto', 0x737371);
    pano('der', 0, D, y, y + 0.03, W, 'concreto', 0x737371);
  }

  // ---------- Back (inferred): service door and high windows ----------
  for (let i = 1; i < 5; i++) {
    const px = i * W / 5;
    caja(px - 0.15, px + 0.15, 0, YB, D - 0.06, D - 0.0, 'concreto', 0x7f7f7d);
  }
  rejilla(0.4, W - 0.4, 5.2, 6.4, 5, 1, (a, b, y0, y1) => {
    pano('fondo', a + 0.5, b - 0.5, y0, y1, D, 'vidrio', VID);
  }, { margenX: 0.2, margenY: 0.05 });
  pano('fondo', 10, 12.8, 0, 3.2, D, 'metal', ALU_OSC);
}
