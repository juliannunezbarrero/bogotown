export const medidas = { ancho: 12.7, fondo: 11.9, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.7, B = 11.8;
  const NEGRO = 0x1b181d, BLANCO = 0xd9d9d6, GRIS = 0x8b8a86, AZUL = 0x1c2250, AZUL2 = 0x2a3268;
  const ROJO = 0xb83a34, VIGA = 0x6e2a30, VID = 0x59656d, BARRA = 0xc9cbc8, TEJA = 0x5d5e58;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.1, 0.4, B, 'concreto', 0xb9b7b0);
  caja(0, W, 3.1, 6.05, 0.3, B, 'concreto', GRIS);
  caja(0, W, 3.1, 6.05, 0, 0.3, 'liso', NEGRO);
  // ground floor front wall, leaving the two shutters recessed
  caja(0, 4.1, 0, 3.1, 0.2, 0.4, 'liso', BLANCO);
  caja(6.95, 9.15, 0, 3.1, 0.2, 0.4, 'liso', BLANCO);
  caja(12.2, W, 0, 3.1, 0.2, 0.4, 'liso', BLANCO);
  caja(4.1, 6.95, 2.95, 3.1, 0.2, 0.4, 'liso', NEGRO);
  caja(9.15, 12.2, 2.98, 3.1, 0.2, 0.4, 'liso', NEGRO);
  // dark base line
  pano('frente', 2.2, 4.1, 0, 0.06, 0.19, 'liso', 0x55534f);
  pano('frente', 6.95, 7.22, 0, 0.06, 0.19, 'liso', 0x55534f);
  pano('frente', 8.2, 9.15, 0, 0.06, 0.19, 'liso', 0x55534f);

  // ---------- roller shutters ----------
  const persiana = (a0, a1, h) => {
    pano('frente', a0, a1, 0, h, 0.39, 'metal', AZUL);
    const n = 26, d = h / n;
    for (let i = 0; i < n; i++)
      caja(a0 + 0.04, a1 - 0.04, i * d + 0.015, (i + 1) * d - 0.025, 0.355, 0.4, 'liso', i % 2 ? AZUL : 0x20275a);
    caja(a0, a0 + 0.05, 0, h, 0.32, 0.4, 'metal', AZUL2);
    caja(a1 - 0.05, a1, 0, h, 0.32, 0.4, 'metal', AZUL2);
  };
  persiana(4.1, 6.95, 2.95);
  persiana(9.15, 12.2, 2.98);

  // ---------- staggered security grilles ----------
  const reja = (a0, a1, y0, y1, p, nx, ny) => {
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny, t = 0.011;
    for (let i = 1; i < nx; i++)
      caja(a0 + i * dx - t, a0 + i * dx + t, y0, y1, p - 0.05, p, 'liso', BARRA);
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const y = y0 + (j + (i % 2 ? 0.3 : 0.8)) * dy;
        caja(a0 + i * dx, a0 + (i + 1) * dx, y - t, y + t, p - 0.045, p, 'liso', BARRA);
      }
  };
  const ventReja = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.07});
    reja(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, p, nx, ny);
  };

  // ---------- upper floor windows ----------
  ventReja(0.2, 2.97, 3.7, 5.6, 0, 13, 4);
  ventReja(3.7, 6.55, 3.75, 5.65, 0, 14, 4);
  ventReja(7.9, 11.8, 3.68, 5.65, 0, 18, 4);
  // red beams above them
  caja(0.1, 3.1, 5.64, 5.76, -0.14, 0, 'liso', VIGA);
  caja(3.6, 6.65, 5.69, 5.81, -0.14, 0, 'liso', VIGA);
  caja(7.8, 11.9, 5.69, 5.81, -0.14, 0, 'liso', VIGA);
  // joint between the two modules
  caja(7.24, 7.3, 3.1, 6.05, -0.03, 0, 'liso', 0x0f0d11);

  // ---------- window graphics ----------
  const disco = (cx, cy, r, p, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const c0 = Math.max(0.03, Math.cos(t0)) * r, c1 = Math.max(0.03, Math.cos(t1)) * r;
      const s0 = Math.sin(t0) * r, s1 = Math.sin(t1) * r;
      cuad([cx - c0, cy + s0, p], [cx + c0, cy + s0, p], [cx + c1, cy + s1, p], [cx - c1, cy + s1, p], 'liso', col);
    }
  };
  const arco = (cx, cy, r, g, t0, t1, n, p, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad([cx + Math.cos(a) * r, cy + Math.sin(a) * r, p],
           [cx + Math.cos(a) * (r - g), cy + Math.sin(a) * (r - g), p],
           [cx + Math.cos(b) * (r - g), cy + Math.sin(b) * (r - g), p],
           [cx + Math.cos(b) * r, cy + Math.sin(b) * r, p], 'liso', col);
    }
  };
  const PI = Math.PI;
  disco(1.02, 4.85, 0.64, -0.06, ROJO);
  aviso('frente', 0.3, 0.72, 4.85, 5.45, -0.068, '精', {fondo: ROJO, tinta: 0xf2f0ec});
  aviso('frente', 0.3, 0.72, 4.22, 4.82, -0.068, '神', {fondo: ROJO, tinta: 0xf2f0ec});
  // kicking figure
  cuad([0.85, 4.25, -0.069], [1.0, 4.25, -0.069], [1.25, 4.9, -0.069], [1.05, 4.95, -0.069], 'liso', 0x17151a);
  cuad([1.0, 4.7, -0.069], [1.1, 4.95, -0.069], [1.6, 5.05, -0.069], [1.6, 4.95, -0.069], 'liso', 0x17151a);
  aviso('frente', 0.95, 2.88, 5.08, 5.5, -0.072, 'ESCUELA DE', {fondo: 0x7b858a, tinta: 0x121214});
  aviso('frente', 3.95, 6.2, 5.12, 5.54, -0.068, 'KARATE-DO', {fondo: 0x7b858a, tinta: 0x121214});
  // tiger emblem
  const ex = 10.72, ey = 4.62, TI = 0x15161a;
  arco(ex, ey, 0.92, 0.07, 0, 2 * PI, 28, -0.06, TI);
  arco(ex - 0.1, ey + 0.1, 0.62, 0.07, 0.3, 3.6, 12, -0.06, TI);
  arco(ex + 0.1, ey - 0.15, 0.55, 0.06, 2.6, 6.0, 12, -0.06, TI);
  arco(ex + 0.05, ey + 0.1, 0.36, 0.07, -0.6, 2.8, 9, -0.06, TI);
  arco(ex - 0.2, ey - 0.2, 0.3, 0.06, 1.2, 5.2, 9, -0.06, TI);
  arco(ex + 0.35, ey - 0.1, 0.27, 0.06, -1.8, 1.8, 8, -0.06, TI);
  // contact details
  const con = [['319 376 98 97', 4.22, 0x3f9a58], ['Seishin Dojo', 3.99, 0x2c4f8c], ['dseishin', 3.76, 0xc0603f]];
  for (const [t, y, c] of con) {
    pano('frente', 8.14, 8.32, y + 0.01, y + 0.19, -0.065, 'liso', c);
    aviso('frente', 8.38, t.length > 9 ? 9.6 : 9.1, y, y + 0.2, -0.065, t, {fondo: 0x59636a, tinta: 0xf4f4f2});
  }

  // ---------- ALCIRAUTOS sign ----------
  const F = 0x1b2a2b;
  caja(0.55, 7.2, 3.0, 4.1, -0.3, 0, 'liso', F);
  aviso('frente', 0.6, 1.36, 3.08, 4.04, -0.31, 'CSA', {fondo: F, tinta: 0xb9cbe0});
  aviso('frente', 1.42, 5.0, 3.85, 4.05, -0.31, 'CENTRO DE SERVICIO AUTOMOTRIZ', {fondo: F, tinta: 0xf0f0f0});
  aviso('frente', 1.42, 5.0, 3.33, 3.83, -0.31, 'ALCIRAUTOS', {fondo: F, tinta: 0x6f9fdc});
  aviso('frente', 1.42, 4.45, 3.06, 3.29, -0.31, 'alcirautos csa  alcirautos_csa', {fondo: F, tinta: 0xf0f0f0});
  aviso('frente', 4.55, 7.12, 3.06, 3.29, -0.31, '310 677 5669 - 321 247 0693', {fondo: F, tinta: 0xf0f0f0});
  aviso('frente', 5.2, 7.0, 3.92, 4.06, -0.31, 'NUESTROS SERVICIOS', {fondo: F, tinta: 0xf0f0f0});
  const serv = [['ELECTRICIDAD', 'MOTORES'], ['SINCRONIZACIÓN', 'CAJAS'], ['FULL INJECTION', 'FRENOS'],
                ['SERVICIO DE SCANNER', 'SUSPENSIÓN'], ['REVISIÓN PREVENTIVA', 'TECNOMECÁNICA']];
  serv.forEach((s, i) => {
    const y = 3.8 - i * 0.11;
    aviso('frente', 5.1, 6.15, y, y + 0.1, -0.31, s[0], {fondo: F, tinta: 0xd8dcdc});
    aviso('frente', 6.25, 7.12, y, y + 0.1, -0.31, s[1], {fondo: F, tinta: 0xd8dcdc});
  });

  // ---------- dojo entrance, left ----------
  caja(0.06, 2.14, 2.26, 2.82, 0.14, 0.2, 'liso', 0xe4dfd8);
  aviso('frente', 0.1, 1.6, 2.54, 2.79, 0.13, 'SEISHIN JKA DOJO', {fondo: 0xe4dfd8, tinta: 0x8f2320});
  aviso('frente', 0.4, 1.6, 2.31, 2.52, 0.13, 'Karate-Do Shotokan', {fondo: 0xe4dfd8, tinta: 0x2a2526});
  disco(1.86, 2.55, 0.22, 0.13, ROJO);
  pano('frente', 0.08, 0.98, 0, 2.12, 0.19, 'liso', 0x17171a);
  caja(1.02, 2.0, 0.05, 2.12, 0.15, 0.2, 'liso', 0xe2e0d8);
  disco(1.7, 1.72, 0.17, 0.14, ROJO);
  cuad([1.15, 0.3, 0.14], [1.2, 0.3, 0.14], [1.6, 1.15, 0.14], [1.52, 1.18, 0.14], 'liso', 0x9a9a92);
  cuad([1.5, 0.25, 0.14], [1.56, 0.25, 0.14], [1.85, 0.95, 0.14], [1.78, 0.98, 0.14], 'liso', 0x9a9a92);
  pano('frente', 2.03, 2.14, 0.95, 2.12, 0.19, 'liso', 0x17171a);

  // ---------- ground floor windows and door ----------
  ventReja(2.5, 3.26, 0.9, 2.2, 0.2, 4, 3);
  ventReja(3.26, 4.02, 0.9, 2.2, 0.2, 4, 3);
  ventReja(2.5, 3.26, 2.2, 2.95, 0.2, 4, 2);
  ventReja(3.26, 4.02, 2.2, 2.95, 0.2, 4, 2);
  pano('frente', 3.82, 3.96, 1.4, 1.62, 0.12, 'liso', 0x3560a8);
  pano('frente', 3.5, 3.78, 1.72, 1.85, 0.12, 'liso', 0xe8e8e8);

  caja(7.22, 8.15, 0.04, 2.25, 0.14, 0.2, 'liso', 0xe3e3e0);
  ventReja(7.38, 8.0, 0.62, 2.12, 0.14, 4, 4);
  for (let i = 0; i < 6; i++)
    pano('frente', 7.42 + i * 0.1, 7.44 + i * 0.1, 0.12, 0.52, 0.135, 'liso', 0xb4b4b0);
  caja(8.05, 8.1, 1.0, 1.16, 0.08, 0.14, 'metal', 0x77777a);
  ventReja(7.22, 8.15, 2.3, 3.0, 0.2, 5, 2);
  ventReja(8.2, 9.08, 0.92, 2.25, 0.2, 5, 3);
  ventReja(8.2, 9.08, 2.3, 3.0, 0.2, 5, 2);
  // house number plate and downpipe
  pano('frente', 6.98, 7.18, 2.75, 2.92, 0.19, 'liso', 0x3a3a38);
  caja(12.58, 12.66, 0, 3.1, 0.12, 0.2, 'liso', 0xc6c6c2);

  // ---------- gables ----------
  const zc = 5.95;
  for (const x of [0, W]) {
    cuad([x, 6.05, 0], [x, 6.47, zc / 2], [x, 6.9, zc], [x, 6.05, zc], 'concreto', GRIS);
    cuad([x, 6.05, B], [x, 6.47, (B + zc) / 2], [x, 6.9, zc], [x, 6.05, zc], 'concreto', GRIS);
  }

  // ---------- corrugated roof ----------
  const n = 104, dx = W / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * dx, x1 = (i + 1) * dx;
    const h0 = i % 2 ? 0.07 : 0, h1 = i % 2 ? 0 : 0.07;
    const c = i % 2 ? TEJA : 0x4b4c47;
    cuad([x0, 6.05 + h0, -0.4], [x1, 6.05 + h1, -0.4], [x1, 6.9 + h1, zc], [x0, 6.9 + h0, zc], 'liso', c);
    cuad([x0, 6.05 + h0, 11.9], [x1, 6.05 + h1, 11.9], [x1, 6.9 + h1, zc], [x0, 6.9 + h0, zc], 'liso', c);
  }
  caja(0, W, 6.86, 7.0, zc - 0.14, zc + 0.14, 'liso', TEJA);
  // eaves: purlin on the left module, open lattice joist on the right one
  caja(0, 7.27, 5.96, 6.07, -0.12, 0, 'liso', 0x242126);
  caja(7.27, W, 6.03, 6.08, -0.3, 0, 'metal', 0x4a4a4a);
  caja(7.27, W, 5.86, 5.89, -0.3, -0.26, 'metal', 0x6a6a68);
  const m = 36, dz = (W - 7.27) / m;
  for (let i = 0; i < m; i++) {
    const a = 7.27 + i * dz, b = a + dz - 0.02;
    const ya = i % 2 ? 6.04 : 5.87, yb = i % 2 ? 5.87 : 6.04;
    cuad([a, ya, -0.28], [a + 0.02, ya, -0.28], [b + 0.02, yb, -0.28], [b, yb, -0.28], 'metal', 0x7a7a78);
  }
  caja(7.27, 7.32, 5.86, 6.08, -0.3, 0, 'metal', 0x4a4a4a);
  caja(W - 0.05, W, 5.86, 6.08, -0.3, 0, 'metal', 0x4a4a4a);

  // ---------- back (inferred) ----------
  rejilla(0.6, 12.1, 3.9, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, B, {vidrio: VID, marco: BLANCO, nx: 3});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 1.2, 3.0, 1.1, 2.3, B, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 9.6, 11.4, 1.1, 2.3, B, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(5.8, 6.8, 0, 2.2, B, B + 0.05, 'metal', 0x4d5054);
}
