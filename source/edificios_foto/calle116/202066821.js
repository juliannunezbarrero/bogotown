export const medidas = { ancho: 13.5, fondo: 25.5, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.5, D = 25.5;
  const blanco = 0xe4e3df, blanco2 = 0xd3d2ce, junta = 0xb9b8b4;
  const oscuro = 0x3b3b3f, negro = 0x1d1e21, vid = 0x2b3038, gris = 0x8b8b88;
  const xL0 = 0.35, xL1 = 4.7, xP1 = 6.6, xR1 = 12.7;
  const T = 14.6, R = 14.1, zB = 22.3, TB = 13.3;

  // ---------- main volumes ----------
  caja(0, W, 0, 4.4, 2.2, D, 'liso', blanco);
  caja(0, W, 4.4, R, 0.8, zB, 'liso', blanco);
  caja(0, W, 4.4, TB - 0.4, zB, D, 'liso', blanco);
  techo(0.2, W - 0.2, 0.8, zB, R + 0.01, 'concreto', gris);
  techo(0.2, W - 0.2, zB, D - 0.2, TB - 0.39, 'concreto', gris);

  // parapets
  caja(0, 0.2, R, T, 0.8, zB, 'liso', blanco);
  caja(W - 0.2, W, R, T, 0.8, zB, 'liso', blanco);
  caja(0.2, W - 0.2, R, T, zB - 0.2, zB, 'liso', blanco);
  caja(0, 0.2, TB - 0.4, TB, zB, D, 'liso', blanco);
  caja(W - 0.2, W, TB - 0.4, TB, zB, D, 'liso', blanco);
  caja(0.2, W - 0.2, TB - 0.4, TB, D - 0.2, D, 'liso', blanco);

  // ---------- white facade frame ----------
  caja(0, xL0, 5.0, T, 0, 0.8, 'liso', blanco);
  caja(xL0, xL1, 14.15, T, 0, 0.8, 'liso', blanco);
  caja(0, xL1, 4.4, 5.0, 0, 0.8, 'liso', blanco);
  caja(xP1, xR1, 14.15, T, 0, 0.8, 'liso', blanco);
  caja(xR1, W, 0, T, 0, 2.2, 'liso', blanco);
  // central pylon, rising above the roof
  caja(xL1, xP1, 0, 16, -0.3, 2.2, 'liso', blanco);
  caja(xL1 - 0.03, xP1 + 0.03, 15.9, 15.98, -0.33, 2.23, 'liso', blanco2);

  // ---------- left glazed bay (recessed) ----------
  const zl = 0.7;
  caja(xL0, xL1, 5.0, 14.15, zl, 0.8, 'liso', oscuro);
  const pisosL = [[5.0, 7.55], [7.55, 10.15], [10.15, 12.75]];
  const wide = 3.65;
  pisosL.forEach(([a, b]) => {
    const m = a + (b - a) * 0.4;
    ventana('frente', xL0, wide, a + 0.08, m, zl, {vidrio: vid, marco: negro, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', xL0, wide, m, b - 0.08, zl, {vidrio: vid, marco: negro, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', wide + 0.1, xL1 - 0.05, a + 0.08, m, zl, {vidrio: vid, marco: negro, grosor: 0.12, saliente: 0.1});
    ventana('frente', wide + 0.1, xL1 - 0.05, m, b - 0.08, zl, {vidrio: vid, marco: negro, grosor: 0.12, saliente: 0.1});
    caja(xL0, xL1, b - 0.09, b + 0.09, zl - 0.14, zl, 'metal', negro);
  });
  caja(wide, wide + 0.1, 5.0, 12.75, zl - 0.14, zl, 'metal', negro);

  // ---------- right glazed bay ----------
  const zr = 0.35;
  caja(xP1, xR1, 4.2, 14.15, zr, 0.8, 'liso', oscuro);
  caja(xP1, xR1, 4.2, 4.4, 0.8, 2.2, 'liso', oscuro);
  // dark spandrel under the windows, with its ledge
  caja(xP1, xR1, 4.55, 5.35, zr - 0.15, zr, 'concreto', 0x46464a);
  caja(xP1, xR1, 4.2, 4.3, zr - 0.12, zr, 'metal', 0x77777a);
  ventana('frente', xP1, xR1, 5.4, 7.47, zr, {vidrio: vid, marco: negro, grosor: 0.06, nx: 3, ny: 1});
  [[7.55, 10.15], [10.15, 12.75]].forEach(([a, b]) => {
    const m = a + (b - a) * 0.4;
    ventana('frente', xP1, xR1, a + 0.08, m, zr, {vidrio: vid, marco: negro, grosor: 0.06, nx: 3, ny: 1});
    ventana('frente', xP1, xR1, m, b - 0.08, zr, {vidrio: vid, marco: negro, grosor: 0.06, nx: 3, ny: 1});
  });
  [7.55, 10.15, 12.75].forEach(y =>
    caja(xP1, xR1, y - 0.09, y + 0.09, zr - 0.14, zr, 'metal', negro));
  // projecting operable sash at the right end
  caja(11.6, xR1, 9.75, 10.15, zr - 0.3, zr, 'metal', negro);

  // ---------- signs ----------
  const cx = (xL1 + xP1) / 2, cy = 14.55, zs = -0.33;
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const r0 = 0.56, r1 = 0.72;
    cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zs],
         [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zs],
         [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zs],
         [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zs],
         'liso', i % 14 < 11 ? 0x3d5f9e : 0x8397b8);
  }
  caja(cx - 0.86, cx + 0.86, cy - 0.17, cy + 0.17, -0.37, -0.3, 'liso', 0xd9dce2);
  aviso('frente', cx - 0.85, cx + 0.85, cy - 0.16, cy + 0.16, -0.38, 'Comprolab', {fondo: 0xe4e5e8, tinta: 0x34508c});
  aviso('frente', 8.5, 11.3, 13.05, 13.85, zr - 0.02, 'Human', {fondo: oscuro, tinta: 0xd0bd82});

  // ---------- ground floor, left: recessed entrance ----------
  const ze = 1.5;
  caja(0, 0.3, 0, 4.4, ze, 2.2, 'metal', negro);
  caja(0.3, xL1, 4.0, 4.4, ze, 2.2, 'metal', negro);
  caja(0.3, xL1, 0, 0.1, ze, 2.2, 'concreto', gris);
  pano('frente', 0.3, xL1, 0.1, 4.0, 2.18, 'liso', negro);
  ventana('frente', 0.3, xL1, 2.6, 4.0, 2.14, {vidrio: 0x20252b, marco: negro, nx: 2, ny: 1});
  ventana('frente', 0.3, 1.2, 0.1, 2.6, 2.14, {vidrio: 0x2b3138, marco: negro});
  ventana('frente', 1.2, 3.2, 0.1, 2.6, 2.1, {vidrio: 0x3a424a, marco: 0x55575b, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 3.2, xL1, 0.1, 2.6, 2.14, {vidrio: 0x2b3138, marco: negro});
  caja(2.08, 2.12, 0.9, 1.6, 1.98, 2.1, 'metal', 0xb5b6b8);
  caja(2.28, 2.32, 0.9, 1.6, 1.98, 2.1, 'metal', 0xb5b6b8);

  // ---------- ground floor, right: glazed door and roller shutter ----------
  const zg = 1.0;
  caja(xP1, xR1, 3.6, 4.2, zg - 0.15, 2.2, 'metal', negro);
  caja(xP1, 8.5, 0, 3.6, zg + 0.2, 2.2, 'liso', negro);
  ventana('frente', xP1 + 0.1, 8.4, 0.08, 2.6, zg + 0.2, {vidrio: 0x30363d, marco: negro, nx: 2, ny: 1});
  ventana('frente', xP1 + 0.1, 8.4, 2.6, 3.55, zg + 0.2, {vidrio: 0x262b31, marco: negro});
  caja(8.5, 8.65, 0, 3.6, zg - 0.1, 2.2, 'metal', negro);
  caja(8.65, xR1, 0, 3.6, zg, 2.2, 'metal', 0x2b2c30);
  for (let i = 0; i < 22; i++) {
    const y = 0.08 + i * 0.16;
    caja(8.65, xR1 - 0.05, y, y + 0.09, zg - 0.04, zg, 'metal', 0x3c3d42);
  }

  // ---------- left party wall: joints seen in the render ----------
  pano('izq', 10.4, 10.46, 4.4, 13.0, -0.0 + 0.0 - 0.0, 'liso', junta);
  [5.9, 8.8, 11.6].forEach(y => {
    caja(0, 0.02, y, y + 0.02, 7.4, 10.4, 'liso', junta);
    pano('izq', 7.4, 10.4, y, y + 0.07, 0, 'liso', junta);
  });

  // ---------- back facade ----------
  [[1.0, 3.2], [4.4, 7.0], [9.0, 11.6]].forEach(([y0, y1], f) => {
    rejilla(1, W - 1, y0 + 0.3, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D, {vidrio: vid, marco: oscuro, nx: 2, ny: 1, saliente: 0});
    }, {margenX: 0.45, margenY: 0.1});
  });

  // ---------- roof ----------
  caja(0.2, 4.0, R, 15.5, 9.5, 13.5, 'liso', blanco);
  caja(0.1, 4.1, 15.5, 15.62, 9.4, 13.6, 'concreto', blanco2);
  pano('der', 10.8, 11.7, R + 0.02, 15.2 + 0.1, 4.02, 'metal', 0x606266);
  caja(8.2, 10.0, R, 15.0, 14.5, 16.0, 'metal', 0x9a9c9e);
  caja(10.6, 11.8, R, 14.9, 14.7, 15.9, 'metal', 0x8d8f92);
  // light metal rails behind the front parapet
  baranda('frente', 1.2, 4.4, T, 0.5, {alto: 0.3, color: 0x55575a, cada: 1});
  baranda('frente', 7.2, 12.2, T, 0.5, {alto: 0.3, color: 0x55575a, cada: 1});
}
