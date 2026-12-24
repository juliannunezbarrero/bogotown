export const medidas = { ancho: 21.1, fondo: 32.6, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa3242b, ROJO_OSC = 0x8a1f26, BLANCO = 0xe6e6e8, BLANCO2 = 0xd6d6d6;
  const GRIS = 0x9a9a94, MANCHA = 0x7f8078, ACERO = 0xb4b8ba, OSCURO = 0x24272b;
  const VID = 0x36424a, NEGRO = 0x1f2126, PIEDRA = 0x8b8378;
  const T = 1.2; // entrance terrace level

  // ---------- main body ----------
  caja(0.1, 21.1, 0, 6.45, 3.1, 32.6, 'concreto', BLANCO2);
  techo(0.35, 20.85, 3.35, 32.35, 6.47, 'concreto', 0x85857f);
  // parapets
  caja(0.1, 21.1, 6.45, 6.88, 3.1, 3.35, 'liso', BLANCO2);
  caja(0.1, 21.1, 6.45, 6.88, 32.35, 32.6, 'concreto', GRIS);
  caja(0.1, 0.35, 6.45, 6.88, 3.35, 32.35, 'concreto', GRIS);
  caja(20.85, 21.1, 6.45, 6.88, 3.35, 32.35, 'concreto', GRIS);
  // weathered copings
  caja(0.1, 21.1, 6.88, 6.98, 3.1, 3.38, 'concreto', MANCHA);
  caja(0.1, 21.1, 6.88, 6.98, 32.32, 32.6, 'concreto', MANCHA);
  caja(0.1, 0.38, 6.88, 6.98, 3.38, 32.32, 'concreto', MANCHA);
  caja(20.82, 21.1, 6.88, 6.98, 3.38, 32.32, 'concreto', MANCHA);
  // roof: skylights and equipment
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 5.5;
    caja(4.2, 7.2, 6.45, 6.72, z, z + 1.6, 'metal', 0x8d9296);
    techo(4.3, 7.1, z + 0.1, z + 1.5, 6.74, 'vidrio', 0x8fa3ab);
    caja(13.2, 16.2, 6.45, 6.72, z, z + 1.6, 'metal', 0x8d9296);
    techo(13.3, 16.1, z + 0.1, z + 1.5, 6.74, 'vidrio', 0x8fa3ab);
  }
  caja(9.4, 10.6, 6.45, 7.1, 14, 15, 'metal', 0xb9bcbc);
  caja(9.4, 10.6, 6.45, 7.1, 16, 17, 'metal', 0xb9bcbc);
  caja(18, 19.2, 6.45, 7.05, 26, 27.2, 'metal', 0xa9adad);

  // ---------- left red volume with the tall showcase ----------
  caja(0.1, 0.75, 0, 6.35, 0, 3.1, 'liso', ROJO);
  caja(0.1, 5.0, 6.35, 7.15, 0, 3.1, 'liso', ROJO);
  caja(0.75, 4.95, 0, 2.2, 0.08, 3.1, 'liso', BLANCO);
  caja(0.75, 4.9, 2.2, 6.35, 0.2, 3.1, 'vidrio', VID);
  ventana('frente', 0.77, 4.9, 2.2, 6.35, 0.18, {vidrio: VID, marco: 0xc9cccd, grosor: 0.06, nx: 3, ny: 1});
  ventana('der', 0.22, 3.08, 2.2, 6.35, 4.91, {vidrio: VID, marco: 0xc9cccd, grosor: 0.06, nx: 2, ny: 1});
  aviso('frente', 1.2, 3.5, 4.72, 5.0, 0.1, 'PERSONAS QUE', {fondo: 0x39434a, tinta: 0xaeb6ba});
  aviso('frente', 1.2, 3.5, 4.4, 4.68, 0.1, 'DUERMAN MEJOR', {fondo: 0x39434a, tinta: 0xaeb6ba});
  aviso('frente', 1.9, 2.9, 4.02, 4.32, 0.1, 'Spring', {fondo: 0x39434a, tinta: 0xe8e8e8});

  // ---------- second red volume ----------
  caja(7.0, 8.1, 0, 4.3, 1.5, 3.1, 'liso', ROJO);
  caja(7.0, 11.4, 4.3, 6.35, 1.5, 3.1, 'liso', ROJO);
  caja(8.1, 11.4, 0, 1.5, 1.55, 3.1, 'liso', ROJO_OSC);
  caja(8.1, 11.4, 1.5, 4.3, 1.85, 3.1, 'vidrio', VID);
  ventana('frente', 8.1, 10.95, 1.5, 4.3, 1.83, {vidrio: VID, marco: 0x33363a, grosor: 0.06, nx: 2, ny: 1});
  // shop window graphics
  aviso('frente', 8.95, 9.85, 3.4, 3.72, 1.75, 'CON-', {fondo: 0x262b30, tinta: 0xffffff});
  aviso('frente', 8.95, 10.0, 3.06, 3.38, 1.75, 'QUISTA', {fondo: 0x262b30, tinta: 0xffffff});
  aviso('frente', 8.95, 10.0, 2.88, 3.03, 1.75, 'tu descanso', {fondo: 0x262b30, tinta: 0xd8d8d8});
  const corazon = (x, y, s, txt) => {
    const z = 1.74, c = 0xd2232f;
    cuad([x, y - s, z], [x + s, y + s * 0.25, z], [x + s * 0.55, y + s * 0.8, z], [x, y + s * 0.5, z], 'liso', c);
    cuad([x, y - s, z], [x, y + s * 0.5, z], [x - s * 0.55, y + s * 0.8, z], [x - s, y + s * 0.25, z], 'liso', c);
    aviso('frente', x - s * 0.55, x + s * 0.55, y - s * 0.15, y + s * 0.35, z - 0.02, txt, {fondo: c, tinta: 0xffffff});
  };
  corazon(10.05, 3.72, 0.3, '60%');
  corazon(10.6, 3.62, 0.3, '50%');
  corazon(10.42, 3.12, 0.3, '40%');
  // white bars next to the entrance
  for (let i = 0; i < 4; i++) {
    const x = 10.98 + i * 0.11;
    caja(x, x + 0.035, 1.5, 4.3, 1.72, 1.86, 'metal', 0xd5d7d8);
  }

  // ---------- white volume: projecting fascia ----------
  caja(11.4, 21.1, 4.4, 6.7, 0.7, 3.1, 'liso', BLANCO);
  caja(11.4, 21.1, 6.7, 6.76, 0.7, 3.1, 'concreto', 0xa9a9a3);
  aviso('frente', 14.8, 19.2, 4.88, 6.3, 0.66, 'Spring', {fondo: BLANCO, tinta: 0xb3262f});
  // terrace
  caja(11.4, 21.1, 0, T, 0.7, 3.1, 'concreto', 0x5c5b5a);
  // columns
  caja(11.4, 12.05, T, 4.4, 1.1, 3.1, 'liso', BLANCO);
  caja(14.85, 15.3, T, 4.4, 1.1, 3.1, 'liso', BLANCO);
  caja(19.4, 19.65, T, 4.4, 1.1, 3.1, 'liso', BLANCO);
  caja(20.7, 21.1, T, 4.4, 1.0, 3.1, 'liso', BLANCO);

  // recessed glass entrance with folding lattice
  caja(12.05, 14.85, T, 4.4, 2.7, 3.1, 'vidrio', 0x3b454b);
  ventana('frente', 12.05, 14.85, T, 4.4, 2.68, {vidrio: 0x3b454b, marco: 0xcfd2d3, grosor: 0.07, nx: 3, ny: 1});
  rejilla(12.05, 14.85, T, 4.4, 9, 6, (a0, a1, y0, y1) => {
    const z = 2.58, g = 0.035;
    cuad([a0, y0, z], [a0 + g, y0, z], [a1, y1, z], [a1 - g, y1, z], 'metal', 0xdfe1e2);
    cuad([a1 - g, y0, z], [a1, y0, z], [a0 + g, y1, z], [a0, y1, z], 'metal', 0xdfe1e2);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 3; i++) {
    const x = 12.05 + i * (2.8 - 0.06) / 3;
    caja(x, x + 0.06, T, 4.4, 2.54, 2.7, 'metal', 0xd5d7d8);
  }

  // roller shutter
  caja(15.3, 19.4, T, 4.4, 1.6, 3.1, 'metal', 0x55575a);
  for (let i = 0; i < 20; i++) {
    const y = T + 0.06 + i * 0.148;
    caja(15.36, 19.34, y, y + 0.07, 1.56, 1.6, 'metal', 0x85878a);
  }
  caja(15.3, 19.4, 4.15, 4.4, 1.4, 1.6, 'liso', BLANCO2);
  for (let i = 0; i < 16; i++) {
    const x = 15.36 + i * 0.249;
    pano('frente', x, x + 0.245, 1.93, 2.07, 1.54, 'liso', i % 2 ? 0x222222 : 0xc99a2c);
  }

  // white grille door
  caja(19.65, 20.7, T, 4.4, 1.5, 3.1, 'liso', 0x3a3d40);
  caja(19.65, 20.7, 4.1, 4.4, 1.38, 1.5, 'liso', BLANCO);
  for (let i = 0; i < 7; i++) {
    const x = 19.65 + i * (1.05 - 0.05) / 6;
    caja(x, x + 0.05, T, 4.1, 1.42, 1.5, 'metal', 0xf0f0f0);
    if (i < 6) for (let j = 0; j < 5; j++) {
      const y = T + 0.12 + j * 0.62 + (i % 2) * 0.28;
      caja(x + 0.05, x + 0.167, y, y + 0.06, 1.42, 1.5, 'metal', 0xf0f0f0);
    }
  }

  // ---------- access: stairs, slope, ramps ----------
  for (let i = 0; i < 7; i++) {
    const z = -1.5 + i * 0.314, y = T * (i + 1) / 7;
    caja(13.7, 17.2, 0, y, z, i === 6 ? 0.7 : z + 0.314, 'liso', NEGRO);
    pano('frente', 13.7, 17.2, y - 0.025, y, z - 0.004 < -1.5 ? -1.5 : z - 0.004, 'liso', 0x6a6c70);
  }
  // stone slope in front of the shutter
  inclinado(17.2, 19.8, 0, -1.5, T, 0.7, 'concreto', PIEDRA);
  cuad([17.2, 0, -1.5], [17.2, 0, 0.7], [17.2, T, 0.7], [17.2, T, 0.7], 'concreto', PIEDRA);
  // pale side steps on the right
  for (let i = 0; i < 5; i++) {
    const z = -1.5 + i * 0.44;
    caja(19.8, 21.1, 0, T * (i + 1) / 5, z, z + 0.44, 'concreto', 0xb5b0a6);
  }
  // landing and parapet by the stairs
  caja(11.4, 13.5, 0, T, -0.7, 0.7, 'concreto', BLANCO2);
  caja(13.5, 13.7, 0, 1.45, -1.5, 0.7, 'liso', BLANCO);
  // planter beneath the second showcase
  caja(7.0, 11.4, 0, 1.0, 0, 1.5, 'concreto', BLANCO2);
  techo(7.15, 11.3, 0.15, 1.45, 1.02, 'liso', 0x4d5a36);

  // two sloping ramp flights
  const xa = 0.3, xb = 11.4;
  cuad([xa, 0, -0.7], [xb, 0, -0.7], [xb, T, -0.7], [xa, 0.75, -0.7], 'concreto', BLANCO);
  cuad([xa, 0.75, -0.7], [xb, T, -0.7], [xb, T, 0], [xa, 0.75, 0], 'concreto', 0x9d9b96);
  cuad([xa, 0, 0], [xb, 0, 0], [xb, T, 0], [xa, 0.75, 0], 'concreto', BLANCO2);
  cuad([xa, 0, -1.5], [xb, 0, -1.5], [xb, 0.3, -1.5], [xa, 0.95, -1.5], 'concreto', BLANCO);
  cuad([xa, 0.95, -1.5], [xb, 0.3, -1.5], [xb, 0.3, -1.38], [xa, 0.95, -1.38], 'concreto', BLANCO2);
  cuad([xa, 0, -1.38], [xb, 0, -1.38], [xb, 0.3, -1.38], [xa, 0.95, -1.38], 'concreto', BLANCO2);
  cuad([xa, 0.75, -1.38], [xb, 0.04, -1.38], [xb, 0.04, -0.7], [xa, 0.75, -0.7], 'concreto', 0x9d9b96);
  cuad([xa, 0, -1.5], [xa, 0, 0], [xa, 0.75, 0], [xa, 0.95, -1.5], 'concreto', BLANCO);

  // sloping steel handrails
  const riel = (x0, y0, x1, y1, z, n, h) => {
    for (let k = 1; k <= 3; k++) {
      const d = h * k / 3, g = 0.05;
      cuad([x0, y0 + d - g, z], [x1, y1 + d - g, z], [x1, y1 + d, z], [x0, y0 + d, z], 'metal', ACERO);
      cuad([x0, y0 + d, z], [x1, y1 + d, z], [x1, y1 + d, z + g], [x0, y0 + d, z + g], 'metal', ACERO);
    }
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      caja(x - 0.025, x + 0.025, y - 0.05, y + h, z, z + 0.05, 'metal', ACERO);
    }
  };
  riel(0.4, 0.946, 11.3, 0.306, -1.46, 8, 0.6);
  riel(0.4, 0.754, 11.3, 1.196, -0.68, 8, 0.8);
  baranda('frente', 11.4, 13.5, T, -0.66, {alto: 0.85, color: ACERO, cada: 0.7});
  // stair handrail
  for (let k = 1; k <= 3; k++) {
    const d = 0.3 * k;
    cuad([17.15, 0.17 + d, -1.4], [17.15, T + d, 0.65], [17.15, T + d + 0.05, 0.65], [17.15, 0.22 + d, -1.4], 'metal', ACERO);
  }
  caja(17.12, 17.18, 0.1, 1.13, -1.43, -1.37, 'metal', ACERO);
  caja(17.12, 17.18, 0.6, 1.66, -0.41, -0.35, 'metal', ACERO);
  caja(17.12, 17.18, T, T + 0.95, 0.62, 0.68, 'metal', ACERO);
  baranda('frente', 15.4, 17.15, T, 0.75, {alto: 0.95, color: ACERO, cada: 0.45});

  // ---------- party walls and back ----------
  pano('der', 3.1, 8.5, 0, 6.45, 21.1, 'liso', BLANCO);
  pano('der', 8.5, 32.6, 0, 6.45, 21.1, 'concreto', GRIS);
  pano('izq', 3.1, 32.6, 0, 6.45, 0.1, 'concreto', GRIS);
  rejilla(1.5, 19.7, 4.2, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.52, {vidrio: 0x55666d, marco: 0x55585a, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.05});
  pano('fondo', 9.2, 11.8, 0, 2.8, 32.6, 'metal', 0x6d7175);
  pano('fondo', 15, 16, 0, 2.2, 32.6, 'metal', OSCURO);
}
