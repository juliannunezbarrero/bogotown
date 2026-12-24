export const medidas = { ancho: 10, fondo: 19.2, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4e2, AZUL = 0x35b3c6, AZUL2 = 0x2ba3b8, AZULCLARO = 0x4cc3d3;
  const NEGRO = 0x3a3a3c, INFILL = 0xe9e8e6, MARCO = 0xeeeeec, VID = 0x3c474d;
  const LATERAL = 0xc9c6c0, TEAL = 0x2a9fae, CREMA = 0xe9dfa8;
  const ZI = 0.8, ZB = 0.36, ZD = 0.85, ZF = 1.5, FIN = 18.7, H = 7.0, R = 6.5;

  // ---------- main massing ----------
  caja(0, 10, 0, R, ZF, FIN, 'concreto', LATERAL);
  caja(0, 10, 2.75, R, 1.0, ZF, 'concreto', LATERAL);
  techo(0.2, 9.8, 1.06, FIN - 0.2, R + 0.02, 'concreto', 0x8d8b87);

  // left wing
  caja(0, 2, 0, 2.8, ZI, ZF, 'liso', AZUL);
  caja(0, 2, 2.8, H, ZI, 1.05, 'ladrillo', BLANCO);
  // projecting bay
  caja(2, 5.7, 2.75, H, ZB, 1.05, 'ladrillo', BLANCO);
  caja(2, 2.5, 0, 2.8, ZB, ZF, 'liso', AZUL);
  caja(4.6, 5.7, 0, 2.8, ZB, ZF, 'liso', AZUL);
  // right wing
  caja(5.7, 9.7, 0, 2.8, ZD, ZF, 'liso', AZUL);
  caja(9.7, 10, 0, 2.8, ZD, ZF, 'ladrillo', BLANCO);
  caja(5.7, 10, 2.8, H, ZD, 1.1, 'ladrillo', BLANCO);

  // side and rear parapets
  caja(0, 0.2, R, H, 1.05, FIN, 'concreto', LATERAL);
  caja(9.8, 10, R, H, 1.1, FIN, 'concreto', LATERAL);
  caja(0.2, 9.8, R, H, FIN - 0.2, FIN, 'concreto', LATERAL);

  // thin dark copings
  caja(0, 1.97, H, H + 0.05, ZI - 0.04, 1.08, 'metal', NEGRO);
  caja(1.96, 5.74, H, H + 0.05, ZB - 0.04, 1.08, 'metal', NEGRO);
  caja(5.74, 10, H, H + 0.05, ZD - 0.04, 1.13, 'metal', NEGRO);
  caja(0, 0.22, H, H + 0.04, 1.08, FIN, 'metal', 0x6a6966);
  caja(9.78, 10, H, H + 0.04, 1.13, FIN, 'metal', 0x6a6966);
  caja(0.22, 9.78, H, H + 0.04, FIN - 0.22, FIN, 'metal', 0x6a6966);

  // ---------- turquoise cornice ----------
  function cornisa(x0, x1, z) {
    caja(x0, x1, 2.72, 3.16, z - 0.07, z + 0.1, 'liso', AZUL);
    caja(x0, x1, 3.16, 3.25, z - 0.13, z + 0.1, 'liso', AZULCLARO);
    caja(x0, x1, 2.72, 2.79, z - 0.1, z + 0.1, 'liso', AZUL2);
  }
  cornisa(0, 1.95, ZI);
  cornisa(5.75, 9.74, ZD);
  caja(1.93, 5.77, 2.72, 3.16, ZB - 0.07, 1.0, 'liso', AZUL);
  caja(1.88, 5.82, 3.16, 3.25, ZB - 0.13, 1.0, 'liso', AZULCLARO);
  caja(1.91, 5.79, 2.72, 2.79, ZB - 0.1, 1.0, 'liso', AZUL2);

  // ---------- upper arched windows ----------
  function arco(a0, a1, y0, ys, p) {
    ventana('frente', a0, a1, y0, ys, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 4 });
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, n = 16, r1 = r + 0.03, r2 = r + 0.17;
    const pt = (t, rad, z) => [c - Math.cos(t) * rad, ys + Math.sin(t) * rad, z];
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n, g = 0.018;
      cuad([c, ys, p - 0.03], pt(t0, r, p - 0.03), pt((t0 + t1) / 2, r, p - 0.03), pt(t1, r, p - 0.03), 'liso', INFILL);
      cuad(pt(t0, r, p - 0.015), pt(t0, r2 + 0.015, p - 0.015), pt(t1, r2 + 0.015, p - 0.015), pt(t1, r, p - 0.015), 'liso', 0x77767a);
      cuad(pt(t0 + g, r1, p - 0.035), pt(t0 + g, r2, p - 0.035), pt(t1 - g, r2, p - 0.035), pt(t1 - g, r1, p - 0.035), 'liso', i % 2 ? 0xe4e2e0 : 0xd9d7d5);
    }
  }
  arco(0.45, 1.7, 3.28, 5.3, ZI);
  arco(5.95, 7.17, 3.28, 5.3, ZD);
  arco(7.7, 8.95, 3.28, 5.3, ZD);

  // ---------- ground floor ----------
  function moldura(a0, a1, y0, y1, p) {
    const w = 0.035, s = 0.025;
    caja(a0, a1, y0, y0 + w, p - s, p, 'liso', AZULCLARO);
    caja(a0, a1, y1 - w, y1, p - s, p, 'liso', AZULCLARO);
    caja(a0, a0 + w, y0, y1, p - s, p, 'liso', AZULCLARO);
    caja(a1 - w, a1, y0, y1, p - s, p, 'liso', AZULCLARO);
  }
  // left wing: small-paned windows
  ventana('frente', 0.08, 0.91, 0.9, 2.55, ZI, { vidrio: 0x35606a, marco: AZULCLARO, grosor: 0.06, nx: 2, ny: 4 });
  ventana('frente', 0.95, 1.78, 0.9, 2.55, ZI, { vidrio: 0x35606a, marco: AZULCLARO, grosor: 0.06, nx: 2, ny: 4 });
  caja(0, 1.86, 0.8, 0.88, ZI - 0.08, ZI, 'liso', AZULCLARO);
  moldura(0.1, 1.78, 0.22, 0.7, ZI);
  caja(0, 2, 0, 0.12, ZI - 0.04, ZI, 'liso', AZUL2);

  // recessed entrance
  pano('frente', 2.5, 4.6, 0, 2.75, ZF - 0.01, 'liso', AZUL);
  cuad([2.5, 2.715, ZB], [4.6, 2.715, ZB], [4.6, 2.715, ZF], [2.5, 2.715, ZF], 'liso', AZUL2);
  caja(2.5, 4.6, 0, 0.12, ZB + 0.02, ZF, 'concreto', 0xa9b4ba);
  for (let k = 0; k < 2; k++) {
    const a = 2.68 + k * 0.88;
    caja(a, a + 0.86, 0.12, 2.58, ZF - 0.07, ZF, 'liso', AZULCLARO);
    ventana('frente', a + 0.09, a + 0.77, 0.32, 2.48, ZF - 0.07, { vidrio: 0x3b545c, marco: AZUL, grosor: 0.04, saliente: 0.03, nx: 2, ny: 4 });
  }
  caja(3.45, 3.48, 1.05, 1.45, ZF - 0.13, ZF - 0.07, 'metal', 0xc8d0d2);
  caja(3.62, 3.65, 1.05, 1.45, ZF - 0.13, ZF - 0.07, 'metal', 0xc8d0d2);
  pano('frente', 3.76, 4.08, 1.5, 1.78, ZF - 0.12, 'liso', 0xe8eeee);

  // bay pier panels and plinths
  moldura(2.08, 2.42, 0.75, 2.6, ZB);
  moldura(2.08, 2.42, 0.18, 0.62, ZB);
  moldura(4.7, 5.6, 0.75, 2.6, ZB);
  moldura(4.7, 5.6, 0.18, 0.62, ZB);
  caja(2, 2.5, 0, 0.12, ZB - 0.04, ZB, 'liso', AZUL2);
  caja(4.6, 5.7, 0, 0.12, ZB - 0.04, ZB, 'liso', AZUL2);

  // right shop window: white panel, vertical slats, dark glass
  ventana('frente', 5.88, 9.05, 0.5, 2.66, ZD, { vidrio: 0x2b3236, marco: AZULCLARO, grosor: 0.07, saliente: 0.08 });
  caja(5.95, 6.88, 0.57, 2.59, ZD - 0.045, ZD, 'liso', 0xe3e5e2);
  for (let i = 0; i < 8; i++) {
    const x = 6.95 + i * 0.115;
    caja(x, x + 0.06, 0.57, 2.59, ZD - 0.045, ZD, 'liso', 0xe9ebea);
  }
  // round sticker, top right of the glass
  for (let i = 0; i < 6; i++) {
    const q = t => [8.8 + Math.cos(t) * 0.14, 2.42 + Math.sin(t) * 0.14, ZD - 0.05];
    const t = Math.PI * i / 3;
    cuad([8.8, 2.42, ZD - 0.05], q(t), q(t + Math.PI / 6), q(t + Math.PI / 3), 'liso', 0xdfe8f2);
  }
  caja(5.8, 9.12, 0.42, 0.5, ZD - 0.1, ZD, 'liso', AZULCLARO);
  moldura(9.2, 9.62, 0.55, 2.6, ZD);
  caja(5.7, 9.7, 0, 0.12, ZD - 0.04, ZD, 'liso', AZUL2);

  // ---------- "Waggo" raised lettering ----------
  function trazo(x0, y0, x1, y1, w, color, s) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2, f = ZB - s, b = ZB;
    const P = [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]];
    cuad([P[0][0], P[0][1], f], [P[1][0], P[1][1], f], [P[2][0], P[2][1], f], [P[3][0], P[3][1], f], 'liso', color);
    for (let i = 0; i < 4; i++) {
      const u = P[i], v = P[(i + 1) % 4];
      cuad([u[0], u[1], f], [v[0], v[1], f], [v[0], v[1], b], [u[0], u[1], b], 'liso', color === TEAL ? 0x1f8492 : color);
    }
  }
  const linea = (pts, w, c, s) => {
    for (let i = 0; i + 1 < pts.length; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, c, s);
  };
  function anillo(cx, cy, rx, ry) {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = 2 * Math.PI * i / 10;
      pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    linea(pts, 0.1, TEAL, 0.09);
  }
  const B = 4.5;
  linea([[2.5, B + 0.64], [2.62, B + 0.62], [2.72, B + 0.04], [2.93, B + 0.5], [3.02, B + 0.04], [3.24, B + 0.62], [3.36, B + 0.68]], 0.12, TEAL, 0.09);
  anillo(3.4, B + 0.19, 0.13, 0.16);
  linea([[3.55, B + 0.38], [3.55, B]], 0.1, TEAL, 0.09);
  for (let k = 0; k < 2; k++) {
    const c = 3.78 + k * 0.39;
    anillo(c, B + 0.19, 0.13, 0.16);
    linea([[c + 0.15, B + 0.38], [c + 0.15, B - 0.12], [c + 0.05, B - 0.21], [c - 0.13, B - 0.17]], 0.1, TEAL, 0.09);
  }
  anillo(4.59, B + 0.19, 0.15, 0.17);

  // cream dog running on top of the letters
  linea([[4.1, 5.09], [4.42, 5.13]], 0.15, CREMA, 0.07);
  linea([[4.4, 5.13], [4.5, 5.27]], 0.1, CREMA, 0.07);
  linea([[4.46, 5.27], [4.63, 5.24]], 0.1, CREMA, 0.07);
  linea([[4.11, 5.1], [3.98, 5.21]], 0.045, CREMA, 0.07);
  linea([[4.13, 5.06], [4.02, 4.93]], 0.055, CREMA, 0.07);
  linea([[4.2, 5.05], [4.17, 4.91]], 0.055, CREMA, 0.07);
  linea([[4.39, 5.09], [4.53, 5.0]], 0.055, CREMA, 0.07);
  linea([[4.36, 5.07], [4.42, 4.93]], 0.055, CREMA, 0.07);

  aviso('frente', 3.0, 4.7, 4.05, 4.2, ZB - 0.02, 'loving your dog', { fondo: BLANCO, tinta: TEAL });

  // ---------- floodlight at the right corner ----------
  caja(9.66, 9.71, H + 0.03, H + 0.13, 0.92, 0.97, 'metal', NEGRO);
  caja(9.54, 9.83, H + 0.12, H + 0.3, 0.88, 1.0, 'metal', 0x2e2f31);

  // ---------- rear facade ----------
  rejilla(0.6, 9.4, 3.5, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, FIN, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  }, { margenX: 0.4, margenY: 0.2 });
  ventana('fondo', 1.0, 3.4, 0.9, 2.4, FIN, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 6.4, 8.8, 0.9, 2.4, FIN, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(4.4, 5.4, 0, 2.2, FIN, FIN + 0.05, 'metal', 0x7d8486);

  // ---------- roof skylights ----------
  for (let i = 0; i < 2; i++) {
    const z = 6 + i * 6;
    caja(4, 6, R, R + 0.25, z, z + 1.8, 'concreto', 0xb5b2ac);
    techo(4.1, 5.9, z + 0.1, z + 1.7, R + 0.27, 'vidrio', 0x6f8790);
  }
}
