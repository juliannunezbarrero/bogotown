export const medidas = { ancho: 45.9, fondo: 44.4, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xc4b094, BRICK2 = 0xb39f84, BROWN = 0x9a6d42, DARK = 0x35322f, FRAME = 0x4b4d4e;
  const GLASS = 0x7f97a8, GLASS2 = 0xa9bcc6, SHOP = 0x2f383d, CONC = 0xa8a196, ROOF = 0x85827c;
  const RED = 0xb01822;
  const H = 23.3, HT = 25.0, BASE = 6.8, FL = 3.3, WIN = 2.55, N = 5;

  // Oblique wall: s = metres along P->Q, d = outward offset
  function muro(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const tx = dx / L, tz = dz / L, nx = tz, nz = -tx;
    const at = (s, y, d) => [P[0] + tx * s + nx * d, y, P[1] + tz * s + nz * d];
    const F = (a, b, y0, y1, d, m, c) =>
      cuad(at(a, y0, d), at(b, y0, d), at(b, y1, d), at(a, y1, d), m, c);
    const T = (a, b, y, d0, d1, m, c) =>
      cuad(at(a, y, d0), at(b, y, d0), at(b, y, d1), at(a, y, d1), m, c);
    const E = (s, y0, y1, d0, d1, m, c) =>
      cuad(at(s, y0, d0), at(s, y0, d1), at(s, y1, d1), at(s, y1, d0), m, c);
    const B = (a, b, y0, y1, d0, d1, m, c) => {
      F(a, b, y0, y1, d1, m, c);
      T(a, b, y0, d0, d1, m, c); T(a, b, y1, d0, d1, m, c);
      E(a, y0, y1, d0, d1, m, c); E(b, y0, y1, d0, d1, m, c);
    };
    const V = (s, w, y0, y1, d, m, c) => { // vertical mullion
      F(s - w / 2, s + w / 2, y0, y1, d, m, c);
      E(s - w / 2, y0, y1, 0, d, m, c); E(s + w / 2, y0, y1, 0, d, m, c);
    };
    return {L, at, F, T, E, B, V};
  }
  function prisma(p, y0, y1, m, cols, top){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      const mc = Array.isArray(cols) ? cols[i] : cols;
      const mm = Array.isArray(m) ? m[i] : m;
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mm, mc);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', top);
  }

  // ---------- MASSING ----------
  const FA = [0.25, 3.7], FB = [36.95, 0.02];
  const f = muro(FA, FB);
  const S = 28.4; // glazed wing / brick tower joint
  const j = f.at(S, 0, 0), J = [j[0], j[2]];
  prisma([FA, J, [J[0], 17], [0.23, 17]], 0, H, ['liso', 'liso', 'liso', 'ladrillo'], [BROWN, BROWN, BROWN, BRICK2], ROOF);
  prisma([[0.23, 17], [8.5, 17], [8.5, 27.2], [0.2, 27.75]], 0, H, ['liso', 'liso', 'concreto', 'ladrillo'], [BROWN, BROWN, CONC, BRICK2], ROOF);
  prisma([[8.5, 17], [45.48, 17], [43.85, 44.25], [8.5, 44.25]], 0, H, ['liso', 'liso', 'concreto', 'concreto'], [BROWN, BROWN, CONC, CONC], ROOF);
  prisma([[J[0], 8], [32, 8], [32, 17], [J[0], 17]], 0, H, 'liso', BROWN, ROOF);
  prisma([J, FB, [36.42, 8], [J[0], 8]], 0, HT, 'ladrillo', BRICK, ROOF);
  prisma([[39.5, 12.1], [45.8, 11.7], [45.3, 20], [39.5, 20]], 0, HT, 'ladrillo', BRICK, ROOF);
  // low infill of the corner recess
  prisma([[32, 8], [36.42, 8], [36.2, 12.3], [32, 12.3]], 0, 6.2, 'ladrillo', BRICK, ROOF);
  prisma([[32, 12.3], [39.5, 12.1], [39.5, 17], [32, 17]], 0, 6.2, 'ladrillo', BRICK, ROOF);

  // ---------- MAIN FACADE: UPPER FLOORS ----------
  const G0 = 4.6, NP = 20, PW = (S - G0) / NP;
  f.B(0, 0.9, 0, H + 0.8, 0, 0.22, 'ladrillo', BRICK);
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL, y1 = y0 + WIN;
    for (let i = 0; i < NP; i++){
      const a = G0 + i * PW, claro = (i * 7 + k * 5) % 6 === 0 || (i * 3 + k * 4) % 11 === 0;
      f.F(a, a + PW, y0, y1, 0.03, 'vidrio', claro ? GLASS2 : GLASS);
      f.V(a, 0.05, y0, y1, 0.08, 'metal', FRAME);
    }
    f.V(S - 0.04, 0.08, y0, y1, 0.09, 'metal', FRAME);
    for (const h of [0.36, 0.52])
      f.B(G0, S, y0 + WIN * h - 0.03, y0 + WIN * h + 0.03, 0, 0.11, 'metal', FRAME);
    f.B(G0, S, y1, y1 + FL - WIN, 0, 0.13, 'liso', BROWN);
    f.F(G0, S, y0 - 0.02, y0 + 0.05, 0.14, 'metal', FRAME);
  }
  f.B(0.9, S, 6.1, BASE, 0, 0.13, 'liso', BROWN);
  // horizontal louvres at the left end
  f.F(0.9, G0, BASE, H, 0.03, 'liso', 0x26221f);
  for (let y = BASE + 0.1; y < H - 0.1; y += 0.3){
    f.F(0.9, G0, y, y + 0.13, 0.2, 'metal', 0x54443a);
    f.T(0.9, G0, y, 0.03, 0.2, 'metal', 0x3a302a);
  }
  for (const s of [0.95, 2.15, 3.4, G0]) f.V(s, 0.07, BASE, H, 0.17, 'metal', DARK);
  // dark crown and visor
  f.B(0.9, S, H, H + 0.8, -0.25, 0.15, 'metal', DARK);
  f.B(0, S, H + 0.55, H + 0.8, 0, 0.95, 'metal', DARK);

  // ---------- MAIN FACADE: GROUND FLOOR ----------
  f.B(0.9, S, 0, 0.1, 0, 0.12, 'concreto', 0x6d6b67);
  f.F(0.9, S, 0.1, 3.65, 0.03, 'vidrio', SHOP);
  f.F(0.9, S, 4.6, 5.4, 0.03, 'vidrio', 0x2a3034);
  f.F(0.9, S, 5.4, 6.1, 0.03, 'vidrio', 0x66747c);
  f.B(0.9, S, 3.6, 3.72, 0, 0.13, 'metal', 0x5c5a56);
  for (const s of [0.95, 3.2, 5.2, 7.2, 9.4, 12, 14.6, 16.9, 19.1, 20.5, 22.9, 25.2, S - 0.06])
    f.V(s, 0.12, 0.1, 3.65, 0.13, 'metal', 0x5c5a56);
  for (const s of [3.6, 6.3, 9, 11.7, 14.4, 17.1, 19.8, 22.5, 25.2, 27.7]){
    f.V(s, 0.04, 4.6, 6.1, 0.07, 'metal', FRAME);
    // canopy struts
    cuad(f.at(s, 5.45, 0.8), f.at(s + 0.05, 5.45, 0.8), f.at(s + 0.05, 5.95, 0.03), f.at(s, 5.95, 0.03), 'metal', 0x777777);
    cuad(f.at(s, 4.85, 0.8), f.at(s + 0.05, 4.85, 0.8), f.at(s + 0.05, 5.25, 0.03), f.at(s, 5.25, 0.03), 'metal', 0x777777);
  }
  // two continuous thin canopies
  f.B(0.5, S + 0.3, 4.77, 4.85, 0, 0.9, 'metal', 0x45403b);
  f.B(0.5, S + 0.3, 5.38, 5.46, 0, 0.9, 'metal', 0x45403b);
  // frosted transoms
  f.F(12, 20.5, 3.72, 4.65, 0.06, 'vidrio', 0xc3d6d1);
  for (const s of [12, 14.6, 16.9, 19.1]) f.V(s, 0.06, 3.72, 4.7, 0.11, 'metal', FRAME);
  // frosted lower glass
  for (const r of [[1.05, 3.1], [3.3, 5.1], [7.3, 9.3], [9.5, 11.9], [12.1, 14.5], [19.2, 20.4]])
    f.F(r[0], r[1], 0.12, 1.75, 0.05, 'liso', 0x889193);
  // double doors
  for (const r of [[5.2, 7.2], [16.9, 19.1], [22.9, 25.2]]){
    const m = (r[0] + r[1]) / 2;
    f.V(m, 0.05, 0.1, 3.6, 0.09, 'metal', 0x77797a);
    for (const q of [-0.17, 0.13]) f.B(m + q, m + q + 0.04, 0.7, 2.4, 0.03, 0.17, 'metal', 0xc4c6c7);
    f.F(r[0] + 0.08, r[1] - 0.08, 0.1, 0.2, 0.08, 'metal', 0x77797a);
  }
  // Ducati shop: rolled shutter, inner side panel
  f.F(20.58, 22.82, 2.95, 3.6, 0.06, 'metal', 0x272b30);
  f.F(20.58, 20.95, 0.12, 2.95, 0.05, 'liso', 0xa9a9a2);
  f.F(27.65, 28.25, 0.12, 3.55, 0.05, 'concreto', 0x77756e);

  // Signs: axis-aligned text panels backed by a solid block on the oblique wall
  function letrero(s0, s1, y0, y1, d, txt, fondo, tinta){
    const a = f.at(s0, 0, d), b = f.at(s1, 0, d), p = b[2] - 0.03;
    caja(a[0], b[0], y0, y1, p + 0.015, a[2] + 0.02, 'liso', fondo);
    aviso('frente', a[0], b[0], y0, y1, p, txt, {fondo: fondo, tinta: tinta});
  }
  f.B(20.5, S - 0.05, 3.74, 4.56, 0, 0.28, 'liso', RED);
  letrero(20.7, 22.8, 3.84, 4.46, 0.28, 'DUCATI', RED, 0xffffff);
  letrero(26.8, 28.15, 3.92, 4.34, 0.28, 'BOGOTÁ', RED, 0xf3e8e8);
  letrero(25.4, 27.5, 2.85, 3.2, 0.05, 'CAMPIONI DEL MONDO', 0x24282c, 0xffffff);
  rejilla(25.7, 27.3, 1.95, 2.75, 4, 2, (a0, a1, y0, y1) => {
    f.F(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, 0.06, 'liso', 0x9da2a5);
  });
  const VF = 0xcbc8cb;
  f.B(1.0, 11.8, 3.74, 4.6, 0, 0.24, 'liso', VF);
  letrero(2.7, 5.4, 3.82, 4.5, 0.24, 'vitálea', VF, 0x55565c);
  letrero(6.8, 9.3, 3.82, 4.5, 0.24, 'laboratorio clínico', VF, 0xb92348);
  f.F(1.05, 1.6, 3.76, 4.2, 0.26, 'liso', 0xe39a3c);
  f.F(1.3, 1.95, 4.05, 4.56, 0.265, 'liso', 0xc92d62);
  f.F(10.2, 10.75, 4.05, 4.58, 0.26, 'liso', 0xc92d62);
  f.F(10.75, 11.3, 3.76, 4.58, 0.26, 'liso', 0xe2a14b);
  f.F(11.3, 11.78, 3.76, 4.2, 0.26, 'liso', 0x27488f);
  f.F(11.3, 11.78, 4.2, 4.58, 0.26, 'liso', 0xd76a9c);
  // posters
  f.F(3.5, 4.8, 0.5, 3.2, 0.07, 'liso', 0xe3d5dc);
  f.F(3.65, 4.65, 0.8, 1.5, 0.08, 'liso', 0xc92d62);
  letrero(14.75, 16.3, 0.95, 2.1, 0.06, 'SE ARRIENDA LOCAL', 0x5b1722, 0xffffff);
  f.F(14.75, 16.3, 2.1, 2.6, 0.08, 'liso', 0xe6e6e4);
  f.F(15.7, 16.3, 2.1, 2.6, 0.09, 'liso', 0xc52733);
  f.F(14.75, 16.3, 0.45, 0.95, 0.08, 'liso', 0xe6e6e4);

  // ---------- BRICK TOWER ON THE MAIN STREET ----------
  const fe = f.L;
  f.F(S + 0.1, fe - 0.5, 0.95, 3.65, 0.03, 'vidrio', SHOP);
  for (const s of [S + 0.15, S + 2.1, S + 4.1, S + 6.1, fe - 0.5]) f.V(s, 0.08, 0.95, 3.65, 0.09, 'metal', 0x5c5a56);
  f.B(S + 0.1, fe - 0.46, 0.88, 0.98, 0, 0.12, 'metal', 0x5c5a56);
  f.F(S + 0.1, fe - 0.46, 3.65, 4.15, 0.03, 'metal', 0x4a4a47);
  for (let i = 0; i < 5; i++)
    f.B(S + 0.1, fe - 0.46, 3.67 + i * 0.1, 3.71 + i * 0.1, 0, 0.09, 'metal', 0x77756f);
  // corner strip of windows
  const w0 = fe - 2.15, w1 = fe - 0.3;
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL, y1 = y0 + 2.7;
    f.F(w0, w1, y0, y1, 0.03, 'vidrio', GLASS);
    for (let i = 0; i < 4; i++) f.V(w0 + (w1 - w0) * i / 3, 0.05, y0, y1, 0.07, 'metal', FRAME);
    f.B(w0, w1, y0 + 0.9, y0 + 0.95, 0, 0.08, 'metal', FRAME);
    f.B(w0, w1, y0 + 1.35, y0 + 1.4, 0, 0.08, 'metal', FRAME);
    f.B(w0 - 0.05, w1 + 0.05, y0 - 0.12, y0, 0, 0.12, 'concreto', BRICK2);
  }
  // red emblem high on the tower
  for (let i = 0; i < 3; i++){
    const s = S + 3.2 + i * 0.65;
    cuad(f.at(s, 21.2, 0.05), f.at(s + 0.28, 21.2, 0.05), f.at(s + 0.62, 22.9 - i * 0.25, 0.05), f.at(s + 0.34, 22.9 - i * 0.25, 0.05), 'liso', 0xa92832);
  }

  // Tower faces towards the corner, with vertical brick ribs hanging from the top
  const tl = muro(FB, [36.42, 8]);
  const cl = [[1.2, 19], [2.1, 17.8], [3.0, 9.2], [4.4, 17.4], [5.3, 11.4], [6.3, 18.6], [7.2, 11.2]];
  for (const r of cl) tl.B(r[0], r[0] + 0.22, r[1], HT, 0, 0.18, 'ladrillo', BRICK2);
  const tr = muro([39.5, 12.1], [45.8, 11.7]);
  for (const r of [[0.5, 19.6], [1.4, 12.6], [2.4, 17.6], [3.6, 12.4], [4.7, 18.8], [5.6, 15.6]])
    tr.B(r[0], r[0] + 0.22, r[1], HT, 0, 0.18, 'ladrillo', BRICK2);

  // ---------- CORNER RECESS ----------
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL + 0.55;
    ventana('der', 10.4, 15.6, y0, y0 + 1.5, 32, {vidrio: 0x5d6d74, marco: FRAME, nx: 4, ny: 1});
    ventana('frente', 36.7, 38.7, y0 - 0.4, y0 + 1.9, 17, {vidrio: 0x7f979f, marco: FRAME, nx: 2, ny: 2});
  }
  const pg = muro([36.2, 7.9], [39.7, 12.2]);
  pg.B(0, pg.L, 22.7, 23.3, -0.35, 0, 'concreto', 0x9b9282);
  for (const z of [9, 10.2, 11.4]) caja(32, 36.0 + (z - 7.9) * 0.814, 22.85, 23.2, z, z + 0.25, 'concreto', 0x9b9282);
  for (const x of [37.2, 38.4]) caja(x, x + 0.25, 22.85, 23.2, 7.9 + (x - 36.2) * 1.228 + 0.5, 17, 'concreto', 0x9b9282);

  // ---------- SIDE STREET (RIGHT) ----------
  const ts = muro([45.8, 11.7], [45.3, 20]);
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL;
    ts.F(0.4, 2.2, y0, y0 + 2.7, 0.03, 'vidrio', GLASS);
    for (const s of [0.4, 1.3, 2.2]) ts.F(s - 0.03, s + 0.03, y0, y0 + 2.7, 0.05, 'metal', FRAME);
    ts.F(0.4, 2.2, y0 + 0.95, y0 + 1.01, 0.05, 'metal', FRAME);
  }
  ts.F(0.6, 7.8, 0.6, 3.7, 0.03, 'vidrio', SHOP);
  for (const s of [0.6, 3, 5.4, 7.8]) ts.F(s - 0.05, s + 0.05, 0.6, 3.7, 0.05, 'metal', 0x5c5a56);

  const r = muro([45.3, 20], [43.85, 44.25]);
  const RP = 20, r0 = 0.3, r1 = r.L - 0.8, rw = (r1 - r0) / RP;
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL;
    r.F(r0, r1, y0, y0 + WIN, 0.03, 'vidrio', GLASS);
    for (let i = 0; i <= RP; i++) r.F(r0 + i * rw - 0.03, r0 + i * rw + 0.03, y0, y0 + WIN, 0.06, 'metal', FRAME);
    for (const h of [0.36, 0.52]) r.F(r0, r1, y0 + WIN * h - 0.03, y0 + WIN * h + 0.03, 0.065, 'metal', FRAME);
  }
  r.F(r0, r1, 0.15, 3.7, 0.03, 'vidrio', SHOP);
  r.F(r0, r1, 4.5, 6.1, 0.03, 'vidrio', 0x4d5a61);
  r.F(r0, r1, 3.7, 4.5, 0.04, 'metal', 0x4a4640);
  for (let i = 0; i <= 8; i++){
    const s = r0 + (r1 - r0) * i / 8;
    r.F(s - 0.08, s + 0.08, 0, 6.1, 0.06, 'metal', 0x5c5a56);
  }

  // ---------- BACK AND LEFT ----------
  for (let k = 0; k < N; k++){
    const y0 = BASE + k * FL + 0.6;
    rejilla(10, 42.5, y0, y0 + 1.6, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 44.25, {vidrio: 0x6f838e, marco: FRAME, nx: 3, ny: 1});
    }, {margenX: 0.6, margenY: 0});
    ventana('izq', 31, 34, y0, y0 + 1.5, 8.5, {vidrio: 0x6f838e, marco: FRAME, nx: 3, ny: 1});
    ventana('izq', 37.5, 40.5, y0, y0 + 1.5, 8.5, {vidrio: 0x6f838e, marco: FRAME, nx: 3, ny: 1});
  }
  pano('fondo', 12, 16, 0, 3.2, 44.29, 'metal', 0x6b6e70);
  pano('fondo', 36, 37.2, 0, 2.3, 44.29, 'metal', 0x54585a);

  // ---------- ROOF ----------
  r.B(0, r.L, H, H + 0.7, -0.25, 0, 'liso', BROWN);
  const bk = muro([43.85, 44.25], [8.5, 44.25]);
  bk.B(0, bk.L, H, H + 0.7, -0.25, 0, 'concreto', CONC);
  const l2 = muro([8.5, 44.25], [8.5, 27.2]);
  l2.B(0, l2.L, H, H + 0.7, -0.25, 0, 'concreto', CONC);
  const b2 = muro([8.5, 27.2], [0.2, 27.75]);
  b2.B(0, b2.L, H, H + 0.7, -0.25, 0, 'concreto', CONC);
  const l1 = muro([0.2, 27.75], FA);
  l1.B(0, l1.L, H, H + 0.7, -0.25, 0, 'ladrillo', BRICK2);
  // tower parapet caps
  for (const w of [muro(J, FB), tl, muro([36.42, 8], [J[0], 8]), muro([J[0], 8], J),
    tr, ts, muro([45.3, 20], [39.5, 20]), muro([39.5, 20], [39.5, 12.1])])
    w.B(0, w.L, HT, HT + 0.4, -0.25, 0, 'ladrillo', BRICK2);
  // lift and stair cores, plant
  caja(14, 21, H, 26.2, 19, 25, 'ladrillo', BRICK2);
  caja(13.8, 21.2, 26.2, 26.4, 18.8, 25.2, 'concreto', CONC);
  pano('frente', 15, 16, H, 25.4, 18.97, 'metal', 0x55595b);
  caja(31, 36, H, 25.8, 30, 35, 'concreto', CONC);
  for (let i = 0; i < 4; i++) caja(12 + i * 4, 14.2 + i * 4, H, H + 1.3, 34, 36, 'metal', 0x9fa3a4);
  for (let i = 0; i < 3; i++) caja(8 + i * 5, 11 + i * 5, H, H + 0.35, 9, 12, 'vidrio', 0x7d919b);
  caja(24, 24.6, H, H + 0.6, 12, 34, 'metal', 0x8d9091);
}
