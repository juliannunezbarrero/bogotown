export const medidas = { ancho: 89.8, fondo: 55.1, alto: 26 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xa7a49b, C2 = 0x9a978e, C3 = 0xb2afa6, OSC = 0x77756f, JUNTA = 0x85827a;
  const VID = 0x23292c, MAR = 0x55585a, AC = 0x4b4a49, TE = 0x918f88;
  const M = 'concreto';

  // ---------- helpers ----------
  const muro = (a, b, y0, y1, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], M, col);
  const prisma4 = (p, y0, y1, col) => {
    for (let i = 0; i < 4; i++) muro(p[i], p[(i + 1) % 4], y0, y1, col);
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], M, TE);
  };
  // blade parallel to the street, sloping from ya (at xa) to yc (at xb)
  const aletaX = (xa, xb, yb, ya, yc, z0, z1, col) => {
    for (const z of [z0, z1]) cuad([xa, yb, z], [xb, yb, z], [xb, yc, z], [xa, ya, z], M, col);
    cuad([xa, ya, z0], [xb, yc, z0], [xb, yc, z1], [xa, ya, z1], M, C3);
    cuad([xa, yb, z0], [xa, yb, z1], [xa, ya, z1], [xa, ya, z0], M, C2);
    cuad([xb, yb, z0], [xb, yb, z1], [xb, yc, z1], [xb, yc, z0], M, C2);
  };
  // blade perpendicular to the street, sloping from ya (at za) to yc (at zb)
  const aletaZ = (za, zb, yb, ya, yc, x0, x1, col) => {
    for (const x of [x0, x1]) cuad([x, yb, za], [x, yb, zb], [x, yc, zb], [x, ya, za], M, col);
    cuad([x0, ya, za], [x0, yc, zb], [x1, yc, zb], [x1, ya, za], M, C3);
    cuad([x0, yb, za], [x1, yb, za], [x1, ya, za], [x0, ya, za], M, C3);
    cuad([x0, yb, zb], [x1, yb, zb], [x1, yc, zb], [x0, yc, zb], M, C2);
  };
  // skylight tower with blades facing the street
  const torreX = (x0, x1, z0, z1, yb, hi, lo) => {
    aletaX(x0, x1, yb, hi, lo, z0, z0 + 0.4, C);
    aletaX(x0, x1, yb, hi, lo, z1 - 0.4, z1, C);
    const h = hi - 2.6, l = Math.max(yb + 0.1, lo - 0.6);
    const a = z0 + 0.4, b = z1 - 0.4;
    cuad([x0, yb, a], [x0, yb, b], [x0, h, b], [x0, h, a], M, C2);
    cuad([x1, yb, a], [x1, yb, b], [x1, l, b], [x1, l, a], M, C2);
    cuad([x0, h, a], [x1, l, a], [x1, l, b], [x0, h, b], M, TE);
    pano('izq', a, b, h - 0.9, h - 0.15, x0 - 0.02, 'vidrio', VID);
  };
  // skylight tower with blades on its flanks
  const torreZ = (x0, x1, z0, z1, yb, yr, hi) => {
    caja(x0 + 0.4, x1 - 0.4, yb, yr, z0, z1, M, C);
    caja(x0 + 0.4, x1 - 0.4, yr, yr + 0.14, z0 - 0.04, z0 + 0.3, 'metal', AC);
    aletaZ(z0, z1, yb, hi, yb + 0.6, x0, x0 + 0.4, C);
    aletaZ(z0, z1, yb, hi, yb + 0.6, x1 - 0.4, x1, C);
  };
  const juntaH = (a0, a1, y, p) => pano('frente', a0, a1, y, y + 0.07, p - 0.02, M, JUNTA);
  const juntaV = (x, y0, y1, p) => pano('frente', x, x + 0.06, y0, y1, p - 0.02, M, JUNTA);

  // ---------- LEFT BLOCK ----------
  caja(0.3, 19.5, 0, 16.5, 6, 26, M, C);
  caja(19.5, 23.3, 0, 16.5, 11, 26, M, C);
  caja(0.3, 19.5, 7, 16.5, 3, 6, M, C);
  caja(0.3, 10.5, 0, 3.8, 3, 6, M, C);
  caja(10.5, 19.5, 0, 7, 3, 6, M, C);
  caja(0.3, 0.9, 3.8, 7, 3, 6, M, C2);
  // upper right corner with its opening
  caja(19.5, 23.3, 10.5, 11.8, 3, 11, M, C);
  caja(22.6, 23.3, 11.8, 14.2, 3, 11, M, C);
  caja(19.5, 22.6, 11.8, 14.2, 5.2, 11, M, OSC);
  caja(19.5, 23.3, 14.2, 16.5, 3, 11, M, C);
  ventana('frente', 19.9, 22.3, 11.9, 14.1, 5.2, { vidrio: VID, marco: MAR, nx: 2 });
  // sloped soffit of the cantilever
  cuad([23.3, 10.5, 3], [23.3, 10.5, 11], [23.3, 8.2, 11], [23.3, 10.4, 3], M, C);
  inclinado(19.5, 23.3, 10.4, 3, 8.2, 11, M, C2);
  cuad([19.5, 10.4, 3], [23.3, 10.4, 3], [23.3, 8.2, 11], [19.5, 8.2, 11], M, OSC);
  // recessed great opening
  for (let i = 0; i < 4; i++)
    ventana('frente', 1 + i * 2.37, 3.3 + i * 2.37, 3.9, 6.9, 6, { vidrio: VID, marco: MAR });
  baranda('frente', 0.9, 10.5, 3.8, 3.15, { alto: 1, color: 0x77787a, cada: 0.8 });
  for (let i = 0; i < 3; i++)
    ventana('frente', 1.2 + i * 3.1, 3.9 + i * 3.1, 0.3, 2.7, 3, { vidrio: VID, marco: MAR, nx: 2 });
  // open corner stair
  for (const y of [7, 3.5]) {
    caja(19.5, 23.3, y - 0.35, y, 3.2, 5.0, M, C3);
    caja(19.5, 23.3, y - 0.35, y, 7.0, 11, M, C3);
    caja(22.5, 23.3, y - 0.35, y, 5.0, 7.0, M, C3);
    baranda('frente', 19.5, 23.3, y, 3.25, { alto: 1, color: 0x77787a, cada: 0.5 });
    baranda('der', 3.2, 11, y, 23.25, { alto: 1, color: 0x77787a, cada: 0.6 });
  }
  for (let f = 0; f < 3; f++) {
    const top = 10.5 - f * 3.5;
    for (let s = 0; s < 10; s++) {
      const y = top - (s + 1) * 0.35;
      caja(19.5 + s * 0.31, 19.86 + s * 0.31, Math.max(0, y - 0.3), y + 0.35, 5.0, 6.6, M, C3);
    }
  }
  ventana('frente', 20, 22.8, 7.1, 8.1, 11, { vidrio: VID, marco: MAR });
  ventana('frente', 20, 22.8, 3.6, 6.4, 11, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 20, 22.8, 0.1, 2.9, 11, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 11.8, 14.8, 10.8, 13.2, 23.3, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 11.8, 14.8, 7.4, 9.8, 23.3, { vidrio: VID, marco: MAR, nx: 2 });
  // formwork joints
  for (const y of [7.4, 10.6, 14.3]) juntaH(0.3, 19.5, y, 3);
  juntaH(0.3, 23.3, 16.3, 3);
  juntaV(10.8, 0, 7.4, 3); juntaV(15, 0, 7.4, 3); juntaV(7, 7.4, 10.6, 3); juntaV(14, 10.6, 16.3, 3);
  // roof towers
  torreX(0.3, 10.8, 3, 12, 16.5, 23.6, 16.9);
  torreZ(12.8, 23.3, 3, 13, 16.5, 20.6, 24.6);
  baranda('frente', 10.8, 12.8, 16.5, 3.4, { alto: 1, color: 0x77787a, cada: 0.5 });
  torreX(12, 22, 16, 25, 16.5, 23.4, 17.2);
  torreZ(1, 9.5, 15, 25, 16.5, 19.8, 23.4);

  // ---------- LEFT REAR ----------
  prisma4([[0.3, 26], [46.3, 26], [46.3, 34.7], [5.3, 34.7]], 0, 14, C);
  prisma4([[5.3, 34.7], [46.3, 34.7], [34.6, 46.2], [11.8, 46.2]], 0, 14, C);
  torreZ(12, 22, 34, 44, 14, 18.6, 22.4);
  torreX(25, 34, 34, 43, 14, 21.6, 16);

  // ---------- CENTRAL BODY ----------
  caja(23.3, 58, 0, 14, 18.5, 26, M, C);
  caja(23.3, 58, 12.2, 14, 15.2, 18.5, M, C3);
  caja(23.3, 35.5, 7.5, 12.2, 15.2, 18.5, M, C);
  caja(35.5, 58, 7.5, 9.4, 15.2, 18.5, M, C3);
  caja(35.5, 44, 0, 7.5, 15.2, 18.5, M, C);
  caja(44, 58, 2.7, 4, 15.2, 18.5, M, C3);
  caja(57.2, 58, 0, 7.5, 15.3, 18.5, M, C2);
  caja(32.2, 33, 0, 7.5, 15.3, 18.5, M, C2);
  caja(33, 35.5, 0, 4.3, 15.4, 18.5, M, C);
  // recessed gallery
  pano('frente', 35.5, 50, 9.4, 12.2, 18.47, M, OSC);
  for (let i = 0; i < 3; i++)
    ventana('frente', 50.2 + i * 2.5, 52.5 + i * 2.5, 9.5, 12.1, 18.5, { vidrio: VID, marco: MAR });
  baranda('frente', 35.5, 58, 9.4, 15.35, { alto: 0.9, color: 0x77787a, cada: 1 });
  // dark openings below
  for (let i = 0; i < 5; i++) {
    const a = 44.1 + i * 2.6;
    ventana('frente', a, a + 2.5, 4.1, 7.4, 18.5, { vidrio: VID, marco: MAR });
    ventana('frente', a, a + 2.5, 0.1, 2.6, 18.5, { vidrio: VID, marco: MAR });
  }
  ventana('frente', 33.1, 35.4, 4.4, 7.4, 18.5, { vidrio: VID, marco: MAR });
  for (let i = 0; i < 3; i++) {
    const a = 23.6 + i * 2.85;
    ventana('frente', a, a + 2.7, 0.1, 3.5, 18.5, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', a, a + 2.7, 3.9, 7.3, 18.5, { vidrio: VID, marco: MAR, nx: 2 });
  }
  // underside of the overhang, and the steel frame fixed to it and to the wall behind
  cuad([23.3, 7.5, 15.2], [35.5, 7.5, 15.2], [35.5, 7.5, 18.5], [23.3, 7.5, 18.5], M, OSC);
  for (const x of [25, 27, 29]) {
    caja(x, x + 0.18, 0, 7.6, 15.8, 16, 'metal', AC);
    caja(x, x + 0.18, 3.62, 3.78, 15.9, 18.6, 'metal', AC);
  }
  for (const y of [2, 4, 6]) caja(25, 29.18, y, y + 0.14, 15.8, 16, 'metal', AC);
  juntaH(23.3, 35.5, 9.8, 15.2);
  juntaV(29.5, 7.5, 12.2, 15.2);
  juntaH(23.3, 58, 12.9, 15.2);
  juntaH(35.5, 44, 4, 15.2);
  baranda('frente', 23.4, 57.8, 14, 15.4, { alto: 1, color: 0x77787a, cada: 1.2 });
  // set-back upper step and towers
  caja(34.5, 58, 14, 15.6, 17.8, 28, M, C2);
  torreX(35.2, 45.8, 18, 27, 15.6, 23, 16.2);
  torreZ(47.3, 57.5, 18, 27, 15.6, 20.2, 23.6);
  caja(29.8, 34.5, 14, 18.4, 22, 31, M, C);
  aletaZ(22, 31, 14, 21.4, 15, 34.5, 34.85, C);
  // exposed steel stair tower
  for (const x of [25, 28.6]) for (const z of [18.8, 22]) caja(x, x + 0.2, 14, 20.8, z, z + 0.2, 'metal', 0x77736d);
  caja(26.8, 26.95, 14, 20.8, 18.8, 18.95, 'metal', 0x77736d);
  for (let i = 0; i < 6; i++) {
    const y = 14.9 + i * 1.15;
    for (const z of [18.8, 22]) caja(25, 28.8, y, y + 0.14, z, z + 0.16, 'metal', 0x77736d);
    for (const x of [25, 28.6]) caja(x, x + 0.16, y, y + 0.14, 18.8, 22.2, 'metal', 0x77736d);
    if (i < 5) {
      const s = i % 2, xa = s ? 28.6 : 25.2, xb = s ? 25.2 : 28.6;
      cuad([xa, y, 18.95], [xb, y + 1.15, 18.95], [xb, y + 1.15, 20.2], [xa, y, 20.2], 'metal', 0x6b6863);
    }
  }

  // ---------- RIGHT BLOCK ----------
  const R = 14.7;
  caja(58, 67, 0, R, 0.1, 2.5, M, C);
  caja(67, 78, 4.7, R, 0.1, 2.5, M, C);
  caja(74, 78, 0, 4.7, 0.1, 2.5, M, C);
  cuad([70.5, 4.7, 0.1], [74, 4.7, 0.1], [74, 1.3, 0.1], [72.25, 3, 0.1], M, C);
  cuad([70.5, 4.7, 0.1], [74, 1.3, 0.1], [74, 1.3, 2.5], [70.5, 4.7, 2.5], M, C2);
  muro([78, 0.1], [79.4, 2.5], 0, R, C);
  cuad([77, R + 0.01, 0.1], [78, R + 0.01, 0.1], [79.4, R + 0.01, 2.5], [77, R + 0.01, 2.5], M, TE);
  prisma4([[58, 2.5], [79.4, 2.5], [89.6, 20.4], [58, 20.4]], 0, R, C);
  caja(58, 89.6, 0, R, 20.4, 43.3, M, C);
  caja(46.6, 58, 0, R, 26, 43.3, M, C);
  prisma4([[46.6, 43.3], [89.6, 43.3], [69.4, 54.9], [46.6, 54.9]], 0, R, C);
  // entrance glass inside the chamfered recess
  ventana('frente', 67.1, 70.5, 0.1, 4.6, 2.5, { vidrio: VID, marco: MAR, nx: 2, ny: 2 });
  ventana('frente', 70.6, 73.9, 0.1, 4.6, 2.5, { vidrio: VID, marco: MAR, nx: 2, ny: 2 });
  // joints and weather stains
  for (const y of [5.2, 8.6, 11.8, 14.4]) juntaH(58, 78, y, 0.1);
  juntaV(67.8, 4.7, 14.4, 0.1); juntaV(73, 5.2, 11.8, 0.1); juntaV(62.5, 0, 8.6, 0.1);
  for (let i = 0; i < 7; i++)
    pano('frente', 59 + i * 2.7, 59.7 + i * 2.7, 13.5 - (i % 3) * 0.4, 14.4, 0.085, M, 0x918e86);
  // main skylight towers
  torreX(58, 68, 0.1, 10, R, 26, 18.8);
  torreZ(70, 78, 0.1, 10, R, 18.9, 23);
  juntaH(58, 68, 18.7, 0.1); juntaH(58.05, 62.8, 22.3, 0.1);
  juntaV(66.3, R, 18.7, 0.1);
  baranda('frente', 68, 70, R, 0.4, { alto: 1, color: 0x77787a, cada: 0.5 });
  // secondary towers further back
  torreX(60, 70, 15, 24, R, 22.4, 16);
  torreZ(76, 86, 22, 32, R, 18.6, 22.2);
  torreZ(49, 59, 32, 42, R, 18.8, 22.6);
  torreX(62, 72, 38, 47, R, 22.6, 16.4);

  // ---------- SIDES AND BACK (inferred) ----------
  ventana('izq', 9, 15, 3.9, 6.9, 0.3, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('izq', 18, 23, 8.5, 10.3, 0.3, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('izq', 4, 9, 1, 3.6, 58, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('der', 24, 31, 4, 7, 89.6, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('der', 34, 40, 9, 11, 89.6, { vidrio: VID, marco: MAR, nx: 4 });
  rejilla(48, 68, 1, 13, 4, 3, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 3 !== 2) ventana('fondo', a0, a1, y0, y1, 54.9, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.5, margenY: 0.7 });
  rejilla(12.5, 34, 1, 13, 4, 3, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 3 !== 1) ventana('fondo', a0, a1, y0, y1, 46.2, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.5, margenY: 0.7 });
  for (const y of [5, 9.5]) {
    pano('fondo', 46.6, 69.4, y, y + 0.08, 54.92, M, JUNTA);
    pano('fondo', 11.8, 34.6, y, y + 0.08, 46.22, M, JUNTA);
    pano('izq', 3, 26, y + 2.4, y + 2.48, 0.28, M, JUNTA);
    pano('der', 20.4, 43.3, y, y + 0.08, 89.62, M, JUNTA);
  }

  // ---------- LEANING STEEL SPACE FRAME ----------
  const barra = (x0, y0, x1, y1, z, w) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'metal', AC);
  };
  const nudo = (x, y, z0) => caja(x - 0.06, x + 0.06, y - 0.06, y + 0.06, z0, 15.25, 'metal', AC);
  const N = 11;
  for (const z of [13.9, 15.0]) {
    for (let k = 0; k < 3; k++)
      barra(44.5 + 1.45 * k, 14.5 + 0.9 * k, 54.5 + 1.45 * k, 0.3 + 0.9 * k, z, 0.18);
    for (let i = 0; i <= N; i++) {
      const t = i / N, x = 44.5 + 10 * t, y = 14.5 - 14.2 * t;
      barra(x, y, x + 2.9, y + 1.8, z, 0.13);
      if (i < N) barra(x, y, x + 2.9 + 10 / N, y + 1.8 - 14.2 / N, z, 0.08);
    }
  }
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = 44.5 + 10 * t, y = 14.5 - 14.2 * t;
    for (let k = 0; k < 3; k++) nudo(x + 1.45 * k, y + 0.9 * k, 13.9);
  }
  // lower lattice resting on the ground
  const K = 7;
  for (let i = 0; i <= K; i++) {
    const t = i / K;
    if (i > 0) barra(35 + 11 * t, 0.2 + 8.8 * t, 35 + 19.8 * t, 0.2, 14.4, 0.13);
    if (i < K) barra(35 + 19.8 * t, 0.2, 35 + 19.8 * t + 11 * (1 - t), 0.2 + 8.8 * (1 - t), 14.4, 0.13);
    nudo(35 + 11 * t, 0.2 + 8.8 * t, 14.35);
  }
}
