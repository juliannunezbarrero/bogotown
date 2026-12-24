export const medidas = { ancho: 9.3, fondo: 20.1, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.3, D = 20.0;
  const CEM = 0x9a907e, CEM2 = 0x8b8171, CEM3 = 0xa9a08e, LADO = 0x8f8777;
  const BLANCO = 0xe9eaec, SOMBRA = 0xd2d5d9, NEGRO = 0x15181b;
  const YP = 3.4, YT = 6.9, YA = 7.55, G = 0.25;

  // ---------- Main volumes ----------
  caja(0, W, 0, YP, 4.2, D, 'concreto', LADO);
  caja(3.85, W, 0, YP, G, 4.2, 'concreto', CEM);
  caja(0, 0.75, 0, YP, G, 4.2, 'concreto', CEM);
  caja(0, W, YP, YT, 0, D, 'concreto', CEM);
  // parapets
  caja(0, W, YT, YA, 0, 0.16, 'concreto', CEM);
  caja(0, 0.15, YT, YA, 0.16, D, 'concreto', LADO);
  caja(W - 0.15, W, YT, YA, 0.16, D, 'concreto', LADO);
  caja(0.15, W - 0.15, YT, YA, D - 0.15, D, 'concreto', LADO);
  techo(0.15, W - 0.15, 0.16, D - 0.15, YT + 0.01, 'concreto', 0x858178);
  // slab band and stains on the bare render
  caja(0, W, YP, 3.85, -0.03, 0, 'concreto', CEM2);
  caja(0, W, YA, YA + 0.04, -0.02, 0.18, 'concreto', CEM3);
  pano('frente', 4.15, 4.95, 4.4, 6.6, -0.008, 'concreto', CEM3);
  pano('frente', 0.1, 4.9, 6.75, 7.3, -0.008, 'concreto', CEM2);

  // ---------- Open garage ----------
  pano('frente', 0.75, 3.85, 0, YP, 4.18, 'liso', 0x34322f);
  pano('frente', 0.9, 2.5, 0.5, 2.6, 4.16, 'liso', 0xb9bab6);
  pano('der', G, 4.2, 0, YP, 0.76, 'liso', 0x8d8e88);
  pano('izq', G, 4.2, 0, YP, 3.84, 'liso', 0x4a4744);
  techo(0.75, 3.85, G, 4.2, 0.02, 'concreto', 0x6d675e);
  caja(2.75, 3.6, 0, 2.3, 4.05, 4.18, 'liso', 0x1f1f20);
  caja(1.0, 1.7, 0, 1.0, 3.4, 4.18, 'liso', 0xc6c8c6);
  caja(1.9, 2.6, 0, 0.9, 3.3, 4.18, 'metal', 0x2a2a2b);
  // opening frame
  caja(0.75, 0.82, 0, 3.32, G - 0.04, G + 0.08, 'metal', BLANCO);
  caja(3.77, 3.85, 0, 3.32, G - 0.04, G + 0.08, 'metal', BLANCO);
  caja(0.75, 3.85, 3.3, YP, G - 0.04, G + 0.08, 'metal', 0x4b4943);

  // ---------- White metal doors with lattice lights ----------
  function hoja(a0, a1) {
    const w = a1 - a0, m = 0.09, z = G - 0.05;
    caja(a0 + 0.012, a1 - 0.012, 0.05, 3.32, z, G, 'metal', BLANCO);
    const l0 = a0 + m, l1 = a1 - m, b0 = 2.33, b1 = 3.22;
    pano('frente', l0, l1, b0, b1, z - 0.006, 'vidrio', NEGRO);
    const lw = l1 - l0, lh = b1 - b0, t = 0.02;
    const vx = (u, v0, v1) => caja(l0 + lw * u - t, l0 + lw * u + t, b0 + lh * v0, b0 + lh * v1, z - 0.025, z, 'metal', BLANCO);
    const hy = (v, u0, u1) => caja(l0 + lw * u0, l0 + lw * u1, b0 + lh * v - t, b0 + lh * v + t, z - 0.025, z, 'metal', BLANCO);
    vx(0.3, 0.25, 1); vx(0.7, 0, 0.75);
    hy(0.25, 0, 0.7); hy(0.75, 0.3, 1);
    hy(0.5, 0, 1); vx(0.5, 0, 0.25); vx(0.5, 0.75, 1);
    // embossed panels
    rejilla(a0 + 0.07, a1 - 0.07, 0.15, 2.22, 2, 4, (c0, c1, d0, d1) => {
      pano('frente', c0, c1, d0, d1, z - 0.004, 'metal', SOMBRA);
      caja(c0 + 0.03, c1 - 0.03, d0 + 0.03, d1 - 0.03, z - 0.018, z, 'metal', BLANCO);
    }, { margenX: 0.03, margenY: 0.04 });
  }
  hoja(4.05, 4.63); hoja(4.63, 5.22);
  for (let i = 0; i < 4; i++) hoja(5.48 + i * 0.87, 5.48 + (i + 1) * 0.87);
  caja(6.3, 6.34, 1.05, 1.3, G - 0.1, G - 0.04, 'metal', 0x6b5a48);
  caja(4.13, 4.17, 1.05, 1.25, G - 0.1, G - 0.04, 'metal', 0x6b5a48);
  // pillars between doors
  caja(3.85, 4.04, 0, YP, G - 0.1, G, 'concreto', CEM3);
  caja(5.23, 5.47, 0, YP, G - 0.1, G, 'concreto', CEM3);
  caja(8.98, W, 0, YP, G - 0.1, G, 'concreto', CEM3);

  // garage leaf folded open over the sidewalk
  const P = (s, y, o) => [0.75 - 0.67 * s + 0.83 * o, y, G - 1.0 * s - 0.56 * o];
  const q = (s0, s1, y0, y1, o, mat, col) => cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  q(0, 1, 0, 3.25, 0, 'metal', BLANCO);
  for (let i = 0; i < 2; i++) {
    const s0 = i * 0.5 + 0.06, s1 = i * 0.5 + 0.44, sm = (s0 + s1) / 2;
    q(s0, s1, 2.3, 3.15, 0.008, 'vidrio', 0x55606a);
    q(sm - 0.02, sm + 0.02, 2.3, 3.15, 0.016, 'metal', BLANCO);
    for (let k = 1; k < 4; k++) q(s0, s1, 2.3 + k * 0.21 - 0.02, 2.3 + k * 0.21 + 0.02, 0.016, 'metal', BLANCO);
    for (let k = 0; k < 4; k++) q(s0, s1, 0.15 + k * 0.52, 0.58 + k * 0.52, 0.008, 'metal', SOMBRA);
  }

  // ---------- Second floor windows ----------
  const y0 = 4.6, y1 = 6.5;
  const barra = (a0, a1, y, g, col) => caja(a0, a1, y - g / 2, y + g / 2, -0.055, 0, 'metal', col);
  const MARCO = 0xe4e3de;
  ventana('frente', 0.5, 2.1, y0, y1, 0, { vidrio: 0x774a4b, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
  ventana('frente', 2.18, 4.0, y0, y1, 0, { vidrio: 0x85827c, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
  barra(0.5, 2.1, y0 + 0.5, 0.06, MARCO);
  barra(2.18, 4.0, y0 + 0.5, 0.06, MARCO);
  for (let k = 1; k < 7; k++) barra(0.55, 1.3, y0 + 0.5 + k * 0.19, 0.015, 0xc9c2bd);

  ventana('frente', 5.1, 7.17, y0, y1 + 0.08, 0, { vidrio: 0xa3abad, marco: 0xf0f0ec, nx: 3, ny: 1, grosor: 0.07 });
  ventana('frente', 7.17, 8.8, y0, y1 + 0.08, 0, { vidrio: 0xb9b3a3, marco: 0xf0f0ec, nx: 2, ny: 1, grosor: 0.07 });
  barra(5.1, 8.8, y0 + 0.5, 0.06, 0xf0f0ec);
  for (let k = 1; k < 13; k++) {
    if (k !== 4) barra(5.15, 7.12, y0 + k * 0.15, 0.022, 0xdfe2e2);
  }
  caja(0.42, 4.08, y0 - 0.07, y0, -0.07, 0, 'concreto', CEM3);
  caja(5.02, 8.88, y0 - 0.07, y0, -0.07, 0, 'concreto', CEM3);

  // ---------- Banner ----------
  caja(5.9, 7.9, 6.8, 7.72, -0.05, 0, 'liso', 0xe8e2dc);
  aviso('frente', 6.35, 7.85, 7.3, 7.69, -0.06, 'Fabrimuebles', { fondo: 0xe8e2dc, tinta: 0x3b2a78 });
  pano('frente', 5.9, 7.9, 6.8, 6.95, -0.06, 'liso', 0xb8323a);
  pano('frente', 5.96, 6.32, 7.12, 7.55, -0.06, 'liso', 0x7b5145);
  pano('frente', 7.25, 7.84, 6.99, 7.27, -0.06, 'liso', 0xa8453f);
  pano('frente', 6.42, 7.15, 7.17, 7.21, -0.06, 'liso', 0x8a6a78);
  pano('frente', 6.42, 7.15, 7.06, 7.1, -0.06, 'liso', 0x8a6a78);

  // ---------- High corrugated canopy, rising to the street ----------
  const Z0 = 0.4, Z1 = 8.0, RX0 = 4.75, RX1 = 9.25;
  const ry = z => 10.25 - (z - Z0) * 0.17;
  const n = 36, dx = (RX1 - RX0) / n;
  for (let i = 0; i < n; i++) {
    const a = RX0 + i * dx, b = a + dx;
    const ha = i % 2 ? 0.05 : 0, hb = i % 2 ? 0 : 0.05;
    const claro = i >= 16 && i < 20;
    const col = claro ? 0xe3ebf0 : (i % 2 ? 0x6a655b : 0x504c45);
    cuad([a, ry(Z0) + ha, Z0], [b, ry(Z0) + hb, Z0], [b, ry(Z1) + hb, Z1], [a, ry(Z1) + ha, Z1], claro ? 'liso' : 'metal', col);
  }
  for (let k = 0; k < 5; k++) {
    const z = Z0 + 0.05 + k * 1.85;
    caja(RX0, RX1, ry(z) - 0.11, ry(z) + 0.01, z, z + 0.06, 'metal', 0x2f2e2c);
  }
  for (const x of [5.02, 9.12]) {
    cuad([x, ry(Z0) - 0.18, Z0], [x, ry(Z1) - 0.18, Z1], [x, ry(Z1), Z1], [x, ry(Z0), Z0], 'metal', 0x2f2e2c);
    for (const z of [1.2, 4.6, 7.8]) caja(x - 0.04, x + 0.04, YT, ry(z), z - 0.04, z + 0.04, 'metal', 0x3a3937);
  }
  // light bracing on the right side
  for (let k = 0; k < 3; k++) {
    const z = 1.2 + k * 0.6;
    cuad([9.12, 9.0, z], [9.12, 9.0, z + 0.05], [9.12, ry(z + 0.6), z + 0.65], [9.12, ry(z + 0.6), z + 0.6], 'metal', 0x8b8d8c);
  }
  caja(9.09, 9.15, 8.97, 9.03, 1.2, 4.6, 'metal', 0x8b8d8c);

  // white partition wall running into the terrace
  const wt = z => ry(z) - 0.42, wa = 1.25, wb = 7.8, x0 = 4.93, x1 = 5.07, MURO = 0xc9c7bd;
  cuad([x0, YT, wa], [x0, YT, wb], [x0, wt(wb), wb], [x0, wt(wa), wa], 'concreto', MURO);
  cuad([x1, YT, wa], [x1, YT, wb], [x1, wt(wb), wb], [x1, wt(wa), wa], 'concreto', MURO);
  cuad([x0, wt(wa), wa], [x1, wt(wa), wa], [x1, wt(wb), wb], [x0, wt(wb), wb], 'concreto', MURO);
  pano('frente', x0, x1, YT, wt(wa), wa, 'concreto', MURO);
  // wall closing the covered terrace
  caja(5.0, W - 0.1, YT, 8.75, 6.2, 6.35, 'concreto', 0xa3957c);
  caja(6.4, 7.3, YT, 8.7, 6.15, 6.2, 'metal', 0x5a5650);

  // ---------- Rear left shed with rusty roof ----------
  caja(0.5, 4.93, YT, 8.7, 5.4, 9.5, 'ladrillo', 0x8d5b45);
  ventana('frente', 1.2, 2.5, 7.7, 8.5, 5.4, { vidrio: 0x3a4246, marco: 0x55504a, nx: 2, ny: 1 });
  caja(3.2, 4.1, YT, 8.6, 5.35, 5.4, 'metal', 0x4c4640);
  cuad([0.3, 9.3, 4.0], [4.93, 9.3, 4.0], [4.93, 8.68, 9.7], [0.3, 8.68, 9.7], 'metal', 0x5d4236);
  caja(0.3, 4.93, 9.17, 9.3, 4.0, 4.07, 'metal', 0x3d2d27);
  for (const x of [0.5, 2.7, 4.8]) {
    caja(x, x + 0.07, YT, 9.28, 4.05, 4.12, 'metal', 0x3a3532);
    cuad([x, 9.18, 4.05], [x, 8.66, 9.5], [x, 8.74, 9.1], [x, 9.28, 4.1], 'metal', 0x3a3532);
  }
  cuad([0.5, 8.7, 5.4], [4.93, 8.7, 5.4], [4.93, 9.14, 5.4], [0.5, 9.14, 5.4], 'liso', 0x2c2623);

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 0.9, 2.7, 4.5, 6.1, D, { vidrio: 0x77827f, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 3.9, 5.1, 4.9, 6.1, D, { vidrio: 0x77827f, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 6.4, 8.3, 4.5, 6.1, D, { vidrio: 0x77827f, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 0.9, 2.7, 1.1, 2.5, D, { vidrio: 0x5f6968, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 6.4, 8.3, 1.1, 2.5, D, { vidrio: 0x5f6968, marco: MARCO, nx: 2, ny: 1 });
  caja(4.0, 4.95, 0, 2.2, D, D + 0.05, 'metal', SOMBRA);
  caja(0, W, 3.35, 3.55, D, D + 0.04, 'concreto', CEM2);
}
