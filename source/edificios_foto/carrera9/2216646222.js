export const medidas = { ancho: 6.8, fondo: 14.4, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8d6250, BR2 = 0x7d5647, CR = 0xd9c896, CR2 = 0xcdbb8a, GR = 0x5f7f5c,
        CO = 0x5a5552, BL = 0xe4e4e0, VI = 0x4d5b66, OS = 0x2b2826;
  const R = 6.72, S = 1.3 / 6.8;
  // oblique facade: depth at x, moved d metres outwards
  const Z = (x, d) => S * x - d;
  // flat panel on the oblique facade
  const F = (a0, a1, y0, y1, d, m, c) =>
    cuad([a0, y0, Z(a0, d)], [a1, y0, Z(a1, d)], [a1, y1, Z(a1, d)], [a0, y1, Z(a0, d)], m, c);
  // solid bar following the oblique facade, from offset d0 (inner) to d1 (outer)
  const B = (a0, a1, y0, y1, d0, d1, m, c) => {
    F(a0, a1, y0, y1, d1, m, c);
    for (const y of [y0, y1])
      cuad([a0, y, Z(a0, d0)], [a1, y, Z(a1, d0)], [a1, y, Z(a1, d1)], [a0, y, Z(a0, d1)], m, c);
    for (const a of [a0, a1])
      cuad([a, y0, Z(a, d0)], [a, y0, Z(a, d1)], [a, y1, Z(a, d1)], [a, y1, Z(a, d0)], m, c);
  };
  // front wedge between the oblique facade and z = 1.3
  const cuna = (y0, y1, d, m, c) => {
    F(0, R, y0, y1, d, m, c);
    for (const a of [0, R])
      cuad([a, y0, Z(a, d)], [a, y0, 1.32], [a, y1, 1.32], [a, y1, Z(a, d)], m, c);
    for (const y of [y0, y1])
      cuad([0, y, Z(0, d)], [R, y, Z(R, d)], [R, y, 1.32], [0, y, 1.32], m, c);
    pano('fondo', 0, 0.12, y0, y1, 1.32, m, c);
  };
  // oblique window
  const W = (a0, a1, y0, y1, d, nx, trans, marco) => {
    const g = 0.06, e = d + 0.06;
    F(a0, a1, y0, y1, d + 0.02, 'vidrio', VI);
    B(a0, a1, y0, y0 + g, d, e, 'metal', marco);
    B(a0, a1, y1 - g, y1, d, e, 'metal', marco);
    for (let i = 0; i <= nx; i++) {
      const c = a0 + (a1 - a0 - g) * i / nx;
      B(c, c + g, y0, y1, d, e, 'metal', marco);
    }
    if (trans) B(a0, a1, trans, trans + 0.05, d, e, 'metal', marco);
  };

  // ---------- volumes ----------
  const H = 8.5, T = 9.1, V = 0.35;
  caja(0.1, R, 0, H, 1.3, 11.7, 'ladrillo', BR);
  caja(2.8, R, 0, 8.3, 11.7, 14.3, 'liso', CR2);
  cuna(0, 5.5, 0, 'liso', CR);
  cuna(5.5, H, V, 'ladrillo', BR);
  techo(0.1, R, 1.3, 11.7, H + 0.01, 'concreto', 0x8f8b84);
  techo(2.8, R, 11.7, 14.3, 8.31, 'concreto', 0x8f8b84);

  // ---------- parapets ----------
  B(0, R, H, T, V - 0.15, V, 'ladrillo', BR);
  B(0, R, T, T + 0.08, V - 0.18, V + 0.05, 'concreto', CO);
  caja(0.1, 0.25, H, T, 0.1, 11.7, 'ladrillo', BR2);
  caja(0.08, 0.27, T, T + 0.08, 0.05, 11.7, 'concreto', CO);
  caja(R - 0.15, R, H, T, 1.05, 11.7, 'ladrillo', BR);
  caja(R - 0.17, R + 0.04, T, T + 0.08, 1.05, 11.7, 'concreto', CO);
  caja(0.1, R, H, T, 11.55, 11.7, 'ladrillo', BR2);
  caja(0.1, R, T, T + 0.08, 11.53, 11.72, 'concreto', CO);
  caja(R - 0.15, R, 8.3, 8.75, 11.7, 14.3, 'liso', CR2);
  caja(2.8, 2.95, 8.3, 8.75, 11.7, 14.3, 'liso', CR2);
  caja(2.8, R, 8.3, 8.75, 14.15, 14.3, 'liso', CR2);

  // ---------- third floor: brick, projecting ----------
  B(0, R, 5.42, 5.56, 0, V + 0.03, 'concreto', 0xb9ab8a);
  B(0, R, 8.02, 8.2, V, V + 0.05, 'liso', GR);
  caja(R, R + 0.03, 8.02, 8.2, 1.0, 3.2, 'liso', GR);
  W(1.0, 3.3, 6.5, 7.85, V, 4, 7.4, BL);
  W(4.5, 6.0, 6.5, 7.85, V, 3, 7.4, BL);
  B(0.92, 3.38, 6.4, 6.5, V, V + 0.1, 'concreto', 0x9a8274);
  B(4.42, 6.08, 6.4, 6.5, V, V + 0.1, 'concreto', 0x9a8274);

  // ---------- second floor: cream ----------
  W(0.5, 2.05, 3.9, 5.25, 0, 3, 4.85, BL);
  W(2.3, 3.55, 3.9, 5.25, 0, 2, 4.85, BL);
  F(3.95, 6.0, 3.75, 5.42, 0.01, 'ladrillo', BR);
  W(4.2, 5.75, 3.9, 5.25, 0.01, 3, 4.85, BL);
  B(0.42, 3.63, 3.81, 3.9, 0, 0.08, 'liso', CR2);
  B(4.12, 5.83, 3.81, 3.9, 0, 0.08, 'liso', CR2);

  // ---------- ground floor ----------
  B(0, R, 0, 0.25, 0, 0.03, 'concreto', 0x8c8474);
  // open shop entrance with rolled shutter
  F(0.95, 3.05, 0, 2.5, 0.04, 'liso', OS);
  B(0.87, 0.95, 0, 2.5, 0, 0.08, 'metal', 0xb8b4aa);
  B(3.05, 3.13, 0, 2.5, 0, 0.08, 'metal', 0xb8b4aa);
  B(0.87, 3.13, 2.35, 2.6, 0, 0.12, 'metal', 0x9b9a95);
  // glazed door and shop window
  W(3.75, 4.95, 0.03, 2.4, 0.03, 2, 1.9, BL);
  W(5.35, 6.3, 1.0, 2.3, 0, 2, 0, BL);
  // awning
  const a0 = 2.2, a1 = 6.65, ya = 2.78, yb = 2.38, D = 0.95;
  cuad([a0, ya, Z(a0, 0)], [a1, ya, Z(a1, 0)], [a1, yb, Z(a1, D)], [a0, yb, Z(a0, D)], 'liso', 0xe6e4dc);
  B(a0, a1, yb - 0.2, yb, D - 0.02, D, 'liso', 0xd5d3ca);
  for (const a of [a0, a1])
    cuad([a, ya, Z(a, 0)], [a, yb, Z(a, D)], [a, yb - 0.06, Z(a, D)], [a, yb - 0.06, Z(a, 0)], 'liso', 0xcfcdc4);
  // shop sign
  caja(2.4, 5.6, 2.85, 3.62, 0.36, 1.31, 'liso', 0x6f9a35);
  aviso('frente', 3.35, 5.57, 2.88, 3.59, 0.34, 'SUPERMERCADO', {fondo: 0x7fa63a, tinta: 0xf7e94a});
  pano('frente', 2.43, 3.35, 2.88, 3.59, 0.34, 'liso', 0xe8b82e);
  pano('frente', 2.65, 3.1, 3.0, 3.45, 0.33, 'liso', 0xd0562c);

  // ---------- right side: brick with a cream rendered rear part ----------
  caja(R - 0.1, R + 0.02, 0, 7.2, 3.4, 11.7, 'liso', CR);
  caja(R - 0.1, R + 0.04, 7.2, 7.3, 3.4, 11.7, 'concreto', 0xa89a78);
  ventana('der', 6.2, 7.7, 5.75, 6.75, R + 0.02, {vidrio: VI, marco: BL, saliente: 0.05, nx: 3});

  // ---------- back ----------
  for (const y of [1.0, 3.8, 6.4]) {
    ventana('fondo', 3.6, 5.6, y, y + 1.25, 14.3, {vidrio: VI, marco: BL, nx: 3});
    ventana('fondo', 0.8, 2.0, y, y + 1.25, 11.7, {vidrio: VI, marco: BL, nx: 2});
  }

  // ---------- roof: water tank and pipe frame ----------
  const tx = 1.7, tz = 4.6, N = 12;
  caja(tx - 0.65, tx + 0.65, H, 9.15, tz - 0.65, tz + 0.65, 'ladrillo', BR2);
  const anillo = (r0, y0, r1, y1, c) => {
    for (let i = 0; i < N; i++) {
      const p = i * 2 * Math.PI / N, q = (i + 1) * 2 * Math.PI / N;
      cuad([tx + r0 * Math.cos(p), y0, tz + r0 * Math.sin(p)], [tx + r0 * Math.cos(q), y0, tz + r0 * Math.sin(q)],
           [tx + r1 * Math.cos(q), y1, tz + r1 * Math.sin(q)], [tx + r1 * Math.cos(p), y1, tz + r1 * Math.sin(p)], 'liso', c);
    }
  };
  anillo(0.48, 9.15, 0.6, 10.0, 0x25262a);
  anillo(0.64, 10.0, 0.64, 10.08, 0x303136);
  anillo(0.64, 10.08, 0.12, 10.25, 0x2b2c30);
  techo(tx - 0.12, tx + 0.12, tz - 0.12, tz + 0.12, 10.25, 'liso', 0x2b2c30);

  caja(0.14, 0.19, T, 10.4, 0.9, 0.95, 'metal', 0x77777a);
  caja(0.14, 0.19, T, 10.4, 2.1, 2.15, 'metal', 0x77777a);
  caja(0.14, 0.19, 10.35, 10.4, 0.9, 2.15, 'metal', 0x77777a);
}
