export const medidas = { ancho: 9.0, fondo: 23.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIZ = 0x59606b, OSC = 0x2b2e34, NEG = 0x1c1e22, GRIS = 0x8d9095;
  const LAD = 0x7d4a3a, VID = 0x52636f, CUB = 0x6d6f72, BLA = 0xd6d6d2;

  // ---------- Main volumes (two storeys) ----------
  caja(0, 5.1, 0, 5.9, 0, 16.7, 'liso', PIZ);
  caja(5.1, 8.9, 0, 5.7, 1.5, 16.7, 'liso', PIZ);
  caja(0, 4.5, 0, 5.7, 16.7, 18.3, 'liso', GRIS);
  caja(0, 8.9, 0, 5.7, 18.3, 23.0, 'liso', GRIS);

  // Upper floor projecting over the ground floor
  caja(0, 5.1, 2.65, 5.9, -0.5, 0, 'liso', PIZ);
  // Dark band under the big window, carrying the sign
  caja(0, 5.1, 2.6, 3.3, -0.58, -0.5, 'liso', OSC);

  // ---------- Dark fascias and roof ----------
  caja(0, 5.35, 5.8, 6.25, -0.9, 16.7, 'liso', OSC);
  caja(5.35, 9.0, 5.55, 5.95, 0.35, 16.7, 'liso', OSC);
  caja(0, 5.35, 6.25, 6.31, -0.95, -0.8, 'metal', 0x44484e);
  caja(5.35, 9.0, 5.95, 6.0, 0.3, 0.45, 'metal', 0x44484e);
  techo(0.15, 5.2, -0.7, 16.6, 6.26, 'concreto', CUB);
  techo(5.4, 8.85, 0.5, 16.6, 5.96, 'concreto', CUB);
  caja(0, 4.5, 5.7, 5.9, 16.7, 18.3, 'liso', OSC);
  caja(0, 8.9, 5.7, 5.95, 18.3, 23.0, 'liso', OSC);
  techo(0.15, 8.75, 18.45, 22.85, 5.96, 'concreto', CUB);

  // ---------- Upper floor, left body: large black-framed window ----------
  caja(0.1, 3.3, 5.55, 5.8, -0.62, -0.5, 'liso', NEG);
  caja(0.1, 0.24, 3.3, 5.55, -0.62, -0.5, 'liso', NEG);
  caja(3.16, 3.3, 3.3, 5.55, -0.62, -0.5, 'liso', NEG);
  ventana('frente', 0.24, 3.16, 3.38, 5.55, -0.5, {vidrio: VID, marco: NEG, grosor: 0.08, nx: 3, ny: 1});
  // Slate cladding: fine horizontal joints
  for (let i = 0; i < 8; i++) {
    const y = 3.5 + i * 0.29;
    caja(3.32, 5.1, y, y + 0.025, -0.515, -0.5, 'liso', 0x474d57);
  }
  // Side return of the projecting body
  ventana('der', 0.15, 1.15, 3.5, 5.3, 5.1, {vidrio: VID, marco: NEG});

  // Sign
  aviso('frente', 1.75, 4.1, 2.7, 3.2, -0.6, 'ESPOSITTO', {fondo: 0x24262b, tinta: 0xe9b27a});

  // ---------- Upper floor, set-back right body with balcony ----------
  caja(5.1, 8.9, 2.65, 2.9, 0.4, 1.5, 'liso', OSC);
  baranda('frente', 5.15, 8.85, 2.9, 0.45, {alto: 0.95, color: NEG, cada: 0.14});
  baranda('der', 0.45, 1.5, 2.9, 8.85, {alto: 0.95, color: NEG, cada: 0.14});
  ventana('frente', 5.5, 7.6, 2.92, 5.2, 1.5, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  ventana('frente', 7.95, 8.65, 3.7, 5.2, 1.5, {vidrio: VID, marco: NEG});

  // ---------- Ground floor ----------
  // Brick dado and glazed front on the left body
  caja(0, 2.9, 0, 0.55, -0.1, 0, 'ladrillo', LAD);
  ventana('frente', 0.25, 2.75, 0.6, 2.4, 0, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  // Entrance
  caja(3.0, 4.9, 0, 0.12, -0.45, 0, 'concreto', 0x9a9890);
  caja(3.15, 4.15, 0.12, 2.35, -0.05, 0, 'liso', 0x4a3024);
  caja(4.0, 4.05, 0.9, 1.5, -0.1, -0.05, 'metal', 0xb8babd);
  ventana('frente', 4.25, 4.8, 0.2, 2.35, 0, {vidrio: VID, marco: NEG});
  // Right body, under the balcony
  caja(5.1, 8.9, 0, 0.45, 1.4, 1.5, 'ladrillo', LAD);
  ventana('frente', 5.45, 8.55, 0.5, 2.4, 1.5, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  // Slim posts carrying the balcony
  caja(8.72, 8.86, 0, 2.65, 0.45, 0.59, 'metal', NEG);
  caja(5.2, 5.34, 0, 2.65, 0.45, 0.59, 'metal', NEG);

  // ---------- Right side ----------
  caja(8.9, 8.94, 2.7, 2.9, 1.5, 16.7, 'liso', OSC);
  for (const z of [4.2, 8.4, 12.6]) {
    ventana('der', z, z + 1.5, 3.6, 5.0, 8.9, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- Rear light court ----------
  for (let f = 0; f < 2; f++) {
    const y = 0.9 + f * 2.8;
    ventana('fondo', 5.3, 8.1, y, y + 1.4, 16.7, {vidrio: VID, marco: BLA, nx: 3, ny: 1});
    ventana('frente', 5.3, 8.1, y, y + 1.4, 18.3, {vidrio: VID, marco: BLA, nx: 3, ny: 1});
  }

  // ---------- Back facade ----------
  rejilla(0.4, 8.5, 3.0, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.65, y1 - 0.4, 23.0, {vidrio: VID, marco: BLA, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 0.8, 3.6, 0.1, 2.35, 23.0, {vidrio: VID, marco: BLA, nx: 3, ny: 1});
  ventana('fondo', 5.8, 7.9, 0.95, 2.35, 23.0, {vidrio: VID, marco: BLA, nx: 2, ny: 1});

  // ---------- Roof: chimney with raised cap ----------
  caja(5.6, 7.1, 5.9, 7.2, 5.0, 5.9, 'concreto', 0xa9aaa6);
  caja(5.52, 7.18, 7.2, 7.3, 4.92, 5.98, 'concreto', 0x8b8c89);
  for (const x of [5.65, 6.95]) {
    for (const z of [5.05, 5.75]) {
      caja(x, x + 0.1, 7.3, 7.58, z, z + 0.1, 'metal', 0x3a3c40);
    }
  }
  caja(5.5, 7.2, 7.58, 7.7, 4.9, 6.0, 'metal', 0x4a4c50);
  // Skylight over the stairs
  caja(1.6, 3.4, 6.2, 6.5, 8.5, 10.3, 'liso', GRIS);
  techo(1.7, 3.3, 8.6, 10.2, 6.52, 'vidrio', VID);
}
