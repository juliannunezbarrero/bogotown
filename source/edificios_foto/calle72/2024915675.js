export const medidas = { ancho: 22.7, fondo: 16.4, alto: 20.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x9c5f48, BRD = 0x8a5140;
  const CREMA = 0xcbbb98, VID = 0x2b323b, NEGRO = 0x24262a;
  const SOF = 0xa9a6a0, ACERO = 0x59636a, GRIS = 0x8d8b86;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MASSING ----------
  caja(0.8, 18.5, 2.8, 15.1, 0, 2.9, 'ladrillo', BR);        // front bay, over the shops
  caja(0.8, 18.5, 0, 2.8, 1.0, 2.9, 'ladrillo', BR2);        // recessed ground floor
  caja(0.65, 18.5, 0, 15.1, 2.9, 13, 'ladrillo', BR);        // main body
  caja(0.1, 2.5, 0, 17.9, 2.9, 4.7, 'ladrillo', BR2);        // projecting side pier
  caja(0.65, 18.5, 0, 6.3, 13, 16.35, 'ladrillo', BR);       // low rear block
  techo(0.9, 18.3, 13.05, 16.1, 6.32, 'concreto', GRIS);
  soffit(0.8, 18.5, 0, 1.0, 2.79, SOF);

  // ground floor piers and step
  caja(0.8, 3.1, 0, 2.8, 0.01, 1.0, 'ladrillo', BR2);
  caja(17.55, 18.5, 0, 2.8, 0.01, 1.0, 'ladrillo', BR2);
  caja(6.2, 7.8, 0, 2.8, 0.6, 1.0, 'ladrillo', BR2);
  caja(12.4, 12.9, 0, 2.8, 0.6, 1.0, 'ladrillo', BR2);
  caja(3.1, 17.55, 0, 0.2, 0.02, 1.0, 'ladrillo', 0x8f5546);

  // ---------- MAIN FACADE WINDOWS ----------
  const cols = [[1.45, 3.5], [3.8, 5.85], [7.25, 9.3], [9.6, 11.65], [13.1, 15.1], [15.5, 17.5]];
  const sills = [3.7, 6.6, 9.5, 12.4];
  const H = 1.85;
  for (const s of sills) {
    for (const [a, b] of cols) {
      ventana('frente', a, b, s, s + H, 0, { vidrio: VID, marco: CREMA, grosor: 0.1, saliente: 0.07 });
      caja(a + 0.1, b - 0.1, s + 0.3, s + 0.35, -0.05, 0, 'metal', NEGRO);
      caja(a - 0.05, b + 0.05, s - 0.1, s, -0.05, 0, 'ladrillo', BRD);
      pano('frente', a - 0.05, b + 0.05, s + H, s + H + 0.2, -0.012, 'ladrillo', BRD);
    }
  }

  // ---------- LEFT SIDE ----------
  for (const s of sills) {
    ventana('izq', 1.0, 1.95, s, s + H, 0.8, { vidrio: VID, marco: CREMA, grosor: 0.09 });
  }
  sills.forEach((s, i) => {
    const c = i === 0 ? [[5.2, 6.8], [7.7, 9.3], [10.2, 11.8]] : [[5.4, 7.2], [8.6, 10.4]];
    for (const [a, b] of c) {
      ventana('izq', a, b, s, s + H, 0.65, { vidrio: VID, marco: CREMA, grosor: 0.1 });
      caja(0.61, 0.65, s + 0.3, s + 0.35, a + 0.1, b - 0.1, 'metal', NEGRO);
    }
  });
  ventana('izq', 13.7, 15.4, 3.7, 5.55, 0.65, { vidrio: VID, marco: CREMA, grosor: 0.1 });
  // side entrance
  pano('izq', 4.75, 12.6, 0, 2.7, 0.635, 'liso', 0xb9b1a3);
  ventana('izq', 5.2, 7.2, 0, 2.4, 0.62, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('izq', 8.2, 9.8, 1.0, 2.3, 0.62, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('izq', 10.6, 12.2, 1.0, 2.3, 0.62, { vidrio: VID, marco: NEGRO, nx: 2 });
  caja(0.3, 0.65, 2.7, 2.85, 4.7, 12.6, 'ladrillo', BRD);

  // ---------- RIGHT SIDE AND BACK (inferred) ----------
  for (let i = 1; i < 4; i++) {
    for (const [a, b] of [[7.2, 8.8], [9.8, 11.4]])
      ventana('der', a, b, sills[i], sills[i] + H, 18.5, { vidrio: VID, marco: CREMA, grosor: 0.1 });
    for (const [a, b] of cols)
      ventana('fondo', a, b, sills[i], sills[i] + H, 13, { vidrio: VID, marco: CREMA, grosor: 0.1 });
  }
  for (const [a, b] of cols)
    ventana('fondo', a, b, 3.7, 5.4, 16.35, { vidrio: VID, marco: CREMA, grosor: 0.1 });
  pano('fondo', 8.5, 10, 0, 2.3, 16.37, 'metal', 0x5a5550);

  // ---------- RECESSED TOP FLOOR WITH RIBBON WINDOW ----------
  caja(1.5, 17.8, 15.1, 16.5, 0.8, 12.4, 'liso', 0x3a3734);
  rejilla(1.6, 17.7, 15.2, 16.42, 12, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.8, { vidrio: 0x20262c, marco: NEGRO, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });
  rejilla(4.8, 12.3, 15.2, 16.42, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.5, { vidrio: 0x20262c, marco: NEGRO, grosor: 0.05, saliente: 0.04 });
    ventana('der', a0, a1, y0, y1, 17.8, { vidrio: 0x20262c, marco: NEGRO, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });
  rejilla(1.6, 17.7, 15.2, 16.42, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.4, { vidrio: 0x20262c, marco: NEGRO, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });

  // ---------- PROJECTING BRICK PARAPET ----------
  caja(0.4, 18.5, 16.5, 17, -0.5, 4.7, 'ladrillo', BR2);
  caja(0.2, 18.5, 16.5, 17, 4.7, 13, 'ladrillo', BR2);
  soffit(0.4, 18.5, -0.5, 4.7, 16.49, SOF);
  soffit(0.2, 18.5, 4.7, 13, 16.49, SOF);
  caja(0.4, 18.5, 17, 17.8, -0.5, -0.25, 'ladrillo', BR2);
  caja(0.4, 0.65, 17, 17.8, -0.25, 2.9, 'ladrillo', BR2);
  caja(0.2, 0.45, 17, 17.8, 4.7, 12.75, 'ladrillo', BR2);
  caja(18.25, 18.5, 17, 17.8, -0.25, 12.75, 'ladrillo', BR2);
  caja(0.2, 18.5, 17, 17.8, 12.75, 13, 'ladrillo', BR2);
  techo(0.65, 18.25, -0.25, 12.75, 17.02, 'concreto', GRIS);

  // ---------- ROOFTOP PERGOLA ----------
  const zp0 = -0.42, zp1 = 9.2, xp0 = 0.5, xp1 = 18.38, yt = 20;
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const x = xp0 + (xp1 - xp0 - 0.12) * i / n;
    caja(x, x + 0.12, 17, yt, zp0, zp0 + 0.12, 'metal', ACERO);
    caja(x, x + 0.12, 17, yt, zp1 - 0.12, zp1, 'metal', ACERO);
    caja(x, x + 0.08, yt - 0.16, yt, zp0 + 0.12, zp1 - 0.12, 'metal', ACERO);
    if (i < n) {
      const xm = x + (xp1 - xp0) / n / 2;
      caja(xm, xm + 0.05, 17.7, yt, zp0 + 0.02, zp0 + 0.07, 'metal', 0x7a858a);
    }
  }
  for (const y of [18.35, 18.95, 19.5, 19.9]) {
    caja(xp0, xp1, y, y + 0.06, zp0 + 0.02, zp0 + 0.08, 'metal', ACERO);
    caja(xp0, xp0 + 0.06, y, y + 0.06, zp0, zp1, 'metal', ACERO);
    caja(xp1 - 0.06, xp1, y, y + 0.06, zp0, zp1, 'metal', ACERO);
  }
  for (const z of [2.0, 4.4, 6.8]) {
    caja(xp0, xp0 + 0.12, 17, yt, z, z + 0.12, 'metal', ACERO);
    caja(xp1 - 0.12, xp1, 17, yt, z, z + 0.12, 'metal', ACERO);
    caja(xp0, xp1, yt - 0.12, yt, z, z + 0.08, 'metal', ACERO);
  }
  // striped translucent roofing
  const ns = 44;
  for (let i = 0; i < ns; i++) {
    const a = xp0 + (xp1 - xp0) * i / ns, b = xp0 + (xp1 - xp0) * (i + 1) / ns;
    cuad([a, yt + 0.04, zp0 - 0.05], [b, yt + 0.04, zp0 - 0.05], [b, yt + 0.04, zp1], [a, yt + 0.04, zp1],
      'liso', i % 2 ? 0xc9d1b4 : 0xa9b59a);
  }
  // glazed room below the pergola
  caja(2.2, 17, 17, 19.85, 3.2, 9.0, 'vidrio', 0x4a5a60);
  for (let i = 0; i <= 8; i++) {
    const x = 2.2 + 14.74 * i / 8;
    caja(x, x + 0.06, 17, 19.85, 3.14, 3.2, 'metal', ACERO);
  }
  // stair / machine room
  caja(6, 11, 17, 19.6, 9.3, 12.3, 'ladrillo', BR2);
  techo(6.1, 10.9, 9.4, 12.2, 19.62, 'concreto', GRIS);

  // ---------- SHOP 1: betting / payments ----------
  pano('frente', 3.1, 6.2, 0.2, 2.8, 0.98, 'liso', 0x2c2a2b);
  ventana('frente', 3.2, 4.5, 0.2, 2.35, 0.96, { vidrio: VID, marco: 0xb9bcbd, grosor: 0.06 });
  pano('frente', 4.6, 6.15, 0.2, 1.15, 0.95, 'liso', 0x24489c);
  ventana('frente', 4.6, 6.15, 1.15, 2.35, 0.96, { vidrio: VID, marco: 0xd8b52c, grosor: 0.06, nx: 2 });
  caja(3.1, 5.6, 2.5, 2.88, -0.08, 0.02, 'liso', 0xc3272f);
  aviso('frente', 3.1, 4.7, 2.5, 2.88, -0.1, 'Paga Todo', { fondo: 0xc3272f, tinta: 0xffffff });
  pano('frente', 4.7, 5.6, 2.5, 2.88, -0.1, 'liso', 0x24489c);

  // ---------- SHOP 2: Es tu sitio ----------
  pano('frente', 7.8, 12.4, 0.2, 2.8, 0.98, 'liso', 0x211f1f);
  ventana('frente', 9.7, 12.3, 0.2, 2.5, 0.96, { vidrio: VID, marco: 0x4a4744, grosor: 0.06, nx: 3 });
  caja(7.9, 8.7, 0.2, 1.3, 0.45, 0.98, 'metal', 0xc4c6c6);
  caja(8.75, 9.5, 0.2, 1.2, 0.45, 0.98, 'metal', 0xd9d9d6);
  pano('frente', 8.0, 8.6, 0.75, 1.2, 0.44, 'vidrio', NEGRO);
  pano('frente', 8.85, 9.4, 0.4, 0.95, 0.44, 'vidrio', NEGRO);
  caja(7.9, 9.5, 1.3, 1.75, 0.6, 0.98, 'vidrio', 0x8b8674);
  caja(7.75, 11.35, 2.75, 3.6, -0.12, 0, 'liso', 0x1d1d1f);
  aviso('frente', 8.2, 10.9, 2.8, 3.55, -0.14, 'Es tu sitio', { fondo: 0xeeeeea, tinta: 0x1d1d1f });
  for (const [a, b] of [[7.78, 8.2], [11.32, 10.9]]) {
    cuad([a, 2.8, -0.14], [b, 2.8, -0.14], [b, 3.55, -0.14], [b, 3.55, -0.14], 'liso', 0xeeeeea);
  }

  // ---------- SHOP 3: blue-fronted drugstore ----------
  pano('frente', 12.9, 17.55, 0.2, 2.8, 0.98, 'liso', 0x23272c);
  caja(12.9, 17.55, 2.35, 2.8, 0.02, 1.0, 'liso', 0x2374a5);
  soffit(12.9, 17.55, 0.02, 1.0, 2.34, 0x1c5c84);
  ventana('frente', 13.5, 14.9, 0.2, 2.3, 0.96, { vidrio: VID, marco: 0x9b2f35, grosor: 0.07, nx: 2 });
  ventana('frente', 14.9, 16.6, 0.2, 2.3, 0.96, { vidrio: VID, marco: 0xb9bcbd, grosor: 0.06, nx: 2 });
  caja(12.95, 13.4, 0.2, 2.1, 0.75, 0.98, 'liso', 0x1f4f93);
  caja(13.55, 14.25, 0.2, 1.15, 0.45, 0.95, 'liso', 0x1d62b5);
  caja(15.85, 16.6, 0.2, 1.05, 0.5, 0.95, 'liso', 0x2f6b4c);
  caja(16.7, 17.5, 0.2, 2.15, 0.6, 0.98, 'liso', 0xbfe0ea);
  aviso('frente', 16.75, 17.45, 0.5, 1.4, 0.58, '20%', { fondo: 0xe4f1f3, tinta: 0xd2322f });

  // ---------- ANNEX: Colombia Farma ----------
  caja(18.5, 22.48, 0, 3.9, 1.75, 16.35, 'ladrillo', BR2);
  caja(18.5, 18.75, 0, 3.9, 1.42, 1.75, 'ladrillo', BR2);
  caja(22.2, 22.48, 0, 3.9, 1.42, 1.75, 'ladrillo', BR2);
  caja(18.75, 22.2, 2.4, 3.9, 1.42, 1.75, 'ladrillo', BR2);
  soffit(18.75, 22.2, 1.42, 1.75, 2.39, SOF);
  pano('frente', 18.75, 22.2, 0, 2.4, 1.73, 'liso', 0x3a3a39);
  ventana('frente', 18.8, 20.0, 0.0, 2.35, 1.71, { vidrio: 0x7d8582, marco: 0xc9cbc9, grosor: 0.05, ny: 4 });
  ventana('frente', 20.0, 21.3, 0.0, 2.35, 1.71, { vidrio: VID, marco: 0xc9cbc9, grosor: 0.05, nx: 2 });
  caja(21.4, 22.15, 0, 2.0, 1.48, 1.73, 'liso', 0xb8232a);
  pano('frente', 21.48, 22.07, 0.4, 1.6, 1.46, 'vidrio', 0x4a2426);
  caja(18.7, 22.25, 2.5, 3.4, 1.34, 1.42, 'liso', 0xe9e6e0);
  aviso('frente', 19.25, 22.2, 2.82, 3.3, 1.32, 'COLOMBIA FARMA', { fondo: 0xe9e6e0, tinta: 0x243a7a });
  aviso('frente', 19.25, 22.2, 2.55, 2.82, 1.32, 'OFRECEMOS MÁS POR SU SALUD', { fondo: 0xe9e6e0, tinta: 0xb5302f });
  cuad([18.8, 2.95, 1.32], [19.0, 2.65, 1.32], [19.2, 2.95, 1.32], [19.0, 3.3, 1.32], 'liso', 0xd9a520);
  cuad([18.9, 2.85, 1.31], [19.0, 2.65, 1.31], [19.2, 2.95, 1.31], [19.08, 3.0, 1.31], 'liso', 0xc3272f);
  // planted terrace behind glass
  techo(18.5, 22.45, 1.8, 16.3, 3.92, 'concreto', GRIS);
  baranda('frente', 18.55, 22.45, 3.9, 1.5, { alto: 1.5, color: 0x9aa3a3, vidrio: 0xb4c4c2 });
  baranda('der', 1.5, 16.2, 3.9, 22.42, { alto: 1.1, color: ACERO, cada: 0.3 });
  baranda('fondo', 18.55, 22.4, 3.9, 16.25, { alto: 1.1, color: ACERO, cada: 0.3 });
  caja(18.7, 22.3, 3.9, 4.25, 1.75, 2.3, 'concreto', 0x7d6a58);
  for (let i = 0; i < 9; i++) {
    const x = 18.75 + i * 0.39;
    caja(x, x + 0.34, 4.25, 4.65 + 0.14 * ((i * 5) % 4), 1.8, 2.25, 'liso', i % 2 ? 0x5d7a3c : 0x486632);
  }
  ventana('der', 3.4, 5.4, 3.95, 6.1, 18.5, { vidrio: VID, marco: CREMA, nx: 2 });
}
