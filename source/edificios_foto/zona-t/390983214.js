export const medidas = { ancho: 12.1, fondo: 21, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c31, COSTILLA = 0x3f4147, MARCO = 0x1d1e21, BLANCO = 0xe4e4e1;
  const LOGO = 0xe9eaec, VID = 0x3c464c, VID2 = 0x2b3236, GRIS = 0xb9b8b3, CUB = 0x85857f;
  const F = 0.22, L = 3.1, R = 12.1, Y1 = 4.35, Y2 = 7.2, G = 0.42;

  // perimeter parapet around a roof
  function pretil(x0, x1, z0, z1, y0, y1, mat, col, t) {
    caja(x0, x1, y0, y1, z0, z0 + t, mat, col);
    caja(x0, x1, y0, y1, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, mat, col);
  }

  // ---------- VOLUMES ----------
  // ground floor, with recessed entrance in the middle bay
  caja(3.25, 6.1, 0, Y1, G, 9, 'liso', 0x35363a);
  caja(6.1, 9.1, 0, Y1, 1.2, 9, 'liso', 0x35363a);
  caja(9.1, R, 0, Y1, G, 9, 'liso', 0x35363a);
  caja(6.1, 9.1, 3.2, Y1, G, 1.2, 'liso', MARCO);
  cuad([6.1, 3.2, G], [9.1, 3.2, G], [9.1, 3.2, 1.2], [6.1, 3.2, 1.2], 'liso', 0xcfcfca);
  // upper black box
  caja(L, R, Y1, 6.85, F, 9, 'liso', NEGRO);
  pretil(L, R, F, 9, 6.85, Y2, 'liso', NEGRO, 0.18);
  techo(L + 0.18, R - 0.18, F + 0.18, 8.82, 6.87, 'concreto', CUB);
  cuad([L, Y1, F], [R, Y1, F], [R, Y1, 0.5], [L, Y1, 0.5], 'liso', MARCO);
  cuad([L, Y1, F], [3.3, Y1, F], [3.3, Y1, 2.6], [L, Y1, 2.6], 'liso', MARCO);
  // rear hall
  caja(L, R, 0, 6.0, 9, 21, 'concreto', GRIS);
  pretil(L, R, 9, 21, 6.0, 6.35, 'concreto', GRIS, 0.18);
  techo(L + 0.18, R - 0.18, 9.18, 20.82, 6.02, 'concreto', CUB);
  // set-back white volume on the left (crocs)
  caja(0.1, L, 0, 6.8, 2.6, 21, 'liso', BLANCO);
  pretil(0.1, L, 2.6, 21, 6.8, 7.1, 'liso', BLANCO, 0.18);
  techo(0.28, L - 0.18, 2.78, 20.82, 6.82, 'concreto', CUB);
  caja(0.1, L, 7.1, 7.17, 2.54, 2.82, 'metal', 0x8d9092);

  // ---------- BLACK CLADDING: FRONT ----------
  const rz = F - 0.05, dz = F - 0.03, N = 10, pw = (R - L) / N, ym = 5.8;
  for (let i = 0; i <= N; i++) {
    const x = Math.min(R - 0.05, Math.max(L, L + i * pw - 0.025));
    caja(x, x + 0.05, Y1, Y2, rz, F, 'metal', COSTILLA);
  }
  caja(L, R, ym - 0.025, ym + 0.025, rz, F, 'metal', COSTILLA);
  caja(L - 0.05, R, Y1, Y1 + 0.1, rz - 0.02, F, 'metal', MARCO);
  caja(L - 0.05, R, Y2 - 0.04, Y2 + 0.06, rz - 0.02, F + 0.2, 'metal', COSTILLA);
  const dir = [1, 0, 1, 0, 1, -1, 1, 1, -1, 1];
  for (let i = 0; i < N; i++) {
    if (!dir[i]) continue;
    const a = L + i * pw + 0.03, b = a + pw - 0.1;
    const xa = dir[i] > 0 ? a : b, xb = dir[i] > 0 ? b : a;
    cuad([xa, Y1 + 0.1, dz], [xa + 0.05, Y1 + 0.1, dz], [xb + 0.05, Y2 - 0.04, dz], [xb, Y2 - 0.04, dz], 'metal', COSTILLA);
  }

  // ---------- BLACK CLADDING: LEFT RETURN ----------
  const sx = L - 0.05, sw = (2.6 - F) / 3;
  for (let i = 0; i <= 3; i++) {
    const z = Math.min(2.55, Math.max(F, F + i * sw - 0.025));
    caja(sx, L, Y1, Y2, z, z + 0.05, 'metal', COSTILLA);
  }
  caja(sx, L, ym - 0.025, ym + 0.025, F, 2.6, 'metal', COSTILLA);
  caja(sx - 0.02, L, Y1, Y1 + 0.1, F, 2.6, 'metal', MARCO);
  caja(sx - 0.02, L + 0.2, Y2 - 0.04, Y2 + 0.06, F, 2.6, 'metal', COSTILLA);
  for (let i = 0; i < 3; i++) {
    const a = F + i * sw + 0.03, b = a + sw - 0.1;
    const za = i % 2 ? b : a, zb = i % 2 ? a : b;
    cuad([L - 0.03, Y1 + 0.1, za], [L - 0.03, Y1 + 0.1, za + 0.05], [L - 0.03, Y2 - 0.04, zb + 0.05], [L - 0.03, Y2 - 0.04, zb], 'metal', COSTILLA);
  }

  // ---------- CONVERSE LOGO ----------
  const lz = 0.1, my = 6.12;
  // stand-offs that hold the letters and the emblem on the cladding
  caja(4.95, 5.2, my - 0.12, my + 0.12, lz + 0.005, F, 'liso', LOGO);
  caja(4.32, 4.48, my - 0.08, my + 0.08, lz + 0.005, F, 'liso', LOGO);
  for (const s of [1, -1]) {
    const h = my + s * 0.53;
    cuad([4.35, h, lz], [4.95, h, lz], [5.5, my, lz], [4.9, my, lz], 'liso', LOGO);
    // thickness of the chevron
    cuad([4.95, h, lz], [5.5, my, lz], [5.5, my, F], [4.95, h, F], 'liso', 0xa9abae);
    cuad([4.35, h, lz], [4.9, my, lz], [4.9, my, F], [4.35, h, F], 'liso', 0xa9abae);
    cuad([4.35, h, lz], [4.95, h, lz], [4.95, h, F], [4.35, h, F], 'liso', 0xa9abae);
  }
  const cx = 4.4, ro = 0.36, ri = 0.145;
  const pt = (r, k) => [cx + r * Math.sin(k * Math.PI / 5), my + r * Math.cos(k * Math.PI / 5), lz];
  for (let k = 0; k < 5; k++) {
    cuad([cx, my, lz], pt(ri, 2 * k - 1), pt(ro, 2 * k), pt(ri, 2 * k + 1), 'liso', LOGO);
  }
  caja(3.5, 6.1, 4.98, 5.46, 0.13, F, 'liso', NEGRO);
  aviso('frente', 3.5, 6.1, 4.98, 5.46, 0.12, 'CONVERSE', { fondo: NEGRO, tinta: 0xf2f3f4 });

  // ---------- SHOPFRONT: FRONT ----------
  const op = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 };
  for (const c of [[3.1, 3.26], [6.02, 6.18], [9.02, 9.18], [11.94, 12.1]]) {
    caja(c[0], c[1], 0, Y1, 0.24, G + 0.03, 'metal', MARCO);
  }
  caja(3.1, 6.1, 0, 0.14, 0.28, G, 'liso', MARCO);
  caja(9.1, R, 0, 0.14, 0.28, G, 'liso', MARCO);
  caja(3.1, R, 3.2, 3.32, 0.28, G, 'metal', MARCO);
  // white piers beside the steel columns
  caja(5.7, 6.02, 0.14, 4.33, G - 0.05, G, 'liso', BLANCO);
  caja(9.18, 9.42, 0.14, 4.33, G - 0.05, G, 'liso', BLANCO);
  // bay 1
  ventana('frente', 3.26, 5.7, 0.14, 3.2, G, op);
  ventana('frente', 3.26, 5.7, 3.32, 4.33, G, op);
  pano('frente', 3.75, 5.0, 3.42, 4.2, G - 0.03, 'liso', 0x2747c4);
  // bay 2: transom and recessed entrance
  ventana('frente', 6.18, 9.02, 3.32, 4.33, G, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 6.2, 7.0, 0.05, 3.15, 1.2, op);
  ventana('frente', 7.0, 8.2, 0.02, 3.15, 1.2, { vidrio: VID2, marco: MARCO, nx: 2 });
  ventana('frente', 8.2, 9.0, 0.05, 3.15, 1.2, op);
  caja(7.5, 7.54, 0.9, 1.6, 1.1, 1.2, 'metal', 0xc4c6c8);
  caja(7.66, 7.7, 0.9, 1.6, 1.1, 1.2, 'metal', 0xc4c6c8);
  techo(6.18, 9.02, G, 1.2, 0.02, 'concreto', 0x9a9893);
  // bay 3
  ventana('frente', 9.42, 11.94, 0.14, 3.2, G, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 9.42, 11.94, 3.32, 4.33, G, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('frente', 10.85, 11.7, 0.3, 3.05, G - 0.03, 'liso', 0x8d7fd0);

  // ---------- SHOPFRONT: LEFT RETURN ----------
  caja(3.12, 3.25, 0, 0.14, G, 2.6, 'liso', MARCO);
  caja(3.12, 3.25, 3.2, 3.32, G, 2.6, 'metal', MARCO);
  caja(3.1, 3.25, 0, Y1, 2.46, 2.6, 'metal', MARCO);
  caja(3.19, 3.25, 0.14, 4.33, 0.45, 0.72, 'liso', BLANCO);
  ventana('izq', 0.72, 2.46, 0.14, 3.2, 3.25, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 0.72, 2.46, 3.32, 4.33, 3.25, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- CROCS SET-BACK FRONT ----------
  aviso('frente', 0.3, 2.75, 5.5, 6.2, 2.57, 'crocs', { fondo: BLANCO, tinta: 0x3f7d1e });
  caja(0.1, 3.1, 0, 0.12, 2.52, 2.6, 'liso', 0x55565a);
  ventana('frente', 0.25, 1.7, 0.12, 2.9, 2.6, op);
  ventana('frente', 1.7, 2.95, 0.12, 2.9, 2.6, { vidrio: VID2, marco: MARCO, nx: 2 });
  ventana('frente', 0.25, 2.95, 2.98, 4.2, 2.6, { vidrio: 0x2f5fa8, marco: MARCO, nx: 2 });

  // ---------- BACK (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const a = 4.0 + i * 2.7;
    ventana('fondo', a, a + 1.7, 4.0, 5.0, 21 - 0.07, { vidrio: VID, marco: 0x55585b, nx: 2, saliente: 0.05 });
  }
  pano('fondo', 4.2, 5.4, 0, 2.3, 20.995, 'metal', 0x6d7073);
  pano('fondo', 8.2, 11.2, 0, 2.9, 20.995, 'metal', 0x84878a);
  pano('fondo', 1.1, 2.1, 0, 2.2, 20.995, 'metal', 0x6d7073);

  // ---------- ROOF EQUIPMENT ----------
  caja(5.0, 6.5, 6.0, 6.95, 12, 13.2, 'metal', 0xb4b7b8);
  caja(7.4, 8.9, 6.0, 6.95, 12, 13.2, 'metal', 0xb4b7b8);
  caja(5.5, 8.4, 6.0, 6.35, 13.2, 13.6, 'metal', 0x9b9ea0);
  caja(9.6, 10.8, 6.0, 6.6, 16.5, 17.7, 'concreto', 0xa5a49f);
}
