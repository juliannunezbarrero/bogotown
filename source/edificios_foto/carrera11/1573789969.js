export const medidas = { ancho: 12.1, fondo: 26.6, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, T = 8.4, X0 = 0.04, ZT = 20, ZB = 26.5;
  const stone = 0xbfa26e, stone2 = 0xc9ae7c, joint = 0x937a50;
  const dark = 0x25292e, frame = 0x2b3036, blue = 0x1c2f78;
  const glass = [0x46525d, 0x3b4650, 0x505c67, 0x414c57];
  const plaster = 0xb3aa98, roofC = 0x77756f;

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.7, 1.0, ZB, 'concreto', plaster);
  caja(0, W, 6.7, 7.4, 0, ZB, 'concreto', stone);
  caja(X0, T, 7.4, 19.4, 0, ZT, 'concreto', stone);
  // side core set back from the terrace
  caja(T, 9.5, 7.4, 18.3, 6.5, ZT, 'concreto', stone);
  techo(T, 9.5, 6.5, ZT, 18.32, 'concreto', roofC);
  // second floor right, flush with the street
  caja(5.9, W, 3.1, 6.7, 0, 1.0, 'concreto', stone);
  // left edge wall of the recess
  caja(0, 0.2, 0, 6.7, 0.05, 1.0, 'liso', 0x55443a);
  // dark soffit above the sign
  caja(0.2, 5.9, 6.35, 6.7, 0.25, 1.0, 'liso', 0x3b302b);

  // ---------- Parapet and roof ----------
  caja(X0, 4.9, 19.4, 20.2, 0, 0.25, 'concreto', stone);
  caja(4.9, T, 19.4, 20.2, 0, 0.25, 'liso', 0x3f4b5b);
  caja(X0, 0.29, 19.4, 20.2, 0.25, ZT, 'concreto', stone);
  caja(T - 0.25, T, 19.4, 20.2, 0.25, ZT, 'concreto', stone);
  caja(0.29, T - 0.25, 19.4, 20.2, ZT - 0.25, ZT, 'concreto', stone);
  techo(0.29, T - 0.25, 0.25, ZT - 0.25, 19.42, 'concreto', roofC);
  caja(2.2, 5.6, 19.4, 21.2, 10, 14, 'concreto', plaster);
  techo(2.2, 5.6, 10, 14, 21.19, 'concreto', roofC);
  caja(6.2, 7.4, 19.4, 20.4, 12, 13.4, 'metal', 0x8d9194);
  baranda('frente', 0.4, 4.6, 19.4, 0.5, {alto: 1.35, color: 0x9da5aa, vidrio: 0xb5c3ca});

  // blue-grey crown with chamfered corner, wrapping to the right side
  const crown = 0x46546a;
  caja(4.9, 8.5, 18.9, 20.2, -0.14, 0, 'metal', crown);
  cuad([4.2, 18.9, -0.14], [4.9, 18.9, -0.14], [4.9, 20.2, -0.14], [4.2, 19.45, -0.14], 'metal', crown);
  cuad([4.2, 19.45, -0.14], [4.9, 20.2, -0.14], [4.9, 20.2, 0], [4.2, 19.45, 0], 'metal', crown);
  cuad([4.2, 18.9, -0.14], [4.2, 19.45, -0.14], [4.2, 19.45, 0], [4.2, 18.9, 0], 'metal', crown);
  caja(T, 8.5, 18.9, 20.2, 0, 3.0, 'metal', crown);

  // ---------- Curtain walls: two double-height bays, 7 modules ----------
  const gx0 = 0.8, gx1 = 8.4, n = 7, mw = (gx1 - gx0) / n;
  const bays = [
    [7.4, 8.2, 10.15, 10.5, 12.9],
    [13.6, 14.2, 16.15, 16.5, 18.9]
  ];
  bays.forEach((ys, b) => {
    for (let r = 0; r < 4; r++) {
      for (let i = 0; i < n; i++) {
        const c = r === 2 ? 0x2c343c : (r === 0 ? 0x343d46 : glass[(i * 3 + r + b) % 4]);
        pano('frente', gx0 + i * mw, gx0 + (i + 1) * mw, ys[r], ys[r + 1], -0.05, 'vidrio', c);
      }
      // corner return on the right side
      for (let k = 0; k < 2; k++) {
        pano('der', k * 1.3, (k + 1) * 1.3, ys[r], ys[r + 1], T + 0.03, 'vidrio', r === 2 ? 0x2c343c : glass[(k + r) % 4]);
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = Math.min(gx1 - 0.03, gx0 + i * mw);
      caja(x - 0.03, x + 0.03, ys[0], ys[4], -0.1, 0, 'metal', frame);
    }
    ys.forEach((y, r) => {
      const h = 0.03, yy = r === 0 ? y + h : (r === 4 ? y - h : y);
      caja(gx0, gx1, yy - h, yy + h, -0.1, 0, 'metal', frame);
      caja(T, T + 0.07, yy - h, yy + h, 0, 2.6, 'metal', frame);
    });
    caja(T, T + 0.07, ys[0], ys[4], 1.27, 1.33, 'metal', frame);
  });
  // the hopper window left open on the fifth floor
  ventana('frente', gx0 + 3 * mw, gx0 + 4 * mw, 13.68, 14.12, -0.06, {vidrio: 0x0c0f12, marco: 0x14181c, saliente: 0.12});

  // dark steel blade along the right side
  caja(T, T + 0.22, 7.4, 18.9, 2.6, 2.85, 'metal', 0x1d2023);

  // stone joints on the street face
  [8.6, 9.8, 11.0, 12.2, 13.25, 14.5, 15.7, 16.9, 18.1].forEach(y =>
    pano('frente', X0, gx0 - 0.03, y, y + 0.025, -0.012, 'liso', joint));
  for (let i = 1; i < 10; i++) {
    const x = i * 1.21;
    pano('frente', x, x + 0.02, 6.7, 7.4, -0.012, 'liso', joint);
    if (x < T) pano('frente', x, x + 0.02, 12.9, 13.6, -0.012, 'liso', joint);
    if (x < 4.2) pano('frente', x, x + 0.02, 18.9, 20.2, -0.012, 'liso', joint);
  }
  pano('frente', X0, 4.2, 19.55, 19.57, -0.012, 'liso', joint);

  // ---------- Left side: blank stone-clad party wall ----------
  for (let y = 8.6; y < 20; y += 1.2) pano('izq', 0, ZT, y, y + 0.025, 0.02, 'liso', joint);
  for (let z = 1.2; z < ZT; z += 2.4) pano('izq', z, z + 0.025, 7.4, 20.2, 0.02, 'liso', joint);

  // ---------- Right side ----------
  [7.7, 10.7, 13.7].forEach(y => {
    ventana('der', 3.3, 6.1, y + 0.1, y + 2.5, T, {vidrio: 0x46525d, marco: frame, nx: 2});
    for (let k = 0; k < 3; k++)
      ventana('der', 8 + k * 4, 10.4 + k * 4, y + 0.7, y + 2.3, 9.5, {vidrio: 0x46525d, marco: frame, nx: 2});
  });
  // vertical glazed strip of the set-back core
  ventana('frente', 8.6, 9.35, 7.6, 17.8, 6.5, {vidrio: 0x6d7f8c, marco: 0x8c9296, ny: 7});

  // ---------- Third-floor terrace ----------
  techo(T, W, 0, 6.5, 7.42, 'concreto', 0x8c8375);
  techo(9.5, W, 6.5, ZT, 7.42, 'concreto', roofC);
  techo(0, W, ZT, ZB, 7.42, 'concreto', roofC);
  baranda('frente', T + 0.08, 12.0, 7.4, 0.08, {alto: 1.05, color: 0xa9b0b3, vidrio: 0xa9bcc2});
  baranda('der', 0.08, 6.5, 7.4, 12.0, {alto: 1.05, color: 0xa9b0b3, vidrio: 0xa9bcc2});
  caja(T, 11.8, 9.95, 10.2, 1.3, 4.4, 'metal', 0x25272a);
  caja(10.35, 10.5, 7.4, 9.95, 2.8, 2.95, 'metal', 0x25272a);

  // ---------- Second floor, right: dark ribbon glazing ----------
  pano('frente', 5.9, W, 4.0, 4.7, -0.03, 'vidrio', 0x20262d);
  for (let i = 0; i < 5; i++) {
    const w = (W - 5.9) / 5;
    pano('frente', 5.9 + i * w, 5.9 + (i + 1) * w, 4.7, i === 0 ? 6.7 : 6.2, -0.03, 'vidrio', i % 2 ? 0x35413f : 0x2d383b);
  }
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(W - 0.03, 5.93 + i * (W - 5.9) / 5);
    caja(x - 0.03, x + 0.03, 4.0, 6.2, -0.07, 0, 'metal', dark);
  }
  caja(5.9, W, 4.67, 4.73, -0.07, 0, 'metal', dark);
  caja(5.9, W, 6.17, 6.23, -0.07, 0, 'metal', dark);
  caja(7.14, W, 6.23, 6.45, -0.1, 0, 'concreto', stone2);
  pano('frente', 7.14, W, 6.45, 6.7, -0.02, 'vidrio', 0x20262d);
  // projecting stone band over the garage
  caja(5.9, W, 3.1, 4.0, -0.15, 0, 'concreto', stone2);
  for (let i = 1; i < 5; i++) pano('frente', 5.9 + i * 1.24, 5.92 + i * 1.24, 3.1, 4.0, -0.162, 'liso', joint);

  // ---------- ESEIT sign ----------
  caja(0.3, 5.9, 3.75, 6.35, 0.4, 1.0, 'liso', blue);
  aviso('frente', 0.85, 3.8, 4.7, 6.1, 0.38, 'ESEIT', {fondo: blue, tinta: 0xffffff});
  pano('frente', 0.62, 0.68, 4.95, 5.95, 0.38, 'liso', 0xd5daf0);
  ['Escuela Superior', 'de Empresa,', 'Ingeniería y', 'Tecnología'].forEach((t, i) => {
    const wd = [1.7, 1.25, 1.25, 1.15][i];
    aviso('frente', 4.0, 4.0 + wd, 5.72 - i * 0.26, 5.96 - i * 0.26, 0.38, t, {fondo: blue, tinta: 0xe8ecff});
  });
  aviso('frente', 1.6, 4.6, 3.95, 4.4, 0.38, 'www.eseit.edu.co', {fondo: blue, tinta: 0xffffff});

  // ---------- Ground floor ----------
  caja(0.2, 6.9, 3.4, 3.75, 0.7, 1.0, 'liso', 0x8f9496);
  ventana('frente', 0.25, 2.05, 0.15, 3.4, 1.0, {vidrio: 0x9ba5aa, marco: 0x7c8387, nx: 2});
  ventana('frente', 4.6, 6.9, 0.15, 3.4, 1.0, {vidrio: 0x9ba5aa, marco: 0x7c8387, nx: 2});
  caja(0.2, 6.9, 0, 0.15, 0.85, 1.0, 'concreto', 0x8a8378);
  // stone entrance portal
  caja(2.05, 2.9, 0, 3.6, 0.45, 1.0, 'concreto', stone2);
  caja(4.15, 4.6, 0, 3.6, 0.45, 1.0, 'concreto', stone2);
  caja(2.9, 4.15, 2.75, 3.6, 0.45, 1.0, 'concreto', stone2);
  ventana('frente', 2.9, 4.15, 0.02, 2.75, 0.95, {vidrio: 0x20282e, marco: 0x4a4f53, nx: 2});
  aviso('frente', 2.45, 4.35, 3.05, 3.3, 0.43, 'Carrera 11 # 90-57', {fondo: stone2, tinta: 0x3a3022});
  // stone pier
  caja(6.9, 7.4, 0, 3.1, 0.2, 1.0, 'concreto', stone2);
  pano('frente', 7.03, 7.25, 1.3, 1.6, 0.18, 'metal', 0x6b6e70);

  // corten garage doors
  caja(7.4, 11.3, 0, 3.1, 0.4, 1.0, 'metal', 0x4b3026);
  rejilla(7.45, 11.25, 0.08, 3.02, 4, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, 0.38, 'metal', [0x5a392b, 0x52342a, 0x613e2d][(i * 2 + j) % 3]);
  }, {margenX: 0.02, margenY: 0.015});
  for (let i = 0; i < 9; i++) {
    const x = 7.6 + i * 0.4, y = 0.45 + ((i * 5) % 7) * 0.3;
    cuad([x, y, 0.365], [x + 0.3, y + 0.12, 0.365], [x + 0.24, y + 0.5, 0.365], [x + 0.05, y + 0.36, 0.365], 'metal', 0x422a22);
  }
  caja(9.33, 9.37, 0, 3.1, 0.34, 0.4, 'metal', 0x2e1e19);
  pano('frente', 9.5, 9.8, 2.2, 2.55, 0.355, 'liso', 0xd9c23c);
  pano('frente', 9.45, 9.7, 1.8, 2.1, 0.355, 'liso', 0xe4e0d4);
  pano('frente', 9.42, 9.65, 1.4, 1.68, 0.355, 'liso', 0xd8cfa8);
  pano('frente', 7.75, 8.0, 1.4, 1.7, 0.355, 'liso', 0xd8cfa8);
  pano('frente', 10.95, 11.18, 1.4, 1.7, 0.355, 'liso', 0xd8cfa8);

  // grey service grille on the right end
  caja(11.3, W, 0, 3.1, 0.45, 1.0, 'metal', 0x676d71);
  for (let i = 0; i < 6; i++) {
    const x = 11.33 + i * 0.14;
    caja(x, x + 0.05, 0, 3.1, 0.37, 0.45, 'metal', 0xaeb4b6);
  }
  for (let j = 1; j < 10; j++) pano('frente', 11.3, W, j * 0.31, j * 0.31 + 0.03, 0.36, 'metal', 0x9aa1a4);

  // ---------- Back ----------
  rejilla(0.7, 7.9, 7.6, 19.3, 3, 4, (a, b, c, d) => {
    ventana('fondo', a, b, c + 0.6, d - 0.3, ZT, {vidrio: 0x46525d, marco: frame, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});
  rejilla(0.6, 11.5, 0.2, 6.6, 4, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c + 0.7, d - 0.3, ZB, {vidrio: 0x46525d, marco: frame, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
  baranda('fondo', 0.1, 12.0, 7.4, ZB - 0.1, {alto: 1.0, color: 0x6f7679, cada: 0.4});
}
