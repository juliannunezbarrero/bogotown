export const medidas = { ancho: 12.3, fondo: 19.4, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6ded0, MARRON = 0x8f7b74, CORNISA = 0x6b5a55, LADRILLO = 0xb48c69;
  const OLIVA = 0x5c5930, OLIVA2 = 0x747040, OSCURO = 0x453c39, VIDRIO = 0x4d5b66;
  const L = 11.887, cx = 0.9843, cz = 0.1767;
  // Oblique facade: s = distance along it, o = outward offset
  const P = (s, y, o) => [Math.max(0, s * cx - cz * o), y, 2.1 - s * cz - cx * o];
  const plano = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  const bloque = (s0, s1, y0, y1, o0, o1, m, c) => {
    plano(s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1), m, c);
  };

  // Solid cores inside the L-shaped envelope
  caja(0.1, 11.6, 0, 4.3, 2.25, 6.2, 'liso', CREMA);
  caja(0.1, 2.8, 0, 3.6, 6.1, 18.8, 'concreto', 0xa39a90);

  // Main facade wall, with two arched openings
  const puertas = [[3.85, 5.6], [5.9, 7.75]];
  const TOP = 5.75, SP = 2.35, RISE = 0.65, N = 14;
  plano(0, puertas[0][0], 0, TOP, 0, 'liso', CREMA);
  plano(puertas[0][1], puertas[1][0], 0, TOP, 0, 'liso', CREMA);
  plano(puertas[1][1], L, 0, TOP, 0, 'liso', CREMA);

  for (const [a, b] of puertas) {
    const c = (a + b) / 2, r = (b - a) / 2, R = r + 0.12, back = -0.22;
    const pt = (k, rad, alto) => {
      const t = Math.PI * (1 - k / N);
      return [c + rad * Math.cos(t), SP + alto * Math.sin(t)];
    };
    for (let k = 0; k < N; k++) {
      const p = pt(k, r, RISE), q = pt(k + 1, r, RISE);
      const e = pt(k, R, RISE + 0.12), f = pt(k + 1, R, RISE + 0.12);
      cuad(P(p[0], p[1], 0), P(q[0], q[1], 0), P(q[0], TOP, 0), P(p[0], TOP, 0), 'liso', CREMA);
      cuad(P(p[0], p[1], 0.05), P(q[0], q[1], 0.05), P(q[0], q[1], back), P(p[0], p[1], back), 'liso', OSCURO);
      cuad(P(p[0], p[1], 0.05), P(q[0], q[1], 0.05), P(f[0], f[1], 0.05), P(e[0], e[1], 0.05), 'liso', OSCURO);
      cuad(P(e[0], e[1], 0.05), P(f[0], f[1], 0.05), P(f[0], f[1], 0), P(e[0], e[1], 0), 'liso', OSCURO);
      cuad(P(p[0], SP, back), P(q[0], SP, back), P(q[0], q[1], back), P(p[0], p[1], back), 'vidrio', 0x343a3c);
    }
    // Jambs
    bloque(a - 0.12, a, 0, SP, back, 0.05, 'liso', OSCURO);
    bloque(b, b + 0.12, 0, SP, back, 0.05, 'liso', OSCURO);
    // Fanlight bars
    for (let i = 1; i < 12; i++) {
      const s = a + (b - a) * i / 12, u = (s - c) / r;
      const h = SP + RISE * Math.sqrt(1 - u * u);
      plano(s - 0.015, s + 0.015, SP, h, back + 0.03, 'metal', 0x26231f);
    }
    // Panelled metal doors
    plano(a, b, 0, SP, back, 'metal', OLIVA);
    bloque(a, b, SP - 0.06, SP + 0.03, back, back + 0.06, 'metal', 0x3f3d25);
    rejilla(a + 0.05, b - 0.05, 0.08, SP - 0.1, 6, 7, (s0, s1, y0, y1) => {
      bloque(s0 + 0.035, s1 - 0.035, y0 + 0.035, y1 - 0.035, back, back + 0.035, 'metal', OLIVA2);
    });
    plano(c - 0.015, c + 0.015, 0.02, SP - 0.06, back + 0.045, 'metal', 0x2f2d1c);
  }

  // Barred windows
  const vent = (a, b, y0, y1, marco, reja, nb, nh) => {
    plano(a, b, y0, y1, 0.02, 'vidrio', VIDRIO);
    bloque(a - 0.05, a + 0.03, y0 - 0.05, y1 + 0.05, 0, 0.07, 'liso', marco);
    bloque(b - 0.03, b + 0.05, y0 - 0.05, y1 + 0.05, 0, 0.07, 'liso', marco);
    bloque(a, b, y1 - 0.03, y1 + 0.05, 0, 0.07, 'liso', marco);
    bloque(a - 0.05, b + 0.05, y0 - 0.07, y0 + 0.03, 0, 0.11, 'liso', marco);
    const m = (a + b) / 2;
    bloque(m - 0.025, m + 0.025, y0, y1, 0.02, 0.05, 'liso', marco);
    bloque(a, b, y1 - 0.48, y1 - 0.43, 0.02, 0.05, 'liso', marco);
    for (let i = 0; i <= nb; i++) {
      const s = a + (b - a) * i / nb;
      bloque(s - 0.01, s + 0.01, y0 - 0.03, y1 + 0.03, 0.06, 0.085, 'metal', reja);
    }
    for (let j = 0; j <= nh; j++) {
      const y = y0 + (y1 - y0) * j / nh;
      bloque(a - 0.03, b + 0.03, y - 0.01, y + 0.01, 0.055, 0.09, 'metal', reja);
    }
  };
  vent(1.5, 2.45, 1.35, 2.85, 0xd9d4c8, 0xe9e6de, 7, 5);
  vent(9.4, 10.35, 1.35, 2.9, 0x77716c, 0x4c4947, 7, 5);

  // Left pilaster and stepped brown cornice
  bloque(0, 0.6, 0, 5.45, 0, 0.09, 'liso', MARRON);
  bloque(0, L, 5.4, 5.58, -0.12, 0.08, 'liso', 0x7b6862);
  bloque(0, L, 5.58, 5.76, -0.16, 0.14, 'liso', CORNISA);
  bloque(0, L, 5.76, 5.9, -0.2, 0.2, 'liso', 0x7b6862);
  bloque(0, 0.66, 5.36, 5.95, -0.2, 0.24, 'liso', MARRON);
  cuad(P(0, 5.4, -0.2), P(L, 5.4, -0.2), P(L, 5.9, -0.2), P(0, 5.9, -0.2), 'liso', CORNISA);

  // Lettering, split into short panels that follow the oblique wall
  const letrero = (s0, s1, y0, y1, t) => {
    const x0 = s0 * cx, x1 = s1 * cx;
    aviso('frente', x0, x1, y0, y1, 2.1 - s1 * cz - 0.03, t, {fondo: CREMA, tinta: 0x3b3634});
  };
  letrero(3.3, 4.55, 4.3, 4.85, 'Asam');
  letrero(4.55, 5.85, 4.3, 4.85, 'bleas');
  letrero(6.05, 6.65, 4.3, 4.85, 'de');
  letrero(6.85, 8.05, 4.3, 4.85, 'Dios');
  bloque(3.3, 8.05, 4.22, 4.26, 0, 0.04, 'liso', 0x3b3634);
  letrero(3.3, 4.3, 3.76, 4.16, 'Iglesia');
  letrero(4.4, 5.6, 3.76, 4.16, 'Integral');
  letrero(5.68, 6.02, 3.76, 4.16, 'de');
  letrero(6.1, 7.05, 3.76, 4.16, 'Restau');
  letrero(7.05, 7.95, 3.76, 4.16, 'racion');

  // Small facade fittings
  bloque(3.27, 3.6, 0.42, 0.86, 0, 0.05, 'metal', 0x6e5647);
  plano(3.32, 3.55, 0.47, 0.81, 0.06, 'metal', 0x4b3a31);
  bloque(11.1, 11.36, 1.55, 2.1, 0, 0.1, 'metal', 0xaaa59b);
  plano(11.15, 11.31, 1.75, 2.0, 0.11, 'liso', 0x55524e);
  bloque(5.65, 5.85, 3.12, 3.24, 0, 0.03, 'liso', 0x4a4643);
  bloque(6.65, 7.05, 5.18, 5.28, 0, 0.32, 'metal', 0x3a3736);

  // Left party wall: rough render strip, then exposed brick
  cuad([0, 0, 2.1], [0, 0, 2.75], [0, 5.65, 2.75], [0, 5.75, 2.1], 'concreto', 0xa39a90);
  cuad([0, 0, 2.75], [0, 0, 8.43], [0, 4.65, 8.43], [0, 5.65, 2.75], 'ladrillo', LADRILLO);
  cuad([0, 0, 8.43], [0, 0, 19.4], [0, 3.95, 19.4], [0, 4.65, 8.43], 'ladrillo', LADRILLO);
  // Right side wall, sloping down toward the back
  cuad([11.7, 0, 0], [12.3, 0, 6.2], [12.3, 4.65, 6.2], [11.7, 5.75, 0], 'liso', 0xd8d0c2);
  // Rear walls
  cuad([12.3, 0, 6.2], [2.9, 0, 7.9], [2.9, 4.65, 7.9], [12.3, 4.65, 6.2], 'concreto', 0xb8afa2);
  cuad([2.9, 0, 7.9], [4.1, 0, 18.8], [4.1, 3.95, 18.8], [2.9, 4.65, 7.9], 'ladrillo', LADRILLO);
  cuad([4.1, 0, 18.8], [0, 0, 19.4], [0, 3.95, 19.4], [4.1, 3.95, 18.8], 'ladrillo', LADRILLO);

  // Metal sheet roofs
  cuad([0, 5.55, 2.1], [11.7, 5.55, 0], [12.3, 4.5, 6.2], [0, 4.5, 8.43], 'metal', 0x92979a);
  cuad([0, 4.5, 8.43], [2.9, 4.5, 7.9], [4.1, 3.8, 18.8], [0, 3.8, 19.4], 'metal', 0x92979a);
  for (let i = 1; i < 24; i++) {
    const t = i / 24, xa = 11.7 * t, xb = 12.3 * t, za = 2.1 - 2.1 * t, zb = 8.43 - 2.23 * t;
    cuad([xa - 0.04, 5.57, za + 0.02], [xa + 0.04, 5.57, za + 0.02],
      [xb + 0.04, 4.52, zb - 0.02], [xb - 0.04, 4.52, zb - 0.02], 'metal', 0x757b7f);
  }
  for (let i = 1; i < 8; i++) {
    const t = i / 8, xa = 2.9 * t, xb = 4.1 * t, za = 8.43 - 0.53 * t, zb = 19.4 - 0.6 * t;
    cuad([xa - 0.04, 4.52, za], [xa + 0.04, 4.52, za],
      [xb + 0.04, 3.82, zb - 0.02], [xb - 0.04, 3.82, zb - 0.02], 'metal', 0x757b7f);
  }

  // Sloping wall copings
  const albardilla = (a, b, dx, c) => {
    cuad(a, b, [b[0] + dx, b[1], b[2]], [a[0] + dx, a[1], a[2]], 'concreto', c);
    cuad([a[0] + dx, a[1], a[2]], [b[0] + dx, b[1], b[2]],
      [b[0] + dx, b[1] - 0.2, b[2]], [a[0] + dx, a[1] - 0.2, a[2]], 'concreto', c);
  };
  albardilla([0, 5.75, 2.1], [0, 4.65, 8.43], 0.18, 0x9a7a60);
  albardilla([0, 4.65, 8.43], [0, 3.95, 19.35], 0.18, 0x9a7a60);
  albardilla([11.7, 5.75, 0.05], [12.3, 4.65, 6.15], -0.2, CORNISA);
  albardilla([2.9, 4.65, 7.95], [4.1, 3.95, 18.75], -0.18, 0x9a7a60);
  cuad([11.71, 5.6, 0.05], [12.3, 4.5, 6.15], [12.3, 4.65, 6.15], [11.71, 5.75, 0.05], 'liso', CORNISA);

  // Plausible small rear window facing the inner yard
  ventana('fondo', 6.8, 8.0, 1.6, 2.6, 7.2, {vidrio: VIDRIO, marco: 0x77716c, nx: 2, ny: 1});
}
