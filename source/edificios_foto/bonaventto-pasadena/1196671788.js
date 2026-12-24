export const medidas = { ancho: 12, fondo: 28.2, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12;
  const MURO = 0xdccf9f, MURO2 = 0xcfc193, TEJA = 0xa9785a, TEJA2 = 0x8d5f47;
  const MADERA = 0x6b4129, MADERA2 = 0x4d2f20, MARCO = 0x3b261b, VID = 0x2b3338;
  const PISO = 0xa4553f;
  const ZB = 13;      // back of the two-storey volume
  const ZG = 0.5;     // ground floor set back under the upper floor

  // ---------- Ground floor ----------
  caja(0, W, 0, 2.75, 2, ZB, 'concreto', MURO);
  caja(0, 4.4, 0, 2.75, ZG, 2, 'concreto', MURO);
  caja(5.8, W, 0, 2.75, ZG, 2, 'concreto', MURO);
  // entrance recess: steps and wooden door
  caja(4.4, 5.8, 0, 0.16, 0.2, 2, 'ladrillo', PISO);
  caja(4.4, 5.8, 0.16, 0.32, 0.6, 2, 'ladrillo', PISO);
  caja(4.55, 5.65, 0.32, 2.5, 1.92, 2, 'liso', MADERA2);
  caja(4.63, 5.32, 0.36, 2.42, 1.88, 1.92, 'liso', MADERA);
  for (let i = 0; i < 3; i++) {
    caja(4.72, 5.23, 0.5 + i * 0.63, 1.0 + i * 0.63, 1.85, 1.88, 'liso', MADERA2);
  }
  ventana('frente', 5.36, 5.62, 0.4, 2.42, 1.92, {vidrio: VID, marco: MARCO, grosor: 0.04, ny: 4});

  // ---------- Upper floor, with the balcony recess ----------
  caja(0, W, 2.75, 5.7, 1.2, ZB, 'concreto', MURO);
  caja(0, 4.5, 2.75, 5.7, 0, 1.2, 'concreto', MURO);
  caja(7.1, W, 2.75, 5.7, 0, 1.2, 'concreto', MURO);
  caja(4.5, 7.1, 2.75, 3.35, 0, 1.2, 'concreto', MURO);
  caja(4.5, 7.1, 5.25, 5.7, 0, 1.2, 'concreto', MURO);

  // projecting party wall at the left end
  caja(0, 0.28, 0, 5.62, -0.42, ZG, 'concreto', MURO);
  caja(0.28, 0.42, 2.75, 5.62, -0.14, 0, 'concreto', MURO2);

  // ---------- Timber windows: small-paned casements at both ends ----------
  function ventanal(a0, a1, y0, y1, p, centro, h) {
    ventana('frente', a0, a0 + h, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 4});
    ventana('frente', a0 + h, a1 - h, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: centro});
    ventana('frente', a1 - h, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 4});
    caja(a0 - 0.15, a1 + 0.15, y1, y1 + 0.15, p - 0.1, p, 'liso', MADERA2);
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.08, y0, p - 0.12, p, 'liso', MADERA2);
  }
  ventanal(0.85, 3.75, 4.0, 5.15, 0, 1, 0.58);
  ventanal(7.6, 11.45, 4.0, 5.15, 0, 2, 0.6);
  // ground floor
  ventanal(0.9, 3.9, 0.9, 2.4, ZG, 2, 0.58);
  ventanal(7.75, 11.2, 0.75, 2.45, ZG, 3, 0.58);
  ventana('frente', 6.45, 7.05, 1.45, 2.35, ZG, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2, ny: 3});

  // ---------- Balcony ----------
  ventana('frente', 4.65, 6.95, 3.4, 5.15, 1.2, {vidrio: 0x49525a, marco: MARCO, nx: 3});
  caja(4.3, 7.3, 5.22, 5.42, -0.12, 0.1, 'liso', MADERA);
  const b0 = 3.8, b1 = 7.15, bz = -0.6;
  caja(b0, b1, 3.22, 3.34, bz, 0, 'liso', MADERA2);
  caja(b0 + 0.05, b1 - 0.05, 3.34, 3.98, bz + 0.05, bz + 0.12, 'liso', MADERA);
  caja(b0 + 0.05, b0 + 0.12, 3.34, 3.98, bz + 0.12, 0, 'liso', MADERA);
  caja(b1 - 0.12, b1 - 0.05, 3.34, 3.98, bz + 0.12, 0, 'liso', MADERA);
  caja(b0 - 0.05, b1 + 0.05, 3.98, 4.08, bz - 0.06, bz + 0.16, 'liso', MADERA2);
  caja(b0 - 0.05, b0 + 0.16, 3.98, 4.08, bz + 0.16, 0, 'liso', MADERA2);
  caja(b1 - 0.16, b1 + 0.05, 3.98, 4.08, bz + 0.16, 0, 'liso', MADERA2);
  const nb = 17, pb = (b1 - b0 - 0.1) / nb;
  for (let i = 0; i < nb; i++) {
    const x = b0 + 0.05 + i * pb;
    caja(x + 0.03, x + pb - 0.03, 3.4, 3.93, bz + 0.015, bz + 0.05, 'liso', i % 2 ? 0x74482e : 0x7d5034);
  }
  for (let i = 0; i < 5; i++) {
    const x = b0 + 0.2 + i * (b1 - b0 - 0.54) / 4;
    caja(x, x + 0.14, 3.08, 3.22, bz + 0.08, 0, 'liso', MADERA2);
  }
  // pale cloth hung across the balcony opening
  const TELA = 0xb9b8b2;
  cuad([4.5, 5.24, 0.04], [5.3, 5.05, 0.1], [5.1, 4.0, 0.12], [4.5, 3.8, 0.05], 'liso', TELA);
  cuad([5.3, 5.05, 0.1], [6.3, 5.03, 0.1], [6.2, 4.15, 0.14], [5.1, 4.0, 0.12], 'liso', 0xa9a9a4);
  cuad([6.3, 5.03, 0.1], [7.1, 5.24, 0.04], [6.85, 4.35, 0.08], [6.2, 4.15, 0.14], 'liso', TELA);

  // ---------- Gabled clay tile roof ----------
  const zE = -0.6, zR = 6, zF = 13.4, yE = 5.74, yR = 7.08;
  caja(0, W, 5.6, 5.7, zE + 0.06, 0, 'liso', 0xc9bb8e);
  caja(0, W, 5.6, 5.7, ZB, zF - 0.06, 'liso', 0xc9bb8e);
  inclinado(0, W, yE, zE, yR, zR, 'liso', TEJA2);
  inclinado(0, W, yR, zR, yE, zF, 'liso', TEJA2);
  pano('frente', 0, W, 5.66, yE, zE + 0.04, 'liso', TEJA2);
  pano('fondo', 0, W, 5.66, yE, zF - 0.04, 'liso', TEJA2);
  for (const x of [0, W]) {
    cuad([x, 5.65, zE], [x, 5.65, zR], [x, yR, zR], [x, yE, zE], 'concreto', MURO2);
    cuad([x, 5.65, zR], [x, 5.65, zF], [x, yE, zF], [x, yR, zR], 'concreto', MURO2);
  }
  const nt = 44, pt = W / nt, hT = 0.085;
  const tonos = [0xb08060, 0xa3714f, 0xb98d6e, 0x9c6b50];
  for (let i = 0; i < nt; i++) {
    const c = tonos[(i * 7 + (i % 3)) % 4];
    const xa = i * pt + 0.02, xb = xa + 0.06, xd = (i + 1) * pt - 0.02, xc = xd - 0.06;
    const faldas = [[zE, yE, zR, yR], [zF, yE, zR, yR]];
    for (const [z0, y0, z1, y1] of faldas) {
      cuad([xa, y0, z0], [xb, y0 + hT, z0], [xb, y1 + hT, z1], [xa, y1, z1], 'liso', c);
      cuad([xb, y0 + hT, z0], [xc, y0 + hT, z0], [xc, y1 + hT, z1], [xb, y1 + hT, z1], 'liso', c);
      cuad([xc, y0 + hT, z0], [xd, y0, z0], [xd, y1, z1], [xc, y1 + hT, z1], 'liso', c);
      cuad([xa, y0, z0], [xd, y0, z0], [xc, y0 + hT, z0], [xb, y0 + hT, z0], 'liso', 0x7a513d);
    }
  }
  caja(0, W, yR - 0.05, yR + 0.14, zR - 0.13, zR + 0.13, 'liso', TEJA);

  // chimney
  caja(9.75, 10.2, 6.3, 7.42, 3.8, 4.25, 'concreto', 0xc2a95f);
  caja(9.68, 10.27, 7.42, 7.52, 3.73, 4.32, 'liso', TEJA2);
  caja(9.85, 10.1, 7.52, 7.68, 3.9, 4.15, 'liso', 0x5d4a3a);
  // satellite dish
  caja(10.58, 10.63, 6.4, 7.36, 4.0, 4.05, 'metal', 0x8a8d8f);
  cuad([10.44, 7.16, 3.96], [10.77, 7.16, 3.96], [10.88, 7.32, 3.99], [10.33, 7.32, 3.99], 'metal', 0xc9cbcc);
  cuad([10.33, 7.32, 3.99], [10.88, 7.32, 3.99], [10.88, 7.48, 4.04], [10.33, 7.48, 4.04], 'metal', 0xc9cbcc);
  cuad([10.33, 7.48, 4.04], [10.88, 7.48, 4.04], [10.77, 7.64, 4.08], [10.44, 7.64, 4.08], 'metal', 0xc9cbcc);

  // ---------- Back (inferred) ----------
  rejilla(0.6, 11.4, 3.75, 5.15, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, ZB, ZB + 0.1, 'liso', MADERA2);
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 7.8, 11.2, 0.1, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 4});
  // single-storey rear wing
  caja(0, 7, 0, 2.8, ZB, 19.5, 'concreto', MURO2);
  caja(0, 7.12, 2.8, 2.95, ZB, 19.62, 'concreto', 0x9b8d78);
  ventana('fondo', 0.9, 3.3, 0.95, 2.3, 19.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.4, 6.2, 0.1, 2.3, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 14.2, 16.0, 0.95, 2.3, 7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 16.9, 18.7, 0.95, 2.3, 7, {vidrio: VID, marco: MARCO, nx: 2});
  // rear patio and boundary walls
  caja(0, W, 0, 0.06, ZB, 28.2, 'ladrillo', PISO);
  caja(0, 0.15, 0, 2.5, 19.5, 28.2, 'ladrillo', 0x9a6047);
  caja(W - 0.15, W, 0, 2.5, ZB, 28.2, 'ladrillo', 0x9a6047);
  caja(0.15, W - 0.15, 0, 2.5, 28.05, 28.2, 'ladrillo', 0x9a6047);
}
