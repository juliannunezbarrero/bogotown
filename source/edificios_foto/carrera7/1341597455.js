export const medidas = { ancho: 18, fondo: 11.2, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xb9bdc2, CLARO2 = 0xa9adb2, JUNTA = 0x8d9196, OSC = 0x55575a, NEGRO = 0x1b1d20;
  const AZUL = 0x7f8894, BANDA = 0x8f99a8, VID = 0x35424a, BLANCO = 0xf2f4f5, TECHO = 0x77797b, FONDO = 0x8b8e92;

  // ---------- Main volumes ----------
  caja(0.1, 3.75, 0, 9.0, 0.3, 4.1, 'liso', 0x3a3d42);
  caja(3.75, 5.3, 0, 9.0, 0.3, 7.95, 'liso', FONDO);
  caja(5.3, 15.5, 0, 9.0, 0.3, 11.15, 'liso', FONDO);
  caja(15.5, 17.9, 0, 8.4, 3.7, 11.15, 'liso', AZUL);

  // ---------- Left pylon with raked top ----------
  const px0 = 0.1, px1 = 2.4, pz0 = 0.02, pz1 = 1.3, pa = 11.7, pb = 10.9;
  caja(px0, px1, 0, pb, pz0, pz1, 'liso', CLARO);
  cuad([px0, pb, pz0], [px1, pb, pz0], [px1, pb, pz0], [px0, pa, pz0], 'liso', CLARO);
  cuad([px0, pb, pz1], [px1, pb, pz1], [px1, pb, pz1], [px0, pa, pz1], 'liso', CLARO);
  cuad([px0, pb, pz0], [px0, pb, pz1], [px0, pa, pz1], [px0, pa, pz0], 'liso', CLARO);
  cuad([px0, pa, pz0], [px1, pb, pz0], [px1, pb, pz1], [px0, pa, pz1], 'liso', CLARO2);
  for (let k = 1; k <= 12; k++) {
    const y = k * 0.88;
    pano('frente', px0, px1, y, y + 0.02, pz0 - 0.006, 'liso', JUNTA);
    pano('izq', pz0, pz1, y, y + 0.02, px0 - 0.006, 'liso', JUNTA);
  }

  // ---------- Dark wedge descending from the pylon to the roof ----------
  const wx = 6.8, wz0 = 0.5, wz1 = 3.9, wy = 10.75;
  cuad([px1, 9, wz0], [wx, 9, wz0], [wx, 9.1, wz0], [px1, wy, wz0], 'liso', 0x3d4045);
  cuad([px1, 9, wz1], [wx, 9, wz1], [wx, 9.1, wz1], [px1, wy, wz1], 'liso', 0x3d4045);
  cuad([px1, wy, wz0], [wx, 9.1, wz0], [wx, 9.1, wz1], [px1, wy, wz1], 'metal', 0x4a4d52);
  cuad([px1, 9, wz0], [px1, 9, wz1], [px1, wy, wz1], [px1, wy, wz0], 'liso', 0x3d4045);

  // ---------- Light wall with slanted edge ----------
  const borde = y => 4.7 + 2.0 * y / 7.2;
  cuad([2.4, 0, 0.1], [borde(0), 0, 0.1], [borde(7.2), 7.2, 0.1], [2.4, 7.2, 0.1], 'liso', CLARO2);
  cuad([borde(0), 0, 0.1], [borde(0), 0, 0.31], [borde(7.2), 7.2, 0.31], [borde(7.2), 7.2, 0.1], 'metal', NEGRO);
  cuad([borde(0), 0, 0.09], [borde(0) + 0.09, 0, 0.09], [borde(7.2) + 0.09, 7.2, 0.09], [borde(7.2), 7.2, 0.09], 'metal', NEGRO);
  for (let k = 1; k <= 6; k++) {
    const y = k * 0.88;
    pano('frente', 2.4, borde(y), y, y + 0.02, 0.094, 'liso', JUNTA);
  }
  // light band above the glass
  caja(2.4, 15.55, 7.2, 9.1, 0.1, 0.32, 'liso', CLARO);
  pano('frente', 6.7, 15.5, 7.8, 7.82, 0.094, 'liso', JUNTA);
  pano('frente', 9.5, 15.5, 8.4, 8.42, 0.094, 'liso', JUNTA);
  for (const x of [8.6, 10.9, 13.2]) pano('frente', x, x + 0.02, 7.2, 8.6, 0.094, 'liso', JUNTA);

  // ---------- Double-height glazing, front ----------
  const op = { vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.07 };
  const bajo = [4.6, 6.0, 7.5, 9.8, 12.3, 15.4];
  for (let i = 0; i < 5; i++) ventana('frente', bajo[i], bajo[i + 1], 0.08, 3.0, 0.3, op);
  const alto = [5.6, 7.8, 9.9, 12.3, 15.4];
  for (let i = 0; i < 4; i++) ventana('frente', alto[i], alto[i + 1], 4.15, 7.2, 0.3, op);
  caja(4.7, 15.5, 0, 0.1, 0.18, 0.32, 'metal', NEGRO);
  caja(5.5, 15.55, 3.0, 3.7, 0.16, 0.32, 'metal', NEGRO);
  caja(5.7, 15.55, 3.7, 4.15, 0.13, 0.32, 'liso', BANDA);
  for (const x of [7.5, 9.8, 12.3]) caja(x - 0.09, x + 0.09, 0, 3.0, 0.15, 0.32, 'metal', NEGRO);
  // entrance doors
  caja(6.71, 6.79, 0.1, 2.5, 0.19, 0.31, 'metal', NEGRO);
  caja(6.0, 7.5, 2.45, 2.55, 0.19, 0.31, 'metal', NEGRO);
  caja(6.6, 6.64, 0.9, 1.6, 0.17, 0.31, 'metal', 0xc4c7ca);
  caja(6.86, 6.9, 0.9, 1.6, 0.17, 0.31, 'metal', 0xc4c7ca);
  // vinyl strip on the shop windows
  for (let i = 2; i < 5; i++) pano('frente', bajo[i] + 0.12, bajo[i + 1] - 0.12, 1.35, 1.4, 0.27, 'liso', 0xb8c0c4);
  // corner post
  caja(15.36, 15.56, 0, 7.2, 0.14, 0.36, 'metal', NEGRO);

  // ---------- Glazed right return ----------
  ventana('der', 0.36, 3.65, 0.08, 3.0, 15.5, { ...op, nx: 2 });
  ventana('der', 0.36, 3.65, 4.15, 7.2, 15.5, { ...op, nx: 2 });
  caja(15.45, 15.6, 3.0, 3.7, 0.16, 3.7, 'metal', NEGRO);
  caja(15.45, 15.6, 3.7, 4.15, 0.13, 3.7, 'liso', BANDA);
  caja(15.45, 15.6, 7.2, 9.1, 0.1, 3.75, 'liso', CLARO);
  pano('der', 0.1, 3.7, 7.82, 7.84, 15.606, 'liso', JUNTA);
  aviso('der', 0.6, 2.8, 3.05, 3.65, 15.61, 'BYD', { fondo: NEGRO, tinta: BLANCO });

  // ---------- Dark fascia with S-shaped lower edge ----------
  const f0 = 2.75, f1 = 15.65, ft = 9.4, fz = -0.15;
  const curva = x => {
    const t = Math.max(0, Math.min(1, (x - 6.2) / 6.8));
    return 6.0 + 2.5 * t * t * (3 - 2 * t);
  };
  cuad([f0, 6, fz], [6.2, 6, fz], [6.2, ft, fz], [f0, ft, fz], 'liso', OSC);
  cuad([f0, 6, fz], [6.2, 6, fz], [6.2, 6, 0.3], [f0, 6, 0.3], 'liso', 0x3b3d40);
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = 6.2 + 6.8 * i / N, b = 6.2 + 6.8 * (i + 1) / N;
    const ya = curva(a), yb = curva(b);
    cuad([a, ya, fz], [b, yb, fz], [b, ft, fz], [a, ft, fz], 'liso', OSC);
    cuad([a, ya, fz], [b, yb, fz], [b, yb, 0.3], [a, ya, 0.3], 'liso', 0x3b3d40);
  }
  cuad([13, 8.5, fz], [f1, 8.5, fz], [f1, ft, fz], [13, ft, fz], 'liso', OSC);
  cuad([13, 8.5, fz], [f1, 8.5, fz], [f1, 8.5, 0.1], [13, 8.5, 0.1], 'liso', 0x3b3d40);
  pano('izq', fz, 0.3, 6, ft, f0, 'liso', OSC);
  techo(f0, f1, fz, 0.32, ft, 'liso', OSC);
  pano('fondo', f0, f1, 9.0, ft, 0.32, 'liso', OSC);
  caja(15.5, 15.68, 8.5, ft, fz, 1.9, 'liso', OSC);
  aviso('der', 0.1, 1.7, 8.65, 9.25, 15.69, 'BYD', { fondo: OSC, tinta: BLANCO });
  aviso('frente', 12.9, 14.7, 8.68, 9.22, fz - 0.012, 'Cll. 72', { fondo: OSC, tinta: BLANCO });

  // ---------- Raised BYD logo ----------
  const L = (a, b, c, d) => caja(a, b, c, d, fz - 0.1, fz + 0.01, 'liso', BLANCO);
  const g = 0.17, y0 = 7.15, y1 = 8.1, ym = 7.54;
  // B
  L(3.5, 4.6, y1 - g, y1);
  L(3.6, 4.6, ym, ym + g);
  L(3.5, 4.6, y0, y0 + g);
  L(4.6, 4.77, y0 + 0.06, y1 - 0.06);
  // Y
  L(4.95, 5.12, ym, y1);
  L(5.12, 5.82, ym, ym + g);
  L(5.82, 5.99, ym, y1);
  L(5.38, 5.55, y0, ym);
  // D
  L(6.17, 7.1, y1 - g, y1);
  L(6.17, 7.1, y0, y0 + g);
  L(7.1, 7.27, y0 + 0.06, y1 - 0.06);

  // ---------- Set-back right wing ----------
  caja(15.5, 17.94, 6.8, 8.7, 3.64, 11.17, 'liso', CLARO);
  ventana('frente', 15.62, 17.86, 4.2, 6.8, 3.7, { ...op, nx: 2 });
  ventana('der', 3.75, 8.2, 4.2, 6.8, 17.9, { ...op, saliente: 0.05, nx: 4 });
  pano('frente', 15.6, 17.94, 7.75, 7.77, 3.634, 'liso', JUNTA);
  pano('der', 3.64, 11.17, 7.75, 7.77, 17.946, 'liso', JUNTA);
  for (const y of [1.4, 2.8]) {
    pano('frente', 15.6, 17.9, y, y + 0.02, 3.694, 'liso', 0x69717c);
    pano('der', 3.7, 11.15, y, y + 0.02, 17.906, 'liso', 0x69717c);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(6.2, 15.0, 4.5, 6.4, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 11.15, { vidrio: VID, marco: NEGRO, saliente: 0.04, nx: 2 });
  }, { margenX: 0.3, margenY: 0.1 });
  pano('fondo', 13.2, 14.3, 0, 2.3, 11.165, 'metal', 0x4b4f54);

  // ---------- Roof ----------
  techo(0.1, 3.75, 1.3, 4.1, 9.01, 'concreto', TECHO);
  techo(3.75, 5.3, 0.32, 7.95, 9.01, 'concreto', TECHO);
  techo(5.3, 15.5, 0.32, 11.15, 9.01, 'concreto', TECHO);
  techo(15.6, 17.9, 3.8, 11.1, 8.71, 'concreto', TECHO);
  caja(5.3, 15.5, 9.0, 9.3, 11.0, 11.15, 'liso', CLARO2);
  caja(15.35, 15.5, 9.0, 9.3, 1.9, 11.0, 'liso', CLARO2);
  caja(5.3, 5.45, 9.0, 9.3, 7.95, 11.0, 'liso', CLARO2);
  caja(3.75, 5.45, 9.0, 9.3, 7.8, 7.95, 'liso', CLARO2);
  caja(3.75, 3.9, 9.0, 9.3, 4.1, 7.8, 'liso', CLARO2);
  caja(0.1, 3.75, 9.0, 9.3, 3.95, 4.1, 'liso', CLARO2);
  caja(0.1, 0.25, 9.0, 9.3, 1.3, 3.95, 'liso', CLARO2);
  // rooftop equipment
  for (const x of [8.2, 10.4]) {
    caja(x, x + 1.4, 9.0, 9.9, 7.4, 8.4, 'metal', 0xa7abad);
    techo(x + 0.25, x + 1.15, 7.5, 8.3, 9.91, 'metal', 0x3a3d40);
  }
  caja(12.6, 13.8, 9.0, 9.6, 5.6, 6.8, 'metal', 0x9a9ea1);
}
