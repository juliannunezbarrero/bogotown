export const medidas = { ancho: 10, fondo: 11.9, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc6c7cf, OSCURO = 0x393c48, JUNTA = 0x2b2d37, GRIS = 0x8d8c8a;
  const MARCO = 0x8b8d90, NEGRO = 0x17181b, ROJO = 0xb3261f, CREMA = 0xcbbd9d;
  const T0 = 4.25, T1 = 6.65; // dark central tower
  const zT = -0.06;

  // ---------- Massing ----------
  caja(0, 10, 2.8, 8.95, 0.25, 11.9, 'concreto', GRIS);
  caja(0, T0, 2.8, 8.95, 0, 0.25, 'liso', BLANCO);
  caja(T1, 10, 2.8, 8.95, 0, 0.25, 'liso', BLANCO);
  caja(T0, T1, 2.8, 9.15, zT, 0.25, 'liso', OSCURO);

  // Ground floor, set back under the upper storeys, with two deep openings
  caja(0, 10, 0, 2.8, 2.3, 11.9, 'concreto', GRIS);
  caja(0, 2.75, 0, 2.8, 0.7, 2.3, 'liso', CREMA);
  caja(4.9, 6.4, 0, 2.8, 0.55, 2.3, 'liso', ROJO);
  caja(8.9, 10, 0, 2.8, 0.55, 2.3, 'liso', ROJO);
  caja(0, 0.24, 0, 2.8, 0.02, 0.7, 'liso', OSCURO);
  caja(4.68, 4.9, 0, 2.8, 0.1, 2.3, 'liso', OSCURO);
  caja(9.84, 10, 0, 2.8, 0.1, 0.55, 'liso', OSCURO);

  // Tile joints on the tower
  for (let y = 4.45; y < 9.1; y += 0.42) {
    pano('frente', T0, T1, y, y + 0.018, zT - 0.006, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const x = T0 + i * 0.4;
    pano('frente', x, x + 0.016, 4.1, 9.15, zT - 0.006, 'liso', JUNTA);
  }

  // ---------- Helpers ----------
  function franja(xs, y0, y1, p, vidrio, grosor) {
    for (let i = 0; i < xs.length - 1; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, y1, p, { vidrio, marco: MARCO, grosor, saliente: 0.07 });
    }
  }
  // Diamond security lattice, clipped to its rectangle
  function rombos(x0, x1, y0, y1, z, paso, color, g) {
    const m = 1.5, h = y1 - y0, run = h / m;
    for (let s = x0 - run + paso / 2; s < x1; s += paso) {
      const a = Math.max(s, x0), b = Math.min(s + run, x1);
      if (b - a < 0.03) continue;
      const ya = y0 + (a - s) * m, yb = y0 + (b - s) * m;
      const ya2 = y1 - (a - s) * m, yb2 = y1 - (b - s) * m;
      cuad([a, ya, z], [a + g, ya, z], [b, yb, z], [b - g, yb, z], 'metal', color);
      cuad([a, ya2, z], [a + g, ya2, z], [b, yb2, z], [b - g, yb2, z], 'metal', color);
    }
  }

  // ---------- Second storey: curtained windows with lattice ----------
  const L2 = [0.85, 1.12, 2.6, 3.88, 4.2];
  const R2 = [6.7, 6.98, 8.3, 9.6, 9.92];
  for (const xs of [L2, R2]) {
    const a = xs[0], b = xs[4];
    franja(xs, 4.18, 5.68, 0, 0xa9a698, 0.05);
    rombos(a + 0.06, b - 0.06, 4.24, 5.62, -0.05, 0.3, 0xd6d3c8, 0.016);
    caja(a - 0.04, b + 0.04, 5.68, 5.78, -0.14, 0, 'liso', 0x6d6e74);
    caja(a - 0.04, b + 0.04, 4.09, 4.18, -0.12, 0, 'liso', 0x9b9ca3);
  }

  // ---------- Third storey ----------
  const L3 = [0.98, 1.24, 2.62, 3.95, 4.21];
  const R3 = [6.69, 6.95, 8.25, 9.58, 9.9];
  franja(L3, 6.7, 8.2, 0, 0x4d5f78, 0.05);
  franja(R3, 6.7, 8.2, 0, 0x74808a, 0.05);
  caja(0.94, 4.23, 6.61, 6.7, -0.13, 0, 'liso', 0x85868e);
  caja(6.67, 9.94, 6.61, 6.7, -0.13, 0, 'liso', 0x85868e);
  caja(0.94, 4.23, 8.2, 8.27, -0.1, 0, 'metal', MARCO);
  caja(6.67, 9.94, 8.2, 8.27, -0.1, 0, 'metal', MARCO);
  // Louvred band on the left, glazed transoms on the right
  pano('frente', 1.0, 4.21, 8.27, 8.83, -0.01, 'liso', 0x20242f);
  for (let i = 0; i < 5; i++) {
    const y = 8.29 + i * 0.108;
    inclinado(1.0, 4.21, y, -0.07, y + 0.075, -0.015, 'metal', 0x4a5060);
  }
  for (const x of [0.98, 2.24, 3.2, 4.17]) {
    caja(x, x + 0.05, 8.27, 8.83, -0.08, 0, 'metal', MARCO);
  }
  franja([6.69, 7.68, 8.72, 9.9], 8.27, 8.83, 0, 0x77838c, 0.045);

  // Sale notices on the glass
  const papel = { fondo: 0xe9e9e9, tinta: 0x30343c };
  aviso('frente', 2.32, 3.12, 8.32, 8.78, -0.09, 'VENDE', { fondo: 0xaeb2ba, tinta: 0x30343c });
  aviso('frente', 1.5, 2.2, 7.1, 7.58, -0.08, 'VENDE', papel);
  aviso('frente', 1.4, 2.22, 6.88, 7.08, -0.08, '3165294853', papel);
  aviso('frente', 3.12, 3.8, 7.12, 7.62, -0.08, 'VENDE', papel);
  aviso('frente', 6.99, 8.21, 7.4, 7.64, -0.08, '3165233737', papel);
  aviso('frente', 8.58, 9.28, 7.32, 7.84, -0.08, 'VENDE', papel);

  // ---------- Tower windows ----------
  for (const y of [4.95, 7.5]) {
    ventana('frente', 5.2, 6.08, y, y + 0.36, zT, { vidrio: 0x2c333c, marco: 0x6f7175, grosor: 0.04, saliente: 0.05, nx: 2 });
    rombos(5.24, 6.04, y + 0.04, y + 0.32, zT - 0.045, 0.16, 0xb0b0ac, 0.012);
  }

  // ---------- Roof ----------
  const yE = 8.97, yR = 9.75, zR = 6;
  inclinado(0, 10, yE, -0.15, yR, zR, 'metal', 0xb4b7ba);
  inclinado(0, 10, yR, zR, yE, 11.9, 'metal', 0xa2a5a8);
  for (const x of [0, 10]) {
    cuad([x, 8.95, 0], [x, 8.95, 11.9], [x, yR, zR], [x, yR, zR], 'concreto', GRIS);
  }
  caja(0, T0, 8.87, 8.98, -0.2, 0.02, 'metal', 0xdadde0);
  caja(T1, 10, 8.87, 8.98, -0.2, 0.02, 'metal', 0xdadde0);
  caja(0, 10, 8.87, 8.97, 11.8, 11.9, 'metal', 0x9a9da0);
  for (let i = 1; i < 14; i++) {
    const x = i * 10 / 14;
    if (x > 4.5 && x < 6.6) continue;
    cuad([x, yE + 0.02, -0.15], [x + 0.05, yE + 0.02, -0.15], [x + 0.05, yR + 0.02, zR], [x, yR + 0.02, zR], 'metal', 0x8e9296);
  }
  caja(0, 10, yR - 0.05, yR + 0.05, zR - 0.12, zR + 0.12, 'metal', 0x9da1a5);

  // Pointed central gable, its ridge running back into the roof
  const gx = 5.6, gw = 0.9, gy = 9.1, ga = 10.05;
  cuad([gx - gw, gy, zT], [gx + gw, gy, zT], [gx, ga, zT], [gx, ga, zT], 'liso', OSCURO);
  cuad([gx - gw, gy, zR], [gx + gw, gy, zR], [gx, ga, zR], [gx, ga, zR], 'liso', OSCURO);
  for (const s of [-1, 1]) {
    cuad([gx + s * gw, gy, zT - 0.08], [gx, ga, zT - 0.08], [gx, ga, zR], [gx + s * gw, gy, zR], 'metal', 0x6b6e75);
    cuad([gx + s * gw, gy, zT - 0.08], [gx + s * gw, gy + 0.09, zT - 0.08], [gx, ga + 0.09, zT - 0.08], [gx, ga, zT - 0.08], 'liso', 0x24262e);
  }
  // Small lattice opening in the gable
  cuad([gx - 0.38, 9.2, zT - 0.02], [gx + 0.38, 9.2, zT - 0.02], [gx + 0.22, 9.56, zT - 0.02], [gx - 0.22, 9.56, zT - 0.02], 'vidrio', 0x59626d);
  rombos(gx - 0.24, gx + 0.24, 9.21, 9.55, zT - 0.035, 0.15, 0xa8a9aa, 0.012);

  // ---------- PINTULOR sign ----------
  caja(1.55, 4.1, 2.86, 3.92, -0.16, 0, 'liso', 0xe9eaee);
  const arco = [0xd8322b, 0xef7d22, 0xf2cf2a, 0x3da24a, 0x2856b0];
  for (let i = 0; i < 5; i++) {
    pano('frente', 1.7, 3.7, 3.72 - i * 0.027, 3.747 - i * 0.027, -0.17, 'liso', arco[i]);
  }
  aviso('frente', 1.68, 3.72, 3.17, 3.6, -0.17, 'PINTULOR', { fondo: 0xe9eaee, tinta: 0x2450a8 });
  aviso('frente', 1.68, 3.72, 2.95, 3.14, -0.17, 'EXPERIENCIA Y CALIDAD', { fondo: 0xe9eaee, tinta: 0xc62f28 });
  pano('frente', 3.82, 4.02, 3.55, 3.78, -0.17, 'liso', 0x2b62b8);
  pano('frente', 3.82, 4.02, 3.2, 3.4, -0.17, 'liso', 0x2b62b8);

  // ---------- Marmoles & Cocinas CSF sign ----------
  caja(5.45, 9.8, 2.65, 4.08, -0.28, 0, 'liso', 0xc4231d);
  pano('frente', 5.51, 9.74, 2.71, 4.02, -0.287, 'liso', NEGRO);
  const zs = -0.294;
  aviso('frente', 5.56, 7.85, 3.64, 3.98, zs, 'Mármoles & Cocinas', { fondo: NEGRO, tinta: 0xf0d92c });
  aviso('frente', 5.85, 7.65, 3.45, 3.62, zs, 'Mobiliario Arquitectónico', { fondo: NEGRO, tinta: 0x55b848 });
  const lineas = [['Bibliotecas', 'Escritorios'], ['Muebles de baño', 'Puertas'], ['Cocinas integrales', 'Mesones'], ['Centros de entretenimiento', 'Closets']];
  for (let i = 0; i < 4; i++) {
    const y = 3.27 - i * 0.165;
    aviso('frente', 5.56, i === 3 ? 7.15 : 6.75, y, y + 0.145, zs, lineas[i][0], { fondo: NEGRO, tinta: 0xeeeeee });
    aviso('frente', 7.2, 7.85, y, y + 0.145, zs, lineas[i][1], { fondo: NEGRO, tinta: 0xeeeeee });
  }
  const AM = 0xf0d92c;
  cuad([7.88, 3.67, zs], [8.7, 3.67, zs], [8.29, 3.99, zs], [8.29, 3.99, zs], 'liso', AM);
  pano('frente', 8.02, 8.56, 3.24, 3.67, zs, 'liso', AM);
  pano('frente', 8.12, 8.26, 3.24, 3.5, zs - 0.006, 'liso', NEGRO);
  pano('frente', 8.34, 8.48, 3.42, 3.57, zs - 0.006, 'liso', NEGRO);
  aviso('frente', 7.95, 8.7, 2.8, 3.2, zs, 'CSF', { fondo: NEGRO, tinta: 0xf4f4f4 });
  ['Granitos', 'Mármoles', 'Sinterizados'].forEach((t, i) => {
    aviso('frente', 8.75, 9.68, 3.78 - i * 0.18, 3.94 - i * 0.18, zs, t, { fondo: NEGRO, tinta: 0xeeeeee });
  });
  aviso('frente', 8.75, 9.68, 2.79, 2.97, zs, '305 4258522', { fondo: NEGRO, tinta: 0xffffff });

  // ---------- Ground floor: residential entrance ----------
  const zp = 0.7;
  caja(0.42, 1.62, 0, 0.1, 0.45, zp, 'concreto', 0x8f8a82);
  pano('frente', 0.45, 1.6, 0.1, 2.45, zp - 0.01, 'metal', 0xa8946c);
  for (const x of [0.45, 1.23, 1.55]) {
    caja(x, x + 0.05, 0.1, 2.45, zp - 0.07, zp, 'metal', 0xc0ad83);
  }
  caja(0.45, 1.6, 2.4, 2.47, zp - 0.07, zp, 'metal', 0xc0ad83);
  ventana('frente', 0.56, 1.18, 1.05, 2.3, zp - 0.01, { vidrio: 0x6c6655, marco: 0xc0ad83, grosor: 0.04, saliente: 0.05, nx: 4, ny: 5 });
  ventana('frente', 1.29, 1.54, 1.05, 2.3, zp - 0.01, { vidrio: 0x6c6655, marco: 0xc0ad83, grosor: 0.03, saliente: 0.05, nx: 2, ny: 5 });
  rejilla(0.56, 1.18, 0.2, 0.98, 2, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, zp - 0.025, 'metal', 0x947f59);
  }, { margenX: 0.03, margenY: 0.03 });
  aviso('frente', 1.76, 2.7, 0.2, 2.3, zp - 0.02, 'PINTULOR', { fondo: 0xe6dce2, tinta: 0xc8452f });
  pano('frente', 1.76, 2.7, 0.2, 0.42, zp - 0.03, 'liso', 0x477fc0);
  pano('frente', 1.76, 2.7, 2.12, 2.3, zp - 0.03, 'liso', 0xeda23a);

  // Pintulor open shop
  pano('frente', 2.75, 4.68, 0, 2.8, 2.28, 'liso', 0x24262a);
  caja(2.75, 4.68, 2.5, 2.8, 0.5, 0.75, 'metal', 0x2c2e33);
  aviso('frente', 3.7, 4.6, 2.05, 2.4, 2.26, 'PINTULOR', { fondo: 0xdadce0, tinta: 0x2450a8 });
  ventana('frente', 3.5, 4.6, 0.05, 1.98, 2.27, { vidrio: 0x30363c, marco: 0x55585c, grosor: 0.05, nx: 2 });
  const latas = [0xb8372e, 0xd9a632, 0x3f7a4a, 0x3a5e9c, 0xcfcfcf];
  caja(2.75, 3.05, 0, 2.0, 1.2, 2.28, 'liso', 0x4a4c50);
  rejilla(1.22, 2.26, 0.15, 1.95, 4, 5, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, 3.06, 'liso', latas[(i * 2 + j) % 5]);
  }, { margenX: 0.03, margenY: 0.05 });

  // CSF shop: red displays either side of a dark entrance
  const zr = 0.55;
  ventana('frente', 5.02, 6.3, 0.75, 2.35, zr, { vidrio: 0x5a4a43, marco: 0x7d1b17, grosor: 0.06, nx: 2 });
  cuad([5.08, 1.45, zr - 0.075], [5.08, 2.3, zr - 0.075], [6.22, 2.3, zr - 0.075], [6.22, 1.75, zr - 0.075], 'liso', 0xe2d5cb);
  aviso('frente', 5.15, 6.05, 2.05, 2.25, zr - 0.083, 'Remodelados', { fondo: 0xe2d5cb, tinta: 0xb3261f });
  pano('frente', 5.02, 6.3, 0.08, 0.68, zr - 0.012, 'liso', 0x71503a);
  aviso('frente', 8.98, 9.8, 1.25, 2.4, zr - 0.02, 'CSF', { fondo: 0xe6d9d2, tinta: 0xb3261f });
  pano('frente', 8.98, 9.8, 0.1, 1.15, zr - 0.02, 'liso', 0x8b2a22);
  caja(6.4, 8.9, 2.3, 2.8, 0.5, 0.8, 'liso', NEGRO);
  aviso('frente', 6.6, 8.7, 2.36, 2.64, 0.485, 'Remodelaciones', { fondo: NEGRO, tinta: 0xe5cf35 });
  pano('frente', 6.4, 8.9, 0, 2.3, 2.28, 'liso', 0x26201f);
  ventana('frente', 6.55, 8.75, 0.05, 2.2, 2.27, { vidrio: 0x38302e, marco: 0x4b4341, grosor: 0.06, nx: 3 });

  // Downpipe at the left edge
  caja(0.06, 0.15, 2.8, 8.87, -0.08, 0, 'metal', 0x9c9da3);

  // ---------- Back facade (inferred) ----------
  for (const y of [4.2, 6.8]) {
    for (const x of [0.9, 6.8]) {
      ventana('fondo', x, x + 2.3, y, y + 1.4, 11.9, { vidrio: 0x66727c, marco: MARCO, nx: 3, saliente: 0.0 + 0.04 });
    }
    ventana('fondo', 4.6, 5.4, y + 0.5, y + 1.2, 11.9, { vidrio: 0x66727c, marco: MARCO, saliente: 0.04 });
  }
  pano('fondo', 1.2, 2.2, 0, 2.15, 11.91, 'metal', 0x5b5e63);
  ventana('fondo', 6.8, 8.8, 1.0, 2.2, 11.9, { vidrio: 0x66727c, marco: MARCO, nx: 2, saliente: 0.04 });
}
