export const medidas = { ancho: 8.8, fondo: 13.0, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17171a, BLOQUE = 0x8d8a83, GRIS = 0x77756f, OSCURO = 0x24221f;
  const BLANCO = 0xd6d5cd, REJA = 0x1d1e20, ROJO = 0xa82a1e, NARANJA = 0xd9913a;
  const VID = 0x1c2226;

  // ---------- RESTAURANT: volumes ----------
  const L = 1.75, R = 8.8, H = 3.9;
  caja(L, R, 0, H, 2.6, 13, 'concreto', BLOQUE);
  caja(L, 6.45, 0, H, 0, 2.6, 'concreto', BLOQUE);
  caja(8.55, R, 0, H, 0, 2.6, 'concreto', BLOQUE);
  caja(6.45, 8.55, 2.5, H, 0, 2.6, 'liso', OSCURO);
  caja(6.45, 8.55, 0, 0.06, 0, 2.6, 'concreto', 0x6d6860);

  // ---------- Black gable roof ----------
  const XE = 1.3, YE = 3.97, XA = 5.3, YA = 5.02, ZF = -1.3, ZB = 13;
  const yr = x => x < XA ? YE + (YA - YE) * (x - XE) / (XA - XE)
                         : YA - (YA - YE) * (x - XA) / (R - XA);
  const tonos = [0x5a4e47, 0x68594f, 0x504a47, 0x735f52];
  const N = 14, dz = (ZB - ZF) / N;
  for (let i = 0; i < N; i++) {
    const z0 = ZF + i * dz, z1 = z0 + dz;
    cuad([XE, YE, z0], [XA, YA, z0], [XA, YA, z1], [XE, YE, z1], 'metal', tonos[i % 4]);
    cuad([XA, YA, z0], [R, YE, z0], [R, YE, z1], [XA, YA, z1], 'metal', tonos[(i * 3 + 1) % 4]);
  }
  // dark underside of the overhang
  cuad([XE, YE - 0.05, ZF], [XA, YA - 0.05, ZF], [XA, YA - 0.05, 0], [XE, YE - 0.05, 0], 'liso', NEGRO);
  cuad([XA, YA - 0.05, ZF], [R, YE - 0.05, ZF], [R, YE - 0.05, 0], [XA, YA - 0.05, 0], 'liso', NEGRO);
  // fascias front and back, eaves
  for (const z of [ZF, ZB]) {
    cuad([XE, YE - 0.2, z], [XA, YA - 0.2, z], [XA, YA, z], [XE, YE, z], 'liso', NEGRO);
    cuad([XA, YA - 0.2, z], [R, YE - 0.2, z], [R, YE, z], [XA, YA, z], 'liso', NEGRO);
  }
  cuad([XE, YE - 0.2, ZF], [XE, YE - 0.2, ZB], [XE, YE, ZB], [XE, YE, ZF], 'metal', NEGRO);
  cuad([R, YE - 0.2, ZF], [R, YE - 0.2, ZB], [R, YE, ZB], [R, YE, ZF], 'metal', NEGRO);
  // gable walls
  caja(L, R, 3.5, 3.92, -0.15, 0, 'liso', NEGRO);
  for (const [z, c] of [[-0.15, NEGRO], [12.97, BLOQUE]]) {
    cuad([L, 3.88, z], [XA, 3.88, z], [XA, YA - 0.02, z], [L, yr(L) - 0.02, z], 'liso', c);
    cuad([XA, 3.88, z], [R, 3.88, z], [R, YE - 0.02, z], [XA, YA - 0.02, z], 'liso', c);
  }
  cuad([L, 3.88, -0.15], [L, 3.88, 13], [L, yr(L), 13], [L, yr(L), -0.15], 'liso', BLOQUE);
  // exposed rafters under the overhang
  for (let i = 0; i <= 8; i++) {
    const x = 1.9 + i * 0.84;
    const y = Math.min(yr(x), yr(x + 0.06)) - 0.04;
    caja(x, x + 0.06, y - 0.12, y, -1.27, -0.12, 'metal', 0x29292c);
  }
  // lamp on the gable
  caja(4.95, 5.4, 4.62, 4.7, -0.27, -0.14, 'liso', 0xe2e2dc);

  // ---------- Food sign band ----------
  caja(L, 8.72, 2.5, 3.5, -0.25, 0, 'liso', NARANJA);
  const zs = -0.25;
  const bx = [1.75, 3.01, 4.26, 5.48, 6.73, 7.88, 8.72];
  const nom = ['RES', 'CERDO', 'COSTILLAS', 'MAZORCA ASADA', 'PICADAS', ''];
  const carne = [0x7a3a1e, 0x8c3a1c, 0x7b4425, 0xd9982e, 0x8a5a2a, 0xa8652f];
  const fondoP = [0xc4622a, 0xb9482a, 0xe0b04a, 0xb5532a, 0xd08a35, 0xcf7a3a];
  const disco = (cx, cy, rx, ry, z, col) => {
    const n = 6;
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + Math.PI * k / n, b = a + Math.PI / n;
      const xa = rx * Math.cos(a), xb = rx * Math.cos(b);
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', col);
    }
  };
  for (let i = 0; i < 6; i++) {
    const a = bx[i] + 0.05, b = bx[i + 1] - 0.05, c = (a + b) / 2, w = b - a;
    pano('frente', a, b, 2.75, 3.43, zs - 0.01, 'liso', fondoP[i]);
    disco(c, 3.08, w * 0.45, 0.28, zs - 0.02, i % 2 ? 0x3b2519 : 0x2c2320);
    disco(c, 3.09, w * 0.39, 0.22, zs - 0.028, 0x5b3320);
    for (let k = 0; k < 5; k++) {
      const x = c - w * 0.29 + k * w * 0.125;
      cuad([x, 2.95, zs - 0.036], [x + 0.09, 2.93, zs - 0.036],
           [x + 0.19, 3.2, zs - 0.036], [x + 0.1, 3.23, zs - 0.036], 'liso', k % 2 ? carne[i] : 0xb5662f);
    }
    disco(c + w * 0.32, 2.99, 0.07, 0.06, zs - 0.042, 0x6f8a35);
    if (nom[i]) aviso('frente', a, b, 2.54, 2.77, zs - 0.045, nom[i], { fondo: ROJO, tinta: 0xf5e6b8 });
    else pano('frente', a, b, 2.54, 2.77, zs - 0.045, 'liso', ROJO);
  }
  pano('frente', L, 8.72, 2.5, 2.54, zs - 0.012, 'liso', ROJO);
  pano('frente', L, 8.72, 3.45, 3.5, zs - 0.012, 'liso', 0xe6bb55);

  // ---------- Left pier: bare block wall ----------
  caja(L, L + 0.13, 0, 2.5, -0.1, 0, 'concreto', 0x5d5b57);
  for (let j = 1; j < 12; j++) pano('frente', 1.88, 2.55, j * 0.2, j * 0.2 + 0.015, -0.006, 'liso', 0x67645f);
  caja(2.05, 2.4, 1.35, 1.85, -0.08, 0, 'metal', 0xa5a49c);
  pano('frente', 2.1, 2.35, 1.5, 1.78, -0.086, 'liso', 0x55585a);

  // ---------- Cream roller shutter ----------
  caja(2.55, 5.18, 0, 2.5, -0.04, 0, 'metal', 0x6d6a63);
  pano('frente', 2.65, 5.08, 0.04, 2.42, -0.05, 'metal', 0xbdb7a5);
  for (let j = 0; j < 19; j++) {
    const y = 0.07 + j * 0.123;
    caja(2.65, 5.08, y, y + 0.085, -0.075, -0.04, 'metal', j < 4 ? 0xaaa594 : 0xcbc6b5);
  }
  // faint painted menu lines
  for (let j = 0; j < 6; j++) {
    const y = 1.08 + j * 0.2;
    for (let k = 0; k < 4; k++) {
      const x = 2.8 + k * 0.56;
      pano('frente', x, x + 0.34 + ((j + k) % 3) * 0.05, y, y + 0.045, -0.081, 'liso', 0x97877a);
    }
  }

  // ---------- White grille with glass behind ----------
  ventana('frente', 5.22, 6.42, 0.1, 2.45, -0.01, { vidrio: VID, marco: BLANCO, nx: 2, ny: 2, grosor: 0.06 });
  for (let i = 0; i <= 10; i++) {
    const x = 5.22 + i * 0.117;
    caja(x, x + 0.028, 0, 2.5, -0.13, -0.1, 'metal', BLANCO);
  }
  for (const y of [0.12, 0.9, 1.65, 2.4]) caja(5.2, 6.44, y, y + 0.04, -0.13, 0, 'metal', BLANCO);
  caja(5.36, 6.0, 1.42, 2.02, -0.16, -0.1, 'liso', 0xb9bdba);
  rejilla(5.4, 5.96, 1.46, 1.98, 2, 2, (a, b, c, d) => {
    pano('frente', a, b, c, d, -0.166, 'liso', 0xdadbd5);
  }, { margenX: 0.03, margenY: 0.04 });

  // ---------- Open entrance, recessed ----------
  pano('der', 0, 2.6, 0.06, 2.5, 6.455, 'liso', 0x3a332d);
  pano('izq', 0, 2.6, 0.06, 2.5, 8.545, 'liso', 0x3a332d);
  pano('frente', 6.45, 8.55, 0.06, 2.5, 2.59, 'liso', OSCURO);
  ventana('frente', 6.52, 7.5, 0.08, 2.4, 2.58, { vidrio: VID, marco: 0x33302c, nx: 2 });
  ventana('frente', 7.55, 8.5, 0.9, 2.4, 2.58, { vidrio: VID, marco: 0x33302c, nx: 2 });
  caja(6.45, 6.54, 0, 2.5, -0.1, 0.05, 'metal', BLANCO);
  caja(8.55, 8.68, 0, 2.5, -0.1, 0, 'metal', 0x4a4038);
  // folded grille leaf
  for (let i = 0; i < 6; i++) caja(6.52, 6.55, 0.06, 2.5, 0.15 + i * 0.15, 0.18 + i * 0.15, 'metal', BLANCO);
  for (const y of [0.3, 1.3, 2.3]) caja(6.5, 6.56, y, y + 0.04, 0, 0.95, 'metal', BLANCO);
  // serving counter
  caja(7.85, 8.55, 0, 0.95, 0.05, 0.65, 'ladrillo', 0x6b4f40);
  caja(7.8, 8.55, 0.95, 1.02, 0, 0.7, 'concreto', 0x9b948a);

  // ---------- LEFT BAY: set-back shed ----------
  caja(0, L, 0, 3.6, 1.9, 13, 'concreto', GRIS);
  caja(0, L, 0, 0.04, -0.1, 1.9, 'concreto', 0x7d776d);
  for (let i = 0; i < 8; i++) {
    const a = i * L / 8, b = a + L / 8, c = i % 2 ? 0x8f8d87 : 0x7f7d78;
    inclinado(a, b, 3.62, 1.9, 3.88, 7.4, 'metal', c);
    inclinado(a, b, 3.88, 7.4, 3.62, 13, 'metal', c);
  }
  cuad([0, 3.58, 1.9], [0, 3.58, 13], [0, 3.62, 13], [0, 3.88, 7.4], 'concreto', GRIS);
  cuad([0, 3.58, 1.9], [0, 3.58, 7.4], [0, 3.88, 7.4], [0, 3.62, 1.9], 'concreto', GRIS);
  // curved metal awning
  const NA = 8, pa = [];
  for (let k = 0; k <= NA; k++) {
    const t = k / NA * Math.PI / 2;
    pa.push([3.12 + 0.6 * Math.sin(t), 1.95 - 2.25 * Math.cos(t)]);
  }
  for (let k = 0; k < NA; k++) {
    const [y0, z0] = pa[k], [y1, z1] = pa[k + 1];
    cuad([0, y0, z0], [L, y0, z0], [L, y1, z1], [0, y1, z1], 'metal', 0x62676d);
    for (let i = 0; i < 4; i++) {
      const x = 0.02 + i * 0.55;
      cuad([x, y0 + 0.02, z0 - 0.01], [x + 0.05, y0 + 0.02, z0 - 0.01],
           [x + 0.05, y1 + 0.02, z1 - 0.01], [x, y1 + 0.02, z1 - 0.01], 'metal', 0x3b3f44);
    }
  }
  caja(0, L, 3.0, 3.14, -0.3, -0.22, 'metal', 0x33363a);
  caja(0, 0.08, 0, 3.05, -0.3, -0.22, 'metal', REJA);
  caja(1.66, 1.74, 0, 3.05, -0.3, -0.22, 'metal', REJA);
  // rear wall of the bay: window and leaning timber
  ventana('frente', 0.95, 1.6, 0.9, 2.5, 1.9, { vidrio: VID, marco: 0x4b4a47, nx: 2 });
  const mad = [0xb07a45, 0xc08a52, 0x9c6a3b];
  for (let i = 0; i < 3; i++) caja(0.1 + i * 0.25, 0.32 + i * 0.25, 0.04, 2.75 - i * 0.12, 1.78, 1.9, 'liso', mad[i]);
  // black street fence and gate
  for (const y of [0.12, 1.15, 2.0]) caja(0, L, y, y + 0.05, -0.28, -0.24, 'metal', REJA);
  for (let i = 0; i <= 14; i++) {
    const x = 0.09 + i * 0.112;
    caja(x, x + 0.028, 0.06, 2.18, -0.275, -0.245, 'metal', REJA);
  }
  caja(0.82, 0.89, 0, 2.25, -0.3, -0.22, 'metal', REJA);
  pano('frente', 0.89, 1.66, 0.12, 0.62, -0.25, 'metal', 0x25272a);

  // ---------- Back facade ----------
  pano('fondo', L + 0.3, L + 1.25, 0, 2.15, 13, 'metal', 0x4b4d4e);
  ventana('fondo', 4.0, 5.2, 1.2, 2.2, 12.93, { vidrio: VID, marco: 0x85857f, nx: 2 });
  ventana('fondo', 6.4, 7.6, 1.2, 2.2, 12.93, { vidrio: VID, marco: 0x85857f, nx: 2 });
}
