export const medidas = { ancho: 6.7, fondo: 15.1, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.7, D = 15.1, F = -0.6;
  const blanco = 0xe6e6e2, banda = 0xf3f3ef, zocalo = 0x8d8b86;
  const beige = 0xb9a88e, ladr = 0x9a5a40, oscuro = 0x2b2d30;
  const vid = 0x3a444c, teja = 0x59595a, viga = 0x3b3835;

  // --- Main volumes ---
  caja(0, W, 0, 2.8, 0, D, 'liso', blanco);
  caja(0, W, 2.8, 8.0, F, D, 'liso', blanco);
  // enclosed rear part of the top floor
  caja(0, W, 8.0, 10.4, 3, D, 'liso', beige);

  // plinth
  pano('frente', 0, W, 0, 0.35, -0.01, 'concreto', zocalo);
  pano('izq', 0, D, 0, 0.35, -0.01 + 0.005, 'concreto', zocalo);

  // --- Slab bands ---
  caja(0, W, 2.7, 2.95, F - 0.08, 0.05, 'liso', banda);
  caja(0, W, 5.35, 5.55, F - 0.08, F + 0.05, 'liso', banda);
  caja(0, W, 7.9, 8.1, F - 0.1, F + 0.05, 'liso', banda);

  // --- Ground floor: shopfront, entrance, meters ---
  // meter cabinets on the left
  caja(0.35, 1.45, 0.9, 2.0, -0.06, 0.02, 'metal', 0xb4b5b2);
  rejilla(0.4, 1.4, 0.95, 1.95, 3, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.07, 'metal', 0x6e7273);
  }, {margenX: 0.04, margenY: 0.04});
  // entrance door
  caja(1.75, 2.75, 0, 2.3, -0.05, 0.02, 'metal', 0xd4d5d2);
  pano('frente', 1.83, 2.67, 0.05, 1.75, -0.06, 'metal', 0x4a4d50);
  pano('frente', 1.83, 2.67, 1.83, 2.22, -0.06, 'vidrio', vid);
  // shop opening
  caja(3.05, 6.35, 0, 2.3, -0.05, 0.02, 'metal', oscuro);
  ventana('frente', 3.15, 5.1, 0.45, 2.2, -0.05, {vidrio: 0x2c3338, marco: 0xc9cac8, nx: 3, ny: 1});
  ventana('frente', 5.2, 6.25, 0.05, 2.2, -0.05, {vidrio: 0x2c3338, marco: 0xc9cac8, nx: 2, ny: 1});
  // sign
  caja(3.05, 6.35, 2.32, 2.68, -0.14, 0.02, 'liso', 0x2f78ad);
  pano('frente', 3.15, 6.25, 2.38, 2.62, -0.15, 'liso', 0x4b9ccb);

  // --- Upper floors: front windows with dark frames ---
  const pisos = [[3.75, 5.05], [6.35, 7.6]];
  pisos.forEach(([y0, y1], k) => {
    ventana('frente', 0.55, 2.95, y0, y1, F, {vidrio: vid, marco: k ? 0xc4c6c6 : oscuro, nx: 4, ny: 1});
    ventana('frente', 3.75, 6.15, y0, y1, F, {vidrio: vid, marco: k ? 0xc4c6c6 : oscuro, nx: 4, ny: 1});
    caja(0.45, 3.05, y0 - 0.12, y0 - 0.02, F - 0.1, F + 0.02, 'concreto', 0xcfcec8);
    caja(3.65, 6.25, y0 - 0.12, y0 - 0.02, F - 0.1, F + 0.02, 'concreto', 0xcfcec8);
  });
  // window bars on the second floor
  for (const s of [0.55, 3.75]) {
    for (let i = 1; i < 12; i++) {
      const x = s + i * 0.2;
      caja(x - 0.01, x + 0.01, 3.75, 5.05, F - 0.09, F - 0.05, 'metal', 0x25272a);
    }
    caja(s, s + 2.4, 4.36, 4.4, F - 0.09, F - 0.04, 'metal', 0x25272a);
  }

  // --- Left side: windows towards the street, blank further back ---
  // (wall set at x = 0.08 inside frames to stay within the lot)
  const lado = (z0, z1, y0, y1, marco, n) => {
    pano('izq', z0, z1, y0, y1, -0.01, 'metal', marco);
    const w = (z1 - z0 - 0.08) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + 0.08 + i * w;
      pano('izq', a, a + w - 0.08, y0 + 0.08, y1 - 0.08, -0.02, 'vidrio', vid);
    }
  };
  lado(0.3, 2.4, 3.75, 5.05, oscuro, 3);
  lado(3.4, 5.5, 3.75, 5.05, oscuro, 3);
  lado(0.3, 2.4, 6.35, 7.6, 0xc4c6c6, 3);
  lado(3.4, 5.5, 6.35, 7.6, 0xc4c6c6, 3);
  pano('izq', F, D, 5.38, 5.52, -0.01, 'liso', banda);
  pano('izq', F, D, 2.75, 2.92, -0.01, 'liso', banda);

  // --- Covered terrace on the top floor ---
  techo(0, W, F, 3, 8.02, 'concreto', 0x9b7f70);
  caja(0, W, 8.0, 8.95, F, F + 0.15, 'liso', blanco);
  caja(0, 0.15, 8.0, 8.95, F + 0.15, 3, 'liso', blanco);
  caja(0, W, 8.95, 9.02, F - 0.04, F + 0.19, 'concreto', 0xcfcec8);
  // right-hand brick wall
  caja(W - 0.15, W, 8.0, 10.8, F, 3, 'ladrillo', ladr);
  // beige closed bay on the right of the front
  caja(4.5, W - 0.15, 8.95, 10.9, F + 0.02, F + 0.15, 'liso', beige);
  // posts
  for (const x of [0, 2.2, 4.38]) {
    caja(x, x + 0.12, 8.9, 10.95, F + 0.02, F + 0.14, 'metal', viga);
  }
  caja(0, 0.12, 8.9, 10.88, 1.3, 1.42, 'metal', viga);
  // terrace back wall
  pano('frente', 0, W, 8.02, 10.88, 2.98, 'ladrillo', ladr);
  ventana('frente', 0.6, 2.0, 8.9, 10.2, 2.97, {vidrio: vid, marco: oscuro, nx: 2});
  caja(2.6, 3.5, 8.02, 10.1, 2.92, 3.0, 'metal', 0x5b3b31);

  // --- Mono-pitch metal roof, overhanging the street ---
  const ZF = -0.95, yR = z => 11.05 - 0.5 * (z - ZF) / (D - ZF);
  inclinado(0, W, yR(ZF), ZF, yR(D), D, 'metal', teja);
  cuad([0, yR(ZF) - 0.05, ZF], [W, yR(ZF) - 0.05, ZF],
       [W, yR(D) - 0.05, D], [0, yR(D) - 0.05, D], 'metal', 0x484644);
  // roof edges
  caja(0, W, 10.9, 11.08, ZF - 0.03, ZF + 0.04, 'metal', viga);
  for (const x of [0, W]) {
    cuad([x, yR(ZF) - 0.16, ZF], [x, yR(ZF), ZF], [x, yR(D), D], [x, yR(D) - 0.16, D], 'metal', viga);
    // infill between enclosed volume and roof
    cuad([x, 10.4, 3], [x, yR(3), 3], [x, yR(D), D], [x, 10.4, D], 'liso', beige);
  }
  cuad([0, 10.4, D], [W, 10.4, D], [W, yR(D), D], [0, yR(D), D], 'liso', beige);
  // rafters under the overhang
  for (let i = 0; i <= 6; i++) {
    const x = 0.05 + i * 1.08;
    cuad([x, yR(ZF) - 0.17, ZF], [x, yR(ZF) - 0.03, ZF], [x, yR(3) - 0.03, 3], [x, yR(3) - 0.17, 3], 'metal', viga);
  }
  // corrugation ribs
  for (let i = 1; i < 14; i++) {
    const x = i * W / 14;
    cuad([x - 0.03, yR(ZF) + 0.015, ZF], [x + 0.03, yR(ZF) + 0.015, ZF],
         [x + 0.03, yR(D) + 0.015, D], [x - 0.03, yR(D) + 0.015, D], 'metal', 0x6b6b6b);
  }

  // --- Back facade ---
  const zb = D - 0.01;
  for (const y of [3.75, 6.35, 8.85]) {
    for (const x of [0.9, 4.1]) {
      pano('fondo', x, x + 1.7, y, y + 1.2, D, 'metal', 0xc4c6c6);
      pano('fondo', x + 0.07, x + 0.82, y + 0.07, y + 1.13, zb + 0.02, 'vidrio', vid);
      pano('fondo', x + 0.88, x + 1.63, y + 0.07, y + 1.13, zb + 0.02, 'vidrio', vid);
    }
  }
  pano('fondo', 2.9, 3.8, 0, 2.1, zb + 0.02, 'metal', 0x55585a);
}
