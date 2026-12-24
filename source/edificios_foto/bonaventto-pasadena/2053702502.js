export const medidas = { ancho: 14.8, fondo: 22.4, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeeede8, FAS = 0xf6f5f0, TEJA = [0xb07a5c, 0xa66c50, 0xbd8b6c, 0x98644c, 0xb5846a, 0xa87860];
  const BASE = 0x7a4c3a, MAD = 0x7b6a43, OSC = 0x33302a, BEIGE = 0xa38b69, VID = 0x2c3432, VERDE = 0x38453a;
  const E = 2.75, R = 4.5;

  // ---------- walls ----------
  caja(1.75, 14.7, 0, 2.65, 0.8, 8.1, 'concreto', BL);
  caja(2.1, 14.7, 0, 2.65, 8.1, 9.5, 'concreto', BL);
  caja(2.1, 11.1, 0, 2.65, 9.5, 10.45, 'concreto', BL);
  caja(0.4, 1.8, 0, 2.65, 4.3, 8.05, 'concreto', BL);
  caja(0.4, 7.05, 0, 2.65, 10.45, 22.1, 'concreto', BL);
  caja(7.05, 11.1, 0, 2.65, 10.45, 13.5, 'concreto', BL);
  cuad([11.1, 0, 13.5], [9.48, 0, 16.75], [9.48, E, 16.75], [11.1, E, 13.5], 'concreto', BL);
  cuad([9.48, 0, 16.75], [7.05, 0, 22.1], [7.05, E, 22.1], [9.48, E, 16.75], 'concreto', BL);

  // eave slabs / white fascias
  caja(0.03, 7.08, 2.6, 2.74, 10.33, 22.27, 'liso', FAS);
  caja(1.53, 14.73, 2.6, 2.74, 0.53, 9.56, 'liso', FAS);
  caja(7.2, 14.73, 2.6, 2.74, 0.03, 0.6, 'liso', FAS);
  caja(0.03, 1.7, 2.6, 2.74, 4.08, 8.22, 'liso', FAS);
  caja(1.53, 11.15, 2.6, 2.74, 9.5, 10.4, 'liso', FAS);

  // gable ends
  cuad([0, E, 10.34], [1.5, E, 10.34], [4.2, R, 10.34], [2.1, 3.625, 10.34], 'liso', FAS);
  cuad([14.7, 2.6, 0.05], [14.7, 2.6, 9.55], [14.7, 4.2, 4.8], [14.7, 3.45, 2.35], 'concreto', BL);

  // ---------- tiled roofs ----------
  const corte = (poly, k, v) => {
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if ((a[k] - v) * (b[k] - v) > 0 || a[k] === b[k]) continue;
      const t = (v - a[k]) / (b[k] - a[k]);
      const o = a[1 - k] + (b[1 - k] - a[1 - k]) * t;
      lo = Math.min(lo, o); hi = Math.max(hi, o);
    }
    return [lo, hi];
  };
  // k = axis along the eave (0: x, 1: z); ribs run along the other axis
  const falda = (poly, k, fy, sem) => {
    let s0 = 1e9, s1 = -1e9;
    for (const p of poly) { s0 = Math.min(s0, p[k]); s1 = Math.max(s1, p[k]); }
    s0 += 0.002; s1 -= 0.002;
    const n = Math.max(1, Math.round((s1 - s0) / 0.3)), d = (s1 - s0) / n;
    const P = (s, t, h) => {
      const x = k === 0 ? s : t, z = k === 0 ? t : s;
      return [x, fy(x, z) + h, z];
    };
    for (let i = 0; i < n; i++) {
      const a = s0 + i * d, b = a + d, m = a + d / 2;
      const ca = corte(poly, k, a), cb = corte(poly, k, b), cm = corte(poly, k, m);
      cuad(P(a, ca[0], 0), P(b, cb[0], 0), P(b, cb[1], 0), P(a, ca[1], 0), 'liso', BASE);
      const len = cm[1] - cm[0];
      if (len < 0.12) continue;
      const q = Math.max(1, Math.round(len / 1.4)), w = d * 0.36;
      for (let j = 0; j < q; j++) {
        const t0 = cm[0] + len * j / q, t1 = cm[0] + len * (j + 1) / q;
        const c = TEJA[(i * 5 + j * 7 + ((i * i + j * 3 + sem) % 4)) % 6];
        cuad(P(m - w, t0, 0.01), P(m, t0, 0.09), P(m, t1, 0.09), P(m - w, t1, 0.01), 'liso', c);
        cuad(P(m, t0, 0.09), P(m + w, t0, 0.01), P(m + w, t1, 0.01), P(m, t1, 0.09), 'liso', c);
      }
    }
  };
  const xe = z => z < 13.5 ? 11.2 : z < 16.8 ? 11.2 - 1.65 * (z - 13.5) / 3.3 : 9.55 - 2.4 * (z - 16.8) / 5.5;
  // rear wing
  falda([[0, 10.3], [4.2, 10.3], [4.2, 19.5], [0, 22.3]], 1, x => E + x * 1.75 / 4.2, 0);
  falda([[4.2, 4.8], [5.4, 4.8], [11.2, 9.6], [11.2, 13.5], [9.55, 16.8], [7.15, 22.3], [4.2, 19.5]], 1,
    (x, z) => R - 1.75 * (x - 4.2) / (xe(z) - 4.2), 1);
  falda([[0, 22.3], [7.15, 22.3], [4.2, 19.5]], 0, (x, z) => E + (22.3 - z) * 0.625, 2);
  // central hip
  falda([[1.5, 0.5], [4.2, 3.4], [4.2, 10.3], [1.5, 10.3]], 1, x => E + (x - 1.5) * 1.75 / 2.7, 3);
  falda([[1.5, 0.5], [7.2, 0.5], [4.2, 3.4]], 0, (x, z) => E + (z - 0.5) * 1.75 / 2.9, 1);
  falda([[7.2, 0.5], [4.2, 3.4], [4.2, 4.8], [4.71, 4.8]], 1, x => E + (7.2 - x) * 1.75 / 3, 2);
  // garage wing
  falda([[7.2, 0], [14.75, 0], [14.75, 4.8], [4.71, 4.8]], 0, (x, z) => E + z * 1.45 / 4.8, 0);
  falda([[5.4, 4.8], [14.75, 4.8], [14.75, 9.6], [11.2, 9.6]], 0, (x, z) => E + (9.6 - z) * 1.45 / 4.8, 3);
  // small projecting volume on the garden side
  falda([[0, 4.05], [1.5, 4.05], [3.04, 6.15], [1.3, 6.15]], 0, (x, z) => E + (z - 4.05) / 2.1, 2);
  falda([[0, 8.25], [1.5, 8.25], [3.04, 6.15], [1.3, 6.15]], 0, (x, z) => E + (8.25 - z) / 2.1, 1);
  falda([[0, 4.05], [0, 8.25], [1.3, 6.15]], 1, x => E + x / 1.3, 0);

  // ridge and hip caps
  const cumbre = (p, q) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * 0.15, nz = dx / l * 0.15;
    for (const s of [-1, 1]) {
      const f = (v, o, h) => [Math.min(14.8, Math.max(0, v[0] + nx * o)), v[1] + h, Math.min(22.4, v[2] + nz * o)];
      cuad(f(p, s, 0), f(p, 0, 0.14), f(q, 0, 0.14), f(q, s, 0), 'liso', s > 0 ? 0xb58a70 : 0xa87c64);
    }
  };
  cumbre([4.2, R, 3.4], [4.2, R, 19.5]);
  cumbre([1.5, E, 0.5], [4.2, R, 3.4]);
  cumbre([7.2, E, 0.5], [4.2, R, 3.4]);
  cumbre([4.71, 4.2, 4.8], [14.75, 4.2, 4.8]);
  cumbre([0.05, E, 22.25], [4.2, R, 19.5]);
  cumbre([7.12, E, 22.25], [4.2, R, 19.5]);
  cumbre([1.3, 3.75, 6.15], [3.04, 3.75, 6.15]);
  cumbre([0.05, E, 4.1], [1.3, 3.75, 6.15]);
  cumbre([0.05, E, 8.2], [1.3, 3.75, 6.15]);
  cumbre([0.1, E + 0.04, 10.36], [4.2, R, 10.36]);
  // service mast on the hip
  caja(4.17, 4.23, 4.4, 5.38, 3.5, 3.56, 'metal', 0x4a4a48);
  caja(4.0, 4.4, 5.15, 5.19, 3.51, 3.55, 'metal', 0x4a4a48);

  // ---------- helpers for grilles and tiled awnings ----------
  const reja = (cara, a0, a1, y0, y1, p, n, col, nh) => {
    const b = (u0, u1, v0, v1) => cara === 'frente'
      ? caja(u0, u1, v0, v1, p - 0.1, p, 'metal', col)
      : caja(p - 0.1, p, v0, v1, u0, u1, 'metal', col);
    for (let i = 0; i <= n; i++) {
      const c = a0 + (a1 - a0) * i / n;
      b(c - 0.015, c + 0.015, y0, y1);
    }
    for (let j = 0; j <= nh; j++) {
      const y = y0 + (y1 - y0) * j / nh;
      b(a0, a1, y - 0.015, y + 0.015);
    }
  };
  const alero = (cara, a0, a1, p, sal) => {
    const P = (a, o, y) => cara === 'frente' ? [a, y, p - o] : [p - o, y, a];
    const y1 = 2.58, y0 = 2.3;
    cuad(P(a0, 0, y1), P(a1, 0, y1), P(a1, sal, y0), P(a0, sal, y0), 'liso', 0x3f3a33);
    cuad(P(a0, sal, y0), P(a1, sal, y0), P(a1, 0, y0 - 0.02), P(a0, 0, y0 - 0.02), 'liso', MAD);
    const n = Math.round((a1 - a0) / 0.2), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const m = a0 + (i + 0.5) * d, c = i % 2 ? 0x6d6253 : 0x57503f;
      cuad(P(m - 0.07, 0, y1), P(m, 0, y1 + 0.05), P(m, sal, y0 + 0.05), P(m - 0.07, sal, y0), 'liso', c);
      cuad(P(m, 0, y1 + 0.05), P(m + 0.07, 0, y1), P(m + 0.07, sal, y0), P(m, sal, y0 + 0.05), 'liso', c);
    }
  };

  // ---------- main facade: big grilled window + garage ----------
  ventana('frente', 2.3, 6.9, 0.55, 2.4, 0.8, {vidrio: VID, marco: 0x5d5038, nx: 4, ny: 1, grosor: 0.09});
  reja('frente', 2.35, 6.85, 0.6, 2.35, 0.76, 26, 0x6d5f45, 3);
  caja(2.2, 7.0, 0.45, 0.55, 0.65, 0.85, 'liso', FAS);

  caja(7.3, 7.95, 0, 2.62, 0.2, 0.85, 'concreto', BL);
  caja(14.3, 14.7, 0, 2.62, 0.2, 0.85, 'concreto', BL);
  caja(7.95, 14.3, 2.25, 2.62, 0.2, 0.85, 'concreto', BL);
  pano('frente', 7.95, 8.95, 0, 2.25, 0.77, 'liso', 0x24221f);
  ventana('frente', 8.1, 8.85, 0.9, 2.1, 0.76, {vidrio: 0x20262a, marco: OSC});
  caja(8.95, 14.3, 0, 2.25, 0.5, 0.82, 'liso', BEIGE);
  for (let h = 0; h < 2; h++) {
    const x0 = 8.95 + h * 2.675, x1 = x0 + 2.675;
    caja(x0, x0 + 0.1, 0, 2.25, 0.42, 0.52, 'liso', 0x8f7857);
    caja(x1 - 0.1, x1, 0, 2.25, 0.42, 0.52, 'liso', 0x8f7857);
    caja(x0, x1, 2.13, 2.25, 0.42, 0.52, 'liso', 0x8f7857);
    caja(x0, x1, 0.02, 0.16, 0.42, 0.52, 'liso', 0x8f7857);
    for (let i = 0; i < 9; i++) {
      const c = x0 + 0.24 + i * 0.275;
      pano('frente', c - 0.025, c + 0.025, 0.3, 2.0, 0.49, 'liso', 0x5a4a35);
      caja(c + 0.06, c + 0.18, 0.16, 2.13, 0.45, 0.51, 'liso', 0xb09874);
    }
  }
  caja(10.9, 11.25, 2.36, 2.5, 0.17, 0.21, 'metal', OSC);

  // corner window of the small projecting volume (front and garden side)
  ventana('frente', 0.55, 1.6, 0.75, 2.25, 4.3, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
  reja('frente', 0.58, 1.57, 0.8, 2.2, 4.26, 7, OSC, 3);
  ventana('izq', 4.45, 5.9, 0.75, 2.25, 0.4, {vidrio: VID, marco: VERDE, nx: 3, ny: 1});
  reja('izq', 4.48, 5.87, 0.8, 2.2, 0.36, 9, OSC, 3);
  caja(0.2, 0.45, 0.65, 0.75, 4.35, 6.0, 'liso', MAD);
  alero('izq', 4.4, 6.9, 0.4, 0.34);
  // setback window near the street corner
  ventana('izq', 1.5, 3.1, 0.8, 2.25, 1.75, {vidrio: VID, marco: MAD, nx: 3, ny: 1});
  reja('izq', 1.53, 3.07, 0.85, 2.2, 1.71, 9, OSC, 3);

  // ---------- garden side: rear wing windows ----------
  for (const [a, b] of [[12.85, 15.0], [15.95, 18.15]]) {
    ventana('izq', a, b, 0.6, 2.25, 0.4, {vidrio: 0x3a3a2e, marco: MAD, nx: 4, ny: 1, grosor: 0.1, saliente: 0.12});
    reja('izq', a + 0.08, b - 0.08, 0.68, 2.2, 0.36, 16, 0x8a774c, 5);
    caja(0.18, 0.45, 0.5, 0.6, a - 0.08, b + 0.08, 'liso', MAD);
    for (let i = 0; i < 4; i++) {
      const c = a + 0.15 + i * (b - a - 0.3) / 3;
      caja(0.24, 0.45, 0.36, 0.5, c - 0.05, c + 0.05, 'liso', MAD);
    }
    alero('izq', a - 0.22, b + 0.22, 0.4, 0.38);
  }
  ventana('izq', 19.3, 20.45, 1.8, 2.45, 0.4, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
  reja('izq', 19.33, 20.42, 1.84, 2.41, 0.36, 7, OSC, 2);
  caja(0.25, 0.45, 1.7, 1.8, 19.25, 20.5, 'liso', VERDE);

  // ---------- recessed arched entrance ----------
  const z0 = 8.35, z1 = 10.2, zc = (z0 + z1) / 2, rz = (z1 - z0) / 2;
  const arco = z => 1.8 + 0.72 * Math.sqrt(Math.max(0, 1 - Math.pow((z - zc) / rz, 2)));
  pano('izq', z0, z1, 0, 1.8, 2.06, 'liso', 0x3c3325);
  for (let i = 0; i < 12; i++) {
    const a = z0 + (z1 - z0) * i / 12, b = z0 + (z1 - z0) * (i + 1) / 12;
    cuad([2.06, 1.8, a], [2.06, 1.8, b], [2.06, arco(b), b], [2.06, arco(a), a], 'vidrio', 0x25231f);
    cuad([2.02, arco(a), a], [2.02, arco(b), b], [2.02, arco(b) + 0.07, b], [2.02, arco(a) + 0.07, a], 'liso', 0x5c4b33);
  }
  for (let i = 0; i <= 14; i++) {
    const c = z0 + 0.02 + (z1 - z0 - 0.04) * i / 14;
    caja(2.0, 2.1, 0.03, Math.max(1.8, arco(c)), c - 0.018, c + 0.018, 'liso', 0x7a6545);
  }
  for (let j = 0; j < 8; j++) caja(2.01, 2.1, 0.05 + j * 0.25, 0.08 + j * 0.25, z0, z1, 'liso', 0x7a6545);
  caja(1.98, 2.1, 0, 1.8, zc - 0.05, zc + 0.05, 'liso', 0x5c4b33);
  caja(1.98, 2.1, 1.76, 1.86, z0, z1, 'liso', 0x5c4b33);
  caja(1.5, 2.15, 0, 0.08, 8.1, 10.45, 'ladrillo', 0x9c6a58);
  // little window with awning in the side of the recess
  ventana('frente', 0.85, 1.6, 1.0, 2.2, 10.45, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
  alero('frente', 0.7, 1.75, 10.45, 0.32);

  // ---------- back (inferred) ----------
  ventana('fondo', 1.2, 2.8, 0.95, 2.2, 22.1, {vidrio: VID, marco: MAD, nx: 2, ny: 1});
  ventana('fondo', 4.2, 5.8, 0.95, 2.2, 22.1, {vidrio: VID, marco: MAD, nx: 2, ny: 1});
  ventana('der', 10.4, 12.6, 0.4, 2.2, 11.1, {vidrio: VID, marco: MAD, nx: 3, ny: 1});
}
