export const medidas = { ancho: 9.9, fondo: 17.7, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x3b3f44, MURO2 = 0x34383d, JUNTA = 0x24272a, NEGRO = 0x1b1d20;
  const VID = 0x2c363d, AMAR = 0xd79a2b, GRIS = 0x74777a;
  const W = 9.8, F = 17.6;      // solid body
  const G = 0.4;                // plane of the recessed glazing
  const yB = 5.7, yR = 7.65, H = 8.2;

  // ---- Massing ----
  caja(0, W, 0, yB, G, F, 'liso', MURO);
  caja(0, W, yB, yR, 0, F, 'liso', MURO);
  // parapet
  caja(0, W, yR, H, 0, 0.25, 'liso', MURO);
  caja(0, W, yR, H, F - 0.25, F, 'liso', MURO);
  caja(0, 0.25, yR, H, 0.25, F - 0.25, 'liso', MURO);
  caja(W - 0.25, W, yR, H, 0.25, F - 0.25, 'liso', MURO);
  // soffit of the upper band
  cuad([0, yB - 0.01, 0], [W, yB - 0.01, 0], [W, yB - 0.01, G], [0, yB - 0.01, G], 'liso', JUNTA);
  // side piers flush with the band
  caja(0, 0.35, 0, yB, 0, G, 'liso', MURO);
  caja(7.4, W, 0, yB, 0, G, 'liso', MURO);

  // ---- Roof ----
  techo(0.25, W - 0.25, 0.25, F - 0.25, yR + 0.02, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 3.6;
    caja(2.2, 4.6, yR, yR + 0.22, z, z + 1.3, 'metal', 0x55595c);
    techo(2.3, 4.5, z + 0.1, z + 1.2, yR + 0.24, 'vidrio', 0x8fa0a8);
  }
  caja(6.6, 7.8, yR, H - 0.05, 12.5, 13.5, 'metal', 0x9a9d9e);
  caja(6.6, 7.8, yR, H - 0.05, 14.2, 15.2, 'metal', 0x9a9d9e);

  // ---- Front band: panel joints ----
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, yB, H, -0.006, 'liso', JUNTA);
  }
  caja(0, W, H - 0.07, H, -0.05, 0, 'metal', NEGRO);
  caja(0, W, yB, yB + 0.06, -0.03, 0, 'metal', NEGRO);

  // ---- Round emblem and lettering ----
  const cx = 0.58, cy = 6.86;
  const disco = (r, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(0.27, -0.015, 0xb9bdc0);
  disco(0.19, -0.025, MURO2);
  disco(0.09, -0.035, 0xb9bdc0);
  aviso('frente', 0.98, 3.62, 6.45, 7.27, -0.03, 'SEA-DOO', {fondo: MURO, tinta: AMAR});
  aviso('frente', 3.82, 6.15, 6.45, 7.27, -0.03, 'can-am', {fondo: MURO, tinta: AMAR});

  // ---- Front glazing ----
  const op = (nx, ny) => ({vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: nx, ny: ny});
  // left bay
  ventana('frente', 0.35, 1.9, 3.12, 5.66, G, op(3, 1));
  ventana('frente', 0.35, 1.9, 0.12, 2.98, G, op(2, 1));
  // clerestory above the entrance portal
  ventana('frente', 1.9, 4.3, 4.72, 5.66, G, op(3, 1));
  // large right bay
  ventana('frente', 4.3, 7.4, 3.12, 5.66, G, op(5, 1));
  ventana('frente', 4.3, 7.4, 0.12, 2.98, G, op(4, 1));
  // intermediate transom and plinths
  caja(0.35, 1.9, 2.96, 3.14, 0.28, G, 'metal', NEGRO);
  caja(4.3, 7.4, 2.96, 3.14, 0.28, G, 'metal', NEGRO);
  caja(0.35, 1.9, 0, 0.14, 0.26, G, 'concreto', 0x4a4d50);
  caja(4.3, 7.4, 0, 0.14, 0.26, G, 'concreto', 0x4a4d50);

  // ---- Projecting entrance portal ----
  const P = -0.65;
  caja(1.9, 2.5, 0, 3.0, P, G, 'liso', MURO);
  caja(3.75, 4.3, 0, 3.0, P, G, 'liso', MURO);
  caja(1.9, 4.3, 3.0, 4.7, P, G, 'liso', MURO);
  cuad([2.5, 2.99, P], [3.75, 2.99, P], [3.75, 2.99, G], [2.5, 2.99, G], 'liso', JUNTA);
  caja(1.87, 4.33, 4.64, 4.72, P - 0.04, G, 'metal', NEGRO);
  pano('frente', 1.9, 4.3, 3.6, 3.62, P - 0.006, 'liso', JUNTA);
  pano('frente', 3.12, 3.14, 3.62, 4.64, P - 0.006, 'liso', JUNTA);
  // doors and street number
  ventana('frente', 2.5, 3.75, 0.02, 2.42, 0.25, op(2, 1));
  caja(2.5, 3.75, 0, 2.99, 0.26, G, 'metal', NEGRO);
  aviso('frente', 2.68, 3.57, 2.53, 2.88, 0.23, '127-77', {fondo: NEGRO, tinta: 0xd8dadb});
  caja(3.03, 3.06, 0.85, 1.5, 0.12, 0.26, 'metal', 0xa0a4a6);
  caja(3.19, 3.22, 0.85, 1.5, 0.12, 0.26, 'metal', 0xa0a4a6);

  // ---- Solid right end: joints and dark vertical post ----
  pano('frente', 7.4, W, 2.98, 3.0, -0.006, 'liso', JUNTA);
  pano('frente', 8.45, 8.47, 0.2, yB, -0.006, 'liso', JUNTA);
  caja(8.85, 9.03, 0, yB, -0.07, 0, 'metal', NEGRO);

  // ---- Display platform with horizontal-bar fence ----
  caja(7.1, W, 0, 0.22, -1.4, 0, 'concreto', 0x74746f);
  for (let i = 0; i < 9; i++) {
    const y = 0.34 + i * 0.19;
    caja(7.12, W, y, y + 0.035, -1.36, -1.32, 'metal', NEGRO);
    caja(7.12, 7.16, y, y + 0.035, -1.32, 0, 'metal', NEGRO);
  }
  for (let i = 0; i < 4; i++) {
    const x = 7.1 + i * (W - 7.17) / 3;
    caja(x, x + 0.07, 0.2, 1.98, -1.38, -1.31, 'metal', NEGRO);
  }
  caja(7.1, W, 1.93, 2.0, -1.38, -1.31, 'metal', NEGRO);
  caja(7.1, 7.17, 1.93, 2.0, -1.31, 0, 'metal', NEGRO);

  // ---- Right side facade ----
  for (let i = 1; i < 9; i++) {
    const z = i * F / 9;
    pano('der', z - 0.012, z + 0.012, yB, H, W + 0.006, 'liso', JUNTA);
  }
  pano('der', 0.01, F, yB - 0.015, yB + 0.015, W + 0.006, 'liso', JUNTA);
  aviso('der', 7.6, 12.0, 6.5, 7.3, W + 0.03, 'LOS COCHES', {fondo: MURO, tinta: 0xd9dcde});
  ventana('der', 1.5, 4.3, 2.6, 5.4, W, op(2, 1));
  caja(W, W + 0.07, 0, 5.6, 4.9, 5.1, 'metal', NEGRO);
  // service gate with slats and striped barrier
  pano('der', 11.6, 16.4, 0, 3.3, W + 0.01, 'metal', NEGRO);
  for (let i = 0; i < 10; i++) {
    const y = 0.25 + i * 0.3;
    caja(W, W + 0.04, y, y + 0.04, 11.6, 16.4, 'metal', 0x2b2e31);
  }
  caja(W, W + 0.07, 3.3, 3.42, 11.5, 16.5, 'metal', MURO2);
  for (let i = 0; i < 16; i++) {
    const z = 11.6 + i * 0.3;
    caja(W, W + 0.06, 1.12, 1.34, z, z + 0.3, 'liso', i % 2 ? NEGRO : 0xd8b765);
  }

  // ---- Left side: blank party wall with joints ----
  // (kept flush with the lot boundary)

  // ---- Back facade ----
  rejilla(0.8, 9.0, 3.6, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, op(2, 1));
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 1.2, 4.4, 0, 3.0, F + 0.01, 'metal', 0x4b4f53);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 1.2, 4.4, i * 0.3, i * 0.3 + 0.03, F + 0.02, 'metal', JUNTA);
  }
  pano('fondo', 6.6, 7.6, 0, 2.2, F + 0.01, 'metal', NEGRO);
  pano('fondo', 0, W, yB - 0.015, yB + 0.015, F + 0.006, 'liso', JUNTA);
}
