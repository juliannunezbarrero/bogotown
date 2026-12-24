export const medidas = { ancho: 15.5, fondo: 22.3, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96604a, BR2 = 0x7c4c3b, BL = 0xe2dfd7, NEG = 0x1d1e20, VID = 0x56636b;
  const MAR = 0x2c2d2f, GRIS = 0xa3a299, ROJO = 0xd9483b;
  const X = 15.42, ZF = 0.6;

  // Upper-floor footprint (three boxes following the lot)
  function planta(y0, y1, mat, col, ex, zf){
    caja(5.3, X + ex, y0, y1, zf, 8.6, mat, col);
    caja(4.0, X + ex, y0, y1, 8.6, 18.3, mat, col);
    caja(4.0, X - 0.8 + ex, y0, y1, 18.3, 22.3, mat, col);
  }

  // ---------- GROUND FLOOR (recessed under the overhang) ----------
  caja(0, 14.9, 0, 2.8, 0.95, 8.6, 'liso', 0x35322f);
  caja(4, 14.9, 0, 2.8, 8.6, 18.3, 'ladrillo', BR2);
  caja(4, 14.1, 0, 2.8, 18.3, 22.3, 'ladrillo', BR2);
  caja(0, 14.95, 0, 0.16, 0.88, 1.1, 'concreto', 0x6d6b67);

  // White slab above the ground floor
  planta(2.78, 2.98, 'liso', BL, 0.08, 0.48);
  caja(0, 5.3, 2.78, 2.98, 0.48, 8.6, 'liso', BL);

  // Main street shopfronts
  caja(0, 0.3, 0, 2.78, 0.62, 0.95, 'ladrillo', BR2);
  ventana('frente', 0.4, 3.55, 0.2, 2.65, 0.95, {vidrio: 0x46525a, marco: MAR, nx: 2});
  pano('frente', 0.95, 1.95, 0.35, 1.75, 0.87, 'liso', 0xd8d5cf);
  aviso('frente', 1.6, 3.3, 1.8, 2.4, 0.86, 'ANGEL BARAJAS', {fondo: 0x7e2c2b, tinta: 0xffffff});
  ventana('frente', 3.6, 5.85, 0.2, 2.65, 0.95, {vidrio: 0xa4473c, marco: MAR});
  ventana('frente', 5.95, 8.95, 0.2, 2.65, 0.95, {vidrio: 0x30383c, marco: MAR, nx: 2});
  aviso('frente', 6.3, 8.1, 0.85, 1.35, 0.86, 'OLÍMPICOS.', {fondo: 0x26292c, tinta: 0xffffff});
  ventana('frente', 9.0, 9.95, 0.2, 2.65, 0.95, {vidrio: 0x59636a, marco: MAR});
  pano('frente', 9.15, 9.8, 0.5, 1.5, 0.87, 'liso', 0xb8433b);
  caja(10.0, 10.42, 0, 2.78, 0.72, 0.95, 'liso', NEG);

  // Entrance
  ventana('frente', 10.5, 11.5, 0.12, 2.65, 0.95, {vidrio: 0x424d53, marco: 0xb9bbbb});
  ventana('frente', 11.5, 12.95, 0.12, 2.65, 0.95, {vidrio: 0x353e43, marco: 0xb9bbbb, nx: 2});
  caja(12.16, 12.2, 0.9, 1.6, 0.83, 0.92, 'metal', 0xd0d0d0);
  caja(12.26, 12.3, 0.9, 1.6, 0.83, 0.92, 'metal', 0xd0d0d0);
  ventana('frente', 12.95, 13.75, 0.12, 2.65, 0.95, {vidrio: 0x424d53, marco: 0xb9bbbb});
  aviso('frente', 11.75, 12.75, 1.3, 1.65, 0.85, 'keit', {fondo: 0x2a3034, tinta: 0xf0f0f0});
  ventana('frente', 13.8, 14.85, 0.2, 2.65, 0.95, {vidrio: 0x3d474c, marco: MAR});
  aviso('frente', 13.88, 14.78, 1.2, 1.6, 0.86, 'kuepa', {fondo: 0x2b2c2e, tinta: 0xef5143});

  // Side street ground floor
  ventana('der', 1.05, 3.3, 0.2, 2.65, 14.9, {vidrio: 0x3d474c, marco: MAR, nx: 2});
  caja(14.9, 15.05, 0, 2.78, 3.4, 4.0, 'liso', BL);
  ventana('der', 4.1, 7.7, 0.15, 2.6, 14.9, {vidrio: 0x353d41, marco: MAR, nx: 3});
  caja(14.9, 15.2, 0, 2.78, 7.8, 8.4, 'ladrillo', BR);
  for (let i = 0; i < 3; i++){
    const a = 8.55 + i * 3.25;
    caja(14.88, 14.96, 0.03, 2.6, a, a + 2.9, 'metal', 0x2b2826);
    for (let k = 1; k < 8; k++) {
      const zz = a + k * 2.9 / 8;
      caja(14.95, 14.99, 0.05, 2.58, zz - 0.02, zz + 0.02, 'metal', 0x45403c);
    }
    caja(14.9, 15.2, 0, 2.78, a + 2.92, a + 3.22, 'ladrillo', BR);
  }
  caja(14.08, 14.16, 0.03, 2.5, 18.7, 21.7, 'metal', 0x2b2826);

  // ---------- LEFT WING: two storeys with terrace ----------
  caja(0, 5.35, 2.98, 6.05, ZF, 8.6, 'ladrillo', BR);
  caja(0, 5.3, 6.05, 6.85, ZF, 0.82, 'ladrillo', BR);
  caja(0, 0.22, 6.05, 6.85, 0.82, 3.6, 'ladrillo', BR);
  caja(0, 5.3, 6.85, 6.93, 0.56, 0.86, 'ladrillo', BR2);
  techo(0.22, 5.3, 0.82, 3.6, 6.07, 'concreto', 0x8f8a82);
  ventana('frente', 1.45, 2.05, 4.15, 5.65, ZF, {vidrio: VID, marco: MAR, ny: 2});
  // White room behind the terrace
  caja(0, 5.35, 6.05, 8.5, 3.6, 8.6, 'liso', BL);
  techo(0, 5.3, 3.6, 8.6, 8.51, 'concreto', 0x8f8a82);
  ventana('frente', 1.9, 4.9, 6.1, 8.1, 3.6, {vidrio: VID, marco: MAR, nx: 3});
  caja(0, 0.12, 6.85, 8.3, 1.4, 3.62, 'liso', BL);
  // Pergola
  caja(0, 5.32, 8.2, 8.36, 0.95, 1.07, 'liso', 0xd6c7a2);
  caja(0, 5.32, 8.2, 8.36, 3.5, 3.62, 'liso', 0xd6c7a2);
  for (let i = 0; i < 11; i++){
    const a = 0.02 + i * 0.52;
    caja(a, a + 0.08, 8.34, 8.48, 0.8, 3.65, 'liso', 0xd6c7a2);
  }

  // ---------- MAIN VOLUME: brick bands ----------
  planta(2.98, 4.3, 'ladrillo', BR, 0, ZF);
  planta(5.98, 7.2, 'ladrillo', BR, 0, ZF);
  planta(8.7, 9.75, 'ladrillo', BR, 0, ZF);
  planta(11.1, 11.8, 'ladrillo', BR, 0, ZF);

  // White slabs/lintels, projecting
  const losas = [[5.8, 5.98], [8.52, 8.7], [10.92, 11.1]];
  for (const [a, b] of losas){
    planta(a, b, 'liso', BL, 0.06, ZF + 0.01);
    caja(6.15, 15.48, a, b, 0.38, 0.7, 'liso', BL);
  }

  // Brick sill courses
  for (const y of [4.3, 7.2, 9.75]){
    caja(6.4, 15.46, y - 0.08, y + 0.02, 0.55, 0.98, 'ladrillo', BR2);
    caja(15.2, 15.46, y - 0.08, y + 0.02, 0.98, 18.3, 'ladrillo', BR2);
  }

  // Recessed wall at window levels
  caja(5.3, 15.3, 4.3, 5.8, 0.95, 8.6, 'ladrillo', BR);
  caja(4, 15.3, 4.3, 5.8, 8.6, 18.3, 'ladrillo', BR);
  caja(4, 14.55, 4.3, 5.8, 18.3, 22.25, 'ladrillo', BR);
  for (const [a, b] of [[7.2, 8.52], [9.75, 10.92]]){
    caja(5.3, 15.3, a, b, 0.95, 8.6, 'ladrillo', BR);
    caja(4, 15.3, a, b, 8.6, 11.5, 'ladrillo', BR);
    caja(4, 14.1, a, b, 11.5, 18.3, 'liso', 0xcfcac0);
    caja(4, 13.4, a, b, 18.3, 22.25, 'ladrillo', BR);
  }

  // Front windows
  const filas = [
    [4.32, 5.8, [6.4, 8.35, 10.4, 13.35, 15.05]],
    [7.22, 8.52, [6.4, 8.35, 10.5, 12.55, 12.9, 15.05]],
    [9.77, 10.92, [6.4, 8.3, 10.5, 12.8, 15.05]]
  ];
  for (const [y0, y1, xs] of filas){
    caja(5.3, 6.4, y0 - 0.02, y1, ZF, 0.95, 'ladrillo', BR);
    caja(15.08, 15.38, y0 - 0.02, y1, 0.68, 1.3, 'ladrillo', BR);
    for (let i = 0; i < xs.length - 1; i++){
      ventana('frente', xs[i], xs[i + 1], y0, y1, 0.95, {vidrio: VID, marco: MAR, grosor: 0.06});
    }
  }
  // Light blinds and the pale mullion
  pano('frente', 10.6, 12.7, 10.35, 10.84, 0.88, 'liso', 0xc9cccb);
  caja(13.27, 13.43, 4.32, 5.8, 0.82, 0.96, 'liso', BL);
  // Small top-left window with its lower white lintel
  ventana('frente', 5.4, 6.2, 9.3, 10.25, ZF, {vidrio: 0x3b454b, marco: MAR, nx: 2});
  caja(5.3, 6.3, 10.27, 10.42, 0.42, 0.65, 'liso', BL);

  // Side street windows
  ventana('der', 3.6, 5.6, 4.35, 5.78, 15.3, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 8.6, 16.8, 4.35, 5.78, 15.3, {vidrio: VID, marco: MAR, nx: 5});
  ventana('der', 19.6, 20.7, 4.4, 5.75, 14.55, {vidrio: VID, marco: MAR, nx: 2});
  for (const [a, b] of [[7.24, 8.5], [9.79, 10.9]]){
    ventana('der', 3.6, 5.6, a, b, 15.3, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 7.6, 10.4, a, b, 15.3, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 11.8, 16.9, a, b, 14.1, {vidrio: VID, marco: MAR, nx: 4});
    ventana('der', 18.9, 21.6, a, b, 13.4, {vidrio: VID, marco: MAR, nx: 2});
  }

  // Rear windows (inferred)
  for (const [a, b] of [[4.4, 5.7], [7.3, 8.45], [9.85, 10.85]]){
    rejilla(4.6, 13.2, a, b, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, 22.25, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.04});
    }, {margenX: 0.35, margenY: 0});
  }
  caja(6, 7.1, 0, 2.2, 22.2, 22.28, 'metal', 0x4a4643);

  // ---------- ROOF ----------
  const yp = 11.8, yt = 12.2;
  caja(5.3, X, yp, yt, ZF, 0.82, 'ladrillo', BR);
  caja(X - 0.22, X, yp, yt, 0.82, 18.3, 'ladrillo', BR);
  caja(14.4, X, yp, yt, 18.08, 18.3, 'ladrillo', BR);
  caja(14.4, 14.62, yp, yt, 18.3, 22.3, 'ladrillo', BR);
  caja(4, 14.62, yp, yt, 22.08, 22.3, 'ladrillo', BR);
  caja(4, 4.22, yp, yt, 8.6, 22.08, 'ladrillo', BR);
  caja(4, 5.52, yp, yt, 8.6, 8.82, 'ladrillo', BR);
  caja(5.3, 5.52, yp, yt, 0.82, 8.6, 'ladrillo', BR);
  caja(5.28, 15.46, yt, yt + 0.07, 0.55, 0.86, 'ladrillo', BR2);
  caja(X - 0.26, 15.46, yt, yt + 0.07, 0.86, 18.3, 'ladrillo', BR2);
  techo(5.5, 15.2, 0.82, 8.7, 11.82, 'concreto', 0x85827b);
  techo(4.2, 15.2, 8.7, 18.1, 11.82, 'concreto', 0x85827b);
  techo(4.2, 14.4, 18.1, 22.1, 11.82, 'concreto', 0x85827b);

  // Grey set-back rooftop volume and plant room
  caja(8.9, 14.2, 11.8, 15.0, 4, 11, 'concreto', GRIS);
  caja(8.82, 14.28, 15.0, 15.12, 3.92, 11.08, 'concreto', 0xb4b2a9);
  caja(9.1, 9.45, 15.12, 15.3, 4.2, 4.55, 'concreto', GRIS);
  caja(7.5, 13.6, 11.8, 13.9, 11, 15.2, 'liso', 0x55534f);
  caja(7.4, 13.7, 13.9, 14.02, 10.98, 15.3, 'metal', 0x454440);
  ventana('der', 5.2, 8.2, 12.6, 14.2, 14.2, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.04});

  // Large kuepa sign on the brick parapet
  aviso('frente', 11.0, 14.6, 11.2, 12.15, 0.57, 'kuepa', {fondo: BR, tinta: ROJO});
}
