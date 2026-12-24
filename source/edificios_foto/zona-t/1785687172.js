export const medidas = { ancho: 6.9, fondo: 16.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd6d8e0, W2 = 0xc6c8d1, SIDE = 0xc3c4c8, BLK = 0x1b1d21, GL = 0x2b3238;
  const X0 = 0.06, X1 = 6.88, ZB = 13.3, ZF = 16.5, R = 5.7;

  // ---------- main volumes ----------
  caja(X0 + 0.04, X1, 0, 2.65, 1.1, ZB, 'liso', SIDE);        // recessed ground floor
  caja(X0, X1, 2.65, R, 0.34, ZB, 'liso', W);                 // projecting upper floor
  caja(3.32, X1, 0, R, ZB, ZF, 'liso', SIDE);                 // rear wing
  techo(X0 + 0.1, X1 - 0.1, 0.4, ZB - 0.05, R + 0.01, 'concreto', 0x8d8c88);
  techo(3.42, X1 - 0.1, ZB - 0.05, ZF - 0.1, R + 0.01, 'concreto', 0x8d8c88);

  // ---------- upper facade in relief ----------
  caja(X0, X1, 5.22, 6.4, 0.2, 0.36, 'liso', W);              // tall blank parapet
  caja(X0, X1, 2.65, 3.68, 0.2, 0.36, 'liso', W);             // band below the windows
  caja(X0, 0.3, 3.68, 5.22, 0.24, 0.36, 'liso', W);
  caja(3.6, 3.92, 3.68, 5.22, 0.24, 0.36, 'liso', W);
  caja(6.6, X1, 3.68, 5.22, 0.2, 0.36, 'liso', W);
  caja(0.12, 6.74, 3.66, 3.84, 0.03, 0.36, 'liso', W);        // continuous sill ledge
  pano('frente', 0.12, 6.74, 3.63, 3.66, 0.195, 'liso', 0xa5a7b0);

  // ---------- remaining parapets ----------
  caja(X0, X0 + 0.14, R, 6.4, 0.36, ZB, 'liso', SIDE);
  caja(X1 - 0.14, X1, R, 6.4, 0.36, ZF, 'liso', SIDE);
  caja(X0, 3.46, R, 6.4, ZB - 0.14, ZB, 'liso', SIDE);
  caja(3.32, 3.46, R, 6.4, ZB, ZF, 'liso', SIDE);
  caja(3.32, X1, R, 6.4, ZF - 0.14, ZF, 'liso', SIDE);

  // diamond security lattice on a front plane
  const rombos = (a0, a1, y0, y1, z, paso) => {
    const k = 0.58, h = y1 - y0, w = 0.016;
    for (let s = -1; s <= 1; s += 2) {
      const ini = s > 0 ? a0 - k * h : a0;
      const fin = s > 0 ? a1 : a1 + k * h;
      for (let c = ini + paso / 2; c < fin; c += paso) {
        let t0 = 0, t1 = h;
        if (s > 0) {
          t0 = Math.max(0, (a0 - c) / k);
          t1 = Math.min(h, (a1 - w - c) / k);
        } else {
          t0 = Math.max(0, (c - a1 + w) / k);
          t1 = Math.min(h, (c - a0) / k);
        }
        if (t1 - t0 < 0.05) continue;
        const xa = c + s * k * t0, xb = c + s * k * t1;
        cuad([xa, y0 + t0, z], [xa + w, y0 + t0, z], [xb + w, y0 + t1, z], [xb, y0 + t1, z], 'metal', BLK);
      }
    }
  };

  // ---------- first-floor windows ----------
  ventana('frente', 0.3, 3.6, 3.84, 4.86, 0.33, {vidrio: 0x39424a, marco: BLK, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  ventana('frente', 0.3, 3.6, 4.86, 5.22, 0.33, {vidrio: 0x6d767d, marco: BLK, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  rombos(0.34, 3.56, 3.88, 5.18, 0.265, 0.24);
  ventana('frente', 3.92, 6.6, 3.84, 4.9, 0.33, {vidrio: 0x8b9298, marco: BLK, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.92, 6.6, 4.9, 5.22, 0.33, {vidrio: 0x70797f, marco: BLK, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  rombos(3.96, 6.56, 3.88, 5.18, 0.265, 0.24);

  // ---------- ground floor ----------
  caja(X0, 0.3, 0, 2.65, 0.36, 1.12, 'liso', W);              // left pier / return
  caja(3.5, 3.95, 2.52, 2.65, 0.22, 1.12, 'liso', W2);        // dropped beam
  caja(3.52, 3.93, 0, 2.55, 0.85, 1.12, 'liso', 0xc2c4cb);    // ribbed tile pier
  caja(6.7, X1, 0, 2.65, 0.75, 1.12, 'liso', 0xc2c4cb);
  for (let y = 0.1; y < 2.5; y += 0.1) {
    pano('frente', 3.52, 3.93, y, y + 0.02, 0.843, 'liso', 0x8f929b);
    pano('frente', 6.7, X1, y, y + 0.02, 0.743, 'liso', 0x8f929b);
  }
  // shopfront
  caja(0.3, 3.52, 0, 0.12, 0.98, 1.12, 'concreto', 0x85868a);
  ventana('frente', 0.3, 3.52, 0.12, 2.15, 1.08, {vidrio: GL, marco: BLK, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  ventana('frente', 0.3, 3.52, 2.15, 2.65, 1.08, {vidrio: 0x424b52, marco: BLK, grosor: 0.05, saliente: 0.06, nx: 3, ny: 1});
  rombos(0.36, 3.46, 2.18, 2.6, 1.01, 0.22);
  // entrance: dark glazing behind a black steel gate
  ventana('frente', 3.93, 6.7, 0.04, 2.6, 1.08, {vidrio: 0x20262b, marco: BLK, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1});
  const zg = 0.84;
  for (let i = 0; i <= 14; i++) {
    const x = 3.95 + i * (2.71 / 14);
    const g = (i % 7 === 0) ? 0.035 : 0.013;
    caja(x - g + 0.02, x + g + 0.02, 0, 2.65, zg, zg + 0.04, 'metal', BLK);
  }
  for (let j = 0; j <= 9; j++) {
    const y = 0.08 + j * 0.275;
    const g = (j === 0 || j === 9 || j === 7) ? 0.03 : 0.013;
    caja(3.93, 6.7, y - g, y + g, zg - 0.01, zg + 0.03, 'metal', BLK);
  }
  caja(5.2, 5.28, 1.0, 1.2, zg - 0.04, zg + 0.02, 'metal', 0x4a4c50);

  // security camera at the right corner
  caja(6.74, 6.84, 5.3, 5.38, 0.06, 0.21, 'liso', 0xeeeeee);
  pano('frente', 6.76, 6.82, 5.315, 5.365, 0.055, 'liso', 0x17181a);

  // ---------- roof terrace: planter ----------
  caja(0.5, 6.6, R, 6.32, 0.36, 0.66, 'concreto', 0x77756f);
  for (let i = 0; i < 46; i++) {
    const x = 0.6 + i * 0.128;
    const h = 0.28 + ((i * 7) % 5) * 0.07;
    const d = (((i * 5) % 7) - 3) * 0.025;
    const z = 0.44 + (i % 3) * 0.06;
    cuad([x, 6.3, z], [x + 0.06, 6.3, z], [x + 0.04 + d, 6.3 + h, z], [x + 0.02 + d, 6.3 + h, z],
      'liso', i % 2 ? 0x5f7145 : 0x7d8a58);
  }

  // ---------- roof terrace: steel canopy ----------
  const cx0 = 0.3, cx1 = 6.7, cz0 = 0.7, cz1 = 4.7, ya = 8.52, yb = 8.26;
  const yc = z => ya + (yb - ya) * (z - cz0) / (cz1 - cz0);
  cuad([cx0, ya, cz0], [cx1, ya, cz0], [cx1, yb, cz1], [cx0, yb, cz1], 'metal', 0xa9adad);
  for (let i = 0; i <= 32; i++) {                              // sheet ribs
    const x = cx0 + i * (cx1 - cx0 - 0.03) / 32;
    cuad([x, ya - 0.012, cz0], [x + 0.03, ya - 0.012, cz0], [x + 0.03, yb - 0.012, cz1], [x, yb - 0.012, cz1], 'metal', 0x7f8586);
    cuad([x, ya + 0.02, cz0], [x + 0.03, ya + 0.02, cz0], [x + 0.03, yb + 0.02, cz1], [x, yb + 0.02, cz1], 'metal', 0xc3c6c6);
  }
  for (let i = 0; i <= 6; i++) {                               // purlins
    const z = cz0 + i * (cz1 - cz0 - 0.07) / 6;
    const y = yc(z + 0.07);
    caja(cx0, cx1, y - 0.11, y, z, z + 0.07, 'metal', BLK);
  }
  const px = [0.5, 3.55, 6.42];
  for (const x of px) {
    // rafter
    for (const xx of [x, x + 0.09]) {
      cuad([xx, ya - 0.24, cz0], [xx, ya - 0.02, cz0], [xx, yb - 0.02, cz1], [xx, yb - 0.24, cz1], 'metal', BLK);
    }
    cuad([x, ya - 0.24, cz0], [x + 0.09, ya - 0.24, cz0], [x + 0.09, yb - 0.24, cz1], [x, yb - 0.24, cz1], 'metal', BLK);
    // posts
    caja(x, x + 0.1, R, yc(1.0) - 0.03, 0.9, 1.0, 'metal', BLK);
    caja(x, x + 0.1, R, yc(4.3) - 0.03, 4.2, 4.3, 'metal', BLK);
  }
  // side edge trims
  for (const x of [cx0, cx1]) {
    cuad([x, ya - 0.11, cz0], [x, ya + 0.02, cz0], [x, yb + 0.02, cz1], [x, yb - 0.11, cz1], 'metal', BLK);
  }
  // grey side screen on the right
  caja(6.54, 6.68, R, 8.2, 1.2, 4.3, 'concreto', 0x8b8d8c);
  // small yellow lamps under the canopy
  caja(1.75, 1.97, 8.2, 8.4, 1.36, 1.44, 'metal', 0xc9a63a);
  caja(4.6, 4.82, 8.2, 8.4, 1.36, 1.44, 'metal', 0xc9a63a);

  // electric-fence mast at the right corner
  caja(6.78, 6.81, 6.38, 7.3, 0.42, 0.45, 'metal', BLK);
  for (let i = 0; i < 5; i++) {
    caja(6.75, 6.84, 6.6 + i * 0.15, 6.63 + i * 0.15, 0.41, 0.46, 'metal', BLK);
  }

  // ---------- rear facades (inferred) ----------
  for (const y of [0.95, 3.8]) {
    ventana('fondo', 3.75, 4.95, y, y + 1.3, ZF, {vidrio: 0x3b444b, marco: BLK, nx: 2, ny: 1});
    ventana('fondo', 5.3, 6.5, y, y + 1.3, ZF, {vidrio: 0x3b444b, marco: BLK, nx: 2, ny: 1});
    ventana('fondo', 1.6, 2.9, y, y + 1.3, ZB, {vidrio: 0x3b444b, marco: BLK, nx: 2, ny: 1});
  }
  ventana('fondo', 0.4, 1.25, 0.03, 2.15, ZB, {vidrio: 0x2b3238, marco: BLK, nx: 1, ny: 2});
  ventana('izq', 14.3, 15.5, 3.8, 5.1, 3.32, {vidrio: 0x3b444b, marco: BLK, nx: 2, ny: 1});
}
