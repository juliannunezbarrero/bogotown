export const medidas = { ancho: 13.9, fondo: 36.1, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e614b, LAD2 = 0x8a5340, LOSA = 0x8d8880, MARCO = 0x2d2927;
  const VID = 0x8c9ca4, CORT = 0xc3c8c6, CONC = 0x9a948a, MET = 0x3a3a3a;
  const T = 16.5, TP = 17.1;   // front tower: roof and parapet
  const W = 12.9, WP = 13.5;   // recessed right wing: roof and parapet
  const sill = k => 2.9 + 2.8 * k;

  // ---------- MASSING ----------
  // Front tower, with its front-right corner cut obliquely
  caja(0, 4.7, 0, T, 0.9, 21, 'ladrillo', LAD);
  caja(4.7, 6.9, 0, T, 4, 21, 'ladrillo', LAD);
  cuad([4.7, 0, 0.9], [6.9, 0, 4], [6.9, TP, 4], [4.7, TP, 0.9], 'ladrillo', LAD);
  cuad([4.7, T, 0.9], [5.8, T, 2.45], [6.9, T, 4], [4.7, T, 4], 'concreto', LOSA);
  // Recessed wing with an angled back
  caja(6.9, 13.9, 0, W, 9.6, 30.8, 'ladrillo', LAD);
  cuad([6.9, 0, 30.8], [9.9, 0, 36.1], [9.9, WP, 36.1], [6.9, WP, 30.8], 'ladrillo', LAD);
  cuad([9.9, 0, 36.1], [13.9, 0, 31.5], [13.9, WP, 31.5], [9.9, WP, 36.1], 'ladrillo', LAD);
  cuad([13.9, 0, 30.8], [13.9, 0, 31.5], [13.9, WP, 31.5], [13.9, WP, 30.8], 'ladrillo', LAD);
  cuad([6.9, W, 30.8], [9.9, W, 36.1], [13.9, W, 31.5], [13.9, W, 30.8], 'concreto', LOSA);

  // ---------- ROOFS AND PARAPETS ----------
  techo(0.2, 6.7, 4, 20.8, T + 0.02, 'concreto', LOSA);
  techo(0.2, 4.7, 1.1, 4, T + 0.02, 'concreto', LOSA);
  caja(0, 4.7, T, TP, 0.9, 1.1, 'ladrillo', LAD);
  caja(0, 0.2, T, TP, 1.1, 21, 'ladrillo', LAD);
  caja(6.7, 6.9, T, TP, 4, 21, 'ladrillo', LAD);
  caja(0.2, 6.7, T, TP, 20.8, 21, 'ladrillo', LAD);
  techo(6.9, 13.7, 9.8, 30.8, W + 0.02, 'concreto', LOSA);
  // stepped parapet of the wing
  caja(6.9, 8.6, W, WP + 0.2, 9.6, 9.8, 'ladrillo', LAD);
  caja(8.6, 11.5, W, WP - 0.1, 9.6, 9.8, 'ladrillo', LAD);
  caja(11.5, 13.9, W, WP + 0.25, 9.6, 9.8, 'ladrillo', LAD);
  caja(13.7, 13.9, W, WP, 9.8, 30.8, 'ladrillo', LAD);
  caja(6.9, 7.1, W, WP, 21, 30.8, 'ladrillo', LAD);
  // stair / lift head and chimneys
  caja(1.8, 4.8, T, 18.4, 11, 15, 'ladrillo', LAD2);
  caja(1.7, 4.9, 18.4, 18.6, 10.9, 15.1, 'concreto', CONC);
  caja(10.2, 11.6, W, 13.8, 10.6, 11.4, 'ladrillo', LAD2);
  for (let i = 0; i < 3; i++) {
    const x = 10.3 + i * 0.43;
    caja(x, x + 0.27, 13.8, 14.65, 10.85, 11.12, 'metal', MET);
    caja(x - 0.05, x + 0.32, 14.65, 14.77, 10.8, 11.17, 'metal', MET);
  }
  caja(12.6, 12.8, W, 14.9, 11, 11.2, 'metal', MET);
  // floodlight at the tower corner
  caja(6.5, 6.8, TP - 0.02, TP + 0.2, 4, 4.3, 'metal', 0x55585a);

  // window on an oblique wall going from (xa,za) to (xb,zb)
  const oblicua = (xa, za, xb, zb, s, t0, t1, y0, y1) => {
    const L = Math.sqrt((xb - xa) * (xb - xa) + (zb - za) * (zb - za));
    const dx = (xb - xa) / L, dz = (zb - za) / L;
    const nx = dz * s, nz = -dx * s;
    const q = (a, b, c, d, o, m, col) => {
      const P = (t, y) => [xa + dx * t + nx * o, y, za + dz * t + nz * o];
      cuad(P(a, c), P(b, c), P(b, d), P(a, d), m, col);
    };
    q(t0, t1, y0, y1, 0.02, 'metal', MARCO);
    q(t0 + 0.07, t1 - 0.07, y0 + 0.07, y1 - 0.07, 0.04, 'vidrio', VID);
  };

  // ---------- FRONT TOWER FACADE ----------
  for (let k = 0; k < 5; k++) {
    const y = sill(k);
    // left projecting glazed bay
    if (k > 0) {
      caja(0.15, 1.95, y - 0.5, y + 1.5, 0.3, 0.9, 'metal', MARCO);
      ventana('frente', 0.2, 1.9, y, y + 1.45, 0.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.04});
      pano('frente', 0.24, 1.86, y - 0.44, y - 0.06, 0.28, 'liso', 0xa7aaa8);
      ventana('izq', 0.36, 0.86, y, y + 1.45, 0.15, {vidrio: VID, marco: MARCO, saliente: 0.03});
      ventana('der', 0.36, 0.86, y, y + 1.45, 1.95, {vidrio: VID, marco: MARCO, saliente: 0.03});
    } else {
      ventana('frente', 0.3, 1.8, y, y + 1.4, 0.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    // plain middle window
    ventana('frente', 2.3, 3.15, y, y + 1.35, 0.9, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
    pano('frente', 2.25, 3.2, y - 0.12, y, 0.88, 'ladrillo', LAD2);
    // corner window projecting past the oblique cut
    caja(3.55, 5.2, y - 0.1, y + 1.5, 0.62, 1.6, 'metal', MARCO);
    ventana('frente', 3.6, 5.15, y - 0.04, y + 1.44, 0.62, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
    ventana('der', 0.68, 1.55, y - 0.04, y + 1.44, 5.2, {vidrio: VID, marco: MARCO, saliente: 0.04});
    // triangular brick soffit running back to the oblique wall
    for (const h of [1.5, 1.66]) {
      cuad([5.2, y + h, 0.62], [5.65, y + h, 1.6], [6.1, y + h, 2.87], [5.2, y + h, 1.6], 'ladrillo', LAD2);
    }
    cuad([5.2, y + 1.5, 0.62], [5.65, y + 1.5, 1.6], [5.65, y + 1.66, 1.6], [5.2, y + 1.66, 0.62], 'ladrillo', LAD2);
    cuad([5.65, y + 1.5, 1.6], [6.1, y + 1.5, 2.87], [6.1, y + 1.66, 2.87], [5.65, y + 1.66, 1.6], 'ladrillo', LAD2);
    caja(3.55, 5.2, y + 1.5, y + 1.66, 0.62, 1.6, 'ladrillo', LAD2);
    // small window on the oblique wall
    oblicua(4.7, 0.9, 6.9, 4, 1, 2.5, 3.05, y + 0.45, y + 1.05);
  }
  // sale sign on the fourth-storey bay
  aviso('frente', 0.65, 1.45, sill(3) + 0.45, sill(3) + 1.3, 0.22, 'SE VENDE', {fondo: 0xe4eadf, tinta: 0x3f8a55});

  // ---------- RECESSED WING FACADE ----------
  for (let k = 0; k < 4; k++) {
    const y = sill(k) - 0.3;
    ventana('frente', 7.4, 8.5, y, y + 1.4, 9.6, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 9.3, 10.9, y, y + 1.4, 9.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 11.8, 13.3, y, y + 1.4, 9.6, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  }
  // entrance, inferred
  ventana('frente', 9.35, 10.85, 0, 2.15, 9.6, {vidrio: 0x56636a, marco: MARCO, nx: 2, ny: 1});
  caja(9.1, 11.1, 2.25, 2.42, 8.98, 9.6, 'concreto', CONC);

  // ---------- SIDES AND BACK ----------
  // left: mostly blank brick, small service windows toward the back
  for (let k = 0; k < 5; k++) {
    const y = sill(k);
    ventana('izq', 9.5, 10.2, y + 0.45, y + 1.1, 0, {vidrio: VID, marco: MARCO, saliente: 0.03});
    ventana('izq', 15.5, 16.2, y + 0.45, y + 1.1, 0, {vidrio: VID, marco: MARCO, saliente: 0.03});
    // back of the tower
    ventana('fondo', 0.8, 2.6, y, y + 1.4, 21, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.1, 5.9, y, y + 1.4, 21, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  for (let k = 0; k < 4; k++) {
    const y = sill(k) - 0.3;
    for (const z of [13, 18, 23, 28]) {
      ventana('der', z, z + 1.1, y + 0.2, y + 1.35, 13.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0});
    }
    for (const z of [23.2, 27.2]) {
      ventana('izq', z, z + 1.6, y, y + 1.4, 6.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    oblicua(6.9, 30.8, 9.9, 36.1, -1, 2.2, 3.8, y, y + 1.4);
    oblicua(9.9, 36.1, 13.9, 31.5, -1, 1.0, 2.5, y, y + 1.4);
    oblicua(9.9, 36.1, 13.9, 31.5, -1, 3.6, 5.1, y, y + 1.4);
  }
}
