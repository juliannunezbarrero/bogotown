export const medidas = { ancho: 17.1, fondo: 21.3, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, D = 21.3;
  const NEGRO = 0x24272b, GRIS = 0x35393e, GRIS2 = 0x44494f, JUNTA = 0x17191c;
  const AZUL = 0x1c3f94, BLANCO = 0xe9ebec, VID = 0x2c3a42, MARCO = 0x15171a;
  const F = 0.6; // recessed shopfront wall plane

  // --- Massing ---
  caja(0.1, W - 0.1, 0, 7.6, F, D - 0.1, 'liso', GRIS);
  // projecting upper fascia and parapets
  caja(0, W, 6.3, 8.2, 0, 0.9, 'liso', NEGRO);
  caja(0, 0.3, 6.3, 8.2, 0.9, D, 'liso', GRIS2);
  caja(W - 0.3, W, 6.3, 8.2, 0.9, D, 'liso', GRIS2);
  caja(0.3, W - 0.3, 6.3, 8.2, D - 0.3, D, 'liso', GRIS2);
  // parapet flashing
  caja(0, W, 8.2, 8.27, 0, 0.35, 'metal', 0x4b5056);
  caja(0, 0.32, 8.2, 8.27, 0.35, D, 'metal', 0x5a5f64);
  caja(W - 0.32, W, 8.2, 8.27, 0.35, D, 'metal', 0x5a5f64);
  caja(0.32, W - 0.32, 8.2, 8.27, D - 0.32, D, 'metal', 0x5a5f64);
  // plinth
  caja(0.05, W - 0.05, 0, 0.18, F - 0.1, F + 0.1, 'concreto', 0x6d6d6a);

  // --- Fascia joints and lower trim ---
  for (let i = 1; i < 8; i++) {
    const x = i * W / 8;
    pano('frente', x - 0.015, x + 0.015, 6.3, 8.2, -0.01, 'liso', JUNTA);
  }
  caja(0, W, 6.24, 6.32, -0.03, 0.2, 'metal', 0x5b6066);

  // --- Fascia signs ---
  aviso('frente', 4.0, 8.7, 6.72, 7.82, -0.04, 'TRIUMPH', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 13.6, 16.5, 6.9, 7.6, -0.04, 'BOGOTÁ', {fondo: NEGRO, tinta: 0xf2f2f2});
  // swoosh under the wordmark
  for (let i = 0; i < 10; i++) {
    const t0 = i / 10, t1 = (i + 1) / 10;
    const xa = 4.6 + 3.5 * t0, xb = 4.6 + 3.5 * t1;
    const ya = 6.72 - 0.22 * Math.sin(Math.PI * t0);
    const yb = 6.72 - 0.22 * Math.sin(Math.PI * t1);
    cuad([xa, ya, -0.05], [xb, yb, -0.05], [xb, yb + 0.06, -0.05], [xa, ya + 0.06, -0.05], 'liso', 0xffffff);
  }

  // --- Full-height piers ---
  caja(0.1, 1.55, 0, 6.3, 0.25, F, 'liso', GRIS);
  caja(7.4, 7.8, 0, 6.3, 0.35, F, 'liso', NEGRO);
  caja(9.8, 10.2, 0, 6.3, 0.35, F, 'liso', NEGRO);
  caja(16.0, W - 0.1, 0, 6.3, 0.25, F, 'liso', NEGRO);
  for (const y of [1.55, 3.1, 4.65]) {
    pano('frente', 0.1, 1.55, y, y + 0.03, 0.24, 'liso', JUNTA);
    pano('frente', 16.0, W - 0.1, y, y + 0.03, 0.24, 'liso', JUNTA);
  }

  // triangular emblem on the left pier
  const tri = [[0.3, 5.35], [1.35, 5.35], [0.83, 4.3]];
  const tin = [[0.47, 5.25], [1.18, 5.25], [0.83, 4.53]];
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3;
    cuad([tri[i][0], tri[i][1], 0.23], [tri[j][0], tri[j][1], 0.23],
         [tin[j][0], tin[j][1], 0.23], [tin[i][0], tin[i][1], 0.23], 'liso', 0xf0f0f0);
  }
  pano('frente', 0.5, 1.15, 4.95, 5.07, 0.225, 'liso', 0xf0f0f0);

  // --- Two showroom bays with white billboards above ---
  const rueda = (cx, cy, r, z) => {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, q = r * 0.72;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', 0x1b1b1d);
    }
  };
  const vitrina = (x0, x1) => {
    ventana('frente', x0, x1, 0.18, 3.05, F, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 4, ny: 1});
    pano('frente', x0 + 0.09, x1 - 0.09, 2.38, 2.44, F - 0.085, 'metal', MARCO);
    caja(x0, x1, 3.2, 5.65, 0.35, F, 'liso', BLANCO);
    const z = 0.33;
    aviso('frente', x0 + 0.2, x1 - 0.3, 5.05, 5.55, z, 'EL ÍCONO BRITÁNICO', {fondo: BLANCO, tinta: 0x202225});
    aviso('frente', x0 + 0.2, x0 + 3.0, 4.55, 4.98, z, 'SPEED 400', {fondo: BLANCO, tinta: 0x303336});
    aviso('frente', x0 + 0.2, x0 + 2.4, 4.12, 4.45, z, '$25.990.000', {fondo: BLANCO, tinta: 0x303336});
    // motorcycle graphic
    const m = x0 + 3.35, zz = 0.325;
    rueda(m, 3.8, 0.42, zz);
    rueda(m + 1.55, 3.8, 0.42, zz);
    cuad([m + 0.45, 3.65, zz], [m + 1.05, 3.65, zz], [m + 1.15, 4.2, zz], [m + 0.4, 4.2, zz], 'liso', 0x3a3d42);
    cuad([m + 0.6, 4.2, zz], [m + 1.25, 4.2, zz], [m + 1.2, 4.5, zz], [m + 0.7, 4.42, zz], 'liso', 0x9b1f24);
    cuad([m - 0.15, 4.3, zz], [m + 0.65, 4.2, zz], [m + 0.65, 4.34, zz], [m - 0.15, 4.44, zz], 'liso', 0x1b1b1d);
    cuad([m + 1.5, 3.8, zz], [m + 1.6, 3.8, zz], [m + 1.27, 4.68, zz], [m + 1.17, 4.68, zz], 'liso', 0x55595e);
    cuad([m, 3.76, zz], [m + 0.5, 3.8, zz], [m + 0.5, 3.92, zz], [m, 3.86, zz], 'liso', 0x55595e);
  };
  vitrina(1.65, 7.3);
  vitrina(10.3, 15.9);

  // --- Central entrance ---
  ventana('frente', 7.85, 9.75, 0.18, 2.55, F, {vidrio: 0x263238, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  ventana('frente', 7.85, 9.75, 2.6, 3.05, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(8.68, 8.72, 0.9, 1.7, F - 0.15, F, 'metal', 0xb8bcc0);
  caja(8.88, 8.92, 0.9, 1.7, F - 0.15, F, 'metal', 0xb8bcc0);
  caja(7.8, 9.8, 3.1, 3.25, 0.05, F, 'metal', 0x2b2e32);
  for (const y of [4.2, 5.2]) pano('frente', 7.8, 9.8, y, y + 0.03, F - 0.01, 'liso', JUNTA);

  // --- Right side: blue lower wall, dark cladding above ---
  caja(W - 0.1, W - 0.04, 0, 5.2, 0.7, D - 0.1, 'liso', AZUL);
  for (let i = 1; i < 9; i++) {
    const z = 0.9 + i * (D - 0.9) / 9;
    pano('der', z - 0.015, z + 0.015, 6.3, 8.2, W - 0.001, 'liso', JUNTA);
    pano('der', z - 0.015, z + 0.015, 0, 5.2, W - 0.03, 'liso', 0x15317a);
  }

  // --- Left side: blank party wall with panel joints ---
  for (let i = 1; i < 9; i++) {
    const z = 0.9 + i * (D - 0.9) / 9;
    pano('izq', z - 0.015, z + 0.015, 0, 6.3, 0.09, 'liso', JUNTA);
  }

  // --- Back: service facade ---
  const B = D - 0.1;
  rejilla(1.2, 15.9, 3.9, 5.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0x3a3e42, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.05});
  pano('fondo', 2.0, 5.2, 0, 2.9, B + 0.03, 'metal', 0x6d7276);
  for (let i = 1; i < 10; i++) pano('fondo', 2.0, 5.2, i * 0.29, i * 0.29 + 0.03, B + 0.04, 'metal', 0x4d5256);
  pano('fondo', 12.5, 13.5, 0, 2.2, B + 0.03, 'metal', 0x4a4f54);

  // --- Roof ---
  techo(0.3, W - 0.3, 0.9, D - 0.3, 7.62, 'concreto', 0x85867f);
  for (let i = 0; i < 3; i++) {
    const z = 4.2 + i * 4.6;
    caja(3.0, 7.0, 7.6, 7.85, z, z + 1.4, 'metal', 0x8d9296);
    techo(3.12, 6.88, z + 0.12, z + 1.28, 7.87, 'vidrio', 0x7f97a3);
  }
  caja(11.2, 13.0, 7.6, 8.55, 13.0, 14.3, 'metal', 0xa9adaf);
  caja(11.2, 13.0, 7.6, 8.55, 15.2, 16.5, 'metal', 0xa9adaf);
  for (const z of [13.0, 15.2]) {
    for (let i = 0; i < 4; i++) {
      pano('frente', 11.35, 12.85, 7.8 + i * 0.17, 7.87 + i * 0.17, z - 0.01, 'metal', 0x54595d);
    }
    caja(11.8, 12.4, 8.55, 8.66, z + 0.35, z + 0.95, 'metal', 0x54595d);
  }
}
