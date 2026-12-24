export const medidas = { ancho: 9.1, fondo: 24.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdc3ae, BEIGE = 0xb9ad96, BLANCO = 0xe9e7e1, OCRE = 0xc4a55c, OCRE2 = 0xa88a45;
  const MADERA = 0x7a5a3c, ROJO = 0x8a4a3a, LADR = 0xb0654a, VID = 0x3b4448, TEJA = 0x8f7f70;
  const L = 0.02, R = 8.98, Y0 = 0.6, Y1 = 3.2, YT = 6.2;

  // ---------- main volumes ----------
  caja(L, R, 0, Y0, 0.12, 17.85, 'concreto', 0xa79c8b);
  caja(L, 5.1, Y0, Y1, 0.3, 17.85, 'liso', CREMA);
  caja(5.1, 6.4, Y0, Y1, 1.4, 17.85, 'liso', CREMA);
  caja(6.4, R, Y0, Y1, 0.3, 17.85, 'liso', BLANCO);
  caja(L, 6.4, Y1, YT, 1.0, 17.85, 'liso', CREMA);
  caja(6.4, R, Y1, YT, 0.4, 17.85, 'liso', CREMA);
  // left party wall closing the balcony
  caja(L, 0.2, Y0, YT, 0.12, 1.0, 'liso', BLANCO);
  // rear wing
  caja(L, 3.88, 0, 5.6, 17.85, 24.4, 'liso', BLANCO);
  caja(L, 3.88, 5.6, 5.75, 17.85, 24.4, 'concreto', BEIGE);

  // ---------- curved bands (balcony and canopy) ----------
  function banda(x0, x1, y0, y1, fz, zb, col, n) {
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      const za = fz(a), zc = fz(b);
      cuad([a, y0, za], [b, y0, zc], [b, y1, zc], [a, y1, za], 'concreto', col);
      cuad([a, y1, za], [b, y1, zc], [b, y1, zb], [a, y1, zb], 'concreto', col);
      cuad([a, y0, za], [b, y0, zc], [b, y0, zb], [a, y0, zb], 'liso', col);
    }
    cuad([x0, y0, fz(x0)], [x0, y0, zb], [x0, y1, zb], [x0, y1, fz(x0)], 'concreto', col);
    cuad([x1, y0, fz(x1)], [x1, y0, zb], [x1, y1, zb], [x1, y1, fz(x1)], 'concreto', col);
  }
  const zCan = x => { const t = (x - 3.2) / 3.2; return -0.55 - 0.8 * t * t; };
  const zBal = x => { const t = (x - 3.2) / 3.9; return -0.2 - 0.4 * t * t; };

  // roof canopy with deep fascia
  banda(L, 6.4, 5.65, 6.55, zCan, 1.05, CREMA, 14);
  banda(L, 6.4, 6.55, 6.63, x => zCan(x) - 0.05, 1.05, BEIGE, 14);
  caja(6.4, R, 5.8, 6.5, -0.1, 1.05, 'concreto', CREMA);
  caja(6.4, R, 6.5, 6.58, -0.15, 1.05, 'concreto', BEIGE);

  // balcony: slab, recessed band, parapet and planter
  banda(L, 7.1, 3.0, 3.3, zBal, 1.05, BEIGE, 12);
  banda(L, 7.1, 3.3, 3.45, x => zBal(x) + 0.14, 1.05, 0x8d8271, 12);
  banda(L, 7.1, 3.45, 3.85, x => zBal(x) - 0.06, 0.25, CREMA, 12);
  for (let i = 0; i < 12; i++) {
    const a = 0.3 + i * 0.52;
    const z = zBal(a + 0.22) + 0.08;
    caja(a, a + 0.44, 3.83, 3.97, z, z + 0.16, 'liso', i % 3 === 1 ? 0x5d6d3a : 0x9c4436);
  }

  // ---------- upper floor openings ----------
  ventana('frente', 0.55, 2.85, 3.6, 5.45, 1.0, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 4, ny: 1});
  ventana('frente', 3.45, 5.1, 3.6, 5.45, 1.0, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 3, ny: 1});
  caja(5.4, 6.15, 3.5, 5.45, 0.94, 1.02, 'liso', 0xa5523a);
  ventana('frente', 6.75, 7.35, 4.3, 5.4, 0.4, {vidrio: VID, marco: MADERA, nx: 1, ny: 2});
  ventana('frente', 7.8, 8.55, 4.3, 5.4, 0.4, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});

  // hanging lanterns below the canopy
  for (const lx of [1.4, 5.6]) {
    caja(lx - 0.015, lx + 0.015, 5.3, 5.67, -0.1, -0.07, 'metal', 0x2a2623);
    caja(lx - 0.13, lx + 0.13, 5.06, 5.32, -0.215, 0.045, 'metal', 0x3a332d);
  }

  // ---------- ground floor: ochre garage gate ----------
  pano('frente', 0.3, 5.0, Y0, 3.0, 0.28, 'vidrio', 0x4a4a42);
  caja(0.3, 5.0, 2.88, 3.0, 0.16, 0.3, 'metal', OCRE);
  caja(0.3, 5.0, 2.4, 2.5, 0.16, 0.3, 'metal', OCRE);
  caja(0.3, 5.0, Y0, 1.2, 0.18, 0.3, 'metal', OCRE);
  rejilla(0.3, 5.0, Y0, 3.0, 6, 1, (a0, a1, y0, y1) => {
    caja(a0, a0 + 0.08, y0, y1, 0.14, 0.3, 'metal', OCRE2);
    caja(a1 - 0.08, a1, y0, y1, 0.14, 0.3, 'metal', OCRE2);
    const w = a1 - a0 - 0.16;
    for (let k = 1; k <= 4; k++) {
      const c = a0 + 0.08 + w * k / 5;
      caja(c - 0.032, c + 0.032, 1.18, 2.9, 0.19, 0.3, 'metal', OCRE);
    }
  });

  // recessed entrance
  caja(5.25, 6.05, Y0, 2.75, 1.33, 1.42, 'liso', MADERA);
  ventana('frente', 5.4, 5.9, 1.5, 2.55, 1.33, {vidrio: VID, marco: OCRE, nx: 2, ny: 2});
  pano('frente', 5.25, 6.25, 2.8, 3.1, 1.38, 'vidrio', VID);

  // white wall on the right
  caja(6.4, R, Y0, 0.85, 0.24, 0.32, 'liso', LADR);
  caja(6.65, 6.95, 2.0, 2.2, 0.26, 0.31, 'liso', 0x4b4a46);
  caja(7.1, R, 3.05, 3.2, 0.1, 0.32, 'concreto', BEIGE);

  // ---------- ramp, steps and front planter ----------
  inclinado(0.2, 4.95, 0.02, -1.45, Y0, 0.14, 'ladrillo', ROJO);
  caja(L, 0.2, 0, 0.72, -1.45, 0.14, 'liso', BLANCO);
  caja(L, 0.22, 0.72, 0.79, -1.45, 0.14, 'ladrillo', LADR);
  caja(4.95, 5.15, 0, 0.72, -1.45, 0.14, 'liso', BLANCO);
  caja(4.93, 5.17, 0.72, 0.79, -1.45, 0.14, 'ladrillo', LADR);
  for (let s = 0; s < 4; s++) {
    caja(5.15, 6.4, 0, 0.15 * (s + 1), -1.1 + s * 0.3, 0.14, 'ladrillo', ROJO);
  }
  caja(6.4, R, 0, 0.6, -1.4, 0.14, 'liso', BLANCO);
  caja(6.4, R, 0.6, 0.67, -1.4, -1.2, 'ladrillo', LADR);
  caja(6.4, 6.6, 0.6, 0.67, -1.2, 0.14, 'ladrillo', LADR);
  techo(6.6, R, -1.2, 0.14, 0.62, 'liso', 0x5f7f3a);

  // ---------- low pitched roof ----------
  inclinado(L, R, 6.25, 1.0, 7.0, 9.4, 'liso', TEJA);
  inclinado(L, R, 7.0, 9.4, 6.25, 17.85, 'liso', TEJA);
  for (const x of [L, R]) {
    cuad([x, 6.18, 1.0], [x, 6.18, 9.4], [x, 7.0, 9.4], [x, 6.25, 1.0], 'liso', BLANCO);
    cuad([x, 6.18, 9.4], [x, 6.18, 17.85], [x, 6.25, 17.85], [x, 7.0, 9.4], 'liso', BLANCO);
  }
  caja(L, R, 6.05, 6.27, 17.7, 17.88, 'concreto', BEIGE);
  caja(L, R, 6.96, 7.05, 9.28, 9.52, 'liso', 0x7c6c5e);
  // water tank on its base
  caja(0.15, 1.35, 6.2, 6.95, 2.0, 3.2, 'concreto', BEIGE);
  caja(0.3, 1.2, 6.95, 7.95, 2.15, 3.05, 'liso', 0x25282b);
  caja(0.22, 1.28, 7.95, 8.08, 2.07, 3.13, 'liso', 0x1d2022);
  caja(0.55, 0.95, 8.08, 8.18, 2.4, 2.8, 'liso', 0x25282b);

  // ---------- rear and courtyard facades ----------
  ventana('fondo', 4.4, 6.2, 3.9, 5.3, 17.85, {vidrio: VID, marco: 0xd8d5cd, nx: 3});
  ventana('fondo', 6.8, 8.4, 3.9, 5.3, 17.85, {vidrio: VID, marco: 0xd8d5cd, nx: 3});
  ventana('fondo', 4.4, 6.6, 0.75, 2.8, 17.85, {vidrio: VID, marco: 0xd8d5cd, nx: 3});
  ventana('fondo', 7.1, 8.4, 1.5, 2.8, 17.85, {vidrio: VID, marco: 0xd8d5cd, nx: 2});
  ventana('fondo', 1.0, 2.9, 3.6, 4.9, 24.4, {vidrio: VID, marco: 0xd8d5cd, nx: 3});
  ventana('fondo', 1.0, 2.9, 1.0, 2.4, 24.4, {vidrio: VID, marco: 0xd8d5cd, nx: 3});
  for (const z of [19.0, 21.7]) {
    ventana('der', z, z + 1.6, 3.6, 4.9, 3.88, {vidrio: VID, marco: 0xd8d5cd, nx: 2});
    ventana('der', z, z + 1.6, 1.0, 2.4, 3.88, {vidrio: VID, marco: 0xd8d5cd, nx: 2});
  }
}
