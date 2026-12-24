export const medidas = { ancho: 126.6, fondo: 270.4, alto: 7.7 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xdec57f, CRE = 0xd2ab6b, LAD = 0x9c5441, LAD2 = 0x874636;
  const BLA = 0xe9e6df, CRUZ = 0x8f4638, TEC = 0x9b958a, VID = 0x33424a;

  // Local frame of an oblique wall: u runs left to right seen from outside, w goes inward
  function marcoDe(ax, az, bx, bz) {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    const P = (u, y, w) => [ax + dx * u - dz * w, y, az + dz * u + dx * w];
    const cara = (u0, u1, y0, y1, w, m, c) =>
      cuad(P(u0, y0, w), P(u1, y0, w), P(u1, y1, w), P(u0, y1, w), m, c);
    // solid block; "completo" adds the back and the underside
    const bloque = (u0, u1, y0, y1, w0, w1, m, c, completo) => {
      cara(u0, u1, y0, y1, w0, m, c);
      cuad(P(u0, y0, w0), P(u0, y0, w1), P(u0, y1, w1), P(u0, y1, w0), m, c);
      cuad(P(u1, y0, w0), P(u1, y0, w1), P(u1, y1, w1), P(u1, y1, w0), m, c);
      cuad(P(u0, y1, w0), P(u1, y1, w0), P(u1, y1, w1), P(u0, y1, w1), m, c);
      if (completo) {
        cara(u0, u1, y0, y1, w1, m, c);
        cuad(P(u0, y0, w0), P(u1, y0, w0), P(u1, y0, w1), P(u0, y0, w1), m, c);
      }
    };
    return { L, P, cara, bloque };
  }

  // White medallion with a flared red cross
  function medallon(F, uc, yc, r, w) {
    const pt = (k) => {
      const a = k * Math.PI / 6;
      return F.P(uc + r * Math.cos(a), yc + r * Math.sin(a), w);
    };
    for (let k = 0; k < 12; k += 2) {
      cuad(F.P(uc, yc, w), pt(k), pt(k + 1), pt(k + 2), 'liso', BLA);
    }
    const a = r * 0.13, b = r * 0.36, e = r * 0.84, q = w - 0.02;
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    for (const [cx, cy] of dirs) {
      const t = (l, s) => F.P(uc + cx * l - cy * s, yc + cy * l + cx * s, q);
      cuad(t(0, -a), t(e, -b), t(e, b), t(0, a), 'liso', CRUZ);
    }
  }

  // ---------- ENTRANCE PORTAL (oblique, follows the front edge of the lot) ----------
  const F = marcoDe(0, 3, 17.6, 0);

  function cuerpoLateral(u0, u1, pilares, uc) {
    F.bloque(u0, u1, 0, 5.3, 0.5, 1.2, 'liso', AMA, true);
    for (const [a, b, w0, w1] of pilares) {
      F.bloque(a, b, 0, 5.2, w0, w1, 'ladrillo', LAD, true);
      F.bloque(a - 0.05, b + 0.05, 5.1, 5.35, w0 - 0.07, w1, 'liso', CRE, true);
    }
    // stepped brick panel
    const f = 0.43;
    F.bloque(uc - 1.38, uc + 1.38, 0.55, 2.85, f, 0.5, 'ladrillo', LAD, true);
    F.bloque(uc - 1.75, uc - 1.38, 1.1, 2.4, f, 0.5, 'ladrillo', LAD, true);
    F.bloque(uc + 1.38, uc + 1.75, 1.1, 2.4, f, 0.5, 'ladrillo', LAD, true);
    medallon(F, uc, 1.7, 0.63, f - 0.025);
    // brick eyebrow arch
    const yb = 3.47, n = 12;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const o = (t, w) => F.P(uc + 1.05 * Math.cos(t), yb + 1.12 * Math.sin(t), w);
      const i = (t, w) => F.P(uc + 0.72 * Math.cos(t), yb + 0.76 * Math.sin(t), w);
      cuad(o(a, 0.4), o(b, 0.4), i(b, 0.4), i(a, 0.4), 'ladrillo', LAD);
      cuad(o(a, 0.4), o(b, 0.4), o(b, 0.5), o(a, 0.5), 'ladrillo', LAD2);
      cuad(i(a, 0.4), i(b, 0.4), i(b, 0.5), i(a, 0.5), 'ladrillo', LAD2);
    }
    for (const s of [-1, 1]) {
      const r = (p, q) => s < 0 ? [uc - q, uc - p] : [uc + p, uc + q];
      const [a, b] = r(0.95, 1.7);
      F.bloque(a, b, yb, 3.92, 0.41, 0.5, 'ladrillo', LAD, true);
      const [c, d] = r(1.42, 1.7);
      F.bloque(c, d, 3.2, yb, 0.41, 0.5, 'ladrillo', LAD, true);
      const [g, h] = r(1.49, 1.63);
      F.bloque(g, h, 3.08, 3.2, 0.43, 0.5, 'ladrillo', LAD2, true);
    }
  }
  cuerpoLateral(0.1, 6.25, [[0.1, 0.7, 0.33, 1.25], [4.9, 5.6, 0.36, 1.25]], 2.8);
  cuerpoLateral(11.55, 17.7, [[12.2, 12.9, 0.36, 1.25], [16.95, 17.7, 0.3, 1.3]], 14.95);

  // stepped cornices of the side bays
  for (const [a, b] of [[0.05, 6.2], [11.6, 17.75]]) {
    F.bloque(a, b, 5.3, 5.5, 0.32, 1.28, 'liso', CRE, true);
    F.bloque(a - 0.03, b + 0.03, 5.5, 5.68, 0.2, 1.33, 'liso', CRE, true);
    F.bloque(a - 0.05, b + 0.05, 5.68, 5.8, 0.1, 1.38, 'concreto', 0xb98d5b, true);
  }

  // central block with blind arch
  const C = 8.9, R = 1.75;
  F.bloque(6.2, C - R, 0, 5.2, 0.3, 1.4, 'ladrillo', LAD, true);
  F.bloque(C + R, 11.6, 0, 5.2, 0.3, 1.4, 'ladrillo', LAD, true);
  F.bloque(C - R, C + R, 0, 5.2, 0.62, 1.38, 'liso', AMA, true);
  F.bloque(6.2, 11.6, 5.2, 6.65, 0.3, 1.4, 'ladrillo', LAD, true);
  const nA = 16;
  for (let k = 0; k < nA; k++) {
    const a = Math.PI * (1 - k / nA), b = Math.PI * (1 - (k + 1) / nA);
    const ua = C + R * Math.cos(a), ub = C + R * Math.cos(b);
    const ya = 3.95 + 1.1 * Math.sin(a), yb = 3.95 + 1.1 * Math.sin(b);
    cuad(F.P(ua, ya, 0.3), F.P(ub, yb, 0.3), F.P(ub, 5.2, 0.3), F.P(ua, 5.2, 0.3), 'ladrillo', LAD);
    cuad(F.P(ua, ya, 0.3), F.P(ub, yb, 0.3), F.P(ub, yb, 0.62), F.P(ua, ya, 0.62), 'liso', CRE);
  }
  F.bloque(C - 0.12, C + 0.12, 5.02, 5.55, 0.2, 0.32, 'liso', CRE, true);
  for (const [a, b] of [[6.32, 6.98], [10.82, 11.48]]) {
    F.bloque(a, b, 0.9, 5.75, 0.17, 0.32, 'ladrillo', LAD, true);
    F.bloque(a - 0.09, b + 0.09, 0, 0.82, 0.07, 0.32, 'liso', CRE, true);
    F.bloque(a - 0.12, b + 0.12, 0.82, 0.95, 0.04, 0.32, 'liso', CRE, true);
    F.bloque(a - 0.06, b + 0.06, 4.88, 5.05, 0.12, 0.32, 'liso', CRE, true);
    F.bloque(a - 0.12, b + 0.12, 5.05, 5.22, 0.06, 0.32, 'liso', CRE, true);
  }
  F.bloque(6.12, 11.68, 5.75, 5.95, 0.12, 1.45, 'liso', CRE, true);
  F.bloque(6.1, 11.7, 6.55, 6.75, 0.2, 1.48, 'liso', CRE, true);
  F.bloque(5.97, 11.83, 6.75, 6.93, 0.1, 1.55, 'liso', CRE, true);
  F.bloque(5.83, 11.97, 6.93, 7.12, 0.01, 1.62, 'liso', CRE, true);
  F.bloque(6.2, 11.6, 7.12, 7.4, 0.25, 1.45, 'ladrillo', LAD, true);
  F.bloque(6.45, 11.35, 7.4, 7.6, 0.4, 1.35, 'ladrillo', LAD2, true);
  F.bloque(6.38, 11.42, 7.6, 7.7, 0.34, 1.4, 'ladrillo', LAD, true);

  // ---------- LOW PERIMETER GALLERIES (hidden from the photos, inferred) ----------
  // Corner order: front-left, front-right, back-right, back-left
  function galeria(p, h) {
    const lados = [];
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      const G = marcoDe(a[0], a[1], b[0], b[1]);
      G.cara(0, G.L, 0, h, 0, 'liso', AMA);
      G.bloque(0, G.L, h - 0.3, h - 0.12, -0.08, 0.3, 'liso', CRE, true);
      G.bloque(0, G.L, h - 0.12, h + 0.08, -0.14, 0.3, 'liso', CRE, true);
      lados.push(G);
    }
    cuad([p[0][0], h, p[0][1]], [p[1][0], h, p[1][1]],
         [p[2][0], h, p[2][1]], [p[3][0], h, p[3][1]], 'concreto', TEC);
    return lados;
  }

  function ritmo(G, desde, hasta, n, h, tipo) {
    const paso = (hasta - desde) / n;
    for (let i = 0; i <= n; i++) {
      const u = Math.min(hasta - 0.3, Math.max(desde + 0.3, desde + i * paso));
      G.bloque(u - 0.3, u + 0.3, 0, h - 0.3, -0.09, 0.02, 'ladrillo', LAD, false);
      if (i === n) break;
      const c = desde + (i + 0.5) * paso;
      if (tipo === 'cruz') {
        G.cara(c - 1.4, c + 1.4, 0.5, 2.8, -0.03, 'ladrillo', LAD);
        G.cara(c - 1.8, c - 1.4, 1.05, 2.3, -0.03, 'ladrillo', LAD);
        G.cara(c + 1.4, c + 1.8, 1.05, 2.3, -0.03, 'ladrillo', LAD);
        medallon(G, c, 1.67, 0.64, -0.05);
      } else if (tipo === 'vidrio') {
        // four narrow street-facing casements, stepped to follow the oblique wall
        const xc = G.P(c, 0, 0)[0];
        const o = G.P(0, 0, 0), q = G.P(G.L, 0, 0);
        const m = (q[2] - o[2]) / (q[0] - o[0]);
        for (let j = 0; j < 4; j++) {
          const x0 = xc - 1.545 + j * 0.79, x1 = x0 + 0.72;
          const z = o[2] + m * (x1 - o[0]) - 0.02;
          caja(x0, x1, 0.87, 2.63, z, z + 0.2, 'liso', CRE);
          ventana('frente', x0, x1, 0.87, 2.63, z, { vidrio: VID, marco: CRE, grosor: 0.05, saliente: 0.03 });
        }
      } else {
        G.cara(c - 1.8, c + 1.8, 0.5, 2.7, -0.03, 'ladrillo', LAD);
      }
    }
  }

  // Left gallery
  const A = galeria([[0.25, 3.95], [6.9, 2.97], [5.1, 247], [0.25, 249]], 3.6);
  ritmo(A[3], 0.2, A[3].L - 0.5, 39, 3.6, 'cruz');
  ritmo(A[1], 7.2, A[1].L - 1.5, 37, 3.6, 'liso');

  // Back gallery
  const B = galeria([[0.25, 247.8], [125.3, 225.92], [126.3, 231.8], [0.25, 252.6]], 3.7);
  ritmo(B[0], 6.2, B[0].L, 19, 3.7, 'vidrio');
  ritmo(B[1], 0, B[1].L, 1, 3.7, 'cruz');
  ritmo(B[2], 0, 14.6, 2, 3.7, 'cruz');
  ritmo(B[2], 29.2, B[2].L, 15, 3.7, 'cruz');

  // Rear wing
  const D = galeria([[97.9, 235], [111.3, 234], [116.7, 264.4], [104.05, 269.9]], 3.9);
  ritmo(D[1], 1.2, D[1].L, 5, 3.9, 'liso');
  ritmo(D[2], 0, D[2].L, 2, 3.9, 'cruz');
  ritmo(D[3], 0, D[3].L - 2, 5, 3.9, 'liso');

  // Gatekeeper's lodge behind the portal (inferred, two low storeys, lower than the portal).
  // The street front in the photos is blind, so the street-facing glass is placed on this
  // lodge and on the back gallery instead of inventing windows on the portal.
  caja(6.7, 10.2, 0, 5.2, 7.4, 9.45, 'liso', AMA);
  caja(6.7, 10.27, 5.2, 5.4, 7.3, 9.52, 'liso', CRE);
  ventana('frente', 6.85, 10.05, 0.3, 2.5, 7.4, { vidrio: VID, marco: CRE, nx: 4, ny: 1 });
  ventana('frente', 6.85, 10.05, 2.9, 4.9, 7.4, { vidrio: VID, marco: CRE, nx: 4, ny: 1 });
  ventana('der', 7.9, 9.0, 0.9, 2.5, 10.2, { vidrio: VID, marco: CRE, nx: 2, ny: 1, saliente: 0.04 });
  ventana('der', 7.9, 9.0, 3.1, 4.7, 10.2, { vidrio: VID, marco: CRE, nx: 2, ny: 1, saliente: 0.04 });
}
