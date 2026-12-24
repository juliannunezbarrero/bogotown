export const medidas = { ancho: 18.3, fondo: 18.0, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5444, STONE = 0xb39468, STONE2 = 0xa08258, ROOF = 0x62646a, NAVY = 0x1b2138;
  const WHITE = 0xe4e4e0, SLAT = 0xc6c8c8, GLASS = 0x2a3238, DARK = 0x15171a, PLASTER = 0xd9d7d0;
  const H = 5.95, E = 6.1, R = 8.0;

  // ---------- Main volumes ----------
  caja(0.8, 15.3, 0, H, 0, 11.9, 'ladrillo', BRICK);
  caja(0.8, 7.9, 0, H, 11.9, 17.9, 'ladrillo', BRICK);
  // oblique left party wall
  cuad([0.8, 0, 0], [0.02, 0, 17.9], [0.02, H, 17.9], [0.8, H, 0], 'ladrillo', BRICK);
  pano('fondo', 0.02, 0.8, 0, H, 17.9, 'ladrillo', BRICK);

  // ---------- Set-back right annex over the passage ----------
  caja(15.3, 17.9, 2.8, 5.3, 5.2, 11.9, 'ladrillo', BRICK);
  caja(15.3, 17.9, 0, 2.8, 8.2, 11.9, 'liso', PLASTER);
  caja(17.6, 17.9, 0, 2.8, 5.2, 8.2, 'ladrillo', BRICK);
  pano('izq', 5.2, 8.2, 0, 2.8, 17.59, 'liso', PLASTER);
  pano('der', 5.2, 8.2, 0, 2.8, 15.32, 'liso', PLASTER);
  caja(15.3, 17.9, 2.72, 2.9, 5.12, 5.25, 'concreto', STONE2);
  caja(15.8, 17.2, 0, 2.2, 8.12, 8.2, 'liso', 0xc9c7c0);
  caja(15.3, 17.9, 5.3, 5.45, 5.05, 11.9, 'metal', NAVY);
  inclinado(15.3, 17.9, 5.46, 5.05, 5.9, 11.9, 'concreto', ROOF);
  pano('fondo', 15.3, 17.9, 5.45, 5.9, 11.9, 'ladrillo', BRICK);
  cuad([17.9, 5.45, 5.05], [17.9, 5.45, 11.9], [17.9, 5.9, 11.9], [17.9, 5.68, 8.5], 'ladrillo', BRICK);

  // ---------- Eaves and hipped L-shaped roof ----------
  caja(0.7, 15.45, 5.88, E, -0.5, 12.0, 'metal', NAVY);
  caja(0.3, 7.98, 5.88, E, 12.0, 17.95, 'metal', NAVY);
  caja(0.7, 15.45, 5.96, 6.12, -0.6, -0.48, 'metal', 0x151a2c);
  const A = [4, R, 6], B = [12, R, 6], C = [4, R, 15];
  cuad([0.7, E, -0.55], [15.45, E, -0.55], B, A, 'concreto', ROOF);
  cuad([15.45, E, -0.55], [15.45, E, 5.7], [15.45, E, 12], B, 'concreto', 0x5a5c62);
  cuad([15.45, E, 12], [8, E, 12], A, B, 'concreto', ROOF);
  cuad([0.7, E, -0.55], A, C, [0.1, E, 17.95], 'concreto', 0x5a5c62);
  cuad([8, E, 12], [8, E, 17.95], C, A, 'concreto', 0x5a5c62);
  cuad([0.1, E, 17.95], [4, E, 17.95], [8, E, 17.95], C, 'concreto', ROOF);
  caja(4, 12, R - 0.06, R + 0.05, 5.92, 6.08, 'concreto', 0x55575c);
  caja(3.92, 4.08, R - 0.06, R + 0.05, 6, 15, 'concreto', 0x55575c);

  // Chimney
  caja(5.2, 6.1, 6.8, 8.75, 7.2, 8.0, 'ladrillo', 0x7d4939);
  caja(5.12, 6.18, 8.65, 8.8, 7.12, 8.08, 'concreto', 0x6b5a50);
  caja(5.35, 5.6, 8.8, 9.0, 7.45, 7.75, 'ladrillo', 0x8a4f3c);
  caja(5.7, 5.95, 8.8, 9.0, 7.45, 7.75, 'ladrillo', 0x8a4f3c);

  // ---------- Stone trims of the main facade ----------
  const plinth = (a, b) => caja(a, b, 0, 0.35, -0.08, 0, 'concreto', STONE2);
  plinth(4.5, 9.2);
  plinth(10.95, 15.3);
  caja(0.8, 15.3, 5.68, 5.88, -0.06, 0, 'concreto', STONE2);
  // right corner quoins, turning the corner
  for (let i = 0; i < 14; i++) {
    const y0 = 0.35 + i * 0.38, w = i % 2 ? 0.36 : 0.46;
    caja(15.3 - w, 15.34, y0, y0 + 0.365, -0.05, w, 'concreto', i % 2 ? STONE : 0xbb9d72);
  }

  // ---------- Louvred shutters ----------
  const shutter = (a, b, y0, y1, p) => {
    caja(a, b, y0, y1, p - 0.05, p, 'liso', SLAT);
    caja(a, a + 0.07, y0, y1, p - 0.09, p - 0.05, 'liso', WHITE);
    caja(b - 0.07, b, y0, y1, p - 0.09, p - 0.05, 'liso', WHITE);
    const m = (y0 + y1) / 2;
    for (const y of [y0, m - 0.035, y1 - 0.07])
      caja(a + 0.07, b - 0.07, y, y + 0.07, p - 0.09, p - 0.05, 'liso', WHITE);
    const n = 12, h = (y1 - y0 - 0.14) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.07 + i * h;
      inclinado(a + 0.07, b - 0.07, y, p - 0.085, y + h * 0.75, p - 0.052, 'liso', WHITE);
    }
  };

  // ---------- Upper floor: four shuttered windows ----------
  const Y0 = 4.12, Y1 = 5.42;
  const ups = [
    [0.95, 2.05, 3.6, 4.5, 5, 3],
    [5.0, 5.97, 7.52, 8.38, 3, 1],
    [8.72, 9.45, 10.83, 11.62, 3, 1],
    [11.92, 12.65, 14.05, 14.8, 3, 1]
  ];
  ups.forEach(([s0, w0, w1, s1, nx, ny], i) => {
    ventana('frente', w0, w1, Y0, Y1, 0, {vidrio: GLASS, marco: WHITE, grosor: 0.07, saliente: 0.07, nx, ny});
    shutter(s0, w0 - 0.03, Y0 - 0.02, Y1 + 0.03, 0);
    shutter(w1 + 0.03, s1, Y0 - 0.02, Y1 + 0.03, 0);
    caja(w0 - 0.05, w1 + 0.05, Y0 - 0.12, Y0, -0.14, 0, 'concreto', STONE);
    caja(w0 - 0.05, w1 + 0.05, Y1, Y1 + 0.14, -0.05, 0, 'ladrillo', 0x7c4638);
    if (i > 0) {
      // low white guard across the bottom of the opening
      caja(w0 + 0.05, w1 - 0.05, Y0 + 0.3, Y0 + 0.34, -0.09, 0, 'metal', WHITE);
      for (let k = 1; k < 8; k++) {
        const x = w0 + (w1 - w0) * k / 8;
        caja(x - 0.01, x + 0.01, Y0, Y0 + 0.32, -0.085, 0, 'metal', WHITE);
      }
    }
    if (i === 1 || i === 3) {
      // dark casements standing open
      caja(w0, w0 + 0.05, Y0 + 0.05, Y1 - 0.04, -0.38, 0, 'metal', DARK);
      caja(w1 - 0.05, w1, Y0 + 0.05, Y1 - 0.04, -0.38, 0, 'metal', DARK);
    }
  });

  // ---------- Navy downpipes ----------
  for (const x of [0.86, 4.77, 8.55, 14.86]) {
    caja(x - 0.055, x + 0.055, 0, 5.9, -0.16, -0.04, 'metal', NAVY);
    for (const y of [0.6, 2.4, 4.0, 5.5]) caja(x - 0.08, x + 0.08, y, y + 0.06, -0.17, 0, 'metal', NAVY);
    caja(x - 0.09, x + 0.09, 5.65, 5.9, -0.3, 0, 'metal', NAVY);
  }

  // ---------- Ground floor: ETHOS shopfront ----------
  caja(0.95, 4.55, 2.02, 2.5, -0.12, 0, 'concreto', STONE);
  caja(4.05, 4.55, 0, 2.02, -0.12, 0, 'concreto', STONE);
  caja(0.92, 1.1, 0, 2.02, -0.12, 0, 'concreto', STONE);
  caja(0.92, 4.6, 2.46, 2.54, -0.17, 0, 'concreto', STONE2);
  ventana('frente', 1.1, 3.0, 0.12, 2.02, 0, {vidrio: 0x34443f, marco: 0x3a3a38, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.0, 4.05, 0.02, 2.02, 0, {vidrio: 0x1e2220, marco: 0x2a2a2a, grosor: 0.06, nx: 1, ny: 1});
  caja(1.1, 3.0, 0, 0.12, -0.08, 0, 'concreto', STONE2);
  caja(3.12, 3.15, 0.8, 1.3, -0.12, 0, 'metal', 0xb8b8b8);
  aviso('frente', 1.9, 4.0, 2.78, 3.36, -0.04, 'ETHOS', {fondo: BRICK, tinta: 0xf0eee6});
  aviso('frente', 3.2, 3.98, 2.6, 2.77, -0.04, 'ACTIVE', {fondo: BRICK, tinta: 0xe0ddd0});

  // ---------- Ground floor: display windows ----------
  const display = (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, 0, {vidrio: 0x20272b, marco: 0xd2cfc4, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
    caja(a - 0.12, b + 0.12, y0 - 0.14, y0, -0.16, 0, 'concreto', STONE);
    caja(a - 0.06, b + 0.06, y1, y1 + 0.16, -0.05, 0, 'ladrillo', 0x7c4638);
  };
  display(5.5, 7.42, 0.62, 2.66);
  // ice-cream graphic
  const zi = -0.07;
  cuad([6.18, 1.42, zi], [6.72, 1.42, zi], [6.48, 0.72, zi], [6.42, 0.72, zi], 'liso', 0xc98f5a);
  cuad([6.0, 1.42, zi], [6.9, 1.42, zi], [6.84, 1.72, zi], [6.06, 1.72, zi], 'liso', 0xe3a5a6);
  cuad([6.12, 1.72, zi], [6.78, 1.72, zi], [6.7, 2.02, zi], [6.2, 2.02, zi], 'liso', 0xedb9b8);
  cuad([6.24, 2.02, zi], [6.66, 2.02, zi], [6.5, 2.4, zi], [6.4, 2.4, zi], 'liso', 0xe3a5a6);
  aviso('frente', 6.93, 7.32, 2.3, 2.5, -0.075, 'OPEN', {fondo: 0x173a44, tinta: 0x9fe8e0});
  // timber sign above it
  caja(6.0, 7.15, 2.98, 3.4, -0.08, 0, 'liso', 0x8c7350);
  caja(6.06, 7.09, 3.04, 3.34, -0.1, -0.08, 'liso', 0x9c835d);

  display(12.4, 14.08, 0.66, 2.7);
  aviso('frente', 12.58, 13.9, 1.72, 2.08, -0.075, 'FIGARO', {fondo: 0x20272b, tinta: 0xd9b469});
  aviso('frente', 12.75, 13.73, 1.42, 1.58, -0.075, 'EMPANADAS ARGENTINAS', {fondo: 0x20272b, tinta: 0xc9a65f});
  caja(12.38, 14.1, 2.98, 3.48, -0.09, 0, 'liso', 0x9a7142);
  aviso('frente', 12.42, 14.06, 3.02, 3.44, -0.1, 'FIGARO', {fondo: 0xa87c49, tinta: 0x17130f});
  // twin spotlights
  caja(11.68, 11.98, 2.98, 3.04, -0.1, 0, 'metal', DARK);
  caja(11.66, 11.78, 2.84, 3.0, -0.24, -0.06, 'metal', DARK);
  caja(11.88, 12.0, 2.84, 3.0, -0.24, -0.06, 'metal', DARK);

  // ---------- Classical stone doorway with pediment ----------
  caja(9.2, 9.58, 0, 2.62, -0.24, 0, 'concreto', STONE);
  caja(10.57, 10.95, 0, 2.62, -0.24, 0, 'concreto', STONE);
  for (const x of [9.2, 10.57]) {
    caja(x - 0.04, x + 0.42, 0, 0.3, -0.29, 0, 'concreto', STONE2);
    caja(x - 0.04, x + 0.42, 2.45, 2.62, -0.29, 0, 'concreto', 0xbb9d72);
    caja(x + 0.1, x + 0.28, 0.42, 2.35, -0.27, -0.24, 'concreto', 0xbb9d72);
  }
  caja(9.2, 10.95, 2.62, 2.86, -0.26, 0, 'concreto', STONE);
  caja(9.08, 11.07, 2.86, 2.95, -0.36, 0, 'concreto', STONE2);
  const cx = 10.075, ap = 3.42;
  cuad([9.08, 2.95, -0.26], [cx, 2.95, -0.26], [11.07, 2.95, -0.26], [cx, ap, -0.26], 'concreto', STONE);
  for (const x of [9.08, 11.07]) {
    cuad([x, 2.95, -0.36], [cx, ap, -0.36], [cx, ap, 0], [x, 2.95, 0], 'concreto', STONE2);
    cuad([x, 2.95, -0.36], [cx, ap, -0.36], [cx, ap - 0.1, -0.36], [x + (x < cx ? 0.2 : -0.2), 2.95, -0.36], 'concreto', STONE2);
  }
  ventana('frente', 9.58, 10.57, 0.08, 2.62, 0, {vidrio: 0x191d1f, marco: DARK, grosor: 0.1, saliente: 0.05, nx: 1, ny: 1});
  caja(9.58, 10.57, 0, 0.1, -0.3, 0, 'concreto', STONE2);
  caja(10.32, 10.35, 0.9, 1.5, -0.1, 0, 'metal', 0xb59a5a);
  // teal sign above the door
  caja(9.35, 10.78, 3.58, 3.94, -0.07, 0, 'liso', 0x5d8f86);
  caja(9.42, 10.71, 3.64, 3.88, -0.08, -0.07, 'liso', 0x79a69c);

  // ---------- Annex window ----------
  ventana('frente', 15.55, 16.68, 3.85, 4.9, 5.2, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 2});
  shutter(16.75, 17.5, 3.83, 4.92, 5.2);
  caja(15.5, 17.5, 3.72, 3.83, 5.08, 5.2, 'concreto', STONE);

  // ---------- Right side ----------
  ventana('der', 1.7, 3.2, Y0, Y1, 15.3, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  ventana('der', 6.5, 7.7, 3.7, 4.8, 17.9, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});

  // ---------- Back and courtyard (inferred) ----------
  const back = (a, b, y0, y1, p, nx) => {
    ventana('fondo', a, b, y0, y1, p, {vidrio: GLASS, marco: WHITE, nx, ny: 1});
    caja(a - 0.06, b + 0.06, y0 - 0.1, y0, p, p + 0.08, 'concreto', STONE);
  };
  for (const x of [9.0, 11.2, 13.4]) {
    back(x, x + 1.4, Y0, Y1, 11.9, 3);
    if (x !== 11.2) back(x, x + 1.4, 1.0, 2.5, 11.9, 3);
  }
  ventana('fondo', 11.35, 12.45, 0.05, 2.4, 11.9, {vidrio: DARK, marco: WHITE, nx: 2, ny: 1});
  back(15.9, 17.2, 3.75, 4.85, 11.9, 2);
  for (const x of [1.4, 5.0]) {
    back(x, x + 1.5, Y0, Y1, 17.9, 3);
    back(x, x + 1.5, 1.0, 2.5, 17.9, 3);
  }
  for (const z of [13.0, 15.4]) {
    ventana('der', z, z + 1.4, Y0, Y1, 7.9, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
    ventana('der', z, z + 1.4, 1.0, 2.5, 7.9, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  }
}
