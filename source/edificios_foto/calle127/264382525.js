export const medidas = { ancho: 20.4, fondo: 33.2, alto: 7.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6f6e6d, OSCURO = 0x47474b, CARTEL = 0x37322e, VERDE = 0x86d42a;
  const BLANCO = 0xc3c6c8, VID = 0x46525a, PARED = 0x9a9891, CUB = 0x8d9294;
  const Z = 0.3, ZF = 33.0, YR = 6.6;

  // ---- Main volumes, with the entrance recessed ----
  caja(0, 20.4, 0, YR, 2, ZF, 'concreto', PARED);
  caja(0, 13.5, 0, YR, Z, 2, 'concreto', GRIS);
  caja(16.5, 20.4, 0, YR, Z, 2, 'concreto', OSCURO);
  caja(13.5, 16.5, 2.75, YR, Z, 2, 'liso', 0x55534f);

  // Solid end walls of the facade
  caja(0, 2.2, 0, 7.5, 0, Z, 'concreto', GRIS);
  caja(18.0, 20.4, 0, 7.65, 0, Z, 'concreto', OSCURO);
  caja(2.2, 18.0, 5.05, 7.4, 0, Z, 'liso', CARTEL);

  // Side and rear parapets
  caja(0, 0.25, YR, 7.5, Z, ZF, 'concreto', GRIS);
  caja(20.15, 20.4, YR, 7.5, Z, ZF, 'concreto', OSCURO);
  caja(0.25, 20.15, YR, 7.5, ZF - 0.25, ZF, 'concreto', PARED);

  // ---- Low pitched sheet roofs with skylights, behind the parapets ----
  const n = 4, paso = (ZF - 0.25 - Z) / n;
  for (let i = 0; i < n; i++) {
    const a = Z + i * paso, m = a + paso / 2, b = a + paso;
    inclinado(0.25, 20.15, YR, a, 7.3, m, 'metal', CUB);
    inclinado(0.25, 20.15, 7.3, m, YR, b, 'metal', CUB);
    caja(0.25, 20.15, 7.24, 7.34, m - 0.12, m + 0.12, 'metal', 0x777c7e);
    const s = 0.7 / (paso / 2);
    for (let k = 0; k < 4; k++) {
      const x0 = 2.2 + k * 4.7;
      inclinado(x0, x0 + 1.2, YR + 0.6 * s + 0.03, a + 0.6, YR + 3.4 * s + 0.03, a + 3.4, 'vidrio', 0xb9c8cc);
      inclinado(x0, x0 + 1.2, YR + 3.4 * s + 0.03, b - 3.4, YR + 0.6 * s + 0.03, b - 0.6, 'vidrio', 0xb9c8cc);
    }
  }

  // ---- Two-level glazed front ----
  const col = [2.2, 3.6, 6.9, 10.15, 13.4, 16.6, 17.9];
  for (let i = 0; i < col.length; i++) {
    caja(col[i] - 0.11, col[i] + 0.11, 0, 5.05, -0.02, Z, 'metal', BLANCO);
  }
  caja(2.2, 18.0, 2.75, 3.15, 0.02, Z, 'metal', BLANCO);
  caja(2.2, 18.0, 4.97, 5.05, 0.02, Z, 'metal', BLANCO);
  caja(2.2, 13.4, 0, 0.14, 0.04, Z, 'concreto', 0xa3a19b);
  caja(16.6, 18.0, 0, 0.14, 0.04, Z, 'concreto', 0xa3a19b);

  const barras = (a0, a1, y0, y1) => {
    const c = 19, d = (a1 - a0) / c;
    for (let i = 1; i < c; i++) {
      const x = a0 + i * d;
      pano('frente', x - 0.011, x + 0.011, y0, y1, 0.25, 'metal', 0x9da5a8);
    }
    pano('frente', a0, a1, (y0 + y1) / 2 - 0.012, (y0 + y1) / 2 + 0.012, 0.248, 'metal', 0x9da5a8);
  };

  for (let i = 0; i < 6; i++) {
    const a = col[i] + 0.11, b = col[i + 1] - 0.11;
    const estrecho = i === 0 || i === 5;
    // Upper level
    ventana('frente', a, b, 3.15, 4.97, Z, {vidrio: VID, marco: BLANCO, nx: 1, ny: estrecho ? 4 : 1, grosor: 0.07});
    if (!estrecho) barras(a + 0.07, b - 0.07, 3.22, 4.9);
    // Ground level
    if (i === 0) {
      // Light opaque panels with horizontal ribs
      caja(a, b, 0.14, 2.75, 0.2, Z, 'liso', 0xa9adb0);
      for (let k = 0; k <= 5; k++) {
        const y = 0.14 + k * 0.51;
        caja(a, b, y, y + 0.06, 0.14, 0.2, 'metal', BLANCO);
      }
    } else if (i === 5) {
      ventana('frente', a, b, 0.14, 2.75, Z, {vidrio: VID, marco: BLANCO, nx: 1, ny: 5});
    } else if (i < 4) {
      ventana('frente', a, b, 0.14, 2.75, Z, {vidrio: 0x55646a, marco: BLANCO, nx: 1, ny: 1});
      barras(a + 0.07, b - 0.07, 0.21, 2.68);
    }
  }
  // Green stickers on the shopfront glass
  pano('frente', 6.25, 6.68, 0.25, 1.65, 0.235, 'liso', 0x6fc92c);
  pano('frente', 7.15, 7.5, 0.25, 0.95, 0.235, 'liso', 0x8fd84a);
  pano('frente', 4.75, 5.05, 1.2, 1.9, 0.235, 'liso', 0xdfe5df);

  // ---- Recessed entrance ----
  ventana('frente', 13.5, 16.5, 0, 2.7, 2, {vidrio: 0x23282b, marco: 0x5a5e60, nx: 4, ny: 1});
  pano('der', 0.3, 2, 0, 2.75, 13.51, 'liso', 0x4a4a48);
  pano('izq', 0.3, 2, 0, 2.75, 16.49, 'liso', 0x4a4a48);
  caja(13.5, 16.5, 2.45, 2.75, 0.32, 0.4, 'liso', 0x2f6f9e);
  for (let i = 0; i < 10; i++) {
    const x = 13.55 + i * 0.3;
    pano('frente', x, x + 0.14, 2.48, 2.66, 0.31, 'liso', i % 2 ? 0xd8e6ee : 0x4aa3d0);
  }
  caja(13.51, 13.95, 0, 1.25, 0.6, 1.7, 'liso', 0x6fce28);

  // Promotional board in the window over the entrance
  caja(13.6, 15.65, 3.2, 4.6, 0.2, Z, 'liso', 0xd5d8d6);
  const pc = [0xc9c2a4, 0x3c4350, 0x7a2f58, 0x2d3a36];
  pano('frente', 13.7, 15.55, 4.33, 4.5, 0.19, 'liso', 0x8b9a90);
  for (let i = 0; i < 4; i++) {
    const x = 13.7 + i * 0.47;
    pano('frente', x, x + 0.42, 3.3, 4.25, 0.19, 'liso', pc[i]);
    pano('frente', x + 0.07, x + 0.35, 3.85, 4.1, 0.18, 'liso', 0xe6e3d6);
    pano('frente', x + 0.1, x + 0.32, 3.42, 3.54, 0.18, 'liso', 0xb9c4bd);
  }
  // Small blade sign beside the entrance
  caja(13.36, 13.44, 2.65, 3.15, -0.45, 0, 'liso', 0x24303c);
  pano('izq', -0.38, -0.08, 2.75, 3.05, 13.35, 'liso', 0xe8ebec);
  pano('der', -0.38, -0.08, 2.75, 3.05, 13.45, 'liso', 0xe8ebec);

  // ---- Left wall: service door and louvred vent ----
  caja(0.5, 1.75, 0, 2.7, -0.04, 0, 'metal', 0x858688);
  caja(0.6, 1.65, 0.03, 2.6, -0.07, -0.04, 'metal', 0xa2a4a6);
  pano('frente', 0.95, 1.25, 1.65, 1.85, -0.08, 'liso', 0xe2e2de);
  caja(1.5, 1.57, 1.1, 1.3, -0.12, -0.07, 'metal', 0x3c3d3f);
  caja(0.45, 1.65, 3.15, 4.15, -0.05, 0, 'metal', 0x8e9092);
  pano('frente', 0.53, 1.57, 3.23, 4.07, -0.055, 'liso', 0x3a3b3d);
  for (let i = 0; i < 7; i++) {
    const y = 3.25 + i * 0.12;
    caja(0.53, 1.57, y, y + 0.05, -0.09, -0.05, 'metal', 0x9a9c9e);
  }
  caja(1.86, 2.04, 1.15, 1.45, -0.08, 0, 'metal', 0xb8babb);

  // ---- Right wall: blue poster ----
  caja(18.3, 19.7, 1.3, 3.7, -0.05, 0, 'liso', 0x2468a8);
  pano('frente', 18.35, 19.65, 2.55, 3.65, -0.06, 'liso', 0x5f9cc4);
  pano('frente', 18.45, 19.0, 2.6, 3.4, -0.07, 'liso', 0xb57966);
  aviso('frente', 18.4, 19.6, 2.1, 2.45, -0.06, 'Tu droguería', {fondo: 0x2468a8, tinta: 0xffffff});
  pano('frente', 18.45, 19.55, 1.85, 1.95, -0.06, 'liso', 0xcfe2ee);
  pano('frente', 18.45, 19.3, 1.65, 1.73, -0.06, 'liso', 0xcfe2ee);

  // ---- Projecting sign fascia and green band ----
  caja(1.7, 18.5, 5.35, 7.4, -0.7, 0, 'liso', CARTEL);
  caja(1.65, 18.55, 5.05, 5.35, -0.8, 0, 'liso', VERDE);
  caja(1.7, 18.5, 7.4, 7.45, -0.72, 0.3, 'metal', 0x4b4642);

  // Oval logo in relief
  const cx = 5.35, cy = 6.4, N = 32, zr = -0.78;
  const anillo = (rx, ry, g, z, color) => {
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      const A = [cx + rx * c0, cy + ry * s0], B = [cx + rx * c1, cy + ry * s1];
      const C = [cx + (rx - g) * c1, cy + (ry - g) * s1], D = [cx + (rx - g) * c0, cy + (ry - g) * s0];
      cuad([A[0], A[1], z], [B[0], B[1], z], [C[0], C[1], z], [D[0], D[1], z], 'liso', color);
      cuad([A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], -0.7], [A[0], A[1], -0.7], 'liso', 0x5c9a1e);
      cuad([D[0], D[1], z], [C[0], C[1], z], [C[0], C[1], -0.7], [D[0], D[1], -0.7], 'liso', 0x5c9a1e);
    }
  };
  anillo(1.48, 0.8, 0.1, zr, VERDE);
  aviso('frente', cx - 1.05, cx + 1.05, cy - 0.38, cy + 0.38, -0.72, 'Carulla', {fondo: CARTEL, tinta: 0x9be63c});
  aviso('frente', 8.6, 16.5, 6.0, 6.85, -0.72, 'un placer para todos los días', {fondo: CARTEL, tinta: 0x9be63c});

  // Floodlights on the top edge
  const foco = (x, y, z) => {
    caja(x - 0.03, x + 0.03, y, 7.72, z, z + 0.06, 'metal', 0x2c2c2e);
    caja(x - 0.22, x + 0.22, 7.68, 7.85, z - 0.25, z + 0.1, 'metal', 0x2c2c2e);
  };
  foco(11.1, 7.45, -0.4);
  foco(1.1, 7.5, 0.1);

  // ---- Rear facade (inferred): loading door and high windows ----
  caja(2.0, 5.6, 0, 3.4, ZF, ZF + 0.06, 'metal', 0x8b8f91);
  for (let i = 0; i < 9; i++) {
    const y = 0.2 + i * 0.35;
    caja(2.1, 5.5, y, y + 0.05, ZF + 0.06, ZF + 0.1, 'metal', 0x74787a);
  }
  caja(7.0, 8.0, 0, 2.2, ZF, ZF + 0.06, 'metal', 0x5d6062);
  rejilla(2.0, 18.4, 4.3, 5.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: 0x8d9092, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.05});
}
