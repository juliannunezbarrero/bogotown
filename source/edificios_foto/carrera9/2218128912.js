export const medidas = { ancho: 24, fondo: 24, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f4b3d, BR2 = 0x84443a, CR = 0xe6dfcd, WH = 0xf0eee6, DK = 0x1f1f22;
  const GL = 0x93a5ae, CU = 0xc3cbc8, SOF = 0xd8cfb4, ROOF = 0x7d6a60;
  const S = 3.6, H = 2.7, HF = 12.7, HR = 14.3, HB = 12.4;

  // oblique facade system: s along the facade, t depth into the lot
  const P = (s, t) => [s * 0.921 - t * 0.389, 0.1 + s * 0.389 + t * 0.921];
  const v = (p, y) => [p[0], y, p[1]];

  // wall frame from A to B (left to right seen from outside); d = outward distance
  const marco = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, q: (a, d) => [A[0] + ux * a + uz * d, A[1] + uz * a - ux * d] };
  };
  const rect = (F, a0, a1, y0, y1, d, m, c) => {
    const a = F.q(a0, d), b = F.q(a1, d);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
  };
  const muro = (A, B, y0, hA, hB, m, c) => cuad(v(A, y0), v(B, y0), v(B, hB), v(A, hA), m, c);
  const plano = (a, b, c, d, y, m, col) => cuad(v(a, y), v(b, y), v(c, y), v(d, y), m, col);
  const prisma = (pts, y0, y1, m, c, ct) => {
    for (let i = 0; i < 4; i++) muro(pts[i], pts[(i + 1) % 4], y0, y1, y1, m, c);
    plano(pts[0], pts[1], pts[2], pts[3], y1, m, ct === undefined ? c : ct);
    if (y0 > 0.01) plano(pts[0], pts[1], pts[2], pts[3], y0, m, c);
  };
  const obox = (s0, s1, t0, t1, y0, y1, m, c, ct) =>
    prisma([P(s0, t0), P(s1, t0), P(s1, t1), P(s0, t1)], y0, y1, m, c, ct);
  const bar = (F, a0, a1, y0, y1, d0, d1, m, c) =>
    prisma([F.q(a0, d1), F.q(a1, d1), F.q(a1, d0), F.q(a0, d0)], y0, y1, m, c);
  const win = (F, a0, a1, y0, y1, n, vid, sill, ny) => {
    rect(F, a0, a1, y0, y1, 0.02, 'metal', DK);
    rect(F, a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, 0.04, 'vidrio', vid);
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      rect(F, a - 0.03, a + 0.03, y0, y1, 0.055, 'metal', DK);
    }
    for (let j = 1; j < (ny || 1); j++) {
      const y = y0 + (y1 - y0) * j / ny;
      rect(F, a0, a1, y - 0.02, y + 0.02, 0.055, 'metal', DK);
    }
    if (sill) bar(F, a0 - 0.06, a1 + 0.04, y0 - 0.17, y0, 0, 0.09, 'concreto', CR);
  };

  // ---------- key points of the plan ----------
  const X = 23.9;
  const A0 = P(0, 0), A0b = [0, 2.27], C1 = P(23.7, 2), C2 = [23.5, 12.47];
  const R0 = [0, 7.27], R1 = [23.5, 17.2], R1b = [X, 17.2];
  const B0 = [0, 12.15], B1 = [X, 22.25];

  // ---------- ground floor, set back under the overhang ----------
  const G = [[0, 0.97], P(15.6, 0.8), P(15.6, 2.6), P(23.7, 2.6), [23.1, 12.93], [23.1, 21.95]];
  for (let i = 0; i < 5; i++) muro(G[i], G[i + 1], 0, S, S, 'ladrillo', BR2);
  muro([0, 0.97], A0b, 0, S, S, 'ladrillo', BR);

  // soffits
  plano(A0, P(15.6, 0), P(15.6, 2), A0b, S, 'liso', SOF);
  plano(P(15.6, 1.5), P(23.7, 1.5), P(23.7, 3), P(15.6, 3), S, 'liso', SOF);
  plano(C1, C2, [23, 13.6], [20.6, 12.3], S, 'liso', SOF);
  plano([23, 12.3], C2, R1, [23, 17.2], S, 'liso', SOF);
  plano([23, 17.2], R1b, B1, [23, 21.87], S, 'liso', SOF);

  // ---------- upper volume ----------
  muro(A0, P(15.6, 0), S, HF, HF, 'ladrillo', BR);
  muro(P(15.6, 0), P(15.6, 2), S, HF, HF, 'ladrillo', BR);
  muro(A0b, A0, S, HF, HF, 'ladrillo', BR);
  plano(A0, P(15.6, 0), P(15.6, 2), A0b, HF, 'concreto', ROOF);
  obox(15.6, 23.7, 1.5, 2, S, HF, 'ladrillo', BR, ROOF);
  muro(C1, C2, S, HF, HF, 'ladrillo', BR);
  muro(C2, R1, S, HF, HR, 'ladrillo', BR);
  muro(R1, R1b, S, HR, HR, 'ladrillo', BR);
  muro(R1b, B1, S, HR, HB, 'ladrillo', BR);
  muro(B1, B0, 0, HB, HB, 'ladrillo', BR);
  muro(R0, A0b, 0, HR, HF, 'ladrillo', BR);
  muro(B0, R0, 0, HB, HR, 'ladrillo', BR);
  // pitched roof, ridge parallel to the facade
  cuad(v(A0b, HF), v(C1, HF), v(R1, HR), v(R0, HR), 'concreto', ROOF);
  cuad(v(C1, HF), v(C2, HF), v(R1, HR), v(R1, HR - 0.01), 'concreto', ROOF);
  cuad(v(R0, HR), v(R1b, HR), v(B1, HB), v(B0, HB), 'concreto', ROOF);

  // ---------- low rear volume with glazed terrace ----------
  const D0 = [0, 21.9], D1 = [X, 23.9];
  muro(B1, D1, 0, 4.8, 4.8, 'ladrillo', BR);
  muro(D1, D0, 0, 4.8, 4.8, 'ladrillo', BR);
  muro(D0, B0, 0, 4.8, 4.8, 'ladrillo', BR);
  plano(B0, B1, D1, D0, 4.8, 'concreto', 0x938a80);
  const T1 = [18, 23.4], T0 = [18, 19.76];
  const FT1 = marco(B1, D1), FT2 = marco(D1, T1), FT3 = marco(T1, T0);
  win(FT1, 0, FT1.L, 4.8, 6.2, 3, GL, false, 2);
  win(FT2, 0, FT2.L, 4.8, 6.2, 6, GL, false, 2);
  win(FT3, 0, FT3.L, 4.8, 6.2, 4, GL, false, 2);
  plano(T0, B1, D1, T1, 6.2, 'metal', 0x4a4038);

  // ---------- projecting bays ----------
  const bahia = (s0, s1, tf, wrap, tb, n, col) => {
    if (tb > tf + wrap + 0.01) obox(s0, s1, tf + wrap, tb, S, HF + 0.15, 'ladrillo', BR, ROOF);
    obox(s0, s1, tf, tf + wrap, S + 3 * H, HF + 0.15, 'ladrillo', BR, ROOF);
    obox(s0 - 0.03, s1 + 0.03, tf - 0.03, tf + wrap, HF + 0.15, HF + 0.2, 'metal', 0x8b8780);
    const f = marco(P(s0 + 0.04, tf + 0.06), P(s1 - 0.04, tf + 0.06));
    const r = marco(P(s1 - 0.04, tf + 0.06), P(s1 - 0.04, tf + wrap));
    const l = marco(P(s0 + 0.04, tf + wrap), P(s0 + 0.04, tf + 0.06));
    for (let j = 0; j < 3; j++) {
      const y = S + H * j;
      obox(s0 - 0.03, s1 + 0.03, tf - 0.04, tf + wrap, y, y + 0.95, 'concreto', col);
      obox(s0 - 0.08, s1 + 0.08, tf - 0.09, tf + wrap, y + 0.93, y + 1.08, 'concreto', col);
      const vid = j === 2 ? GL : CU;
      win(f, 0, f.L, y + 1.08, y + H, n, vid, false);
      win(r, 0, r.L, y + 1.08, y + H, 2, vid, false);
      win(l, 0, l.L, y + 1.08, y + H, 2, vid, false);
    }
  };
  bahia(4.57, 7.57, -1.95, 0.9, 0, 3, CR);
  bahia(11.1, 15.6, -1.15, 0.9, 0, 4, WH);
  bahia(19.2, 23.7, 0.98, 0.52, 1.5, 3, WH);

  // terracotta water spouts
  const F = marco(P(0, 0), P(15.6, 0));
  bar(F, 0.9, 1.0, 12.3, 12.4, 0, 0.45, 'liso', 0xc0623a);
  bar(F, 9.8, 9.9, 12.3, 12.4, 0, 0.45, 'liso', 0xc0623a);
  const M = marco(P(15.6, 1.5), P(23.7, 1.5));
  bar(M, 0.5, 0.6, 12.3, 12.4, 0, 0.45, 'liso', 0xc0623a);

  // ---------- upper windows ----------
  const FW = marco(C1, C2), FA = marco(C2, R1), FB = marco(R1b, B1), BK = marco(B1, B0);
  for (let j = 0; j < 3; j++) {
    const y = S + H * j, vid = j === 1 ? GL : CU;
    win(F, 1.0, 4.2, y + 1.2, y + 2.65, 3, vid, true);
    win(F, 8.7, 10.7, y + 1.2, y + 2.65, 2, CU, true);
    win(M, 0.25, 0.95, y + 1.55, y + 2.4, 2, GL, true);
    win(M, 1.5, 3.0, y + 1.2, y + 2.65, 2, CU, true);
    // corner window wrapping onto the right side
    win(FW, FW.L - 0.85, FW.L, y + 1.4, y + 2.8, 1, vid, true);
    win(FA, 0, 2.4, y + 1.4, y + 2.8, 3, vid, true);
    win(FB, 2.35, FB.L - 0.08, y + 1.4, y + 2.8, 4, CU, true);
    // slits in the step of the side facade
    ventana('frente', 23.57, 23.84, y + 1.5, y + 2.5, 17.2, { vidrio: GL, marco: DK, grosor: 0.04 });
    for (let i = 0; i < 7; i++) {
      const a = 1.2 + i * 3.55;
      win(BK, a, a + 2.1, y + 1.45, y + 2.6, 2, i % 2 ? CU : GL, true);
    }
  }

  // ---------- building name in raised white letters ----------
  const font = {
    S: '111100111001111', A: '111101111101101', N: '111101101101101', T: '111010010010010',
    M: '101111111101101', O: '111101101101111', I: '010010010010010', C: '111100100100111'
  };
  const txt = 'SANTA MONICA', px = 0.036;
  for (let i = 0; i < txt.length; i++) {
    const g = font[txt[i]];
    if (!g) continue;
    for (let k = 0; k < 15; k++) {
      if (g[k] !== '1') continue;
      const a = 1.4 + (i * 4 + k % 3) * px, y = 4.2 - Math.floor(k / 3) * px;
      rect(M, a, a + px, y - px, y, 0.02, 'liso', 0xf4f1e8);
    }
  }

  // ---------- ground floor openings ----------
  const G1 = marco(P(0, 0.8), P(15.6, 0.8));
  win(G1, 0.6, 2.8, 1.3, 3.3, 3, CU, false);
  win(G1, 3.0, 5.4, 1.3, 3.3, 6, GL, false, 5);
  win(G1, 7.3, 8.2, 2.4, 3.3, 2, GL, true);
  win(G1, 8.8, 10.0, 1.6, 3.3, 4, CU, true, 4);
  win(G1, 11.6, 12.9, 1.5, 3.3, 4, CU, true, 4);
  win(G1, 13.6, 15.1, 1.3, 3.3, 2, GL, false);
  const G2 = marco(P(15.6, 2.6), P(23.7, 2.6));
  win(G2, 0.3, 1.0, 1.5, 3.3, 1, GL, false);
  win(G2, 1.5, 3.4, 1.0, 3.4, 4, 0x4c5558, false);
  win(G2, 4.3, 5.2, 1.7, 3.45, 1, GL, false);
  win(G2, 5.3, 7.9, 1.7, 3.45, 9, CU, false, 2);
  obox(19.1, 19.6, 1.75, 2.6, 0, S, 'ladrillo', BR);
  obox(16.75, 17.0, 2.3, 2.6, 1, S, 'ladrillo', BR);

  // ---------- entrance steps, landing and stepped parapets ----------
  for (let i = 0; i < 5; i++) {
    obox(15.9, 19.1, 0.5 + i * 0.3, 2.6, i * 0.2, (i + 1) * 0.2, 'ladrillo', 0x8a5a4c, 0x9b7566);
  }
  const pretil = (s0, s1) => {
    const t = [0.35, 0.65, 1.7, 2.6], h = [0.95, 0.95, 1.85, 1.85];
    muro(P(s0, t[0]), P(s1, t[0]), 0, h[0], h[0], 'ladrillo', BR);
    muro(P(s0, t[3]), P(s1, t[3]), 0, h[3], h[3], 'ladrillo', BR);
    for (let i = 0; i < 3; i++) {
      const a = P(s0, t[i]), b = P(s0, t[i + 1]), c = P(s1, t[i + 1]), d = P(s1, t[i]);
      muro(a, b, 0, h[i], h[i + 1], 'ladrillo', BR);
      muro(d, c, 0, h[i], h[i + 1], 'ladrillo', BR);
      const e = P(s0 - 0.04, t[i]), f = P(s0 - 0.04, t[i + 1]);
      const g = P(s1 + 0.04, t[i + 1]), k = P(s1 + 0.04, t[i]);
      const u = 0.08;
      cuad(v(e, h[i] + u), v(f, h[i + 1] + u), v(g, h[i + 1] + u), v(k, h[i] + u), 'concreto', 0xb59c88);
      cuad(v(e, h[i] - 0.02), v(f, h[i + 1] - 0.02), v(f, h[i + 1] + u), v(e, h[i] + u), 'concreto', 0xb59c88);
      cuad(v(k, h[i] - 0.02), v(g, h[i + 1] - 0.02), v(g, h[i + 1] + u), v(k, h[i] + u), 'concreto', 0xb59c88);
    }
    muro(P(s0 - 0.04, t[0]), P(s1 + 0.04, t[0]), h[0] - 0.02, h[0] + 0.08, h[0] + 0.08, 'concreto', 0xb59c88);
  };
  pretil(15.6, 15.9);
  pretil(19.1, 19.4);

  // ---------- planters with geraniums ----------
  const TIERRA = 0x4b3a2c, V1 = 0x3f6b2c, V2 = 0x55843a, ROJO = 0xd8372f;
  obox(19.4, 23.7, 1.0, 2.6, 0, 0.9, 'liso', WH);
  obox(19.4, 23.7, 0.97, 2.6, 0.9, 1.6, 'ladrillo', BR, TIERRA);
  const w0 = [21.3, 11.25], w1 = [23.45, 12.48], w2 = [23.1, 12.95], w3 = [20.85, 11.75];
  prisma([w0, w1, w2, w3], 0, 0.9, 'liso', WH);
  prisma([w0, w1, w2, w3], 0.9, 1.6, 'ladrillo', BR, TIERRA);
  obox(0.6, 6.4, 0.0, 0.8, 0, 1.1, 'ladrillo', BR, TIERRA);
  obox(10.6, 15.4, 0.0, 0.8, 0, 1.05, 'ladrillo', BR, TIERRA);
  const flores = (s0, n, paso, t0, t1, y) => {
    for (let i = 0; i < n; i++) {
      const s = s0 + i * paso, h = 0.32 + 0.13 * ((i * 5) % 3);
      const q = t0 + 0.08 * ((i * 2) % 3);
      obox(s, s + paso * 0.92, q, t1, y, y + h, 'liso', i % 2 ? V1 : V2);
      const f = marco(P(s, q), P(s + paso, q));
      rect(f, 0.12, 0.22, y + h - 0.16, y + h - 0.06, 0.02, 'liso', ROJO);
      rect(f, 0.34, 0.43, y + h - 0.28, y + h - 0.19, 0.02, 'liso', ROJO);
    }
  };
  flores(19.6, 7, 0.57, 1.08, 1.8, 1.6);
  flores(0.8, 9, 0.6, 0.08, 0.6, 1.1);
  flores(13.2, 3, 0.6, 0.08, 0.6, 1.05);

  // ---------- right side ground floor: windows and garage ----------
  const GS = marco([23.1, 12.93], [23.1, 21.95]);
  win(GS, 2.7, 3.2, 2.0, 3.1, 1, GL, true);
  win(GS, 4.6, 6.7, 2.0, 3.45, 6, CU, true, 3);
  win(GS, 7.0, 8.9, 2.0, 3.45, 6, CU, true, 3);
  rect(GS, 4.5, 6.9, 0, 1.65, 0.02, 'metal', 0x141416);
  for (let i = 0; i <= 12; i++) {
    const a = 4.5 + i * 0.2;
    rect(GS, a - 0.02, a + 0.02, 0, 1.65, 0.05, 'metal', 0x3a3a3e);
  }
  for (let j = 0; j < 4; j++) rect(GS, 4.5, 6.9, 0.1 + j * 0.5, 0.15 + j * 0.5, 0.06, 'metal', 0x3a3a3e);
  caja(23.1, 23.85, 0, 1.0, 17.1, 17.35, 'liso', WH);
  caja(23.1, 23.85, 0, 0.8, 19.95, 21.9, 'liso', WH);
  caja(23.1, 23.85, 0.8, 1.3, 19.95, 21.9, 'ladrillo', BR);
  caja(23.2, 23.75, 1.3, 1.65, 20.05, 21.8, 'liso', V1);

  // ---------- rear ground floor ----------
  const FD = marco(D1, D0);
  for (let i = 0; i < 6; i++) {
    const a = 1.4 + i * 3.8;
    win(FD, a, a + 2.2, 1.2, 2.7, 2, GL, true);
  }
}
