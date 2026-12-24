export const medidas = { ancho: 11, fondo: 13.7, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd8d7d3, W2 = 0xc6c5c0, SIDE = 0xcdccc7, AL = 0x9a9d9e, DK = 0x24272a;
  const GL = 0x7d8a92, GL2 = 0x59646b, GD = 0x2b3236;
  const B = 13.6; // rear wall plane

  // ---------- MASSING ----------
  caja(0, 11, 2.6, 9.2, 0.25, B, 'concreto', SIDE);
  caja(0, 11, 9.2, 10.7, 0.6, B, 'concreto', SIDE);
  caja(0, 11, 0, 2.6, 3.5, B, 'concreto', SIDE);
  caja(0, 5.9, 0, 2.6, 0.4, 3.5, 'concreto', SIDE);
  caja(5.9, 6.9, 0, 2.6, 1.6, 3.5, 'liso', 0x3a3a38);
  caja(6.9, 8.75, 0, 2.6, 0.4, 3.5, 'liso', W);
  caja(10.6, 11, 0, 2.6, 0.25, 3.5, 'concreto', SIDE);

  // front piers
  caja(0, 0.45, 0, 10.7, 0, 0.6, 'liso', W);
  caja(10.5, 11, 2.6, 10.7, 0, 0.6, 'liso', W);
  caja(10.6, 11, 0, 2.6, 0, 0.25, 'liso', W);
  caja(2.65, 2.95, 0, 8.2, 0, 0.4, 'liso', W);
  caja(5.65, 5.9, 0, 2.6, 0, 0.4, 'liso', W);
  caja(8.6, 8.75, 0, 2.6, 0, 0.4, 'liso', W);
  caja(8.3, 8.5, 3.2, 5.75, 0, 0.25, 'liso', W);
  caja(8.2, 8.35, 6.7, 8.2, 0, 0.25, 'liso', W);
  // spandrels
  caja(0.45, 10.5, 2.6, 3.2, 0, 0.25, 'liso', W);
  caja(0.45, 10.5, 5.75, 6.7, 0, 0.25, 'liso', W);
  caja(0.45, 10.5, 8.2, 9.2, 0, 0.6, 'liso', W);
  // projecting sills
  caja(0.45, 2.65, 3.14, 3.22, -0.08, 0, 'liso', W2);
  caja(8.5, 10.5, 3.14, 3.22, -0.08, 0, 'liso', W2);
  caja(0.45, 10.5, 9.16, 9.22, -0.04, 0.1, 'liso', W2);

  // ---------- ROOF ----------
  caja(0, 11, 10.7, 10.86, -0.12, B, 'concreto', W2);
  techo(0.15, 10.85, 0.1, B - 0.15, 10.87, 'concreto', 0x86857f);
  caja(0, 11, 10.86, 11, -0.12, 0.08, 'liso', W);
  caja(0, 11, 10.86, 11, B - 0.15, B, 'concreto', W2);
  caja(0, 0.15, 10.86, 11, 0.08, B - 0.15, 'concreto', W2);
  caja(10.85, 11, 10.86, 11, 0.08, B - 0.15, 'concreto', W2);
  // sloped soffit above the recessed top floor, with its broken patch
  cuad([0.45, 10.7, 0], [10.5, 10.7, 0], [10.5, 10.3, 0.6], [0.45, 10.3, 0.6], 'liso', W2);
  cuad([8.7, 10.67, 0.03], [9.85, 10.67, 0.03], [9.75, 10.45, 0.36], [8.6, 10.45, 0.36], 'liso', 0x3b2922);

  // ---------- WINDOW HELPER (irregular mullions) ----------
  function vent(xs, y0, y1, p, yt, glass) {
    const a = xs[0], b = xs[xs.length - 1];
    ventana('frente', a, b, y0, y1, p, { vidrio: glass, marco: AL, grosor: 0.06, saliente: 0.07 });
    for (let i = 1; i < xs.length - 1; i++)
      caja(xs[i] - 0.025, xs[i] + 0.025, y0, y1, p - 0.07, p, 'metal', AL);
    if (yt) caja(a, b, yt - 0.02, yt + 0.02, p - 0.065, p, 'metal', AL);
  }

  // ---------- 4th FLOOR (recessed) ----------
  vent([0.45, 0.7, 1.75, 2.0, 3.05, 3.3], 9.2, 10.3, 0.6, 10.06, GL);
  vent([3.5, 3.75, 4.8, 5.05, 6.15, 6.4], 9.2, 10.3, 0.6, 10.06, GL2);
  vent([6.65, 6.9, 8.4, 8.65, 10.2, 10.5], 9.2, 10.3, 0.6, 10.06, GL2);
  for (const [a, b] of [[3.3, 3.5], [6.4, 6.65]]) {
    caja(a, b, 9.2, 10.42, 0.3, 0.6, 'liso', W);
    cuad([a, 10.42, 0.3], [b, 10.42, 0.3], [b, 10.7, 0.02], [a, 10.7, 0.02], 'liso', W);
  }
  for (const [a, b] of [[3.95, 4.62], [5.3, 5.98], [7.3, 8.0], [9.1, 9.8]])
    aviso('frente', a, b, 9.5, 9.98, 0.55, 'OFICINAS', { fondo: 0xe6e8e8, tinta: 0x6b7072 });
  // floodlight
  caja(5.27, 5.33, 9.0, 9.1, -0.2, 0, 'metal', DK);
  caja(5.13, 5.47, 9.0, 9.16, -0.32, -0.18, 'metal', DK);

  // ---------- 3rd FLOOR ----------
  vent([0.45, 1.15, 1.95, 2.65], 6.7, 8.2, 0.25, 7.8, GL2);
  vent([2.95, 3.75, 5.0, 6.1, 7.3, 8.2], 6.7, 8.2, 0.25, 7.8, 0x93a0a8);
  vent([8.35, 9.6, 10.5], 6.7, 8.2, 0.25, 7.8, GL);
  // pale blinds
  pano('frente', 3.83, 4.93, 6.8, 7.75, 0.2, 'vidrio', 0xb7c0c5);
  pano('frente', 5.07, 6.03, 6.8, 7.75, 0.2, 'vidrio', 0xb7c0c5);
  aviso('frente', 7.45, 8.12, 6.78, 7.26, 0.19, 'SE ARRIENDA', { fondo: 0xece9e7, tinta: 0xc02d35 });

  // ---------- 2nd FLOOR ----------
  // left banner
  ventana('frente', 0.45, 2.65, 3.2, 5.75, 0.25, { vidrio: GL2, marco: AL });
  pano('frente', 0.6, 2.55, 3.3, 5.65, 0.17, 'liso', 0x4d7a35);
  pano('frente', 0.75, 2.4, 3.65, 4.6, 0.16, 'liso', 0xe0a23c);
  aviso('frente', 0.95, 2.2, 5.42, 5.58, 0.15, 'COMPRA Y VENTA', { fondo: 0xe9e4c8, tinta: 0x35502a });
  aviso('frente', 0.75, 2.4, 5.12, 5.4, 0.15, 'COMPUTADORES', { fondo: 0xd8903a, tinta: 0xfff2b8 });
  aviso('frente', 0.85, 2.3, 4.86, 5.1, 0.15, 'NUEVOS Y USADOS', { fondo: 0xf0ead2, tinta: 0x2c3b25 });
  aviso('frente', 0.65, 2.5, 4.62, 4.84, 0.15, 'SERVICIO TECNICO ESPECIALIZADO', { fondo: 0xb9b768, tinta: 0x26361f });
  aviso('frente', 0.75, 2.4, 4.34, 4.6, 0.15, '320 220 31 35', { fondo: 0x7a9a42, tinta: 0xffffff });
  aviso('frente', 0.9, 2.25, 3.78, 4.3, 0.15, 'Banana', { fondo: 0x6b351b, tinta: 0xffc02e });
  aviso('frente', 0.6, 2.55, 3.36, 3.58, 0.15, 'www.bananacomputadores.com', { fondo: 0x3d2a1b, tinta: 0xf5e6c0 });

  // fashion shop window
  caja(2.95, 8.3, 3.2, 3.27, -0.04, 0.25, 'metal', DK);
  caja(2.95, 8.3, 5.68, 5.75, -0.04, 0.25, 'metal', AL);
  pano('frente', 2.95, 8.3, 3.27, 5.68, 0.1, 'vidrio', 0x34393d);
  for (const x of [2.98, 3.2, 4.4, 5.7, 6.85, 7.9, 8.27])
    caja(x - 0.025, x + 0.025, 3.27, 5.68, 0.02, 0.25, 'metal', AL);
  pano('frente', 7.94, 8.24, 3.27, 5.68, 0.085, 'vidrio', GL);
  const cx = [
    [3.2, 4.4, 'CEL. 302 289 8097'], [4.4, 5.7, 'PRENDAS DE LUJO'],
    [5.7, 6.85, 'CONFECCION A MEDIDA'], [6.85, 7.9, 'LOCAL 202']
  ];
  for (const [a, b, t] of cx)
    aviso('frente', a + 0.03, b - 0.03, 3.28, 3.72, 0.06, t, { fondo: 0x17181a, tinta: 0xe8e8e8 });
  // mannequins and dresses as flat display silhouettes
  function maniqui(x, base, top, col) {
    const z = 0.075, h = top - base, S = 0xe2e0dc;
    const waist = base + h * 0.58, chest = base + h * 0.8;
    pano('frente', x - 0.055, x + 0.055, top - 0.19, top, z, 'liso', S);
    pano('frente', x - 0.03, x + 0.03, chest, top - 0.19, z, 'liso', S);
    cuad([x - 0.1, waist, z], [x + 0.1, waist, z], [x + 0.17, chest + 0.04, z], [x - 0.17, chest + 0.04, z], 'liso', S);
    cuad([x - 0.09, waist, z - 0.01], [x + 0.09, waist, z - 0.01], [x + 0.13, chest - 0.03, z - 0.01], [x - 0.13, chest - 0.03, z - 0.01], 'liso', col);
    cuad([x - 0.23, base, z - 0.01], [x + 0.23, base, z - 0.01], [x + 0.09, waist, z - 0.01], [x - 0.09, waist, z - 0.01], 'liso', col);
    for (const s of [-1, 1])
      cuad([x + s * 0.15, chest + 0.03, z], [x + s * 0.19, chest, z], [x + s * 0.25, waist - 0.12, z], [x + s * 0.21, waist - 0.12, z], 'liso', S);
  }
  cuad([3.24, 3.74, 0.08], [3.62, 3.74, 0.08], [3.52, 5.1, 0.08], [3.3, 5.1, 0.08], 'liso', 0x8e2f2f);
  maniqui(3.92, 3.76, 5.4, 0x2f7478);
  maniqui(4.72, 3.76, 5.46, 0x7fa8a2);
  cuad([5.2, 4.72, 0.075], [5.32, 4.72, 0.075], [5.4, 5.4, 0.075], [5.18, 5.4, 0.075], 'liso', 0xe2e0dc);
  maniqui(5.98, 3.82, 5.52, 0x2b4a50);
  maniqui(6.5, 3.76, 5.34, 0x22685f);
  maniqui(7.38, 3.76, 5.34, 0x315a78);

  // right-hand window
  vent([8.5, 10.15, 10.5], 3.2, 5.75, 0.25, 0, 0x84929a);

  // main sign, projecting
  caja(3.5, 7.65, 5.62, 6.68, -0.24, 0, 'liso', 0x131417);
  aviso('frente', 4.45, 7.55, 6.08, 6.58, -0.25, 'JACQUELINE TRUJILLO', { fondo: 0x131417, tinta: 0xe6dccb });
  aviso('frente', 5.0, 7.0, 5.76, 6.03, -0.25, 'DISEÑADORA DE MODA', { fondo: 0x131417, tinta: 0xcfc3ae });
  aviso('frente', 3.58, 4.42, 5.74, 6.58, -0.25, 'JQ', { fondo: 0x131417, tinta: 0xd9cfbd });

  // ---------- GROUND FLOOR ----------
  // shop 1 (left, paintings)
  caja(0.45, 2.65, 2.62, 3.1, -0.1, 0, 'liso', 0xbdbbb5);
  aviso('frente', 0.55, 1.25, 2.72, 3.0, -0.11, 'RASGOS', { fondo: 0xbdbbb5, tinta: 0x2c2c2e });
  ventana('frente', 0.45, 1.6, 0, 2.6, 0.4, { vidrio: GL2, marco: AL });
  ventana('frente', 1.6, 2.65, 0, 2.6, 0.4, { vidrio: GD, marco: AL, nx: 2 });
  const pint = [0x3f7fa3, 0xb5532f, 0xd8c38a, 0x4c7a55, 0xe2e0da, 0x31517c];
  rejilla(0.55, 1.5, 0.35, 2.4, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.35, 'liso', 0xe8e4da);
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.34, 'liso', pint[i * 3 + j]);
  }, { margenX: 0.05, margenY: 0.06 });

  // shop 2 (black awning, glazed front with starburst)
  caja(2.75, 5.8, 2.72, 3.12, -0.35, 0, 'liso', 0x1d1c1d);
  inclinado(2.75, 5.8, 2.72, -0.35, 2.6, 0, 'liso', 0x151415);
  vent([2.95, 3.95, 4.65, 5.65], 0, 2.6, 0.4, 2.2, GD);
  pano('frente', 3.02, 3.9, 0.08, 0.75, 0.34, 'metal', 0x8f9292);
  const sx = 5.15, sy = 1.6;
  for (let i = 0; i < 16; i++) {
    const t = i * Math.PI / 8, r = i % 2 ? 0.36 : 0.45;
    const c = Math.cos(t), s = Math.sin(t), w = 0.022;
    cuad([sx - s * w, sy + c * w, 0.34], [sx + s * w, sy - c * w, 0.34],
         [sx + c * r + s * w, sy + s * r - c * w, 0.34], [sx + c * r - s * w, sy + s * r + c * w, 0.34], 'liso', 0xc9cdcb);
  }

  // Terra Vital
  caja(5.95, 8.6, 2.62, 3.12, -0.14, 0, 'liso', 0xd3d8c9);
  aviso('frente', 6.75, 8.5, 2.68, 3.06, -0.15, 'Terra Vital', { fondo: 0xd3d8c9, tinta: 0x5d8a48 });
  for (let i = 0; i < 6; i++) {
    const t = i * Math.PI / 6, c = Math.cos(t) * 0.17, s = Math.sin(t) * 0.17;
    const nx = -Math.sin(t) * 0.02, ny = Math.cos(t) * 0.02;
    cuad([6.42 - c + nx, 2.87 - s + ny, -0.15], [6.42 - c - nx, 2.87 - s - ny, -0.15],
         [6.42 + c - nx, 2.87 + s - ny, -0.15], [6.42 + c + nx, 2.87 + s + ny, -0.15], 'liso', 0x6a9a4f);
  }
  // open doorway with stocked back wall
  techo(5.9, 6.9, 0, 1.6, 0.03, 'liso', 0x6d6a65);
  const prod = [0xb98a4a, 0xd9d4c4, 0x6f8f5a, 0xa8513c, 0xe0c87a, 0x4f6c86, 0xc9b8a0];
  rejilla(5.98, 6.82, 0.3, 2.3, 4, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.58, 'liso', prod[(i * 3 + j * 2) % 7]);
  }, { margenX: 0.03, margenY: 0.09 });
  // display window
  ventana('frente', 6.9, 8.6, 0, 2.6, 0.4, { vidrio: 0x4a5152, marco: 0xb9bcbb, nx: 2 });
  rejilla(6.98, 7.72, 0.15, 2.5, 6, 8, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.35, 'liso', prod[(i * 2 + j * 3) % 7]);
  }, { margenX: 0.015, margenY: 0.06 });
  rejilla(7.78, 8.52, 0.15, 0.95, 6, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.35, 'liso', prod[(i + j * 3 + 1) % 7]);
  }, { margenX: 0.015, margenY: 0.05 });
  pano('frente', 7.72, 8.3, 1.0, 2.4, 0.33, 'liso', 0xd9a58c);
  aviso('frente', 7.75, 8.2, 1.85, 2.25, 0.32, '¿Sudas en exceso?', { fondo: 0xe6c4b2, tinta: 0x4a5c86 });
  pano('frente', 7.8, 8.2, 1.08, 1.45, 0.32, 'liso', 0x5b86ad);
  // vertical NATURISTA banner
  caja(8.26, 8.6, 0.2, 2.62, -0.1, 0.34, 'liso', 0x6fa036);
  const nat = 'NATURISTA';
  for (let i = 0; i < nat.length; i++)
    aviso('frente', 8.29, 8.57, 2.34 - i * 0.255, 2.58 - i * 0.255, -0.11, nat[i], { fondo: 0x6fa036, tinta: 0xffffff });
  // magenta price board
  caja(8.63, 9.02, 1.2, 2.25, -0.06, 0, 'liso', 0xa8398f);
  rejilla(8.66, 8.99, 1.25, 2.2, 1, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.07, 'liso', 0xe3c3df);
  }, { margenX: 0.02, margenY: 0.04 });

  // Papeleria: deep entrance passage
  caja(8.6, 10.72, 2.66, 3.12, -0.12, 0, 'liso', 0xd5dcda);
  aviso('frente', 8.68, 10.66, 2.8, 3.1, -0.13, 'PAPELERIA', { fondo: 0xd5dcda, tinta: 0x1f5a6e });
  aviso('frente', 8.68, 10.66, 2.67, 2.79, -0.13, 'INTERNET FOTOCOPIAS LUEGO MINUTOS SCANNER FAX', { fondo: 0xd5dcda, tinta: 0x2f4a55 });
  techo(8.75, 10.6, 0, 3.5, 0.03, 'liso', 0xb9b5ac);
  pano('frente', 8.75, 10.6, 0.03, 2.6, 3.48, 'liso', 0xcfcdc6);
  pano('frente', 8.95, 9.8, 0.03, 2.15, 3.46, 'liso', 0x5a5d5e);
  aviso('frente', 10.1, 10.45, 2.36, 2.62, -0.05, 'COPIAS', { fondo: 0xf0f0ee, tinta: 0x444444 });
  // folded metal gate on the right
  caja(9.9, 10.6, 0.03, 0.12, 0.2, 0.26, 'metal', 0x6d6c68);
  caja(9.9, 10.6, 2.5, 2.6, 0.2, 0.26, 'metal', 0x6d6c68);
  for (let i = 0; i <= 7; i++)
    caja(9.9 + i * 0.096, 9.928 + i * 0.096, 0.1, 2.52, 0.2, 0.25, 'metal', 0x77756f);
  for (let j = 0; j < 6; j++) {
    const y = 0.12 + j * 0.4;
    cuad([9.9, y, 0.19], [9.9, y + 0.03, 0.19], [10.6, y + 0.43, 0.19], [10.6, y + 0.4, 0.19], 'metal', 0x8b7a5c);
    cuad([9.9, y + 0.4, 0.19], [9.9, y + 0.43, 0.19], [10.6, y + 0.03, 0.19], [10.6, y, 0.19], 'metal', 0x8b7a5c);
  }

  // vertical FOTOCOPIAS signs on the right pier
  caja(10.7, 10.98, 2.35, 4.75, -0.16, 0, 'liso', 0x2b56a0);
  const fot = 'FOTOCOPIAS';
  for (let i = 0; i < fot.length; i++)
    aviso('frente', 10.72, 10.96, 4.49 - i * 0.235, 4.72 - i * 0.235, -0.17, fot[i], { fondo: 0x2b56a0, tinta: 0xffffff });
  caja(10.5, 10.67, 3.3, 5.0, -0.06, 0, 'liso', 0x25375f);
  for (let i = 0; i < 6; i++)
    pano('frente', 10.53, 10.64, 3.4 + i * 0.26, 3.54 + i * 0.26, -0.07, 'liso', 0xc5cfdf);

  // cable conduit and junction box on the left-centre pier
  caja(2.76, 2.8, 3.2, 8.2, -0.04, 0, 'metal', 0x77797a);
  caja(2.7, 2.9, 5.85, 6.08, -0.1, 0, 'metal', 0x3a3c3e);

  // ---------- BLANK PARTY WALLS: faint slab lines and weathering ----------
  for (const y of [3.0, 6.1, 8.9]) {
    pano('izq', 0.6, B, y, y + 0.12, 0, 'concreto', 0xbab9b3);
    pano('der', 0.6, B, y, y + 0.12, 11, 'concreto', 0xbab9b3);
  }

  // ---------- BACK (inferred) ----------
  for (const [y0, y1] of [[3.9, 5.4], [6.8, 8.2], [9.2, 10.3]])
    rejilla(0.6, 10.4, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: GL2, marco: AL, nx: 3 });
    }, { margenX: 0.3, margenY: 0 });
  ventana('fondo', 1.2, 3.4, 1.0, 2.3, B, { vidrio: GL2, marco: AL, nx: 3 });
  ventana('fondo', 7.4, 9.6, 1.0, 2.3, B, { vidrio: GL2, marco: AL, nx: 3 });
  caja(5.0, 6.0, 0, 2.2, B - 0.02, B + 0.05, 'metal', 0x5d6163);
}
