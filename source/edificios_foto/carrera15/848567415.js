export const medidas = { ancho: 14.4, fondo: 28.0, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0x9c5f4c, TERRA2 = 0x8d5444, NEGRO = 0x1d1d20, MARCO = 0x26262a;
  const GRIS = 0x8b8780, BLANCO = 0xd9dcde, ROJO = 0xd8232c, VID = 0x2c343c, VIDOSC = 0x15181c;
  const W = 14.4, G = 0.7, XL = 0.7, XR = 13.85;
  const ZF = 14, HB = 12.0, HT = 12.7, HR = 10.0;

  // ---------- Massing ----------
  caja(0, W, 4.1, HB, G, ZF, 'concreto', TERRA);
  caja(0, 6.3, 0, 4.1, G, 3, 'concreto', TERRA);
  caja(8.9, W, 0, 4.1, G, 3, 'concreto', TERRA);
  caja(0, W, 0, 4.1, 3, ZF, 'concreto', TERRA);
  caja(0, W, 0, HR, ZF, 28, 'concreto', TERRA2);

  // Side piers and deep top fascia framing the recessed glazing
  caja(0, XL, 0, 11.65, 0, G, 'concreto', TERRA);
  caja(XR, W, 0, 11.65, 0, G, 'concreto', TERRA);
  caja(0, W, 11.65, HT, 0, G, 'concreto', TERRA);

  // Parapets of the front volume
  caja(0, 0.2, HB, HT, G, ZF, 'concreto', TERRA);
  caja(W - 0.2, W, HB, HT, G, ZF, 'concreto', TERRA);
  caja(0.2, W - 0.2, HB, HT, ZF - 0.2, ZF, 'concreto', TERRA);
  techo(0.2, W - 0.2, G, ZF - 0.2, HB + 0.02, 'concreto', GRIS);

  // Parapets of the lower rear volume
  caja(0, 0.2, HR, HR + 0.6, ZF, 28, 'concreto', TERRA2);
  caja(W - 0.2, W, HR, HR + 0.6, ZF, 28, 'concreto', TERRA2);
  caja(0.2, W - 0.2, HR, HR + 0.6, 27.8, 28, 'concreto', TERRA2);
  techo(0.2, W - 0.2, ZF, 27.8, HR + 0.02, 'concreto', GRIS);
  // intermediate step on the left side
  caja(0.2, 4.2, HR, 11.2, ZF, 18.5, 'concreto', TERRA);

  // Roof structures
  caja(0.2, 3.4, HB, 13.3, 9.2, 13.4, 'concreto', TERRA);
  caja(6.2, 10.6, HB, 13.7, 9.5, 13.2, 'ladrillo', 0x9a6248);
  caja(7.4, 8.8, 13.7, 14.1, 10.2, 12.2, 'ladrillo', 0x9a6248);
  ventana('frente', 7.0, 8.0, 12.5, 13.3, 9.5, {vidrio: VID, marco: MARCO});

  // Black water tanks
  function tanque(cx, cz, r, y0, y1){
    const n = 8, a = [], b = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * Math.PI * 2 / n;
      a.push([cx + r * Math.cos(t), y0, cz + r * Math.sin(t)]);
      b.push([cx + r * 0.92 * Math.cos(t), y1, cz + r * 0.92 * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      cuad(a[i], a[j], b[j], b[i], 'liso', 0x222326);
    }
    cuad(b[0], b[1], b[2], b[3], 'liso', 0x2b2c30);
    cuad(b[0], b[3], b[4], b[7], 'liso', 0x2b2c30);
    cuad(b[4], b[5], b[6], b[7], 'liso', 0x2b2c30);
  }
  tanque(1.8, 11.3, 0.75, 13.3, 14.25);
  tanque(2.1, 3.0, 0.65, HB, 13.05);

  // ---------- Upper curtain wall ----------
  pano('frente', XL, XR, 5.1, 11.65, G - 0.01, 'liso', NEGRO);
  const cols = [XL, 1.25, 1.85, 4.2, 5.6, 6.15, 7.2, 8.25, 9.55, 10.1, 12.2, 13.0, XR];
  const filas = [
    [5.1, 6.9, 0], [6.9, 7.8, 1], [7.8, 9.35, 0], [9.35, 10.3, 1], [10.3, 11.65, 0]
  ];
  for (let f = 0; f < filas.length; f++) {
    for (let c = 0; c < cols.length - 1; c++) {
      if (f === 0 && c >= 7) continue;
      const tono = filas[f][2] ? VIDOSC : ((c + f) % 3 === 0 ? 0x39424a : VID);
      ventana('frente', cols[c], cols[c + 1], filas[f][0], filas[f][1], G - 0.02,
        {vidrio: tono, marco: MARCO, grosor: 0.045, saliente: 0.05});
    }
  }
  // Pale curtains behind some top-floor panes
  const cort = [[8.3, 9.5], [9.6, 10.05], [12.25, 12.95]];
  for (const q of cort)
    pano('frente', q[0] + 0.05, q[1] - 0.05, 10.4, 11.55, G - 0.035, 'vidrio', 0x77756f);
  // Heavier floor lines and central mullion
  for (const y of [6.9, 7.8, 9.35, 10.3])
    caja(XL, XR, y - 0.05, y + 0.05, G - 0.12, G, 'metal', MARCO);
  caja(7.14, 7.26, 5.1, 11.65, G - 0.14, G, 'metal', MARCO);

  // First upper floor, right half: windows covered with advertising
  const post = [[8.25, 9.55], [9.55, 12.2], [12.2, 13.0], [13.0, XR]];
  for (const q of post)
    ventana('frente', q[0], q[1], 5.1, 6.9, G - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05});
  const zp = G - 0.06;
  pano('frente', 8.36, 9.45, 5.3, 6.78, zp, 'liso', 0x8fb4dc);
  pano('frente', 8.5, 9.1, 5.45, 6.2, zp - 0.015, 'liso', 0xe6d3bd);
  aviso('frente', 8.45, 9.35, 6.3, 6.65, zp - 0.015, 'SONRISAS', {fondo: 0xe9f0f8, tinta: 0x2456a5});
  pano('frente', 9.66, 12.1, 5.3, 6.78, zp, 'liso', 0xdfe8f2);
  aviso('frente', 9.75, 11.1, 6.1, 6.6, zp - 0.015, '-30%', {fondo: 0x2f6fc0, tinta: 0xffffff});
  pano('frente', 9.75, 11.1, 5.45, 5.95, zp - 0.015, 'liso', 0x9fc0e6);
  pano('frente', 11.25, 12.0, 5.4, 6.65, zp - 0.015, 'liso', 0xd9b9a0);
  pano('frente', 12.3, 12.9, 5.3, 6.78, zp, 'liso', 0x2459ad);
  pano('frente', 12.4, 12.8, 5.9, 6.4, zp - 0.015, 'liso', 0xe8eef5);
  pano('frente', 13.1, 13.76, 5.3, 6.78, zp, 'liso', 0x2459ad);
  pano('frente', 13.2, 13.66, 5.5, 6.0, zp - 0.015, 'liso', 0xe8eef5);

  // ---------- Sign band ----------
  caja(XL, 6.3, 4.1, 5.1, 0, G, 'liso', BLANCO);
  aviso('frente', 1.9, 5.1, 4.15, 5.05, -0.02, 'Mint', {fondo: BLANCO, tinta: 0x111111});
  caja(6.3, 8.9, 4.1, 5.0, 0.08, G, 'liso', 0xd5d0c2);
  aviso('frente', 6.95, 8.55, 4.55, 4.92, 0.06, 'SE VENDE', {fondo: 0xf0dc35, tinta: 0xc22a22});
  aviso('frente', 6.95, 8.55, 4.18, 4.55, 0.06, '312 207 63 76', {fondo: 0xf0dc35, tinta: 0x222222});
  caja(8.9, XR, 4.0, 5.1, -0.08, G, 'liso', ROJO);
  aviso('frente', 10.1, 12.7, 4.05, 4.95, -0.1, 'MUY', {fondo: ROJO, tinta: 0xffffff});
  // Wheat-leaf logo above the U
  cuad([11.4, 4.98, -0.12], [11.52, 4.86, -0.12], [11.4, 4.76, -0.12], [11.28, 4.86, -0.12], 'liso', 0xffffff);
  cuad([11.12, 5.02, -0.12], [11.28, 4.98, -0.12], [11.32, 4.84, -0.12], [11.16, 4.88, -0.12], 'liso', 0xffffff);
  cuad([11.68, 5.02, -0.12], [11.52, 4.98, -0.12], [11.48, 4.84, -0.12], [11.64, 4.88, -0.12], 'liso', 0xffffff);
  aviso('frente', 10.4, 11.8, 5.12, 5.34, 0.58, 'RICA', {fondo: 0x18181c, tinta: 0xe8404a});

  // ---------- Left shop: Mint above, bakery in the semi-basement ----------
  const S = 0.35;
  caja(XL, 6.3, 0, 4.1, S, G, 'liso', 0x2a2725);
  const mx = [0.8, 2.6, 4.4, 6.15];
  for (let i = 0; i < 3; i++)
    ventana('frente', mx[i], mx[i + 1], 2.05, 4.05, S, {vidrio: 0x7d8583, marco: 0x4a4c4e, grosor: 0.05});
  aviso('frente', 2.7, 4.3, 3.6, 3.95, S - 0.08, 'SHEIN', {fondo: 0x8d9492, tinta: 0x151515});
  // Display figures printed on the shop glass
  for (const x of [1.7, 2.3, 3.2, 3.9]) {
    pano('frente', x - 0.15, x + 0.15, 2.45, 3.25, S - 0.03, 'liso', 0xb59a72);
    pano('frente', x - 0.07, x + 0.07, 3.25, 3.45, S - 0.03, 'liso', 0xd8c7ab);
  }
  caja(XL, 6.3, 1.25, 2.0, S - 0.15, S, 'liso', 0x4b2c22);
  aviso('frente', 0.8, 2.75, 1.64, 1.96, S - 0.17, 'PANADERIA', {fondo: 0x4b2c22, tinta: 0xf2ece4});
  aviso('frente', 0.8, 2.75, 1.3, 1.62, S - 0.17, 'RESTAURANTE', {fondo: 0x4b2c22, tinta: 0xf2ece4});
  aviso('frente', 2.85, 4.3, 1.3, 1.96, S - 0.17, 'Chef Lilo', {fondo: 0x35201a, tinta: 0xe7c9a0});
  aviso('frente', 4.4, 6.2, 1.64, 1.96, S - 0.17, 'PLATOS A LA CARTA', {fondo: 0x4b2c22, tinta: 0xf2ece4});
  aviso('frente', 4.4, 6.2, 1.3, 1.62, S - 0.17, 'LA Z DEL CHEFF', {fondo: 0x4b2c22, tinta: 0xf2ece4});
  ventana('frente', 0.8, 2.7, 0.1, 1.2, S, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  ventana('frente', 2.75, 4.2, 0.02, 1.2, S, {vidrio: 0x0f1012, marco: MARCO, nx: 2});
  ventana('frente', 4.25, 6.15, 0.1, 1.2, S, {vidrio: VIDOSC, marco: MARCO, nx: 2});

  // ---------- Central recessed entrance with stairs ----------
  const n = 8, hE = 1.36;
  for (let i = 0; i < n; i++)
    caja(6.3, 8.9, 0, hE * (i + 1) / n, 0.2 + i * 0.28, i === n - 1 ? 3 : 0.2 + (i + 1) * 0.28, 'concreto', 0x7a5a50);
  pano('izq', G, 3, 0, 4.1, 8.89, 'liso', 0x55302a);
  pano('der', G, 3, 0, 4.1, 6.31, 'liso', 0x55302a);
  pano('frente', 6.3, 8.9, hE, 4.1, 2.98, 'liso', 0x241d1c);
  ventana('frente', 6.7, 8.5, hE, 3.8, 2.97, {vidrio: VIDOSC, marco: 0x3a3a3d, nx: 2, ny: 2});
  // Handrails alongside the steps
  for (const x of [6.4, 8.72]) {
    caja(x, x + 0.05, 0.1, 1.1, 0.24, 0.29, 'metal', 0x6d6f72);
    caja(x, x + 0.05, hE - 0.1, hE + 0.95, 2.2, 2.25, 'metal', 0x6d6f72);
    inclinado(x, x + 0.05, 1.1, 0.24, hE + 0.95, 2.25, 'metal', 0x8a8c8f);
  }

  // ---------- Right shop: MUY ----------
  caja(8.9, XR, 0, 4.0, S, G, 'liso', 0x2b2424);
  caja(8.9, 9.25, 0, 4.0, 0.02, S, 'liso', 0xb5222a);
  const rx = [9.3, 10.4, 11.5, 12.65, 13.8];
  for (let i = 0; i < 4; i++) {
    ventana('frente', rx[i], rx[i + 1], 2.0, 3.95, S, {vidrio: 0x3a3230, marco: 0x2c2c2f, grosor: 0.05});
    ventana('frente', rx[i], rx[i + 1], 0.08, 1.6, S, {vidrio: 0x222a2b, marco: 0x2c2c2f, grosor: 0.05, nx: 2});
  }
  caja(9.25, XR, 1.62, 1.98, S - 0.1, S, 'liso', 0x3a3638);
  aviso('frente', 9.3, 11.0, 1.65, 1.95, S - 0.12, 'PELUQUERIA', {fondo: 0xa9cfe4, tinta: 0x24506e});
  // Food posters on the shop glass
  pano('frente', 11.56, 12.6, 2.1, 3.85, S - 0.07, 'liso', 0xb9c46a);
  pano('frente', 11.75, 12.4, 2.3, 2.9, S - 0.085, 'liso', 0xe9dfb4);
  pano('frente', 11.75, 12.4, 3.1, 3.65, S - 0.085, 'liso', 0xd9a441);
  pano('frente', 12.72, 13.74, 2.1, 3.85, S - 0.07, 'liso', 0xc98a35);
  aviso('frente', 12.8, 13.65, 2.3, 2.75, S - 0.085, '16.900', {fondo: 0xd8232c, tinta: 0xffe95a});
  pano('frente', 12.85, 13.6, 2.95, 3.7, S - 0.085, 'liso', 0xe8c96a);
  aviso('frente', 9.4, 10.3, 2.75, 3.1, S - 0.07, 'muy', {fondo: 0x3a2020, tinta: 0xf0d9b0});
  // Small stickers in the lower shopfront
  const colores = [0x6fae4a, 0xe0c23c, 0xc64a7a, 0x5a8fc4];
  for (let i = 0; i < 8; i++) {
    const x = 9.5 + i * 0.54;
    pano('frente', x, x + 0.25, 0.8 + (i % 2) * 0.25, 1.1 + (i % 2) * 0.25, S - 0.07, 'liso', colores[i % 4]);
  }

  // ---------- Sides: mostly blank party walls ----------
  ventana('izq', 20.5, 21.7, 8.6, 9.4, 0, {vidrio: VIDOSC, marco: MARCO, saliente: 0});

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.2 + f * 3.0;
    rejilla(0.9, 13.5, y, y + 1.6, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
    }, {margenX: 0.25, margenY: 0});
  }
  // Rear windows of the taller front volume, above the lower roof
  for (let i = 0; i < 3; i++)
    ventana('fondo', 5.2 + i * 2.9, 7.4 + i * 2.9, 10.65, 11.6, ZF, {vidrio: VID, marco: MARCO, nx: 2});
}
