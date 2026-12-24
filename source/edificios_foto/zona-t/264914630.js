export const medidas = { ancho: 10, fondo: 15, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd8d3c6, blanco = 0xe4e1d8, gris = 0x8f8c85, oscuro = 0x25262a;
  const vid = 0x59656c, vidOsc = 0x2b3238, marcoB = 0xd9d7d0, beige = 0xb39b78;

  // ---------- Main volumes ----------
  caja(0, 10, 4.6, 6.9, 0, 14.9, 'liso', crema);
  caja(0, 5.6, 0, 4.6, 0.5, 14.9, 'liso', crema);
  caja(5.6, 10, 0, 4.6, 3.2, 14.9, 'liso', crema);
  caja(5.6, 8, 0, 2.1, 0.4, 3.2, 'liso', crema);

  // Piers framing the recessed ground floors
  caja(0, 0.38, 0, 4.6, 0, 0.5, 'liso', blanco);
  caja(5.5, 5.88, 0, 4.6, 0.05, 0.6, 'liso', blanco);
  caja(9.62, 10, 0, 4.6, 0, 3.2, 'liso', blanco);
  caja(5.6, 5.75, 2.1, 4.6, 0.6, 3.2, 'liso', blanco);

  // ---------- Mosaic band ----------
  caja(0, 10, 4.6, 5.5, -0.12, 0, 'liso', 0xdedacd);
  caja(0, 10, 4.52, 4.62, -0.17, 0.05, 'concreto', gris);
  caja(0, 10, 5.48, 5.57, -0.18, 0, 'concreto', 0xb8b3a7);
  const tonos = [0xf0ede4, 0xc8b99c, 0xe8e3d6, 0xa98f6d, 0xd3d0c8, 0xf3f0e8, 0x9b9a96, 0xdccbb0, 0xb9784f, 0xe9e6de, 0x77736c];
  rejilla(0.04, 9.96, 4.65, 5.46, 44, 6, (a0, a1, y0, y1, i, j) => {
    const h = (i * 37 + j * 53 + i * j * 11 + i * i * 7) % 29;
    if (h > 21) return;
    const w = a1 - a0, k = y1 - y0;
    pano('frente', a0 + w * 0.06 * (h % 3), a1 - w * 0.08 * (h % 4), y0 + k * 0.07 * (h % 3), y1 - k * 0.1, -0.13, 'liso', tonos[h % 11]);
  }, {margenX: 0, margenY: 0});
  aviso('frente', 3.9, 6.3, 4.7, 5.42, -0.15, 'Carvajal', {fondo: 0xe8e5dc, tinta: 0x202024});

  // ---------- Upper floor windows ----------
  ventana('frente', 0.4, 2.9, 5.6, 6.6, 0, {vidrio: vid, marco: marcoB, nx: 3, ny: 1});
  ventana('frente', 3.05, 5.5, 5.6, 6.6, 0, {vidrio: vid, marco: marcoB, nx: 3, ny: 1});
  ventana('frente', 5.85, 9.75, 5.6, 6.6, 0, {vidrio: 0x7d8a8e, marco: marcoB, nx: 4, ny: 1});
  caja(5.55, 5.8, 5.55, 6.75, -0.07, 0, 'liso', blanco);

  // ---------- Cornice and roof ----------
  caja(0, 10, 6.78, 6.98, -0.38, 0.1, 'concreto', 0xc3bcac);
  caja(0, 10, 6.98, 7.08, -0.44, 0.2, 'concreto', 0x6f6c66);
  caja(0, 0.2, 6.9, 7.15, 0.2, 14.9, 'concreto', gris);
  caja(9.8, 10, 6.9, 7.15, 0.2, 14.9, 'concreto', gris);
  caja(0.2, 9.8, 6.9, 7.15, 14.7, 14.9, 'concreto', gris);
  techo(0.2, 9.8, 0.2, 14.7, 6.93, 'concreto', 0x7d7a74);
  for (let i = 1; i < 12; i++) caja(0.2, 9.8, 6.9, 6.97, 0.2 + i * 1.2, 0.27 + i * 1.2, 'concreto', 0x696761);
  // Low water tanks
  for (const [cx, cz] of [[8.6, 2.2], [1.6, 2.4]]) {
    caja(cx - 0.5, cx + 0.5, 6.9, 7.68, cz - 0.22, cz + 0.22, 'liso', 0x4c4e50);
    caja(cx - 0.22, cx + 0.22, 6.9, 7.68, cz - 0.5, cz + 0.5, 'liso', 0x4c4e50);
    caja(cx - 0.38, cx + 0.38, 6.9, 7.8, cz - 0.38, cz + 0.38, 'liso', 0x55575a);
  }
  caja(5, 6.6, 6.9, 7.3, 8, 9.6, 'concreto', gris);
  techo(5.1, 6.5, 8.1, 9.5, 7.32, 'vidrio', 0x84949a);

  // ---------- Main-level shops (left) ----------
  caja(0, 5.88, 1.85, 2.1, -0.15, 0.55, 'concreto', 0x9b978e);
  caja(5.88, 8, 1.85, 2.1, -0.15, 0.55, 'concreto', 0x9b978e);
  pano('frente', 0.38, 5.5, 2.1, 4.6, 0.49, 'liso', 0x3a3431);
  ventana('frente', 0.5, 2.75, 2.2, 4.3, 0.49, {vidrio: vidOsc, marco: 0x34302e, nx: 2, ny: 1});
  ventana('frente', 2.85, 3.65, 2.12, 4.3, 0.49, {vidrio: vidOsc, marco: marcoB, nx: 1, ny: 2});
  ventana('frente', 3.75, 5.4, 2.2, 4.3, 0.49, {vidrio: vidOsc, marco: 0x34302e, nx: 2, ny: 1});
  aviso('frente', 0.62, 2.62, 2.3, 2.72, 0.42, 'TRAJES DE NOVIO SMOKING - SASTRES', {fondo: 0x24282b, tinta: 0xe6e3da});
  aviso('frente', 3.85, 5.0, 2.12, 2.72, 0.41, 'CARVAJAL SASTRERÍA', {fondo: 0xe2e2df, tinta: 0x333333});

  // Black awnings
  for (const [a, b] of [[0.42, 2.95], [3.5, 5.48]]) {
    inclinado(a, b, 3.95, -0.75, 4.52, 0.49, 'liso', oscuro);
    pano('frente', a, b, 3.75, 3.95, -0.75, 'liso', 0x1c1d20);
    for (const x of [a, b]) {
      cuad([x, 3.75, -0.75], [x, 3.95, -0.75], [x, 4.52, 0.49], [x, 3.75, 0.49], 'liso', oscuro);
    }
  }

  // ---------- Semi-basement shop windows ----------
  pano('frente', 0.38, 5.5, 0, 1.85, 0.49, 'liso', 0xb9b5aa);
  caja(0.38, 5.5, 0, 0.2, 0.38, 0.5, 'concreto', 0x55534f);
  ventana('frente', 0.5, 2.6, 0.22, 1.8, 0.49, {vidrio: 0x46545a, marco: marcoB, nx: 3, ny: 1});
  ventana('frente', 2.75, 3.55, 0.05, 1.8, 0.49, {vidrio: vidOsc, marco: 0x3b3b3d});
  ventana('frente', 3.7, 5.4, 0.22, 1.8, 0.49, {vidrio: 0x46545a, marco: 0x4b4540, nx: 2, ny: 1});

  // White gridded windows under the porch
  caja(5.88, 8, 0, 0.45, 0.28, 0.4, 'concreto', gris);
  ventana('frente', 6.0, 6.95, 0.6, 1.72, 0.4, {vidrio: vidOsc, marco: 0xe5e5e0, nx: 3, ny: 3});
  ventana('frente', 7.05, 7.85, 0.6, 1.72, 0.4, {vidrio: vidOsc, marco: 0xe5e5e0, nx: 3, ny: 3});

  // ---------- Recessed entrance porch ----------
  // Brick planter with sword-like plants
  caja(5.88, 7.95, 2.1, 2.7, 0.05, 0.65, 'ladrillo', beige);
  caja(5.85, 8, 2.68, 2.76, 0, 0.7, 'concreto', 0xb5ac9b);
  for (let i = 0; i < 16; i++) {
    const x = 6.02 + i * 0.115, h = 0.6 + ((i * 7) % 5) * 0.1, z = 0.25 + (i % 3) * 0.1;
    const d = ((i * 3) % 5 - 2) * 0.03;
    cuad([x, 2.74, z], [x + 0.09, 2.74, z], [x + 0.06 + d, 2.76 + h, z + 0.04], [x + 0.03 + d, 2.76 + h, z + 0.04], 'liso', i % 2 ? 0x4f6844 : 0x6d8058);
  }
  // Back wall of the porch
  pano('frente', 5.75, 7.2, 2.1, 4.6, 3.18, 'liso', blanco);
  pano('frente', 8.95, 9.62, 2.1, 4.6, 3.18, 'ladrillo', beige);
  ventana('frente', 7.2, 8.05, 2.12, 4.05, 3.18, {vidrio: 0x20262a, marco: 0x4a4038});
  ventana('frente', 8.05, 8.95, 2.12, 4.05, 3.18, {vidrio: 0x3a4145, marco: 0x4a4038});
  ventana('frente', 7.2, 8.95, 4.1, 4.5, 3.18, {vidrio: 0x9caaae, marco: marcoB, nx: 5, ny: 1});
  caja(8.0, 8.06, 2.95, 3.25, 3.06, 3.2, 'metal', 0xb8b8b4);
  caja(6.2, 6.5, 3.2, 3.8, 3.13, 3.2, 'liso', 0x55534f);
  // Brick lining on the right side of the porch
  pano('izq', 0.4, 3.2, 2.1, 4.6, 9.61, 'ladrillo', beige);
  // Porch ceiling light
  caja(7.6, 8.0, 4.54, 4.6, 1.6, 2.0, 'liso', 0xf2efe4);

  // Stairs
  for (let i = 0; i < 11; i++) {
    caja(8, 9.62, i * 0.19, (i + 1) * 0.19, -1 + i * 0.28, 3.2, 'concreto', i % 2 ? 0xa5a198 : 0xaeaaa1);
  }
  // Sloping parapets on both sides of the stairs
  const perfil = [[-1.1, 0.5], [-0.6, 0.75], [-0.1, 1.25], [0.3, 1.9], [0.7, 2.7]];
  for (const [x0, x1] of [[7.88, 8.02], [9.6, 9.74]]) {
    for (let i = 0; i < 4; i++) {
      const [z0, y0] = perfil[i], [z1, y1] = perfil[i + 1];
      for (const x of [x0, x1]) cuad([x, 0, z0], [x, 0, z1], [x, y1, z1], [x, y0, z0], 'liso', 0xcac4b7);
      cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'concreto', 0x9b978e);
    }
    pano('frente', x0, x1, 0, 0.5, -1.1, 'liso', 0xcac4b7);
  }

  // ---------- Party walls and rear facade (inferred) ----------
  for (const [cara, p] of [['izq', 0], ['der', 10]]) {
    pano(cara, 0.5, 14.9, 0, 0.35, p, 'concreto', 0x8a867d);
  }
  for (let k = 0; k < 3; k++) {
    const a = 0.8 + k * 3;
    ventana('fondo', a, a + 2.3, 5.4, 6.5, 14.9, {vidrio: vid, marco: marcoB, nx: 3, ny: 1});
    if (k < 2) ventana('fondo', a, a + 2.3, 2.8, 4.1, 14.9, {vidrio: vid, marco: marcoB, nx: 3, ny: 1});
  }
  ventana('fondo', 7.2, 8.2, 0.05, 2.15, 14.9, {vidrio: vidOsc, marco: 0x55534f});
  ventana('fondo', 0.8, 3.1, 0.8, 1.8, 14.9, {vidrio: vid, marco: marcoB, nx: 3, ny: 1});
  caja(0, 10, 4.5, 4.65, 14.9, 14.97, 'concreto', gris);
}
