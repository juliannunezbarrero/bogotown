export const medidas = { ancho: 51.5, fondo: 24.8, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEJA = 0xa87e6d, TEJA2 = 0xbd9684, TEJA3 = 0x96695a, CAB = 0xc9b3a4;
  const LAD = 0x9a7059, LAD2 = 0xa08c75, NEGRO = 0x1d1b1a, ALERO = 0x332b27;
  const VID = 0x51616b, ZOC = 0x857b70;

  // outward normal of the edge a->b (front runs left to right)
  const dirOf = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return { d: [dx / l, dz / l], n: [dz / l, -dx / l], l };
  };
  const inset = (P, k) => P.map((v, i) => {
    const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length];
    const n1 = dirOf(a, v).n, n2 = dirOf(v, b).n;
    const q = k / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [v[0] - (n1[0] + n2[0]) * q, v[1] - (n1[1] + n2[1]) * q];
  });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];

  // vertical rectangle on an oblique wall, s0..s1 metres along the edge
  const placa = (a, b, s0, s1, y0, y1, off, mat, col) => {
    const { d, n } = dirOf(a, b);
    const x0 = a[0] + d[0] * s0 + n[0] * off, z0 = a[1] + d[1] * s0 + n[1] * off;
    const x1 = a[0] + d[0] * s1 + n[0] * off, z1 = a[1] + d[1] * s1 + n[1] * off;
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
  };
  const vent = (a, b, f, w, y0, y1, nx) => {
    const c = dirOf(a, b).l * f, s0 = c - w / 2, s1 = c + w / 2, g = 0.1;
    placa(a, b, s0, s1, y0, y1, 0.04, 'vidrio', VID);
    placa(a, b, s0 - g, s1 + g, y1 - 0.03, y1 + g, 0.08, 'metal', NEGRO);
    placa(a, b, s0 - g, s1 + g, y0 - g, y0 + 0.03, 0.08, 'metal', NEGRO);
    placa(a, b, s0 - g, s0 + 0.03, y0, y1, 0.08, 'metal', NEGRO);
    placa(a, b, s1 - 0.03, s1 + g, y0, y1, 0.08, 'metal', NEGRO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      placa(a, b, s - 0.035, s + 0.035, y0, y1, 0.07, 'metal', NEGRO);
    }
  };

  // one roof triangle with rows of clay tiles running down the slope
  const faldon = (a, b, c, d) => {
    cuad(a, b, mid(b, c), c, 'liso', TEJA);
    const S = p => p[0] * d[0] + p[2] * d[1];
    const T = [a, b, c], s = T.map(S);
    const lo = Math.min(s[0], s[1], s[2]) + 0.15, hi = Math.max(s[0], s[1], s[2]) - 0.15;
    for (let k = Math.ceil(lo / 0.5); k * 0.5 <= hi; k++) {
      const v = k * 0.5, pts = [];
      for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3;
        if ((s[i] <= v) !== (s[j] <= v)) {
          const t = (v - s[i]) / (s[j] - s[i]);
          pts.push([0, 1, 2].map(m => T[i][m] + (T[j][m] - T[i][m]) * t));
        }
      }
      if (pts.length < 2) continue;
      const p = pts[0], q = pts[1];
      if (Math.abs(p[0] - q[0]) + Math.abs(p[2] - q[2]) < 0.4) continue;
      const w = 0.12, h = 0.045;
      cuad([p[0] - d[0] * w, p[1] + h, p[2] - d[1] * w], [p[0] + d[0] * w, p[1] + h, p[2] + d[1] * w],
           [q[0] + d[0] * w, q[1] + h, q[2] + d[1] * w], [q[0] - d[0] * w, q[1] + h, q[2] - d[1] * w],
           'liso', k % 3 === 0 ? TEJA3 : TEJA2);
    }
  };
  // ridge and hip caps
  const caballete = (p, q) => {
    const { n } = dirOf([p[0], p[2]], [q[0], q[2]]);
    const a = [0, 1, 2].map(m => p[m] + (q[m] - p[m]) * 0.04);
    for (const k of [-0.17, 0.17]) {
      cuad([a[0], a[1] + 0.12, a[2]], [q[0], q[1] + 0.12, q[2]],
           [q[0] + n[0] * k, q[1] - 0.04, q[2] + n[1] * k], [a[0] + n[0] * k, a[1] - 0.04, a[2] + n[1] * k],
           'liso', CAB);
    }
  };

  const volumen = (P, alero, cumb, yc, asg, col, wins) => {
    const E = inset(P, 0.05), W = inset(P, 0.55), N = P.length;
    const R = cumb.map(r => [r[0], yc, r[1]]);
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, l = dirOf(W[i], W[j]).l;
      placa(W[i], W[j], 0, l, 0, alero, 0, 'ladrillo', col);
      placa(W[i], W[j], 0, l, 0, 0.4, 0.03, 'concreto', ZOC);
      placa(W[i], W[j], 0, l, alero - 0.36, alero - 0.16, 0.03, 'ladrillo', 0x7d5a49);
      // fascia and soffit
      placa(E[i], E[j], 0, dirOf(E[i], E[j]).l, alero - 0.16, alero, 0, 'liso', ALERO);
      cuad([W[i][0], alero - 0.15, W[i][1]], [W[j][0], alero - 0.15, W[j][1]],
           [E[j][0], alero - 0.15, E[j][1]], [E[i][0], alero - 0.15, E[i][1]], 'liso', ALERO);
      // roof slopes
      const a = [E[i][0], alero, E[i][1]], b = [E[j][0], alero, E[j][1]];
      const d = dirOf(E[i], E[j]).d, ra = R[asg[i]], rb = R[asg[j]];
      faldon(a, b, rb, d);
      if (asg[i] !== asg[j]) faldon(a, rb, ra, d);
      caballete(a, ra);
    }
    caballete(R[0], R[1]);
    for (const w of wins) vent(W[w[0]], W[(w[0] + 1) % N], w[1], w[2], w[3], w[4], w[5]);
  };

  // solid core
  caja(20, 31, 0, 5.8, 5.5, 12, 'ladrillo', LAD);

  // left wing, two storeys
  volumen([[9.2, 6.6], [18, 8.8], [18, 12.15], [7.3, 24.8], [2.3, 21.2], [0.65, 15.05]],
    5.4, [[6.8, 15.6], [17.2, 10.5]], 7.1, [0, 1, 1, 0, 0, 0], LAD2, [
      [0, 0.38, 2.9, 4.0, 5.0, 3], [0, 0.68, 1.5, 3.9, 5.0, 2],
      [0, 0.38, 2.6, 0.9, 2.3, 3], [0, 0.68, 1.5, 0.9, 2.3, 2],
      [2, 0.35, 2, 3.8, 4.95, 2], [2, 0.6, 2, 3.8, 4.95, 2], [2, 0.85, 1.6, 3.8, 4.95, 2],
      [2, 0.35, 2, 0.9, 2.3, 2], [2, 0.6, 2.4, 0.45, 2.4, 3], [2, 0.85, 1.6, 0.9, 2.3, 2],
      [3, 0.5, 2, 3.8, 4.95, 2], [3, 0.5, 2, 0.9, 2.3, 2],
      [4, 0.55, 2, 3.8, 4.95, 2], [4, 0.6, 1.8, 0.9, 2.3, 2],
      [5, 0.3, 2.2, 4.15, 4.98, 2], [5, 0.7, 2.2, 4.15, 4.98, 2]
    ]);

  // central block, slightly taller
  volumen([[16.1, 8.3], [18.74, 4], [33.08, 4], [35.5, 7.8], [31.2, 12.5], [16.1, 14.4]],
    6.0, [[20.8, 9.2], [30.3, 8.6]], 7.95, [0, 0, 1, 1, 1, 0], LAD, [
      [0, 0.62, 2, 4.3, 5.55, 2], [0, 0.5, 1.6, 0.9, 2.3, 2],
      [2, 0.45, 2, 4.4, 5.55, 2], [2, 0.6, 1.4, 0.9, 2.3, 2],
      [4, 0.2, 2, 4.2, 5.5, 2], [4, 0.5, 2.6, 4.2, 5.5, 3], [4, 0.8, 2, 4.2, 5.5, 2],
      [4, 0.2, 2, 0.9, 2.4, 2], [4, 0.5, 3.4, 0.45, 2.5, 4], [4, 0.8, 2, 0.9, 2.4, 2]
    ]);
  for (const v of [[19.8, 21.6, 2], [24.5, 27.5, 3], [30.4, 32.2, 2]])
    ventana('frente', v[0], v[1], 4.6, 5.55, 4.55, { vidrio: VID, marco: NEGRO, grosor: 0.1, nx: v[2], ny: 1 });

  // right wing, two storeys
  volumen([[32.5, 8.5], [42.8, 6.14], [50.94, 14.4], [49.3, 21.4], [44.1, 24.2], [30.2, 11.6]],
    5.7, [[32.6, 10.3], [44.8, 14.8]], 7.6, [0, 1, 1, 1, 1, 0], LAD, [
      [0, 0.55, 2.2, 4.0, 5.2, 2], [0, 0.76, 1.3, 4.0, 5.2, 1],
      [0, 0.55, 2.2, 0.9, 2.3, 2], [0, 0.76, 1.3, 0.9, 2.3, 1],
      [1, 0.28, 2.6, 4.2, 5.25, 3], [1, 0.72, 2.4, 4.2, 5.25, 2],
      [2, 0.62, 2.2, 4.0, 5.2, 2], [2, 0.65, 2, 0.9, 2.3, 2],
      [3, 0.5, 2.2, 4.0, 5.2, 2], [3, 0.5, 2.2, 0.9, 2.3, 2],
      [4, 0.15, 2, 4.0, 5.2, 2], [4, 0.4, 2, 4.0, 5.2, 2], [4, 0.65, 2, 4.0, 5.2, 2],
      [4, 0.15, 2, 0.9, 2.3, 2], [4, 0.4, 2.8, 0.45, 2.4, 3], [4, 0.65, 2, 0.9, 2.3, 2]
    ]);

  // single-storey front body with hipped tile roof
  volumen([[21.2, 0.1], [30.6, 0.1], [33.7, 5], [18.15, 5]],
    2.85, [[23.6, 4.95], [28.4, 4.95]], 4.45, [0, 1, 1, 0], LAD, [
      [1, 0.42, 1.8, 0.9, 2.3, 2], [3, 0.58, 1.8, 0.9, 2.3, 2]
    ]);
  ventana('frente', 22.2, 24.3, 0.9, 2.3, 0.65, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 3, ny: 1 });
  ventana('frente', 27.7, 29.8, 0.9, 2.3, 0.65, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 3, ny: 1 });
  // entrance: timber double door with glazed sidelights
  caja(25.2, 26.8, 0, 2.3, 0.55, 0.7, 'liso', 0x4a3226);
  pano('frente', 25.98, 26.02, 0.05, 2.25, 0.69, 'liso', NEGRO);
  ventana('frente', 24.8, 25.15, 0.1, 2.3, 0.65, { vidrio: VID, marco: NEGRO });
  ventana('frente', 26.85, 27.2, 0.1, 2.3, 0.65, { vidrio: VID, marco: NEGRO });
  caja(24.7, 27.3, 0, 0.1, 0.2, 0.7, 'concreto', ZOC);

  // low tiled bodies wrapping both ends
  volumen([[6.9, 6.0], [10.5, 6.92], [1.02, 16.4], [0.0, 12.8]],
    2.7, [[8.05, 9.07], [3.05, 14.0]], 4.0, [0, 0, 1, 1], LAD2, [
      [3, 0.28, 2, 0.9, 2.2, 2], [3, 0.72, 2, 0.9, 2.2, 2], [0, 0.45, 1.3, 0.9, 2.2, 1]
    ]);
  volumen([[41.4, 6.46], [45.1, 5.6], [51.5, 12.1], [50.46, 16.4]],
    2.7, [[43.7, 8.46], [48.6, 13.45]], 4.0, [0, 0, 1, 1], LAD, [
      [1, 0.28, 2, 0.9, 2.2, 2], [1, 0.72, 2, 0.9, 2.2, 2], [0, 0.55, 1.4, 0.9, 2.2, 1]
    ]);

  // brick chimneys
  const chimenea = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', 0x8f6550);
    caja(x0 - 0.08, x1 + 0.08, y1, y1 + 0.15, z0 - 0.08, z1 + 0.08, 'concreto', 0x8d7f73);
    caja(x0 + 0.2, x1 - 0.2, y1 + 0.15, y1 + 0.3, z0 + 0.2, z1 - 0.2, 'liso', NEGRO);
  };
  chimenea(35.45, 36.8, 8.0, 9.2, 0, 7.9);
  chimenea(21.2, 22.0, 9.3, 10.1, 5.5, 8.4);
  chimenea(8.2, 9.0, 15.4, 16.2, 5, 7.9);
  chimenea(45.6, 46.5, 15.2, 16.1, 5, 8.2);

  // small wall lamps under the eaves
  caja(23.0, 23.2, 5.25, 5.45, 4.4, 4.6, 'metal', NEGRO);
  caja(29.0, 29.2, 5.25, 5.45, 4.4, 4.6, 'metal', NEGRO);
}
