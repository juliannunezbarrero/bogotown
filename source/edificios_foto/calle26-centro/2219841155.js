export const medidas = { ancho: 38.9, fondo: 74.2, alto: 13.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65a3e, BRICK2 = 0x9a5138, WHITE = 0xe4e2d8, FRAME = 0xdcdcd4;
  const ROOF = 0x8b8a84, EDGE = 0x55523f, COPE = 0x7a4431;
  const GL = 0xa3adac, GD = 0x3b484f, BLUE = 0x27477f;

  // Street-facade frame: u runs along the oblique facade, n goes inward
  const W = (u, n) => [13.6 + 0.8004 * u - 0.5995 * n, 0.5995 * u + 0.8004 * n];
  const P = (u, n, y) => { const w = W(u, n); return [w[0], y, w[1]]; };

  // Wall face from A to B (left to right as seen from outside)
  function face(A, B){
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    return { L, pt: (a, y, o) => [A[0] + dx * a + dz * o, y, A[1] + dz * a - dx * o] };
  }
  function flat(f, a0, a1, y0, y1, o, mat, col){
    cuad(f.pt(a0, y0, o), f.pt(a1, y0, o), f.pt(a1, y1, o), f.pt(a0, y1, o), mat, col);
  }
  // skip: 'ends' omits the side caps, 'caps' omits top and bottom (used where they are buried in the reveals)
  function bx(f, a0, a1, y0, y1, o0, o1, mat, col, skip){
    flat(f, a0, a1, y0, y1, o1, mat, col);
    if (skip !== 'ends'){
      cuad(f.pt(a0, y0, o0), f.pt(a0, y0, o1), f.pt(a0, y1, o1), f.pt(a0, y1, o0), mat, col);
      cuad(f.pt(a1, y0, o1), f.pt(a1, y0, o0), f.pt(a1, y1, o0), f.pt(a1, y1, o1), mat, col);
    }
    if (skip !== 'caps'){
      cuad(f.pt(a0, y1, o1), f.pt(a1, y1, o1), f.pt(a1, y1, o0), f.pt(a0, y1, o0), mat, col);
      cuad(f.pt(a0, y0, o0), f.pt(a1, y0, o0), f.pt(a1, y0, o1), f.pt(a0, y0, o1), mat, col);
    }
  }
  // Recessed strip window with white mullions
  function opening(f, a0, a1, y0, y1, pane, transom){
    const r = -0.18, m = -0.09;
    const yt = transom ? y0 + (y1 - y0) * 0.34 : y0;
    if (transom) flat(f, a0, a1, y0, yt, r, 'vidrio', GD);
    flat(f, a0, a1, yt, y1, r, 'vidrio', transom ? GL : GD);
    cuad(f.pt(a0, y0, 0), f.pt(a1, y0, 0), f.pt(a1, y0, r), f.pt(a0, y0, r), 'concreto', 0xc9c4b8);
    cuad(f.pt(a0, y1, r), f.pt(a1, y1, r), f.pt(a1, y1, 0), f.pt(a0, y1, 0), 'liso', BRICK2);
    cuad(f.pt(a0, y0, r), f.pt(a0, y0, 0), f.pt(a0, y1, 0), f.pt(a0, y1, r), 'ladrillo', BRICK2);
    cuad(f.pt(a1, y0, 0), f.pt(a1, y0, r), f.pt(a1, y1, r), f.pt(a1, y1, 0), 'ladrillo', BRICK2);
    bx(f, a0, a1, y0, y0 + 0.07, r, m, 'metal', FRAME, 'ends');
    bx(f, a0, a1, y1 - 0.07, y1, r, m, 'metal', FRAME, 'ends');
    if (transom) bx(f, a0, a1, yt - 0.03, yt + 0.03, r, m, 'metal', FRAME, 'ends');
    const n = Math.max(1, Math.round((a1 - a0) / pane));
    for (let i = 0; i <= n; i++){
      const c = a0 + (a1 - a0) * i / n;
      const w = (i % 4 === 0) ? 0.06 : 0.03;
      const b0 = Math.max(a0, c - w), b1 = Math.min(a1, c + w);
      bx(f, b0, b1, y0, y1, r, m, 'metal', FRAME, 'caps');
    }
    bx(f, a0, a1, y0 - 0.07, y0, 0, 0.05, 'concreto', 0xbdb5a6);
  }
  // Wall with real openings
  function wall(f, top, levels, mat, col){
    let y = 0;
    for (const l of levels){
      flat(f, 0, f.L, y, l.y0, 0, mat, col);
      let a = 0;
      for (const o of l.ops){
        flat(f, a, o[0], l.y0, l.y1, 0, mat, col);
        opening(f, o[0], o[1], l.y0, l.y1, l.pane, l.transom);
        a = o[1];
      }
      flat(f, a, f.L, l.y0, l.y1, 0, mat, col);
      y = l.y1;
    }
    flat(f, 0, f.L, y, top, 0, mat, col);
  }
  function top4(q, y, col){
    cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], 'concreto', col);
  }

  // ---------- Main three-storey brick block ----------
  const TOP = 10.1, DECK = 9.7;
  const Q = [W(0.126, 0.2), W(30.6, 0.2), W(28.95, 18), W(-2.39, 5.45)];
  const front = face(Q[0], Q[1]), right = face(Q[1], Q[2]), back = face(Q[2], Q[3]), left = face(Q[3], Q[0]);

  const ribbon = [[0.35, 12.8], [13.5, 15.0], [16.0, 29.9]];
  wall(front, TOP, [
    { y0: 1.95, y1: 2.7, pane: 0.85, transom: false, ops: [[5.2, 8.5], [9.9, 12.6], [20.8, 23.8], [25.2, 28.2]] },
    { y0: 4.15, y1: 5.85, pane: 1.04, transom: true, ops: ribbon },
    { y0: 7.05, y1: 8.7, pane: 1.04, transom: true, ops: ribbon }
  ], 'ladrillo', BRICK);
  wall(left, TOP, [
    { y0: 4.15, y1: 5.85, pane: 0.95, transom: true, ops: [[2.55, 4.45]] },
    { y0: 7.05, y1: 8.7, pane: 0.95, transom: true, ops: [[2.55, 4.45]] }
  ], 'ladrillo', BRICK);
  wall(right, TOP, [
    { y0: 7.05, y1: 8.7, pane: 1, transom: true, ops: [[3, 5], [8, 10], [13, 15]] }
  ], 'ladrillo', BRICK2);
  const b2 = [], b3 = [];
  for (let a = 1.4; a + 2.6 < back.L; a += 4.1){
    b3.push([a, a + 2.4]);
    if (a > 11.5) b2.push([a, a + 2.4]);
  }
  wall(back, TOP, [
    { y0: 4.15, y1: 5.85, pane: 1.2, transom: true, ops: b2 },
    { y0: 7.05, y1: 8.7, pane: 1.2, transom: true, ops: b3 }
  ], 'ladrillo', BRICK2);
  top4(Q, DECK, ROOF);
  for (const f of [front, right, back, left]) bx(f, 0, f.L, TOP - 0.06, TOP + 0.05, -0.22, 0.05, 'concreto', COPE);

  // Pale blue painted plinth
  bx(front, 0, 16.9, 0, 0.35, 0, 0.04, 'liso', 0x8f9fb0);
  bx(front, 19.1, front.L, 0, 0.35, 0, 0.04, 'liso', 0x8f9fb0);
  bx(left, 0, left.L, 0, 0.35, 0, 0.04, 'liso', 0x8f9fb0);

  // Street entrance (hidden by trees in the photos, inferred)
  bx(front, 16.9, 19.1, 0, 2.6, 0, 0.06, 'metal', FRAME);
  flat(front, 17.0, 17.96, 0.1, 2.05, 0.08, 'vidrio', GD);
  flat(front, 18.04, 19.0, 0.1, 2.05, 0.08, 'vidrio', GD);
  flat(front, 17.0, 19.0, 2.13, 2.52, 0.08, 'vidrio', GL);
  bx(front, 16.7, 19.3, 2.7, 2.85, 0, 0.15, 'concreto', 0xc9c4b8);

  // ---------- Institutional sign ----------
  bx(front, 1.4, 4.45, 2.95, 3.85, 0, 0.1, 'liso', BLUE);
  bx(front, 4.45, 8.45, 2.95, 3.85, 0, 0.1, 'liso', 0xeeeeea);
  const S = (pts, col) => cuad(front.pt(pts[0][0], pts[0][1], 0.12), front.pt(pts[1][0], pts[1][1], 0.12),
    front.pt(pts[2][0], pts[2][1], 0.12), front.pt(pts[3][0], pts[3][1], 0.12), 'liso', col);
  S([[4.2, 3.4], [4.65, 3.4], [5.3, 3.83], [4.85, 3.83]], 0xf4f4f0);
  S([[4.6, 3.42], [5.05, 3.42], [5.65, 3.83], [5.2, 3.83]], BLUE);
  S([[4.6, 3.38], [5.2, 2.97], [5.65, 2.97], [5.05, 3.38]], 0xc4382f);
  S([[5.15, 3.31], [5.95, 3.31], [5.95, 3.49], [5.15, 3.49]], 0xe39a35);
  S([[5.6, 3.55], [5.95, 3.55], [5.95, 3.7], [5.6, 3.7]], BLUE);
  const font = {
    I: ['111', '010', '010', '010', '111'], N: ['110', '101', '101', '101', '101'],
    S: ['111', '100', '111', '001', '111'], P: ['111', '101', '111', '100', '100'],
    R: ['110', '101', '110', '101', '101'], A: ['010', '101', '111', '101', '101'],
    D: ['110', '101', '101', '101', '110'], O: ['111', '101', '101', '101', '111']
  };
  const word = 'INSPIRANDO', cw = 0.042, ch = 0.05;
  for (let k = 0; k < word.length; k++){
    const g = font[word[k]];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++){
      if (g[r][c] !== '1') continue;
      const a = 6.2 + (k * 4 + c) * cw, y = 3.72 - r * ch;
      flat(front, a, a + cw, y - ch, y, 0.12, 'liso', 0xb8322c);
    }
  }
  flat(front, 6.2, 7.5, 3.28, 3.35, 0.12, 'liso', BLUE);
  flat(front, 6.2, 7.75, 3.16, 3.21, 0.12, 'liso', 0x777777);
  flat(front, 6.2, 7.2, 3.05, 3.1, 0.12, 'liso', 0x777777);
  flat(front, 8.05, 8.32, 3.45, 3.72, 0.12, 'liso', 0xc4382f);
  flat(front, 8.11, 8.26, 3.51, 3.66, 0.13, 'liso', 0xeeeeea);

  // ---------- Set-back top floor with a low curved roof ----------
  const st = [[0.3, 13.0], [3, 13.36], [5, 13.5], [8, 13.4], [11, 13.12], [14, 12.72], [17.4, 12.2]];
  const h = (u) => {
    if (u <= st[0][0]) return st[0][1];
    for (let i = 1; i < st.length; i++){
      if (u <= st[i][0]){
        const t = (u - st[i - 1][0]) / (st[i][0] - st[i - 1][0]);
        return st[i - 1][1] + t * (st[i][1] - st[i - 1][1]);
      }
    }
    return st[st.length - 1][1];
  };
  const nb = (u) => 5.6 + 0.4 * (u + 1.1);
  const pf = face(W(0, 2.0), W(17, 2.0)); // along = u
  flat(pf, 0.66, 4.2, DECK, 11.9, 0, 'ladrillo', BRICK);
  flat(pf, 4.2, 14.6, DECK, 10.45, 0, 'ladrillo', BRICK);
  flat(pf, 14.6, 17, DECK, 11.9, 0, 'liso', WHITE);
  flat(pf, 0.66, 4.2, 11.9, 12.1, 0, 'liso', WHITE);
  flat(pf, 14.6, 17, 11.9, 12.1, 0, 'liso', WHITE);
  opening(pf, 4.2, 14.6, 10.45, 12.1, 0.87, true);
  // White gable following the roof curve
  const us = [0.66, 3, 5, 8, 11, 14, 17];
  for (let i = 0; i < us.length - 1; i++){
    const a = us[i], b = us[i + 1];
    cuad(P(a, 2, 12.1), P(b, 2, 12.1), P(b, 2, h(b)), P(a, 2, h(a)), 'liso', WHITE);
  }
  // Small round vent on the gable
  bx(pf, 10.4, 10.65, 12.45, 12.7, 0, 0.08, 'metal', 0x66665f);
  // Left, right and rear walls
  const pl = face(W(-1.1, 5.6), W(0.66, 2.0));
  flat(pl, 0, pl.L, DECK, 11.2, 0, 'ladrillo', BRICK);
  cuad(P(-1.1, 5.6, 11.2), P(0.66, 2, 11.2), P(0.66, 2, h(0.66)), P(-1.1, 5.6, 13.0), 'liso', WHITE);
  cuad(P(17, 2, DECK), P(17, nb(17), DECK), P(17, nb(17), h(17)), P(17, 2, h(17)), 'liso', WHITE);
  const ub = [-1.1, 3, 5, 8, 11, 14, 17];
  for (let i = 0; i < ub.length - 1; i++){
    const a = ub[i], b = ub[i + 1];
    cuad(P(b, nb(b), DECK), P(a, nb(a), DECK), P(a, nb(a), h(a)), P(b, nb(b), h(b)), 'liso', WHITE);
  }
  const pb = face(W(17, nb(17)), W(-1.1, 5.6));
  for (let i = 0; i < 4; i++){
    const a = 1.6 + i * 4.4;
    bx(pb, a, a + 2.6, 10.5, 11.9, 0, 0.05, 'metal', FRAME);
    flat(pb, a + 0.08, a + 1.26, 10.58, 11.82, 0.07, 'vidrio', GD);
    flat(pb, a + 1.34, a + 2.52, 10.58, 11.82, 0.07, 'vidrio', GD);
  }
  // Roof sheets with thin dark edges
  const T = 0.14;
  for (let i = 0; i < st.length - 1; i++){
    const a = st[i][0], b = st[i + 1][0], ya = st[i][1], yb = st[i + 1][1];
    const ra = i === 0 ? -1.4 : a;
    const na = nb(ra) + 0.12, nn = nb(b) + 0.12;
    cuad(P(a, 1.6, ya + T), P(b, 1.6, yb + T), P(b, nn, yb + T), P(ra, na, ya + T), 'metal', 0x8d8c80);
    cuad(P(a, 1.6, ya), P(b, 1.6, yb), P(b, nn, yb), P(ra, na, ya), 'liso', 0xbdb9aa);
    cuad(P(a, 1.6, ya), P(b, 1.6, yb), P(b, 1.6, yb + T), P(a, 1.6, ya + T), 'metal', EDGE);
    cuad(P(b, nn, yb), P(ra, na, ya), P(ra, na, ya + T), P(b, nn, yb + T), 'metal', EDGE);
  }
  cuad(P(-1.4, nb(-1.4) + 0.12, 13.0), P(0.3, 1.6, 13.0), P(0.3, 1.6, 13.0 + T), P(-1.4, nb(-1.4) + 0.12, 13.0 + T), 'metal', EDGE);
  cuad(P(17.4, 1.6, 12.2), P(17.4, nb(17.4) + 0.12, 12.2), P(17.4, nb(17.4) + 0.12, 12.2 + T), P(17.4, 1.6, 12.2 + T), 'metal', EDGE);

  // White stair / tank room on the flat roof
  const R = [W(19.5, 7.5), W(23, 7.5), W(23, 11), W(19.5, 11)];
  for (let i = 0; i < 4; i++){
    const f = face(R[i], R[(i + 1) % 4]);
    flat(f, 0, f.L, DECK, 12.3, 0, 'liso', WHITE);
    bx(f, -0.08, f.L + 0.08, 12.2, 12.36, 0, 0.08, 'concreto', 0xa7a49a);
  }
  top4(R, 12.3, ROOF);

  // ---------- Rear wings (not visible from the street, inferred) ----------
  function wing(q, H, sides, mat, col, y0, y1, step){
    for (let i = 0; i < 4; i++){
      const f = face(q[i], q[(i + 1) % 4]);
      const ops = [];
      if (sides[i]) for (let a = 1.2; a + 2.4 < f.L; a += step) ops.push([a, a + 2]);
      const lv = [];
      if (ops.length){
        lv.push({ y0: y0, y1: y1, pane: 1, transom: true, ops: ops });
        if (H > 6) lv.push({ y0: 4.2, y1: 5.8, pane: 1, transom: true, ops: ops });
      }
      wall(f, H, lv, mat, col);
      bx(f, 0, f.L, H - 0.06, H + 0.05, -0.2, 0.03, 'concreto', COPE);
    }
    top4(q, H - 0.35, ROOF);
  }
  wing([[20.83, 23.3], [25.95, 31.7], [23.3, 34.6], [13.4, 31.5]], 6.8, [0, 0, 0, 1], 'ladrillo', BRICK2, 1.1, 2.7, 3.6);
  wing([[13.4, 31.5], [23.3, 34.6], [28.1, 44.95], [18.45, 44.95]], 6.8, [0, 1, 0, 1], 'ladrillo', BRICK2, 1.1, 2.7, 3.6);
  wing([[18.4, 45.0], [28.05, 45.0], [34.75, 59.3], [29.3, 61.3]], 4.2, [0, 1, 0, 0], 'ladrillo', BRICK2, 1.1, 2.7, 4.2);
  wing([[1.8, 51.4], [18.35, 45.2], [31.1, 66.5], [11.3, 73.8]], 4.6, [1, 0, 1, 1], 'ladrillo', BRICK2, 1.2, 3.0, 4.2);
}
