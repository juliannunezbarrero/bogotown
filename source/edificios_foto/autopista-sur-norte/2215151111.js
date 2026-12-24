export const medidas = { ancho: 13.8, fondo: 21.3, alto: 7.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb3a994, BLANCO = 0xdfe0de, NEGRO = 0x1d1e21, VERDE = 0x43b02a;
  const GRIS = 0x74797b, TEJA = 0x9c5f45, TEJA2 = 0x7f4a37, AMARILLO = 0xe6d93a;
  const VID = 0x26313a, F = 0.9, R = 3.6, B = 21.1, ZR = 12, YE = 5.1, YR = 7.0;

  // ---------- main shed volume ----------
  caja(0.05, 13.75, 0, 5.0, R, B, 'concreto', BEIGE);

  // gable walls on both sides
  for (const x of [0.05, 13.75]) {
    const c = x < 1 ? BEIGE : 0xa9a69e;
    cuad([x, 5.0, F], [x, 5.0, ZR], [x, YR, ZR], [x, YE, F], 'concreto', c);
    cuad([x, 5.0, ZR], [x, 5.0, B], [x, YE, B], [x, YR, ZR], 'concreto', c);
  }
  // strip closing the eaves
  pano('frente', 0.05, 13.75, 5.0, YE, F, 'concreto', BEIGE);
  pano('fondo', 0.05, 13.75, 5.0, YE, B, 'concreto', BEIGE);

  // clay tile gable roof, ridge parallel to the street
  inclinado(0, 13.8, YE, F, YR, ZR, 'ladrillo', TEJA);
  inclinado(0, 13.8, YR, ZR, YE, B, 'ladrillo', TEJA);
  for (let i = 0; i < 34; i++) {
    const x = 0.06 + i * 0.405;
    inclinado(x, x + 0.17, YE + 0.03, F, YR + 0.03, ZR, 'ladrillo', TEJA2);
    inclinado(x, x + 0.17, YR + 0.03, ZR, YE + 0.03, B, 'ladrillo', TEJA2);
  }
  caja(0, 13.8, YR - 0.08, YR + 0.12, ZR - 0.15, ZR + 0.15, 'ladrillo', TEJA2);

  // ---------- left side: white lower wall with grey base ----------
  caja(0, 0.06, 0.4, 3.0, F, B, 'liso', BLANCO);
  caja(0, 0.06, 0, 0.4, F, B, 'liso', 0x8b8f91);
  for (let i = 1; i < 8; i++) {
    const z = F + i * 2.5;
    pano('izq', z, z + 0.04, 0.4, 3.0, -0.0, 'liso', 0xb9bcbc);
  }

  // ---------- LEFT SHOP: Pilas & Baterias ----------
  caja(0.05, 6.3, 3.15, 5.0, F, R, 'liso', 0x3a3b3d);
  caja(0.05, 0.3, 0, 3.15, F, R, 'liso', 0xd5d6d4);
  caja(6.15, 6.35, 0, 3.15, F, R, 'liso', 0x55585a);
  caja(0.3, 6.15, 0, 0.06, F, R, 'liso', 0x1f4fa8);
  // yellow floor marks
  techo(2.0, 2.12, 1.1, 3.4, 0.07, 'liso', 0xc9a93a);
  techo(4.7, 4.82, 1.1, 3.4, 0.07, 'liso', 0xc9a93a);
  // piers
  caja(3.5, 3.95, 0, 3.15, 1.5, 1.95, 'liso', 0xdcdddb);
  caja(5.4, 5.65, 0, 3.15, 1.5, 1.95, 'liso', 0xdcdddb);
  aviso('frente', 3.58, 3.87, 2.2, 2.5, 1.48, 'PB', {fondo: 0x2f5a35, tinta: 0xffffff});
  // roller shutter housing on the left bay
  caja(0.3, 3.3, 2.8, 3.15, F + 0.02, 1.3, 'metal', 0xd4d6d5);
  for (let i = 1; i < 4; i++) pano('frente', 0.3, 3.3, 2.8 + i * 0.085, 2.815 + i * 0.085, F + 0.01, 'metal', 0x9b9e9e);
  // yellow and black banner on the right bay
  caja(3.95, 5.65, 2.75, 3.15, 1.35, 1.5, 'liso', 0x2a2b2d);
  cuad([3.95, 2.75, 1.34], [4.5, 2.75, 1.34], [4.85, 3.15, 1.34], [3.95, 3.15, 1.34], 'liso', 0xc99a2c);
  aviso('frente', 4.87, 5.6, 2.82, 3.08, 1.33, 'POWER', {fondo: 0x2a2b2d, tinta: 0xd5d5d5});
  // recessed glazed shopfront
  pano('frente', 0.3, 6.15, 0.06, 3.15, R - 0.01, 'liso', 0x2b2d30);
  ventana('frente', 0.4, 3.45, 0.15, 2.75, R - 0.02, {vidrio: VID, marco: 0x202124, nx: 3, ny: 2});
  ventana('frente', 3.95, 5.55, 0.1, 2.75, R - 0.02, {vidrio: VID, marco: 0x202124, nx: 2, ny: 1});
  aviso('frente', 1.6, 3.3, 1.5, 1.75, R - 0.12, 'www.tubateria.com', {fondo: 0x1c1d20, tinta: 0xe8e8e8});
  // folded black gate at the right end
  for (let i = 0; i < 5; i++) {
    const x = 5.7 + i * 0.09;
    caja(x, x + 0.05, 0, 3.1, F + (i % 2) * 0.06, F + 0.5, 'metal', 0x1b1c1e);
  }
  caja(5.68, 6.15, 1.4, 1.5, F + 0.05, F + 0.45, 'metal', 0x1b1c1e);

  // sign box
  caja(0.05, 6.2, 3.55, 5.4, 0.45, F, 'metal', NEGRO);
  caja(0.05, 6.2, 5.4, 5.44, 0.43, F, 'metal', 0x8f9294);
  caja(0.05, 6.2, 3.5, 3.55, 0.43, F, 'metal', 0x8f9294);
  const s1 = 0.43;
  aviso('frente', 0.15, 3.3, 4.55, 5.1, s1, 'Pilas & Baterías', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 0.45, 2.85, 4.27, 4.5, s1, 'Expertos en Energía', {fondo: AMARILLO, tinta: 0x222222});
  aviso('frente', 0.3, 2.85, 3.82, 4.18, s1, 'www.tubateria.com', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 3.65, 5.95, 5.05, 5.33, s1, 'SERVICIO A DOMICILIO', {fondo: AMARILLO, tinta: 0x222222});
  aviso('frente', 3.7, 5.9, 4.63, 5.0, s1, '601 258 6356', {fondo: NEGRO, tinta: 0xf5f5f5});
  aviso('frente', 3.7, 5.9, 4.24, 4.61, s1, '314 225 8010', {fondo: NEGRO, tinta: 0xf5f5f5});
  for (let i = 0; i < 4; i++) {
    const x = 3.8 + i * 0.52;
    pano('frente', x, x + 0.4, 3.75, 4.15, s1, 'liso', 0xe9e9e9);
    if (i === 3) {
      pano('frente', x + 0.07, x + 0.33, 3.84, 4.02, s1 - 0.01, 'liso', 0x333333);
      pano('frente', x + 0.1, x + 0.15, 4.02, 4.07, s1 - 0.01, 'liso', 0x333333);
      pano('frente', x + 0.25, x + 0.3, 4.02, 4.07, s1 - 0.01, 'liso', 0x333333);
    } else if (i === 1) {
      pano('frente', x + 0.1, x + 0.27, 3.82, 4.08, s1 - 0.01, 'liso', 0x333333);
    } else {
      const a = i === 0 ? 0.08 : 0.26, b = i === 0 ? 0.26 : 0.08;
      cuad([x + a, 3.82, s1 - 0.01], [x + a + 0.07, 3.82, s1 - 0.01], [x + b + 0.07, 4.08, s1 - 0.01], [x + b, 4.08, s1 - 0.01], 'liso', 0x333333);
    }
  }

  // ---------- RIGHT SHOP: Willard Center ----------
  caja(6.3, 13.4, 2.9, 5.0, F, R, 'liso', VERDE);
  caja(6.35, 6.6, 0, 2.9, F, R, 'liso', VERDE);
  caja(13.0, 13.4, 0, 2.9, F, R, 'liso', VERDE);
  // grey end wall reaching the front of the lot
  caja(13.4, 13.78, 0, 5.0, 0.3, R, 'concreto', 0x68736f);
  // central grey pillar
  caja(9.6, 10.05, 0, 2.95, F - 0.06, R, 'liso', 0x8a8f94);
  // grey door frames
  caja(6.6, 9.6, 2.78, 2.9, F - 0.03, 1.15, 'metal', GRIS);
  caja(10.05, 13.0, 2.78, 2.9, F - 0.03, 1.15, 'metal', GRIS);
  caja(6.6, 6.68, 0, 2.8, F - 0.03, 1.15, 'metal', GRIS);
  caja(12.92, 13.0, 0, 2.8, F - 0.03, 1.15, 'metal', GRIS);
  // floor
  caja(6.6, 13.0, 0, 0.06, F, R, 'concreto', 0xaaa79f);

  // recessed shopfronts
  pano('frente', 6.6, 9.6, 0.06, 2.9, R - 0.01, 'liso', 0x34383a);
  pano('frente', 10.05, 13.0, 0.06, 2.9, R - 0.01, 'liso', 0x34383a);
  ventana('frente', 6.7, 9.5, 0.15, 2.7, R - 0.02, {vidrio: VID, marco: 0x4b5052, nx: 3, ny: 2});
  ventana('frente', 10.15, 12.4, 0.15, 2.3, R - 0.02, {vidrio: VID, marco: 0x4b5052, nx: 3, ny: 3});
  aviso('frente', 10.2, 12.2, 2.35, 2.75, R - 0.03, 'Willard', {fondo: 0x1f4a20, tinta: 0xf0d23c});
  // white inner side wall with green stripe
  pano('izq', 1.2, R - 0.1, 0.06, 2.75, 12.99, 'liso', 0xdedfda);
  pano('izq', 1.2, R - 0.1, 1.35, 1.6, 12.98, 'liso', 0x2f8a2c);
  // green guard rails
  baranda('frente', 8.4, 9.45, 0.06, 2.4, {alto: 0.95, color: 0x49a83a, cada: 0.5});
  baranda('frente', 10.8, 12.0, 0.06, 2.4, {alto: 0.95, color: 0x49a83a, cada: 0.6});

  // pillar badge and meter boxes
  const oct = (cx, cy, rx, ry, z, col) => {
    const p = [];
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z]);
    }
    for (let i = 0; i < 7; i++) cuad(p[i], p[i + 1], p[14 - i], p[15 - i], 'liso', col);
  };
  oct(9.825, 2.65, 0.17, 0.17, F - 0.075, 0xf0cf2e);
  pano('frente', 9.73, 9.92, 2.62, 2.68, F - 0.085, 'liso', 0x3a3a2a);
  caja(9.68, 9.96, 1.95, 2.35, F - 0.16, F - 0.05, 'metal', 0xa2a6a8);
  caja(9.7, 9.94, 1.5, 1.85, F - 0.16, F - 0.05, 'metal', 0x9a9ea0);
  aviso('frente', 11.95, 12.3, 3.0, 3.13, F - 0.01, '16-41', {fondo: 0x26384a, tinta: 0xffffff});

  // sign box, taller and further forward than its neighbour
  caja(6.38, 13.65, 3.75, 5.82, 0.25, F, 'metal', NEGRO);
  const M = 0xc4c7c8, s2 = 0.22;
  caja(6.35, 13.68, 5.82, 5.87, 0.22, F, 'metal', M);
  caja(6.35, 13.68, 3.71, 3.75, 0.22, F, 'metal', M);
  caja(6.35, 6.38, 3.71, 5.87, 0.22, F, 'metal', M);
  caja(13.65, 13.68, 3.71, 5.87, 0.22, F, 'metal', M);
  // lamps under the sign
  for (const x of [6.5, 9.95, 13.2]) {
    caja(x, x + 0.16, 3.52, 3.71, 0.6, F, 'metal', 0x3a3c3e);
  }
  // Willard oval logo
  oct(7.72, 4.98, 0.46, 0.34, s2, 0xf3e7b0);
  oct(7.72, 4.98, 0.41, 0.29, s2 - 0.01, 0xf0c531);
  aviso('frente', 7.48, 7.96, 4.8, 5.16, s2 - 0.02, 'W', {fondo: 0xf0c531, tinta: 0xd8321f});
  // lettering
  aviso('frente', 8.2, 10.8, 4.58, 5.34, s2, 'Willard', {fondo: NEGRO, tinta: 0xee4a35});
  cuad([8.35, 4.55, s2 - 0.01], [10.6, 4.55, s2 - 0.01], [10.62, 4.59, s2 - 0.01], [8.36, 4.59, s2 - 0.01], 'liso', 0xf0d040);
  aviso('frente', 10.88, 12.85, 4.58, 5.3, s2, 'Center', {fondo: NEGRO, tinta: 0xb9d3b4});
  aviso('frente', 8.95, 11.25, 3.97, 4.38, s2, 'BATERÍAS', {fondo: NEGRO, tinta: 0xf4f4f4});

  // braces behind the signs
  for (const x of [7.2, 9.9, 12.6]) {
    caja(x, x + 0.07, 5.0, 5.8, F - 0.02, F + 0.06, 'metal', 0x55585a);
  }

  // ---------- back facade ----------
  rejilla(0.8, 13.0, 2.7, 4.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x3a4850, marco: 0x6b6f70, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.1});
  pano('fondo', 6.3, 7.3, 0, 2.2, B + 0.02, 'metal', 0x6d7274);
}
