export const medidas = { ancho: 10, fondo: 29.9, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242528, NEGRO2 = 0x1b1c1f, GRIS = 0x37393d, BORDE = 0x44464a;
  const BLANCO = 0xe4e5e3, ORO = 0xb8923a, MARRON = 0x5e4636, VID = 0x2c3536;

  // ---------- Main volumes ----------
  caja(0, 9.9, 0, 3.7, 0, 20, 'liso', NEGRO);              // ground floor
  caja(0.1, 9.8, 0, 3.4, 20, 29.8, 'concreto', 0x55565a);  // low rear wing
  caja(0, 9.9, 3.7, 6.4, 1.2, 1.5, 'liso', NEGRO2);        // dotted front screen
  caja(9.6, 9.9, 3.7, 6.4, 1.5, 6.4, 'liso', NEGRO2);      // perforated side screen
  caja(0, 0.3, 3.7, 6.4, 1.5, 6.4, 'liso', NEGRO2);
  caja(0.3, 9.6, 3.7, 5.7, 1.5, 6.4, 'liso', GRIS);
  caja(0.3, 9.5, 3.7, 5.9, 6.4, 20, 'liso', 0x2d2e32);     // upper rear house

  // ---------- Roofs ----------
  techo(0, 9.9, 0, 1.2, 3.71, 'concreto', 0x4a4b4d);
  techo(0.3, 9.6, 1.5, 6.4, 5.71, 'concreto', 0x55565a);
  techo(0.1, 9.8, 20, 29.8, 3.41, 'concreto', 0x66676a);
  caja(0.1, 9.8, 3.4, 3.65, 29.6, 29.8, 'concreto', 0x505155);
  caja(0.1, 0.3, 3.4, 3.65, 20, 29.6, 'concreto', 0x505155);
  caja(9.6, 9.8, 3.4, 3.65, 20, 29.6, 'concreto', 0x505155);
  caja(0.05, 9.95, 5.82, 6.0, 6.4, 20.2, 'liso', NEGRO2);  // eaves slab
  inclinado(0.05, 9.95, 6.0, 6.4, 6.95, 13.3, 'metal', 0x4b4d51);
  inclinado(0.05, 9.95, 6.95, 13.3, 6.0, 20.2, 'metal', 0x4b4d51);
  for (const x of [0.05, 9.95])
    cuad([x, 6.0, 6.4], [x, 6.95, 13.3], [x, 6.0, 20.2], [x, 6.0, 13.3], 'liso', NEGRO);

  // Edge trims
  caja(0, 9.95, 3.58, 3.76, -0.08, 0.06, 'metal', BORDE);
  caja(9.88, 9.97, 3.58, 3.76, 0, 20, 'metal', BORDE);
  caja(0, 9.95, 6.36, 6.46, 1.14, 1.54, 'metal', BORDE);
  caja(9.56, 9.95, 6.36, 6.46, 1.54, 6.4, 'metal', BORDE);
  caja(0, 9.9, 0, 0.22, -0.06, 0, 'concreto', 0x4c4c4c);

  // ---------- Octagonal white dots ----------
  const punto = (cara, u, y, r, p, col) => {
    const q = (a, b) => cara === 'frente' ? [u + a * r, y + b * r, p] : [p, y + b * r, u + a * r];
    const k = 0.414;
    cuad(q(-k, -1), q(k, -1), q(1, -k), q(-1, -k), 'liso', col);
    cuad(q(-1, -k), q(1, -k), q(1, k), q(-1, k), 'liso', col);
    cuad(q(-1, k), q(1, k), q(k, 1), q(-k, 1), 'liso', col);
  };
  // Front: large, staggered dots, leaving room for the gold emblem
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 9; i++) {
      const x = 0.65 + i * 1.05 + (j % 2) * 0.45;
      if (x > 9.6 || (x > 4.2 && x < 6.0)) continue;
      punto('frente', x, 4.1 + j * 0.62, 0.13 + ((i + j) % 3) * 0.025, 1.18, BLANCO);
    }
  }
  // Right side: smaller, denser perforations
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 10; i++) {
      const z = 1.6 + i * 0.47 + (j % 2) * 0.22;
      const r = 0.05 + ((i * 3 + j * 5) % 4) * 0.022;
      punto('der', z, 4.0 + j * 0.41, r, 9.92, (i + j) % 4 === 0 ? 0x9da0a2 : BLANCO);
    }
  }
  // Panel joints on the screen
  for (const x of [2.5, 5.0, 7.5]) caja(x - 0.015, x + 0.015, 3.76, 6.36, 1.185, 1.2, 'metal', 0x303236);

  // ---------- Gold emblem ----------
  punto('frente', 5.1, 5.45, 0.4, 1.17, ORO);
  punto('frente', 5.1, 5.45, 0.27, 1.155, NEGRO2);
  caja(5.03, 5.17, 4.85, 5.95, 1.1, 1.2, 'metal', ORO);
  caja(4.82, 5.38, 5.38, 5.5, 1.1, 1.2, 'metal', ORO);
  caja(4.55, 5.65, 4.72, 4.86, 1.1, 1.2, 'metal', ORO);
  caja(4.65, 4.77, 4.3, 4.72, 1.1, 1.2, 'metal', ORO);
  caja(5.04, 5.16, 4.3, 4.72, 1.1, 1.2, 'metal', ORO);
  caja(5.43, 5.55, 4.3, 4.72, 1.1, 1.2, 'metal', ORO);
  caja(4.65, 5.55, 4.2, 4.31, 1.1, 1.2, 'metal', ORO);

  // ---------- Ground floor, street side ----------
  ventana('frente', 0.35, 3.3, 0.35, 2.3, 0, {vidrio: VID, marco: 0x151618, nx: 3, ny: 1, grosor: 0.08});
  ventana('frente', 3.6, 5.5, 0.05, 2.3, -0.06, {vidrio: 0x344041, marco: 0x151618, nx: 2, ny: 1, grosor: 0.09});
  caja(4.42, 4.47, 0.9, 1.4, -0.16, -0.06, 'metal', 0x9a9a96);
  caja(4.63, 4.68, 0.9, 1.4, -0.16, -0.06, 'metal', 0x9a9a96);
  for (const x of [0.02, 3.35, 5.62, 9.65])
    caja(x, x + 0.22, 0, 3.6, -0.14, 0, 'liso', NEGRO2);

  // Framed brown panel
  caja(6.35, 8.75, 0.4, 2.85, -0.06, 0, 'metal', 0x17181a);
  caja(6.47, 8.63, 0.52, 2.73, -0.09, -0.05, 'liso', MARRON);
  for (let i = 1; i < 4; i++)
    caja(6.47 + i * 0.54 - 0.012, 6.47 + i * 0.54 + 0.012, 0.52, 2.73, -0.105, -0.085, 'liso', 0x46342a);

  // Yellow for-sale banner
  caja(0.35, 6.2, 2.32, 3.52, -0.18, 0, 'liso', 0xe5c51d);
  aviso('frente', 0.35, 6.2, 2.92, 3.52, -0.19, 'SE VENDE - 300 METROS²', {fondo: 0xf0cf20, tinta: 0xb8231c});
  aviso('frente', 0.35, 6.2, 2.32, 2.92, -0.19, 'INFO TEL: 3176547803', {fondo: 0xf0cf20, tinta: 0x26231c});
  // Small orange plate
  caja(6.9, 8.15, 3.0, 3.48, -0.12, 0, 'metal', 0x4a2a1c);
  pano('frente', 6.96, 8.09, 3.05, 3.43, -0.13, 'liso', 0xa65029);
  pano('frente', 7.25, 7.8, 3.15, 3.33, -0.14, 'liso', 0xd8b28a);

  // ---------- Right side: ribbed black wall ----------
  for (let i = 0; i < 34; i++) {
    const z = 0.3 + i * 0.58;
    caja(9.9, 9.94, 0.1, 3.58, z, z + 0.06, 'liso', 0x2e3034);
  }
  // White graffiti
  const g = (z0, y0, z1, y1) => {
    const w = 0.035;
    if (Math.abs(z1 - z0) > Math.abs(y1 - y0))
      cuad([9.955, y0 - w, z0], [9.955, y0 + w, z0], [9.955, y1 + w, z1], [9.955, y1 - w, z1], 'liso', 0xc9ccce);
    else
      cuad([9.955, y0, z0 - w], [9.955, y0, z0 + w], [9.955, y1, z1 + w], [9.955, y1, z1 - w], 'liso', 0xc9ccce);
  };
  g(1.45, 0.8, 1.6, 1.75);
  g(1.6, 1.75, 2.05, 1.8);
  g(1.5, 1.3, 1.95, 1.35);
  g(1.0, 0.8, 1.45, 0.8);
  g(1.0, 0.8, 1.05, 1.05);

  // Upper rear house: side windows and trims
  for (let i = 0; i < 4; i++) {
    const z = 7.2 + i * 3.1;
    ventana('der', z, z + 1.7, 4.45, 5.55, 9.5, {vidrio: 0x3a4448, marco: 0x18191b, nx: 2, ny: 1});
    caja(9.5, 9.58, 3.7, 5.82, z + 2.25, z + 2.4, 'liso', NEGRO2);
  }

  // ---------- Back ----------
  rejilla(0.7, 9.1, 4.3, 5.5, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 20, {vidrio: 0x3a4448, marco: 0x202124, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.05});
  ventana('fondo', 1.2, 3.6, 1.2, 2.5, 29.8, {vidrio: 0x3a4448, marco: 0x202124, nx: 3, ny: 1});
  ventana('fondo', 6.2, 8.6, 1.2, 2.5, 29.8, {vidrio: 0x3a4448, marco: 0x202124, nx: 3, ny: 1});
  caja(4.4, 5.4, 0, 2.2, 29.8, 29.86, 'metal', 0x3a3b3e);

  // Rooftop equipment on the low rear wing
  caja(2.0, 3.3, 3.4, 4.2, 23, 24.2, 'metal', 0x85888a);
  caja(6.6, 7.4, 3.4, 3.95, 25, 25.8, 'metal', 0x85888a);
}
