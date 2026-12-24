export const medidas = { ancho: 8.6, fondo: 18.7, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb8ae9a, B2 = 0xaca28e, V = 0x5c8c47, V2 = 0x47713a, G = 0x74737a, G2 = 0x67666d;
  const M = 0x3a2f2b, GL = 0x59666d, R = 0x85827b;
  const H0 = 2.5, H = 2.6, N = 6, TOP = 18.8, ZQ = 8.5, ZF = 15.1, YF = 17.4;
  const op = { vidrio: GL, marco: M };

  // Prism whose front follows the oblique front line z = x / 6
  const ob = (xa, xb, y0, y1, d, zb, mat, col) => {
    const za = xa / 6 + d, zc = xb / 6 + d;
    cuad([xa, y0, za], [xb, y0, zc], [xb, y1, zc], [xa, y1, za], mat, col);
    cuad([xa, y0, zb], [xa, y0, za], [xa, y1, za], [xa, y1, zb], mat, col);
    cuad([xb, y0, zc], [xb, y0, zb], [xb, y1, zb], [xb, y1, zc], mat, col);
    cuad([xa, y1, za], [xb, y1, zc], [xb, y1, zb], [xa, y1, zb], mat, col);
    cuad([xa, y0, za], [xb, y0, zc], [xb, y0, zb], [xa, y0, zb], mat, col);
  };

  // ---- Main volumes ----
  caja(0.08, 3.6, 0, H0, 1.0, ZF, 'concreto', B2);
  caja(3.6, 8.5, 0, H0, 2.9, ZF, 'concreto', B2);
  caja(0.08, 3.6, H0, YF, 0.75, ZF, 'concreto', B);
  caja(3.6, 8.5, H0, YF, 2.5, ZF, 'concreto', B);
  caja(0.08, 5.7, 0, 15.9, ZF, 18.5, 'concreto', B);
  techo(0.08, 5.7, ZF, 18.5, 15.92, 'concreto', R);

  // Flat front half of the roof, with parapets
  caja(0.08, 3.6, YF, 18.45, 0.75, ZQ, 'concreto', B);
  caja(3.6, 8.5, YF, 18.45, 2.5, ZQ, 'concreto', B);
  techo(0.25, 3.6, 0.9, ZQ - 0.15, 18.47, 'concreto', R);
  techo(3.6, 8.35, 2.65, ZQ - 0.15, 18.47, 'concreto', R);
  caja(0.08, 0.25, 18.45, TOP, 0.75, ZQ, 'concreto', B);
  caja(8.33, 8.5, 18.45, TOP, 2.5, ZQ, 'concreto', B);
  caja(3.6, 8.5, 18.45, TOP, 2.5, 2.67, 'concreto', B);
  caja(3.43, 3.6, 18.45, TOP, 0.75, 2.67, 'concreto', B);
  caja(0.08, 8.5, 18.45, TOP, ZQ - 0.17, ZQ, 'concreto', B);

  // Rear half slopes down towards the back
  inclinado(0.08, 8.5, TOP, ZQ, YF, ZF, 'concreto', R);
  cuad([0.08, YF, ZQ], [0.08, YF, ZF], [0.08, YF, ZF], [0.08, TOP, ZQ], 'concreto', B);
  cuad([8.5, YF, ZQ], [8.5, YF, ZF], [8.5, YF, ZF], [8.5, TOP, ZQ], 'concreto', G);

  // ---- Projecting left bay: oblique, with corner windows ----
  for (let i = 0; i < N; i++) {
    const f = H0 + i * H, s = f + 0.9, t = f + 2.4;
    const yb = i === 0 ? f : f - 0.2;
    ob(0, 3.6, yb, s, 0, 0.8, 'concreto', B);
    ob(2.95, 3.6, s, t, 0, 0.8, 'concreto', B);
    ob(0.1, 2.95, s, t, 0.12, 0.8, 'vidrio', GL);
    // frame and mullions
    ob(0.07, 2.95, s, s + 0.07, 0.06, 0.78, 'metal', M);
    ob(0.07, 2.95, t - 0.07, t, 0.06, 0.78, 'metal', M);
    ob(0.07, 0.14, s, t, 0.06, 0.2, 'metal', M);
    ob(2.88, 2.95, s, t, 0.06, 0.78, 'metal', M);
    ob(2.3, 2.37, s, t, 0.06, 0.78, 'metal', M);
    ob(0.1, 2.3, s + 0.36, s + 0.41, 0.07, 0.78, 'metal', M);
    if (i === 0) {
      // closed white blinds on the first upper floor
      for (let k = 0; k < 6; k++) {
        ob(0.18, 2.28, s + 0.13 + k * 0.22, s + 0.23 + k * 0.22, 0.1, 0.77, 'liso', 0xc9cac5);
      }
    }
  }
  ob(0, 3.6, H0 + N * H - 0.2, TOP, 0, 0.8, 'concreto', B);

  // ---- Green half-round shaft ----
  const cx = 3.92, cz = 1.12, r = 0.38, K = 12;
  for (let k = 0; k < K; k++) {
    const a = k * 2 * Math.PI / K, b = (k + 1) * 2 * Math.PI / K;
    const p = (q, rr, y) => [cx + Math.cos(q) * rr, y, cz + Math.sin(q) * rr];
    cuad(p(a, r, H0), p(b, r, H0), p(b, r, 19.0), p(a, r, 19.0), 'liso', V);
    cuad(p(a, r + 0.06, 19.0), p(b, r + 0.06, 19.0), p(b, r + 0.06, 19.1), p(a, r + 0.06, 19.1), 'liso', V2);
    cuad([cx, 19.1, cz], p(a, r + 0.06, 19.1), p(b, r + 0.06, 19.1), [cx, 19.1, cz], 'liso', V2);
    cuad([cx, H0, cz], p(a, r, H0), p(b, r, H0), [cx, H0, cz], 'liso', V2);
  }
  // wall tying the shaft to the recessed facade
  caja(3.6, 4.25, H0, TOP, 1.25, 2.55, 'concreto', B);

  // ---- Right part: glazed balconies, planters and windows ----
  for (let i = 0; i < N; i++) {
    const f = H0 + i * H;
    caja(4.25, 5.6, f, f + 0.85, 1.7, 2.55, 'concreto', B);
    caja(5.6, 6.6, f + 0.05, f + 0.7, 1.9, 2.55, 'concreto', B);
    techo(5.7, 6.5, 2.0, 2.48, f + 0.71, 'liso', 0x5a4f3e);
    // glazed box
    caja(4.25, 5.55, f + 0.85, f + 2.6, 1.78, 2.55, 'vidrio', GL);
    ventana('frente', 4.25, 5.55, f + 0.85, f + 2.6, 1.78, { vidrio: GL, marco: M, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
    ventana('der', 1.78, 2.5, f + 0.85, f + 2.6, 5.55, { vidrio: GL, marco: M, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
    caja(4.25, 5.57, f + 1.25, f + 1.3, 1.73, 1.8, 'metal', M);
    // right-hand window: two sashes with a low transom
    ventana('frente', 6.95, 8.0, f + 0.9, f + 2.4, 2.5, { vidrio: GL, marco: M, nx: 2, ny: 1 });
    caja(6.98, 7.97, f + 1.27, f + 1.32, 2.44, 2.51, 'metal', M);
    // plants in the planters
    if (i === 4) caja(5.7, 6.5, f + 0.68, f + 0.98, 1.95, 2.4, 'liso', 0x4d6b35);
    if (i === 1 || i === 3) caja(5.8, 6.2, f + 0.68, f + 0.85, 2.0, 2.4, 'liso', 0x566f3c);
  }
  // cap of the top glazed box
  caja(4.25, 5.62, H0 + N * H, H0 + N * H + 0.08, 1.7, 2.55, 'metal', M);

  // ---- Recessed ground floor ----
  ventana('frente', 0.5, 2.2, 0.85, 2.1, 1.0, { vidrio: GL, marco: M, nx: 3, ny: 1 });
  ventana('frente', 4.0, 5.4, 0.85, 2.1, 2.9, { vidrio: GL, marco: M, nx: 3, ny: 1 });
  ventana('frente', 6.0, 8.0, 0.75, 2.15, 2.9, { vidrio: GL, marco: M, nx: 4, ny: 1 });
  caja(0.08, 3.6, 0, 0.3, 0.94, 1.02, 'concreto', 0x938b7c);
  caja(3.6, 8.5, 0, 0.3, 2.84, 2.92, 'concreto', 0x938b7c);

  // ---- Right side: blank grey party wall with ribs ----
  pano('der', 2.72, ZQ, 2.5, TOP, 8.515, 'liso', G);
  pano('der', 2.95, ZF, 0, 2.5, 8.515, 'liso', G);
  cuad([8.515, 2.5, ZQ], [8.515, 2.5, ZF], [8.515, YF, ZF], [8.515, TOP, ZQ], 'liso', G);
  for (let i = 0; i < N; i++) {
    const y = H0 + i * H;
    caja(8.48, 8.56, y - 0.1, y + 0.1, 2.95, ZF, 'liso', G2);
  }
  const ribs = [2.95, 5.7, 8.4, 11.6, 14.85];
  for (let k = 0; k < ribs.length; k++) {
    const z = ribs[k];
    const yt = z < ZQ - 0.3 ? 18.6 : TOP - (TOP - YF) * Math.max(0, z + 0.22 - ZQ) / (ZF - ZQ) - 0.08;
    caja(8.48, 8.55, 0, yt, z, z + 0.2, 'liso', G2);
  }

  // ---- Left side: green narrow windows and dark ordinary ones ----
  const verdes = [[1.8, 2.35], [4.0, 4.55], [8.0, 8.55]];
  for (let i = 0; i < N; i++) {
    const f = H0 + i * H;
    for (let k = 0; k < verdes.length; k++) {
      ventana('izq', verdes[k][0], verdes[k][1], f + 0.55, f + 2.3, 0.08, { vidrio: 0x4b5f50, marco: V, grosor: 0.12, saliente: 0.07 });
    }
    ventana('izq', 5.7, 6.9, f + 0.95, f + 2.2, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });
    ventana('izq', 11.2, 12.4, f + 0.95, f + 2.2, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });
    if (i < 5) {
      ventana('izq', 15.7, 16.9, f + 0.95, f + 2.2, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });
    }
  }
  ventana('izq', 2.2, 3.6, 0.9, 2.1, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });
  ventana('izq', 8.4, 9.8, 0.02, 2.2, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });
  ventana('izq', 12.0, 13.4, 0.9, 2.1, 0.08, { vidrio: GL, marco: M, nx: 2, ny: 1 });

  // ---- Back ----
  for (let i = 0; i < N; i++) {
    const f = H0 + i * H;
    if (i < 5) {
      ventana('fondo', 0.7, 2.4, f + 0.95, f + 2.2, 18.5, { vidrio: GL, marco: M, nx: 2, ny: 1 });
      ventana('fondo', 3.4, 5.0, f + 0.95, f + 2.2, 18.5, { vidrio: GL, marco: M, nx: 2, ny: 1 });
    } else {
      ventana('fondo', 1.2, 2.8, 16.2, 17.2, ZF, op);
    }
    ventana('fondo', 6.3, 7.9, f + 0.95, Math.min(f + 2.2, 17.2), ZF, { vidrio: GL, marco: M, nx: 2, ny: 1 });
  }
  ventana('fondo', 2.2, 3.4, 0.02, 2.15, 18.5, op);

  // ---- Rooftop: chimney and TV antenna ----
  caja(0.3, 1.1, 18.4, 19.4, 3.2, 4.2, 'concreto', B2);
  caja(0.4, 1.0, 19.4, 19.55, 3.3, 4.1, 'liso', 0x4b4843);
  caja(0.24, 1.16, 19.55, 19.65, 3.14, 4.26, 'concreto', B2);
  caja(5.48, 5.52, 18.4, 20.3, 4.0, 4.04, 'metal', 0x55565a);
  caja(4.9, 6.1, 20.1, 20.13, 4.0, 4.03, 'metal', 0x55565a);
  for (let k = 0; k < 6; k++) {
    const x = 4.94 + k * 0.22;
    caja(x, x + 0.025, 20.1, 20.125, 3.7, 4.33, 'metal', 0x55565a);
  }
}
