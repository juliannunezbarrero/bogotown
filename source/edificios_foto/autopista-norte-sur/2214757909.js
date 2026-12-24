export const medidas = { ancho: 5.0, fondo: 33.9, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.0;
  const NEGRO = 0x25272a, OSCURO = 0x34363a, ROJO = 0x8e2429, GRIS = 0x8b8980;
  const BLANCO = 0xe6e6e2, TEAL = 0x2b8d9b, VID = 0x3a454d, CEM = 0x99958b;

  // ---------- Volumes ----------
  caja(0, W, 0, 2.85, 1.2, 24, 'concreto', GRIS);        // ground floor, recessed front
  caja(0, W, 2.85, 6.1, 0, 24, 'concreto', GRIS);        // second floor
  caja(0, W, 6.1, 7.85, 2.5, 20, 'concreto', CEM);       // light set-back top level
  caja(0, W, 0, 3.2, 24, 33.8, 'concreto', GRIS);        // low rear volume
  caja(0, 0.2, 0, 2.85, 0, 1.2, 'liso', NEGRO);          // front piers
  caja(4.82, W, 0, 2.85, 0, 1.2, 'liso', NEGRO);
  caja(3.84, 4.02, 0, 2.85, 0, 1.2, 'liso', NEGRO);

  // ---------- Ground floor: cafe ----------
  pano('frente', 0.2, 3.84, 0, 2.85, 1.19, 'liso', NEGRO);
  ventana('frente', 0.3, 1.5, 0.45, 2.3, 1.18, {vidrio: VID, marco: 0x2b2b2b, nx: 2, ny: 1});
  ventana('frente', 1.55, 2.35, 0.03, 2.3, 1.18, {vidrio: VID, marco: 0x2b2b2b, nx: 1, ny: 1});
  ventana('frente', 2.4, 3.78, 0.45, 2.2, 1.18, {vidrio: VID, marco: 0x2b2b2b, nx: 2, ny: 1});
  caja(0.2, 1.5, 0, 0.42, 1.0, 1.2, 'liso', 0x6d4a30);
  caja(2.4, 3.84, 0, 0.42, 1.0, 1.2, 'liso', 0x6d4a30);
  // pale green menu poster and yellow lettering
  caja(1.72, 2.42, 0.75, 2.3, 1.02, 1.2, 'liso', 0xb9d3c1);
  aviso('frente', 1.76, 2.38, 1.85, 2.2, 1.01, 'MENÚ', {fondo: 0xb9d3c1, tinta: 0x24594d});
  for (let i = 0; i < 5; i++) {
    pano('frente', 1.82, 2.3 - (i % 2) * 0.12, 1.65 - i * 0.18, 1.7 - i * 0.18, 1.01, 'liso', 0x47786a);
  }
  aviso('frente', 2.5, 3.8, 2.32, 2.72, 1.1, 'Libro · Arte', {fondo: 0x1d1c1a, tinta: 0xe5ad2e});

  // Gym entrance on the right
  pano('frente', 4.02, 4.82, 0, 2.85, 1.19, 'liso', OSCURO);
  ventana('frente', 4.08, 4.76, 0.03, 2.2, 1.18, {vidrio: 0x2d353b, marco: ROJO, nx: 1, ny: 2});

  // ---------- Cafe fascia ----------
  caja(0.02, 3.86, 2.83, 3.73, -0.22, 0, 'liso', TEAL);
  aviso('frente', 1.12, 3.72, 3.06, 3.65, -0.235, 'Café Galería', {fondo: TEAL, tinta: 0xf5f5ee});
  aviso('frente', 1.45, 3.5, 2.88, 3.04, -0.235, 'CAFÉ · LIBROS · ARTE', {fondo: TEAL, tinta: 0xd8ecec});

  function disco(cx, cy, r, z, color, n) {
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', color);
    }
  }
  disco(0.62, 3.28, 0.36, -0.235, 0x17363b, 20);
  aviso('frente', 0.36, 0.88, 3.17, 3.39, -0.25, 'SIERRA', {fondo: 0x17363b, tinta: 0xf0f0ea});

  // Small dark sign beside it
  caja(3.9, 4.98, 2.83, 3.5, -0.16, 0, 'liso', NEGRO);
  aviso('frente', 4.42, 4.93, 3.0, 3.3, -0.175, 'TRAINING', {fondo: NEGRO, tinta: BLANCO});
  disco(4.18, 3.16, 0.2, -0.175, BLANCO, 16);
  disco(4.18, 3.16, 0.15, -0.185, NEGRO, 16);
  baranda('frente', 3.92, 4.96, 3.5, -0.08, {alto: 0.28, color: 0x202224, cada: 0.12});

  // ---------- Second floor ----------
  pano('frente', 0, W, 3.73, 6.1, -0.01, 'liso', NEGRO);
  // horizontal dark siding on the right
  for (let i = 0; i < 13; i++) {
    const y = 3.86 + i * 0.17;
    caja(3.55, 4.96, y, y + 0.09, -0.05, 0, 'metal', OSCURO);
  }
  // ornate dark poster on the left
  caja(0.14, 0.86, 3.95, 5.85, -0.06, 0, 'liso', 0x3c2b27);
  aviso('frente', 0.2, 0.8, 5.25, 5.55, -0.075, 'TRAINING', {fondo: 0x3c2b27, tinta: 0xa98d68});
  aviso('frente', 0.2, 0.8, 4.85, 5.1, -0.075, 'BOXING', {fondo: 0x3c2b27, tinta: 0xa98d68});
  for (let i = 0; i < 4; i++) {
    pano('frente', 0.28 + (i % 2) * 0.05, 0.72 - (i % 2) * 0.05, 4.62 - i * 0.15, 4.66 - i * 0.15, -0.075, 'liso', 0x80674e);
  }
  // red steel frame and windows
  caja(0, 0.1, 3.73, 6.1, -0.14, 0, 'metal', ROJO);
  caja(0.88, 1.0, 3.73, 6.1, -0.14, 0, 'metal', ROJO);
  caja(3.4, 3.52, 3.73, 6.1, -0.14, 0, 'metal', ROJO);
  caja(0.1, 3.4, 5.95, 6.1, -0.12, 0, 'metal', ROJO);
  caja(0.1, 3.4, 3.73, 3.87, -0.12, 0, 'metal', ROJO);
  rejilla(1.0, 3.4, 4.5, 5.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: VID, marco: ROJO, grosor: 0.06, saliente: 0.07});
  });
  rejilla(1.0, 3.4, 3.87, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: 0x2c343a, marco: ROJO, grosor: 0.06, saliente: 0.07});
  });

  // ---------- Large corrugated gym sign ----------
  const S = -0.3;
  caja(0, W, 6.1, 8.2, S, 0, 'metal', 0x3a3c40);
  for (let i = 0; i < 17; i++) {
    const y = 6.14 + i * 0.12;
    pano('frente', 0, W, y, y + 0.045, S - 0.01, 'metal', 0x292b2e);
  }
  caja(0, W, 8.2, 8.25, S - 0.03, 0.02, 'metal', 0x4a4c50);
  // braces behind the sign
  for (const x of [0.1, 2.45, 4.82]) {
    caja(x, x + 0.08, 6.1, 8.1, 0, 0.08, 'metal', 0x55575a);
    cuad([x, 8.0, 0.08], [x + 0.08, 8.0, 0.08], [x + 0.08, 6.1, 1.3], [x, 6.1, 1.3], 'metal', 0x55575a);
  }
  const T = S - 0.025, F = 0x303236;
  aviso('frente', 0.16, 1.56, 7.68, 8.02, T, 'DISCIPLINAS', {fondo: F, tinta: BLANCO});
  aviso('frente', 0.2, 1.1, 7.29, 7.59, T, '• BOXEO', {fondo: F, tinta: BLANCO});
  aviso('frente', 0.2, 1.24, 6.92, 7.22, T, '• FITNESS', {fondo: F, tinta: BLANCO});
  aviso('frente', 0.2, 1.5, 6.55, 6.85, T, '• MUAY THAI', {fondo: F, tinta: BLANCO});
  aviso('frente', 0.2, 1.55, 6.25, 6.4, T, '@trainingnation', {fondo: F, tinta: 0xc9c9c5});
  aviso('frente', 3.62, 4.42, 7.73, 8.06, T, 'AQUÍ', {fondo: F, tinta: BLANCO});
  aviso('frente', 3.2, 4.8, 7.29, 7.57, T, '314 472 5770', {fondo: F, tinta: BLANCO});
  aviso('frente', 3.4, 4.6, 6.98, 7.25, T, '583 72 88', {fondo: F, tinta: BLANCO});

  // round logo: white rim, black band, white ring, three-armed emblem
  const cx = 2.4, cy = 7.16;
  disco(cx, cy, 0.84, T, BLANCO, 32);
  disco(cx, cy, 0.79, T - 0.01, 0x17181a, 32);
  disco(cx, cy, 0.53, T - 0.02, BLANCO, 28);
  disco(cx, cy, 0.47, T - 0.03, 0x17181a, 28);
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + k * 2 * Math.PI / 3;
    const ux = Math.cos(a), uy = Math.sin(a), z = T - 0.04;
    cuad([cx - uy * 0.12, cy + ux * 0.12, z], [cx + ux * 0.46, cy + uy * 0.46, z],
      [cx + uy * 0.12, cy - ux * 0.12, z], [cx - ux * 0.08, cy - uy * 0.08, z], 'liso', BLANCO);
  }
  // lettering marks around the band
  for (let k = 0; k < 28; k++) {
    if (k === 0 || k === 14) continue;
    const a = k * 2 * Math.PI / 28, d = 0.055, z = T - 0.02;
    const p = (r, b) => [cx + r * Math.cos(b), cy + r * Math.sin(b), z];
    cuad(p(0.59, a - d), p(0.73, a - d), p(0.73, a + d), p(0.59, a + d), 'liso', BLANCO);
  }
  // mountain emblem
  cuad([3.35, 6.3, T], [3.95, 6.92, T], [4.62, 6.3, T], [3.95, 6.3, T], 'liso', BLANCO);
  cuad([3.67, 6.3, T - 0.01], [3.93, 6.67, T - 0.01], [4.08, 6.48, T - 0.01], [4.2, 6.3, T - 0.01], 'liso', 0x17181a);

  // ---------- Set-back top level and sheet roof ----------
  rejilla(0.3, 4.7, 6.75, 7.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.49, {vidrio: VID, marco: 0x4a4540, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  pano('frente', 0, W, 7.85, 8.5, 2.5, 'metal', 0x4b4a45);
  const yR = z => 8.6 - (z - 1.5) * 0.7 / 18.5;
  cuad([0, yR(1.5), 1.5], [W, yR(1.5), 1.5], [W, yR(20), 20], [0, yR(20), 20], 'metal', 0x77786f);
  for (const x of [0, W]) {
    cuad([x, 7.85, 2.5], [x, yR(2.5), 2.5], [x, yR(20), 20], [x, 7.85, 20], 'metal', 0x6b6a64);
  }
  pano('fondo', 0, W, 7.85, 7.9, 20, 'metal', 0x6b6a64);
  caja(0, W, 8.48, 8.62, 1.45, 1.55, 'metal', 0x8a7741);
  for (let i = 0; i < 6; i++) {
    const x = 0.02 + i * 0.976;
    cuad([x, yR(1.5) + 0.03, 1.5], [x + 0.06, yR(1.5) + 0.03, 1.5],
      [x + 0.06, yR(20) + 0.03, 20], [x, yR(20) + 0.03, 20], 'metal', 0x5f6059);
  }
  for (const x of [0.02, 4.9]) caja(x, x + 0.08, 6.1, 8.56, 1.48, 1.56, 'metal', 0x5b5144);

  // ---------- Roof terraces and rear ----------
  techo(0, W, 0, 2.5, 6.115, 'concreto', 0x77756e);
  techo(0, W, 20, 24, 6.115, 'concreto', 0x77756e);
  caja(0, 0.12, 6.1, 6.9, 20, 24, 'concreto', GRIS);
  caja(4.88, W, 6.1, 6.9, 20, 24, 'concreto', GRIS);
  caja(0.12, 4.88, 6.1, 6.9, 23.88, 24, 'concreto', GRIS);
  ventana('fondo', 0.6, 2.2, 6.75, 7.65, 20, {vidrio: VID, marco: 0x55575a, nx: 2});
  ventana('fondo', 3.4, 4.3, 6.13, 7.7, 20, {vidrio: VID, marco: 0x55575a});
  ventana('fondo', 0.6, 2.1, 4.2, 5.5, 24, {vidrio: VID, marco: 0x55575a, nx: 2});
  ventana('fondo', 2.9, 4.4, 4.2, 5.5, 24, {vidrio: VID, marco: 0x55575a, nx: 2});
  techo(0, W, 24, 33.8, 3.215, 'metal', 0x7b7a74);
  caja(1.4, 3.6, 3.2, 3.5, 27, 30, 'metal', 0x85877f);
  techo(1.5, 3.5, 27.1, 29.9, 3.515, 'vidrio', 0x71858c);
  ventana('fondo', 0.6, 2.4, 1.0, 2.3, 33.8, {vidrio: VID, marco: 0x55575a, nx: 2});
  ventana('fondo', 3.2, 4.2, 0.03, 2.3, 33.8, {vidrio: 0x2d353b, marco: 0x55575a, ny: 2});
}
