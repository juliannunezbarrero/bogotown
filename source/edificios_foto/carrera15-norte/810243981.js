export const medidas = { ancho: 16.1, fondo: 37.5, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d4d4, GRIS = 0x9b9d9e, NEGRO = 0x1c1c1f;
  const BRONCE = 0x574a36, VERDE = 0x1d4a4b, REJA = 0xc9cac6, MARCO = 0x2b2a2a;
  const L = 2.5, R = 16.0, W = 1.5;

  // ---------- Main volumes ----------
  caja(L, R, 0, 7.6, W, 2.2, 'liso', BLANCO);
  caja(L, R, 0, 6.6, 2.2, 21, 'concreto', GRIS);
  // Gable ends and pitched roof, ridge parallel to the street
  for (const x of [L, R]) {
    cuad([x, 6.6, 2.2], [x, 7.69, 2.2], [x, 8.8, 11], [x, 6.6, 21], 'concreto', GRIS);
  }
  inclinado(L, R, 7.69, 2.2, 8.8, 11, 'metal', 0x8b8d88);
  inclinado(L, R, 8.8, 11, 6.6, 21, 'metal', 0x84867f);
  // Greenish-yellow roof edge
  for (const x of [L - 0.03, R + 0.03]) {
    cuad([x, 7.57, 2.2], [x, 7.73, 2.2], [x, 8.84, 11], [x, 8.68, 11], 'liso', 0x9a9a62);
    cuad([x, 8.68, 11], [x, 8.84, 11], [x, 6.64, 21], [x, 6.48, 21], 'liso', 0x9a9a62);
  }
  // Translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const x = 4 + i * 3.1;
    inclinado(x, x + 0.9, 8.38, 14, 7.28, 19, 'liso', 0xb9c0b8, 0);
  }
  // Lower rear volumes
  caja(1.0, R, 0, 5.0, 21, 31.6, 'concreto', 0xa5a49f);
  caja(8.85, R, 0, 3.6, 31.6, 37.3, 'concreto', 0xaaa8a2);
  caja(1.0, R, 5.0, 5.25, 31.4, 31.6, 'liso', BLANCO2);
  caja(1.0, 1.2, 5.0, 5.25, 21, 31.4, 'liso', BLANCO2);
  caja(R - 0.2, R, 5.0, 5.25, 21, 31.4, 'liso', BLANCO2);

  // ---------- Projecting top storey ----------
  caja(L, R, 4.85, 5.4, 0.1, W, 'liso', BLANCO);
  caja(L, R, 5.4, 7.1, 0.5, W, 'liso', BLANCO);
  caja(L, R, 7.1, 7.9, 0.1, 1.9, 'liso', BLANCO);
  caja(L, R, 7.9, 7.96, 0.06, 1.95, 'liso', 0xb9bbbb);
  // Piers between windows
  for (const [a, b] of [[L, 2.85], [5.75, 6.15], [8.9, 9.45], [12.62, 12.85]]) {
    caja(a, b, 5.4, 7.1, 0.16, 0.5, 'liso', BLANCO);
  }
  // Glazed corner bay on the right
  caja(12.85, R, 5.4, 7.1, 0.16, 0.5, 'liso', MARCO);

  // Windows with printed landscapes
  function paisaje(a0, a1, p, cielo, medio, bajo, nx) {
    ventana('frente', a0, a1, 5.42, 7.08, p, {vidrio: cielo, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
    pano('frente', a0 + 0.08, a1 - 0.08, 5.95, 6.22, p - 0.045, 'vidrio', medio);
    pano('frente', a0 + 0.08, a1 - 0.08, 5.5, 5.95, p - 0.045, 'vidrio', bajo);
  }
  paisaje(2.87, 5.73, 0.5, 0x6f7fa0, 0x3d5a48, 0x6d8040, 1);
  caja(5.2, 5.26, 5.45, 7.05, 0.41, 0.5, 'metal', MARCO);
  caja(5.26, 5.7, 6.0, 6.05, 0.41, 0.5, 'metal', MARCO);
  paisaje(6.17, 8.88, 0.5, 0x64858a, 0x23443a, 0x3f949c, 1);
  // Palm silhouettes on the second window
  for (const x of [6.7, 7.25, 7.95, 8.4]) {
    pano('frente', x, x + 0.04, 6.1, 6.55, 0.445, 'liso', 0x263d30);
    pano('frente', x - 0.14, x + 0.18, 6.5, 6.62, 0.445, 'liso', 0x24432f);
  }
  paisaje(9.47, 12.6, 0.5, 0x6d9bbd, 0x4b93a6, 0xa9a988, 1);
  // Open sash
  pano('frente', 9.53, 9.95, 5.48, 7.02, 0.43, 'vidrio', 0x1f3640);
  caja(9.95, 10.01, 5.45, 7.05, 0.28, 0.5, 'metal', MARCO);
  paisaje(12.87, R - 0.02, 0.16, 0x4c7089, 0x27493f, 0x2f6f75, 1);
  ventana('der', 0.2, 1.42, 5.42, 7.08, R, {vidrio: 0x3f6f70, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
  aviso('frente', 13.8, 15.2, 6.72, 6.94, 0.09, 'DREAMS', {fondo: 0x4c7089, tinta: 0xe8eef0});
  aviso('frente', 6.9, 8.2, 6.78, 6.98, 0.43, 'DREAMS', {fondo: 0x64858a, tinta: 0xe8eef0});

  // ---------- Fascia signs ----------
  caja(2.95, 4.95, 4.82, 5.36, 0.02, 0.1, 'liso', 0x80566f);
  aviso('frente', 2.98, 4.92, 5.04, 5.34, 0.0, 'Marcel-France', {fondo: 0x80566f, tinta: 0xf0e4ea});
  aviso('frente', 2.98, 4.92, 4.84, 5.04, 0.0, 'Salón - Spa - Peluquería', {fondo: 0x80566f, tinta: 0xe0ccd6});
  caja(5.6, 12.3, 4.8, 5.44, -0.06, 0.1, 'liso', VERDE);
  for (const x of [5.65, 8.95]) {
    aviso('frente', x + 0.2, x + 1.45, 5.06, 5.4, -0.08, 'Inclusive', {fondo: VERDE, tinta: 0xeaf0ee});
    aviso('frente', x + 0.2, x + 1.45, 4.88, 5.04, -0.08, 'COLLECTION', {fondo: VERDE, tinta: 0xc4d2cf});
    aviso('frente', x + 1.65, x + 2.75, 5.08, 5.34, -0.08, 'VELEZ TOURS', {fondo: VERDE, tinta: 0xffffff});
    aviso('frente', x + 1.65, x + 2.75, 4.9, 5.07, -0.08, 'AGENCIA DE VIAJES', {fondo: VERDE, tinta: 0xdfe8e6});
    cuad([x + 2.8, 5.08, -0.08], [x + 3.15, 5.4, -0.08], [x + 3.2, 5.12, -0.08], [x + 3.02, 5.16, -0.08], 'liso', 0xf2f5f7);
    cuad([x + 2.85, 4.88, -0.08], [x + 3.02, 5.14, -0.08], [x + 3.2, 5.1, -0.08], [x + 3.1, 4.98, -0.08], 'liso', 0x2f69a8);
  }

  // Security bars in front of an opening
  function barras(a0, a1, y0, y1, p, n, color, hs) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, p - 0.1, p - 0.07, 'metal', color);
    }
    for (const h of hs) caja(a0, a1, h, h + 0.04, p - 0.11, p, 'metal', color);
  }

  // ---------- Left: semi-basement and raised terrace ----------
  caja(L, 7.7, 0, 2.4, 0.4, W, 'liso', BLANCO);
  caja(L, 7.7, 2.4, 2.65, 0.28, W, 'concreto', 0xb4b3ad);
  ventana('frente', 2.75, 5.4, 0.05, 2.3, 0.4, {vidrio: 0x15181b, marco: NEGRO, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1});
  barras(2.8, 5.35, 0.08, 2.27, 0.4, 17, 0x34353a, [0.1, 0.8, 1.55, 2.2]);
  caja(4.55, 5.2, 1.45, 1.95, 0.26, 0.34, 'liso', 0xf0f0ee);
  aviso('frente', 4.57, 5.18, 1.72, 1.93, 0.24, 'ARRIENDA', {fondo: 0xf0f0ee, tinta: 0xc02a35});
  aviso('frente', 4.57, 5.18, 1.47, 1.7, 0.24, '3507966122', {fondo: 0xf0f0ee, tinta: 0x24469a});
  caja(5.7, 6.75, 0, 2.2, 0.35, 0.4, 'metal', 0x17181b);
  pano('frente', 5.78, 6.67, 0.05, 2.12, 0.33, 'liso', 0x24262b);
  baranda('frente', 2.55, 7.65, 2.65, 0.36, {alto: 0.95, color: BRONCE, cada: 0.85});
  caja(2.55, 7.65, 3.1, 3.14, 0.34, 0.38, 'metal', BRONCE);
  baranda('izq', 0.36, W, 2.65, 2.56, {alto: 0.95, color: BRONCE, cada: 0.55});
  baranda('der', 0.36, 1.1, 2.65, 7.65, {alto: 0.95, color: BRONCE, cada: 0.37});

  // Main floor shopfronts and doors
  ventana('frente', 2.9, 5.1, 2.67, 4.62, W, {vidrio: 0x2f3a3b, marco: MARCO, nx: 3, ny: 1});
  barras(2.95, 5.05, 2.7, 4.6, W, 13, 0x4a4b4b, [3.4, 4.15]);
  ventana('frente', 5.45, 7.2, 2.66, 4.7, W, {vidrio: 0x2a2c2b, marco: 0x4a3a2a, grosor: 0.09, nx: 2, ny: 1});
  caja(5.5, 7.15, 4.2, 4.26, 1.42, W, 'metal', 0x4a3a2a);
  caja(6.28, 6.31, 3.55, 3.85, 1.38, W, 'metal', 0xb8b8b0);
  pano('frente', 6.65, 6.98, 3.6, 3.95, 1.43, 'liso', 0xdadcd6);
  pano('frente', 5.75, 5.95, 3.85, 4.1, 1.43, 'liso', 0xc9b56a);
  ventana('frente', 7.4, 8.75, 2.66, 4.7, W, {vidrio: 0x2c2d2e, marco: 0x55534c, nx: 2, ny: 1});
  barras(7.46, 8.69, 2.68, 4.65, W, 9, REJA, [2.75, 3.4, 4.1, 4.6]);
  caja(9.0, 9.25, 4.45, 4.62, 1.42, W, 'liso', 0x2b2b2c);
  // Planters on the terrace
  caja(5.55, 5.8, 2.65, 2.9, 0.8, 1.05, 'liso', 0x77706a);
  caja(5.6, 5.75, 2.9, 3.2, 0.85, 1.0, 'liso', 0x3e5b36);

  // ---------- Exterior stairs ----------
  const E0 = 7.7, E1 = 9.4, N = 11;
  caja(7.75, 9.85, 0, 0.2, -1.48, -0.9, 'concreto', 0xb5b4ae);
  const dz = 2.0 / N, dy = 2.45 / N;
  for (let i = 0; i < N; i++) {
    const z0 = -0.9 + i * dz, y1 = 0.2 + (i + 1) * dy;
    caja(E0, E1, 0, y1, z0, z0 + dz, 'concreto', 0xc6c5be);
    const s = (i % 2) * 0.25;
    pano('frente', E0 + 0.2 + s, E0 + 0.7 + s, y1 - dy + 0.03, y1 - 0.05, z0 - 0.01, 'liso', 0x4d4d4b);
    pano('frente', E0 + 0.9 + s, E0 + 1.35 + s, y1 - dy + 0.03, y1 - 0.05, z0 - 0.01, 'liso', 0x5a5a57);
  }
  caja(E0, E1, 0, 2.65, 1.1, W, 'concreto', 0xc6c5be);
  // Sloping handrails
  for (const x of [E0 + 0.05, E1 - 0.09]) {
    for (const h of [0.5, 0.92]) {
      const ya = 0.42 + h, yb = 2.65 + h, za = -0.85, zb = 1.1;
      for (const xx of [x, x + 0.05]) {
        cuad([xx, ya, za], [xx, ya + 0.07, za], [xx, yb + 0.07, zb], [xx, yb, zb], 'metal', BRONCE);
      }
      cuad([x, ya + 0.07, za], [x + 0.05, ya + 0.07, za], [x + 0.05, yb + 0.07, zb], [x, yb + 0.07, zb], 'metal', BRONCE);
    }
    for (let k = 0; k < 5; k++) {
      const i = Math.min(N - 1, Math.round(k * 2.5));
      const z = -0.9 + i * dz + 0.05, y = 0.2 + (i + 1) * dy;
      const top = 1.36 + (z + 0.85) * (2.23 / 1.95);
      caja(x, x + 0.05, y - 0.02, top, z, z + 0.05, 'metal', BRONCE);
    }
  }
  baranda('der', 1.1, W, 2.65, E1 - 0.06, {alto: 0.95, color: BRONCE, cada: 0.4});

  // ---------- Right: large barred window ----------
  ventana('frente', 9.9, 14.75, 2.85, 4.78, W, {vidrio: 0x252b2c, marco: MARCO, grosor: 0.09, nx: 4, ny: 1});
  barras(9.98, 14.67, 2.9, 4.73, W, 30, 0xa9aaa4, [3.05, 3.75, 4.5]);
  caja(11.1, 13.6, 3.72, 4.4, 1.33, 1.42, 'liso', 0xf2f2f0);
  aviso('frente', 11.62, 13.57, 4.1, 4.38, 1.31, 'SE ARRIENDA', {fondo: 0xf2f2f0, tinta: 0xc8283a});
  aviso('frente', 11.62, 13.57, 3.74, 4.1, 1.31, '3507966122', {fondo: 0xf2f2f0, tinta: 0x23479c});
  aviso('frente', 11.13, 11.6, 3.85, 4.15, 1.31, 'RE/MAX', {fondo: 0x23479c, tinta: 0xffffff});
  pano('frente', 11.13, 11.6, 4.15, 4.35, 1.31, 'liso', 0xc8283a);

  // Address plate and lamp
  caja(12.3, 12.7, 2.4, 2.62, 1.45, W, 'liso', NEGRO);
  aviso('frente', 12.32, 12.68, 2.42, 2.6, 1.43, '106-36', {fondo: NEGRO, tinta: 0xf0f0f0});
  caja(12.48, 12.52, 2.7, 2.74, 1.1, W, 'metal', 0x333333);
  caja(12.38, 12.62, 2.66, 2.72, 1.0, 1.14, 'metal', 0x333333);

  // Black gate flanked by gridded glass panels
  caja(10.0, 14.85, 0, 2.25, 1.44, W, 'metal', NEGRO);
  for (const [a, b] of [[10.05, 11.4], [13.45, 14.8]]) {
    rejilla(a, b, 0.05, 2.2, 4, 6, (a0, a1, y0, y1, i, j) => {
      pano('frente', a0, a1, y0, y1, 1.42, 'vidrio', (i + j) % 3 === 0 ? 0x8a6f7c : 0x6b5562);
    }, {margenX: 0.035, margenY: 0.035});
  }
  caja(11.45, 13.4, 0.03, 2.2, 1.39, 1.44, 'liso', 0x202125);
  for (const x of [12.1, 12.42, 12.75]) caja(x, x + 0.02, 0.05, 2.18, 1.37, 1.39, 'metal', 0x111113);
  // Worn grey base
  caja(14.85, R, 0, 0.22, 1.46, W, 'concreto', 0xa9a9a5);
  caja(9.4, 10.0, 0, 0.22, 1.46, W, 'concreto', 0xa9a9a5);

  // ---------- Right side ----------
  aviso('der', 2.5, 6.2, 6.62, 7.5, R + 0.03, 'AUTO LAVADO & SPA', {fondo: 0x2c2d30, tinta: 0xf0f0f0});
  pano('der', 2.5, 6.2, 5.8, 6.62, R + 0.03, 'liso', 0x2c2d30);
  // Car outline
  cuad([R + 0.05, 6.1, 5.5], [R + 0.05, 6.28, 5.2], [R + 0.05, 6.28, 3.3], [R + 0.05, 6.1, 3.0], 'liso', 0xd9d9d9);
  cuad([R + 0.05, 6.28, 4.9], [R + 0.05, 6.48, 4.5], [R + 0.05, 6.48, 3.9], [R + 0.05, 6.28, 3.5], 'liso', 0xd9d9d9);
  pano('der', 6.5, 8.6, 6.0, 6.7, R + 0.03, 'liso', 0xd9dbdc);
  // Cladding joints
  for (let i = 0; i < 6; i++) {
    const z = 9.2 + i * 2;
    pano('der', z, z + 0.04, 0, 6.5, R + 0.02, 'liso', 0x85888a);
    pano('izq', z, z + 0.04, 0, 6.5, L - 0.02, 'liso', 0x85888a);
  }

  // ---------- Rear ----------
  rejilla(2.0, 8.4, 2.9, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.6, {vidrio: 0x46565c, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 9.6, 11.6, 1.2, 2.7, 37.3, {vidrio: 0x46565c, marco: 0x55585a, nx: 2, ny: 1});
  ventana('fondo', 13.3, 15.3, 1.2, 2.7, 37.3, {vidrio: 0x46565c, marco: 0x55585a, nx: 2, ny: 1});
  caja(12.0, 12.95, 0, 2.2, 37.3, 37.36, 'metal', 0x4b4d50);
  rejilla(3.2, 15.4, 5.35, 6.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21, {vidrio: 0x4a5a60, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.05});
}
