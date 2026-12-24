export const medidas = { ancho: 77.1, fondo: 75.1, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADR = 0x9c5a45, ROOF = 0x8c9fab, SEAM = 0x74868f, CONC = 0xb9ae98,
        FIN = 0x8d877b, TRIM = 0xc3c9cc, STEEL = 0x8b9092, DARK = 0x28313a;
  // Local axes: w runs along the glazed oblique front, d runs inwards
  const I = [16.75, 0.45], J = [7.0, 9.05], K = [6.9, 48.6], H = [76.8, 51.3];
  const L = Math.hypot(J[0] - I[0], J[1] - I[1]);
  const tx = (J[0] - I[0]) / L, tz = (J[1] - I[1]) / L;
  const nx = tz, nz = -tx;
  const P = (w, d, y) => [I[0] + w * tx + d * nx, y, I[1] + w * tz + d * nz];
  const dOf = (x, z) => (x - I[0]) * nx + (z - I[1]) * nz;
  const wOf = (x, z) => (x - I[0]) * tx + (z - I[1]) * tz;
  const D = dOf(K[0], K[1]), wK = wOf(K[0], K[1]);
  const EAVE = 4.6, HB = 16, TOP = 19.5, DT = D + 1.4;
  const s = D / dOf(H[0], H[1]);
  const R = [I[0] + s * (H[0] - I[0]), I[1] + s * (H[1] - I[1])];
  const wR = wOf(R[0], R[1]);
  const hf = d => EAVE + (HB - EAVE) * d / D;
  const hb = d => TOP - (d - DT) * 0.25;
  const hbp = (x, z) => hb(dOf(x, z));
  const v3 = (p, y) => [p[0], y, p[1]];
  const tri = (a, b, c, m, col) =>
    cuad([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], a, b, c, m, col);
  const obox = (w0, w1, d0, d1, y0, y1, m, c) => {
    cuad(P(w0, d0, y0), P(w1, d0, y0), P(w1, d0, y1), P(w0, d0, y1), m, c);
    cuad(P(w0, d1, y0), P(w1, d1, y0), P(w1, d1, y1), P(w0, d1, y1), m, c);
    cuad(P(w0, d0, y0), P(w0, d1, y0), P(w0, d1, y1), P(w0, d0, y1), m, c);
    cuad(P(w1, d0, y0), P(w1, d1, y0), P(w1, d1, y1), P(w1, d0, y1), m, c);
    cuad(P(w0, d0, y1), P(w1, d0, y1), P(w1, d1, y1), P(w0, d1, y1), m, c);
    cuad(P(w0, d0, y0), P(w1, d0, y0), P(w1, d1, y0), P(w0, d1, y0), m, c);
  };
  const wall = (a, ya, b, yb, m, c) =>
    cuad(v3(a, 0), v3(b, 0), v3(b, yb), v3(a, ya), m, c);

  // ---------- Perimeter walls ----------
  const Q1 = [6.9, 56];
  const Q2 = [I[0] + 0.5 * (H[0] - I[0]), I[1] + 0.5 * (H[1] - I[1])];
  wall(J, EAVE, K, HB, 'ladrillo', LADR);
  wall(I, EAVE, R, HB, 'ladrillo', LADR);
  wall(K, HB, Q1, hbp(Q1[0], Q1[1]), 'ladrillo', LADR);
  wall(R, HB, Q2, hbp(Q2[0], Q2[1]), 'ladrillo', LADR);
  const ring = [Q1, [6.9, 74.9], [45.7, 74.9], [45.7, 71.2], [50.7, 71.2], [50.7, 68.9],
                [66, 68.9], [66, 68], [75.9, 58.1], [76.8, 58.1], H, Q2];
  for (let i = 0; i < ring.length - 1; i++) {
    const a = ring[i], b = ring[i + 1];
    const ya = hbp(a[0], a[1]), yb = hbp(b[0], b[1]);
    wall(a, ya, b, yb, 'ladrillo', LADR);
    cuad(v3(a, ya - 0.4), v3(b, yb - 0.4), v3(b, yb + 0.12), v3(a, ya + 0.12), 'metal', TRIM);
  }

  // ---------- Large front roof slope with standing seams ----------
  cuad(v3(J, EAVE), v3(I, EAVE), v3(R, HB), v3(K, HB), 'metal', ROOF);
  cuad(P(1.6, 0.05, hf(0.05) + 0.04), P(4.6, 0.05, hf(0.05) + 0.04),
       P(4.6, D, HB + 0.04), P(1.6, D, HB + 0.04), 'metal', 0x86abc4);
  for (let w = wR + 0.6; w < wK - 0.4; w += 0.6) {
    let d0 = 0;
    if (w < 0) d0 = D * w / wR;
    else if (w > L) d0 = D * (w - L) / (wK - L);
    if (D - d0 < 0.3) continue;
    cuad(P(w, d0, hf(d0) - 0.02), P(w, D, HB - 0.02), P(w, D, HB + 0.13), P(w, d0, hf(d0) + 0.13), 'metal', SEAM);
  }
  // Metal edge trims following the rising brick walls
  const trim = (a, b, ox, oz) => cuad(
    [a[0] + ox, EAVE - 0.35, a[1] + oz], [b[0] + ox, HB - 0.35, b[1] + oz],
    [b[0] + ox, HB + 0.15, b[1] + oz], [a[0] + ox, EAVE + 0.15, a[1] + oz], 'metal', TRIM);
  trim(J, K, -0.05, 0);
  trim(I, R, 0.03, -0.04);

  // ---------- Truss clerestory along the ridge ----------
  const wa = -0.5, wb = wK - 5;
  const B1 = P(wb, D, HB), B2 = P(wa, D, HB), T1 = P(wb, DT, TOP), T2 = P(wa, DT, TOP);
  cuad(B2, B1, T1, T2, 'vidrio', 0xb4bfc4);
  const C = (w, v, o) => P(w, D + (DT - D) * v - o, HB + (TOP - HB) * v);
  const bar = (w0, v0, w1, v1, g, o) =>
    cuad(C(w0 - g, v0, o), C(w0 + g, v0, o), C(w1 + g, v1, o), C(w1 - g, v1, o), 'metal', STEEL);
  const nb = 24, bw = (wb - wa) / nb;
  for (let i = 0; i < nb; i++) {
    const a = wa + i * bw, b = a + bw;
    bar(a, 0, b, 1, 0.08, 0.06);
    bar(b, 0, a, 1, 0.08, 0.08);
  }
  for (let i = 0; i <= nb; i += 2) bar(wa + i * bw, 0, wa + i * bw, 1, 0.07, 0.1);
  for (const [v0, v1] of [[0, 0.07], [0.48, 0.52], [0.92, 1]])
    cuad(C(wa, v0, 0.11), C(wb, v0, 0.11), C(wb, v1, 0.11), C(wa, v1, 0.11), 'metal', STEEL);
  obox(wa, wb, DT - 0.18, DT + 0.15, TOP - 0.15, TOP + 0.12, 'metal', TRIM);
  // Folded metal ends
  const K3 = v3(K, HB), R3 = v3(R, HB);
  tri(K3, B1, T1, 'metal', 0x93a9b8);
  tri(K3, T1, v3(Q1, hbp(Q1[0], Q1[1])), 'metal', ROOF);
  tri(R3, B2, T2, 'metal', 0x93a9b8);
  tri(R3, T2, v3(Q2, hbp(Q2[0], Q2[1])), 'metal', ROOF);

  // ---------- Rear roof slope, one plane divided into strips ----------
  const low = [Q1, [T1[0], T1[2]], [T2[0], T2[2]], Q2, H];
  const zl = x => {
    for (let i = 0; i < low.length - 1; i++) {
      const a = low[i], b = low[i + 1];
      if (x <= b[0] + 1e-6) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return H[1];
  };
  const strips = [
    [6.9, T1[0], 74.9, 74.9], [T1[0], T2[0], 74.9, 74.9], [T2[0], 45.7, 74.9, 74.9],
    [45.7, Q2[0], 71.2, 71.2], [Q2[0], 50.7, 71.2, 71.2], [50.7, 66, 68.9, 68.9],
    [66, 75.9, 68, 58.1], [75.9, 76.8, 58.1, 58.1]
  ];
  for (const [x0, x1, z0, z1] of strips) {
    const a = zl(x0), b = zl(x1);
    cuad([x0, hbp(x0, a), a], [x1, hbp(x1, b), b], [x1, hbp(x1, z1), z1], [x0, hbp(x0, z0), z0], 'metal', ROOF);
  }

  // ---------- Glazed oblique front: recessed under a concrete beam ----------
  const HG = 3.4, RE = 0.9;
  obox(0, L, -0.12, RE + 0.1, HG, EAVE - 0.02, 'concreto', CONC);
  cuad(P(0, RE, 0), P(L, RE, 0), P(L, RE, HG), P(0, RE, HG), 'vidrio', DARK);
  cuad(P(0, 0, 0.06), P(L, 0, 0.06), P(L, RE, 0.06), P(0, RE, 0.06), 'concreto', 0x9a958a);
  obox(0, 0.35, 0, RE, 0, HG, 'ladrillo', LADR);
  obox(L - 0.6, L, 0, RE, 0, HG, 'ladrillo', LADR);
  const n = 7, g0 = 0.35, g1 = L - 0.6, gw = (g1 - g0) / n;
  for (let i = 0; i <= n; i++) {
    const w = Math.min(g1 - 0.11, Math.max(g0 + 0.11, g0 + i * gw));
    obox(w - 0.11, w + 0.11, 0.35, RE, 0, HG, 'concreto', 0xc2b8a2);
    if (i < n) {
      const m = g0 + (i + 0.5) * gw;
      obox(m - 0.03, m + 0.03, RE - 0.07, RE, 0, HG, 'metal', 0x4a4a48);
    }
  }
  obox(g0, g1, RE - 0.12, RE, 1.5, 1.65, 'concreto', 0xc2b8a2);
  obox(g0, g1, RE - 0.1, RE, 0, 0.25, 'concreto', 0x9a958a);

  // ---------- Ribbed concrete at the tall left corner ----------
  const hz = z => hf(dOf(6.9, z));
  cuad([6.8, 0, 43], [6.8, 0, 48.6], [6.8, hz(48.6), 48.6], [6.8, hz(43), 43], 'concreto', 0x716c62);
  for (let i = 0; i < 9; i++) {
    const z = 43 + i * 0.66;
    caja(6.57, 6.95, 0, hz(z) + 0.2, z, z + 0.28, 'concreto', FIN);
  }

  // ---------- Low annex at the rear left ----------
  caja(0.4, 6.9, 0, 5, 48.9, 74.9, 'ladrillo', LADR);
  caja(0.3, 6.95, 4.7, 5.15, 48.8, 74.95, 'concreto', CONC);
  ventana('frente', 1.5, 5.7, 1.2, 3.4, 48.9, {vidrio: DARK, marco: CONC, nx: 3, ny: 1});
  for (let i = 0; i < 6; i++)
    ventana('izq', 50.4 + i * 4, 53 + i * 4, 1.4, 3.4, 0.4, {vidrio: DARK, marco: CONC, saliente: 0.05, nx: 2, ny: 1});

  // ---------- Rear elevation (inferred) ----------
  for (let i = 0; i < 8; i++) {
    const x = 9 + i * 4.5;
    if (i === 4) {
      ventana('fondo', x, x + 3, 0, 3.2, 74.9, {vidrio: DARK, marco: STEEL, nx: 2, ny: 1});
    } else {
      ventana('fondo', x, x + 3, 2.6, 4.8, 74.9, {vidrio: DARK, marco: CONC, nx: 3, ny: 1});
    }
  }
  for (let i = 0; i < 3; i++)
    ventana('fondo', 52.5 + i * 4.5, 55.5 + i * 4.5, 2.6, 4.8, 68.9, {vidrio: DARK, marco: CONC, nx: 3, ny: 1});
}
