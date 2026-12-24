export const medidas = { ancho: 5.3, fondo: 11.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3c8b4, CREMA2 = 0xc4b8a3, ZOCALO = 0x9a9286, LATERAL = 0xb9ad9b;
  const OSCURO = 0x23262b, BLANCO = 0xe4e6e6, AZUL = 0x3f6f9f, CELESTE = 0x9db9cd;
  const VIDRIO = 0x3a4650, CUBIERTA = 0x85817a;
  const H = 7.2, ZB = 10.9;
  const L = Math.sqrt(5 * 5 + 0.9 * 0.9);
  const dx = 5 / L, dz = 0.9 / L;

  // Point on the oblique facade: u along it, d outward from it
  const P = (u, y, d) => [Math.max(0, u * dx + d * dz), y, u * dz - d * dx];
  const plano = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const bloque = (u0, u1, y0, y1, d0, d1, m, c) => {
    plano(u0, u1, y0, y1, d1, m, c);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
  };

  // ---- Massing following the lot ----
  caja(0.02, 4.96, 0, 6.68, 1.15, 10.85, 'concreto', LATERAL);
  plano(0, L, 0, H, -0.16, 'liso', CREMA2);
  cuad([0, 0, ZB], [0, 0, 0], [0, H, 0], [0, H, ZB], 'concreto', LATERAL);
  cuad([5, 0, 0.9], [5.3, 0, ZB], [5.3, H, ZB], [5, H, 0.9], 'concreto', LATERAL);
  cuad([5.3, 0, ZB], [0, 0, ZB], [0, H, ZB], [5.3, H, ZB], 'concreto', CREMA2);
  cuad([0, 6.72, 0], [5, 6.72, 0.9], [5.3, 6.72, ZB], [0, 6.72, ZB], 'concreto', CUBIERTA);

  // ---- Facade skin with real openings ----
  const vanos1 = [[0.3, 1.35, 1.45, 2.85], [1.62, 3.92, 0.12, 3.1], [4.12, 4.82, 1.45, 2.85]];
  const vanos2 = [[0.5, 2.15, 4.4, 5.9], [2.93, 4.58, 4.4, 5.9]];
  const piel = (vanos, y0, y1) => {
    let u = 0;
    for (const v of vanos) {
      bloque(u, v[0], y0, y1, -0.16, 0, 'liso', CREMA);
      bloque(v[0], v[1], y0, v[2], -0.16, 0, 'liso', CREMA);
      bloque(v[0], v[1], v[3], y1, -0.16, 0, 'liso', CREMA);
      u = v[1];
    }
    bloque(u, L, y0, y1, -0.16, 0, 'liso', CREMA);
  };
  piel(vanos1, 0, 3.6);
  piel(vanos2, 3.6, H);

  // Plinth, floor band and coping
  bloque(0, 1.62, 0, 0.45, 0, 0.03, 'concreto', ZOCALO);
  bloque(3.92, L, 0, 0.45, 0, 0.03, 'concreto', ZOCALO);
  bloque(0, L, 3.5, 3.68, 0, 0.07, 'liso', CREMA2);
  bloque(0, L, H, H + 0.14, -0.2, 0.08, 'concreto', ZOCALO);
  caja(0, 0.16, H - 0.5, H + 0.12, 0.25, ZB, 'concreto', ZOCALO);
  caja(0.16, 5.28, H - 0.5, H + 0.12, ZB - 0.16, ZB, 'concreto', ZOCALO);
  cuad([4.84, H + 0.12, 0.9], [5, H + 0.12, 0.9], [5.3, H + 0.12, ZB], [5.14, H + 0.12, ZB], 'concreto', ZOCALO);
  cuad([5, H, 0.9], [5.3, H, ZB], [5.3, H + 0.12, ZB], [5, H + 0.12, 0.9], 'concreto', ZOCALO);
  cuad([4.84, H - 0.5, 0.9], [5.14, H - 0.5, ZB], [5.14, H + 0.12, ZB], [4.84, H + 0.12, 0.9], 'concreto', ZOCALO);

  // ---- Windows on the oblique facade ----
  const vent = (v, nx, ny, marco) => {
    const [a, b, y0, y1] = v, g = 0.06;
    plano(a, b, y0, y1, -0.12, 'vidrio', VIDRIO);
    bloque(a, a + g, y0, y1, -0.12, -0.04, 'metal', marco);
    bloque(b - g, b, y0, y1, -0.12, -0.04, 'metal', marco);
    bloque(a, b, y0, y0 + g, -0.12, -0.04, 'metal', marco);
    bloque(a, b, y1 - g, y1, -0.12, -0.04, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const u = a + (b - a) * i / nx;
      bloque(u - 0.025, u + 0.025, y0, y1, -0.12, -0.05, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      bloque(a, b, y - 0.025, y + 0.025, -0.12, -0.05, 'metal', marco);
    }
    bloque(a - 0.06, b + 0.06, y0 - 0.09, y0, 0, 0.08, 'concreto', CREMA2);
  };
  vent(vanos1[0], 2, 1, OSCURO);
  vent(vanos1[2], 1, 1, OSCURO);
  vent(vanos2[0], 3, 1, 0x4a4a48);
  vent(vanos2[1], 3, 1, 0x4a4a48);

  // ---- Painted strokes (graffiti) ----
  const trazo = (pts, w, d, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ua, ya] = pts[i], [ub, yb] = pts[i + 1];
      const l = Math.sqrt((ub - ua) * (ub - ua) + (yb - ya) * (yb - ya)) || 1;
      const nu = -(yb - ya) / l * w / 2, ny = (ub - ua) / l * w / 2;
      cuad(P(ua - nu, ya - ny, d), P(ub - nu, yb - ny, d),
           P(ub + nu, yb + ny, d), P(ua + nu, ya + ny, d), 'liso', c);
    }
  };
  const arco = (cu, cy, ru, ry, t0, t1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      r.push([cu + ru * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };

  // Large blue mural on the central shutter
  plano(1.62, 3.92, 0.12, 3.1, -0.13, 'metal', CELESTE);
  bloque(1.62, 1.69, 0.12, 3.1, -0.13, -0.03, 'metal', 0x6d7c88);
  bloque(3.85, 3.92, 0.12, 3.1, -0.13, -0.03, 'metal', 0x6d7c88);
  bloque(1.62, 3.92, 3.02, 3.1, -0.13, -0.03, 'metal', 0x6d7c88);
  plano(1.69, 3.85, 0.12, 0.6, -0.12, 'liso', 0x6f8ea8);
  const curvas = [
    arco(2.3, 1.75, 0.42, 0.75, 0.6, 5.4, 12),
    arco(3.2, 1.5, 0.45, 0.65, -2.6, 2.4, 12),
    arco(2.75, 2.35, 0.7, 0.4, 0.1, 3.3, 9),
    arco(2.75, 1.0, 0.8, 0.45, 3.2, 6.2, 9),
    arco(2.8, 1.65, 0.24, 0.38, 0, 5.6, 9),
    arco(3.4, 2.4, 0.25, 0.35, -1.5, 2.6, 7)
  ];
  curvas.forEach((c, i) => {
    trazo(c, 0.3, -0.11 + i * 0.001, i % 2 ? AZUL : 0x2f4f70);
    trazo(c, 0.17, -0.095 + i * 0.001, BLANCO);
  });
  trazo([[1.85, 2.75], [2.15, 2.5], [2.05, 2.25]], 0.08, -0.08, AZUL);
  trazo([[3.7, 0.5], [3.5, 0.85], [3.72, 1.1]], 0.08, -0.08, AZUL);

  // Tags across the two small side windows
  trazo([[0.42, 1.75], [0.52, 2.45], [0.68, 1.85], [0.8, 2.5]], 0.08, -0.03, BLANCO);
  trazo(arco(1.05, 2.1, 0.16, 0.32, 0.4, 5.8, 9), 0.08, -0.03, BLANCO);
  trazo(arco(4.38, 2.12, 0.15, 0.35, 0.5, 5.6, 9), 0.08, -0.03, BLANCO);
  trazo([[4.56, 1.75], [4.62, 2.5], [4.73, 1.8]], 0.07, -0.03, BLANCO);

  // ---- Back ----
  rejilla(0.4, 4.9, 3.8, 6.4, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: 0x4a4a48, nx: 2});
  }, {margenX: 0.35, margenY: 0.55});
  ventana('fondo', 2.7, 4.5, 1.1, 2.4, ZB, {vidrio: VIDRIO, marco: 0x4a4a48, nx: 2});
  pano('fondo', 0.8, 1.75, 0, 2.2, ZB + 0.02, 'metal', 0x5b5550);

  // ---- Roof elements, kept low and away from the street ----
  caja(1.6, 3.2, 6.68, 7.0, 4.2, 5.8, 'concreto', CREMA2);
  techo(1.7, 3.1, 4.3, 5.7, 7.02, 'vidrio', 0x7f929c);
  caja(3.3, 4.6, 6.68, 7.9, 8.6, 10.1, 'concreto', LATERAL);
}
