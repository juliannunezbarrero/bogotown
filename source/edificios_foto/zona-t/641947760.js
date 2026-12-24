export const medidas = { ancho: 7.4, fondo: 14.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b2a6, VIGA = 0xb8aca6, CLARO = 0xc6bcb4, MADERA = 0x7a4a33, MADERA2 = 0x8d5940;
  const OSCURO = 0x2b2523, NEGRO = 0x1c1b1c, VID = 0x2c363b, LADR = 0x9a4f3c, FASCIA = 0x4a2c20;

  // ---------- Massing ----------
  caja(0, 7.4, 0, 2.75, 1.7, 9.7, 'liso', MURO);
  caja(0, 3.8, 0, 2.75, 0.6, 1.7, 'liso', OSCURO);
  caja(5.0, 7.4, 0, 2.75, 0.6, 1.7, 'liso', OSCURO);
  caja(0, 7.4, 2.75, 6.1, 0.12, 9.7, 'liso', MURO);
  caja(3.2, 7.4, 0, 6.1, 9.7, 14.7, 'liso', MURO);

  // ---------- Ground floor ----------
  // piers
  caja(0, 0.28, 0, 2.75, 0.2, 0.6, 'liso', CLARO);
  caja(1.45, 1.75, 0, 2.75, 0.2, 0.6, 'liso', CLARO);
  caja(3.55, 3.8, 0, 2.75, 0.3, 0.6, 'liso', OSCURO);
  caja(5.0, 5.28, 0, 2.75, 0.2, 0.6, 'liso', CLARO);
  caja(7.2, 7.4, 0, 2.75, 0.2, 0.6, 'liso', CLARO);
  // left glazed door
  caja(0.28, 1.45, 0, 0.1, 0.35, 0.6, 'concreto', 0x8d8780);
  ventana('frente', 0.3, 1.43, 0.1, 2.7, 0.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(0.92, 0.96, 0.95, 1.5, 0.5, 0.6, 'metal', 0xb0b0b0);
  // central shop window
  caja(1.75, 3.55, 0, 0.35, 0.35, 0.6, 'liso', OSCURO);
  ventana('frente', 1.77, 3.53, 0.35, 2.7, 0.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  // right shop window
  caja(5.28, 7.2, 0, 0.45, 0.35, 0.6, 'liso', OSCURO);
  ventana('frente', 5.3, 7.18, 0.45, 2.7, 0.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  // brick steps and recessed entrance
  caja(3.8, 5.0, 0, 0.15, 0.2, 1.7, 'ladrillo', LADR);
  caja(3.8, 5.0, 0.15, 0.3, 0.55, 1.7, 'ladrillo', LADR);
  caja(3.8, 5.0, 0.3, 0.45, 0.9, 1.7, 'ladrillo', LADR);
  pano('frente', 3.8, 5.0, 0.45, 2.75, 1.69, 'liso', NEGRO);
  caja(4.2, 4.95, 0.45, 2.6, 1.63, 1.7, 'liso', 0x3a2822);
  for (let i = 0; i < 11; i++) {
    const y = 0.55 + i * 0.185;
    caja(4.24, 4.91, y, y + 0.12, 1.6, 1.64, 'liso', 0x503529);
  }
  ventana('frente', 3.83, 4.18, 0.47, 2.6, 1.68, {vidrio: VID, marco: NEGRO, grosor: 0.04});
  caja(4.28, 4.32, 1.2, 1.7, 1.54, 1.61, 'metal', 0xb0b0b0);

  // ---------- Sign beam ----------
  caja(0, 7.4, 2.7, 3.75, -0.25, 0.6, 'liso', VIGA);
  caja(0, 7.4, 3.75, 3.81, -0.29, 0.13, 'metal', 0x6a5148);
  aviso('frente', 0.35, 2.25, 2.88, 3.58, -0.265, 'MOLA', {fondo: VIGA, tinta: 0x2a2426});

  // ---------- Upper floor: timber slats and windows ----------
  pano('frente', 0, 7.4, 3.8, 6.1, 0.11, 'liso', 0x4b2d21);
  const vy0 = 4.2, vy1 = 5.5;
  const vanos = [[0.6, 3.85], [4.5, 7.15]];
  const paso = 0.155;
  for (let i = 0; i < 14; i++) {
    const y0 = 3.82 + i * paso, y1 = y0 + 0.125;
    const col = i % 3 === 1 ? MADERA2 : MADERA;
    if (y1 > vy0 && y0 < vy1) {
      caja(0, vanos[0][0], y0, y1, 0.03, 0.12, 'liso', col);
      caja(vanos[0][1], vanos[1][0], y0, y1, 0.03, 0.12, 'liso', col);
      caja(vanos[1][1], 7.4, y0, y1, 0.03, 0.12, 'liso', col);
    } else {
      caja(0, 7.4, y0, y1, 0.03, 0.12, 'liso', col);
    }
  }
  ventana('frente', 0.6, 3.85, vy0, vy1, 0.1, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1, saliente: 0.09});
  ventana('frente', 4.5, 7.15, vy0, vy1, 0.1, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1, saliente: 0.09});
  for (const v of vanos) {
    caja(v[0] - 0.06, v[1] + 0.06, vy0 - 0.07, vy0, -0.04, 0.12, 'liso', FASCIA);
    caja(v[0] - 0.06, v[1] + 0.06, vy1, vy1 + 0.06, -0.02, 0.12, 'liso', FASCIA);
  }
  // small green projecting sign
  caja(0.28, 0.33, 5.02, 5.07, -0.5, 0.12, 'metal', NEGRO);
  caja(0.26, 0.35, 4.68, 5.03, -0.55, -0.08, 'liso', 0x2f7f6c);
  // wall lamp
  caja(1.05, 1.25, 5.68, 5.76, -0.12, 0.05, 'liso', 0xffe6b0);

  // ---------- Eave and roof terrace ----------
  caja(0, 7.4, 5.98, 6.16, -0.2, 0.3, 'liso', FASCIA);
  techo(0, 7.4, 0.3, 9.7, 6.12, 'concreto', 0x8f8a82);
  techo(3.2, 7.4, 9.7, 14.7, 6.12, 'concreto', 0x8f8a82);
  // horizontal timber railing
  for (let i = 0; i < 9; i++) {
    const x = 0.02 + i * 0.91;
    caja(x, x + 0.07, 6.14, 6.95, -0.06, 0.02, 'metal', 0x3a2a24);
  }
  for (let i = 0; i < 5; i++) {
    const y = 6.24 + i * 0.145;
    caja(0, 7.4, y, y + 0.09, -0.1, -0.05, 'liso', 0x6e4a3a);
    caja(0, 0.05, y, y + 0.09, -0.05, 2.5, 'liso', 0x6e4a3a);
    caja(7.35, 7.4, y, y + 0.09, -0.05, 2.5, 'liso', 0x6e4a3a);
  }
  // rental banner
  caja(2.35, 6.05, 6.2, 6.92, -0.14, -0.09, 'liso', 0xe6e4e2);
  aviso('frente', 2.4, 6.0, 6.52, 6.89, -0.15, 'ARRIENDO LOCAL 1er. Piso', {fondo: 0xe6e4e2, tinta: 0xb8322e});
  aviso('frente', 2.4, 6.0, 6.23, 6.5, -0.15, '315 3424415   310 3723064   315 2152727', {fondo: 0xe6e4e2, tinta: 0x4a4a55});
  // parapets
  caja(0, 0.15, 6.1, 6.9, 2.5, 9.7, 'liso', MURO);
  caja(7.25, 7.4, 6.1, 6.9, 2.5, 14.7, 'liso', MURO);
  caja(0.15, 3.35, 6.1, 6.9, 9.55, 9.7, 'liso', MURO);
  caja(3.2, 3.35, 6.1, 6.9, 9.7, 14.7, 'liso', MURO);
  caja(3.35, 7.25, 6.1, 6.9, 14.55, 14.7, 'liso', MURO);
  // stair head at the back
  caja(4.6, 7.25, 6.1, 8.4, 10.4, 13.4, 'liso', 0xc4beb4);
  caja(4.5, 7.35, 8.4, 8.5, 10.3, 13.5, 'concreto', 0x7d7871);
  caja(5.0, 5.9, 6.12, 8.15, 10.35, 10.42, 'metal', 0x4a4644);
  ventana('izq', 11.2, 12.6, 7.2, 8.0, 4.6, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- Rear and patio faces ----------
  for (let f = 0; f < 2; f++) {
    const y = f === 0 ? 1.0 : 4.2;
    ventana('fondo', 3.8, 5.1, y, y + 1.3, 14.7, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 5.6, 6.9, y, y + 1.3, 14.7, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 10.6, 12.0, y, y + 1.3, 3.2, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 12.6, 14.0, y, y + 1.3, 3.2, {vidrio: VID, marco: NEGRO, nx: 2});
  }
  ventana('fondo', 0.6, 2.6, 4.2, 5.5, 9.7, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 0.7, 1.7, 0.05, 2.2, 9.7, {vidrio: VID, marco: NEGRO});
}
