export const medidas = { ancho: 18.4, fondo: 32.2, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x24398c, AZUL2 = 0x2d489f, AZULOSC = 0x1c2d72;
  const LIMA = 0xbac163, LIMA2 = 0xadb45a, JUNTA = 0x868c42, LOGO = 0x85801f;
  const GRIS = 0x50555c, GRISOSC = 0x3f444a, MURO = 0x8b8c88, CUB = 0x74746f;
  const VID = 0x46525a, MARCO = 0xa3abb2;

  // ---------- Main volumes ----------
  const H = 8.8, ZF = 0.9, ZM = 17, HB = 5.6;
  caja(0.1, 8.9, 0, 8.4, 1.05, ZM, 'concreto', GRIS);
  caja(8.9, 18.28, 0, 8.4, 0.9, ZM, 'concreto', MURO);
  caja(0.1, 18.28, 0, HB, ZM, 31.85, 'concreto', MURO);
  techo(0.35, 18.0, 1.3, ZM - 0.25, 8.42, 'concreto', CUB);
  techo(0.35, 18.0, ZM, 31.6, HB + 0.02, 'concreto', CUB);

  // Parapets, front volume
  caja(0.1, 0.35, 8.4, H, 1.05, ZM, 'concreto', GRIS);
  caja(18.03, 18.28, 8.4, H, 0.9, ZM, 'concreto', MURO);
  caja(0.35, 18.03, 8.4, H, ZM - 0.25, ZM, 'concreto', MURO);
  // Parapets, rear volume
  caja(0.1, 0.35, HB, HB + 0.4, ZM, 31.85, 'concreto', GRISOSC);
  caja(18.03, 18.28, HB, HB + 0.4, ZM, 31.85, 'concreto', MURO);
  caja(0.35, 18.03, HB, HB + 0.4, 31.6, 31.85, 'concreto', MURO);

  // ---------- Blue facade (left) ----------
  caja(0.02, 8.9, 0, H, ZF, 1.05, 'liso', AZUL);
  caja(0.02, 8.86, H - 0.22, H, ZF - 0.12, ZF, 'liso', AZUL2);
  caja(0.02, 8.86, H - 0.02, H + 0.04, ZF - 0.12, 1.3, 'liso', AZUL2);
  // Projecting ledge between storeys
  caja(0.02, 8.86, 3.92, 4.12, ZF - 0.42, ZF, 'liso', AZUL2);
  caja(0.02, 8.86, 3.8, 3.92, ZF - 0.28, ZF, 'liso', AZULOSC);
  // Faint outlines of the blocked upper openings
  for (const x of [2.55, 2.95, 6.1]) {
    pano('frente', x, x + 0.03, 4.15, 6.25, ZF - 0.015, 'liso', AZULOSC);
  }
  pano('frente', 0.5, 8.4, 6.25, 6.28, ZF - 0.015, 'liso', AZULOSC);
  // Shop windows
  ventana('frente', 0.5, 4.4, 0.32, 2.95, ZF, {vidrio: VID, marco: MARCO, grosor: 0.08});
  ventana('frente', 4.78, 8.55, 0.32, 2.95, ZF, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 2});
  caja(0.02, 8.88, 0, 0.18, ZF - 0.05, ZF, 'liso', AZULOSC);

  // ---------- Blue ground floor below the yellow box ----------
  caja(8.9, 18.28, 0, 3.02, 0.12, 0.9, 'liso', AZUL);
  ventana('frente', 11.2, 15.4, 0.28, 2.95, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.08});
  ventana('frente', 16.3, 18.2, 0.28, 2.95, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(8.9, 18.28, 0, 0.16, 0.07, 0.12, 'liso', AZULOSC);
  aviso('frente', 9.25, 10.85, 1.5, 2.15, 0.09, 'QENZE', {fondo: AZUL, tinta: 0xdde0ea});
  aviso('frente', 15.5, 16.2, 1.35, 1.8, 0.09, 'NOLSY', {fondo: AZUL, tinta: 0x10152e});

  // ---------- Projecting yellow-green box with sloping top ----------
  const X0 = 8.86, X1 = 18.3, Y0 = 3.0, YB = 8.9, YT = 9.97, ZY = -1.0, ZB = 0.95;
  caja(X0, X1, Y0, YB, ZY, ZB, 'liso', LIMA);
  pano('frente', X0, X1, YB, YT, ZY, 'liso', LIMA);
  cuad([X0, YB, ZB], [X1, YB, ZB], [X1, YT, ZY], [X0, YT, ZY], 'liso', LIMA2);
  cuad([X0, YB, ZB], [X0, YB, ZY], [X0, YT, ZY], [X0, YT, ZY], 'liso', LIMA);
  cuad([X1, YB, ZB], [X1, YB, ZY], [X1, YT, ZY], [X1, YT, ZY], 'liso', LIMA);
  // Trim along the upper and lower edges
  caja(X0, X1, YT - 0.05, YT + 0.02, ZY - 0.03, ZY + 0.03, 'metal', JUNTA);
  caja(X0, X1, Y0, Y0 + 0.05, ZY - 0.02, ZY, 'metal', JUNTA);

  // Panel joints
  const filas = [4.15, 5.4, 6.65, 7.9, 9.15];
  for (const y of filas) {
    pano('frente', X0, X1, y - 0.018, y + 0.018, ZY - 0.012, 'liso', JUNTA);
    const zFin = y > YB ? 0.45 : ZB;
    pano('izq', ZY, zFin, y - 0.018, y + 0.018, X0 - 0.012, 'liso', JUNTA);
  }
  const bordes = [Y0, 4.15, 5.4, 6.65, 7.9, 9.15, YT];
  for (let i = 0; i < 6; i++) {
    for (let x = X0 + 1.5 + (i % 3) * 0.95; x < X1 - 0.3; x += 2.9) {
      pano('frente', x, x + 0.018, bordes[i], bordes[i + 1], ZY - 0.01, 'liso', 0xa2a951);
    }
  }

  // Logo remains: house outline and the first letter.
  // The rest of the sign continues on the neighbouring lot.
  const zl = ZY - 0.025;
  const trazo = (a, b, c, d) => cuad(
    [a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', LOGO);
  trazo([16.0, 4.3], [16.26, 4.3], [16.26, 7.42], [16.0, 7.55]);
  trazo([16.26, 4.3], [17.75, 4.3], [17.75, 4.56], [16.26, 4.56]);
  trazo([16.0, 7.55], [16.26, 7.38], [18.28, 8.17], [18.28, 8.44]);
  trazo([16.8, 5.1], [17.08, 5.1], [17.08, 6.9], [16.8, 6.9]);
  trazo([17.82, 5.1], [18.1, 5.1], [18.1, 6.9], [17.82, 6.9]);
  trazo([17.08, 6.9], [17.08, 6.4], [17.82, 5.1], [17.82, 5.6]);

  // ---------- Left side: dark grey wall with mural ----------
  for (const y of [3.4, 6.1]) {
    pano('izq', 1.05, ZM, y - 0.02, y + 0.02, 0.085, 'liso', GRISOSC);
  }
  for (let z = 4; z < ZM; z += 3.2) {
    pano('izq', z, z + 0.03, 3.4, H, 0.085, 'liso', GRISOSC);
  }
  pano('izq', 1.05, 14.5, 0.05, 2.5, 0.08, 'liso', 0x77848a);
  const mancha = (z, y, rz, ry, x, col) => {
    const a = rz * 0.5, b = ry * 0.45;
    cuad([x, y - ry, z - a], [x, y - ry, z + a], [x, y - b, z + rz], [x, y - b, z - rz], 'liso', col);
    cuad([x, y - b, z - rz], [x, y - b, z + rz], [x, y + b, z + rz], [x, y + b, z - rz], 'liso', col);
    cuad([x, y + b, z - rz], [x, y + b, z + rz], [x, y + ry, z + a], [x, y + ry, z - a], 'liso', col);
  };
  const cols = [0xaebdc0, 0x8fa6ad, 0xc3c8c4, 0x59666d, 0x9fb4b5];
  for (let i = 0; i < 15; i++) {
    const z = 1.95 + i * 0.86;
    const y = 1.5 + ((i * 7) % 5) * 0.32;
    const r = 0.52 + ((i * 3) % 4) * 0.08;
    mancha(z, y, r, r * 1.1, 0.066 - (i % 2) * 0.007, cols[i % 5]);
    mancha(z + 0.12, y + 0.05, r * 0.6, r * 0.65, 0.05, cols[(i + 3) % 5]);
    mancha(z - 0.1, y - 0.75, 0.28, 0.24, 0.043, i % 3 === 0 ? 0xa33a3c : 0x343c43);
    mancha(z + 0.15, y + 0.1, 0.13, 0.16, 0.036, i % 4 === 1 ? 0xb04446 : 0x2d343a);
  }
  mancha(3.0, 3.25, 0.65, 0.75, 0.058, 0xa9b0ad);
  mancha(6.8, 3.0, 0.8, 0.6, 0.058, 0x9ba5a5);
  mancha(6.6, 1.75, 0.75, 0.32, 0.029, 0xb23c40);

  // ---------- Right side: plain party wall ----------
  for (let z = 5; z < 31; z += 5) {
    const h = z < ZM ? H : HB + 0.4;
    pano('der', z, z + 0.05, 0, h, 18.292, 'liso', 0x777873);
  }

  // ---------- Back ----------
  for (const x of [1.6, 5.2, 11.4, 15.0]) {
    ventana('fondo', x, x + 1.9, 3.3, 4.6, 31.85, {vidrio: VID, marco: 0x6c7175, nx: 2});
  }
  caja(7.8, 10.6, 0, 2.8, 31.85, 31.9, 'metal', 0x5b6065);
  for (let y = 0.4; y < 2.8; y += 0.4) {
    pano('fondo', 7.85, 10.55, y, y + 0.03, 31.915, 'metal', 0x43474b);
  }
  // Windows above the lower rear roof
  for (const x of [3.0, 8.2, 13.4]) {
    ventana('fondo', x, x + 2.0, 6.7, 7.8, ZM, {vidrio: VID, marco: 0x6c7175, nx: 2});
  }

  // ---------- Roof details ----------
  caja(0.4, 1.15, 8.4, 9.2, 2.2, 3.1, 'ladrillo', 0x5b4a43);
  caja(0.36, 1.2, 9.2, 9.28, 2.15, 3.15, 'concreto', 0x4a4643);
  caja(5.2, 6.0, 8.4, 9.05, 2.4, 3.2, 'ladrillo', 0x5b4a43);
  caja(4.0, 5.6, 8.4, 9.2, 10.5, 12.0, 'metal', 0x9a9d9e);
  caja(12.5, 14.3, 8.4, 9.3, 9.5, 11.0, 'metal', 0x8e9293);
  rejilla(2.5, 16, 19.5, 29, 3, 2, (a0, a1, b0, b1) => {
    const x = (a0 + a1) / 2, z = (b0 + b1) / 2;
    caja(x - 0.7, x + 0.7, HB, HB + 0.3, z - 1, z + 1, 'metal', 0x90979a);
    techo(x - 0.6, x + 0.6, z - 0.9, z + 0.9, HB + 0.32, 'vidrio', 0x7d8f98);
  });
}
