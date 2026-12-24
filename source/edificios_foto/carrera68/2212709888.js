export const medidas = { ancho: 9.6, fondo: 19.8, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06a4c, BANDA = 0xb96f4b, LADOSC = 0x8c604b, BLANCO = 0xe6e6e0;
  const LOSA = 0x6f625a, CRISTAL = 0x5d6f78, GRIS = 0x9a958c;
  const ZF = 3.3, XD = 9.0;

  // ---------- Main volumes ----------
  caja(0.2, 8.5, 0, 3.3, ZF, 17.2, 'ladrillo', 0xb27a60);
  caja(4.8, 8.5, 0, 3.3, 17.2, 19.7, 'ladrillo', 0xb27a60);
  caja(0.2, XD, 3.3, 5.9, ZF, 17.2, 'ladrillo', LAD);
  caja(4.8, XD, 3.3, 5.9, 17.2, 19.7, 'ladrillo', LAD);
  caja(8.5, 9.06, 3.18, 3.34, ZF, 19.7, 'concreto', 0xb8b0a4);
  // slab edge and projecting brick parapet band
  caja(0.2, 9.18, 5.9, 6.05, 3.1, 17.2, 'concreto', LOSA);
  caja(4.8, 9.18, 5.9, 6.05, 17.2, 19.7, 'concreto', LOSA);
  caja(0.2, 9.12, 6.05, 7.05, 3.16, 17.2, 'ladrillo', BANDA);
  caja(4.8, 9.12, 6.05, 7.05, 17.2, 19.7, 'ladrillo', BANDA);
  caja(0.2, 9.16, 7.05, 7.13, 3.12, 17.2, 'concreto', 0x85766b);
  caja(4.8, 9.16, 7.05, 7.13, 17.2, 19.7, 'concreto', 0x85766b);

  // ---------- Third floor: brick block on the left ----------
  caja(0.2, 4.3, 7.1, 9.0, 3.35, 11, 'ladrillo', LADOSC);
  caja(0.2, 4.36, 9.0, 9.1, 3.28, 11.05, 'concreto', 0x6a5d55);
  ventana('frente', 0.7, 1.85, 7.75, 8.25, 3.35, {vidrio: CRISTAL, marco: BLANCO, nx: 3, ny: 2});

  // ---------- Third floor: glazed room and covered terrace ----------
  const hr = x => 8.95 - (x - 4.3) * 0.1;
  caja(4.3, 8.6, 7.1, 8.45, 5.3, 17, 'liso', 0xc9c5bb);
  cuad([4.3, 8.4, 5.3], [8.6, 8.4, 5.3], [8.6, hr(8.6), 5.3], [4.3, hr(4.3), 5.3], 'liso', 0x8b7768);
  cuad([4.3, 8.4, 17], [8.6, 8.4, 17], [8.6, hr(8.6), 17], [4.3, hr(4.3), 17], 'liso', 0xb9b3a8);
  cuad([4.3, 8.4, 11], [4.3, 8.4, 17], [4.3, hr(4.3), 17], [4.3, hr(4.3), 11], 'liso', 0xb9b3a8);
  cuad([8.6, 8.4, 5.3], [8.6, 8.4, 17], [8.6, hr(8.6), 17], [8.6, hr(8.6), 5.3], 'liso', 0xc9c5bb);
  ventana('frente', 4.6, 6.0, 7.2, 8.35, 5.3, {vidrio: 0x75848a, marco: BLANCO, nx: 2});
  ventana('frente', 6.1, 7.0, 7.12, 8.35, 5.3, {vidrio: 0x3d4344, marco: 0x8b7768});
  ventana('frente', 7.1, 8.5, 7.2, 8.35, 5.3, {vidrio: 0x75848a, marco: BLANCO, nx: 2});
  // side strip of glazing
  for (let i = 0; i < 6; i++) {
    const a = 5.4 + i * 1.9;
    ventana('der', a, a + 1.82, 7.4, 8.35, 8.6, {vidrio: 0x87979c, marco: BLANCO, nx: 3});
  }
  // sloping metal roof, underside and fascias
  const rx0 = 4.3, rx1 = 9.3, rz0 = 3.1, rz1 = 17.15, g = 0.14;
  const r0 = hr(rx0) + 0.1, r1 = hr(rx1) + 0.1;
  cuad([rx0, r0, rz0], [rx1, r1, rz0], [rx1, r1, rz1], [rx0, r0, rz1], 'metal', 0x85878a);
  cuad([rx0, r0 - g, rz0], [rx1, r1 - g, rz0], [rx1, r1 - g, rz1], [rx0, r0 - g, rz1], 'metal', 0x5c5853);
  for (const z of [rz0, rz1])
    cuad([rx0, r0 - g, z], [rx1, r1 - g, z], [rx1, r1, z], [rx0, r0, z], 'metal', 0x55524e);
  cuad([rx1, r1 - g, rz0], [rx1, r1 - g, rz1], [rx1, r1, rz1], [rx1, r1, rz0], 'metal', 0xc6c4bc);
  cuad([rx0, r0 - g, rz0], [rx0, r0 - g, rz1], [rx0, r0, rz1], [rx0, r0, rz0], 'metal', 0x77736d);
  // terrace posts
  caja(4.42, 4.52, 7.1, 8.92, 3.22, 3.32, 'metal', BLANCO);
  caja(8.92, 9.02, 7.1, 8.48, 3.22, 3.32, 'metal', BLANCO);
  caja(8.92, 9.0, 7.1, 8.48, 5.25, 5.33, 'metal', BLANCO);

  // ---------- Water tanks ----------
  function tanque(cx, cz, y0, y1, ra, rb) {
    const b = [], t = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (i + 0.5) / 4;
      b.push([cx + ra * Math.cos(a), y0, cz + ra * Math.sin(a)]);
      t.push([cx + rb * Math.cos(a), y1, cz + rb * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      cuad(b[i], b[j], t[j], t[i], 'liso', i % 2 ? 0x24272a : 0x2b2e31);
    }
    cuad(t[0], t[1], t[2], t[3], 'liso', 0x33363a);
    cuad(t[0], t[3], t[4], t[7], 'liso', 0x33363a);
    cuad(t[4], t[5], t[6], t[7], 'liso', 0x33363a);
  }
  tanque(1.0, 7.4, 9.08, 10.0, 0.45, 0.55);
  tanque(2.3, 7.0, 9.08, 10.15, 0.55, 0.68);

  // ---------- Second floor, main facade ----------
  const vf = {vidrio: CRISTAL, marco: BLANCO, nx: 4, ny: 2};
  ventana('frente', 1.8, 3.75, 4.3, 5.75, ZF, vf);
  ventana('frente', 4.15, 5.6, 5.2, 5.75, ZF, {vidrio: 0x4d5a60, marco: 0xa9a59c, nx: 2});
  ventana('frente', 6.2, 8.15, 4.3, 5.75, ZF, vf);
  caja(1.72, 3.83, 4.2, 4.3, 3.2, ZF, 'concreto', 0xa58a7a);
  caja(6.12, 8.23, 4.2, 4.3, 3.2, ZF, 'concreto', 0xa58a7a);
  // white security bars on both large windows
  for (const a of [1.8, 6.2]) {
    for (let i = 1; i < 10; i++) {
      const x = a + i * 0.195;
      pano('frente', x - 0.012, x + 0.012, 4.33, 5.72, ZF - 0.08, 'metal', BLANCO);
    }
  }

  // ---------- Second floor, right side ----------
  ventana('der', 4.2, 5.7, 4.25, 5.7, XD, {vidrio: CRISTAL, marco: BLANCO, nx: 2, ny: 2});
  ventana('der', 7.0, 8.2, 3.6, 5.7, XD, {vidrio: 0x4a565b, marco: 0x6b4a38, nx: 2});
  ventana('der', 8.3, 9.4, 4.25, 5.7, XD, {vidrio: CRISTAL, marco: BLANCO, nx: 2});
  ventana('der', 10.7, 12.2, 4.25, 5.7, XD, {vidrio: CRISTAL, marco: BLANCO, nx: 2, ny: 2});
  ventana('der', 14.0, 15.6, 4.25, 5.7, XD, {vidrio: CRISTAL, marco: BLANCO, nx: 2, ny: 2});
  ventana('der', 17.2, 18.5, 4.25, 5.7, XD, {vidrio: CRISTAL, marco: BLANCO, nx: 2});
  // balcony
  caja(XD, 9.5, 3.4, 3.58, 6.7, 9.7, 'concreto', 0xc9c1b4);
  baranda('der', 6.75, 9.65, 3.58, 9.44, {alto: 0.95, color: 0x5a4032, cada: 0.16});
  baranda('frente', XD, 9.44, 3.58, 6.75, {alto: 0.95, color: 0x5a4032, cada: 0.16});
  baranda('fondo', XD, 9.44, 3.58, 9.65, {alto: 0.95, color: 0x5a4032, cada: 0.16});
  // yellow and blue banner
  caja(XD, 9.04, 3.75, 4.15, 3.9, 6.0, 'liso', 0x2d5fa8);
  caja(XD, 9.04, 3.4, 3.75, 3.9, 6.0, 'liso', 0xd9c43a);

  // ---------- Ground floor, side yard ----------
  ventana('der', 4.6, 6.2, 1.0, 2.5, 8.5, {vidrio: CRISTAL, marco: BLANCO, nx: 3, ny: 2});
  caja(8.5, 8.56, 0, 2.3, 7.2, 8.2, 'liso', 0xd8d4c8);
  caja(8.5, 8.54, 1.2, 2.3, 8.6, 9.6, 'liso', 0x3569a8);
  ventana('der', 10.4, 12.2, 1.0, 2.5, 8.5, {vidrio: CRISTAL, marco: BLANCO, nx: 3, ny: 2});
  ventana('der', 14.0, 15.8, 1.0, 2.5, 8.5, {vidrio: CRISTAL, marco: BLANCO, nx: 3, ny: 2});
  caja(8.5, 9.42, 0, 0.08, 3.4, 19.7, 'liso', 0x64844a);
  caja(9.4, 9.56, 0, 0.42, 3.4, 19.7, 'ladrillo', 0xa8644b);
  baranda('der', 3.4, 19.65, 0.42, 9.48, {alto: 1.65, color: BLANCO, cada: 0.2});
  for (let i = 0; i < 7; i++) {
    const z = 3.45 + i * 2.65;
    caja(9.42, 9.54, 0.4, 2.15, z, z + 0.12, 'metal', BLANCO);
  }

  // ---------- Ground floor extension, following the oblique lot line ----------
  const zl = x => x <= 6.8 ? x * 0.9 / 6.8 : 0.9 + (x - 6.8) * 2 / 2.8;
  const zw = x => zl(x) + 0.06;
  const ye = x => 2.85 + 0.1 * zl(x);
  const muro = (a, b, y0, y1, o, mat, col) =>
    cuad([a, y0, zw(a) - o], [b, y0, zw(b) - o], [b, y1, zw(b) - o], [a, y1, zw(a) - o], mat, col);
  const muroAlto = (a, b, y0, mat, col) =>
    cuad([a, y0, zw(a)], [b, y0, zw(b)], [b, ye(b) + 0.03, zw(b)], [a, ye(a) + 0.03, zw(a)], mat, col);

  muroAlto(0.02, 1.55, 0, 'concreto', 0x91847a);
  muro(0.3, 1.2, 1.2, 1.9, 0.02, 'liso', 0xa79c94);
  muro(0.45, 1.05, 1.5, 1.56, 0.03, 'liso', 0x3b3738);
  muro(0.7, 0.76, 1.1, 2.0, 0.03, 'liso', 0x3b3738);

  // shop: recessed glass, white shutter box and display counter
  muroAlto(1.55, 4.2, 2.4, 'metal', 0xd9d9d4);
  muro(1.55, 4.2, 0, 2.4, -0.7, 'vidrio', 0x30383b);
  for (const x of [1.55, 4.2])
    cuad([x, 0, zw(x)], [x, 0, zw(x) + 0.7], [x, 2.4, zw(x) + 0.7], [x, 2.4, zw(x)], 'liso', 0xb9b4aa);
  cuad([1.55, 2.4, zw(1.55)], [4.2, 2.4, zw(4.2)], [4.2, 2.4, zw(4.2) + 0.7], [1.55, 2.4, zw(1.55) + 0.7], 'liso', 0xaaa59b);
  muro(2.85, 2.93, 0, 2.4, -0.66, 'metal', BLANCO);
  muro(1.55, 4.2, 1.95, 2.03, -0.66, 'metal', BLANCO);
  caja(1.65, 2.75, 0, 0.6, 0.5, 1.1, 'metal', 0xdededa);
  caja(1.65, 2.75, 0.6, 1.25, 0.52, 1.1, 'vidrio', 0xa9bcc0);
  caja(1.63, 2.77, 1.25, 1.31, 0.48, 1.1, 'metal', 0xeeeeea);
  caja(3.6, 4.15, 0, 1.75, 0.68, 1.2, 'liso', 0x9c6b3c);

  muroAlto(4.2, 4.42, 0, 'concreto', 0x85786d);

  // graffiti shutter
  muroAlto(4.42, 6.8, 0, 'metal', 0xb8bb83);
  for (let i = 1; i < 14; i++) muro(4.45, 6.77, i * 0.2, i * 0.2 + 0.02, 0.01, 'metal', 0x9da06f);
  const mancha = (cx, cy, rx, ry, o, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (i + 0.5) / 4, x = cx + rx * Math.cos(a);
      p.push([x, cy + ry * Math.sin(a), zw(x) - o]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  const letras = [[4.98, 1.35, 0.42, 0.72], [5.62, 1.5, 0.4, 0.78], [6.25, 1.35, 0.4, 0.7]];
  for (const l of letras) mancha(l[0], l[1], l[2] + 0.08, l[3] + 0.09, 0.02, 0x8b6480);
  for (const l of letras) mancha(l[0], l[1], l[2], l[3], 0.03, 0x33352f);
  for (const l of letras) mancha(l[0], l[1], l[2] - 0.05, l[3] - 0.06, 0.04, 0xc5cc82);
  for (const l of letras) mancha(l[0], l[1] + 0.12, 0.11, 0.2, 0.05, 0x4b5040);

  // orange painted corner with barred window
  muroAlto(6.8, 9.57, 0, 'liso', 0xdb8958);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    if ((i * 3 + j * 5) % 7 < 2) {
      const a = 6.88 + i * 0.29, y = 0.1 + j * 0.29;
      muro(a, a + 0.25, y, y + 0.16, 0.012, 'liso', 0x91a45c);
    }
  }
  muro(7.25, 9.05, 1.12, 2.62, 0.02, 'liso', BLANCO);
  muro(7.32, 8.98, 1.19, 2.55, 0.03, 'vidrio', 0x465157);
  for (let i = 1; i < 9; i++) {
    const x = 7.32 + i * 1.66 / 9;
    muro(x - 0.022, x + 0.022, 1.17, 2.57, 0.045, 'metal', BLANCO);
  }
  muro(7.3, 9.0, 1.83, 1.89, 0.045, 'metal', BLANCO);
  // red lettering strokes below the window
  for (let i = 0; i < 6; i++) {
    const a = 7.45 + i * 0.25;
    muro(a, a + 0.05, 0.45, 0.9, 0.025, 'liso', 0xb23a34);
    muro(a, a + 0.19, 0.6 + (i % 2) * 0.2, 0.66 + (i % 2) * 0.2, 0.025, 'liso', 0xb23a34);
  }

  // ends of the extension
  cuad([9.57, 0, zw(9.57)], [9.57, 0, 3.45], [9.57, 3.2, 3.45], [9.57, 3.14, zw(9.57)], 'liso', 0xdb8958);
  cuad([8.5, 0, 3.45], [9.57, 0, 3.45], [9.57, 3.2, 3.45], [8.5, 3.2, 3.45], 'liso', 0xc98058);
  cuad([0.02, 0, zw(0.02)], [0.2, 0, 3.35], [0.2, 3.6, 3.35], [0.02, 2.88, zw(0.02)], 'concreto', GRIS);

  // corrugated lean-to roof
  const n = 80, dx = 9.58 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.01 + i * dx, b = a + dx;
    const ya = i % 2 ? 0.05 : 0, yb = i % 2 ? 0 : 0.05;
    cuad([a, ye(a) + ya, zl(a) - 0.14], [b, ye(b) + yb, zl(b) - 0.14],
         [b, 3.65 + yb, 3.32], [a, 3.65 + ya, 3.32], 'metal', i % 2 ? 0xaaa9a3 : 0x8c8b86);
  }
  cuad([9.57, 3.1, zw(9.57)], [9.57, 3.1, 3.32], [9.57, 3.65, 3.32], [9.57, 3.14, zl(9.57) - 0.1], 'metal', 0x8c8b86);
  caja(8.98, 9.57, 3.1, 3.65, 3.3, 3.45, 'concreto', GRIS);

  // shop sign standing on the lean-to roof
  caja(1.5, 4.4, 2.92, 3.78, 0.72, 0.82, 'metal', 0x4b7a34);
  aviso('frente', 1.52, 4.38, 2.96, 3.76, 0.7, 'Heladería Disney', {fondo: 0x5fa53a, tinta: 0xffffff});
  // small lamps on the facade
  for (const x of [1.0, 5.0]) {
    caja(x, x + 0.05, 3.6, 4.35, 3.22, 3.3, 'metal', 0x3a3a3a);
    caja(x - 0.08, x + 0.13, 4.3, 4.42, 2.95, 3.3, 'metal', 0x3a3a3a);
  }

  // ---------- Back ----------
  for (const y of [1.0, 4.25]) {
    ventana('fondo', 5.4, 6.7, y, y + 1.4, 19.7, {vidrio: CRISTAL, marco: BLANCO, nx: 2});
    ventana('fondo', 7.1, 8.3, y, y + 1.4, 19.7, {vidrio: CRISTAL, marco: BLANCO, nx: 2});
    ventana('fondo', 1.4, 3.2, y, y + 1.4, 17.13, {vidrio: CRISTAL, marco: BLANCO, nx: 3, saliente: 0.12});
  }
  ventana('fondo', 5.2, 7.8, 7.4, 8.3, 17, {vidrio: CRISTAL, marco: BLANCO, nx: 4});
}
