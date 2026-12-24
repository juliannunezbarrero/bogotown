export const medidas = { ancho: 9, fondo: 23.5, alto: 11.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xe6e6e4, B2 = 0xd6d6d4, W = 0x8a5a30, WD = 0x5e3a20, WL = 0xa06c3a;
  const T = 0x9a5b41, T2 = 0x7d4834, G = 0x8f9a9e, V = 0x4c6b35, F = 0xe9ebec, OSC = 0x3b2a20;

  // ---------- Massing ----------
  caja(0, 9, 0, 2.7, 1, 13.5, 'liso', B);
  caja(0, 3.3, 0, 2.7, 0, 1, 'liso', B);
  caja(3.4, 9, 2.7, 5.2, 1.3, 13.5, 'liso', B);
  caja(0, 3.4, 2.7, 5.2, 2.4, 13.5, 'liso', B);
  caja(0, 9, 5.2, 7.95, 2, 13.5, 'liso', B);
  // upper floor: left box, balcony, pier, set-back right bay
  caja(0, 3.6, 5.2, 7.95, -0.3, 2, 'liso', B);
  caja(3.6, 7.3, 5.2, 5.85, -0.3, 2, 'liso', B);
  caja(7.3, 7.7, 5.2, 7.95, -0.3, 2, 'liso', B);
  caja(7.7, 9, 5.2, 7.95, 0.9, 2, 'liso', B);
  // roof slab / white fascia
  caja(0, 9, 7.95, 8.25, -0.6, 13.5, 'liso', B2);

  // ---------- Entrance porch ----------
  caja(0, 0.2, 2.7, 5.2, 0, 2.4, 'liso', B);
  caja(3.1, 3.5, 2.7, 5.2, 0.05, 1.35, 'liso', B);
  caja(0.2, 3.1, 2.7, 3.45, 0, 0.15, 'liso', B);
  ventana('frente', 1.5, 2.2, 3.55, 4.4, 2.4, {vidrio: 0x5a4a3a, marco: W, nx: 3, ny: 3});
  for (let i = 0; i < 5; i++) {
    const y = 4.4 + i * 0.07, h = 0.38 * Math.sqrt(1 - Math.pow(i / 5, 2));
    caja(1.85 - h, 1.85 + h, y, y + 0.07, 2.33, 2.42, 'liso', W);
  }
  pano('izq', 1.4, 2.3, 2.72, 4.8, 3.38, 'liso', WD);
  caja(0.75, 1.15, 3.9, 4.3, 2.1, 2.42, 'liso', V);

  // ---------- Wooden windows: lattice / clear centre / lattice ----------
  const madera = (a0, a1, y0, y1, p, lat) => {
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.14, p + 0.02, 'liso', WL);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.08, p - 0.12, p + 0.02, 'liso', W);
    ventana('frente', a0, a0 + lat, y0, y1, p, {vidrio: 0x77746a, marco: W, grosor: 0.09, nx: 3, ny: 5});
    ventana('frente', a0 + lat, a1 - lat, y0, y1, p, {vidrio: G, marco: W, grosor: 0.08, nx: 1, ny: 1});
    ventana('frente', a1 - lat, a1, y0, y1, p, {vidrio: 0x77746a, marco: W, grosor: 0.09, nx: 3, ny: 5});
  };
  // upper left window with wooden sill panel
  madera(0.6, 3.2, 6.15, 7.7, -0.3, 0.7);
  caja(0.55, 3.25, 5.85, 6.07, -0.4, -0.28, 'liso', W);

  // balcony back window and balustrade
  madera(4.3, 7.1, 5.98, 7.65, 2, 0.6);
  caja(3.6, 7.3, 5.85, 6.0, -0.36, -0.16, 'liso', W);
  caja(3.6, 7.3, 6.62, 6.72, -0.36, -0.16, 'liso', WL);
  for (let i = 0; i < 22; i++) {
    const x = 3.68 + i * 0.168;
    caja(x, x + 0.05, 6.0, 6.62, -0.29, -0.23, 'liso', WL);
    caja(x - 0.02, x + 0.07, 6.14, 6.36, -0.31, -0.21, 'liso', W);
  }
  // exposed beams under balcony ceiling
  for (let i = 0; i < 7; i++) {
    const x = 3.8 + i * 0.52;
    caja(x, x + 0.12, 7.8, 7.96, -0.5, 2, 'liso', OSC);
  }
  // small upper right window
  ventana('frente', 7.95, 8.75, 7.05, 7.65, 0.9, {vidrio: 0x6f6a60, marco: W, nx: 4, ny: 2});

  // small tiled ledge under the right bay
  caja(7.7, 9, 5.12, 5.22, 0.2, 1.35, 'liso', B2);
  inclinado(7.7, 9, 5.24, 0.12, 5.6, 0.9, 'liso', T);
  for (let i = 0; i < 6; i++) {
    const x = 7.75 + i * 0.21;
    caja(x, x + 0.13, 5.17, 5.3, 0.1, 0.28, 'liso', T2);
  }

  // beams under the overhanging upper floor
  for (let i = 0; i < 15; i++) {
    const x = 0.25 + i * 0.51;
    caja(x, x + 0.11, 5.06, 5.21, -0.22, x < 3.1 ? 2.4 : 1.32, 'liso', OSC);
  }

  // ---------- First floor right: long window and planter ----------
  madera(4.0, 6.45, 3.5, 4.95, 1.3, 0.65);
  madera(6.6, 8.85, 3.5, 4.95, 1.3, 0.65);
  caja(3.5, 9, 2.5, 3.3, 0.45, 1.32, 'liso', B);
  for (let i = 0; i < 18; i++) {
    const x = 3.6 + i * 0.295, h = 0.14 + 0.05 * ((i * 7) % 5);
    caja(x, x + 0.27, 3.27, 3.3 + h, 0.5 + 0.03 * (i % 3), 0.85, 'liso', i % 3 ? V : 0x65813f);
  }

  // ---------- Garage door ----------
  caja(3.6, 8.4, 0, 2.48, 0.94, 1.02, 'liso', WD);
  rejilla(3.68, 8.32, 0.06, 2.4, 16, 5, (a0, a1, y0, y1, i, j) => {
    caja(a0, a1, y0, y1, 0.9, 0.96, 'liso', (i + j) % 2 ? W : WL);
  }, {margenX: 0.025, margenY: 0.025});
  for (const x of [3.6, 5.12, 6.7, 8.3]) caja(x, x + 0.1, 0, 2.48, 0.87, 0.98, 'liso', WD);

  // ---------- Garden walls with U-shaped cuts ----------
  const altura = (t, H, us) => {
    for (const [c, r, d] of us) {
      const q = (t - c) / r;
      if (Math.abs(q) < 1) return H - d * Math.sqrt(1 - q * q);
    }
    return H;
  };
  for (let i = 0; i < 34; i++) {
    const x = i * 0.1, h = altura(x + 0.05, 2.0, [[1.7, 1.3, 1.45]]);
    caja(x, x + 0.1, 0, h, -1.2, -1.0, 'liso', B);
  }
  caja(0, 0.4, 2.0, 2.08, -1.24, -0.96, 'ladrillo', T);
  caja(3.0, 3.4, 2.0, 2.08, -1.24, -0.96, 'ladrillo', T);
  caja(3.25, 3.4, 0, 1.9, -1.05, 1, 'liso', B);
  caja(0, 0.15, 0, 2.0, -1.4, 0.02, 'liso', B);
  for (let i = 0; i < 30; i++) {
    const z = -1.4 + i * 0.08;
    const h = altura(z + 0.04, 2.3, [[-0.72, 0.42, 1.0], [0.3, 0.42, 1.0]]);
    caja(8.85, 9, 0, h, z, z + 0.08, 'liso', B);
    if (h < 2.29) caja(8.83, 9, h, h + 0.05, z, z + 0.08, 'liso', 0x55705a);
    else caja(8.82, 9, h, h + 0.07, z, z + 0.08, 'ladrillo', T);
  }
  // garden shrubs
  for (let i = 0; i < 7; i++) {
    const x = 0.3 + i * 0.4, h = 0.6 + 0.22 * ((i * 3) % 4);
    caja(x, x + 0.42, 0, h, -0.85 + 0.08 * (i % 3), -0.2, 'liso', i % 2 ? V : 0x5d7a3c);
  }

  // ---------- White scalloped fence and gates ----------
  const zf = -1.38;
  const postes = [0.02, 2.2, 4.4, 6.6, 8.9];
  for (const x of postes) caja(x, x + 0.08, 0, 2.75, zf - 0.03, zf + 0.05, 'metal', F);
  for (let k = 0; k < 4; k++) {
    const a = postes[k] + 0.04, b = postes[k + 1] + 0.04, n = 13;
    const top = u => 2.72 - 0.42 * Math.sin(Math.PI * Math.sqrt(u < 0.5 ? u * 2 : (1 - u) * 2) / 2);
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const x0 = a + (b - a) * u0, x1 = a + (b - a) * u1;
      cuad([x0, top(u0) - 0.05, zf], [x1, top(u1) - 0.05, zf], [x1, top(u1), zf], [x0, top(u0), zf], 'metal', F);
      if (i > 0) caja(x0 - 0.013, x0 + 0.013, 0.1, top(u0) + 0.06, zf - 0.013, zf + 0.013, 'metal', F);
    }
    for (const y of [0.1, 1.2, 2.05]) caja(a, b, y, y + 0.05, zf - 0.02, zf + 0.02, 'metal', F);
    const s = k % 2 ? [2.05, 0.12] : [0.12, 2.05];
    cuad([a, s[0], zf - 0.02], [b, s[1], zf - 0.02], [b, s[1] + 0.06, zf - 0.02], [a, s[0] + 0.06, zf - 0.02], 'metal', F);
  }

  // ---------- Main tiled gable roof ----------
  const ze = -0.65, zr = 6.4, zb = 13.5, ye = 8.28, yr = 10.4;
  inclinado(0, 9, ye, ze, yr, zr, 'liso', T);
  cuad([0, yr, zr], [9, yr, zr], [9, ye, zb], [0, ye, zb], 'liso', T);
  for (let i = 0; i < 36; i++) {
    const x = 0.03 + i * 0.25;
    const c = i % 3 === 0 ? 0xab6a4c : (i % 3 === 1 ? T2 : 0x8c5540);
    inclinado(x, x + 0.13, ye + 0.04, ze, yr + 0.04, zr, 'liso', c);
    cuad([x, yr + 0.04, zr], [x + 0.13, yr + 0.04, zr], [x + 0.13, ye + 0.04, zb], [x, ye + 0.04, zb], 'liso', c);
    caja(x, x + 0.15, 8.2, 8.34, -0.72, -0.5, 'liso', c);
  }
  caja(0, 9, yr - 0.08, yr + 0.1, zr - 0.13, zr + 0.13, 'liso', T2);
  // white gable walls
  for (const x of [0.01, 8.99]) {
    cuad([x, 8.2, ze + 0.1], [x, 8.2, zr], [x, yr, zr], [x, ye, ze + 0.1], 'liso', B);
    cuad([x, 8.2, zr], [x, 8.2, zb], [x, ye, zb], [x, yr, zr], 'liso', B);
  }
  // roof skylight with white kerb
  const yt = z => ye + (yr - ye) * (z - ze) / (zr - ze);
  caja(4.0, 4.12, 8.6, yt(4.2) + 0.15, 2.2, 4.2, 'liso', B);
  caja(6.38, 6.5, 8.6, yt(4.2) + 0.15, 2.2, 4.2, 'liso', B);
  caja(4.0, 6.5, 8.6, yt(4.2) + 0.15, 4.1, 4.2, 'liso', B);
  inclinado(4.12, 6.38, yt(2.2) + 0.09, 2.2, yt(4.1) + 0.09, 4.1, 'vidrio', 0x56646c);

  // ---------- Chimney ----------
  caja(7.9, 8.6, 9.2, 10.75, 4.4, 5.1, 'liso', B);
  caja(7.82, 8.68, 10.4, 10.48, 4.32, 5.18, 'liso', B2);
  pano('frente', 8.0, 8.2, 10.5, 10.72, 4.39, 'liso', OSC);
  pano('frente', 8.3, 8.5, 10.5, 10.72, 4.39, 'liso', OSC);
  pano('der', 4.5, 4.7, 10.5, 10.72, 8.61, 'liso', OSC);
  pano('der', 4.8, 5.0, 10.5, 10.72, 8.61, 'liso', OSC);
  caja(7.74, 8.76, 10.75, 10.87, 4.24, 5.26, 'liso', T2);
  caja(7.84, 8.66, 10.87, 11.05, 4.34, 5.16, 'liso', T);
  caja(8.0, 8.5, 11.05, 11.22, 4.5, 5.0, 'liso', T2);

  // ---------- Rear wing ----------
  caja(0, 3.5, 0, 5.2, 13.5, 23.45, 'liso', B2);
  cuad([0, 5.95, 13.5], [3.5, 5.3, 13.5], [3.5, 5.3, 23.45], [0, 5.95, 23.45], 'liso', T);
  cuad([0, 5.2, 23.44], [3.5, 5.2, 23.44], [3.5, 5.3, 23.44], [0, 5.95, 23.44], 'liso', B2);
  cuad([0.01, 5.2, 13.5], [0.01, 5.2, 23.45], [0.01, 5.95, 23.45], [0.01, 5.95, 13.5], 'liso', B2);
  cuad([3.49, 5.2, 13.5], [3.49, 5.2, 23.45], [3.49, 5.3, 23.45], [3.49, 5.3, 13.5], 'liso', T2);
  for (const y of [0.9, 3.6]) {
    ventana('fondo', 0.8, 2.7, y, y + 1.3, 23.45, {vidrio: G, marco: W, nx: 3, ny: 1});
    for (const z of [15, 18, 21]) {
      ventana('der', z, z + 1.5, y, y + 1.3, 3.5, {vidrio: G, marco: W, nx: 2, ny: 1});
    }
  }

  // ---------- Back facade ----------
  ventana('fondo', 4.3, 6.2, 0.1, 2.3, 13.5, {vidrio: G, marco: W, nx: 3, ny: 1});
  ventana('fondo', 6.8, 8.4, 0.9, 2.3, 13.5, {vidrio: G, marco: W, nx: 2, ny: 1});
  for (const y of [3.5, 6.1]) {
    ventana('fondo', 4.3, 6.2, y, y + 1.4, 13.5, {vidrio: G, marco: W, nx: 3, ny: 1});
    ventana('fondo', 6.8, 8.4, y, y + 1.4, 13.5, {vidrio: G, marco: W, nx: 2, ny: 1});
  }
  ventana('fondo', 1.0, 2.6, 6.3, 7.5, 13.5, {vidrio: G, marco: W, nx: 2, ny: 1});
}
