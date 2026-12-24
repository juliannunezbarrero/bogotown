export const medidas = { ancho: 9.9, fondo: 6.6, alto: 12.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5795a, BR2 = 0xa66b4e, BR3 = 0xc48a69, CON = 0x9a9084, WH = 0xc9c7c2, DK = 0x4b4a49;
  const X0 = 0.08, X1 = 9.82, Z1 = 6.5, PAR = 10.8, LOSA = 9.75;

  // ---- main volume, terrace and parapets ----
  caja(X0, X1, 0, LOSA, 0, Z1, 'ladrillo', BR);
  techo(X0 + 0.15, X1 - 0.15, 0.15, Z1 - 0.15, LOSA + 0.02, 'concreto', 0x8b867e);
  caja(X0, X1, LOSA, PAR, 0, 0.15, 'ladrillo', BR);
  caja(X0, X1, LOSA, PAR, Z1 - 0.15, Z1, 'ladrillo', BR2);
  caja(X0, X0 + 0.15, LOSA, PAR, 0.15, Z1 - 0.15, 'ladrillo', BR2);
  caja(X1 - 0.15, X1, LOSA, PAR, 0.15, Z1 - 0.15, 'ladrillo', BR2);
  // stair core rising up to the terrace cover
  caja(3.15, 4.25, LOSA, 11.95, 0, 2.4, 'ladrillo', BR);
  caja(2.6, 3.15, LOSA, 11.7, 0.3, 2.2, 'concreto', 0x8f8d88);

  // ---- exposed concrete frame ----
  for (const y of [7.25, 9.75]) {
    caja(X0, X1, y, y + 0.2, -0.03, 0, 'concreto', CON);
    pano('der', 0, Z1, y, y + 0.2, X1 + 0.02, 'concreto', CON);
    pano('izq', 0, Z1, y, y + 0.2, X0 - 0.02, 'concreto', CON);
    pano('fondo', X0, X1, y, y + 0.2, Z1 + 0.02, 'concreto', CON);
  }
  for (const x of [X0, 3.15, 7.55, X1 - 0.22]) {
    caja(x, x + 0.22, 5.4, PAR, -0.025, 0, 'concreto', CON);
    pano('fondo', x, x + 0.22, 0, PAR, Z1 + 0.015, 'concreto', CON);
  }
  for (const z of [0, 3.1, Z1 - 0.22]) {
    pano('der', z, z + 0.22, 4, PAR, X1 + 0.015, 'concreto', CON);
    pano('izq', z, z + 0.22, 0, PAR, X0 - 0.015, 'concreto', CON);
  }
  // uneven brick patches
  const parches = [[0.5,2.2,7.6,7.9,BR3],[4.4,5.3,8.2,9.5,BR3],[6.7,7.5,7.6,8.6,BR2],[7.9,9.4,8.4,9.6,BR3],
    [4.5,6.6,10.1,10.6,BR2],[0.5,2.7,10.05,10.5,BR3],[7.9,8.5,5.9,7.1,BR2],[4.7,5.5,6.2,7.1,BR2]];
  for (const [a, b, c, d, col] of parches) pano('frente', a, b, c, d, -0.012, 'ladrillo', col);

  // ---- painted (graffiti) lower half ----
  caja(X0, X1, 0, 5.35, -0.04, 0, 'concreto', WH);
  caja(X0, X1, 0, 0.25, -0.05, -0.04, 'concreto', 0x918d86);
  const borde = [0.25,0.4,0.15,0.3,0.1,0.28,0.35,0.12,0.3,0.2,0.38,0.15,0.3,0.1,0.25,0.35];
  const bw = (X1 - X0) / borde.length;
  for (let i = 0; i < borde.length; i++) {
    const a = X0 + i * bw;
    caja(a, a + bw, 5.35, 5.35 + borde[i], -0.035, 0, 'concreto', i % 3 === 0 ? DK : WH);
    if (i % 2 === 0) pano('frente', a, a + bw * 0.8, 5.1, 5.35, -0.045, 'concreto', 0x77736e);
  }
  // ledge between ground floor and second storey
  caja(X0, X1, 2.95, 3.12, -0.14, 0, 'concreto', 0x7e7a74);
  pano('frente', X0, X1, 2.78, 2.95, -0.05, 'concreto', 0x8d8983);
  // side paint
  pano('der', 0, Z1, 0, 4, X1 + 0.02, 'concreto', 0xb9b6b0);
  pano('der', 0, Z1, 3.7, 4.15, X1 + 0.025, 'concreto', DK);

  // ---- mural helpers ----
  const q = (z, c, a, b, d, e, f, g, h, i) =>
    cuad([a, b, z], [d, e, z], [f, g, z], [h, i, z], 'liso', c);
  const elipse = (cx, cy, rx, ry, z, c) => {
    const n = 12, pt = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', c);
  };
  // yellow and black masked figure, upper centre-left
  elipse(4.45, 4.25, 0.85, 0.9, -0.05, 0xd8d3c8);
  q(-0.056, 0x2b2a2c, 3.55,5.25, 4.1,5.1, 4.6,4.3, 4.0,4.2);
  q(-0.056, 0x2b2a2c, 4.3,5.2, 5.3,5.3, 5.0,4.6, 4.5,4.5);
  q(-0.062, 0xd2a548, 3.8,4.45, 4.5,5.05, 5.1,4.6, 4.5,3.95);
  q(-0.062, 0xd2a548, 3.6,3.75, 4.3,4.15, 4.8,3.65, 3.9,3.35);
  q(-0.068, 0x2b2a2c, 4.1,4.5, 4.55,4.72, 4.75,4.5, 4.35,4.3);
  q(-0.068, 0xe0b9a0, 4.5,3.95, 5.1,4.25, 5.15,3.8, 4.75,3.55);
  // dark red masked figure, upper right
  elipse(7.95, 3.65, 0.95, 0.42, -0.05, 0x6d5358);
  elipse(7.95, 4.45, 0.62, 0.8, -0.056, 0x74454d);
  elipse(7.7, 4.5, 0.2, 0.32, -0.062, 0x262327);
  elipse(8.2, 4.5, 0.2, 0.32, -0.062, 0x262327);
  elipse(7.71, 4.52, 0.08, 0.09, -0.068, 0xe4e0dc);
  elipse(8.19, 4.52, 0.08, 0.09, -0.068, 0xe4e0dc);
  // grey smudges
  q(-0.05, 0x9d9b99, 5.5,3.4, 6.7,3.3, 6.5,4.6, 5.8,4.9);
  q(-0.05, 0xa9a7a6, 0.3,3.3, 0.85,3.3, 0.8,4.9, 0.3,5.1);
  q(-0.05, 0x8f8d8b, 9.0,3.3, 9.7,3.3, 9.7,4.7, 9.2,4.4);
  // pink / black creature, ground floor left
  q(-0.055, 0x343238, 2.0,0.55, 2.5,0.45, 4.1,1.7, 3.7,2.0);
  q(-0.055, 0x343238, 2.2,2.65, 2.8,2.6, 3.4,1.5, 2.8,1.3);
  q(-0.061, 0xb9707f, 2.4,2.4, 2.8,2.45, 3.2,1.6, 2.9,1.5);
  q(-0.061, 0xb9707f, 3.2,1.3, 4.0,1.8, 4.9,2.3, 4.2,1.3);
  q(-0.061, 0xc99aa2, 2.5,0.65, 3.0,0.6, 3.6,1.2, 3.2,1.3);
  q(-0.055, 0x4d4a55, 3.9,0.6, 4.4,0.5, 4.9,1.6, 4.4,1.7);
  q(-0.066, 0xe3e0dc, 2.75,2.0, 3.1,2.1, 3.2,1.8, 2.9,1.7);
  // blue swirls, ground floor right
  elipse(7.2, 1.55, 1.35, 1.1, -0.05, 0x8593a8);
  elipse(7.2, 1.55, 1.0, 0.8, -0.055, 0x4b5d7c);
  elipse(7.3, 1.6, 0.65, 0.5, -0.06, 0xa9b4c2);
  elipse(7.35, 1.6, 0.35, 0.27, -0.065, 0x39465f);
  for (let i = 0; i < 6; i++) {
    const x = 5.7 + i * 0.62;
    q(-0.07, i % 2 ? 0x5f7596 : 0xc4ccd5, x,0.4, x + 0.18,0.4, x + 0.6,1.1 + (i % 3) * 0.3, x + 0.45,1.2 + (i % 3) * 0.3);
  }
  elipse(9.1, 1.0, 0.55, 0.55, -0.055, 0x87a08d);
  elipse(9.1, 1.0, 0.33, 0.33, -0.061, 0xd5d3cc);
  q(-0.055, 0x77828f, 8.6,1.8, 9.6,1.7, 9.7,2.6, 8.8,2.7);
  // tags at far left
  q(-0.055, 0x8d8792, 0.3,0.6, 1.5,0.5, 1.6,1.3, 0.4,1.4);
  q(-0.061, 0xd6d2d0, 0.5,0.75, 1.35,0.7, 1.4,1.1, 0.6,1.2);

  // ---- main facade windows ----
  const V = 0x5d6b73, M = 0xc3c4c1;
  const vent = (a, b, c, d, p, nx, vidrio) => {
    ventana('frente', a, b, c, d, p, { vidrio, marco: M, grosor: 0.06, nx, ny: 1 });
    caja(a - 0.08, b + 0.08, c - 0.1, c, p - 0.08, 0, 'concreto', 0xa49c91);
  };
  vent(1.0, 2.95, 3.4, 4.5, -0.04, 3, 0x8e989c);
  vent(0.62, 2.7, 5.85, 6.9, 0, 3, V);
  vent(3.75, 4.6, 5.85, 6.65, 0, 1, 0x596066);
  vent(5.65, 6.9, 5.95, 6.95, 0, 2, V);
  vent(8.65, 9.4, 6.25, 6.95, 0, 1, V);
  vent(0.6, 2.65, 8.25, 9.2, 0, 3, V);
  vent(5.45, 6.4, 8.6, 9.25, 0, 2, 0x4c4f50);

  // ---- right side: mostly blank wall, one window and drainpipe ----
  ventana('der', 2.6, 3.0 + 0.9, 5.2, 6.3, X1, { vidrio: 0x4c5358, marco: 0x8c8a86, saliente: 0.05, nx: 2, ny: 1 });
  caja(X1, X1 + 0.07, 0, PAR, 0.45, 0.55, 'metal', 0x8b8b88);

  // ---- inferred rear ----
  for (const y of [3.4, 5.9, 8.3])
    for (const x of [1.2, 6.2])
      ventana('fondo', x, x + 1.7, y, y + 1.0, Z1, { vidrio: V, marco: M, nx: 2, ny: 1 });
  caja(4.3, 5.2, 0, 2.2, Z1, Z1 + 0.05, 'metal', 0x6d6f70);

  // ---- terrace cover on slender posts ----
  const F = 0xcfcdc7, yF = 11.95, yB = 12.15;
  for (const x of [0.12, 1.5, 5.0, 6.6, 8.2, 9.68]) {
    caja(x, x + 0.1, PAR - 0.05, yF, 0.02, 0.12, 'metal', F);
    caja(x, x + 0.1, PAR - 0.05, yB, Z1 - 0.13, Z1 - 0.03, 'metal', F);
  }
  for (const x of [0.12, 9.68]) caja(x, x + 0.1, PAR - 0.05, 12.05, 3.2, 3.3, 'metal', F);
  caja(0.02, 9.88, yF, yF + 0.16, -0.12, 0.05, 'metal', F);
  caja(0.02, 9.88, yB, yB + 0.14, Z1 - 0.1, Z1 + 0.05, 'metal', 0x9b9994);
  // rafters and side beams
  for (let i = 0; i <= 8; i++) {
    const x = 0.04 + i * 1.215;
    cuad([x, yF, 0], [x, yF + 0.13, 0], [x, yB + 0.13, Z1], [x, yB, Z1], 'metal', i === 0 || i === 8 ? F : 0x77736d);
  }
  // corrugated sheets, weathered in alternating tones
  for (let i = 0; i < 9; i++) {
    const a = 0.02 + i * 9.86 / 9;
    inclinado(a, a + 9.86 / 9, yF + 0.16, -0.12, yB + 0.16, Z1 + 0.05, 'metal', i % 2 ? 0x7d7a75 : 0x8b8882);
  }
  cuad([0.03, yF + 0.13, 0], [9.87, yF + 0.13, 0], [9.87, yB + 0.13, Z1], [0.03, yB + 0.13, Z1], 'liso', 0x4a4744);
}
