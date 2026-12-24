export const medidas = { ancho: 12.2, fondo: 6.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, LAD2 = 0x8a4e3a, ROJO = 0xa81f2b, NEGRO = 0x1b1c1f, BLANCO = 0xdedcd5;
  const GRIS = 0x8d8c86, GRIS2 = 0x7b7a75, VID = 0x36424a, MARCO = 0x2a2b2d;
  const yT = z => 5.8 + 0.1 * (z + 0.7);

  // disc on the front plane
  const disco = (cx, cy, r, z, color, n = 12) => {
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const a = k * 2 * Math.PI / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
      };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };

  // ---------- massing ----------
  caja(2.9, 6.7, 0, 2.7, 0, 6.2, 'ladrillo', LAD);
  caja(6.7, 10.6, 0, 2.7, 1.6, 6.2, 'liso', 0xcfc8b8);
  caja(10.6, 11.5, 0, 2.7, 0, 6.2, 'ladrillo', LAD);
  caja(2.9, 11.5, 2.7, 5.6, 0, 6.2, 'ladrillo', LAD);
  caja(0.1, 2.9, 0, 5.6, 2.5, 6.2, 'ladrillo', LAD);
  caja(11.5, 12.2, 0, 5.6, 2.6, 6.2, 'ladrillo', LAD2);

  // ---------- corrugated roof ----------
  const cubierta = (x0, x1, z0) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.2));
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const e = i % 2 ? 0.035 : 0;
      inclinado(x0 + i * d, x0 + (i + 1) * d, yT(z0) + e, z0, yT(6.2) + e, 6.2, 'concreto', i % 2 ? GRIS : GRIS2);
    }
  };
  cubierta(2.9, 11.5, -0.7);
  cubierta(0.1, 2.9, 2.2);
  cubierta(11.5, 12.2, 2.6);
  const hastial = (x, z0) =>
    cuad([x, 5.55, z0], [x, 5.55, 6.2], [x, yT(6.2), 6.2], [x, yT(z0), z0], 'ladrillo', LAD2);
  hastial(2.9, -0.65);
  hastial(11.5, -0.65);
  hastial(0.1, 2.25);
  hastial(12.2, 2.6);
  pano('fondo', 0.1, 12.2, 5.6, yT(6.2), 6.2, 'ladrillo', LAD2);
  pano('frente', 11.5, 12.2, 5.6, yT(2.6), 2.6, 'ladrillo', LAD2);

  // eaves: soffit, red fascia and gutter lip
  caja(2.9, 11.5, 5.5, 5.6, -0.68, 0, 'liso', 0x4b2f2c);
  caja(2.9, 11.5, 5.5, 5.8, -0.75, -0.65, 'metal', ROJO);
  caja(2.9, 11.5, 5.78, 5.85, -0.82, -0.65, 'metal', 0x861923);
  caja(0.1, 2.9, 5.5, 5.6, 2.25, 2.5, 'liso', 0x4b2f2c);
  caja(0.1, 2.9, 5.5, 6.08, 2.2, 2.27, 'metal', ROJO);

  // ---------- raised white volume on the roof ----------
  caja(6.6, 10.8, 5.9, 6.85, 2.7, 5.4, 'liso', 0xd5d5cf);
  for (let i = 0; i < 4; i++) {
    const y = 6.28 + i * 0.14;
    pano('frente', 6.6, 10.8, y, y + 0.025, 2.68, 'liso', 0xa3a49f);
    pano('der', 2.7, 5.4, y, y + 0.025, 10.82, 'liso', 0xa3a49f);
  }
  cuad([6.6, 6.85, 2.7], [10.8, 6.85, 2.7], [10.8, 6.92, 2.7], [6.6, 7.32, 2.7], 'liso', 0x3a3a3a);
  cuad([6.6, 6.85, 5.4], [10.8, 6.85, 5.4], [10.8, 6.92, 5.4], [6.6, 7.32, 5.4], 'liso', 0x3a3a3a);
  pano('izq', 2.7, 5.4, 6.0, 7.32, 6.59, 'liso', 0x3d3b39);
  pano('der', 2.7, 5.4, 6.85, 6.92, 10.8, 'liso', 0xa3a49f);
  for (let i = 0; i < 14; i++) {
    const a = 6.4 + i * 4.6 / 14, b = a + 4.6 / 14;
    const h = x => 7.34 - (x - 6.4) * 0.0957;
    cuad([a, h(a), 2.45], [b, h(b), 2.45], [b, h(b), 5.6], [a, h(a), 5.6], 'metal', i % 2 ? 0xb4b8b8 : 0x989c9c);
  }

  // ---------- Nagura Sushi bay ----------
  ventana('frente', 3.6, 6.2, 3.75, 5.45, 0, {vidrio: 0x59666a, marco: 0x8f8f8b, grosor: 0.08, nx: 2, ny: 1});
  caja(3.35, 6.62, 2.68, 3.68, -0.16, 0, 'metal', NEGRO);
  aviso('frente', 4.4, 6.55, 3.22, 3.6, -0.18, 'NAGURA SUSHI', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 4.4, 6.55, 2.94, 3.2, -0.18, 'RESTAURANTE', {fondo: NEGRO, tinta: 0xd8322e});
  aviso('frente', 4.4, 6.55, 2.75, 2.91, -0.18, '+304 6835125 @NAGURASUSHI', {fondo: NEGRO, tinta: 0xe0e0e0});
  disco(3.88, 3.18, 0.41, -0.18, 0xc92a2c, 16);
  disco(3.88, 3.18, 0.29, -0.2, 0xf0eee8, 16);
  aviso('frente', 3.73, 4.03, 3.02, 3.34, -0.22, '勇', {fondo: 0xf0eee8, tinta: 0x111111});

  // black metal gate
  pano('frente', 3.7, 6.25, 0, 2.68, -0.02, 'metal', 0x17191d);
  for (let i = 0; i <= 16; i++) {
    const x = 3.7 + i * 2.51 / 16;
    caja(x, x + 0.04, 0.05, 2.65, -0.08, 0, 'metal', 0x2b2e34);
  }
  for (const y of [0.05, 0.95, 1.9, 2.58]) caja(3.7, 6.25, y, y + 0.07, -0.1, 0, 'metal', 0x25282d);
  caja(4.93, 5.02, 0, 2.65, -0.11, 0, 'metal', 0x111215);
  caja(5.08, 5.14, 1.05, 1.35, -0.16, 0, 'metal', 0x8b8b88);

  // white pilaster between both premises
  caja(6.28, 6.7, 0, 2.68, -0.06, 0, 'liso', BLANCO);

  // ---------- Mini Market Liquor Store ----------
  ventana('frente', 6.75, 8.65, 3.68, 5.45, 0, {vidrio: 0x20282c, marco: MARCO, grosor: 0.07});
  ventana('frente', 8.65, 10.5, 3.68, 5.45, 0, {vidrio: 0x20282c, marco: MARCO, grosor: 0.07});
  // sushi poster on the right pane
  pano('frente', 8.76, 10.39, 3.78, 5.36, -0.07, 'liso', 0x17151a);
  aviso('frente', 8.82, 9.5, 4.92, 5.2, -0.09, 'Coral', {fondo: 0x17151a, tinta: 0xf4f4f4});
  aviso('frente', 8.82, 9.5, 4.68, 4.92, -0.09, 'Roll', {fondo: 0x17151a, tinta: 0xf4f4f4});
  disco(9.13, 4.38, 0.24, -0.09, 0xc72b2f);
  disco(9.13, 4.38, 0.18, -0.105, 0x2a1518);
  disco(9.9, 4.42, 0.44, -0.09, 0xe9e2d0, 16);
  disco(9.9, 4.42, 0.33, -0.105, 0xd9a03a);
  disco(9.88, 4.46, 0.17, -0.12, 0xe6d9a5);
  cuad([9.65, 4.9, -0.1], [9.85, 4.85, -0.1], [10.3, 5.28, -0.1], [10.05, 5.32, -0.1], 'liso', 0xb8392c);
  aviso('frente', 8.95, 10.2, 3.82, 3.98, -0.09, '18 al 24 Nov.', {fondo: 0x17151a, tinta: 0xffffff});

  // red shop sign
  caja(6.68, 10.95, 2.65, 3.6, -0.22, 0, 'metal', 0xc4202a);
  aviso('frente', 7.3, 9.9, 3.25, 3.55, -0.24, 'MINI MARKET', {fondo: 0xc4202a, tinta: 0xf4cf3a});
  aviso('frente', 6.85, 9.95, 2.82, 3.24, -0.24, 'Liquor Store', {fondo: 0xc4202a, tinta: 0xffffff});
  aviso('frente', 8.4, 10.8, 2.69, 2.81, -0.24, 'DOMICILIOS', {fondo: 0xc4202a, tinta: 0xf4cf3a});
  for (let i = 0; i < 3; i++) {
    const x = 10.08 + i * 0.25;
    pano('frente', x, x + 0.19, 2.86, 3.2, -0.24, 'liso', i === 1 ? 0x4f7a2c : 0x29451f);
    pano('frente', x + 0.06, x + 0.13, 3.2, 3.42, -0.24, 'liso', 0xc9b04a);
    pano('frente', x + 0.02, x + 0.17, 2.94, 3.07, -0.255, 'liso', 0xe8dfae);
  }

  // open shopfront: recess, shutter box, goods
  caja(6.7, 10.6, 2.42, 2.68, 0.02, 0.3, 'metal', 0x77797a);
  caja(6.7, 10.6, 0, 0.06, 0, 1.6, 'liso', 0xc9c5bb);
  caja(6.7, 6.76, 0, 2.5, 0, 0.12, 'metal', 0x6d6f70);
  caja(10.54, 10.6, 0, 2.5, 0, 0.12, 'metal', 0x6d6f70);
  const prod = [0xd9a520, 0xc23a2a, 0x3d7a3a, 0xe3d9c0, 0x2d5c99, 0xd96b22];
  // snack rack on the left
  caja(6.78, 7.6, 0.06, 2.0, 0.65, 1.1, 'metal', 0x55504a);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    const x = 6.82 + i * 0.19, y = 0.2 + j * 0.36;
    caja(x, x + 0.16, y, y + 0.27, 0.55, 0.66, 'liso', prod[(i * 2 + j * 3) % 6]);
  }
  // back shelves
  for (let j = 0; j < 3; j++) {
    const y = 1.2 + j * 0.4;
    caja(7.65, 10.5, y - 0.04, y, 1.35, 1.6, 'liso', 0x7a5c40);
    for (let i = 0; i < 14; i++) {
      const x = 7.7 + i * 0.2;
      caja(x, x + 0.13, y, y + 0.26, 1.42, 1.6, 'liso', prod[(i * 5 + j) % 6]);
    }
  }
  // ice cream freezer
  caja(7.8, 9.5, 0.06, 0.95, 0.6, 1.25, 'liso', 0xc8252d);
  caja(7.77, 9.53, 0.95, 1.05, 0.57, 1.28, 'liso', 0xe9e9e6);
  aviso('frente', 8.0, 9.3, 0.35, 0.8, 0.58, 'Crem Helado', {fondo: 0xc8252d, tinta: 0xffffff});
  // flower stand
  for (let j = 0; j < 3; j++) {
    const y = 0.4 + j * 0.45, z = 0.3 + j * 0.2;
    caja(9.68, 10.45, 0.06, y, z, z + 0.2, 'liso', 0xb8912f);
    for (let i = 0; i < 3; i++) {
      const x = 9.7 + i * 0.25;
      caja(x, x + 0.2, y, y + 0.18, z + 0.02, z + 0.18, 'liso', 0x3c3d3a);
      caja(x, x + 0.22, y + 0.18, y + 0.36, z, z + 0.19, 'liso', [0x4e8a35, 0xd9c23c, 0x6d9c3e][(i + j) % 3]);
    }
  }

  // red downpipe and right pier details
  caja(10.62, 10.76, 3.6, 5.5, -0.14, 0, 'metal', ROJO);
  caja(10.98, 11.1, 0, 3.65, -0.12, 0, 'metal', ROJO);
  caja(10.62, 11.1, 3.6, 3.72, -0.14, 0, 'metal', ROJO);
  caja(11.18, 11.42, 1.4, 1.8, -0.08, 0, 'metal', 0x9b9c98);
  // concrete plinths
  caja(2.9, 3.7, 0, 0.3, -0.04, 0, 'concreto', 0x6f6a64);
  caja(10.6, 11.5, 0, 0.3, -0.04, 0, 'concreto', 0x6f6a64);
  // electricity meter and small lamp on the left pier
  caja(3.05, 3.4, 1.5, 2.05, -0.1, 0, 'metal', 0xaaa9a2);
  caja(3.1, 3.3, 5.0, 5.14, -0.22, 0, 'metal', 0xd4d4d0);

  // ---------- recessed left wing ----------
  ventana('frente', 0.5, 2.5, 3.7, 5.35, 2.5, {vidrio: VID, marco: 0x8f8f8b, nx: 2});
  caja(0.3, 2.75, 2.65, 3.4, 2.36, 2.5, 'liso', 0xe2e1dc);
  pano('frente', 0.45, 2.6, 0, 2.6, 2.48, 'metal', 0x85888a);
  for (let i = 0; i < 12; i++) {
    const y = 0.12 + i * 0.205;
    caja(0.45, 2.6, y, y + 0.05, 2.44, 2.5, 'metal', 0x9b9ea0);
  }

  // ---------- side and back facades ----------
  ventana('izq', 0.6, 1.7, 3.9, 5.1, 2.9, {vidrio: VID, marco: MARCO, nx: 2});
  caja(2.9, 11.5, 2.62, 2.72, 6.12, 6.2, 'concreto', 0x8f8a82);
  pano('fondo', 0.1, 12.2, 2.6, 2.8, 6.2, 'concreto', 0x8f8a82);
  // back windows are set flush so they stay within the lot
  for (const x of [1.0, 3.9, 6.8, 9.7]) {
    ventana('fondo', x, x + 1.4, 3.8, 5.0, 6.13, {vidrio: VID, marco: 0x8f8f8b, nx: 2, saliente: 0.06});
    pano('fondo', x, x + 1.4, 3.8, 5.0, 6.2, 'vidrio', VID);
  }
  pano('fondo', 5.5, 6.4, 0, 2.1, 6.2, 'metal', 0x4a4c4e);
}
