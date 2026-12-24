export const medidas = { ancho: 23.6, fondo: 58.2, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9d8d3, BL2 = 0xe4e3df, MARCO = 0x3b2a22, OSC = 0x2b2c2e, TEJA = 0x8b8984, BORDE = 0x4b4f58, CORN = 0xa9a8a3;
  const VID = [0x59646b, 0x7d868a, 0x69737a];
  const HI = 12.0, HD = 12.3, HC = 13.2;
  const F = k => 1.6 + 2.55 * k;

  // ---- wall helpers (oblique walls, left to right seen from outside) ----
  const muro = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return { P, L, d: [dx / L, dz / L], n: [dz / L, -dx / L] };
  };
  const pt = (w, u, y, d) => [w.P[0] + w.d[0] * u + w.n[0] * d, y, w.P[1] + w.d[1] * u + w.n[1] * d];
  const xz = (w, u, d) => { const p = pt(w, u, 0, d); return [p[0], p[2]]; };
  const q = (w, u0, u1, y0, y1, d, m, c) =>
    cuad(pt(w, u0, y0, d), pt(w, u1, y0, d), pt(w, u1, y1, d), pt(w, u0, y1, d), m, c);
  const bx = (w, u0, u1, y0, y1, d0, d1, m, c) => {
    q(w, u0, u1, y0, y1, d1, m, c);
    cuad(pt(w, u0, y0, d0), pt(w, u0, y0, d1), pt(w, u0, y1, d1), pt(w, u0, y1, d0), m, c);
    cuad(pt(w, u1, y0, d1), pt(w, u1, y0, d0), pt(w, u1, y1, d0), pt(w, u1, y1, d1), m, c);
    cuad(pt(w, u0, y1, d1), pt(w, u1, y1, d1), pt(w, u1, y1, d0), pt(w, u0, y1, d0), m, c);
    cuad(pt(w, u0, y0, d0), pt(w, u1, y0, d0), pt(w, u1, y0, d1), pt(w, u0, y0, d1), m, c);
  };
  let cont = 0;
  const win = (w, u0, u1, y0, y1, d, nx, trav) => {
    bx(w, u0, u1, y0, y1, d, d + 0.04, 'liso', MARCO);
    q(w, u0 + 0.07, u1 - 0.07, y0 + 0.07, y1 - 0.07, d + 0.055, 'vidrio', VID[(cont++) % 3]);
    for (let i = 1; i < nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      q(w, u - 0.03, u + 0.03, y0 + 0.05, y1 - 0.05, d + 0.075, 'liso', MARCO);
    }
    if (trav) {
      const y = y0 + (y1 - y0) * trav;
      q(w, u0 + 0.05, u1 - 0.05, y - 0.03, y + 0.03, d + 0.08, 'liso', MARCO);
    }
  };
  const remate = (w, u0, y0, u1, y1) => {
    cuad(pt(w, u0, y0 - 0.12, 0.09), pt(w, u1, y1 - 0.12, 0.09), pt(w, u1, y1 + 0.04, 0.09), pt(w, u0, y0 + 0.04, 0.09), 'liso', BORDE);
    cuad(pt(w, u0, y0 + 0.04, 0.09), pt(w, u1, y1 + 0.04, 0.09), pt(w, u1, y1 + 0.04, -0.12), pt(w, u0, y0 + 0.04, -0.12), 'liso', BORDE);
    cuad(pt(w, u0, y0 - 0.12, 0), pt(w, u1, y1 - 0.12, 0), pt(w, u1, y1 - 0.12, 0.09), pt(w, u0, y0 - 0.12, 0.09), 'liso', BORDE);
  };

  // ---- footprint ----
  const L0 = [0.75, 0.9], L1 = [0.25, 6.2], L2 = [4.9, 12.0], La = [6.62, 19.5], Lb = [9.22, 30.8],
    L3 = [11.4, 40.3], L4 = [5.2, 51], L5 = [3.0, 51], L6 = [2.5, 56.3];
  const R0 = [13.1, 2.75], R1 = [12.7, 7.7], R2 = [16.8, 13.7], R3 = [16.3, 19.2], R4 = [21.9, 30.8],
    R5 = [23.0, 42.1], Rk = [18.32, 51], R6 = [14.9, 57.5];
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const al = (p, y) => [p[0], y, p[1]];

  // ---- gabled roof following the building's bends ----
  const izqs = [L0, L1, L2, La, Lb, L3, L4], ders = [R0, R1, R2, R3, R4, R5, Rk];
  const cum = izqs.map((l, i) => mez(l, ders[i], i === 0 ? 0.35 : 0.5));
  const agua = (l0, l1, m0, m1, r0, r1) => {
    cuad(al(l0, HI), al(m0, HC), al(m1, HC), al(l1, HI), 'concreto', TEJA);
    cuad(al(m0, HC), al(r0, HD), al(r1, HD), al(m1, HC), 'concreto', TEJA);
  };
  for (let i = 0; i < 6; i++) agua(izqs[i], izqs[i + 1], cum[i], cum[i + 1], ders[i], ders[i + 1]);
  const mFin = mez(L6, R6, 0.5);
  agua(L5, L6, cum[6], mFin, Rk, R6);
  cuad(al(L5, HI), al(cum[6], HC), al(L4, HI), al(mez(L5, L4, 0.5), HI), 'liso', BL);

  // ---- plain walls ----
  const pared = (P, Q, h) => {
    const w = muro(P, Q);
    q(w, 0, w.L, 0, h, 0, 'concreto', BL);
    remate(w, 0, h, w.L, h);
    return w;
  };
  const hastial = (P, Q, t, hp, hq) => {
    const w = muro(P, Q), um = w.L * t;
    cuad(pt(w, 0, 0, 0), pt(w, um, 0, 0), pt(w, um, HC, 0), pt(w, 0, hp, 0), 'concreto', BL);
    cuad(pt(w, um, 0, 0), pt(w, w.L, 0, 0), pt(w, w.L, hq, 0), pt(w, um, HC, 0), 'concreto', BL);
    remate(w, 0, hp, um, HC);
    remate(w, um, HC, w.L, hq);
    return w;
  };
  const fr = hastial(L0, R0, 0.35, HI, HD);
  const d1 = pared(R0, R1, HD), d2 = pared(R1, R2, HD), d3 = pared(R2, R3, HD),
    d4 = pared(R3, R4, HD), d5 = pared(R4, R5, HD), d6 = pared(R5, R6, HD);
  const fo = hastial(R6, L6, 0.5, HD, HI);
  const i6 = pared(L6, L5, HI), i5 = pared(L5, L4, HI), i4 = pared(L4, L3, HI),
    i3 = pared(L3, L2, HI), i2 = pared(L2, L1, HI), i1 = pared(L1, L0, HI);

  // ---- glazed corner bay: short return on the front, full width on the left ----
  const UB = 1.5;
  const franja = (y0, y1) => {
    bx(fr, -0.12, UB + 0.06, y0, y1, 0, 0.12, 'liso', BL2);
    bx(i1, 0, i1.L, y0, y1, 0, 0.12, 'liso', BL2);
  };
  franja(0, F(0) + 0.05);
  for (let k = 0; k < 4; k++) {
    win(fr, 0.02, UB, F(k) + 0.05, F(k) + 2.05, 0, 2, 0.74);
    win(i1, 0.1, i1.L - 0.02, F(k) + 0.05, F(k) + 2.05, 0, 8, 0.74);
    franja(F(k) + 2.05, k < 3 ? F(k + 1) + 0.05 : HI - 0.12);
    // thin sills
    bx(fr, -0.16, UB + 0.1, F(k) - 0.01, F(k) + 0.05, 0, 0.17, 'liso', CORN);
    bx(i1, 0, i1.L, F(k) - 0.01, F(k) + 0.05, 0, 0.17, 'liso', CORN);
  }

  // ---- front oriel: three window bands and a parapet on top ----
  const A = 3.9, B = 7.4, S = 0.9, SV = 0.8;
  bx(fr, A + 0.08, B - 0.08, 1.5, 9.85, 0, SV, 'liso', BL);
  const oi = muro(xz(fr, A + 0.08, 0), xz(fr, A + 0.08, SV));
  const od = muro(xz(fr, B - 0.08, SV), xz(fr, B - 0.08, 0));
  for (let k = 0; k < 4; k++) {
    const y0 = k === 0 ? 1.4 : F(k - 1) + 2.05;
    const y1 = k === 3 ? 9.95 : F(k) + 0.95;
    bx(fr, A, B, y0, y1, 0, S, 'liso', BL2);
    bx(fr, A - 0.05, B + 0.05, y1 - 0.07, y1, 0, S + 0.06, 'liso', CORN);
    if (k < 3) {
      win(fr, A + 0.1, B - 0.1, F(k) + 0.95, F(k) + 2.05, SV, 6, 0);
      win(oi, 0.03, SV - 0.02, F(k) + 0.95, F(k) + 2.05, 0, 1, 0);
      win(od, 0.02, SV - 0.03, F(k) + 0.95, F(k) + 2.05, 0, 1, 0);
    }
  }
  win(fr, 4.7, 5.9, 10.1, 11.15, 0, 2, 0);

  // ---- right corner: volume raised over the dark garage level, strip windows ----
  const UC = 10.4, SC = 0.25;
  q(fr, UC, fr.L, 0, 1.6, 0.02, 'liso', OSC);
  q(d1, 0, d1.L, 0, 1.6, 0.02, 'liso', OSC);
  for (let i = 0; i < 5; i++) q(d1, 0.35 + i * 0.95, 1.2 + i * 0.95, 0.1, 1.45, 0.04, 'metal', 0x3c3e40);
  bx(fr, UC, fr.L + SC, 1.6, 12.2, 0, SC, 'liso', BL2);
  bx(d1, 0, d1.L, 1.6, 12.2, 0, SC, 'liso', BL2);
  bx(fr, UC - 0.1, UC, 0, 12.4, 0, 0.1, 'metal', 0xc4c4c0);
  for (let k = 0; k < 4; k++) {
    const y0 = F(k) + 1.5, y1 = F(k) + 2.05;
    win(fr, UC + 0.05, fr.L + SC - 0.03, y0, y1, SC, 4, 0);
    bx(fr, UC, fr.L + SC, y0 - 0.07, y0, SC, SC + 0.06, 'liso', CORN);
    if (k < 3) {
      win(d1, 0.03, d1.L - 0.1, y0, y1, SC, 8, 0);
      bx(d1, 0, d1.L, y0 - 0.07, y0, SC, SC + 0.06, 'liso', CORN);
      win(d1, 1.4, 2.25, F(k) + 0.8, y0 - 0.08, SC, 2, 0);
    } else {
      win(d1, 1.4, 2.3, F(k) + 0.85, y1, SC, 2, 0);
    }
  }

  // ---- right side, stepping back ----
  // d2 stays mostly blank, as in the photo
  bx(d4, 5.0, 8.6, 1.4, 12.2, 0, 0.12, 'liso', BL2);
  bx(d5, 3.6, 7.6, 1.4, 12.2, 0, 0.1, 'liso', BL2);
  for (let k = 0; k < 4; k++) {
    const a = F(k) + 0.95, b = F(k) + 2.05, s = F(k) + 1.5;
    win(d3, 0.3, d3.L - 0.3, a, b, 0, 7, 0);
    bx(d3, 0.2, d3.L - 0.2, a - 0.08, a, 0, 0.12, 'liso', CORN);
    win(d4, 0.3, 4.4, s, b, 0, 6, 0);
    win(d4, 5.2, 8.4, a, b, 0.12, 5, 0);
    win(d4, 9.6, 10.6, a, b, 0, 2, 0);
    win(d5, 0.6, 2.8, a, b, 0, 3, 0);
    win(d5, 3.8, 7.4, a, b, 0.1, 6, 0);
    win(d5, 8.4, 10.6, a, b, 0, 3, 0);
    win(d6, 1.0, 4.6, a, b, 0, 6, 0);
    win(d6, 6.6, 8.0, s, b, 0, 2, 0);
    win(d6, 10.0, 13.6, a, b, 0, 6, 0);
    win(d6, 14.8, 16.4, a, b, 0, 2, 0);
  }

  // ---- back gable ----
  for (let k = 0; k < 4; k++) {
    win(fo, 2.0, 4.6, F(k) + 0.95, F(k) + 2.05, 0, 4, 0);
    win(fo, 8.6, 10.8, F(k) + 0.95, F(k) + 2.05, 0, 3, 0);
  }

  // ---- left side: projecting white bays and narrow recessed windows ----
  const bahias = [[1.5, 7.5], [10.5, 16.5], [19.5, 26.0]];
  for (const [a, b] of bahias) {
    bx(i3, a, b, 0, HI - 0.02, 0, 0.85, 'concreto', BL2);
    bx(i3, a - 0.05, b + 0.05, HI - 0.14, HI + 0.03, 0, 0.92, 'liso', BORDE);
    for (let k = 0; k < 4; k++) {
      win(i3, a + 0.3, b - 0.3, F(k) + 0.65, F(k) + 2.05, 0.85, 8, 0.72);
      bx(i3, a + 0.2, b - 0.2, F(k) + 0.57, F(k) + 0.65, 0.85, 0.95, 'liso', CORN);
    }
  }
  for (let k = 0; k < 4; k++) {
    const a = F(k) + 0.65, b = F(k) + 2.05;
    if (k > 0) win(i3, 8.2, 9.8, a, b, 0, 2, 0.72);
    win(i3, 17.2, 18.8, a, b, 0, 2, 0.72);
    win(i3, 26.7, 28.3, a, b, 0, 2, 0.72);
    win(i2, 0.5, 3.6, a, b, 0, 5, 0.72);
    win(i2, 5.4, 6.9, a, b, 0, 2, 0.72);
    win(i4, 1.0, 4.4, a, b, 0, 5, 0.72);
    win(i4, 7.2, 10.6, a, b, 0, 5, 0.72);
    win(i5, 0.5, 1.7, a, b, 0, 2, 0);
    win(i6, 0.4, i6.L - 0.4, F(k) + 0.05, b, 0, 7, 0.74);
  }
  // side entrance between two bays
  win(i3, 8.1, 9.9, 0, 2.3, 0, 2, 0.8);
  bx(i3, 7.5, 10.5, 2.5, 2.68, 0, 0.8, 'concreto', CORN);
}
