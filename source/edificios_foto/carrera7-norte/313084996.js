export const medidas = { ancho: 11.6, fondo: 11.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, BLANCO2 = 0xd6d4ce, OSCURO = 0x2b2826, VID = 0x35424a;
  const AMAR = 0xf2dc22, ROJO = 0xd3262b, NARAN = 0xf3b32a, GRIS = 0x8d8f8e;
  const X0 = 0.2, XC = 4.3, XB = 4.9, XR = 11.6, ZF = 1.8, ZR = 4.0, ZB = 11.2;

  // ---------- CHICAGO: two-storey white block ----------
  caja(X0, XC, 0, 2.85, 2.1, ZB, 'liso', BLANCO);
  caja(X0, XC, 2.85, 7.3, ZF, ZB, 'liso', BLANCO);
  // ground floor piers, leaving the shopfront recessed
  caja(X0, 0.4, 0, 2.85, ZF, 2.1, 'liso', BLANCO);
  caja(3.4, XC, 0, 2.85, ZF, 2.1, 'liso', BLANCO);
  caja(0.4, 3.4, 0, 0.14, ZF, 2.1, 'liso', 0x9c5a48);
  ventana('frente', 0.42, 2.35, 0.14, 2.83, 2.1, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 2.35, 3.38, 0.14, 2.83, 2.1, {vidrio: VID, marco: OSCURO, nx: 1, ny: 1});
  caja(2.48, 2.52, 0.9, 1.5, 2.0, 2.1, 'metal', 0xb8b8b8);

  // upper display window
  ventana('frente', 0.38, 3.35, 3.8, 5.85, ZF, {vidrio: VID, marco: 0x3a3735, grosor: 0.08, nx: 1, ny: 1});
  // slim pilaster beside the window
  caja(3.98, XC, 3.7, 6.1, ZF - 0.12, ZF, 'liso', BLANCO);

  // main yellow sign
  caja(0.22, 3.85, 2.95, 3.65, ZF - 0.16, ZF, 'metal', OSCURO);
  pano('frente', 0.27, 3.8, 3.0, 3.6, ZF - 0.17, 'liso', AMAR);
  aviso('frente', 0.35, 2.3, 3.05, 3.55, ZF - 0.18, 'CHICAGO', {fondo: AMAR, tinta: ROJO});
  aviso('frente', 2.4, 3.72, 3.1, 3.5, ZF - 0.18, 'Deportes', {fondo: AMAR, tinta: 0x2a2a20});

  // big overhanging blind box
  caja(X0, XB, 6.1, 8.6, 0.7, 4.3, 'liso', BLANCO);
  caja(X0 + 0.04, XB - 0.04, 6.02, 6.1, 0.76, 4.26, 'liso', 0x4a3c36);
  for (let i = 0; i < 3; i++) {
    const lx = 0.9 + i * 1.4;
    caja(lx - 0.11, lx + 0.11, 5.98, 6.02, 1.14, 1.36, 'liso', 0xf6ecd0);
  }
  // thin ledge near the top of the box
  caja(X0, 2.6, 8.12, 8.24, 0.3, 0.7, 'liso', 0xb9bab6);
  // roof finishes
  techo(X0 + 0.15, XB - 0.15, 0.85, 4.15, 8.605 - 0.003, 'concreto', 0xa3a29d);
  techo(X0 + 0.15, XC - 0.15, 4.35, ZB - 0.15, 7.31, 'concreto', 0x9a9994);
  caja(X0, X0 + 0.15, 7.3, 7.55, 4.3, ZB, 'liso', BLANCO2);
  caja(XC - 0.15, XC, 7.3, 7.55, 4.3, ZB, 'liso', BLANCO2);
  caja(X0, XC, 7.3, 7.55, ZB - 0.15, ZB, 'liso', BLANCO2);

  // vertical yellow sign on the right flank
  caja(XC, XC + 0.08, 3.0, 5.7, 1.92, 3.12, 'metal', 0xb9a51c);
  pano('der', 1.95, 3.09, 3.03, 5.67, XC + 0.09, 'liso', AMAR);
  aviso('der', 2.0, 3.04, 4.05, 4.4, XC + 0.1, 'CHICAGO', {fondo: AMAR, tinta: ROJO});
  aviso('der', 2.1, 2.94, 3.75, 3.97, XC + 0.1, 'Deportes', {fondo: AMAR, tinta: 0x2a2a20});
  // sketch-like emblem
  cuad([XC + 0.1, 4.75, 2.15], [XC + 0.1, 4.8, 2.15], [XC + 0.1, 5.2, 2.85], [XC + 0.1, 5.15, 2.85], 'liso', 0x8a7a1c);
  cuad([XC + 0.1, 5.15, 2.15], [XC + 0.1, 5.2, 2.15], [XC + 0.1, 5.2, 2.85], [XC + 0.1, 5.15, 2.85], 'liso', 0x8a7a1c);
  cuad([XC + 0.1, 4.75, 2.15], [XC + 0.1, 4.8, 2.15], [XC + 0.1, 4.8, 2.85], [XC + 0.1, 4.75, 2.85], 'liso', 0x8a7a1c);

  // ---------- oblique link wall ----------
  const ob = (t0, t1, y0, y1, d, mat, col) => {
    const P = (t, y) => [4.3 + 0.9 * t + 0.664 * d, y, 3.2 + 0.8 * t - 0.747 * d];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  ob(0, 1, 0, 5.75, 0, 'liso', BLANCO);
  ob(0.24, 0.56, 2.75, 4.65, 0.02, 'metal', OSCURO);
  ob(0.28, 0.52, 2.8, 4.6, 0.03, 'vidrio', VID);
  ob(0.14, 0.94, 0.5, 2.5, 0.02, 'liso', NARAN);
  ob(0.2, 0.88, 1.95, 2.35, 0.03, 'liso', ROJO);
  ob(0.2, 0.88, 1.25, 1.75, 0.03, 'liso', 0xf4ead0);
  ob(0.2, 0.88, 0.65, 1.05, 0.03, 'liso', 0x2f4f8c);

  // ---------- LA REBAJA: low wing under a sloping roof ----------
  caja(XC, XR, 0, 3.55, ZR, ZB, 'liso', BLANCO);
  const ry = (x, z) => 5.9 - 0.32 * (x - 4.9) + 0.12 * (z - 3.1);
  const T = 0.3, ZA = 3.1;
  const rp = (x, z, d) => [x, ry(x, z) + d, z];
  // walls rising to the slope
  cuad([XC, 3.5, ZR], [XR, 3.5, ZR], rp(XR, ZR, -0.05), rp(XC, ZR, -0.05), 'liso', BLANCO);
  cuad([XR, 3.5, ZR], [XR, 3.5, ZB], rp(XR, ZB, -0.05), rp(XR, ZR, -0.05), 'liso', BLANCO2);
  cuad([XC, 3.5, ZB], [XR, 3.5, ZB], rp(XR, ZB, -0.05), rp(XC, ZB, -0.05), 'liso', BLANCO2);
  // roof sheet, soffit, white fascias
  cuad(rp(XC, ZA, 0), rp(XR, ZA, 0), rp(XR, ZB, 0), rp(XC, ZB, 0), 'metal', 0xa8a69f);
  cuad(rp(XC, ZA, -T), rp(XR, ZA, -T), rp(XR, ZR, -T), rp(XC, ZR, -T), 'liso', BLANCO2);
  cuad(rp(XC, ZA, -T), rp(XR, ZA, -T), rp(XR, ZA, 0), rp(XC, ZA, 0), 'liso', 0xeceae5);
  cuad(rp(XR, ZA, -T), rp(XR, ZR, -T), rp(XR, ZR, 0), rp(XR, ZA, 0), 'liso', 0xeceae5);
  cuad(rp(XC, ZA, -T), rp(XC, ZR, -T), rp(XC, ZR, 0), rp(XC, ZA, 0), 'liso', 0xeceae5);
  // corrugation: little ridges running down the slope
  for (let i = 0; i < 38; i++) {
    const z = 3.3 + i * 0.205;
    cuad(rp(XC, z, 0), rp(XR, z, 0), rp(XR, z + 0.05, 0.05), rp(XC, z + 0.05, 0.05), 'metal', 0x85837d);
    cuad(rp(XC, z + 0.05, 0.05), rp(XR, z + 0.05, 0.05), rp(XR, z + 0.1, 0), rp(XC, z + 0.1, 0), 'metal', 0xc2c0b8);
  }

  // high window under the slope
  const gz = ZR - 0.03;
  cuad([5.25, 3.5, gz], [6.95, 3.5, gz], [6.95, ry(6.95, gz) - T, gz], [5.25, ry(5.25, gz) - T, gz], 'vidrio', 0x46545a);
  caja(5.2, 5.28, 3.5, ry(5.28, ZR) - T, ZR - 0.08, ZR, 'metal', 0x55585a);
  caja(6.9, 7.0, 3.5, ry(7.0, ZR) - T, ZR - 0.08, ZR, 'liso', BLANCO);

  // sign band with diagonal stripes
  caja(5.22, 7.08, 2.6, 3.5, ZR - 0.14, ZR, 'liso', NARAN);
  caja(7.12, 11.55, 2.6, 3.5, ZR - 0.2, ZR, 'liso', NARAN);
  const rayas = (a, b, z, n) => {
    const s = 0.36, w = (b - a - s) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * w + w * 0.25;
      cuad([x + s, 2.6, z], [x + s + w * 0.5, 2.6, z], [x + w * 0.5, 3.5, z], [x, 3.5, z], 'liso', ROJO);
    }
  };
  rayas(5.22, 7.08, ZR - 0.15, 4);
  rayas(7.12, 11.55, ZR - 0.21, 10);
  aviso('frente', 5.42, 6.92, 2.82, 3.28, ZR - 0.16, 'la rebaja plus', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 8.3, 10.6, 2.7, 3.4, ZR - 0.22, 'la rebaja plus', {fondo: ROJO, tinta: 0xffffff});
  // round "24" badge
  const disco = (cx, cy, r, z, col) => {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
      const xa = r * Math.cos(a), ya = r * Math.sin(a), xb = r * Math.cos(b), yb = r * Math.sin(b);
      cuad([cx + xb, cy - yb, z], [cx + xa, cy - ya, z], [cx + xa, cy + ya, z], [cx + xb, cy + yb, z], 'liso', col);
    }
  };
  disco(7.78, 3.05, 0.41, ZR - 0.22, 0xffffff);
  disco(7.78, 3.05, 0.35, ZR - 0.23, ROJO);
  aviso('frente', 7.55, 8.01, 2.9, 3.2, ZR - 0.24, '24', {fondo: ROJO, tinta: 0xffffff});

  // grey side entrance
  ventana('frente', 5.4, 6.7, 2.12, 2.52, ZR, {vidrio: VID, marco: GRIS, nx: 3, ny: 1});
  caja(5.4, 6.7, 0.05, 2.12, ZR - 0.05, ZR, 'metal', 0xbfc1c0);
  for (let i = 0; i <= 4; i++) {
    const x = 5.4 + i * 0.315;
    caja(x, x + 0.04, 0.05, 2.12, ZR - 0.09, ZR - 0.05, 'metal', GRIS);
  }
  // pharmacy entrance with promotional panel
  ventana('frente', 7.3, 8.15, 0.05, 2.4, ZR, {vidrio: 0x2c353a, marco: 0x4a4c4d, nx: 1, ny: 1});
  caja(8.15, 9.05, 0.05, 2.4, ZR - 0.06, ZR, 'metal', 0xd9d9d6);
  const pc = [0xe2473c, 0xf0a04a, 0xd95a86, 0xf0c04a, 0x7a6fb0, 0xe2673c];
  for (let i = 0; i < 6; i++) {
    pano('frente', 8.21, 8.99, 0.2 + i * 0.27, 0.43 + i * 0.27, ZR - 0.07, 'liso', pc[i]);
  }
  aviso('frente', 8.21, 8.99, 1.85, 2.32, ZR - 0.07, '30%', {fondo: ROJO, tinta: 0xffffff});
  // white pilasters
  caja(6.85, 7.15, 0, 2.6, ZR - 0.1, ZR, 'liso', BLANCO);
  caja(9.12, 9.38, 0, 2.6, ZR - 0.1, ZR, 'liso', BLANCO);
  // small shop with red awning
  ventana('frente', 9.5, 10.75, 0.7, 2.2, ZR, {vidrio: VID, marco: 0xd8d8d4, nx: 2, ny: 2});
  caja(9.5, 10.75, 0.05, 0.7, ZR - 0.08, ZR, 'liso', 0xc9d2d4);
  ventana('frente', 10.85, 11.45, 0.05, 2.2, ZR, {vidrio: 0x2c353a, marco: 0xb8b8b4, nx: 1, ny: 1});
  cuad([9.4, 2.24, 3.05], [11.55, 2.24, 3.05], [11.55, 2.56, ZR], [9.4, 2.56, ZR], 'liso', 0xd8322f);
  cuad([9.4, 2.08, 3.05], [11.55, 2.08, 3.05], [11.55, 2.24, 3.05], [9.4, 2.24, 3.05], 'liso', 0xb92426);
  // downlight on the wall above the sign
  caja(8.2, 8.4, 3.75, 3.87, ZR - 0.14, ZR, 'metal', OSCURO);

  // ---------- rear facade (inferred) ----------
  ventana('fondo', 0.9, 2.0, 4.3, 5.5, ZB - 0.06, {vidrio: VID, marco: GRIS, nx: 2, saliente: 0.05});
  ventana('fondo', 2.6, 3.7, 4.3, 5.5, ZB - 0.06, {vidrio: VID, marco: GRIS, nx: 2, saliente: 0.05});
}
