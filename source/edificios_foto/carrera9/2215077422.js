export const medidas = { ancho: 6.0, fondo: 12.4, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, R = 5.98, B = 12.3;
  const GRIS = 0xaaa9a6, NAR = 0xd9783a, BLANCO = 0xd3d5cf, NEGRO = 0x24262a;
  const MARCO = 0xd8d8d4, VID = 0x59636a, CORT = 0xb3a58c;

  // ---------- main volumes ----------
  caja(L, R, 0, 2.75, 0.6, B, 'concreto', GRIS);        // ground floor, recessed shopfront
  caja(L, R, 2.75, 8.9, 0, B, 'concreto', GRIS);        // upper floors
  caja(L, R, 8.9, 10.9, 4, B, 'concreto', GRIS);        // closed rear part of the top floor
  caja(L, L + 0.2, 0, 2.75, 0, 0.6, 'concreto', GRIS);  // side wall ends at street level
  caja(R - 0.2, R, 0, 2.75, 0, 0.6, 'concreto', GRIS);

  // ---------- gable walls up to the pitched roof ----------
  const zR = 5.2, yR = 12.18, yF = 11.25, yB = 11.0;
  const y4 = yF + (yR - yF) * (4.25 / 5.45);
  for (const x of [L, R]) {
    cuad([x, 10.9, 4], [x, 10.9, zR], [x, yR, zR], [x, y4, 4], 'concreto', GRIS);
    cuad([x, 10.9, zR], [x, 10.9, B], [x, yB, B], [x, yR, zR], 'concreto', GRIS);
  }
  pano('frente', L, R, 10.9, y4, 4, 'liso', 0x4a4c4e);
  pano('fondo', L, R, 10.9, yB, B, 'concreto', GRIS);

  // ---------- roof ----------
  const TEJA = 0x8d9192;
  inclinado(L, R, yF, -0.25, yR, zR, 'metal', TEJA);
  inclinado(L, R, yR, zR, yB, B, 'metal', TEJA);
  inclinado(L, R, yF - 0.08, -0.25, yR - 0.08, zR, 'metal', 0x55585a);
  caja(L, R, yF - 0.16, yF + 0.02, -0.27, -0.17, 'metal', 0xc9cbc9);
  for (const x of [L, R - 0.06]) {
    cuad([x, yF - 0.15, -0.25], [x, yR - 0.15, zR], [x, yR + 0.04, zR], [x, yF + 0.04, -0.25], 'metal', 0xbfc1bf);
    cuad([x, yR - 0.15, zR], [x, yB - 0.12, B], [x, yB + 0.04, B], [x, yR + 0.04, zR], 'metal', 0xbfc1bf);
  }

  // ---------- open front terrace on the top floor ----------
  caja(L, R, 8.9, 9.7, 0, 0.15, 'liso', NAR);
  caja(L, L + 0.15, 8.9, 9.7, 0.15, 4, 'concreto', GRIS);
  caja(R - 0.15, R, 8.9, 11.2, 0.15, 4, 'concreto', GRIS);
  cuad([R, 11.2, 0], [R, 11.2, 4], [R, y4, 4], [R, yF, 0], 'concreto', GRIS);
  pano('frente', L + 0.15, R - 0.15, 8.9, 10.9, 3.98, 'liso', 0x3b3d40);
  ventana('frente', 0.8, 2.6, 9.2, 10.7, 3.96, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 3.6, 4.5, 8.95, 10.8, 3.96, {vidrio: VID, marco: NEGRO});
  for (const x of [L, 2.98, R - 0.12]) caja(x, x + 0.12, 9.7, 11.2, 0, 0.12, 'metal', NEGRO);
  caja(L, R, 11.03, 11.2, 0, 0.12, 'metal', NEGRO);
  caja(L, R, 10.4, 10.45, 0.03, 0.08, 'metal', NEGRO);
  baranda('frente', L + 0.1, R - 0.1, 9.7, 0.07, {alto: 0.35, color: NEGRO, cada: 0.5});
  caja(L, L + 0.1, 9.7, 11.4, 1.9, 2.0, 'metal', NEGRO);
  caja(L, L + 0.1, 11.1, 11.22, 0, 1.95, 'metal', NEGRO);
  // grey closing panels on the side of the terrace
  caja(L + 0.02, L + 0.1, 9.7, 11.42, 2.0, 4, 'metal', 0x777b7d);
  cuad([L + 0.02, 11.42, 2.0], [L + 0.02, 11.42, 4], [L + 0.02, y4, 4], [L + 0.02, 11.63, 2.0], 'metal', 0x777b7d);
  for (let i = 0; i < 5; i++) {
    const z = 2.02 + i * 0.47;
    caja(L, L + 0.04, 9.7, 11.5, z, z + 0.05, 'metal', 0x505456);
  }

  // ---------- main facade: orange pilasters and pale spandrels ----------
  caja(L, 0.8, 2.75, 9.7, -0.12, 0, 'liso', NAR);
  caja(2.68, 3.68, 2.75, 9.7, -0.12, 0, 'liso', NAR);
  caja(5.25, R, 2.75, 9.7, -0.12, 0, 'liso', NAR);
  const vanos = [[0.8, 2.68], [3.68, 5.25]];
  for (const [a, b] of vanos) {
    caja(a, b, 5.38, 6.35, -0.07, 0, 'liso', BLANCO);
    caja(a, b, 6.3, 6.38, -0.14, 0, 'liso', 0xe2e2dc);
    caja(a, b, 8.1, 8.9, -0.06, 0, 'liso', NAR);
    ventana('frente', a + 0.03, b - 0.03, 6.4, 8.08, -0.02, {vidrio: CORT, marco: MARCO, nx: 3, grosor: 0.05});
    ventana('frente', a + 0.03, b - 0.03, 3.9, 5.36, -0.02, {vidrio: 0x9297a0, marco: MARCO, nx: 3, grosor: 0.05});
  }

  // upper banner (lettering is not legible in the photos)
  caja(0.8, 5.3, 8.62, 9.62, -0.18, 0, 'liso', 0xb9b83c);
  pano('frente', 0.85, 1.7, 8.7, 9.55, -0.19, 'liso', 0x2f7a45);
  pano('frente', 1.0, 1.5, 8.92, 9.35, -0.2, 'liso', 0xe8d84a);
  pano('frente', 1.9, 3.2, 9.1, 9.4, -0.19, 'liso', 0x4d7a35);
  pano('frente', 1.9, 3.0, 8.8, 8.95, -0.19, 'liso', 0xe9e6c0);
  pano('frente', 3.6, 5.1, 8.85, 9.35, -0.19, 'liso', 0xe6d95c);
  pano('frente', 3.8, 4.9, 9.02, 9.18, -0.2, 'liso', 0x3c6a38);

  // shop sign over the ground floor
  caja(1.35, 5.4, 2.78, 3.82, -0.24, 0, 'liso', 0x9fb3a6);
  pano('frente', 1.42, 2.5, 2.88, 3.72, -0.25, 'liso', 0x4f7f78);
  pano('frente', 1.6, 2.3, 3.15, 3.5, -0.26, 'liso', 0xe4e4d4);
  pano('frente', 2.7, 4.2, 3.3, 3.65, -0.25, 'liso', 0xe6e4cf);
  pano('frente', 2.7, 4.0, 2.95, 3.12, -0.25, 'liso', 0x3e5f5c);
  pano('frente', 4.4, 5.3, 2.9, 3.7, -0.25, 'liso', 0xc9b64a);

  // small yellow and black sign at the left corner
  caja(0.25, 1.2, 2.72, 4.05, -0.36, -0.1, 'liso', 0xe5c51f);
  pano('frente', 0.33, 1.12, 3.5, 3.93, -0.37, 'liso', 0x25241f);
  pano('frente', 0.33, 1.12, 2.85, 3.08, -0.37, 'liso', 0x25241f);
  pano('frente', 0.5, 0.95, 3.18, 3.4, -0.37, 'liso', 0x25241f);

  // ---------- recessed ground-floor shop ----------
  caja(L, 0.85, 0, 2.75, -0.06, 0.6, 'liso', 0x65615a);
  caja(2.75, 3.3, 0, 2.75, -0.08, 0.6, 'liso', NAR);
  caja(5.5, R, 0, 2.75, -0.08, 0.6, 'liso', NAR);
  caja(0.85, 2.75, 0, 0.35, 0.35, 0.6, 'liso', 0x6e5a4a);
  ventana('frente', 0.9, 1.6, 0.35, 2.6, 0.57, {vidrio: 0x2f3a3c, marco: NEGRO, ny: 2});
  ventana('frente', 1.65, 2.7, 0.35, 2.6, 0.57, {vidrio: 0x2f3a3c, marco: NEGRO});
  pano('frente', 1.8, 2.55, 0.65, 1.95, 0.48, 'liso', 0xc7a92e);
  pano('frente', 1.9, 2.45, 0.85, 1.6, 0.47, 'liso', 0x2b2925);
  ventana('frente', 3.35, 4.4, 0.02, 2.6, 0.57, {vidrio: 0x23292c, marco: 0x5a2c22, nx: 2});
  ventana('frente', 4.45, 5.45, 0.02, 2.6, 0.57, {vidrio: 0x2d3537, marco: 0x5a2c22, ny: 3});
  caja(3.3, 5.5, 2.45, 2.75, 0.3, 0.6, 'metal', 0x7b3428);

  // ---------- exposed left side: small, irregular windows ----------
  const lado = [
    [6.8, 7.45, 9.95, 10.95, 1, 1],
    [8.65, 9.05, 10.75, 11.2, 1, 1],
    [6.8, 7.45, 7.05, 7.95, 2, 1],
    [8.6, 9.05, 7.85, 8.25, 1, 1],
    [4.8, 5.2, 7.95, 8.3, 1, 1],
    [4.8, 5.9, 5.75, 6.6, 2, 1]
  ];
  for (const [a, b, c, d, nx, ny] of lado)
    ventana('izq', a, b, c, d, L, {vidrio: 0x343b40, marco: 0xc4c5c1, grosor: 0.05, nx, ny});
  ventana('izq', 6.5, 7.85, 4.0, 5.4, L, {vidrio: 0x4a5054, marco: 0xdededa, grosor: 0.06, nx: 6, ny: 3});
  // faint floor-slab lines on the rendered wall
  for (const y of [2.8, 5.6, 8.85])
    pano('izq', 0.02, B - 0.02, y, y + 0.05, L - 0.008, 'concreto', 0x9d9c99);

  // ---------- rear facade (inferred) ----------
  rejilla(0.6, 5.5, 3.3, 10.8, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1 - 0.2, B, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0.25});
  ventana('fondo', 0.9, 1.9, 0.05, 2.2, B, {vidrio: 0x3b4246, marco: 0x6a6d6e});
  ventana('fondo', 3.4, 5.0, 1.1, 2.2, B, {vidrio: VID, marco: MARCO, nx: 2});
}
