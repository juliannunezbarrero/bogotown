export const medidas = { ancho: 38, fondo: 41.1, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39a88, CLARO = 0xc6c2b6, LAD = 0x9a5239, CEL = 0xa0978a, OSC = 0x2a2826;
  const VID = 0x232a2f, MAD = 0x7c4527, TECHO = 0x8f8b82;
  const CX = 19, CZ = 20.5, R = 16;

  // ---------- helpers ----------
  // Q(u, y, o): u along the wall, y height, o outward offset
  const rect = (Q, u0, u1, y0, y1, o, m, c) =>
    cuad(Q(u0, y0, o), Q(u1, y0, o), Q(u1, y1, o), Q(u0, y1, o), m, c);

  // Precast lattice: bars, rounded corners and diagonals in each cell
  function celosia(Q, u0, u1, y0, y1, nx, ny, o, fondo, esquinas, aspa, color) {
    rect(Q, u0, u1, y0, y1, fondo, 'liso', OSC);
    const w = (u1 - u0) / nx, h = (y1 - y0) / ny, g = 0.035;
    for (let i = 0; i <= nx; i++) {
      const u = Math.min(u1 - g, Math.max(u0 + g, u0 + i * w));
      rect(Q, u - g, u + g, y0, y1, o, 'liso', color);
    }
    for (let j = 0; j <= ny; j++) {
      const y = Math.min(y1 - g, Math.max(y0 + g, y0 + j * h));
      rect(Q, u0, u1, y - g, y + g, o, 'liso', color);
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const P = (a, b) => Q(u0 + (i + a) * w, y0 + (j + b) * h, o);
      if (esquinas) {
        for (let s = 0; s < 4; s++) {
          const fx = s % 2 ? (a) => 1 - a : (a) => a;
          const fy = s > 1 ? (b) => 1 - b : (b) => b;
          cuad(P(fx(0), fy(0)), P(fx(0.42), fy(0)), P(fx(0.17), fy(0.17)), P(fx(0), fy(0.42)), 'liso', color);
        }
      }
      if (aspa) {
        const e = esquinas ? 0.15 : 0.03, t = 0.05;
        cuad(P(e, e + t), P(e + t, e), P(1 - e, 1 - e - t), P(1 - e - t, 1 - e), 'liso', color);
        cuad(P(1 - e, e + t), P(1 - e - t, e), P(e, 1 - e - t), P(e + t, 1 - e), 'liso', color);
      }
    }
  }

  // ---------- rounded central body ----------
  caja(8.2, 29.8, 0, 5.5, 9.7, 31.3, 'concreto', CON);
  const tA = Math.asin(7 / R), tB = Math.acos(5 / R);
  const angs = [];
  for (let i = 0; i <= 3; i++) angs.push(tA + (tB - tA) * i / 3);
  const pt = (sx, sz, t, r) => [CX + sx * r * Math.sin(t), CZ + sz * r * Math.cos(t)];

  for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const p0 = pt(sx, sz, angs[i], R), p1 = pt(sx, sz, angs[i + 1], R);
      const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      const dx = (p1[0] - p0[0]) / L, dz = (p1[1] - p0[1]) / L;
      const m = pt(sx, sz, (angs[i] + angs[i + 1]) / 2, 1);
      const nx = m[0] - CX, nz = m[1] - CZ;
      const Q = (u, y, o) => [p0[0] + dx * u + nx * o, y, p0[1] + dz * u + nz * o];
      rect(Q, 0, L, 0, 2.2, 0, 'ladrillo', LAD);
      rect(Q, 0, L, 2.2, 2.45, 0.05, 'concreto', CON);
      rect(Q, 0, L, 5.05, 5.35, 0.03, 'concreto', CON);
      if (sz < 0) celosia(Q, 0.12, L - 0.12, 2.45, 5.05, 7, 4, 0, -0.14, true, true, CEL);
      else celosia(Q, 0.12, L - 0.12, 2.45, 5.05, 6, 4, 0, -0.14, false, true, CEL);
      // concrete fins at both ends of the bay
      for (const [a, b] of [[0, 0.16], [L - 0.16, L]]) {
        rect(Q, a, b, 0, 5.35, 0.24, 'concreto', CON);
        const s = a === 0 ? b : a;
        cuad(Q(s, 0, -0.14), Q(s, 0, 0.24), Q(s, 5.35, 0.24), Q(s, 5.35, -0.14), 'concreto', CON);
      }
      // eave: soffit and fascia
      const e0 = pt(sx, sz, angs[i], R + 0.4), e1 = pt(sx, sz, angs[i + 1], R + 0.4);
      cuad([p0[0], 5.33, p0[1]], [p1[0], 5.33, p1[1]], [e1[0], 5.33, e1[1]], [e0[0], 5.33, e0[1]], 'concreto', CON);
      cuad([e0[0], 5.33, e0[1]], [e1[0], 5.33, e1[1]], [e1[0], 5.65, e1[1]], [e0[0], 5.65, e0[1]], 'concreto', CON);
      // flat roof
      const c0 = pt(sx, sz, angs[i], 4), c1 = pt(sx, sz, angs[i + 1], 4);
      cuad([c0[0], 5.65, c0[1]], [c1[0], 5.65, c1[1]], [e1[0], 5.65, e1[1]], [e0[0], 5.65, e0[1]], 'concreto', TECHO);
    }
  }

  // ---------- vaulted arms ----------
  // T(a, y, d): a lateral from the axis, d depth from the outer end
  function brazo(T, o) {
    const { h, p, d0, dEnd, dj, dBox, yb, rise, y0, n, frente } = o;
    const box = (a0, a1, ya, yc, da, db, m, c) => {
      const A = T(a0, 0, da), B = T(a1, 0, db);
      caja(Math.min(A[0], B[0]), Math.max(A[0], B[0]), ya, yc, Math.min(A[2], B[2]), Math.max(A[2], B[2]), m, c);
    };
    const hi = h - p, g = d0 + 0.8, dg = d0 + 0.85;
    const curva = (u) => Math.pow(Math.max(0, 1 - u * u), 0.8);
    const base = (d) => yb - (yb - 5.75) * (d - d0) / (dEnd - d0);
    const top = (a, d) => base(d) + rise * (1 - 0.88 * (d - d0) / (dEnd - d0)) * curva(a / h);
    const inn = (a) => yb - 0.3 + (rise - 0.15) * curva(Math.min(1, Math.abs(a) / hi));

    box(-h, h, 0, yb - 0.8, dg, dBox, 'ladrillo', LAD);
    for (const s of [-1, 1]) {
      box(s * hi, s * h, 0, yb - 0.8, d0, dg, 'ladrillo', LAD);
      box(s * hi, s * h, yb - 0.8, yb - 0.3, d0, dg, 'concreto', CON);
      // concrete side beam carrying the vault
      const k = s * (h + 0.03);
      cuad(T(k, yb - 0.8, d0), T(k, 5.45, dj), T(k, base(dj), dj), T(k, base(d0), d0), 'concreto', CON);
      cuad(T(k, 5.45, dj), T(k, 5.45, dEnd), T(k, base(dEnd), dEnd), T(k, base(dj), dj), 'concreto', CON);
    }
    const N = 16, M = 2;
    for (let i = 0; i < N; i++) {
      // angular spacing gives finer segments at the haunches
      const a0 = -h * Math.cos(Math.PI * i / N), a1 = -h * Math.cos(Math.PI * (i + 1) / N);
      for (let j = 0; j < M; j++) {
        const da = d0 + (dEnd - d0) * j / M, db = d0 + (dEnd - d0) * (j + 1) / M;
        cuad(T(a0, top(a0, da), da), T(a1, top(a1, da), da), T(a1, top(a1, db), db), T(a0, top(a0, db), db), 'concreto', CLARO);
      }
      cuad(T(a0, inn(a0), d0), T(a1, inn(a1), d0), T(a1, top(a1, d0), d0), T(a0, top(a0, d0), d0), 'concreto', CON);
      cuad(T(a0, inn(a0), d0), T(a1, inn(a1), d0), T(a1, inn(a1), dg), T(a0, inn(a0), dg), 'concreto', CON);
    }
    // glazing following the arch
    const w = 2 * hi / n, yr = yb - 0.4;
    for (let i = 0; i < n; i++) {
      const a0 = -hi + i * w, a1 = a0 + w;
      if (frente) pano('frente', CX + a0, CX + a1, y0, yr, g, 'vidrio', VID);
      else cuad(T(a0, y0, g), T(a1, y0, g), T(a1, yr, g), T(a0, yr, g), 'vidrio', VID);
      cuad(T(a0, yr, g), T(a1, yr, g), T(a1, inn(a1) + 0.12, g), T(a0, inn(a0) + 0.12, g), 'vidrio', VID);
      if (i > 0) box(a0 - 0.07, a0 + 0.07, y0, inn(a0) + 0.06, g - 0.25, g + 0.03, 'concreto', 0xb0a795);
    }
    box(-hi, hi, y0, y0 + 0.12, g - 0.2, g + 0.03, 'concreto', CON);
    if (!frente) box(-hi, hi, 0, y0, d0 + 0.3, dg, 'ladrillo', LAD);
    if (o.zocalo) {
      box(-h + 0.5, h - 0.5, 0, y0 - 0.1, 0, d0 + 0.3, 'concreto', CLARO);
      box(-h + 0.45, h - 0.45, 0.85, 0.97, -0, d0 + 0.3, 'liso', 0x6f6a62);
    }
  }

  // main (street), rear, left and right arms
  brazo((a, y, d) => [CX + a, y, d],
    { h: 7, p: 0.9, d0: 0, dEnd: 16.5, dj: 6.1, dBox: 10, yb: 6.9, rise: 3.3, y0: 3.6, n: 9, frente: true });
  brazo((a, y, d) => [CX - a, y, 41 - d],
    { h: 7, p: 0.9, d0: 0, dEnd: 16.5, dj: 6.1, dBox: 10, yb: 6.7, rise: 2.7, y0: 3.4, n: 9 });
  const lateral = { h: 5, p: 0.7, d0: 0.9, dEnd: 14.8, dj: 3.8, dBox: 8.4, yb: 6.5, rise: 2.5, y0: 1.9, n: 7, zocalo: true };
  brazo((a, y, d) => [d, y, CZ - a], lateral);
  brazo((a, y, d) => [38 - d, y, CZ + a], lateral);

  // ---------- main entrance ----------
  caja(11.1, 26.9, 3.32, 3.6, -1.2, 0.85, 'concreto', 0xc2bbab);
  aviso('frente', 17.5, 21.1, 3.33, 3.59, -1.23, 'CAPILLA NUESTRA SEÑORA DEL PILAR', { fondo: 0x25211e, tinta: 0xe8e2d2 });
  const F = (u, y, o) => [u, y, 0.6 - o];
  caja(12.9, 17.0, 0, 0.3, 0.5, 0.85, 'concreto', 0x7d6a5a);
  caja(21.5, 25.1, 0, 0.3, 0.5, 0.85, 'concreto', 0x7d6a5a);
  celosia(F, 12.9, 17.0, 0.3, 3.32, 8, 6, 0, -0.16, false, true, 0x85786a);
  celosia(F, 21.5, 25.1, 0.3, 3.32, 7, 6, 0, -0.16, false, true, 0x85786a);
  caja(16.98, 17.14, 0, 3.32, 0.4, 0.85, 'concreto', CON);
  caja(21.36, 21.52, 0, 3.32, 0.4, 0.85, 'concreto', CON);
  // wooden leaves with vertical boards, and the open doorway
  for (const [a, b] of [[17.14, 18.35], [20.1, 21.36]]) {
    caja(a, b, 0, 3.32, 0.5, 0.85, 'liso', MAD);
    for (let i = 1; i < 6; i++) {
      const x = a + (b - a) * i / 6;
      pano('frente', x - 0.015, x + 0.015, 0.05, 3.3, 0.485, 'liso', 0x4c2816);
    }
  }
  pano('frente', 18.35, 20.1, 0, 3.32, 0.83, 'liso', 0x15110f);
  caja(18.35, 20.1, 2.95, 3.32, 0.55, 0.85, 'liso', 0x5a321d);
  // door leaves folded inwards
  caja(18.35, 18.43, 0, 2.95, 0.35, 0.84, 'liso', 0x693a21);
  caja(20.02, 20.1, 0, 2.95, 0.35, 0.84, 'liso', 0x693a21);

  // ---------- central drum ----------
  const RD = 4.8;
  const pd = (k, r) => {
    const t = (30 + 30 * k) * Math.PI / 180;
    return [CX + r * Math.cos(t), CZ + r * Math.sin(t)];
  };
  for (let k = 0; k < 12; k++) {
    const p0 = pd(k, RD), p1 = pd(k + 1, RD);
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const tm = (45 + 30 * k) * Math.PI / 180, nx = Math.cos(tm), nz = Math.sin(tm);
    const Q = (u, y, o) => [
      p0[0] + (p1[0] - p0[0]) * u / L + nx * o, y,
      p0[1] + (p1[1] - p0[1]) * u / L + nz * o];
    rect(Q, 0, L, 5.5, 10.7, 0, 'concreto', CLARO);
    if (k % 3 === 0) {
      celosia(Q, 0.16, L - 0.16, 6.9, 10.45, 4, 6, 0.08, 0.02, true, false, CEL);
      for (const [a, b] of [[0, 0.16], [L - 0.16, L]])
        rect(Q, a, b, 5.6, 10.7, 0.12, 'concreto', CON);
    }
    const e0 = pd(k, RD + 0.3), e1 = pd(k + 1, RD + 0.3);
    const c0 = pd(k, 0.4), c1 = pd(k + 1, 0.4);
    cuad([p0[0], 10.68, p0[1]], [p1[0], 10.68, p1[1]], [e1[0], 10.68, e1[1]], [e0[0], 10.68, e0[1]], 'concreto', CON);
    cuad([e0[0], 10.68, e0[1]], [e1[0], 10.68, e1[1]], [e1[0], 10.98, e1[1]], [e0[0], 10.98, e0[1]], 'concreto', CON);
    cuad([e0[0], 10.98, e0[1]], [e1[0], 10.98, e1[1]], [c1[0], 11.42, c1[1]], [c0[0], 11.42, c0[1]], 'concreto', CLARO);
  }
  caja(CX - 0.42, CX + 0.42, 11.2, 11.48, CZ - 0.42, CZ + 0.42, 'concreto', CLARO);
}
