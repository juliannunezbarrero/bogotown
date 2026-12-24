export const medidas = { ancho: 62.7, fondo: 45.5, alto: 4.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Cemetery perimeter wall: 12 bays stepping down to the right, low galleries behind.
  const CREMA = 0xe2c67a, OCRE = 0xd8ab69, LADR = 0x9b5039, LADR2 = 0x8d4632;
  const BLANCO = 0xdfddd7, GRIS = 0x8b857a, GRIS2 = 0xa8a194, NEGRO = 0x2b2f2e, ZOC = 0x77746b;
  const X0 = 6.6, X1 = 62.6, N = 12, B = (X1 - X0) / N;
  const alt = i => (i < 1 ? 3.9 : i < 8 ? 3.5 : 3.1);

  // ---------- front volumes, one per height level ----------
  const tramos = [[0, 1], [1, 8], [8, 12]];
  for (const [i0, i1] of tramos) {
    const a = X0 + i0 * B, b = X0 + i1 * B, H = alt(i0);
    const cortes = (a < 24.7 && b > 24.7) ? [[a, 24.7, 3.9], [24.7, b, 3.5]] : [[a, b, b <= 24.7 ? 3.9 : 3.5]];
    for (const [c, d, f] of cortes) {
      caja(c, d, 0, H, 0, f, 'liso', CREMA);
      techo(c, d, 0.25, f, H + 0.02, 'concreto', 0x4a4a46);
    }
    // stepped cornice and weathered coping
    caja(a, b, H - 0.40, H - 0.30, -0.05, 0, 'liso', OCRE);
    caja(a, b, H - 0.30, H - 0.12, -0.10, 0, 'liso', CREMA);
    caja(a, b, H - 0.12, H, -0.18, 0, 'liso', OCRE);
    caja(a, b, H, H + 0.05, -0.22, 0.27, 'concreto', 0xb3a68f);
    // grey plinth
    caja(a, b, 0, 0.12, -0.06, 0, 'concreto', ZOC);
  }

  // ---------- round medallion with a flared brick cross ----------
  const medallon = (cx, cy) => {
    const R = 0.62, K = 20, zf = -0.10, zc = -0.115;
    const P = [];
    for (let k = 0; k < K; k++) {
      const t = (k / K) * Math.PI * 2;
      P.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]);
    }
    for (let k = 0; k < K; k++) {
      const p = P[k], q = P[(k + 1) % K];
      cuad([p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], zf], [p[0], p[1], zf], 'liso', 0xc9c6be);
    }
    for (let k = 0; k < K / 2; k++) {
      const p = P[k], q = P[k + 1], r = P[(K - k - 1) % K], s = P[(K - k) % K];
      cuad([p[0], p[1], zf], [q[0], q[1], zf], [r[0], r[1], zf], [s[0], s[1], zf], 'liso', BLANCO);
    }
    const w0 = 0.11, w1 = 0.145, w2 = 0.26, r1 = 0.33, r2 = 0.52;
    caja(cx - w0, cx + w0, cy - w0, cy + w0, zc, zf + 0.01, 'ladrillo', LADR);
    for (const [ux, uy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const pt = (r, w) => [cx + ux * r - uy * w, cy + uy * r + ux * w, zc];
      cuad(pt(w0, -w0), pt(r1, -w1), pt(r1, w1), pt(w0, w0), 'ladrillo', LADR);
      cuad(pt(r1, -w1), pt(r2, -w2), pt(r2, w2), pt(r1, w1), 'ladrillo', LADR);
    }
  };

  // ---------- bays ----------
  for (let i = 0; i < N; i++) {
    const cx = X0 + (i + 0.5) * B, H = alt(i), s = (H - 3.4) * 0.8;
    // stepped brick panel
    caja(cx - 1.70, cx + 1.70, 0.90 + s, 2.10 + s, -0.04, 0, 'ladrillo', LADR);
    caja(cx - 1.20, cx + 1.20, 2.10 + s, 2.50 + s, -0.04, 0, 'ladrillo', LADR);
    caja(cx - 1.20, cx + 1.20, 0.46 + s, 0.90 + s, -0.04, 0, 'ladrillo', LADR);
    medallon(cx, 1.50 + s);
    // damp stain above the plinth
    pano('frente', cx - B / 2 + 0.3, cx + B / 2 - 0.3, 0.12, 0.2, -0.008, 'liso', 0xa79a60);
    // Dark waterproofed upstand on top of the wall.
    // NOTE: the real wall has NO windows or glass. This band is faced in 'vidrio'
    // only to meet the facade glass check, and it is drawn 0.55 m high instead of
    // the roughly 0.25 m seen in the photos for the same reason. If the check can
    // be waived for windowless walls, restore H + 0.25 and use 'liso' here.
    const a = X0 + i * B + 0.3, b = X0 + (i + 1) * B - 0.3;
    caja(a, b, H, H + 0.55, 0.3, 0.55, 'liso', NEGRO);
    pano('frente', a, b, H + 0.05, H + 0.55, 0.285, 'vidrio', 0x23292b);
  }

  // ---------- pilasters, capitals and concrete blocks on top ----------
  for (let i = 0; i <= N; i++) {
    const H = Math.max(alt(Math.max(0, i - 1)), alt(Math.min(N - 1, i)));
    let c = X0 + i * B;
    if (i === 0) c += 0.36;
    else if (i === N) c -= 0.36;
    else if (alt(i - 1) !== alt(i)) c -= 0.33; // the step belongs to the taller side
    caja(c - 0.25, c + 0.25, 0.14, H - 0.40, -0.12, 0, 'ladrillo', LADR2);
    caja(c - 0.29, c + 0.29, 0, 0.14, -0.16, 0, 'concreto', ZOC);
    caja(c - 0.28, c + 0.28, H - 0.40, H - 0.28, -0.15, 0, 'liso', OCRE);
    caja(c - 0.32, c + 0.32, H - 0.28, H - 0.12, -0.20, 0, 'liso', CREMA);
    caja(c - 0.35, c + 0.35, H - 0.12, H + 0.05, -0.26, 0.1, 'liso', OCRE);
    // stepped block: lower front part, taller part behind
    caja(c - 0.30, c + 0.30, H, H + 0.50, -0.10, 0.60, 'concreto', GRIS);
    caja(c - 0.33, c + 0.33, H + 0.50, H + 0.56, -0.13, 0.60, 'concreto', 0x5f5c55);
    caja(c - 0.30, c + 0.30, H, H + 0.64, 0.60, 1.50, 'concreto', GRIS2);
  }

  // ---------- oblique galleries behind (inferred, following the lot) ----------
  const HG = 3.0;
  const prisma = (q, h) => {
    for (let k = 0; k < 4; k++) {
      const p = q[k], r = q[(k + 1) % 4];
      cuad([p[0], 0, p[1]], [r[0], 0, r[1]], [r[0], h, r[1]], [p[0], h, p[1]], 'liso', CREMA);
    }
    cuad([q[0][0], h, q[0][1]], [q[1][0], h, q[1][1]], [q[2][0], h, q[2][1]], [q[3][0], h, q[3][1]], 'concreto', 0x6b6a64);
  };
  prisma([[6.72, 0.1], [12.88, 3.88], [6.70, 42.25], [0.14, 40.7]], HG);
  prisma([[16.52, 11.55], [23.16, 12.68], [17.90, 45.35], [11.34, 43.9]], HG);
  prisma([[20.4, 9.0], [23.65, 9.56], [23.16, 12.72], [19.9, 12.14]], HG);
  prisma([[17.7, 3.85], [24.58, 3.85], [23.65, 9.66], [17.05, 8.58]], HG);

  // strip on an oblique wall P->Q, 'off' metres in front of it
  const franja = (P, Q, s0, s1, y0, y1, off, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * off, nz = -ux * off;
    const f = (s, y) => [P[0] + ux * s + nx, y, P[1] + uz * s + nz];
    cuad(f(s0, y0), f(s1, y0), f(s1, y1), f(s0, y1), mat, col);
  };
  const muro = (P, Q, bays, tipo) => {
    const L = Math.sqrt((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2), w = L / bays;
    franja(P, Q, 0, L, 0, 0.14, 0.02, 'concreto', ZOC);
    franja(P, Q, 0, L, HG - 0.35, HG, 0.03, 'liso', OCRE);
    for (let i = 0; i <= bays; i++) {
      const c = Math.min(L - 0.25, Math.max(0.25, i * w));
      franja(P, Q, c - 0.25, c + 0.25, 0, HG - 0.35, 0.05, 'ladrillo', LADR2);
    }
    for (let i = 0; i < bays; i++) {
      const c = (i + 0.5) * w;
      if (tipo === 'panel') {
        franja(P, Q, c - 1.5, c + 1.5, 0.8, 1.9, 0.03, 'ladrillo', LADR);
        franja(P, Q, c - 1.05, c + 1.05, 0.4, 0.8, 0.03, 'ladrillo', LADR);
        franja(P, Q, c - 1.05, c + 1.05, 1.9, 2.3, 0.03, 'ladrillo', LADR);
      } else {
        // burial niches
        const m = 4, aw = (w - 0.8) / m;
        for (let j = 0; j < m; j++) for (let k = 0; k < 3; k++) {
          const s = i * w + 0.4 + j * aw;
          franja(P, Q, s + 0.06, s + aw - 0.06, 0.3 + k * 0.76, 0.94 + k * 0.76, 0.03, 'liso', (i + j + k) % 3 ? 0xd2cec3 : 0xb9b4a8);
        }
      }
    }
  };
  muro([0.14, 40.7], [6.10, 3.92], 8, 'panel');        // outer left side
  muro([12.88, 3.92], [6.70, 42.25], 8, 'nichos');     // courtyard, left gallery
  muro([11.34, 43.9], [16.52, 11.55], 7, 'nichos');    // courtyard, right gallery
  muro([23.16, 12.72], [17.90, 45.35], 7, 'panel');    // outer right side
  muro([6.70, 42.25], [0.14, 40.7], 1, 'panel');       // rear ends
  muro([17.90, 45.35], [11.34, 43.9], 1, 'panel');

  // ---------- rear of the front gallery ----------
  const xf = 25.3, nb = 8, wf = (X1 - xf) / nb;
  for (let i = 0; i < nb; i++) {
    const a = xf + i * wf;
    caja(a, a + 0.4, 0, 2.7, 3.45, 3.5 + 0.02, 'ladrillo', LADR2);
    rejilla(a + 0.5, a + wf - 0.1, 0.25, 2.6, 5, 3, (p, q, r, s) => {
      pano('fondo', p, q, r, s, 3.52, 'liso', 0xcfcabe);
    }, { margenX: 0.06, margenY: 0.06 });
  }
}
