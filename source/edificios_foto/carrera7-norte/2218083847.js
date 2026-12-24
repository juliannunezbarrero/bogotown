export const medidas = { ancho: 7.9, fondo: 13.6, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b9095, GRIS2 = 0x7b8086, CLARO = 0xa6aaac, LADRILLO = 0xa9765a;
  const VIDRIO = 0x3b4750, MARCO = 0xb4b8ba, ROJO = 0xb23a3c;
  const L = Math.hypot(7.3, 3.2);
  const ex = 7.3 / L, ez = -3.2 / L;

  // Oblique facade coordinates: u along it, d outwards
  const P = (u, y, d) => [
    Math.min(7.9, Math.max(0, 0.6 + ex * u + ez * d)), y, 3.2 + ez * u - ex * d
  ];
  const obox = (u0, u1, y0, y1, d0, d1, m, c) => {
    cuad(P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };

  const ZB = 13.3;
  const xIzq = z => 0.6 - 0.6 * (z - 3.2) / 10.4 + 0.01;
  const yF = 11.3, yB = 10.4;

  // Inner solid core
  caja(0.75, 7.8, 0, 10.2, 3.7, 13.2, 'concreto', GRIS2);

  // Windows: recessed glass with a mullioned frame
  const vent = (u0, u1, y0, y1, d, n, trans) => {
    const g = d - 0.1, f = d - 0.03, w = 0.05;
    cuad(P(u0, y0, g), P(u1, y0, g), P(u1, y1, g), P(u0, y1, g), 'vidrio', VIDRIO);
    obox(u0, u1, y0, y0 + w, g, f, 'metal', MARCO);
    obox(u0, u1, y1 - w, y1, g, f, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const c = u0 + w / 2 + (u1 - u0 - w) * i / n;
      obox(c - w / 2, c + w / 2, y0 + w, y1 - w, g, f, 'metal', MARCO);
    }
    if (trans) obox(u0, u1, trans, trans + 0.04, g, f, 'metal', MARCO);
    obox(u0 - 0.05, u1 + 0.05, y0 - 0.07, y0, d - 0.1, d + 0.05, 'liso', CLARO);
  };

  // One facade storey, with wall built around its openings
  const piso = (y0, y1, d, ua, ub, s, h, grupos, color, trans) => {
    cuad(P(ua, y0, d - 0.14), P(ub, y0, d - 0.14), P(ub, y1, d - 0.14), P(ua, y1, d - 0.14), 'concreto', GRIS2);
    obox(ua, ub, y0, s, d - 0.14, d, 'concreto', color);
    obox(ua, ub, h, y1, d - 0.14, d, 'concreto', color);
    let u = ua;
    for (const [a, b, n] of grupos) {
      obox(u, a, s, h, d - 0.14, d, 'concreto', color);
      if (n) vent(a, b, s, h, d, n, trans);
      u = b;
    }
    obox(u, ub, s, h, d - 0.14, d, 'concreto', color);
  };

  const R = -0.3, ua = -0.13, ub = L - 0.13;
  // Ground floor
  piso(0, 2.8, R, ua, ub, 0.06, 2.45, [[0.45, 3.0, 0], [3.35, 4.3, 0], [4.65, 7.45, 0]], GRIS, 0);
  const cortina = (a, b) => {
    cuad(P(a, 0.06, R - 0.1), P(b, 0.06, R - 0.1), P(b, 2.45, R - 0.1), P(a, 2.45, R - 0.1), 'metal', 0x858b90);
    for (let i = 0; i < 14; i++) {
      const y = 0.1 + i * 0.167;
      obox(a, b, y, y + 0.05, R - 0.11, R - 0.07, 'metal', 0x9a9fa3);
    }
    obox(a, a + 0.06, 0.06, 2.45, R - 0.11, R - 0.02, 'metal', 0x62676b);
    obox(b - 0.06, b, 0.06, 2.45, R - 0.11, R - 0.02, 'metal', 0x62676b);
  };
  cortina(0.45, 3.0);
  cortina(4.65, 7.45);
  // Entrance door
  obox(3.35, 4.3, 0.06, 2.1, R - 0.13, R - 0.07, 'metal', 0x4b4f53);
  vent(3.35, 4.3, 2.12, 2.45, R, 2, 0);
  obox(4.12, 4.17, 0.95, 1.2, R - 0.08, R - 0.02, 'metal', 0xc5c5c0);

  // Second floor
  piso(2.8, 5.5, R, ua, ub, 3.75, 5.15, [[0.65, 2.75, 3], [4.95, 7.1, 3]], GRIS, 0);
  // Third and fourth floors, slightly cantilevered
  piso(5.5, 8.3, 0, 0, L, 6.45, 7.9, [[0.4, 3.6, 5], [3.95, 7.55, 5]], GRIS, 0);
  piso(8.3, yF, 0, 0, L, 9.0, 10.95, [[0.3, 3.55, 4], [3.85, 7.65, 5]], CLARO, 10.4);
  // Soffit and slab edges
  cuad(P(0, 5.5, 0), P(L, 5.5, 0), P(ub, 5.5, -0.45), P(ua, 5.5, -0.45), 'concreto', GRIS2);
  obox(0, L, 5.5, 5.72, -0.05, 0.05, 'concreto', CLARO);
  obox(0, L, 8.2, 8.4, -0.05, 0.07, 'concreto', CLARO);
  obox(ua, ub, 2.62, 2.8, R - 0.05, R + 0.05, 'concreto', GRIS2);

  // Red shop sign following the oblique facade
  obox(1.0, 6.4, 2.72, 3.55, R - 0.02, R + 0.1, 'liso', ROJO);
  obox(5.65, 6.32, 2.8, 3.47, R + 0.09, R + 0.13, 'liso', 0xe2a24a);
  obox(5.8, 6.17, 2.95, 3.32, R + 0.12, R + 0.15, 'liso', 0xf0dfb8);
  const texto = 'EL REY DE LAS ROSAS';
  const paso = 4.4 / texto.length;
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === ' ') continue;
    const a = P(1.15 + i * paso, 0, R + 0.1), b = P(1.15 + (i + 1) * paso, 0, R + 0.1);
    aviso('frente', a[0], b[0], 2.86, 3.42, b[2] - 0.01, texto[i], { fondo: ROJO, tinta: 0xf6dfa0 });
  }
  // Sign lamp on an arm
  obox(6.75, 6.8, 3.4, 3.45, R - 0.02, R + 0.6, 'metal', 0x2c2e30);
  obox(6.66, 6.89, 3.3, 3.42, R + 0.5, R + 0.75, 'metal', 0x2c2e30);

  // Side party walls: brick infill with concrete frame
  const lateral = (xf, zf0, zf1) => {
    const q = (z0, z1, ya, yb0, yb1, m, c) =>
      cuad([xf(z0), ya, z0], [xf(z1), ya, z1], [xf(z1), yb1, z1], [xf(z0), yb0, z0], m, c);
    const pisos = [[0, 2.8, zf0], [2.8, 5.5, zf0], [5.5, 8.3, zf1], [8.3, 0, zf1]];
    for (const [y0, y1, z0] of pisos) {
      const top = z => y1 || (yF + (yB - yF) * (z - zf1) / (ZB - zf1));
      q(z0, ZB, y0, y0 + 0.25, y0 + 0.25, 'concreto', GRIS);
      const cols = [z0, z0 + (ZB - z0) / 3, z0 + (ZB - z0) * 2 / 3, ZB - 0.3];
      for (let i = 0; i < 4; i++) {
        const c0 = cols[i], c1 = c0 + 0.3;
        q(c0, c1, y0 + 0.25, top(c0), top(c1), 'concreto', GRIS);
        if (i < 3) {
          const e = cols[i + 1];
          q(c1, e, y0 + 0.25, top(c1) - 0.18, top(e) - 0.18, 'ladrillo', LADRILLO);
          cuad([xf(c1), top(c1) - 0.18, c1], [xf(e), top(e) - 0.18, e],
               [xf(e), top(e), e], [xf(c1), top(c1), c1], 'concreto', GRIS);
        }
      }
    }
  };
  lateral(() => 7.9, 0.33, 0);
  lateral(xIzq, 3.53, 3.2);

  // Back wall
  const xb = xIzq(ZB);
  pano('fondo', xb, 7.9, 0, yB, ZB, 'ladrillo', LADRILLO);
  for (const y of [2.7, 5.4, 8.2]) caja(xb + 0.02, 7.88, y, y + 0.22, ZB - 0.1, ZB + 0.03, 'concreto', GRIS);
  for (const y of [3.8, 6.5, 8.95]) {
    ventana('fondo', 1.2, 2.9, y, y + 1.2, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    ventana('fondo', 5.0, 6.7, y, y + 1.2, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  caja(3.5, 4.4, 0, 2.1, ZB - 0.1, ZB + 0.04, 'metal', 0x55595c);

  // Corrugated roof sheet sloping down to the back
  const FL = P(-0.08, 0, 0.3), FR = P(L + 0.13, 0, 0.3);
  const BL = [0.02, 0, 13.48], BR = [7.9, 0, 13.38];
  const T = (t, atras, dy) => {
    const a = atras ? BL : FL, b = atras ? BR : FR;
    return [a[0] + (b[0] - a[0]) * t, (atras ? yB : yF) + dy, a[2] + (b[2] - a[2]) * t];
  };
  const ZINC = 0x8e8a84, BORDE = 0x5d5a56;
  cuad(T(0, 0, 0.08), T(1, 0, 0.08), T(1, 1, 0.08), T(0, 1, 0.08), 'metal', ZINC);
  cuad(T(0, 0, 0), T(1, 0, 0), T(1, 1, 0), T(0, 1, 0), 'metal', BORDE);
  cuad(T(0, 0, 0), T(1, 0, 0), T(1, 0, 0.08), T(0, 0, 0.08), 'metal', BORDE);
  cuad(T(0, 1, 0), T(1, 1, 0), T(1, 1, 0.08), T(0, 1, 0.08), 'metal', BORDE);
  cuad(T(0, 0, 0), T(0, 1, 0), T(0, 1, 0.08), T(0, 0, 0.08), 'metal', BORDE);
  cuad(T(1, 0, 0), T(1, 1, 0), T(1, 1, 0.08), T(1, 0, 0.08), 'metal', BORDE);
  const N = 32;
  for (let i = 0; i < N; i++) {
    const a = i / N, m = (i + 0.5) / N, b = (i + 1) / N;
    cuad(T(a, 0, 0.08), T(m, 0, 0.15), T(m, 1, 0.15), T(a, 1, 0.08), 'metal', ZINC);
    cuad(T(m, 0, 0.15), T(b, 0, 0.08), T(b, 1, 0.08), T(m, 1, 0.15), 'metal', 0x7d7974);
    cuad(T(a, 0, 0.07), T(b, 0, 0.07), T(m, 0, 0.15), T(m, 0, 0.15), 'metal', BORDE);
  }
}
