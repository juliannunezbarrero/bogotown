export const medidas = { ancho: 18.0, fondo: 24.6, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd8, GRIS = 0xc3c3c2, CORNISA = 0xcbc9c4, OSC = 0x4a4d50;
  const AZUL = 0x6f9fc4, AZUL2 = 0x6c7fb4, NEGRO = 0x2a3138, MARCO = 0x55697c;
  const PISO = 0x9b9a96;

  // ---------- Main volumes ----------
  const F = 2.4;   // set-back facade plane
  const B = 0.35;  // projecting box facade plane
  caja(1.4, 16.4, 0, 13.9, F, 20.2, 'liso', GRIS);
  caja(1.4, 10.9, 0, 13.9, 20.2, 24.3, 'liso', GRIS);
  // projecting white box on the left
  caja(1.0, 11.8, 0, 10.05, B, F, 'liso', BLANCO);
  caja(1.0, 1.4, 0, 10.05, F, 6.0, 'liso', BLANCO);
  // low recessed wing at far left
  caja(0.05, 1.4, 0, 11.5, 6.0, 20.0, 'liso', BLANCO);
  // single-storey strip on the right, with terrace over it
  caja(16.4, 17.85, 0, 4.4, F, 20.2, 'liso', GRIS);
  techo(16.4, 17.85, F, 20.2, 4.41, 'concreto', PISO);

  // ---------- Projecting box: cornice and white parapet ----------
  caja(0.8, 12.0, 10.05, 10.4, 0.1, F, 'liso', CORNISA);
  caja(1.0, 8.2, 10.4, 11.7, 0.3, 0.5, 'liso', BLANCO);
  caja(1.0, 1.2, 10.4, 11.7, 0.5, F, 'liso', BLANCO);
  caja(1.2, 1.4, 10.4, 11.7, F - 0.2, F, 'liso', BLANCO);
  baranda('frente', 8.2, 11.8, 10.4, 0.45, {alto: 0.95, color: 0xb8c0c4, vidrio: 0xa9c6d6});

  // curtain wall of the box, two storeys
  ventana('frente', 1.4, 11.3, 4.95, 9.85, B, {vidrio: AZUL2, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 10, ny: 4});
  pano('frente', 1.4, 11.3, 7.32, 7.48, B - 0.06, 'liso', 0x53658a);

  // ground floor of the box
  caja(1.0, 11.8, 4.3, 4.6, 0.2, B, 'liso', CORNISA);
  for (let i = 0; i < 4; i++) {
    const a = 1.5 + i * 2.15;
    ventana('frente', a, a + 1.95, 1.15, 4.1, B, {vidrio: NEGRO, marco: 0x8d9499, nx: 2, ny: 1});
  }
  aviso('frente', 10.3, 11.6, 3.0, 3.5, B - 0.03, '15A 55', {fondo: BLANCO, tinta: 0x33363a});

  // ---------- Upper curtain wall ----------
  ventana('frente', 1.75, 15.9, 10.45, 13.75, F, {vidrio: AZUL, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 14, ny: 3});
  // full-height glass to the right of the box
  ventana('frente', 11.85, 15.9, 5.05, 10.42, F, {vidrio: AZUL, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 5});
  // white frame closing the right end
  caja(15.9, 16.4, 5.0, 13.9, F - 0.2, F, 'liso', BLANCO);
  caja(1.4, 1.75, 11.7, 13.9, F - 0.2, F, 'liso', BLANCO);

  // awning windows tilted open
  const abierta = (a0, a1, y0, y1) => {
    const zt = F - 0.05, zb = F - 0.5;
    cuad([a0, y1, zt], [a1, y1, zt], [a1, y0, zb], [a0, y0, zb], 'vidrio', 0x9dbdd2);
    cuad([a0, y1, zt], [a0 + 0.06, y1, zt - 0.02], [a0 + 0.06, y0, zb - 0.02], [a0, y0, zb], 'metal', OSC);
    cuad([a1 - 0.06, y1, zt - 0.02], [a1, y1, zt], [a1, y0, zb], [a1 - 0.06, y0, zb - 0.02], 'metal', OSC);
    cuad([a0, y0 + 0.06, zb], [a1, y0 + 0.06, zb], [a1, y0, zb - 0.02], [a0, y0, zb - 0.02], 'metal', OSC);
  };
  abierta(14.9, 15.85, 10.55, 11.6);
  abierta(11.9, 12.85, 10.55, 11.6);
  abierta(8.85, 9.8, 10.55, 11.6);

  // ---------- Entrance ----------
  // white canopy / sign fascia
  caja(11.8, 17.85, 4.4, 5.0, 1.3, F, 'liso', BLANCO);
  caja(16.4, 17.85, 4.4, 5.0, F, 2.6, 'liso', BLANCO);
  aviso('frente', 12.2, 13.7, 4.48, 4.93, 1.27, 'compensar', {fondo: BLANCO, tinta: 0x3a3a3c});
  aviso('frente', 13.8, 16.2, 4.48, 4.93, 1.27, 'salud | Plan Complementario', {fondo: BLANCO, tinta: 0x55585c});
  // orange logo at the end of the fascia
  cuad([17.0, 4.93, 1.27], [17.7, 4.93, 1.27], [17.7, 4.45, 1.27], [17.4, 4.68, 1.27], 'liso', 0xe2562b);
  // glazed ground floor
  ventana('frente', 11.95, 13.3, 1.0, 4.3, F, {vidrio: NEGRO, marco: 0x7d8488, nx: 1, ny: 1});
  ventana('frente', 13.35, 15.15, 1.0, 3.5, F, {vidrio: 0x35424a, marco: 0xaeb4b6, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 13.35, 15.15, 3.55, 4.3, F, {vidrio: NEGRO, marco: 0x7d8488, nx: 2, ny: 1});
  ventana('frente', 15.2, 17.65, 1.0, 4.3, F, {vidrio: NEGRO, marco: 0x7d8488, nx: 3, ny: 1});
  for (const x of [14.12, 14.34]) caja(x, x + 0.04, 1.7, 2.6, F - 0.14, F, 'metal', 0xd0d4d6);
  // end pier of the porch
  caja(17.7, 17.85, 0, 4.4, 1.3, F, 'liso', BLANCO);

  // raised platform, stairs and planter
  caja(11.8, 17.85, 0, 0.98, 0.3, F, 'concreto', PISO);
  const N = 6;
  for (let i = 0; i < N; i++) {
    const z0 = -1.4 + i * 0.28;
    caja(9.4, 13.2, 0, 0.98 * (i + 1) / N, z0, i === N - 1 ? B : z0 + 0.28, 'concreto', i % 2 ? 0xa6a5a1 : 0x94938f);
  }
  caja(13.2, 17.85, 0, 0.8, -0.8, 0.3, 'concreto', 0xb9b7b1);
  techo(13.35, 17.7, -0.65, 0.2, 0.82, 'liso', 0x596b3a);
  baranda('frente', 13.2, 17.8, 0.98, 0.4, {alto: 1.0, color: 0xaab0b2, vidrio: 0x86a39e});
  // sloping stair handrails with posts
  for (const x of [9.45, 13.1]) {
    cuad([x, 1.12, -1.35], [x, 1.18, -1.35], [x, 2.03, 0.25], [x, 1.97, 0.25], 'metal', 0xb5babc);
    cuad([x, 0.72, -1.35], [x, 0.76, -1.35], [x, 1.61, 0.25], [x, 1.57, 0.25], 'metal', 0xb5babc);
    caja(x - 0.025, x + 0.025, 0.1, 1.18, -1.37, -1.32, 'metal', 0xb5babc);
    caja(x - 0.025, x + 0.025, 0.5, 1.62, -0.55, -0.5, 'metal', 0xb5babc);
    caja(x - 0.025, x + 0.025, 0.9, 2.03, 0.21, 0.26, 'metal', 0xb5babc);
  }

  // balustrade of the small terrace over the ground floor
  baranda('frente', 16.4, 17.8, 5.0, 1.45, {alto: 1.0, color: 0xb8c0c4, vidrio: 0xa9bfc4});
  caja(17.7, 17.85, 4.4, 5.0, 2.6, 20.2, 'liso', BLANCO);
  baranda('der', 1.45, 20.1, 5.0, 17.78, {alto: 1.0, color: 0xb8c0c4, vidrio: 0xa9bfc4});

  // ---------- Left recessed wing ----------
  ventana('frente', 0.25, 0.98, 1.2, 11.1, 6.0, {vidrio: AZUL, marco: MARCO, grosor: 0.05, nx: 1, ny: 8});
  for (let j = 0; j < 3; j++) {
    const y = 1.3 + j * 3.4;
    for (let i = 0; i < 4; i++) {
      const z = 7.0 + i * 3.2;
      ventana('izq', z, z + 2.2, y, y + 2.1, 0.05, {vidrio: AZUL, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
    }
  }
  techo(0.05, 1.4, 6.0, 20.0, 11.51, 'concreto', PISO);
  baranda('frente', 0.1, 1.4, 11.5, 6.08, {alto: 1.0, color: 0xb8c0c4, vidrio: 0xb9cdd4});
  baranda('izq', 6.08, 19.9, 11.5, 0.12, {alto: 1.0, color: 0xb8c0c4, vidrio: 0xb9cdd4});

  // ---------- Top cornice and terrace ----------
  caja(1.1, 16.6, 13.9, 14.35, 2.0, 20.3, 'liso', CORNISA);
  caja(1.1, 10.95, 13.9, 14.35, 20.3, 24.4, 'liso', CORNISA);
  techo(1.2, 16.5, 2.1, 20.2, 14.36, 'concreto', PISO);
  techo(1.2, 10.85, 20.2, 24.3, 14.36, 'concreto', PISO);
  const vb = {alto: 1.0, color: 0xc2c8ca, vidrio: 0xbccdd2};
  baranda('frente', 1.2, 16.5, 14.35, 2.12, vb);
  baranda('izq', 2.12, 24.25, 14.35, 1.22, vb);
  baranda('der', 2.12, 20.2, 14.35, 16.48, vb);
  baranda('fondo', 1.2, 10.85, 14.35, 24.28, vb);

  // floodlights fixed to the cornices
  for (const x of [3.2, 9.7, 15.0]) {
    caja(x, x + 0.4, 14.12, 14.26, 1.72, 2.0, 'metal', OSC);
  }
  for (const x of [2.8, 10.4]) {
    caja(x, x + 0.4, 10.17, 10.31, -0.18, 0.1, 'metal', OSC);
  }

  // ---------- Set-back penthouse with overhanging roof ----------
  caja(3.4, 15.0, 14.35, 16.55, 4.6, 18.6, 'liso', 0xd2cec6);
  rejilla(4.0, 14.4, 14.6, 16.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.6, {vidrio: 0x7f97a5, marco: 0x8a9094, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0.05});
  for (let i = 0; i < 3; i++) {
    const z = 6.0 + i * 4.0;
    ventana('der', z, z + 2.6, 14.65, 16.15, 15.0, {vidrio: 0x7f97a5, marco: 0x8a9094, nx: 2, ny: 1});
    ventana('izq', z, z + 2.6, 14.65, 16.15, 3.4, {vidrio: 0x7f97a5, marco: 0x8a9094, nx: 2, ny: 1});
  }
  caja(2.6, 16.3, 16.55, 16.75, 3.0, 19.4, 'liso', 0xbdb8b0);
  caja(2.5, 16.4, 16.75, 17.0, 2.9, 19.5, 'metal', 0x73777a);
  techo(2.6, 16.3, 3.0, 19.4, 17.01, 'concreto', 0x8d8e8d);
  // rooftop masts
  caja(2.7, 2.76, 17.0, 19.0, 3.2, 3.26, 'metal', OSC);
  caja(4.5, 4.56, 17.0, 19.0, 3.2, 3.26, 'metal', OSC);

  // ---------- Right side: mostly blank wall ----------
  for (const y of [7.85, 10.85]) pano('der', F, 20.2, y, y + 0.04, 16.41, 'liso', 0xa4a5a5);
  for (let j = 0; j < 3; j++) {
    const y = 5.8 + j * 2.8;
    for (let i = 0; i < 2; i++) {
      const z = 12.0 + i * 3.8;
      ventana('der', z, z + 2.4, y, y + 1.6, 16.4, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- Left side, above the wing ----------
  for (let i = 0; i < 4; i++) {
    const z = 7.0 + i * 3.2;
    ventana('izq', z, z + 2.2, 11.95, 13.5, 1.4, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  for (let j = 0; j < 4; j++) {
    const y = 1.3 + j * 3.2;
    rejilla(1.7, 10.6, y, y + 1.8, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24.3, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
    rejilla(11.2, 16.2, y, y + 1.8, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.2, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
  }
}
