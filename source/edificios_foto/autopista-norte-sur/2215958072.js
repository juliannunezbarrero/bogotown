export const medidas = { ancho: 28.4, fondo: 11.6, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMAR = 0xd9a93c, VERDE = 0x3f9a68, VOSC = 0x14532f, BLANCO = 0xdcdedb, PLATA = 0xb9bdbd;
  const GRIS = 0x8d908e, SOFITO = 0xaeb0ab, NEGRO = 0x24272a, NAVY = 0x2b2f5c, NARANJA = 0xcf6a30;
  const yb = 4.8, ym = 5.45, yt = 5.85;
  const zv = y => 0.2 * (ym - y) / (ym - yb);        // green band leans inwards
  const xd = (z, off = 0) => 28.33 - 0.275 * z + off; // oblique right edge

  // ---------- CANOPY: core, roof and soffit ----------
  caja(0.3, 25.5, 4.82, 5.7, 0.25, 9.4, 'metal', 0xa4a7a6);
  cuad([25.5, 5.7, 0.25], [xd(0.25), 5.7, 0.25], [xd(9.4), 5.7, 9.4], [25.5, 5.7, 9.4], 'metal', 0xa4a7a6);
  cuad([0.1, yb, 0.2], [xd(0.2), yb, 0.2], [xd(9.45), yb, 9.45], [0.1, yb, 9.45], 'liso', SOFITO);
  for (let x = 1.5; x < 25.4; x += 1.2) caja(x, x + 0.06, 5.7, 5.76, 0.3, 9.35, 'metal', 0x8f9392);
  // soffit joints and lamps
  for (let x = 2; x < 25.5; x += 2) {
    cuad([x, yb - 0.01, 0.25], [x + 0.03, yb - 0.01, 0.25], [x + 0.03, yb - 0.01, 9.4], [x, yb - 0.01, 9.4], 'liso', 0x8b8e8b);
  }
  for (const x of [3, 8.8, 11.2, 17, 20, 25]) for (const z of [2.6, 7]) {
    caja(x - 0.3, x + 0.3, 4.72, 4.81, z - 0.3, z + 0.3, 'metal', 0xd5d8d6);
    cuad([x - 0.24, 4.715, z - 0.24], [x + 0.24, 4.715, z - 0.24], [x + 0.24, 4.715, z + 0.24], [x - 0.24, 4.715, z + 0.24], 'liso', 0xf3f2e6);
  }
  // dark damaged patch of the soffit
  cuad([7.0, 4.785, 1.6], [9.4, 4.785, 1.9], [10.3, 4.785, 3.2], [8.2, 4.785, 2.9], 'liso', 0x2d2935);
  cuad([9.4, 4.784, 1.9], [10.6, 4.784, 2.4], [10.9, 4.784, 3.3], [10.3, 4.784, 3.2], 'liso', 0x3a3444);

  // ---------- FRONT FASCIA ----------
  caja(0.5, 28.25, ym, yt, 0, 0.25, 'liso', AMAR);
  const c0 = 20.8, c1 = 23.0;
  cuad([0.5, yb, 0.2], [c0, yb, 0.2], [c0, ym, 0], [0.5, ym, 0], 'liso', VERDE);
  caja(0.5, 28.2, yt, yt + 0.03, 0, 0.25, 'metal', 0xc9c6b6);
  // curved change from green to the full yellow panel
  const n = 14, curva = u => yb + (ym - yb) * Math.sqrt(Math.max(0, 1 - u * u));
  for (let i = 0; i < n; i++) {
    const u0 = Math.sin(i / n * Math.PI / 2), u1 = Math.sin((i + 1) / n * Math.PI / 2);
    const xa = c0 + (c1 - c0) * u0, xb = c0 + (c1 - c0) * u1;
    const ya = curva(u0), yc = curva(u1);
    cuad([xa, yb, 0.2], [xb, yb, 0.2], [xb, yc, zv(yc)], [xa, ya, zv(ya)], 'liso', VERDE);
    cuad([xa, ya, 0], [xb, yc, 0], [xb, ym, 0], [xa, ym, 0], 'liso', AMAR);
    cuad([xa, ya, -0.015], [xb, yc, -0.015], [xb + 0.09, yc + 0.05, -0.015], [xa + 0.03, ya + 0.08, -0.015], 'liso', 0xf0f0ea);
  }
  pano('frente', 0.5, c0, ym - 0.03, ym + 0.03, -0.015, 'liso', 0xe6e4d4);
  caja(c1, 28.25, yb, ym, 0, 0.2, 'liso', AMAR);
  for (let x = 2.9; x < 28; x += 2.4) {
    pano('frente', x, x + 0.025, ym + 0.03, yt, -0.01, 'liso', 0xa98431);
    if (x < c0) cuad([x, yb, 0.19], [x + 0.025, yb, 0.19], [x + 0.025, ym, -0.01], [x, ym, -0.01], 'liso', 0x2f7d53);
  }
  aviso('frente', 23.5, 27.8, 4.95, 5.7, -0.03, 'PETROBRAS', {fondo: AMAR, tinta: NAVY});
  // silver corner at the left end
  caja(0.1, 0.5, yb, 5.88, 0.12, 0.35, 'metal', PLATA);
  cuad([0.22, yb, 0.02], [0.5, yb, 0], [0.5, 5.88, 0], [0.22, 5.88, 0.02], 'metal', 0xcdd0d0);
  cuad([0.1, yb, 0.14], [0.22, yb, 0.02], [0.22, 5.88, 0.02], [0.1, 5.88, 0.14], 'metal', PLATA);
  // white rounded corner at the right end
  pano('frente', 28.1, 28.33, yb, 5.88, -0.02, 'liso', 0xeceeec);

  // ---------- LEFT, BACK AND RIGHT FASCIAS ----------
  caja(0.1, 0.3, yb, yt, 0.35, 9.45, 'liso', 0xc58a3c);
  for (let z = 2; z < 9.3; z += 1.8) pano('izq', z, z + 0.025, yb, yt, 0.09, 'liso', 0x94652c);
  caja(0.1, 25.7, yb, yt, 9.4, 9.45, 'liso', BLANCO);
  for (let x = 2.5; x < 25; x += 2.4) pano('fondo', x, x + 0.025, yb, yt, 9.46, 'liso', 0xa5a8a6);
  cuad([xd(0), yb, 0], [xd(9.45), yb, 9.45], [xd(9.45), yt, 9.45], [xd(0), yt, 0], 'liso', BLANCO);
  cuad([xd(0) - 0.2, yt, 0], [xd(0), yt, 0], [xd(9.45), yt, 9.45], [xd(9.45) - 0.2, yt, 9.45], 'liso', 0xeceeec);
  cuad([xd(0) - 0.2, 5.7, 0], [xd(9.45) - 0.2, 5.7, 9.45], [xd(9.45) - 0.2, yt, 9.45], [xd(0) - 0.2, yt, 0], 'liso', BLANCO);
  for (let z = 1.6; z < 9.3; z += 1.6)
    cuad([xd(z, 0.01), yb, z], [xd(z + 0.03, 0.01), yb, z + 0.03], [xd(z + 0.03, 0.01), yt, z + 0.03], [xd(z, 0.01), yt, z], 'liso', 0xa5a8a6);
  cuad([xd(0.3, 0.02), 4.86, 0.3], [xd(1.3, 0.02), 4.86, 1.3], [xd(1.3, 0.02), 5.02, 1.3], [xd(0.3, 0.02), 5.02, 0.3], 'liso', 0x2c7a4e);

  // ---------- COLUMNS, ISLANDS AND PUMPS ----------
  const cols = [5, 14, 23];
  cols.forEach((c, k) => {
    const num = String(3 - k);
    caja(c - 1.1, c + 3.2, 0, 0.16, 4.35, 5.65, 'concreto', 0x9b9a94);
    pano('frente', c - 1.1, c + 3.2, 0.02, 0.14, 4.34, 'liso', 0xc9a63a);
    caja(c - 0.33, c + 0.33, 0, yb, 4.72, 5.28, 'liso', GRIS);
    // stickers on the column
    for (const [f, p] of [['frente', 4.705], ['fondo', 5.295]]) {
      pano(f, c - 0.16, c + 0.2, 1.5, 2.15, p, 'liso', 0xd99a35);
      pano(f, c - 0.16, c + 0.2, 1.05, 1.42, p, 'liso', 0xd8d8d0);
      pano(f, c - 0.18, c + 0.18, 2.5, 2.85, p, 'liso', 0x2f8a55);
    }
    // illuminated header with the island number
    caja(c - 1.6, c + 1.8, 3.15, 3.82, 4.55, 5.45, 'liso', 0xa9aeab);
    for (const [f, p, s] of [['frente', 4.535, -1], ['fondo', 5.465, 1]]) {
      pano(f, c - 1.55, c - 0.9, 3.2, 3.77, p, 'liso', VOSC);
      pano(f, c + 1.05, c + 1.75, 3.2, 3.77, p, 'liso', VOSC);
      aviso(f, c - 0.28, c + 0.28, 3.22, 3.76, p + s * 0.01, num, {fondo: VOSC, tinta: 0xffffff});
      aviso(f, c + 0.32, c + 1.02, 3.35, 3.62, p + s * 0.01, 'PETROBRAS', {fondo: 0xc6cac7, tinta: VOSC});
      pano(f, c - 1.45, c - 1.0, 3.5, 3.56, p + s * 0.01, 'liso', 0x8fd0a5);
      pano(f, c + 1.15, c + 1.65, 3.5, 3.56, p + s * 0.01, 'liso', 0x8fd0a5);
    }
    // oil display shelf
    caja(c + 0.45, c + 1.15, 0.16, 1.4, 4.75, 5.25, 'metal', 0x6f7573);
    for (let j = 0; j < 3; j++) {
      const y = 0.28 + j * 0.37;
      pano('frente', c + 0.5, c + 1.1, y, y + 0.3, 4.735, 'liso', NEGRO);
      for (let i = 0; i < 4; i++)
        pano('frente', c + 0.53 + i * 0.145, c + 0.63 + i * 0.145, y, y + 0.22, 4.72, 'liso', (i + j) % 3 ? 0x4b9a6d : 0xd8d9c8);
    }
    // dispenser
    const a = c + 1.3, b = c + 2.6;
    caja(a, b, 0.16, 1.05, 4.65, 5.35, 'liso', 0xe4e5df);
    caja(a + 0.12, b - 0.12, 1.05, 1.95, 4.72, 5.28, 'metal', 0xa9aeae);
    caja(a, a + 0.12, 1.05, 2.5, 4.65, 5.35, 'metal', 0xc3c7c6);
    caja(b - 0.12, b, 1.05, 2.5, 4.65, 5.35, 'metal', 0x8d9394);
    caja(a, b, 2.3, 2.5, 4.65, 5.35, 'metal', 0xc3c7c6);
    caja(a + 0.12, b - 0.12, 1.95, 2.3, 4.85, 5.15, 'liso', 0x59605f);
    for (const [f, p, s] of [['frente', 4.64, -1], ['fondo', 5.36, 1]]) {
      const m = 6;
      for (let i = 0; i < m; i++) {
        const q0 = a + (b - a) * i / m, q1 = a + (b - a) * (i + 1) / m;
        const h0 = 0.75 - 0.5 * Math.pow(i / m, 2), h1 = 0.75 - 0.5 * Math.pow((i + 1) / m, 2);
        cuad([q0, 0.18, p], [q1, 0.18, p], [q1, h1, p], [q0, h0, p], 'liso', 0x2c7d47);
        cuad([q0, h0, p], [q1, h1, p], [q1, h1 + 0.13, p], [q0, h0 + 0.13, p], 'liso', 0xe3cf3c);
      }
      const pp = s < 0 ? 4.71 : 5.29;
      ventana(f, a + 0.35, b - 0.35, 1.5, 1.88, pp, {vidrio: 0x3a4a4c, marco: 0xe0e2df, grosor: 0.04, saliente: 0.03});
      for (let i = 0; i < 3; i++)
        pano(f, a + 0.3 + i * 0.26, a + 0.46 + i * 0.26, 1.15, 1.42, pp + s * 0.01, 'liso', [0x2f8a55, 0xd9b43c, 0x33393b][i]);
    }
    // nozzles and hoses
    for (const z of [4.8, 5.12]) {
      caja(b, b + 0.12, 1.1, 1.45, z, z + 0.1, 'liso', NEGRO);
      caja(b, b + 0.3, 2.1, 2.15, z, z + 0.05, 'liso', NEGRO);
      caja(b + 0.25, b + 0.3, 0.4, 2.15, z, z + 0.05, 'liso', NEGRO);
      caja(b, b + 0.3, 0.38, 0.43, z, z + 0.05, 'liso', NEGRO);
    }
    // guard posts
    for (const z of [4.5, 5.4]) caja(c - 0.95, c - 0.82, 0.16, 1.1, z, z + 0.13, 'metal', 0xd9a92f);
  });
  // green poster at the end of the right island
  caja(26.05, 26.12, 0.16, 2.3, 4.45, 5.55, 'liso', 0xe6e8e4);
  aviso('der', 4.5, 5.5, 0.6, 2.25, 26.135, 'VERIFICADO', {fondo: 0x43a55b, tinta: 0xffffff});

  // ---------- SHOP UNDER THE BACK OF THE CANOPY ----------
  const s0 = 8, s1 = 23.4, zf = 8.6, zb = 10.65;
  caja(s0, s1, 0, 3.95, zf, zb, 'liso', 0xd3d4cf);
  caja(s0 - 0.1, s1 + 0.1, 3.4, 4.05, zf - 0.12, zb + 0.08, 'metal', 0x7f8686);
  techo(s0, s1, zf, zb, 4.06, 'metal', 0x969a99);
  for (const x of [9, 13, 18, 22.4]) caja(x, x + 0.12, 4.0, 4.83, 8.9, 9.02, 'metal', GRIS);
  pano('frente', s0, s1, 0, 0.3, zf - 0.01, 'liso', 0x6f726f);
  // shopfront
  const bay = (19.7 - 8.5) / 6;
  for (let i = 0; i < 6; i++) {
    const a = 8.5 + i * bay, puerta = i === 3;
    ventana('frente', a + 0.06, a + bay - 0.06, puerta ? 0.04 : 0.4, 2.65, zf - 0.02,
      {vidrio: 0x3f5456, marco: puerta ? 0xc9cccb : 0x4b5152, grosor: 0.06, nx: 2, ny: puerta ? 1 : 2});
    if (puerta) for (const d of [-0.12, 0.08])
      caja(a + bay / 2 + d, a + bay / 2 + d + 0.04, 0.9, 1.4, zf - 0.12, zf, 'metal', 0xdddddd);
  }
  caja(s0, s0 + 0.35, 0, 3.4, zf - 0.08, zf, 'liso', NARANJA);
  // white wall at the right with its poster
  ventana('frente', 20.2, 21.3, 0.9, 2.5, zf - 0.02, {vidrio: 0x4a5d5f, marco: 0x4b5152, nx: 2});
  pano('frente', 21.7, 22.9, 0.9, 2.5, zf - 0.02, 'liso', 0x2c7d47);
  pano('frente', 21.8, 22.8, 1.0, 1.4, zf - 0.03, 'liso', 0xe0c243);
  pano('frente', 21.9, 22.7, 1.6, 2.3, zf - 0.03, 'liso', 0xdfe7dc);
  // striped awning
  const ns = 36, w = (s1 - s0) / ns;
  for (let i = 0; i < ns; i++) {
    const a = s0 + i * w, col = i % 2 ? 0x6b3a28 : NARANJA;
    inclinado(a, a + w, 2.85, 7.8, 3.4, zf - 0.1, 'liso', col);
    cuad([a, 2.65, 7.8], [a + w, 2.65, 7.8], [a + w, 2.85, 7.8], [a, 2.85, 7.8], 'liso', col);
  }
  cuad([s0, 2.84, 7.81], [s1, 2.84, 7.81], [s1, 3.38, zf - 0.1], [s0, 3.38, zf - 0.1], 'liso', 0x5a3428);
  for (const x of [s0, s1])
    cuad([x, 2.65, 7.8], [x, 2.85, 7.8], [x, 3.4, zf - 0.1], [x, 2.65, zf], 'liso', NARANJA);
  // sides and back of the shop
  ventana('izq', 9.0, 10.2, 0.9, 2.5, s0 - 0.01, {vidrio: 0x4a5d5f, marco: 0x4b5152, nx: 2});
  pano('der', 9.0, 9.9, 0.02, 2.2, s1 + 0.015, 'metal', 0x6d7474);
  for (let i = 0; i < 5; i++)
    ventana('fondo', 9.2 + i * 2.9, 10.4 + i * 2.9, 2.3, 2.95, zb + 0.01, {vidrio: 0x4a5d5f, marco: 0x6a7070, nx: 2});
}
