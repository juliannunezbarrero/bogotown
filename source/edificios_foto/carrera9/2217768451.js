export const medidas = { ancho: 32.9, fondo: 31.0, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5805c, BR2 = 0xa8734f, SILL = 0xcaa588, GRIS = 0x8b8d88, MARCO = 0xc9cbc9;
  const OSC = 0x1f1e1d, LAMA = 0xc4c3bb, ALERO = 0x6b665c, SOF = 0xb8b4aa;
  const VID = [0x8fa0ad, 0x6f8090, 0xa9b2b6, 0x5d6f80];
  const PB = 3.3, H = 2.6, TOP = PB + 7 * H, BAJO = PB + 3 * H;
  const XL = 0.5, XT = 29.03, XR = 32.5, ZB = 30.7;
  const Y = i => PB + H * i;

  // The main facade is oblique: s runs along it, d goes inward
  const F = (s, d) => [0.5 + 0.9087 * s - 0.36 * d, 0.783 + 0.3508 * s + 0.9329 * d];
  const zf = (x, d) => 0.386 * x + 0.59 + d / 0.9329;
  const pt = (P, s, d, y) => { const q = P(s, d); return [q[0], y, q[1]]; };
  const Q = (P, a, b, y0, y1, d, m, c) => {
    if (b - a < 0.005 || y1 - y0 < 0.005) return;
    cuad(pt(P, a, d, y0), pt(P, b, d, y0), pt(P, b, d, y1), pt(P, a, d, y1), m, c);
  };
  const plano = (P, a, b, d0, d1, y, m, c) =>
    cuad(pt(P, a, d0, y), pt(P, b, d0, y), pt(P, b, d1, y), pt(P, a, d1, y), m, c);
  const lado = (P, s, d0, d1, y0, y1, m, c) =>
    cuad(pt(P, s, d0, y0), pt(P, s, d1, y0), pt(P, s, d1, y1), pt(P, s, d0, y1), m, c);

  const jambas = (P, a, b, y0, y1, d, r, m, c, cs) => {
    lado(P, a, d, d + r, y0, y1, m, c);
    lado(P, b, d, d + r, y0, y1, m, c);
    plano(P, a, b, d, d + r, y0, m, cs);
    plano(P, a, b, d, d + r, y1, m, c);
  };
  const vidriera = (P, a, b, y0, y1, d, col, parte) => {
    const g = 0.055, e = d - 0.03;
    Q(P, a, b, y0, y1, d, 'vidrio', col);
    Q(P, a, a + g, y0, y1, e, 'metal', MARCO);
    Q(P, b - g, b, y0, y1, e, 'metal', MARCO);
    Q(P, a, b, y0, y0 + g, e, 'metal', MARCO);
    Q(P, a, b, y1 - g, y1, e, 'metal', MARCO);
    if (parte) {
      const m = a + (b - a) * parte;
      Q(P, m - g / 2, m + g / 2, y0, y1, e, 'metal', MARCO);
    }
  };
  const reja = (P, a, b, y, h, d, n) => {
    Q(P, a, b, y + h - 0.045, y + h, d, 'metal', MARCO);
    plano(P, a, b, d, d + 0.05, y + h, 'metal', MARCO);
    Q(P, a, b, y + 0.04, y + 0.075, d, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a - 0.025) * i / n;
      Q(P, s, s + 0.025, y, y + h, d, 'metal', MARCO);
    }
    for (const s of [a, b]) {
      lado(P, s, d, 0.02, y + h - 0.045, y + h, 'metal', MARCO);
      lado(P, s, d, 0.02, y + 0.04, y + 0.075, 'metal', MARCO);
    }
  };

  // Hidden solid cores
  caja(1.6, 28.4, 0, TOP - 0.05, 13.6, 30.3, 'ladrillo', BR);
  caja(29.4, 32.1, 0, BAJO - 0.05, 15.6, 30.3, 'ladrillo', BR);

  // ---------- Main facade, upper floors ----------
  const v = (a, b, parte) => ({ a, b, t: 'v', parte });
  const g = (a, b) => ({ a, b, t: 'b' });
  const tramo = (s0, s1, i, ops) => {
    const y = Y(i);
    let c = s0, k = 0;
    for (const o of ops) {
      const col = VID[(i * 3 + k * 5 + ((i * k) % 3)) % 4];
      Q(F, c, o.a, y, y + H, 0, 'ladrillo', BR);
      if (o.t === 'b') {
        Q(F, o.a, o.b, y, y + 0.65, 0.01, 'concreto', GRIS);
        jambas(F, o.a, o.b, y + 0.65, y + H, 0.01, 0.09, 'concreto', GRIS, GRIS);
        vidriera(F, o.a, o.b, y + 0.65, y + H, 0.1, col, 0.5);
        reja(F, o.a - 0.08, o.b + 0.08, y + 0.7, 0.88, -0.14, 13);
      } else {
        Q(F, o.a, o.b, y, y + 1.2, 0, 'ladrillo', BR);
        Q(F, o.a, o.b, y + 2.5, y + H, 0, 'ladrillo', BR);
        jambas(F, o.a, o.b, y + 1.2, y + 2.5, 0, 0.2, 'ladrillo', BR2, SILL);
        Q(F, o.a, o.b, y + 1.02, y + 1.2, -0.015, 'ladrillo', SILL);
        vidriera(F, o.a, o.b, y + 1.2, y + 2.5, 0.2, col, o.parte);
      }
      c = o.b; k++;
    }
    Q(F, c, s1, y, y + H, 0, 'ladrillo', BR);
  };
  const A = v(1.3, 2.75, 0.25), B = v(4.2, 5.6, 0.22), C = g(6.5, 9.0), D = g(9.8, 12.2);
  const E = v(13.2, 14.5, 0.25), G0 = v(15.95, 17.2, 0.3), G = g(18.7, 21.1), HH = g(21.8, 24.2);
  const I = v(25.6, 27.0, 0.18), I1 = v(24.8, 25.5, 0.4), I2 = v(26.9, 27.6, 0.4);
  const K = g(28.4, 30.9), L = v(32.6, 34.15, 0.2);
  for (let i = 0; i < 7; i++) {
    if (i < 3) {
      tramo(0, 9.8, i, [A, B, C]);
      tramo(12.8, 35.2, i, [E, G0, G, HH, I, K, L]);
      // recessed balcony with slanted brick cheek
      const y = Y(i);
      lado(F, 9.8, 0, 1, y, y + H, 'ladrillo', BR2);
      cuad(pt(F, 12.0, 1, y), pt(F, 12.8, 0, y), pt(F, 12.8, 0, y + H), pt(F, 12.0, 1, y + H), 'ladrillo', BR);
      vidriera(F, 9.8, 12.0, y + 0.5, y + H, 1.0, VID[(i + 2) % 4], 0.5);
      Q(F, 9.8, 12.3, y, y + 0.5, 0, 'concreto', GRIS);
      cuad(pt(F, 12.3, 0, y), pt(F, 12.0, 1, y), pt(F, 12.0, 1, y + 0.5), pt(F, 12.3, 0, y + 0.5), 'concreto', GRIS);
      for (const yy of [y, y + 0.5])
        cuad(pt(F, 9.8, 0, yy), pt(F, 12.3, 0, yy), pt(F, 12.0, 1, yy), pt(F, 9.8, 1, yy), 'concreto', GRIS);
      reja(F, 9.8, 12.35, y + 0.5, 0.92, -0.05, 14);
    } else {
      tramo(0, 31.4, i, [A, B, C, D, E, G0, G, HH, I1, I2, K]);
    }
  }
  // soffit above the recessed balconies
  cuad(pt(F, 9.8, 0, BAJO), pt(F, 12.8, 0, BAJO), pt(F, 12.0, 1, BAJO), pt(F, 9.8, 1, BAJO), 'liso', SOF);

  // ---------- Recessed ground floor ----------
  const R = 0.9;
  cuad(pt(F, 0, 0, PB), pt(F, 35.2, 0, PB), pt(F, 35.57, R, PB), pt(F, 0.36, R, PB), 'liso', SOF);
  const lamas = (a, b, y0, y1, d) => {
    Q(F, a, b, y0, y1, d, 'liso', OSC);
    const n = Math.round((b - a) / 0.19);
    for (let i = 0; i < n; i++) {
      const s = a + (b - a) * (i + 0.2) / n;
      Q(F, s, s + 0.115, y0, y1, d - 0.05, 'metal', LAMA);
    }
    Q(F, a, b, y0, y0 + 0.07, d - 0.06, 'metal', LAMA);
    Q(F, a, b, y1 - 0.07, y1, d - 0.06, 'metal', LAMA);
  };
  const bajos = [
    { a: 0.9, b: 5.0, y0: 0.9, y1: 3.1, t: 'l', r: 0.15 },
    { a: 10.1, b: 12.3, y0: 1.2, y1: 2.95, t: 'v', r: 0.15 },
    { a: 12.7, b: 14.3, y0: 0.2, y1: 2.9, t: 'p', r: 0.8 },
    { a: 17.0, b: 18.5, y0: 1.2, y1: 3.0, t: 'v', r: 0.15 },
    { a: 20.3, b: 21.9, y0: 1.2, y1: 3.0, t: 'v', r: 0.15 },
    { a: 25.2, b: 28.4, y0: 0.02, y1: 3.2, t: 'g', r: 0.35 },
    { a: 30.7, b: 35.0, y0: 0.02, y1: 3.2, t: 'g', r: 0.15 }
  ];
  let c0 = 0.36;
  for (const o of bajos) {
    Q(F, c0, o.a, 0, PB, R, 'ladrillo', BR);
    Q(F, o.a, o.b, 0, o.y0, R, 'ladrillo', BR);
    Q(F, o.a, o.b, o.y1, PB, R, 'ladrillo', BR);
    jambas(F, o.a, o.b, o.y0, o.y1, R, o.r, 'ladrillo', BR2, BR2);
    const d = R + o.r;
    if (o.t === 'v') vidriera(F, o.a, o.b, o.y0, o.y1, d, 0x6f7d84, 0.75);
    if (o.t === 'p') vidriera(F, o.a, o.b, o.y0, o.y1, d, 0x3c4448, 0.5);
    if (o.t === 'l') lamas(o.a, o.b, o.y0, o.y1, d);
    if (o.t === 'g') {
      lamas(o.a, o.b, o.y0, o.y1, d);
      Q(F, o.a, o.b, 1.95, 2.03, d - 0.07, 'metal', LAMA);
      const m = o.a + (o.b - o.a) * 0.78;
      Q(F, m - 0.05, m + 0.05, o.y0, 1.95, d - 0.07, 'metal', LAMA);
      const r = o.a + (o.b - o.a) * (o.b > 30 ? 0.58 : 0.35);
      Q(F, r, r + 0.5, 1.1, 1.6, d - 0.08, 'liso', 0xb23a3c);
      for (let j = 0; j < 4; j++)
        Q(F, r + 0.06, r + 0.44, 1.19 + j * 0.1, 1.215 + j * 0.1, d - 0.09, 'liso', 0xe6d5d0);
    }
    c0 = o.b;
  }
  Q(F, c0, 35.57, 0, PB, R, 'ladrillo', BR);
  // entrance step
  Q(F, 12.7, 14.3, 0, 0.2, R - 0.35, 'concreto', 0x8f8a80);
  plano(F, 12.7, 14.3, R - 0.35, R, 0.2, 'concreto', 0x8f8a80);
  lado(F, 12.7, R - 0.35, R, 0, 0.2, 'concreto', 0x8f8a80);
  lado(F, 14.3, R - 0.35, R, 0, 0.2, 'concreto', 0x8f8a80);
  // brick planter in front of the ground floor windows
  Q(F, 14.8, 24.6, 0, 1.0, 0.1, 'ladrillo', BR);
  lado(F, 14.8, 0.1, R, 0, 1.0, 'ladrillo', BR2);
  lado(F, 24.6, 0.1, R, 0, 1.0, 'ladrillo', BR2);
  plano(F, 14.8, 24.6, 0.1, 0.32, 1.0, 'ladrillo', SILL);
  plano(F, 14.8, 24.6, 0.32, R, 0.96, 'liso', 0x4f5a36);

  // Lettering, built from strokes on the oblique wall
  const LET = {
    A: '0028 2840 1333', V: '0820 2048', N: '0008 0840 4048', T: '0848 2028',
    E: '0008 0040 0434 0848', D: '0008 0828 2846 4642 4220 2000', I: '2028',
    F: '0008 0848 0434', C: '4808 0800 0040', O: '0008 0848 4840 4000',
    '9': '4048 4808 0804 0444', '1': '2028', '4': '0804 0444 4840', '7': '0848 4810',
    '6': '4808 0800 0040 4044 4404', '-': '1434'
  };
  const escribe = (txt, s, y, h, w, paso, e) => {
    for (let i = 0; i < txt.length; i++) {
      const def = LET[txt[i]];
      if (!def) continue;
      for (const t of def.split(' ')) {
        const ax = s + i * paso + Number(t[0]) / 4 * w, ay = y + Number(t[1]) / 8 * h;
        const bx = s + i * paso + Number(t[2]) / 4 * w, by = y + Number(t[3]) / 8 * h;
        const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const nx = -(by - ay) / l * e / 2, ny = (bx - ax) / l * e / 2;
        const d = R - 0.025;
        cuad(pt(F, ax + nx, d, ay + ny), pt(F, bx + nx, d, by + ny),
             pt(F, bx - nx, d, by - ny), pt(F, ax - nx, d, ay - ny), 'liso', 0x1c1a19);
      }
    }
  };
  escribe('EDIFICIO', 7.95, 2.5, 0.2, 0.1, 0.145, 0.03);
  escribe('AVANTE', 7.95, 2.05, 0.32, 0.2, 0.275, 0.045);
  escribe('AV 9 N 147-46', 7.95, 1.75, 0.16, 0.085, 0.125, 0.025);

  // ---------- Left side ----------
  const X1 = 0.8, X2 = 1.2, Z1 = 2.2, Z2 = 15.5;
  pano('izq', zf(XL, 0), Z1, PB, TOP, XL, 'ladrillo', BR);
  pano('izq', zf(XL, R), Z1, 0, PB, XL, 'ladrillo', BR);
  pano('fondo', XL, X1, 0, TOP, Z1, 'ladrillo', BR2);
  pano('izq', Z1, Z2, 0, TOP, X1, 'ladrillo', BR);
  pano('fondo', X1, X2, 0, TOP, Z2, 'ladrillo', BR2);
  pano('izq', Z2, ZB, 0, TOP, X2, 'ladrillo', BR);
  caja(X1 - 0.1, X1 + 0.02, 0, TOP, 10.7, 10.82, 'metal', 0x77706a);
  const PI = (s, d) => [X2 + d, s];
  for (let i = 0; i < 7; i++) {
    const y = Y(i), c = VID[(i * 3 + 1) % 4], c2 = VID[(i + 2) % 4];
    ventana('izq', 7.0, 8.0, y + 1.75, y + 2.3, X1, { vidrio: 0x5d6f80, marco: MARCO });
    ventana('izq', 8.8, 9.8, y + 1.75, y + 2.3, X1, { vidrio: 0x5d6f80, marco: MARCO });
    ventana('izq', 11.5, 12.6, y + 1.0, y + 2.4, X1, { vidrio: c, marco: MARCO, nx: 2 });
    ventana('izq', 13.5, 14.9, y + 1.0, y + 2.4, X1, { vidrio: c2, marco: MARCO, nx: 2 });
    ventana('izq', 16.9, 18.3, y + 1.0, y + 2.4, X2, { vidrio: c, marco: MARCO, nx: 2 });
    ventana('izq', 23.9, 24.7, y + 1.0, y + 2.4, X2, { vidrio: c2, marco: MARCO });
    for (const b of [[19.9, 22.6], [26.2, 29.4]]) {
      ventana('izq', b[0] + 0.15, b[1] - 0.15, y + 0.3, y + 2.4, X2, { vidrio: c, marco: MARCO, nx: 2 });
      caja(0.22, X2, y, y + 0.3, b[0], b[1], 'concreto', GRIS);
      reja(PI, b[0], b[1], y + 0.3, 0.92, -0.93, 11);
    }
  }

  // ---------- Back ----------
  pano('fondo', X2, XT, 0, TOP, ZB, 'ladrillo', BR);
  pano('fondo', XT, XR, 0, BAJO + 0.5, ZB, 'ladrillo', BR);
  const vb = [[2.8, 4.3], [6.4, 8.8], [11.0, 12.4], [14.6, 15.4], [17.6, 19.0], [21.2, 23.6], [25.8, 27.3]];
  for (let i = 0; i < 7; i++)
    for (let k = 0; k < vb.length; k++)
      ventana('fondo', vb[k][0], vb[k][1], Y(i) + (k % 4 === 1 ? 0.65 : 1.1), Y(i) + 2.45, ZB,
        { vidrio: VID[(i + k) % 4], marco: MARCO, nx: k === 3 ? 1 : 2 });

  // ---------- Right side ----------
  pano('der', zf(XT, 0), ZB, BAJO, TOP, XT, 'ladrillo', BR);
  for (let i = 3; i < 7; i++) {
    const y = Y(i), c = VID[(i * 3) % 4];
    ventana('der', 14.6, 16.2, y + 1.0, y + 2.4, XT, { vidrio: c, marco: MARCO, nx: 2 });
    ventana('der', 17.9, 18.5, y + 1.7, y + 2.2, XT, { vidrio: 0x5d6f80, marco: MARCO });
    ventana('der', 21.0, 22.5, y + 1.0, y + 2.4, XT, { vidrio: c, marco: MARCO, nx: 2 });
    ventana('der', 25.5, 27.0, y + 1.0, y + 2.4, XT, { vidrio: c, marco: MARCO, nx: 2 });
  }
  pano('der', zf(XR, 0), ZB, PB, BAJO + 0.5, XR, 'ladrillo', BR);
  pano('der', zf(XR, R), ZB, 0, PB, XR, 'ladrillo', BR);

  // Low four-storey wing: parapet and flat roof
  Q(F, 31.4, 35.2, BAJO, BAJO + 0.5, 0, 'ladrillo', BR);
  plano(F, 31.4, 35.2, 0, 0.2, BAJO + 0.5, 'concreto', 0x9a958b);
  techo(XR - 0.2, XR, zf(XR, 0), ZB, BAJO + 0.5, 'concreto', 0x9a958b);
  techo(XT, XR, ZB - 0.2, ZB, BAJO + 0.5, 'concreto', 0x9a958b);
  cuad([XT, BAJO + 0.05, zf(XT, 0)], [XR, BAJO + 0.05, zf(XR, 0)],
       [XR, BAJO + 0.05, ZB], [XT, BAJO + 0.05, ZB], 'concreto', 0x85817a);

  // ---------- Tower roof with projecting eave ----------
  const T1 = TOP + 0.25;
  const al = [[0.05, zf(0.05, -0.45)], [XT + 0.45, zf(XT + 0.45, -0.45)], [XT + 0.45, 30.95], [0.05, 30.95]];
  const tapa = (y, m, c) => cuad([al[0][0], y, al[0][1]], [al[1][0], y, al[1][1]],
                                 [al[2][0], y, al[2][1]], [al[3][0], y, al[3][1]], m, c);
  tapa(TOP, 'liso', 0x8a8478);
  tapa(T1, 'concreto', 0x85817a);
  for (let k = 0; k < 4; k++) {
    const p = al[k], q = al[(k + 1) % 4];
    cuad([p[0], TOP, p[1]], [q[0], TOP, q[1]], [q[0], T1, q[1]], [p[0], T1, p[1]], 'concreto', ALERO);
  }
  // set-back lift machine room, not visible from the street
  caja(12, 17, TOP + 0.2, 23.65, 19, 24, 'ladrillo', BR);
  caja(11.8, 17.2, 23.65, 23.8, 18.8, 24.2, 'concreto', ALERO);
}
