export const medidas = { ancho: 40.7, fondo: 49.2, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654a, BR2 = 0x8d5039, BASE = 0x74503f, STONE = 0x8f8879, JOINT = 0x716b5f;
  const CON = 0xb9b8b3, SL = 0x363b41, SLD = 0x25292e, FR = 0x1f2224, GL = 0x7f909a, ROOF = 0x77736c;
  const X0 = 0.12, X1 = 40.4, C = 20.26, F = 0.4, R = 0.7, G = 1.3;
  const Y3 = 5.7, YM = 16.1, YT = 18.6, P = 2.55;
  const mir = (a, b) => [2 * C - b, 2 * C - a];
  const op = (nx, ny) => ({ vidrio: GL, marco: FR, nx: nx, ny: ny });

  // ---------- main volumes: perimeter block around a courtyard ----------
  caja(X0, 39.7, 0, 3, G, 16, 'concreto', STONE);
  caja(X0, X1, 3, Y3, G, 16, 'ladrillo', BR);
  caja(X0, X1, Y3, YM, R, 16, 'ladrillo', BR);
  caja(X0, 39.9, YM, YT, 0.9, 5, 'liso', SL);
  caja(X0, X1, YM, YT, 5, 16, 'ladrillo', BR);
  caja(X0, 39.4, 0, 3, 16, 48.6, 'ladrillo', BR2);
  caja(X0, 12, 3, YT, 16, 35, 'ladrillo', BR);
  caja(28, 39.95, 3, YT, 16, 35, 'ladrillo', BR);
  caja(X0, 39.95, 3, YT, 35, 48.6, 'ladrillo', BR);
  // roofs
  techo(X0, 39.9, 0.95, 5, YT + 0.02, 'concreto', ROOF);
  techo(X0, X1, 5, 16, YT + 0.02, 'concreto', ROOF);
  techo(X0, 12, 16, 35, YT + 0.02, 'concreto', ROOF);
  techo(28, 39.95, 16, 35, YT + 0.02, 'concreto', ROOF);
  techo(X0, 39.95, 35, 48.6, YT + 0.02, 'concreto', ROOF);
  techo(12, 28, 16, 35, 3.03, 'concreto', 0x9a7a68);
  // parapets
  caja(X0, X0 + 0.2, YT, YT + 0.35, 1.2, 48.6, 'ladrillo', BR2);
  caja(X1 - 0.2, X1, YT, YT + 0.35, 5, 16, 'ladrillo', BR2);
  caja(39.75, 39.95, YT, YT + 0.35, 16, 48.6, 'ladrillo', BR2);
  caja(X0, 39.95, YT, YT + 0.35, 48.4, 48.6, 'ladrillo', BR2);
  caja(12, 28, YT, YT + 0.35, 15.8, 16, 'ladrillo', BR2);
  caja(12, 28, YT, YT + 0.35, 35, 35.2, 'ladrillo', BR2);
  caja(11.8, 12, YT, YT + 0.35, 16, 35, 'ladrillo', BR2);
  caja(28, 28.2, YT, YT + 0.35, 16, 35, 'ladrillo', BR2);

  // ---------- ground floor: stone wall, brick plinth ----------
  caja(X0, 17.26, 0, 0.45, G - 0.08, G, 'ladrillo', BASE);
  caja(23.26, 39.75, 0, 0.45, G - 0.08, G, 'ladrillo', BASE);
  caja(39.7, 39.78, 0, 0.45, G - 0.08, 16, 'ladrillo', BASE);
  // stone corner on the right, two storeys high
  caja(36.2, 39.7, 0.45, Y3, G - 0.05, G, 'concreto', STONE);
  for (let i = 0; i < 19; i++) {
    const y = 0.72 + i * 0.26;
    if (y > 3.95 && y < 5.3) {
      pano('frente', 36.2, 37.2, y, y + 0.025, G - 0.06, 'liso', JOINT);
      pano('frente', 38.7, 39.7, y, y + 0.025, G - 0.06, 'liso', JOINT);
    } else {
      pano('frente', 36.2, 39.7, y, y + 0.025, G - 0.06, 'liso', JOINT);
    }
    if (y < 2.7) {
      pano('frente', X0, 1.0, y, y + 0.025, G - 0.01, 'liso', JOINT);
      pano('frente', 34.9, 36.2, y, y + 0.025, G - 0.01, 'liso', JOINT);
    }
  }
  ventana('frente', 37.3, 38.6, 4.05, 5.25, G - 0.05, op(2, 1));
  // ground windows
  const gw = [[1.1, 5.6, 6], [6.4, 10.9, 6], [11.7, 16.4, 6], [24.0, 27.6, 5], [28.4, 31.9, 5], [32.8, 34.8, 3]];
  for (const w of gw) {
    ventana('frente', w[0], w[1], 0.85, 2.65, G, op(w[2], 1));
    caja(w[0] - 0.08, w[1] + 0.08, 0.75, 0.85, G - 0.12, G, 'concreto', JOINT);
  }

  // ---------- second floor: continuous glazed strip over concrete band ----------
  const strips = [[X0, 17.26, 3], [23.26, 36.2, 3]];
  for (const s of strips) {
    caja(s[0], s[1], 2.75, Y3, F + 0.05, G, 'ladrillo', BR);
    caja(s[0], s[1], 2.75, 3.95, 0.2, F + 0.05, 'concreto', CON);
    caja(s[0], s[1], 3.95, 4.02, 0.14, F + 0.05, 'metal', 0x8e8e8b);
    const w = (s[1] - s[0]) / s[2];
    for (let i = 0; i < s[2]; i++) {
      const a = s[0] + i * w + 0.12, b = s[0] + (i + 1) * w - 0.12;
      ventana('frente', a, b, 4.05, 5.6, F + 0.05, op(6, 1));
      pano('frente', s[0] + i * w, s[0] + i * w + 0.02, 2.75, 3.95, 0.19, 'liso', 0x8f8e8a);
    }
  }

  // ---------- brick piers ----------
  const piers = [[X0, 4.3], [11.6, 17.9], mir(11.6, 17.9), [36.22, X1]];
  for (const p of piers) caja(p[0], p[1], Y3, YM, F, R, 'ladrillo', BR);
  caja(X0, X1, Y3, Y3 + 0.28, F - 0.06, R, 'ladrillo', BR2);
  caja(X0, X1, Y3 - 0.06, Y3, F, G, 'concreto', 0x9c9086);

  // single windows
  const cols = [2.25, 13.1, 16.1, 2 * C - 16.1, 2 * C - 13.1, 38.25];
  for (let f = 0; f < 4; f++) {
    const y = 6.35 + f * P;
    for (const c of cols) {
      const h = (c < 5 || c > 36) ? 0.85 : 0.62;
      ventana('frente', c - h, c + h, y, y + 1.6, F, op(2, 1));
      caja(c - h - 0.08, c + h + 0.08, y - 0.12, y, F - 0.07, F, 'ladrillo', BR2);
    }
  }

  // large paired windows (recessed bays)
  const big = (a, b, y0, y1, p) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: GL, marco: FR, nx: 3, ny: 1, grosor: 0.08 });
    const t = y0 + (y1 - y0) * 0.34;
    caja(a, b, t, t + 0.07, p - 0.07, p, 'metal', FR);
  };
  const bays = [[4.45, 7.85], [8.05, 11.45], mir(8.05, 11.45), mir(4.45, 7.85)];
  for (let f = 0; f < 4; f++) {
    const y = 6.12 + f * P;
    for (const b of bays) {
      big(b[0], b[1], y, y + 1.98, R);
      caja(b[0], b[1], y - 0.13, y, R - 0.12, R, 'ladrillo', BR2);
    }
    // central wide window
    ventana('frente', 18.05, 22.47, y, y + 1.85, R, { vidrio: GL, marco: FR, nx: 4, ny: 1, grosor: 0.08 });
    caja(18.05, 22.47, y + 0.62, y + 0.69, R - 0.07, R, 'metal', FR);
    caja(17.95, 22.57, y - 0.13, y, R - 0.12, R, 'ladrillo', BR2);
  }

  // ---------- slate mansard ----------
  const slope = (a, b, bt) => {
    cuad([a, YM, F], [b, YM, F], [bt, YT, 0.9], [a, YT, 0.9], 'liso', SL);
    for (let i = 1; i < 6; i++) {
      const t = i / 6, y = YM + 2.5 * t, z = F + 0.5 * t - 0.02, e = b + (bt - b) * t;
      inclinado(a, e, y, z, y + 0.035, z + 0.007, 'liso', SLD);
    }
  };
  slope(X0, 4.3, 4.3);
  slope(11.6, 14.6, 14.6);
  slope(25.92, 28.92, 28.92);
  slope(36.22, X1, 39.9);
  cuad([X0, YM, F], [X0, YM, 0.95], [X0, YT, 0.95], [X0, YT, 0.9], 'concreto', 0x8c887c);
  cuad([X1, YM, F], [X1, YM, 5], [39.9, YT, 5], [39.9, YT, 0.9], 'liso', SL);
  for (const c of [2.25, 13.1, 2 * C - 13.1, 38.25]) {
    const h = (c < 5 || c > 36) ? 0.85 : 0.62;
    caja(c - h - 0.1, c + h + 0.1, 16.45, 18.3, 0.46, 0.95, 'liso', SLD);
    ventana('frente', c - h, c + h, 16.55, 18.2, 0.46, op(2, 1));
  }
  for (const b of [[4.3, 11.6], mir(4.3, 11.6)]) {
    caja(b[0], b[1], YM, YT, R, 0.95, 'liso', SL);
  }
  for (const b of bays) big(b[0], b[1], 16.32, 18.35, R);
  // roof edge
  caja(X0, 14.6, YT, YT + 0.14, 0.62, 1.2, 'metal', SLD);
  caja(25.92, 39.95, YT, YT + 0.14, 0.62, 1.2, 'metal', SLD);
  caja(39.7, 39.98, YT, YT + 0.14, 1.2, 5, 'metal', SLD);

  // ---------- central brick frontispiece ----------
  const YC = 19.5, YS = 17.75;
  caja(14.6, 25.92, YM, YC, R, 2.6, 'ladrillo', BR);
  caja(14.6, 17.9, YM, YC, F, R, 'ladrillo', BR);
  caja(22.62, 25.92, YM, YC, F, R, 'ladrillo', BR);
  caja(14.5, 26.02, YC, YC + 0.14, F - 0.06, 2.7, 'ladrillo', BR2);
  for (const c of [16.1, 2 * C - 16.1]) {
    ventana('frente', c - 0.62, c + 0.62, 16.5, 18.1, F, op(2, 1));
    caja(c - 0.7, c + 0.7, 16.38, 16.5, F - 0.07, F, 'ladrillo', BR2);
  }
  // segmental arch closing the central recess
  const N = 10, aw = 2.36;
  const ay = (x) => YS + 0.85 * (1 - (x / aw) * (x / aw));
  for (let i = 0; i < N; i++) {
    const u = -aw + 2 * aw * i / N, v = -aw + 2 * aw * (i + 1) / N;
    const a = C + u, b = C + v, ya = ay(u), yb = ay(v);
    cuad([a, ya, F], [b, yb, F], [b, YC, F], [a, YC, F], 'ladrillo', BR);
    cuad([a, ya, F], [b, yb, F], [b, yb, R], [a, ya, R], 'ladrillo', BR2);
    cuad([a, ya, F - 0.02], [b, yb, F - 0.02], [b, yb + 0.26, F - 0.02], [a, ya + 0.26, F - 0.02], 'ladrillo', BR2);
  }
  ventana('frente', 18.1, 20.08, 16.4, 17.85, R, op(2, 1));
  ventana('frente', 20.44, 22.42, 16.4, 17.85, R, op(2, 1));
  // arched heads of the two upper lights
  for (const s of [-1, 1]) {
    const xi = C + s * 0.18, xo = C + s * 2.16, xm = C + s * 1.2;
    cuad([xi, 17.85, R - 0.03], [xm, 17.85, R - 0.03], [xm, 18.24, R - 0.03], [xi, 18.4, R - 0.03], 'vidrio', GL);
    cuad([xm, 17.85, R - 0.03], [xo, 17.85, R - 0.03], [xo, 17.87, R - 0.03], [xm, 18.24, R - 0.03], 'vidrio', GL);
  }

  // ---------- entrance portal ----------
  const pz = -0.9, pa = 17.26, pb = 23.26, r = 1.6, sp = 2.8;
  caja(pa, C - r, 0, Y3, pz, G, 'ladrillo', BR);
  caja(C + r, pb, 0, Y3, pz, G, 'ladrillo', BR);
  const M = 14;
  for (let i = 0; i < M; i++) {
    const t0 = Math.PI * (1 - i / M), t1 = Math.PI * (1 - (i + 1) / M);
    const a = C + r * Math.cos(t0), b = C + r * Math.cos(t1);
    const ya = sp + r * Math.sin(t0), yb = sp + r * Math.sin(t1);
    cuad([a, ya, pz], [b, yb, pz], [b, Y3, pz], [a, Y3, pz], 'ladrillo', BR);
    cuad([a, ya, pz], [b, yb, pz], [b, yb, G], [a, ya, G], 'ladrillo', BR2);
    const q = 1.95;
    cuad([a, ya, pz - 0.02], [b, yb, pz - 0.02],
      [C + q * Math.cos(t1), sp + q * Math.sin(t1), pz - 0.02],
      [C + q * Math.cos(t0), sp + q * Math.sin(t0), pz - 0.02], 'ladrillo', BR2);
  }
  caja(pa - 0.06, pb + 0.06, Y3 - 0.05, Y3 + 0.14, pz - 0.06, R, 'ladrillo', BR2);
  caja(pa - 0.04, C - r, 0, 0.45, pz - 0.04, G, 'ladrillo', BASE);
  caja(C + r, pb + 0.04, 0, 0.45, pz - 0.04, G, 'ladrillo', BASE);
  pano('frente', C - r, C + r, 0, 4.4, G - 0.02, 'ladrillo', BR2);
  ventana('frente', C - 1.5, C + 1.5, 0.03, 2.45, G - 0.02, { vidrio: 0x46525a, marco: FR, nx: 4, ny: 1, grosor: 0.1 });
  caja(C - r, C + r, 2.5, 2.8, G - 0.14, G, 'metal', FR);

  // ---------- right side facade ----------
  const rows = [3.85, 6.35, 8.9, 11.45, 14.0, 16.55];
  for (let f = 0; f < 6; f++) {
    const y = rows[f];
    const front = [[2.6, 1.2], [7.2, 1.7], [10.6, 1.2], [13.8, 1.7]];
    for (const c of front) {
      if (f === 5 && c[0] < 5) {
        caja(39.8, 40.32, 16.45, 18.3, c[0] - 0.75, c[0] + 0.75, 'liso', SLD);
        ventana('der', c[0] - 0.62, c[0] + 0.62, 16.55, 18.2, 40.32, op(2, 1));
      } else {
        ventana('der', c[0] - c[1] / 2, c[0] + c[1] / 2, y, y + 1.55, X1, op(2, 1));
      }
    }
    for (let i = 0; i < 8; i++) {
      const c = 18.4 + i * 4, h = i % 2 ? 0.6 : 1.0;
      ventana('der', c - h, c + h, y, y + 1.55, 39.95, op(2, 1));
    }
  }
  for (let i = 0; i < 4; i++) ventana('der', 2.6 + i * 3.4, 4.6 + i * 3.4, 0.85, 2.6, 39.7, op(3, 1));
  for (let i = 0; i < 7; i++) ventana('der', 18 + i * 4.2, 19.6 + i * 4.2, 0.95, 2.5, 39.4, op(2, 1));
  caja(39.95, X1, Y3, Y3 + 0.25, 15.7, 16, 'ladrillo', BR2);

  // ---------- back facade ----------
  for (let f = 0; f < 6; f++) {
    for (let i = 0; i < 9; i++) {
      const c = 2.6 + i * 4.35, h = i % 3 === 1 ? 1.4 : 0.75;
      ventana('fondo', c - h, c + h, rows[f], rows[f] + 1.55, 48.6, op(h > 1 ? 3 : 2, 1));
    }
  }
  ventana('fondo', 4, 7, 0.9, 2.5, 48.6, op(3, 1));
  ventana('fondo', 32, 35, 0.9, 2.5, 48.6, op(3, 1));
  pano('fondo', 17.5, 22.5, 0, 2.6, 48.63, 'metal', 0x4a4d4f);

  // ---------- courtyard faces ----------
  for (let f = 0; f < 6; f++) {
    const y = rows[f];
    for (let i = 0; i < 4; i++) {
      const c = 14 + i * 4;
      ventana('fondo', c - 0.9, c + 0.9, y, y + 1.5, 16, op(2, 1));
      ventana('frente', c - 0.9, c + 0.9, y, y + 1.5, 35, op(2, 1));
    }
    for (let i = 0; i < 3; i++) {
      const c = 19.5 + i * 6;
      ventana('der', c - 0.9, c + 0.9, y, y + 1.5, 12, op(2, 1));
      ventana('izq', c - 0.9, c + 0.9, y, y + 1.5, 28, op(2, 1));
    }
  }

  // ---------- chimneys and roof towers ----------
  for (const c of [4.7, 11.2, 2 * C - 11.2, 2 * C - 4.7]) {
    caja(c - 0.45, c + 0.45, YT, 19.9, 1.3, 2.7, 'ladrillo', BR2);
    caja(c - 0.52, c + 0.52, 19.9, 20.02, 1.23, 2.77, 'concreto', 0x7d6a5e);
  }
  for (const c of [8, 2 * C - 8]) {
    caja(c - 2, c + 2, YT, 20.85, 7.5, 12, 'ladrillo', BR);
    caja(c - 2.08, c + 2.08, 20.85, 21, 7.42, 12.08, 'ladrillo', BR2);
    ventana('frente', c - 0.6, c + 0.6, 19.3, 20.3, 7.5, op(2, 1));
  }
  caja(17, 23, YT, 20.7, 39, 43, 'ladrillo', BR);
  techo(17, 23, 39, 43, 20.72, 'concreto', ROOF);
}
