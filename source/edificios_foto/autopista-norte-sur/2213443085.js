export const medidas = { ancho: 4.8, fondo: 9.3, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d7d1, GRIS = 0xa9aaa8, ROJO = 0xb8242b, ROJO2 = 0xc9343a, AMAR = 0xe8bd3a;
  const VID = 0x4a5458, MARCO = 0xc4c6c5, OSC = 0x2a2c2f, H = 6.2, D = 9.3;
  // oblique side walls
  const L = z => 0.42 - 0.4 * z / D;
  const R = z => 3.2 + 1.5 * z / D;
  // facade photo pixels -> metres
  const fx = px => 0.4 + (px - 103) / 189 * 2.8;
  const fy = py => (728 - py) / 253 * H;
  const P = (px, py, z) => [fx(px), fy(py), z];

  const der = (z0, z1, y0, y1, o, m, c) =>
    cuad([R(z0) + o, y0, z0], [R(z1) + o, y0, z1], [R(z1) + o, y1, z1], [R(z0) + o, y1, z0], m, c);
  const bloque = (z0, z1, y0, y1, o, m, c) => {
    der(z0, z1, y0, y1, o, m, c);
    cuad([R(z0), y1, z0], [R(z0) + o, y1, z0], [R(z1) + o, y1, z1], [R(z1), y1, z1], m, c);
    cuad([R(z0), y0, z0], [R(z0) + o, y0, z0], [R(z1) + o, y0, z1], [R(z1), y0, z1], m, c);
    cuad([R(z0), y0, z0], [R(z0) + o, y0, z0], [R(z0) + o, y1, z0], [R(z0), y1, z0], m, c);
    cuad([R(z1), y0, z1], [R(z1) + o, y0, z1], [R(z1) + o, y1, z1], [R(z1), y1, z1], m, c);
  };

  // ---------- Massing ----------
  caja(0.46, 3.12, 0, 2.2, 0.4, 9.26, 'liso', BLANCO);
  caja(0.42, 3.2, 2.2, 5.8, 0, 9.26, 'liso', BLANCO);
  caja(0.42, fx(163), 0, 2.2, 0, 0.42, 'liso', BLANCO);
  caja(fx(215), 3.2, 0, 2.2, 0, 0.42, 'liso', BLANCO);
  der(0, D, 0, H, 0, 'liso', BLANCO);
  cuad([L(0), 0, 0], [L(D), 0, D], [L(D), H, D], [L(0), H, 0], 'concreto', 0xc9c7c0);
  cuad([L(D), 0, D], [R(D), 0, D], [R(D), H, D], [L(D), H, D], 'concreto', 0xc4c2bb);
  pano('frente', 0.42, 3.2, 5.75, H, 0, 'liso', BLANCO);

  // ---------- Roof and parapet ----------
  const t = 0.16, yr = 5.84;
  cuad([L(0), yr, 0.01], [R(0), yr, 0.01], [R(D), yr, D - 0.01], [L(D), yr, D - 0.01], 'concreto', 0x9b9a95);
  cuad([L(0) + t, yr, t], [L(D) + t, yr, D - t], [L(D) + t, H, D - t], [L(0) + t, H, t], 'liso', BLANCO);
  cuad([R(0) - t, yr, t], [R(D) - t, yr, D - t], [R(D) - t, H, D - t], [R(0) - t, H, t], 'liso', BLANCO);
  pano('fondo', L(0) + t, R(0) - t, yr, H, t, 'liso', BLANCO);
  cuad([L(D) + t, yr, D - t], [R(D) - t, yr, D - t], [R(D) - t, H, D - t], [L(D) + t, H, D - t], 'liso', BLANCO);
  const CAP = 0xe4e3de;
  cuad([L(0), H, 0], [L(0) + t, H, t], [L(D) + t, H, D - t], [L(D), H, D], 'liso', CAP);
  cuad([R(0), H, 0], [R(0) - t, H, t], [R(D) - t, H, D - t], [R(D), H, D], 'liso', CAP);
  cuad([L(0), H, 0], [R(0), H, 0], [R(0) - t, H, t], [L(0) + t, H, t], 'liso', CAP);
  cuad([L(D), H, D], [R(D), H, D], [R(D) - t, H, D - t], [L(D) + t, H, D - t], 'liso', CAP);
  // front and side coping
  caja(0.42, 3.2, 6.08, H, -0.1, 0, 'liso', CAP);
  bloque(0, D, 6.08, H, 0.07, 'liso', CAP);
  // small floodlights on the coping
  caja(2.5, 2.54, H, 6.27, -0.06, -0.02, 'metal', OSC);
  caja(2.42, 2.62, 6.25, 6.35, -0.1, 0.02, 'metal', OSC);

  // ---------- Front: striped fascia with logo ----------
  const b0 = 5.0, b1 = 5.9;
  caja(0.44, 3.19, b0, b1, -0.08, 0, 'liso', ROJO);
  for (let i = 0; i < 8; i++) {
    const a = 0.46 + i * 0.335;
    if (a + 0.36 > 3.19) break;
    cuad([a, b0 + 0.02, -0.09], [a + 0.15, b0 + 0.02, -0.09], [a + 0.36, b1 - 0.02, -0.09], [a + 0.21, b1 - 0.02, -0.09], 'liso', AMAR);
  }
  // "24 horas" round badge
  const disco = (cx, cy, r, z, c) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', c);
    }
  };
  disco(fx(141), 5.46, 0.23, -0.1, 0xf2eee6);
  disco(fx(141), 5.46, 0.2, -0.108, ROJO);
  aviso('frente', fx(133), fx(149), 5.42, 5.6, -0.115, '24', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', fx(133), fx(149), 5.32, 5.41, -0.115, 'horas', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', fx(166), fx(281), 5.32, 5.82, -0.1, 'la rebaja plus', { fondo: ROJO, tinta: 0xffe9a0 });
  aviso('frente', fx(180), fx(236), 5.12, 5.28, -0.1, 'DROGUERÍA', { fondo: AMAR, tinta: 0x8e1a20 });

  // ---------- Front: large advertising panel ----------
  caja(fx(115), fx(287), fy(628), fy(535), -0.05, 0, 'liso', ROJO2);
  cuad(P(115.5, 578, -0.055), P(124, 578, -0.055), P(163, 627.5, -0.055), P(115.5, 627.5, -0.055), 'liso', AMAR);
  // man with jacket
  cuad(P(126, 627.5, -0.06), P(187, 627.5, -0.06), P(176, 592, -0.06), P(138, 591, -0.06), 'liso', 0x3b3f42);
  cuad(P(145, 627.5, -0.065), P(168, 627.5, -0.065), P(163, 589, -0.065), P(145, 589, -0.065), 'liso', 0xe9e5dc);
  cuad(P(148, 592, -0.069), P(158, 592, -0.069), P(158, 580, -0.069), P(148, 580, -0.069), 'liso', 0xa87455);
  cuad(P(144, 583, -0.072), P(159, 583, -0.072), P(160, 564, -0.072), P(143, 564, -0.072), 'liso', 0xb98462);
  cuad(P(142, 568, -0.076), P(160, 566, -0.076), P(156, 558, -0.076), P(145, 558, -0.076), 'liso', 0x241d1a);
  cuad(P(146, 584, -0.076), P(158, 584, -0.076), P(159, 577, -0.076), P(145, 577, -0.076), 'liso', 0x33251f);
  cuad(P(172, 610, -0.07), P(187, 604, -0.07), P(181, 594, -0.07), P(160, 582, -0.07), 'liso', 0x3b3f42);
  // panel lettering
  const tx = (a, b, y0, y1, s, ink) => aviso('frente', fx(a), fx(b), fy(y1), fy(y0), -0.06, s, { fondo: ROJO2, tinta: ink });
  tx(180, 236, 540, 552, 'Un servicio', 0xffffff);
  tx(180, 236, 552, 564, 'a domicilio', 0xffd84a);
  tx(180, 240, 564, 576, 'de confianza', 0xffffff);
  tx(198, 264, 583, 594, 'Llámanos', 0xffffff);
  tx(192, 272, 594, 609, '317 300 4444', 0xffe36a);
  tx(184, 282, 614, 622, 'Nuestro domicilio es de los más económicos', 0xffffff);
  pano('frente', fx(192), fx(270), fy(610.5), fy(609.3), -0.062, 'liso', AMAR);
  pano('frente', fx(115), fx(287), fy(581.6), fy(580.6), -0.08, 'liso', 0x7d1a20);
  // panel edge trims
  caja(fx(113), fx(115), fy(628), fy(533), -0.06, 0, 'metal', MARCO);
  caja(fx(287), fx(289), fy(628), fy(533), -0.06, 0, 'metal', MARCO);
  caja(fx(113), fx(289), fy(535), fy(533), -0.06, 0, 'metal', MARCO);

  // ---------- Front: red awning ----------
  const ax0 = fx(107), ax1 = 3.2;
  inclinado(ax0, ax1, 2.24, -0.5, 2.46, 0, 'liso', 0xc8474b);
  caja(ax0, ax1, 2.13, 2.24, -0.5, -0.47, 'liso', 0xb5333a);
  cuad([ax0, 2.13, -0.5], [ax0, 2.2, 0], [ax0, 2.46, 0], [ax0, 2.24, -0.5], 'liso', 0xb5333a);
  cuad([ax1, 2.13, -0.5], [ax1, 2.2, 0], [ax1, 2.46, 0], [ax1, 2.24, -0.5], 'liso', 0xb5333a);

  // ---------- Front: ground floor ----------
  // left shop window with posters
  ventana('frente', fx(113), fx(161), 0.18, 2.1, 0, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 1, ny: 2 });
  pano('frente', fx(117), fx(157), 1.2, 2.02, -0.035, 'liso', ROJO2);
  aviso('frente', fx(133), fx(156), 1.68, 1.96, -0.045, '30%', { fondo: ROJO2, tinta: 0xffffff });
  pano('frente', fx(119), fx(131), 1.3, 1.65, -0.045, 'liso', 0x3f9fa8);
  pano('frente', fx(134), fx(153), 1.3, 1.58, -0.045, 'liso', AMAR);
  pano('frente', fx(117), fx(157), 0.26, 1.08, -0.035, 'liso', ROJO2);
  pano('frente', fx(119), fx(137), 0.62, 1.0, -0.045, 'liso', 0xe9e2d2);
  aviso('frente', fx(127), fx(154), 0.32, 0.56, -0.045, 'OFERTAS', { fondo: 0xe9e2d2, tinta: 0xb8242b });
  // recessed entrance
  ventana('frente', fx(164), fx(214), 0.04, 2.14, 0.4, { vidrio: 0x30383b, marco: 0x8d9193, grosor: 0.05, nx: 2, ny: 1 });
  caja(fx(163), fx(215), 0, 0.04, 0.02, 0.42, 'concreto', 0x8c8a85);
  caja(fx(192), fx(193.5), 0.85, 1.25, 0.3, 0.4, 'metal', 0xd0d2d2);
  caja(fx(162), fx(165), 0, 2.2, -0.03, 0.05, 'metal', MARCO);
  caja(fx(213), fx(216), 0, 2.2, -0.03, 0.05, 'metal', MARCO);
  // right shop window
  ventana('frente', fx(219), fx(270), 0.24, 2.1, 0, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 2 });
  pano('frente', fx(222), fx(243), 1.45, 2.02, -0.035, 'liso', 0x8f2529);
  pano('frente', fx(222), fx(243), 0.32, 1.08, -0.035, 'liso', 0x4c9a72);
  pano('frente', fx(224), fx(241), 0.6, 1.0, -0.045, 'liso', 0xe7dfc4);
  pano('frente', fx(224), fx(241), 0.38, 0.54, -0.045, 'liso', AMAR);
  pano('frente', fx(248), fx(266), 0.5, 1.05, -0.035, 'liso', 0xe3ded2);
  pano('frente', fx(250), fx(264), 0.58, 0.8, -0.045, 'liso', 0x3b7fb0);
  // corner pier and plinths
  caja(fx(272), 3.2, 0, 2.13, -0.05, 0, 'liso', 0xe0deda);
  caja(0.42, fx(162), 0, 0.12, -0.04, 0, 'concreto', 0x8c8a85);
  caja(fx(216), 3.2, 0, 0.12, -0.06, 0, 'concreto', 0x8c8a85);

  // ---------- Right side: striped fascia ----------
  bloque(0, D, b0, b1, 0.02, 'liso', ROJO);
  for (let i = 0; i < 17; i++) {
    const a = 0.05 + i * 0.54;
    if (a + 0.6 > D) break;
    const q = (z, y) => [R(z) + 0.03, y, z];
    cuad(q(a, b0 + 0.02), q(a + 0.27, b0 + 0.02), q(a + 0.6, b1 - 0.02), q(a + 0.33, b1 - 0.02), 'liso', AMAR);
  }
  const letrero = (z0, z1, y0, y1, s, f, c) => aviso('der', z0, z1, y0, y1, R(z1) + 0.04, s, { fondo: f, tinta: c });
  letrero(2.5, 3.1, 5.15, 5.75, '24', ROJO, 0xffffff);
  letrero(3.95, 4.5, 5.15, 5.75, 'la', ROJO, 0xffe9a0);
  letrero(4.5, 5.45, 5.15, 5.75, 'rebaja', ROJO, 0xffe9a0);
  letrero(5.45, 6.25, 5.15, 5.75, 'plus', ROJO, 0xffe9a0);

  // Right side: yellow and white sign band
  bloque(0.06, 3.0, 3.5, 4.75, 0.04, 'liso', 0xe6cf3f);
  bloque(3.0, D - 0.05, 3.5, 4.75, 0.04, 'liso', 0xdfe1e2);
  cuad([R(2.6) + 0.05, 3.5, 2.6], [R(3.2) + 0.05, 3.5, 3.2], [R(3.7) + 0.05, 4.75, 3.7], [R(2.6) + 0.05, 4.75, 2.6], 'liso', 0xe6cf3f);
  der(0.5, 2.3, 4.18, 4.3, 0.05, 'liso', 0x77736a);
  der(0.5, 1.9, 3.95, 4.05, 0.05, 'liso', 0x77736a);
  for (let i = 0; i < 4; i++) {
    const z = 4.1 + i * 1.28;
    der(z + 0.25, z + 0.6, 4.2, 4.52, 0.05, 'liso', i % 2 ? 0xd8a83c : 0x6f9fb8);
    der(z, z + 0.88, 3.98, 4.1, 0.05, 'liso', 0x8a8f94);
    der(z + 0.12, z + 0.74, 3.8, 3.88, 0.05, 'liso', 0xb0b4b7);
  }

  // Right side: upper glazing and ground-floor shopfront
  const n = 6, z0 = 0.35, paso = (D - 0.25 - z0) / n;
  for (let i = 0; i < n; i++) {
    const a = z0 + i * paso + 0.09, b = z0 + (i + 1) * paso - 0.09, m = (a + b) / 2;
    // upper strip
    der(a, b, 2.42, 3.4, 0.015, 'vidrio', 0x59646a);
    bloque(m - 0.025, m + 0.025, 2.42, 3.4, 0.045, 'metal', MARCO);
    bloque(a, b, 2.42, 2.48, 0.05, 'metal', MARCO);
    bloque(a, b, 3.34, 3.4, 0.05, 'metal', MARCO);
    // ground floor
    const puerta = i === 1 || i === 4;
    const base = puerta ? 0.04 : 0.3;
    der(a, b, base, 2.15, 0.015, 'vidrio', puerta ? 0x2c3336 : VID);
    bloque(m - 0.025, m + 0.025, base, 2.15, 0.05, 'metal', MARCO);
    bloque(a, a + 0.05, base, 2.15, 0.05, 'metal', MARCO);
    bloque(b - 0.05, b, base, 2.15, 0.05, 'metal', MARCO);
    bloque(a, b, 2.09, 2.15, 0.05, 'metal', MARCO);
    if (!puerta) {
      bloque(a, b, base, base + 0.06, 0.05, 'metal', MARCO);
      bloque(a, b, 1.5, 1.55, 0.045, 'metal', MARCO);
    } else {
      bloque(m - 0.09, m - 0.06, 0.85, 1.25, 0.07, 'metal', 0xd0d2d2);
      bloque(m + 0.06, m + 0.09, 0.85, 1.25, 0.07, 'metal', 0xd0d2d2);
    }
    if (i === 2 || i === 3) {
      der(a + 0.08, m - 0.05, 0.42, 1.46, 0.03, 'liso', i === 2 ? AMAR : ROJO2);
      der(m + 0.05, b - 0.08, 0.42, 1.46, 0.03, 'liso', i === 2 ? ROJO2 : 0xd9772e);
      der(a + 0.16, m - 0.13, 0.75, 1.15, 0.038, 'liso', i === 2 ? ROJO2 : 0xf0e3b0);
      der(m + 0.13, b - 0.16, 0.6, 0.95, 0.038, 'liso', 0xf0e3b0);
      der(a + 0.08, b - 0.08, 1.62, 2.02, 0.03, 'liso', ROJO2);
    }
  }
  // columns between bays
  for (let i = 0; i <= n; i++) {
    const c = z0 + i * paso;
    bloque(c - 0.08, c + 0.08, 0, 3.5, 0.07, 'liso', 0xe0deda);
  }
  // floor-line beam and plinth
  bloque(0, D, 2.17, 2.4, 0.06, 'liso', GRIS);
  bloque(0, z0 + paso, 0, 0.14, 0.05, 'concreto', 0x8c8a85);
  bloque(z0 + 2 * paso, z0 + 4 * paso, 0, 0.14, 0.05, 'concreto', 0x8c8a85);
  bloque(z0 + 5 * paso, D, 0, 0.14, 0.05, 'concreto', 0x8c8a85);
}
