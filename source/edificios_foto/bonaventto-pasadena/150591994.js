export const medidas = { ancho: 9.2, fondo: 23.6, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeceae4, FASCIA = 0xf4f2ed, SOMBRA = 0xd4d1ca;
  const MADERA = 0x5b3626, MADERA2 = 0x704632, VIDRIO = 0x5d625f;
  const TEJA = 0x99604a, TEJA2 = 0x814c3a, ZOCALO = 0xb9b5ac, NEGRO = 0x2b302f;
  const XR = 7.3;   // right end of the projecting volume
  const ZR = 1.7;   // depth of the entrance / balcony recess
  const ZB = 14.1;

  // ---------- Massing ----------
  caja(0, XR, 0, 2.7, 0.5, ZB, 'concreto', BLANCO);
  caja(0, XR, 2.7, 5.5, 0, ZB, 'concreto', BLANCO);
  caja(XR, 9.2, 0, 5.5, ZR, ZB, 'concreto', BLANCO);
  // narrow rear wing
  caja(0, 2.55, 0, 2.9, ZB, 23.4, 'concreto', BLANCO);
  caja(0, 2.58, 2.9, 3.08, ZB, 23.48, 'liso', SOMBRA);

  // plinths
  caja(0, XR, 0, 0.3, 0.45, 0.5, 'concreto', ZOCALO);
  caja(XR, 9.2, 0, 0.12, 0.6, ZR, 'concreto', ZOCALO);

  // ---------- White roof slab and fascia ----------
  caja(0, 7.45, 5.5, 5.76, -0.4, ZB, 'liso', FASCIA);
  caja(7.45, 9.2, 5.5, 5.76, 1.25, ZB, 'liso', FASCIA);
  caja(0, 7.38, 5.42, 5.5, -0.2, 0, 'liso', SOMBRA);
  caja(XR, 9.2, 5.42, 5.5, 1.45, ZR, 'liso', SOMBRA);

  // ---------- Low pitched clay tile roof ----------
  const zF = -0.3, zA = 6.9, zC = 7.2, zE = 14.0, yE = 5.82, yT = 6.75;
  const yEn = z => yE + (yT - yE) * (z - zF) / (zA - zF);
  const zF2 = 1.35;
  inclinado(0, 7.45, yE, zF, yT, zA, 'ladrillo', TEJA);
  inclinado(7.45, 9.2, yEn(zF2), zF2, yT, zA, 'ladrillo', TEJA);
  techo(0, 9.2, zA, zC, yT, 'liso', TEJA2);
  inclinado(0, 9.2, yT, zC, yE, zE, 'ladrillo', TEJA);
  pano('frente', 0, 7.45, 5.76, yE, zF, 'liso', TEJA2);
  pano('frente', 7.45, 9.2, 5.76, yEn(zF2), zF2, 'liso', FASCIA);
  pano('fondo', 0, 9.2, 5.76, yE, zE, 'liso', TEJA2);
  // gable ends
  cuad([0, 5.76, zF], [0, 5.76, zE], [0, yT, zC], [0, yT, zA], 'concreto', BLANCO);
  cuad([9.2, 5.76, zF2], [9.2, 5.76, zE], [9.2, yT, zC], [9.2, yT, zA], 'concreto', BLANCO);
  cuad([7.45, 5.76, zF], [7.45, 5.76, zF2], [7.45, yEn(zF2), zF2], [7.45, yE, zF], 'concreto', BLANCO);
  // tile courses: raised ribs and rounded ends along the eave
  for (let i = 0; i < 26; i++) {
    const x = 0.06 + i * 0.285;
    caja(x, x + 0.15, 5.76, 5.88, -0.36, -0.2, 'liso', i % 3 ? TEJA : TEJA2);
    inclinado(x, x + 0.15, yE + 0.05, zF, yT + 0.03, zA, 'liso', i % 3 ? TEJA : TEJA2);
  }
  for (let i = 0; i < 6; i++) {
    const x = 7.52 + i * 0.285;
    inclinado(x, x + 0.15, yEn(zF2) + 0.05, zF2, yT + 0.03, zA, 'liso', i % 3 ? TEJA : TEJA2);
  }
  caja(0, 9.2, yT - 0.05, yT + 0.07, zA - 0.02, zC + 0.02, 'liso', TEJA2);

  // ---------- Main facade, upper floor ----------
  ventana('frente', 2.3, 6.5, 3.4, 5.2, 0, {vidrio: VIDRIO, marco: MADERA, grosor: 0.12, saliente: 0.1, nx: 3, ny: 1});
  caja(2.15, 6.65, 3.28, 3.4, -0.16, 0, 'liso', MADERA2);

  // ---------- Main facade, ground floor ----------
  ventana('frente', 1.0, 4.3, 0.75, 2.35, 0.5, {vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 4, ny: 1});
  caja(0.9, 4.4, 0.65, 0.75, 0.38, 0.5, 'liso', FASCIA);
  ventana('frente', 5.2, 6.5, 0.75, 2.35, 0.5, {vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 2, ny: 1});
  caja(5.1, 6.6, 0.65, 0.75, 0.38, 0.5, 'liso', FASCIA);

  // ---------- Recessed entrance and balcony ----------
  caja(7.55, 8.55, 0.12, 2.25, ZR - 0.07, ZR, 'liso', MADERA);
  for (let j = 0; j < 3; j++) {
    caja(7.67, 8.43, 0.28 + j * 0.65, 0.78 + j * 0.65, ZR - 0.1, ZR - 0.07, 'liso', MADERA2);
  }
  caja(8.32, 8.38, 1.02, 1.2, ZR - 0.14, ZR - 0.07, 'metal', 0xb8a878);
  ventana('frente', 8.65, 9.05, 0.3, 2.25, ZR, {vidrio: VIDRIO, marco: MADERA, grosor: 0.06});
  caja(XR, 9.2, 2.52, 2.74, 0.2, ZR, 'liso', FASCIA);
  baranda('frente', 7.34, 9.16, 2.74, 0.26, {alto: 0.9, color: 0xf2f2ee, cada: 0.13});
  baranda('der', 0.28, ZR, 2.74, 9.14, {alto: 0.9, color: 0xf2f2ee, cada: 0.13});
  ventana('frente', 7.6, 8.85, 2.8, 5.05, ZR, {vidrio: VIDRIO, marco: MADERA, grosor: 0.09, nx: 2, ny: 1});

  // downpipe in the corner of the recess
  caja(9.06, 9.16, 0, 5.5, ZR - 0.1, ZR, 'metal', 0x4a4a48);

  // ---------- Back facade ----------
  ventana('fondo', 3.3, 5.5, 3.6, 5.0, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 6.5, 8.5, 3.6, 5.0, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1});
  ventana('fondo', 3.3, 5.7, 0.1, 2.3, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 6.7, 8.5, 1.0, 2.3, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1});
  ventana('fondo', 0.7, 1.9, 3.8, 5.0, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1});
  // rear wing openings facing the patio
  for (let k = 0; k < 3; k++) {
    const z = 15.3 + k * 2.7;
    ventana('der', z, z + 1.4, 0.95, 2.3, 2.55, {vidrio: VIDRIO, marco: MADERA, saliente: 0.03, nx: 2, ny: 1});
  }

  // ---------- Rooftop water tank on its stand ----------
  const cx = 5.4, cz = 9.3, r = 0.62, y0 = 7.05, y1 = 8.0;
  for (const sx of [-0.6, 0.5]) {
    for (const sz of [-0.6, 0.5]) {
      caja(cx + sx, cx + sx + 0.1, 5.76, 6.95, cz + sz, cz + sz + 0.1, 'metal', 0x77736a);
    }
  }
  caja(cx - 0.7, cx + 0.7, 6.93, y0, cz - 0.7, cz + 0.7, 'concreto', 0x9b978d);
  const P = [];
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + i * Math.PI / 4;
    P.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  for (let i = 0; i < 8; i++) {
    const a = P[i], b = P[(i + 1) % 8];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', NEGRO);
  }
  const q = i => [P[i][0], y1, P[i][1]];
  cuad(q(0), q(1), q(2), q(3), 'liso', NEGRO);
  cuad(q(0), q(3), q(4), q(7), 'liso', NEGRO);
  cuad(q(4), q(5), q(6), q(7), 'liso', NEGRO);
  caja(cx - 0.25, cx + 0.25, y1 - 0.02, 8.1, cz - 0.25, cz + 0.25, 'liso', 0x3a403e);
}
