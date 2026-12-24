export const medidas = { ancho: 17.0, fondo: 35.8, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5a48, BR2 = 0x7b4b3d, CO = 0xa39a8e, ROOF = 0x77736d;
  const AZ = 0x234f9e, BL = 0xe9ecef, GL = 0x2b3338, MA = 0x34302d;

  // Low brick volumes: narrower front and back ends, wider centre
  caja(0.8, 16.3, 0, 3.05, 0, 35.6, 'ladrillo', BR);
  caja(0.1, 16.9, 0, 3.3, 3.75, 32.05, 'ladrillo', BR);
  techo(0.8, 16.3, 0, 3.75, 3.06, 'concreto', ROOF);
  techo(0.8, 16.3, 32.05, 35.6, 3.06, 'concreto', ROOF);
  techo(0.1, 16.9, 3.75, 32.05, 3.31, 'concreto', ROOF);

  // Parapets with a thin coping
  function muro(x0, x1, z0, z1, y0, y1){
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, y1, y1 + 0.08, z0 - 0.04, z1 + 0.04, 'concreto', CO);
  }
  muro(0.8, 16.3, 0, 0.22, 3.05, 3.42);
  muro(0.8, 1.02, 0.22, 3.75, 3.05, 3.42);
  muro(16.08, 16.3, 0.22, 3.75, 3.05, 3.42);
  muro(0.8, 16.3, 35.38, 35.6, 3.05, 3.42);
  muro(0.8, 1.02, 32.05, 35.38, 3.05, 3.42);
  muro(16.08, 16.3, 32.05, 35.38, 3.05, 3.42);
  muro(0.1, 16.9, 3.75, 3.97, 3.3, 3.62);
  muro(0.1, 16.9, 31.83, 32.05, 3.3, 3.62);
  muro(0.1, 0.32, 3.97, 31.83, 3.3, 3.62);
  muro(16.68, 16.9, 3.97, 31.83, 3.3, 3.62);

  // Main facade: base course, long dark window band, entrance
  caja(0.8, 8.2, 0, 0.3, -0.05, 0, 'ladrillo', BR2);
  caja(10.4, 16.3, 0, 0.3, -0.05, 0, 'ladrillo', BR2);
  ventana('frente', 1.9, 7.6, 1.0, 2.35, 0, {vidrio: GL, marco: MA, nx: 5, ny: 1});
  caja(1.7, 7.8, 2.35, 2.6, -0.16, 0, 'concreto', CO);
  caja(1.8, 7.7, 0.88, 1.0, -0.12, 0, 'concreto', CO);
  ventana('frente', 8.4, 10.2, 0.05, 2.35, 0, {vidrio: GL, marco: MA, nx: 2, ny: 1});
  caja(8.2, 10.4, 2.35, 2.6, -0.7, 0, 'concreto', CO);
  caja(8.2, 10.4, 0, 0.05, -0.6, 0, 'concreto', CO);
  ventana('frente', 10.7, 11.8, 1.0, 2.35, 0, {vidrio: GL, marco: MA, nx: 1, ny: 1});
  caja(10.6, 11.9, 2.35, 2.6, -0.16, 0, 'concreto', CO);

  // Round blue and white emblem at the right end of the facade
  const cx = 14.1, cy = 2.25, R = 2.0, r = 1.62, zf = -0.5, N = 32;
  caja(12.8, 15.4, 0, 0.45, -0.6, 0, 'concreto', BL);
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const A = [cx + R * ca, cy + R * sa], B = [cx + R * cb, cy + R * sb];
    const C = [cx + r * ca, cy + r * sa], D = [cx + r * cb, cy + r * sb];
    cuad([A[0], A[1], zf], [B[0], B[1], zf], [D[0], D[1], zf], [C[0], C[1], zf], 'liso', AZ);
    cuad([A[0], A[1], zf], [B[0], B[1], zf], [B[0], B[1], 0], [A[0], A[1], 0], 'liso', AZ);
    // White dashes around the blue rim
    const m = (a + b) / 2, h = 0.045;
    const q = (t, rad) => [cx + rad * Math.cos(t), cy + rad * Math.sin(t), zf - 0.015];
    cuad(q(m - h, 1.74), q(m + h, 1.74), q(m + h, 1.93), q(m - h, 1.93), 'liso', BL);
  }
  for (let i = 0; i < N; i += 2) {
    const p = (k, rad, z) => {
      const t = k * 2 * Math.PI / N;
      return [cx + rad * Math.cos(t), cy + rad * Math.sin(t), z];
    };
    cuad([cx, cy, zf], p(i, r, zf), p(i + 1, r, zf), p(i + 2, r, zf), 'liso', BL);
    cuad([cx, cy, -0.01], p(i, R, -0.01), p(i + 1, R, -0.01), p(i + 2, R, -0.01), 'liso', AZ);
  }
  // Illegible lettering suggested by blue bands
  caja(cx - 1.1, cx + 1.1, 2.5, 2.72, zf - 0.03, zf, 'liso', AZ);
  caja(cx - 0.95, cx + 0.95, 2.08, 2.3, zf - 0.03, zf, 'liso', AZ);
  caja(cx - 0.55, cx + 0.55, 1.72, 1.86, zf - 0.03, zf, 'liso', AZ);

  // Side facades: regular horizontal windows between brick piers
  for (let i = 0; i < 7; i++) {
    const z0 = 4.65 + i * 3.9, z1 = z0 + 2.5;
    ventana('izq', z0, z1, 1.0, 2.4, 0.1, {vidrio: GL, marco: MA, nx: 3, ny: 1});
    ventana('der', z0, z1, 1.0, 2.4, 16.9, {vidrio: GL, marco: MA, nx: 3, ny: 1});
    caja(0.02, 0.1, 2.4, 2.6, z0 - 0.15, z1 + 0.15, 'concreto', CO);
    caja(16.9, 16.98, 2.4, 2.6, z0 - 0.15, z1 + 0.15, 'concreto', CO);
  }

  // Back facade
  rejilla(1.6, 15.5, 1.0, 2.35, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('fondo', a0 + 0.8, a0 + 1.8, 0, 2.2, 35.62, 'metal', 0x59605f);
    } else {
      ventana('fondo', a0, a1, y0, y1, 35.6, {vidrio: GL, marco: MA, nx: 3, ny: 1});
      caja(a0 - 0.1, a1 + 0.1, 2.35, 2.55, 35.6, 35.68, 'concreto', CO);
    }
  }, {margenX: 0.45, margenY: 0});

  // Discreet rooftop elements
  caja(4.2, 5.4, 3.3, 3.75, 12, 13.2, 'metal', 0x9a9d9c);
  caja(11.2, 12.4, 3.3, 3.75, 22, 23.2, 'metal', 0x9a9d9c);
}
