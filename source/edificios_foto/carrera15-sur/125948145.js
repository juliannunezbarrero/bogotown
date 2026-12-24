export const medidas = { ancho: 12.0, fondo: 24.5, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdb78e, CREMA2 = 0xbfa981, NEGRO = 0x1d2023, BLANCO = 0xe6e6e2;
  const ROJO = 0xdc4b3e, AZUL = 0x1f3560, PARED = 0xb3a88f, TEJA = 0x6f706c;
  const VID = 0x4b565a, CORTINA = 0x8d9494, VERDE = 0xa3c4b8;

  // ---------- massing ----------
  caja(0, 12, 2.95, 10.15, 0.2, 13.65, 'concreto', PARED);
  caja(0, 10.3, 0, 2.95, 0.2, 13.65, 'concreto', PARED);
  caja(10.3, 12, 0, 2.95, 1.2, 13.65, 'concreto', 0x3a3838);
  caja(0, 9.1, 0, 10.15, 13.65, 16.25, 'concreto', PARED);
  caja(0, 11.9, 0, 10.15, 16.25, 20.8, 'concreto', PARED);
  caja(6.5, 11.9, 0, 3.0, 20.8, 24.3, 'concreto', PARED);

  // ---------- upper facade skin ----------
  caja(0, 6.4, 2.95, 10.15, 0, 0.2, 'concreto', CREMA);
  caja(11.8, 12, 2.95, 10.15, 0, 0.2, 'concreto', CREMA);
  const bandas = [[2.95, 3.1], [5.1, 5.6], [7.55, 7.9], [9.85, 10.15]];
  for (const b of bandas) caja(6.4, 11.8, b[0], b[1], 0, 0.2, 'concreto', CREMA);

  // faint stone slab joints
  for (const y of [5.98, 8.2]) caja(0.15, 6.4, y, y + 0.02, -0.008, 0, 'liso', CREMA2);
  for (const x of [2.75, 6.1]) caja(x, x + 0.02, 3.05, 10.15, -0.008, 0, 'liso', CREMA2);

  // ---------- small windows, floors 3 and 4 ----------
  const chica = (a0, a1, y0, y1, vidrio) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio, marco: NEGRO, grosor: 0.08, saliente: 0.09});
    const m = (a0 + a1) / 2, h = y0 + (y1 - y0) * 0.52;
    caja(m - 0.035, m + 0.035, y0 + 0.05, y1 - 0.05, -0.07, 0, 'metal', NEGRO);
    caja(m, a1 - 0.05, h - 0.03, h + 0.03, -0.07, 0, 'metal', NEGRO);
  };
  chica(0.2, 2.2, 8.5, 9.85, CORTINA);
  chica(3.4, 5.45, 8.5, 9.85, CORTINA);
  chica(0.2, 2.2, 6.2, 7.55, VID);
  chica(3.4, 5.45, 6.2, 7.55, VID);

  // posters stuck to the third-floor windows
  const cartel = (a0, a1) => {
    const m = (a0 + a1) / 2, h = 6.2 + 1.35 * 0.52;
    const hojas = [[a0 + 0.12, m - 0.07, 6.32, 7.43], [m + 0.07, a1 - 0.12, 6.32, h - 0.07], [m + 0.07, a1 - 0.12, h + 0.07, 7.43]];
    hojas.forEach((q, i) => {
      pano('frente', q[0], q[1], q[2], q[3], -0.012, 'liso', 0x9fb8a4);
      pano('frente', q[0] + 0.05, q[1] - 0.05, q[2] + 0.05, q[3] - 0.05, -0.02, 'liso', 0xe4ebe4);
      if (i === 0) {
        const c = (q[0] + q[1]) / 2;
        caja(c - 0.27, c - 0.05, 7.08, 7.12, -0.03, -0.012, 'liso', 0x4a3a32);
        caja(c + 0.05, c + 0.27, 7.08, 7.12, -0.03, -0.012, 'liso', 0x4a3a32);
        aviso('frente', q[0] + 0.07, q[1] - 0.07, 6.38, 6.52, -0.03, '322 456 7404', {fondo: 0x3f7a6a, tinta: 0xffffff});
      } else {
        aviso('frente', q[0] + 0.12, q[1] - 0.12, q[2] + 0.17, q[3] - 0.13, -0.03, i === 1 ? 'Cursos' : 'Cejas', {fondo: 0xe4ebe4, tinta: 0x4a5a50});
      }
    });
  };
  cartel(0.2, 2.2);
  cartel(3.4, 5.45);

  // ---------- second floor, left and centre ----------
  ventana('frente', 0.2, 2.25, 3.65, 5.1, 0, {vidrio: VERDE, marco: NEGRO, grosor: 0.07, saliente: 0.09, nx: 2, ny: 1});
  aviso('frente', 0.33, 1.13, 4.42, 4.56, -0.02, 'Diseño de sonrisa', {fondo: VERDE, tinta: 0x4c6b62});
  aviso('frente', 0.33, 1.13, 4.27, 4.41, -0.02, 'Rehabilitación oral', {fondo: VERDE, tinta: 0x4c6b62});
  aviso('frente', 0.33, 1.13, 4.12, 4.26, -0.02, 'Implantología oral', {fondo: VERDE, tinta: 0x4c6b62});

  ventana('frente', 3.4, 5.8, 3.08, 5.12, 0, {vidrio: VERDE, marco: NEGRO, grosor: 0.07, saliente: 0.09});
  pano('frente', 4.28, 4.92, 3.85, 4.5, -0.02, 'liso', 0xdfe9e4);
  rejilla(4.33, 4.87, 3.9, 4.45, 7, 7, (a0, a1, y0, y1, i, j) => {
    const esquina = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    if (esquina || (i * 3 + j * 5 + i * j) % 3 === 0) pano('frente', a0, a1, y0, y1, -0.028, 'liso', 0x6f8f86);
  }, {margenX: 0, margenY: 0});
  aviso('frente', 3.85, 5.4, 3.36, 3.54, -0.02, 'DR. ANDERSSON URUEÑA', {fondo: VERDE, tinta: 0x4c6b62});

  // white clinic sign above the central window
  caja(3.4, 5.8, 5.17, 5.85, -0.14, 0, 'liso', 0xe9e8e4);
  const logo = (x, y, s, z, c1, c2) => {
    cuad([x, y, z], [x + 0.2 * s, y, z], [x + 0.62 * s, y + s, z], [x + 0.42 * s, y + s, z], 'liso', c1);
    cuad([x + 0.42 * s, y + s, z], [x + 0.62 * s, y + s, z], [x + 1.0 * s, y, z], [x + 0.78 * s, y, z], 'liso', c1);
    cuad([x + 0.95 * s, y + 0.5 * s, z], [x + 1.15 * s, y + s, z], [x + 1.5 * s, y + 0.6 * s, z], [x + 1.25 * s, y + 0.1 * s, z], 'liso', c2);
  };
  logo(3.5, 5.36, 0.32, -0.15, 0x17181a, 0x4a4c50);
  aviso('frente', 4.05, 5.72, 5.5, 5.72, -0.15, 'DR. ANDERSSON URUEÑA', {fondo: 0xe9e8e4, tinta: 0x55575a});
  aviso('frente', 4.2, 5.55, 5.32, 5.45, -0.15, 'ALTA ESTÉTICA DENTAL', {fondo: 0xe9e8e4, tinta: 0x55575a});

  // ---------- large right-hand windows, recessed ----------
  ventana('frente', 6.4, 11.8, 7.9, 9.85, 0.2, {vidrio: CORTINA, marco: NEGRO, grosor: 0.09, saliente: 0.24, nx: 6, ny: 3});
  ventana('frente', 6.4, 11.8, 5.6, 7.55, 0.2, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.24, nx: 6, ny: 3});
  ventana('frente', 6.4, 11.8, 3.1, 5.1, 0.2, {vidrio: 0x2c3337, marco: NEGRO, grosor: 0.09, saliente: 0.24, nx: 3, ny: 1});
  // tilting sashes
  ventana('frente', 8.2, 9.08, 9.2, 9.76, 0.15, {vidrio: 0xb4bdbd, marco: NEGRO, grosor: 0.05, saliente: 0.05});
  caja(8.2, 9.08, 9.2, 9.76, 0.15, 0.2, 'metal', NEGRO);
  // pink eyebrow banner
  caja(6.7, 8.65, 6.12, 6.64, -0.03, 0.2, 'liso', 0xe6bcc4);
  aviso('frente', 6.75, 7.85, 6.2, 6.56, -0.04, 'Cejas & Pestañas', {fondo: 0xe6bcc4, tinta: 0x54343c});
  caja(7.93, 8.2, 6.4, 6.44, -0.04, -0.03, 'liso', 0x4a3030);
  caja(8.3, 8.57, 6.4, 6.44, -0.04, -0.03, 'liso', 0x4a3030);

  // wavy frosted film on the second-floor glazing
  const N = 18, xa = 6.49, xb = 11.71;
  const ola = t => 3.52 + 0.17 * Math.cos(t * Math.PI * 2) + 0.04 * Math.sin(t * Math.PI * 4);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
    cuad([x0, 3.18, 0.13], [x1, 3.18, 0.13], [x1, ola(t1), 0.13], [x0, ola(t0), 0.13], 'liso', 0xb9cbc8);
  }
  logo(8.75, 4.2, 0.5, 0.13, 0x0c0e14, 0x263050);

  // instagram lettering on the concrete band
  caja(7.75, 7.93, 5.22, 5.4, -0.03, 0, 'liso', 0xc64a78);
  aviso('frente', 7.98, 10.65, 5.2, 5.42, -0.015, '@DR.ANDERSSONURUENA', {fondo: CREMA, tinta: 0xf7f5ee});

  // ---------- ground floor ----------
  caja(0, 12, 2.9, 3.02, -0.05, 0.2, 'metal', NEGRO);
  caja(0, 4.95, 0, 2.38, 0, 0.2, 'liso', BLANCO);
  caja(0, 10.3, 2.38, 2.9, 0, 0.2, 'liso', BLANCO);
  caja(6.28, 6.42, 0, 2.38, 0, 0.2, 'liso', BLANCO);
  caja(9.9, 10.3, 0, 2.38, 0, 1.2, 'liso', BLANCO);
  caja(11.8, 12, 0, 2.9, 0, 1.2, 'ladrillo', 0x7d5a45);
  caja(10.3, 11.8, 2.38, 2.9, 0, 0.2, 'liso', NEGRO);

  // red shopfront for rent
  caja(0.2, 4.9, 0.04, 2.34, -0.04, 0, 'liso', ROJO);
  aviso('frente', 0.45, 4.75, 1.1, 1.98, -0.05, '3153670952', {fondo: ROJO, tinta: 0x1a1414});
  aviso('frente', 0.5, 4.5, 2.41, 2.87, -0.012, 'ARRIENDO LOCAL', {fondo: BLANCO, tinta: 0x141414});
  caja(4.5, 4.77, 2.03, 2.3, -0.06, -0.04, 'metal', 0x4a2420);
  cuad([4.52, 2.05, -0.066], [4.56, 2.05, -0.066], [4.75, 2.28, -0.066], [4.71, 2.28, -0.066], 'liso', 0x130c0c);
  cuad([4.71, 2.05, -0.066], [4.75, 2.05, -0.066], [4.56, 2.28, -0.066], [4.52, 2.28, -0.066], 'liso', 0x130c0c);
  caja(0.32, 0.57, 2.03, 2.26, -0.06, -0.04, 'metal', 0x6b5a33);

  // blue metal door
  caja(4.95, 6.28, 0, 2.38, 0.08, 0.2, 'metal', AZUL);
  for (const x of [5.0, 5.63, 6.2]) caja(x, x + 0.05, 0.03, 2.34, 0.04, 0.08, 'metal', 0x182a4e);
  for (const y of [0.05, 1.15, 2.28]) caja(5.0, 6.25, y, y + 0.05, 0.05, 0.08, 'metal', 0x182a4e);
  caja(5.95, 6.08, 1.0, 1.14, 0.03, 0.08, 'metal', 0xa9b0b8);

  // glazed shop behind the blue gate
  pano('frente', 6.42, 9.9, 0, 2.38, 0.18, 'vidrio', 0x39474f);
  for (let i = 0; i <= 28; i++) {
    const x = 6.44 + i * (3.42 / 28), g = i % 7 === 0 ? 0.045 : 0.018;
    caja(x - (i ? g / 2 : 0), x + g, 0, 2.38, 0.05, 0.09, 'metal', AZUL);
  }
  for (const y of [0.04, 0.75, 1.5, 2.3]) caja(6.42, 9.9, y, y + 0.05, 0.04, 0.09, 'metal', AZUL);
  caja(6.35, 9.75, 2.42, 2.88, -0.06, 0, 'liso', 0xd5e3ee);
  aviso('frente', 6.42, 9.25, 2.47, 2.83, -0.07, 'OSTICO - LINEA BLANDA', {fondo: 0xd5e3ee, tinta: 0x2461a8});
  caja(9.38, 9.64, 2.52, 2.78, -0.075, -0.06, 'liso', 0x3a78bd);
  caja(9.44, 9.58, 2.58, 2.72, -0.085, -0.075, 'liso', 0xd5e3ee);

  // dark recessed entrance with grille and awning
  pano('frente', 10.3, 11.8, 0, 2.38, 1.18, 'vidrio', 0x24232a);
  for (let i = 0; i <= 12; i++) {
    const x = 10.3 + i * (1.48 / 12);
    caja(x, x + 0.02, 0, 2.38, 0.12, 0.15, 'metal', 0x17171a);
  }
  for (const y of [0.05, 1.1, 2.3]) caja(10.3, 11.8, y, y + 0.05, 0.11, 0.15, 'metal', 0x17171a);
  inclinado(10.15, 12, 2.42, -0.9, 2.95, 0, 'liso', 0x1b1a1d);
  caja(10.15, 12, 2.2, 2.42, -0.9, -0.87, 'liso', 0x1b1a1d);
  for (const x of [10.15, 12])
    cuad([x, 2.2, -0.9], [x, 2.42, -0.9], [x, 2.95, 0], [x, 2.2, 0], 'liso', 0x1b1a1d);
  aviso('frente', 10.25, 11.2, 2.23, 2.39, -0.91, 'Cra 15 # 83-97', {fondo: 0x1b1a1d, tinta: 0xe8e8e8});
  aviso('frente', 11.4, 11.92, 2.22, 2.4, -0.91, 'bindi', {fondo: 0x1b1a1d, tinta: 0xffffff});

  // ---------- downpipes ----------
  caja(0.03, 0.12, 2.95, 10.1, -0.1, 0, 'metal', 0xd6ccb4);
  caja(11.86, 11.95, 3.0, 9.9, -0.1, 0, 'metal', 0xd6ccb4);
  caja(11.6, 11.95, 9.88, 9.98, -0.1, 0, 'metal', 0xd6ccb4);

  // ---------- roof ----------
  caja(0, 12, 10.13, 10.3, -0.35, 13.65, 'metal', 0x2a2c2d);
  inclinado(0, 12, 10.31, -0.35, 10.95, 6.7, 'metal', TEJA);
  cuad([0, 10.95, 6.7], [12, 10.95, 6.7], [12, 10.31, 13.65], [0, 10.31, 13.65], 'metal', TEJA);
  for (const x of [0, 12]) {
    cuad([x, 10.25, -0.35], [x, 10.31, -0.35], [x, 10.95, 6.7], [x, 10.25, 6.7], 'concreto', PARED);
    cuad([x, 10.25, 6.7], [x, 10.95, 6.7], [x, 10.31, 13.65], [x, 10.25, 13.65], 'concreto', PARED);
  }
  techo(0, 9.1, 13.65, 16.25, 10.17, 'concreto', 0x85837c);
  techo(0, 11.9, 16.25, 20.8, 10.17, 'concreto', 0x85837c);
  caja(0, 11.9, 10.15, 10.4, 20.65, 20.8, 'concreto', PARED);
  caja(0, 0.15, 10.15, 10.4, 13.65, 20.65, 'concreto', PARED);
  caja(11.75, 11.9, 10.15, 10.4, 16.25, 20.65, 'concreto', PARED);
  techo(6.5, 11.9, 20.8, 24.3, 3.02, 'concreto', 0x85837c);
  caja(6.5, 11.9, 3.0, 3.25, 24.15, 24.3, 'concreto', PARED);

  // ---------- rear and light well ----------
  const op = {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1};
  for (const y of [3.75, 6.2, 8.5]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.3, 20.8, op);
    ventana('fondo', 3.7, 5.5, y, y + 1.3, 20.8, op);
    ventana('fondo', 7.3, 10.9, y, y + 1.3, 20.8, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 4, ny: 1});
    ventana('der', 14.2, 15.7, y, y + 1.3, 9.1, op);
    ventana('fondo', 9.8, 11.4, y, y + 1.3, 13.65, op);
  }
  ventana('fondo', 0.8, 2.6, 1.0, 2.3, 20.8, op);
  pano('fondo', 3.9, 4.9, 0, 2.2, 20.82, 'metal', 0x4a4d50);
  ventana('fondo', 7.2, 8.9, 1.0, 2.3, 24.3, op);
  pano('fondo', 9.7, 10.7, 0, 2.2, 24.32, 'metal', 0x4a4d50);
}
