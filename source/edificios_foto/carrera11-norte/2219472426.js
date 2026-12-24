export const medidas = { ancho: 19.7, fondo: 43.5, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e9eb, W2 = 0xd9dbdd, SOF = 0xc9cac9, FR = 0xd3d8d8;
  const GL = 0x86a9a9, GL2 = 0x6d9294, GD = 0x3f5254, DK = 0x34383a, ROOF = 0xb4b4b0;
  const XL = 0.42, XR = 19.45, ZF = 0.5, ZB = 38.1;
  const YS = 3.3, YP = 13.0, Y5 = 14.5, YB = 15.2, YR = 16.8;
  const pisos = [3.7, 6.5, 9.3];

  // box measured outwards (d0..d1) from a wall plane p
  const out = (c, a0, a1, y0, y1, p, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p + d0, p + d1, m, col);
    else if (c === 'izq') caja(p - d1, p - d0, y0, y1, a0, a1, m, col);
    else caja(p + d0, p + d1, y0, y1, a0, a1, m, col);
  };
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // typical window: large upper pane with narrow side lights, low fixed pane
  const vent = (c, a0, a1, y0, y1, p) => {
    const ym = y0 + 0.65;
    ventana(c, a0, a1, y0, ym, p, {vidrio: GL2, marco: FR, grosor: 0.06});
    ventana(c, a0, a1, ym, y1, p, {vidrio: GL, marco: FR, grosor: 0.06});
    out(c, a0 + 0.27, a0 + 0.33, ym, y1, p, 0, 0.06, 'metal', FR);
    out(c, a1 - 0.33, a1 - 0.27, ym, y1, p, 0, 0.06, 'metal', FR);
  };

  // ground floor glazing behind horizontal white louvres
  const louv = (c, a0, a1, y0, y1, p) => {
    out(c, a0, a1, y0, y1, p, 0, 0.03, 'vidrio', GD);
    const n = Math.max(1, Math.round((a1 - a0) / 1.5));
    for (let i = 0; i <= n; i++) {
      const a = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
      out(c, a - 0.04, a + 0.04, y0, y1, p, 0, 0.18, 'liso', W);
    }
    const m = Math.round((y1 - y0) / 0.26);
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0 - 0.05) * j / m;
      out(c, a0, a1, y, y + 0.05, p, 0.1, 0.2, 'liso', W);
    }
  };

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  const gx0 = 1.9, gx1 = 18.0, gz0 = 1.9;
  caja(gx0, gx1, 0, YS, gz0, 12, 'liso', W);
  caja(gx0, 16.5, 0, YS, 12, 18, 'liso', W);
  caja(gx0, gx1, 0, YS, 18, ZB, 'liso', W);
  louv('frente', gx0, gx1, 0.7, 3.2, gz0);
  louv('izq', gz0, 13, 0.7, 3.2, gx0);
  louv('izq', 14.5, 24, 0.7, 3.2, gx0);
  louv('izq', 25.5, 36.5, 1.5, 3.2, gx0);
  louv('der', gz0, 4.7, 0.7, 3.2, gx1);
  caja(gx1, gx1 + 0.12, 0, YS, 4.7, 8, 'liso', W);
  aviso('der', 5.1, 7.6, 1.6, 2.4, gx1 + 0.14, 'BASEL II', {fondo: 0xe8e9eb, tinta: 0x8d9092});
  louv('der', 8, 11.7, 0.7, 3.2, gx1);
  louv('der', 20.6, 36.5, 1.6, 3.1, gx1);
  // entrance on the right side
  caja(16.5, gx1, 0, 0.7, 12, 18, 'concreto', 0xb9b7b2);
  ventana('der', 12.2, 14.8, 0.7, 3.1, 16.5, {vidrio: 0x2f3b3d, marco: DK, nx: 3});
  ventana('der', 16.4, 17.9, 0.7, 3.1, 16.5, {vidrio: 0x2f3b3d, marco: DK, nx: 2});
  caja(16.5, 17.9, 0.7, YS, 14.8, 16.4, 'liso', 0x474149);
  for (let i = 0; i < 4; i++)
    caja(gx1, gx1 + 0.38 * (4 - i), i * 0.175, (i + 1) * 0.175 - 0.01, 14, 18, 'concreto', 0xc2c0bb);
  baranda('der', 12, 14, 0.7, 17.95, {alto: 0.95, color: 0xb9bdbe, cada: 0.3});

  // ---------- MAIN BODY, FLOORS 2-4 ----------
  const bx0 = 8.2, bx1 = 11.5, bz = 2.2;
  sof(XL, XR, ZF, ZB, YS, SOF);
  caja(XL, XR, YS, YP, bz, ZB, 'liso', W);
  caja(XL, bx0, YS, YP, ZF, bz, 'liso', W);
  caja(bx1, XR, YS, YP, ZF, bz, 'liso', W);

  // central balconies
  caja(bx0, bx1, YS, 3.7, ZF, bz, 'liso', W);
  caja(bx0, bx1, 5.95, 6.5, ZF, bz, 'liso', W);
  caja(bx0, bx1, 8.75, 9.3, ZF, bz, 'liso', W);
  caja(bx0, bx1, 11.6, YP, ZF, bz, 'liso', W);
  [5.95, 8.75, 11.6].forEach(y => sof(bx0, bx1, ZF, bz, y, SOF));
  pisos.forEach((f, i) => {
    const top = [5.95, 8.75, 11.6][i];
    caja(9.78, 9.92, f, top, 0.75, bz, 'liso', W2);
    ventana('frente', 8.4, 9.65, f + 0.03, top - 0.15, bz, {vidrio: GD, marco: FR, nx: 2});
    ventana('frente', 10.05, 11.3, f + 0.03, top - 0.15, bz, {vidrio: GD, marco: FR, nx: 2});
    for (let k = 0; k < 4; k++)
      caja(bx0, bx1, f + 0.22 + k * 0.22, f + 0.26 + k * 0.22, 0.54, 0.59, 'metal', 0xdfe2e3);
    for (let k = 0; k <= 3; k++) {
      const x = bx0 + 0.05 + (bx1 - bx0 - 0.1) * k / 3;
      caja(x - 0.025, x + 0.025, f, f + 0.92, 0.55, 0.6, 'metal', 0xdfe2e3);
    }
  });

  // front windows, both sides of the axis
  pisos.forEach(f => {
    vent('frente', 1.95, 3.7, f + 0.2, f + 2.3, ZF);
    vent('frente', 16.0, 17.75, f + 0.2, f + 2.3, ZF);
  });

  // curved bays
  const bow = (x0, x1) => {
    const N = 6, P = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      P.push([x0 + (x1 - x0) * u, 0.44 - 0.34 * Math.sin(Math.PI * u)]);
    }
    const q = (a, b, y0, y1, o, m, c) =>
      cuad([a[0], y0, a[1] - o], [b[0], y0, b[1] - o], [b[0], y1, b[1] - o], [a[0], y1, a[1] - o], m, c);
    for (let i = 0; i < N; i++) {
      const a = P[i], b = P[i + 1];
      q(a, b, YS, 12.2, 0, 'liso', W);
      [YS, 12.2].forEach(y =>
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 0.52], [a[0], y, 0.52], 'liso', y > 5 ? W : SOF));
      pisos.forEach(f => {
        const y0 = f + 0.2, ym = f + 0.85, y1 = f + 2.3;
        q(a, b, y0, ym, 0.025, 'vidrio', GL2);
        q(a, b, ym, y1, 0.025, 'vidrio', GL);
        [y0, ym - 0.03, y1 - 0.06].forEach(y => q(a, b, y, y + 0.06, 0.05, 'metal', FR));
      });
    }
    [0, 1, 3, 5, 6].forEach(i => pisos.forEach(f =>
      caja(P[i][0] - 0.03, P[i][0] + 0.03, f + 0.2, f + 2.3, P[i][1] - 0.07, P[i][1] + 0.05, 'metal', FR)));
  };
  bow(4.2, 7.35);
  bow(12.35, 15.5);

  // dark slots wrapping the front corners
  pisos.forEach(f => {
    const y = f + 2.2;
    [[XL, XL + 1.1], [XR - 1.1, XR]].forEach(r => {
      caja(r[0], r[1], y, y + 0.16, ZF - 0.03, ZF, 'liso', DK);
      caja(r[0], r[1], y + 0.16, y + 0.22, ZF - 0.08, ZF, 'liso', W2);
    });
    [['izq', XL], ['der', XR]].forEach(s => {
      out(s[0], ZF, ZF + 1.2, y, y + 0.16, s[1], 0, 0.03, 'liso', DK);
      out(s[0], ZF, ZF + 1.2, y + 0.16, y + 0.22, s[1], 0, 0.08, 'liso', W2);
    });
  });

  // ---------- LONG SIDE FACADES ----------
  const filas = [3.9, 5.6, 6.7, 8.4, 9.5, 11.3];
  const muro = (c, a0, a1, n, p) => {
    for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) {
      const w = (a1 - a0) / n, s = a0 + i * w, e = s + w, vis = j % 2 === 0;
      ventana(c, s, e, filas[j], filas[j + 1], p, {vidrio: vis ? GL : GL2, marco: FR, grosor: 0.05});
      if (vis) {
        const m = i === n - 1 ? e - 0.38 : s + 0.32;
        out(c, m, m + 0.06, filas[j], filas[j + 1], p, 0, 0.06, 'metal', FR);
      }
    }
  };
  [['izq', XL], ['der', XR]].forEach(s => {
    const c = s[0], p = s[1], pp = c === 'der' ? p + 0.13 : p - 0.13;
    muro(c, 3.5, 12.7, 3, p);
    out(c, 13.2, 28.0, YS, 12.2, p, 0, 0.13, 'liso', W);
    pisos.forEach(f => {
      vent(c, 13.7, 16.3, f + 0.2, f + 2.2, pp);
      vent(c, 16.8, 19.4, f + 0.2, f + 2.2, pp);
      vent(c, 19.9, 22.5, f + 0.2, f + 2.2, pp);
    });
    muro(c, 23.1, 27.6, 2, pp);
    muro(c, 28.4, 36.2, 3, p);
  });

  // ---------- FLOOR 5: glazed strip with open corner terraces ----------
  const tx0 = 2.4, tx1 = 17.45, tz = 2.7;
  caja(tx0, tx1, YP, Y5, 0.65, tz, 'liso', W);
  caja(0.55, 19.32, YP, Y5, tz, ZB - 0.1, 'liso', W);
  ventana('frente', 2.5, 4.9, 13.05, 14.45, 0.65, {vidrio: GL, marco: FR, nx: 1});
  ventana('frente', 5.0, 7.35, 13.05, 14.45, 0.65, {vidrio: GL, marco: FR, nx: 2});
  ventana('frente', 8.3, 11.4, 13.05, 14.45, 0.65, {vidrio: GL, marco: FR, nx: 3});
  ventana('frente', 12.35, 14.7, 13.05, 14.45, 0.65, {vidrio: GL, marco: FR, nx: 2});
  ventana('frente', 14.8, 17.35, 13.05, 14.45, 0.65, {vidrio: GL, marco: FR, nx: 1});
  ventana('frente', 0.75, 2.2, 13.05, 14.4, tz, {vidrio: GL2, marco: FR});
  ventana('frente', 17.65, 19.1, 13.05, 14.4, tz, {vidrio: GL2, marco: FR});
  [['izq', 0.55], ['der', 19.32]].forEach(s => {
    for (let i = 0; i < 11; i++) {
      const a = 2.85 + i * 3.17;
      ventana(s[0], a, a + 2.65, 13.05, 14.45, s[1], {vidrio: GL, marco: FR, grosor: 0.06});
      ventana(s[0], a + 2.7, a + 3.12, 13.05, 14.45, s[1], {vidrio: GL2, marco: FR, grosor: 0.06});
    }
  });
  baranda('izq', 1.5, tz, YP, 0.5, {alto: 1.48, color: 0xc4c6c5, cada: 0.14});

  // projecting slab band above floor 5
  sof(0.34, 19.55, 0.42, ZB, Y5, SOF);
  caja(0.34, 19.55, Y5, YB, 0.42, ZB, 'liso', W);

  // ---------- PENTHOUSE with inclined walls ----------
  const lo = {x0: 0.7, x1: 19.2, z0: 0.8, z1: 37.8}, d = 0.9, H = YR - YB;
  const sl = (c, a0, a1, t0, t1, o, m, col, b0, b1) => {
    const y0 = YB + H * t0, y1 = YB + H * t1;
    const e0 = b0 === undefined ? a0 : b0, e1 = b1 === undefined ? a1 : b1;
    const g = (a, t, y) => c === 'frente' ? [a, y, lo.z0 + d * t - o]
      : c === 'fondo' ? [a, y, lo.z1 - d * t + o]
      : c === 'izq' ? [lo.x0 + d * t - o, y, a] : [lo.x1 - d * t + o, y, a];
    cuad(g(a0, t0, y0), g(a1, t0, y0), g(e1, t1, y1), g(e0, t1, y1), m, col);
  };
  sl('frente', lo.x0, lo.x1, 0, 1, 0, 'liso', W, lo.x0 + d, lo.x1 - d);
  sl('fondo', lo.x0, lo.x1, 0, 1, 0, 'liso', W, lo.x0 + d, lo.x1 - d);
  sl('izq', lo.z0, lo.z1, 0, 1, 0, 'liso', W, lo.z0 + d, lo.z1 - d);
  sl('der', lo.z0, lo.z1, 0, 1, 0, 'liso', W, lo.z0 + d, lo.z1 - d);
  const tira = (c, a0, a1, n) => {
    sl(c, a0, a1, 0.12, 0.8, 0.03, 'vidrio', GL2);
    sl(c, a0, a1, 0.1, 0.15, 0.06, 'metal', FR);
    sl(c, a0, a1, 0.77, 0.82, 0.06, 'metal', FR);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.07) * i / n;
      sl(c, a, a + 0.07, 0.1, 0.82, 0.06, 'metal', FR);
      if (i > 0 && i < n) sl(c, a + 0.3, a + 0.36, 0.1, 0.82, 0.06, 'metal', FR);
    }
  };
  tira('frente', 2.95, 7.3, 3);
  tira('frente', 8.4, 11.3, 2);
  tira('frente', 12.4, 16.75, 3);
  tira('fondo', 2.5, 9.4, 4);
  tira('fondo', 10.3, 17.2, 4);
  ['izq', 'der'].forEach(c => {
    tira(c, 2.6, 14.8, 5);
    tira(c, 16.3, 24.1, 4);
    tira(c, 25.6, 33.3, 4);
    tira(c, 34.8, 36.4, 1);
  });

  // roof: white eave lip and flat deck
  caja(1.5, 18.4, YR - 0.06, YR + 0.12, 1.6, 37.0, 'liso', W);
  techo(1.75, 18.15, 1.85, 36.75, YR + 0.14, 'concreto', ROOF);
  caja(8.0, 11.7, YR, 17.7, 15.5, 20.5, 'liso', W2);
  techo(8.1, 11.6, 15.6, 20.4, 17.72, 'concreto', ROOF);
  caja(14.0, 14.05, YR, 18.15, 31.0, 31.05, 'metal', 0x9a9d9e);

  // ---------- CHIMNEYS AND FINS ----------
  const chim = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1 - 0.22, z0, z1, 'liso', W);
    caja(x0 + 0.05, x1 - 0.05, y1 - 0.22, y1 - 0.08, z0 + 0.05, z1 - 0.05, 'liso', DK);
    caja(x0, x1, y1 - 0.08, y1, z0, z1, 'liso', W2);
  };
  // two full-height fins flanking the balconies
  [[7.45, 8.2], [11.5, 12.25]].forEach(r => {
    sof(r[0], r[1], 0.28, 0.52, YS, SOF);
    chim(r[0], r[1], 0.28, 2.7, YS, 18.0);
  });
  chim(2.05, 2.75, 0.6, 1.9, YB, 17.6);
  chim(16.95, 17.65, 0.6, 1.9, YB, 17.6);
  [15.0, 24.35, 33.55].forEach(z => {
    chim(0.5, 2.0, z, z + 1.0, YB, 17.9);
    chim(17.9, 19.4, z, z + 1.0, YB, 17.9);
  });

  // ---------- REAR VOLUME ----------
  const rx0 = 1.6, rx1 = 18.1, rz = 42.85;
  caja(rx0, rx1, 0, Y5, ZB, rz, 'liso', W);
  techo(rx0 + 0.1, rx1 - 0.1, ZB, rz - 0.1, Y5 + 0.02, 'concreto', ROOF);
  baranda('fondo', rx0 + 0.1, rx1 - 0.1, Y5, rz - 0.1, {alto: 0.9, color: 0xdfe2e3, cada: 0.4});
  pisos.forEach(f => {
    [[2.3, 4.3], [5.0, 8.4], [11.3, 14.7], [15.4, 17.4]].forEach(r =>
      vent('fondo', r[0], r[1], f + 0.2, f + 2.3, rz));
    ventana('fondo', 9.1, 10.6, f + 0.5, f + 2.2, rz, {vidrio: GL2, marco: FR, ny: 2});
    vent('izq', 39.3, 41.6, f + 0.2, f + 2.2, rx0);
    vent('der', 39.3, 41.6, f + 0.2, f + 2.2, rx1);
  });
  rejilla(2.2, 17.5, 12.75, 14.2, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, rz, {vidrio: GL, marco: FR, nx: 2}), {margenX: 0.1, margenY: 0});
  louv('fondo', 2.3, 8.6, 0.9, 2.9, rz - 0.05);
  louv('fondo', 11.1, 17.4, 0.9, 2.9, rz - 0.05);
  ventana('fondo', 9.2, 10.5, 0.05, 2.5, rz, {vidrio: GD, marco: DK, nx: 2});
}
