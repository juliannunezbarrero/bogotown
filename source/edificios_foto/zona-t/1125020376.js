export const medidas = { ancho: 10, fondo: 15.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc2aa7e, CLARA = 0xcdb78d, JUNTA = 0x9c865f, TEJA = 0x8a6253;
  const BLANCO = 0xe4e4de, CORTINA = 0x8d9b98, OSCURO = 0x2c3434, TOLDO = 0x9a8c7c;
  const MURO = 0xc9c3b4, B = 7.65;

  // ---------- Main volumes ----------
  caja(0, B, 0, 6.95, 0.35, 15.0, 'concreto', MURO);
  caja(B, 10, 0, 4.0, 0.35, 15.0, 'concreto', MURO);
  caja(B, 10, 4.0, 6.9, 5.5, 15.0, 'concreto', MURO);

  // ---------- Stone facade: skin with real openings ----------
  caja(0, B, 3.12, 6.95, 0, 0.35, 'concreto', PIEDRA);
  caja(0, 0.45, 0, 3.12, 0, 0.35, 'concreto', PIEDRA);
  caja(3.4, 4.2, 0, 3.12, 0, 0.35, 'concreto', PIEDRA);
  caja(7.5, B, 0, 3.12, 0, 0.35, 'concreto', PIEDRA);

  // Piers in slight relief with horizontal stone courses
  const pilastras = [[0.97, 1.4, 3.85, 6.7], [4.03, 4.45, 3.85, 6.7],
                     [7.42, B, 3.3, 6.7], [0, 0.45, 0, 3.4], [3.4, 4.2, 0, 3.4]];
  for (const [a, b, y0, y1] of pilastras) {
    caja(a, b, y0, y1, -0.05, 0, 'concreto', CLARA);
    for (let y = y0 + 0.14; y < y1 - 0.05; y += 0.16) {
      pano('frente', a, b, y, y + 0.025, -0.056, 'liso', JUNTA);
    }
  }
  // Joints in the smooth slabs over the garage
  for (const x of [5.45, 6.45]) pano('frente', x, x + 0.02, 3.15, 4.4, -0.006, 'liso', JUNTA);
  pano('frente', 4.45, 7.42, 3.75, 3.77, -0.006, 'liso', JUNTA);

  // Parapet and reddish coping
  caja(0, B, 6.62, 6.7, -0.08, 0, 'concreto', CLARA);
  caja(0, B, 6.9, 7.15, -0.12, 0.3, 'concreto', TEJA);
  caja(0, 0.2, 6.95, 7.1, 0.3, 15.0, 'concreto', TEJA);
  caja(B - 0.2, B, 6.95, 7.1, 0.3, 15.0, 'concreto', TEJA);
  caja(0.2, B - 0.2, 6.95, 7.1, 14.8, 15.0, 'concreto', TEJA);
  techo(0.2, B - 0.2, 0.3, 14.8, 6.97, 'concreto', 0x8b8880);

  // ---------- Upper windows ----------
  const alta = (a, b, nx) => ventana('frente', a, b, 5.0, 6.2, 0, {vidrio: CORTINA, marco: BLANCO, grosor: 0.08, saliente: 0.07, nx: nx, ny: 1});
  alta(0.03, 0.34, 1);
  alta(0.34, 0.95, 1);
  alta(1.43, 2.02, 1);
  alta(2.02, 4.0, 1);
  alta(4.5, 5.15, 1);
  alta(5.15, 7.38, 1);
  // Faint vertical folds of the lace curtains
  for (const [a, b] of [[0.44, 0.86], [1.54, 1.92], [2.13, 3.9], [4.61, 5.05], [5.26, 7.28]]) {
    for (let x = a + 0.1; x < b; x += 0.2) pano('frente', x, x + 0.018, 5.1, 6.1, -0.045, 'liso', 0xb4beb9);
  }
  // Sills and carved planter bands
  for (const [a, b] of [[0, 0.97], [1.4, 4.03], [4.45, 7.42]]) {
    caja(a, b, 4.88, 4.99, -0.16, 0, 'concreto', 0xb39c74);
    caja(a, b, 4.5, 4.88, -0.1, 0, 'concreto', 0x927654);
    for (let x = a + 0.08; x < b - 0.12; x += 0.22) {
      caja(x, x + 0.12, 4.58, 4.8, -0.13, -0.1, 'concreto', 0x6f583e);
    }
  }

  // ---------- Entrance: canopy balcony, door and steps ----------
  caja(0.3, 4.1, 3.5, 3.78, -0.75, 0, 'concreto', 0xd3cbb8);
  caja(0.3, 4.1, 3.78, 3.85, -0.8, 0, 'concreto', 0xb8ad98);
  caja(1.3, 1.95, 3.85, 4.08, -0.6, -0.25, 'concreto', 0x6b5140);
  caja(2.4, 3.85, 3.85, 4.08, -0.6, -0.25, 'concreto', 0x6b5140);
  aviso('frente', 1.75, 2.35, 3.54, 3.74, -0.76, '78 73', {fondo: 0xd3cbb8, tinta: 0x333333});

  caja(0.45, 3.4, 0, 0.32, -0.02, 0.35, 'concreto', 0xb9b1a2);
  caja(0.05, 3.4, 0, 0.21, -0.35, -0.02, 'concreto', 0xc4bdae);
  caja(-0 + 0.0, 3.4, 0, 0.1, -0.68, -0.35, 'concreto', 0xc4bdae);
  caja(0.45, 3.4, 0.32, 3.12, 0.27, 0.35, 'liso', BLANCO);
  // Two leaves flanked by side panels, with narrow glazed strips
  const tiras = [[0.62, 0.88], [1.02, 1.28], [1.43, 1.69], [2.05, 2.31], [2.44, 2.7], [2.87, 3.17]];
  for (const [a, b] of tiras) {
    ventana('frente', a, b, 0.85, 2.95, 0.27, {vidrio: 0x7f8c88, marco: 0xf0f0ea, grosor: 0.04, saliente: 0.03, nx: 1, ny: 6});
  }
  for (const x of [0.95, 1.86, 2.78]) pano('frente', x - 0.012, x + 0.012, 0.35, 3.08, 0.262, 'liso', 0x8f908b);
  caja(1.74, 1.79, 1.4, 1.75, 0.2, 0.27, 'metal', 0x8b7750);
  caja(1.93, 1.98, 1.4, 1.75, 0.2, 0.27, 'metal', 0x8b7750);
  // Wall lanterns
  for (const x of [0.16, 3.6]) {
    caja(x, x + 0.16, 2.72, 3.08, -0.24, -0.08, 'metal', 0x292725);
    caja(x + 0.05, x + 0.11, 2.98, 3.14, -0.1, -0.05, 'metal', 0x292725);
  }

  // ---------- Garage with horizontal-bar gate ----------
  pano('frente', 4.2, 7.5, 0, 3.12, 0.34, 'liso', 0x393c3c);
  for (let i = 0; i < 15; i++) {
    const y = 0.1 + i * 0.205;
    caja(4.2, 7.5, y, y + 0.075, 0.2, 0.25, 'metal', 0xc9cbc8);
  }
  for (const x of [4.2, 5.27, 6.34, 7.42]) caja(x, x + 0.08, 0, 3.12, 0.17, 0.34, 'metal', 0xdadbd7);

  // ---------- Glazed volume on the right ----------
  caja(B, 10, 3.88, 4.2, -0.65, 5.5, 'concreto', 0xcfcfc7);
  caja(B + 0.06, 9.94, 4.2, 7.0, -0.54, 5.5, 'vidrio', 0x71817b);
  caja(B, 10, 6.98, 7.2, -0.65, 5.6, 'concreto', 0xd5d3ca);
  caja(B, 10, 7.2, 7.26, -0.7, 5.6, 'metal', 0xaaa99f);
  ventana('frente', B + 0.2, 9.8, 4.26, 6.95, -0.54, {vidrio: 0x7b8d86, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  caja(B, B + 0.2, 4.2, 6.98, -0.63, -0.42, 'liso', BLANCO);
  caja(9.8, 10, 4.2, 6.98, -0.63, -0.42, 'liso', BLANCO);
  // White ornamental brackets in the glass corners
  for (const y of [4.34, 6.62]) {
    for (let k = 0; k < 3; k++) {
      const w = 0.4 - k * 0.12, yy = y === 4.34 ? y + k * 0.09 : y + 0.2 - k * 0.09;
      caja(B + 0.2, B + 0.2 + w, yy, yy + 0.025, -0.59, -0.54, 'metal', 0xf0f0ec);
    }
  }
  // Roof and chimney pots
  techo(B, 10, 5.6, 15.0, 6.92, 'concreto', 0x8b8880);
  caja(8.2, 8.75, 7.26, 7.5, 0.3, 0.75, 'concreto', 0x6b6258);
  for (let i = 0; i < 3; i++) caja(8.21 + i * 0.19, 8.36 + i * 0.19, 7.5, 7.88, 0.42, 0.6, 'concreto', 0x40352e);

  // ---------- Restaurant ground floor ----------
  caja(B, 10, 0, 3.88, -0.45, 0.35, 'liso', OSCURO);
  caja(B, 10, 0, 0.3, -0.6, -0.45, 'concreto', 0x68645e);
  ventana('frente', B + 0.1, 9.86, 0.3, 2.45, -0.45, {vidrio: 0x46524f, marco: 0xaeb2b0, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  ventana('frente', B + 0.1, 9.86, 2.45, 3.3, -0.45, {vidrio: 0x37413f, marco: 0x858a88, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  caja(B + 0.1, 9.86, 1.3, 1.95, -0.53, -0.45, 'liso', 0x8c9694);
  aviso('frente', 8.3, 9.8, 1.38, 1.88, -0.54, 'Estación', {fondo: 0x8c9694, tinta: 0x20282a});
  caja(9.86, 10, 0, 3.88, -0.62, -0.45, 'metal', 0xc7cbca);
  caja(B, B + 0.1, 0, 3.88, -0.6, -0.45, 'metal', 0xc7cbca);

  // Fabric awning with valance and side cheeks
  const t0 = 7.35;
  inclinado(t0, 10, 2.5, -1.48, 3.9, -0.62, 'liso', TOLDO);
  pano('frente', t0, 10, 2.22, 2.5, -1.48, 'liso', 0x857565);
  for (const x of [t0, 9.99]) {
    cuad([x, 2.22, -1.48], [x, 2.5, -1.48], [x, 3.9, -0.62], [x, 3.55, -0.62], 'liso', 0x7c8583);
  }
  for (let i = 1; i < 4; i++) {
    const x = t0 + i * 0.66;
    cuad([x, 2.51, -1.485], [x + 0.02, 2.51, -1.485], [x + 0.02, 3.91, -0.625], [x, 3.91, -0.625], 'liso', 0x82766a);
  }
  caja(t0, 10, 3.84, 3.94, -0.7, -0.6, 'metal', 0xb9bab4);

  // ---------- Rear (inferred) ----------
  for (const [a, b] of [[0.8, 2.8], [4.3, 6.8], [8.1, 9.5]]) {
    ventana('fondo', a, b, 4.6, 6.0, 15.0, {vidrio: 0x7d8c8a, marco: BLANCO, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, 4.48, 4.6, 15.0, 15.12, 'concreto', 0xaaa08c);
  }
  ventana('fondo', 0.8, 2.8, 1.0, 2.6, 15.0, {vidrio: 0x7d8c8a, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 4.3, 6.8, 0.1, 2.6, 15.0, {vidrio: 0x7d8c8a, marco: BLANCO, nx: 3, ny: 1});
  caja(8.3, 9.2, 0, 2.2, 15.0, 15.06, 'metal', 0x7b7d78);
  caja(0, 10, 3.35, 3.5, 15.0, 15.08, 'concreto', 0xaaa08c);
}
