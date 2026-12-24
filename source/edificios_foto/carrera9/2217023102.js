export const medidas = { ancho: 5.9, fondo: 12.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.9, B = 12.0, H = 7.5;
  const verde = 0x86bd70, verdeOsc = 0x6fa65c, naranja = 0xb9704a, blanco = 0xe6e3da;
  const teja = 0xa9603f, tejaOsc = 0x8d4d33, vid = 0x4a5960, gris = 0xb5b0a4, reja = 0xe2e2dc;

  // Main volume
  caja(0, W, 0, H, 0, B, 'liso', verde);

  // Party walls: plain render
  pano('izq', 0, B, 0, H, 0, 'concreto', gris);
  pano('der', 0, B, 0, H, W, 'concreto', gris);

  // Ground floor: pale render and terracotta plinth
  caja(0, W, 0, 2.6, -0.05, 0, 'liso', blanco);
  caja(0, W, 0, 0.45, -0.1, 0, 'liso', naranja);

  // Terracotta bands at floor levels
  caja(0, W, 2.55, 2.8, -0.18, 0, 'ladrillo', naranja);
  caja(0, W, 5.05, 5.25, -0.14, 0, 'ladrillo', naranja);
  caja(0, W, 7.2, 7.42, -0.14, 0, 'ladrillo', naranja);

  // Edge pilasters
  caja(0, 0.16, 2.8, 7.2, -0.08, 0, 'liso', verdeOsc);
  caja(W - 0.16, W, 2.8, 7.2, -0.08, 0, 'liso', verdeOsc);

  // Ground floor: garage door
  caja(0.4, 3.0, 0, 2.3, -0.12, 0, 'metal', 0xd4d2ca);
  for (let i = 1; i < 8; i++) {
    const x = 0.4 + i * 2.6 / 8;
    caja(x - 0.015, x + 0.015, 0.06, 2.24, -0.145, -0.12, 'metal', 0xa9a79f);
  }
  caja(0.3, 3.1, 2.3, 2.42, -0.16, 0, 'liso', naranja);

  // Entrance door with fanlight
  caja(3.4, 4.3, 0, 2.05, -0.12, 0, 'metal', 0x6d4836);
  caja(3.5, 4.2, 0.2, 0.95, -0.14, -0.12, 'metal', 0x7d5642);
  caja(3.5, 4.2, 1.1, 1.9, -0.14, -0.12, 'metal', 0x7d5642);
  caja(4.1, 4.16, 0.98, 1.08, -0.18, -0.12, 'metal', 0xc9c4b0);
  ventana('frente', 3.4, 4.3, 2.08, 2.42, -0.05, {vidrio: vid, marco: blanco, grosor: 0.05});

  // Ground floor window with security bars
  ventana('frente', 4.6, 5.6, 1.0, 2.25, -0.05, {vidrio: vid, marco: blanco, nx: 2});
  caja(4.52, 5.68, 0.9, 1.0, -0.17, 0, 'liso', naranja);
  for (let i = 0; i < 6; i++) {
    const x = 4.65 + i * 0.18;
    caja(x - 0.012, x + 0.012, 1.0, 2.25, -0.15, -0.1, 'metal', reja);
  }

  // Second floor: balcony, glazed door and window
  caja(0.2, 3.3, 2.62, 2.8, -0.8, 0, 'concreto', blanco);
  caja(0.2, 3.3, 2.56, 2.64, -0.84, 0, 'liso', naranja);
  baranda('frente', 0.25, 3.25, 2.8, -0.75, {alto: 0.95, color: reja, cada: 0.14});
  baranda('izq', -0.75, 0, 2.8, 0.25, {alto: 0.95, color: reja, cada: 0.14});
  baranda('der', -0.75, 0, 2.8, 3.25, {alto: 0.95, color: reja, cada: 0.14});
  ventana('frente', 0.55, 1.45, 2.82, 4.8, 0, {vidrio: vid, marco: blanco, ny: 2});
  ventana('frente', 1.6, 2.95, 3.5, 4.8, 0, {vidrio: vid, marco: blanco, nx: 2});
  ventana('frente', 3.85, 5.35, 3.5, 4.8, 0, {vidrio: vid, marco: blanco, nx: 3});
  caja(3.75, 5.45, 3.38, 3.5, -0.14, 0, 'liso', naranja);

  // Third floor: two wide windows
  const vs = [[0.65, 2.65], [3.75, 5.35]];
  for (let i = 0; i < vs.length; i++) {
    const a = vs[i][0], b = vs[i][1];
    ventana('frente', a, b, 5.8, 7.0, 0, {vidrio: vid, marco: blanco, nx: 3});
    caja(a - 0.1, b + 0.1, 5.68, 5.8, -0.14, 0, 'liso', naranja);
  }

  // Back facade
  pano('fondo', 0, W, 0, H, B + 0.01, 'liso', 0xc9c5b8);
  for (let f = 0; f < 3; f++) {
    const y = f * 2.5;
    ventana('fondo', 3.4, 5.1, y + 1.0, y + 2.2, B + 0.01, {vidrio: vid, marco: blanco, nx: 2});
    if (f > 0) ventana('fondo', 0.8, 2.2, y + 1.0, y + 2.2, B + 0.01, {vidrio: vid, marco: blanco, nx: 2});
  }
  caja(0.9, 1.8, 0, 2.1, B, B + 0.06, 'metal', 0x8b8a84);

  // Gabled clay tile roof
  const yE = 7.55, yR = 8.7, zR = 6, zF = -0.5, zB = 12.2;
  const yF0 = yE + (yR - yE) * (0 - zF) / (zR - zF);
  const yB0 = yE + (yR - yE) * (zB - B) / (zB - zR);
  caja(0, W, 7.4, 7.55, zF, 0.05, 'liso', blanco);
  caja(0, W, 7.4, 7.55, B - 0.05, zB, 'liso', blanco);
  inclinado(0, W, yE, zF, yR, zR, 'ladrillo', teja);
  inclinado(0, W, yR, zR, yE, zB, 'ladrillo', teja);
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, H, zR], [x, yR, zR], [x, yF0, 0], 'concreto', gris);
    cuad([x, H, zR], [x, H, B], [x, yB0, B], [x, yR, zR], 'concreto', gris);
  }

  // Raised tile rows on both slopes
  const n = 20;
  for (let i = 0; i < n; i++) {
    const x = 0.06 + i * (W - 0.24) / (n - 1);
    inclinado(x, x + 0.12, yE + 0.04, zF, yR + 0.04, zR, 'liso', tejaOsc);
    inclinado(x, x + 0.12, yR + 0.04, zR, yE + 0.04, zB, 'liso', tejaOsc);
    caja(x, x + 0.12, yE - 0.03, yE + 0.04, zF, zF + 0.06, 'liso', tejaOsc);
  }
  caja(0, W, yR - 0.08, yR + 0.12, zR - 0.13, zR + 0.13, 'liso', tejaOsc);

  // Gutter downpipe
  caja(5.76, 5.84, 0.45, 7.42, -0.2, -0.05, 'metal', 0xcfccc2);
}
