export const medidas = { ancho: 38.9, fondo: 55.6, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const R = Math.SQRT1_2;
  // Oblique frame: s runs along the street edge (left to right), d goes into the lot
  const P = (s, d, y) => [(s + d) * R, y, 25.8 + (d - s) * R];
  const BRICK = 0xb0745a, BRICK2 = 0x9c614b, WHITE = 0xe4e6e4, SHELL = 0xd3d8d9;
  const GLASS = 0x33434a, DARK = 0x22262a, GREY = 0xa9aca8;

  const obox = (s0, s1, d0, d1, y0, y1, m, c, under) => {
    cuad(P(s0,d0,y0), P(s1,d0,y0), P(s1,d0,y1), P(s0,d0,y1), m, c);
    cuad(P(s1,d1,y0), P(s0,d1,y0), P(s0,d1,y1), P(s1,d1,y1), m, c);
    cuad(P(s0,d1,y0), P(s0,d0,y0), P(s0,d0,y1), P(s0,d1,y1), m, c);
    cuad(P(s1,d0,y0), P(s1,d1,y0), P(s1,d1,y1), P(s1,d0,y1), m, c);
    cuad(P(s0,d0,y1), P(s1,d0,y1), P(s1,d1,y1), P(s0,d1,y1), m, c);
    if (under) cuad(P(s0,d0,y0), P(s0,d1,y0), P(s1,d1,y0), P(s1,d0,y0), m, c);
  };
  const front = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0,d,y0), P(s1,d,y0), P(s1,d,y1), P(s0,d,y1), m, c);
  const side = (d0, d1, y0, y1, s, m, c) =>
    cuad(P(s,d0,y0), P(s,d1,y0), P(s,d1,y1), P(s,d0,y1), m, c);

  // ---------- Street wall: brick piers, beam and steel grilles ----------
  const F0 = 0.3, F1 = 0.75, S0 = 0.2, S1 = 36.2, OPEN = 8;
  obox(5.4, OPEN, F0, F1, 0, 2.95, 'ladrillo', BRICK);
  obox(5.75, 7.4, F0 - 0.06, F0 + 0.02, 0.45, 2.8, 'ladrillo', BRICK);
  obox(S0, S1, F0 - 0.08, F1 + 0.05, 2.95, 3.35, 'ladrillo', BRICK2, true);
  obox(S0, S1, F0 - 0.08, F1 + 0.05, 0, 0.42, 'ladrillo', BRICK2);
  const bays = [2.9, 2.9, 2.9, 3.0, 3.0, 2.6, 0.8, 2.6, 2.6];
  const pier = 0.55;
  let total = 0;
  for (const b of bays) total += b;
  const k = (S1 - OPEN - pier * bays.length) / total;
  let s = OPEN;
  for (const b of bays) {
    const w = b * k, e = s + w;
    const n = Math.max(3, Math.round(w / 0.17));
    for (let i = 1; i < n; i++) {
      const c = s + w * i / n;
      front(c - 0.02, c + 0.02, 0.4, 2.97, 0.52, 'metal', DARK);
      side(0.5, 0.54, 0.4, 2.97, c, 'metal', DARK);
    }
    for (const y of [0.6, 1.65, 2.65]) front(s, e, y, y + 0.06, 0.5, 'metal', DARK);
    obox(e, e + pier, F0, F1, 0.4, 2.96, 'ladrillo', BRICK);
    s = e + pier;
  }

  // ---------- Brick gatehouse at the left end ----------
  obox(S0, 5.4, 0.25, 4.6, 0, 6.35, 'ladrillo', BRICK);
  obox(S0, 5.45, 0.2, 4.65, 6.35, 6.6, 'ladrillo', BRICK2, true);
  obox(4.0, 5.45, 0.2, 1.8, 6.6, 6.85, 'ladrillo', BRICK2);
  front(0.5, 3.9, 4.85, 6.05, 0.21, 'metal', 0x3a3f42);
  for (let i = 0; i < 3; i++) front(0.57 + i * 1.11, 1.61 + i * 1.11, 4.92, 5.98, 0.18, 'vidrio', 0x6c8587);
  obox(0.4, 4.0, 0.14, 0.26, 4.7, 4.85, 'ladrillo', BRICK2, true);
  for (const c of [1.5, 2.2, 2.9]) front(c, c + 0.2, 4.3, 4.6, 0.22, 'liso', DARK);
  side(0.8, 3.6, 4.85, 6.05, 0.17, 'vidrio', 0x6c8587);
  side(1.2, 3.8, 4.6, 5.8, 5.43, 'vidrio', GLASS);
  front(1.4, 2.5, 0, 2.2, 4.64, 'metal', 0x4a3a32);

  // ---------- Parabolic shell vaults ----------
  const N = 16;
  const section = (cs, cd, as, ad, hw, h) => {
    const pts = [P(cs - as * hw, cd - ad * hw, 0)];
    for (let i = 0; i <= N; i++) {
      const u = -1 + 2 * i / N;
      const y = h * (0.04 + 0.96 * (1 - u * u));
      pts.push(P(cs + as * u * hw, cd + ad * u * hw, y));
    }
    pts.push(P(cs + as * hw, cd + ad * hw, 0));
    return pts;
  };
  const loft = (A, B, m, c) => {
    for (let i = 0; i < A.length - 1; i++) cuad(A[i], A[i + 1], B[i + 1], B[i], m, c);
  };
  const cap = (A, m, c) => {
    for (let i = 1; i < A.length - 2; i++) {
      const a = A[i], b = A[i + 1];
      cuad([a[0], 0, a[2]], [b[0], 0, b[2]], b, a, m, c);
    }
  };
  // The vault runs from centre c0 to c1; its far end is a recessed glazed parabola
  const vault = (c0, w0, h0, c1, w1, h1, as, ad) => {
    const A = section(c0[0], c0[1], as, ad, w0, h0);
    const B = section(c1[0], c1[1], as, ad, w1, h1);
    loft(A, B, 'liso', SHELL);
    cap(A, 'liso', SHELL);
    const ds = c0[0] - c1[0], dd = c0[1] - c1[1], L = Math.sqrt(ds * ds + dd * dd);
    const is = ds / L, id = dd / L;
    const wi = w1 * 0.86, hi = h1 * 0.9;
    const C = section(c1[0], c1[1], as, ad, wi, hi);
    const D = section(c1[0] + is * 0.55, c1[1] + id * 0.55, as, ad, wi, hi);
    loft(B, C, 'liso', WHITE);
    loft(C, D, 'liso', WHITE);
    cap(D, 'vidrio', GLASS);
    const ms = c1[0] + is * 0.48, md = c1[1] + id * 0.48;
    const strip = (u0, u1, y0, y1) => cuad(
      P(ms + as * u0, md + ad * u0, y0), P(ms + as * u1, md + ad * u1, y0),
      P(ms + as * u1, md + ad * u1, y1), P(ms + as * u0, md + ad * u0, y1), 'liso', WHITE);
    for (const f of [-0.6, -0.3, 0, 0.3, 0.6])
      strip(f * wi - 0.05, f * wi + 0.05, 0, hi * (0.04 + 0.96 * (1 - f * f)));
    for (const g of [0.28, 0.55]) {
      const u = wi * Math.sqrt(1 - (g - 0.04) / 0.96);
      strip(-u, u, g * hi - 0.05, g * hi + 0.05);
    }
  };
  vault([6, 25.5], 5.2, 11, [6, 8], 4.4, 9, 1, 0);
  vault([5.5, 25.3], 5, 10.8, [24, 25.5], 4.4, 8.2, 0, 1);
  vault([6.5, 25], 5.6, 10.8, [-8.2, 27], 6.9, 8.4, 0.389, 0.921);
  vault([6, 24], 5, 10.8, [6.1, 40], 2.3, 6.5, 1, 0);

  // ---------- Low white wing with glazed front ----------
  obox(10.2, 26, 6.6, 13.2, 0, 3.05, 'liso', WHITE);
  obox(10.2, 26.2, 5.3, 13.3, 3.05, 3.35, 'liso', WHITE, true);
  for (let i = 0; i < 7; i++) {
    const a = 10.75 + i * 2.17;
    if (a > 16.5 && a < 23.2) continue;
    front(a, a + 1.8, 0.1, 2.75, 6.56, 'metal', DARK);
    front(a + 0.07, a + 0.86, 0.17, 2.68, 6.52, 'vidrio', GLASS);
    front(a + 0.94, a + 1.73, 0.17, 2.68, 6.52, 'vidrio', GLASS);
  }
  for (let i = 0; i <= 7; i++) {
    const a = 10.5 + i * 2.17;
    if (a > 17 && a < 24) continue;
    cuad(P(a,6.6,0), P(a,6.25,0), P(a,5.4,3.07), P(a,6.6,3.07), 'liso', WHITE);
  }
  for (let i = 0; i < 3; i++) front(19.3 + i * 2.1, 20.8 + i * 2.1, 1.1, 2.4, 13.24, 'vidrio', GLASS);
  // Small white barrel beside the bell tower
  vault([20.3, 13.1], 3, 5.3, [20.3, 5.1], 3, 5.3, 1, 0);

  // Lower continuation behind the tower
  obox(26, 34.4, 10.6, 13.2, 0, 2.9, 'liso', WHITE);
  obox(25.9, 34.6, 10.3, 13.3, 2.9, 3.1, 'liso', GREY, true);
  for (let i = 0; i < 4; i++) {
    front(26.5 + i * 2, 27.9 + i * 2, 0.9, 2.4, 10.56, 'vidrio', GLASS);
    front(26.5 + i * 2, 27.9 + i * 2, 0.8, 0.9, 10.54, 'liso', GREY);
  }

  // ---------- Grey slatted block with clerestory, between wing and church ----------
  obox(10.4, 18.2, 13.2, 21.2, 0, 6, 'concreto', GREY);
  obox(10.3, 18.35, 13.1, 21.3, 6, 6.3, 'liso', 0x75604e, true);
  front(10.7, 17.9, 5.1, 5.85, 13.16, 'vidrio', GLASS);
  side(13.6, 20.8, 5.1, 5.85, 18.24, 'vidrio', GLASS);
  for (let i = 0; i < 6; i++) {
    const a = 11.8 + i * 1.2;
    front(a - 0.04, a + 0.04, 5.1, 5.85, 13.13, 'metal', DARK);
    side(13.5 + i * 1.4, 13.58 + i * 1.4, 5.1, 5.85, 18.27, 'metal', DARK);
  }
  for (let i = 0; i < 8; i++) {
    const y = 3.45 + i * 0.2;
    front(10.5, 18.1, y, y + 0.07, 13.15, 'liso', 0x858985);
    side(13.3, 21.1, y, y + 0.07, 18.25, 'liso', 0x858985);
  }

  // ---------- Parabolic bell tower ----------
  const TC = 29.5, TD = 8, H = 16.5, W = 2.65, HI = H * 0.74, WI = W * 0.6;
  const levels = [], ta = 1 - Math.sqrt(0.26);
  for (let i = 0; i <= 14; i++) {
    const v = i / 14;
    levels.push(ta * (1 - (1 - v) * (1 - v)));
  }
  for (let i = 1; i <= 14; i++) levels.push(ta + (1 - ta) * i / 14);
  const at = t => {
    const y = H * (1 - (1 - t) * (1 - t));
    return { y, o: Math.max(0.05, W * (1 - t)),
      i: y < HI - 0.001 ? WI * Math.sqrt(1 - y / HI) : 0,
      h: 0.75 - 0.45 * y / H };
  };
  for (let j = 0; j < levels.length - 1; j++) {
    const a = at(levels[j]), b = at(levels[j + 1]);
    for (const q of [-1, 1]) {
      for (const f of [-1, 1])
        cuad(P(TC + q*a.i, TD + f*a.h, a.y), P(TC + q*a.o, TD + f*a.h, a.y),
             P(TC + q*b.o, TD + f*b.h, b.y), P(TC + q*b.i, TD + f*b.h, b.y), 'liso', f < 0 ? WHITE : SHELL);
      cuad(P(TC + q*a.o, TD - a.h, a.y), P(TC + q*a.o, TD + a.h, a.y),
           P(TC + q*b.o, TD + b.h, b.y), P(TC + q*b.o, TD - b.h, b.y), 'liso', SHELL);
      if (a.i > 0)
        cuad(P(TC + q*a.i, TD - a.h, a.y), P(TC + q*a.i, TD + a.h, a.y),
             P(TC + q*b.i, TD + b.h, b.y), P(TC + q*b.i, TD - b.h, b.y), 'liso', 0xc3c8ca);
    }
  }
  const top = at(1);
  cuad(P(TC - top.o, TD - top.h, H), P(TC + top.o, TD - top.h, H),
       P(TC + top.o, TD + top.h, H), P(TC - top.o, TD + top.h, H), 'liso', WHITE);
  for (const g of [0.25, 0.41, 0.5, 0.616]) {
    const y = H * g, w = WI * Math.sqrt(1 - y / HI) + 0.15;
    obox(TC - w, TC + w, TD - 0.12, TD + 0.12, y - 0.1, y + 0.1, 'liso', WHITE, true);
  }
  // Three bells hanging from the middle bar
  const bell = (c, r, h) => {
    const y1 = H * 0.5 - 0.08, yt = y1 - 0.12, y0 = yt - h, q = r * 0.45;
    obox(c - 0.04, c + 0.04, TD - 0.04, TD + 0.04, yt - 0.02, y1, 'metal', DARK);
    const lo = [[-r,-r],[r,-r],[r,r],[-r,r]];
    for (let i = 0; i < 4; i++) {
      const a = lo[i], b = lo[(i + 1) % 4], z = q / r;
      cuad(P(c + a[0], TD + a[1], y0), P(c + b[0], TD + b[1], y0),
           P(c + b[0]*z, TD + b[1]*z, yt), P(c + a[0]*z, TD + a[1]*z, yt), 'metal', 0x4b4a43);
    }
    cuad(P(c-q,TD-q,yt), P(c+q,TD-q,yt), P(c+q,TD+q,yt), P(c-q,TD+q,yt), 'metal', 0x4b4a43);
  };
  bell(TC - 0.62, 0.17, 0.32);
  bell(TC, 0.25, 0.48);
  bell(TC + 0.62, 0.17, 0.32);
  // Tower plinth
  obox(TC - 2.9, TC + 2.9, TD - 1, TD + 1, 0, 0.3, 'concreto', GREY);
}
