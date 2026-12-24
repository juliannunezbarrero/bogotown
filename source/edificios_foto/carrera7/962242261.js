export const medidas = { ancho: 16.0, fondo: 21.2, alto: 25.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xae795c, L2 = 0xa26d51, LOSC = 0x8a5a45, ROSA = 0xcfaaa0, MARCO = 0xcfd0cc, GRIS = 0x8f8c86;
  const VID = [0xaeb4b4, 0x8d989d, 0x5d6972, 0xbcbfba, 0x76838b];
  const vid = (i, j) => VID[(i * 3 + j * 7 + ((i * j) % 4)) % 5];
  const N = 8, H = 2.75, B = 0.4;
  const y0 = i => B + H * i + 0.85, y1 = i => B + H * i + 2.3;
  const F = 0.2, ROOF = 22.7, ZQ = 10.5, FON = 21.1;

  // Main volumes
  caja(0.12, 15.97, 0, ROOF, F, ZQ, 'ladrillo', L);
  caja(0.9, 15.97, 0, ROOF, ZQ, FON, 'ladrillo', L);
  techo(0.12, 15.97, F, ZQ, ROOF + 0.02, 'concreto', GRIS);
  techo(0.9, 15.97, ZQ, FON, ROOF + 0.02, 'concreto', GRIS);

  // Stepped crown
  const corona = (a, b, top, z1) => {
    caja(a, b, ROOF, top, F, z1, 'ladrillo', L);
    caja(a, b, top, top + 0.1, F - 0.05, z1, 'ladrillo', LOSC);
  };
  corona(0.12, 3.3, 23.4, 0.5);
  corona(3.3, 5.8, 24.1, 3.2);
  corona(5.8, 8.85, 24.4, 3.2);
  corona(8.85, 11.6, 25.5, 6.5);
  corona(11.6, 15.97, 25.8, 6.5);

  // Parapets
  caja(0.12, 0.34, ROOF, 23.4, 0.5, ZQ, 'ladrillo', L);
  caja(0.12, 1.12, ROOF, 23.4, ZQ - 0.22, ZQ, 'ladrillo', L);
  caja(0.9, 1.12, ROOF, 23.4, ZQ, FON, 'ladrillo', L);
  caja(1.12, 15.97, ROOF, 23.4, FON - 0.22, FON, 'ladrillo', L);
  caja(15.75, 15.97, ROOF, 23.4, 6.5, FON - 0.22, 'ladrillo', L);
  // Lift and stair core
  caja(6.5, 10.5, ROOF, 24.9, 11, 15.5, 'ladrillo', L2);
  techo(6.5, 10.5, 11, 15.5, 24.92, 'concreto', GRIS);

  // Pink party wall on the right
  pano('der', 0.5, FON, 0, 23.4, 16, 'liso', ROSA);
  pano('der', 0.5, 6.5, 23.4, 25.8, 16, 'liso', ROSA);

  // Brick pilasters
  [[3.0, 3.4, 23.4], [5.75, 6.15, 24.1], [8.65, 8.95, 24.4], [11.5, 12.1, 25.5]].forEach(p => {
    caja(p[0], p[1], 0, p[2], 0, F, 'ladrillo', L2);
  });
  caja(15.3, 16, 0, 25.8, 0, 0.5, 'ladrillo', L2);

  // Flat window columns
  [[0.18, 2.95], [6.2, 8.6], [12.2, 15.2]].forEach((c, j) => {
    for (let i = 0; i < N; i++) {
      ventana('frente', c[0], c[1], y0(i), y1(i), F, {vidrio: vid(i, j * 2), marco: MARCO, nx: 3, ny: 1});
      caja(c[0], c[1], y0(i) + 0.33, y0(i) + 0.37, F - 0.06, F, 'metal', MARCO);
      caja(c[0], c[1], y0(i) - 0.1, y0(i), F - 0.09, F, 'ladrillo', LOSC);
    }
    baranda('frente', c[0], c[1], y0(0), F - 0.08, {alto: 1.4, color: 0x2c2c2c, cada: 0.2});
  });

  // Chamfered bays
  const prisma = (x0, x1, zf, ya, yb, mat, col) => {
    const q = 0.5;
    const P = [[x0, F], [x0 + q, zf], [x1 - q, zf], [x1, F]];
    for (let k = 0; k < 3; k++) {
      const a = P[k], b = P[k + 1];
      cuad([a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], mat, col);
    }
    [ya, yb].forEach(y => cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]],
      [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], mat, col));
  };
  [[3.4, 5.75, 24.1], [8.95, 11.5, 25.5]].forEach((b, j) => {
    const zb = -0.65, zg = -0.55, g0 = b[0] + 0.07, g1 = b[1] - 0.07;
    let prev = 0;
    for (let i = 0; i < N; i++) {
      const a = y0(i), t = y1(i);
      prisma(b[0], b[1], zb, prev, a, 'ladrillo', L);
      prisma(g0, g1, zg, a, t, 'vidrio', vid(i + 1, j * 2 + 1));
      prisma(g0 - 0.03, g1 + 0.03, zg - 0.04, a, a + 0.07, 'metal', MARCO);
      prisma(g0 - 0.03, g1 + 0.03, zg - 0.04, a + 0.33, a + 0.37, 'metal', MARCO);
      prisma(g0 - 0.03, g1 + 0.03, zg - 0.04, t - 0.07, t, 'metal', MARCO);
      const m = (g0 + g1) / 2;
      [g0 + 0.5, m, g1 - 0.5].forEach(x =>
        caja(x - 0.03, x + 0.03, a, t, zg - 0.04, zg + 0.04, 'metal', MARCO));
      prev = t;
    }
    prisma(b[0], b[1], zb, prev, b[2], 'ladrillo', L);
    prisma(b[0], b[1], zb - 0.05, b[2], b[2] + 0.1, 'ladrillo', LOSC);
  });
  // Small attic window above the second bay
  ventana('frente', 9.75, 10.7, 22.85, 23.85, -0.65, {vidrio: 0x5d6972, marco: MARCO});

  // Arched windows
  const arco = (a, b, y, h) => {
    const n = 12, c = (a + b) / 2, r = (b - a) / 2;
    const pt = (k, e, z) => {
      const t = Math.PI * k / n;
      return [c - Math.cos(t) * (r + e), y + Math.sin(t) * (h + e), z];
    };
    for (let k = 0; k < n; k++) {
      const p = pt(k, 0, F - 0.03), q = pt(k + 1, 0, F - 0.03);
      cuad([p[0], y, p[2]], [q[0], y, q[2]], q, p, 'vidrio', 0x8d989d);
      cuad(pt(k, -0.07, F - 0.05), pt(k + 1, -0.07, F - 0.05), pt(k + 1, 0, F - 0.05), pt(k, 0, F - 0.05), 'metal', MARCO);
      cuad(pt(k, 0, F - 0.04), pt(k + 1, 0, F - 0.04), pt(k + 1, 0.16, F - 0.04), pt(k, 0.16, F - 0.04), 'ladrillo', LOSC);
    }
    caja(a, b, y - 0.04, y + 0.04, F - 0.06, F, 'metal', MARCO);
    [-1, 1].forEach(s => {
      const x = c + s * r * 0.34;
      caja(x - 0.025, x + 0.025, y, y + h * 0.93, F - 0.06, F, 'metal', MARCO);
    });
  };
  arco(6.3, 8.5, 22.12, 1.15);
  arco(12.3, 15.1, 22.6, 1.35);

  // Left side: wraparound corner windows and punched windows
  for (let i = 0; i < N; i++) {
    ventana('izq', 0.26, 1.6, y0(i), y1(i), 0.12, {vidrio: vid(i, 0), marco: MARCO, nx: 1, ny: 1});
    ventana('izq', 3.6, 4.7, y0(i) + 0.1, y1(i), 0.12, {vidrio: vid(i, 2), marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 6.6, 8.8, y0(i), y1(i), 0.12, {vidrio: vid(i, 3), marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 12, 13.1, y0(i) + 0.1, y1(i), 0.9, {vidrio: vid(i, 4), marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 15.6, 18.2, y0(i), y1(i), 0.9, {vidrio: vid(i, 5), marco: MARCO, nx: 3, ny: 1});
  }
  caja(0.06, 0.12, 0, 23.4, 5.4, 5.8, 'ladrillo', L2);
  caja(0.06, 0.12, 0, 23.4, 9.7, 10.1, 'ladrillo', L2);

  // Back
  [[1.7, 4.3], [5.4, 7.2], [9.2, 11], [12.3, 15.1]].forEach((c, j) => {
    for (let i = 0; i < N; i++) {
      if (i === 0 && j === 1) continue;
      ventana('fondo', c[0], c[1], y0(i), y1(i), FON, {vidrio: vid(i, j + 2), marco: MARCO, nx: j % 3 === 0 ? 3 : 2, ny: 1});
    }
  });
  ventana('fondo', 5.4, 7.2, 0.05, 2.5, FON, {vidrio: 0x5d6972, marco: 0x3a3a3a, nx: 2, ny: 1});
}
