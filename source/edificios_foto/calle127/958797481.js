export const medidas = { ancho: 12.4, fondo: 19.5, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9299, BLANCO = 0xe4e4e2, LAMA = 0xb98a50, LAMA2 = 0xad7e46, FONDO = 0x5a3d22;
  const TEJA = 0x9a5f48, TEJA2 = 0x85503d, OSC = 0x2a2b2e, LATERAL = 0xa9adb3;
  const BX = 5.4, BR = 12.33, ZG = 2.4, ZB = 19.3, YB = 2.8, YT = 7.6, YA = 6.8;

  // ---------- left grey volume ----------
  caja(0.03, BX, 0, 5.3, ZG, ZB, 'liso', GRIS);
  caja(0.03, BX, 0, 0.25, ZG - 0.04, ZG, 'concreto', 0x74767b);
  // tiled gable roof at the front
  const zE = 2.1, zR = 5.6, zF = 9.1, yE = 5.36, yR = 6.6;
  caja(0.03, BX, 5.2, yE, zE, ZG + 0.1, 'liso', 0xc9c4ba);
  cuad([0.03, yE, zE], [BX, yE, zE], [BX, yR, zR], [0.03, yR, zR], 'liso', TEJA2);
  cuad([0.03, yR, zR], [BX, yR, zR], [BX, 5.3, zF], [0.03, 5.3, zF], 'liso', TEJA2);
  cuad([0.03, 5.3, ZG], [0.03, yR, zR], [0.03, 5.3, zF], [0.03, 5.3, zR], 'liso', GRIS);
  const nT = 22, wT = (BX - 0.03) / nT;
  for (let i = 0; i < nT; i++) {
    const a = 0.03 + i * wT, b = a + wT * 0.65, m = (a + b) / 2, h = 0.08;
    const c = i % 3 === 0 ? 0xa86c52 : TEJA;
    cuad([a, yE, zE], [m, yE + h, zE], [m, yR + h, zR], [a, yR, zR], 'liso', c);
    cuad([m, yE + h, zE], [b, yE, zE], [b, yR, zR], [m, yR + h, zR], 'liso', c);
    cuad([a, yR, zR], [m, yR + h, zR], [m, 5.3 + h, zF], [a, 5.3, zF], 'liso', c);
    cuad([m, yR + h, zR], [b, yR, zR], [b, 5.3, zF], [m, 5.3 + h, zF], 'liso', c);
  }
  caja(0.03, BX, yR - 0.06, yR + 0.13, zR - 0.12, zR + 0.12, 'liso', TEJA);
  // flat rear roof and parapet
  techo(0.03, BX, zF, ZB, 5.32, 'concreto', 0x8a8984);
  caja(0.03, 0.18, 5.3, 5.65, zF, ZB, 'liso', GRIS);
  caja(0.18, BX, 5.3, 5.65, ZB - 0.15, ZB, 'liso', GRIS);

  // upper window: plain glass with a white gridded sash on the right
  ventana('frente', 1.35, 3.3, 3.5, 4.8, ZG, {vidrio: 0x56718c, marco: 0x55585d, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.3, 3.95, 3.5, 4.8, ZG, {vidrio: 0x56718c, marco: 0xe6e6e4, grosor: 0.06, nx: 2, ny: 4});
  caja(1.28, 4.02, 3.41, 3.5, ZG - 0.09, ZG, 'liso', 0xa1a4a9);
  // small lower windows
  ventana('frente', 1.6, 2.75, 1.3, 1.75, ZG, {vidrio: 0x35424c, marco: 0x4a4c50, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 4.2, 5.0, 1.35, 1.8, ZG, {vidrio: 0x35424c, marco: 0x4a4c50, grosor: 0.05, nx: 2, ny: 1});

  // ---------- Crownlife box ----------
  caja(BX, BR, 0, YB, 0.3, 1.9, 'liso', BLANCO);
  caja(BX, BR, YB, YT, 0.25, 1.9, 'liso', FONDO);
  // white left flank, full height
  caja(BX - 0.05, BX + 0.12, 0, YT + 0.03, 0.14, ZG + 0.3, 'liso', BLANCO);
  // rear body, slightly lower
  caja(BX, BR, 0, YA, 1.9, ZB, 'liso', LATERAL);
  techo(BX, BR, 1.9, ZB, YA + 0.02, 'concreto', 0x8d8c88);
  caja(BR - 0.15, BR, YA, YA + 0.2, 1.9, ZB, 'metal', 0x7d8187);
  caja(BX, BX + 0.15, YA, YA + 0.2, 1.9, ZB, 'metal', 0x7d8187);
  caja(BX + 0.15, BR - 0.15, YA, YA + 0.2, ZB - 0.15, ZB, 'metal', 0x7d8187);
  techo(BX, BR, 0.25, 1.9, YT + 0.01, 'metal', 0x77716a);
  // rooftop equipment and skylight
  caja(7.2, 8.6, YA, YA + 0.75, 9, 10.2, 'metal', 0xb4b7ba);
  caja(9.4, 11, YA, YA + 0.3, 12.5, 15, 'vidrio', 0x7f97a5);

  // vertical slats in two tiers
  const yM = 5.2, nS = 45, x0 = BX + 0.12, wS = (BR + 0.05 - x0) / nS;
  for (let i = 0; i < nS; i++) {
    const a = x0 + i * wS, c = i % 4 === 1 ? LAMA2 : LAMA;
    caja(a, a + wS * 0.7, YB - 0.06, yM - 0.02, 0.12, 0.27, 'liso', c);
    caja(a, a + wS * 0.7, yM + 0.02, YT + 0.03, 0.12, 0.27, 'liso', c);
  }
  // slats wrapping the right side
  const nD = 10, wD = 1.65 / nD;
  for (let i = 0; i < nD; i++) {
    const a = 0.27 + i * wD;
    caja(BR - 0.02, BR + 0.06, YB - 0.06, yM - 0.02, a, a + wD * 0.7, 'liso', LAMA2);
    caja(BR - 0.02, BR + 0.06, yM + 0.02, YT + 0.03, a, a + wD * 0.7, 'liso', LAMA2);
  }
  caja(BX + 0.12, BR, YB - 0.1, YB, 0.2, 0.32, 'metal', 0x4a3826);

  // ---------- raised lettering "Crownlife" ----------
  const ORO = 0xe3b64a, CANTO = 0xd9d6cc, yL = 4.78, zL = -0.05, g = 0.085;
  const trazo = (ox, pts) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const ax = ox + pts[k][0], ay = yL + pts[k][1], bx = ox + pts[k + 1][0], by = yL + pts[k + 1][1];
      const dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / L * 0.025, uy = dy / L * 0.025, nx = -dy / L * g, ny = dx / L * g;
      const p = [ax - ux + nx, ay - uy + ny], q = [bx + ux + nx, by + uy + ny];
      const r = [bx + ux - nx, by + uy - ny], s = [ax - ux - nx, ay - uy - ny];
      cuad([p[0], p[1], zL], [q[0], q[1], zL], [r[0], r[1], zL], [s[0], s[1], zL], 'liso', ORO);
      cuad([p[0], p[1], zL], [q[0], q[1], zL], [q[0], q[1], 0.14], [p[0], p[1], 0.14], 'liso', CANTO);
      cuad([s[0], s[1], zL], [r[0], r[1], zL], [r[0], r[1], 0.14], [s[0], s[1], 0.14], 'liso', CANTO);
    }
  };
  const arco = (cx, cy, rx, ry, d0, d1, n) => {
    const out = [];
    for (let k = 0; k <= n; k++) {
      const t = (d0 + (d1 - d0) * k / n) * Math.PI / 180;
      out.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return out;
  };
  let lx = 5.85;
  trazo(lx, arco(0.44, 0.5, 0.36, 0.42, 45, 315, 12)); lx += 0.86;            // C
  trazo(lx, [[0.1, 0], [0.1, 0.72]]);
  trazo(lx, arco(0.32, 0.42, 0.22, 0.22, 170, 75, 4)); lx += 0.45;            // r
  trazo(lx, arco(0.36, 0.36, 0.27, 0.28, 0, 360, 14)); lx += 0.75;            // o
  trazo(lx, [[0.07, 0.7], [0.27, 0.06], [0.47, 0.66], [0.67, 0.06], [0.87, 0.7]]); lx += 0.97; // w
  trazo(lx, [[0.1, 0], [0.1, 0.72]]);
  trazo(lx, arco(0.33, 0.4, 0.23, 0.24, 180, 0, 7).concat([[0.56, 0]])); lx += 0.7; // n
  trazo(lx, [[0.11, 0], [0.11, 1.05]]); lx += 0.25;                           // l
  trazo(lx, [[0.11, 0], [0.11, 0.7]]);
  trazo(lx, [[0.11, 0.86], [0.11, 0.98]]); lx += 0.25;                        // i
  trazo(lx, [[0.16, 0], [0.16, 0.8]].concat(arco(0.34, 0.8, 0.18, 0.18, 150, 75, 3)));
  trazo(lx, [[0.02, 0.6], [0.36, 0.6]]); lx += 0.43;                          // f
  trazo(lx, [[0.1, 0.36], [0.62, 0.36]]);
  trazo(lx, arco(0.36, 0.36, 0.27, 0.28, 0, 315, 12));                        // e

  // ---------- white ground floor ----------
  ventana('frente', 5.75, 6.75, 0.9, 1.6, 0.3, {vidrio: 0x2f3940, marco: 0x3a3c40, grosor: 0.05, nx: 2, ny: 1});
  // dark louvred cabinets
  caja(7.35, 9.35, 0.1, 1.35, 0.24, 0.32, 'metal', OSC);
  rejilla(7.4, 9.3, 0.15, 1.3, 4, 6, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.21, 0.25, 'metal', 0x44474b);
  }, {margenX: 0.03, margenY: 0.035});
  caja(7.45, 8.05, 1.55, 1.85, 0.26, 0.31, 'liso', 0xb3312c);
  caja(7.5, 8.0, 1.6, 1.68, 0.25, 0.27, 'liso', 0xf0f0ee);
  // glazed entrance
  ventana('frente', 10.0, 11.8, 0.05, 2.2, 0.3, {vidrio: 0x3b4a54, marco: 0x3a3c40, grosor: 0.07, nx: 2, ny: 1});
  caja(9.9, 11.9, 0, 0.06, 0.12, 0.32, 'concreto', 0x9b9a95);
  // dark door in the left flank, beside the grey volume
  caja(BX - 0.09, BX - 0.02, 0, 2.1, 0.75, 2.05, 'metal', 0x2d2b30);
  caja(BX - 0.11, BX - 0.03, 0, 2.05, 1.38, 1.42, 'metal', 0x55565a);
  caja(BX - 0.13, BX - 0.03, 2.1, 2.17, 0.7, 2.1, 'liso', 0xcfcfcc);

  // curved lamp on the top left corner
  caja(5.42, 5.48, YT, 8.1, 0.5, 0.56, 'metal', 0x4c4e50);
  caja(5.1, 5.48, 8.05, 8.12, 0.5, 0.56, 'metal', 0x4c4e50);
  caja(4.95, 5.15, 7.98, 8.1, 0.46, 0.6, 'metal', 0x4c4e50);

  // ---------- back facade (inferred) ----------
  ventana('fondo', 0.9, 2.3, 3.4, 4.6, ZB, {vidrio: 0x56718c, marco: 0xd8d8d6, nx: 2, ny: 1});
  ventana('fondo', 3.1, 4.5, 3.4, 4.6, ZB, {vidrio: 0x56718c, marco: 0xd8d8d6, nx: 2, ny: 1});
  ventana('fondo', 1.2, 2.6, 0.9, 2.1, ZB, {vidrio: 0x46555f, marco: 0xd8d8d6, nx: 2, ny: 1});
  rejilla(6.0, 11.8, 3.7, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x56718c, marco: 0x55585d, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.1});
  ventana('fondo', 9.6, 11.3, 0.9, 2.1, ZB, {vidrio: 0x46555f, marco: 0x55585d, nx: 2, ny: 1});
  caja(6.6, 7.6, 0, 2.1, ZB - 0.02, ZB + 0.05, 'metal', 0x4a4c50);
}
