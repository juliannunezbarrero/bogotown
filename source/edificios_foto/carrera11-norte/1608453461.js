export const medidas = { ancho: 10.1, fondo: 29.8, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa9643f, COP = 0xb0623f, DARK = 0x7a4530;
  const NEGRO = 0x1d1f21, VID = 0x7fa3a6, BLANCO = 0xd9d6cb, GRIS = 0x8f8f89;

  // ---------- perimeter brick wall ----------
  const muro = (a, b) => {
    caja(a, b, 0, 2.68, 0, 0.3, 'ladrillo', BR);
    caja(a, b, 0, 0.28, -0.04, 0.34, 'ladrillo', COP);        // soldier-course base
    caja(a, b, 2.68, 2.95, -0.05, 0.35, 'ladrillo', COP);     // soldier-course coping
    for (let x = a + 0.12; x < b - 0.03; x += 0.12)           // coping joints
      pano('frente', x, x + 0.012, 2.69, 2.94, -0.056, 'liso', DARK);
  };
  muro(0, 3.12);
  muro(5.3, 7.8);
  caja(7.55, 7.8, 0.28, 2.68, -0.03, 0.33, 'ladrillo', BR2);  // end pier

  // ---------- tower shaft under the cabin ----------
  caja(2.6, 5.2, 0, 2.77, 0.3, 1.8, 'ladrillo', BR);
  caja(3.12, 5.3, 0, 2.77, 0.1, 0.3, 'ladrillo', BR2);        // recessed panel
  caja(3.12, 3.3, 0, 2.77, -0.05, 0.1, 'ladrillo', BR);       // left pilaster
  caja(5.02, 5.3, 0, 2.77, -0.05, 0.1, 'ladrillo', BR);       // right pilaster
  caja(3.3, 5.02, 0, 0.28, 0.02, 0.1, 'ladrillo', COP);
  // rear access door
  caja(3.4, 4.3, 0, 2.1, 1.8, 1.85, 'metal', 0x3a3f42);

  // ---------- cabin, projecting, with chamfered left corner ----------
  const y0 = 2.65, y1 = 5.95;
  caja(3.2, 5.3, y0, y1 - 0.01, -0.45, 1.9, 'ladrillo', BR);
  caja(2.5, 3.2, y0 + 0.01, y1 - 0.02, 0.35, 1.9, 'ladrillo', BR);
  cuad([2.5, y0, 0.35], [3.2, y0, -0.45], [3.2, y1, -0.45], [2.5, y1, 0.35], 'ladrillo', BR2);
  cuad([3.2, y1, -0.45], [2.5, y1, 0.35], [2.5, y1, 1.9], [3.2, y1, 1.9], 'concreto', GRIS);
  cuad([3.2, y0, -0.45], [2.5, y0, 0.35], [2.5, y0, 1.9], [3.2, y0, 1.9], 'concreto', 0x4d3a32);
  techo(3.2, 5.3, -0.45, 1.9, y1, 'concreto', GRIS);
  // dark soffit of the overhang
  caja(3.25, 5.25, 2.6, 2.66, -0.4, 0.1, 'concreto', 0x4d3a32);

  // point on the chamfer: t along it, d outwards
  const ch = (t, y, d) => [2.5 + 0.7 * t - 0.753 * d, y, 0.35 - 0.8 * t - 0.659 * d];
  const chQ = (t0, t1, a, b, d, m, c) =>
    cuad(ch(t0, a, d), ch(t1, a, d), ch(t1, b, d), ch(t0, b, d), m, c);

  // soldier courses at the cabin top and bottom
  const banda = (a, b, c) => {
    caja(3.2, 5.33, a, b, -0.48, -0.45, 'ladrillo', c);
    caja(5.3, 5.33, a, b, -0.45, 1.93, 'ladrillo', c);
    caja(2.47, 5.33, a, b, 1.9, 1.93, 'ladrillo', c);
    caja(2.47, 2.5, a, b, 0.35, 1.9, 'ladrillo', c);
    chQ(0, 1, a, b, 0.03, 'ladrillo', c);
    for (let x = 3.32; x < 5.28; x += 0.12)
      pano('frente', x, x + 0.012, a + 0.01, b - 0.01, -0.486, 'liso', DARK);
  };
  banda(5.71, 5.96, COP);
  banda(2.65, 2.9, COP);

  // cabin windows
  ventana('frente', 3.86, 5.18, 4.47, 5.68, -0.45, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 3, ny: 1});
  chQ(0.12, 0.9, 4.42, 5.68, 0.012, 'metal', NEGRO);
  chQ(0.19, 0.83, 4.49, 5.62, 0.025, 'vidrio', 0x9cc0bf);
  ventana('izq', 0.5, 1.6, 4.47, 5.68, 2.5, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
  ventana('der', 0.0, 0.9, 4.47, 5.68, 5.3, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
  ventana('fondo', 3.3, 4.6, 4.47, 5.68, 1.9, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
  // brick sill
  caja(3.8, 5.24, 4.38, 4.47, -0.5, -0.45, 'ladrillo', COP);
  // floodlight below the front window
  caja(4.45, 4.62, 4.2, 4.38, -0.58, -0.45, 'metal', 0xc9cccb);
  pano('frente', 4.47, 4.6, 4.22, 4.36, -0.586, 'vidrio', 0xe6ebe8);
  // dark downpipe on the left rear corner
  caja(2.42, 2.5, 2.9, 5.7, 1.72, 1.8, 'metal', NEGRO);
  // small roof equipment
  caja(3.25, 3.55, 5.95, 6.08, -0.2, 0.1, 'metal', 0x3b3a38);

  // ---------- camera mast ----------
  caja(5.33, 5.41, 2.9, 7.8, 1.1, 1.18, 'metal', 0x24282b);
  caja(5.3, 5.44, 3.4, 3.48, 1.07, 1.21, 'metal', 0x24282b);
  caja(5.3, 5.44, 5.3, 5.38, 1.07, 1.21, 'metal', 0x24282b);
  caja(5.05, 5.41, 7.52, 7.58, 1.11, 1.17, 'metal', 0x3a3e40);
  caja(5.02, 5.2, 7.3, 7.52, 1.05, 1.23, 'metal', 0xd2d4d2);
  caja(5.05, 5.17, 7.2, 7.3, 1.08, 1.2, 'vidrio', 0x22272a);
  caja(5.31, 5.43, 7.7, 7.9, 1.08, 1.2, 'metal', 0x4a4e50);

  // ---------- fence with brick piers ----------
  caja(7.8, 10.1, 0, 0.32, 0, 0.3, 'ladrillo', COP);
  caja(7.8, 10.1, 2.68, 2.95, -0.05, 0.35, 'ladrillo', COP);
  for (let x = 7.92; x < 10.08; x += 0.12)
    pano('frente', x, x + 0.012, 2.69, 2.94, -0.056, 'liso', DARK);
  caja(8.35, 8.67, 0, 2.68, -0.03, 0.33, 'ladrillo', BR);
  caja(9.78, 10.1, 0, 2.68, -0.03, 0.33, 'ladrillo', BR);
  const reja = (a, b, n) => {
    caja(a, b, 0.42, 0.48, 0.12, 0.18, 'metal', NEGRO);
    caja(a, b, 2.42, 2.48, 0.12, 0.18, 'metal', NEGRO);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.018, x + 0.018, 0.32, 2.68, 0.13, 0.17, 'metal', NEGRO);
    }
  };
  reja(7.8, 8.35, 5);
  reja(8.67, 9.78, 11);
  caja(9.1, 9.35, 1.5, 1.8, 0.1, 0.13, 'metal', 0x6d7274);    // small plaque

  // ---------- paved path joining tower and rear shed ----------
  caja(3.2, 4.5, 0, 0.06, 1.8, 16, 'concreto', 0x8d8780);

  // ---------- low white shed with grey gabled roof ----------
  const sx0 = 0.4, sx1 = 9.7, sz0 = 16, sz1 = 29.4, zm = 22.7, al = 3.0, cu = 4.5;
  caja(sx0, sx1, 0, al, sz0, sz1, 'liso', BLANCO);
  for (const x of [sx0, sx1]) {
    cuad([x, al, sz0], [x, al, zm], [x, cu, zm], [x, al + 0.02, sz0], 'liso', BLANCO);
    cuad([x, al, zm], [x, al, sz1], [x, al + 0.02, sz1], [x, cu, zm], 'liso', BLANCO);
  }
  const caida = (cu - al) / (zm - sz0);
  const ya = al - caida * 0.3 + 0.03;
  inclinado(sx0 - 0.2, sx1 + 0.2, ya, sz0 - 0.3, cu + 0.03, zm, 'metal', 0x9a9a94);
  inclinado(sx0 - 0.2, sx1 + 0.2, cu + 0.03, zm, ya, sz1 + 0.3, 'metal', 0x9a9a94);
  caja(sx0 - 0.2, sx1 + 0.2, cu - 0.03, cu + 0.09, zm - 0.12, zm + 0.12, 'metal', 0x85857f);
  caja(sx0, sx1, al - 0.16, al - 0.02, sz0 - 0.12, sz0, 'metal', 0x777873);
  caja(sx0, sx1, al - 0.16, al - 0.02, sz1, sz1 + 0.12, 'metal', 0x777873);
  caja(sx0 - 0.03, sx1 + 0.03, 0, 0.3, sz0 - 0.03, sz1 + 0.03, 'ladrillo', BR2);
  // shed openings
  caja(3.4, 4.4, 0, 2.15, sz0 - 0.06, sz0, 'metal', 0x555b5e);
  ventana('frente', 0.9, 2.9, 1.1, 2.3, sz0, {vidrio: VID, marco: 0x55595b, nx: 3, ny: 1});
  ventana('frente', 4.9, 6.9, 1.1, 2.3, sz0, {vidrio: VID, marco: 0x55595b, nx: 3, ny: 1});
  ventana('frente', 7.3, 9.3, 1.1, 2.3, sz0, {vidrio: VID, marco: 0x55595b, nx: 3, ny: 1});
  rejilla(sx0, sx1, 1.1, 2.3, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, sz1, {vidrio: VID, marco: 0x55595b, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  rejilla(sz0, sz1, 1.1, 2.3, 4, 1, (a0, a1, b0, b1) => {
    ventana('izq', a0, a1, b0, b1, sx0, {vidrio: VID, marco: 0x55595b, nx: 2, ny: 1});
    ventana('der', a0, a1, b0, b1, sx1, {vidrio: VID, marco: 0x55595b, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
}
