export const medidas = { ancho: 40.8, fondo: 30.2, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9c3a33, BLANCO = 0xdedcd6, NEGRO = 0x1d1c1c, PERFIL = 0x2b2622;
  const Y1 = 3.65, YB = 19.4, YT = 20.95, YR = 20.3, YG = 3.35;
  const NS = 20, NC = 15, NR = 8, N = NS + NC + NR;

  // ---------- facade path: oblique straight front, curved corner, right side ----------
  const S = [0.2, 15.54], T0 = [26.06, 1.507], T1 = [40.5, 13], E = [40.65, 24.7];
  const V = [];
  for (let i = 0; i < NS; i++) V.push([S[0] + (T0[0] - S[0]) * i / NS, S[1] + (T0[1] - S[1]) * i / NS]);
  const ctl = [[28.04, 0.43], [32.25, 0.14], [36.5, 2.42], [39.28, 6.55], [40.47, 10.5]];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const dens = [T0];
  for (let k = 0; k < 5; k++) {
    const a = k === 0 ? T0 : mid(ctl[k - 1], ctl[k]);
    const b = k === 4 ? T1 : mid(ctl[k], ctl[k + 1]);
    for (let q = 1; q <= 16; q++) {
      const t = q / 16, m = 1 - t;
      dens.push([m * m * a[0] + 2 * m * t * ctl[k][0] + t * t * b[0],
                 m * m * a[1] + 2 * m * t * ctl[k][1] + t * t * b[1]]);
    }
  }
  const acc = [0];
  for (let i = 1; i < dens.length; i++)
    acc.push(acc[i - 1] + Math.hypot(dens[i][0] - dens[i - 1][0], dens[i][1] - dens[i - 1][1]));
  const total = acc[acc.length - 1];
  for (let i = 0; i < NC; i++) {
    const s = total * i / NC;
    let k = 0;
    while (k < acc.length - 2 && acc[k + 1] <= s) k++;
    const t = (s - acc[k]) / (acc[k + 1] - acc[k]);
    V.push([dens[k][0] + (dens[k + 1][0] - dens[k][0]) * t, dens[k][1] + (dens[k + 1][1] - dens[k][1]) * t]);
  }
  for (let i = 0; i <= NR; i++) V.push([T1[0] + (E[0] - T1[0]) * i / NR, T1[1] + (E[1] - T1[1]) * i / NR]);

  const segN = i => {
    const a = V[i], b = V[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
  };
  const NV = [];
  for (let i = 0; i <= N; i++) {
    if (i <= NS) { NV.push(segN(0)); continue; }
    if (i === N) { NV.push(segN(N - 1)); continue; }
    const a = segN(i - 1), b = segN(i), x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z);
    NV.push([x / l, z / l]);
  }
  // point at pane index u, outward offset o
  const P = (u, o) => {
    const c = Math.max(0, Math.min(N, u)), i = Math.min(N - 1, Math.floor(c)), t = c - i;
    const ax = V[i][0] + NV[i][0] * o, az = V[i][1] + NV[i][1] * o;
    const bx = V[i + 1][0] + NV[i + 1][0] * o, bz = V[i + 1][1] + NV[i + 1][1] * o;
    return [ax + (bx - ax) * t, az + (bz - az) * t];
  };
  const cortes = (u0, u1) => {
    const r = [u0];
    for (let i = NS; i <= N; i++) if (i > u0 + 1e-6 && i < u1 - 1e-6) r.push(i);
    r.push(u1);
    return r;
  };
  const strip = (u0, u1, o, y0, y1, mat, col) => {
    const c = cortes(u0, u1);
    for (let k = 0; k < c.length - 1; k++) {
      const a = P(c[k], o), b = P(c[k + 1], o);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const plano = (u0, u1, o0, o1, y, mat, col) => {
    const c = cortes(u0, u1);
    for (let k = 0; k < c.length - 1; k++) {
      const a = P(c[k], o0), b = P(c[k + 1], o0), d = P(c[k + 1], o1), e = P(c[k], o1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [e[0], y, e[1]], mat, col);
    }
  };
  const canto = (u, o0, o1, y0, y1, mat, col) => {
    const a = P(u, o0), b = P(u, o1);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };

  // ---------- solid core ----------
  caja(14, 38, 0, 20, 9.5, 29.5, 'concreto', 0x8b8780);

  // ---------- curtain wall: 5 storeys x 3 rows ----------
  const filas = [];
  let y = Y1;
  for (let f = 0; f < 5; f++) {
    const h = f === 0 ? [0.6, 0.85, 2.3] : [0.75, 0.8, 1.45];
    for (let r = 0; r < 3; r++) { filas.push([y, y + h[r], f, r]); y += h[r]; }
  }
  const claro = (f, i) => {
    if (f === 0) return (i >= 8 && i <= 10) || i === 12 || i === 13 || i === 16 || i === 17 || i === 23;
    if (f === 1) return i === 7 || i === 8 || i === 9 || (i >= 14 && i <= 17) || i === 24;
    if (f === 2) return i === 11 || i === 12 || (i >= 14 && i <= 17) || i === 22 || i === 25;
    if (f === 3) return (i >= 7 && i <= 11) || i === 21 || i === 23;
    return i === 18 || i === 26;
  };
  const tonAlto = [0x4b443d, 0x443f3a, 0x514941, 0x3e3a37, 0x4a4540];
  const tonBajo = [0x3c3835, 0x36332f, 0x423d38];
  const tonOsc = [0x242325, 0x29272a, 0x201f21];
  for (const [a, b, f, r] of filas) {
    for (let i = 0; i < N; i++) {
      const h = i * 7 + f * 13 + r * 3;
      let col;
      if (r === 0) col = f === 0 ? 0x352322 : tonOsc[h % 3];
      else if (r === 1) col = claro(f, i) && f > 0 ? 0x6d6356 : tonBajo[h % 3];
      else if (claro(f, i)) col = h % 2 ? 0x8c7f6c : 0x988a75;
      else if (f === 0 && i < 7) col = 0x64594c;
      else if (f === 1 && i < 7) col = 0x302f33;
      else col = tonAlto[h % 5];
      strip(i, i + 1, 0, a, b, 'vidrio', col);
    }
  }
  for (let k = 1; k < filas.length; k++) {
    const yy = filas[k][0], g = filas[k][3] === 0 ? 0.05 : 0.03;
    strip(0, N, 0.05, yy - g, yy + g, 'metal', PERFIL);
    plano(0, N, 0, 0.05, yy + g, 'metal', PERFIL);
    plano(0, N, 0, 0.05, yy - g, 'metal', PERFIL);
  }
  for (let i = 0; i <= N; i++) {
    const a = Math.max(0, i - 0.022), b = Math.min(N, i + 0.022), c = i === 0 ? ROJO : PERFIL;
    strip(a, i === 0 ? 0.06 : b, 0.065, Y1, YB, 'metal', c);
    canto(a, 0, 0.065, Y1, YB, 'metal', c);
    canto(i === 0 ? 0.06 : b, 0, 0.065, Y1, YB, 'metal', c);
  }

  // ---------- red slab edge, soffit, red crown ----------
  strip(0, N, 0.08, YG, Y1, 'liso', ROJO);
  plano(0, N, 0, 0.08, Y1, 'liso', ROJO);
  plano(0, N, -0.85, 0.08, YG, 'liso', 0xb9aaa2);
  strip(0, N, 0.07, YB, YT, 'liso', ROJO);
  plano(0, N, 0, 0.07, YB, 'liso', 0x6f2a26);
  plano(0, N, -0.25, 0.07, YT, 'liso', 0x7f302b);
  strip(0, N, -0.25, YR, YT, 'liso', 0xa8a49c);

  // ---------- ground floor ----------
  const OW = -0.6, OG = -0.8;
  const muro = (u0, u1) => {
    strip(u0, u1, OW, 0, YG, 'liso', BLANCO);
    strip(u0, u1, OW + 0.02, 0, 0.18, 'liso', 0x9a9892);
  };
  const local = (u0, u1, top, vid, dintel, nx, ny, marco) => {
    strip(u0, u1, OG, 0, top, 'vidrio', vid);
    strip(u0, u1, OW, top, YG, 'liso', dintel);
    plano(u0, u1, OG, OW, top, 'liso', dintel);
    canto(u0, OG, OW, 0, top, 'liso', BLANCO);
    canto(u1, OG, OW, 0, top, 'liso', BLANCO);
    for (let i = 0; i <= nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      strip(Math.max(u0, u - 0.02), Math.min(u1, u + 0.02), OG + 0.04, 0, top, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const v = 0.03 + (top - 0.06) * j / ny;
      strip(u0, u1, OG + 0.045, v - 0.03, v + 0.03, 'metal', marco);
    }
  };
  // lettering stepped along the oblique / curved wall
  const letrero = (txt, u0, u1, y0, y1, o, fondo, tinta) => {
    const n = txt.length;
    for (let k = 0; k < n; k++) {
      if (txt[k] === ' ') continue;
      const a = P(u0 + (u1 - u0) * k / n, o), b = P(u0 + (u1 - u0) * (k + 1) / n, o);
      if (Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]))
        aviso('frente', Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[1], b[1]) - 0.01, txt[k], { fondo, tinta });
      else
        aviso('der', Math.min(a[1], b[1]), Math.max(a[1], b[1]), y0, y1, Math.max(a[0], b[0]) + 0.01, txt[k], { fondo, tinta });
    }
  };

  muro(0.15, 1.2);
  // Bancolombia entrance
  local(1.2, 3.2, 2.45, 0x1b1a1a, NEGRO, 3, 1, 0x3a3835);
  strip(1.2, 1.5, OW + 0.02, 2.45, YG, 'liso', 0xb5322f);
  strip(1.5, 3.2, OW + 0.02, 2.42, 2.5, 'liso', 0xe0b92e);
  letrero('Bancolombia', 1.65, 3.1, 2.72, 3.08, OW + 0.03, NEGRO, 0xffffff);
  // white wall with three small windows
  muro(3.2, 9);
  for (const [a, b] of [[3.6, 4.45], [6.2, 7.1], [7.5, 8.35]]) {
    strip(a - 0.05, b + 0.05, OW + 0.03, 1.13, 2.72, 'metal', 0x2a3436);
    strip(a, b, OW + 0.05, 1.2, 2.65, 'vidrio', 0x2f4c55);
    strip((a + b) / 2 - 0.015, (a + b) / 2 + 0.015, OW + 0.07, 1.2, 2.65, 'metal', 0x2a3436);
    plano(a - 0.05, b + 0.05, OW, OW + 0.1, 1.13, 'liso', 0xc9c6bf);
  }
  // blue shop
  local(9, 11, 2.4, 0x2b3138, 0x1d2640, 4, 2, 0x8d9094);
  strip(9.03, 9.4, OW + 0.03, 1.3, 2.3, 'liso', 0xb93431);
  strip(9.03, 9.4, OW + 0.03, 0.55, 1.3, 'liso', 0xe2c83a);
  strip(9.6, 10.8, OW + 0.03, 2.95, 3.02, 'liso', 0xc8ccd6);
  strip(9.6, 10.4, OW + 0.03, 2.7, 2.76, 'liso', 0xc8ccd6);
  muro(11, 11.2);
  // shop for rent
  local(11.2, 13.7, 3.0, 0x2a2a29, 0x24211f, 3, 2, 0x55524d);
  strip(11.3, 12.05, OG + 0.07, 1.15, 1.95, 'liso', 0xeeece6);
  letrero('ARRIENDA', 11.33, 12.02, 1.35, 1.75, OG + 0.08, 0xeeece6, 0xc22f2c);
  strip(12.55, 13.4, OG + 0.07, 1.1, 1.85, 'liso', 0xeeece6);
  letrero('SE ARRIENDA', 12.6, 13.35, 1.3, 1.65, OG + 0.08, 0xeeece6, 0x222222);
  muro(13.7, 14.2);
  // shop behind a security grille
  local(14.2, 16.4, 2.8, 0x23282a, 0x2a2826, 9, 9, 0x6e7472);
  muro(16.4, 16.55);
  // wide dark shop
  local(16.55, 18.2, 3.0, 0x2c2322, 0x2b2020, 3, 1, 0x3b2c29);
  local(18.2, 20, 3.0, 0x33271f, 0x2b2020, 3, 1, 0x4a372b);
  muro(20, 20.5);
  // Master Golf
  local(20.5, 23.9, 2.35, 0x20231f, 0x24352b, 5, 2, 0x3b4239);
  letrero('MASTER GOLF', 20.7, 23.7, 2.62, 3.18, OW + 0.03, 0x24352b, 0xf0eee4);
  muro(23.9, 24.1);
  // La Valentina
  local(24.1, 26.4, 2.5, 0x37424c, 0x27304a, 4, 2, 0x8a8f95);
  letrero('LA VALENTINA', 24.25, 26.25, 2.75, 3.12, OW + 0.03, 0x27304a, 0xe3b546);
  muro(26.4, 27);
  // right side (inferred, same rhythm)
  local(27, 30, 2.7, 0x2b2f31, 0x3a3836, 4, 2, 0x5c5f60);
  muro(30, 30.6);
  local(30.6, 34, 2.7, 0x2b2f31, 0x3a3836, 5, 2, 0x5c5f60);
  muro(34, 34.6);
  local(34.6, 38, 2.7, 0x292c2e, 0x3a3836, 5, 2, 0x5c5f60);
  muro(38, N);
  for (const [a, b] of [[38.8, 39.7], [40.4, 41.3]]) {
    strip(a - 0.05, b + 0.05, OW + 0.03, 1.13, 2.72, 'metal', 0x2a3436);
    strip(a, b, OW + 0.05, 1.2, 2.65, 'vidrio', 0x2f4c55);
  }

  // "for sale" posters on the glass
  strip(3.12, 3.9, 0.02, 14.95, 15.75, 'liso', 0xc9c5bb);
  letrero('SE VENDE', 3.16, 3.86, 15.3, 15.68, 0.025, 0xc9c5bb, 0x2a2927);
  strip(3.2, 3.82, 0.03, 15.05, 15.2, 'liso', 0x4a4743);
  strip(2.2, 2.75, 0.02, 17.3, 17.75, 'liso', 0xb59a90);
  strip(19.3, 19.8, 0.02, 11.9, 12.8, 'liso', 0xb9b7a4);

  // ---------- white 3D letters on the red crown, around the curve ----------
  const G = {
    M: [[0, 0, 0, 1], [0, 1, .5, .4], [.5, .4, 1, 1], [1, 1, 1, 0]],
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .35, .8, .35]],
    S: [[1, 1, 0, 1], [0, 1, 0, .5], [0, .5, 1, .5], [1, .5, 1, 0], [1, 0, 0, 0]],
    T: [[0, 1, 1, 1], [.5, 1, .5, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, .5, .8, .5], [0, 0, 1, 0]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, .5], [1, .5, 0, .5], [.4, .5, 1, 0]],
    G: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, .5], [1, .5, .5, .5]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    F: [[0, 0, 0, 1], [0, 1, 1, 1], [0, .5, .8, .5]]
  };
  const rot = 'MASTER GOLF';
  for (let k = 0; k < rot.length; k++) {
    const g = G[rot[k]];
    if (!g) continue;
    const u0 = 24.8 + k * 0.52, w = 0.34, y0 = 19.72, h = 0.92;
    for (const [xa, ya, xb, yb] of g) {
      const ua = u0 + xa * w, ub = u0 + xb * w, va = y0 + ya * h, vb = y0 + yb * h;
      const horiz = Math.abs(yb - ya) < 0.01;
      const du = horiz ? 0 : 0.055, dv = horiz ? 0.08 : 0;
      const p = (u, v) => { const q = P(u, 0.11); return [q[0], v, q[1]]; };
      cuad(p(ua - du, va - dv), p(ua + du, va + dv), p(ub + du, vb + dv), p(ub - du, vb - dv), 'liso', 0xf0efeb);
    }
  }

  // ---------- left party wall, back and right notch ----------
  const L = [11.42, 27.8], B1 = [12.35, 30.1], B2 = [39.5, 30.1], B3 = [39.25, 24.85];
  const pared = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  pared(S, L, 0, YT, 'liso', 0xd9d8d3);
  pared(L, B1, 0, YT, 'liso', 0xcfcdc6);
  pared(B1, B2, 0, YT, 'concreto', 0xc9c6be);
  pared(B2, B3, 0, YT, 'liso', 0xcfcdc6);
  pared(B3, E, 0, YT, 'liso', 0xcfcdc6);

  const LL = Math.hypot(L[0] - S[0], L[1] - S[1]);
  const dl = [(L[0] - S[0]) / LL, (L[1] - S[1]) / LL], nl = [-dl[1], dl[0]];
  const Q = (t, o) => [S[0] + dl[0] * t + nl[0] * o, S[1] + dl[1] * t + nl[1] * o];
  const AZUL = 0x3c5680;
  for (const [t0, t1, nx] of [[5, 8, 3], [10.8, 13.8, 3]]) {
    pared(Q(t0 - 0.1, 0.02), Q(t1 + 0.1, 0.02), 7.5, 19.3, 'metal', AZUL);
    const w = (t1 - t0) / nx, h = 11.6 / 12;
    for (let i = 0; i < nx; i++) for (let j = 0; j < 12; j++)
      pared(Q(t0 + i * w + 0.05, 0.04), Q(t0 + (i + 1) * w - 0.05, 0.04),
        7.6 + j * h + 0.04, 7.6 + (j + 1) * h - 0.04, 'vidrio', j % 3 === 0 ? 0x2b2d31 : 0x4b5257);
  }

  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 4.8 : 7.4 + (f - 1) * 3 + 0.95;
    rejilla(13.2, 38.6, y0, y0 + 1.6, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 30.1, { vidrio: 0x3d4144, marco: 0x3a3835, nx: 2, ny: 1, saliente: 0.05 });
    }, { margenX: 0.5, margenY: 0 });
  }
  pano('fondo', 24, 26.2, 0, 2.4, 30.13, 'metal', 0x5d5f60);

  // ---------- roof ----------
  const borde = V.concat([B3, B2, B1, L]);
  const c = [24, 17];
  for (let i = 0; i < borde.length; i += 2) {
    const a = borde[i], b = borde[(i + 1) % borde.length], d = borde[(i + 2) % borde.length];
    cuad([c[0], YR, c[1]], [a[0], YR, a[1]], [b[0], YR, b[1]], [d[0], YR, d[1]], 'concreto', 0x8f8c86);
  }

  // round water tank / stair tower with telecom antennas
  const cx = 11.85, cz = 16, R = 2.6, TT = 25.5, K = 12;
  const pt = (k, r) => [cx + r * Math.cos(k * Math.PI * 2 / K), cz + r * Math.sin(k * Math.PI * 2 / K)];
  for (let k = 0; k < K; k++) {
    pared(pt(k, R), pt(k + 1, R), YR, TT, 'liso', 0xd3cfc2);
    pared(pt(k, R + 0.04), pt(k + 1, R + 0.04), TT - 0.3, TT, 'liso', 0xbab6aa);
    pared(pt(k, R), pt(k + 1, R), 26.45, 26.53, 'metal', 0x8d9093);
    pared(pt(k, R), pt(k + 1, R), 25.95, 26.01, 'metal', 0x8d9093);
  }
  for (let k = 0; k < K; k += 2) {
    const a = pt(k, R + 0.04), b = pt(k + 1, R + 0.04), d = pt(k + 2, R + 0.04);
    cuad([cx, TT, cz], [a[0], TT, a[1]], [b[0], TT, b[1]], [d[0], TT, d[1]], 'concreto', 0x6d6b67);
  }
  caja(cx - 1.4, cx + 1.4, TT, TT + 0.55, cz - 1.2, cz + 1.2, 'metal', 0x3b3f41);
  for (let k = 0; k < K; k++) {
    const a = pt(k, R), top = 27.4 + (k * 5 % 4) * 0.45;
    caja(a[0] - 0.05, a[0] + 0.05, 24.3, top, a[1] - 0.05, a[1] + 0.05, 'metal', 0x9a9da0);
    if (k % 3 !== 1) {
      const b = pt(k, R + 0.2);
      caja(b[0] - 0.17, b[0] + 0.17, top - 2.0, top + 0.15, b[1] - 0.13, b[1] + 0.13, 'liso', 0xc3c6c6);
    } else {
      caja(a[0] - 0.2, a[0] + 0.2, top - 0.9, top - 0.4, a[1] - 0.15, a[1] + 0.15, 'metal', 0x74797c);
    }
  }
  caja(cx + 1.2, cx + 1.27, TT, 31.5, cz - 0.6, cz - 0.53, 'metal', 0x85898c);
  caja(cx + 0.6, cx + 0.67, TT, 30.1, cz - 1.0, cz - 0.93, 'metal', 0x85898c);
  caja(cx - 0.9, cx - 0.8, TT, 28.6, cz - 0.8, cz - 0.7, 'metal', 0x85898c);

  // small white vent and roof hatch
  caja(28, 28.8, YR, 23, 8, 8.8, 'liso', 0xdad9d5);
  caja(28.37, 28.42, 23, 23.9, 8.37, 8.42, 'metal', 0x85898c);
  caja(24, 28, YR, 22.3, 21, 25, 'liso', 0xc6c3bb);
}
