export const medidas = { ancho: 11.0, fondo: 13.2, alto: 9.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b6ac, GRIS = 0x9b9991, LAD = 0x8a5040, LOSA = 0xa8a499;
  const MARCO = 0xc9c8c0, OSC = 0x3a3f42, CORT = 0xaeb4b0, VID = 0x59656b;
  const F = 0.6, G = 0.95, B = 13.1, H = 8.95;

  // ---------- Main volumes ----------
  caja(1.2, 11, 0, 3.7, G, 6.7, 'concreto', GRIS);
  caja(1.2, 11, 3.7, H, F, 6.7, 'liso', MURO);
  caja(1.9, 11, 0, H, 6.7, B, 'ladrillo', LAD);

  // Oblique left side, front stretch
  pano('frente', 0.17, 1.2, 0, 3.7, G, 'concreto', GRIS);
  pano('frente', 0.11, 1.2, 3.7, H, F, 'liso', MURO);
  cuad([0.17, 0, G], [1.2, 0, 6.7], [1.2, 3.7, 6.7], [0.17, 3.7, G], 'ladrillo', LAD);
  cuad([0.11, 3.7, F], [1.2, 3.7, 6.7], [1.2, H, 6.7], [0.11, H, F], 'ladrillo', LAD);
  // Oblique left side, rear stretch
  pano('frente', 0.7, 1.9, 0, H, 6.7, 'ladrillo', LAD);
  cuad([0.7, 0, 6.7], [1.88, 0, B], [1.88, H, B], [0.7, H, 6.7], 'ladrillo', LAD);

  // Blank party wall on the right, with slab lines
  pano('der', G, 6.7, 0, 3.7, 11, 'ladrillo', LAD);
  pano('der', F, 6.7, 3.7, H, 11, 'ladrillo', LAD);
  for (const y of [3.45, 6.35, 8.7]) {
    pano('der', G, B, y, y + 0.25, 11, 'concreto', LOSA);
    cuad([0.16, y, G], [1.19, y, 6.7], [1.19, y + 0.25, 6.7], [0.16, y + 0.25, G], 'concreto', LOSA);
  }

  // ---------- Slabs and brick bands on the facade ----------
  caja(0.12, 11, 3.5, 3.72, 0.45, 1.0, 'concreto', LOSA);
  caja(0.12, 11, 3.72, 4.62, 0.5, 0.65, 'ladrillo', LAD);
  caja(0.12, 11, 4.62, 4.7, 0.44, 0.65, 'concreto', LOSA);
  caja(0.12, 11, 6.36, 6.6, 0.38, 0.65, 'concreto', LOSA);
  caja(0.12, 11, 6.6, 7.08, 0.45, 0.65, 'ladrillo', 0x7d4636);
  caja(0.12, 11, 7.08, 7.16, 0.4, 0.65, 'concreto', LOSA);

  // Orange panels under the right-hand second floor window
  caja(7.9, 10.4, 3.95, 4.5, 0.44, 0.52, 'liso', 0xb5694a);
  for (let i = 1; i < 3; i++) {
    const x = 7.9 + i * 2.5 / 3;
    caja(x - 0.03, x + 0.03, 3.95, 4.5, 0.41, 0.46, 'liso', 0x8c4d38);
  }

  // ---------- Third floor ----------
  ventana('frente', 0.25, 1.5, 7.25, 8.75, F, {vidrio: 0x9aa3a3, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.65, 4.2, 7.2, 8.78, F, {vidrio: CORT, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.2, 6.95, 7.2, 8.75, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 7.3, 8.2, 7.2, 8.75, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', 5.2, 6.95, 7.16, 0.46, {alto: 0.75, color: OSC, cada: 0.15});
  baranda('frente', 7.3, 8.2, 7.16, 0.46, {alto: 0.75, color: OSC, cada: 0.15});
  caja(8.28, 8.98, 7.16, 8.8, 0.55, 0.65, 'liso', 0xcac8be);
  ventana('frente', 9.05, 10.65, 7.2, 8.75, F, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});

  // ---------- Second floor ----------
  ventana('frente', 0.25, 1.4, 4.85, 6.25, F, {vidrio: 0x7d8584, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.6, 4.25, 4.78, 6.28, F, {vidrio: 0xa39f90, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 5.35, 7.25, 4.78, 6.2, F, {vidrio: 0x434b50, marco: 0x77797a, nx: 4, ny: 3});
  ventana('frente', 8.25, 10.65, 4.75, 6.28, F, {vidrio: 0x6e7774, marco: MARCO, nx: 5, ny: 1});

  // Pilasters and downpipe
  caja(4.45, 4.75, 3.72, H, 0.5, 0.65, 'concreto', LOSA);
  caja(10.74, 11, 0, H, 0.42, 1.0, 'concreto', GRIS);
  caja(10.6, 10.68, 0, H, 0.36, 0.45, 'metal', 0x8b8d8b);
  for (const y of [2.8, 5.6, 8.3]) caja(10.58, 10.78, y, y + 0.06, 0.36, 0.62, 'metal', 0x777977);

  // ---------- Ground floor, recessed under the slab ----------
  for (const x of [0.18, 3.95, 7.55]) caja(x, x + 0.32, 0, 3.52, 0.6, 1.0, 'concreto', LOSA);
  // Left shopfront
  caja(0.5, 3.95, 0, 0.75, 0.8, 1.0, 'ladrillo', LAD);
  ventana('frente', 0.65, 2.65, 0.85, 2.7, G, {vidrio: VID, marco: 0x8e908d, nx: 3, ny: 2});
  caja(2.8, 3.8, 0, 2.6, 0.77, 1.0, 'metal', 0x6d7475);
  caja(3.62, 3.68, 1.1, 1.35, 0.73, 0.79, 'metal', 0xc0c0bc);
  // Central rolling shutter
  caja(4.35, 7.5, 0, 2.7, 0.86, 1.0, 'metal', 0x969b9b);
  for (let i = 1; i < 14; i++) {
    pano('frente', 4.4, 7.45, i * 0.19, i * 0.19 + 0.035, 0.85, 'metal', 0x6d7272);
  }
  caja(4.35, 7.5, 2.7, 3.0, 0.72, 1.0, 'metal', 0x83888a);
  // Dark garage entrance with a partly rolled shutter
  pano('frente', 7.95, 10.55, 0, 2.6, 0.94, 'liso', 0x24272a);
  caja(7.87, 10.6, 2.55, 3.0, 0.7, 1.0, 'metal', 0xb8bab5);
  for (let i = 0; i < 3; i++) {
    pano('frente', 7.9, 10.58, 2.64 + i * 0.12, 2.67 + i * 0.12, 0.69, 'metal', 0x7e827f);
  }
  caja(7.87, 10.74, 3.0, 3.5, 0.6, 1.0, 'liso', 0xcbc8bd);

  // ---------- Rear facade ----------
  pano('fondo', 1.9, 11, 0, H, 13.11, 'liso', 0xa5a198);
  for (const y of [3.45, 6.35]) caja(1.95, 11, y, y + 0.22, 13.05, 13.15, 'concreto', LOSA);
  rejilla(2.3, 10.7, 3.7, 8.9, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.85, y1 - 0.35, 13.11, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  });
  ventana('fondo', 2.8, 4.8, 1.1, 2.6, 13.11, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(7.4, 8.4, 0, 2.3, 13.05, 13.16, 'metal', 0x6d7475);

  // ---------- Low-slope corrugated roof, rising to the rear ----------
  const TE = 0x8d8e88, TE2 = 0x73756f;
  const yr = z => 9.08 + (z - 0.25) * 0.036;
  caja(0.12, 11, 8.85, 9.06, 0.25, 0.7, 'concreto', 0x85847d);
  cuad([0.12, yr(0.25), 0.25], [11, yr(0.25), 0.25], [11, yr(6.7), 6.7], [1.2, yr(6.7), 6.7], 'metal', TE);
  cuad([0.7, yr(6.7), 6.7], [11, yr(6.7), 6.7], [11, yr(B), B], [1.9, yr(B), B], 'metal', TE);
  pano('frente', 0.12, 11, 9.0, yr(0.25), 0.25, 'metal', TE2);
  // Side, rear and notch closures beneath the roof
  cuad([11, 8.9, 0.25], [11, 8.9, B], [11, yr(B), B], [11, yr(0.25), 0.25], 'ladrillo', LAD);
  cuad([0.12, 8.9, F], [1.2, 8.9, 6.7], [1.2, yr(6.7), 6.7], [0.12, yr(F), F], 'ladrillo', LAD);
  cuad([0.7, 8.9, 6.7], [1.9, 8.9, B], [1.9, yr(B), B], [0.7, yr(6.7), 6.7], 'ladrillo', LAD);
  pano('frente', 0.7, 1.2, 8.9, yr(6.7), 6.7, 'ladrillo', LAD);
  pano('fondo', 1.9, 11, 8.9, yr(B), B, 'liso', 0xa5a198);
  // Sheet ribs and overlaps
  for (let x = 2.1; x < 10.9; x += 0.4) {
    inclinado(x, x + 0.09, yr(0.25) + 0.02, 0.25, yr(B) + 0.02, B, 'metal', TE2);
  }
  for (const z of [3.4, 6.6, 9.8]) {
    inclinado(2.0, 11, yr(z) + 0.03, z, yr(z + 0.12) + 0.03, z + 0.12, 'metal', 0x62645f);
  }
}
