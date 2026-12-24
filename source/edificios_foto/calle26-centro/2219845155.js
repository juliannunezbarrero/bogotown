export const medidas = { ancho: 13, fondo: 14, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d5cf, BLANCO2 = 0xc9c8c1, SUCIO = 0x9a9890, CONC = 0xa39d90;
  const MORADO = 0x3d3174, NEGRO = 0x17171a, VID = 0x3d464c, MARCO = 0x77777a;
  const AMAR = 0xcdbb78, MURO = 0xcfccc0, AZUL = 0x5675b0;

  // ---------- volumes ----------
  caja(0, 13, 0, 4.0, 0, 5.2, 'liso', MURO);                 // street wall and low shed
  caja(0, 2.3, 0, 8.4, 5, 13.8, 'concreto', BLANCO);         // left low part
  caja(2.3, 6.3, 0, 9.6, 5, 13.8, 'concreto', BLANCO);       // tall central block
  caja(6.3, 9.3, 0, 7.75, 5, 13.8, 'concreto', BLANCO);      // right lower part
  caja(6.3, 9.3, 7.7, 8.6, 5.25, 13.8, 'concreto', SUCIO);   // stained upper parapet
  caja(9.3, 13, 0, 8.7, 4.5, 13.8, 'liso', BLANCO);          // right wing

  // ---------- roofs ----------
  techo(0, 13, 0, 5, 4.01, 'concreto', 0x85827a);
  techo(0.15, 2.3, 5.15, 13.65, 8.41, 'concreto', 0x827f77);
  techo(2.45, 6.15, 5.15, 13.65, 9.61, 'concreto', 0x827f77);
  techo(6.3, 9.3, 5.4, 13.65, 8.61, 'concreto', 0x827f77);
  // parapet caps
  caja(0, 2.3, 8.4, 8.48, 5, 5.15, 'concreto', SUCIO);
  caja(2.3, 6.3, 9.6, 9.7, 5, 5.15, 'concreto', SUCIO);
  caja(2.3, 2.45, 9.6, 9.7, 5.15, 13.8, 'concreto', SUCIO);
  caja(6.15, 6.3, 9.6, 9.7, 5.15, 13.8, 'concreto', SUCIO);
  caja(6.3, 9.3, 8.6, 8.68, 5.25, 5.4, 'concreto', 0x7d7b74);
  // pitched roof of the right wing
  caja(9.3, 13, 8.58, 8.72, 4.35, 4.6, 'liso', BLANCO2);
  inclinado(9.3, 13, 8.72, 4.35, 9.5, 9, 'liso', 0x8a7468);
  inclinado(9.3, 13, 9.5, 9, 8.7, 13.8, 'liso', 0x8a7468);
  for (const x of [9.3, 13])
    cuad([x, 8.7, 4.5], [x, 9.5, 9], [x, 8.7, 13.8], [x, 8.7, 9], 'concreto', BLANCO2);

  // ochre side of the tall block
  pano('izq', 5, 13.8, 8.42, 9.6, 2.285, 'concreto', 0xb7a272);

  // ---------- weathering and ledges ----------
  pano('frente', 0, 2.3, 8.05, 8.4, 4.985, 'concreto', 0xb0aea6);
  pano('frente', 2.3, 6.3, 9.35, 9.6, 4.985, 'concreto', 0xb0aea6);
  pano('frente', 4.3, 5.1, 8.5, 9.35, 4.985, 'concreto', 0xc3c1b9);
  caja(0, 9.3, 6.38, 6.45, 4.93, 5.05, 'concreto', 0xb5b3ab);
  caja(6.3, 9.3, 7.7, 7.8, 4.92, 5.3, 'concreto', 0xb0aea6);
  for (let i = 0; i < 9; i++) {
    const x = 6.45 + i * 0.31, h = 0.15 + ((i * 5) % 4) * 0.1;
    pano('frente', x, x + 0.13, 8.6 - h, 8.6, 5.235, 'concreto', 0x74726c);
  }
  // downpipes
  caja(4.93, 5.0, 6.4, 8.35, 4.92, 5.02, 'metal', 0xb9b8b2);
  caja(5.07, 5.12, 6.4, 8.2, 4.93, 5.02, 'metal', 0xa5a49e);
  caja(4.82, 5.0, 8.3, 8.38, 4.92, 5.02, 'metal', 0x8d8c86);
  caja(2.42, 2.48, 6.4, 8.4, 4.94, 5.02, 'metal', 0xb0afa8);
  caja(9.18, 9.26, 4, 6.7, 4.9, 5.02, 'metal', 0xc4b9a4);
  caja(12.88, 12.96, 4, 8.6, 4.4, 4.52, 'metal', 0xc9c8c2);

  // ---------- windows of the set-back building ----------
  const v = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: ny});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.08, p + 0.02, 'concreto', 0xaaa89f);
  };
  v(0.47, 1.65, 7.12, 7.7, 5, 3, 1);
  v(2.62, 3.48, 7.22, 7.6, 5, 2, 1);
  v(3.75, 4.65, 7.0, 7.62, 5, 2, 1);
  v(5.35, 6.2, 7.0, 7.62, 5, 2, 1);
  v(3.5, 4.08, 8.95, 9.5, 5, 2, 1);
  v(7.3, 8.45, 8.0, 8.28, 5.25, 3, 1);
  v(2.55, 3.15, 5.45, 5.95, 5, 2, 1);
  v(0.6, 1.5, 5.4, 5.95, 5, 2, 1);
  v(6.72, 7.22, 5.3, 6.08, 5, 1, 1);
  v(8.3, 9.05, 5.55, 6.08, 5, 3, 1);
  // right wing: two window columns
  for (const y of [5.3, 7.15]) {
    ventana('frente', 10.55, 11.45, y, y + 1.05, 4.5, {vidrio: VID, marco: 0xd8d8d4, grosor: 0.06, nx: 2, ny: 2});
    ventana('frente', 11.95, 12.7, y + 0.35, y + 0.95, 4.5, {vidrio: VID, marco: 0xd8d8d4, grosor: 0.06, nx: 2, ny: 1});
    caja(10.45, 11.55, y - 0.09, y, 4.4, 4.52, 'liso', BLANCO2);
    caja(11.87, 12.78, y + 0.27, y + 0.35, 4.4, 4.52, 'liso', BLANCO2);
  }

  // back facade
  rejilla(0.5, 12.5, 0.6, 8.2, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.7});

  // satellite dish and antenna
  caja(10.0, 10.05, 8.7, 9.3, 4.6, 4.65, 'metal', 0x55565a);
  for (let i = 0; i < 4; i++) {
    const p = k => {
      const t = k * Math.PI / 4;
      return [10.02 + 0.3 * Math.cos(t), 9.3 + 0.3 * Math.sin(t), 4.58 + 0.08 * Math.sin(t)];
    };
    cuad([10.02, 9.3, 4.6], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'metal', 0x6c6e70);
  }
  caja(8.9, 8.94, 8.6, 9.35, 5.3, 5.34, 'metal', 0x4a4a4a);
  caja(8.68, 9.16, 9.2, 9.23, 5.3, 5.34, 'metal', 0x4a4a4a);

  // ---------- purple shed fronts behind the street wall ----------
  const cobertizo = (x0, x1, h0, h1) => {
    const z = 0.5;
    cuad([x0, 3.95, z], [x1, 3.95, z], [x1, h1, z], [x0, h0, z], 'liso', MORADO);
    cuad([x0, h0, z], [x1, h1, z], [x1, h1, 5], [x0, h0, 5], 'metal', 0x77757a);
    cuad([x1, 3.95, z], [x1, 3.95, 5], [x1, h1, 5], [x1, h1, z], 'liso', MORADO);
    cuad([x0, 3.95, z], [x0, 3.95, 5], [x0, h0, 5], [x0, h0, z], 'liso', MORADO);
    cuad([x0, h0 - 0.08, z - 0.03], [x1, h1 - 0.08, z - 0.03], [x1, h1 + 0.02, z - 0.03], [x0, h0 + 0.02, z - 0.03], 'liso', 0x2a2350);
    // razor wire
    const n = Math.round((x1 - x0) / 0.24), d = (x1 - x0) / n, w = 0.012;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d;
      const ya = h0 + (h1 - h0) * i / n, yb = h0 + (h1 - h0) * (i + 1) / n;
      cuad([a, ya, z], [a + 2 * w, ya, z], [b, yb + 0.3, z], [b - 2 * w, yb + 0.3, z], 'metal', 0x8b8c8e);
      cuad([a, ya + 0.3, z], [a + 2 * w, ya + 0.3, z], [b, yb, z], [b - 2 * w, yb, z], 'metal', 0x8b8c8e);
    }
  };
  cobertizo(0, 3.5, 4.5, 4.5);
  cobertizo(3.5, 7.3, 4.2, 4.95);
  cobertizo(7.3, 10.9, 4.6, 5.2);
  // mural colours on the purple fronts
  cuad([0.3, 4.05, 0.46], [1.5, 4.05, 0.46], [1.2, 4.4, 0.46], [0.6, 4.35, 0.46], 'liso', 0xc4654a);
  cuad([1.7, 4.05, 0.46], [2.6, 4.05, 0.46], [2.4, 4.38, 0.46], [1.9, 4.35, 0.46], 'liso', 0x4f9c9a);
  cuad([8.7, 4.1, 0.46], [9.7, 4.1, 0.46], [9.6, 4.8, 0.46], [8.9, 4.7, 0.46], 'liso', 0xb8685c);
  cuad([9.85, 4.1, 0.46], [10.7, 4.1, 0.46], [10.65, 4.98, 0.46], [9.95, 4.9, 0.46], 'liso', 0x86b9bd);

  // ---------- street wall: columns, beam, plinth ----------
  caja(0, 13, 3.62, 4.0, -0.1, 0.1, 'concreto', CONC);
  caja(0, 13, 4.0, 4.08, -0.2, 0.3, 'concreto', 0x6f6b63);
  caja(0, 13, 0, 0.12, -0.05, 0.05, 'concreto', 0x77736a);
  for (const c of [3.5, 7.4, 11.3]) {
    caja(c - 0.19, c + 0.19, 0, 4.0, -0.24, 0.1, 'concreto', 0xb5b1a8);
    caja(c - 0.2, c + 0.2, 0.55, 1.9, -0.25, 0, 'liso', 0xd0cfcd);
    caja(c - 0.22, c + 0.22, 3.85, 4.2, -0.27, 0.15, 'concreto', 0x8c877c);
    caja(c - 0.2, c + 0.2, 0, 0.3, -0.255, 0, 'concreto', 0x6d6962);
  }

  // ---------- murals ----------
  const trazo = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const l = Math.hypot(bx - ax, by - ay) || 1;
      const ux = (bx - ax) / l * w / 2, uy = (by - ay) / l * w / 2;
      cuad([ax - ux - uy, ay - uy + ux, z], [ax - ux + uy, ay - uy - ux, z],
           [bx + ux + uy, by + uy - ux, z], [bx + ux - uy, by + uy + ux, z], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, t0, t1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (t0 + (t1 - t0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  // perforated block panels
  const calado = (x0, x1, y0, y1, nx, ny, col) => {
    pano('frente', x0, x1, y0, y1, -0.025, 'liso', 0x34332f);
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      if ((i + j) % 2) continue;
      const a = x0 + i * dx, b = y0 + j * dy;
      pano('frente', a, a + dx, b, b + dy, -0.04, 'liso', col((i + 0.5) / nx, (j + 0.5) / ny));
    }
  };
  const CLARO = 0xd9d7ce;

  // bay 1: big black letter D
  pano('frente', 0, 0.45, 0.5, 2.8, -0.01, 'ladrillo', AMAR);
  pano('frente', 2.65, 3.0, 0.8, 2.5, -0.01, 'ladrillo', AMAR);
  trazo([[0.12, 3.25], [0.7, 3.3], [2.6, 3.35], [3.0, 3.05], [3.08, 2.2], [3.0, 1.3], [2.6, 0.62], [1.9, 0.38], [0.6, 0.32]], 0.4, NEGRO, -0.018);
  calado(0.35, 2.85, 0.78, 3.15, 20, 24, u => (u > 0.4 && u < 0.72) ? CLARO : 0x131315);
  pano('frente', 0.42, 2.9, 0.65, 0.78, -0.045, 'liso', 0xe4e3df);

  // bay 2: black arch
  pano('frente', 3.7, 4.25, 0.5, 2.9, -0.01, 'ladrillo', AMAR);
  pano('frente', 6.75, 7.15, 0.6, 2.4, -0.01, 'ladrillo', 0xd3c591);
  trazo(arco(5.5, 2.6, 1.42, 0.8, 0, 180, 10), 0.36, NEGRO, -0.018);
  calado(4.25, 6.75, 0.85, 3.1, 20, 23, (u, w) => (u > 0.2 && u < 0.38 && w > 0.45) || u > 0.86 || u < 0.08 ? 0x1c1c1e : CLARO);
  trazo([[4.95, 1.85], [4.6, 1.95], [4.45, 1.65], [4.85, 1.4], [4.75, 1.1], [4.1, 1.05]], 0.14, NEGRO, -0.06);
  trazo(arco(5.45, 1.5, 0.35, 0.5, 0, 360, 10), 0.14, NEGRO, -0.06);
  trazo([[5.95, 1.0], [6.2, 2.0], [6.5, 1.0], [6.95, 1.1]], 0.14, NEGRO, -0.06);
  trazo([[6.05, 1.4], [6.4, 1.4]], 0.12, NEGRO, -0.06);
  for (let i = 0; i < 4; i++)
    trazo(arco(4.5 + i * 0.55, 0.5, 0.26, 0.27, 30, 330, 7), 0.05, AZUL, -0.055);

  // bay 3: tagged light panel
  calado(8.05, 10.65, 0.95, 3.1, 20, 22, (u, w) => w > 0.8 ? 0xb9b4a8 : 0xcfcdc5);
  aviso('frente', 9.75, 10.75, 3.18, 3.55, -0.03, 'LOVE', {fondo: MURO, tinta: NEGRO});
  aviso('frente', 8.1, 9.3, 3.2, 3.52, -0.03, 'KRTZ', {fondo: MURO, tinta: 0x55555c});
  trazo([[8.1, 2.6], [8.1, 1.65]], 0.13, NEGRO, -0.06);
  trazo([[8.65, 2.6], [8.12, 2.1], [8.75, 1.65]], 0.13, NEGRO, -0.06);
  trazo([[8.85, 1.65], [9.15, 2.55], [9.5, 1.65]], 0.13, NEGRO, -0.06);
  trazo([[8.98, 2.0], [9.35, 2.0]], 0.11, NEGRO, -0.06);
  trazo(arco(10.1, 2.1, 0.42, 0.45, 0, 360, 10), 0.13, NEGRO, -0.06);
  trazo([[8.0, 0.55], [8.2, 1.45], [8.5, 0.9], [8.8, 1.45], [8.95, 0.55]], 0.14, NEGRO, -0.06);
  trazo(arco(9.4, 1.0, 0.32, 0.42, 0, 360, 9), 0.14, NEGRO, -0.06);
  trazo([[9.95, 1.45], [9.95, 0.55]], 0.14, NEGRO, -0.06);
  trazo([[10.5, 1.45], [9.98, 1.0], [10.6, 0.75], [11.0, 0.85]], 0.14, NEGRO, -0.06);
  trazo([[7.7, 0.4], [8.3, 0.5], [9.2, 0.35]], 0.06, 0x9a8c3f, -0.055);

  // bay 4: start of the letter E/F
  calado(11.8, 13, 0.9, 3.05, 10, 22, (u, w) => (u < 0.38 || w > 0.8 || (w > 0.42 && w < 0.6)) ? 0x18181a : CLARO);
  for (let i = 0; i < 3; i++)
    trazo(arco(11.95 + i * 0.36, 0.52, 0.19, 0.26, 20, 320, 6), 0.05, 0x7fb0c4, -0.055);
  trazo([[11.56, 2.2], [11.72, 2.0], [11.56, 1.8], [11.72, 1.6]], 0.03, NEGRO, -0.03);
}
