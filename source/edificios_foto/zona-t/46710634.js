export const medidas = { ancho: 12, fondo: 18.6, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaeb, W2 = 0xd9dbde, NEG = 0x24262a, OSC = 0x15161a, AMA = 0xf2ae1c, ROJO = 0xc4202b;
  const BEI = 0xb9ae90, VID = 0x39454d;
  const XP = 7.4, YI = 5.7, YP = 7.0, YD = 5.6, G = 0.35, ZB = 14;
  const top = x => x <= XP ? YI + (YP - YI) * x / XP : YP + (YD - YP) * (x - XP) / (12 - XP);
  const und = x => top(x) - G;

  // ---------- Main volumes ----------
  caja(0, 12, 0, 2.75, 2, ZB, 'liso', W);
  caja(0, 5.3, 2.7, 5.2, 0.6, ZB, 'concreto', W);
  caja(5.3, XP, 2.7, 5.2, 1.3, ZB, 'liso', W2);
  caja(XP, 12, 2.7, 5.2, 0.6, ZB, 'liso', W);
  // Rear single-storey volume
  caja(0, 12, 0, 3.1, ZB, 18.5, 'liso', W2);
  techo(0.15, 11.85, ZB, 18.35, 3.12, 'concreto', 0x8f8f8c);
  caja(0, 12, 3.1, 3.4, 18.35, 18.5, 'liso', W);
  caja(0, 0.15, 3.1, 3.4, ZB, 18.35, 'liso', W);
  caja(11.85, 12, 3.1, 3.4, ZB, 18.35, 'liso', W);

  // Gable walls up to the underside of the roof
  const gab = (a, b, z, m, c) => cuad([a, 5.2, z], [b, 5.2, z], [b, und(b), z], [a, und(a), z], m, c);
  gab(0, 5.3, 0.6, 'concreto', W);
  gab(5.3, XP, 1.3, 'liso', W2);
  gab(XP, 12, 0.6, 'liso', W);
  gab(0, XP, ZB, 'liso', W2);
  gab(XP, 12, ZB, 'liso', W2);
  for (const x of [5.3, XP])
    cuad([x, 5.2, 0.6], [x, 5.2, 1.3], [x, und(x), 1.3], [x, und(x), 0.6], 'liso', W2);
  for (const x of [0, 12])
    cuad([x, 5.2, 0.6], [x, 5.2, ZB], [x, und(x), ZB], [x, und(x), 0.6], 'liso', W);

  // ---------- Asymmetric gable roof with deep white fascia ----------
  const Z0 = -0.15, Z1 = 14.2;
  for (const [a, b] of [[0, XP], [XP, 12]]) {
    cuad([a, top(a), Z0], [b, top(b), Z0], [b, top(b), Z1], [a, top(a), Z1], 'liso', 0xd6d7d8);
    cuad([a, und(a), Z0], [b, und(b), Z0], [b, und(b), Z1], [a, und(a), Z1], 'liso', 0xcfd1d4);
    for (const z of [Z0, Z1])
      cuad([a, und(a), z], [b, und(b), z], [b, top(b), z], [a, top(a), z], 'liso', 0xf4f4f4);
  }
  for (const x of [0, 12])
    cuad([x, und(x), Z0], [x, und(x), Z1], [x, top(x), Z1], [x, top(x), Z0], 'liso', 0xf0f0f0);
  // Ridge cap
  caja(XP - 0.1, XP + 0.1, YP - 0.12, YP, Z0, Z1, 'liso', 0xe4e4e4);

  // ---------- Upper floor, left: window covered by the rental banner ----------
  ventana('frente', 0.1, 2.7, 3.75, 5.0, 0.6, {vidrio: VID, marco: 0xd8d8d8, nx: 4, ny: 1});
  pano('frente', 0.18, 0.42, 3.82, 4.93, 0.52, 'liso', 0x7c1f25);
  pano('frente', 2.38, 2.62, 3.82, 4.93, 0.52, 'liso', 0x7c1f25);
  caja(0.44, 2.36, 3.9, 4.97, 0.5, 0.6, 'liso', 0xf3f3f1);
  aviso('frente', 0.46, 2.34, 4.71, 4.95, 0.485, 'ARRIENDO LOCAL', {fondo: 0xf3f3f1, tinta: ROJO});
  aviso('frente', 0.46, 2.34, 4.47, 4.71, 0.485, 'COMERCIAL 220 M²', {fondo: 0xf3f3f1, tinta: ROJO});
  aviso('frente', 0.46, 2.34, 4.19, 4.47, 0.485, '310 297 73 70', {fondo: 0xf3f3f1, tinta: 0x17171a});
  aviso('frente', 0.46, 2.34, 3.91, 4.19, 0.485, '311 286 28 68', {fondo: 0xf3f3f1, tinta: 0x17171a});

  // ---------- Upper floor, right: five-part barred window ----------
  caja(7.95, 11.5, 3.72, 3.84, 0.48, 0.6, 'liso', W);
  const vs = [[8.0, 8.4], [8.48, 9.45], [9.53, 9.93], [10.01, 10.98], [11.06, 11.45]];
  for (const [a, b] of vs) {
    ventana('frente', a, b, 3.84, 5.12, 0.6, {vidrio: VID, marco: 0xf1f1f1, grosor: 0.06});
    const n = Math.round((b - a) / 0.16);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, 3.88, 5.08, 0.55, 0.6, 'metal', 0xc9cbc6);
    }
    for (const y of [4.16, 4.48, 4.8])
      caja(a + 0.04, b - 0.04, y - 0.01, y + 0.01, 0.55, 0.6, 'metal', 0xc9cbc6);
  }

  // ---------- Frisby sign ----------
  caja(0, 5.8, 2.65, 3.7, -0.25, 0.6, 'liso', AMA);
  aviso('frente', 2.25, 4.35, 2.76, 3.6, -0.275, 'Frisby', {fondo: AMA, tinta: 0xd3202c});
  const q = (x0, y0, x1, y1, x2, y2, x3, y3, z, c) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', c);
  // Chicken mascot
  q(1.3, 2.68, 2.0, 2.68, 1.88, 2.92, 1.42, 2.92, -0.262, 0xf7f4ea);
  q(1.42, 2.86, 1.88, 2.86, 1.96, 3.3, 1.36, 3.3, -0.27, 0xe8641c);
  q(1.34, 3.26, 1.96, 3.3, 1.94, 3.42, 1.34, 3.38, -0.278, ROJO);
  q(1.36, 3.38, 1.92, 3.42, 2.02, 3.62, 1.26, 3.58, -0.278, 0xfafafa);
  q(1.48, 3.08, 1.62, 3.08, 1.62, 3.25, 1.48, 3.25, -0.282, 0xffffff);
  q(1.7, 3.08, 1.84, 3.08, 1.84, 3.25, 1.7, 3.25, -0.282, 0xffffff);
  q(1.55, 3.1, 1.61, 3.1, 1.61, 3.19, 1.55, 3.19, -0.288, 0x111111);
  q(1.71, 3.1, 1.77, 3.1, 1.77, 3.19, 1.71, 3.19, -0.288, 0x111111);
  q(1.52, 2.96, 1.82, 2.96, 1.76, 3.07, 1.58, 3.07, -0.288, 0xffd23a);
  q(2.0, 2.7, 2.2, 2.7, 2.24, 2.94, 2.04, 2.94, -0.27, 0xfafafa);

  // Brown menu strip with product pictures
  caja(0, 3.55, 2.28, 2.65, 0.3, 0.6, 'liso', 0x5a1f1a);
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 0.62;
    q(x, 2.36, x + 0.42, 2.36, x + 0.34, 2.54, x + 0.08, 2.54, 0.285, i % 2 ? 0xd98a35 : 0xc7602a);
  }
  aviso('frente', 2.8, 3.5, 2.32, 2.61, 0.285, 'Frisby', {fondo: AMA, tinta: ROJO});

  // ---------- Frisby shopfront ----------
  caja(0, 0.18, 0, 2.7, 0.6, 2, 'liso', W2);
  caja(3.4, 3.55, 0, 2.7, 0.6, 2, 'liso', W);
  pano('frente', 0.18, 3.4, 0, 2.7, 1.98, 'liso', OSC);
  caja(0.18, 0.9, 0, 2.28, 0.7, 0.8, 'liso', 0xa32025);
  aviso('frente', 0.23, 0.85, 1.75, 2.15, 0.685, 'Frisby', {fondo: AMA, tinta: ROJO});
  pano('frente', 0.25, 0.83, 0.95, 1.65, 0.685, 'liso', 0xe58a22);
  pano('frente', 0.25, 0.83, 0.2, 0.85, 0.685, 'liso', 0xd8b13a);
  caja(0.18, 3.4, 2.2, 2.7, 0.6, 1.98, 'liso', 0x3a2622);
  ventana('frente', 0.95, 2.45, 0.05, 2.2, 1.9, {vidrio: 0x20272c, marco: 0x8e9296, nx: 2});
  ventana('frente', 2.5, 3.4, 0.05, 2.28, 0.85, {vidrio: 0x4a585f, marco: 0xc5c8ca});
  aviso('frente', 2.62, 3.28, 1.35, 1.65, 0.77, 'abierto', {fondo: 0x33424a, tinta: 0xffffff});
  pano('frente', 2.6, 3.3, 0.95, 1.2, 0.77, 'liso', 0xd5dadc);

  // ---------- White middle section ----------
  caja(3.55, 5.55, 0, 2.7, 0.6, 2, 'liso', W);
  pano('frente', 3.65, 3.98, 0.05, 2.4, 0.585, 'liso', 0x9a9c9d);
  for (let i = 0; i < 5; i++)
    caja(3.66 + i * 0.072, 3.685 + i * 0.072, 0.05, 2.4, 0.55, 0.6, 'metal', 0xf0f0f0);
  ventana('frente', 4.3, 4.95, 1.25, 2.3, 0.6, {vidrio: 0x23292e, marco: 0xe2e2e2});
  pano('frente', 4.37, 4.88, 1.8, 2.23, 0.55, 'liso', 0xbfc3c5);
  // Recessed entrance to the upper floor
  pano('frente', 5.55, 6.45, 0, 2.7, 1.97, 'liso', 0x24211f);
  caja(5.65, 6.35, 0, 2.2, 1.88, 2, 'metal', 0x4b4039);
  caja(6.45, 8.0, 0, 2.7, 0.6, 2, 'liso', W);
  ventana('frente', 7.35, 7.7, 1.55, 2.35, 0.6, {vidrio: VID, marco: 0xcfcfcf, ny: 2});
  pano('frente', 6.62, 6.8, 2.05, 2.3, 0.58, 'liso', AMA);
  // White slab band
  caja(5.8, 7.9, 2.7, 3.45, -0.1, 1.3, 'liso', W);
  caja(5.8, 7.9, 3.45, 3.55, -0.18, 1.3, 'liso', 0xf5f5f5);

  // ---------- Right-hand restaurant ----------
  caja(7.9, 12, 2.72, 3.5, -0.3, 0.6, 'liso', NEG);
  caja(7.9, 12, 3.5, 3.58, -0.36, 0.6, 'metal', 0x37393d);
  caja(8.0, 8.15, 0, 2.72, 0.6, 2, 'liso', NEG);
  caja(11.2, 12, 0, 2.72, 0.6, 2, 'liso', NEG);
  pano('frente', 8.15, 11.2, 0, 2.72, 1.98, 'liso', OSC);
  caja(8.15, 11.2, 2.2, 2.72, 0.5, 0.75, 'liso', 0xd5d6d3);
  aviso('frente', 8.75, 11.15, 2.27, 2.63, 0.485, 'PINTE LO QUE SE LE DE LA GANA', {fondo: 0xd5d6d3, tinta: 0x2a2020});
  aviso('frente', 8.17, 8.72, 2.27, 2.63, 0.485, 'TBU', {fondo: 0x26282b, tinta: 0xffffff});
  ventana('frente', 8.15, 11.2, 0.05, 2.2, 1.7, {vidrio: 0x2a3135, marco: 0x3a3a3c, nx: 4});
  caja(8.15, 9.3, 0, 0.95, 1.2, 1.7, 'liso', 0x6d5138);
  // Green lettering on the black pier
  for (let i = 0; i < 7; i++) {
    const y = 0.45 + i * 0.29, d = (i % 2) * 0.08;
    q(11.42 + d, y, 11.49 + d, y, 11.55 + d, y + 0.21, 11.48 + d, y + 0.21, 0.585, 0x4fae45);
    q(11.45, y + 0.09, 11.74, y + 0.12, 11.74, y + 0.17, 11.45, y + 0.14, 0.58, 0x4fae45);
  }
  // Round sign with red lips
  caja(8.3, 8.5, 3.3, 3.75, -0.36, -0.28, 'metal', 0x55585c);
  const cx = 8.4, cy = 3.82, disco = (r, z, c) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = Math.PI * 2 * i / 12;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[11 - i], 'liso', c);
  };
  disco(0.37, -0.37, 0x9b9da0);
  disco(0.34, -0.385, 0xf5f5f5);
  q(8.16, 3.88, 8.4, 3.8, 8.4, 3.94, 8.28, 3.96, -0.4, ROJO);
  q(8.4, 3.8, 8.64, 3.88, 8.52, 3.96, 8.4, 3.94, -0.4, ROJO);
  q(8.16, 3.86, 8.28, 3.69, 8.4, 3.65, 8.4, 3.78, -0.4, ROJO);
  q(8.4, 3.65, 8.52, 3.69, 8.64, 3.86, 8.4, 3.78, -0.4, ROJO);
  // Canopy lamp
  caja(10.0, 10.2, 2.62, 2.74, -0.1, 0.1, 'liso', 0xffffff);

  // ---------- Beige front fence ----------
  const fz = -1.2, fh = 1.75;
  baranda('frente', 5.4, 8.6, 0, fz, {alto: fh, color: BEI, cada: 0.14});
  baranda('frente', 8.6, 11.9, 0, fz, {alto: fh, color: BEI, cada: 0.14});
  baranda('izq', fz, 0.6, 0, 5.4, {alto: fh, color: BEI, cada: 0.16});
  baranda('der', fz, 0.6, 0, 11.9, {alto: fh, color: BEI, cada: 0.16});
  for (const x of [5.4, 7.0, 8.6, 10.25, 11.9])
    caja(x - 0.04, x + 0.04, 0, fh + 0.04, fz - 0.04, fz + 0.04, 'metal', BEI);
  caja(5.4, 11.9, 0.12, 0.18, fz - 0.025, fz + 0.025, 'metal', BEI);
  for (const x of [5.4, 11.9])
    caja(x - 0.03, x + 0.03, 0.12, 0.18, fz, 0.65, 'metal', BEI);

  // ---------- Back (inferred); sides are blank party walls ----------
  rejilla(0.8, 11.2, 3.75, 4.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xe4e4e4, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.0, 2.3, 18.5, {vidrio: VID, marco: 0xe4e4e4, nx: 2});
  ventana('fondo', 8.6, 10.6, 1.0, 2.3, 18.5, {vidrio: VID, marco: 0xe4e4e4, nx: 2});
  pano('fondo', 5.4, 6.4, 0, 2.15, 18.52, 'metal', 0x6a6d70);
}
