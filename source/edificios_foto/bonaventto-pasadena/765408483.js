export const medidas = { ancho: 12.5, fondo: 27.1, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, LADR = 0xa2573f, GRIS = 0x9b9c9a, REJA = 0xa9adaf;
  const TEJA = 0x8a4a38, OSC = 0x25221f, NEGRO = 0x1d1e20, MARCO = 0xe9e9e6, VID = 0x3c4852;

  // ---------- ground slabs (driveway and front garden) ----------
  caja(0.05, 4.95, 0, 0.06, 0.25, 6.0, 'concreto', 0x9a8b78);
  caja(4.95, 12.3, 0, 0.06, 3.9, 7.0, 'concreto', 0x8f8a7c);

  // ---------- white house, ground floor ----------
  caja(0.05, 5.1, 0, 3.2, 6.0, 24.2, 'liso', BLANCO);
  caja(0.05, 4.05, 0, 2.6, 24.2, 26.9, 'liso', 0xd6d4cd);
  caja(0.05, 4.1, 2.6, 2.7, 24.2, 26.95, 'concreto', GRIS);

  // garage opening and openings under the canopy
  pano('frente', 0.35, 2.35, 0.06, 2.4, 5.97, 'liso', OSC);
  caja(0.27, 0.35, 0.06, 2.48, 5.92, 6.0, 'metal', 0x6b5a4a);
  caja(2.35, 2.43, 0.06, 2.48, 5.92, 6.0, 'metal', 0x6b5a4a);
  caja(0.27, 2.43, 2.4, 2.48, 5.92, 6.0, 'metal', 0x6b5a4a);
  ventana('frente', 2.75, 4.75, 1.0, 2.35, 6.0, {vidrio: 0x54718f, marco: MARCO, nx: 4, ny: 2});
  caja(2.65, 4.85, 0.9, 0.99, 5.88, 6.0, 'concreto', 0xc9c6be);

  // tiled lean-to strip above the canopy
  inclinado(0.05, 5.1, 3.2, 5.75, 3.85, 7.6, 'ladrillo', TEJA);
  caja(0.05, 5.1, 3.08, 3.2, 5.75, 6.05, 'liso', TEJA);
  cuad([5.1, 3.2, 5.75], [5.1, 3.2, 7.6], [5.1, 3.85, 7.6], [5.1, 3.21, 5.75], 'liso', BLANCO);
  techo(0.05, 5.1, 19.0, 24.2, 3.21, 'concreto', GRIS);

  // ---------- white house, upper floor ----------
  caja(0.05, 4.7, 3.2, 5.65, 7.6, 19.0, 'liso', BLANCO);
  caja(0.02, 4.95, 5.65, 5.8, 7.25, 19.2, 'liso', 0xdedcd6);
  caja(0.02, 4.95, 5.8, 5.86, 7.25, 19.2, 'concreto', 0x6f6d69);
  ventana('frente', 0.6, 1.2, 4.35, 5.1, 7.6, {vidrio: VID, marco: MARCO});
  ventana('frente', 2.75, 4.05, 4.4, 5.1, 7.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.7, 1.9, 4.1, 5.1, 19.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.8, 4.0, 4.1, 5.1, 19.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.2, 2.8, 1.0, 2.1, 26.9, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- brick house with street-facing gable ----------
  const xa = 5.1, xb = 12.25, xm = 8.65, ye = 3.9, yr = 6.2, zf = 7.0, zb = 24.15;
  caja(xa, xb, 0, ye, zf, zb, 'ladrillo', LADR);
  for (const z of [zf - 0.02, zb + 0.02]) {
    cuad([xa, 3.0, z], [xm, 3.0, z], [xm, yr, z], [xa, ye, z], 'ladrillo', LADR);
    cuad([xm, 3.0, z], [xb, 3.0, z], [xb, ye, z], [xm, yr, z], 'ladrillo', LADR);
  }
  // corrugated roof
  const z0 = zf - 0.12, z1 = zb + 0.1, d = 0.06;
  cuad([xa, ye + d, z0], [xm, yr + d, z0], [xm, yr + d, z1], [xa, ye + d, z1], 'concreto', GRIS);
  cuad([xm, yr + d, z0], [xb, ye + d, z0], [xb, ye + d, z1], [xm, yr + d, z1], 'concreto', GRIS);
  const n = 34;
  for (let i = 0; i < n; i++) {
    const a = z0 + 0.3 + i * (z1 - z0 - 0.4) / n, b = a + 0.16, e = d + 0.025;
    cuad([xa, ye + e, a], [xm, yr + e, a], [xm, yr + e, b], [xa, ye + e, b], 'concreto', 0x7f807f);
    cuad([xm, yr + e, a], [xb, ye + e, a], [xb, ye + e, b], [xm, yr + e, b], 'concreto', 0x7f807f);
  }
  caja(xm - 0.12, xm + 0.12, yr - 0.02, yr + 0.13, z0, z1, 'concreto', 0x858684);
  // pale verge along the gable
  cuad([xa, ye - 0.1, z0], [xm, yr - 0.1, z0], [xm, yr + 0.08, z0], [xa, ye + 0.08, z0], 'liso', 0xb9b6ae);
  cuad([xm, yr - 0.1, z0], [xb, ye - 0.1, z0], [xb, ye + 0.08, z0], [xm, yr + 0.08, z0], 'liso', 0xb9b6ae);

  // gable windows
  ventana('frente', 7.3, 8.2, 3.75, 4.4, zf - 0.02, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 9.7, 11.3, 0.95, 2.3, zf - 0.02, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  caja(9.6, 11.4, 0.84, 0.94, zf - 0.14, zf, 'concreto', 0xb5b0a6);
  for (let i = 0; i <= 10; i++) {
    const x = 9.72 + i * 0.152;
    caja(x, x + 0.025, 0.93, 2.32, zf - 0.13, zf - 0.07, 'metal', 0xd5d5d2);
  }
  // rear windows
  rejilla(5.6, 11.8, 0.9, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb + 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});

  // low white entrance volume between canopy and brick gable
  caja(5.0, 6.8, 0, 2.7, 5.2, 7.0, 'liso', BLANCO);
  caja(4.95, 7.0, 2.7, 2.92, 4.9, 7.0, 'liso', 0xd9d7d0);
  caja(5.35, 6.2, 0.06, 2.15, 5.15, 5.2, 'liso', 0x5b4332);
  ventana('frente', 6.3, 6.68, 1.1, 2.15, 5.2, {vidrio: 0x54718f, marco: MARCO});

  // ---------- arched carport canopy ----------
  const cx = 2.5, w = 2.4, ys = 2.45, h = 0.95, N = 16;
  const arc = i => {
    const t = -1 + 2 * i / N;
    return [cx + w * t, ys + h * (1 - t * t)];
  };
  for (let i = 0; i < N; i++) {
    const p = arc(i), q = arc(i + 1);
    cuad([p[0], p[1], 0.25], [q[0], q[1], 0.25], [q[0], q[1], 5.98], [p[0], p[1], 5.98], 'liso', 0xb3aca1);
    for (let k = 0; k < 6; k++) {
      const z = 0.25 + k * 1.13;
      cuad([p[0], p[1] - 0.1, z], [q[0], q[1] - 0.1, z], [q[0], q[1] + 0.03, z], [p[0], p[1] + 0.03, z], 'metal', k ? 0x77736c : 0xc9c8c3);
    }
  }
  // side beams and posts
  for (const x of [0.06, 4.84]) {
    caja(x, x + 0.1, 2.36, 2.48, 0.25, 6.0, 'metal', REJA);
    caja(x, x + 0.1, 0, 2.4, 0.25, 0.36, 'metal', REJA);
    caja(x, x + 0.1, 0, 2.4, 3.1, 3.2, 'metal', REJA);
  }

  // ---------- steel gate ----------
  caja(0.06, 4.94, 2.3, 2.38, 0.27, 0.34, 'metal', REJA);
  caja(0.06, 4.94, 1.68, 1.73, 0.27, 0.33, 'metal', REJA);
  caja(0.06, 4.94, 0.42, 0.48, 0.27, 0.33, 'metal', REJA);
  for (let i = 1; i < 31; i++) {
    const x = 0.1 + i * 0.154;
    caja(x, x + 0.036, 0.1, 2.32, 0.28, 0.32, 'metal', REJA);
  }
  caja(3.55, 3.69, 0, 2.38, 0.25, 0.37, 'metal', 0x8b9093);
  caja(1.9, 1.97, 0.06, 2.38, 0.25, 0.35, 'metal', 0x8b9093);
  // parking sign
  caja(1.38, 1.84, 0.98, 1.56, 0.24, 0.29, 'metal', NEGRO);
  aviso('frente', 1.4, 1.82, 1.14, 1.54, 0.23, 'P', {fondo: 0xe6d25a, tinta: 0x1a1a1a});
  aviso('frente', 1.4, 1.82, 1.0, 1.13, 0.23, 'GARAJE', {fondo: 0xe6d25a, tinta: 0x1a1a1a});

  // ---------- garden fence, set back on the right ----------
  caja(5.0, 12.3, 0, 0.3, 3.9, 4.08, 'concreto', 0x77736b);
  baranda('frente', 5.0, 12.3, 0.3, 3.99, {alto: 1.6, color: NEGRO, cada: 0.16});
  for (let i = 0; i < 5; i++) {
    const x = 5.0 + i * 1.8;
    caja(x, x + 0.08, 0, 2.0, 3.93, 4.03, 'metal', NEGRO);
  }
  // side walls of the front garden and the carport
  caja(12.12, 12.28, 0, 1.9, 4.0, 7.0, 'ladrillo', LADR);
  caja(4.85, 4.97, 0, 0.9, 0.36, 5.2, 'liso', BLANCO);
}
