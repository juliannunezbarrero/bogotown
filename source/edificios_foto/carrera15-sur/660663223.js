export const medidas = { ancho: 12.1, fondo: 26.0, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e3e4, VERDE = 0x3f6b3c, VERDE_OSC = 0x2f5532, BEIGE = 0xb7a283;
  const SETO = 0x21402a, MARCO = 0xe9eaea, VIDRIO = 0x59636a, GRIS = 0xa9aaa8, OSCURO = 0x24282a;
  const X0 = 0.1, X1 = 12.0, W = 0.8, TOP = 11.05;
  const F = [2.85, 5.6, 8.35];

  // ---------- Main volumes ----------
  caja(X0, X1, 0, TOP, W, 11.6, 'liso', BLANCO);
  caja(4.05, 7.95, 0, TOP, 11.6, 17.2, 'liso', 0xd2d2cf);
  caja(X0, X1, 0, TOP, 17.2, 25.8, 'liso', 0xd2d2cf);

  // ---------- Projecting parts of the facade (z = 0) ----------
  caja(X0, 0.25, 2.85, TOP, 0, W, 'liso', BLANCO);
  caja(1.35, 4.15, 2.85, TOP, 0, W, 'liso', 0xe9eaec);
  caja(5.85, 6.15, 2.85, TOP, 0, W, 'liso', BLANCO);
  caja(11.75, X1, 2.85, TOP, 0, W, 'liso', BLANCO);

  // Green slab bands
  caja(X0, X1, 2.45, 2.85, -0.25, W, 'liso', VERDE);
  caja(X0, X1, F[1] - 0.25, F[1], -0.06, W, 'liso', VERDE);
  caja(X0, X1, F[2] - 0.25, F[2], -0.06, W, 'liso', VERDE);

  // Diagonal security lattice, clipped to its rectangle
  function celosia(a0, a1, y0, y1, p){
    const w = a1 - a0, h = y1 - y0, t = 0.013, paso = 0.27;
    for (let c = paso; c < w + h - 0.03; c += paso) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.05) continue;
      const ya = y0 + c - u0, yb = y0 + c - u1;
      cuad([a0 + u0, ya - t, p], [a0 + u1, yb - t, p], [a0 + u1, yb + t, p], [a0 + u0, ya + t, p], 'liso', MARCO);
      cuad([a1 - u0, ya - t, p], [a1 - u1, yb - t, p], [a1 - u1, yb + t, p], [a1 - u0, ya + t, p], 'liso', MARCO);
    }
  }

  // ---------- Three upper storeys ----------
  for (let i = 0; i < 3; i++) {
    const f = F[i], yT = f + 2.42;
    const reja = i < 2;

    // Narrow recessed windows with beige planters
    const huecos = [[0.3, 1.3, X0, 1.45], [4.5, 5.75, 4.0, 5.9]];
    for (const [a0, a1, b0, b1] of huecos) {
      ventana('frente', a0, a1, f + 0.78, yT, W, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
      if (reja) celosia(a0 + 0.06, a1 - 0.06, f + 0.84, yT - 0.06, W - 0.07);
      caja(b0, b1, f + 0.4, f + 0.74, -0.38, 0, 'concreto', BEIGE);
      caja(Math.max(b0, a0 < 1 ? 0.25 : 4.15), a0 < 1 ? 1.35 : 5.85, f + 0.4, f + 0.74, 0, W, 'concreto', BEIGE);
      pano('frente', b0 + 0.08, b1 - 0.08, f + 0.66, f + 0.7, -0.385, 'liso', 0x8d7b62);
    }

    // Right bay: window, balcony doors, window
    ventana('frente', 6.2, 7.3, f + 0.76, yT, W, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 7.42, 10.38, f + 0.03, yT, W, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1});
    caja(8.02, 8.07, f + 0.03, yT, W - 0.06, W, 'metal', MARCO);
    caja(8.82, 8.9, f + 0.03, yT, W - 0.07, W, 'metal', MARCO);
    ventana('frente', 10.5, 11.7, f + 0.76, yT, W, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1});
    caja(11.32, 11.38, f + 0.76, yT, W - 0.06, W, 'metal', MARCO);
    if (reja) {
      celosia(6.26, 7.24, f + 0.82, yT - 0.06, W - 0.07);
      celosia(7.48, 10.32, f + 0.08, yT - 0.06, W - 0.075);
      celosia(10.56, 11.64, f + 0.82, yT - 0.06, W - 0.07);
    }

    // Artificial hedge panels
    caja(6.15, 7.25, f, f + 0.7, 0.02, W, 'concreto', SETO);
    caja(10.45, 11.75, f, f + 0.7, 0.02, W, 'concreto', SETO);

    // Projecting balcony
    caja(7.0, 10.55, f - 0.14, f + 0.03, -0.8, 0.02, 'liso', VERDE);
    for (const bx of [7.3, 8.7, 10.1]) {
      caja(bx, bx + 0.16, f - 0.32, f - 0.14, -0.62, 0, 'liso', VERDE_OSC);
    }
    caja(6.95, 7.17, f + 0.03, f + 0.92, -0.82, 0.02, 'concreto', BEIGE);
    caja(10.38, 10.6, f + 0.03, f + 0.92, -0.82, 0.02, 'concreto', BEIGE);
    baranda('frente', 7.17, 10.38, f + 0.03, -0.74, {alto: 0.88, color: MARCO, cada: 0.15});
  }
  aviso('frente', 8.95, 10.25, F[2] + 1.45, F[2] + 2.15, W - 0.08, 'SE VENDE', {fondo: 0xd9d6d2, tinta: 0xb8322c});

  // ---------- Ground floor ----------
  caja(X0, 0.5, 0, 2.45, 0, W, 'liso', VERDE_OSC);
  caja(4.1, 4.65, 0, 2.45, 0, W, 'liso', VERDE);
  caja(5.5, 6.1, 0, 2.45, 0, W, 'liso', VERDE);
  caja(11.7, X1, 0, 2.45, 0, W, 'liso', VERDE);

  function garaje(a0, a1, corte){
    pano('frente', a0, a1, 0, 2.45, W - 0.02, 'liso', OSCURO);
    caja(a0, a1, 0, 0.82, 0.38, 0.46, 'metal', 0xdedfdd);
    caja(a0, a1, 2.37, 2.45, 0.37, 0.47, 'metal', MARCO);
    caja(a0, a1, 1.6, 1.64, 0.38, 0.45, 'metal', MARCO);
    for (const x of [a0, corte - 0.05, a1 - 0.08]) {
      caja(x, x + 0.08, 0, 2.45, 0.35, 0.47, 'metal', MARCO);
    }
    const n = Math.round((a1 - a0) / 0.14);
    for (let k = 1; k < n; k++) {
      const x = a0 + (a1 - a0) * k / n;
      caja(x - 0.011, x + 0.011, 0.82, 2.37, 0.4, 0.425, 'metal', MARCO);
    }
  }
  garaje(0.5, 4.1, 2.3);
  garaje(6.1, 11.7, 9.0);

  for (const c of [1.35, 2.95, 7.6, 10.4]) {
    aviso('frente', c - 0.3, c + 0.3, 0.6, 0.76, 0.37, 'GARAJE', {fondo: 0xe6e6e3, tinta: 0x2d4a35});
    aviso('frente', c - 0.13, c + 0.13, 0.33, 0.59, 0.37, 'P', {fondo: 0xe6e6e3, tinta: 0xc2352f});
    aviso('frente', c - 0.33, c + 0.33, 0.17, 0.32, 0.37, 'PROHIBIDO PARQUEAR', {fondo: 0xe6e6e3, tinta: 0x333333});
  }

  // White entrance door
  caja(4.65, 5.5, 0, 2.45, 0.42, W, 'metal', 0xe0e1df);
  for (let k = 1; k < 6; k++) {
    const x = 4.65 + 0.85 * k / 6;
    pano('frente', x - 0.01, x + 0.01, 0.08, 2.35, 0.412, 'liso', 0x9b9e9d);
  }
  caja(5.35, 5.4, 1.0, 1.18, 0.37, 0.42, 'metal', 0x55585a);

  // Plates on the green column and street number
  for (let k = 0; k < 3; k++) {
    caja(4.24, 4.52, 1.42 + k * 0.25, 1.62 + k * 0.25, -0.02, 0, 'liso', 0xe4e4e0);
    pano('frente', 4.28, 4.48, 1.49 + k * 0.25, 1.55 + k * 0.25, -0.026, 'liso', 0x33383a);
  }
  aviso('frente', 4.55, 5.35, 2.56, 2.74, -0.262, '19-28', {fondo: VERDE, tinta: 0xf0f0ec});

  // ---------- Eave and roof ----------
  caja(X0, X1, TOP, 11.42, -0.6, W, 'liso', 0xdadbdb);
  cuad([X0, TOP, -0.6], [X1, TOP, -0.6], [X1, TOP - 0.14, 0], [X0, TOP - 0.14, 0], 'liso', 0xcfd0d0);
  caja(X0, X1, 11.42, 11.5, -0.66, W, 'liso', 0x5b7d5c);

  // Front block roof: low double slope between parapets
  caja(X0, 0.28, TOP, 11.5, W, 11.6, 'concreto', GRIS);
  caja(11.82, X1, TOP, 11.5, W, 11.6, 'concreto', GRIS);
  caja(0.28, 11.82, TOP, 11.25, 11.42, 11.6, 'concreto', GRIS);
  inclinado(0.28, 11.82, 11.08, W, 11.46, 6.1, 'concreto', 0x8f8c86);
  inclinado(0.28, 11.82, 11.08, 11.42, 11.46, 6.1, 'concreto', 0x8f8c86);
  caja(4.7, 6.3, TOP, 11.75, 7.2, 9.0, 'liso', 0xc9cac8);
  techo(4.8, 6.2, 7.3, 8.9, 11.76, 'vidrio', 0x7d8c93);

  // Rear roofs
  techo(4.05, 7.95, 11.6, 17.2, TOP + 0.01, 'concreto', 0x8f8c86);
  techo(X0, X1, 17.2, 25.8, TOP + 0.01, 'concreto', 0x8f8c86);
  caja(X0, X1, TOP, 11.4, 17.2, 17.38, 'concreto', GRIS);
  caja(X0, X1, TOP, 11.4, 25.62, 25.8, 'concreto', GRIS);
  caja(X0, 0.28, TOP, 11.4, 17.38, 25.62, 'concreto', GRIS);
  caja(11.82, X1, TOP, 11.4, 17.38, 25.62, 'concreto', GRIS);
  caja(8.8, 10.6, TOP, 12.2, 20.5, 22.3, 'concreto', 0xb5b4b0);

  // TV antenna
  caja(8.68, 8.72, 11.4, 12.6, 0.6, 0.64, 'metal', 0x6d6f70);
  caja(8.3, 9.1, 12.45, 12.48, 0.6, 0.63, 'metal', 0x6d6f70);
  for (let k = 0; k < 5; k++) {
    const x = 8.32 + k * 0.18;
    caja(x, x + 0.02, 12.45, 12.48, 0.35, 0.88, 'metal', 0x6d6f70);
  }

  // ---------- Party walls ----------
  for (const z of [[W, 11.6], [17.2, 25.8]]) {
    pano('izq', z[0], z[1], 0, TOP, X0 - 0.01, 'concreto', 0xb9b8b3);
    pano('der', z[0], z[1], 0, TOP, X1 + 0.01, 'concreto', 0xb9b8b3);
  }

  // ---------- Courtyards and rear facade ----------
  const op = {vidrio: VIDRIO, marco: 0xd5d6d5, nx: 2, ny: 1};
  const niveles = [0.1, F[0], F[1], F[2]];
  for (let i = 0; i < 4; i++) {
    const y0 = niveles[i] + 0.95, y1 = niveles[i] + 2.2;
    for (const [a0, a1] of [[1.0, 3.0], [9.0, 11.0]]) {
      ventana('fondo', a0, a1, y0, y1, 11.6, op);
      ventana('frente', a0, a1, y0, y1, 17.2, op);
    }
    ventana('izq', 13.4, 15.4, y0, y1, 4.05, op);
    ventana('der', 13.4, 15.4, y0, y1, 7.95, op);
    for (const [a0, a1] of [[0.9, 3.1], [4.0, 5.4], [6.7, 8.1], [9.0, 11.2]]) {
      ventana('fondo', a0, a1, y0, y1, 25.8, op);
    }
    if (i > 0) pano('fondo', X0, X1, niveles[i] - 0.25, niveles[i], 25.81, 'liso', VERDE);
  }
}
