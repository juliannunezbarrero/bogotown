export const medidas = { ancho: 30.8, fondo: 15.6, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5642, BR2 = 0x874936, BR3 = 0x74402f, MARCO = 0x2b2522;
  const ESM = 0xb3b8ba, OSC = 0x22282c;
  const X0 = 0.1, X1 = 29.9, ZB = 15.3;
  const SOF = 4.5, TOP = 22.6, ROOF = 22.0, TER = 1.6;
  const ZG = 1.6, ZV = 0.55;
  const cols = [2.9, 6.6, 9.9, 13.5, 17.2, 20.9, 24.6, 27.8];
  const HW = 0.9, HV = 1.5, S0 = 5.4, DY = 2.75;
  const vidrios = [0x34465a, 0x2c3a48, 0x3d5068, 0x28333c];

  // ---------- Main volumes ----------
  caja(X0, X1, SOF, ROOF, ZV, ZB, 'ladrillo', BR);
  caja(X0, 23.2, 0, SOF, ZG, ZB, 'ladrillo', BR2);
  caja(28.0, X1, 0, SOF, ZG, ZB, 'ladrillo', BR2);
  caja(23.2, 28.0, 2.2, SOF, ZG, ZB, 'ladrillo', BR2);
  caja(23.2, 28.0, 0, 2.2, 3.6, ZB, 'liso', 0x1c1a19);
  // undersides: overhang and garage
  cuad([X0, SOF, 0], [X1, SOF, 0], [X1, SOF, ZG], [X0, SOF, ZG], 'liso', 0x6d4436);
  cuad([23.2, 2.2, ZG], [28.0, 2.2, ZG], [28.0, 2.2, 3.6], [23.2, 2.2, 3.6], 'liso', 0x35302d);

  // ---------- Main facade: brick skin with stepped window recesses ----------
  const huecos = (j) => {
    if (j < 5) return cols.map(c => [c - HW, c + HW]);
    return [
      [cols[0] - HW, cols[0] + HW],
      [cols[1] - HW, cols[2] + HW],
      [cols[3] - HW, cols[3] + HW],
      [cols[4] - HW, cols[4] + HW],
      [cols[5] - HW, cols[5] + HW],
      [cols[6] - HW, cols[7] + HW]
    ];
  };
  const capas = [
    { z0: 0.00, z1: 0.18, l: 0.32, t: 0.42, b: 0.16, c: BR },
    { z0: 0.18, z1: 0.36, l: 0.16, t: 0.21, b: 0.08, c: BR2 },
    { z0: 0.36, z1: 0.55, l: 0.00, t: 0.00, b: 0.00, c: BR3 }
  ];
  for (const k of capas) {
    let y = SOF;
    for (let j = 0; j < 6; j++) {
      const ya = S0 + j * DY - k.b, yb = S0 + j * DY + HV + k.t;
      caja(X0, X1, y, ya, k.z0, k.z1, 'ladrillo', k.c);
      let x = X0;
      for (const h of huecos(j)) {
        const a = h[0] - k.l, b = h[1] + k.l;
        caja(x, a, ya, yb, k.z0, k.z1, 'ladrillo', k.c);
        cuad([a, yb, k.z0], [b, yb, k.z0], [b, yb, k.z1], [a, yb, k.z1], 'ladrillo', BR3);
        x = b;
      }
      caja(x, X1, ya, yb, k.z0, k.z1, 'ladrillo', k.c);
      y = yb;
    }
    caja(X0, X1, y, TOP, k.z0, k.z1, 'ladrillo', k.c);
  }
  for (let j = 0; j < 6; j++) {
    huecos(j).forEach((h, i) => {
      const ancha = h[1] - h[0] > 3;
      ventana('frente', h[0], h[1], S0 + j * DY, S0 + j * DY + HV, ZV,
        { vidrio: vidrios[(i * 3 + j * 2) % 4], marco: MARCO, grosor: 0.06, saliente: 0.06, nx: ancha ? 6 : 2, ny: 1 });
    });
  }
  // soldier courses at the base of the overhang and at the crown
  caja(X0, X1, SOF, SOF + 0.24, -0.03, 0, 'ladrillo', BR2);
  caja(X0, X1, TOP - 0.2, TOP, -0.03, 0, 'ladrillo', BR2);

  // ---------- Stairs and terrace ----------
  const xs0 = 0.5, xs1 = 22.8, N = 8, H = TER / N, P = 0.27, Z0 = -1.45;
  for (let i = 0; i < N; i++) {
    const z = Z0 + i * P, z1 = i === N - 1 ? ZG : z + P;
    caja(xs0, xs1, 0, (i + 1) * H, z, z1, 'ladrillo', i % 2 ? 0x86584a : 0x7c5145);
    caja(xs0, xs1, (i + 1) * H - 0.06, (i + 1) * H + 0.01, z - 0.02, z + 0.12, 'concreto', 0xb8a595);
  }
  // sloping brick parapets
  const pretil = (a, b, yLow, yHigh) => {
    const zf = -1.45, zt = 0.3;
    for (const x of [a, b])
      cuad([x, 0, zf], [x, yLow, zf], [x, yHigh, zt], [x, 0, zt], 'ladrillo', BR);
    cuad([a, 0, zf], [b, 0, zf], [b, yLow, zf], [a, yLow, zf], 'ladrillo', BR);
    cuad([a, yLow, zf], [b, yLow, zf], [b, yHigh, zt], [a, yHigh, zt], 'ladrillo', BR2);
    caja(a, b, 0, yHigh, zt, ZG, 'ladrillo', BR);
  };
  pretil(0.1, 0.5, 1.0, 2.5);
  pretil(22.8, 23.2, 1.1, 2.75);

  // ---------- Recessed ground floor ----------
  for (const q of [[0.5, 1.9], [4.5, 6.0], [11.0, 13.0], [18.9, 20.4], [21.9, 22.8]]) {
    caja(q[0], q[1], TER, SOF, 1.2, ZG, 'ladrillo', BR2);
    // stepped edges of the piers
    if (q[0] > 1) caja(q[0] - 0.12, q[0], TER, SOF, 1.4, ZG, 'ladrillo', BR3);
    if (q[1] < 22) caja(q[1], q[1] + 0.12, TER, SOF, 1.4, ZG, 'ladrillo', BR3);
  }
  caja(0.5, 22.8, 4.25, SOF, 1.3, ZG, 'ladrillo', BR3);
  cuad([0.5, 4.25, 1.3], [22.8, 4.25, 1.3], [22.8, 4.25, ZG], [0.5, 4.25, ZG], 'ladrillo', BR3);

  const vitrina = (a, b, n) => {
    ventana('frente', a, b, TER + 0.08, 3.8, ZG, { vidrio: ESM, marco: MARCO, grosor: 0.07, nx: n, ny: 1 });
    ventana('frente', a, b, 3.8, 4.25, ZG, { vidrio: OSC, marco: MARCO, grosor: 0.05, nx: n, ny: 1 });
  };
  const puerta = (a, b, vid) => {
    const m = a + (b - a) * 0.68;
    ventana('frente', a, m, TER, 4.2, ZG, { vidrio: vid, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1 });
    ventana('frente', m, b, TER, 4.2, ZG, { vidrio: vid, marco: MARCO, grosor: 0.12, saliente: 0.08, nx: 1, ny: 1 });
    caja(m - 0.09, m - 0.05, 2.4, 3.0, 1.46, ZG, 'metal', 0xc4c6c6);
  };
  puerta(2.02, 3.15, ESM);
  vitrina(3.15, 4.38, 2);
  puerta(6.12, 7.3, 0xc3c7c8);
  vitrina(7.3, 10.88, 3);
  vitrina(13.12, 17.5, 3);
  ventana('frente', 17.5, 18.78, TER, 4.2, ZG, { vidrio: 0xa3a9ac, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1 });
  ventana('frente', 20.52, 21.78, TER, 4.2, ZG, { vidrio: OSC, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1 });
  // notices on glass and small wall plaques
  caja(6.35, 6.65, 3.1, 3.5, 1.52, ZG, 'liso', 0xe6e6e2);
  caja(20.75, 21.0, 2.8, 3.15, 1.52, ZG, 'liso', 0xe6e6e2);
  for (const x of [0.75, 1.3, 11.9, 19.4])
    caja(x, x + 0.32, 3.8, 4.0, 1.17, 1.2, 'liso', 0xcdbb9c);
  // downlights in the soffit
  for (let i = 0; i < 8; i++) {
    const x = 2.2 + i * 3.6;
    caja(x, x + 0.16, SOF - 0.04, SOF, 0.6, 0.76, 'liso', 0xf0eadc);
  }
  // coloured pennants above the right-hand entrance
  const banderas = [0xe8e4dc, 0x5067a8, 0xd9b8a8, 0xb83a3c, 0xe8e4dc, 0x7a5a94];
  for (let i = 0; i < 12; i++) {
    const x = 19.2 + i * 0.26;
    caja(x, x + 0.21, SOF - 0.24, SOF, 0.05, 0.08, 'liso', banderas[i % 6]);
  }

  // ---------- Garage and patterned window ----------
  caja(25.6, 28.0, 0, 2.2, 1.9, 2.0, 'metal', 0x2d2b2a);
  for (let i = 0; i < 10; i++)
    caja(25.7, 27.9, 0.15 + i * 0.2, 0.23 + i * 0.2, 1.86, 1.9, 'metal', 0x484442);
  caja(25.55, 25.67, 0, 2.2, 1.8, 2.0, 'metal', 0x1f1d1c);
  caja(25.8, 26.35, 1.6, 1.8, 1.83, 1.9, 'liso', 0xd79a35);
  // address letters: only partly legible in the photos
  aviso('frente', 24.7, 26.5, 2.32, 2.62, 1.57, 'CLL 84A 12-62', { fondo: BR2, tinta: 0x2a1c17 });
  ventana('frente', 23.4, 27.9, 2.75, 4.35, ZG, { vidrio: 0x35443f, marco: MARCO, grosor: 0.08, nx: 2, ny: 1 });
  const mx = 25.65, my = 3.55, mz = 1.55;
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4, c = Math.cos(t), s = Math.sin(t);
    const pt = (r, w) => [mx + c * r - s * w, my + s * r + c * w, mz];
    cuad(pt(0.16, 0), pt(0.38, 0.12), pt(0.64, 0), pt(0.38, -0.12), 'liso', 0xa9bdb2);
  }
  for (const r of [0.95, 1.3, 1.65]) {
    for (const s of [-1, 1]) {
      const a = mx + s * r;
      cuad([a, my - 0.4, mz], [a + 0.03, my - 0.4, mz], [a + 0.03, my + 0.4, mz], [a, my + 0.4, mz], 'liso', 0x8fa399);
      const b = mx + s * (r - 0.3);
      cuad([a, my + 0.4, mz], [a + 0.03, my + 0.4, mz], [b + 0.03, my + 0.68, mz], [b, my + 0.68, mz], 'liso', 0x8fa399);
      cuad([a, my - 0.4, mz], [a + 0.03, my - 0.4, mz], [b + 0.03, my - 0.68, mz], [b, my - 0.68, mz], 'liso', 0x8fa399);
    }
  }

  // Right-hand brick base with frosted glass screen and metal bars
  caja(28.0, X1, 0, 2.7, 0, ZG, 'ladrillo', BR);
  baranda('frente', 28.1, 29.85, 2.7, 0.1, { alto: 1.6, color: 0x4b4f50, vidrio: 0x9fb0a9 });
  for (let i = 0; i < 6; i++)
    caja(28.03, 28.09, 2.7, SOF, 0.2 + i * 0.23, 0.26 + i * 0.23, 'metal', 0xa9adae);

  // ---------- Right side (inferred, same rhythm) ----------
  for (let j = 0; j < 6; j++)
    for (const z of [4.0, 8.0, 12.0])
      ventana('der', z - HW, z + HW, S0 + j * DY, S0 + j * DY + HV, X1,
        { vidrio: vidrios[(j + z) % 4], marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1 });

  // ---------- Back (inferred, same rhythm) ----------
  for (let j = 0; j < 6; j++)
    cols.forEach((c, i) =>
      ventana('fondo', c - HW, c + HW, S0 + j * DY, S0 + j * DY + HV, ZB,
        { vidrio: vidrios[(i + j * 3) % 4], marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 }));
  for (const i of [1, 2, 5, 6])
    ventana('fondo', cols[i] - 1.1, cols[i] + 1.1, 1.5, 3.7, ZB, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  caja(14.6, 16.0, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x4a4644);

  // ---------- Roof ----------
  techo(X0 + 0.25, X1 - 0.25, ZV, ZB - 0.25, ROOF + 0.02, 'concreto', 0x8c8780);
  caja(X0, X0 + 0.25, ROOF, TOP, ZV, ZB, 'ladrillo', BR);
  caja(X1 - 0.25, X1, ROOF, TOP, ZV, ZB, 'ladrillo', BR);
  caja(X0 + 0.25, X1 - 0.25, ROOF, TOP, ZB - 0.25, ZB, 'ladrillo', BR);
  // dark glass balustrade of the roof terrace
  baranda('frente', 13.8, 25.4, TOP, 0.4, { alto: 0.8, color: 0x3c4648, vidrio: 0x4d6468 });
  // stair and lift core, plant units
  caja(11.5, 17.5, ROOF, 24.3, 8.5, 13.0, 'ladrillo', BR2);
  caja(11.4, 17.6, 24.3, 24.4, 8.4, 13.1, 'concreto', 0x9a958d);
  caja(12.2, 13.1, ROOF, 24.0, 8.44, 8.5, 'metal', 0x55504c);
  ventana('frente', 14.2, 16.6, 22.9, 23.9, 8.5, { vidrio: 0x34465a, marco: MARCO, nx: 3, ny: 1 });
  caja(20.5, 22.3, ROOF, 23.1, 9.5, 11.0, 'metal', 0xa5a8a8);
  caja(23.2, 25.0, ROOF, 23.1, 9.5, 11.0, 'metal', 0xa5a8a8);
}
