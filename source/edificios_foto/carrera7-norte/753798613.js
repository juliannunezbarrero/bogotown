export const medidas = { ancho: 57.5, fondo: 41.5, alto: 58.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9684c, LAD2 = 0x9c5c43, CREMA = 0xd9d3bf, PIEDRA = 0xa3a398, FRANJA = 0xb9b5a7;
  const VID = 0x5f7078, VOSC = 0x38444a, MARCO = 0x4a4643, MCL = 0xc9c8c2, OSC = 0x2f2f2e, RIEL = 0x6f7b85;
  const F0 = 11.8, H = 2.9, N = 15, T = F0 + N * H, PT = T + 0.95;
  const X0 = 0.9, X1 = 55.7, ZF = 0.3, ZB = 12.8, ZR = 2.2;

  // ---------- Stone base ----------
  caja(X0, X1, 0, 8, ZF, ZB, 'concreto', PIEDRA);
  caja(X0, 52.3, 8, F0 - 0.2, 1.2, ZB, 'concreto', PIEDRA);
  caja(52.3, 55.4, 8, F0 - 0.2, 4, ZB, 'concreto', PIEDRA);
  caja(X0, X1, F0 - 0.2, F0, ZF, ZB, 'liso', CREMA);
  // ventilation louvres under the overhang
  pano('frente', X0 + 0.2, 52.2, 11.0, 11.55, 1.16, 'metal', OSC);
  for (let k = 0; k < 3; k++) {
    caja(X0 + 0.2, 52.2, 11.08 + k * 0.17, 11.13 + k * 0.17, 1.08, 1.2, 'metal', 0x5a5853);
  }
  // fence of the open corner
  baranda('frente', 52.3, 55.6, 8, 0.45, {alto: 3.4, color: OSC, cada: 0.35});
  baranda('der', 0.45, 4, 8, 55.55, {alto: 3.4, color: OSC, cada: 0.4});
  caja(52.3, 52.45, 8, F0 - 0.2, 0.4, 0.55, 'metal', OSC);
  caja(55.45, 55.6, 8, F0 - 0.2, 0.4, 0.55, 'metal', OSC);

  // ---------- Main volumes ----------
  caja(X0, 24.5, F0, T, ZR, ZB, 'ladrillo', LAD);
  caja(24.5, 28.9, F0, T, 5, ZB, 'ladrillo', LAD2);
  caja(28.9, X1, F0, T, ZR, ZB, 'ladrillo', LAD);
  caja(31.5, X1, 0, F0, ZB, 21.8, 'concreto', PIEDRA);
  caja(31.5, X1, F0, T, ZB, 21.8, 'ladrillo', LAD);

  // front bodies, piers and stone strip
  caja(X0, 5.3, F0, PT, ZF, ZR, 'ladrillo', LAD);
  caja(9.3, 12.7, F0, PT, ZF, ZR, 'concreto', FRANJA);
  caja(16.8, 24.5, F0, PT, ZF, ZR, 'ladrillo', LAD);
  caja(37.3, 38.4, F0, PT, 0.6, ZR, 'ladrillo', LAD);
  caja(38.4, 40.3, F0, PT, 1.4, ZR, 'liso', CREMA);
  caja(47, X1, F0, PT, ZF, ZR, 'ladrillo', LAD);

  // ---------- Balconies ----------
  function balcon(a, b, f, zf) {
    caja(a, b, f - 0.25, f, zf + 0.12, ZR, 'liso', CREMA);
    caja(a, b, f - 0.25, f + 0.92, zf, zf + 0.12, 'liso', CREMA);
    caja(a, a + 0.12, f, f + 0.92, zf + 0.12, ZR, 'liso', CREMA);
    caja(b - 0.12, b, f, f + 0.92, zf + 0.12, ZR, 'liso', CREMA);
    caja(a, b, f + 0.92, f + 1.07, zf + 0.02, zf + 0.08, 'metal', RIEL);
  }
  function vidriera(a, b, y0, y1, p, n) {
    pano('frente', a, b, y0, y1, p - 0.03, 'vidrio', VOSC);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.04, x + 0.04, y0, y1, p - 0.06, 'metal', MARCO);
    }
  }
  const pilas = [[5.3, 9.3, -0.1, 3], [12.7, 16.8, -0.1, 3], [28.9, 37.3, -0.6, 5], [40.3, 47, -0.3, 4]];
  for (let i = 0; i <= N; i++) {
    const f = F0 + i * H;
    for (let s = 0; s < 4; s++) {
      const q = pilas[s];
      if (s === 2 && i < 2) continue;
      balcon(q[0], q[1], f, q[2]);
      if (i < N) vidriera(q[0] + 0.25, q[1] - 0.25, f + 0.05, f + 2.45, ZR, q[3]);
    }
  }

  // ---------- Double-height portal ----------
  const yp = F0 + 2 * H;
  caja(28.9, 30.2, F0 - 0.2, yp - 0.25, -0.6, ZR, 'liso', CREMA);
  caja(36.0, 37.3, F0 - 0.2, yp - 0.25, -0.6, ZR, 'liso', CREMA);
  caja(30.2, 36.0, yp - 0.9, yp - 0.25, -0.6, ZR, 'liso', CREMA);
  caja(30.2, 36.0, F0 - 0.2, F0 + 0.5, -0.1, ZR, 'ladrillo', LAD);
  ventana('frente', 30.3, 35.9, F0 + 0.5, yp - 0.95, ZR, {vidrio: VOSC, marco: MARCO, nx: 5, ny: 2});

  // ---------- Recess between both towers ----------
  caja(24.5, 28.9, F0 - 0.2, F0, ZF, 5, 'liso', CREMA);
  caja(24.5, 28.9, F0, F0 + 1.2, ZF, 0.55, 'ladrillo', LAD);
  caja(24.5, 28.9, F0 + 1.2, F0 + 1.3, 0.25, 0.6, 'liso', FRANJA);
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H;
    vidriera(24.8, 28.6, f + 0.3, f + 2.5, 5, 3);
    caja(24.5, 28.9, f + 2.55, f + 2.85, 4.1, 5, 'liso', FRANJA);
  }

  // ---------- Front and right side windows ----------
  const og = {vidrio: VID, marco: MCL, nx: 2};
  const op = {vidrio: VOSC, marco: MARCO, grosor: 0.05};
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H, a = f + 0.8, b = f + 2.3;
    // left tower
    ventana('frente', 1.5, 3.5, a, b, ZF, og);
    ventana('frente', 4.2, 5.1, f + 1.5, f + 2.1, ZF, op);
    ventana('frente', 10.3, 11.7, a, b, ZF, og);
    ventana('frente', 17.1, 18.4, f + 1.5, f + 2.1, ZF, op);
    ventana('frente', 20.8, 23.2, a, b, ZF, og);
    // right tower
    ventana('frente', 47.15, 48.6, f + 1.5, f + 2.1, ZF, op);
    ventana('frente', 53.3, 55.68, a, b, ZF, og);
    // right side
    ventana('der', 0.32, 1.7, a, b, X1, {vidrio: VID, marco: MCL});
    ventana('der', 5.8, 7.6, a, b, X1, og);
    ventana('der', 10.0, 10.9, f + 1.5, f + 2.1, X1, op);
    ventana('der', 12.6, 14.8, a, b, X1, og);
    ventana('der', 16.5, 17.4, f + 1.5, f + 2.1, X1, op);
    ventana('der', 18.6, 20.6, a, b, X1, og);
  }
  baranda('frente', 53.35, 55.6, F0 + 0.8, ZF - 0.07, {alto: 0.5, color: OSC, cada: 0.25});

  // ---------- Simple windows on secondary faces ----------
  function simple(cara, a0, a1, y0, y1, p, s) {
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'metal', MCL);
    pano(cara, a0, a1, y0, y1, p + s * 0.05, 'vidrio', VID);
  }
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H, a = f + 0.8, b = f + 2.3;
    simple('izq', 2.6, 4.4, a, b, X0, -1);
    simple('izq', 6.4, 7.2, f + 1.5, f + 2.1, X0, -1);
    simple('izq', 9.2, 11.2, a, b, X0, -1);
    for (let k = 0; k < 5; k++) {
      const x = 2.8 + k * 5.3;
      simple('fondo', x, x + (k % 2 ? 1.1 : 2.2), k % 2 ? f + 1.4 : a, b, ZB, 1);
    }
    simple('izq', 14.4, 16.2, a, b, 31.5, -1);
    simple('izq', 18.4, 20.2, a, b, 31.5, -1);
  }

  // ---------- Oblique rear wings ----------
  // walls are listed so that their outward normal is (dz, -dx)
  function muro(xa, za, xb, zb, vanos) {
    const L = Math.sqrt((xb - xa) * (xb - xa) + (zb - za) * (zb - za));
    const ux = (xb - xa) / L, uz = (zb - za) / L, nx = uz, nz = -ux;
    function q(s0, s1, y0, y1, o, mat, col) {
      const ax = xa + ux * s0 + nx * o, az = za + uz * s0 + nz * o;
      const bx = xa + ux * s1 + nx * o, bz = za + uz * s1 + nz * o;
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
    }
    q(0, L, 0, F0, 0, 'concreto', PIEDRA);
    q(0, L, F0, PT, 0, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const f = F0 + i * H;
      for (let k = 0; k < vanos.length; k++) {
        const c = vanos[k][0] * L, w = vanos[k][1] / 2;
        const y0 = vanos[k][1] < 1.2 ? f + 1.5 : f + 0.8;
        q(c - w - 0.07, c + w + 0.07, y0 - 0.07, f + 2.37, 0.02, 'metal', MCL);
        q(c - w, c + w, y0, f + 2.3, 0.05, 'vidrio', VID);
      }
    }
  }
  // right rear wing
  muro(55.7, 21.8, 57.3, 28.5, [[0.3, 1.8], [0.75, 1.8]]);
  muro(57.3, 28.5, 35.7, 34.1, [[0.1, 2.2], [0.27, 1.0], [0.44, 2.4], [0.62, 2.4], [0.77, 1.0], [0.91, 2.2]]);
  muro(35.7, 34.1, 33.9, 29.8, [[0.5, 1.6]]);
  cuad([33.9, T, 21.8], [45, T, 21.8], [35.7, T, 34.1], [33.9, T, 29.8], 'concreto', 0x8f8c84);
  cuad([45, T, 21.8], [55.7, T, 21.8], [57.3, T, 28.5], [35.7, T, 34.1], 'concreto', 0x8f8c84);
  // left rear wing
  muro(0.8, 28.4, 18.5, 23.85, [[0.12, 2.2], [0.32, 1.0], [0.55, 2.4], [0.83, 2.2]]);
  muro(18.5, 23.85, 31.5, 21.8, [[0.2, 2.2], [0.48, 1.0], [0.77, 2.2]]);
  muro(33.9, 29.8, 30.8, 35.4, [[0.5, 2.0]]);
  muro(30.8, 35.4, 1.7, 41.25, [[0.08, 2.2], [0.21, 1.0], [0.34, 2.4], [0.5, 2.4], [0.66, 2.4], [0.79, 1.0], [0.92, 2.2]]);
  muro(1.7, 41.25, 0.8, 28.4, [[0.2, 2.0], [0.5, 1.0], [0.8, 2.0]]);
  cuad([0.8, T, 28.4], [18.5, T, 23.85], [18.5, T, 37.87], [1.7, T, 41.25], 'concreto', 0x8f8c84);
  cuad([18.5, T, 23.85], [31.5, T, 21.8], [30.8, T, 35.4], [18.5, T, 37.87], 'concreto', 0x8f8c84);
  cuad([31.5, T, 21.8], [33.9, T, 21.8], [33.9, T, 29.8], [30.8, T, 35.4], 'concreto', 0x8f8c84);

  // ---------- Roof ----------
  techo(X0 + 0.2, 28.9, 5, ZB - 0.2, T + 0.03, 'concreto', 0x8f8c84);
  techo(28.9, X1 - 0.2, ZR, ZB, T + 0.03, 'concreto', 0x8f8c84);
  techo(31.7, X1 - 0.2, ZB, 21.8, T + 0.03, 'concreto', 0x8f8c84);
  caja(X0, X0 + 0.2, T, PT, ZR, ZB, 'ladrillo', LAD);
  caja(X0 + 0.2, 31.5, T, PT, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(31.5, 31.7, T, PT, ZB - 0.2, 21.8, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, T, PT, ZR, 21.8, 'ladrillo', LAD);
  caja(24.5, 28.9, T, PT, 5, 5.2, 'ladrillo', LAD);
  // brick coping on the visible bodies
  caja(47, X1, PT, PT + 0.08, ZF, ZR, 'liso', FRANJA);
  caja(16.8, 24.5, PT, PT + 0.08, ZF, ZR, 'liso', FRANJA);
  caja(X0, 5.3, PT, PT + 0.08, ZF, ZR, 'liso', FRANJA);
  // lift and stair cores
  caja(17, 23, T, T + 2.7, 7, 11.5, 'ladrillo', LAD2);
  caja(16.9, 23.1, T + 2.7, 58.2, 6.9, 11.6, 'liso', FRANJA);
  caja(38, 45, T, T + 2.7, 11, 17, 'ladrillo', LAD2);
  caja(37.9, 45.1, T + 2.7, 58.2, 10.9, 17.1, 'liso', FRANJA);
  caja(12, 17, T, T + 2.4, 29.5, 34, 'ladrillo', LAD2);
}
