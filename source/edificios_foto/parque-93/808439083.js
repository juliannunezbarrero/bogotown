export const medidas = { ancho: 18, fondo: 29.5, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 2.65, X1 = 17.92, Z0 = 0.8, Z1 = 29.3;
  const WX = 0.12, WZ = 11.8; // rear wing
  const OSC = 0x343a44, OSC2 = 0x2c313a, BLA = 0xdcdcda, BLA2 = 0xc9cac9, MAR = 0xe8e8e4;
  const VID = 0x2b3a42, VID2 = 0x3f5a5a, PERF = 0x5b564c, NEG = 0x17191c;
  const Y1 = 4.1, Y2 = 7.1, Y3 = 12.5, Y4 = 15.5, YP = 15.95;
  const C = [7.1, 11.25, 15.4];
  const D = 0.5;

  // point / box on a wall plane; d = distance outwards
  const P = (c, p, u, y, d) => c === 'frente' ? [u, y, p - d] : [p - d, y, u];
  const B = (c, p, u0, u1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(u0, u1, y0, y1, p - d1, p - d0, m, col);
    else caja(p - d1, p - d0, y0, y1, u0, u1, m, col);
  };

  // splayed reveals around a recessed window
  function derrame(c, p, dep, o0, o1, oy0, oy1, g0, g1, gy0, gy1, esquina) {
    const o = (u, y) => P(c, p, u, y, 0), g = (u, y) => P(c, p, u, y, -dep);
    cuad(o(o0, oy0), o(o1, oy0), g(g1, gy0), g(g0, gy0), 'concreto', 0xe4e4e2);
    cuad(o(o0, oy1), o(o1, oy1), g(g1, gy1), g(g0, gy1), 'concreto', BLA2);
    if (!esquina) cuad(o(o0, oy0), o(o0, oy1), g(g0, gy1), g(g0, gy0), 'concreto', BLA2);
    cuad(o(o1, oy0), o(o1, oy1), g(g1, gy1), g(g1, gy0), 'concreto', BLA2);
  }

  // large two-storey window
  function ventanal(c, q, g0, g1, y0, y1, n, lados) {
    const ym = y0 + (y1 - y0) * 0.5;
    const s = lados ? 0.32 : 0;
    const op = { vidrio: VID, marco: PERF, grosor: 0.05, saliente: 0.06 };
    ventana(c, g0 + s, g1 - s, ym + 0.12, y1, q, { ...op, nx: n, ny: 1 });
    ventana(c, g0 + s, g1 - s, y0, ym - 0.12, q, { ...op, vidrio: VID2, nx: n, ny: 1 });
    pano(c, g0, g1, ym - 0.12, ym + 0.12, q - 0.03, 'vidrio', 0x46565a);
    if (lados) {
      for (const a of [g0, g1 - s]) {
        ventana(c, a, a + s, ym + 0.12, y1, q, { ...op, nx: 1, ny: 2 });
        ventana(c, a, a + s, y0, ym - 0.12, q, { ...op, nx: 1, ny: 2 });
      }
    }
  }

  // window with segmental arch, white surround, ears and keystone
  function arco(c, p, u, y0, h, w) {
    const r = w / 2, f = 0.1, rise = 0.3, ys = y0 + h - rise, n = 6;
    ventana(c, u - r, u + r, y0, y0 + 0.36, p, { vidrio: VID, marco: PERF, grosor: 0.05, saliente: 0.05 });
    pano(c, u - r, u + r, y0 + 0.36, ys, p - 0.03, 'vidrio', VID);
    B(c, p, u - r - f, u - r, y0, ys, 0, 0.1, 'liso', MAR);
    B(c, p, u + r, u + r + f, y0, ys, 0, 0.1, 'liso', MAR);
    B(c, p, u - r - f - 0.03, u + r + f + 0.03, y0 - 0.1, y0, 0, 0.12, 'liso', MAR);
    B(c, p, u - r - f - 0.08, u - r, ys - 0.03, ys + 0.07, 0, 0.12, 'liso', MAR);
    B(c, p, u + r, u + r + f + 0.08, ys - 0.03, ys + 0.07, 0, 0.12, 'liso', MAR);
    const fy = t => ys + rise * Math.sqrt(Math.max(0, 1 - 0.92 * t * t)) - 0.02;
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      const a = u + t0 * r, b = u + t1 * r, ya = fy(t0), yb = fy(t1);
      const oa = u + t0 * (r + f), ob = u + t1 * (r + f);
      cuad(P(c, p, a, ys, 0.03), P(c, p, b, ys, 0.03), P(c, p, b, yb, 0.03), P(c, p, a, ya, 0.03), 'vidrio', VID);
      cuad(P(c, p, a, ya, 0.1), P(c, p, b, yb, 0.1), P(c, p, ob, yb + f, 0.1), P(c, p, oa, ya + f, 0.1), 'liso', MAR);
      cuad(P(c, p, oa, ya + f, 0), P(c, p, ob, yb + f, 0), P(c, p, ob, yb + f, 0.1), P(c, p, oa, ya + f, 0.1), 'liso', MAR);
      cuad(P(c, p, a, ya, 0), P(c, p, b, yb, 0), P(c, p, b, yb, 0.1), P(c, p, a, ya, 0.1), 'liso', BLA2);
    }
    B(c, p, u - 0.08, u + 0.08, ys + rise - 0.02, ys + rise + 0.16, 0, 0.13, 'liso', MAR);
  }

  // ---------- GROUND FLOOR ----------
  const GZ = 1.6, GD = 0.4, GT = 3.3;
  caja(X0, 5.1, 0, GT, GZ + GD, Z1, 'concreto', BLA);
  caja(5.1, 8.7, 0, GT, 4.0, Z1, 'concreto', BLA);
  caja(8.7, X1, 0, GT, GZ + GD, Z1, 'concreto', BLA);
  caja(X0, X1, GT, Y1, GZ, Z1, 'concreto', BLA);
  // projecting white band and its sloped underside
  caja(X0, X1, 3.6, Y1, Z0 - 0.06, GZ, 'concreto', BLA);
  cuad([X0, 3.6, Z0 - 0.06], [X1, 3.6, Z0 - 0.06], [X1, GT, GZ], [X0, GT, GZ], 'concreto', 0xb4b6b6);
  for (const x of [X0, X1])
    cuad([x, 3.6, Z0 - 0.06], [x, 3.6, GZ], [x, GT, GZ], [x, 3.58, Z0 - 0.06], 'concreto', BLA2);
  cuad([X0, GT - 0.01, GZ], [8.7, GT - 0.01, GZ], [8.7, GT - 0.01, 4.0], [X0, GT - 0.01, 4.0], 'liso', 0xb9b9b6);
  aviso('frente', 5.7, 6.75, 3.68, 4.02, Z0 - 0.08, '93-78', { fondo: BLA, tinta: 0x5a5f5c });

  // shopfront with splayed windows
  caja(8.7, X1, 0, 0.6, GZ, GZ + GD, 'concreto', BLA);
  caja(8.7, X1, 3.12, GT, GZ, GZ + GD, 'concreto', BLA);
  caja(8.7, X1, 0, 0.1, GZ - 0.04, GZ, 'liso', NEG);
  const go = [[C[1] - 2.0, C[1] + 2.0], [C[2] - 2.0, C[2] + 2.0]];
  caja(8.7, go[0][0], 0.6, 3.12, GZ, GZ + GD, 'concreto', BLA);
  caja(go[0][1], go[1][0], 0.6, 3.12, GZ, GZ + GD, 'concreto', BLA);
  caja(go[1][1], X1, 0.6, 3.12, GZ, GZ + GD, 'concreto', BLA);
  const textos = [
    ['FUN FITNESS PERFO', 'TNESS PERFORMANCE', 'FUN FITNESS PERFO', 'CE FUN FITNESS PE', 'FORMANCE FUN FITN', 'NESS PERFORMANCE', 'FUN FITNESS PERFO'],
    ['PERFORMANCE FUN', 'RMANCE FUN FITNES', 'FUN FITNESS PERFO', 'SS PERFORMANCE FU', 'FUN FITNESS PERFO', 'MANCE FUN FITNESS', 'PERFORMANCE FUN']
  ];
  for (let k = 0; k < 2; k++) {
    const g0 = C[k + 1] - 1.65, g1 = C[k + 1] + 1.65, q = GZ + GD;
    derrame('frente', GZ, GD, go[k][0], go[k][1], 0.6, 3.12, g0, g1, 0.88, 3.02, false);
    ventana('frente', g0, g1, 0.88, 3.02, q, { vidrio: 0x1b2224, marco: 0x4a4a44, grosor: 0.06, saliente: 0.06 });
    for (let r = 0; r < 7; r++) {
      const yt = 2.93 - r * 0.285;
      aviso('frente', g0 + 0.08, g1 - 0.08, yt - 0.235, yt, q - 0.07, textos[k][r], { fondo: 0x15191a, tinta: 0xb5bb86 });
    }
  }
  const tx = ['BIGG', 'LIFE', 'CHANGE'];
  for (let r = 0; r < 3; r++)
    aviso('frente', C[1] + 0.2, C[1] + 1.2, 2.2 - r * 0.58, 2.74 - r * 0.58, GZ + GD - 0.09, tx[r], { fondo: 0x15191a, tinta: r ? 0xf2f2ee : 0x6c7274 });
  pano('frente', 9.7, 10.25, 3.14, 3.27, GZ - 0.015, 'metal', 0x6d706e);
  caja(8.8, 8.95, 2.3, 2.65, GZ - 0.14, GZ, 'metal', NEG);

  // garage shutter, pillar, recessed entrance
  pano('frente', X0 + 0.12, 4.45, 0, 2.95, GZ + GD - 0.02, 'metal', 0x2b2726);
  for (let i = 1; i < 11; i++) caja(X0 + 0.12, 4.45, i * 0.27, i * 0.27 + 0.03, GZ + GD - 0.05, GZ + GD, 'metal', 0x453d3a);
  caja(4.5, 5.1, 0, GT, 1.3, GZ + GD, 'concreto', BLA);
  aviso('frente', 4.68, 4.92, 1.75, 1.95, 1.28, '93', { fondo: 0x222428, tinta: 0xffffff });
  caja(5.1, 8.7, 0, 0.5, 0.95, 4.0, 'liso', 0x3b3e44);
  caja(5.1, 6.9, 0, 0.25, 0.64, 0.95, 'liso', 0x44474d);
  baranda('frente', 6.9, 8.65, 0.5, 1.0, { alto: 0.95, color: NEG, cada: 0.4 });
  ventana('frente', 5.2, 7.2, 0.6, 2.9, 4.0, { vidrio: VID, marco: 0x3a3a3a, nx: 2, ny: 1 });
  caja(7.35, 8.6, 0.5, 2.95, 3.9, 4.0, 'liso', 0x3d2018);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++)
    pano('frente', 7.45 + i * 0.57, 7.93 + i * 0.57, 0.65 + j * 0.76, 1.3 + j * 0.76, 3.885, 'liso', 0x5a2f22);

  // left side: green wall in a black frame, golden M, mural
  const gx = X0 - 0.06;
  pano('izq', 2.0, 6.5, 0, 4.0, gx, 'liso', 0x26351f);
  for (let i = 0; i < 15; i++) for (let j = 0; j < 9; j++) {
    const v = (i * 7 + j * 5) % 4, z = 2.18 + i * 0.28, y = 0.12 + j * 0.42;
    pano('izq', z, z + 0.2, y, y + 0.25 + v * 0.03, gx - 0.012, 'liso', [0x3f5a2b, 0x2f4724, 0x55703a, 0x1d2a1a][v]);
  }
  caja(X0 - 0.12, X0, 0, 4.0, 2.0, 2.18, 'liso', NEG);
  caja(X0 - 0.12, X0, 0, 4.0, 6.4, 6.58, 'liso', NEG);
  caja(X0 - 0.12, X0, 3.85, 4.08, 2.0, 6.58, 'liso', NEG);
  for (let h = 0; h < 2; h++) {
    const c0 = 3.65 + h * 0.86, n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      const o = t => [gx - 0.03, 1.7 + 1.75 * (1 - Math.pow(Math.abs(t), 2.6)), c0 + t * 0.5];
      const q = t => [gx - 0.03, 1.7 + 1.5 * (1 - Math.pow(Math.abs(t), 2.6)), c0 + t * 0.33];
      cuad(o(t0), o(t1), q(t1), q(t0), 'liso', 0xf2a81d);
    }
  }
  const mx = X0 - 0.02;
  pano('izq', 6.58, 11.75, 0, 4.05, mx, 'liso', 0x1f6a63);
  const mural = [
    [[6.6, 0], [8.4, 0], [7.9, 1.7], [6.6, 2.2], 0xb5342c],
    [[8.2, 0], [9.8, 0], [9.6, 1.3], [8.6, 1.9], 0x232a4a],
    [[9.7, 0], [11.7, 0], [11.7, 1.2], [10.1, 1.5], 0xd9772b],
    [[7.0, 2.4], [8.2, 2.0], [8.7, 2.9], [7.5, 3.4], 0xe2622f],
    [[8.8, 2.1], [10.0, 1.7], [10.3, 2.5], [9.2, 2.9], 0xe9c79c],
    [[10.4, 1.7], [11.6, 1.5], [11.6, 3.5], [10.9, 3.2], 0x2b4f86],
    [[6.6, 3.5], [9.0, 3.6], [8.6, 4.0], [6.6, 4.0], 0x2f8f6a],
    [[9.2, 3.2], [10.6, 3.0], [10.9, 3.6], [9.6, 3.8], 0xe8a7a0],
    [[7.3, 0.4], [7.8, 0.4], [7.7, 1.4], [7.4, 1.4], 0xf0b43a],
    [[10.7, 0.2], [10.95, 0.2], [10.95, 2.2], [10.7, 2.2], 0xf0c23a],
    [[10.3, 1.1], [10.5, 1.1], [10.5, 1.9], [10.3, 1.9], 0xf0c23a],
    [[11.15, 1.0], [11.35, 1.0], [11.35, 1.8], [11.15, 1.8], 0xf0c23a],
    [[10.3, 1.0], [11.35, 0.9], [11.35, 1.1], [10.3, 1.2], 0xf0c23a]
  ];
  mural.forEach((m, i) => {
    const x = mx - 0.01 - i * 0.003;
    cuad([x, m[0][1], m[0][0]], [x, m[1][1], m[1][0]], [x, m[2][1], m[2][0]], [x, m[3][1], m[3][0]], 'liso', m[4]);
  });

  // ---------- LOWER DARK STOREY ----------
  caja(X0, X1, Y1, Y2, Z0, Z1, 'concreto', OSC);

  // ---------- WHITE DOUBLE STOREY ----------
  const S = 7.55, T = 12.12, G0 = 7.9, G1 = 11.75;
  caja(X0, X1, Y2, S, Z0, Z1, 'concreto', BLA);
  caja(X0, X1, T, Y3, Z0, Z1, 'concreto', BLA);
  caja(X0 + D, X1, S, T, Z0 + D, Z1, 'concreto', BLA);
  // front: corner window plus three bays
  const fr = [[X0, 4.45, X0 + D, 4.05]];
  for (const c of C) fr.push([c - 1.95, c + 1.95, c - 1.55, c + 1.55]);
  fr.forEach((b, i) => {
    derrame('frente', Z0, D, b[0], b[1], S, T, b[2], b[3], G0, G1, i === 0);
    ventanal('frente', Z0 + D, b[2], b[3], G0, G1, i === 0 ? 1 : 3, i > 0);
    caja(b[1], i < 3 ? fr[i + 1][0] : X1, S, T, Z0, Z0 + D, 'concreto', BLA);
  });
  // left side: corner window plus two bays
  const lf = [[Z0, 3.85, Z0 + D, 3.45], [4.3, 7.8, 4.7, 7.4], [8.15, 11.4, 8.55, 11.0]];
  lf.forEach((b, i) => {
    derrame('izq', X0, D, b[0], b[1], S, T, b[2], b[3], G0, G1, i === 0);
    ventanal('izq', X0 + D, b[2], b[3], G0, G1, i === 0 ? 2 : 3, i > 0);
    caja(X0, X0 + D, S, T, b[1], i < 2 ? lf[i + 1][0] : Z1, 'concreto', BLA);
  });

  // ---------- UPPER DARK STOREY ----------
  caja(X0, X1, Y3, Y4, Z0, Z1, 'concreto', OSC);
  const e = 0.25;
  caja(X0, X1, Y4, YP, Z0, Z0 + e, 'concreto', OSC);
  caja(X0, X1, Y4, YP, Z1 - e, Z1, 'concreto', OSC);
  caja(X0, X0 + e, Y4, YP, Z0 + e, Z1 - e, 'concreto', OSC);
  caja(X1 - e, X1, Y4, YP, Z0 + e, Z1 - e, 'concreto', OSC);
  caja(X0 - 0.05, X1 + 0.04, YP, YP + 0.07, Z0 - 0.05, Z0 + e, 'liso', OSC2);
  caja(X0 - 0.05, X0 + e, YP, YP + 0.07, Z0 + e, Z1, 'liso', OSC2);
  caja(X1 - e, X1 + 0.04, YP, YP + 0.07, Z0 + e, Z1, 'liso', OSC2);
  techo(X0 + e, X1 - e, Z0 + e, Z1 - e, Y4 + 0.02, 'concreto', 0x85868a);

  // arched windows, in pairs
  for (const c of C) for (const s of [-0.92, 0.92]) {
    arco('frente', Z0, c + s, 4.55, 1.95, 1.2);
    arco('frente', Z0, c + s, 12.95, 1.7, 1.14);
  }
  for (const z of [2.3, 5.2, 7.0, 8.95, 10.6]) {
    arco('izq', X0, z, 4.55, 1.95, 1.15);
    arco('izq', X0, z, 12.95, 1.7, 1.1);
  }

  // ---------- REAR LEFT WING ----------
  const wx1 = X0 + 0.02, WT = 15.1;
  caja(WX, wx1, 0, Y1, WZ, Z1, 'concreto', BLA2);
  caja(WX, wx1, Y1, Y2, WZ, Z1, 'concreto', OSC);
  caja(WX, wx1, Y2, Y3, WZ, Z1, 'concreto', BLA);
  caja(WX, wx1, Y3, WT, WZ, Z1, 'concreto', OSC);
  techo(WX + 0.1, X0, WZ + 0.1, Z1 - 0.1, WT + 0.015, 'concreto', 0x7c7d81);
  const sim = { vidrio: VID, marco: MAR, grosor: 0.09, saliente: 0.06 };
  for (let i = 0; i < 4; i++) {
    const c = 14.1 + i * 4.3;
    ventana('izq', c - 1.4, c + 1.4, 7.9, 9.7, WX, { vidrio: VID2, marco: PERF, nx: 3, ny: 1 });
    ventana('izq', c - 1.4, c + 1.4, 9.9, 11.75, WX, { vidrio: VID, marco: PERF, nx: 3, ny: 1 });
    for (const s of [-0.9, 0.9]) {
      ventana('izq', c + s - 0.55, c + s + 0.55, 4.6, 6.4, WX, sim);
      ventana('izq', c + s - 0.55, c + s + 0.55, 12.95, 14.5, WX, sim);
    }
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    const c = 2.5 + i * 4.3;
    ventana('fondo', c - 1.4, c + 1.4, 7.9, 9.7, Z1, { vidrio: VID2, marco: PERF, nx: 3, ny: 1 });
    ventana('fondo', c - 1.4, c + 1.4, 9.9, 11.75, Z1, { vidrio: VID, marco: PERF, nx: 3, ny: 1 });
    for (const s of [-0.9, 0.9]) {
      ventana('fondo', c + s - 0.55, c + s + 0.55, 4.6, 6.4, Z1, sim);
      ventana('fondo', c + s - 0.55, c + s + 0.55, 12.95, 14.5, Z1, sim);
    }
  }
  pano('fondo', 8, 9.2, 0, 2.3, Z1 + 0.02, 'metal', 0x4b4e52);
  ventana('fondo', 11, 14, 1.0, 2.6, Z1, { vidrio: VID, marco: PERF, nx: 3, ny: 1 });

  // ---------- SETBACK TOP VOLUME AND ROOF ----------
  const px0 = 4.2, px1 = 15.8, pz0 = 2.5, pz1 = 17;
  caja(px0, px1, Y4, 17.75, pz0, pz1, 'concreto', OSC2);
  caja(px0 - 0.06, px1 + 0.06, 17.75, 17.85, pz0 - 0.06, pz1 + 0.06, 'liso', 0x24282f);
  techo(px0 + 0.15, px1 - 0.15, pz0 + 0.15, pz1 - 0.15, 17.87, 'concreto', 0x7f8084);
  caja(px0 - 0.1, px0, 16.05, 16.2, pz0 + 1, pz1, 'liso', BLA2);
  aviso('izq', 4.0, 8.0, 17.05, 17.6, px0 - 0.03, 'SE ARRIENDA', { fondo: 0xe6e6e6, tinta: 0xc0302c });
  aviso('izq', 4.0, 8.0, 16.5, 17.05, px0 - 0.03, '316 8591036', { fondo: 0xe6e6e6, tinta: 0x33363c });
  ventana('fondo', 6, 8.5, 16.2, 17.3, pz1, { vidrio: VID, marco: PERF, nx: 2, ny: 1 });
  pano('fondo', 10, 11, Y4 + 0.02, 17.5, pz1 + 0.02, 'metal', 0x5a5d61);
  for (let i = 0; i < 3; i++) {
    caja(6 + i * 3, 7.5 + i * 3, Y4, 16.5, 20, 21.2, 'metal', 0x9a9d9f);
    techo(6.2 + i * 3, 7.3 + i * 3, 20.15, 21.05, 16.52, 'metal', 0x4a4d50);
  }

  // right party wall: thin joints, drainpipe
  caja(X1, X1 + 0.05, 0, Y1, 2.2, 2.3, 'metal', 0xb8b8b4);
  pano('der', Z0, Z1, Y2 - 0.04, Y2 + 0.04, X1 + 0.01, 'liso', BLA2);
  pano('der', Z0, Z1, Y3 - 0.04, Y3 + 0.04, X1 + 0.01, 'liso', BLA2);

  // signs behind the glass of the front bays
  aviso('frente', 12.0, 12.62, 8.4, 8.95, Z0 + D - 0.09, 'Citta', { fondo: 0xd8dcdc, tinta: 0x4a5560 });
  aviso('frente', 15.1, 15.8, 11.05, 11.5, Z0 + D - 0.09, 'SE VENDE', { fondo: 0xbfe0e0, tinta: 0x2a5a66 });
}
