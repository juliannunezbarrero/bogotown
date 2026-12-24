export const medidas = { ancho: 31.0, fondo: 27.6, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e2, W2 = 0xd3d4d3, DK = 0x24272b, GL = 0x7d8a90, GD = 0x3a4248,
        BRZ = 0x7a6a58, RED = 0x5a3f38, CUR = 0xa9aaa2, BR = 0x9a5242, CAP = 0x7d4a3e, ROOF = 0x8b8c8a;
  const YB = 4.2, H = 2.7, YT = 16.0;

  // group of panes with uneven divisions
  const win = (cara, a0, a1, y0, y1, p, fr, cols) => {
    for (let i = 0; i < fr.length - 1; i++) {
      ventana(cara, a0 + (a1 - a0) * fr[i], a0 + (a1 - a0) * fr[i + 1], y0, y1, p,
        { vidrio: cols[i % cols.length], marco: DK, grosor: 0.07, saliente: 0.06 });
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(1.0, 11.2, 0, YB, 1.9, 11, 'liso', W);
  caja(14.4, 27.7, 0, YB, 1.9, 10.2, 'liso', W);
  caja(11.2, 14.4, 0, YB, 3.4, 10.2, 'liso', W2);
  caja(1.5, 26.3, 0, YB, 10.2, 18.3, 'liso', W);
  caja(0.6, 27.6, 0, YB, 18.3, 27.4, 'liso', W);

  // brick base with cap
  const plinth = (x0, x1) => {
    caja(x0, x1, 0, 1.1, 1.65, 1.9, 'ladrillo', BR);
    caja(x0, x1, 1.1, 1.18, 1.6, 1.9, 'liso', CAP);
  };
  plinth(0.9, 11.2);
  plinth(14.4, 30.7);
  caja(0.85, 1.0, 0, 1.1, 1.65, 11, 'ladrillo', BR);
  for (const x of [16.6, 18.9, 21.2, 23.5, 25.8, 28.6])
    ventana('frente', x, x + 1.1, 0.35, 0.85, 1.65, { vidrio: GD, marco: DK, grosor: 0.05, saliente: 0.03, nx: 4, ny: 2 });

  // ground floor ribbon windows
  const ribbon = (edges, cols) => {
    for (let i = 0; i < edges.length - 1; i++)
      ventana('frente', edges[i], edges[i + 1], 2.35, 4.05, 1.9, { vidrio: cols[i % cols.length], marco: DK, grosor: 0.08, saliente: 0.06 });
  };
  ribbon([1.9, 4.2, 4.75, 6.8, 8.5, 9.9, 11.1], [BRZ, CUR, BRZ, GD, 0x6d6b66, GD]);
  ribbon([14.6, 15.9, 17.2], [GD, GD]);
  ribbon([18.1, 19.3, 20.9, 22.6, 24.0, 25.6, 27.0], [GD, CUR, GL, BRZ, CUR, GD]);

  // recessed entrance
  caja(11.2, 14.4, 0, 1.2, 0.3, 3.4, 'ladrillo', BR);
  techo(11.2, 14.4, 0.3, 3.4, 1.21, 'liso', 0x77716c);
  for (let i = 0; i < 5; i++)
    caja(11.6, 13.2, 0, 1.2 - 0.2 * (i + 1), 0.3 - 0.27 * (i + 1), 0.3 - 0.27 * i, 'concreto', 0x85878a);
  caja(13.2, 14.4, 0, 1.3, -0.7, 0.3, 'ladrillo', BR);
  techo(13.3, 14.3, -0.6, 0.2, 1.31, 'liso', 0x657a35);
  win('frente', 11.3, 14.3, 1.22, 4.0, 3.4, [0, 0.3, 0.6, 1], [GD, 0x2f363b, GD]);
  caja(12.8, 14.4, 1.2, 2.35, 2.2, 2.45, 'liso', 0x59646c);
  baranda('izq', 0.4, 1.8, 1.2, 11.3, { alto: 0.9, color: 0xb5b8ba, cada: 0.7 });

  // ---------- UPPER VOLUMES ----------
  caja(3.8, 24.0, YB, YT, 1.0, 10.2, 'liso', W);
  // left stepped end, chamfered corner
  caja(0.35, 3.8, YB, YB + 1.35, 1.5, 7, 'liso', W);
  caja(0.85, 3.8, YB + 1.35, YT, 1.5, 7, 'liso', W);
  caja(0.35, 0.85, YB + 1.35, YT, 2.0, 7, 'liso', W);
  caja(0.65, 3.8, YB, YT, 7, 11, 'liso', W);
  // right stepped end, chamfered corner
  caja(24.0, 27.7, YB, YB + 1.35, 1.5, 10.2, 'liso', W);
  caja(24.0, 27.2, YB + 1.35, YT, 1.5, 10.2, 'liso', W);
  caja(27.2, 27.7, YB + 1.35, YT, 2.0, 10.2, 'liso', W);
  // middle and rear
  caja(1.5, 26.3, YB, YT, 10.2, 18.3, 'liso', W);
  caja(0.35, 27.6, YB, YT, 18.3, 27.5, 'liso', W);

  // glazed chamfered corners
  const chamfer = (xa, xb) => { // xa outer (z=2.0), xb inner (z=1.5)
    const q = (y0, y1, mat, col) => cuad([xa, y0, 2.0], [xb, y0, 1.5], [xb, y1, 1.5], [xa, y1, 2.0], mat, col);
    const s = xa < xb ? 1 : -1;
    for (let i = 0; i < 4; i++) {
      const y = YB + 1.35 + i * H;
      const top = i === 3 ? YT : y + H;
      q(y, y + 1.45, 'vidrio', 0x66737a);
      q(y + 1.45, top, 'vidrio', 0x3f4548);
      for (const t of [y, y + 1.41]) {
        const o = 0.03;
        cuad([xa - s * o, t, 2.0 - o], [xb - s * o, t, 1.5 - o], [xb - s * o, t + 0.09, 1.5 - o], [xa - s * o, t + 0.09, 2.0 - o], 'metal', DK);
      }
    }
    caja(xa - 0.03, xa + 0.03, YB + 1.35, YT, 1.96, 2.04, 'metal', DK);
    caja(xb - 0.03, xb + 0.03, YB + 1.35, YT, 1.45, 1.53, 'metal', DK);
    caja(Math.min(xa, xb), Math.max(xa, xb), YT - 0.06, YT, 1.5, 2.0, 'metal', DK);
  };
  chamfer(0.35, 0.85);
  chamfer(27.7, 27.2);

  // ---------- FRONT WINDOWS ----------
  const tint = [BRZ, 0x85827b, 0x6f7678, 0x8f999c];
  for (let i = 0; i < 4; i++) {
    const y0 = YB + 1.35 + i * H, y1 = y0 + 1.45, c = tint[i];
    win('frente', 0.9, 3.72, y0, y1, 1.5, [0, 0.78, 1], [c, GL]);
    win('frente', 3.95, 6.25, y0 + 0.05, y1 + 0.05, 1.0, [0, 0.72, 1], [i === 1 ? GD : c, GL]);
    win('frente', 11.6, 16.2, y0, y1, 1.0, [0, 0.31, 0.52, 0.75, 1], [CUR, GL, i === 1 ? BRZ : CUR, GL]);
    win('frente', 21.55, 23.85, y0 + 0.05, y1 + 0.05, 1.0, [0, 0.28, 1], [GL, CUR]);
    win('frente', 24.08, 27.15, y0, y1, 1.5, [0, 0.2, 1], [CUR, i === 0 ? 0x6b4a38 : i === 1 ? 0x5d6f78 : 0x9aa3a5]);
    // return windows at the corners
    win('izq', 2.05, 4.6, y0, y1, 0.35, [0, 0.3, 1], [GL, c]);
    win('izq', 5.2, 6.6, y0, y1, 0.35, [0, 1], [GL]);
    win('izq', 7.7, 10.3, y0, y1, 0.65, [0, 0.35, 1], [GL, CUR]);
    win('der', 2.05, 3.2, y0, y1, 27.7, [0, 1], [0x5d6f78]);
    ventana('der', 7.4, 8.2, y0 + 0.4, y1, 27.7, { vidrio: GL, marco: DK });
    // light well on the right
    win('der', 11.6, 16.2, y0, y1, 26.3, [0, 0.33, 0.67, 1], [GL, CUR, GL]);
    // rear part, left side
    win('izq', 19.3, 22.3, y0, y1, 0.35, [0, 0.72, 1], [CUR, GL]);
    win('izq', 23.4, 26.4, y0, y1, 0.35, [0, 0.28, 1], [GL, CUR]);
    // back
    for (const x of [1.5, 6.6, 11.7, 16.8, 21.9])
      win('fondo', x, x + 3.9, y0, y1, 27.5, [0, 0.35, 0.7, 1], [GL, CUR, GL]);
  }
  // open casements
  for (const i of [1, 3]) {
    const y0 = YB + 1.35 + i * H;
    if (i === 3) cuad([11.6, y0, 0.95], [11.3, y0, 0.45], [11.3, y0 + 1.42, 0.45], [11.6, y0 + 1.42, 0.95], 'vidrio', 0xa8b5b5);
  }
  {
    const y0 = YB + 1.4 + 2 * H;
    cuad([6.25, y0, 0.95], [6.5, y0, 0.45], [6.5, y0 + 1.42, 0.45], [6.25, y0 + 1.42, 0.95], 'vidrio', 0xa8b5b5);
  }

  // ---------- GLASS BAYS ----------
  const bay = (x0) => {
    const x1 = x0 + 3.7, a = x0 + 0.65, b = x1 - 0.65, zf = 0.25, zb = 1.0, top = 15.1;
    caja(a, b, YB, top, zf, zb, 'metal', DK);
    const side = (y0, y1, mat, col, o) => {
      cuad([x0 - o, y0, zb - o], [a - o, y0, zf - o], [a - o, y1, zf - o], [x0 - o, y1, zb - o], mat, col);
      cuad([x1 + o, y0, zb - o], [b + o, y0, zf - o], [b + o, y1, zf - o], [x1 + o, y1, zb - o], mat, col);
    };
    const m = (a + b) / 2;
    for (let i = 0; i < 4; i++) {
      const y = YB + i * H, ys = y + 0.9, ye = i === 3 ? top : y + H;
      for (const [p, q, k] of [[a, m, 0], [m, b, 1]]) {
        ventana('frente', p, q, y, ys, zf, { vidrio: i < 2 ? RED : 0x5b5552, marco: DK, grosor: 0.06 });
        ventana('frente', p, q, ys, ye, zf, { vidrio: i === 1 ? (k ? 0x4d5650 : 0x59656a) : i === 0 ? 0xa3a294 : 0x8e9a9d, marco: DK, grosor: 0.06 });
      }
      side(y, ys, 'vidrio', 0x555b60, 0);
      side(ys, ye, 'vidrio', 0x98a3a4, 0);
      side(y, y + 0.1, 'metal', DK, 0.03);
      side(ys - 0.05, ys + 0.05, 'metal', DK, 0.03);
    }
    for (const x of [a, m, b]) caja(x - 0.06, x + 0.06, YB, top, zf - 0.1, zf + 0.02, 'metal', DK);
    caja(x0 - 0.06, x0 + 0.06, YB, top, zb - 0.1, zb, 'metal', DK);
    caja(x1 - 0.06, x1 + 0.06, YB, top, zb - 0.1, zb, 'metal', DK);
    cuad([x0, YB, zb], [a, YB, zf], [b, YB, zf], [x1, YB, zb], 'liso', W2);
    // white faceted crown
    const c0 = x0 - 0.3, c1 = x1 + 0.3, ca = a - 0.15, cb = b + 0.15, cz = -0.05, cy = 16.6;
    cuad([c0, top, zb], [ca, top, cz], [ca, cy, cz], [c0, cy, zb], 'liso', W);
    cuad([ca, top, cz], [cb, top, cz], [cb, cy, cz], [ca, cy, cz], 'liso', W);
    cuad([cb, top, cz], [c1, top, zb], [c1, cy, zb], [cb, cy, cz], 'liso', W);
    cuad([c0, top, zb], [ca, top, cz], [cb, top, cz], [c1, top, zb], 'liso', W2);
    cuad([c0, cy, zb], [ca, cy, cz], [cb, cy, cz], [c1, cy, zb], 'liso', W2);
    caja(c0, c1, YT - 0.1, cy, zb, 3.2, 'liso', W);
  };
  bay(7.3);
  bay(16.8);

  // glass bay on the left side street
  caja(0.95, 1.5, YB, 15.1, 12.8, 16.4, 'metal', DK);
  caja(0.95, 1.5, 15.1, 16.5, 12.6, 16.6, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const y = YB + i * H, ye = i === 3 ? 15.1 : y + H;
    for (let k = 0; k < 3; k++) {
      ventana('izq', 12.8 + k * 1.2, 14 + k * 1.2, y, y + 0.9, 0.98, { vidrio: 0x5b5552, marco: DK, saliente: 0.03 });
      ventana('izq', 12.8 + k * 1.2, 14 + k * 1.2, y + 0.9, ye, 0.98, { vidrio: GL, marco: DK, saliente: 0.03 });
    }
  }

  // ---------- ENTRANCE CANOPY ----------
  caja(11.5, 16.4, 4.15, 4.9, -0.85, 1.0, 'liso', W);
  caja(11.1, 11.5, 4.15, 4.9, -0.35, 1.0, 'liso', W);
  cuad([11.1, 4.15, -0.35], [11.5, 4.15, -0.85], [11.5, 4.9, -0.85], [11.1, 4.9, -0.35], 'liso', W);
  aviso('frente', 13.9, 15.5, 4.35, 4.72, -0.87, 'ALPADI', { fondo: W, tinta: 0x1c1c1c });
  for (const x of [12.7, 14.6]) {
    caja(x - 0.04, x + 0.04, 4.0, 4.15, -0.14, -0.06, 'metal', 0x55585a);
    caja(x - 0.14, x + 0.14, 3.88, 4.0, -0.24, 0.04, 'metal', 0x6a6d6e);
  }

  // ---------- GROUND FLOOR SIDES AND BACK ----------
  win('izq', 2.6, 5.8, 2.35, 4.0, 1.0, [0, 0.33, 0.67, 1], [GD, CUR, GD]);
  win('izq', 6.8, 10.0, 2.35, 4.0, 1.0, [0, 0.5, 1], [GD, CUR]);
  win('izq', 12.6, 16.6, 2.35, 4.0, 1.5, [0, 0.33, 0.67, 1], [GL, GD, GL]);
  win('izq', 19.3, 26.0, 2.35, 4.0, 0.6, [0, 0.25, 0.5, 0.75, 1], [GL, CUR]);
  for (const x of [1.5, 6.6, 16.8, 21.9])
    win('fondo', x, x + 3.9, 2.0, 3.8, 27.4, [0, 0.35, 0.7, 1], [GL, CUR, GL]);
  ventana('fondo', 12.6, 14.8, 0.05, 2.5, 27.4, { vidrio: GD, marco: DK, nx: 2 });

  // ---------- LOW RIGHT WING WITH TERRACE ----------
  caja(27.7, 30.7, 0, 5.6, 1.9, 10.2, 'liso', W);
  caja(27.7, 30.7, 4.75, 5.65, 1.55, 1.95, 'liso', W2);
  win('frente', 27.95, 30.35, 2.35, 4.05, 1.9, [0, 0.45, 0.55, 1], [BRZ, GD, BRZ]);
  techo(27.75, 30.6, 1.95, 10.1, 5.62, 'concreto', 0x9a8a7c);
  baranda('frente', 27.75, 30.65, 5.65, 1.65, { alto: 1.0, color: DK, cada: 0.16 });
  baranda('der', 1.7, 10.1, 5.6, 30.6, { alto: 1.0, color: DK, cada: 0.25 });
  baranda('fondo', 27.75, 30.6, 5.6, 10.1, { alto: 1.0, color: DK, cada: 0.25 });

  // ---------- ROOF ----------
  techo(4.0, 23.8, 3.3, 10.2, YT + 0.02, 'concreto', ROOF);
  techo(1.8, 26.0, 10.2, 18.6, YT + 0.02, 'concreto', ROOF);
  techo(0.65, 27.3, 18.6, 27.2, YT + 0.02, 'concreto', ROOF);
  techo(1.0, 4.0, 2.2, 10.2, YT + 0.02, 'concreto', 0x9a6a58);
  techo(23.8, 27.0, 2.2, 10.2, YT + 0.02, 'concreto', ROOF);
  // metal railing frame of the corner terraces
  const rail = (cara, a0, a1, p) => baranda(cara, a0, a1, YT, p, { alto: 0.75, color: DK, cada: 0.9 });
  rail('frente', 0.9, 3.8, 1.58);
  rail('frente', 3.85, 7.0, 1.08);
  rail('izq', 2.0, 6.9, 0.43);
  rail('frente', 24.0, 27.1, 1.58);
  rail('der', 2.0, 10.0, 27.6);
  baranda('frente', 7.8, 10.5, 16.6, 0.1, { alto: 0.45, color: DK, cada: 0.9 });
  // stair and lift housing
  caja(11.5, 16.0, YT, 18.3, 9.5, 14.0, 'liso', W2);
  caja(11.4, 16.1, 18.3, 18.4, 9.4, 14.1, 'concreto', ROOF);
  ventana('frente', 12.2, 13.1, YT + 0.05, 18.05, 9.5, { vidrio: GD, marco: DK });
  // chimneys
  for (const [x, z] of [[15.6, 2.2], [21.6, 2.6], [6.5, 12], [20.5, 21]]) {
    caja(x, x + 0.6, YT, 17.1, z, z + 0.6, 'liso', W);
    caja(x - 0.07, x + 0.67, 17.1, 17.2, z - 0.07, z + 0.67, 'liso', W2);
    caja(x + 0.15, x + 0.45, 17.2, 17.45, z + 0.15, z + 0.45, 'liso', W2);
  }
}
