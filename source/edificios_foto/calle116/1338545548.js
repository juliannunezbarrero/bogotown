export const medidas = { ancho: 10, fondo: 24.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd6, BL2 = 0xd0cdc5, ZOC = 0x8d8a84, MAR = 0x35261d, NEG = 0x1d1d1f;
  const VID = 0x2a3136, TEJ = 0x77716a, LAD = 0x9a5a44;
  const grises = [0x827c74, 0x6f6a64, 0x8f877c, 0x78716a, 0x86796d];
  const rojos = [0xa5614a, 0x8f5a48, 0xb06b50, 0x8a6a5c, 0x9c6550];

  // clay tile roof: base plane plus raised tile columns
  function tejado(x0, x1, ya, za, yb, zb, seg, rojo){
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', 0x5d554e);
    const n = Math.max(1, Math.round((x1 - x0) / 0.26));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, b = x0 + (i + 1) * w - 0.02, m = (a + b) / 2;
      for (let s = 0; s < seg; s++) {
        const t0 = s / seg, t1 = (s + 1) / seg;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const k = (i * 7 + s * 3) % 5;
        const c = rojo(m, s) ? rojos[k] : grises[k];
        cuad([a, y0, z0], [m, y0 + 0.09, z0], [m, y1 + 0.09, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + 0.09, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.09, z1], 'liso', c);
      }
    }
  }
  const gris = () => false;

  // window security bars on a front-facing wall
  function rejas(a0, a1, y0, y1, p, n, color){
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.013, x + 0.013, y0, y1, p - 0.1, p, 'metal', color);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.03])
      caja(a0, a1, y, y + 0.03, p - 0.11, p, 'metal', color);
  }

  // triangular gable closing a two-slope roof
  function hastial(x, z0, z1, y, zc, yc, color){
    cuad([x, y, z0], [x, y, z1], [x, yc, zc], [x, (y + yc) / 2, (z0 + zc) / 2], 'liso', color);
  }

  // ---------- MASSING ----------
  const F = 0.1, R = 2.2;
  // single-storey front shop, with a recessed entrance
  caja(0, 3.7, 0, 2.76, F, R, 'liso', BL);
  caja(3.7, 6.0, 0, 2.76, 0.8, R, 'liso', BL2);
  caja(3.7, 6.0, 2.4, 2.76, F, 0.8, 'liso', BL);
  caja(6.0, 6.2, 0, 2.76, F, R, 'liso', BL);
  // general ground floor
  caja(0, 10, 0, 3.0, R, 13.95, 'liso', BL);
  // rear wing
  caja(0, 3.4, 0, 2.8, 13.95, 24.6, 'liso', BL2);
  // second storey, right side
  caja(4.6, 10, 3.0, 5.32, R, 9, 'liso', BL);
  // rear upper volume
  caja(2.2, 5.0, 3.0, 5.65, 6, 10, 'liso', BL2);

  // ---------- ROOFS ----------
  const ys = z => 2.65 + (z + 0.5) * (1.15 / 5.5);
  // shop roof
  tejado(0, 4.6, 2.65, -0.5, 3.8, 5, 4, (x, s) => (s < 2 && x > 3.2) || (s === 3 && x < 2));
  tejado(4.6, 6.45, 2.65, -0.5, ys(R), R, 3, (x, s) => x < 5.9 || s === 1);
  tejado(0, 4.6, 3.0, 8, 3.8, 5, 2, gris);
  caja(0, 4.6, 3.76, 3.9, 4.9, 5.1, 'liso', 0x8a7d72);
  caja(0, 6.45, 2.56, 2.66, -0.5, -0.44, 'liso', 0x4b3a30);
  // sides under the shop roof
  cuad([0.01, 2.7, F], [0.01, 3.0, 8], [0.01, 3.8, 5], [0.01, ys(F), F], 'liso', BL);
  cuad([6.19, 2.7, F], [6.19, 2.7, R], [6.19, ys(R), R], [6.19, ys(F), F], 'liso', BL);
  // tiled canopy over the recessed right part
  tejado(6.2, 10, 2.72, 1.2, 3.2, R, 2, (x, s) => (x > 6.8 && x < 8.3 && s === 0));
  caja(6.2, 10, 2.64, 2.73, 1.2, 1.26, 'liso', 0x4b3a30);
  cuad([9.99, 2.72, 1.2], [9.99, 2.72, R], [9.99, 3.2, R], [9.99, 2.96, 1.7], 'liso', BL);
  // second-storey gable roof
  tejado(4.45, 10, 5.22, 1.7, 6.1, 5.6, 3, gris);
  tejado(4.45, 10, 5.22, 9.5, 6.1, 5.6, 2, gris);
  caja(4.45, 10, 6.06, 6.2, 5.5, 5.7, 'liso', 0x7d766e);
  caja(4.45, 10, 5.13, 5.23, 1.7, 1.76, 'liso', 0x5a4a3f);
  hastial(4.61, R, 9, 5.32, 5.6, 6.08, BL);
  hastial(9.99, R, 9, 5.32, 5.6, 6.08, BL);
  // rear volume roof
  tejado(2.05, 5.15, 5.52, 5.6, 6.45, 8, 2, gris);
  tejado(2.05, 5.15, 5.52, 10.4, 6.45, 8, 2, gris);
  caja(2.05, 5.15, 6.41, 6.54, 7.9, 8.1, 'liso', 0x7d766e);
  hastial(2.21, 6, 10, 5.65, 8, 6.43, BL2);
  hastial(4.99, 6, 10, 5.65, 8, 6.43, LAD);
  // small tiled awning and window on the rear volume
  tejado(2.2, 4.6, 4.72, 5.5, 4.95, 6, 1, () => true);
  ventana('frente', 2.9, 4.2, 3.8, 4.6, 6, {vidrio: 0x3a2c25, marco: 0x5b4030, nx: 3});
  // flat rear roofs
  techo(0, 10, 9, 13.95, 3.02, 'concreto', 0x8b8781);
  techo(0, 3.4, 13.95, 24.6, 2.82, 'concreto', 0x8b8781);

  // ---------- SHOP FRONT ----------
  caja(0, 3.7, 0, 0.3, F - 0.03, F, 'liso', ZOC);
  ventana('frente', 0.35, 3.25, 0.5, 2.42, F, {vidrio: VID, marco: MAR, grosor: 0.08, nx: 4});
  pano('frente', 2.35, 3.1, 0.75, 2.2, F - 0.03, 'liso', 0xc9c3a4);
  rejas(0.4, 3.2, 0.52, 2.4, F, 20, 0x8d8a85);
  // recessed entrance: dark opening and barred door leaf
  ventana('frente', 3.75, 4.85, 0.02, 2.36, 0.8, {vidrio: 0x17191b, marco: MAR, grosor: 0.08});
  ventana('frente', 4.9, 5.95, 0.02, 2.36, 0.8, {vidrio: VID, marco: MAR, grosor: 0.08, nx: 2, ny: 2});
  rejas(4.95, 5.92, 0.05, 2.33, 0.8, 8, 0x77736d);
  caja(4.88, 4.95, 0, 2.4, F + 0.02, 0.8, 'metal', MAR);
  caja(3.7, 6.0, 2.32, 2.4, F, F + 0.08, 'liso', MAR);
  pano('frente', 5.1, 5.42, 1.45, 1.85, 0.69, 'liso', 0xe0d24a);
  // small window on the side of the projecting shop
  ventana('der', 0.95, 1.4, 1.25, 1.95, 6.2, {vidrio: NEG, marco: NEG});
  caja(6.2, 6.23, 0, 0.25, F, R, 'liso', ZOC);

  // ---------- RECESSED RIGHT GROUND FLOOR ----------
  caja(6.2, 10, 0, 0.2, R - 0.04, R, 'liso', ZOC);
  ventana('frente', 6.45, 7.55, 0.05, 2.35, R, {vidrio: VID, marco: MAR, grosor: 0.1, nx: 3, ny: 4});
  caja(6.55, 7.45, 0.1, 0.95, R - 0.08, R, 'liso', 0x443024);
  ventana('frente', 7.6, 9.75, 0.65, 2.35, R, {vidrio: 0x858780, marco: MAR, grosor: 0.09, nx: 4});
  rejas(7.68, 9.67, 0.7, 2.3, R, 13, MAR);
  caja(7.55, 9.8, 0.57, 0.65, R - 0.12, R, 'liso', BL2);
  pano('frente', 6.8, 7.1, 2.44, 2.58, R - 0.02, 'liso', 0x2b2b2b);

  // ---------- SECOND-STOREY FRONT ----------
  for (const [a, b, v] of [[5.2, 6.5, 0x59626a], [8.2, 9.5, 0x3c4347]]) {
    ventana('frente', a, b, 3.62, 4.95, R, {vidrio: v, marco: NEG, grosor: 0.07, nx: 2});
    rejas(a + 0.03, b - 0.03, 3.64, 4.93, R, 9, NEG);
    caja(a - 0.05, b + 0.05, 3.54, 3.62, R - 0.12, R, 'liso', BL2);
  }

  // ---------- METAL EXTRACTION DUCT ----------
  caja(1.4, 1.8, 2.9, 6.95, 7.0, 7.4, 'metal', 0x858a8b);
  caja(1.37, 1.83, 5.2, 5.26, 6.97, 7.43, 'metal', 0x6d7273);
  caja(1.55, 1.65, 6.95, 7.2, 7.15, 7.25, 'metal', 0x6d7273);
  caja(1.15, 2.05, 7.18, 7.25, 6.75, 7.65, 'metal', 0x5e6263);

  // ---------- INFERRED REAR AND SIDES ----------
  ventana('fondo', 5.3, 6.5, 3.7, 4.9, 9, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 8.0, 9.2, 3.7, 4.9, 9, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 2.9, 4.2, 4.0, 5.0, 10, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 4.4, 5.4, 0.05, 2.2, 13.95, {vidrio: VID, marco: MAR, ny: 2});
  ventana('fondo', 6.6, 8.6, 0.9, 2.2, 13.95, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 1.0, 2.4, 0.9, 2.1, 24.6, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 16, 17.4, 0.9, 2.1, 3.4, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 20, 21.4, 0.9, 2.1, 3.4, {vidrio: VID, marco: MAR, nx: 2});
}
