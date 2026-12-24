export const medidas = { ancho: 34.5, fondo: 40.3, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb48d6b, LAD2 = 0xa67f60, CON = 0xb7b3a8, GRIS = 0x8b8d8b;
  const MARCO = 0x2c2d2e, VID = 0x8fa5b0, OSC = 0x26282a, REJA = 0x35383a;
  const B = 2.4, H = 2.9, N = 6, R = B + H * N, T = R + 1.0;

  // Outline (slightly inset at the lot limits so that frames fit)
  const A = [0.12, 14.05], Bp = [0.12, 26.8], C = [13.2, 26.85], D = [16.6, 28.9],
    E = [23.4, 40.15], F = [34.35, 33.8], G = [28, 22.3], Hp = [28, 18.3],
    I = [34.35, 6.8], J = [33.0, 3.5], K = [27, 0.05], L = [23.4, 0.45],
    M = [16.7, 11.8], Np = [14.1, 14.05];

  // Local frame of a wall: s along it, o outwards
  function marco(P, Q, recto) {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    return { len, recto, P, pt: (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o] };
  }
  function q(w, s0, s1, y0, y1, o, mat, col) {
    cuad(w.pt(s0, y0, o), w.pt(s1, y0, o), w.pt(s1, y1, o), w.pt(s0, y1, o), mat, col);
  }
  // Box on a wall; oa / ob = outer offset at s0 / s1 (wedge if different)
  function bloque(w, s0, s1, y0, y1, oi, oa, ob, mat, col) {
    const a = w.pt(s0, y0, oi), b = w.pt(s1, y0, oi), c = w.pt(s1, y0, ob), d = w.pt(s0, y0, oa);
    const up = p => [p[0], y1, p[2]];
    cuad(a, b, c, d, mat, col);
    cuad(up(a), up(b), up(c), up(d), mat, col);
    cuad(d, c, up(c), up(d), mat, col);
    cuad(a, b, up(b), up(a), mat, col);
    cuad(a, d, up(d), up(a), mat, col);
    cuad(b, c, up(c), up(b), mat, col);
  }
  function vent(w, s0, s1, y0, y1, o, nx) {
    if (w.recto) {
      ventana('frente', w.P[0] + s0, w.P[0] + s1, y0, y1, w.P[1] - o, { vidrio: VID, marco: MARCO, nx: nx || 1, ny: 1 });
      return;
    }
    q(w, s0, s1, y0, y1, o + 0.03, 'metal', MARCO);
    const n = nx || 1, g = 0.07, an = (s1 - s0 - g) / n;
    for (let i = 0; i < n; i++) {
      q(w, s0 + g + i * an, s0 + (i + 1) * an, y0 + g, y1 - g, o + 0.055, 'vidrio', VID);
    }
  }
  function reja(w, s0, s1, y, oa, ob) {
    const tramo = (p0, p1, vert) => {
      const pp = (t, h) => [p0[0] + (p1[0] - p0[0]) * t, y + h, p0[2] + (p1[2] - p0[2]) * t];
      for (const h of [0.2, 0.45, 0.7, 0.95]) {
        const g = h > 0.9 ? 0.07 : 0.035;
        cuad(pp(0, h), pp(1, h), pp(1, h + g), pp(0, h + g), 'metal', REJA);
      }
      for (let i = 0; i <= vert; i++) {
        const t = Math.min(i / vert, 0.98);
        cuad(pp(t, 0), pp(t + 0.02, 0), pp(t + 0.02, 1), pp(t, 1), 'metal', REJA);
      }
    };
    const a = w.pt(s0, 0, oa), b = w.pt(s1, 0, ob);
    tramo(a, b, 3);
    if (oa > 0.15) tramo(w.pt(s0, 0, 0), a, 1);
    if (ob > 0.15) tramo(w.pt(s1, 0, 0), b, 1);
  }

  // cols: {a, b, t:'v' window | 's' slit | 'b' recessed balcony, d: first storey, nx, oa, ob}
  function muro(w, cols, yb, base) {
    const tira = (s0, s1) => {
      if (s1 - s0 < 0.01) return;
      if (base) {
        q(w, s0, s1, 0, B, 0, 'concreto', base);
        q(w, s0, s1, B, T, 0, 'ladrillo', LAD);
      } else q(w, s0, s1, yb, T, 0, 'ladrillo', LAD);
    };
    let s = 0;
    for (const c of cols) {
      const d = c.d || 0;
      if (c.t === 'b') {
        tira(s, c.a);
        s = c.b;
        const y0 = B + d * H, yt = R - 0.35, dp = -1.2;
        if (y0 > yb + 0.01) q(w, c.a, c.b, yb, y0, 0, base ? 'concreto' : 'ladrillo', base || LAD);
        q(w, c.a, c.b, yt, T, 0, 'ladrillo', LAD);
        q(w, c.a, c.b, y0, yt, dp, 'ladrillo', LAD2);
        for (const e of [c.a, c.b]) {
          cuad(w.pt(e, y0, dp), w.pt(e, y0, 0), w.pt(e, yt, 0), w.pt(e, yt, dp), 'ladrillo', LAD2);
        }
        cuad(w.pt(c.a, yt, dp), w.pt(c.b, yt, dp), w.pt(c.b, yt, 0), w.pt(c.a, yt, 0), 'concreto', CON);
        const oa = c.oa === undefined ? 0.6 : c.oa, ob = c.ob === undefined ? 0.6 : c.ob;
        for (let i = d; i < N; i++) {
          const y = B + i * H;
          bloque(w, c.a, c.b, y - 0.38, y + 0.06, dp, oa, ob, 'concreto', CON);
          vent(w, c.a + 0.12, c.b - 0.12, y + 0.08, y + 2.35, dp, 2);
          reja(w, c.a + 0.04, c.b - 0.04, y + 0.06, oa - 0.05, ob - 0.05);
        }
      } else {
        for (let i = d; i < N; i++) {
          const y = B + i * H;
          if (c.t === 's') vent(w, c.a, c.b, y + 1.35, y + 1.95, 0, 2);
          else vent(w, c.a, c.b, y + 0.75, y + 2.35, 0, c.nx || 1);
        }
      }
    }
    tira(s, w.len);
    // coping and inner face of the parapet
    cuad(w.pt(0, T, 0), w.pt(w.len, T, 0), w.pt(w.len, T, -0.35), w.pt(0, T, -0.35), 'concreto', CON);
    q(w, 0, w.len, R, T, -0.35, 'ladrillo', LAD2);
  }

  // Solid cores
  caja(1.5, 12.8, 0, R - 0.05, 16.2, 25.3, 'ladrillo', LAD2);
  caja(17.5, 26, 0, R - 0.05, 14.5, 22, 'ladrillo', LAD2);

  // ---- Left wing, street facade ----
  const wA = marco(A, Np, true);
  const y1 = B + H;
  muro(wA, [
    { a: 0.6, b: 2.3, t: 'v', d: 1 },
    { a: 3.1, b: 4.8, t: 'v', d: 1 },
    { a: 5.6, b: 7.6, t: 'b', d: 1, oa: 0.45, ob: 0.45 },
    { a: 8.5, b: 10.2, t: 'v', d: 1 },
    { a: 11.2, b: 12.9, t: 'v', d: 1 }
  ], y1, null);
  bloque(wA, 2.66, 2.76, 0, T, 0, 0.1, 0.1, 'metal', 0x3a3633);
  // Entrance and garage level
  const z0 = A[1], zi = 15.45;
  caja(0.12, 0.6, 0, y1, z0, zi, 'ladrillo', LAD);
  caja(5.2, 6.2, 0, y1, z0, zi, 'ladrillo', LAD);
  caja(13.2, 14.1, 0, y1, z0, zi, 'ladrillo', LAD);
  caja(6.2, 13.2, 2.35, y1, z0, zi, 'ladrillo', LAD);
  caja(0.6, 5.2, 4.95, y1, z0, zi, 'concreto', CON);
  caja(0.6, 5.2, 0, 0.45, z0 - 0.3, zi, 'concreto', CON);
  caja(0.9, 4.9, 0, 0.25, z0 - 0.7, z0 - 0.3, 'concreto', CON);
  pano('frente', 0.6, 5.2, 0.45, 4.95, zi, 'liso', OSC);
  ventana('frente', 0.65, 2.0, 0.5, 3.0, 14.8, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 2.0, 3.8, 0.5, 3.0, 14.8, { vidrio: 0x708590, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 3.8, 5.15, 0.5, 3.0, 14.8, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 0.65, 5.15, 3.2, 4.9, 14.8, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  caja(0.3, 5.5, 3.0, 3.2, z0 - 1.3, 14.9, 'metal', 0x3b3e40);
  pano('frente', 6.2, 13.2, 0, 2.35, zi - 0.02, 'liso', OSC);
  caja(6.2, 13.2, 2.2, 2.4, z0 - 0.08, z0 + 0.2, 'concreto', CON);
  baranda('frente', 6.2, 13.2, 0, z0 + 0.3, { alto: 1.0, color: REJA, cada: 0.35 });
  ventana('frente', 7.0, 9.6, 3.3, 4.6, z0, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 10.4, 12.7, 3.3, 4.6, z0, { vidrio: VID, marco: MARCO, nx: 3 });

  // ---- Inner corner ----
  muro(marco(Np, M), [{ a: 1.3, b: 2.3, t: 'v' }], 0, null);

  // ---- Oblique front wing, left face ----
  const wM = marco(M, L);
  muro(wM, [
    { a: 0.7, b: 2.8, t: 'b' },
    { a: 3.6, b: 5.5, t: 'v', nx: 2 },
    { a: 6.4, b: 7.1, t: 'v' },
    { a: 7.8, b: 9.9, t: 'b' },
    { a: 10.9, b: 12.5, t: 's' }
  ], 0, 0x9b9c98);
  q(wM, 3.4, 6.6, 0.05, 1.8, 0.03, 'liso', OSC);
  q(wM, 7.6, 12.6, 0.05, 1.8, 0.03, 'liso', OSC);
  bloque(wM, 10.0, 10.3, 0, 1.9, 0, 0.12, 0.12, 'concreto', CON);

  // ---- Tip of the front wing: folded brick and wedge balconies ----
  const wL = marco(L, K);
  muro(wL, [], 0, null);
  bloque(wL, 1.5, 2.2, 0, T, 0, 0.25, 0.25, 'ladrillo', LAD);
  const wK = marco(K, J);
  muro(wK, [{ a: 0.8, b: 4.0, t: 'b', oa: 0.3, ob: 1.45 }], 0, null);
  bloque(wK, 0.6, 4.2, R - 0.2, R + 0.02, 0, 0.5, 1.5, 'metal', 0xa9b0b2);
  vent(wK, 1.0, 3.8, 0.25, 1.9, 0, 3);
  muro(marco(J, I), [], 0, null);

  // ---- Right side of the front wing ----
  const wI = marco(I, Hp);
  muro(wI, [
    { a: 1.3, b: 2.5, t: 's' },
    { a: 3.5, b: 4.9, t: 'b', oa: 0.15, ob: 0.15 },
    { a: 6.0, b: 7.0, t: 'v' },
    { a: 7.8, b: 10.3, t: 'v', nx: 3 },
    { a: 11.2, b: 12.1, t: 'v' }
  ], 0, null);

  // ---- Balcony tower with arched top ----
  const wH = marco(Hp, G);
  muro(wH, [{ a: 0.6, b: 3.4, t: 'b' }], 0, null);
  bloque(wH, 0.3, 3.7, T, 22.3, -0.6, 0, 0, 'ladrillo', LAD);
  const nA = 6, rA = 1.2, yA = R + 0.8;
  q(wH, 2 - rA, 2 + rA, R + 0.1, yA, 0.04, 'vidrio', 0x6d7f88);
  for (let i = 0; i < nA; i++) {
    const t0 = i / nA * Math.PI / 2, t1 = (i + 1) / nA * Math.PI / 2;
    const c0 = rA * Math.cos(t0), c1 = Math.max(0.02, rA * Math.cos(t1));
    const h0 = yA + rA * Math.sin(t0), h1 = yA + rA * Math.sin(t1);
    cuad(wH.pt(2 - c0, h0, 0.04), wH.pt(2 + c0, h0, 0.04), wH.pt(2 + c1, h1, 0.04), wH.pt(2 - c1, h1, 0.04), 'vidrio', 0x6d7f88);
  }

  // ---- Rear wing ----
  const wG = marco(G, F);
  muro(wG, [
    { a: 0.8, b: 3.3, t: 'v', nx: 2 },
    { a: 4.6, b: 5.5, t: 'v' },
    { a: 6.7, b: 8.9, t: 'b' },
    { a: 10.0, b: 11.9, t: 'v', nx: 2 }
  ], 0, null);
  muro(marco(F, E), [
    { a: 1.6, b: 3.4, t: 'v', nx: 2 },
    { a: 5.1, b: 7.5, t: 'b' },
    { a: 9.2, b: 11.0, t: 'v', nx: 2 }
  ], 0, null);
  muro(marco(E, D), [
    { a: 1.5, b: 3.2, t: 'v' },
    { a: 4.4, b: 6.5, t: 'b' },
    { a: 7.7, b: 9.4, t: 'v' },
    { a: 10.5, b: 11.7, t: 'v' }
  ], 0, null);
  muro(marco(D, C), [{ a: 1.4, b: 2.5, t: 'v' }], 0, null);
  muro(marco(C, Bp), [
    { a: 1.2, b: 2.9, t: 'v' },
    { a: 4.1, b: 6.1, t: 'b', oa: 0.45, ob: 0.45 },
    { a: 7.3, b: 9.0, t: 'v' },
    { a: 10.3, b: 12.0, t: 'v' }
  ], 0, null);
  // Party wall
  muro(marco(Bp, A), [], 0, null);

  // ---- Flat roof ----
  const losa = (a, b, c, d) => {
    const p = v => [v[0], R, v[1]];
    cuad(p(a), p(b), p(c), p(d), 'concreto', 0x9a9892);
  };
  losa(A, Bp, C, Np);
  losa(Np, C, D, M);
  losa(M, D, G, Hp);
  losa(L, I, Hp, M);
  losa(L, K, J, I);
  losa(D, E, F, G);

  // ---- Set-back roof volumes ----
  caja(1.5, 13, R, 22.4, 16.6, 24.4, 'liso', GRIS);
  rejilla(1.8, 12.7, R + 0.9, 22.1, 5, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0 + 0.12, a1 - 0.12, b0, b1, 16.6, { vidrio: VID, marco: 0x6f7374, nx: 2 });
  });
  caja(1.3, 13.2, 22.4, 22.55, 16.3, 24.6, 'concreto', CON);
  bloque(wM, 2.5, 10.2, R, 22.3, -10, -2.6, -2.6, 'liso', GRIS);
  for (let i = 0; i < 4; i++) vent(wM, 2.8 + i * 1.85, 4.4 + i * 1.85, R + 0.8, 22.1, -2.6, 2);
  bloque(wG, 2.5, 10.5, R, 22.3, -10, -2.6, -2.6, 'liso', GRIS);
  for (let i = 0; i < 4; i++) vent(wG, 2.8 + i * 1.9, 4.5 + i * 1.9, R + 0.8, 22.1, -2.6, 2);
  caja(18, 22.5, R, 23.25, 16.5, 21.5, 'ladrillo', LAD);
  caja(17.85, 22.65, 23.25, 23.4, 16.35, 21.65, 'concreto', CON);
}
