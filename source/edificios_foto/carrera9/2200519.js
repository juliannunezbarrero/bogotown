export const medidas = { ancho: 26.8, fondo: 20.6, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8644a, BRICK2 = 0x96543d, WHITE = 0xd3d0c8, GREY = 0x92918c, BAND = 0xaaa8a2;
  const JOINT = 0x8b8983, GLASS = 0x6f8088, FRAME = 0xb9bbba, STEEL = 0xa4a7a8, DARK = 0x35332f, SOFFIT = 0xc4c1b9;
  const B = 3.1, H = 2.75, N = 5, R = 17.0;

  // horizontal-bar railing
  const rails = (x0, x1, y0, y1, n, z, posts) => {
    for (let k = 0; k < n; k++) {
      const y = y0 + (y1 - y0) * (k + 1) / n;
      caja(x0, x1, y - 0.035, y, z, z + 0.035, 'metal', STEEL);
    }
    for (let k = 0; k <= posts; k++) {
      const x = x0 + (x1 - x0 - 0.04) * k / posts;
      caja(x, x + 0.04, y0 - 0.03, y1, z, z + 0.04, 'metal', STEEL);
    }
  };

  // ---------- main volumes ----------
  caja(0.2, 26.75, B, R, 1.8, 7.6, 'ladrillo', BRICK);
  caja(3.1, 23.7, 0, R, 7.6, 13.6, 'liso', WHITE);
  caja(0.1, 26.6, 0, R, 13.6, 20.5, 'ladrillo', BRICK);

  // ---------- ground floor ----------
  caja(6.2, 26.75, 0, B, 2.0, 7.6, 'liso', WHITE);
  caja(0.2, 0.45, 0, B, 0.1, 7.6, 'liso', WHITE);
  caja(0.45, 3.1, 0, B, 7.3, 7.6, 'liso', WHITE);
  // garage door at the end of the driveway
  pano('frente', 0.6, 3.1, 0, 2.6, 7.28, 'liso', 0x4a3026);
  pano('frente', 3.1, 6.0, 0, 2.6, 7.57, 'liso', 0x4a3026);
  for (let k = 1; k < 6; k++) pano('frente', 3.1, 6.0, k * 0.43, k * 0.43 + 0.03, 7.55, 'liso', 0x2c1d18);
  // window on the driveway side wall
  ventana('izq', 4.6, 5.9, 0.9, 2.6, 6.2, {vidrio: 0x5a4038, marco: 0x4a3a32, nx: 3, ny: 4});
  // column / wall end beside the driveway
  caja(6.2, 6.9, 0, B, 0.2, 2.0, 'liso', WHITE);
  for (let k = 1; k < 5; k++) pano('frente', 6.2, 6.9, k * 0.6, k * 0.6 + 0.025, 0.19, 'liso', JOINT);
  // lobby glazing
  ventana('frente', 6.95, 9.7, 0.05, 2.95, 2.0, {vidrio: 0x56625f, marco: FRAME, nx: 3, ny: 3});
  ventana('frente', 9.75, 11.1, 0.05, 2.95, 2.0, {vidrio: 0x56625f, marco: FRAME, nx: 2, ny: 3});
  ventana('frente', 11.15, 12.5, 0.05, 2.95, 2.0, {vidrio: 0x4e5a58, marco: FRAME, nx: 2, ny: 1});
  // low brick wall in front of the lobby, with a return that ties it to the building
  caja(8.2, 11.2, 0, 1.1, 0.7, 0.95, 'ladrillo', BRICK);
  caja(8.15, 11.25, 1.1, 1.18, 0.66, 0.99, 'ladrillo', BRICK2);
  caja(10.95, 11.2, 0, 1.1, 0.95, 2.05, 'ladrillo', BRICK);
  caja(10.9, 11.25, 1.1, 1.18, 0.99, 2.05, 'ladrillo', BRICK2);
  // white column with street number
  caja(12.6, 13.5, 0, B, 0.6, 2.0, 'liso', WHITE);
  for (let k = 1; k < 5; k++) pano('frente', 12.6, 13.5, k * 0.6, k * 0.6 + 0.025, 0.59, 'liso', JOINT);
  // big window of the common room
  caja(13.5, 16.5, 0, B, 1.0, 2.0, 'liso', WHITE);
  ventana('frente', 13.55, 16.4, 0.25, 2.95, 1.0, {vidrio: 0x77786a, marco: 0xc2bda0, nx: 3, ny: 4});
  // right white wall with louvres
  caja(16.5, 26.75, 0, B, 0.5, 2.0, 'liso', WHITE);
  for (const y of [0.5, 1.0, 1.95]) pano('frente', 16.5, 26.75, y, y + 0.025, 0.49, 'liso', JOINT);
  const louvre = (x0, x1, n) => {
    pano('frente', x0, x1, 2.1, 2.98, 0.485, 'liso', DARK);
    for (let k = 0; k < 9; k++) pano('frente', x0, x1, 2.14 + k * 0.093, 2.18 + k * 0.093, 0.465, 'metal', 0x6a6660);
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.05) * k / n;
      caja(x, x + 0.05, 2.1, 2.98, 0.43, 0.5, 'metal', 0x9a9892);
    }
    caja(x0, x1, 2.06, 2.11, 0.42, 0.5, 'metal', 0x9a9892);
  };
  louvre(16.9, 19.6, 2);
  louvre(20.2, 25.6, 4);
  aviso('frente', 17.1, 19.7, 1.5, 1.88, 0.47, 'Edificio Ravena 96', {fondo: WHITE, tinta: 0x67645f});
  pano('frente', 17.6, 19.4, 1.28, 1.42, 0.47, 'metal', 0x8d8982);

  // soffits below the projecting upper storeys
  const under = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  under(0.2, 6.2, 0.1, 7.3, B - 0.01, SOFFIT);
  under(6.2, 9.7, 0.1, 2.0, B - 0.01, SOFFIT);
  under(9.7, 17.1, -0.24, 2.0, B - 0.01, SOFFIT);
  under(17.1, 26.75, 0.1, 2.0, B - 0.01, SOFFIT);

  // ---------- symmetrical front wings ----------
  for (let s = 0; s < 2; s++) {
    const X = (a, b) => s === 0 ? [Math.max(a, 0.2), b] : [26.8 - b, Math.min(26.8 - a, 26.75)];
    const white = X(0, 2.6), strip = X(2.6, 3.6), grey = X(3.6, 6.3), brick = X(6.3, 9.7), pier = X(9.7, 10.7);

    caja(white[0], white[1], B, R + 0.6, 0.06, 1.8, 'liso', WHITE);
    caja(strip[0], strip[1], B, R + 1.0, 0, 1.8, 'ladrillo', BRICK);
    caja(grey[0], grey[1], B, R + 0.6, 0.14, 1.8, 'concreto', GREY);
    caja(brick[0], brick[1], B, R + 0.7, 0, 1.8, 'ladrillo', BRICK);
    caja(pier[0], pier[1], B, R + 1.2, -0.25, 1.8, 'liso', WHITE);
    caja(pier[0] - 0.04, pier[1] + 0.04, R + 1.2, R + 1.3, -0.29, 1.84, 'concreto', BAND);
    caja(brick[0], brick[1], R + 0.7, R + 0.78, -0.03, 1.8, 'concreto', BAND);
    caja(white[0], white[1], R + 0.6, R + 0.68, 0.03, 1.8, 'concreto', BAND);

    // soldier courses
    pano('frente', strip[0], strip[1], B, B + 0.28, -0.012, 'ladrillo', BRICK2);
    pano('frente', brick[0], brick[1], B, B + 0.28, -0.012, 'ladrillo', BRICK2);

    // pier joints, front and both sides
    for (let y = B + 0.55; y < R + 1.1; y += 0.55) {
      pano('frente', pier[0], pier[1], y, y + 0.025, -0.262, 'liso', JOINT);
      pano('izq', -0.25, 0, y, y + 0.025, pier[0] - 0.01, 'liso', JOINT);
      pano('der', -0.25, 0, y, y + 0.025, pier[1] + 0.01, 'liso', JOINT);
    }

    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      // white panels: joints and small high window next to the brick strip
      for (let k = 0; k < 3; k++) {
        if (i + k > 0) pano('frente', white[0], white[1], y + k * 0.917, y + k * 0.917 + 0.025, 0.048, 'liso', JOINT);
      }
      const w = X(0.75, 2.45);
      ventana('frente', w[0], w[1], y + 1.93, y + 2.5, 0.06, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});

      // grey bay: tall window, concrete spandrel, low railing
      ventana('frente', grey[0] + 0.12, grey[1] - 0.12, y + 0.78, y + 2.72, 0.14, {vidrio: 0x83929a, marco: FRAME, nx: 2, ny: 1});
      caja(grey[0], grey[1], y, y + 0.74, 0.04, 0.14, 'concreto', GREY);
      rails(grey[0] + 0.04, grey[1] - 0.04, y + 0.77, y + 1.42, 3, 0.02, 2);

      // brick bay window
      const c = (brick[0] + brick[1]) / 2;
      ventana('frente', c - 0.97, c + 0.97, y + 0.82, y + 2.35, 0, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      caja(c - 1.05, c + 1.05, y + 0.74, y + 0.82, -0.07, 0.05, 'concreto', 0xb58a76);
      pano('frente', c - 1.05, c + 1.05, y + 2.36, y + 2.6, -0.012, 'ladrillo', BRICK2);
    }
    pano('frente', white[0], white[1], R - 0.15, R - 0.125, 0.048, 'liso', JOINT);
  }

  // ---------- central recessed balconies ----------
  const bx0 = 10.7, bx1 = 16.1;
  for (let i = 0; i <= N; i++) {
    const y = B + i * H;
    caja(bx0, bx1, y, y + 0.15, -0.1, 1.8, 'concreto', BAND);
    caja(bx0, bx1, y, y + 0.72, -0.22, -0.08, 'concreto', BAND);
    if (i > 0) under(bx0, bx1, -0.22, 1.8, y - 0.01, SOFFIT);
    if (i < N) {
      pano('frente', bx0, bx1, y + 0.15, y + H, 1.785, 'liso', WHITE);
      caja(13.05, 13.8, y + 0.15, y + H, 0.25, 1.8, 'ladrillo', BRICK);
      ventana('frente', bx0 + 0.1, 12.95, y + 0.17, y + 2.5, 1.77, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
      ventana('frente', 13.9, bx1 - 0.1, y + 0.17, y + 2.5, 1.77, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
      rails(bx0, bx1, y + 0.74, y + 1.3, 3, -0.17, 5);
    }
  }
  caja(bx0, bx1, R + 0.57, R + 0.65, -0.26, -0.04, 'concreto', 0xb9b7b0);

  // ---------- light wells ----------
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    for (const z of [8.5, 11.2]) {
      ventana('izq', z, z + 1.5, y + 0.9, y + 2.3, 3.1, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      ventana('der', z, z + 1.5, y + 0.9, y + 2.3, 23.7, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i <= N; i++) {
    const y = B + i * H;
    pano('fondo', 0.1, 26.6, y - 0.12, y + 0.13, 20.515, 'concreto', BAND);
    if (i < N) {
      for (const x of [1.2, 4.6, 8.0, 11.9, 15.8, 19.2, 22.6]) {
        ventana('fondo', x, x + 2.5, y + 0.85, y + 2.35, 20.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      }
    }
  }
  for (const x of [2.0, 7.2, 12.0, 16.8, 22.0]) {
    ventana('fondo', x, x + 2.6, 0.9, 2.5, 20.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }

  // ---------- roof ----------
  const ROOF = 0x85817a;
  techo(0.2, 26.75, 1.8, 7.6, R + 0.02, 'concreto', ROOF);
  techo(3.1, 23.7, 7.6, 13.6, R + 0.02, 'concreto', ROOF);
  techo(0.1, 26.6, 13.6, 20.5, R + 0.02, 'concreto', ROOF);
  const T = R + 0.6;
  caja(0.2, 0.4, R, T, 1.8, 7.6, 'ladrillo', BRICK);
  caja(26.55, 26.75, R, T, 1.8, 7.6, 'ladrillo', BRICK);
  caja(0.2, 3.3, R, T, 7.4, 7.6, 'ladrillo', BRICK);
  caja(23.5, 26.75, R, T, 7.4, 7.6, 'ladrillo', BRICK);
  caja(3.1, 3.3, R, T, 7.6, 13.6, 'liso', WHITE);
  caja(23.5, 23.7, R, T, 7.6, 13.6, 'liso', WHITE);
  caja(0.1, 3.3, R, T, 13.6, 13.8, 'ladrillo', BRICK);
  caja(23.5, 26.6, R, T, 13.6, 13.8, 'ladrillo', BRICK);
  caja(0.1, 0.3, R, T, 13.8, 20.5, 'ladrillo', BRICK);
  caja(26.4, 26.6, R, T, 13.8, 20.5, 'ladrillo', BRICK);
  caja(0.3, 26.4, R, T, 20.3, 20.5, 'ladrillo', BRICK);
  // stair and lift core
  caja(11.2, 15.6, R, 19.45, 8.4, 12.6, 'liso', WHITE);
  caja(11.1, 15.7, 19.45, 19.6, 8.3, 12.7, 'concreto', BAND);
  pano('fondo', 12.0, 12.95, R + 0.05, R + 2.1, 12.62, 'metal', 0x6c6f70);
  // chimney on the right-hand pier
  caja(16.3, 16.9, R + 1.3, R + 1.6, 0.5, 1.2, 'liso', WHITE);
  caja(16.4, 16.8, R + 1.6, R + 1.85, 0.6, 1.1, 'metal', 0x3c3c3c);
  caja(16.25, 16.95, R + 1.85, R + 1.93, 0.45, 1.25, 'metal', 0x3c3c3c);
}
