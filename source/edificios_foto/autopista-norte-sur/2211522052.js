export const medidas = { ancho: 69.2, fondo: 88.4, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8604a, BR2 = 0x9a5542, CON = 0xaaa59b, ROOF = 0x8d908d;
  const GL = 0x20262b, MR = 0x2b2a2a, COP = 0x8f5443;
  const op = (nx, ny) => ({ vidrio: GL, marco: MR, nx: nx || 1, ny: ny || 1 });

  // Single-pitch prism: height h0 at x0, h1 at x1, with brick parapets at both ends
  function agua(x0, x1, h0, h1, z0, z1, col) {
    const b = Math.min(h0, h1) - 0.8, t = 0.4, r = 0.3;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', col);
    for (const [z, zi] of [[z0, z0 + t], [z1, z1 - t]]) {
      cuad([x0, b, z], [x1, b, z], [x1, h1, z], [x0, h0, z], 'ladrillo', col);
      cuad([x0, h0, z], [x1, h1, z], [x1, h1, zi], [x0, h0, zi], 'ladrillo', COP);
      cuad([x0, h0 - r, zi], [x1, h1 - r, zi], [x1, h1, zi], [x0, h0, zi], 'ladrillo', col);
      const a = Math.min(z, zi), c = Math.max(z, zi);
      pano('izq', a, c, h0 - r, h0, x0, 'ladrillo', col);
      pano('der', a, c, h1 - r, h1, x1, 'ladrillo', col);
    }
    pano('izq', z0, z1, b, h0 - r, x0, 'ladrillo', col);
    pano('der', z0, z1, b, h1 - r, x1, 'ladrillo', col);
    cuad([x0, h0 - r, z0 + t], [x1, h1 - r, z0 + t], [x1, h1 - r, z1 - t], [x0, h0 - r, z1 - t], 'concreto', ROOF);
  }

  // ---------- LEFT WING ----------
  agua(1.5, 6.5, 6.7, 7.8, 14, 50, BR);
  agua(6.5, 16, 9.8, 7.1, 11, 54, BR);
  ventana('frente', 2.4, 6.1, 5.2, 5.9, 14, op(4));
  // courtyard side: large windows between brick piers
  for (let i = 0; i < 6; i++) {
    const z = 13 + i * 4.4;
    ventana('der', z, z + 3.8, 3.9, 6.1, 16, op(3));
    ventana('der', z, z + 3.8, 0.5, 2.8, 16, op(3));
  }
  caja(16, 16.15, 3.1, 3.5, 12.6, 39.8, 'concreto', CON);
  caja(16, 16.18, 6.62, 6.8, 11.4, 40, 'metal', 0x6b6c6a);
  // raised skylight strip near the ridge
  {
    const hr = x => 9.5 - (x - 6.5) * 2.7 / 9.5;
    for (let k = 0; k < 4; k++) {
      const z = 15 + k * 9, a = 8, b = 10.2, e = 0.25;
      cuad([a, hr(a) + e, z], [b, hr(b) + e, z], [b, hr(b) + e, z + 6], [a, hr(a) + e, z + 6], 'vidrio', 0x6d7a80);
      cuad([a, hr(a), z], [b, hr(b), z], [b, hr(b) + e, z], [a, hr(a) + e, z], 'metal', 0x777977);
      cuad([a, hr(a), z + 6], [b, hr(b), z + 6], [b, hr(b) + e, z + 6], [a, hr(a) + e, z + 6], 'metal', 0x777977);
      cuad([b, hr(b), z], [b, hr(b), z + 6], [b, hr(b) + e, z + 6], [b, hr(b) + e, z], 'metal', 0x777977);
      cuad([a, hr(a), z], [a, hr(a), z + 6], [a, hr(a) + e, z + 6], [a, hr(a) + e, z], 'metal', 0x777977);
    }
  }
  // outer left side
  for (let i = 0; i < 6; i++) {
    const z = 17 + i * 5.4;
    ventana('izq', z, z + 3.6, 4.5, 5.6, 1.5, op(3));
    ventana('izq', z, z + 3.6, 1.0, 2.6, 1.5, op(3));
  }
  for (let i = 0; i < 2; i++) ventana('fondo', 8 + i * 4, 11 + i * 4, 4, 5.8, 54, op(2));

  // ---------- REAR LINK ----------
  caja(16, 57.5, 0, 6.3, 40, 52, 'ladrillo', BR);
  caja(16, 57.5, 6.3, 6.45, 40.4, 51.6, 'concreto', ROOF);
  ventana('frente', 16.6, 21.4, 3.7, 5.4, 40, op(4));
  ventana('frente', 16.6, 21.4, 0.1, 2.8, 40, op(4));
  caja(16, 22, 2.95, 3.4, 38.6, 40, 'concreto', CON);
  caja(18.8, 19.2, 0, 2.95, 38.7, 39.1, 'concreto', CON);
  rejilla(17, 57, 0.4, 6, 9, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 52, op(3));
  }, { margenX: 0.5, margenY: 0.4 });

  // small gabled volume with concrete columns, between wing and centre
  agua(22, 24.8, 6.9, 7.9, 24, 40, BR);
  agua(24.8, 28, 7.9, 6.9, 24, 40, BR);
  ventana('frente', 22.7, 27.2, 3.6, 6.0, 24, op(3));
  ventana('frente', 22.7, 27.2, 0.1, 3.0, 24, op(3));
  caja(22, 28, 3.05, 3.5, 23.5, 24, 'concreto', CON);
  caja(22.1, 22.6, 0, 6.3, 23.4, 24, 'concreto', CON);
  caja(27.3, 27.8, 0, 6.3, 23.4, 24, 'concreto', CON);
  for (let i = 0; i < 3; i++) ventana('izq', 26 + i * 4.4, 29 + i * 4.4, 4, 5.5, 22, op(2));

  // ---------- CENTRAL GABLED VOLUME ----------
  agua(28, 31.5, 7.4, 8.4, 5, 40, BR);
  agua(31.5, 39.6, 8.4, 11.1, 2, 40, BR);
  agua(39.6, 47.5, 11.1, 9.2, 2, 40, BR);
  agua(47.5, 51, 9.2, 8.4, 3.2, 40, BR);
  ventana('frente', 28.4, 30.8, 5.7, 6.4, 5, op(3));
  for (let i = 0; i < 3; i++) ventana('izq', 8 + i * 5, 10.4 + i * 5, 4.2, 6, 28, op(2));
  // two narrow windows on the right return wall, both storeys
  for (const z of [6.4, 8.8]) {
    ventana('der', z, z + 1.3, 4.1, 6.3, 51, op(1, 2));
    ventana('der', z, z + 1.3, 0.8, 2.7, 51, op(1, 2));
  }
  // downpipes
  caja(51, 51.12, 0, 8, 4.4, 4.52, 'metal', 0x7d5a4c);
  caja(47.1, 47.22, 0, 8.6, 1.88, 2, 'metal', 0x7d5a4c);

  // curved glazed bay
  {
    const cx = 40.2, R = 6.007, cz = 5.007, A = 1.047, n = 14, zw = 2.3;
    const P = (i, r) => { const t = -A + 2 * A * i / n; return [cx + r * Math.sin(t), cz - r * Math.cos(t)]; };
    const faja = (r, y0, y1, mat, col) => {
      for (let i = 0; i < n; i++) {
        const a = P(i, r), b = P(i + 1, r);
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      }
    };
    const tapa = (r, y, col) => {
      for (let i = 0; i < n; i++) {
        const a = P(i, r), b = P(i + 1, r);
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, zw], [a[0], y, zw], 'concreto', col);
      }
    };
    const G = R - 0.25;
    faja(R - 0.1, 0, 0.2, 'concreto', CON);
    tapa(R - 0.1, 0.2, CON);
    faja(G, 0.2, 2.7, 'vidrio', GL);
    faja(R, 2.7, 3.7, 'concreto', CON);
    tapa(R, 2.7, 0x8d897f);
    tapa(R, 3.7, CON);
    faja(G, 3.7, 6.9, 'vidrio', GL);
    faja(R, 6.9, 7.9, 'concreto', CON);
    tapa(R, 6.9, 0x8d897f);
    tapa(R, 7.9, CON);
    // mullions and transoms
    for (let i = 1; i < n; i++) {
      const p = P(i, G + 0.02);
      caja(p[0] - 0.04, p[0] + 0.04, 0.2, 2.7, p[1] - 0.05, p[1] + 0.05, 'metal', MR);
      caja(p[0] - 0.04, p[0] + 0.04, 3.7, 6.9, p[1] - 0.05, p[1] + 0.05, 'metal', MR);
    }
    faja(G + 0.04, 5.95, 6.04, 'metal', MR);
    // full-height round concrete column
    const m = 10, rc = 0.42, zc = -0.95, xc = 39.9;
    for (let i = 0; i < m; i++) {
      const t0 = 2 * Math.PI * i / m, t1 = 2 * Math.PI * (i + 1) / m;
      const x0 = xc + rc * Math.cos(t0), z0 = zc + rc * Math.sin(t0);
      const x1 = xc + rc * Math.cos(t1), z1 = zc + rc * Math.sin(t1);
      cuad([x0, 0, z0], [x1, 0, z1], [x1, 7.9, z1], [x0, 7.9, z0], 'concreto', 0xb5b1a8);
    }
    caja(xc - 0.3, xc + 0.3, 7.8, 7.92, zc - 0.28, zc + 0.3, 'concreto', 0xb5b1a8);
  }

  // ---------- RIGHT GABLED BLOCK ----------
  agua(51, 57.5, 8.1, 10.5, 12, 40, BR);
  agua(57.5, 67.8, 10.5, 7.6, 10, 52, BR);
  // horizontal strip windows on the recessed part
  ventana('frente', 51.5, 56.6, 5.9, 6.6, 12, op(6));
  ventana('frente', 51.9, 57.0, 2.0, 2.7, 12, op(6));
  // square windows, two storeys, and side door
  ventana('frente', 59.2, 62.2, 4.1, 6.4, 10, op(2));
  ventana('frente', 63.9, 65.9, 4.1, 6.4, 10, op(2));
  ventana('frente', 59.2, 62.2, 0.7, 2.9, 10, op(2));
  ventana('frente', 64.1, 65.3, 0.05, 2.6, 10, { vidrio: 0x2a1f1c, marco: 0x4a2f28 });
  caja(57.8, 57.92, 0, 9.6, 9.88, 10, 'metal', 0x7d5a4c);
  // right side: wide windows, concrete columns every two bays
  for (let i = 0; i < 8; i++) {
    const z = 11.6 + i * 5;
    ventana('der', z, z + 4.3, 4.0, 6.2, 67.8, op(3, 2));
    ventana('der', z, z + 4.3, 0.6, 2.8, 67.8, op(3, 2));
    if (i % 2 === 1 && i < 7) caja(67.8, 68.25, 0, 7.2, z + 4.45, z + 4.85, 'concreto', CON);
  }
  caja(67.8, 67.98, 7.12, 7.3, 10.4, 51.6, 'metal', 0x6b6c6a);
  for (let i = 0; i < 2; i++) {
    ventana('fondo', 58.8 + i * 4.4, 62.2 + i * 4.4, 4, 6, 52, op(3));
    ventana('fondo', 58.8 + i * 4.4, 62.2 + i * 4.4, 0.7, 2.8, 52, op(3));
  }
  // brick plinth shadow lines on the blank front walls
  caja(6.5, 16, 0, 0.35, 10.92, 11, 'ladrillo', BR2);
  caja(31.5, 34.9, 0, 0.35, 1.92, 2, 'ladrillo', BR2);
  caja(45.5, 47.5, 0, 0.35, 1.92, 2, 'ladrillo', BR2);
}
