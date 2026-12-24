export const medidas = { ancho: 11.9, fondo: 23.6, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.75, H = 10.6, ZF = 0.15, ZB = 23.5;
  const ALU = 0xb9bec1, BLANCO = 0xd3d5d4, NEGRO = 0x1d1f22, MURO = 0xa8a59d;
  const AZUL = 0x1b2a6b, TEAL = 0x4f8583, GRIS = 0x8d9194;

  // ---------- Main volumes ----------
  caja(0, W, 5.45, H, ZF, 7.9, 'liso', GRIS);            // upper front block
  caja(0, 9.35, 2.55, 5.45, ZF, 7.9, 'liso', GRIS);      // second floor
  caja(0, 9.35, 0, 2.55, 0.5, 7.9, 'liso', 0x5b6668);    // recessed shop
  caja(9.35, W, 0, 5.45, 1.3, 7.9, 'liso', NEGRO);       // recessed entrance
  caja(0, 7.6, 0, H, 7.9, 12.6, 'concreto', MURO);       // link beside the patio
  caja(0, W, 0, H, 12.6, ZB, 'concreto', MURO);          // back block

  // Soffits of the recesses
  cuad([0, 2.55, ZF], [9.35, 2.55, ZF], [9.35, 2.55, 0.5], [0, 2.55, 0.5], 'liso', 0x6a6d70);
  cuad([9.35, 5.45, ZF], [W, 5.45, ZF], [W, 5.45, 1.3], [9.35, 5.45, 1.3], 'liso', 0x3a3c3f);

  // ---------- Curtain wall, floors 3 and 4 ----------
  const ejes = [0.15, 0.6, 3.3, 6.0, 8.6, 11.2, 11.63];
  const c4a = [0x8d9ba8, 0x97a3ad, 0x4d6488, 0x415a80, 0x8fa0b0, 0x5d7291];
  const c4b = [0x8a98a4, 0xa1abb3, 0x6b7f98, 0x8795a4, 0x5c7190, 0x8d9ba8];
  const c3a = [0x8f9ba4, 0xa3abb0, 0x99a3aa, 0xa6adb1, 0x7f8c98, 0x98a3ab];
  const c3b = [0x86929c, 0x98a2a9, 0xa3abb0, 0x939da5, 0x72808d, 0x8d99a2];
  const fila = (ej, y0, y1, cols) => {
    for (let i = 0; i < ej.length - 1; i++)
      ventana('frente', ej[i], ej[i + 1], y0, y1, ZF,
        {vidrio: cols[i], marco: ALU, grosor: 0.045, saliente: 0.08});
  };
  fila(ejes, 9.0, 10.27, c4a);
  fila(ejes, 8.02, 9.0, c4b);
  fila(ejes, 6.5, 7.72, c3a);
  fila(ejes, 5.62, 6.5, c3b);

  // Second floor, stops at the entrance recess
  fila([0.15, 0.6, 2.2, 4.0, 5.8, 7.5, 9.27], 3.85, 5.3,
    [0x7e8a93, 0x858f96, 0x7b868f, 0x9aa3a8, 0xa2a9ad, 0x959fa6]);

  // Slab bands and slim projecting aluminium rails
  caja(0.1, 11.65, 7.72, 8.02, 0.03, ZF, 'metal', BLANCO);
  caja(0.1, 11.65, 5.3, 5.62, 0.03, ZF, 'metal', BLANCO);
  for (const y of [7.72, 7.98, 5.32, 5.58])
    caja(0.05, 11.7, y, y + 0.05, -0.05, 0.03, 'metal', ALU);
  caja(0.05, 11.7, 8.97, 9.03, 0.0, ZF, 'metal', ALU);
  caja(0.05, 11.7, 6.47, 6.53, 0.0, ZF, 'metal', ALU);
  caja(0.1, 9.35, 3.66, 3.85, 0.03, ZF, 'metal', BLANCO);

  // Edge profiles
  caja(0, 0.13, 0, 10.3, -0.06, ZF, 'metal', 0xa4a9ac);
  caja(11.63, W, 5.3, 10.3, -0.06, ZF, 'metal', 0xa4a9ac);
  caja(9.27, 9.37, 3.66, 5.3, -0.02, ZF, 'metal', ALU);

  // Dark cornice
  caja(0, W, 10.3, 10.7, -0.2, ZF, 'metal', 0x25282c);
  caja(0, W, 10.64, 10.72, -0.25, -0.2, 'metal', 0x4b4f54);

  // ---------- Blue sign ----------
  caja(0.13, 9.35, 2.55, 3.66, -0.12, ZF, 'liso', AZUL);
  cuad([0.13, 2.55, -0.12], [9.35, 2.55, -0.12], [9.35, 2.55, ZF], [0.13, 2.55, ZF], 'liso', 0x141d49);
  caja(0.13, 9.35, 3.63, 3.68, -0.15, -0.12, 'metal', ALU);
  caja(0.13, 9.35, 2.53, 2.58, -0.15, -0.12, 'metal', ALU);
  aviso('frente', 1.75, 3.25, 2.68, 3.55, -0.135, 'RV', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.9, 7.85, 3.05, 3.57, -0.135, 'INMOBILIARIA', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.9, 7.85, 2.68, 3.0, -0.135, 'Espacios | Conexión | Experiencia', {fondo: AZUL, tinta: 0xe8ebf5});
  // Hand logo: white silhouette with a red palm
  const mano = (x0, x1, y0, y1, z, c) => pano('frente', x0, x1, y0, y1, z, 'liso', c);
  mano(3.38, 3.72, 2.72, 3.08, -0.135, 0xf0e9e8);
  mano(3.43, 3.67, 2.77, 3.03, -0.145, 0xc5383b);
  for (let i = 0; i < 4; i++) {
    const x = 3.38 + i * 0.09, h = [3.32, 3.46, 3.48, 3.38][i];
    mano(x, x + 0.07, 3.08, h, -0.135, 0xf0e9e8);
    mano(x + 0.02, x + 0.05, 3.08, h - 0.04, -0.145, 0xc5383b);
  }
  cuad([3.38, 2.8, -0.135], [3.38, 2.95, -0.135], [3.25, 3.16, -0.135], [3.22, 3.08, -0.135], 'liso', 0xf0e9e8);

  // ---------- Glass shopfront ----------
  const sx = [0.2, 1.65, 3.1, 4.55, 5.35, 6.15, 7.7, 9.15];
  for (let i = 0; i < sx.length - 1; i++) {
    ventana('frente', sx[i], sx[i + 1], 0.08, 2.5, 0.5,
      {vidrio: i % 2 ? TEAL : 0x5c918d, marco: 0x8fa9a8, grosor: 0.025, saliente: 0.04});
    pano('frente', sx[i] + 0.03, sx[i + 1] - 0.03, 1.0, 1.22, 0.445, 'liso', 0x233a78);
  }
  caja(0.13, 9.35, 0, 0.08, 0.4, 0.5, 'concreto', 0x77797a);
  aviso('frente', 4.62, 5.28, 1.02, 1.2, 0.435, 'RV', {fondo: 0x233a78, tinta: 0xffffff});
  aviso('frente', 5.42, 6.08, 1.02, 1.2, 0.435, 'RV', {fondo: 0x233a78, tinta: 0xffffff});
  caja(5.24, 5.28, 0.75, 1.75, 0.38, 0.5, 'metal', 0xcfd3d5);
  caja(5.42, 5.46, 0.75, 1.75, 0.38, 0.5, 'metal', 0xcfd3d5);

  // ---------- Recessed entrance ----------
  caja(9.2, 9.45, 0, 2.55, ZF, 1.3, 'liso', 0x24262a);
  caja(9.35, 9.45, 2.55, 5.45, ZF, 1.3, 'liso', 0x24262a);
  caja(11.55, W, 0, 5.45, ZF, 1.3, 'liso', 0x24262a);
  caja(9.45, 11.55, 2.5, 3.0, 0.75, 1.3, 'liso', 0x191b1e);
  cuad([9.45, 2.5, 0.75], [11.55, 2.5, 0.75], [11.55, 2.5, 1.3], [9.45, 2.5, 1.3], 'liso', 0x33353a);
  ventana('frente', 9.5, 11.5, 3.05, 5.4, 1.3, {vidrio: 0x34424a, marco: 0x55595d, grosor: 0.05, nx: 2, ny: 2});
  aviso('frente', 9.85, 11.15, 3.66, 3.9, 1.2, 'Cra. 15 # 86 - 31', {fondo: 0x2b363d, tinta: 0xffffff});
  // Steel double door with glazed leaves and bars
  caja(9.6, 11.4, 0, 2.45, 1.2, 1.3, 'metal', 0x8b8579);
  for (const x of [9.68, 10.72]) {
    ventana('frente', x, x + 0.6, 0.2, 2.3, 1.2, {vidrio: 0x2f3a3e, marco: 0xaaa497, grosor: 0.05, saliente: 0.04});
    for (let k = 1; k < 4; k++)
      caja(x + k * 0.15 - 0.012, x + k * 0.15 + 0.012, 0.22, 2.28, 1.13, 1.2, 'metal', 0xb5b0a4);
    for (const y of [0.65, 1.2, 1.75])
      caja(x + 0.03, x + 0.57, y, y + 0.03, 1.12, 1.2, 'metal', 0xb5b0a4);
  }
  caja(10.38, 10.42, 0.8, 1.7, 1.08, 1.2, 'metal', 0xd2d0c8);
  caja(10.58, 10.62, 0.8, 1.7, 1.08, 1.2, 'metal', 0xd2d0c8);

  // ---------- Roof ----------
  techo(0.2, 11.55, 0.2, 7.7, H + 0.02, 'concreto', 0x8f8b83);
  techo(0.2, 7.4, 7.7, 12.8, H + 0.02, 'concreto', 0x8f8b83);
  techo(0.2, 11.55, 12.8, 23.3, H + 0.02, 'concreto', 0x86837c);
  // Parapets
  caja(0, 0.2, H, 11.1, 4.2, ZB, 'concreto', MURO);
  caja(11.55, W, H, 10.95, ZF, 7.9, 'concreto', MURO);
  caja(7.6, 11.55, H, 10.95, 7.7, 7.9, 'concreto', MURO);
  caja(7.4, 7.6, H, 10.95, 7.7, 12.6, 'concreto', MURO);
  caja(7.4, W, H, 10.95, 12.6, 12.8, 'concreto', MURO);
  caja(11.55, W, H, 11.1, 12.8, ZB, 'concreto', MURO);
  caja(0.2, 11.55, H, 11.1, 23.3, ZB, 'concreto', MURO);
  // Terrace glass balustrade
  baranda('frente', 0.25, 11.7, 10.7, -0.05, {alto: 1.0, color: 0xc3c8ca, vidrio: 0xa9b9bd, cada: 1.25});
  baranda('der', 0.2, 7.7, 10.95, 11.65, {alto: 0.75, color: 0xc3c8ca, vidrio: 0xa9b9bd, cada: 1.25});

  // Sloping fin wall on the left edge: brown outside, grey inside
  const f0 = 0.1, f1 = 4.2, yA = 12.4, yB = 11.1;
  cuad([0, H, f0], [0, H, f1], [0, yB, f1], [0, yA, f0], 'liso', 0x9a6a4c);
  cuad([0.2, H, f0], [0.2, H, f1], [0.2, yB, f1], [0.2, yA, f0], 'liso', 0x74797f);
  cuad([0, H, f0], [0.2, H, f0], [0.2, yA, f0], [0, yA, f0], 'liso', 0x8c6249);
  cuad([0, yA, f0], [0.2, yA, f0], [0.2, yB, f1], [0, yB, f1], 'liso', 0x85807a);

  // White metal pergola on the terrace
  const px0 = 1.2, px1 = 6.8, pz0 = 0.9, pz1 = 4.6, py = 12.3;
  for (const x of [px0, (px0 + px1) / 2 - 0.05, px1 - 0.1])
    for (const z of [pz0, pz1 - 0.1])
      caja(x, x + 0.1, H, py, z, z + 0.1, 'metal', 0xc9cdcd);
  const viga = (x0, x1, y0, y1, z0, z1, c) => {
    caja(x0, x1, y0, y1, z0, z1, 'metal', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'metal', c);
  };
  viga(px0, px1, py, py + 0.18, pz0, pz0 + 0.1, BLANCO);
  viga(px0, px1, py, py + 0.18, pz1 - 0.1, pz1, BLANCO);
  for (let i = 0; i <= 8; i++) {
    const x = px0 + i * (px1 - px0 - 0.08) / 8;
    viga(x, x + 0.08, py + 0.02, py + 0.16, pz0 + 0.1, pz1 - 0.1, BLANCO);
  }
  for (let i = 1; i < 12; i++) {
    const z = pz0 + i * (pz1 - pz0) / 12;
    viga(px0, px1, py + 0.16, py + 0.21, z - 0.05, z + 0.05, 0xc2c7c6);
  }

  // Stair head, out of sight from the street
  caja(0.2, 3.4, H, 12.6, 13.5, 17.2, 'concreto', 0xa19d94);
  caja(3.4, 3.46, H, 12.5, 14.6, 15.5, 'metal', 0x6b6f72);

  // ---------- Patio and back windows ----------
  const pisos = [[0.9, 2.3], [3.75, 5.15], [6.0, 7.4], [8.5, 9.9]];
  const op = {vidrio: 0x6f808a, marco: 0xb4b8ba, grosor: 0.06, nx: 2};
  for (const [y0, y1] of pisos) {
    ventana('der', 8.5, 10.0, y0, y1, 7.6, op);
    ventana('der', 10.5, 12.0, y0, y1, 7.6, op);
    ventana('fondo', 8.3, 11.0, y0, y1, 7.9, op);
    ventana('frente', 8.3, 11.0, y0, y1, 12.6, op);
  }
  rejilla(0.6, 11.15, 3.4, 10.3, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, ZB, op);
  }, {margenX: 0.25, margenY: 0.05});
  ventana('fondo', 0.9, 4.4, 0.9, 2.5, ZB, {vidrio: 0x6f808a, marco: 0xb4b8ba, nx: 3});
  ventana('fondo', 7.4, 10.9, 0.9, 2.5, ZB, {vidrio: 0x6f808a, marco: 0xb4b8ba, nx: 3});
  pano('fondo', 5.4, 6.4, 0, 2.3, ZB + 0.02, 'metal', 0x62676a);
  for (const y of [3.3, 5.65, 7.95])
    pano('fondo', 0, W, y, y + 0.15, ZB + 0.015, 'concreto', 0x918e86);
}
