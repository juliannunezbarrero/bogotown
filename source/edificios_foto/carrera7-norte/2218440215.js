export const medidas = { ancho: 19.4, fondo: 11.0, alto: 3.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e5, BLANCO2 = 0xdcdcd7, ZOCALO = 0x8f8d86;
  const TEJA = 0x85888a, TEJA2 = 0x6d7072, BORDE = 0x4b4a48;
  const VID = 0x2c343a, MARCO = 0xf2f2ee, OSCURO = 0x3a3632;
  const ZC = 5.5, YC = 3.5, ZF = 10.94, YB = 2.5;

  // Volume with an asymmetric roof: short front slope, long rear slope
  function cuerpo(x0, x1, zf, yf, zAlero, yAlero){
    caja(x0, x1, 0, YB, zf, ZF, 'liso', BLANCO);
    pano('frente', x0, x1, YB, yf, zf, 'liso', BLANCO);
    for (const x of [x0, x1]) {
      cuad([x, YB, zf], [x, yf, zf], [x, YC, ZC], [x, YB, ZF], 'liso', BLANCO);
    }
    const r0 = x0 < 1 ? 0 : x0, r1 = x1 > 19 ? 19.4 : x1;
    // metal roofing
    cuad([r0, yAlero + 0.05, zAlero], [r1, yAlero + 0.05, zAlero], [r1, YC + 0.05, ZC], [r0, YC + 0.05, ZC], 'metal', TEJA);
    cuad([r0, YC + 0.05, ZC], [r1, YC + 0.05, ZC], [r1, YB + 0.05, 11], [r0, YB + 0.05, 11], 'metal', TEJA);
    // sheet joints
    const n = Math.round((r1 - r0) / 0.75);
    for (let i = 1; i < n; i++) {
      const x = r0 + (r1 - r0) * i / n;
      cuad([x - 0.04, yAlero + 0.08, zAlero], [x + 0.04, yAlero + 0.08, zAlero], [x + 0.04, YC + 0.08, ZC], [x - 0.04, YC + 0.08, ZC], 'metal', TEJA2);
      cuad([x - 0.04, YC + 0.08, ZC], [x + 0.04, YC + 0.08, ZC], [x + 0.04, YB + 0.08, 11], [x - 0.04, YB + 0.08, 11], 'metal', TEJA2);
    }
    // ridge cap and eaves
    caja(r0, r1, YC, YC + 0.12, ZC - 0.12, ZC + 0.12, 'metal', TEJA2);
    caja(r0, r1, yAlero - 0.1, yAlero + 0.06, zAlero, zAlero + 0.1, 'metal', BORDE);
    caja(r0, r1, YB - 0.1, YB + 0.06, 10.92, 11, 'metal', BORDE);
    // plinth on the front
    caja(x0, x1, 0, 0.25, zf - 0.04, zf, 'concreto', ZOCALO);
  }

  cuerpo(0.05, 4.2, 0.1, 2.95, 0.0, 2.93);
  cuerpo(4.2, 14.9, 4.8, 3.36, 4.2, 3.22);
  cuerpo(14.9, 19.35, 2.62, 3.1, 2.52, 3.08);

  // Dark roof edges on both side walls
  cuad([0.01, 2.83, 0], [0.01, 2.99, 0], [0.01, 3.55, ZC], [0.01, 3.39, ZC], 'metal', BORDE);
  cuad([0.01, 3.39, ZC], [0.01, 3.55, ZC], [0.01, 2.55, 11], [0.01, 2.39, 11], 'metal', BORDE);
  cuad([19.39, 3.0, 2.52], [19.39, 3.13, 2.52], [19.39, 3.55, ZC], [19.39, 3.43, ZC], 'metal', BORDE);
  cuad([19.39, 3.43, ZC], [19.39, 3.55, ZC], [19.39, 2.55, 11], [19.39, 2.43, 11], 'metal', BORDE);

  // Left wing: wide window with bars
  ventana('frente', 1.5, 3.9, 0.85, 2.3, 0.1, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
  caja(1.4, 4.0, 0.75, 0.85, 0.02, 0.1, 'concreto', BLANCO2);
  // Its side facing the courtyard
  ventana('der', 1.6, 3.4, 0.9, 2.2, 4.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});

  // Recessed central section: sequence of windows and doors under the eave
  ventana('frente', 4.7, 5.9, 0.8, 2.35, 4.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 7.4, 9.1, 0.8, 2.35, 4.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 10.8, 12.5, 0.8, 2.35, 4.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 12.9, 14.4, 0.8, 2.35, 4.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // White door
  caja(6.15, 7.15, 0, 2.38, 4.74, 4.8, 'liso', BLANCO2);
  caja(6.23, 7.07, 0.05, 2.3, 4.71, 4.74, 'metal', 0xc9cbc9);
  caja(6.92, 6.98, 1.0, 1.12, 4.67, 4.71, 'metal', BORDE);
  // Dark glazed main entrance
  caja(9.4, 10.5, 0, 2.38, 4.74, 4.8, 'liso', OSCURO);
  ventana('frente', 9.47, 10.43, 0.05, 2.32, 4.74, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // Porch posts and floor
  for (const x of [4.35, 7.25, 10.65, 14.65]) {
    caja(x - 0.05, x + 0.05, 0, 3.16, 4.22, 4.32, 'metal', MARCO);
  }
  caja(4.2, 14.9, 0, 0.1, 4.2, 4.8, 'concreto', ZOCALO);

  // Right wing: large window with a white grid
  ventana('frente', 16.8, 18.9, 0.8, 2.4, 2.62, {vidrio: 0x59636a, marco: MARCO, nx: 7, ny: 4});
  caja(16.7, 19.0, 0.7, 0.8, 2.54, 2.62, 'concreto', BLANCO2);

  // Right side: nearly blank white wall with a small high window
  ventana('der', 7.1, 7.8, 1.75, 2.1, 19.35, {vidrio: 0x1e2224, marco: 0x55534f, grosor: 0.04, saliente: 0.03});
  pano('der', 2.62, ZF, 0, 0.2, 19.37, 'concreto', ZOCALO);
  // Left side: plinth and small windows
  pano('izq', 0.1, ZF, 0, 0.2, 0.03, 'concreto', ZOCALO);
  ventana('izq', 3.0, 4.2, 1.1, 2.1, 0.05, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
  ventana('izq', 7.2, 8.4, 1.1, 2.1, 0.05, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});

  // Simple rear facade
  for (const x of [1.4, 5.4, 11.4, 15.9]) {
    ventana('fondo', x, x + 1.5, 1.0, 2.1, ZF, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  }
  caja(8.8, 9.7, 0, 2.1, ZF, 10.98, 'metal', 0xb9bbb9);
}
