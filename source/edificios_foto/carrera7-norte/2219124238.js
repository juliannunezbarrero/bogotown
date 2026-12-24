export const medidas = { ancho: 79.3, fondo: 31.0, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Local frames: s runs along the front edge, d goes into the lot
  const L = { ox: 0.2, oz: 17.2, ux: 0.94, uz: -0.341, nx: 0.341, nz: 0.94, recto: false };
  const R = { ox: 38.8, oz: 3.2, ux: 1, uz: 0, nx: 0, nz: 1, recto: true };
  const LADR = 0xa8694c, LADR2 = 0x9c5f45, TEJA = 0x67443a, MARCO = 0x3d2a22;
  const VID = 0x35444c, VERDE = 0x56664a, MORT = 0x514c40, REJA = 0x38281f;
  const PIEDRA = [0x8f8873, 0xa1967c, 0x7b7665, 0x99907a, 0x6d6a5c, 0xac9c7b, 0x858171, 0xa58a66];

  const P = (F, s, y, d) => [F.ox + F.ux * s + F.nx * d, y, F.oz + F.uz * s + F.nz * d];
  const hash = (i, j) => (((i * 73 + j * 151 + i * j * 37 + i * i * 11) % 101) + 101) % 101 / 101;

  function prisma(F, s0, s1, y0, y1, d0, d1, mat, col) {
    if (F.recto) {
      caja(F.ox + s0, F.ox + s1, y0, y1, F.oz + d0, F.oz + d1, mat, col);
      return;
    }
    const q = (a, b, c, d) => cuad(P(F, a[0], a[1], a[2]), P(F, b[0], b[1], b[2]), P(F, c[0], c[1], c[2]), P(F, d[0], d[1], d[2]), mat, col);
    q([s0, y0, d0], [s1, y0, d0], [s1, y1, d0], [s0, y1, d0]);
    q([s1, y0, d1], [s0, y0, d1], [s0, y1, d1], [s1, y1, d1]);
    q([s0, y0, d1], [s0, y0, d0], [s0, y1, d0], [s0, y1, d1]);
    q([s1, y0, d0], [s1, y0, d1], [s1, y1, d1], [s1, y1, d0]);
    q([s0, y1, d0], [s1, y1, d0], [s1, y1, d1], [s0, y1, d1]);
  }

  // Window on a front (dir=-1) or back (dir=1) wall
  function vent(F, s0, s1, y0, y1, d, dir, nx, ny) {
    if (F.recto) {
      ventana(dir < 0 ? 'frente' : 'fondo', F.ox + s0, F.ox + s1, y0, y1, F.oz + d,
        { vidrio: VID, marco: MARCO, nx: nx, ny: ny, grosor: 0.09 });
      return;
    }
    const e = d + dir * 0.06, g = d + dir * 0.075, m = d + dir * 0.09;
    prisma(F, s0, s1, y0, y1, Math.min(d, e), Math.max(d, e), 'liso', MARCO);
    cuad(P(F, s0 + 0.09, y0 + 0.09, g), P(F, s1 - 0.09, y0 + 0.09, g), P(F, s1 - 0.09, y1 - 0.09, g), P(F, s0 + 0.09, y1 - 0.09, g), 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const c = s0 + (s1 - s0) * i / nx;
      cuad(P(F, c - 0.04, y0, m), P(F, c + 0.04, y0, m), P(F, c + 0.04, y1, m), P(F, c - 0.04, y1, m), 'liso', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const c = y0 + (y1 - y0) * j / ny;
      cuad(P(F, s0, c - 0.035, m), P(F, s1, c - 0.035, m), P(F, s1, c + 0.035, m), P(F, s0, c + 0.035, m), 'liso', MARCO);
    }
  }

  // Small side window; dir=-1 left, 1 right
  function ventLado(F, s, d0, d1, y0, y1, dir) {
    const e = s + dir * 0.06, g = s + dir * 0.075;
    prisma(F, Math.min(s, e), Math.max(s, e), y0, y1, d0, d1, 'liso', MARCO);
    cuad(P(F, g, y0 + 0.08, d0 + 0.08), P(F, g, y0 + 0.08, d1 - 0.08), P(F, g, y1 - 0.08, d1 - 0.08), P(F, g, y1 - 0.08, d0 + 0.08), 'vidrio', VID);
  }

  // Irregular stone facing
  function piedras(F, s0, s1, y0, y1, d, n, filas, sem) {
    const pt = (i, j) => {
      const bi = i === 0 || i === n, bj = j === 0 || j === filas;
      return [
        s0 + (s1 - s0) * i / n + (bi ? 0 : (hash(i + sem, j) - 0.5) * 0.34),
        y0 + (y1 - y0) * j / filas + (bj ? 0 : (hash(i + 7 + sem, j + 3) - 0.5) * 0.2)
      ];
    };
    const g = 0.022;
    for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), e = pt(i, j + 1);
      const col = PIEDRA[Math.floor(hash(i * 3 + sem, j * 5 + 2) * PIEDRA.length)];
      cuad(P(F, a[0] + g, a[1] + g, d), P(F, b[0] - g, b[1] + g, d), P(F, c[0] - g, c[1] - g, d), P(F, e[0] + g, e[1] - g, d), 'concreto', col);
    }
  }

  // ---------- Stone walls, planted bank, podium and fence ----------
  function base(F, s0, s1, u0, u1, dFondo, sem) {
    prisma(F, s0, s1, 0, 2.0, 0.07, 2.1, 'concreto', MORT);
    piedras(F, s0, s1, 0, 2.0, 0.03, Math.round((s1 - s0) / 0.72), 5, sem);
    cuad(P(F, s0, 2.02, 0.4), P(F, s1, 2.02, 0.4), P(F, u1, 3.7, 2.0), P(F, u0, 3.7, 2.0), 'liso', 0x4b5e34);
    prisma(F, u0, u1, 0, 4.6, 2.0, dFondo, 'concreto', 0x6a6455);
    piedras(F, u0, u1, 3.6, 4.6, 1.96, Math.round((u1 - u0) / 0.8), 2, sem + 5);
    const n = Math.floor((u1 - u0) / 0.27), paso = (u1 - u0 - 0.1) / n;
    for (let i = 0; i <= n; i++) {
      const c = u0 + 0.05 + i * paso, poste = i % 9 === 0, w = poste ? 0.05 : 0.02;
      cuad(P(F, c - w, 4.55, 2.12), P(F, c + w, 4.55, 2.12), P(F, c + w, poste ? 6.6 : 6.4, 2.12), P(F, c - w, poste ? 6.6 : 6.4, 2.12), 'metal', REJA);
    }
    [4.8, 6.1].forEach(y => prisma(F, u0, u1, y, y + 0.06, 2.1, 2.14, 'metal', REJA));
  }
  base(L, 0.05, 41.05, 0.05, 40.7, 7.8, 1);
  base(R, 0, 40.2, 0.35, 40.2, 4.7, 40);
  // Closed ends of the bank
  cuad(P(L, 0.05, 2, 0.4), P(L, 0.05, 2, 2), P(L, 0.05, 3.7, 2), P(L, 0.05, 2.85, 1.2), 'concreto', MORT);
  cuad(P(R, 40.2, 2, 0.4), P(R, 40.2, 2, 2), P(R, 40.2, 3.7, 2), P(R, 40.2, 2.85, 1.2), 'concreto', MORT);

  // ---------- Gabled brick house ----------
  function casa(F, s0, s1, d0, d1, ye, yr, o) {
    const c = (s0 + s1) / 2, w = s1 - s0, m = (yr - ye) / (w / 2);
    const col = o.col || LADR;
    prisma(F, s0, s1, 0, ye, d0, d1, 'ladrillo', col);
    [d0, d1].forEach(d => cuad(P(F, s0, ye, d), P(F, s1, ye, d), P(F, c, yr, d), P(F, (s0 + c) / 2, (ye + yr) / 2, d), 'ladrillo', col));
    // Roof with deep front eaves
    const vs = 0.4, f = d0 - 0.75, b = d1 + 0.25, t = 0.2;
    [[s0 - vs, c], [s1 + vs, c]].forEach(q => {
      const yb = ye - m * vs, e = q[0];
      cuad(P(F, e, yb + t, f), P(F, c, yr + t, f), P(F, c, yr + t, b), P(F, e, yb + t, b), 'liso', TEJA);
      cuad(P(F, e, yb, f), P(F, c, yr, f), P(F, c, yr, b), P(F, e, yb, b), 'liso', 0x49352b);
      cuad(P(F, e, yb, f), P(F, c, yr, f), P(F, c, yr + t, f), P(F, e, yb + t, f), 'liso', 0x3b2b25);
      cuad(P(F, e, yb, b), P(F, c, yr, b), P(F, c, yr + t, b), P(F, e, yb + t, b), 'liso', 0x3b2b25);
      cuad(P(F, e, yb, f), P(F, e, yb, b), P(F, e, yb + t, b), P(F, e, yb + t, f), 'liso', 0x3b2b25);
      // Tile courses
      for (let k = 1; k < 7; k++) {
        const s = e + (c - e) * k / 7, y = yb + t + (yr - yb) * k / 7 + 0.015, ds = (c - e) * 0.012;
        cuad(P(F, s, y, f), P(F, s, y, b), P(F, s + ds, y + 0.05, b), P(F, s + ds, y + 0.05, f), 'liso', 0x50342c);
      }
    });
    prisma(F, c - 0.12, c + 0.12, yr + 0.08, yr + 0.27, f, b, 'liso', 0x54372e);
    // Green beam under the gable
    prisma(F, s0 + 0.1, s1 - 0.1, ye - 0.22, ye + 0.05, d0 - 0.18, d0, 'liso', VERDE);
    // Front windows
    if (o.lado === 'izq') {
      vent(F, s0 + 0.7, s0 + w * 0.62, 5.4, ye - 0.3, d0, -1, 4, 2);
      vent(F, s1 - 2.1, s1 - 0.7, 5.6, ye - 0.3, d0, -1, 2, 1);
    } else {
      vent(F, s1 - w * 0.62, s1 - 0.7, 5.4, ye - 0.3, d0, -1, 4, 2);
      vent(F, s0 + 0.7, s0 + 2.1, 5.6, ye - 0.3, d0, -1, 2, 1);
    }
    vent(F, c - 1.1, c + 1.1, ye + 0.3, ye + 1.4, d0, -1, 3, 1);
    // Back windows
    vent(F, s0 + 0.9, s0 + 2.5, 5.6, 7.1, d1, 1, 2, 1);
    vent(F, s1 - 2.5, s1 - 0.9, 5.6, 7.1, d1, 1, 2, 1);
    // Side windows
    const dm = (d0 + d1) / 2;
    ventLado(F, s0, dm - 0.5, dm + 0.5, 5.8, 7.0, -1);
    ventLado(F, s1, dm - 0.5, dm + 0.5, 5.8, 7.0, 1);
    // Brick chimney
    if (o.chim) {
      const a = o.chim < 0 ? s0 + 0.7 : s1 - 1.7;
      prisma(F, a, a + 1.0, ye - 0.3, 11.75, dm - 0.1, dm + 0.7, 'ladrillo', LADR2);
      prisma(F, a - 0.08, a + 1.08, 11.75, 11.95, dm - 0.18, dm + 0.78, 'concreto', 0x8b8175);
    }
  }

  // Lower recessed links between houses
  function union(F, s0, s1, d0, d1, y) {
    prisma(F, s0, s1, 0, y, d0, d1, 'ladrillo', LADR2);
    prisma(F, s0, s1, y, y + 0.16, d0 - 0.12, d1, 'concreto', 0x7d6a5c);
    if (s1 - s0 > 0.95) vent(F, s0 + 0.15, s1 - 0.15, 5.2, y - 0.35, d0, -1, 1, 2);
  }

  // Rear wings filling the stepped back of the lot
  function ala(x0, x1, z0, z1, y) {
    caja(x0, x1, 0, y, z0, z1, 'ladrillo', LADR2);
    caja(x0 - 0.06, x1 + 0.06, y, y + 0.18, z0, z1 + 0.06, 'concreto', 0x7d6a5c);
    rejilla(x0, x1, 0.6, y - 0.4, 3, 2, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, z1, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.55, margenY: 0.85 });
  }
  ala(12.5, 20.0, 17.5, 23.5, 7.3);
  ala(23.5, 31.4, 13.0, 18.9, 7.3);
  ala(34.5, 42.7, 8.0, 14.9, 7.3);
  ala(50.0, 58.2, 10.0, 12.9, 7.3);

  // Left, oblique row
  casa(L, 0.7, 8.9, 2.9, 7.4, 7.7, 10.7, { lado: 'der', chim: 0 });
  union(L, 8.9, 9.9, 4.0, 7.4, 7.2);
  casa(L, 9.9, 18.0, 2.9, 7.4, 7.7, 10.8, { lado: 'izq', chim: 1, col: 0xa2664b });
  union(L, 18.0, 19.6, 4.0, 7.4, 7.2);
  casa(L, 19.6, 29.4, 2.9, 7.4, 7.8, 11.3, { lado: 'der', chim: -1 });
  union(L, 29.4, 31.0, 4.0, 7.4, 7.2);
  casa(L, 31.0, 39.8, 2.9, 7.4, 7.8, 11.2, { lado: 'izq', chim: 0, col: 0xa2664b });

  // Right row, parallel to the street
  union(R, 2.0, 5.4, 4.2, 7.0, 7.2);
  casa(R, 5.4, 14.4, 2.9, 7.3, 7.8, 11.3, { lado: 'der', chim: -1, col: 0xb0714f });
  union(R, 14.4, 16.7, 4.0, 7.3, 7.2);
  casa(R, 16.7, 25.2, 2.9, 7.3, 7.8, 11.1, { lado: 'izq', chim: 0 });
  union(R, 25.2, 26.7, 3.7, 4.7, 7.2);

  // Pale rendered volume with a single-pitch roof and tall chimney
  const x0 = 65.5, x1 = 70.0, zf = 6.1, zb = 7.9;
  caja(x0, x1, 0, 8.4, zf, zb, 'liso', 0xc9b3a4);
  inclinado(x0 - 0.2, x1 + 0.2, 8.4, zf - 0.4, 9.5, zb + 0.1, 'liso', TEJA);
  pano('fondo', x0, x1, 8.4, 9.4, zb, 'liso', 0xc9b3a4);
  [x0, x1].forEach(x => cuad([x, 8.4, zf], [x, 8.4, zb], [x, 9.4, zb], [x, 8.95, (zf + zb) / 2], 'liso', 0xc9b3a4));
  ventana('frente', x0 + 0.6, x0 + 2.6, 5.4, 7.5, zf, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', x1 - 1.4, x1 - 0.5, 5.8, 7.5, zf, { vidrio: VID, marco: MARCO });
  ventana('fondo', x0 + 1.2, x1 - 1.2, 5.6, 7.2, zb, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(x1 - 1.4, x1 - 0.3, 8.3, 11.3, zf + 0.6, zf + 1.4, 'ladrillo', LADR2);
  caja(x1 - 1.48, x1 - 0.22, 11.3, 11.5, zf + 0.52, zf + 1.48, 'concreto', 0x8b8175);

  union(R, 31.2, 32.2, 3.6, 4.6, 7.2);
  casa(R, 32.2, 39.4, 2.9, 4.6, 7.7, 10.5, { lado: 'der', chim: 0, col: 0xa2664b });
}
