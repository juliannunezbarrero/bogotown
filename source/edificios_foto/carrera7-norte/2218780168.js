export const medidas = { ancho: 14.0, fondo: 17.4, alto: 9.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5df, CREMA = 0xd9d5c9, GRIS = 0x8d9296, GRIS2 = 0x7b8186;
  const LAD = 0xa4553b, TEJA = 0x8c3a33, REJA = 0xf0f0ec, OSC = 0x34373a, VID = 0x55626b;
  const XR = 13.88, ZR = 8.9;

  // ---------- main volumes ----------
  caja(0, 4.3, 0, 5.2, 3.0, 14.2, 'liso', BLANCO);
  caja(4.3, 6.8, 0, 5.2, 5.6, 14.2, 'liso', CREMA);
  caja(6.8, 10.3, 0, 5.2, 5.6, 17.2, 'liso', CREMA);
  caja(10.3, XR, 0, 5.5, 2.6, 17.2, 'liso', BLANCO);
  // slab and ceiling of the recessed upper gallery
  caja(4.3, 10.3, 2.6, 2.8, 3.9, 5.6, 'liso', BLANCO);
  caja(4.3, 10.3, 5.05, 5.25, 3.0, 5.6, 'liso', BLANCO);
  // fascias under the eaves
  caja(0, 10.3, 5.15, 5.42, 2.92, 3.06, 'liso', BLANCO);
  caja(10.3, XR, 5.4, 5.68, 2.52, 2.66, 'liso', BLANCO);

  // ---------- corrugated roofs ----------
  function tejado(x0, x1, zf, yf, yr, zb, yb, base, zw) {
    const n = Math.round((x1 - x0) / 0.3), d = (x1 - x0) / n, h = 0.05;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, yf, zf], [m, yf + h, zf], [m, yr + h, ZR], [a, yr, ZR], 'metal', GRIS);
      cuad([m, yf + h, zf], [b, yf, zf], [b, yr, ZR], [m, yr + h, ZR], 'metal', GRIS2);
      cuad([a, yr, ZR], [m, yr + h, ZR], [m, yb + h, zb], [a, yb, zb], 'metal', GRIS);
      cuad([m, yr + h, ZR], [b, yr, ZR], [b, yb, zb], [m, yb + h, zb], 'metal', GRIS2);
    }
    // gable ends
    const yw = yf + (yr - yf) * (zw - zf) / (ZR - zf);
    for (const x of [x0 + 0.01, x1 - 0.01]) {
      cuad([x, base, zw], [x, base, ZR], [x, yr, ZR], [x, yw, zw], 'liso', CREMA);
      cuad([x, base, ZR], [x, base, zb - 0.05], [x, yb, zb - 0.05], [x, yr, ZR], 'liso', CREMA);
    }
    // closing strip at the back
    pano('fondo', x0, x1, base, yb + 0.01, zb - 0.05, 'liso', CREMA);
    caja(x0, x1, yr + 0.02, yr + 0.1, ZR - 0.15, ZR + 0.15, 'metal', GRIS2);
  }
  tejado(0, 6.8, 2.5, 5.35, 6.8, 14.28, 5.4, 5.15, 3.0);
  tejado(6.8, 10.3, 2.5, 5.35, 6.8, 17.3, 5.4, 5.15, 3.0);
  tejado(10.3, XR, 2.1, 5.6, 7.05, 17.3, 5.65, 5.45, 2.6);

  // raised rear roof section on the left
  caja(1.6, 6.0, 5.2, 6.85, 9.2, 12.2, 'liso', CREMA);
  for (let i = 0; i < 15; i++) {
    const a = 1.5 + i * 4.6 / 15, d = 4.6 / 15;
    cuad([a, 6.85, 9.0], [a + d / 2, 6.9, 9.0], [a + d / 2, 7.45, 12.3], [a, 7.4, 12.3], 'metal', GRIS);
    cuad([a + d / 2, 6.9, 9.0], [a + d, 6.85, 9.0], [a + d, 7.4, 12.3], [a + d / 2, 7.45, 12.3], 'metal', GRIS2);
  }
  caja(1.6, 6.0, 6.8, 7.38, 12.1, 12.2, 'liso', CREMA);
  for (const x of [1.6, 6.0])
    cuad([x, 6.8, 9.2], [x, 6.8, 12.2], [x, 7.38, 12.2], [x, 6.88, 9.2], 'liso', CREMA);

  // water tanks
  caja(10.5, 13.2, 6.0, 7.3, 9.6, 10.9, 'concreto', 0x9a958c);
  for (let i = 0; i < 3; i++) {
    const x = 10.55 + i * 0.88;
    caja(x, x + 0.78, 7.3, 7.95, 9.7, 10.7, 'concreto', 0x5e5d59);
    caja(x - 0.03, x + 0.81, 7.95, 8.03, 9.67, 10.73, 'concreto', 0x74736e);
  }
  caja(0.15, 1.15, 6.0, 6.95, 9.6, 10.6, 'liso', CREMA);
  caja(0.2, 1.1, 6.95, 7.65, 9.65, 10.55, 'liso', 0x25282b);
  caja(0.35, 0.95, 7.65, 7.75, 9.8, 10.4, 'liso', 0x303336);

  // TV antennas
  for (const [x, top] of [[11.9, 8.95], [10.42, 8.3]]) {
    caja(x, x + 0.04, 6.7, top, 9.0, 9.04, 'metal', 0x777b7e);
    caja(x - 0.6, x + 0.64, top - 0.12, top - 0.09, 9.0, 9.03, 'metal', 0x777b7e);
    caja(x - 0.4, x + 0.44, top - 0.42, top - 0.39, 9.0, 9.03, 'metal', 0x777b7e);
  }
  caja(13.6, 13.64, 5.6, 6.7, 2.7, 2.74, 'metal', 0x666a6d);
  caja(13.54, 13.7, 6.65, 6.8, 2.64, 2.8, 'metal', 0x4a4d50);

  // ---------- diagonal lattice ----------
  function celosia(x0, x1, y0, y1, z, s, col) {
    const w = 0.035, W = x1 - x0 - w, H = y1 - y0;
    for (let c = -H + s / 2; c < W; c += s) {
      const t0 = Math.max(0, -c), t1 = Math.min(H, W - c);
      if (t1 - t0 < 0.05) continue;
      const a = x0 + c + t0, b = x0 + c + t1;
      cuad([a, y0 + t0, z], [a + w, y0 + t0, z], [b + w, y0 + t1, z], [b, y0 + t1, z], 'metal', col);
      cuad([a, y1 - t0, z], [a + w, y1 - t0, z], [b + w, y1 - t1, z], [b, y1 - t1, z], 'metal', col);
    }
    caja(x0, x1, y0, y0 + 0.05, z - 0.02, z + 0.02, 'metal', col);
    caja(x0, x1, y1 - 0.05, y1, z - 0.02, z + 0.02, 'metal', col);
    caja(x0, x0 + 0.05, y0, y1, z - 0.02, z + 0.02, 'metal', col);
    caja(x1 - 0.05, x1, y0, y1, z - 0.02, z + 0.02, 'metal', col);
  }

  // ---------- upper floor, front ----------
  // left volume: window with white grille and tan curtains
  ventana('frente', 1.0, 3.0, 3.6, 4.8, 3.0, {vidrio: 0x9a8a72, marco: REJA, nx: 6, ny: 3});
  caja(0.9, 3.1, 3.5, 3.6, 2.9, 3.0, 'liso', BLANCO);
  // recessed gallery
  ventana('frente', 4.8, 6.8, 3.6, 4.85, 5.6, {vidrio: VID, marco: REJA, nx: 7, ny: 3});
  caja(7.2, 8.15, 2.8, 4.9, 5.53, 5.6, 'liso', 0xf1f0eb);
  caja(7.3, 8.05, 2.85, 4.8, 5.5, 5.53, 'liso', 0xd2d0c8);
  ventana('frente', 8.5, 10.0, 3.5, 4.85, 5.6, {vidrio: VID, marco: REJA, nx: 4, ny: 2});
  // white slatted balcony parapet
  caja(4.3, 6.95, 2.8, 3.6, 3.92, 3.98, 'liso', BLANCO);
  for (let x = 4.4; x < 6.9; x += 0.2)
    caja(x, x + 0.04, 2.8, 3.6, 3.89, 3.92, 'liso', 0xc9c8c2);
  caja(4.3, 6.95, 3.6, 3.67, 3.87, 4.01, 'liso', REJA);
  // lattice screen enclosing the right part of the gallery
  celosia(8.45, 10.3, 2.8, 5.05, 3.95, 0.36, REJA);
  caja(8.4, 8.5, 2.8, 5.05, 3.9, 4.0, 'liso', REJA);

  // right volume: large curtained window with grille
  ventana('frente', 10.8, 13.5, 3.35, 5.0, 2.6, {vidrio: 0x9daebb, marco: REJA, nx: 4, ny: 1});
  caja(10.7, 13.6, 3.2, 3.32, 2.28, 2.6, 'liso', BLANCO);
  baranda('frente', 10.75, 13.55, 3.32, 2.34, {alto: 0.65, color: REJA, cada: 0.13});
  celosia(10.75, 11.4, 3.32, 5.05, 2.4, 0.3, REJA);
  celosia(13.1, 13.55, 3.32, 5.05, 2.4, 0.3, REJA);
  caja(10.75, 13.55, 5.0, 5.08, 2.36, 2.6, 'metal', REJA);

  // ---------- brick staircase ----------
  const N = 15, zs = 0.68, ze = 3.9, dz = (ze - zs) / N, dy = 2.8 / N;
  for (let i = 0; i < N; i++)
    caja(7.1, 8.3, 0, (i + 1) * dy, zs + i * dz, zs + (i + 1) * dz, 'ladrillo', LAD);
  function antepecho(x0, x1) {
    const ya = 0.75, yb = 3.55;
    for (const x of [x0, x1])
      cuad([x, 0, zs], [x, 0, ze], [x, yb, ze], [x, ya, zs], 'liso', BLANCO);
    pano('frente', x0, x1, 0, ya, zs, 'liso', BLANCO);
    pano('fondo', x0, x1, 0, yb, ze, 'liso', BLANCO);
    const a = x0 - 0.03, b = x1 + 0.03, t = 0.08;
    cuad([a, ya + t, zs], [b, ya + t, zs], [b, yb + t, ze], [a, yb + t, ze], 'ladrillo', LAD);
    for (const x of [a, b])
      cuad([x, ya, zs], [x, yb, ze], [x, yb + t, ze], [x, ya + t, zs], 'ladrillo', LAD);
    pano('frente', a, b, ya, ya + t, zs, 'ladrillo', LAD);
  }
  antepecho(6.95, 7.1);
  antepecho(8.3, 8.45);

  // ---------- ground floor ----------
  // left volume
  ventana('frente', 0.7, 2.3, 1.0, 2.2, 3.0, {vidrio: VID, marco: REJA, nx: 5, ny: 3});
  caja(2.9, 3.8, 0, 2.15, 2.94, 3.0, 'liso', 0x6b4a35);
  caja(3.0, 3.7, 0.1, 2.05, 2.91, 2.94, 'liso', 0x7d5840);
  // carport under the gallery
  caja(4.5, 6.8, 0, 2.3, 5.52, 5.6, 'metal', OSC);
  for (let i = 1; i < 8; i++)
    caja(4.5 + i * 0.2875, 4.53 + i * 0.2875, 0, 2.3, 5.48, 5.52, 'metal', 0x565b5f);
  inclinado(4.3, 6.95, 2.4, 2.7, 2.65, 3.9, 'metal', 0x6f7478);
  caja(4.3, 6.95, 2.34, 2.41, 2.68, 2.74, 'metal', 0x565b5f);
  caja(4.32, 4.42, 0, 2.4, 2.7, 2.8, 'metal', OSC);
  // space below the lattice
  caja(8.7, 9.5, 0, 2.15, 5.53, 5.6, 'liso', REJA);
  ventana('frente', 9.6, 10.2, 1.0, 2.15, 5.6, {vidrio: VID, marco: REJA, nx: 2, ny: 3});
  celosia(8.5, 9.35, 0, 2.6, 3.95, 0.3, REJA);
  // right volume
  caja(10.6, 11.5, 0, 2.1, 2.54, 2.6, 'liso', 0x7a6248);
  caja(10.7, 11.4, 0.1, 2.0, 2.51, 2.54, 'liso', 0x8c7356);
  ventana('frente', 11.9, 13.5, 0.9, 2.1, 2.6, {vidrio: VID, marco: REJA, nx: 5, ny: 3});
  caja(11.8, 13.6, 0.8, 0.9, 2.5, 2.6, 'liso', CREMA);

  // red canopy over the ground floor, with ribs and posts
  inclinado(8.45, XR, 2.35, 1.0, 2.8, 2.6, 'metal', TEJA);
  cuad([8.45, 2.33, 1.0], [XR, 2.33, 1.0], [XR, 2.78, 2.6], [8.45, 2.78, 2.6], 'metal', 0x6d302b);
  caja(8.45, 10.3, 2.73, 2.81, 2.6, 3.9, 'metal', TEJA);
  for (let i = 0; i < 19; i++) {
    const x = 8.47 + i * 0.295;
    cuad([x, 2.38, 1.0], [x + 0.09, 2.38, 1.0], [x + 0.09, 2.83, 2.6], [x, 2.83, 2.6], 'metal', 0xa54a40);
  }
  caja(8.45, XR, 2.27, 2.37, 1.0, 1.08, 'metal', TEJA);
  for (const x of [8.5, 10.3, 12.1, XR - 0.1])
    caja(x, x + 0.09, 0, 2.3, 1.0, 1.09, 'metal', OSC);

  // ---------- back facade (inferred) ----------
  for (const y of [0.95, 3.6]) {
    ventana('fondo', 0.9, 2.5, y, y + 1.2, 14.2, {vidrio: VID, marco: REJA, nx: 3});
    ventana('fondo', 4.2, 5.8, y, y + 1.2, 14.2, {vidrio: VID, marco: REJA, nx: 3});
    ventana('fondo', 7.6, 9.4, y, y + 1.2, 17.2, {vidrio: VID, marco: REJA, nx: 3});
    ventana('fondo', 11.3, 13.1, y, y + 1.2, 17.2, {vidrio: VID, marco: REJA, nx: 3});
  }
  caja(2.95, 3.8, 0, 2.1, 14.2, 14.25, 'metal', 0x6d7376);
  caja(9.75, 10.6, 0, 2.1, 17.2, 17.25, 'metal', 0x6d7376);

  // side facades remain blank party walls, with a grey weathered base on the left
  pano('izq', 3.0, 14.2, 0, 0.5, 0, 'concreto', 0xa7a49c);
}
