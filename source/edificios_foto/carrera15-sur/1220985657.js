export const medidas = { ancho: 9.8, fondo: 15.2, alto: 5.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, D = 15.2, H = 2.65;
  const AZUL = 0x1f3f8f, AZUL2 = 0x1a3272, BLANCO = 0xdedfdc, NEGRO = 0x25272b;
  const ALAMBRE = 0xb9bcbc, GRIS = 0x8b8f91;

  // ---------- yard slab and perimeter wall ----------
  caja(0, W, 0, 0.06, 0, D, 'concreto', 0x8d8880);
  caja(0, W, 0, H, 0, 0.16, 'liso', AZUL);
  caja(0, 0.16, 0, H, 0.16, D - 0.16, 'liso', AZUL);
  caja(W - 0.16, W, 0, H, 0.16, D - 0.16, 'liso', AZUL);
  caja(0, W, 0, H, D - 0.16, D, 'concreto', 0x9a958b);
  pano('frente', 0, W, 0, 0.26, -0.012, 'liso', AZUL2);

  // ---------- pasted posters: 3 rows ----------
  const cols = 11, pw = W / cols, ph = 0.74;
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < cols; i++) {
      const a = i * pw + 0.015, b = (i + 1) * pw - 0.015;
      const y = 0.29 + j * (ph + 0.015), t = y + ph;
      const m = b - a;
      pano('frente', a, b, y, t, -0.015, 'liso', 0x20252d);
      pano('frente', a, b, t - 0.27, t - 0.13, -0.018, 'liso', 0x3d618c);
      aviso('frente', a, b, t - 0.15, t, -0.021, 'La Falaquita', {fondo: 0x28508c, tinta: 0xd9cf9a});
      pano('frente', a + m * 0.72, b, y + 0.13, y + 0.42, -0.018, 'liso', 0x9b8559);
      pano('frente', a, a + m * 0.13, y + 0.13, y + 0.36, -0.018, 'liso', 0x7d7050);
      // group portrait: three heads and pale shirt fronts
      for (let k = 0; k < 3; k++) {
        const c = a + m * (0.3 + k * 0.21);
        const hy = y + 0.43 + (k === 0 ? 0.05 : 0);
        pano('frente', c - 0.05, c + 0.05, hy, hy + 0.115, -0.022, 'liso', k === 0 ? 0xa98468 : 0xc9ab8e);
        pano('frente', c - 0.018, c + 0.018, hy - 0.13, hy - 0.015, -0.022, 'liso', 0xc4c0b4);
      }
      aviso('frente', a + m * 0.12, b - m * 0.08, y + 0.02, y + 0.12, -0.021, 'Ya disponible', {fondo: 0x1b1e24, tinta: 0xe9e4cf});
    }
  }

  // torn paper, exposing white backing and blue paint
  const parche = (x, y, w, h, c) => cuad(
    [x, y, -0.028], [x + w, y + h * 0.12, -0.028],
    [x + w * 0.8, y + h, -0.028], [x + w * 0.12, y + h * 0.86, -0.028], 'liso', c);
  parche(0.05, 1.75, 0.5, 0.75, 0xb9b3a6);
  parche(0.45, 2.1, 0.42, 0.42, 0x5a4a40);
  parche(0.12, 0.75, 0.32, 0.95, 0xa99c8b);
  parche(1.55, 0.8, 0.42, 1.1, 0xc5cbd6);
  parche(1.72, 1.05, 0.2, 0.55, 0x2c55a8);
  parche(0.95, 0.4, 0.28, 0.65, 0x2a4c96);
  parche(7.6, 0.35, 0.5, 0.65, 0x9d978b);
  for (let i = 0; i < 16; i++) {
    const x = 0.1 + i * 0.6;
    parche(x, 2.54, 0.28 + (i % 3) * 0.08, 0.09, i % 3 === 0 ? 0xb4ad9f : (i % 3 === 1 ? 0x75644f : 0x8d9db5));
  }

  // dark blue graffiti lettering
  const trazo = (x0, y0, x1, y1, g) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, -0.035], [x1 + nx, y1 + ny, -0.035],
      [x1 - nx, y1 - ny, -0.035], [x0 - nx, y0 - ny, -0.035], 'liso', 0x1b2357);
  };
  trazo(6.35, 1.75, 6.75, 1.78, 0.13);
  trazo(6.55, 1.78, 6.68, 1.08, 0.17);
  trazo(6.45, 1.08, 6.98, 1.12, 0.13);
  trazo(7.6, 1.75, 7.2, 1.7, 0.13);
  trazo(7.2, 1.72, 7.12, 1.2, 0.16);
  trazo(7.1, 1.2, 7.62, 1.14, 0.13);
  trazo(7.85, 1.85, 7.9, 1.05, 0.16);
  trazo(7.9, 1.42, 8.38, 1.86, 0.14);
  trazo(7.95, 1.45, 8.5, 1.06, 0.14);

  // side wall graffiti
  const colores = [0x7fae8c, 0xb9b58a, 0x8fa5cf, 0xc9a58f, 0x6d9a3c];
  for (let i = 0; i < 5; i++) {
    const z = 1.2 + i * 2.7;
    cuad([-0.015, 0.6, z], [-0.015, 0.75, z + 1.7], [-0.015, 1.95, z + 1.5], [-0.015, 1.75, z + 0.2], 'liso', colores[i]);
    cuad([-0.025, 0.85, z + 0.3], [-0.025, 0.95, z + 1.35], [-0.025, 1.65, z + 1.2], [-0.025, 1.5, z + 0.4], 'liso', 0x27418a);
  }

  // ---------- razor wire coils on the wall ----------
  const N = 10, R = 0.29, yc = H + 0.25, g = 0.022;
  const aro = (c, lado) => {
    const q = (a, r) => {
      const u = Math.cos(a) * r, v = yc + Math.sin(a) * r;
      const s = 0.08 + Math.cos(a) * 0.06;
      if (lado === 0) return [c + u, v, s];
      if (lado === 1) return [s, v, c + u];
      return [W - s, v, c + u];
    };
    for (let k = 0; k < N; k++) {
      const a0 = k * 2 * Math.PI / N, a1 = (k + 1) * 2 * Math.PI / N;
      cuad(q(a0, R), q(a1, R), q(a1, R - g), q(a0, R - g), 'metal', ALAMBRE);
    }
  };
  for (let i = 0; i < 31; i++) aro(0.35 + i * 0.303, 0);
  for (let i = 0; i < 24; i++) { aro(0.6 + i * 0.6, 1); aro(0.6 + i * 0.6, 2); }
  caja(1.15, 1.25, 0, 3.6, 0.17, 0.27, 'metal', 0x2b2826);
  caja(5.5, 5.62, 0, 3.55, 0.17, 0.29, 'metal', 0x8a4d2c);

  // ---------- low black volume, left/centre ----------
  caja(2.1, 5.7, 0, 3.4, 3.0, 9.0, 'metal', NEGRO);
  for (let i = 0; i <= 12; i++) {
    const x = 2.1 + i * 0.29;
    caja(x, x + 0.05, 2.3, 3.4, 2.96, 3.0, 'metal', 0x33363a);
  }
  caja(2.05, 5.7, 3.38, 3.46, 2.95, 9.05, 'metal', 0x3b3e42);

  // ---------- white prefabricated upper storey, right ----------
  const X0 = 5.7, X1 = 9.6, Z0 = 2.9, Z1 = 13.4, Y0 = 2.6, Y1 = 4.62;
  caja(X0, X1, 0, Y0, Z0, Z1, 'liso', 0xc9cac6);
  caja(X0, X1, Y0, Y1, Z0, Z1, 'liso', BLANCO);
  // front deck and slab edge
  caja(X0, X1, Y0 - 0.14, Y0, 1.3, Z0, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    const x = X0 + i * (X1 - X0 - 0.09) / 2;
    caja(x, x + 0.09, 0, 4.72, 1.3, 1.39, 'metal', NEGRO);
  }
  baranda('frente', X0, X1, Y0, 1.34, {alto: 0.9, color: NEGRO, cada: 0.65});
  baranda('izq', 1.34, Z0, Y0, X0 + 0.04, {alto: 0.9, color: NEGRO, cada: 0.65});
  baranda('der', 1.34, Z0, Y0, X1 - 0.04, {alto: 0.9, color: NEGRO, cada: 0.65});

  // front windows, with security bars, and glazed door
  const reja = (a0, a1, y0, y1) => {
    for (let i = 1; i < 6; i++) {
      const x = a0 + (a1 - a0) * i / 6;
      caja(x - 0.012, x + 0.012, y0, y1, Z0 - 0.09, Z0, 'metal', 0xc3c6c6);
    }
  };
  ventana('frente', 5.95, 6.95, 3.3, 4.35, Z0, {vidrio: 0x39444d, marco: 0xf0f0ec, nx: 2});
  reja(5.95, 6.95, 3.3, 4.35);
  ventana('frente', 7.25, 8.05, 2.64, 4.4, Z0, {vidrio: 0x2d363e, marco: 0x55595c, ny: 2});
  ventana('frente', 8.35, 9.35, 3.3, 4.35, Z0, {vidrio: 0x39444d, marco: 0xf0f0ec, nx: 2});
  reja(8.35, 9.35, 3.3, 4.35);

  // side windows and panel joints
  for (let i = 0; i < 5; i++) {
    const z = 3.5 + i * 2;
    ventana('izq', z, z + 1.05, 3.55, 4.35, X0, {vidrio: 0x3c4851, marco: 0xf0f0ec, nx: 2});
    ventana('der', z, z + 1.05, 3.4, 4.35, X1, {vidrio: 0x3c4851, marco: 0xf0f0ec, nx: 2});
    pano('izq', z + 1.48, z + 1.52, 3.46, Y1, X0 - 0.01, 'liso', 0xb4b7b5);
    pano('der', z + 1.48, z + 1.52, Y0, Y1, X1 + 0.01, 'liso', 0xb4b7b5);
  }
  ventana('fondo', 6.2, 7.2, 3.4, 4.35, Z1, {vidrio: 0x3c4851, marco: 0xf0f0ec, nx: 2});
  ventana('fondo', 8.0, 9.0, 3.4, 4.35, Z1, {vidrio: 0x3c4851, marco: 0xf0f0ec, nx: 2});

  // ---------- light corrugated roof with dark steel edge ----------
  const RX0 = 5.45, RX1 = 9.75, RZ0 = 1.05, RZ1 = 13.7;
  caja(RX0, RX1, 4.6, 4.72, RZ0, RZ1, 'metal', 0x34373a);
  inclinado(RX0, RX1, 4.74, RZ0, 5.08, RZ1, 'metal', 0xa9adac);
  cuad([RX0, 4.7, RZ0], [RX0, 4.7, RZ1], [RX0, 5.08, RZ1], [RX0, 4.74, RZ0], 'metal', GRIS);
  cuad([RX1, 4.7, RZ0], [RX1, 4.7, RZ1], [RX1, 5.08, RZ1], [RX1, 4.74, RZ0], 'metal', GRIS);
  pano('fondo', RX0, RX1, 4.7, 5.08, RZ1, 'metal', GRIS);
  for (let i = 0; i <= 20; i++) {
    const x = RX0 + 0.03 + i * (RX1 - RX0 - 0.1) / 20;
    inclinado(x, x + 0.05, 4.765, RZ0, 5.105, RZ1, 'metal', 0xc6c9c7);
    pano('frente', x, x + 0.05, 4.68, 4.765, RZ0 - 0.005, 'metal', 0xc6c9c7);
  }

  // ---------- open steel terrace frame beside the prefab ----------
  const TX0 = 3.3, TX1 = 5.7, TZ0 = 3.1, TZ1 = 6.7;
  for (let i = 0; i < 2; i++) {
    const z = i === 0 ? TZ0 : TZ1;
    caja(TX0, TX0 + 0.08, 3.4, 4.7, z, z + 0.08, 'metal', NEGRO);
    caja(TX0, TX1, 4.62, 4.7, z, z + 0.08, 'metal', NEGRO);
  }
  caja(TX0, TX0 + 0.08, 4.62, 4.7, TZ0, TZ1 + 0.08, 'metal', NEGRO);
  caja(4.5, 4.57, 3.4, 4.7, TZ0, TZ0 + 0.07, 'metal', NEGRO);
  baranda('frente', TX0, TX1, 3.44, TZ0 + 0.04, {alto: 0.8, color: NEGRO, cada: 0.6});
  baranda('izq', TZ0, TZ1, 3.44, TX0 + 0.04, {alto: 0.8, color: NEGRO, cada: 0.6});
}
