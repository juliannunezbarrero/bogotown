export const medidas = { ancho: 22.4, fondo: 35.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644c, BR2 = 0x8f5140, CAP = 0x7d4a3c, BG = 0xcfc4ae, ST = 0xbdb39f;
  const VI = 0x5f8078, VG = 0x4a7a6c, MA = 0x2c3331, OS = 0x24221f, GR = 0x77746e;
  const Y0 = 3.8, P = 3.0, B = 1.4, N = 6, YT = Y0 + P * N; // YT = 21.8
  // box with a visible underside
  const losa = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- MASSING ----------
  caja(0.6, 22.0, 5.0, 22.0, 3.3, 35.4, 'ladrillo', BR);
  caja(0.6, 9.0, 0, 5.0, 5.5, 35.4, 'ladrillo', BR);
  caja(9.0, 14.5, 0, 5.0, 5.5, 35.4, 'ladrillo', BR);
  caja(14.5, 22.0, 0, 5.0, 5.5, 35.4, 'ladrillo', BR);
  caja(0.6, 9.0, 0, 5.0, 2.65, 5.5, 'ladrillo', BR);
  caja(14.5, 22.0, 3.8, 5.0, 3.3, 5.5, 'ladrillo', BR);
  // glazed wing cores
  caja(0.6, 6.8, 3.8, 22.0, 2.6, 3.35, 'liso', BG);
  caja(14.5, 22.0, 3.8, 22.0, 0.4, 3.35, 'liso', BG);
  // brick pier next to the arch
  caja(6.8, 9.0, 0, 23.0, 2.75, 3.4, 'ladrillo', BR);
  caja(8.45, 8.85, 0, 22.4, 2.58, 2.8, 'ladrillo', BR2);
  // underside of the entrance recess
  cuad([9, 5, 3.3], [14.5, 5, 3.3], [14.5, 5, 5.5], [9, 5, 5.5], 'liso', BG);

  // ---------- BRICK BANDS + WINDOWS PER FLOOR ----------
  for (let k = 0; k <= N; k++) {
    const y = Y0 + P * k, top = k === N;
    const h = top ? 1.2 : B;
    if (!top) {
      losa(14.2, 22.25, y, y + h, 0.1, 3.3, 'ladrillo', BR);
      losa(0.3, 7.0, y, y + h, 2.2, 3.3, 'ladrillo', BR);
    } else {
      losa(14.2, 22.25, y, y + h, 0.1, 0.45, 'ladrillo', BR);
      losa(14.2, 14.55, y, y + h, 0.45, 3.3, 'ladrillo', BR);
      losa(21.9, 22.25, y, y + h, 0.45, 3.3, 'ladrillo', BR);
      losa(0.3, 7.0, y, y + h, 2.2, 2.65, 'ladrillo', BR);
      losa(0.3, 0.7, y, y + h, 2.65, 3.3, 'ladrillo', BR);
    }
    // right side: front section, central bay, rear section
    losa(21.9, 22.25, y, y + h, 3.3, 11.6, 'ladrillo', BR);
    if (!top) losa(21.9, 22.14, y, y + h, 12.5, 22.0, 'ladrillo', BR);
    losa(21.9, 22.25, y, y + (top ? 0.8 : h), 22.9, 35.4, 'ladrillo', BR);
    // left side: front section
    losa(0.3, 0.7, y, y + h, 3.3, 9.0, 'ladrillo', BR);
    // soldier course at the bottom of each band
    pano('frente', 14.2, 22.25, y, y + 0.22, 0.085, 'ladrillo', BR2);
    pano('frente', 0.3, 7.0, y, y + 0.22, 2.185, 'ladrillo', BR2);
    pano('der', 0.1, 11.6, y, y + 0.22, 22.265, 'ladrillo', BR2);
    pano('der', 22.9, 35.4, y, y + 0.22, 22.265, 'ladrillo', BR2);
    if (top) break;

    const a = y + B, b = y + P;
    // front windows
    ventana('frente', 14.5, 22.0, a, b, 0.4, { vidrio: k < 3 ? VG : VI, marco: MA, nx: 2, grosor: 0.06 });
    ventana('frente', 0.6, 6.8, a, b, 2.6, { vidrio: k % 2 ? VI : VG, marco: MA, nx: 2, grosor: 0.06 });
    // glass wrapping the corners
    ventana('izq', 0.4, 3.2, a, b, 14.5, { vidrio: VG, marco: MA, grosor: 0.06 });
    // right side
    pano('der', 0.4, 11.6, a, b, 22.02, 'liso', BG);
    pano('der', 12.5, 22.0, a, b, 22.02, 'liso', BG);
    pano('der', 22.9, 35.4, a, b, 22.02, 'liso', BG);
    ventana('der', 0.4, 3.1, a, b, 22.03, { vidrio: VG, marco: MA, grosor: 0.06 });
    ventana('der', 3.6, 7.3, a, b, 22.03, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    ventana('der', 7.8, 11.4, a, b, 22.03, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    ventana('der', 12.6, 21.9, a, b, 22.03, { vidrio: VI, marco: MA, nx: 5, grosor: 0.06 });
    ventana('der', 23.1, 26.7, a, b, 22.03, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    ventana('der', 27.2, 30.9, a, b, 22.03, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    ventana('der', 31.4, 35.2, a, b, 22.03, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    // left side
    pano('izq', 2.6, 9.0, a, b, 0.58, 'liso', BG);
    ventana('izq', 2.6, 5.2, a, b, 0.57, { vidrio: VG, marco: MA, grosor: 0.06 });
    ventana('izq', 5.7, 8.8, a, b, 0.57, { vidrio: VI, marco: MA, nx: 2, grosor: 0.06 });
    for (let i = 0; i < 4; i++) {
      const z = 11.5 + i * 6;
      ventana('izq', z, z + 3, a, b, 0.6, { vidrio: VI, marco: MA, nx: 2 });
    }
    // back
    for (let i = 0; i < 5; i++) {
      const x = 1.6 + i * 4.1;
      ventana('fondo', x, x + 2.9, a, b, 35.4, { vidrio: VI, marco: MA, nx: 2 });
    }
    pano('fondo', 0.6, 22.0, y, y + 0.22, 35.42, 'ladrillo', BR2);
  }

  // for-sale signs on the third glazed row
  aviso('frente', 18.9, 20.3, 11.75, 12.65, 0.32, 'VENDE', { fondo: 0xcfd8d2, tinta: 0x3d5a55 });
  aviso('frente', 15.9, 17.0, 11.75, 12.45, 0.32, 'VENDE', { fondo: 0xb9c6c0, tinta: 0xa04a44 });

  // ---------- RIGHT SIDE STONE PILASTERS AND PEDIMENT ----------
  for (const z of [11.6, 22.0]) {
    losa(21.8, 22.35, 3.6, 23.3, z, z + 0.9, 'concreto', ST);
    for (let y = 5.2; y < 23; y += 1.5) pano('der', z, z + 0.9, y, y + 0.05, 22.36, 'liso', 0x958b7a);
  }
  losa(21.8, 22.2, 21.8, 23.2, 12.5, 22.0, 'concreto', ST);
  caja(21.8, 22.2, 23.2, 23.5, 14.2, 20.3, 'concreto', ST);
  caja(21.8, 22.2, 23.5, 23.8, 15.7, 18.8, 'concreto', ST);
  losa(22.15, 22.3, 22.0, 22.25, 13.2, 14.9, 'ladrillo', BR2);
  losa(22.15, 22.3, 22.3, 22.55, 14.7, 16.1, 'ladrillo', BR2);
  losa(22.15, 22.3, 22.6, 22.85, 15.9, 18.6, 'ladrillo', BR2);
  losa(22.15, 22.3, 22.3, 22.55, 18.4, 19.8, 'ladrillo', BR2);
  losa(22.15, 22.3, 22.0, 22.25, 19.6, 21.3, 'ladrillo', BR2);

  // ---------- ARCHED CURTAIN WALL ----------
  const cx = 11.8, R = 2.0, ys = 19.0, zf = 2.9, zg = 3.24;
  losa(8.9, 14.5, 4.85, 5.3, 2.4, 3.35, 'liso', BG);
  caja(9.0, cx - R, 5.3, ys, zf, 3.35, 'liso', BG);
  caja(cx + R, 14.5, 5.3, ys, zf, 3.35, 'liso', BG);
  ventana('frente', cx - R, cx + R, 5.3, ys, zg, { vidrio: VG, marco: MA, nx: 4, ny: 11, grosor: 0.05 });
  const crown = x => 21.4 + 0.95 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 11.75) / 2.75, 2)));
  const S = 16;
  for (let i = 0; i < S; i++) {
    const t0 = Math.PI * (1 - i / S), t1 = Math.PI * (1 - (i + 1) / S);
    const xa = cx + R * Math.cos(t0), xb = cx + R * Math.cos(t1);
    const ya = ys + R * Math.sin(t0), yb = ys + R * Math.sin(t1);
    cuad([xa, ys, zg], [xb, ys, zg], [xb, yb, zg], [xa, ya, zg], 'vidrio', VG);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, crown(xb), zf], [xa, crown(xa), zf], 'liso', BG);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 3.3], [xa, ya, 3.3], 'liso', ST);
    // dark frame following the arch
    const q = 0.93;
    cuad([xa, ya, zg - 0.04], [xb, yb, zg - 0.04],
      [cx + (xb - cx) * q, ys + (yb - ys) * q, zg - 0.04],
      [cx + (xa - cx) * q, ys + (ya - ys) * q, zg - 0.04], 'metal', MA);
  }
  cuad([9.0, ys, zf], [cx - R, ys, zf], [cx - R, crown(cx - R), zf], [9.0, crown(9.0), zf], 'liso', BG);
  cuad([cx + R, ys, zf], [14.5, ys, zf], [14.5, crown(14.5), zf], [cx + R, crown(cx + R), zf], 'liso', BG);
  for (const d of [-1, 0, 1]) {
    const h = Math.sqrt(R * R - d * d);
    caja(cx + d - 0.03, cx + d + 0.03, ys, ys + h, zg - 0.05, 3.3, 'metal', MA);
  }
  for (const h of [0.05, 1.2]) {
    const w = Math.sqrt(R * R - h * h);
    caja(cx - w, cx + w, ys + h - 0.03, ys + h + 0.03, zg - 0.05, 3.3, 'metal', MA);
  }
  // curved crown moulding
  for (let i = 0; i < 14; i++) {
    const xa = 9.0 + 5.5 * i / 14, xb = 9.0 + 5.5 * (i + 1) / 14;
    const ya = crown(xa), yb = crown(xb), z = 2.68;
    cuad([xa, ya - 0.28, z], [xb, yb - 0.28, z], [xb, yb, z], [xa, ya, z], 'liso', 0xddd3bf);
    cuad([xa, ya, z], [xb, yb, z], [xb, yb, 3.4], [xa, ya, 3.4], 'liso', BG);
    cuad([xa, ya - 0.28, z], [xb, yb - 0.28, z], [xb, yb - 0.28, zf], [xa, ya - 0.28, zf], 'liso', ST);
  }

  // ---------- PARAPETS, COPINGS, ROOF ----------
  caja(9.0, 14.25, 21.9, 23.0, 3.3, 3.65, 'ladrillo', BR);
  caja(0.6, 0.95, 21.9, 22.6, 9.0, 35.4, 'ladrillo', BR);
  caja(0.6, 22.0, 21.9, 22.6, 35.05, 35.4, 'ladrillo', BR);
  caja(9.0, 21.9, 21.9, 23.0, 11.25, 11.6, 'ladrillo', BR);
  // copings
  losa(14.08, 22.38, 23.0, 23.2, 0.0, 0.55, 'ladrillo', CAP);
  losa(14.08, 14.65, 23.0, 23.2, 0.55, 3.7, 'ladrillo', CAP);
  losa(21.8, 22.38, 23.0, 23.2, 0.55, 11.6, 'ladrillo', CAP);
  losa(0.2, 7.1, 23.0, 23.2, 2.1, 2.75, 'ladrillo', CAP);
  losa(0.2, 0.8, 23.0, 23.2, 2.75, 9.0, 'ladrillo', CAP);
  losa(7.1, 9.0, 23.0, 23.2, 2.65, 3.7, 'ladrillo', CAP);
  losa(9.0, 14.08, 23.0, 23.2, 3.1, 3.75, 'ladrillo', CAP);
  losa(21.8, 22.36, 22.6, 22.75, 22.9, 35.5, 'ladrillo', CAP);
  losa(0.5, 21.8, 22.6, 22.75, 35.0, 35.5, 'ladrillo', CAP);
  losa(0.5, 1.0, 22.6, 22.75, 9.0, 35.0, 'ladrillo', CAP);
  // roof surfaces
  techo(0.7, 21.9, 3.35, 35.05, 22.03, 'concreto', GR);
  techo(14.55, 21.9, 0.45, 3.35, 22.03, 'concreto', GR);
  techo(0.7, 6.8, 2.65, 3.35, 22.03, 'concreto', GR);
  // brick machine room with louvres
  caja(12.6, 18.6, 22.0, 25.4, 7.0, 13.0, 'ladrillo', BR);
  caja(12.5, 18.7, 25.4, 25.6, 6.9, 13.1, 'ladrillo', CAP);
  pano('frente', 13.4, 16.2, 23.0, 25.2, 6.98, 'metal', OS);
  for (let i = 0; i < 7; i++) caja(13.4, 16.2, 23.1 + i * 0.3, 23.22 + i * 0.3, 6.88, 7.02, 'metal', 0x8b9092);
  pano('der', 8.2, 11.6, 23.2, 25.0, 18.62, 'metal', OS);
  for (let i = 0; i < 6; i++) caja(18.58, 18.72, 23.3 + i * 0.3, 23.42 + i * 0.3, 8.2, 11.6, 'metal', 0x8b9092);
  caja(4.0, 8.0, 22.0, 23.6, 24.0, 28.0, 'ladrillo', BR);

  // ---------- GROUND FLOOR ----------
  // left offices
  caja(0.4, 6.8, 0, 1.5, 2.4, 2.7, 'ladrillo', BR);
  caja(0.35, 6.85, 1.5, 1.6, 2.35, 2.7, 'liso', BG);
  ventana('frente', 0.8, 2.7, 1.6, 3.5, 2.65, { vidrio: VI, marco: MA, nx: 2 });
  ventana('frente', 3.1, 6.7, 1.6, 3.5, 2.65, { vidrio: VI, marco: MA, nx: 3 });
  caja(2.75, 3.05, 1.6, 3.8, 2.5, 2.7, 'liso', BG);
  losa(0.25, 7.05, 3.62, 3.8, 2.12, 2.7, 'liso', BG);
  ventana('izq', 3.2, 8.6, 1.6, 3.4, 0.6, { vidrio: VI, marco: MA, nx: 4 });

  // entrance platform and steps
  caja(9.0, 15.6, 0, 0.9, 1.7, 5.5, 'concreto', 0x8a8782);
  for (let i = 0; i < 5; i++) {
    caja(9.0, 14.0, 0, 0.15 * (i + 1), 0.2 + i * 0.3, 1.75, 'concreto', i % 2 ? 0x7f7d79 : 0x8d8a85);
  }
  caja(14.0, 15.6, 0, 1.15, 0.2, 1.75, 'ladrillo', BR);
  caja(14.1, 14.6, 1.15, 1.5, 0.3, 1.7, 'liso', 0x6f7d35);
  caja(8.6, 9.0, 0, 1.15, 0.2, 2.75, 'ladrillo', BR);
  // recessed entrance glazing
  ventana('frente', 9.2, 11.0, 0.9, 3.8, 5.5, { vidrio: VI, marco: MA, nx: 2 });
  ventana('frente', 11.1, 13.1, 0.9, 3.8, 5.5, { vidrio: VG, marco: MA, nx: 2 });
  ventana('frente', 13.2, 15.5, 0.9, 3.5, 5.5, { vidrio: VI, marco: MA, nx: 2 });
  caja(9.0, 14.4, 3.8, 4.0, 5.2, 5.5, 'liso', BG);
  caja(14.1, 14.6, 0.9, 5.0, 2.7, 3.3, 'liso', BG);

  // soffit slab of the projecting wing
  losa(14.1, 22.35, 3.58, 3.8, 0.0, 5.6, 'liso', BG);
  losa(21.9, 22.32, 3.62, 3.8, 5.6, 35.4, 'liso', BG);

  // round porch columns
  const columna = (x, z, y0, y1, r) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const t0 = 2 * Math.PI * i / n, t1 = 2 * Math.PI * (i + 1) / n;
      const xa = x + r * Math.cos(t0), za = z + r * Math.sin(t0);
      const xb = x + r * Math.cos(t1), zb = z + r * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', BG);
    }
    losa(x - r - 0.08, x + r + 0.08, y1 - 0.22, y1, z - r - 0.08, z + r + 0.08, 'liso', 0xddd3bf);
  };
  columna(15.1, 0.9, 1.1, 3.6, 0.36);
  columna(21.75, 0.9, 0, 3.6, 0.36);

  // garage: ramp, side walls and dark gate at the back of the porch
  inclinado(16.0, 21.8, 0.03, 0.1, 0.5, 5.5, 'concreto', 0x96928a);
  caja(15.6, 16.0, 0, 1.15, 0.1, 5.5, 'ladrillo', BR);
  caja(21.85, 22.15, 0, 1.15, 1.2, 5.5, 'ladrillo', BR);
  pano('frente', 16.3, 21.4, 0.45, 3.3, 5.47, 'metal', OS);
  for (let i = 0; i <= 8; i++) {
    const x = 16.3 + i * 5.1 / 8;
    caja(x - 0.03, x + 0.03, 0.4, 3.3, 5.4, 5.5, 'metal', 0x3a3734);
  }

  // right side: brick base with small high windows and low vents
  for (let i = 0; i < 9; i++) {
    const z = 6.4 + i * 3.2;
    ventana('der', z, z + 1.7, 2.85, 3.4, 22.0, { vidrio: 0x3f4f4b, marco: MA, nx: 2, grosor: 0.05 });
    pano('der', z + 0.6, z + 1.1, 0.5, 0.8, 22.02, 'metal', OS);
  }
  // left side and back, ground floor
  for (let i = 0; i < 4; i++) {
    const z = 11.5 + i * 6;
    ventana('izq', z, z + 3, 1.6, 3.2, 0.6, { vidrio: VI, marco: MA, nx: 2 });
  }
  for (let i = 0; i < 5; i++) {
    const x = 1.6 + i * 4.1;
    if (i === 2) {
      pano('fondo', x + 0.6, x + 2.3, 0, 2.4, 35.43, 'metal', 0x4a4d4c);
    } else {
      ventana('fondo', x, x + 2.9, 1.5, 3.1, 35.4, { vidrio: VI, marco: MA, nx: 2 });
    }
  }
}
