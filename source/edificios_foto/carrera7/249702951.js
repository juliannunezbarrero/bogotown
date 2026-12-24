export const medidas = { ancho: 20.5, fondo: 17, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8a87, LINEA = 0x6f6e6c, NEGRO = 0x24262a, MURO = 0x66686b;
  const ACERO = 0x8ea6b6, VID = 0x2f4350, VIDC = 0x6d7f86, BLANCO = 0xe9ebec, LATERAL = 0x7d7e7e;

  // ---------- Main volumes ----------
  caja(1.4, 19.0, 0, 13.4, 0.35, 16, 'concreto', LATERAL);
  // metal-clad upper front box
  caja(0.06, 20.0, 4.0, 14, 0, 0.6, 'metal', GRIS);
  // solid ground floor ends
  caja(0.06, 5.2, 0, 4.0, 0.06, 0.6, 'liso', MURO);
  caja(18.4, 20.0, 0, 4.0, 0.03, 0.6, 'liso', MURO);
  // oblique left party wall and its strip of roof
  cuad([0.06, 0, 0.6], [1.4, 0, 16], [1.4, 14, 16], [0.06, 14, 0.6], 'concreto', LATERAL);
  cuad([0.06, 13.4, 0.6], [1.45, 13.4, 0.6], [1.45, 13.4, 16], [1.4, 13.4, 16], 'concreto', 0x77767a);

  // ---------- Main facade: horizontal ribbed cladding ----------
  for (let i = 0; i < 25; i++) {
    const y = 4.2 + i * 0.325;
    caja(0.08, 19.98, y, y + 0.07, -0.05, 0, 'metal', i % 2 ? LINEA : 0x7a7977);
  }
  for (let i = 1; i < 6; i++) {
    const x = i * 3.35;
    pano('frente', x, x + 0.03, 4.1, 12.3, -0.056, 'liso', 0x7c7b79);
  }
  caja(0.06, 20.0, 3.92, 4.12, -0.1, 0.1, 'metal', 0x55575a);

  // Black sign band
  caja(0.06, 20.0, 12.35, 14, -0.18, 0, 'liso', NEGRO);
  aviso('frente', 2.5, 19.4, 12.5, 13.85, -0.2, 'BODYTECH®', { fondo: NEGRO, tinta: 0xf4f4f4 });
  // slanted logo
  cuad([0.35, 13.5, -0.2], [0.75, 13.72, -0.2], [2.45, 13.72, -0.2], [2.25, 13.42, -0.2], 'liso', 0xf4f4f4);
  cuad([1.05, 12.6, -0.2], [1.45, 12.6, -0.2], [2.4, 13.5, -0.2], [1.8, 13.5, -0.2], 'liso', 0xf4f4f4);

  // ---------- Ground floor: shopfront ----------
  caja(5.2, 18.4, 0, 0.35, 0.12, 0.36, 'liso', 0x5b5d60);
  const vit = [[5.25, 6.4], [9.0, 11.2], [11.2, 13.4], [15.3, 16.85], [16.85, 18.35]];
  for (const [a, b] of vit) {
    ventana('frente', a, b, 0.35, 2.9, 0.35, { vidrio: VIDC, marco: 0xa9adaf, nx: 2 });
  }
  for (let i = 0; i < 6; i++) {
    const a = 5.25 + i * 2.183;
    ventana('frente', a, a + 2.183, 2.95, 3.9, 0.35, { vidrio: 0x7f9096, marco: 0xa9adaf });
  }
  // entrance, with dark surround and panel above
  caja(6.4, 9.0, 0, 2.94, 0.1, 0.36, 'liso', 0x2b2d30);
  ventana('frente', 6.65, 8.75, 0.35, 2.3, 0.1, { vidrio: 0x34424a, marco: 0x9a9da0, nx: 2 });
  aviso('frente', 6.6, 8.8, 2.4, 2.85, 0.07, 'BODYTECH', { fondo: 0xe8e8e6, tinta: 0x222222 });
  // red cabinet beside the glazing
  caja(13.45, 15.25, 0, 2.6, 0.05, 0.36, 'liso', 0xa3262b);
  ventana('frente', 13.6, 15.1, 0.5, 2.3, 0.05, { vidrio: 0x4a3336, marco: 0xb8292f, nx: 3, ny: 3 });
  // access ramp and railing
  caja(5.2, 13.2, 0, 0.3, -1.0, 0.2, 'concreto', 0x9a9890);
  baranda('frente', 5.3, 13.1, 0.3, -0.9, { alto: 0.95, color: 0xb9bdc0, cada: 0.6 });
  // service door on the right pier
  pano('frente', 18.8, 19.7, 0, 2.2, 0.015, 'metal', 0x4a4c50);

  // ---------- Right side: curtain wall behind blue steel frame ----------
  const filas = [[2.85, 5.05], [5.35, 7.55], [7.75, 10.0], [10.15, 12.3]];
  for (let f = 0; f < 4; f++) {
    for (let c = 0; c < 8; c++) {
      const a = 0.65 + c * 1.915;
      ventana('der', a, a + 1.915, filas[f][0], filas[f][1], 19.0,
        { vidrio: (c + f) % 3 ? VID : 0x3f5866, marco: ACERO, nx: 2, ny: f === 1 ? 1 : 2 });
    }
  }
  // sign band wrapping the corner
  caja(19.0, 19.9, 12.35, 14, 0.6, 14.3, 'liso', NEGRO);
  aviso('der', 1.9, 12.2, 12.55, 13.8, 19.92, 'BODYTECH®', { fondo: NEGRO, tinta: 0xf4f4f4 });
  cuad([19.92, 13.5, 0.45], [19.92, 13.7, 0.7], [19.92, 13.7, 1.85], [19.92, 13.42, 1.7], 'liso', 0xf4f4f4);
  cuad([19.92, 12.65, 0.8], [19.92, 12.65, 1.1], [19.92, 13.5, 1.8], [19.92, 13.5, 1.4], 'liso', 0xf4f4f4);
  // gallery
  caja(19.0, 19.85, 5.08, 5.3, 0.6, 15.95, 'metal', 0x6f8290);
  baranda('der', 0.7, 15.9, 5.3, 19.8, { alto: 1.0, color: ACERO, cada: 0.5 });
  // posts, beams and ties
  const post = [0.65, 3.7, 6.75, 9.8, 12.85, 15.8];
  for (const z of post) {
    caja(19.7, 19.85, 0, 12.4, z, z + 0.15, 'metal', ACERO);
    caja(19.0, 19.7, 7.58, 7.7, z, z + 0.12, 'metal', ACERO);
    caja(19.0, 19.7, 10.02, 10.14, z, z + 0.12, 'metal', ACERO);
    caja(19.0, 19.7, 12.25, 12.4, z, z + 0.12, 'metal', ACERO);
  }
  for (const y of [7.56, 10.0, 12.25]) {
    caja(19.7, 19.85, y, y + 0.15, 0.6, 15.95, 'metal', ACERO);
  }
  // slanted struts at mid height
  for (let i = 0; i < 10; i++) {
    const z = 0.9 + i * 1.5;
    cuad([19.78, 6.3, z], [19.78, 6.3, z + 0.1], [19.78, 7.6, z + 0.85], [19.78, 7.6, z + 0.75], 'metal', 0xc3d0d8);
  }
  // grey base, planter and exterior stair
  caja(19.0, 19.9, 0, 2.5, 0.6, 3.0, 'concreto', 0x6d7073);
  caja(19.1, 19.8, 2.5, 2.8, 0.9, 2.9, 'liso', 0x4e6b3a);
  for (let i = 0; i < 14; i++) {
    const z = 4.4 + i * 0.33;
    caja(19.0, 19.68, 0, 0.19 * (i + 1), z, z + 0.33, 'concreto', i % 2 ? 0x7c7e80 : 0x8a8c8d);
  }
  caja(19.0, 19.9, 0, 2.66, 9.02, 11.6, 'concreto', 0x6d7073);
  baranda('der', 9.1, 11.5, 2.66, 19.82, { alto: 1.0, color: ACERO, cada: 0.4 });
  // garage opening at the rear of the side
  pano('der', 12.95, 15.7, 0, 2.5, 19.02, 'metal', 0x35383b);
  for (let i = 1; i < 6; i++) {
    pano('der', 12.95, 15.7, i * 0.42, i * 0.42 + 0.04, 19.03, 'metal', 0x55585b);
  }

  // ---------- Back ----------
  for (const y of [4.6, 8.2, 11.6]) {
    pano('fondo', 1.45, 18.95, y, y + 0.12, 16.02, 'liso', 0x6a6b6c);
  }
  rejilla(3, 17.5, 5.0, 11.4, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, { vidrio: VID, marco: 0x8d9296, nx: 2 });
  }, { margenX: 0.7, margenY: 0.8 });
  pano('fondo', 4, 5.2, 0, 2.2, 16.02, 'metal', 0x46494c);

  // ---------- Roof ----------
  techo(1.4, 19.0, 0.6, 16, 13.42, 'concreto', 0x77767a);
  caja(1.4, 19.0, 13.4, 14, 15.8, 16, 'concreto', LATERAL);
  caja(18.8, 19.0, 13.4, 14, 14.3, 15.8, 'concreto', LATERAL);
  // rooftop equipment
  caja(13.6, 15.2, 13.4, 14.9, 2.2, 3.8, 'metal', 0xc9c7bd);
  caja(13.8, 15.0, 14.9, 15.05, 2.4, 3.6, 'metal', 0x8f908c);
  caja(5.0, 7.4, 13.4, 14.6, 8, 10, 'metal', 0xb4b6b4);
  caja(8.4, 10.8, 13.4, 14.6, 8, 10, 'metal', 0xb4b6b4);
  caja(7.4, 8.4, 13.4, 13.9, 8.7, 9.3, 'metal', 0x9a9c9b);
  // lamp mast on the right corner
  caja(18.86, 18.96, 13.4, 16.3, 0.9, 1.0, 'metal', 0x3a3c3f);
  caja(18.2, 18.96, 16.28, 16.4, 0.86, 1.04, 'metal', 0x3a3c3f);
}
