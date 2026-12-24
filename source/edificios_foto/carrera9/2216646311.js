export const medidas = { ancho: 7.9, fondo: 17.9, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.9, D = 17.9;
  const GRIS = 0xa3a39f, CLARO = 0xc3c2bc, PARED = 0x9b9890;
  const OSC = 0x2c2624, NEGRO = 0x2f3032, PUERTA = 0x33291f + 0x000004;
  const CORTINA = 0x857861, VID = 0x3b4145, AZUL = 0x4a869d, BLANCO = 0xf0f2f0;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.75, 0.25, D, 'concreto', PARED);
  caja(0, W, 2.75, 5.4, 0.3, D, 'concreto', PARED);
  caja(0, W, 5.4, 8.1, 0.3, D, 'concreto', PARED);

  // ---------- Ground floor ----------
  caja(0, 0.32, 0, 2.75, 0, 0.25, 'concreto', GRIS);
  caja(0.32, 1.6, 0, 0.78, 0.05, 0.25, 'concreto', GRIS);
  caja(1.6, 1.72, 0, 2.75, 0, 0.25, 'concreto', GRIS);
  caja(4.2, 4.6, 0, 2.75, 0, 0.25, 'concreto', CLARO);
  caja(7.55, W, 0, 2.75, 0, 0.25, 'concreto', GRIS);
  caja(0.32, 1.6, 2.6, 2.75, 0.05, 0.25, 'liso', OSC);
  caja(1.72, 4.2, 2.6, 2.75, 0.05, 0.25, 'liso', OSC);
  caja(4.6, 7.55, 2.6, 2.75, 0.05, 0.25, 'liso', OSC);
  // low thresholds
  caja(1.72, 4.2, 0, 0.08, -0.25, 0.25, 'concreto', 0x8c8a84);
  caja(4.6, 7.55, 0, 0.08, -0.25, 0.25, 'concreto', 0x8c8a84);

  // display window with yellow poster and bars
  ventana('frente', 0.32, 1.6, 0.78, 2.6, 0.25, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  aviso('frente', 0.5, 1.45, 1.75, 2.2, 0.215, 'RUSTIPLAST', {fondo: 0x2c4a63, tinta: 0xe6d75a});
  pano('frente', 0.5, 1.45, 0.95, 1.75, 0.215, 'liso', 0xb9ad45);
  for (let i = 1; i < 8; i++) {
    const x = 0.32 + i * 0.16;
    caja(x - 0.01, x + 0.01, 0.78, 2.6, 0.12, 0.14, 'metal', OSC);
  }
  caja(0.32, 1.6, 1.68, 1.71, 0.12, 0.14, 'metal', OSC);

  // folding metal garage doors
  const porton = (a, b, hojas) => {
    caja(a, b, 0.08, 0.62, 0.17, 0.25, 'metal', PUERTA);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      const x0 = a + i * w, x1 = x0 + w;
      ventana('frente', x0 + 0.02, x1 - 0.02, 0.62, 2.6, 0.25,
        {vidrio: 0x55565a, marco: PUERTA, grosor: 0.08, saliente: 0.08, nx: 1, ny: 3});
      caja(x0 + 0.1, x1 - 0.1, 0.18, 0.52, 0.15, 0.17, 'metal', 0x3d322b);
      for (let k = 1; k < 5; k++) {
        const x = x0 + 0.08 + (w - 0.16) * k / 5;
        caja(x - 0.01, x + 0.01, 0.62, 2.6, 0.17, 0.19, 'metal', PUERTA);
      }
    }
    for (let i = 0; i <= hojas; i++) {
      const x = Math.min(b - 0.03, Math.max(a + 0.03, a + i * w));
      caja(x - 0.03, x + 0.03, 0.08, 2.6, 0.14, 0.25, 'metal', PUERTA);
    }
    const m = (a + b) / 2;
    caja(m + 0.05, m + 0.1, 1.05, 1.25, 0.1, 0.16, 'metal', 0x8c8778);
  };
  porton(1.72, 4.2, 4);
  porton(4.6, 7.55, 4);
  // house number and meter box on the central pillar
  aviso('frente', 4.28, 4.52, 2.4, 2.53, -0.012, '38-24'.slice(0, 2), {fondo: 0x5a5040, tinta: 0xe8e0c8});
  caja(4.33, 4.47, 1.85, 2.05, -0.03, 0, 'liso', 0xd6d4cc);

  // ---------- Second floor: overhang, two bays, recessed balcony ----------
  const F = -0.6, R = 0.3;
  caja(0, W, 2.75, 3.05, F, R, 'concreto', CLARO);
  caja(0, 2.0, 3.05, 3.6, F, R, 'concreto', CLARO);
  caja(4.55, 7.6, 3.05, 3.6, F, R, 'concreto', CLARO);
  caja(0, 2.0, 3.6, 5.4, F, R, 'liso', OSC);
  caja(4.55, 7.6, 3.6, 5.4, F, R, 'liso', OSC);

  // splayed returns of both bays
  const chaflan = (xa, xb) => {
    // from (xa, F) at the front to (xb, R) at the back
    const q = (t0, t1, y0, y1, off, mat, col) => {
      const s = xb > xa ? 1 : -1;
      const X = t => xa + (xb - xa) * t + s * off;
      const Z = t => F + (R - F) * t;
      cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], mat, col);
    };
    q(0, 1, 3.05, 3.6, 0, 'concreto', CLARO);
    q(0, 1, 3.6, 5.4, 0, 'vidrio', CORTINA);
    q(0, 1, 3.6, 3.68, 0.015, 'metal', OSC);
    q(0, 1, 5.3, 5.4, 0.015, 'metal', OSC);
    q(0, 1, 4.85, 4.9, 0.015, 'metal', OSC);
    q(0, 0.08, 3.6, 5.4, 0.015, 'metal', OSC);
    q(0.92, 1, 3.6, 5.4, 0.015, 'metal', OSC);
  };
  chaflan(2.0, 2.7);
  chaflan(4.55, 4.15);

  // left bay windows
  ventana('frente', 0.05, 1.55, 3.62, 5.38, F, {vidrio: CORTINA, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 1.55, 1.98, 3.62, 4.9, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  ventana('frente', 1.55, 1.98, 4.9, 5.38, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  // right bay windows
  ventana('frente', 4.57, 5.05, 3.62, 4.9, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  ventana('frente', 4.57, 5.05, 4.9, 5.38, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  ventana('frente', 5.05, 6.95, 3.62, 5.38, F, {vidrio: 0x94866c, marco: OSC});
  ventana('frente', 6.95, 7.58, 3.62, 4.9, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  ventana('frente', 6.95, 7.58, 4.9, 5.38, F, {vidrio: CORTINA, marco: OSC, grosor: 0.05});
  // window sills
  caja(0, 2.0, 3.56, 3.62, F - 0.05, F, 'metal', OSC);
  caja(4.55, 7.6, 3.56, 3.62, F - 0.05, F, 'metal', OSC);

  // recessed balcony door with grille
  ventana('frente', 2.75, 4.1, 3.05, 5.38, R, {vidrio: 0x4a3c36, marco: OSC, nx: 2, ny: 3});
  for (let i = 1; i < 10; i++) {
    const x = 2.75 + i * 0.135;
    caja(x - 0.01, x + 0.01, 3.05, 5.38, R - 0.08, R - 0.05, 'metal', 0x3b2c27);
  }
  baranda('frente', 2.0, 4.55, 3.05, F + 0.06, {alto: 0.95, color: 0x25211f, cada: 0.13});
  caja(2.0, 4.55, 3.48, 3.51, F + 0.04, F + 0.07, 'metal', 0x25211f);

  // ---------- Beam and third floor (glazed gallery) ----------
  caja(0, W, 5.4, 5.8, F, R, 'concreto', CLARO);
  caja(0, W, 5.8, 8.2, F + 0.05, R, 'liso', OSC);

  // dark strip and downpipe at the right edge
  caja(7.6, W, 3.05, 5.4, F - 0.02, R, 'liso', NEGRO);
  caja(7.6, W, 5.4, 5.75, F - 0.02, F, 'liso', NEGRO);
  caja(7.7, 7.78, 7.0, 8.2, F - 0.03, F + 0.05, 'metal', 0x4a4644);

  // gallery glazing
  const G = F + 0.05;
  ventana('frente', 0.1, 2.55, 7.0, 8.18, G, {vidrio: 0x4b5358, marco: OSC, nx: 2});
  ventana('frente', 2.55, 3.1, 7.0, 8.18, G, {vidrio: 0x363a3d, marco: OSC, grosor: 0.09});
  ventana('frente', 3.1, 6.85, 7.0, 8.18, G, {vidrio: 0x566067, marco: OSC});
  ventana('frente', 6.85, 7.6, 7.0, 8.18, G, {vidrio: 0x4b5358, marco: OSC});
  // sash standing open
  caja(6.98, 7.0, 7.15, 8.1, -0.98, G, 'vidrio', 0x7d8a90);
  caja(6.97, 7.01, 7.1, 7.15, -1.0, G, 'metal', OSC);
  caja(6.97, 7.01, 8.1, 8.15, -1.0, G, 'metal', OSC);
  caja(6.97, 7.01, 7.1, 8.15, -1.02, -0.98, 'metal', OSC);

  // ---------- Large blue sign ----------
  const S = -0.72, T = S - 0.012;
  caja(0.03, 7.87, 5.74, 7.06, S, F + 0.05, 'liso', AZUL);
  aviso('frente', 0.12, 3.0, 6.2, 7.0, T, 'Rustiplast', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.12, 3.0, 5.88, 6.16, T, '672 1332 - 310 5544138', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 3.1, 7.75, 6.56, 7.0, T, 'PINTURAS Y REVESTIMIENTOS', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 3.1, 7.75, 6.31, 6.54, T, 'Graniplast - Granimarmol - Carraplast - Estuco - Pasta Arena', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 3.9, 7.75, 6.07, 6.29, T, 'Vinilos - Corev - Esmaltes y Complementos', {fondo: AZUL, tinta: BLANCO});
  cuad([3.3, 5.78, T], [7.83, 5.78, T], [7.83, 6.03, T], [3.55, 6.03, T], 'liso', 0xb9d0d6);
  cuad([4.6, 5.78, T - 0.008], [5.0, 5.78, T - 0.008], [5.0, 6.0, T - 0.008], [4.7, 6.0, T - 0.008], 'liso', 0x5fa3c4);

  // ---------- Roof ----------
  const Z0 = -0.75, yT = z => 8.42 - 0.27 * (z - Z0) / (D - Z0);
  caja(0, W, 8.18, 8.4, Z0, R, 'metal', NEGRO);
  caja(0, W, 8.36, 8.46, Z0 - 0.08, Z0 + 0.04, 'metal', 0x3d3c3c);
  inclinado(0, W, yT(Z0), Z0, yT(D), D, 'metal', 0x77797a);
  for (const x of [0, W]) {
    cuad([x, 8.05, R], [x, 8.05, D], [x, yT(D), D], [x, yT(R), R], 'concreto', PARED);
  }
  pano('fondo', 0, W, 8.05, yT(D), D, 'concreto', PARED);
  // corrugation ribs
  for (let i = 1; i < 16; i++) {
    const x = i * W / 16;
    inclinado(x - 0.03, x + 0.03, yT(Z0) + 0.02, Z0, yT(D) + 0.02, D, 'metal', 0x65686a);
  }
  // translucent sheets
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 3; i++) {
      const x = 1.05 + i * 2.45, z = 0.6 + j * 4.3 + (i % 2) * 0.7;
      inclinado(x, x + 0.9, yT(z) + 0.035, z, yT(z + 1.9) + 0.035, z + 1.9, 'liso', 0xc9cdc6);
    }
  }

  // ---------- Back facade ----------
  ventana('fondo', 0.8, 3.0, 1.0, 2.3, D, {vidrio: VID, marco: OSC, nx: 3, saliente: 0});
  pano('fondo', 4.6, 5.6, 0, 2.2, D, 'metal', PUERTA);
  for (const y of [3.65, 6.2]) {
    ventana('fondo', 0.8, 3.2, y, y + 1.4, D, {vidrio: VID, marco: OSC, nx: 3, saliente: 0});
    ventana('fondo', 4.6, 7.0, y, y + 1.4, D, {vidrio: VID, marco: OSC, nx: 3, saliente: 0});
  }
}
