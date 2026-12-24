export const medidas = { ancho: 30.6, fondo: 20.8, alto: 12.9 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2c5a40, VERDE2 = 0x244c36, BLANCO = 0xdedcd4, LAD = 0xb8735a, LAD2 = 0xc48a70;
  const CONC = 0xa39888, LAMINA = 0x625a54, OSC = 0x1d1f1e, VID = 0x49565c, BEIGE = 0xb39a74, MARCO = 0x4a4038;

  // ---------- oblique face helpers: s along the face, y up, o outward ----------
  const cara = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, d: [dx / L, dz / L], n: [dz / L, -dx / L] };
  };
  const P = (f, s, y, o) => [f.a[0] + f.d[0] * s + f.n[0] * o, y, f.a[1] + f.d[1] * s + f.n[1] * o];
  const plano = (f, s0, s1, y0, y1, o, m, c) =>
    cuad(P(f, s0, y0, o), P(f, s1, y0, o), P(f, s1, y1, o), P(f, s0, y1, o), m, c);
  const bloque = (f, s0, s1, y0, y1, o0, o1, m, c) => {
    plano(f, s0, s1, y0, y1, o1, m, c);
    cuad(P(f, s0, y1, o1), P(f, s1, y1, o1), P(f, s1, y1, o0), P(f, s0, y1, o0), m, c);
    cuad(P(f, s0, y0, o0), P(f, s1, y0, o0), P(f, s1, y0, o1), P(f, s0, y0, o1), m, c);
    cuad(P(f, s0, y0, o0), P(f, s0, y0, o1), P(f, s0, y1, o1), P(f, s0, y1, o0), m, c);
    cuad(P(f, s1, y0, o1), P(f, s1, y0, o0), P(f, s1, y1, o0), P(f, s1, y1, o1), m, c);
  };
  const vent = (f, s0, s1, y0, y1, op) => {
    const g = op.g || 0.12, sal = op.sal || 0.07, mc = op.marco, hc = op.hoja || MARCO;
    bloque(f, s0, s1, y1 - g, y1, 0, sal, 'liso', mc);
    bloque(f, s0, s1, y0, y0 + g, 0, sal, 'liso', mc);
    bloque(f, s0, s0 + g, y0 + g, y1 - g, 0, sal, 'liso', mc);
    bloque(f, s1 - g, s1, y0 + g, y1 - g, 0, sal, 'liso', mc);
    const a = s0 + g, b = s1 - g, c = y0 + g, d = y1 - g, nx = op.nx || 1, ny = op.ny || 1;
    for (let i = 0; i < nx; i++) {
      const col = op.cols ? op.cols[i % op.cols.length] : VID;
      plano(f, a + (b - a) * i / nx, a + (b - a) * (i + 1) / nx, c, d, 0.02, 'vidrio', col);
    }
    for (let i = 1; i < nx; i++) {
      const s = a + (b - a) * i / nx;
      plano(f, s - 0.03, s + 0.03, c, d, 0.035, 'metal', hc);
    }
    for (let j = 1; j < ny; j++) {
      const y = c + (d - c) * j / ny;
      plano(f, a, b, y - 0.025, y + 0.025, 0.035, 'metal', hc);
    }
    if (op.bv) for (let i = 1; i < op.bv; i++) {
      const s = a + (b - a) * i / op.bv;
      plano(f, s - 0.014, s + 0.014, c, d, 0.055, 'metal', op.bc || BLANCO);
    }
    if (op.bh) for (let j = 1; j < op.bh; j++) {
      const y = c + (d - c) * j / op.bh;
      plano(f, a, b, y - 0.014, y + 0.014, 0.057, 'metal', op.bc || BLANCO);
    }
  };
  // diagonal lattice inside a rectangle
  const rombos = (f, a, b, c, d, n, o, w, col) => {
    const W = b - a, H = d - c, paso = W / n;
    for (let sg = 0; sg < 2; sg++) {
      for (let k = -Math.ceil(H / paso); k < n; k++) {
        const t0 = Math.max(0, -k * paso), t1 = Math.min(H, W - k * paso);
        if (t1 - t0 < 0.03) continue;
        let sA = k * paso + t0, sB = k * paso + t1;
        if (sg) { sA = W - sA; sB = W - sB; }
        cuad(P(f, a + sA, c + t0, o), P(f, a + sA, c + t0 + w, o),
             P(f, a + sB, c + t1, o), P(f, a + sB, c + t1 - w, o), 'metal', col);
      }
    }
  };
  // wall with one truly recessed opening
  const muroHueco = (f, s0, s1, y0, y1, a, b, c, d, prof, m, col) => {
    plano(f, s0, a, y0, y1, 0, m, col);
    plano(f, b, s1, y0, y1, 0, m, col);
    plano(f, a, b, y0, c, 0, m, col);
    plano(f, a, b, d, y1, 0, m, col);
    plano(f, a, b, c, d, -prof, 'liso', OSC);
    cuad(P(f, a, c, 0), P(f, b, c, 0), P(f, b, c, -prof), P(f, a, c, -prof), 'concreto', 0x6b6a62);
    cuad(P(f, a, d, 0), P(f, b, d, 0), P(f, b, d, -prof), P(f, a, d, -prof), 'liso', 0x2b2927);
    cuad(P(f, a, c, 0), P(f, a, c, -prof), P(f, a, d, -prof), P(f, a, d, 0), 'liso', 0x33403a);
    cuad(P(f, b, c, 0), P(f, b, c, -prof), P(f, b, d, -prof), P(f, b, d, 0), 'liso', 0x33403a);
  };
  const tapa = (pts, y, m, c) => cuad(...pts.map(p => [p[0], y, p[1]]), m, c);

  // ---------- 1. GREEN FRONT HOUSE (oblique, 3 storeys) ----------
  const B = (u, v) => [14.7 + 0.9869 * u - 0.1614 * v, 0.1614 * u + 0.9869 * v];
  const E = [27.4, 12.8], H = [13.25, 9.3];
  const niveles = [[0, 2.8, 0.55], [2.8, 5.6, 0.3], [5.6, 8.2, 0.1]];
  const fr = [], de = [], at = [], iz = [];
  const YF = 8.2, YB = 7.6;
  niveles.forEach(([y0, y1, v], i) => {
    const G = B(0.05, v), F = B(15.85, v);
    fr.push(cara(G, F)); de.push(cara(F, E)); at.push(cara(E, H)); iz.push(cara(H, G));
    const yb = i === 2 ? YB : y1;
    if (i < 2) plano(fr[i], 0, fr[i].L, y0, y1, 0, 'liso', VERDE);
    cuad(P(de[i], 0, y0, 0), P(de[i], de[i].L, y0, 0), P(de[i], de[i].L, yb, 0), P(de[i], 0, y1, 0), 'ladrillo', LAD);
    plano(at[i], 0, at[i].L, y0, yb, 0, 'ladrillo', LAD);
    cuad(P(iz[i], 0, y0, 0), P(iz[i], iz[i].L, y0, 0), P(iz[i], iz[i].L, y1, 0), P(iz[i], 0, yb, 0), 'ladrillo', LAD);
    tapa([G, F, E, H], y0 + 0.01, 'concreto', CONC);
  });
  const W = fr[0].L;
  // white slab edges under each overhanging storey
  bloque(fr[1], 0, W, 2.68, 2.93, -0.28, 0.07, 'liso', BLANCO);
  bloque(fr[2], 0, W, 5.48, 5.75, -0.23, 0.07, 'liso', BLANCO);

  // ground floor
  const f0 = fr[0], f1 = fr[1], f2 = fr[2];
  vent(f0, 0.13 * W, 0.243 * W, 0.92, 2.35, { marco: BLANCO, g: 0.15, nx: 3, cols: [0x8f8078, VID, 0x6d6b68], bv: 10, bh: 5 });
  // door
  const p0 = 0.332 * W, p1 = 0.436 * W;
  bloque(f0, p0, p0 + 0.13, 0, 2.48, 0, 0.08, 'liso', BLANCO);
  bloque(f0, p1 - 0.13, p1, 0, 2.48, 0, 0.08, 'liso', BLANCO);
  bloque(f0, p0 + 0.13, p1 - 0.13, 2.36, 2.48, 0, 0.08, 'liso', BLANCO);
  plano(f0, p0 + 0.13, p1 - 0.13, 0, 2.36, 0.02, 'metal', 0x2b6142);
  bloque(f0, p0 + 0.13, p0 + 0.23, 0, 2.36, 0.02, 0.045, 'metal', VERDE2);
  bloque(f0, p1 - 0.23, p1 - 0.13, 0, 2.36, 0.02, 0.045, 'metal', VERDE2);
  plano(f0, p0 + 0.27, p1 - 0.27, 1.72, 2.24, 0.03, 'liso', 0x6f6a48);
  rombos(f0, p0 + 0.27, p1 - 0.27, 1.72, 2.24, 7, 0.04, 0.03, 0x3b5a3c);
  bloque(f0, p0 + 0.3, p0 + 0.35, 0.98, 1.14, 0.02, 0.09, 'metal', 0x1f2a24);
  bloque(f0, p0 + 0.7, p0 + 0.98, 2.52, 2.62, 0, 0.03, 'liso', 0x35423c);
  // lattice window and barred window
  const l0 = 0.451 * W, l1 = 0.578 * W;
  vent(f0, l0, l1, 0.72, 2.35, { marco: BLANCO, g: 0.15, nx: 3, cols: [0xa8705c, VID, 0x9a6a58] });
  rombos(f0, l0 + 0.15, l1 - 0.15, 0.87, 2.2, 5, 0.055, 0.035, BLANCO);
  vent(f0, 0.682 * W, 0.77 * W, 0.8, 2.25, { marco: BLANCO, g: 0.13, nx: 2, cols: [0x7f8784], bv: 9, bh: 3 });
  // meter, grilles, downpipes
  bloque(f0, 0.283 * W, 0.302 * W, 1.32, 1.68, 0, 0.13, 'metal', 0x4c5d50);
  plano(f0, 0.287 * W, 0.298 * W, 1.45, 1.62, 0.135, 'vidrio', 0x7b817c);
  bloque(f0, 0.292 * W, 0.297 * W, 1.68, 2.7, 0, 0.06, 'metal', VERDE2);
  bloque(f0, 0.292 * W, 0.295 * W, 0, 1.32, 0, 0.05, 'metal', VERDE2);
  bloque(f0, 0.44 * W, 0.446 * W, 0, 2.7, 0, 0.09, 'metal', VERDE2);
  plano(f0, 0.46 * W, 0.53 * W, 0.25, 0.45, 0.02, 'metal', 0x26302b);
  plano(f0, 0.635 * W, 0.65 * W, 0.3, 0.5, 0.02, 'metal', 0x3a2e28);
  bloque(f0, 0.645 * W, 0.656 * W, 2.4, 2.55, 0, 0.12, 'metal', 0x3a332e);
  bloque(f0, W - 0.2, W - 0.1, 0, 2.7, 0, 0.1, 'metal', 0x2a322e);

  // second floor
  vent(f1, 0.08 * W, 0.232 * W, 4.13, 5.12, { marco: BLANCO, g: 0.12, nx: 3, cols: [BEIGE, 0xc0a880, BEIGE], hoja: 0x6b5a40 });
  vent(f1, 0.355 * W, 0.543 * W, 4.02, 5.1, { marco: BLANCO, g: 0.12, nx: 4, cols: [VID, 0x8a5a48, 0x8a5a48, 0x59615f], hoja: 0x6f675c });
  vent(f1, 0.562 * W, 0.65 * W, 4.02, 5.1, { marco: BLANCO, g: 0.13, nx: 2, cols: [0x343c40], bv: 7, bh: 4 });
  vent(f1, 0.748 * W, 0.95 * W, 4.0, 5.08, { marco: BLANCO, g: 0.13, nx: 4, cols: [0x3e4648, 0xa04a4c, 0x8b8c8c, 0x4a5254], hoja: 0x57483a });
  // green drain pipe under the upper slab
  bloque(f1, 0.515 * W, 0.98 * W, 5.27, 5.39, 0, 0.14, 'metal', VERDE2);
  bloque(f1, 0.508 * W, 0.516 * W, 5.27, 5.5, 0, 0.16, 'metal', VERDE2);
  bloque(f1, 0.5 * W, 0.512 * W, 5.13, 5.25, 0, 0.14, 'metal', 0x4a3426);

  // third floor, with the open recessed bay
  const h0 = 0.458 * W, h1 = 0.622 * W;
  muroHueco(f2, 0, W, 5.6, YF, h0, h1, 6.68, 7.78, 1.3, 'liso', VERDE);
  bloque(f2, h0 + 0.12, h0 + 0.8, 6.68, 6.93, -0.65, -0.1, 'liso', 0xb9b8b2);
  bloque(f2, h0 + 0.95, h0 + 1.5, 6.68, 6.85, -0.8, -0.2, 'liso', 0x80766c);
  for (let i = 1; i < 5; i++) {
    const s = h0 + (h1 - h0) * i / 5;
    bloque(f2, s - 0.03, s + 0.03, 7.68, 7.78, -1.3, -0.05, 'liso', 0x6b5a48);
  }
  const vA = 0.055 * W, vB = 0.205 * W, vM = vA + (vB - vA) * 0.66;
  vent(f2, vA, vM + 0.04, 6.62, 7.62, { marco: 0x3c2f2a, g: 0.07, ny: 5, cols: [0x9a9d9a], hoja: 0x6d6a64 });
  vent(f2, vM, vB, 6.62, 7.62, { marco: 0x3c2f2a, g: 0.07, nx: 3, ny: 4, cols: [0x4d5557, 0x8b918f, 0x454c4e], hoja: 0x3c2f2a });
  vent(f2, 0.283 * W, 0.362 * W, 6.7, 7.56, { marco: 0x463a32, g: 0.07, nx: 2, cols: [0x3b4242, 0x505a5a] });
  vent(f2, 0.8 * W, 0.86 * W, 6.85, 7.4, { marco: 0x6a4636, g: 0.06, nx: 3, ny: 2, cols: [0x5a4a42], hoja: 0x6a4636 });
  // satellite dish
  const ds = 0.262 * W;
  bloque(f2, ds - 0.03, ds + 0.03, 6.4, 7.3, 0, 0.06, 'metal', 0x55585a);
  bloque(f2, ds - 0.03, ds + 0.03, 7.22, 7.28, 0, 0.4, 'metal', 0x55585a);
  const disco = (a, r) => P(f2, ds + Math.cos(a) * r, 7.27 + Math.sin(a) * r * 0.45, 0.35 + Math.sin(a) * r * 0.45);
  for (let i = 0; i < 3; i++) {
    const q = Math.PI / 4, k = Math.PI / 8;
    cuad(disco(k + q * i, 0.36), disco(k + q * (i + 1), 0.36), disco(k + q * (6 - i), 0.36), disco(k + q * (7 - i), 0.36), 'metal', 0xb9bcba);
  }

  // right side: exposed brick wall with concrete frame and small windows
  const s0 = de[0], s1 = de[1], s2 = de[2];
  plano(s0, 0, s0.L, 0, 2.55, 0.015, 'ladrillo', 0xc8bba4);
  bloque(s1, 0.02, s1.L, 2.6, 2.88, 0, 0.06, 'concreto', 0xc4ae84);
  bloque(s1, 0.02, 0.3, 2.88, 5.6, 0, 0.05, 'concreto', 0xb3a28c);
  bloque(s2, 0.3, s2.L, 5.5, 5.7, 0, 0.04, 'concreto', CONC);
  bloque(s1, 0.55 * s1.L, 0.59 * s1.L, 2.88, 4.9, 0, 0.06, 'concreto', CONC);
  bloque(s0, 0.55 * s0.L, 0.59 * s0.L, 0, 2.6, 0, 0.06, 'concreto', CONC);
  plano(s2, 0, 0.14, 5.6, 8.1, 0.02, 'liso', VERDE);
  const vs = (f, a, b, y0, y1, nx, bv) => vent(f, a * f.L, b * f.L, y0, y1, { marco: 0x7d6a5c, g: 0.06, sal: 0.05, nx, cols: [0x46535a], bv, bh: bv ? 3 : 0, bc: 0x4b4540 });
  vs(s2, 0.45, 0.525, 6.75, 7.25, 1, 0);
  vs(s2, 0.82, 0.95, 6.2, 7.0, 3, 0);
  vs(s1, 0.41, 0.475, 4.2, 4.85, 1, 5);
  vs(s1, 0.62, 0.7, 3.65, 4.6, 2, 5);
  vs(s1, 0.8, 0.95, 3.3, 4.5, 3, 9);
  // back windows
  for (let i = 0; i < 2; i++) {
    const a = at[1].L * (0.5 + i * 0.25);
    vent(at[1], a, a + 1.4, 3.8, 4.9, { marco: 0x8a8076, g: 0.06, nx: 2 });
    vent(at[2], a, a + 1.4, 6.2, 7.1, { marco: 0x8a8076, g: 0.06, nx: 2 });
    vent(at[0], a, a + 1.4, 1.0, 2.1, { marco: 0x8a8076, g: 0.06, nx: 2 });
  }

  // corrugated roof falling to the back
  const R0 = B(0.05, -0.2), R1 = B(15.92, -0.2), R2 = [27.45, 12.82], R3 = [13.22, 9.32];
  const yF = YF + 0.1, yB = YB + 0.07;
  const v3 = (p, y) => [p[0], y, p[1]];
  cuad(v3(R0, yF), v3(R1, yF), v3(R2, yB), v3(R3, yB), 'metal', LAMINA);
  cuad(v3(R0, yF - 0.1), v3(R1, yF - 0.1), v3(R2, yB - 0.07), v3(R3, yB - 0.07), 'metal', 0x46403c);
  const borde = [[R0, yF], [R1, yF], [R2, yB], [R3, yB]];
  for (let i = 0; i < 4; i++) {
    const a = borde[i], b = borde[(i + 1) % 4];
    cuad(v3(a[0], a[1] - 0.1), v3(b[0], b[1] - 0.1), v3(b[0], b[1]), v3(a[0], a[1]), 'metal', 0x4c4540);
  }
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const NR = 56;
  for (let i = 0; i < NR; i++) {
    const t0 = (i + 0.15) / NR, t1 = (i + 0.5) / NR, t2 = (i + 0.85) / NR;
    const a = mez(R0, R1, t0), b = mez(R0, R1, t1), c = mez(R0, R1, t2);
    const d = mez(R3, R2, t0), e = mez(R3, R2, t1), g = mez(R3, R2, t2);
    cuad(v3(a, yF), v3(b, yF + 0.07), v3(e, yB + 0.07), v3(d, yB), 'metal', 0x6b625b);
    cuad(v3(b, yF + 0.07), v3(c, yF), v3(g, yB), v3(e, yB + 0.07), 'metal', 0x554d48);
    cuad(v3(a, yF - 0.02), v3(c, yF - 0.02), v3(b, yF + 0.07), v3(b, yF + 0.07), 'metal', 0x4c4540);
  }

  // ---------- 2. TALL BRICK BLOCK AT THE BACK RIGHT (4 storeys) ----------
  const T = [[22.15, 11.4], [26.9, 12.6], [25.6, 20.7], [22.15, 20.7]];
  const tf = cara(T[0], T[1]), td = cara(T[1], T[2]), tb = cara(T[2], T[3]), ti = cara(T[3], T[0]);
  const TY = 9.3, TT = 12.1, TF = 12.6;
  [tf, td, tb, ti].forEach(f => plano(f, 0, f.L, 0, TY, 0, 'ladrillo', LAD2));
  muroHueco(tf, 0, tf.L, TY, TT, 0.22 * tf.L, 0.68 * tf.L, 10.3, 11.8, 0.9, 'ladrillo', LAD2);
  muroHueco(td, 0, td.L, TY, TT, 0.11 * td.L, 0.4 * td.L, 10.4, 11.8, 0.9, 'ladrillo', LAD2);
  plano(tb, 0, tb.L, TY, TT, 0, 'ladrillo', LAD2);
  plano(ti, 0, ti.L, TY, TT, 0, 'ladrillo', LAD2);
  plano(tf, 0, tf.L, TT, TF, 0, 'ladrillo', LAD2);
  cuad(P(td, 0, TT, 0), P(td, td.L, TT, 0), P(td, td.L, TT + 0.05, 0), P(td, 0, TF, 0), 'ladrillo', LAD2);
  cuad(P(ti, 0, TT, 0), P(ti, ti.L, TT, 0), P(ti, ti.L, TF, 0), P(ti, 0, TT + 0.05, 0), 'ladrillo', LAD2);
  [3.2, 6.2, 9.2].forEach(y => {
    bloque(td, 0, td.L, y, y + 0.2, 0, 0.04, 'concreto', 0xb09a88);
    bloque(tb, 0, tb.L, y, y + 0.2, 0, 0.04, 'concreto', 0xb09a88);
    if (y > 8) bloque(tf, 0, tf.L, y, y + 0.2, 0, 0.04, 'concreto', 0xb09a88);
  });
  bloque(td, 0.46 * td.L, 0.5 * td.L, 0, 9.2, 0, 0.05, 'concreto', 0xb09a88);
  const vt = (f, a, b, y0, y1, nx, bv) => vent(f, a * f.L, b * f.L, y0, y1, { marco: 0xc9c4ba, g: 0.06, sal: 0.05, nx, cols: [0x66757c, 0x8d989b], hoja: 0xb8b8b4, bv, bh: bv ? 4 : 0 });
  vt(td, 0.64, 0.87, 10.45, 11.65, 3, 0);
  vt(td, 0.1, 0.29, 7.2, 8.5, 2, 0);
  vt(td, 0.56, 0.64, 7.6, 8.1, 1, 0);
  vt(td, 0.75, 0.9, 7.2, 8.3, 2, 0);
  vt(td, 0.08, 0.3, 4.3, 5.5, 3, 8);
  vt(td, 0.68, 0.88, 4.3, 5.4, 3, 8);
  vt(td, 0.6, 0.84, 1.3, 2.5, 3, 8);
  for (let j = 0; j < 4; j++) {
    const y = 1.2 + j * 3;
    vt(tb, 0.14, 0.42, y, y + 1.2, 2, 0);
    vt(tb, 0.6, 0.84, y, y + 1.2, 2, 0);
  }
  vt(ti, 0.2, 0.36, 10.3, 11.5, 2, 0);
  vt(ti, 0.58, 0.74, 10.3, 11.5, 2, 0);
  // block roof
  const Q = [[22.1, 11.2], [26.98, 12.43], [25.64, 20.76], [22.1, 20.76]];
  const qy = [TF + 0.12, TF + 0.12, TT + 0.16, TT + 0.16];
  cuad(v3(Q[0], qy[0]), v3(Q[1], qy[1]), v3(Q[2], qy[2]), v3(Q[3], qy[3]), 'metal', 0x77706a);
  cuad(v3(Q[0], qy[0] - 0.12), v3(Q[1], qy[1] - 0.12), v3(Q[2], qy[2] - 0.12), v3(Q[3], qy[3] - 0.12), 'metal', 0x4c4540);
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    cuad(v3(Q[i], qy[i] - 0.12), v3(Q[k], qy[k] - 0.12), v3(Q[k], qy[k]), v3(Q[i], qy[i]), 'metal', 0x554d48);
  }
  for (let i = 0; i < 18; i++) {
    const a = mez(Q[0], Q[1], (i + 0.15) / 18), b = mez(Q[0], Q[1], (i + 0.5) / 18), c = mez(Q[0], Q[1], (i + 0.85) / 18);
    const d = mez(Q[3], Q[2], (i + 0.15) / 18), e = mez(Q[3], Q[2], (i + 0.5) / 18), g = mez(Q[3], Q[2], (i + 0.85) / 18);
    cuad(v3(a, qy[0]), v3(b, qy[0] + 0.06), v3(e, qy[2] + 0.06), v3(d, qy[2]), 'metal', 0x807870);
    cuad(v3(b, qy[0] + 0.06), v3(c, qy[0]), v3(g, qy[2]), v3(e, qy[2] + 0.06), 'metal', 0x665e58);
  }

  // ---------- 3. LOWER REAR WING (hidden from the street, inferred) ----------
  caja(12, 22.2, 0, 8.1, 14.8, 20.7, 'ladrillo', LAD);
  caja(0.12, 12, 0, 5.5, 14.8, 20.7, 'ladrillo', LAD2);
  inclinado(12, 22.15, 8.35, 14.78, 8.13, 20.72, 'metal', LAMINA);
  pano('frente', 12, 22.15, 8.05, 8.35, 14.78, 'metal', 0x4c4540);
  techo(0.12, 12, 14.8, 20.7, 5.52, 'concreto', 0x8f8a82);
  caja(0.12, 12, 5.5, 5.9, 14.8, 14.95, 'ladrillo', LAD2);
  caja(0.12, 12, 5.5, 5.9, 20.55, 20.7, 'ladrillo', LAD2);
  caja(0.12, 0.27, 5.5, 5.9, 14.95, 20.55, 'ladrillo', LAD2);
  const op = { vidrio: 0x55636a, marco: 0xb9b4aa, nx: 2 };
  for (let j = 0; j < 3; j++) {
    const y = 1.0 + j * 2.7;
    rejilla(12.3, 21.9, y, y + 1.2, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.7, op);
      ventana('frente', a0, a1, y0, y1, 14.8, op);
    }, { margenX: 0.8, margenY: 0 });
    if (j < 2) rejilla(0.5, 11.7, y, y + 1.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.7, op);
      ventana('frente', a0, a1, y0, y1, 14.8, op);
    }, { margenX: 0.7, margenY: 0 });
  }
  pano('fondo', 12, 22.1, 2.7, 2.9, 20.72, 'concreto', CONC);
  pano('fondo', 12, 22.1, 5.4, 5.6, 20.72, 'concreto', CONC);
  pano('fondo', 0.12, 12, 2.7, 2.9, 20.72, 'concreto', CONC);
}
