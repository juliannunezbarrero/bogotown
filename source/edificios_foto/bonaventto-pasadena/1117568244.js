export const medidas = { ancho: 10.2, fondo: 24.8, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dabb, GRIS = 0x7d8083, NEGRO = 0x1d1e21, MARCO = 0x2b2927;
  const VID = 0x7f8c92, VOSC = 0x2c3438, LAD = 0x8a5a48, TEJA = 0x7c4538;

  // ---------- ground slabs of the front yard ----------
  caja(0.05, 7.2, 0, 0.08, 0.15, 4.85, 'concreto', TEJA);
  caja(7.2, 10.2, 0, 0.08, 0.15, 4.85, 'concreto', 0x77746f);

  // ---------- main massing ----------
  const F = 2.6, ZI = 3.5, ZG = 4.8, H = 5.95;
  caja(0.3, 3.2, 0, H, ZI, 21.1, 'liso', CREMA);
  caja(3.2, 10.2, 2.85, H, F, 21.1, 'liso', CREMA);
  caja(3.2, 10.2, 0, 2.85, ZG, 21.1, 'liso', CREMA);
  caja(4.0, 10.2, 0, H, 21.1, 24.65, 'liso', CREMA);
  // soffit of the overhanging upper floor
  cuad([3.2, 2.84, F], [10.2, 2.84, F], [10.2, 2.84, ZG], [3.2, 2.84, ZG], 'liso', 0xcfc5aa);
  // side walls and column carrying the overhang
  caja(9.98, 10.2, 0, 2.85, F, ZG, 'liso', CREMA);
  caja(3.0, 3.25, 0, 2.85, F + 0.3, ZG, 'liso', CREMA);
  caja(6.65, 6.95, 0, 2.85, F + 0.1, F + 0.4, 'liso', CREMA);

  // grey bands between floors
  caja(3.2, 10.2, 2.83, 3.28, F - 0.06, F + 0.02, 'liso', GRIS);
  caja(0.3, 1.4, 2.83, 3.28, ZI - 0.06, ZI + 0.02, 'liso', GRIS);

  // ---------- curved stair tower ----------
  const cx = 2.25, cz = 3.5, R = 0.95, N = 12;
  const P = (i, r) => {
    const t = -Math.PI / 2 + Math.PI * i / N;
    return [cx + r * Math.sin(t), cz - r * Math.cos(t)];
  };
  for (let i = 0; i < N; i++) {
    const a = P(i, R), b = P(i + 1, R);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'liso', CREMA);
  }
  // tall window following the curve
  const w0 = 3.35, w1 = 5.42;
  for (let i = 2; i < 6; i++) {
    const a = P(i, R + 0.025), b = P(i + 1, R + 0.025);
    cuad([a[0], w0, a[1]], [b[0], w0, b[1]], [b[0], w1, b[1]], [a[0], w1, a[1]], 'vidrio', VOSC);
    const c = P(i, R + 0.045), d = P(i + 1, R + 0.045);
    const barras = [[w0 - 0.05, w0 + 0.03], [w1 - 0.04, w1 + 0.04], [3.85, 3.88], [4.36, 4.39], [4.88, 4.91]];
    for (const q of barras) {
      cuad([c[0], q[0], c[1]], [d[0], q[0], d[1]], [d[0], q[1], d[1]], [c[0], q[1], c[1]], 'metal', MARCO);
    }
  }
  for (let i = 2; i <= 6; i++) {
    const c = P(i, R + 0.02), g = (i === 2 || i === 6) ? 0.04 : 0.02;
    caja(c[0] - g, c[0] + g, w0 - 0.05, w1 + 0.04, c[1] - 0.04, c[1] + 0.04, 'metal', MARCO);
  }
  // wall return joining the tower and the main upper volume
  caja(3.08, 3.22, 0, H, F + 0.12, ZI + 0.05, 'liso', CREMA);

  // ---------- upper floor windows ----------
  const xs = [5.0, 5.5, 6.75, 7.98, 8.45];
  for (let i = 0; i < 4; i++) {
    ventana('frente', xs[i], xs[i + 1], 4.32, 5.84, F, {vidrio: VID, marco: MARCO, grosor: 0.055, saliente: 0.06});
  }
  caja(4.92, 8.53, 4.24, 4.32, F - 0.1, F + 0.02, 'liso', 0xa99c86);
  ventana('frente', 0.4, 1.05, 4.6, 5.7, ZI, {vidrio: VOSC, marco: MARCO, grosor: 0.05, nx: 2});

  // ---------- ground floor ----------
  ventana('frente', 0.38, 0.68, 1.3, 2.55, ZI, {vidrio: VOSC, marco: MARCO, grosor: 0.05, ny: 3});
  ventana('frente', 0.86, 1.16, 1.3, 2.55, ZI, {vidrio: VOSC, marco: MARCO, grosor: 0.05, ny: 3});
  // entrance: dark door plus barred glazing
  caja(3.6, 4.65, 0.05, 2.45, ZG - 0.06, ZG + 0.02, 'metal', 0x2a2523);
  caja(3.7, 4.55, 0.2, 2.35, ZG - 0.09, ZG - 0.05, 'liso', 0x3a2e29);
  caja(4.4, 4.45, 1.0, 1.3, ZG - 0.14, ZG - 0.08, 'metal', 0xa8a49a);
  ventana('frente', 4.75, 6.5, 0.45, 2.45, ZG, {vidrio: VOSC, marco: NEGRO, grosor: 0.06, nx: 6, ny: 2});
  // garage: brick lintel and dark folding door
  caja(6.95, 9.98, 2.45, 2.85, ZG - 0.12, ZG + 0.02, 'ladrillo', LAD);
  caja(7.0, 9.95, 0.05, 2.45, ZG - 0.06, ZG + 0.02, 'metal', 0x222325);
  for (let i = 0; i <= 14; i++) {
    const x = 7.02 + i * 0.206;
    caja(x, x + 0.03, 0.08, 2.45, ZG - 0.09, ZG - 0.05, 'metal', 0x34363a);
  }
  // low brick wall with rail between entrance and garage
  caja(6.98, 7.2, 0, 0.6, 0.5, ZG, 'ladrillo', LAD);
  caja(6.95, 7.23, 0.6, 0.66, 0.5, ZG, 'concreto', 0x9a8274);
  baranda('izq', 0.6, 2.6, 0.66, 7.09, {alto: 0.5, color: NEGRO, cada: 0.4});

  // ---------- front fence ----------
  const zf = 0.32;
  caja(0.05, 6.2, 0, 0.32, zf - 0.09, zf + 0.09, 'ladrillo', LAD);
  caja(7.1, 7.42, 0, 0.75, zf - 0.15, zf + 0.2, 'ladrillo', LAD);
  caja(9.9, 10.2, 0, 0.95, zf - 0.15, zf + 0.2, 'ladrillo', LAD);
  const tramo = (a, b, y0, n, m) => {
    caja(a, b, y0, y0 + 0.06, zf - 0.025, zf + 0.025, 'metal', NEGRO);
    caja(a, b, 1.22, 1.27, zf - 0.025, zf + 0.025, 'metal', NEGRO);
    caja(a, b, 2.3, 2.37, zf - 0.03, zf + 0.03, 'metal', NEGRO);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.013, x + 0.013, y0, 2.42, zf - 0.013, zf + 0.013, 'metal', NEGRO);
      // spikes leaning out to the street
      cuad([x - 0.016, 2.38, zf], [x + 0.016, 2.38, zf], [x + 0.016, 2.68, zf - 0.2], [x - 0.016, 2.68, zf - 0.2], 'metal', NEGRO);
    }
    for (let i = 0; i <= m; i++) {
      const x = a + 0.035 + (b - a - 0.07) * i / m;
      caja(x - 0.035, x + 0.035, 0, 2.42, zf - 0.035, zf + 0.035, 'metal', NEGRO);
    }
  };
  tramo(0.05, 6.2, 0.32, 46, 3);
  tramo(6.2, 7.15, 0.12, 7, 1);
  tramo(7.38, 8.65, 0.12, 9, 1);
  tramo(8.65, 9.95, 0.12, 9, 1);
  caja(7.12, 7.4, 2.3, 2.37, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(7.2, 7.3, 0.7, 2.42, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  // lock plate and sign on the pedestrian gate
  caja(6.2, 6.34, 1.0, 1.25, zf - 0.045, zf + 0.03, 'metal', 0x303236);
  caja(6.5, 6.74, 1.66, 2.04, zf - 0.05, zf - 0.01, 'liso', 0xe4dfc6);
  aviso('frente', 6.51, 6.73, 1.79, 2.03, zf - 0.056, 'P', {fondo: 0xe4dfc6, tinta: 0x26261f});
  pano('frente', 6.51, 6.73, 1.67, 1.78, zf - 0.056, 'liso', 0x35382f);

  // ---------- roof ----------
  caja(0.22, 10.2, H, 6.4, 2.2, 21.2, 'liso', GRIS);
  caja(4.0, 10.2, H, 6.4, 21.2, 24.78, 'liso', GRIS);
  techo(0.4, 10.05, 2.4, 21.1, 6.41, 'concreto', 0x9b9a95);
  techo(4.15, 10.05, 21.1, 24.65, 6.41, 'concreto', 0x9b9a95);
  // soffit of the eave
  cuad([0.22, H - 0.005, 2.2], [10.2, H - 0.005, 2.2], [10.2, H - 0.005, F], [0.22, H - 0.005, F], 'liso', 0x8d8f90);
  cuad([0.22, H - 0.005, F], [3.2, H - 0.005, F], [3.2, H - 0.005, ZI], [0.22, H - 0.005, ZI], 'liso', 0x8d8f90);

  // water tank on its base
  const tx = 7.0, tz = 6.4, K = 12, y0 = 7.0, y1 = 7.95;
  caja(6.4, 7.6, 6.38, 7.0, 5.8, 7.0, 'liso', 0xcfc8b4);
  for (let i = 0; i < K; i++) {
    const a = 2 * Math.PI * i / K, b = 2 * Math.PI * (i + 1) / K;
    const q = (t, r, y) => [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
    cuad(q(a, 0.42, y0), q(b, 0.42, y0), q(b, 0.5, y1), q(a, 0.5, y1), 'liso', 0xd8d8d2);
    cuad(q(a, 0.54, y1 - 0.08), q(b, 0.54, y1 - 0.08), q(b, 0.5, y1), q(a, 0.5, y1), 'liso', 0xc4c5c0);
    cuad(q(a, 0.5, y1), q(b, 0.5, y1), q(b, 0.12, y1 + 0.14), q(a, 0.12, y1 + 0.14), 'liso', 0xe2e2dc);
  }
  techo(tx - 0.11, tx + 0.11, tz - 0.11, tz + 0.11, y1 + 0.14, 'liso', 0xe2e2dc);
  // TV antenna
  caja(6.08, 6.11, 6.38, 8.28, 5.6, 5.63, 'metal', 0x6c6e70);
  caja(5.8, 6.4, 8.12, 8.14, 5.6, 5.63, 'metal', 0x6c6e70);
  caja(5.9, 6.3, 7.92, 7.94, 5.6, 5.63, 'metal', 0x6c6e70);

  // ---------- left side (inferred) ----------
  const zs = [6.2, 10.2, 14.2, 18.2];
  for (const z of zs) {
    ventana('izq', z, z + 1.5, 4.3, 5.6, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
    ventana('izq', z, z + 1.5, 1.1, 2.4, 0.3, {vidrio: VOSC, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
  }

  // ---------- back (inferred) ----------
  for (const x of [4.7, 7.5]) {
    ventana('fondo', x, x + 2.0, 4.2, 5.6, 24.65, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 4.7, 6.7, 0.1, 2.4, 24.65, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 7.5, 9.5, 1.0, 2.4, 24.65, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 1.1, 2.7, 4.2, 5.6, 21.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.1, 2.7, 1.0, 2.4, 21.1, {vidrio: VOSC, marco: MARCO, nx: 2});
}
