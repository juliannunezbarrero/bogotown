export const medidas = { ancho: 21.8, fondo: 16.3, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9795a, BRC = 0xbd8261, BRS = 0xa96a4c, ST = 0xcdb78e, BAND = 0x4a3328, MAR = 0x5a1826, MARD = 0x3f101a;
  const WHITE = 0xd9d5cc, GL = 0x6f8490, FR = 0x4a463e, DK = 0x1d1c1e, PARTY = 0xb98a7c, RED = 0x7d3a30, ROOF = 0x8d8880;
  const YB = 3.3, YR = 20.4, YP = 21.4, ZB = 16.2, NF = 6;
  const fy = i => 3.6 + 2.8 * (i - 1);

  // ---------- helpers for oblique / curved walls ----------
  const pt = (F, s, y, o) => [F.x + F.dx * s - F.dz * o, y, F.z + F.dz * s + F.dx * o];
  const oq = (F, s0, s1, y0, y1, o, m, c) =>
    cuad(pt(F, s1, y0, o), pt(F, s0, y0, o), pt(F, s0, y1, o), pt(F, s1, y1, o), m, c);
  const flat = (F, s0, s1, y, o0, o1, m, c) =>
    cuad(pt(F, s0, y, o0), pt(F, s1, y, o0), pt(F, s1, y, o1), pt(F, s0, y, o1), m, c);
  const side = (F, s, y0, y1, o0, o1, m, c) =>
    cuad(pt(F, s, y0, o0), pt(F, s, y0, o1), pt(F, s, y1, o1), pt(F, s, y1, o0), m, c);
  const ob = (F, s0, s1, y0, y1, o0, o1, m, c) => {
    oq(F, s0, s1, y0, y1, o1, m, c);
    flat(F, s0, s1, y1, o0, o1, m, c);
    flat(F, s0, s1, y0, o0, o1, m, c);
    side(F, s0, y0, y1, o0, o1, m, c);
    side(F, s1, y0, y1, o0, o1, m, c);
  };
  const owin = (F, s0, s1, y0, y1, o, mull) => {
    const g = 0.07;
    oq(F, s0, s1, y0, y1, o + 0.03, 'vidrio', GL);
    ob(F, s0, s0 + g, y0, y1, o, o + 0.07, 'metal', FR);
    ob(F, s1 - g, s1, y0, y1, o, o + 0.07, 'metal', FR);
    ob(F, s0, s1, y0, y0 + g, o, o + 0.07, 'metal', FR);
    ob(F, s0, s1, y1 - g, y1, o, o + 0.07, 'metal', FR);
    if (mull) oq(F, (s0 + s1) / 2 - 0.03, (s0 + s1) / 2 + 0.03, y0, y1, o + 0.06, 'metal', FR);
  };

  // side street wall, from the end of the curve (A) to the back
  const A = [1.5, 8.5], K = [2.3, 3.5], B = [5, 3.5];
  const LS = Math.sqrt(1.3 * 1.3 + 7.8 * 7.8);
  const S = { x: A[0], z: A[1], dx: -1.3 / LS, dz: 7.8 / LS };
  // curved corner: t = 0 at A, t = 1 at B
  const speed = t => {
    const x = 2 * (1 - t) * (K[0] - A[0]) + 2 * t * (B[0] - K[0]);
    const z = 2 * (1 - t) * (K[1] - A[1]) + 2 * t * (B[1] - K[1]);
    return [x, z, Math.sqrt(x * x + z * z)];
  };
  const C = t => {
    const v = speed(t), u = 1 - t;
    return {
      x: u * u * A[0] + 2 * u * t * K[0] + t * t * B[0],
      z: u * u * A[1] + 2 * u * t * K[1] + t * t * B[1],
      dx: -v[0] / v[2], dz: -v[1] / v[2]
    };
  };
  const N = 14, CF = [];
  for (let i = 0; i <= N; i++) CF.push(C(1 - i / N));
  const crv = (y0, y1, o, m, c) => {
    for (let i = 0; i < N; i++)
      cuad(pt(CF[i + 1], 0, y0, o), pt(CF[i], 0, y0, o), pt(CF[i], 0, y1, o), pt(CF[i + 1], 0, y1, o), m, c);
  };
  const crvFlat = (y, o0, o1, m, c) => {
    for (let i = 0; i < N; i++)
      cuad(pt(CF[i], 0, y, o0), pt(CF[i + 1], 0, y, o0), pt(CF[i + 1], 0, y, o1), pt(CF[i], 0, y, o1), m, c);
  };

  // ---------- main volumes: stepped bays ----------
  const bays = [
    { x0: 5, x1: 9.6, z: 3.5, c: BR, m: 'ladrillo' },
    { x0: 9.6, x1: 13.1, z: 2.4, c: BR, m: 'ladrillo' },
    { x0: 13.1, x1: 16.6, z: 1.65, c: BR, m: 'ladrillo' },
    { x0: 16.6, x1: 20.9, z: 0.95, c: ST, m: 'concreto' }
  ];
  bays.forEach((b, i) => {
    const gz = b.z + (i === 3 ? 0.5 : 0.6);
    const prev = i ? bays[i - 1].z : b.z;
    caja(b.x0, b.x1, 0, YB, gz, ZB, 'ladrillo', BRS);
    caja(b.x0, b.x1, YB, YR, b.z, ZB, b.m, b.c);
    cuad([b.x0, YB, b.z], [b.x1, YB, b.z], [b.x1, YB, prev + 0.6], [b.x0, YB, prev + 0.6], 'liso', WHITE);
    // riveted steel bands, wrapping the steps
    for (let f = 1; f <= NF + 1; f++) {
      const y = fy(f);
      caja(i ? b.x0 - 0.06 : b.x0, b.x1, f === 1 ? YB : y - 0.2, y + 0.25, b.z - 0.06, i ? prev : b.z + 0.1, 'metal', BAND);
    }
    // parapet
    caja(b.x0, b.x1, YR, YP, b.z, b.z + 0.2, b.m, b.c);
    if (i) caja(b.x0, b.x0 + 0.2, YR, YP, b.z + 0.2, prev + 0.2, b.m, b.c);
    baranda('frente', b.x0 + 0.1, b.x1 - 0.1, YP, b.z + 0.1, { alto: 0.5, vidrio: 0xa9c0c8, color: 0x8b8f92 });
  });

  // ---------- curved corner ----------
  crv(0, YB, -0.6, 'ladrillo', BRC);
  crv(YB, YP, 0, 'ladrillo', BRC);
  crv(YR, YP, -0.2, 'ladrillo', BRC);
  crvFlat(YP, -0.2, 0, 'ladrillo', BRC);
  crvFlat(YB, -0.62, 0, 'liso', WHITE);
  for (let f = 1; f <= NF + 1; f++) {
    const y = fy(f), y0 = f === 1 ? YB : y - 0.2;
    crv(y0, y + 0.25, 0.06, 'metal', BAND);
    crvFlat(y + 0.25, 0, 0.06, 'metal', BAND);
    crvFlat(y0, 0, 0.06, 'metal', BAND);
  }

  // ---------- side street wall ----------
  const SE = 7.8, b0 = 0.7, b1 = 2.5;
  oq(S, 0, 4.1, 0, YB, -0.6, 'ladrillo', BRS);
  oq(S, 4.1, 7.7, 0, YB, -0.6, 'concreto', 0x8f8578);
  flat(S, 0, 7.7, YB, -0.62, 0, 'liso', WHITE);
  oq(S, 0, b0, YB, YR, 0, 'ladrillo', BRC);
  oq(S, b1, SE, YB, YR, 0, 'concreto', ST);
  // recessed balcony column
  oq(S, b0, b1, YB, YR, -1.2, 'liso', WHITE);
  side(S, b0, YB, YR, -1.2, 0, 'liso', WHITE);
  side(S, b1, YB, YR, -1.2, 0, 'liso', WHITE);
  ob(S, b0, b1, YR - 0.4, YR, -1.2, 0, 'concreto', ST);
  // brick parapet
  ob(S, 0, 7.76, YR, YP, -0.2, 0, 'ladrillo', BR);
  for (let f = 1; f <= NF + 1; f++) {
    const y = fy(f), y0 = f === 1 ? YB : y - 0.2;
    if (f === 1 || f > NF) ob(S, 0, SE, y0, y + 0.25, 0, 0.06, 'metal', BAND);
    else {
      ob(S, 0, b0, y0, y + 0.25, 0, 0.06, 'metal', BAND);
      ob(S, b1, SE, y0, y + 0.25, 0, 0.06, 'metal', BAND);
    }
  }

  // ---------- windows with projecting brick surrounds ----------
  const surround = (x0, x1, y0, y1, z) => {
    const w = 0.17, d = 0.17;
    caja(x0 - w, x0, y0, y1, z - d, z, 'ladrillo', BRS);
    caja(x1, x1 + w, y0, y1, z - d, z, 'ladrillo', BRS);
    caja(x0 - w, x1 + w, y1, y1 + 0.17, z - d, z, 'ladrillo', BRS);
    caja(x0 - w - 0.04, x1 + w + 0.04, y0 - 0.16, y0, z - d - 0.07, z, 'ladrillo', BRC);
    cuad([x0 - w, y0 - 0.16, z - d - 0.07], [x1 + w, y0 - 0.16, z - d - 0.07], [x1 + w, y0 - 0.16, z], [x0 - w, y0 - 0.16, z], 'ladrillo', BRS);
    cuad([x0, y1, z - d], [x1, y1, z - d], [x1, y1, z], [x0, y1, z], 'ladrillo', BRS);
  };
  const vo = { vidrio: GL, marco: FR, nx: 2, ny: 1 };
  const wins = [
    [[6.6, 7.5], [8.2, 9.1]],
    [[10.15, 11.05], [11.7, 12.6]],
    [[13.65, 14.55], [15.2, 16.1]]
  ];
  const rails = [[1, 3, 5], [2, 4, 6], [3, 5]];
  for (let f = 1; f <= NF; f++) {
    const y = fy(f), y0 = y + 0.88, y1 = y + 2.28;
    ventana('frente', 5.35, 5.9, y + 1.65, y + 2.25, 3.5, { vidrio: 0x4d5f70, marco: FR });
    for (let b = 0; b < 3; b++) {
      const z = bays[b].z;
      wins[b].forEach(w => {
        ventana('frente', w[0], w[1], y0, y1, z, vo);
        surround(w[0], w[1], y0, y1, z);
      });
      if (rails[b].indexOf(f) >= 0) {
        const r0 = wins[b][0][0] - 0.1, r1 = wins[b][1][1] + 0.1, p = z - 0.32;
        caja(r0, r1, y + 0.2, y + 0.25, p - 0.02, z, 'metal', BAND);
        baranda('frente', r0, r1, y + 0.25, p, { alto: 0.72, color: 0x4b3a33, cada: 0.17 });
        caja(r0, r0 + 0.04, y + 0.9, y + 0.95, p, z, 'metal', BAND);
        caja(r1 - 0.04, r1, y + 0.9, y + 0.95, p, z, 'metal', BAND);
      }
    }
    // stone bay
    ventana('frente', 17.35, 18.35, y0 - 0.1, y1, 0.95, vo);
    ventana('frente', 19.2, 20.2, y0 - 0.1, y1, 0.95, vo);

    // two windows on the curved brick corner
    [0.03, 0.225].forEach(t => {
      const F = C(t), h = 0.48, w = 0.16;
      owin(F, -h, h, y0, y1, 0.04, true);
      ob(F, -h - w, -h, y0, y1, -0.05, 0.18, 'ladrillo', BRS);
      ob(F, h, h + w, y0, y1, -0.05, 0.18, 'ladrillo', BRS);
      ob(F, -h - w, h + w, y1, y1 + 0.16, -0.05, 0.18, 'ladrillo', BRS);
      ob(F, -h - w - 0.04, h + w + 0.04, y0 - 0.16, y0, -0.05, 0.24, 'ladrillo', BRC);
    });

    // stone part of the side street wall
    owin(S, 3.2, 4.2, y0 - 0.05, y1, 0, true);
    owin(S, 4.85, 5.8, y0 - 0.05, y1, 0, true);
    owin(S, 6.4, 6.9, y1 - 0.5, y1, 0, false);

    // balconies
    ob(S, b0, b1, f === 1 ? YB : y - 0.45, y + 0.2, -1.2, f === 1 ? 0.07 : 0.02, 'concreto', ST);
    owin(S, b0 + 0.2, b1 - 0.2, y + 0.2, y + 2.2, -1.2, true);
    ob(S, b0, b1, y + 1.08, y + 1.13, -0.08, -0.03, 'metal', DK);
    ob(S, b0, b1, y + 0.3, y + 0.34, -0.08, -0.03, 'metal', DK);
    for (let k = 0; k <= 11; k++) {
      const s = b0 + 0.03 + k * (b1 - b0 - 0.09) / 11;
      oq(S, s, s + 0.03, y + 0.2, y + 1.1, -0.05, 'metal', DK);
    }

    // back facade (inferred)
    [2.2, 6.2, 10.2, 14.2, 18.2].forEach(x => ventana('fondo', x, x + 1.2, y0, y1, ZB, vo));
  }

  // varied sandstone tiles
  const tones = [0xc2a578, 0xd8c59f, 0xb99a6c, 0xd2bd92];
  for (let r = 0; r < 44; r++) for (let k = 0; k < 6; k++) {
    const h = (r * 37 + k * 53 + r * k * 11) % 17;
    if (h > 4) continue;
    const y = 3.95 + r * 0.37, rel = (y - 3.6) % 2.8;
    if (rel < 0.27 || rel > 2.2) continue;
    const mid = rel > 0.35;
    const x = 16.65 + k * 0.7, x1 = x + 0.66;
    const hit = mid && ((x1 > 17.3 && x < 18.4) || (x1 > 19.15 && x < 20.25));
    if (!hit) pano('frente', x, x1, y, y + 0.35, 0.935, 'concreto', tones[h % 4]);
    const s = 2.55 + k * 0.85, s1 = s + 0.7;
    const hs = mid && ((s1 > 3.15 && s < 4.25) || (s1 > 4.8 && s < 5.85) || (s1 > 6.35 && s < 6.95));
    if (!hs) oq(S, s, s1, y, y + 0.35, 0.015, 'concreto', tones[(h + 1) % 4]);
  }

  // ---------- back wall, party wall, roof ----------
  pano('fondo', 0.22, 5, 0, YR, ZB, 'ladrillo', BRS);
  pano('fondo', 20.9, 21.78, 0, YR, ZB, 'ladrillo', BRS);
  const px = z => 20.9 + (z - 0.95) * 0.88 / (ZB - 0.95);
  cuad([20.9, 9.5, 0.95], [21.78, 9.5, ZB], [21.78, YP, ZB], [20.9, YP, 0.95], 'liso', PARTY);
  cuad([20.9, 0, 0.95], [21.78, 0, ZB], [21.78, 9.5, ZB], [20.9, 9.5, 0.95], 'liso', RED);
  [3.4, 6.6, 9.8, 13].forEach(z =>
    cuad([px(z) + 0.01, 9.5, z], [px(z) + 0.01, 9.5, z + 0.06], [px(z) + 0.01, YP, z + 0.06], [px(z) + 0.01, YP, z], 'liso', 0x8a6056));
  cuad([20.9, YR, 0.95], [20.9, YR, ZB], [21.78, YR, ZB], [20.95, YR, 1.8], 'concreto', ROOF);
  caja(0.3, 21.78, YR, YP, ZB - 0.2, ZB, 'ladrillo', BRS);
  bays.forEach(b => techo(b.x0, b.x1, b.z + 0.2, ZB - 0.2, YR + 0.02, 'concreto', ROOF));
  const ol = CF.map(F => [F.x, F.z]);
  ol.push([0.22, 16.19]);
  for (let i = 0; i < ol.length - 1; i++) {
    const p = ol[i], q = ol[i + 1];
    cuad([q[0], YR, q[1]], [5.2, YR, q[1]], [5.2, YR, p[1]], [p[0], YR, p[1]], 'concreto', ROOF);
  }
  // stair and lift head
  caja(8.2, 13.6, YR, 23, 9.2, 14, 'liso', 0xb9b0a2);
  caja(8, 13.8, 23, 23.15, 9, 14.2, 'concreto', 0x77726b);
  ventana('frente', 9, 10, YR + 0.05, 22.5, 9.2, vo);
  ventana('frente', 10.8, 13, 21.2, 22.5, 9.2, { vidrio: GL, marco: FR, nx: 3, ny: 1 });
  // black terrace canopies
  [[4, 7.2], [3, 12.3], [7.6, 5.4], [12.8, 4.4], [18.4, 3.2]].forEach(u => {
    const x = u[0], z = u[1], r = 1.4, e = 0.12, y0 = 22.6, y1 = 23.5;
    caja(x - 0.05, x + 0.05, YR, y1, z - 0.05, z + 0.05, 'metal', DK);
    const o = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const a = o[i], b = o[(i + 1) % 4];
      cuad([x + a[0] * r, y0, z + a[1] * r], [x + b[0] * r, y0, z + b[1] * r],
        [x + b[0] * e, y1, z + b[1] * e], [x + a[0] * e, y1, z + a[1] * e], 'liso', 0x25242a);
      cuad([x + a[0] * r, y0 - 0.2, z + a[1] * r], [x + b[0] * r, y0 - 0.2, z + b[1] * r],
        [x + b[0] * r, y0, z + b[1] * r], [x + a[0] * r, y0, z + a[1] * r], 'liso', 0x1c1b20);
    }
    techo(x - e, x + e, z - e, z + e, y1, 'liso', 0x25242a);
  });

  // ---------- ground floor, main street ----------
  const awn = (x0, x1, z) => {
    const p = z - 0.8;
    inclinado(x0, x1, 2.5, p, 3.25, z, 'liso', MAR);
    pano('frente', x0, x1, 2.25, 2.5, p, 'liso', MARD);
    [x0, x1].forEach(x => cuad([x, 2.25, p], [x, 2.5, z], [x, 3.25, z], [x, 2.5, p], 'liso', MARD));
  };
  const pil = (x0, x1, z) => {
    caja(x0, x1, 0, YB, z - 0.08, z, 'concreto', ST);
    for (let y = 0.45; y < 3.2; y += 0.45) pano('frente', x0, x1, y, y + 0.025, z - 0.09, 'liso', 0x8c7c5e);
  };
  const shop = { vidrio: 0x37424a, marco: 0x3a2320, grosor: 0.09, ny: 1 };
  ventana('frente', 5.02, 5.9, 0.55, 2.95, 4.1, { vidrio: 0x7d929a, marco: 0x3a2320, ny: 1, nx: 1 });
  awn(5.0, 6.0, 4.1);
  pil(6.05, 6.45, 4.1);
  ventana('frente', 7.0, 9.0, 0.85, 2.95, 4.1, Object.assign({ nx: 2 }, shop));
  awn(6.9, 9.1, 4.1);
  pil(9.15, 9.45, 4.1);
  ventana('frente', 9.95, 12.2, 0.85, 2.95, 3.0, Object.assign({ nx: 2 }, shop));
  awn(9.85, 12.3, 3.0);
  pil(12.45, 12.85, 3.0);
  ventana('frente', 13.5, 16.2, 0.03, 3.0, 2.25, { vidrio: 0x303a40, marco: 0x3a2320, grosor: 0.09, nx: 4, ny: 1 });
  pil(16.65, 16.95, 1.45);
  ventana('frente', 17.2, 20.25, 0.95, 2.95, 1.45, { vidrio: 0x8fa5a8, marco: 0x4a463e, nx: 3, ny: 1 });
  awn(17.0, 20.5, 1.45);
  pil(20.45, 20.85, 1.45);
  // stone plinths
  caja(6.45, 9.15, 0, 0.25, 4.02, 4.1, 'concreto', ST);
  caja(9.6, 12.45, 0, 0.25, 2.92, 3.0, 'concreto', ST);
  caja(16.95, 20.45, 0, 0.25, 1.37, 1.45, 'concreto', ST);
  aviso('frente', 17.0, 20.7, 3.36, 3.8, 0.87, 'Av Calle 26 N° 38-05', { fondo: BAND, tinta: 0xe6e2da });

  // ---------- entrance canopy with arched steel brackets ----------
  const c0 = 13.1, c1 = 16.52, zf = -1.35, zw = 1.65;
  inclinado(c0, c1, 3.5, zf, 4.7, zw, 'liso', MAR);
  [c0, c1].forEach(x => cuad([x, 3.45, zf], [x, 3.45, zw], [x, 4.7, zw], [x, 3.5, zf], 'liso', MAR));
  caja(c0, c1, 3.15, 3.5, zf, zw, 'metal', MARD);
  cuad([c0, 3.15, zf], [c1, 3.15, zf], [c1, 3.15, 2.25], [c0, 3.15, 2.25], 'metal', MARD);
  [c0 + 0.05, c1 - 0.25].forEach(x => {
    const xb = x + 0.2, zc = 1.2, n = 9;
    caja(x, xb, 0, 3.15, zc, 1.62, 'metal', MARD);
    caja(x - 0.05, xb + 0.05, 0, 0.12, zc - 0.05, 1.67, 'metal', MARD);
    const low = u => 1.1 + 1.9 * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u)));
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const za = zc - u0 * (zc - zf), zb = zc - u1 * (zc - zf), ya = low(u0), yb = low(u1);
      [x, xb].forEach(q => cuad([q, ya, za], [q, yb, zb], [q, 3.15, zb], [q, 3.15, za], 'metal', MAR));
      cuad([x, ya, za], [xb, ya, za], [xb, yb, zb], [x, yb, zb], 'metal', MARD);
    }
    [[1.35, 1.0], [1.35, 1.7], [1.3, 2.4], [0.9, 2.75], [0.4, 3.0]].forEach(h => {
      pano('izq', h[0] - 0.07, h[0] + 0.07, h[1] - 0.07, h[1] + 0.07, x - 0.012, 'liso', 0xcfc6bd);
      pano('der', h[0] - 0.07, h[0] + 0.07, h[1] - 0.07, h[1] + 0.07, xb + 0.012, 'liso', 0xcfc6bd);
    });
  });
  // flags
  const flags = [[0x24386f, 0xb3222f], [0xb3222f, 0xe8e6e0], [0x5b6f9a, 0xd8d6d0], [0xe8e6e0, 0xb3222f], [0xd9b92e, 0x3c7a3c]];
  flags.forEach((c, i) => {
    const x = 13.75 + i * 0.64, z0 = zf - 0.01, z1 = -1.45;
    const P = (k, d) => [x - 0.8 * k + d, 3.25 + 1.9 * k, z0 + (z1 - z0) * k];
    cuad(P(0, 0), P(0, 0.05), P(1, 0.05), P(1, 0), 'metal', DK);
    const Q = (k, w) => { const p = P(k, 0.02); return [p[0] + w, p[1] - w * 0.55, p[2]]; };
    cuad(Q(0.62, 0), Q(0.62, 0.3), Q(0.98, 0.3), Q(0.98, 0), 'liso', c[0]);
    cuad(Q(0.62, 0.3), Q(0.62, 0.58), Q(0.98, 0.58), Q(0.98, 0.3), 'liso', c[1]);
  });

  // ---------- ground floor, side street ----------
  oq(S, 4.2, 7.3, 0, 2.9, -0.57, 'metal', DK);
  for (let k = 1; k < 10; k++) oq(S, 4.2, 7.3, k * 0.29, k * 0.29 + 0.03, -0.555, 'metal', 0x3a393b);
  ob(S, 4.1, 4.2, 0, YB, -0.6, -0.5, 'concreto', ST);
  ob(S, 7.3, 7.6, 0, YB, -0.6, -0.5, 'concreto', ST);
  owin(S, 1.4, 3.3, 0.85, 2.6, -0.6, true);
  cuad(pt(S, 1.3, 3.2, -0.6), pt(S, 3.4, 3.2, -0.6), pt(S, 3.4, 2.5, 0.05), pt(S, 1.3, 2.5, 0.05), 'liso', MAR);
  oq(S, 1.3, 3.4, 2.28, 2.5, 0.05, 'liso', MARD);
  [1.3, 3.4].forEach(s => cuad(pt(S, s, 2.28, 0.05), pt(S, s, 2.5, -0.6), pt(S, s, 3.2, -0.6), pt(S, s, 2.5, 0.05), 'liso', MARD));
  ob(S, 0.1, 0.75, 1.2, 2.1, -0.6, -0.53, 'metal', 0xa9a7a0);

  // ---------- raised lettering "Hotel Charlotte" ----------
  const font = {
    C: [[0.65, 0.93, 0.1, 0.93], [0.1, 1, 0.1, 0], [0.1, 0.07, 0.65, 0.07]],
    H: [[0.1, 0, 0.1, 1], [0.6, 0, 0.6, 1], [0.1, 0.5, 0.6, 0.5]],
    A: [[0.05, 0, 0.35, 1], [0.35, 1, 0.65, 0], [0.18, 0.33, 0.52, 0.33]],
    R: [[0.1, 0, 0.1, 1], [0.1, 0.93, 0.6, 0.93], [0.58, 1, 0.58, 0.48], [0.1, 0.5, 0.6, 0.5], [0.3, 0.5, 0.63, 0]],
    L: [[0.1, 0, 0.1, 1], [0.1, 0.07, 0.6, 0.07]],
    O: [[0.1, 0, 0.1, 1], [0.6, 0, 0.6, 1], [0.1, 0.93, 0.6, 0.93], [0.1, 0.07, 0.6, 0.07]],
    T: [[0.35, 0, 0.35, 1], [0.02, 0.93, 0.68, 0.93]],
    E: [[0.1, 0, 0.1, 1], [0.1, 0.93, 0.6, 0.93], [0.1, 0.5, 0.52, 0.5], [0.1, 0.07, 0.6, 0.07]]
  };
  const letter = (ch, F, h, y, o) => font[ch].forEach(k => {
    const dx = k[2] - k[0], dy = k[3] - k[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.075, ny = dx / l * 0.075;
    const q = (u, v) => pt(F, -u * h, y + v * h, o);
    cuad(q(k[0] - nx, k[1] - ny), q(k[2] - nx, k[3] - ny), q(k[2] + nx, k[3] + ny), q(k[0] + nx, k[1] + ny), 'liso', 0xe9e6df);
  });
  const curvedWord = (w, tEnd, h, y) => {
    let t = tEnd;
    for (let i = w.length - 1; i >= 0; i--) {
      t -= 0.8 * h / speed(t)[2];
      letter(w[i], C(t), h, y, 0.085);
    }
  };
  const flatWord = (w, x, z, h, y) => {
    for (let i = 0; i < w.length; i++) letter(w[i], { x: x + i * 0.8 * h, z: z, dx: -1, dz: 0 }, h, y, 0.085);
  };
  const ys = fy(3) - 0.17;
  curvedWord('CHARLOTTE', 0.95, 0.5, ys);
  curvedWord('HOTEL', 0.7, 0.26, ys + 0.56);
  flatWord('CHARLOTTE', 17.15, 0.95, 0.46, ys);
  flatWord('HOTEL', 18.3, 0.95, 0.25, ys + 0.52);

  // vertical "26" sign on the party wall
  caja(20.8, 21.08, 15.2, 18.6, 1.1, 2.3, 'metal', BAND);
  aviso('der', 1.12, 2.28, 16.9, 18.5, 21.095, 'HOTEL', { fondo: BAND, tinta: 0xe9e6df });
  aviso('der', 1.12, 2.28, 15.3, 16.8, 21.095, '26', { fondo: BAND, tinta: 0xe9e6df });
}
