export const medidas = { ancho: 74.7, fondo: 13.9, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65f46, LAD2 = 0xad6644, CREMA = 0xe0d4b0, LOSA = 0xcdc4b2;
  const OSC = 0x35312e, BLANCO = 0xd9d8d2, VID = 0x8796a0, AZUL = 0x4c6c90, NEGRO = 0x2a3138;
  const TECHO = 0x8b8178;
  const H = 2.75, ZB = 13.8;
  const Y = k => 3 + H * (k - 1);

  // ---------- LEFT BLOCK: ground + 7 storeys + set-back penthouses ----------
  const PL = 4.2;
  caja(1.5, 32.5, 3, Y(8), PL, ZB, 'ladrillo', LAD);
  caja(1.5, 32.5, 0, 3, 4.8, ZB, 'ladrillo', LAD);
  techo(1.5, 32.5, PL, ZB, Y(8) + 0.02, 'concreto', TECHO);
  // ground floor pillars and dark grilled windows
  const pil = [1.5, 4.6, 7.6, 11.2, 14.8, 18.2, 21.9, 24.9, 28.4, 31.9];
  for (let i = 0; i < pil.length; i++) {
    caja(pil[i], pil[i] + 0.6, 0, 3, PL, 4.8, 'ladrillo', LAD);
    if (i < pil.length - 1) {
      const a = pil[i] + 0.75, b = pil[i + 1] - 0.15;
      if (i === 6) {
        ventana('frente', a, b, 0.05, 2.5, 4.8, {vidrio: NEGRO, marco: OSC, nx: 2});
      } else {
        ventana('frente', a, b, 0.8, 2.5, 4.8, {vidrio: NEGRO, marco: OSC, nx: 3});
      }
    }
  }
  // entrance canopy
  caja(22.3, 25.1, 2.65, 2.95, 3.4, 4.8, 'concreto', CREMA);

  // curved bay: pt(u,d) gives [x,z], u along the wall, d outwards
  const mirador = (pt, w, d, k0, k1) => {
    const n = 6, arc = [], vid = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * i / n;
      const c = Math.cos(t), s = Math.pow(Math.sin(t), 0.75);
      arc.push([w / 2 - w / 2 * c, d * s]);
      vid.push([w / 2 - w / 2 * 0.95 * c, d * 0.87 * s]);
    }
    const P = (q, y) => { const r = pt(q[0], q[1]); return [r[0], y, r[1]]; };
    const W = (q, y) => { const r = pt(q[0], 0); return [r[0], y, r[1]]; };
    for (let k = k0; k <= k1 + 1; k++) {
      const b0 = Y(k) - 0.5, b1 = k === k1 + 1 ? Y(k) + 0.1 : Y(k) + 0.4;
      for (let i = 0; i < n; i++) {
        const a = arc[i], b = arc[i + 1];
        cuad(P(a, b0), P(b, b0), P(b, b1), P(a, b1), 'liso', CREMA);
        cuad(W(a, b1), W(b, b1), P(b, b1), P(a, b1), 'liso', CREMA);
        cuad(W(a, b0), W(b, b0), P(b, b0), P(a, b0), 'liso', CREMA);
        if (k <= k1) {
          const g0 = vid[i], g1 = vid[i + 1], t1 = Y(k + 1) - 0.5;
          cuad(P(g0, b1), P(g1, b1), P(g1, t1), P(g0, t1), 'vidrio', VID);
          if (i > 0) {
            const m = pt(g0[0], g0[1]);
            caja(m[0] - 0.035, m[0] + 0.035, b1, t1, m[1] - 0.035, m[1] + 0.035, 'metal', OSC);
          }
        }
      }
    }
  };
  mirador((u, d) => [7.8 + u, PL - d], 3.3, 0.95, 1, 7);
  mirador((u, d) => [18.5 + u, PL - d], 3.6, 0.95, 1, 8);
  mirador((u, d) => [1.5 - d, 5.2 + u], 3.2, 0.9, 1, 7);

  // box bay on the right part of the left block
  caja(25.9, 30.1, 3, Y(8), 3.4, PL, 'ladrillo', LAD);
  for (let k = 1; k <= 7; k++) {
    const y = Y(k);
    ventana('frente', 4.5, 6.5, y + 0.85, y + 2.3, PL, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', 12.0, 14.2, y + 0.85, y + 2.3, PL, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', 15.4, 17.6, y + 0.85, y + 2.3, PL, {vidrio: 0x5d6872, marco: OSC, nx: 2});
    ventana('frente', 23.3, 25.4, y + 0.85, y + 2.3, PL, {vidrio: 0x65717b, marco: OSC, nx: 2});
    ventana('frente', 26.05, 29.95, y + 0.55, y + 2.35, 3.4, {vidrio: k % 3 === 1 ? 0x56616a : VID, marco: OSC, nx: 3});
    ventana('frente', 30.8, 31.5, y + 1.2, y + 2.2, PL, {vidrio: NEGRO, marco: OSC});
    pano('izq', 3.55, 4.1, y + 0.6, y + 2.3, 25.87, 'vidrio', VID);
    pano('der', 3.55, 4.1, y + 0.6, y + 2.3, 30.13, 'vidrio', VID);
    if (k > 1) baranda('frente', 26.0, 30.0, y + 0.5, 3.34, {alto: 0.5, color: OSC, cada: 1});
    // left side: brick balconies near the back
    caja(0.5, 1.5, y - 0.2, y + 0.5, 9.5, 13, 'ladrillo', LAD);
    baranda('izq', 9.5, 13, y + 0.5, 0.56, {alto: 0.5, color: OSC, cada: 0.7});
    ventana('izq', 9.8, 12.7, y + 0.5, y + 2.35, 1.5, {vidrio: 0x5d6872, marco: OSC, nx: 3});
  }
  ventana('izq', 5.4, 8.2, 0.8, 2.3, 1.5 + 0.0, {vidrio: NEGRO, marco: OSC, nx: 3});
  ventana('izq', 9.8, 12.7, 0.8, 2.3, 1.5, {vidrio: NEGRO, marco: OSC, nx: 3});

  // parapets, terraces and penthouses of the left block
  const yl = Y(8);
  caja(1.5, 18.5, yl, yl + 0.75, PL, PL + 0.25, 'ladrillo', LAD);
  caja(1.5, 1.75, yl, yl + 0.75, PL, ZB, 'ladrillo', LAD);
  caja(1.5, 32.5, yl, yl + 0.75, ZB - 0.25, ZB, 'ladrillo', LAD);
  baranda('frente', 1.6, 7, yl + 0.75, PL + 0.12, {alto: 0.75, color: 0xb9c4c8, vidrio: 0xa9bcc4});
  baranda('izq', PL + 0.1, ZB - 0.1, yl + 0.75, 1.62, {alto: 0.75, color: 0xb9c4c8, vidrio: 0xa9bcc4});
  caja(4.4, 7.4, yl, yl + 1.9, 6.5, 12.5, 'ladrillo', LAD);
  caja(7.4, 14.8, yl, yl + 2.6, 5.2, 12.5, 'ladrillo', LAD);
  techo(7.4, 14.8, 5.2, 12.5, yl + 2.62, 'concreto', TECHO);
  caja(8, 10.4, yl + 2.6, yl + 3.5, 6, 9.5, 'ladrillo', LAD);
  ventana('frente', 12, 13.6, yl + 1.1, yl + 2.1, 5.2, {vidrio: NEGRO, marco: OSC, nx: 2});
  caja(14.8, 18.3, yl, yl + 2.2, 5.6, 12.5, 'ladrillo', LAD);
  caja(16.2, 20.5, yl + 2.0, yl + 3.4, 7.5, 12, 'ladrillo', LAD);
  caja(18.3, 22.4, yl, yl + 2.65, PL, 12.5, 'ladrillo', LAD);
  techo(18.3, 22.4, PL, 7.5, yl + 2.67, 'concreto', TECHO);
  // satellite dishes on masts
  for (let i = 0; i < 3; i++) {
    const x = 16.9 + i * 1.2;
    caja(x - 0.04, x + 0.04, yl + 3.4, yl + 4.1, 8, 8.08, 'metal', 0x77777a);
    cuad([x - 0.4, yl + 3.9, 7.95], [x + 0.3, yl + 3.75, 7.95], [x + 0.45, yl + 4.4, 8.2], [x - 0.3, yl + 4.5, 8.2], 'metal', 0xc9c9c6);
  }
  // white-framed glass penthouse
  caja(22.4, 23.0, yl, yl + 3.3, PL + 0.1, 8, 'concreto', CREMA);
  caja(23.0, 31.6, yl, yl + 2.75, 4.7, 11.5, 'liso', 0xbfc3c2);
  ventana('frente', 23.1, 26.0, yl + 0.5, yl + 2.6, 4.7, {vidrio: 0xa3b1b7, marco: BLANCO, nx: 3});
  ventana('frente', 26.1, 29.6, yl + 0.5, yl + 2.6, 4.7, {vidrio: 0xa3b1b7, marco: BLANCO, nx: 3});
  ventana('frente', 29.7, 31.5, yl + 0.5, yl + 2.6, 4.7, {vidrio: 0xa3b1b7, marco: BLANCO, nx: 2});
  ventana('der', 4.9, 8, yl + 0.5, yl + 2.6, 31.6, {vidrio: 0xa3b1b7, marco: BLANCO, nx: 3});
  caja(23.0, 32.5, yl, yl + 0.5, PL, PL + 0.2, 'ladrillo', LAD);

  // ---------- TOWER: ground + 9 storeys + penthouse ----------
  const yt = Y(10), ZR = 3.2;
  caja(32.5, 57.5, 0, yt, ZR, ZB, 'ladrillo', LAD2);
  techo(32.5, 57.5, ZR, ZB, yt + 0.02, 'concreto', TECHO);
  const seg = [[32.5, 38.2, 2.15], [38.2, 39.4, 1.75], [42.6, 46.2, 1.75], [46.2, 47.3, 1.15], [49.6, 53.6, 1.15], [53.6, 57.5, 0.6]];
  for (const s of seg) caja(s[0], s[1], 0, yt, s[2], ZR, 'ladrillo', LAD2);
  // recessed balcony stacks
  const rec = [[39.4, 42.6, 1.75], [47.3, 49.6, 1.15]];
  for (const r of rec) {
    caja(r[0], r[1], 0, 2.7, r[2] + 0.3, ZR, 'ladrillo', LAD2);
    for (let k = 1; k <= 10; k++) {
      caja(r[0], r[1], Y(k) - 0.3, Y(k) + 0.05, r[2] - 0.08, ZR, 'concreto', LOSA);
      if (k < 10) {
        ventana('frente', r[0] + 0.1, r[1] - 0.1, Y(k) + 0.1, Y(k) + 2.35, ZR, {vidrio: 0x34414e, marco: OSC, nx: 3});
        baranda('frente', r[0], r[1], Y(k) + 0.05, r[2] + 0.02, {alto: 0.95, color: OSC, cada: 0.5});
      }
    }
  }
  // projecting window bay
  caja(50.9, 53.3, 3, yt, 0.7, 1.15, 'ladrillo', LAD2);
  for (let k = 1; k <= 9; k++) {
    const y = Y(k), a = y + 0.75, b = y + 2.3;
    ventana('frente', 33.2, 35.9, a, b, 2.15, {vidrio: AZUL, marco: OSC, nx: 2});
    ventana('frente', 36.7, 37.3, y + 1.1, y + 1.95, 2.15, {vidrio: NEGRO, marco: OSC});
    ventana('frente', 43.0, 45.8, a, b, 1.75, {vidrio: AZUL, marco: OSC, nx: 2});
    ventana('frente', 49.95, 50.45, y + 1.1, y + 1.95, 1.15, {vidrio: NEGRO, marco: OSC});
    ventana('frente', 51.0, 53.2, a, b, 0.7, {vidrio: AZUL, marco: OSC, nx: 2});
    pano('izq', 0.76, 1.12, a, b, 50.87, 'vidrio', AZUL);
    ventana('frente', 54.8, 57.2, a, b, 0.6, {vidrio: 0x3f5a78, marco: OSC, nx: 2});
  }
  // tower side above the left block
  for (let k = 8; k <= 9; k++) {
    ventana('izq', 9.5, 11.2, Y(k) + 0.95, Y(k) + 2.3, 32.5, {vidrio: NEGRO, marco: OSC, nx: 2});
  }
  // ground floor
  ventana('frente', 33.1, 35.4, 0.7, 2.5, 2.15, {vidrio: NEGRO, marco: OSC, nx: 3});
  ventana('frente', 35.8, 37.9, 0.7, 2.5, 2.15, {vidrio: NEGRO, marco: OSC, nx: 2});
  ventana('frente', 39.6, 42.4, 0.7, 2.4, 2.05, {vidrio: NEGRO, marco: OSC, nx: 3});
  ventana('frente', 43.0, 45.8, 0.7, 2.5, 1.75, {vidrio: NEGRO, marco: OSC, nx: 3});
  ventana('frente', 47.45, 49.45, 0.05, 2.4, 1.45, {vidrio: NEGRO, marco: OSC, nx: 2});
  ventana('frente', 50.2, 53.2, 0.7, 2.5, 1.15, {vidrio: NEGRO, marco: OSC, nx: 3});
  ventana('frente', 54.8, 57.2, 0.7, 2.5, 0.6, {vidrio: NEGRO, marco: OSC, nx: 2});
  caja(47.0, 50.0, 2.65, 3.0, 0.1, 1.5, 'concreto', LOSA);
  caja(39.2, 42.8, 2.65, 3.0, 0.9, 2.1, 'concreto', LOSA);

  // penthouse level
  caja(32.5, 38.2, yt, yt + 2.7, 2.15, 11.5, 'ladrillo', LAD2);
  techo(32.5, 38.2, 2.15, 11.5, yt + 2.72, 'concreto', TECHO);
  ventana('frente', 33.0, 37.7, yt + 0.7, yt + 2.2, 2.15, {vidrio: 0x6f8f95, marco: OSC, nx: 4});
  ventana('izq', 2.6, 5.2, yt + 0.7, yt + 2.2, 32.5, {vidrio: 0x6f8f95, marco: OSC, nx: 2});
  caja(38.2, 46.2, yt, yt + 2.5, 2.9, 11.5, 'ladrillo', LAD2);
  techo(38.2, 46.2, 2.9, 11.5, yt + 2.52, 'concreto', TECHO);
  ventana('frente', 39.6, 42.4, yt + 0.6, yt + 2.2, 2.9, {vidrio: 0x6f8f95, marco: OSC, nx: 3});
  ventana('frente', 42.9, 46.0, yt + 0.6, yt + 2.3, 2.9, {vidrio: 0x9db0b6, marco: BLANCO, nx: 3});
  caja(46.2, 57.5, yt, yt + 2.5, 5, 11.5, 'ladrillo', LAD2);
  techo(46.2, 57.5, 5, 11.5, yt + 2.52, 'concreto', TECHO);
  ventana('frente', 47.4, 50.2, yt + 0.3, yt + 2.2, 5, {vidrio: 0x6f8f95, marco: OSC, nx: 3});
  ventana('frente', 50.8, 53.4, yt + 0.3, yt + 2.2, 5, {vidrio: 0x9db0b6, marco: BLANCO, nx: 3});
  ventana('frente', 54.8, 57.0, yt + 0.3, yt + 2.2, 5, {vidrio: 0x6f8f95, marco: OSC, nx: 2});
  caja(38.2, 46.2, yt, yt + 0.5, 1.75, 1.95, 'ladrillo', LAD2);
  baranda('frente', 39.3, 46.1, yt + 0.5, 1.85, {alto: 0.6, color: OSC, cada: 0.8});
  caja(46.2, 53.6, yt, yt + 0.5, 1.15, 1.35, 'ladrillo', LAD2);
  baranda('frente', 47.2, 53.5, yt + 0.5, 1.25, {alto: 0.7, color: OSC, cada: 0.8});
  caja(53.6, 57.5, yt, yt + 0.6, 0.6, 0.8, 'ladrillo', LAD2);
  caja(32.5, 57.5, yt, yt + 0.8, ZB - 0.25, ZB, 'ladrillo', LAD2);

  // chimneys running up the facade
  const chim = [[38.2, 39.2, 1.6], [46.2, 47.2, 1.0], [53.6, 54.6, 0.42]];
  for (const c of chim) {
    caja(c[0], c[1], 0, 32.2, c[2], c[2] + 1.2, 'ladrillo', LAD2);
    caja(c[0] - 0.05, c[1] + 0.05, 32.2, 32.4, c[2] - 0.05, c[2] + 1.25, 'ladrillo', 0x8f5038);
  }
  caja(36.6, 37.4, yt + 2.7, yt + 3.6, 5, 5.8, 'ladrillo', LAD2);

  // ---------- OBLIQUE RIGHT WING ----------
  const ax = 57.5, az = 0.6, bx = 73.6, bz = 10.4;
  const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
  const tx = (bx - ax) / L, tz = (bz - az) / L;
  const Q = (u, d, y) => [ax + tx * u + tz * d, y, az + tz * u - tx * d];
  const muro = (u0, u1, y0, y1, d, m, c) => cuad(Q(u0, d, y0), Q(u1, d, y0), Q(u1, d, y1), Q(u0, d, y1), m, c);
  const plano = (u0, u1, d0, d1, y, m, c) => cuad(Q(u0, d0, y), Q(u1, d0, y), Q(u1, d1, y), Q(u0, d1, y), m, c);
  const lado = (u, d0, d1, y0, y1, m, c) => cuad(Q(u, d0, y0), Q(u, d1, y0), Q(u, d1, y1), Q(u, d0, y1), m, c);
  const vent = (u0, u1, y0, y1, d, c, n) => {
    muro(u0 - 0.07, u1 + 0.07, y0 - 0.07, y1 + 0.07, d + 0.04, 'metal', OSC);
    const w = (u1 - u0) / n;
    for (let i = 0; i < n; i++) muro(u0 + i * w + 0.03, u0 + (i + 1) * w - 0.03, y0, y1, d + 0.08, 'vidrio', c);
  };
  // solid core stepping behind the oblique wall
  const xs = [57.5, 60.5, 63.5, 66.5, 69.5, 72.6];
  for (let i = 0; i < xs.length - 1; i++) {
    const zw = az + (xs[i + 1] - ax) * (bz - az) / (bx - ax) + 1.6;
    caja(xs[i], xs[i + 1], 0, yt - 0.02, zw, ZB, 'ladrillo', LAD2);
  }
  caja(72.6, 73.6, 0, yt - 0.02, bz, ZB, 'ladrillo', LAD2);
  cuad([ax, yt, az], [bx, yt, bz], [bx, yt, ZB], [ax, yt, ZB], 'concreto', TECHO);
  const r0 = 1.2, r1 = 5.2, RD = -1.3;
  muro(0, r0, 0, yt, 0, 'ladrillo', LAD2);
  muro(r1, L, 0, yt, 0, 'ladrillo', LAD2);
  muro(r0, r1, 0, 3, 0, 'ladrillo', LAD2);
  muro(r0, r1, 3, yt, RD, 'ladrillo', LAD2);
  lado(r0, RD, 0, 3, yt, 'ladrillo', LAD2);
  lado(r1, RD, 0, 3, yt, 'ladrillo', LAD2);
  for (let k = 1; k <= 10; k++) {
    const y = Y(k);
    muro(r0, r1, y - 0.3, y + 0.05, 0.06, 'concreto', LOSA);
    plano(r0, r1, RD, 0.06, y + 0.05, 'concreto', LOSA);
    plano(r0, r1, RD, 0.06, y - 0.3, 'concreto', LOSA);
    if (k < 10) {
      vent(r0 + 0.2, r1 - 0.2, y + 0.15, y + 2.3, RD, 0x34414e, 3);
      muro(r0, r1, y + 0.95, y + 1.03, 0.02, 'metal', OSC);
      muro(r0, r1, y + 0.5, y + 0.54, 0.02, 'metal', OSC);
      for (let i = 0; i <= 8; i++) {
        const u = r0 + 0.02 + i * (r1 - r0 - 0.08) / 8;
        muro(u, u + 0.04, y + 0.05, y + 0.95, 0.02, 'metal', OSC);
      }
      vent(6.7, 7.4, y + 1.0, y + 2.1, 0, NEGRO, 1);
      vent(9.6, 11.6, y + 0.8, y + 2.3, 0, AZUL, 2);
      vent(13.2, 13.9, y + 1.0, y + 2.1, 0, NEGRO, 1);
      vent(15.6, 17.8, y + 0.8, y + 2.3, 0, AZUL, 2);
      // end balconies on the right side
      caja(73.6, 74.15, y - 0.2, y + 0.05, 10.9, 13.3, 'concreto', LOSA);
      baranda('der', 10.9, 13.3, y + 0.05, 74.08, {alto: 0.95, color: OSC, vidrio: 0x93a7ae});
      pano('der', 11.0, 13.2, y + 0.06, y + 2.35, 73.63, 'metal', OSC);
      pano('der', 11.08, 12.06, y + 0.12, y + 2.28, 73.66, 'vidrio', AZUL);
      pano('der', 12.14, 13.12, y + 0.12, y + 2.28, 73.66, 'vidrio', AZUL);
    }
  }
  vent(1.4, 5, 0.7, 2.4, 0, NEGRO, 3);
  vent(6.4, 9.2, 0.7, 2.4, 0, NEGRO, 3);
  vent(10.4, 13.2, 0.7, 2.4, 0, NEGRO, 3);
  vent(14.4, 17.6, 0.7, 2.4, 0, NEGRO, 3);
  // wing parapet, glass balustrade and set-back penthouse
  muro(0, L, yt, yt + 0.5, 0, 'ladrillo', LAD2);
  muro(0, L, yt, yt + 0.5, -0.2, 'ladrillo', LAD2);
  plano(0, L, -0.2, 0, yt + 0.5, 'ladrillo', LAD2);
  muro(0, L, yt + 0.5, yt + 1.2, -0.1, 'vidrio', 0xa9bcc4);
  muro(0, L, yt + 1.2, yt + 1.26, -0.09, 'metal', 0xb9c4c8);
  caja(73.4, 73.6, yt - 0.02, yt + 0.5, bz, ZB, 'ladrillo', LAD2);
  baranda('der', bz, ZB, yt + 0.5, 73.5, {alto: 0.7, color: 0xb9c4c8, vidrio: 0xa9bcc4});
  caja(57.5, 73.6, yt - 0.02, yt + 0.8, ZB - 0.25, ZB, 'ladrillo', LAD2);
  caja(57.5, 62, yt - 0.02, yt + 2.5, 5.6, 11.5, 'ladrillo', LAD2);
  techo(57.5, 62, 5.6, 11.5, yt + 2.52, 'concreto', TECHO);
  ventana('frente', 58, 61.5, yt + 0.4, yt + 2.2, 5.6, {vidrio: 0x6f8f95, marco: OSC, nx: 3});
  caja(62, 67, yt - 0.02, yt + 2.3, 8.2, 11.5, 'ladrillo', LAD2);
  techo(62, 67, 8.2, 11.5, yt + 2.32, 'concreto', TECHO);
  ventana('frente', 62.5, 66.5, yt + 0.4, yt + 2.1, 8.2, {vidrio: 0x6f8f95, marco: OSC, nx: 3});

  // ---------- BACK FACADE (inferred, same rhythm) ----------
  const atras = (a, b, y0, y1, c) => {
    pano('fondo', a - 0.07, b + 0.07, y0 - 0.07, y1 + 0.07, ZB + 0.03, 'metal', OSC);
    const m = (a + b) / 2;
    pano('fondo', a, m - 0.03, y0, y1, ZB + 0.06, 'vidrio', c);
    pano('fondo', m + 0.03, b, y0, y1, ZB + 0.06, 'vidrio', c);
  };
  for (let k = 0; k <= 9; k++) {
    const y = k === 0 ? 0 : Y(k);
    if (k <= 7) {
      for (let i = 0; i < 8; i++) {
        const x = 3 + i * 3.7;
        atras(x, x + (i % 2 ? 1.4 : 2.3), y + 0.85, y + 2.3, k === 0 ? NEGRO : VID);
      }
    }
    for (let i = 0; i < 11; i++) {
      const x = 33.6 + i * 3.6;
      atras(x, x + (i % 3 === 1 ? 1.2 : 2.4), y + 0.8, y + 2.3, k === 0 ? NEGRO : AZUL);
    }
  }
}
