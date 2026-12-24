export const medidas = { ancho: 18.1, fondo: 23.7, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0713f, BR2 = 0x9c5f38, DK = 0x3b3d47, DK2 = 0x2e3038, WH = 0xd5d6d3,
        GL = 0x3d474d, BL = 0xaeb4b4, SL = 0x8d9494, RED = 0x87483a, TEJA = 0x74523f, GR = 0x77777a;
  const soff = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(4.35, 13.2, 5.1, 15.1, 0, 10, 'ladrillo', BR);
  caja(0, 4.35, 5.1, 14.9, 1.5, 10, 'liso', DK);
  caja(13.2, 16.8, 5.1, 15.4, 0.1, 10, 'liso', DK);
  caja(16.8, 18.1, 5.1, 14.6, 1.4, 8.5, 'ladrillo', BR);
  caja(0, 14.6, 0, 14.8, 10, 23.7, 'ladrillo', BR2);
  // ground floor, set back under the upper floors
  caja(4.35, 16.8, 0, 5.1, 1, 10, 'ladrillo', BR);
  caja(0, 4.35, 0, 5.1, 3, 10, 'ladrillo', BR);
  caja(16.8, 17.6, 0, 5.1, 2.2, 8.5, 'ladrillo', BR2);
  caja(0, 0.3, 0, 5.1, 0.6, 3, 'ladrillo', BR);
  // undersides
  soff(4.35, 13.2, 0, 1, 5.1, 0x8a8782);
  soff(13.2, 16.8, -0.15, 1, 5.1, DK);
  soff(0, 4.35, 0, 3, 5.0, DK2);
  soff(16.8, 18.1, 1.4, 8.5, 5.1, 0x8a8782);

  // ---------- roofs and copings ----------
  techo(4.4, 13.2, 0.2, 10, 15.12, 'concreto', GR);
  techo(0.1, 4.3, 0.2, 10, 14.92, 'concreto', GR);
  techo(13.3, 16.7, 0.1, 9.9, 15.42, 'concreto', GR);
  techo(16.9, 18, 1.6, 8.4, 14.62, 'concreto', GR);
  techo(0.2, 14.4, 10.1, 23.5, 14.82, 'concreto', GR);
  caja(4.35, 13.2, 15.1, 15.2, -0.05, 0.2, 'liso', DK);
  caja(16.8, 18.1, 14.6, 14.7, 1.35, 1.6, 'liso', DK);
  caja(17.9, 18.1, 14.6, 14.7, 1.6, 8.5, 'liso', DK);
  caja(0, 0.2, 14.8, 15.2, 10, 23.7, 'ladrillo', BR2);
  caja(14.4, 14.6, 14.8, 15.2, 10, 23.7, 'ladrillo', BR2);
  caja(0.2, 14.4, 14.8, 15.2, 23.5, 23.7, 'ladrillo', BR2);

  // ---------- left recessed balconies ----------
  caja(0, 0.25, 5.0, 14.9, 0, 1.5, 'liso', DK);
  caja(0.25, 4.35, 13.6, 14.9, 0, 1.5, 'liso', DK);
  soff(0.25, 4.35, 0, 1.5, 13.6, 0x6b6c70);
  const par = [[5.0, 6.45, 8.1], [8.1, 9.5, 10.9], [10.9, 12.2, 13.6]];
  for (const [a, b, c] of par) {
    caja(0.25, 4.35, a, b, 0, 0.16, 'liso', DK);
    caja(0.25, 4.35, a, a + 0.25, 0.16, 1.5, 'liso', 0x6b6c70);
    soff(0.25, 4.35, 0, 1.5, a, 0x6b6c70);
    caja(0.25, 4.35, b, b + 0.04, -0.03, 0.2, 'liso', DK2);
    ventana('frente', 0.9, 4.1, a + 0.25, c - 0.2, 1.5, {vidrio: 0x59656a, marco: WH, nx: 3, ny: 1});
  }

  // ---------- main brick facade: three window bands ----------
  const filas = [[6.35, 8.05], [9.3, 10.95], [12.1, 13.75]];
  const panes = [5.35, 7.25, 9.2, 11.15, 13.12];
  filas.forEach(([y0, y1], f) => {
    for (let i = 0; i < 4; i++) {
      const oscuro = (f === 2 && i === 0);
      const crema = (f === 0 && i === 3);
      const a0 = panes[i], a1 = panes[i + 1];
      ventana('frente', a0, a1, y0, y1, 0,
        {vidrio: oscuro ? GL : crema ? 0xa8a08c : BL, marco: WH, grosor: 0.06, nx: 1, ny: 1});
      if (!oscuro && !crema) {
        for (let k = 1; k < 10; k++) {
          const y = y0 + 0.06 + k * (y1 - y0 - 0.12) / 10;
          pano('frente', a0 + 0.08, a1 - 0.08, y - 0.018, y + 0.018, -0.05, 'liso', SL);
        }
      }
    }
    caja(5.25, 13.2, y0 - 0.1, y0, -0.12, 0, 'concreto', 0xa9a39a);
  });

  // ---------- charcoal tower with the brick slot ----------
  caja(13.2, 14.4, 5.1, 15.4, -0.15, 0.1, 'liso', DK);
  caja(15.25, 16.8, 5.1, 15.4, -0.15, 0.1, 'liso', DK);
  caja(14.4, 15.25, 13.95, 15.4, -0.15, 0.1, 'liso', DK);
  caja(14.4, 15.25, 5.1, 5.65, -0.15, 0.1, 'liso', DK);
  soff(14.4, 15.25, -0.15, 0.1, 13.95, DK2);
  pano('frente', 14.4, 15.25, 5.65, 13.95, 0.08, 'ladrillo', BR);
  for (const [y0, y1] of [[7.7, 8.35], [10.6, 11.25], [13.3, 13.95]]) {
    ventana('frente', 14.42, 15.23, y0, y1, 0.07, {vidrio: GL, marco: DK2, grosor: 0.05, nx: 1, ny: 1});
    caja(14.4, 15.25, y0 - 0.07, y0, -0.12, 0.1, 'liso', DK2);
  }

  // ---------- right side ----------
  for (const [y0, y1] of [[7.5, 8.2], [10.4, 11.1], [13.2, 13.9]]) {
    ventana('der', 4.1, 5.6, y0, y1, 18.1, {vidrio: GL, marco: DK2, nx: 2, ny: 1});
    ventana('der', 6.7, 8.1, y0 - 0.7, y1, 18.1, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  }
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1 : 3.5 + (f - 1) * 2.85;
    for (let i = 0; i < 4; i++) {
      const z = 11 + i * 3.1;
      ventana('der', z, z + 2, y, y + 1.5, 14.6, {vidrio: GL, marco: WH, nx: 2, ny: 1});
    }
  }
  pano('der', 3, 4.1, 2.4, 4.7, 17.62, 'liso', DK2);

  // ---------- back ----------
  rejilla(0.8, 13.8, 0.6, 14.4, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.7, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.65});
  for (let f = 1; f < 5; f++)
    caja(0, 14.6, f * 2.85 + 0.4, f * 2.85 + 0.6, 23.6, 23.7, 'concreto', 0x9a948a);

  // ---------- ground floor: shopfronts ----------
  ventana('frente', 6.2, 9.4, 2.55, 4.9, 1, {vidrio: 0x46525a, marco: 0x4a4b4d, nx: 3, ny: 1});
  ventana('frente', 9.4, 12.9, 2.55, 4.9, 1, {vidrio: 0x46525a, marco: 0x4a4b4d, nx: 3, ny: 1});
  ventana('frente', 13.4, 16.2, 2.0, 4.9, 1, {vidrio: 0x55636a, marco: 0x4a4b4d, nx: 2, ny: 1});
  aviso('frente', 9.55, 10.45, 3.9, 4.6, 0.93, 'SE ARRIENDA', {fondo: 0xf0eeea, tinta: 0xc02a3a});
  caja(6.0, 13.1, 2.4, 2.52, 0.88, 1, 'concreto', 0x9a8f84);

  // garage grille
  pano('frente', 6.9, 12.8, 0, 1.85, 0.98, 'liso', 0x1d1e20);
  for (let i = 0; i <= 28; i++) {
    const x = 6.9 + i * 5.8 / 28;
    caja(x, x + 0.1, 0, 1.85, 0.9, 1, 'metal', 0xc3c5c4);
  }
  caja(6.9, 12.8, 1.75, 1.87, 0.86, 1, 'metal', 0xc3c5c4);
  caja(6.9, 12.8, 0.85, 0.95, 0.86, 1, 'metal', 0xc3c5c4);
  caja(6.9, 12.8, 0.04, 0.14, 0.86, 1, 'metal', 0xc3c5c4);

  // ---------- residential entrance, steps up to the raised door ----------
  for (let i = 0; i < 12; i++)
    caja(0.5, 3.2, 0.2 * i, 0.2 * (i + 1), -1.3 + 0.3 * i, 3, 'ladrillo', i % 2 ? RED : 0x92503f);
  for (const x of [0.3, 3.2]) {
    for (const xx of [x, x + 0.2])
      cuad([xx, 0, -1.3], [xx, 0, 3], [xx, 2.9, 3], [xx, 0.5, -1.3], 'ladrillo', RED);
    cuad([x, 0.5, -1.3], [x + 0.2, 0.5, -1.3], [x + 0.2, 2.9, 3], [x, 2.9, 3], 'liso', 0x7a4236);
    pano('frente', x, x + 0.2, 0, 0.5, -1.3, 'ladrillo', RED);
  }
  // sloping handrail
  cuad([3.3, 1.35, -1.2], [3.3, 1.42, -1.2], [3.3, 3.77, 3], [3.3, 3.7, 3], 'metal', WH);
  cuad([3.3, 0.95, -1.2], [3.3, 1.0, -1.2], [3.3, 3.35, 3], [3.3, 3.3, 3], 'metal', WH);
  for (let i = 0; i < 5; i++) {
    const z = -1.2 + i * 1.0, y = 0.5 + (z + 1.3) * 2.4 / 4.3;
    caja(3.27, 3.33, y - 0.05, y + 0.88, z, z + 0.06, 'metal', WH);
  }
  // glazed doors with white grille
  ventana('frente', 0.6, 2.2, 2.4, 4.85, 3, {vidrio: 0x3a4247, marco: WH, nx: 4, ny: 3});
  ventana('frente', 2.2, 4.1, 2.4, 4.85, 3, {vidrio: 0x3a4247, marco: WH, nx: 4, ny: 3});

  // low planters with white fences
  caja(3.4, 6.7, 0, 0.7, 0.2, 1, 'ladrillo', BR2);
  caja(3.4, 4.35, 0, 1.6, 1, 3, 'ladrillo', BR2);
  baranda('frente', 3.45, 6.7, 0, 0.17, {alto: 1.0, color: WH, cada: 0.2});
  caja(13.1, 16.8, 0, 0.7, 0.2, 1, 'ladrillo', BR2);
  baranda('frente', 13.1, 16.75, 0, 0.17, {alto: 1.0, color: WH, cada: 0.2});

  // ---------- rooftop: front gable ----------
  const y0 = 15.1, ya = 17.3, xa = 6.9;
  cuad([4.5, y0, 1.2], [xa, y0, 1.2], [9.3, y0, 1.2], [xa, ya, 1.2], 'liso', DK);
  cuad([4.5, y0, 10], [xa, y0, 10], [9.3, y0, 10], [xa, ya, 10], 'liso', DK);
  cuad([4.36, y0, 0.9], [xa, ya + 0.12, 0.9], [xa, ya + 0.12, 10.1], [4.36, y0, 10.1], 'ladrillo', TEJA);
  cuad([9.44, y0, 0.9], [xa, ya + 0.12, 0.9], [xa, ya + 0.12, 10.1], [9.44, y0, 10.1], 'ladrillo', TEJA);
  cuad([4.36, y0, 0.9], [4.62, y0, 0.9], [xa, ya - 0.1, 0.9], [xa, ya + 0.12, 0.9], 'liso', TEJA);
  cuad([9.44, y0, 0.9], [9.18, y0, 0.9], [xa, ya - 0.1, 0.9], [xa, ya + 0.12, 0.9], 'liso', TEJA);

  // second gable, facing the right side
  const zb = 7, yb = 17.2;
  for (const x of [10.4, 16.5])
    cuad([x, y0, 4.5], [x, y0, zb], [x, y0, 9.5], [x, yb, zb], 'liso', DK);
  inclinado(10.3, 16.7, y0, 4.4, yb + 0.08, zb, 'ladrillo', TEJA);
  cuad([10.3, y0, 9.6], [16.7, y0, 9.6], [16.7, yb + 0.08, zb], [10.3, yb + 0.08, zb], 'ladrillo', TEJA);

  // chimneys
  caja(8.9, 9.8, 15.1, 17.85, 0.9, 1.7, 'ladrillo', BR);
  caja(8.82, 9.88, 17.85, 18.05, 0.82, 1.78, 'ladrillo', BR2);
  soff(8.82, 9.88, 0.82, 1.78, 17.85, BR2);
  caja(3.3, 4.1, 14.9, 15.9, 1.2, 1.9, 'liso', DK);
  caja(3.22, 4.18, 15.9, 16.02, 1.12, 1.98, 'liso', DK2);

  // sloping glass skylight
  caja(11.2, 15.8, 15.1, 15.5, 0.7, 3.4, 'metal', 0x6c7672);
  inclinado(11.2, 15.8, 15.5, 0.7, 16.3, 3.4, 'vidrio', 0x8fa8a0);
  pano('fondo', 11.2, 15.8, 15.5, 16.3, 3.4, 'vidrio', 0x8fa8a0);
  for (const x of [11.2, 15.8])
    cuad([x, 15.5, 0.7], [x, 15.5, 2], [x, 15.5, 3.4], [x, 16.3, 3.4], 'vidrio', 0x8fa8a0);
  for (let i = 0; i <= 5; i++) {
    const x = 11.2 + i * 0.908;
    inclinado(x, x + 0.06, 15.52, 0.7, 16.32, 3.4, 'metal', 0xc5cac8);
  }
}
