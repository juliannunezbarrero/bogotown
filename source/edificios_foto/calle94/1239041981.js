export const medidas = { ancho: 19, fondo: 21.2, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.9, D = 21.0;
  const BL = 0xe6e9ef, BL2 = 0xdadee6, COR = 0xeef0f3, SOM = 0xc9ced7;
  const VID = 0x36413f, MAR = 0x596062, NEG = 0x22252a, AZ = 0x2149a8, NAVY = 0x18264a;
  const PISO = 0.36, DINTEL = 4.2, CUB = 5.1, PAR = 5.3;

  // ---- main volumes ----
  caja(0, W, 0, CUB, 3, D, 'liso', BL2);
  caja(0, 2, 0, CUB, 0, 3, 'liso', BL);
  caja(16.9, W, 0, CUB, 0, 3, 'liso', BL);
  caja(2, 16.9, DINTEL, CUB, 0, 3, 'liso', BL);
  // porch ceiling
  cuad([2, DINTEL - 0.01, 0], [16.9, DINTEL - 0.01, 0], [16.9, DINTEL - 0.01, 3], [2, DINTEL - 0.01, 3], 'liso', SOM);

  // ---- roof and parapets ----
  techo(0.2, W - 0.2, 0.3, D - 0.2, CUB + 0.02, 'concreto', 0x9a9a96);
  caja(0, W, CUB, PAR, 0, 0.3, 'liso', BL);
  caja(0, 0.2, CUB, PAR + 0.1, 0.3, D, 'liso', BL2);
  caja(W - 0.2, W, CUB, PAR + 0.1, 0.3, D, 'liso', BL2);
  caja(0.2, W - 0.2, CUB, PAR + 0.1, D - 0.2, D, 'liso', BL2);
  for (let i = 0; i < 3; i++) {
    const z = 6.5 + i * 4.5;
    caja(7.5, 11.5, CUB, CUB + 0.25, z, z + 1.6, 'metal', 0x8d9396);
    techo(7.6, 11.4, z + 0.1, z + 1.5, CUB + 0.27, 'vidrio', 0x6f8590);
  }

  // ---- raised central sign panel ----
  const cx0 = 7.45, cx1 = 12.05, F = -0.15;
  caja(cx0, cx1, DINTEL, 5.75, F, 0.4, 'liso', BL);
  cuad([cx0, DINTEL - 0.01, F], [cx1, DINTEL - 0.01, F], [cx1, DINTEL - 0.01, 0.05], [cx0, DINTEL - 0.01, 0.05], 'liso', SOM);

  // stepped cornices
  const cornisa = (a, b, top, front, back) => {
    caja(a, b, top - 0.36, top - 0.27, front - 0.06, back, 'liso', BL2);
    caja(a, b, top - 0.27, top - 0.14, front - 0.14, back, 'liso', COR);
    caja(a, b, top - 0.14, top, front - 0.24, back, 'liso', COR);
  };
  cornisa(0, cx0, 5.5, 0, 0.32);
  cornisa(cx1, W, 5.5, 0, 0.32);
  cornisa(cx0 - 0.1, cx1 + 0.1, 6.03, F, 0.45);

  // ---- SYNLAB sign ----
  aviso('frente', 7.8, 10.85, 4.68, 5.4, F - 0.02, 'SYNLAB', {fondo: BL, tinta: NAVY});
  aviso('frente', 7.8, 11.7, 4.33, 4.6, F - 0.02, 'MEDICINA DE LABORATORIO', {fondo: BL, tinta: NAVY});

  // two-wing logo: (left edge, right edge, height), normalised
  const ALA = [[0.40, 0.44, 0], [0.24, 0.43, 0.25], [0.16, 0.38, 0.45], [0.06, 0.27, 0.7], [0, 0.03, 1]];
  const logo = (x, y, w, h, z, c1, c2) => {
    for (let i = 0; i < ALA.length - 1; i++) {
      const a = ALA[i], b = ALA[i + 1];
      const y0 = y + a[2] * h, y1 = y + b[2] * h;
      cuad([x + a[0] * w, y0, z], [x + a[1] * w, y0, z], [x + b[1] * w, y1, z], [x + b[0] * w, y1, z], 'liso', c1);
      cuad([x + (1 - a[1]) * w, y0, z], [x + (1 - a[0]) * w, y0, z], [x + (1 - b[0]) * w, y1, z], [x + (1 - b[1]) * w, y1, z], 'liso', c2);
    }
  };
  logo(10.95, 4.68, 0.68, 0.82, F - 0.03, NAVY, AZ);

  // ---- porch platform and steps ----
  caja(2, 16.9, 0, PISO, -0.3, 3, 'concreto', 0x858a90);
  caja(0.1, 16.9, 0, PISO - 0.01, -0.3, 0, 'concreto', 0x74736f);
  caja(0.02, 16.9, 0, 0.18, -0.68, -0.3, 'concreto', 0x7b7974);

  // ---- oblique side walls of the porch ----
  const oblicuo = (xa, za, xb, zb, t0, t1, n) => {
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const q = (s0, s1, y0, y1, o, m, c) => {
      const P = (s, y) => [xa + dx * s + nx * o, y, za + dz * s + nz * o];
      cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), m, c);
    };
    q(0, 1, PISO, DINTEL, 0, 'liso', BL2);
    q(0, 1, PISO, PISO + 0.1, 0.015, 'liso', 0x8b9097);
    const e = 0.05 / L, y0 = 0.72, y1 = 2.8;
    q(t0 - e, t1 + e, y0 - 0.05, y1 + 0.05, 0.015, 'metal', NEG);
    q(t0, t1, y0, y1, 0.03, 'vidrio', 0x2b3335);
    // frosted horizontal bands
    for (let i = 0; i < 6; i++) {
      q(t0, t1, 1.1 + i * 0.19, 1.2 + i * 0.19, 0.04, 'liso', 0x7f8789);
    }
    // security bars
    for (let i = 0; i <= n; i++) {
      const s = t0 + (t1 - t0) * i / n;
      q(s - 0.012 / L, s + 0.012 / L, y0, y1, 0.055, 'metal', NEG);
    }
  };
  oblicuo(2, 1.6, 3.9, 3, 0.1, 0.52, 7);
  oblicuo(14.1, 3, 16.9, 1.5, 0.42, 0.92, 11);

  // ---- recessed glass front ----
  const G0 = PISO + 0.03, G1 = 3.5;
  ventana('frente', 3.95, 8.25, G0, G1, 3, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 8.25, 10.4, G0, 2.75, 3, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 8.25, 10.4, 2.75, G1, 3, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 10.4, 14.05, G0, G1, 3, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 3, ny: 1});
  // frosted film: lower band plus thinning stripes
  const tramos = [[4.02, 8.18], [8.32, 9.29], [9.36, 10.33], [10.47, 13.98]];
  for (const t of tramos) {
    pano('frente', t[0], t[1], 0.75, 1.3, 2.965, 'liso', 0x656e70);
    for (let i = 0; i < 5; i++) {
      const y = 1.38 + i * 0.18;
      pano('frente', t[0], t[1], y, y + 0.12 - i * 0.018, 2.965, 'liso', 0x747d7f);
    }
  }
  logo(8.55, 0.95, 1.55, 1.3, 2.94, 0x141b2c, AZ);
  // door handles
  caja(9.2, 9.24, 1.0, 1.8, 2.9, 3, 'metal', 0xc3c7ca);
  caja(9.41, 9.45, 1.0, 1.8, 2.9, 3, 'metal', 0xc3c7ca);

  // ---- paired columns ----
  const columna = (x, z) => {
    const r0 = 0.105, r1 = 0.085, yb = PISO + 0.17, yt = DINTEL - 0.17, N = 8;
    caja(x - 0.16, x + 0.16, PISO, PISO + 0.09, z - 0.16, z + 0.16, 'liso', COR);
    caja(x - 0.13, x + 0.13, PISO + 0.09, yb, z - 0.13, z + 0.13, 'liso', COR);
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * 2 * Math.PI / N, b = (i + 1.5) * 2 * Math.PI / N;
      cuad([x + r0 * Math.cos(a), yb, z + r0 * Math.sin(a)], [x + r0 * Math.cos(b), yb, z + r0 * Math.sin(b)],
           [x + r1 * Math.cos(b), yt, z + r1 * Math.sin(b)], [x + r1 * Math.cos(a), yt, z + r1 * Math.sin(a)], 'liso', COR);
    }
    caja(x - 0.12, x + 0.12, yt, yt + 0.08, z - 0.12, z + 0.12, 'liso', COR);
    caja(x - 0.16, x + 0.16, yt + 0.08, DINTEL, z - 0.15, z + 0.15, 'liso', COR);
  };
  for (const x of [7.75, 8.1, 11.55, 11.9]) columna(x, 0.05);

  // ---- hanging banner between the columns ----
  const zb = -0.11;
  const sup = [4.05, 3.9, 3.83, 3.82, 3.9], inf = [3.02, 2.93, 2.87, 2.83, 2.86];
  const bx = (i) => 7.8 + i * 1.05;
  for (let i = 0; i < 4; i++) {
    cuad([bx(i), inf[i], zb], [bx(i + 1), inf[i + 1], zb], [bx(i + 1), sup[i + 1], zb], [bx(i), sup[i], zb], 'liso', 0xdfe6ee);
    for (let k = 0; k < 5; k++) {
      const f = 0.16 + k * 0.16, g = 0.035;
      const ya = inf[i] + (sup[i] - inf[i]) * f, yb = inf[i + 1] + (sup[i + 1] - inf[i + 1]) * f;
      const m0 = i === 0 ? 0.3 : 0.06, m1 = i === 3 ? 0.3 : 0.06;
      cuad([bx(i) + m0, ya, zb - 0.01], [bx(i + 1) - m1, yb, zb - 0.01],
           [bx(i + 1) - m1, yb + g, zb - 0.01], [bx(i) + m0, ya + g, zb - 0.01], 'liso', 0x7d8794);
    }
  }

  // ---- access ramp at the right with dark railing ----
  caja(16.9, W, 0, PISO - 0.02, -1.1, 0, 'liso', BL2);
  techo(16.9, W, -1.0, 0, PISO, 'concreto', 0x8f9294);
  baranda('frente', 17.0, W - 0.05, PISO - 0.02, -1.04, {alto: 0.9, color: NEG, cada: 0.45});

  // grey plinths on the front piers
  pano('frente', 0, 2, 0, 0.12, -0.01, 'liso', 0x9da1a7);

  // ---- party walls: subtle coping bands ----
  pano('izq', 0, D, PAR - 0.12, PAR + 0.08, 0, 'liso', SOM);
  pano('der', 0, D, PAR - 0.12, PAR + 0.08, W, 'liso', SOM);

  // ---- rear facade (inferred) ----
  for (const x of [1.6, 5.0, 11.6, 15.0]) {
    ventana('fondo', x, x + 2.2, 1.3, 2.9, D, {vidrio: 0x46545a, marco: 0x8a8f92, nx: 2, ny: 1});
  }
  caja(8.7, 9.8, 0, 2.3, D, D + 0.05, 'metal', 0x6d7376);
}
