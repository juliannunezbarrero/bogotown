export const medidas = { ancho: 11.5, fondo: 19.1, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 8.6;
  const MURO = 0xd3cfc4, MURO2 = 0xc9c2b2, JUNTA = 0xe3e0d8, BLANCO = 0xf0f0f0, MARCO = 0xe9ebec;
  const OSC = 0x24303b, AZUL = 0x35506a;
  // The facade is oblique: point at x, height y, depth d behind the facade plane
  const F = (x, y, d) => [x, y, x / 11 + d];
  const B = (x, y, d) => [x, y, 18.1 + x / 11.5 + d];
  const R = (y, z) => [11 + 0.5 * (z - 1) / 18.1, y, z];
  const fp = (x0, x1, y0, y1, d, m, c) => cuad(F(x0, y0, d), F(x1, y0, d), F(x1, y1, d), F(x0, y1, d), m, c);
  const hz = (x0, x1, y, d0, d1, m, c) => cuad(F(x0, y, d0), F(x1, y, d0), F(x1, y, d1), F(x0, y, d1), m, c);
  const lat = (x, y0, y1, d0, d1, m, c) => cuad(F(x, y0, d0), F(x, y0, d1), F(x, y1, d1), F(x, y1, d0), m, c);
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    fp(x0, x1, y0, y1, d0, m, c);
    lat(x0, y0, y1, d0, d1, m, c);
    lat(x1, y0, y1, d0, d1, m, c);
    hz(x0, x1, y0, d0, d1, m, c);
    hz(x0, x1, y1, d0, d1, m, c);
  };

  // ---------- main volume ----------
  caja(0.02, 10.98, 0, 8.0, 5.2, 18.05, 'liso', MURO);
  pano('izq', 0, 18.1, 0, H, 0, 'liso', 0xd9d7d1);
  cuad(R(0, 1), R(0, 19.1), R(H, 19.1), R(H, 1), 'liso', MURO2);
  cuad(B(0, 0, 0), B(11.5, 0, 0), B(11.5, H, 0), B(0, H, 0), 'liso', MURO);

  // ---------- facade wall around the openings ----------
  const paredes = [
    [0, 11, 7.2, H],
    [0, 0.4, 5.3, 7.2], [4.1, 4.4, 5.3, 7.2], [10.5, 11, 5.3, 7.2],
    [0, 11, 4.7, 5.3],
    [0, 4.75, 4.5, 4.7], [6.3, 11, 4.5, 4.7],
    [0, 4.75, 3.05, 4.5], [6.3, 6.65, 3.05, 4.5], [10.2, 11, 3.05, 4.5],
    [0, 6.65, 2.75, 3.05], [10.2, 11, 2.75, 3.05],
    [0, 0.35, 0, 2.75], [4.5, 4.95, 0, 2.75], [6.4, 6.65, 0, 2.75], [10.2, 11, 0, 2.75]
  ];
  const hil = 0.41, larg = 1.25;
  for (const [a, b, c, d] of paredes) {
    fp(a, b, c, d, 0, 'liso', a >= 6.3 ? MURO2 : MURO);
    for (let k = 0; k * hil < H; k++) {
      const y = k * hil;
      if (y > c + 0.01 && y < d - 0.02) fp(a, b, y, y + 0.012, -0.008, 'liso', JUNTA);
      const lo = Math.max(y, c), hi = Math.min(y + hil, d);
      if (hi - lo < 0.05) continue;
      for (let i = 0; i < 10; i++) {
        const x = i * larg + (k % 3) * 0.42 + 0.15;
        if (x > a + 0.05 && x < b - 0.05) fp(x, x + 0.012, lo, hi, -0.008, 'liso', JUNTA);
      }
    }
  }
  // repainted white patch on the parapet
  fp(3.95, 4.65, 8.36, H, -0.014, 'liso', 0xf4f4f2);

  // ---------- upper windows ----------
  const hueco = (a, b, c, d, f) => {
    lat(a, c, d, 0, f, 'liso', 0xb9b4a8);
    lat(b, c, d, 0, f, 'liso', 0xb9b4a8);
    hz(a, b, c, 0, f, 'liso', 0xc9c5ba);
    hz(a, b, d, 0, f, 'liso', 0x99958b);
  };
  const cerco = (a, b, c, d, g) => {
    ob(a, b, c, c + g, 0.03, 0.15, 'metal', MARCO);
    ob(a, b, d - g, d, 0.03, 0.15, 'metal', MARCO);
    ob(a, a + g, c, d, 0.03, 0.15, 'metal', MARCO);
    ob(b - g, b, c, d, 0.03, 0.15, 'metal', MARCO);
  };
  const barH = (a, b, y) => ob(a, b, y - 0.025, y + 0.025, 0.04, 0.15, 'metal', MARCO);
  const barV = (x, c, d) => ob(x - 0.03, x + 0.03, c, d, 0.03, 0.15, 'metal', MARCO);
  const y0 = 5.3, y1 = 7.2;

  // left window: narrow / wide / narrow
  hueco(0.4, 4.1, y0, y1, 0.15);
  fp(0.4, 4.1, y0, y1, 0.15, 'vidrio', AZUL);
  cerco(0.4, 4.1, y0, y1, 0.05);
  barV(0.8, y0, y1);
  barV(3.6, y0, y1);
  barH(0.4, 4.1, 6.74);
  barH(0.4, 4.1, 6.26);
  barH(0.4, 0.8, 5.74);
  barH(3.6, 4.1, 5.8);
  ob(0.36, 4.14, y0 - 0.05, y0, -0.05, 0.05, 'liso', 0xe4e2dc);

  // right window, with the blue wave film
  hueco(4.4, 10.5, y0, y1, 0.15);
  fp(4.4, 5.4, y0, y1, 0.15, 'vidrio', AZUL);
  fp(5.4, 8.7, y0, y1, 0.15, 'vidrio', 0x3d7fc6);
  fp(8.7, 10.5, y0, y1, 0.15, 'vidrio', 0x3f6f9c);
  for (let r = 0; r < 7; r++) {
    const n = 22, w = 3.3 / n;
    const f = x => 5.62 + r * 0.21 + 0.045 * Math.sin(x * 5 + r * 0.9);
    for (let i = 0; i < n; i++) {
      const a = 5.4 + i * w, b = a + w;
      cuad(F(a, f(a), 0.138), F(b, f(b), 0.138), F(b, f(b) + 0.07, 0.138), F(a, f(a) + 0.07, 0.138),
        'liso', r % 2 ? 0x7fb4e2 : 0x5a9bd8);
    }
  }
  fp(5.4, 8.7, y0, 5.52, 0.138, 'liso', 0x2a5fc0);
  cerco(4.4, 10.5, y0, y1, 0.05);
  for (const x of [4.8, 7.4, 10.05]) barV(x, y0, y1);
  for (const y of [5.78, 6.26, 6.74]) barH(4.4, 10.5, y);
  ob(4.36, 10.54, y0 - 0.05, y0, -0.05, 0.05, 'liso', 0xe4e2dc);

  // ---------- small barred window above the door ----------
  hueco(4.75, 6.3, 3.05, 4.7, 0.15);
  fp(4.75, 6.3, 3.05, 4.7, 0.15, 'vidrio', OSC);
  cerco(4.75, 6.3, 3.05, 4.7, 0.05);
  for (const y of [3.38, 3.52, 3.78, 4.02, 4.26, 4.5]) barH(4.75, 6.3, y);
  ob(4.7, 6.35, 3.0, 3.05, -0.05, 0.05, 'liso', 0xe4e2dc);

  // ---------- garages: really recessed ----------
  const garaje = (a, b, h, f, piso) => {
    lat(a, 0, 1.2, 0, f, 'liso', 0x8b8a84);
    lat(b, 0, 1.2, 0, f, 'liso', 0x8b8a84);
    lat(a, 1.2, h, 0, f, 'liso', 0xc9bfa4);
    lat(b, 1.2, h, 0, f, 'liso', 0xc9bfa4);
    fp(a, b, 0, h, f, 'liso', 0xb8ae95);
    hz(a, b, h, 0, f, 'liso', 0xa39c89);
    hz(a, b, 0.02, 0, f, 'concreto', piso);
  };
  // left garage
  garaje(0.35, 4.5, 2.75, 3.5, 0x77756f);
  ob(0.35, 4.5, 2.35, 2.75, -0.03, 0.12, 'metal', BLANCO);
  ob(0.35, 0.5, 0, 2.35, -0.03, 0.12, 'metal', BLANCO);
  ob(4.33, 4.5, 0, 2.35, -0.03, 0.12, 'metal', BLANCO);
  fp(1.0, 3.6, 0.02, 1.95, 3.45, 'metal', 0x2b2527);
  for (let i = 1; i < 5; i++) fp(1.0 + i * 0.52, 1.03 + i * 0.52, 0.02, 1.95, 3.43, 'metal', 0x443c3e);
  ob(3.75, 3.85, 0.02, 2.75, 3.3, 3.5, 'metal', 0x9a968a);

  // right garage, taller, roller shutter half open
  garaje(6.65, 10.2, 4.5, 3.4, 0xc9a02c);
  ob(6.65, 10.2, 3.25, 4.5, 0.06, 0.16, 'metal', BLANCO);
  for (let y = 3.45; y < 4.45; y += 0.2) fp(6.7, 10.15, y, y + 0.02, 0.05, 'metal', 0xc4c6c8);
  ob(6.65, 10.2, 4.42, 4.5, -0.03, 0.1, 'metal', BLANCO);
  ob(6.65, 6.73, 0, 4.5, -0.02, 0.1, 'metal', BLANCO);
  ob(10.12, 10.2, 0, 4.5, -0.02, 0.1, 'metal', BLANCO);
  fp(8.0, 9.5, 0.02, 2.9, 3.36, 'metal', 0x2c2a2d);
  fp(6.95, 7.5, 1.9, 2.6, 3.36, 'metal', 0x26282b);

  // ---------- white pedestrian door ----------
  hueco(4.95, 6.4, 0, 2.75, 0.12);
  fp(4.95, 6.4, 0, 2.75, 0.12, 'metal', 0xececef);
  ob(4.95, 5.02, 0, 2.75, 0, 0.12, 'metal', BLANCO);
  ob(6.33, 6.4, 0, 2.75, 0, 0.12, 'metal', BLANCO);
  ob(4.95, 6.4, 2.67, 2.75, 0, 0.12, 'metal', BLANCO);
  for (let i = 1; i < 9; i++) fp(5.02, 6.33, i * 0.3, i * 0.3 + 0.02, 0.11, 'metal', 0xc9c9cf);
  ob(5.07, 5.14, 1.05, 1.25, 0.06, 0.12, 'metal', 0x55585c);
  fp(5.98, 6.24, 1.85, 2.2, 0.1, 'liso', 0xf8f8f8);
  fp(6.02, 6.2, 1.93, 2.12, 0.095, 'liso', 0x4a5a86);
  fp(6.0, 6.14, 2.32, 2.46, 0.1, 'liso', 0x9cc65a);

  // ---------- signs ----------
  const octo = (x, y, r, d, c) => {
    const k = r * 0.414;
    cuad(F(x - k, y - r, d), F(x + k, y - r, d), F(x + r, y - k, d), F(x - r, y - k, d), 'liso', c);
    fp(x - r, x + r, y - k, y + k, d, 'liso', c);
    cuad(F(x - r, y + k, d), F(x + r, y + k, d), F(x + k, y + r, d), F(x - k, y + r, d), 'liso', c);
  };
  octo(4.62, 2.9, 0.14, -0.02, 0xb3262b);
  octo(4.62, 2.9, 0.115, -0.026, 0x1c1a1b);
  aviso('frente', 4.53, 4.71, 2.85, 2.95, 4.53 / 11 - 0.032, 'G4S', {fondo: 0x1c1a1b, tinta: 0xffffff});
  aviso('frente', 5.38, 5.68, 2.82, 2.95, 5.38 / 11 - 0.02, '155-23', {fondo: 0x2b8069, tinta: 0xffffff});
  fp(5.71, 6.08, 2.82, 2.95, -0.02, 'liso', 0xf6f6f6);
  fp(5.72, 5.81, 2.83, 2.94, -0.026, 'liso', 0xc8323a);
  aviso('frente', 4.56, 4.88, 2.08, 2.26, 4.56 / 11 - 0.02, '29', {fondo: 0x3f9b52, tinta: 0xffffff});
  ob(4.58, 4.86, 1.76, 1.98, -0.05, 0, 'liso', 0xe2e1dc);
  // faint remains of old lettering
  for (const x of [3.75, 3.95, 4.15, 4.36]) fp(x, x + 0.015, 2.8, 3.02, -0.012, 'liso', 0x8f8b82);

  // ---------- security camera on its curved arm ----------
  ob(6.38, 6.46, 4.6, 4.85, -0.08, 0, 'metal', 0x26282b);
  ob(6.4, 6.44, 4.8, 5.25, -0.07, -0.03, 'metal', 0x26282b);
  const arco = [[0.05, 5.25], [0.12, 5.4], [0.26, 5.48], [0.42, 5.46], [0.55, 5.36]];
  for (let i = 0; i < 4; i++) {
    const [a, h0] = arco[i], [b, h1] = arco[i + 1];
    cuad(F(6.4, h0, -a), F(6.44, h0, -a), F(6.44, h1, -b), F(6.4, h1, -b), 'metal', 0x26282b);
    cuad(F(6.42, h0 - 0.03, -a), F(6.42, h0 + 0.03, -a), F(6.42, h1 + 0.03, -b), F(6.42, h1 - 0.03, -b), 'metal', 0x26282b);
  }
  ob(6.34, 6.5, 5.24, 5.38, -0.64, -0.48, 'liso', 0xf2f2f2);
  ob(6.37, 6.47, 5.14, 5.24, -0.61, -0.51, 'vidrio', 0x15181c);

  // ---------- roof and parapet ----------
  cuad([0, 8.02, 0], [11, 8.02, 1], [11.5, 8.02, 19.1], [0, 8.02, 18.1], 'concreto', 0x8f8d87);
  ob(0, 11, 8.02, H + 0.03, 0.01, 0.2, 'liso', MURO);
  ob(0, 11, H, H + 0.05, -0.02, 0.22, 'liso', 0xdedbd3);
  caja(0, 0.18, 8.02, H, 0.05, 18.05, 'liso', 0xd2cfc7);
  cuad([10.82, 8.02, 1.1], [11.3, 8.02, 19.05], [11.3, H, 19.05], [10.82, H, 1.1], 'liso', MURO2);
  cuad([10.82, H, 1.1], [11, H, 1], [11.5, H, 19.1], [11.3, H, 19.05], 'liso', 0xd2cfc7);
  cuad(B(0, 8.02, -0.2), B(11.3, 8.02, -0.2), B(11.3, H, -0.2), B(0, H, -0.2), 'liso', MURO);
  cuad(B(0, H, -0.2), B(11.3, H, -0.2), B(11.5, H, 0), B(0, H, 0), 'liso', 0xd2cfc7);
  // low-pitched metal roof just showing over the parapet
  const zf = 1.4, zb = 17.7;
  inclinado(4.9, 5.5, 8.72, zf, 8.72, zb, 'metal', 0xc9cccd);
  cuad([0.3, 8.05, zf], [4.9, 8.72, zf], [4.9, 8.72, zb], [0.3, 8.05, zb], 'metal', 0xb4b8ba);
  cuad([5.5, 8.72, zf], [10.7, 8.05, zf], [10.7, 8.05, zb], [5.5, 8.72, zb], 'metal', 0xb4b8ba);
  for (const z of [zf, zb]) {
    cuad([0.3, 8.02, z], [10.7, 8.02, z], [5.5, 8.72, z], [4.9, 8.72, z], 'metal', 0xe6e7e7);
  }

  // ---------- back facade (inferred) ----------
  const ventB = (a, b, c, d) => {
    cuad(B(a - 0.07, c - 0.07, 0.01), B(b + 0.07, c - 0.07, 0.01), B(b + 0.07, d + 0.07, 0.01), B(a - 0.07, d + 0.07, 0.01), 'metal', MARCO);
    const m = (a + b) / 2;
    cuad(B(a, c, 0.02), B(m - 0.03, c, 0.02), B(m - 0.03, d, 0.02), B(a, d, 0.02), 'vidrio', AZUL);
    cuad(B(m + 0.03, c, 0.02), B(b, c, 0.02), B(b, d, 0.02), B(m + 0.03, d, 0.02), 'vidrio', AZUL);
  };
  for (const x of [1.2, 4.7, 8.2]) {
    ventB(x, x + 2.0, 5.6, 7.0);
    ventB(x, x + 2.0, 2.2, 3.4);
  }
}
