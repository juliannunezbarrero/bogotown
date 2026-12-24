export const medidas = { ancho: 12.5, fondo: 23.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x7d4a3c, BRICK2 = 0x874f3e, WHITE = 0xe6e5e0, WB = 0xe2e2de;
  const GREY = 0x9a9fa1, DARK = 0x3a3533, GLASS = 0x6f7f88, RED = 0xa04a42;
  const TILES = [0xb9694a, 0xa95a3e, 0xc67c5a, 0x9c5540, 0xbd7252];

  // ---------- ground slabs of the front yard ----------
  caja(0.1, 6.7, 0, 0.08, 2.3, 5.8, 'concreto', 0x9b968c);
  caja(6.7, 12.5, 0, 0.08, 0.4, 5.8, 'concreto', 0x9b968c);
  techo(0.3, 4.2, 2.6, 5.68, 0.1, 'liso', 0x5f8a3a);
  techo(4.3, 6.6, 2.6, 5.68, 0.1, 'ladrillo', 0xa8705c);
  techo(6.98, 12.28, 0.7, 5.68, 0.1, 'ladrillo', 0xa8705c);

  // ---------- main volumes ----------
  caja(0.1, 12.5, 0, 2.9, 5.7, 12.8, 'ladrillo', BRICK);
  caja(0.1, 12.5, 2.9, 6.0, 5.2, 12.8, 'ladrillo', BRICK);
  caja(0.1, 12.5, 2.78, 2.95, 5.12, 5.75, 'liso', WHITE);
  caja(0.1, 12.5, 6.0, 6.3, 4.92, 12.8, 'liso', WHITE);
  caja(0.1, 12.5, 6.24, 6.31, 4.86, 4.95, 'metal', 0xc9c9c5);
  // rear wing
  caja(6.02, 12.5, 0, 5.75, 12.8, 23.5, 'ladrillo', BRICK2);
  caja(6.02, 12.5, 5.75, 5.95, 12.8, 23.5, 'liso', WHITE);
  techo(6.1, 12.4, 12.85, 23.4, 5.97, 'concreto', 0x8d857d);

  // low pitched red roof
  inclinado(0.1, 12.5, 6.3, 4.92, 7.1, 9, 'liso', RED);
  inclinado(0.1, 12.5, 7.1, 9, 6.3, 12.8, 'liso', RED);
  for (const x of [0.12, 12.48]) {
    cuad([x, 6.3, 4.92], [x, 6.7, 6.96], [x, 7.1, 9], [x, 6.3, 12.8], 'ladrillo', BRICK);
  }
  for (let i = 0; i <= 24; i++) {
    const x = 0.12 + i * 0.512;
    inclinado(x, x + 0.05, 6.32, 4.95, 7.1, 8.95, 'liso', 0x8a3d37);
  }

  // projecting central brick tower
  caja(6.3, 8.8, 2.9, 6.95, 4.65, 7.6, 'ladrillo', BRICK2);
  caja(6.26, 8.84, 6.95, 7.02, 4.61, 7.64, 'concreto', 0x6d4a40);

  // ---------- upper floor, street side ----------
  caja(0.66, 5.5, 4.3, 5.85, 5.14, 5.22, 'liso', WHITE);
  const op = {vidrio: GLASS, marco: DARK, grosor: 0.06, saliente: 0.05};
  ventana('frente', 0.92, 2.44, 4.4, 5.7, 5.14, {...op, nx: 3});
  ventana('frente', 2.73, 3.82, 4.4, 5.7, 5.14, {...op, nx: 2});
  ventana('frente', 4.08, 5.24, 4.4, 5.7, 5.14, {...op, nx: 2});
  caja(0.66, 5.5, 4.22, 4.32, 5.04, 5.22, 'concreto', 0x8a7168);

  caja(8.95, 12.3, 4.3, 5.85, 5.14, 5.22, 'liso', WHITE);
  ventana('frente', 9.28, 11.93, 4.4, 5.7, 5.14, {...op, nx: 5});
  caja(9.1, 12.1, 4.22, 4.32, 5.04, 5.22, 'concreto', 0x8a7168);
  // pale curtains read as light vertical strips at the window sides
  for (const [a, b] of [[1.0, 1.35], [2.8, 3.15], [4.7, 5.15], [9.36, 9.75], [11.45, 11.85]])
    pano('frente', a, b, 4.48, 5.62, 5.125, 'vidrio', 0xc9cdca);
  // window security bars, right window
  for (let i = 1; i < 14; i++) {
    const x = 9.28 + i * 0.189;
    pano('frente', x - 0.008, x + 0.008, 4.42, 5.68, 5.075, 'metal', 0x4a4a48);
  }
  // downpipes
  caja(0.2, 0.32, 0.05, 6.0, 5.08, 5.22, 'metal', WHITE);
  caja(12.33, 12.45, 0.05, 6.0, 5.08, 5.22, 'metal', WHITE);

  // ---------- ground floor, street side ----------
  caja(0.75, 2.75, 0.08, 2.55, 5.62, 5.72, 'liso', 0x8a5a34);
  ventana('frente', 0.85, 1.35, 0.3, 2.45, 5.62, {vidrio: GLASS, marco: 0x7a4c2a, ny: 3});
  pano('frente', 1.42, 2.1, 0.1, 2.4, 5.6, 'liso', 0x6b3f22);
  ventana('frente', 2.17, 2.67, 0.3, 2.45, 5.62, {vidrio: GLASS, marco: 0x7a4c2a, ny: 3});
  caja(0.6, 2.9, 0.08, 0.2, 5.3, 5.72, 'ladrillo', 0x8d5442);
  caja(3.2, 6.1, 0.08, 2.8, 5.62, 5.72, 'liso', WHITE);
  ventana('frente', 3.5, 5.7, 0.9, 2.4, 5.62, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 2});
  // white garage doors with small dark lights above
  caja(6.5, 12.3, 0.08, 2.8, 5.6, 5.72, 'liso', WHITE);
  for (let i = 0; i < 2; i++) {
    const a = 6.75 + i * 2.8;
    pano('frente', a, a + 2.6, 0.12, 2.3, 5.59, 'metal', 0xeeeeea);
    for (let k = 1; k < 8; k++)
      pano('frente', a + k * 0.325 - 0.01, a + k * 0.325 + 0.01, 0.12, 2.3, 5.58, 'liso', 0xbfc0bc);
    ventana('frente', a + 0.4, a + 2.2, 2.4, 2.7, 5.6, {vidrio: 0x2c3338, marco: 0x55585a, grosor: 0.04, nx: 3});
  }

  // ---------- side boundary walls ----------
  caja(0.1, 0.3, 0, 2.6, 2.3, 5.8, 'ladrillo', 0x9a6a55);
  caja(12.3, 12.5, 0, 2.6, 0.4, 5.8, 'ladrillo', 0x9a6a55);

  // ---------- street enclosure ----------
  const zl = 2.3, zr = 0.4, t = 0.25;
  const reja = (a, b, y0, y1, z, step) => {
    caja(a, b, y0, y0 + 0.06, z + 0.09, z + 0.15, 'metal', GREY);
    caja(a, b, y1 - 0.06, y1, z + 0.09, z + 0.15, 'metal', GREY);
    const ym = y0 + (y1 - y0) * 0.47;
    caja(a, b, ym, ym + 0.05, z + 0.09, z + 0.15, 'metal', GREY);
    const n = Math.max(2, Math.round((b - a) / step));
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.018, x + 0.018, y0, y1, z + 0.08, z + 0.13, 'metal', 0xa9adae);
    }
  };
  // left: low white brick walls, piers and bars
  caja(0.1, 4.4, 0, 0.7, zl, zl + t, 'ladrillo', WB);
  caja(0.1, 4.4, 0.7, 0.78, zl - 0.05, zl + t + 0.05, 'liso', WHITE);
  for (const [a, b] of [[0.1, 0.35], [2.28, 2.66], [4.14, 4.4]])
    caja(a, b, 0, 2.55, zl - 0.03, zl + t + 0.03, 'ladrillo', WB);
  reja(0.35, 2.28, 0.78, 2.5, zl, 0.15);
  reja(2.66, 4.14, 0.78, 2.5, zl, 0.15);
  // pedestrian gate
  caja(4.4, 4.48, 0, 2.55, zl + 0.05, zl + 0.18, 'metal', GREY);
  caja(5.47, 5.55, 0, 2.55, zl + 0.05, zl + 0.18, 'metal', GREY);
  reja(4.48, 5.47, 0.08, 2.5, zl, 0.13);
  caja(5.3, 5.46, 1.0, 1.25, zl + 0.05, zl + 0.16, 'metal', 0x7d8284);
  // broad white brick pier
  caja(5.55, 6.72, 0, 2.6, zl - 0.03, zl + t + 0.03, 'ladrillo', WB);
  const pz = zl - 0.03;
  ventana('frente', 5.86, 6.46, 1.68, 2.32, pz, {vidrio: 0x59636a, marco: 0x8d9294, grosor: 0.05});
  for (let i = 0; i < 4; i++) {
    const x = 5.9 + i * 0.13, y = 1.72;
    const z = pz - 0.065, w = 0.018;
    for (let j = 0; j < 4; j++) {
      const q = y + j * 0.14;
      cuad([x, q, z], [x + w, q, z], [x + 0.13, q + 0.14, z], [x + 0.13 - w, q + 0.14, z], 'metal', 0xd2d4d3);
      cuad([x + 0.13 - w, q, z], [x + 0.13, q, z], [x + w, q + 0.14, z], [x, q + 0.14, z], 'metal', 0xd2d4d3);
    }
  }
  caja(6.0, 6.34, 1.46, 1.58, pz - 0.03, pz + 0.02, 'metal', 0x8d9294);
  pano('frente', 6.05, 6.29, 1.5, 1.54, pz - 0.035, 'liso', 0x33383a);
  // return wall between the two street alignments
  caja(6.72, 6.94, 0, 2.6, zr, zl + t, 'ladrillo', WB);
  // garage gates
  for (const x of [6.94, 8.34, 9.72, 11.0, 12.2])
    caja(x, x + 0.1, 0, 2.55, zr + 0.04, zr + 0.2, 'metal', GREY);
  reja(7.04, 8.34, 0.08, 2.35, zr, 0.13);
  reja(8.44, 9.72, 0.08, 2.35, zr, 0.13);
  reja(9.82, 11.0, 0.08, 2.35, zr, 0.13);
  reja(11.1, 12.2, 0.08, 2.35, zr, 0.13);

  // clay tile canopy over the enclosure
  const tejas = (x0, x1, z0) => {
    const zm = z0 + 0.42, z1 = z0 + 0.84, yb = 2.6, yt = 2.96;
    caja(x0, x1, 2.5, 2.61, z0 + 0.12, z1 - 0.12, 'concreto', 0x8b7464);
    inclinado(x0, x1, yb, z0, yt, zm, 'liso', 0x7d4633);
    inclinado(x0, x1, yt, zm, yb, z1, 'liso', 0x9a5840);
    for (const x of [x0, x1])
      cuad([x, yb, z0], [x, yt, zm], [x, yb, z1], [x, yb, zm], 'liso', 0x8f523c);
    const n = Math.round((x1 - x0) / 0.21), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.01, b = x0 + (i + 1) * w - 0.01;
      for (let r = 0; r < 2; r++) {
        const c = TILES[(i * 3 + r * 2 + (i % 7)) % 5];
        const za = z0 + r * 0.21, zb = za + 0.21;
        const ya = yb + r * 0.18 + 0.02, yc = yb + (r + 1) * 0.18;
        const h = 0.085, m = 0.05;
        cuad([a, ya - 0.02, za], [a + m, ya + h, za], [a + m, yc + h - 0.03, zb], [a, yc, zb], 'liso', c);
        cuad([a + m, ya + h, za], [b - m, ya + h, za], [b - m, yc + h - 0.03, zb], [a + m, yc + h - 0.03, zb], 'liso', c);
        cuad([b - m, ya + h, za], [b, ya - 0.02, za], [b, yc, zb], [b - m, yc + h - 0.03, zb], 'liso', c);
        cuad([a, ya - 0.02, za], [b, ya - 0.02, za], [b - m, ya + h, za], [a + m, ya + h, za], 'liso', 0x7a4030);
      }
    }
    caja(x0, x1, yt - 0.04, yt + 0.07, zm - 0.07, zm + 0.07, 'liso', 0xa65f45);
    // security wire on posts
    const k = Math.round((x1 - x0) / 1.5);
    for (let i = 0; i <= k; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / k;
      caja(x - 0.012, x + 0.012, yt, 3.45, zm - 0.012, zm + 0.012, 'metal', 0x6f7274);
    }
    for (const y of [3.2, 3.42])
      caja(x0 + 0.03, x1 - 0.03, y, y + 0.01, zm - 0.005, zm + 0.005, 'metal', 0x7d8082);
  };
  tejas(0.1, 6.72, 2.03);
  tejas(6.74, 12.5, 0.13);
  // small tiled cap on the return wall
  caja(6.72, 7.0, 2.58, 2.72, 0.6, 2.7, 'liso', 0xa65f45);

  // floodlight mast standing on the broad pier
  caja(6.07, 6.13, 2.6, 5.05, 2.42, 2.48, 'metal', 0x8f9496);
  caja(5.98, 6.24, 4.15, 4.42, 2.3, 2.43, 'metal', 0x34383a);
  pano('frente', 6.01, 6.21, 4.18, 4.39, 2.295, 'vidrio', 0xd5d8d2);
  caja(6.0, 6.2, 3.55, 3.85, 2.34, 2.43, 'metal', 0x4a4e50);
  caja(6.05, 6.3, 5.0, 5.07, 2.38, 2.48, 'metal', 0xb9bcbc);

  // ---------- back and inner courtyard faces ----------
  const ob = {vidrio: GLASS, marco: WHITE, nx: 2};
  ventana('fondo', 0.8, 2.6, 3.9, 5.3, 12.8, ob);
  ventana('fondo', 3.4, 5.2, 3.9, 5.3, 12.8, ob);
  ventana('fondo', 0.8, 2.6, 0.9, 2.3, 12.8, ob);
  ventana('fondo', 3.4, 5.2, 0.1, 2.3, 12.8, {...ob, nx: 3});
  rejilla(13.4, 22.9, 0.5, 5.6, 3, 2, (a, b, y0, y1) => {
    ventana('izq', a, b, y0 + 0.35, y1 - 0.25, 6.02, {vidrio: GLASS, marco: WHITE, nx: 2, saliente: 0.015});
  }, {margenX: 0.6, margenY: 0.2});
  ventana('fondo', 6.9, 8.7, 3.7, 5.1, 23.5, ob);
  ventana('fondo', 9.8, 11.6, 3.7, 5.1, 23.5, ob);
  ventana('fondo', 6.9, 8.7, 0.9, 2.3, 23.5, ob);
  ventana('fondo', 9.8, 11.6, 0.1, 2.3, 23.5, {...ob, nx: 3});
}
