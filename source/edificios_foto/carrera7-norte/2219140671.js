export const medidas = { ancho: 82.6, fondo: 43.0, alto: 39.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5714f, LAD2 = 0xa86546, JUNTA = 0x8f563d;
  const CON = 0x8d8472, CON2 = 0xa39a88, MARCO = 0x4a4038, METAL = 0x5a5d5e, TECHO = 0x8a7468;
  const VID = [0x8fa3ad, 0x6d818e, 0xa9b6ba, 0x5b6f80, 0x97a8ac];
  const FH = 2.75, N = 11, C = 0.983, S = 0.1853;

  function torre(t){
    const { ox, oz, v0, fb, r1, r1v, r2, vb, base, link, r3, k } = t;
    const fa = 4.95, l1 = 2.65, l1v = -4.2, l2 = 0.15;
    const top = base + N * FH, top1 = top - FH;
    const P = (u, y, v) => [ox + C * u + S * v, y, oz - S * u + C * v];

    // vertical quad on a face of the rotated tower, d = outward offset
    function Q(f, a0, a1, y0, y1, p, d, m, c){
      if (f === 'f') cuad(P(a0, y0, p - d), P(a1, y0, p - d), P(a1, y1, p - d), P(a0, y1, p - d), m, c);
      else if (f === 'b') cuad(P(a1, y0, p + d), P(a0, y0, p + d), P(a0, y1, p + d), P(a1, y1, p + d), m, c);
      else if (f === 'l') cuad(P(p - d, y0, a1), P(p - d, y0, a0), P(p - d, y1, a0), P(p - d, y1, a1), m, c);
      else cuad(P(p + d, y0, a0), P(p + d, y0, a1), P(p + d, y1, a1), P(p + d, y1, a0), m, c);
    }
    function H(u0, u1, v0_, v1_, y, m, c){
      cuad(P(u0, y, v0_), P(u1, y, v0_), P(u1, y, v1_), P(u0, y, v1_), m, c);
    }
    function box(u0, u1, y0, y1, a, b, m, c){
      Q('f', u0, u1, y0, y1, a, 0, m, c);
      Q('b', u0, u1, y0, y1, b, 0, m, c);
      Q('l', a, b, y0, y1, u0, 0, m, c);
      Q('r', a, b, y0, y1, u1, 0, m, c);
      H(u0, u1, a, b, y1, m, c);
    }
    function win(f, a0, a1, y0, y1, p, n){
      Q(f, a0, a1, y0, y1, p, 0.025, 'metal', MARCO);
      Q(f, a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, p, 0.05, 'vidrio', VID[(n + k) % 5]);
    }

    // ---------- front volume: two brick bays and a concrete centre ----------
    const W = fb - fa;
    const c0 = fa + W * 0.335, c1 = c0 + W * 0.28;
    const rec = 0.35, vf = v0 + 0.15, vg = vf + rec;
    const fin = 1.05, vr = v0 + 2.3;

    function bahia(a0, a1, izquierda){
      box(a0, a1, 0, top, vg, 0.4, 'ladrillo', LAD);
      const p = 0.38;
      box(a0, a0 + p, 0, top, vf, vg, 'ladrillo', LAD);
      box(a1 - p, a1, 0, top, vf, vg, 'ladrillo', LAD);
      const b0 = a0 + p, b1 = a1 - p;
      let prev = 0;
      for (let i = 0; i <= N; i++){
        const y = base + i * FH;
        const s = i === N ? top : y + 0.72;
        Q('f', b0, b1, prev, s, vf, 0, 'ladrillo', LAD);
        H(b0, b1, vf, vg, s, 'ladrillo', LAD2);
        if (i > 0) H(b0, b1, vf, vg, prev, 'ladrillo', LAD2);
        if (i === N) break;
        const h = y + 2.35;
        let g0 = b0, g1 = b1;
        if (i === N - 1){
          // top storey: small square window beside a shorter picture window
          const w = 1.5;
          const q0 = izquierda ? b0 : b1 - w, q1 = q0 + w;
          Q('f', q0, q1, s, h, vf, 0, 'ladrillo', LAD);
          const e = izquierda ? q1 : q0;
          Q(izquierda ? 'r' : 'l', vf, vg, s, h, e, 0, 'ladrillo', LAD2);
          win('f', q0 + 0.4, q0 + 1.05, s + 0.7, h - 0.1, vf, i);
          if (izquierda) g0 = q1; else g1 = q0;
        }
        Q('f', g0, g1, s, h, vg, 0.04, 'vidrio', VID[(i * 3 + k + (izquierda ? 0 : 2)) % 5]);
        const m = g0 + (g1 - g0) * (izquierda ? 0.3 : 0.7);
        Q('f', m - 0.035, m + 0.035, s, h, vg, 0.07, 'metal', MARCO);
        Q('f', g0, g1, s, s + 0.08, vg, 0.07, 'metal', MARCO);
        prev = h;
      }
    }
    bahia(fa, c0, true);
    bahia(c1, fb, false);

    // concrete fins that rise above the roof as chimneys with sloped tops
    function aleta(a0, a1){
      const z0 = v0, z1 = v0 + 2.7, yf = top + 2.8, yb = top + 2.1;
      Q('f', a0, a1, 0, yf, z0, 0, 'concreto', CON);
      Q('b', a0, a1, 0, yb, z1, 0, 'concreto', CON);
      for (const u of [a0, a1])
        cuad(P(u, 0, z0), P(u, 0, z1), P(u, yb, z1), P(u, yf, z0), 'concreto', CON);
      cuad(P(a0, yf, z0), P(a1, yf, z0), P(a1, yb, z1), P(a0, yb, z1), 'concreto', 0x5e584e);
      Q('f', a0 + 0.2, a1 - 0.2, yf - 0.6, yf - 0.2, z0, 0.03, 'liso', 0x3a3631);
    }
    aleta(c0, c0 + fin);
    aleta(c1 - fin, c1);

    // recessed centre with curved balconies
    const d0 = c0 + fin, d1 = c1 - fin, dm = (d1 - d0) / 4;
    box(c0, c1, 0, top, vr, 0.4, 'ladrillo', LAD2);
    Q('f', d0 + 0.2, d1 - 0.2, 0, 2.6, vr, 0.05, 'vidrio', 0x4c5a62);
    for (let i = 0; i < N; i++){
      const y = base + i * FH;
      if (i === N - 1){
        // glazed top storey on a concrete slab
        const vt = v0 + 0.9;
        Q('f', d0, d1, y - 0.35, y + 0.15, v0 + 0.2, 0, 'concreto', CON2);
        H(d0, d1, v0 + 0.2, vr, y - 0.35, 'concreto', CON);
        H(d0, d1, v0 + 0.2, vr, y + 0.15, 'concreto', CON2);
        Q('f', d0, d1, y + 0.15, y + 2.3, vt, 0, 'vidrio', 0x7d919c);
        Q('f', d0, d1, y + 2.3, top, vt, 0, 'ladrillo', LAD2);
        H(d0, d1, vt, vr, top, 'concreto', TECHO);
        for (let j = 1; j < 4; j++)
          Q('f', d0 + j * dm - 0.03, d0 + j * dm + 0.03, y + 0.15, y + 2.3, vt, 0.03, 'metal', MARCO);
        for (let j = 0; j < 3; j++)
          Q('f', d0, d1, y + 0.4 + j * 0.3, y + 0.45 + j * 0.3, v0 + 0.25, 0, 'metal', METAL);
        continue;
      }
      Q('f', d0 + 0.1, d1 - 0.1, y + 0.1, y + 2.3, vr, 0.05, 'vidrio', i % 2 ? 0x46545c : 0x5e6e76);
      Q('f', (d0 + d1) / 2 - 0.05, (d0 + d1) / 2 + 0.05, y + 0.1, y + 2.3, vr, 0.08, 'metal', MARCO);
      if (i === N - 2) continue; // tall void under the top storey
      const f0 = v0 + 0.75, f1 = v0 + 0.22, f2 = v0 + 0.04;
      const us = [d0, d0 + dm, d1 - dm, d1], vs = [f0, f1, f1, f0];
      us.splice(2, 0, (d0 + d1) / 2); vs.splice(2, 0, f2);
      for (let j = 0; j < 4; j++)
        cuad(P(us[j], y - 0.25, vs[j]), P(us[j + 1], y - 0.25, vs[j + 1]),
             P(us[j + 1], y + 0.75, vs[j + 1]), P(us[j], y + 0.75, vs[j]), 'concreto', CON2);
      for (const yy of [y - 0.25, y + 0.05]){
        H(d0, d1, f0, vr, yy, 'concreto', CON);
        cuad(P(us[0], yy, vs[0]), P(us[1], yy, vs[1]), P(us[3], yy, vs[3]), P(us[4], yy, vs[4]), 'concreto', CON);
      }
    }

    // ---------- first side steps, one storey lower ----------
    box(l1, fa, 0, top1, l1v, 0.4, 'ladrillo', LAD);
    box(fb, r1, 0, top1, r1v, 0.4, 'ladrillo', LAD);
    // ---------- rear block with a curved roof falling to the back ----------
    const yMin = top - 2.2, yF = top + 0.9;
    box(l2, r2, 0, yMin, 0, vb, 'ladrillo', LAD);
    Q('f', l2, r2, yMin, yF, 0, 0, 'ladrillo', LAD);
    const SEG = 7;
    const yc = q => q < 0.2 ? yF : yF - (yF - yMin) * Math.pow((q - 0.2) / 0.8, 1.7);
    for (let j = 0; j < SEG; j++){
      const q0 = j / SEG, q1 = (j + 1) / SEG;
      const a = q0 * vb, b = q1 * vb, ya = yc(q0), yb = yc(q1);
      for (const u of [l2, r2])
        cuad(P(u, yMin, a), P(u, yMin, b), P(u, yb, b), P(u, ya, a), 'ladrillo', LAD);
      cuad(P(l2, ya, a), P(r2, ya, a), P(r2, yb, b), P(l2, yb, b), 'concreto', TECHO);
    }
    // lift and stair housing, flues
    const um = (l2 + r2) / 2;
    box(um - 2.6, um + 2.6, yMin, top + 2.4, 2.6, 6.8, 'ladrillo', LAD2);
    box(um + 3.6, um + 4.4, yMin, top + 3.1, 2.2, 3.0, 'concreto', CON);
    box(um + 3.45, um + 4.55, top + 3.1, top + 3.3, 2.05, 3.15, 'concreto', 0x6a6358);
    box(um - 5.2, um - 4.5, yMin, top + 2.3, 3.0, 3.7, 'ladrillo', LAD2);

    if (link) box(-0.5, l1, 0, top1, -3, -0.2, 'ladrillo', LAD);
    if (r3) box(r2, r3, 0, top1 - FH, 10.2, vb, 'ladrillo', LAD2);

    // ---------- windows of the steps, sides and back ----------
    for (let i = 0; i < N; i++){
      const y = base + i * FH, s = y + 0.75, h = y + 2.3;
      if (i < N - 1){
        win('f', l1 + 0.25, fa - 0.12, s, h, l1v, i);
        win('f', fb + 0.12, r1 - 0.25, s, h, r1v, i + 2);
        if (link) win('f', 0.3, l1 - 0.6, s, h, -3, i + 1);
      }
      const alto = i >= N - 2;
      if (!link || i === N - 1)
        win('f', alto ? l2 + 0.2 : l1 - 1.3, l1 - 0.15, s, h, 0, i + 1);
      win('f', r1 + 0.12, alto ? r2 - 0.15 : Math.min(r1 + 1.25, r2 - 0.2), s, h, 0, i + 3);

      // small side windows
      const cols = [[1.6, 2.4, 0.9], [3.5, 3.95, 1.2], [7.6, 8.5, 0.9], [9.1, 9.5, 0.9]];
      for (let j = 0; j < 4; j++){
        if (i === N - 1 && j > 0) continue;
        const q = cols[j];
        win('l', q[0], q[1], y + q[2], y + 2.15, l2, i + j);
        win('r', q[0], q[1], y + q[2], y + 2.15, r2, i + j + 1);
      }
      // slab joints in the brick
      if (i > 0){
        const f = r3 ? 10.2 : vb;
        Q('l', 0, vb, y - 0.05, y + 0.04, l2, 0.015, 'ladrillo', JUNTA);
        Q('r', 0, f, y - 0.05, y + 0.04, r2, 0.015, 'ladrillo', JUNTA);
        Q('l', vf, l1v, y - 0.05, y + 0.04, fa, 0.015, 'ladrillo', JUNTA);
        Q('r', vf, r1v, y - 0.05, y + 0.04, fb, 0.015, 'ladrillo', JUNTA);
        Q('l', l1v, 0, y - 0.05, y + 0.04, l1, 0.015, 'ladrillo', JUNTA);
        Q('r', r1v, 0, y - 0.05, y + 0.04, r1, 0.015, 'ladrillo', JUNTA);
      }
      // back facade
      if (i < N - 1){
        const bw = (r2 - l2) / 4;
        for (let j = 0; j < 4; j++){
          const a = l2 + j * bw, w = j === 1 || j === 2 ? 2.8 : 1.7;
          win('b', a + (bw - w) / 2, a + (bw + w) / 2, s, h - 0.05, vb, i + j * 2);
        }
      }
    }
    // projecting penthouse sills on the second steps
    const yp = base + (N - 1) * FH;
    box(r1, r2 - 0.05, yp - 0.1, yp + 0.6, -0.7, 0, 'ladrillo', LAD2);
    H(r1, r2 - 0.05, -0.7, 0, yp - 0.1, 'concreto', CON2);
    // rear entrance
    Q('b', um - 1.5, um + 1.5, 0, 2.5, vb, 0.05, 'vidrio', 0x4c5a62);
    box(um - 2, um + 2, 2.6, 2.85, vb - 0.1, vb + 0.12, 'concreto', CON2);
    return P;
  }

  torre({ ox: 0, oz: 12, v0: -8.2, fb: 20.7, r1: 23.1, r1v: -4.0, r2: 25.25, vb: 13.95, base: 4.0, link: false, r3: 0, k: 0 });
  const P2 = torre({ ox: 27.6, oz: 21.2, v0: -8.8, fb: 18.6, r1: 21.35, r1v: -4.6, r2: 22.6, vb: 13.2, base: 4.8, link: true, r3: 24.7, k: 1 });
  const P3 = torre({ ox: 55.0, oz: 29.7, v0: -8.75, fb: 18.6, r1: 21.35, r1v: -4.6, r2: 22.6, vb: 13.1, base: 5.5, link: false, r3: 24.7, k: 3 });

  // ---------- brick link joining the second and third towers at the lot's neck ----------
  const yl = 29.5;
  // solid core that enters both towers
  caja(53.95, 55.95, 0, yl - 0.2, 29.44, 29.58, 'ladrillo', LAD2);
  // outer skin, with its corners exactly on the walls of both towers
  const a = y => P2(24.7, y, 12.64), b = y => P3(1.2, y, 0);
  const c = y => P3(0.15, y, 0), d = y => P2(24.7, y, 13.2);
  cuad(a(0), b(0), b(yl), a(yl), 'ladrillo', LAD2);
  cuad(c(0), d(0), d(yl), c(yl), 'ladrillo', LAD2);
  cuad(a(yl), b(yl), c(yl), d(yl), 'concreto', TECHO);
}
