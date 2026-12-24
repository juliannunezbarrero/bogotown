export const medidas = { ancho: 8.0, fondo: 10.1, alto: 9.0 };
// Photos 1 and 2 show a nearer terrace hiding the lot, so this follows photo 3 (RENATA).
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x233f78, AZULOSC = 0x1b2c50, BLANCO = 0xe4e6e6;
  const ACERO = 0x3b444b, VID = 0x46555f, VOSC = 0x1f2a33;
  const LAD = 0xa8694c, CUB = 0xc9c9c4, GRIS = 0x8b8d8c;
  const W = 8, ZG = 2.6, D = 10.1, AL = 5.5, CU = 7.6;
  const alt = x => AL + (CU - AL) * (1 - Math.abs(x - 4) / 4);

  // ---- Massing: low shopfront and taller glazed gabled hall behind
  caja(0, W, 0, 3.3, 0, ZG, 'liso', AZULOSC);
  caja(0, W, 0, AL, ZG, D, 'ladrillo', LAD);

  // ---- Ground floor shopfront
  caja(0, 5.2, 0, 0.5, -0.1, 0, 'liso', AZUL);
  for (let i = 0; i < 4; i++) {
    const a = 0.1 + i * 1.275;
    ventana('frente', a, a + 1.2, 0.52, 2.65, 0, {vidrio: VOSC, marco: ACERO, grosor: 0.06, nx: 2, ny: 1});
    aviso('frente', a + 0.14, a + 1.06, 1.45, 1.8, -0.07, i % 2 ? 'RENATA' : 'Corona', {fondo: VOSC, tinta: 0xf2f4f5});
  }
  // Entrance with blue steps
  caja(5.2, 7.2, 0, 0.17, -0.7, 0, 'liso', AZUL);
  caja(5.2, 7.2, 0.17, 0.34, -0.35, 0, 'liso', AZUL);
  ventana('frente', 5.35, 6.2, 0.34, 2.65, 0, {vidrio: VOSC, marco: AZUL, grosor: 0.1, ny: 2});
  ventana('frente', 6.2, 7.05, 0.34, 2.65, 0, {vidrio: VOSC, marco: AZUL, grosor: 0.1, ny: 2});
  caja(6.08, 6.12, 1.1, 1.6, -0.12, 0, 'metal', BLANCO);
  caja(6.28, 6.32, 1.1, 1.6, -0.12, 0, 'metal', BLANCO);
  caja(7.2, W, 0, 0.5, -0.1, 0, 'liso', AZUL);
  ventana('frente', 7.25, 7.92, 0.52, 2.65, 0, {vidrio: VOSC, marco: ACERO, grosor: 0.06});

  // Blue fascia with repeated lettering
  caja(0, W, 2.72, 3.36, -0.4, 0, 'liso', AZUL);
  for (let i = 0; i < 6; i++) {
    const a = 0.08 + i * 1.08;
    aviso('frente', a, a + 1.0, 2.8, 3.28, -0.42, i % 2 ? 'Corona' : 'RENATA', {fondo: AZUL, tinta: 0xf4f6f8});
  }
  // Pennants hanging from the fascia
  const nb = 26, wb = W / nb;
  for (let i = 0; i < nb; i++) {
    const a = i * wb;
    cuad([a + 0.02, 2.73, -0.39], [a + wb / 2, 2.73, -0.39], [a + wb - 0.02, 2.73, -0.39],
      [a + wb / 2, 2.4, -0.39], 'liso', i % 2 ? BLANCO : 0x3560a8);
  }

  // Raised square sign above the entrance
  caja(6.55, 7.95, 2.72, 4.35, -0.55, -0.35, 'liso', AZULOSC);
  aviso('frente', 6.6, 7.9, 3.35, 4.15, -0.57, 'RENATA', {fondo: AZULOSC, tinta: 0xffffff});
  aviso('frente', 6.6, 7.9, 2.82, 3.25, -0.57, 'Corona', {fondo: AZUL, tinta: 0xffffff});
  caja(7.1, 7.18, 3.3, 4.2, -0.36, 0.1, 'metal', ACERO);

  // Pale lean-to roof of the shopfront
  inclinado(0, W, 3.36, -0.4, 3.95, ZG, 'metal', CUB);
  caja(0, W, 3.3, 3.42, -0.46, -0.36, 'metal', BLANCO);
  for (const x of [0.01, W - 0.01])
    cuad([x, 3.3, 0], [x, 3.3, ZG], [x, 3.95, ZG], [x, 3.45, 0], 'liso', GRIS);
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(i, 7.95);
    cuad([x, 3.38, -0.4], [x + 0.05, 3.38, -0.4], [x + 0.05, 3.98, ZG], [x, 3.98, ZG], 'metal', 0xaaaca9);
  }

  // ---- Glazed gable, front and back
  function hastial(z, s, y0) {
    const cara = s < 0 ? 'frente' : 'fondo';
    const g = z + s * 0.02;
    if (s < 0) pano(cara, 0, W, y0, AL, g, 'vidrio', VID);
    cuad([0, AL, g], [4, AL, g], [4, CU, g], [2, alt(2), g], 'vidrio', VID);
    cuad([W, AL, g], [4, AL, g], [4, CU, g], [6, alt(6), g], 'vidrio', VID);
    const za = s < 0 ? z - 0.09 : z - 0.05, zb = s < 0 ? z + 0.02 : z;
    for (let i = 0; i <= 8; i++) {
      const x = Math.max(0.05, Math.min(W - 0.05, i));
      const t = i % 4 === 0 ? 0.05 : 0.03;
      caja(x - t, x + t, y0, alt(x) - 0.03, za, zb, 'metal', ACERO);
    }
    for (const y of [4.7, AL, 6.2, 6.9]) {
      if (y < y0) continue;
      const m = y <= AL ? 0 : 4 * (y - AL) / (CU - AL);
      caja(m, W - m, y - 0.035, y + 0.035, za, zb, 'metal', ACERO);
    }
    const r = s < 0 ? z - 0.11 : z;
    cuad([0, AL - 0.18, r], [4, CU - 0.18, r], [4, CU, r], [0, AL, r], 'metal', ACERO);
    cuad([W, AL - 0.18, r], [4, CU - 0.18, r], [4, CU, r], [W, AL, r], 'metal', ACERO);
  }
  hastial(ZG, -1, 3.9);
  hastial(D - 0.03, 1, AL);

  // ---- Pitched roof with standing seams and ridge
  const z0 = ZG - 0.12;
  cuad([0, AL, z0], [4, CU, z0], [4, CU, D], [0, AL, D], 'metal', 0x6f787d);
  cuad([W, AL, z0], [4, CU, z0], [4, CU, D], [W, AL, D], 'metal', 0x6f787d);
  for (let i = 0; i <= 8; i++) {
    const z = z0 + i * (D - z0 - 0.06) / 8;
    cuad([0, AL + 0.02, z], [4, CU + 0.02, z], [4, CU + 0.02, z + 0.06], [0, AL + 0.02, z + 0.06], 'metal', ACERO);
    cuad([W, AL + 0.02, z], [4, CU + 0.02, z], [4, CU + 0.02, z + 0.06], [W, AL + 0.02, z + 0.06], 'metal', ACERO);
  }
  caja(3.9, 4.1, CU - 0.08, CU + 0.06, z0, D, 'metal', ACERO);

  // ---- Side walls: brick below, steel-framed clerestory above
  for (let i = 0; i < 5; i++) {
    const a = ZG + 0.2 + i * 1.45;
    ventana('izq', a, a + 1.3, 4.1, 5.3, 0.07, {vidrio: VID, marco: ACERO, nx: 2});
    ventana('der', a, a + 1.3, 4.1, 5.3, W - 0.07, {vidrio: VID, marco: ACERO, nx: 2});
    pano('izq', a, a + 1.3, 4.1, 5.3, 0, 'vidrio', VID);
    pano('der', a, a + 1.3, 4.1, 5.3, W, 'vidrio', VID);
  }

  // ---- Back
  rejilla(0.5, 7.5, 3.4, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: VID, marco: ACERO, nx: 2});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', VID);
  }, {margenX: 0.12, margenY: 0.1});
  pano('fondo', 3.4, 4.6, 0, 2.3, D, 'metal', ACERO);

  // ---- Colombian flag on the gable apex
  const zf = ZG + 0.05;
  caja(3.97, 4.03, CU - 0.1, 9.0, zf - 0.03, zf + 0.03, 'metal', BLANCO);
  cuad([4.03, 8.95, zf], [4.33, 8.75, zf], [4.33, 7.8, zf], [4.03, 7.95, zf], 'liso', 0xe9c02c);
  cuad([4.33, 8.75, zf], [4.48, 8.6, zf], [4.48, 7.72, zf], [4.33, 7.8, zf], 'liso', 0x2b468f);
  cuad([4.48, 8.6, zf], [4.63, 8.42, zf], [4.63, 7.65, zf], [4.48, 7.72, zf], 'liso', 0xb8323a);
}
