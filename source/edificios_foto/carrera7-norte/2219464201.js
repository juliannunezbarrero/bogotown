export const medidas = { ancho: 21.5, fondo: 39.9, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa47c62, BRICK2 = 0x936c55, CONC = 0xb3aea4, FRAME = 0x2b2d2e;
  const GLASS = 0x3b464d, ROOF = 0x85827c, METAL = 0x4a4c4d;
  const H = 3.0, N = 6, TOP = H * N;

  const lot = [[2.6,21.1],[0.6,21.6],[0,27.7],[3.6,28.5],[7.8,36.7],[10.3,39.9],[21.5,33.6],
    [14.6,21.4],[14.6,18.6],[21.5,6.5],[10.4,0],[3.7,11.4],[0,12.1],[0.7,18.2]];
  const ins = lot.map((v, i) => i === 9 ? 0.95 : 0.3);

  // Moves every edge of a polygon inwards by its own distance
  function off(poly, d) {
    const n = poly.length;
    const nor = poly.map((a, i) => {
      const b = poly[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      return [dz / L, -dx / L];
    });
    return poly.map((v, i) => {
      const k = (i + n - 1) % n, p = nor[k], q = nor[i];
      const det = p[0] * q[1] - p[1] * q[0];
      return [v[0] + (d[k] * q[1] - d[i] * p[1]) / det,
              v[1] + (p[0] * d[i] - q[0] * d[k]) / det];
    });
  }
  function edge(poly, i) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    return { a, L, u: [dx / L, dz / L], n: [-dz / L, dx / L] };
  }
  const P = (e, s, d, y) => [e.a[0] + e.u[0] * s + e.n[0] * d, y, e.a[1] + e.u[1] * s + e.n[1] * d];
  function face(e, s0, s1, y0, y1, d, mat, col) {
    cuad(P(e, s0, d, y0), P(e, s1, d, y0), P(e, s1, d, y1), P(e, s0, d, y1), mat, col);
  }
  function flat(e, s0, s1, d0, d1, y, mat, col) {
    cuad(P(e, s0, d0, y), P(e, s1, d0, y), P(e, s1, d1, y), P(e, s0, d1, y), mat, col);
  }
  function side(e, s, d0, d1, y0, y1, mat, col) {
    cuad(P(e, s, d0, y0), P(e, s, d1, y0), P(e, s, d1, y1), P(e, s, d0, y1), mat, col);
  }
  function obox(e, s0, s1, y0, y1, d0, d1, mat, col) {
    face(e, s0, s1, y0, y1, d1, mat, col);
    side(e, s0, d0, d1, y0, y1, mat, col);
    side(e, s1, d0, d1, y0, y1, mat, col);
    flat(e, s0, s1, d0, d1, y1, mat, col);
    flat(e, s0, s1, d0, d1, y0, mat, col);
  }
  function walls(poly, y0, y1, mat, col) {
    for (let i = 0; i < poly.length; i++) {
      const e = edge(poly, i);
      face(e, 0, e.L, y0, y1, 0, mat, col);
    }
  }
  function ring(poly, d, dOut, dIn, y0, y1, mat, col) {
    const o = off(poly, d.map(v => v - dOut)), q = off(poly, d.map(v => v + dIn));
    for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length;
      cuad([o[i][0], y0, o[i][1]], [o[j][0], y0, o[j][1]], [o[j][0], y1, o[j][1]], [o[i][0], y1, o[i][1]], mat, col);
      cuad([o[i][0], y1, o[i][1]], [o[j][0], y1, o[j][1]], [q[j][0], y1, q[j][1]], [q[i][0], y1, q[i][1]], mat, col);
      cuad([o[i][0], y0, o[i][1]], [o[j][0], y0, o[j][1]], [q[j][0], y0, q[j][1]], [q[i][0], y0, q[i][1]], mat, col);
    }
  }
  function win(e, s0, s1, y0, y1, deep) {
    const g = 0.08, m = (s0 + s1) / 2;
    if (deep) {
      face(e, s0, s1, y0, y1, 0.03, 'vidrio', GLASS);
      face(e, s0, s0 + g, y0, y1, 0.1, 'metal', FRAME);
      face(e, s1 - g, s1, y0, y1, 0.1, 'metal', FRAME);
      face(e, s0, s1, y0, y0 + g, 0.1, 'metal', FRAME);
      face(e, s0, s1, y1 - g, y1, 0.1, 'metal', FRAME);
      side(e, s0, 0, 0.1, y0, y1, 'metal', FRAME);
      side(e, s1, 0, 0.1, y0, y1, 'metal', FRAME);
      flat(e, s0, s1, 0, 0.1, y1, 'metal', FRAME);
    } else {
      face(e, s0, s1, y0, y1, 0.025, 'metal', FRAME);
      face(e, s0 + g, s1 - g, y0 + g, y1 - g, 0.05, 'vidrio', GLASS);
    }
    face(e, m - 0.03, m + 0.03, y0 + g, y1 - g, 0.08, 'metal', FRAME);
    face(e, s0 - 0.08, s1 + 0.08, y0 - 0.12, y0, 0.12, 'concreto', CONC);
    flat(e, s0 - 0.08, s1 + 0.08, 0, 0.12, y0, 'concreto', CONC);
  }

  // ---- main brick mass, following the lot outline ----
  const body = off(lot, ins);
  walls(body, 0, TOP + 0.9, 'ladrillo', BRICK);
  [[8,9,10,11],[11,12,13,8],[13,0,7,8],[0,1,2,3],[0,3,6,7],[3,4,5,6]].forEach(q => {
    const v = q.map(k => [body[k][0], TOP, body[k][1]]);
    cuad(v[0], v[1], v[2], v[3], 'concreto', ROOF);
  });
  ring(lot, ins, 0.06, 0.05, 0, 0.5, 'concreto', 0x99958c);
  ring(lot, ins, 0.05, 0.05, TOP - 0.15, TOP + 0.1, 'concreto', CONC);
  ring(lot, ins, 0.1, 0.22, TOP + 0.75, TOP + 0.95, 'concreto', CONC);

  // ---- street-facing oblique facades ----
  const F = edge(body, 9), G = edge(body, 10);
  const colsF = [[0.9, 2.5], [3.4, 5.0], [F.L - 2.5, F.L - 0.9]];
  const colsG = [[0.9, 2.7], [3.8, 5.6], [7.0, 8.2], [G.L - 2.7, G.L - 0.9]];
  const b0 = 5.7, b1 = F.L - 3.2;
  for (let f = 0; f < N; f++) {
    const y = f * H;
    colsF.forEach(c => win(F, c[0], c[1], y + 0.95, y + 2.5, true));
    colsG.forEach(c => win(G, c[0], c[1], y + 0.95, y + 2.5, true));
    if (f > 0) {
      // balcony column
      face(F, b0 + 0.2, b1 - 0.2, y + 0.1, y + 2.5, 0.025, 'metal', FRAME);
      face(F, b0 + 0.3, b1 - 0.3, y + 0.18, y + 2.4, 0.05, 'vidrio', GLASS);
      const m = (b0 + b1) / 2;
      face(F, m - 0.04, m + 0.04, y + 0.1, y + 2.4, 0.08, 'metal', FRAME);
      obox(F, b0, b1, y - 0.12, y + 0.1, 0, 0.8, 'concreto', CONC);
      face(F, b0, b1, y + 0.1, y + 1.0, 0.77, 'vidrio', 0x66757a);
      side(F, b0, 0, 0.77, y + 0.1, y + 1.0, 'vidrio', 0x66757a);
      side(F, b1, 0, 0.77, y + 0.1, y + 1.0, 'vidrio', 0x66757a);
      obox(F, b0, b1, y + 1.0, y + 1.07, 0.72, 0.8, 'metal', METAL);
    }
  }
  // entrance under the balconies
  face(F, b0 + 0.1, b1 - 0.1, 0, 2.6, 0.08, 'metal', FRAME);
  const dw = (b1 - b0 - 0.4) / 3;
  for (let i = 0; i < 3; i++) {
    face(F, b0 + 0.2 + i * dw + 0.04, b0 + 0.2 + (i + 1) * dw - 0.04, 0.1, 2.5, 0.11, 'vidrio', GLASS);
  }
  obox(F, b0 - 0.3, b1 + 0.3, 2.65, 2.85, 0, 0.88, 'concreto', CONC);

  // ---- remaining facades: same square windows, regular rhythm ----
  const counts = [0, 2, 1, 3, 1, 4, 4, 1, 4, 0, 0, 1, 2, 1];
  for (let i = 0; i < counts.length; i++) {
    const n = counts[i];
    if (!n) continue;
    const e = edge(body, i), step = e.L / n, w = Math.min(1.7, step * 0.5);
    for (let f = 0; f < N; f++) {
      for (let c = 0; c < n; c++) {
        const m = (c + 0.5) * step;
        win(e, m - w / 2, m + w / 2, f * H + 0.95, f * H + 2.5, false);
      }
    }
  }

  // ---- set-back top storey, leaving terraces on the street sides ----
  function attic(poly, d, cols) {
    const q = off(poly, d), y1 = TOP + 3.0;
    walls(q, TOP, y1 + 0.3, 'ladrillo', BRICK2);
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', ROOF);
    ring(poly, d, 0.2, 0.2, y1 + 0.05, y1 + 0.4, 'concreto', CONC);
    for (let i = 0; i < 4; i++) {
      const n = cols[i];
      if (!n) continue;
      const e = edge(q, i), step = e.L / n, w = Math.min(2.2, step * 0.62);
      for (let c = 0; c < n; c++) {
        const m = (c + 0.5) * step;
        win(e, m - w / 2, m + w / 2, TOP + 0.5, TOP + 2.55, true);
      }
    }
  }
  attic([lot[8], lot[9], lot[10], lot[11]], [0.9, 2.3, 3.2, 0.5], [3, 3, 3, 0]);
  attic([[2.6, 21.1], [8.6, 37.0], [21.5, 33.6], [14.6, 21.4]], [1.5, 3.0, 1.0, 0.6], [3, 3, 3, 0]);

  // ---- lift and stair core, rooftop equipment ----
  caja(8, 12.5, TOP, 23.0, 16.2, 20.8, 'ladrillo', BRICK2);
  caja(7.85, 12.65, 23.0, 23.2, 16.05, 20.95, 'concreto', CONC);
  ventana('izq', 17.6, 19.4, 21.5, 22.5, 8, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('frente', 9.3, 11.2, 21.8, 22.6, 16.2, { vidrio: GLASS, marco: FRAME, nx: 2 });
  caja(12.0, 13.4, TOP + 3, TOP + 4, 9.0, 10.4, 'metal', 0x9a9c9b);
  caja(11.5, 13.3, TOP + 3, TOP + 4.1, 27.5, 29.3, 'metal', 0x9a9c9b);
}
