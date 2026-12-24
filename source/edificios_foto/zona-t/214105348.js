export const medidas = { ancho: 10.1, fondo: 39.1, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, ZB = 38.95, R = 2.6;
  const blanco = 0xe6e5e2, blanco2 = 0xd9d8d4, junta = 0xc6c5c1;
  const beige = 0xa39a88, oscuro = 0x4b443d, vid = 0x3c4643, verde = 0xb4c9bf;
  const negro = 0x25282a, crema = 0xd8cdb9;
  const A = 0.9, B = 8.3;

  // ---------- Main massing ----------
  caja(0, W, 0, 11.9, R, ZB, 'liso', blanco);
  // front frame: side piers and horizontal bands around the deep openings
  caja(0, A, 0, 11.9, 0, R, 'liso', blanco);
  caja(B, W, 4.15, 11.9, 0, R, 'liso', blanco);
  caja(A, B, 4.15, 4.95, 0, R, 'liso', blanco);
  caja(A, B, 7.65, 8.4, 0, R, 'liso', blanco);
  caja(A, B, 11.0, 11.9, 0, R, 'liso', blanco);
  // parapets
  caja(0, W, 11.9, 12.4, 0, 0.3, 'liso', blanco);
  caja(0, 0.25, 11.9, 12.4, 0.3, ZB - 0.25, 'liso', blanco);
  caja(W - 0.25, W, 11.9, 12.4, 0.3, ZB - 0.25, 'liso', blanco);
  caja(0, W, 11.9, 12.4, ZB - 0.25, ZB, 'liso', blanco);
  techo(0.25, W - 0.25, 0.3, ZB - 0.25, 11.93, 'concreto', 0x9b9a95);

  // ---------- Upper terraces ----------
  const pisos = [[4.95, 7.65], [8.4, 11.0]];
  const cols = [2.65, 6.15];
  for (const [y0, y1] of pisos) {
    // recessed glazing at the back of the terrace
    pano('frente', A, B, y0, y1, R - 0.02, 'liso', oscuro);
    rejilla(A + 0.1, B - 0.1, y0 + 0.05, y1 - 0.25, 5, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, R - 0.04, {vidrio: vid, marco: negro, grosor: 0.05});
    }, {margenX: 0.03, margenY: 0});
    // dark soffit and warm terrace floor
    caja(A, B, y1 - 0.06, y1, 0.3, R - 0.12, 'liso', 0x5b5147);
    techo(A, B, 0.02, R - 0.12, y0 + 0.02, 'concreto', 0x8f877b);
    // exposed concrete columns
    for (const x of cols) caja(x, x + 0.38, y0, y1, 0.4, 0.95, 'concreto', beige);
    // glass balustrade
    baranda('frente', A, B, y0, 0.2, {alto: 0.85, color: 0xb9c6c2, vidrio: 0xa9beb7});
    // terrace planters with vegetation
    for (const x of [1.3, 4.6, 7.0]) {
      caja(x, x + 0.8, y0, y0 + 0.45, 1.1, 1.5, 'liso', 0x57534b);
      for (let k = 0; k < 6; k++) {
        const c = x + 0.1 + k * 0.12;
        const h = y0 + 1.15 + ((k * 5) % 4) * 0.22;
        const d = (k % 2 ? 0.16 : -0.16);
        cuad([c - 0.03, y0 + 0.4, 1.3], [c + 0.05, y0 + 0.4, 1.3],
             [c + 0.18 + d, h, 1.3 + d], [c - 0.08 + d, h - 0.2, 1.3 + d],
             'liso', k % 2 ? 0x4d6536 : 0x3b5230);
      }
    }
  }

  // ---------- Ground floor: shopfront ----------
  // left display window
  caja(A, 2.95, 0, 4.15, 0.35, R, 'liso', crema);
  ventana('frente', A, 2.95, 0.1, 4.15, 0.35, {vidrio: 0x8c9b91, marco: 0xc9d2cc, grosor: 0.05, nx: 2});
  caja(A, 2.95, 0, 0.1, 0.25, 0.35, 'liso', blanco2);
  // pale glass / white fin between display and entrance
  caja(2.95, 3.35, 0, 4.15, 0.12, R, 'liso', 0xd5dfd8);
  // recessed entrance
  caja(3.35, 6.5, 0, 4.15, 1.1, R, 'liso', crema);
  ventana('frente', 3.35, 4.3, 0.05, 2.85, 1.1, {vidrio: 0x7f7a6b, marco: negro, grosor: 0.06});
  ventana('frente', 4.3, 5.55, 0.05, 2.85, 1.1, {vidrio: 0x6d6555, marco: negro, grosor: 0.09, nx: 2});
  ventana('frente', 5.55, 6.5, 0.05, 2.85, 1.1, {vidrio: 0x7f7a6b, marco: negro, grosor: 0.06});
  // lintel with the sign, clerestory above
  caja(3.35, 6.5, 2.85, 3.4, 0.75, 1.1, 'liso', 0xc5d0c8);
  aviso('frente', 4.75, 6.4, 2.94, 3.31, 0.73, 'Massimo Dutti', {fondo: 0xc5d0c8, tinta: 0x26302c});
  ventana('frente', 3.35, 6.5, 3.4, 4.15, 1.1, {vidrio: 0x8fa399, marco: 0xc9d2cc, grosor: 0.05, nx: 3});
  // door pulls
  caja(4.8, 4.84, 0.8, 1.9, 1.0, 1.1, 'metal', 0x33363a);
  caja(5.01, 5.05, 0.8, 1.9, 1.0, 1.1, 'metal', 0x33363a);
  // right glass display box, with glazed return facing the entrance
  caja(6.5, B, 0, 4.15, 0.3, R, 'liso', 0xc4d2c9);
  ventana('frente', 6.5, B, 0.08, 4.15, 0.3, {vidrio: 0x82968b, marco: 0xc3d0c8, grosor: 0.05});
  pano('izq', 0.32, 1.1, 0.08, 4.15, 6.48, 'vidrio', verde);
  // frosted safety strips on the glass
  for (let i = 0; i < 14; i++) {
    const x = 6.62 + i * 0.115;
    pano('frente', x, x + 0.06, 1.1, 1.3, 0.22, 'liso', 0xdce5df);
  }
  for (let i = 0; i < 15; i++) {
    const x = 1.05 + i * 0.12;
    pano('frente', x, x + 0.06, 1.1, 1.3, 0.27, 'liso', 0xdce5df);
  }

  // ---------- Right pier with tall recessed service door ----------
  caja(B, 8.7, 0, 4.15, 0, R, 'liso', blanco);
  caja(9.75, W, 0, 4.15, 0, R, 'liso', blanco);
  caja(8.7, 9.75, 0, 4.15, 0.75, R, 'liso', 0xd6d0c5);
  caja(8.78, 9.67, 0.04, 2.55, 0.7, 0.75, 'liso', 0xded8cd);
  pano('frente', 8.7, 9.75, 2.57, 2.6, 0.735, 'liso', 0xaaa59b);
  caja(8.85, 8.93, 1.0, 1.2, 0.64, 0.7, 'metal', 0x26282a);
  pano('frente', 8.42, 8.54, 1.3, 1.48, -0.01, 'liso', 0x3a3c3e);

  // ---------- Subtle cladding joints ----------
  for (const y of [4.55, 6.3, 8.02, 9.7, 11.45]) {
    pano('frente', B, W, y, y + 0.015, -0.008, 'liso', junta);
    pano('frente', 0, A, y, y + 0.015, -0.008, 'liso', junta);
  }
  for (const x of [2.7, 4.6, 6.45]) {
    pano('frente', x, x + 0.015, 11.0, 12.4, -0.008, 'liso', junta);
    pano('frente', x, x + 0.015, 7.65, 8.4, -0.008, 'liso', junta);
    pano('frente', x, x + 0.015, 4.15, 4.95, -0.008, 'liso', junta);
  }
  // metal coping
  caja(0, W, 12.4, 12.44, 0, 0.3, 'metal', 0xc9c9c6);

  // ---------- Set-back roof volume and equipment ----------
  caja(0.5, W - 0.5, 11.9, 13.5, 8, 22, 'liso', blanco2);
  caja(0.4, W - 0.4, 13.5, 13.6, 7.9, 22.1, 'liso', 0xbdbcb7);
  rejilla(1.0, 9.1, 12.2, 13.2, 4, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 8, {vidrio: vid, marco: 0x6b6e6e, grosor: 0.05});
  }, {margenX: 0.15, margenY: 0});
  for (let i = 0; i < 3; i++) {
    const z = 25 + i * 3.6;
    caja(2.2, 4.2, 11.9, 13.1, z, z + 1.6, 'metal', 0xa9adad);
    techo(2.5, 3.9, z + 0.25, z + 1.35, 13.12, 'metal', 0x4b4f50);
  }
  caja(6.0, 8.2, 11.9, 12.3, 25, 34, 'metal', 0xb5b8b7);

  // ---------- Party walls: blank, with slab joints ----------
  for (const y of [4.55, 8.02]) {
    pano('izq', 0, ZB, y, y + 0.03, -0.005, 'liso', junta);
    pano('der', 0, ZB, y, y + 0.03, W + 0.005, 'liso', junta);
  }

  // ---------- Back facade ----------
  for (const [y0, y1] of [[5.6, 7.4], [9.0, 10.8]]) {
    rejilla(0.8, 9.3, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: vid, marco: 0x55595a, nx: 2});
    }, {margenX: 0.2, margenY: 0});
  }
  caja(1.2, 4.0, 0, 3.0, ZB, ZB + 0.06, 'metal', 0x8b8f90);
  caja(7.4, 8.4, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x6f7374);
  ventana('fondo', 4.8, 6.8, 1.4, 2.8, ZB, {vidrio: vid, marco: 0x55595a, nx: 2});
}
