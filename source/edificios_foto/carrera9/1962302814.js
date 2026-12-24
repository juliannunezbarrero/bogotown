export const medidas = { ancho: 14, fondo: 21.7, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5239, LAD2 = 0x7f412d, BLA = 0xd9d6cc, GRIS = 0xb9b8b2;
  const TEJA = 0x96664c, TEJA2 = 0xab7a5d, MAD = 0x4a3529, VID = 0x35424a, OSC = 0x3a2c25;

  // Tiled slope with raised rows of clay tiles
  function tejado(x0, x1, y0, z0, y1, z1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.36), w = (x1 - x0) / n, h = 0.08;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.15, b = x0 + (i + 1) * w - w * 0.15, m = (a + b) / 2;
      const c = i % 3 === 1 ? 0x8b5a43 : TEJA2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', TEJA);
    }
  }

  // ---------- Main volumes ----------
  caja(0, 14, 0, 6.1, 0, 0.3, 'ladrillo', LAD);
  caja(0, 14, 0, 6.1, 0.3, 16, 'liso', BLA);
  caja(1, 14, 6.1, 8.75, 1.3, 12.7, 'liso', BLA);
  caja(0, 1, 6.1, 6.95, 1.3, 1.5, 'liso', BLA);

  // ---------- Ground floor ----------
  caja(0, 14, 0, 0.35, -0.06, 0, 'concreto', 0x77706a);
  caja(0, 14, 3.1, 3.28, -0.08, 0, 'ladrillo', LAD2);
  ventana('frente', 0.8, 4.3, 1.1, 2.6, 0, {vidrio: VID, marco: OSC, nx: 4});
  for (let i = 0; i <= 14; i++){
    const x = 0.85 + i * 0.24;
    caja(x, x + 0.03, 1.1, 2.6, -0.1, 0, 'metal', 0x2b2523);
  }
  // entrance door
  caja(5.4, 7.0, 0, 2.6, -0.07, 0, 'liso', MAD);
  caja(5.52, 6.4, 0.05, 2.5, -0.11, -0.07, 'liso', 0x6a4630);
  caja(6.25, 6.31, 1.0, 1.3, -0.15, -0.11, 'metal', 0xb0a070);
  ventana('frente', 6.45, 6.95, 0.4, 2.5, -0.07, {vidrio: VID, marco: MAD, grosor: 0.05});
  // garage door
  caja(8.0, 12.9, 0, 2.65, -0.06, 0, 'liso', OSC);
  for (let i = 0; i < 4; i++){
    const a = 8.1 + i * 1.18;
    caja(a, a + 1.13, 0.05, 2.55, -0.1, -0.06, 'liso', 0x5b4030);
    for (let j = 1; j < 5; j++) pano('frente', a, a + 1.13, j * 0.5, j * 0.5 + 0.03, -0.105, 'liso', OSC);
  }

  // ---------- Second floor: two wide window groups with brick between ----------
  ventana('frente', 0.6, 2.85, 4.45, 5.95, 0, {vidrio: VID, marco: OSC, nx: 3});
  ventana('frente', 3.0, 5.0, 4.45, 5.95, 0, {vidrio: VID, marco: OSC, nx: 3});
  ventana('frente', 7.7, 9.9, 4.45, 5.95, 0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 10.05, 13.0, 4.45, 5.95, 0, {vidrio: 0x59645f, marco: OSC, nx: 3});
  caja(0.5, 5.1, 4.33, 4.45, -0.12, 0, 'ladrillo', LAD2);
  caja(7.6, 13.1, 4.33, 4.45, -0.12, 0, 'ladrillo', LAD2);
  // pale curtains seen in the left windows
  for (const a of [0.7, 2.25, 3.1, 4.45])
    pano('frente', a, a + 0.42, 4.55, 5.85, -0.03, 'liso', 0xc9c4b2);

  // ---------- Lower tiled roof ----------
  tejado(0, 14, 6.15, -0.7, 6.95, 1.3);
  caja(0, 14, 6.0, 6.15, -0.7, -0.62, 'liso', MAD);
  cuad([0, 6.05, -0.65], [14, 6.05, -0.65], [14, 6.05, 0], [0, 6.05, 0], 'liso', MAD);
  for (let i = 0; i < 15; i++){
    const x = 0.05 + i * 0.985;
    caja(x, x + 0.1, 5.95, 6.05, -0.6, 0, 'liso', OSC);
  }
  for (const x of [0, 14])
    cuad([x, 6.1, 0], [x, 6.43, 0], [x, 6.95, 1.3], [x, 6.1, 1.3], 'liso', BLA);

  // ---------- Set-back third floor ----------
  ventana('frente', 1.25, 2.5, 7.2, 8.4, 1.3, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  ventana('frente', 3.9, 6.4, 7.2, 8.4, 1.3, {vidrio: VID, marco: 0x5a4a40, nx: 3});
  ventana('frente', 7.6, 10.1, 7.2, 8.4, 1.3, {vidrio: VID, marco: 0x5a4a40, nx: 3});
  ventana('frente', 10.5, 12.0, 7.2, 8.4, 1.3, {vidrio: VID, marco: 0x5a4a40, nx: 2});

  // ---------- Main gabled tile roof ----------
  tejado(0.7, 14, 8.6, 0.6, 10, 7);
  tejado(0.7, 14, 8.6, 13.4, 10, 7);
  caja(0.7, 14, 9.94, 10.12, 6.88, 7.12, 'liso', TEJA2);
  caja(0.7, 14, 8.46, 8.62, 0.6, 0.68, 'liso', MAD);
  caja(0.7, 14, 8.46, 8.62, 13.32, 13.4, 'liso', MAD);
  cuad([0.7, 8.52, 0.65], [14, 8.52, 0.65], [14, 8.52, 1.3], [0.7, 8.52, 1.3], 'liso', MAD);
  cuad([0.7, 8.52, 12.7], [14, 8.52, 12.7], [14, 8.52, 13.35], [0.7, 8.52, 13.35], 'liso', MAD);
  for (const x of [1, 14])
    cuad([x, 8.75, 1.3], [x, 10, 7], [x, 8.75, 12.7], [x, 8.75, 7], 'liso', BLA);

  // ---------- White rooftop block and tank ----------
  caja(1.6, 5.0, 9.0, 11.2, 7.2, 10.2, 'liso', 0xcfcec8);
  caja(1.52, 5.08, 11.2, 11.3, 7.12, 10.28, 'concreto', GRIS);
  caja(3.7, 4.4, 11.3, 11.6, 8.0, 8.7, 'liso', 0x25282b);
  caja(3.85, 4.25, 11.6, 11.7, 8.15, 8.55, 'liso', 0x25282b);
  ventana('der', 8.1, 9.3, 10.2, 10.9, 5.0, {vidrio: VID, marco: 0x5a4a40});

  // ---------- Left side, third floor ----------
  ventana('izq', 4, 5.4, 7.2, 8.3, 1, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  ventana('izq', 8.6, 10, 7.2, 8.3, 1, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  techo(0, 1, 1.5, 16, 6.12, 'concreto', 0x8d8a84);

  // ---------- Back: terrace, windows and walled patio ----------
  techo(1, 14, 12.7, 16, 6.12, 'concreto', 0x8d8a84);
  baranda('fondo', 0, 14, 6.1, 15.9, {alto: 1, color: 0x3a3a3a, cada: 0.3});
  ventana('fondo', 2, 4.4, 7.1, 8.3, 12.7, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  ventana('fondo', 6.2, 8.4, 6.15, 8.3, 12.7, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  ventana('fondo', 10.2, 12.6, 7.1, 8.3, 12.7, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  rejilla(0.6, 13.4, 3.9, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, {vidrio: VID, marco: 0x5a4a40, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.2, 4.8, 0.9, 2.5, 16, {vidrio: VID, marco: 0x5a4a40, nx: 3});
  ventana('fondo', 6.5, 11.5, 0.1, 2.5, 16, {vidrio: VID, marco: 0x5a4a40, nx: 4});
  caja(0, 14, 0, 0.08, 16, 21.7, 'concreto', 0x8a867e);
  caja(0, 0.2, 0, 2.8, 16, 21.7, 'liso', BLA);
  caja(13.8, 14, 0, 2.8, 16, 21.7, 'liso', BLA);
  caja(0.2, 13.8, 0, 2.8, 21.5, 21.7, 'ladrillo', LAD);
}
