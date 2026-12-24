export const medidas = { ancho: 25.9, fondo: 28.8, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8755f, BR2 = 0x96634f, BRG = 0x9a604b, CREMA = 0xcfc3a6, CORN = 0xd8d2c2;
  const NEGRO = 0x1d1e20, MARCO = 0x4a4038, VID = 0x6f7f8a, VOSC = 0x3c464c, CORT = 0x9aa3a3;
  const BLANCO = 0xd2cec4, TECHO = 0x85827c, MACETA = 0xa4543a, VERDE = 0x4d6b36;
  const Y0 = 3.2, H = 2.8, YT = 21.2, N = 6;
  const yv = k => 4.2 + H * k; // sill of each upper storey

  // ---------- ground floor, set back under the overhang ----------
  caja(3.9, 23.5, 0, Y0, 0.8, 25.3, 'ladrillo', BRG);
  caja(23.5, 25.4, 0, Y0, 6.4, 21.0, 'ladrillo', BRG);
  caja(0.4, 23.8, 0, Y0, 25.3, 28.4, 'ladrillo', BRG);
  caja(3.85, 23.55, 0, 0.45, 0.74, 1.0, 'concreto', 0x77736a);

  // ---------- upper volumes ----------
  caja(3.6, 23.6, Y0, YT, 1.8, 25.2, 'ladrillo', BR);
  caja(11.7, 24.1, Y0, YT, 0, 1.8, 'ladrillo', BR);
  caja(3.6, 4.2, Y0, YT, 0, 1.8, 'ladrillo', BR);
  caja(23.6, 25.7, Y0, YT, 6, 21.2, 'ladrillo', BR);
  caja(23.6, 24.0, Y0, YT, 21.2, 25.2, 'ladrillo', BR);
  caja(0.15, 24.0, Y0, YT, 25.2, 28.6, 'ladrillo', BR);
  // brick bands between the balconies
  for (let k = 0; k <= N; k++) {
    const a = k === 0 ? Y0 : yv(k) - 1.0;
    const b = k === N ? YT : yv(k);
    caja(4.2, 11.7, a, b, 0, 1.8, 'ladrillo', BR);
    // soldier courses
    if (k < N) pano('frente', 3.62, 15.4, b - 0.22, b - 0.01, -0.015, 'ladrillo', BR2);
    if (k > 0) pano('frente', 3.62, 15.4, a + 0.01, a + 0.22, -0.015, 'ladrillo', BR2);
  }
  pano('frente', 3.62, 24.08, Y0, Y0 + 0.24, -0.02, 'ladrillo', BR2);
  pano('der', 0.02, 1.78, Y0, Y0 + 0.24, 24.12, 'ladrillo', BR2);
  pano('der', 6.02, 21.18, Y0, Y0 + 0.24, 25.72, 'ladrillo', BR2);
  pano('izq', 0.02, 25.18, Y0, Y0 + 0.24, 3.58, 'ladrillo', BR2);

  // ---------- main facade, upper storeys ----------
  for (let k = 0; k < N; k++) {
    const y = yv(k), t = y + 1.8;
    if (k < 4) {
      // open balcony: pale back wall, ceiling, sliding doors
      pano('frente', 4.2, 11.7, y, t, 1.78, 'liso', k === 1 ? 0x94816f : BLANCO);
      caja(4.2, 11.7, t - 0.05, t, 0.12, 1.8, 'liso', 0xc9c6bd);
      ventana('frente', 5.0, 7.9, y, t - 0.25, 1.77, {vidrio: VOSC, marco: MARCO, nx: 3});
      ventana('frente', 8.1, 10.8, y, t - 0.2, 1.77, {vidrio: k === 1 ? 0x77736c : VOSC, marco: 0x6a5846, nx: 3});
      ventana('izq', 0.1, 1.65, y + 0.02, t - 0.08, 11.7, {vidrio: VOSC, marco: MARCO, nx: 2});
      if (k !== 1) {
        for (let i = 0; i < 8; i++) {
          if (k === 3 && i % 2) continue;
          const x = 4.6 + i * 0.88;
          caja(x, x + 0.6, y, y + 0.24, 0.2, 0.45, 'liso', MACETA);
          caja(x + 0.06, x + 0.54, y + 0.24, y + 0.42 + (i % 3) * 0.07, 0.22, 0.43, 'liso',
            k === 2 && i % 3 === 1 ? 0xb87a95 : VERDE);
        }
      }
    } else {
      // balconies enclosed with glass
      caja(4.2, 11.7, y, t, 0.32, 1.8, 'liso', 0x6d6860);
      ventana('frente', 4.2, 7.75, y, t, 0.31, {vidrio: k === 5 ? 0x9aa6ab : VID, marco: MARCO, nx: 2});
      ventana('frente', 7.75, 11.7, y, t, 0.31, {vidrio: VID, marco: MARCO, nx: 2});
    }
    baranda('frente', 4.2, 11.7, y, 0.06, {alto: 0.65, color: NEGRO, cada: 0.2});
    caja(4.2, 11.7, y + 0.42, y + 0.46, 0.04, 0.08, 'metal', NEGRO);

    // large picture window with narrow casement on its right
    const vg = [VOSC, CORT, 0x8494a2, 0x7a8ea6, 0x8595a0, 0xa4adb0][k];
    ventana('frente', 11.8, 14.72, y, t, -0.01, {vidrio: vg, marco: MARCO, grosor: 0.06, nx: k === 0 ? 3 : 2});
    ventana('frente', 14.72, 15.2, y, t, -0.01, {vidrio: vg, marco: MARCO, grosor: 0.06, ny: 2});
    if (k === 0) pano('frente', 11.9, 12.75, y + 0.07, t - 0.07, -0.03, 'liso', 0xaaa997);

    // french window with stone surround and iron balconet
    const b = y - 0.25, a0 = 16.95, a1 = 19.0;
    ventana('frente', a0, a1, b, t, -0.01, {vidrio: k === 1 ? 0x2c3338 : (k > 1 ? 0x77858c : VOSC), marco: 0x3c332c, nx: 3});
    caja(a0 - 0.22, a0, b + 0.75, t, -0.12, 0, 'liso', CREMA);
    caja(a1, a1 + 0.22, b + 0.75, t, -0.12, 0, 'liso', CREMA);
    caja(a0 - 0.3, a0 + 0.02, b + 0.7, b + 0.85, -0.14, 0, 'liso', CREMA);
    caja(a1 - 0.02, a1 + 0.3, b + 0.7, b + 0.85, -0.14, 0, 'liso', CREMA);
    caja(a0 - 0.28, a1 + 0.28, t, t + 0.2, -0.15, 0, 'liso', CREMA);
    caja(a0 + 0.4, a1 - 0.4, t + 0.2, t + 0.28, -0.14, 0, 'liso', CREMA);
    caja(a0 + 0.7, a1 - 0.7, t + 0.28, t + 0.35, -0.13, 0, 'liso', CREMA);
    caja(a0 - 0.05, a1 + 0.05, b - 0.06, b + 0.02, -0.24, 0, 'metal', NEGRO);
    baranda('frente', a0, a1, b + 0.02, -0.2, {alto: 0.8, color: NEGRO, cada: 0.16});
    caja(a0, a1, b + 0.55, b + 0.59, -0.22, -0.18, 'metal', NEGRO);
    caja(a0 - 0.02, a0 + 0.02, b + 0.76, b + 0.82, -0.22, 0, 'metal', NEGRO);
    caja(a1 - 0.02, a1 + 0.02, b + 0.76, b + 0.82, -0.22, 0, 'metal', NEGRO);
  }
  // signs on the glass and railing
  aviso('frente', 12.35, 13.65, yv(1) + 0.75, yv(1) + 1.15, -0.09, '311 599 8705', {fondo: 0xeeeeea, tinta: 0x1c1c1c});
  aviso('frente', 9.0, 11.0, yv(5) + 0.1, yv(5) + 0.52, 0.02, '302 2182653', {fondo: 0xb9a5a0, tinta: 0xc8322c});

  // corner window, fourth storey
  {
    const y = yv(2) + 0.2;
    ventana('frente', 22.6, 24.1, y, y + 1.3, -0.01, {vidrio: 0x9fb0b8, marco: MARCO, nx: 3});
    ventana('der', 0, 1.1, y, y + 1.3, 24.11, {vidrio: 0x9fb0b8, marco: MARCO});
  }

  // ---------- main facade, ground floor ----------
  ventana('frente', 6.27, 8.9, 0.75, 2.75, 0.79, {vidrio: CORT, marco: MARCO, nx: 4});
  ventana('frente', 15.2, 17.0, 0.75, 2.75, 0.79, {vidrio: CORT, marco: MARCO, nx: 3});
  ventana('frente', 17.25, 19.0, 0.75, 2.75, 0.79, {vidrio: CORT, marco: MARCO, nx: 3});
  ventana('frente', 22.7, 23.25, 2.0, 2.55, 0.79, {vidrio: VOSC, marco: NEGRO, nx: 2});
  aviso('frente', 20.0, 21.7, 2.78, 3.02, 0.77, 'CALLE 92', {fondo: BRG, tinta: 0x1c1512});
  for (const x of [12.8, 19.4, 22.4]) caja(x, x + 0.22, 3.05, Y0, 0.5, 0.62, 'metal', 0xd8d8d4);

  // ---------- right side ----------
  for (let k = 0; k < N; k++) {
    const y = yv(k), t = y + 1.6;
    ventana('der', 3.0, 4.6, y, t, 23.61, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 7.6, 10.2, y, t, 25.71, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 11.6, 12.6, y + 0.5, t, 25.71, {vidrio: VOSC, marco: MARCO});
    ventana('der', 14.0, 15.8, y - 0.2, t, 25.71, {vidrio: VID, marco: MARCO, nx: 2});
    baranda('der', 14.0, 15.8, y - 0.2, 25.78, {alto: 0.8, color: NEGRO, cada: 0.2});
    caja(25.7, 25.86, y - 0.27, y - 0.2, 13.95, 15.85, 'metal', NEGRO);
    ventana('der', 17.4, 20.0, y, t, 25.71, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 22.4, 24.0, y, t, 24.01, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('frente', 24.5, 25.7, yv(2) + 0.2, yv(2) + 1.5, 5.99, {vidrio: 0x9fb0b8, marco: MARCO, nx: 2});
  ventana('der', 2.6, 4.2, 1.0, 2.6, 23.51, {vidrio: VOSC, marco: MARCO, nx: 2});
  // side entrance
  ventana('der', 9.0, 11.8, 0.05, 2.6, 25.41, {vidrio: VOSC, marco: NEGRO, nx: 4});
  caja(25.4, 25.88, 2.7, 2.88, 8.7, 12.1, 'liso', CREMA);
  ventana('der', 14.0, 16.0, 0.9, 2.6, 25.41, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('der', 17.4, 20.0, 0.9, 2.6, 25.41, {vidrio: CORT, marco: MARCO, nx: 3});

  // ---------- left side ----------
  for (let k = 0; k < N; k++) {
    const y = yv(k), t = y + 1.6;
    ventana('izq', 3.0, 4.6, y, t, 3.59, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 7.0, 9.4, y, t, 3.59, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', 11.8, 12.8, y + 0.5, t, 3.59, {vidrio: VOSC, marco: MARCO});
    ventana('izq', 15.0, 17.4, y, t, 3.59, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', 20.0, 22.0, y, t, 3.59, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.0, 2.6, y, t, 25.19, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const z of [3, 7, 15, 20]) {
    ventana('izq', z, z + 1.9, 0.9, 2.6, 3.89, {vidrio: CORT, marco: MARCO, nx: 2});
  }

  // ---------- back ----------
  rejilla(1.0, 23.2, Y0, Y0 + H * N, 6, N, (a0, a1, y0, y1, i, j) => {
    const y = yv(j);
    const s = i % 3 === 2;
    ventana('fondo', a0 + (s ? 1.1 : 0.5), a1 - (s ? 1.1 : 0.5), y + (s ? 0.5 : 0), y + 1.6, 28.61,
      {vidrio: s ? VOSC : VID, marco: MARCO, nx: s ? 1 : 3});
  });
  for (const x of [2, 6.5, 14, 18.5]) {
    ventana('fondo', x, x + 2.2, 0.9, 2.6, 28.41, {vidrio: CORT, marco: MARCO, nx: 2});
  }
  caja(10.6, 11.8, 0, 2.3, 28.38, 28.46, 'metal', 0x4b4d4e);

  // ---------- roof, cornice ----------
  techo(3.6, 23.6, 1.8, 25.2, YT + 0.02, 'concreto', TECHO);
  techo(3.6, 24.1, 0, 1.8, YT + 0.02, 'concreto', TECHO);
  techo(23.6, 25.7, 6, 21.2, YT + 0.02, 'concreto', TECHO);
  techo(0.15, 24.0, 25.2, 28.6, YT + 0.02, 'concreto', TECHO);
  const corn = (x0, x1, z0, z1, ex0, ex1, ez0, ez1) => {
    caja(x0 - ex0 * 0.1, x1 + ex1 * 0.1, 20.95, 21.35, z0 - ez0 * 0.1, z1 + ez1 * 0.1, 'liso', 0xc6bda8);
    caja(x0 - ex0 * 0.18, x1 + ex1 * 0.18, 21.35, 21.6, z0 - ez0 * 0.18, z1 + ez1 * 0.18, 'liso', CORN);
  };
  corn(3.6, 24.1, 0, 0.25, 1, 1, 1, 0);        // front
  corn(23.85, 24.1, 0.25, 1.8, 0, 1, 0, 1);    // right return
  corn(23.35, 23.6, 1.8, 6, 0, 1, 0, 0);       // right recess
  corn(23.6, 25.7, 6, 6.25, 0, 1, 1, 0);       // wing front
  corn(25.45, 25.7, 6.25, 21.2, 0, 1, 0, 1);   // wing side
  corn(23.75, 24.0, 21.2, 28.35, 0, 1, 0, 0);  // rear right
  corn(0.18, 24.0, 28.35, 28.6, 1, 1, 0, 1);   // back
  corn(0.18, 0.43, 25.2, 28.35, 1, 0, 1, 0);   // rear left
  corn(0.43, 3.6, 25.2, 25.45, 0, 0, 1, 0);
  corn(3.6, 3.85, 0.25, 25.2, 1, 0, 0, 0);     // left

  // lift and stair volume on the roof
  caja(11.8, 16.2, YT, 23.6, 4.5, 10.5, 'ladrillo', BR);
  caja(11.65, 16.35, 23.6, 23.8, 4.35, 10.65, 'liso', CORN);
  ventana('der', 6.2, 7.8, 22.2, 23.1, 16.21, {vidrio: VOSC, marco: MARCO, nx: 2});
  caja(8, 11, YT, 22.5, 16, 19, 'concreto', 0x9a968d);
  caja(17.5, 18.7, YT, 22.0, 14, 15.2, 'metal', 0x9b9d9c);
}
