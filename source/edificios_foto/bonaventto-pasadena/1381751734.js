export const medidas = { ancho: 9.0, fondo: 24.1, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb3aa9a, BAND = 0xa79c88, BLANCO = 0xdcdad3, NEGRO = 0x1f2225;
  const PIEDRA = 0xa89c8a, VID = 0x5d6b70, MURO = 0xcfcac0, TECHO = 0xb9bdbe;

  // ---------- Main volumes ----------
  caja(0.1, 4.4, 0, 6.0, 0.75, 23.9, 'liso', MURO);          // left wing, full depth
  caja(4.4, 8.95, 0, 3.75, 2.3, 18.4, 'liso', MURO);         // right wing, recessed ground floor
  caja(4.4, 8.95, 3.75, 6.0, 1.35, 18.4, 'liso', MURO);      // right wing, upper floor

  // ---------- Left bay: garage gate, concrete band, strip window ----------
  caja(0.1, 0.42, 0, 5.75, 0.12, 0.75, 'concreto', 0x85847f);
  caja(4.1, 4.4, 0, 5.75, 0.12, 0.75, 'concreto', CON);
  caja(0.42, 4.1, 2.7, 4.1, 0.12, 0.75, 'concreto', BAND);
  caja(0.42, 4.1, 2.62, 2.7, 0.2, 0.75, 'liso', 0x5b5852);
  pano('frente', 0.42, 4.1, 0, 2.62, 0.73, 'metal', NEGRO);
  for (let i = 0; i <= 16; i++) {
    const x = 0.44 + i * 0.2255;
    caja(x, x + 0.04, 0.05, 2.6, 0.64, 0.74, 'metal', 0x34383b);
  }
  for (const y of [0.05, 0.95, 1.85, 2.5]) {
    caja(0.42, 4.1, y, y + 0.08, 0.61, 0.74, 'metal', 0x2a2d30);
  }
  caja(2.2, 2.32, 0, 2.62, 0.59, 0.74, 'metal', NEGRO);
  ventana('frente', 0.44, 2.26, 4.12, 5.72, 0.72, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.08});
  ventana('frente', 2.26, 4.08, 4.12, 5.72, 0.72, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.08});

  // ---------- Right stone-clad pier ----------
  caja(8.1, 8.95, 0, 5.75, 0.95, 2.3, 'ladrillo', PIEDRA);
  for (let i = 1; i < 19; i++) {
    pano('frente', 8.1, 8.95, i * 0.3, i * 0.3 + 0.025, 0.94, 'liso', 0x7d7365);
  }

  // ---------- Entrance: steps, raised terrace, planters ----------
  for (let i = 0; i < 5; i++) {
    caja(4.45, 6.2, 0, 0.18 * (i + 1), 1.0 + i * 0.2, 2.3, 'concreto', i % 2 ? 0x8d8880 : 0x98938a);
  }
  caja(6.2, 8.1, 0, 0.9, 1.0, 2.3, 'concreto', 0x8f897e);
  for (let i = 0; i < 2; i++) {
    const a = 6.27 + i * 0.92;
    caja(a, a + 0.84, 0.9, 1.6, 1.05, 1.42, 'liso', 0xc9b52c);
    for (let k = 0; k < 4; k++) {
      const b = a + 0.07 + k * 0.19;
      pano('frente', b, b + 0.12, 1.0, 1.5, 1.04, 'liso', 0x8c7d20);
    }
    caja(a + 0.08, a + 0.76, 1.6, 1.95, 1.12, 1.35, 'liso', 0x47602f);
  }
  baranda('der', 1.05, 2.2, 0.9, 6.21, {alto: 0.9, color: 0x59616f, cada: 0.25});

  // Ground floor glazing: door and shopfront
  pano('frente', 4.42, 8.1, 0.9, 3.75, 2.28, 'liso', 0x2b2d2e);
  ventana('frente', 4.5, 6.15, 0.92, 3.0, 2.27, {vidrio: 0x3e494d, marco: NEGRO, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 4.5, 6.15, 3.02, 3.7, 2.27, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 6.2, 8.06, 0.92, 3.0, 2.27, {vidrio: 0x46545a, marco: NEGRO, nx: 3, ny: 1, grosor: 0.09});
  ventana('frente', 6.2, 8.06, 3.02, 3.7, 2.27, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  caja(5.27, 5.31, 1.7, 2.3, 2.16, 2.28, 'metal', 0xb5b7b8);

  // Sign band
  caja(4.4, 8.1, 3.75, 4.35, 1.0, 1.4, 'concreto', 0xa19c91);
  aviso('frente', 6.0, 7.45, 3.83, 4.27, 0.98, 'CASA', {fondo: 0xa19c91, tinta: 0x5a4a30});
  caja(7.53, 7.98, 3.84, 4.26, 0.96, 1.02, 'liso', 0xb88a45);
  pano('frente', 7.64, 7.87, 3.94, 4.16, 0.95, 'liso', 0xe2cfa0);

  // Upper floor windows
  ventana('frente', 4.45, 6.35, 4.37, 5.74, 1.33, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 6.35, 8.08, 4.37, 5.74, 1.33, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.09});

  // ---------- Roof fascia and eaves ----------
  caja(0.1, 4.4, 5.75, 6.32, 0.12, 0.9, 'liso', BLANCO);
  caja(4.4, 8.95, 5.75, 6.32, 0.95, 1.6, 'liso', BLANCO);
  caja(0.1, 4.4, 6.32, 6.38, 0.12, 0.35, 'metal', 0x8f9496);
  caja(4.4, 8.95, 6.32, 6.38, 0.95, 1.18, 'metal', 0x8f9496);

  // ---------- Ribbed light metal roof ----------
  caja(0.1, 4.4, 6.0, 6.2, 0.9, 23.9, 'metal', TECHO);
  caja(4.4, 8.95, 6.0, 6.2, 1.6, 18.4, 'metal', TECHO);
  for (let i = 0; i < 10; i++) {
    const x = 0.3 + i * 0.43;
    caja(x, x + 0.09, 6.2, 6.27, 0.9, 23.7, 'metal', 0xd3d6d6);
  }
  for (let i = 0; i < 10; i++) {
    const x = 4.65 + i * 0.44;
    caja(x, x + 0.09, 6.2, 6.27, 1.6, 18.2, 'metal', 0xd3d6d6);
  }
  // Side and rear parapets
  caja(0.1, 0.24, 6.0, 6.4, 0.9, 23.9, 'liso', BLANCO);
  caja(8.81, 8.95, 6.0, 6.4, 1.6, 18.4, 'liso', BLANCO);
  caja(0.1, 4.4, 6.0, 6.4, 23.76, 23.9, 'liso', BLANCO);
  caja(4.4, 8.95, 6.0, 6.4, 18.26, 18.4, 'liso', BLANCO);
  caja(4.26, 4.4, 6.0, 6.4, 18.4, 23.9, 'liso', BLANCO);

  // Set-back rooftop room and blue water tank
  caja(0.9, 4.2, 6.15, 7.75, 10, 15.5, 'liso', 0xd9d8d2);
  caja(0.8, 4.3, 7.75, 7.9, 9.9, 15.6, 'concreto', 0xa9a7a1);
  ventana('frente', 1.2, 3.9, 6.75, 7.5, 9.99, {vidrio: VID, marco: 0x4a4d4f, nx: 4, ny: 1});
  ventana('der', 11, 13, 6.75, 7.5, 4.21, {vidrio: VID, marco: 0x4a4d4f, nx: 2, ny: 1});
  caja(2.7, 3.8, 7.9, 8.75, 10.4, 11.5, 'liso', 0x4f7fa6);
  caja(2.85, 3.65, 8.75, 8.9, 10.55, 11.35, 'liso', 0x426d91);

  // ---------- Rear facades and patio side ----------
  ventana('fondo', 0.7, 2.2, 3.9, 5.3, 23.91, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('fondo', 2.6, 4.0, 3.9, 5.3, 23.91, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('fondo', 0.7, 2.6, 1.0, 2.4, 23.91, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  pano('fondo', 3.0, 3.9, 0, 2.2, 23.92, 'metal', 0x4b4f51);
  ventana('fondo', 4.9, 6.6, 3.9, 5.3, 18.41, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('fondo', 7.0, 8.6, 3.9, 5.3, 18.41, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('fondo', 5.2, 8.3, 0.1, 2.4, 18.41, {vidrio: VID, marco: 0x3a3d3f, nx: 4, ny: 1});
  ventana('der', 19.4, 20.9, 3.9, 5.3, 4.41, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('der', 21.6, 23.1, 3.9, 5.3, 4.41, {vidrio: VID, marco: 0x3a3d3f, nx: 2, ny: 1});
  ventana('der', 20.2, 22.4, 1.0, 2.4, 4.41, {vidrio: VID, marco: 0x3a3d3f, nx: 3, ny: 1});
}
