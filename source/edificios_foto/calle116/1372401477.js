export const medidas = { ancho: 33.4, fondo: 25.4, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb56a4b, LAD2 = 0xa85d41, PIE = 0x8f8a7c, CON = 0x9c978a, MAR = 0x2e2926, VID = 0x7f909a, NEG = 0x1c1c1e;
  const F = [4.0, 6.6, 9.2, 11.8], TECHO = 14.4, TOP = 14.9, W0 = 0.75;

  // Local frame for an oblique wall: u along the wall, w inwards
  const mk = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), c = (bx - ax) / L, s = (bz - az) / L;
    const P = (u, y, w) => [ax + u * c - w * s, y, az + u * s + w * c];
    const q = (u0, u1, y0, y1, w, m, col) => cuad(P(u0, y0, w), P(u1, y0, w), P(u1, y1, w), P(u0, y1, w), m, col);
    const lado = (u, y0, y1, w0, w1, m, col) => cuad(P(u, y0, w0), P(u, y0, w1), P(u, y1, w1), P(u, y1, w0), m, col);
    const losa = (u0, u1, y, w0, w1, m, col) => cuad(P(u0, y, w0), P(u1, y, w0), P(u1, y, w1), P(u0, y, w1), m, col);
    const ob = (u0, u1, y0, y1, w0, w1, m, col) => {
      q(u0, u1, y0, y1, w0, m, col);
      lado(u0, y0, y1, w0, w1, m, col);
      lado(u1, y0, y1, w0, w1, m, col);
      losa(u0, u1, y1, w0, w1, m, col);
      losa(u0, u1, y0, w0, w1, m, col);
    };
    const vo = (u0, u1, y0, y1, w, nx, ny, vid, mar) => {
      const g = 0.06, mc = mar === undefined ? MAR : mar;
      q(u0, u1, y0, y1, w - 0.015, 'vidrio', vid === undefined ? VID : vid);
      q(u0, u1, y0, y0 + g, w - 0.035, 'metal', mc);
      q(u0, u1, y1 - g, y1, w - 0.035, 'metal', mc);
      for (let i = 0; i <= nx; i++) {
        const u = u0 + (u1 - u0 - g) * i / nx;
        q(u, u + g, y0, y1, w - 0.035, 'metal', mc);
      }
      for (let j = 1; j < ny; j++) {
        const y = y0 + (y1 - y0) * j / ny;
        q(u0, u1, y - g / 2, y + g / 2, w - 0.035, 'metal', mc);
      }
    };
    const reja = (u0, u1, y0, y1, w, paso) => {
      const n = Math.round((u1 - u0) / paso);
      for (let i = 0; i <= n; i++) {
        const u = u0 + (u1 - u0 - 0.025) * i / n;
        q(u, u + 0.025, y0, y1, w, 'metal', NEG);
      }
      ob(u0, u1, y1 - 0.04, y1, w - 0.02, w + 0.02, 'metal', NEG);
      q(u0, u1, y0 + 0.06, y0 + 0.1, w, 'metal', NEG);
    };
    return { L, P, q, lado, losa, ob, vo, reja };
  };

  const f = mk(0, 0, 30.3, 12);
  const C = 30.3 / f.L, S = 12 / f.L;
  const fz = x => x * S / C + W0 / C;       // z of the main facade at x
  const XR = 32.3, ZB = fz(XR);             // right-hand face and corner
  const uIni = 0.3, uFin = (XR + W0 * S) / C;
  const MOD = 5.85, uEsq = uIni + 5 * MOD;

  // ---------- MAIN FACADE: 5 sawtooth modules ----------
  const PROF = 1.2;
  for (let i = 0; i < 5; i++) {
    const m = uIni + i * MOD, r0 = m + 0.8, r1 = m + 2.95, wb = W0 + PROF;
    f.q(m, r0, 3.8, TOP, W0, 'ladrillo', LAD);
    f.q(r1, m + MOD, 3.8, TOP, W0, 'ladrillo', LAD);
    f.q(r0, r1, 14.15, TOP, W0, 'ladrillo', LAD);
    // recessed balcony stack
    f.lado(r0, 3.8, 14.15, W0, wb, 'ladrillo', LAD2);
    f.lado(r1, 3.8, 14.15, W0, wb, 'ladrillo', LAD2);
    f.q(r0, r1, 3.8, 14.15, wb, 'ladrillo', LAD2);
    f.losa(r0, r1, 14.15, W0, wb, 'concreto', CON);
    for (let k = 0; k < 4; k++) {
      const y = F[k];
      if (k === 1 || k === 3) f.ob(r0, r1, y - 0.5, y + 0.1, W0 - 0.08, wb, 'concreto', CON);
      else f.ob(r0, r1, y - 0.16, y + 0.04, W0, wb, 'concreto', CON);
      const yb = (k === 1 || k === 3) ? y + 0.1 : y + 0.04;
      f.reja(r0, r1, yb, y + 0.95, W0 + 0.03, 0.14);
      f.vo(r0 + 0.35, r1 - 0.05, yb, y + 2.15, wb, 2, 1, 0x5f6c74);
    }
    // triangular bay window
    const p = f.P(m + 3.9, 0, W0), x0 = p[0], x1 = x0 + 1.7, zt = p[2], dz = 1.7 * S / C;
    const abajo = i === 4 ? 0 : 3.95;
    caja(x0, x1, abajo, TOP + 0.06, zt, zt + dz, 'ladrillo', LAD);
    if (i < 4) {
      caja(x0 + 0.3, x1 - 0.12, 3.7, 3.95, zt + 0.12, zt + dz, 'ladrillo', LAD2);
      caja(x0 + 0.6, x1 - 0.24, 3.45, 3.7, zt + 0.24, zt + dz, 'ladrillo', LAD2);
    }
    for (let k = 0; k < 4; k++) {
      ventana('frente', x0 + 0.2, x1 - 0.03, F[k] + 0.8, F[k] + 2.15, zt, { vidrio: 0x93a2a8, marco: MAR, nx: 2, ny: 1, grosor: 0.06, saliente: 0.04 });
      ventana('der', zt + 0.03, zt + dz - 0.06, F[k] + 0.8, F[k] + 2.15, x1, { vidrio: 0x66737a, marco: MAR, grosor: 0.05, saliente: 0.04 });
    }
    // downpipe at the joint
    f.ob(m + MOD - 0.09, m + MOD, 3.85, TECHO, W0 - 0.09, W0, 'liso', 0x96492f);
    // Evedisa sign on the last bay, which reaches the ground
    if (i === 4) {
      const a = x0 + 0.17, b = x1 - 0.1, pz = zt - 0.03;
      pano('frente', a, b, 1.2, 3.55, pz, 'liso', 0xe9edf2);
      aviso('frente', a, b, 2.65, 3.55, pz - 0.01, 'ENTREGA DE MEDICAMENTOS', { fondo: 0x233a94, tinta: 0xffffff });
      pano('frente', b - 0.4, b, 2.3, 2.65, pz - 0.01, 'liso', 0x5cb947);
      pano('frente', a + 0.57, a + 0.87, 2.0, 2.3, pz - 0.01, 'liso', 0x4fae45);
      aviso('frente', a + 0.1, b - 0.1, 1.5, 1.95, pz - 0.01, 'evedisa', { fondo: 0xe9edf2, tinta: 0x233a94 });
    }
  }

  // ---------- STONE GROUND FLOOR ----------
  const uPie = 27.55;
  const huecos = [
    [1.1, 3.1, 1.1, 3.3, 'r'], [4.2, 5.5, 1.7, 3.2, 'v'],
    [6.9, 8.9, 1.1, 3.3, 'r'], [10.0, 11.4, 1.7, 3.2, 'v'],
    [12.7, 14.8, 1.1, 3.3, 'r'],
    [15.8, 20.9, 1.1, 3.4, 's'], [21.9, 27.1, 1.0, 3.4, 'e']
  ];
  let u = uIni;
  for (const [a, b, y0, y1, t] of huecos) {
    const d = W0 + (t === 'r' ? 0.5 : 0.25);
    f.q(u, a, 0, 3.8, W0, 'concreto', PIE);
    f.q(a, b, 0, y0, W0, 'concreto', PIE);
    f.q(a, b, y1, 3.8, W0, 'concreto', PIE);
    f.lado(a, y0, y1, W0, d, 'concreto', PIE);
    f.lado(b, y0, y1, W0, d, 'concreto', PIE);
    f.losa(a, b, y0, W0, d, 'concreto', CON);
    f.losa(a, b, y1, W0, d, 'concreto', CON);
    if (t === 's') {
      f.vo(a, b, y0, y1, d, 3, 1, 0x8d999c, 0x55585a);
      f.q(a + 1.3, a + 1.6, 2.7, 3.1, d - 0.05, 'liso', 0xe8e8ea);
      f.q(a + 3.8, a + 4.1, 2.7, 3.1, d - 0.05, 'liso', 0xe8e8ea);
    } else if (t === 'e') {
      f.vo(a, a + 3.4, y0, y1, d, 2, 1, 0xa3acad, 0x55585a);
      f.vo(a + 3.4, b, y0, y1, d, 2, 1, 0x343d42, 0x44474a);
    } else {
      f.vo(a, b, y0, y1, d, 2, 1, t === 'r' ? 0x4d585e : 0x8b999f);
      f.reja(a, b, y0, y1, W0 + 0.02, 0.15);
    }
    u = b;
  }
  f.q(u, uPie, 0, 3.8, W0, 'concreto', PIE);
  f.ob(uIni + 0.02, uPie, 3.62, 3.82, W0 - 0.12, W0, 'concreto', 0xa09a8b);
  // brick section before the porch
  const uP = 30.6;
  f.q(uPie, uP, 0, 3.8, W0, 'ladrillo', LAD);

  // ---------- CORNER MODULE ----------
  f.q(uEsq, uFin, 3.8, TOP, W0, 'ladrillo', LAD);
  for (let k = 0; k < 4; k++) {
    const y0 = k === 2 ? F[k] + 0.1 : F[k] + 0.8;
    f.vo(31.4, 33.2, y0, F[k] + 2.15, W0, 2, 1, k === 0 ? 0x8d7f80 : 0x93a2a8);
  }
  // curved balcony on the third upper floor
  {
    const N = 12, uc = 32.45, ru = 1.4, rw = 0.68, yb = 8.75, yt = 9.85;
    const pt = i => {
      const a = Math.PI * i / N;
      return [uc - ru * Math.cos(a), W0 - rw * Math.sin(a)];
    };
    for (let i = 0; i < N; i++) {
      const a = pt(i), b = pt(i + 1);
      cuad(f.P(a[0], yb, a[1]), f.P(b[0], yb, b[1]), f.P(b[0], yt, b[1]), f.P(a[0], yt, a[1]), 'concreto', CON);
      cuad(f.P(a[0], yb, a[1]), f.P(b[0], yb, b[1]), f.P(b[0], yb, W0), f.P(a[0], yb, W0), 'concreto', 0x85816f);
      cuad(f.P(a[0], F[2], a[1]), f.P(b[0], F[2], b[1]), f.P(b[0], F[2], W0), f.P(a[0], F[2], W0), 'concreto', CON);
      cuad(f.P(a[0], yt + 0.17, a[1]), f.P(b[0], yt + 0.17, b[1]), f.P(b[0], yt + 0.21, b[1]), f.P(a[0], yt + 0.21, a[1]), 'metal', NEG);
      if (i % 2 === 0) f.q(a[0], a[0] + 0.03, yt, yt + 0.2, a[1], 'metal', NEG);
    }
  }

  // ---------- CORNER PORCH ----------
  const wI = 2.95, xI = 30.3, zI = xI * S / C + wI / C, uI = (xI + wI * S) / C, zP = 18.5;
  const pA = f.P(uP, 0, W0), pB = f.P(uP, 0, wI);
  for (const [y, m, col] of [[3.8, 'concreto', 0xb3afa5], [0.45, 'ladrillo', 0x94523c]]) {
    cuad([pA[0], y, pA[2]], [XR, y, ZB], [xI, y, zI], [pB[0], y, pB[2]], m, col);
    cuad([XR, y, ZB], [XR, y, zP], [xI, y, zP], [xI, y, zI], m, col);
  }
  f.q(uP, uFin, 0, 0.45, W0, 'ladrillo', LAD2);
  pano('der', ZB, zP, 0, 0.45, XR, 'ladrillo', LAD2);
  f.lado(uP, 0, 3.8, W0, wI, 'ladrillo', LAD2);
  f.q(uP, uI, 0, 3.8, wI, 'ladrillo', LAD2);
  f.vo(uP + 0.15, uI - 0.15, 1.35, 3.6, wI, 2, 1, 0x65757a);
  pano('der', zI, zP, 0, 3.8, xI, 'ladrillo', LAD2);
  ventana('der', zI + 0.3, zP - 0.5, 1.35, 3.6, xI, { vidrio: 0x5d6b70, marco: MAR, nx: 2 });
  pano('frente', xI, XR, 0, 3.8, zP, 'liso', 0xd9d9d4);
  aviso('frente', xI + 0.25, XR - 0.2, 1.9, 3.3, zP - 0.03, 'SE VENDE', { fondo: 0x25292b, tinta: 0xe0483c });
  // interior steps and railings
  for (let i = 0; i < 4; i++) f.ob(uP, uP + 1.2 - i * 0.28, 0.45 + i * 0.2, 0.65 + i * 0.2, 1.75, wI, 'concreto', 0x8b7a6b);
  f.reja(uP + 1.2, uI, 0.45, 1.45, 1.85, 0.4);
  baranda('der', zI + 0.2, zP - 0.1, 0.45, xI + 0.55, { alto: 1.0, color: NEG, cada: 0.4 });
  // corner pillar
  {
    const a = f.P(33.8, 0, W0), z2 = ZB + 1.05;
    const pts = [[a[0], a[2]], [XR, ZB], [XR, z2], [a[0], z2]];
    for (let i = 0; i < 4; i++) {
      const p = pts[i], q = pts[(i + 1) % 4];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 3.8, q[1]], [p[0], 3.8, p[1]], 'ladrillo', LAD);
    }
  }

  // ---------- RIGHT-HAND FACE ----------
  const zR = 17.5, xR = 31.3;
  pano('der', ZB, zR, 3.8, TOP, XR, 'ladrillo', LAD);
  pano('der', zR, zP, 14.2, TOP, XR, 'ladrillo', LAD);
  pano('der', zR, zP, 3.8, 14.2, xR, 'ladrillo', LAD2);
  pano('fondo', xR, XR, 3.8, 14.2, zR, 'ladrillo', LAD2);
  cuad([xR, 14.2, zR], [XR, 14.2, zR], [XR, 14.2, zP], [xR, 14.2, zP], 'concreto', CON);
  for (let k = 0; k < 4; k++) {
    const y = F[k];
    ventana('der', ZB + 0.6, ZB + 1.15, y + 0.65, y + 2.1, XR, { vidrio: 0x9aa8ad, marco: MAR, grosor: 0.05 });
    ventana('der', 15.35, 17.4, y + 0.2, y + 2.2, XR, k === 0
      ? { vidrio: 0x8b979a, marco: MAR, nx: 5, ny: 5, grosor: 0.05 }
      : { vidrio: 0x93a2a8, marco: MAR, nx: 2, ny: 2, grosor: 0.06 });
    if (k === 1 || k === 3) {
      caja(XR - 0.05, XR + 0.05, y - 0.4, y + 0.2, 15.35, 17.4, 'concreto', CON);
      caja(xR, XR + 0.25, y - 0.2, y + 0.55, zR, zP, 'concreto', CON);
    } else {
      caja(xR, XR + 0.05, y - 0.2, y + 0.1, zR, zP, 'ladrillo', LAD2);
      baranda('der', zR, zP, y + 0.1, XR - 0.05, { alto: 0.85, color: NEG, cada: 0.14 });
    }
    ventana('der', zR + 0.15, zP - 0.15, y + 0.6, y + 2.1, xR, { vidrio: 0x55626a, marco: MAR, grosor: 0.05 });
  }
  // projecting end pier
  caja(xR, 33.25, 0, TOP + 0.08, zP, 19.65, 'ladrillo', LAD);
  pano('frente', 32.45, 33.1, 0.45, 1.35, zP - 0.02, 'metal', NEG);

  // ---------- REAR AND PARTY WALLS ----------
  const pts = [[XR, ZB], [XR, 19.75], [23.6, 21.15], [22.9, 18.35], [20.95, 17.3], [8.95, 18.3], [10.2, 23.6], [0, 25.3], [0, fz(0)]];
  const nv = [0, 3, 0, 0, 4, 0, 3, 0];
  for (let i = 1; i < 8; i++) {
    const a = pts[i], b = pts[i + 1], w = mk(a[0], a[1], b[0], b[1]);
    w.q(0, w.L, 0, TOP, 0, 'ladrillo', LAD2);
    w.ob(0, w.L, TOP, TOP + 0.08, 0, 0.22, 'concreto', 0x5e5148);
    const n = nv[i];
    for (let j = 0; j < n; j++) {
      const c = w.L * (j + 0.5) / n;
      w.vo(c - 0.8, c + 0.8, 1.4, 2.8, 0, 2, 1);
      for (let k = 0; k < 4; k++) w.vo(c - 0.85, c + 0.85, F[k] + 0.8, F[k] + 2.15, 0, 2, 1);
    }
  }
  // street-side copings
  f.ob(uIni + 0.12, uFin, TOP, TOP + 0.08, W0 - 0.03, W0 + 0.22, 'concreto', 0x5e5148);
  caja(XR - 0.22, XR + 0.03, TOP, TOP + 0.08, ZB, zP, 'concreto', 0x5e5148);

  // ---------- ROOF ----------
  const R = (a, b, c, d) => cuad([a[0], TECHO, a[1]], [b[0], TECHO, b[1]], [c[0], TECHO, c[1]], [d[0], TECHO, d[1]], 'concreto', 0x85807a);
  const fr = x => [x, fz(x)];
  R(fr(0), fr(8.95), [8.95, 18.3], [0, 25.3]);
  R([0, 25.3], [8.95, 18.3], [9.575, 20.95], [10.2, 23.6]);
  R(fr(8.95), fr(20.95), [20.95, 17.3], [8.95, 18.3]);
  R(fr(20.95), fr(22.9), [22.9, 18.35], [20.95, 17.3]);
  R(fr(22.9), [XR, ZB], [XR, 19.75], [22.9, 18.35]);
  R([22.9, 18.35], [XR, 19.75], [27.95, 20.45], [23.6, 21.15]);
  // stairwell housing, set back and not visible from the street
  caja(14, 18, TECHO, 16.5, 12, 15.5, 'ladrillo', LAD2);
  caja(13.9, 18.1, 16.5, 16.6, 11.9, 15.6, 'concreto', CON);
}
