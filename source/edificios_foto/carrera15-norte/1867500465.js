export const medidas = { ancho: 32.6, fondo: 27.1, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd2d3d1, DK = 0x24272d, SP = 0x33363d, GL = 0x3f618c, GL2 = 0x4c7097,
        BR = 0x57504e, RED = 0xb0353d, FR = 0x1c1e22;
  const CX = 19.1, CZ = 13.5, RAD = Math.PI / 180;
  // polar point: 0 deg = main street, positive = towards the right-hand street
  const pt = (t, R) => [CX + R * Math.sin(t * RAD), CZ - R * Math.cos(t * RAD)];
  const V = (p, y) => [p[0], y, p[1]];

  function arc(t0, t1, y0, y1, R, mat, col, step = 5) {
    const n = Math.max(1, Math.ceil((t1 - t0) / step - 1e-6));
    for (let i = 0; i < n; i++) {
      const a = pt(t0 + (t1 - t0) * i / n, R), b = pt(t0 + (t1 - t0) * (i + 1) / n, R);
      cuad(V(a, y0), V(b, y0), V(b, y1), V(a, y1), mat, col);
    }
  }
  function ring(t0, t1, Ra, Rb, ya, yb, mat, col, step = 5) {
    const n = Math.max(1, Math.ceil((t1 - t0) / step - 1e-6));
    for (let i = 0; i < n; i++) {
      const s = t0 + (t1 - t0) * i / n, e = t0 + (t1 - t0) * (i + 1) / n;
      cuad(V(pt(s, Ra), ya), V(pt(e, Ra), ya), V(pt(e, Rb), yb), V(pt(s, Rb), yb), mat, col);
    }
  }
  function radial(t, Ra, Rb, y0, y1, mat, col) {
    const a = pt(t, Ra), b = pt(t, Rb);
    cuad(V(a, y0), V(b, y0), V(b, y1), V(a, y1), mat, col);
  }
  // flat oblique face between two plan points, with outward offset
  function face(A, B) {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    const P = (u, y, o = 0) => [A[0] + ux * u + uz * o, y, A[1] + uz * u - ux * o];
    const q = (u0, u1, y0, y1, o, mat, col) =>
      cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), mat, col);
    return { L, P, q };
  }

  // stroke lettering, 4 x 6 grid
  const F = {
    A: '000516364540|0343', B: '00063645443303|3342413000', C: '4536160501103041',
    D: '00062644422000', E: '46060040|0333', G: '45361605011030414323', I: '2620',
    J: '4641301001', K: '0006|460340', L: '060040', M: '0006234640', N: '00064046',
    O: '051636454130100105', P: '00063645443303', R: '00063645443303|2340',
    S: '453616050413334241301001', T: '0646|2620', U: '060110304146', V: '062046',
    X: '0046|0640', Y: '062346|2320', Z: '06460040',
    i: '2023|2526', m: '0004|03142320|23344340', a: '14344340|4212011040',
    g: '441403021141|444010', n: '0004|0314344340', e: '024243341403011040',
    '0': '051636454130100105', '1': '152620', '3': '06462333424130 1001'.replace(' ', ''),
    '4': '30360242', '6': '45361605011030414233 03'.replace(' ', ''), '7': '064610',
    '@': '1000030516364644332212132434'
  };
  function txt(P, s, uc, y0, h, w, adv, th, col) {
    const start = uc - ((s.length - 1) * adv + w) / 2;
    for (let k = 0; k < s.length; k++) {
      const g = F[s[k]];
      if (!g) continue;
      const u0 = start + k * adv;
      g.split('|').forEach(pl => {
        for (let i = 0; i + 3 < pl.length; i += 2) {
          let ax = u0 + (+pl[i]) * w / 4, ay = y0 + (+pl[i + 1]) * h / 6;
          let bx = u0 + (+pl[i + 2]) * w / 4, by = y0 + (+pl[i + 3]) * h / 6;
          const l = Math.hypot(bx - ax, by - ay);
          if (l < 1e-6) continue;
          const ex = (bx - ax) / l, ey = (by - ay) / l, e = th * 0.35, n = th / 2;
          ax -= ex * e; ay -= ey * e; bx += ex * e; by += ey * e;
          cuad(P(ax + ey * n, ay - ex * n), P(bx + ey * n, by - ex * n),
               P(bx - ey * n, by + ex * n), P(ax - ey * n, ay + ex * n), 'liso', col);
        }
      });
    }
  }
  const curved = R => (u, y) => V(pt(u / R / RAD, R), y);

  // ---------- MASSING ----------
  caja(11.2, 27, 0, 19, 5.6, 21.4, 'liso', W2);
  caja(0, 26.6, 0, 14.9, 6.6, 27.1, 'liso', W);
  caja(4.6, 26.6, 14.9, 16.4, 6, 27.1, 'liso', W);
  caja(23.4, 26.6, 16.4, 18.2, 23.6, 27.1, 'liso', W);

  // ---------- LEFT WING ----------
  caja(0, 0.5, 0, 14.9, 6, 6.6, 'liso', W);
  caja(1.3, 10.5, 0, 14.9, 6, 6.6, 'liso', W);
  for (let i = 0; i < 5; i++) {
    const y = 0.2 + i * 2.94;
    pano('frente', 0.5, 1.3, y, y + 1.9, 6.56, 'vidrio', 0x39424d);
    pano('frente', 0.5, 1.3, y + 1.9, y + 2.94, 6.56, 'liso', SP);
  }
  // corner attic window with slanted white parapet
  caja(0.1, 4.6, 14.9, 16.15, 6.15, 12, 'liso', DK);
  for (let i = 0; i < 3; i++) ventana('frente', 0.2 + i * 1.4, 1.55 + i * 1.4, 15, 16.05, 6.15, { vidrio: 0x46535f, marco: FR });
  for (let i = 0; i < 4; i++) ventana('izq', 6.3 + i * 1.4, 7.6 + i * 1.4, 15, 16.05, 0.1, { vidrio: 0x46535f, marco: FR, saliente: 0.04 });
  caja(0, 4.6, 16.15, 16.3, 6.02, 12.1, 'liso', 0x4b4c4e);
  cuad([2.9, 14.9, 6.02], [4.6, 14.9, 6.02], [4.6, 16.4, 6.02], [4.3, 16.4, 6.02], 'liso', W);
  // drugstore
  caja(2.9, 8.7, 0.6, 3.95, 5.93, 6.02, 'liso', DK);
  ventana('frente', 3, 4.7, 0.7, 2.85, 5.93, { vidrio: 0x6d8580, marco: 0x9a9c9c, nx: 2, ny: 2 });
  ventana('frente', 4.75, 7.1, 0.7, 2.85, 5.93, { vidrio: 0x819793, marco: 0x9a9c9c, nx: 3 });
  ventana('frente', 7.15, 8.6, 0.7, 2.85, 5.93, { vidrio: 0x6d8580, marco: 0x9a9c9c, nx: 2, ny: 2 });
  aviso('frente', 2.9, 8.7, 2.87, 3.15, 5.9, 'SUPER BARATAS · DROGUERIA · SUPER BARATAS', { fondo: 0x1f6a48, tinta: 0xf0e27a });
  aviso('frente', 2.9, 8.7, 3.15, 3.95, 5.9, 'DROGAS LA ECONOMIA', { fondo: 0xe9e4ea, tinta: 0x4a2466 });
  // dark entrance steps
  caja(1.4, 9.6, 0, 0.2, 3.9, 6, 'liso', 0x3b3a3c);
  caja(1.9, 9.6, 0.2, 0.4, 4.5, 6, 'liso', 0x333235);
  caja(2.4, 9.4, 0.4, 0.6, 5.1, 6, 'liso', 0x3b3a3c);

  // ---------- GROUND FLOOR SHOPS (front) ----------
  const shops = [
    [0xa9ad72, 'JOYAS SERVICIOS', 0x2f3320, 0xa18f68],
    [0xd9cb95, 'ARGOLLAS MATRIMONIO', 0x6b2a20, 0xa58e62],
    [0xdfe6ee, 'AXE KAPITAL', 0x1f4f9c, 0x8f7c5a],
    [0xb9343a, 'ROSYDENTALES', 0xffffff, 0x4c5a62],
    [0xeeeeec, 'DEBEBES', 0x25262a, 0x3b4246]
  ];
  shops.forEach((s, k) => {
    const t0 = -46 + k * 14, f = face(pt(t0, 12.9), pt(t0 + 14, 12.9)), L = f.L;
    f.q(0, L, 0, 4.1, 0, 'liso', DK);
    f.q(0, L, 3.05, 4.0, 0.12, 'liso', s[0]);
    cuad(f.P(0, 3.05, 0), f.P(L, 3.05, 0), f.P(L, 3.05, 0.12), f.P(0, 3.05, 0.12), 'liso', DK);
    cuad(f.P(0, 4, 0), f.P(L, 4, 0), f.P(L, 4, 0.12), f.P(0, 4, 0.12), 'liso', W2);
    const adv = Math.min(0.32, (L - 0.4) / s[1].length);
    const uc = k === 4 ? L * 0.62 : L / 2;
    txt((u, y) => f.P(u, y, 0.15), s[1], uc, 3.38, k > 1 ? 0.42 : 0.32, adv * 0.68, adv, 0.055, s[2]);
    const base = k < 3 ? 0.85 : 0.2;
    if (k < 3) f.q(0, L, 0, 0.8, 0.06, 'concreto', 0x8d857b);
    const n = k < 3 ? 3 : 2, top = k === 4 ? 2.5 : 2.95;
    for (let i = 0; i < n; i++) {
      const a = L * i / n + 0.05, b = L * (i + 1) / n - 0.05;
      f.q(a, b, k === 4 ? 0.75 : base, top, 0.04, 'vidrio', s[3]);
    }
    if (k === 4) {
      txt((u, y) => f.P(u, y, 0.06), 'JOYERIA ARTISTICA', L / 2, 2.65, 0.24, 0.11, 0.17, 0.035, 0xf2f2f2);
      txt((u, y) => f.P(u, y, 0.06), 'TALLER DE JOYERIA', L / 2, 0.3, 0.28, 0.11, 0.17, 0.035, 0xf2f2f2);
      f.q(0.05, 0.4, 0.8, 2.45, 0.08, 'liso', 0x3fae86);
      f.q(L - 0.35, L - 0.05, 0.8, 2.45, 0.08, 'liso', 0x3fae86);
      // bear logo
      f.q(0.25, 0.95, 3.15, 3.65, 0.15, 'liso', 0x202124);
      f.q(0.2, 0.42, 3.62, 3.82, 0.15, 'liso', 0x202124);
      f.q(0.78, 1.0, 3.62, 3.82, 0.15, 'liso', 0x202124);
      f.q(0.48, 0.72, 3.2, 3.36, 0.17, 'liso', 0xe8e8e6);
    }
    if (k === 3) f.q(0.05, L * 0.45, 2.6, 2.95, 0.08, 'liso', 0xe4e9e4);
  });
  ring(-46, 24, 11.1, 12.9, 4.1, 4.1, 'liso', W2);
  radial(24, 11.1, 12.9, 0, 4.1, 'liso', W2);
  radial(-46, 11.1, 12.9, 0, 4.1, 'liso', W);

  // ---------- RECESSED DOUBLE-HEIGHT GLASS (corner and right street) ----------
  arc(8, 140, 0, 6.6, 11.15, 'liso', DK, 6);
  for (let i = 0; i < 22; i++) {
    const t = 8 + i * 6, f = face(pt(t, 11.2), pt(t + 6, 11.2)), L = f.L;
    f.q(0.05, L - 0.05, 4.2, 5.75, 0.03, 'vidrio', i % 4 === 1 ? 0x5e5650 : 0x3e464d);
    f.q(0.05, L - 0.05, 5.82, 6.5, 0.03, 'vidrio', 0x363d44);
    if (t >= 24 || t + 6 > 25) {
      f.q(0.05, L - 0.05, 0.25, 2.95, 0.03, 'vidrio', i % 3 ? 0x4a4642 : 0x2f3438);
      const c = [0xc9bd8a, 0xe2ddcf, 0xb7a98a, 0xe6e6e2][Math.floor(i / 3) % 4];
      f.q(0, L, 3.05, 3.9, 0.14, 'liso', c);
    }
  }
  txt(curved(11.42), 'JOYERIA', 11.42 * 53 * RAD, 3.3, 0.36, 0.24, 0.36, 0.06, 0x3a3020);
  txt(curved(11.42), 'FARMA', 11.42 * 89 * RAD, 3.3, 0.36, 0.24, 0.36, 0.06, 0x26705a);
  [40, 75, 110].forEach(t => {
    const p = pt(t, 12.1);
    caja(p[0] - 0.3, p[0] + 0.3, 0, 6.6, p[1] - 0.3, p[1] + 0.3, 'liso', W);
  });

  // ---------- WHITE FIRST-FLOOR BELT ----------
  arc(-48, 12, 4.1, 7.6, 13.3, 'liso', W);
  cuad(V(pt(12, 13.3), 4.1), V(pt(19, 13.3), 6.6), V(pt(19, 13.3), 7.6), V(pt(12, 13.3), 7.6), 'liso', W);
  cuad(V(pt(12, 13.3), 4.1), V(pt(19, 13.3), 6.6), V(pt(19, 11.1), 6.6), V(pt(12, 11.1), 4.1), 'liso', W2);
  arc(19, 140, 6.6, 7.6, 13.3, 'liso', W);
  ring(19, 140, 11.1, 13.3, 6.6, 6.6, 'liso', W);
  ring(-48, 12, 11.1, 13.3, 4.1, 4.1, 'liso', W2);
  ring(-48, 140, 11.6, 13.3, 7.6, 7.6, 'liso', W2);
  radial(-48, 11.1, 13.3, 0.6, 7.6, 'liso', W);
  radial(140, 11.1, 13.3, 6.6, 7.6, 'liso', W);

  // ---------- CURTAIN WALL: 11 stepped groups of 3 panes, 3 storeys ----------
  const rows = [[7.72, 9.8], [10.8, 12.75], [13.75, 15.62]];
  for (let g = 0; g < 11; g++) {
    const t0 = -43 + g * 16, A = pt(t0, 12.58), B = pt(t0 + 16, 12.85), f = face(A, B), w = f.L / 3;
    f.q(0, f.L, 7.6, 15.7, 0, 'metal', FR);
    radial(t0 + 16, 11.8, 12.85, 7.6, 15.7, 'liso', DK);
    for (let c = 0; c < 3; c++) {
      const a = c * w + 0.04, b = (c + 1) * w - 0.04;
      rows.forEach((r, j) => {
        let col = (g * 3 + c + j * 2) % 4 === 0 ? GL2 : GL;
        if (j === 1 && (g === 2 || g === 5)) col = BR;
        if (j === 2 && g === 5) col = 0x3a3d45;
        if (j === 1 && g === 0 && c === 1) col = 0x4a7478;
        f.q(a, b, r[0], r[1], 0.05, 'vidrio', col);
      });
      f.q(a, b, 9.86, 10.74, 0.03, 'liso', SP);
      f.q(a, b, 12.81, 13.69, 0.03, 'liso', g === 2 && c === 0 ? 0xa9adae : SP);
    }
  }
  radial(-43, 11.6, 12.58, 7.6, 15.7, 'liso', DK);
  // shadow recesses at both ends, with curved white balconies
  [[-54, -43], [133, 144]].forEach(r => {
    arc(r[0], r[1], 7.6, 15.7, 11.7, 'liso', DK);
    arc(r[0], r[1], 10, 11.2, 12.9, 'liso', W);
    ring(r[0], r[1], 11.5, 12.9, 10, 10, 'liso', W2);
    ring(r[0], r[1], 11.5, 12.9, 11.2, 11.2, 'liso', W2);
    arc(r[0], r[1], 13, 14.8, 11.76, 'vidrio', 0x39434e);
  });

  // ---------- SIGN BELT, ATTIC WINDOWS, CORNICE ----------
  arc(-60, 300, 15.7, 17.3, 13.3, 'liso', W);
  ring(-60, 150, 11.5, 13.3, 15.7, 15.7, 'liso', W2);
  ring(-40, 136, 12.8, 13.3, 17.3, 17.3, 'liso', W2);
  arc(-40, 136, 17.3, 18.7, 12.85, 'liso', FR, 4);
  for (let i = 0; i < 44; i++) {
    const t = -40 + i * 4, f = face(pt(t, 12.87), pt(t + 4, 12.87));
    f.q(0.03, f.L - 0.03, 17.36, 18.64, 0.03, 'vidrio', i % 9 === 4 ? 0x5a5350 : i % 11 === 7 ? 0x6b8f97 : 0x44607f);
  }
  arc(136, 320, 17.3, 18.7, 13.3, 'liso', W);
  cuad(V(pt(-40, 13.3), 17.3), V(pt(-31, 13.3), 17.3), V(pt(-39, 13.3), 18.7), V(pt(-40, 13.3), 18.7), 'liso', W);
  radial(136, 12.8, 13.3, 17.3, 18.7, 'liso', W);
  ring(-40, 136, 12.8, 13.3, 18.7, 18.7, 'liso', W2);
  arc(-60, 300, 18.7, 19.2, 13.3, 'liso', W);
  // low dark tiled roof with a thin ragged edge
  arc(-60, 300, 19.2, 19.34, 13.2, 'liso', 0x45464b);
  ring(-60, 300, 13.3, 13.2, 19.2, 19.2, 'liso', W2);
  ring(-60, 300, 13.2, 2, 19.34, 20.2, 'liso', 0x56575b, 10);
  caja(CX - 2, CX + 2, 19, 20.3, CZ - 2, CZ + 2, 'liso', 0x56575b);
  // floodlights on the cornice
  [-24, -12, 24, 60, 100].forEach(t => {
    const p = pt(t, 13);
    caja(p[0] - 0.05, p[0] + 0.05, 19.1, 19.6, p[1] - 0.05, p[1] + 0.05, 'metal', FR);
    caja(p[0] - 0.22, p[0] + 0.22, 19.55, 19.85, p[1] - 0.15, p[1] + 0.15, 'metal', 0x33353a);
  });

  // red lettering on the belt
  const RT = 13.38, PT = curved(RT), at = d => d * RAD * RT;
  [72].forEach(d => {
    txt(PT, 'CENTRO', at(d), 16.62, 0.5, 0.42, 0.6, 0.13, RED);
    txt(PT, 'COMERCIAL', at(d), 15.92, 0.5, 0.42, 0.6, 0.13, RED);
  });
  [140].forEach(d => txt(PT, '@', at(d), 16.05, 1.95, 1.35, 1.5, 0.3, RED));

  // ---------- BILLBOARD ----------
  {
    const m = pt(-11, 13.42), c = Math.cos(-11 * RAD), s = Math.sin(-11 * RAD), H = 3.85;
    const b = face([m[0] - c * H, m[1] - s * H], [m[0] + c * H, m[1] + s * H]), L = b.L;
    const y0 = 4.2, y1 = 7.35;
    b.q(0, L, y0, y1, 0, 'liso', FR);
    [0, L].forEach(u => cuad(b.P(u, y0, 0), b.P(u, y0, -0.65), b.P(u, y1, -0.65), b.P(u, y1, 0), 'liso', W2));
    [y0, y1].forEach(y => cuad(b.P(0, y, 0), b.P(L, y, 0), b.P(L, y, -0.65), b.P(0, y, -0.65), 'metal', FR));
    const X = L * 0.57;
    b.q(0.06, X, y0 + 0.4, y1 - 0.06, 0.03, 'liso', 0x35409a);
    b.q(0.06, X, y0 + 0.06, y0 + 0.4, 0.03, 'liso', 0x4a86cf);
    const P = (u, y) => b.P(u, y, 0.06);
    txt(P, 'imma', 1.2, 5.95, 0.72, 0.36, 0.47, 0.1, 0xffffff);
    txt(P, 'g', 2.38, 5.8, 0.95, 0.46, 0.5, 0.13, 0x59b4e6);
    txt(P, 'ine', 3.3, 5.95, 0.72, 0.36, 0.47, 0.1, 0xffffff);
    txt(P, '317 6717047', 2.35, 4.95, 0.36, 0.2, 0.28, 0.07, 0xffffff);
    b.q(0.45, 0.62, 4.95, 5.31, 0.06, 'liso', 0xf0935a);
    const wF = (L - 0.06 - X) / 3;
    [[0xe59a58, 0x2b211e, 0xc98f70, 0x4b5a78, 1], [0xa678a8, 0xa58a78, 0xdcae98, 0xd9a43c, 0], [0xd58aa0, 0x241d1c, 0xcf9678, 0x5f7488, 1]].forEach((p, i) => {
      const u = X + i * wF, mid = u + wF / 2;
      b.q(u, u + wF, y0 + 0.06, y1 - 0.06, 0.03, 'liso', p[0]);
      b.q(u + 0.03, u + wF - 0.03, y0 + 0.06, y0 + 0.6, 0.045, 'liso', p[3]);
      // hair, face, beard, glasses, smile
      cuad(b.P(mid - 0.44, p[4] ? 6.2 : 4.7, 0.05), b.P(mid + 0.44, p[4] ? 6.2 : 4.7, 0.05), b.P(mid + 0.34, 7.15, 0.05), b.P(mid - 0.34, 7.15, 0.05), 'liso', p[1]);
      b.q(mid - 0.36, mid + 0.36, 5.3, 6.65, 0.06, 'liso', p[2]);
      cuad(b.P(mid - 0.22, 4.8, 0.06), b.P(mid + 0.22, 4.8, 0.06), b.P(mid + 0.36, 5.3, 0.06), b.P(mid - 0.36, 5.3, 0.06), 'liso', p[4] ? p[1] : p[2]);
      if (p[4]) b.q(mid - 0.36, mid + 0.36, 5.3, 5.55, 0.07, 'liso', p[1]);
      b.q(mid - 0.34, mid - 0.05, 6.0, 6.22, 0.075, 'liso', 0x3a2f2e);
      b.q(mid + 0.05, mid + 0.34, 6.0, 6.22, 0.075, 'liso', 0x3a2f2e);
      b.q(mid - 0.17, mid + 0.17, 5.38, 5.5, 0.085, 'liso', 0xf4efea);
    });
  }

  // ---------- RIGHT STREET: glazed slot, garage and white fin ----------
  caja(26.6, 28.6, 0, 15.5, 26.3, 27.1, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const y = 3.7 + i * 3;
    ventana('der', 22.75, 26.2, y, y + 1.95, 26.6, { vidrio: GL, marco: FR, nx: 3 });
    pano('der', 22.75, 26.2, y + 1.98, Math.min(y + 2.97, 15.6), 26.63, 'liso', SP);
  }
  pano('der', 23, 26.2, 0, 2.9, 26.63, 'metal', 0x2b2b2b);
  for (let i = 0; i < 5; i++) {
    const z = 23.05 + i * 0.6;
    cuad([26.67, 0.1, z], [26.67, 0.1, z + 0.28], [26.67, 1.3, z + 0.66], [26.67, 1.3, z + 0.38], 'liso', 0xd9b02c);
  }
  pano('der', 22.9, 26.2, 2.95, 3.55, 26.64, 'liso', 0x3a3d40);

  // ---------- BACK AND LEFT PARTY WALLS ----------
  for (let j = 0; j < 4; j++) {
    const y = 4 + j * 2.75;
    for (let i = 0; i < 6; i++) ventana('fondo', 2 + i * 4, 4.4 + i * 4, y, y + 1.4, 27.1 - 0.06, { vidrio: 0x4a5a68, marco: 0x3a3c40, nx: 2, saliente: 0.05 });
  }
  caja(11.5, 13.3, 0, 2.4, 27, 27.1, 'metal', 0x55585c);
  techo(0.2, 4.5, 12.2, 26.9, 14.93, 'concreto', 0x8a8985);
  techo(4.8, 23.3, 6.2, 26.9, 16.43, 'concreto', 0x8a8985);
}
