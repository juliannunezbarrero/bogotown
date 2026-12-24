export const medidas = { ancho: 48.3, fondo: 28.7, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654a, BR2 = 0x9c5b42, HUECO = 0x43261d, CON = 0x8d867a, CON2 = 0x77726a;
  const VID = 0x6f8a9e, VID2 = 0x5a7080, MAR = 0xb4b8ba, BLA = 0xe4e4e0, RIEL = 0x6f777c, OSC = 0x1f1e1e;
  const W = 1.3;
  const Y = k => 2.1 + 2.75 * k;
  const TOP = Y(7);

  // box with a visible underside
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // light railing between two plan points
  const riel = (xa, za, xb, zb, y, alto, n, postes) => {
    for (let i = 1; i <= n; i++) {
      const h = y + alto * i / n;
      cuad([xa, h - 0.045, za], [xb, h - 0.045, zb], [xb, h, zb], [xa, h, za], 'metal', RIEL);
    }
    const L = Math.hypot(xb - xa, zb - za), dx = (xb - xa) / L * 0.05, dz = (zb - za) / L * 0.05;
    for (let i = 0; i <= postes; i++) {
      const t = i / postes * (L - 0.05) / L;
      const x = xa + (xb - xa) * t, z = za + (zb - za) * t;
      cuad([x, y, z], [x + dx, y, z + dz], [x + dx, y + alto, z + dz], [x, y + alto, z], 'metal', RIEL);
    }
  };
  const cilindro = (cx, cz, r, y0, y1, m, c) => {
    const N = 8;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], m, c);
    }
    techo(cx - r * 0.7, cx + r * 0.7, cz - r * 0.7, cz + r * 0.7, y1, m, c);
  };

  // ---------- MASSING ----------
  caja(0.9, 48.0, 0, 2.1, 2.3, 22.6, 'ladrillo', BR2);
  caja(3.6, 48.0, 0, 2.1, 22.6, 28.4, 'ladrillo', BR2);
  caja(0.9, 48.0, 2.1, TOP, W, 22.6, 'ladrillo', BR);
  caja(3.6, 48.0, 2.1, TOP, 22.6, 28.4, 'ladrillo', BR);
  cuad([0.9, 2.1, W], [48, 2.1, W], [48, 2.1, 2.3], [0.9, 2.1, 2.3], 'concreto', CON2);
  techo(0.95, 47.9, 1.5, 22.5, TOP + 0.03, 'concreto', 0x9a958c);
  techo(3.7, 47.9, 22.5, 28.3, TOP + 0.03, 'concreto', 0x9a958c);
  // roof parapets
  caja(22.4, 48.0, TOP, TOP + 1.05, W, W + 0.22, 'ladrillo', BR);
  caja(47.78, 48.0, TOP, TOP + 1.05, W, 28.4, 'ladrillo', BR);
  caja(3.6, 48.0, TOP, TOP + 1.05, 28.18, 28.4, 'ladrillo', BR);
  caja(3.6, 3.82, TOP, TOP + 1.05, 22.4, 28.4, 'ladrillo', BR);
  caja(0.9, 3.82, TOP, TOP + 1.05, 22.38, 22.6, 'ladrillo', BR);
  caja(0.9, 1.12, TOP, TOP + 1.05, 13.5, 22.6, 'ladrillo', BR);

  // corner pier, full height, with brick lattice
  caja(0.6, 3.6, 0, 27.9, 1.2, 4.2, 'ladrillo', BR);
  rejilla(1.0, 3.3, 25.9, 27.6, 5, 4, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, 1.18, 'liso', HUECO), { margenX: 0.1, margenY: 0.09 });
  rejilla(1.6, 3.9, 25.9, 27.6, 5, 4, (a0, a1, y0, y1) =>
    pano('izq', a0, a1, y0, y1, 0.58, 'liso', HUECO), { margenX: 0.1, margenY: 0.09 });

  // eighth storey and lattice tower
  caja(0.9, 22.4, TOP, 25.0, W, 13.5, 'ladrillo', BR);
  techo(1.1, 22.2, 6, 13.3, 25.03, 'concreto', 0x9a958c);
  caja(10.0, 22.4, 25.0, 27.6, W, 6.0, 'ladrillo', BR);
  rejilla(11.4, 21.6, 25.6, 27.35, 12, 4, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, W - 0.02, 'liso', HUECO), { margenX: 0.2, margenY: 0.09 });
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 4 + i * 4.6, 6.6 + i * 4.6, 22.4, 24.3, 13.5, { vidrio: VID, marco: MAR, nx: 2 });
  }
  ventana('der', 7.5, 11.5, 21.6, 24.0, 22.4, { vidrio: VID, marco: MAR, nx: 3 });

  // ---------- FRONT BAYS ----------
  // seg: [from, to, type (1 glass, 0 white panel), mullions]
  const bahia = (x0, x1, k, segs, alzaHasta) => {
    const y = Y(k), s = y + 1.35, t = y + 2.75, g = 0.42;
    vol(x0, x1, y, s, 0.1, W + 0.1, 'ladrillo', BR);
    caja(x0 + 0.15, x1 - 0.15, s, t, g, W + 0.1, 'liso', 0xa9a9a4);
    const a = x0 + 0.15, L = x1 - x0 - 0.3;
    for (const q of segs) {
      const b0 = a + L * q[0], b1 = a + L * q[1];
      const sb = (alzaHasta && q[1] <= alzaHasta) ? s + 0.4 : s + 0.02;
      if (q[2]) ventana('frente', b0, b1, sb, t - 0.02, g, { vidrio: q[4] || VID, marco: MAR, nx: q[3] });
      else pano('frente', b0, b1, sb, t, g - 0.03, 'liso', BLA);
    }
    if (alzaHasta) caja(x0, a + L * alzaHasta, s, s + 0.4, 0.1, g + 0.05, 'ladrillo', BR);
    pano('der', g + 0.05, W - 0.02, s + 0.05, t - 0.05, x1 - 0.13, 'vidrio', VID);
    pano('izq', g + 0.05, W - 0.02, s + 0.05, t - 0.05, x0 + 0.13, 'vidrio', VID);
    const rx = alzaHasta ? a + L * alzaHasta : x0 + 0.05;
    riel(rx, 0.16, x1 - 0.05, 0.16, s, 0.42, 2, alzaHasta ? 3 : 5);
    riel(x1 - 0.05, 0.16, x1 - 0.05, W, s, 0.42, 2, 1);
  };
  const CORT = 0x9aa3a5;
  const patA = [
    [[0, 0.38, 1, 3, 0x77736f], [0.38, 0.57, 0], [0.57, 1, 1, 3, CORT]],
    [[0, 0.38, 1, 3, CORT], [0.38, 0.57, 0], [0.57, 1, 1, 3]],
    [[0, 0.38, 1, 2], [0.38, 0.6, 1, 1], [0.6, 1, 1, 2]],
    [[0, 0.4, 1, 2], [0.4, 0.6, 0], [0.6, 1, 1, 2]],
    [[0, 0.4, 1, 2, 0x47698f], [0.4, 0.62, 1, 1, 0x47698f], [0.62, 1, 1, 2, 0x47698f]],
    [[0, 0.4, 1, 2, VID2], [0.4, 0.6, 0], [0.6, 1, 1, 2, VID2]],
    [[0, 0.4, 1, 2], [0.4, 0.6, 0], [0.6, 1, 1, 2]]
  ];
  const patB = [
    [[0, 0.4, 1, 2, VID2], [0.4, 0.58, 0], [0.58, 1, 1, 3, 0xc3c8c9]],
    [[0, 0.42, 1, 2], [0.42, 0.6, 0], [0.6, 1, 1, 2, CORT]],
    [[0, 0.42, 1, 2], [0.42, 0.6, 0], [0.6, 1, 1, 2]],
    [[0, 0.42, 1, 2, VID2], [0.42, 0.6, 0], [0.6, 1, 1, 1]],
    [[0, 0.42, 1, 2, 0xc3c8c9], [0.42, 0.6, 0], [0.6, 1, 1, 2]],
    [[0, 0.42, 1, 2], [0.42, 0.6, 0], [0.6, 1, 1, 2, CORT]],
    [[0, 0.38, 1, 2, CORT], [0.38, 0.6, 0], [0.6, 1, 1, 2, CORT]]
  ];
  for (let k = 0; k < 7; k++) {
    bahia(3.6, 14.0, k, patA[k], (k === 1 || k === 5 || k === 6) ? 0.57 : 0);
    bahia(22.6, 32.2, k, patB[k], 0);
    bahia(41.0, 48.3, k, k % 2
      ? [[0, 0.35, 0], [0.35, 1, 1, 3]]
      : [[0, 0.5, 1, 2, VID2], [0.5, 0.7, 0], [0.7, 1, 1, 1]], 0);
  }
  // terrace parapets over bays B and C
  vol(22.6, 32.2, TOP, TOP + 1.35, 0.1, W + 0.1, 'ladrillo', BR);
  vol(41.0, 48.3, TOP, TOP + 1.2, 0.1, W + 0.1, 'ladrillo', BR);
  riel(22.7, 0.25, 32.1, 0.25, TOP + 1.35, 0.45, 2, 6);
  riel(41.1, 0.25, 48.2, 0.25, TOP + 1.2, 0.6, 3, 5);
  for (let i = 0; i < 11; i++) {
    const h = 0.35 + 0.12 * ((i * 5) % 4);
    caja(22.9 + i * 0.8, 23.5 + i * 0.8, TOP + 1.35, TOP + 1.35 + h, 0.4, 0.9, 'liso', i % 2 ? 0x3f5a35 : 0x4d6640);
  }

  // ---------- ARCHED TOP STOREY OF BAY A ----------
  vol(3.6, 14.0, TOP, TOP + 1.35, 0.1, W + 0.1, 'ladrillo', BR);
  const SA = TOP + 1.35, CT = 25.6;
  caja(3.6, 13.6, SA, 25.4, 0.5, W + 0.1, 'ladrillo', BR);
  ventana('frente', 5.2, 12.0, SA + 0.02, 24.95, 0.5, { vidrio: CORT, marco: MAR, nx: 6 });
  riel(3.7, 0.16, 13.9, 0.16, SA, 0.42, 2, 5);
  vol(3.6, 5.2, 23.7, CT, -0.15, W + 0.1, 'concreto', CON);
  vol(12.0, 13.6, 23.7, CT, -0.15, W + 0.1, 'concreto', CON);
  const arco = x => 23.7 + 1.2 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 8.6) / 3.4, 2)));
  for (let i = 0; i < 14; i++) {
    const a = 8.6 - 3.4 * Math.cos(Math.PI * i / 14), b = 8.6 - 3.4 * Math.cos(Math.PI * (i + 1) / 14);
    const ya = arco(a), yb = arco(b);
    cuad([a, ya, -0.15], [b, yb, -0.15], [b, CT, -0.15], [a, CT, -0.15], 'concreto', CON);
    cuad([a, ya, -0.15], [b, yb, -0.15], [b, yb, 0.5], [a, ya, 0.5], 'concreto', CON2);
  }
  techo(5.2, 12.0, -0.15, W + 0.1, CT, 'concreto', CON);

  // ---------- BALCONIES ----------
  const balcon = (x0, x1, k) => {
    const y = Y(k) + 0.75, zf = -0.15, b = y - 0.28, c = y - 0.65;
    const xa = x0 + 0.6, xb = x1 - 0.6, zi = W - 0.45;
    caja(x0, x1, b, y, zf, W + 0.05, 'concreto', CON2);
    cuad([x0, b, zf], [x1, b, zf], [xb, c, zi], [xa, c, zi], 'concreto', CON2);
    cuad([x0, b, zf], [xa, c, zi], [xa, c, W], [x0, b, W], 'concreto', CON2);
    cuad([x1, b, zf], [xb, c, zi], [xb, c, W], [x1, b, W], 'concreto', CON2);
    cuad([xa, c, zi], [xb, c, zi], [xb, c, W], [xa, c, W], 'concreto', CON2);
    riel(x0 + 0.05, zf + 0.05, x1 - 0.05, zf + 0.05, y, 0.92, 5, 4);
    riel(x0 + 0.05, zf + 0.05, x0 + 0.05, W, y, 0.92, 5, 1);
    riel(x1 - 0.05, zf + 0.05, x1 - 0.05, W, y, 0.92, 5, 1);
  };
  const puerta = (a0, a1, k, v) =>
    ventana('frente', a0, a1, Y(k) + 0.77, Y(k) + 2.8, W, { vidrio: v, marco: MAR, nx: 3 });
  for (let k = 0; k < 7; k++) {
    const v = k % 3 === 0 ? CORT : VID;
    balcon(14.05, 18.1, k);
    puerta(14.4, 17.2, k, v);
    if (k < 6) {
      balcon(18.35, 22.55, k);
      puerta(18.8, 21.6, k, k % 2 ? VID : CORT);
    } else {
      ventana('frente', 18.9, 21.7, Y(k) + 0.95, Y(k) + 2.7, W, { vidrio: VID, marco: MAR, nx: 3 });
      riel(18.9, W - 0.09, 21.7, W - 0.09, Y(k) + 0.95, 0.5, 2, 2);
    }
    balcon(32.25, 35.5, k);
    puerta(32.6, 34.9, k, VID);
    ventana('frente', 36.1, 37.9, Y(k) + 1.2, Y(k) + 2.7, W, { vidrio: k % 2 ? CORT : VID, marco: MAR, nx: 2 });
    balcon(38.4, 40.95, k);
    puerta(38.7, 40.7, k, VID2);
  }

  // ---------- GROUND LEVEL (recessed parking and entrance) ----------
  const col = [4.0, 8.6, 13.4, 17.9, 22.6, 27.2, 31.8, 36.4, 40.8, 44.4, 47.4];
  for (const x of col) caja(x, x + 0.6, 0, 2.1, 0.6 + 0.7, 2.35, 'ladrillo', BR);
  for (let i = 0; i < col.length - 1; i++) {
    const a = col[i] + 0.7, b = col[i + 1] - 0.1;
    if (i === 6) {
      ventana('frente', a, b, 0.02, 2.05, 2.3, { vidrio: VID2, marco: 0x3a3a3a, nx: 4 });
    } else {
      pano('frente', a, b, 0.45, 1.95, 2.28, 'liso', OSC);
      for (let j = 1; j < 8; j++) {
        const x = a + (b - a) * j / 8;
        pano('frente', x - 0.025, x + 0.025, 0.45, 1.95, 2.26, 'metal', 0x55585a);
      }
    }
  }

  // ---------- LEFT SIDE ----------
  const lado = (z0, z1, k) => {
    const y = Y(k), s = y + 1.35, t = y + 2.75, L = z1 - z0 - 0.3, a = z0 + 0.15;
    vol(0, 1.0, y, s, z0, z1, 'ladrillo', BR);
    caja(0.3, 1.0, s, t, z0 + 0.15, z1 - 0.15, 'liso', 0xa9a9a4);
    ventana('izq', a, a + L * 0.45, s + 0.02, t - 0.02, 0.3, { vidrio: k % 2 ? VID : VID2, marco: MAR, nx: 3 });
    if (k % 3 === 1) pano('izq', a + L * 0.45, a + L * 0.6, s, t, 0.27, 'liso', BLA);
    else pano('izq', a + L * 0.45, a + L * 0.6, s + 0.05, t - 0.05, 0.28, 'vidrio', VID);
    ventana('izq', a + L * 0.6, a + L, s + 0.02, t - 0.02, 0.3, { vidrio: VID, marco: MAR, nx: 2 });
    pano('fondo', 0.35, 0.88, s + 0.05, t - 0.05, z1 - 0.13, 'vidrio', VID);
    pano('frente', 0.35, 0.88, s + 0.05, t - 0.05, z0 + 0.13, 'vidrio', VID);
    riel(0.06, z0 + 0.05, 0.06, z1 - 0.05, s, 0.42, 2, 4);
  };
  for (let k = 0; k < 8; k++) {
    lado(4.2, 13.5, k);
    if (k < 7) lado(14.6, 22.6, k);
  }
  vol(0, 1.0, Y(8), 25.2, 4.2, 13.5, 'ladrillo', BR);
  vol(0, 1.0, TOP, TOP + 1.2, 14.6, 22.6, 'ladrillo', BR);
  for (let i = 0; i < 3; i++) pano('izq', 5 + i * 6, 9.4 + i * 6, 0.5, 1.9, 0.88, 'liso', OSC);

  // ---------- RIGHT SIDE, BACK AND NOTCH ----------
  for (let k = 0; k < 7; k++) {
    const s = Y(k) + 1.2, t = Y(k) + 2.65;
    for (const z of [7, 12.5, 18, 23.5])
      ventana('der', z, z + 1.8, s, t, 48.0, { vidrio: VID, marco: MAR });
    for (let i = 0; i < 7; i++) {
      const x = 5.2 + i * 6.2;
      ventana('fondo', x, x + (i % 2 ? 2.0 : 3.8), s, t, 28.4, { vidrio: i % 3 ? VID : CORT, marco: MAR, nx: i % 2 ? 1 : 2 });
    }
    ventana('izq', 24.4, 26.6, s, t, 3.6, { vidrio: VID, marco: MAR });
  }
  for (let i = 0; i < 6; i++) pano('fondo', 6 + i * 7, 10 + i * 7, 0.3, 1.95, 28.42, 'liso', OSC);

  // ---------- ROOF VOLUMES ----------
  // penthouse with deep loggia and round columns
  caja(29.0, 41.0, TOP, 23.7, 4.6, 12.0, 'ladrillo', BR2);
  vol(29.0, 41.0, 23.7, 24.7, 2.0, 12.0, 'ladrillo', BR);
  caja(29.0, 29.6, TOP, 23.7, 2.0, 4.7, 'ladrillo', BR);
  caja(40.4, 41.0, TOP, 23.7, 2.0, 4.7, 'ladrillo', BR);
  techo(29.2, 40.8, 2.2, 11.8, 24.72, 'concreto', 0x9a958c);
  for (const x of [32.2, 35.0, 37.8]) cilindro(x, 2.8, 0.36, TOP, 23.7, 'concreto', 0xa39c90);
  for (let i = 0; i < 4; i++)
    pano('frente', 30.0 + i * 2.7, 31.9 + i * 2.7, TOP + 0.1, 23.5, 4.58, 'vidrio', VID2);
  for (const x of [31.5, 33.2, 38.2]) {
    cilindro(x, 3.6, 0.5, 24.7, 25.6, 'metal', 0x8b8f90);
    cilindro(x, 3.6, 0.62, 25.6, 25.85, 'metal', 0x5e6263);
  }
  // slim lattice tower at the right end
  caja(44.8, 48.0, TOP, 25.9, 1.6, 5.2, 'ladrillo', BR);
  pano('izq', 1.6, 5.2, TOP + 0.05, 25.9, 44.78, 'liso', 0xd9d3c8);
  rejilla(45.2, 47.7, 23.6, 25.6, 5, 5, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, 1.58, 'liso', HUECO), { margenX: 0.1, margenY: 0.09 });
  // rear stair and lift housing
  caja(20.0, 27.0, TOP, 24.2, 15.0, 20.5, 'ladrillo', BR2);
  techo(20.2, 26.8, 15.2, 20.3, 24.23, 'concreto', 0x9a958c);
}
