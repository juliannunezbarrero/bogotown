export const medidas = { ancho: 26.9, fondo: 26.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5a44, BEIGE = 0x9c9474, TRIM = 0xaba383, GROOVE = 0x7d7659;
  const ROOF = 0x3d3633, WHITE = 0xe9e9e4, GLASS = 0x56646d, BLACK = 0x1d1e21;

  // main block plus the two slightly projecting crossing blocks
  const X0 = 8.75, X1 = 24.2, Z0 = 2.4, Z1 = 22.0;
  const CX0 = 12.05, CX1 = 21.1, CZ0 = 2.0, CZ1 = 22.4;
  const SX0 = 8.42, SX1 = 24.55, SZ0 = 6.3, SZ1 = 18.0;
  const blocks = [
    [X0, X1, Z0, Z1, 15.7],
    [CX0, CX1, CZ0, CZ1, 16.1],
    [SX0, SX1, SZ0, SZ1, 15.9]
  ];

  // point / box expressed relative to a wall: d = distance outwards
  const pt = (c, a, y, p, d) =>
    c === 'frente' ? [a, y, p - d] :
    c === 'fondo' ? [a, y, p + d] :
    c === 'izq' ? [p - d, y, a] : [p + d, y, a];
  const bx = (c, a0, a1, y0, y1, p, d0, d1, m, col) => {
    const A = pt(c, a0, y0, p, d0), B = pt(c, a1, y1, p, d1);
    caja(Math.min(A[0], B[0]), Math.max(A[0], B[0]), y0, y1,
         Math.min(A[2], B[2]), Math.max(A[2], B[2]), m, col);
  };

  // ---------- volumes, bands, cornices, mansard ----------
  for (const [x0, x1, z0, z1, top] of blocks) {
    caja(x0, x1, 0, 4.3, z0, z1, 'liso', BEIGE);
    caja(x0, x1, 4.3, 12.6, z0, z1, 'ladrillo', BRICK);
    const ring = (o, y0, y1, col) =>
      caja(x0 - o, x1 + o, y0, y1, z0 - o, z1 + o, 'liso', col);
    ring(0.12, 4.15, 4.4, TRIM);
    ring(0.13, 7.1, 7.35, TRIM);
    ring(0.12, 12.4, 12.7, BEIGE);
    ring(0.32, 12.7, 12.88, TRIM);
    ring(0.45, 12.88, 13.05, TRIM);
    const s = 0.9, yb = 13.05;
    const a = [x0, yb, z0], b = [x1, yb, z0], c = [x1, yb, z1], d = [x0, yb, z1];
    const e = [x0 + s, top, z0 + s], f = [x1 - s, top, z0 + s];
    const g = [x1 - s, top, z1 - s], h = [x0 + s, top, z1 - s];
    cuad(a, b, f, e, 'concreto', ROOF);
    cuad(b, c, g, f, 'concreto', ROOF);
    cuad(c, d, h, g, 'concreto', ROOF);
    cuad(d, a, e, h, 'concreto', ROOF);
    techo(x0 + s, x1 - s, z0 + s, z1 - s, top, 'concreto', 0x4a4542);
  }

  // cornice brackets on the visible street sides
  const brackets = (c, a0, a1, p) => {
    const n = Math.max(2, Math.round((a1 - a0) / 0.75));
    for (let i = 0; i < n; i++) {
      const m = a0 + (i + 0.5) * (a1 - a0) / n;
      bx(c, m - 0.07, m + 0.07, 12.54, 12.7, p, 0.1, 0.28, 'liso', TRIM);
    }
  };
  brackets('frente', X0, CX0, Z0);
  brackets('frente', CX0, CX1, CZ0);
  brackets('frente', CX1, X1, Z0);
  brackets('izq', Z0, SZ0, X0);
  brackets('izq', SZ0, SZ1, SX0);

  // ---------- quoins ----------
  const quoin = (x, z, sx, sz) => {
    const box = (o, y0, y1, col) => {
      const xa = x - sx * o, xb = x + sx * 0.72, za = z - sz * o, zb = z + sz * 0.72;
      caja(Math.min(xa, xb), Math.max(xa, xb), y0, y1,
           Math.min(za, zb), Math.max(za, zb), 'liso', col);
    };
    box(0.03, 4.4, 12.4, GROOVE);
    for (let i = 0; i < 20; i++) {
      box(0.08, 4.4 + i * 0.4 + 0.025, 4.4 + (i + 1) * 0.4 - 0.025, TRIM);
    }
  };
  for (const [x0, x1, z0, z1] of blocks) {
    quoin(x0, z0, 1, 1);
    quoin(x1, z0, -1, 1);
    quoin(x0, z1, 1, -1);
    quoin(x1, z1, -1, -1);
  }

  // ---------- arched windows ----------
  const arched = (c, m, w, y0, y1, p, d, lattice) => {
    const ys = y1 - 0.16, a0 = m - w / 2, a1 = m + w / 2;
    const plane = (c === 'frente' || c === 'izq') ? p - d : p + d;
    ventana(c, a0, a1, y0, ys, plane, { vidrio: GLASS, marco: WHITE, grosor: 0.08, nx: 2, ny: 1 });
    const n = 4;
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      const h0 = ys + 0.01 + 0.15 * (1 - t0 * t0), h1 = ys + 0.01 + 0.15 * (1 - t1 * t1);
      const q0 = m + t0 * w / 2, q1 = m + t1 * w / 2;
      cuad(pt(c, q0, ys - 0.03, p, d + 0.06), pt(c, q1, ys - 0.03, p, d + 0.06),
           pt(c, q1, h1, p, d + 0.06), pt(c, q0, h0, p, d + 0.06), 'liso', WHITE);
    }
    if (lattice) {
      const hw = w / 2, hh = (ys - y0) / 3, t = 0.022;
      for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) {
        const l = a0 + k * hw + 0.05, r = a0 + (k + 1) * hw - 0.05;
        const b = y0 + j * hh, u = b + hh;
        cuad(pt(c, l, b, p, d + 0.045), pt(c, l, b + t * 2, p, d + 0.045),
             pt(c, r, u, p, d + 0.045), pt(c, r, u - t * 2, p, d + 0.045), 'liso', 0xc9ccc8);
        cuad(pt(c, l, u, p, d + 0.045), pt(c, l, u - t * 2, p, d + 0.045),
             pt(c, r, b, p, d + 0.045), pt(c, r, b + t * 2, p, d + 0.045), 'liso', 0xc9ccc8);
      }
    }
  };
  const wallWindow = (c, m, y0, y1, p, lattice) => {
    arched(c, m, 1.02, y0, y1, p, 0, lattice);
    bx(c, m - 0.64, m + 0.64, y0 - 0.13, y0, p, 0, 0.13, 'liso', TRIM);
    bx(c, m - 0.1, m + 0.1, y1 - 0.01, y1 + 0.25, p, 0, 0.09, 'liso', TRIM);
  };
  const dormer = (c, m, p) => {
    bx(c, m - 0.66, m + 0.66, 13.05, 14.6, p, -0.85, -0.1, 'liso', 0x2c2827);
    bx(c, m - 0.45, m + 0.45, 14.6, 14.72, p, -0.85, -0.1, 'liso', 0x2c2827);
    arched(c, m, 1.02, 13.17, 14.64, p, -0.1, false);
  };
  const floors = [[5.1, 6.7], [8.0, 9.5], [10.65, 12.05]];
  const column = (c, m, p, lattice, from) => {
    for (let f = from; f < 3; f++) {
      wallWindow(c, m, floors[f][0], floors[f][1], p, lattice && f === 0);
    }
    dormer(c, m, p);
  };

  const CW = CX1 - CX0;
  const fr = [0.18, 0.39, 0.6, 0.81];
  // main facade: 1 + 4 + 1 bays (banner covers two floors of the left bay)
  column('frente', 10.78, Z0, false, 2);
  fr.forEach((f, i) => column('frente', CX0 + f * CW, CZ0, i < 2, 0));
  column('frente', 22.3, Z0, true, 0);
  // sides: 1 + 3 + 1 bays
  const SL = SZ1 - SZ0;
  for (const [c, p, sp] of [['izq', X0, SX0], ['der', X1, SX1]]) {
    column(c, 4.7, p, c === 'izq', 0);
    for (const f of [0.2, 0.5, 0.8]) column(c, SZ0 + f * SL, sp, false, 0);
    column(c, 19.65, p, false, 0);
  }
  // back
  column('fondo', 10.78, Z1, false, 0);
  for (const f of [0.19, 0.4, 0.6, 0.81]) column('fondo', CX0 + f * CW, CZ1, false, 0);
  column('fondo', 22.3, Z1, false, 0);

  // ---------- ground floor, main facade ----------
  const shop = (a0, a1, p, nx) => {
    ventana('frente', a0, a1, 1.5, 3.45, p, { vidrio: 0x39434a, marco: WHITE, grosor: 0.09, nx: nx, ny: 1 });
    caja(a0, a1, 1.9, 1.98, p - 0.07, p, 'liso', WHITE);
  };
  const awning = (a0, a1, p) => {
    const o = p - 0.9;
    cuad([a0, 4.08, p], [a1, 4.08, p], [a1, 3.52, o], [a0, 3.52, o], 'liso', BLACK);
    cuad([a0, 4.08, p], [a0, 3.52, o], [a0, 3.25, o], [a0, 3.52, p], 'liso', BLACK);
    cuad([a1, 4.08, p], [a1, 3.52, o], [a1, 3.25, o], [a1, 3.52, p], 'liso', BLACK);
    pano('frente', a0, a1, 3.25, 3.52, o, 'liso', BLACK);
    aviso('frente', a1 - 1.15, a1 - 0.08, 3.26, 3.51, o - 0.015, '⬢ SPACES.', { fondo: BLACK, tinta: 0xffffff });
  };
  const at = f => CX0 + f * CW;
  shop(at(0.06), at(0.235), CZ0, 2);
  awning(at(0.02), at(0.26), CZ0);
  shop(at(0.36), at(0.48), CZ0, 1);
  awning(at(0.285), at(0.56), CZ0);
  shop(at(0.67), at(0.9), CZ0, 2);
  awning(at(0.62), at(0.945), CZ0);
  shop(21.45, 23.65, Z0, 2);
  awning(21.2, 23.95, Z0);
  shop(9.9, 11.5, Z0, 2);

  // low brick wall and dark planters in front of the ground floor
  caja(X0, 26.85, 0, 1.0, 1.4, 2.7, 'ladrillo', 0x7d4e3d);
  caja(X0, 26.85, 1.0, 1.08, 1.36, 2.7, 'concreto', 0x8b8374);
  caja(12.4, 18.0, 0, 0.36, 1.0, 1.4, 'liso', 0x26262a);
  caja(19.0, 26.6, 0, 0.36, 1.0, 1.4, 'liso', 0x26262a);

  // large banner on the left bay
  caja(9.62, 11.94, 4.65, 10.0, Z0 - 0.16, Z0, 'liso', BLACK);
  const bz = Z0 - 0.175;
  aviso('frente', 9.64, 11.92, 9.55, 9.95, bz, 'REINVENTEMOS', { fondo: BLACK, tinta: 0xffffff });
  aviso('frente', 9.64, 11.92, 9.15, 9.55, bz, 'LA FORMA DE', { fondo: BLACK, tinta: 0xffffff });
  aviso('frente', 9.64, 11.92, 8.75, 9.15, bz, 'TRABAJAR.', { fondo: BLACK, tinta: 0xffffff });
  pano('frente', 9.64, 11.92, 6.2, 8.7, bz, 'liso', 0xc9c8c2);
  pano('frente', 9.64, 11.92, 6.2, 6.85, bz - 0.01, 'liso', 0xa58c70);
  pano('frente', 9.95, 10.7, 7.3, 8.3, bz - 0.01, 'liso', 0xe6e8e6);
  pano('frente', 10.9, 11.65, 7.3, 8.3, bz - 0.01, 'liso', 0xe6e8e6);
  aviso('frente', 9.64, 11.92, 5.65, 6.1, bz, 'Oficinas, coworking', { fondo: BLACK, tinta: 0xffffff });
  aviso('frente', 9.64, 11.92, 5.2, 5.65, bz, 'y salas de juntas', { fondo: BLACK, tinta: 0xffffff });

  // vertical flag signs at the left corner
  const flag = (y0, y1) => {
    caja(7.93, X0 + 0.02, y0, y1, 2.6, 2.7, 'liso', BLACK);
    const word = ['⬢', 'S', 'P', 'A', 'C', 'E', 'S'];
    const h = (y1 - y0 - 0.2) / word.length;
    word.forEach((ch, i) => {
      const t = y1 - 0.1 - i * h;
      aviso('frente', 8.0, 8.62, t - h, t, 2.585, ch, { fondo: BLACK, tinta: 0xffffff });
    });
  };
  flag(8.0, 11.4);
  flag(1.2, 4.1);

  // ---------- left side ground floor: sign and entrance ----------
  aviso('izq', 3.0, 6.1, 2.4, 3.4, X0 - 0.02, '⬢ SPACES.', { fondo: BEIGE, tinta: 0x151515 });
  caja(SX0 - 0.1, SX0, 0.9, 3.5, 7.5, 9.1, 'liso', TRIM);
  ventana('izq', 7.65, 8.95, 0.95, 3.35, SX0 - 0.1, { vidrio: 0x20262a, marco: 0x1c1c1e, nx: 2, ny: 1 });
  aviso('izq', 6.6, 7.3, 2.75, 3.05, SX0 - 0.02, '5-81', { fondo: BEIGE, tinta: 0x1c1c1c });
  caja(7.98, SX0, 0, 0.9, 7.3, 9.3, 'concreto', 0x8d8678);
  ventana('izq', 10.6, 11.8, 1.4, 3.3, SX0, { vidrio: GLASS, marco: WHITE, nx: 2 });
  ventana('izq', 13.6, 14.8, 1.4, 3.3, SX0, { vidrio: GLASS, marco: WHITE, nx: 2 });

  // ---------- right single-storey wing with roof terrace ----------
  const TX = 26.8, TZ0 = 2.6, TZ1 = 14;
  caja(X1 - 0.1, TX, 0, 4.1, TZ0, TZ1, 'liso', BEIGE);
  caja(X1 - 0.1, TX + 0.08, 4.1, 4.32, TZ0 - 0.15, TZ1 + 0.08, 'liso', TRIM);
  shop(24.6, 26.45, TZ0, 2);
  awning(24.3, 26.65, TZ0);
  const balustrade = (c, a0, a1, y, p) => {
    baranda(c, a0, a1, y, p, { alto: 0.72, color: TRIM, cada: 0.24 });
    const n = Math.max(1, Math.round((a1 - a0) / 2.6));
    for (let i = 0; i <= n; i++) {
      const m = a0 + 0.12 + i * (a1 - a0 - 0.24) / n;
      bx(c, m - 0.12, m + 0.12, y, y + 0.78, p, -0.12, 0.12, 'liso', TRIM);
    }
    bx(c, a0, a1, y + 0.7, y + 0.82, p, -0.1, 0.1, 'liso', TRIM);
  };
  balustrade('frente', 24.25, 26.75, 4.32, TZ0 + 0.1);
  balustrade('der', TZ0 + 0.1, TZ1, 4.32, 26.65);
  // air conditioning units on the terrace
  for (let i = 0; i < 4; i++) {
    const z = 4.6 + i * 2.1;
    caja(25.2, 26.2, 4.3, 5.75, z, z + 1.5, 'metal', 0xd4d6d3);
    pano('frente', 25.3, 26.1, 4.6, 5.6, z - 0.01, 'metal', 0x4c555d);
    pano('der', z + 0.12, z + 1.38, 4.6, 5.6, 26.21, 'metal', 0x4c555d);
  }
  ventana('der', 15.0, 16.4, 1.4, 3.3, SX1, { vidrio: GLASS, marco: WHITE, nx: 2 });
  ventana('der', 19.0, 20.3, 1.4, 3.3, X1, { vidrio: GLASS, marco: WHITE, nx: 2 });

  // ---------- low rear wing with terrace and arched opening ----------
  caja(8.7, X1, 0, 4.0, 21.9, 25.9, 'liso', BEIGE);
  caja(8.7, X1 + 0.08, 4.0, 4.2, 21.9, 25.98, 'liso', TRIM);
  balustrade('fondo', 8.8, X1, 4.2, 25.8);
  balustrade('der', 22.5, 25.8, 4.2, X1 - 0.1);
  pano('der', 22.8, 25.2, 0, 2.3, X1 + 0.015, 'liso', 0x2a2927);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6;
    const q = X1 + 0.015;
    cuad([q, 2.3, 24 - 1.2 * Math.cos(a)], [q, 2.3, 24 - 1.2 * Math.cos(b)],
         [q, 2.3 + 1.2 * Math.sin(b), 24 - 1.2 * Math.cos(b)],
         [q, 2.3 + 1.2 * Math.sin(a), 24 - 1.2 * Math.cos(a)], 'liso', 0x2a2927);
  }
  for (let i = 0; i < 4; i++) {
    const m = 11 + i * 3.6;
    ventana('fondo', m - 0.6, m + 0.6, 1.3, 3.1, 25.9, { vidrio: GLASS, marco: WHITE, nx: 2 });
  }

  // ---------- brick annex at the rear left ----------
  caja(0.45, 8.8, 0, 5.4, 21.15, 25.9, 'ladrillo', BRICK);
  caja(0.35, 8.8, 5.4, 5.65, 21.05, 26.0, 'liso', TRIM);
  caja(0.39, 0.95, 0, 5.4, 21.09, 21.65, 'liso', BEIGE);
  caja(0.39, 0.95, 0, 5.4, 25.4, 25.96, 'liso', BEIGE);
  wallWindow('frente', 3.3, 3.2, 4.6, 21.15, true);
  wallWindow('izq', 23.9, 3.2, 4.6, 0.45, false);
  pano('izq', 22.2, 23.2, 0, 2.3, 0.43, 'metal', 0x2b2a29);
  wallWindow('fondo', 3.0, 3.2, 4.6, 25.9, false);
  wallWindow('fondo', 6.3, 3.2, 4.6, 25.9, false);
  // raised terrace between the annex and the main block
  caja(4.85, 8.8, 0, 2.6, 17.4, 21.2, 'ladrillo', 0x86604c);
  caja(4.8, 8.8, 2.6, 2.8, 17.35, 21.2, 'concreto', 0x9a917d);
  balustrade('izq', 17.5, 21.1, 2.8, 4.98);
  balustrade('frente', 4.9, 8.6, 2.8, 17.5);
}
