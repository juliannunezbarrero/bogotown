export const medidas = { ancho: 9.8, fondo: 19.8, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1c2f9c, AZUL2 = 0x15247c, VERDE = 0x4fa58a, VERDE2 = 0x3f8c74;
  const LIMA = 0x6cbf35, BLANCO = 0xdcdcd8, NARANJA = 0xc4532a, LADR = 0xa9694a;
  const NEGRO = 0x17181a, AMAR = 0xd9dc4a, GRIS = 0x8b8d8c;
  const W = 9.8, F = 19.7, M = 4.63, R = 1.6;

  // ---------- main volume behind the shopfronts ----------
  caja(0, W, 0, 3.5, R, F, 'ladrillo', LADR);
  // party walls and back parapet around the roof
  caja(0, 0.15, 3.5, 4.1, 0.2, F, 'ladrillo', LADR);
  caja(W - 0.15, W, 3.5, 4.1, 0.2, F, 'ladrillo', LADR);
  caja(0.15, W - 0.15, 3.5, 4.1, F - 0.15, F, 'ladrillo', LADR);
  caja(M - 0.07, M + 0.07, 3.5, 4.1, 0.2, F - 0.15, 'concreto', 0x9a958c);
  // low double-pitch sheet roof
  inclinado(0.15, W - 0.15, 3.55, 0.2, 3.98, 10, 'metal', GRIS);
  inclinado(0.15, W - 0.15, 3.98, 10, 3.55, F - 0.15, 'metal', GRIS);
  caja(0.15, W - 0.15, 3.94, 4.02, 9.88, 10.12, 'metal', 0x747676);
  // translucent roof sheets
  for (const x of [2, 7]) {
    inclinado(x, x + 0.9, 3.69, 3, 3.905, 8, 'liso', 0xb9c4c2);
    inclinado(x, x + 0.9, 3.905, 12, 3.69, 17, 'liso', 0xb9c4c2);
  }

  // ---------- blue shop (left) ----------
  caja(0, 1.5, 0, 4.2, 0, 0.2, 'liso', AZUL);
  caja(0, 1.5, 0, 3.5, 0.2, R, 'liso', AZUL);
  caja(1.5, M, 2.87, 4.2, 0, 0.2, 'liso', AZUL);
  caja(1.5, M, 2.87, 3.5, 0.2, R, 'liso', 0x77777a);
  caja(4.55, M, 0, 2.87, 0, R, 'liso', AZUL);
  caja(0, M, 4.2, 4.24, 0, 0.22, 'liso', AZUL2);
  // block joints
  for (const y of [0.7, 1.4, 2.1, 2.8, 3.5]) pano('frente', 0, y > 2.87 ? 0.94 : 1.42, y, y + 0.012, -0.006, 'liso', AZUL2);
  // white door frame and half-rolled shutter
  caja(1.43, 1.52, 0, 2.87, -0.03, 0.15, 'metal', BLANCO);
  caja(4.5, 4.56, 0, 2.87, 0.02, 0.15, 'metal', BLANCO);
  caja(1.43, 4.56, 2.8, 2.9, -0.04, 0.15, 'metal', BLANCO);
  caja(1.5, 4.52, 2.36, 2.82, 0.07, 0.18, 'metal', 0xcfcfca);
  for (let i = 0; i < 5; i++) caja(1.52, 4.5, 2.37 + i * 0.09, 2.43 + i * 0.09, 0.045, 0.08, 'metal', 0xe2e2dd);
  caja(1.52, 4.5, 2.31, 2.37, 0.04, 0.18, 'metal', 0x9c9c98);
  // recessed interior front
  caja(1.5, 4.55, 0, 0.04, 0, R, 'concreto', 0x6c6a66);
  ventana('frente', 1.5, 4.55, 0.04, 2.87, R, {vidrio: 0x1d2124, marco: 0x2a2a2a, grosor: 0.05, nx: 3, ny: 1});
  // wooden display counter, white panels and washbasin unit
  caja(1.75, 2.85, 0.04, 0.98, 0.75, 1.25, 'liso', 0x4d3522);
  caja(1.7, 2.9, 0.98, 1.05, 0.7, 1.3, 'liso', 0xb98a50);
  for (let i = 0; i < 3; i++) pano('frente', 1.8 + i * 0.35, 2.1 + i * 0.35, 0.15, 0.75, 0.74, 'vidrio', 0x47433c);
  caja(1.54, 1.92, 0.04, 0.72, 0.3, 0.38, 'liso', 0xd5d8dc);
  caja(2.75, 3.4, 0.04, 0.6, 0.45, 0.9, 'liso', 0x211d1c);
  caja(2.7, 3.45, 0.6, 0.68, 0.4, 0.95, 'liso', 0xeeeeea);
  // LED board and house number
  caja(1.63, 2.38, 2.44, 2.65, -0.01, 0.06, 'liso', NEGRO);
  aviso('frente', 1.66, 2.35, 2.47, 2.62, -0.02, 'ABIERTO', {fondo: 0x101512, tinta: 0xbfe8d8});
  caja(2.9, 3.24, 2.71, 2.88, -0.06, 0.06, 'liso', 0x1c2352);
  aviso('frente', 2.91, 3.23, 2.72, 2.87, -0.07, '161 - 63', {fondo: 0x1c2352, tinta: 0xffffff});
  // vent
  caja(3.97, 4.41, 3.77, 4.0, -0.02, 0.02, 'metal', 0x20264a);
  pano('frente', 4.0, 4.38, 3.8, 3.97, -0.03, 'liso', 0x0b0d14);

  // sign: Cocinas Integrales y Pisos
  caja(0.94, 4.14, 2.92, 3.7, -0.2, 0, 'metal', 0xb9bac2);
  pano('frente', 0.98, 4.1, 2.95, 3.67, -0.21, 'liso', 0x7a78bd);
  pano('frente', 0.99, 1.5, 2.97, 3.65, -0.215, 'liso', 0xe6e6ea);
  pano('frente', 1.04, 1.45, 3.02, 3.58, -0.22, 'liso', 0x1d2450);
  cuad([1.07, 3.54, -0.225], [1.17, 3.54, -0.225], [1.28, 3.08, -0.225], [1.2, 3.08, -0.225], 'liso', 0xffffff);
  cuad([1.2, 3.08, -0.227], [1.28, 3.08, -0.227], [1.43, 3.54, -0.227], [1.35, 3.54, -0.227], 'liso', 0xffffff);
  cuad([1.22, 3.42, -0.23], [1.32, 3.54, -0.23], [1.42, 3.42, -0.23], [1.32, 3.3, -0.23], 'liso', 0xc8322c);
  aviso('frente', 1.53, 4.08, 3.41, 3.66, -0.22, 'COCINAS INTEGRALES', {fondo: 0x7a78bd, tinta: 0xffffff});
  aviso('frente', 1.75, 2.9, 3.12, 3.4, -0.22, 'Y PISOS', {fondo: 0x7a78bd, tinta: 0xffffff});
  aviso('frente', 1.53, 3.2, 2.96, 3.11, -0.22, '300 555 8145 - 300 552 6066 - 320 231 0179', {fondo: 0x7a78bd, tinta: 0xffffff});
  aviso('frente', 2.95, 4.08, 3.26, 3.4, -0.22, 'BIBLIOTECAS', {fondo: 0xe9e9ea, tinta: 0x16161a});
  aviso('frente', 2.95, 4.08, 3.12, 3.26, -0.22, 'CLOSETS - BAÑOS', {fondo: 0xe9e9ea, tinta: 0xc02a22});
  const tarj = [0xd9782d, 0xe8e8ee, 0x4b83c4, 0xe8e8ee];
  for (let i = 0; i < 4; i++) pano('frente', 3.26 + i * 0.2, 3.42 + i * 0.2, 2.98, 3.09, -0.22, 'liso', tarj[i]);

  // ---------- green shop (right) ----------
  caja(M, W, 2.95, 4.45, 0, 0.2, 'liso', VERDE);
  caja(8.35, W, 0, 2.95, 0, 0.2, 'liso', VERDE);
  caja(8.35, W, 0, 3.5, 0.2, R, 'liso', VERDE);
  caja(M, 8.35, 2.95, 3.5, 0.2, R, 'liso', 0x8a8c88);
  caja(M, W, 4.45, 4.49, 0, 0.22, 'liso', VERDE2);
  for (let i = 1; i < 11; i++) pano('frente', i * 0.4 > 3.3 ? 8.74 : 8.66, W, i * 0.4, i * 0.4 + 0.012, -0.006, 'liso', VERDE2);
  // projecting portal
  caja(4.61, 4.98, 0, 2.95, -0.2, R, 'liso', VERDE);
  caja(8.35, 8.65, 0, 2.95, -0.2, 0, 'liso', VERDE);
  caja(4.61, 8.65, 2.95, 3.33, -0.2, 0, 'liso', VERDE);
  caja(4.58, 8.68, 3.31, 3.36, -0.23, 0, 'liso', 0x62b79c);
  aviso('frente', 4.76, 8.4, 2.97, 3.3, -0.21, 'SPAXIO  INTEGRAL', {fondo: VERDE, tinta: 0xc65a2c});
  // orange rolled shutter
  caja(4.98, 8.35, 2.58, 2.95, 0.02, 0.18, 'metal', NARANJA);
  for (let i = 0; i < 4; i++) caja(4.99, 8.34, 2.6 + i * 0.09, 2.66 + i * 0.09, -0.01, 0.03, 'metal', 0xd4622f);
  caja(4.98, 8.35, 2.53, 2.59, 0, 0.18, 'metal', 0x7e3520);
  caja(6.25, 6.6, 2.77, 2.94, -0.05, 0.03, 'liso', 0x24302c);
  aviso('frente', 6.26, 6.59, 2.78, 2.93, -0.06, '161 - 63', {fondo: 0x24302c, tinta: 0xf0f0e0});
  caja(8.29, 8.35, 0, 2.58, 0.02, 0.14, 'metal', 0x5b625f);
  caja(4.98, 5.03, 0, 2.58, 0.02, 0.14, 'metal', 0xc9cbc8);
  // recessed interior front
  caja(4.98, 8.35, 0, 0.04, 0, R, 'liso', 0xa3a5a3);
  ventana('frente', 4.98, 8.35, 0.04, 2.95, R, {vidrio: 0x23282b, marco: 0x2a2a2a, grosor: 0.05, nx: 3, ny: 1});
  // displayed kitchen units
  caja(5.03, 5.7, 0.04, 0.88, 0.5, 1.2, 'liso', 0xdedbd0);
  caja(5.7, 5.78, 0.04, 0.88, 0.5, 1.2, 'liso', 0x2c7f7c);
  caja(5.02, 5.82, 0.88, 0.94, 0.46, 1.24, 'liso', 0xc8c9c6);
  pano('frente', 5.36, 5.375, 0.1, 0.85, 0.49, 'liso', 0x8c8a82);
  caja(5.45, 6.1, 1.5, 2.25, 1.15, R, 'liso', 0xe6e7e6);
  caja(5.02, 5.35, 1.65, 2.25, 0.9, R, 'liso', 0x1d1d1f);
  caja(5.95, 6.5, 0.04, 0.85, 0.95, 1.5, 'liso', 0x2a2422);
  caja(5.92, 6.55, 0.85, 0.91, 0.92, 1.53, 'liso', 0x5a544e);
  caja(6.7, 7.2, 0.04, 0.8, 0.75, 1.25, 'liso', 0xe4e4e2);
  caja(6.66, 7.24, 0.8, 0.86, 0.7, 1.3, 'liso', 0xf2f2ef);
  // vertical banner on the left post
  pano('frente', 4.76, 4.96, 1.25, 2.8, -0.21, 'liso', 0x1e2a22);
  const letras = 'COCINAS';
  for (let i = 0; i < 7; i++) {
    const y = 2.52 - i * 0.18;
    aviso('frente', 4.78, 4.94, y - 0.16, y, -0.22, letras[i], {fondo: 0x1e2a22, tinta: 0xd6e36a});
  }
  pano('frente', 4.79, 4.93, 2.58, 2.76, -0.22, 'liso', 0x9ccc3c);

  // large lime sign
  caja(4.72, 8.72, 3.36, 4.58, -0.35, 0, 'metal', 0x5aa82f);
  pano('frente', 4.76, 8.68, 3.4, 4.54, -0.36, 'liso', LIMA);
  aviso('frente', 4.92, 5.6, 4.13, 4.37, -0.37, 'SpaXio', {fondo: LIMA, tinta: 0xf3e04a});
  for (let i = 0; i < 3; i++) pano('frente', 4.94 + i * 0.22, 5.12 + i * 0.22, 3.88, 4.06, -0.37, 'liso', 0xb5dc3c);
  aviso('frente', 4.92, 5.6, 3.77, 3.85, -0.37, 'Innova - Crea - Decora', {fondo: LIMA, tinta: 0x1e3a18});
  aviso('frente', 5.68, 8.5, 4.21, 4.43, -0.37, 'TEL: 528 5658 - CEL: 321 274 19 72', {fondo: LIMA, tinta: 0xf5f8ee});
  aviso('frente', 4.95, 8.45, 3.45, 3.73, -0.37, 'COCINAS INTEGRALES', {fondo: LIMA, tinta: 0x10200f});
  // kitchen pictures
  pano('frente', 5.82, 6.48, 3.77, 4.16, -0.37, 'liso', 0xdfe8dc);
  for (let i = 0; i < 3; i++) pano('frente', 5.87 + i * 0.2, 6.02 + i * 0.2, 3.82, 4.11, -0.375, 'liso', i === 1 ? 0x8fb59a : 0x5fa878);
  pano('frente', 6.56, 7.32, 3.77, 4.16, -0.37, 'liso', 0xc9d2cc);
  pano('frente', 6.6, 6.95, 3.95, 4.12, -0.375, 'liso', 0x46534f);
  pano('frente', 6.75, 7.28, 3.8, 3.92, -0.375, 'liso', 0x2d3433);
  pano('frente', 7.02, 7.26, 3.98, 4.12, -0.375, 'liso', 0xf1f3ef);
  aviso('frente', 7.41, 8.15, 3.96, 4.17, -0.37, 'PUNTO DE', {fondo: AMAR, tinta: 0x24461c});
  aviso('frente', 7.41, 8.15, 3.76, 3.96, -0.37, 'FABRICA', {fondo: AMAR, tinta: 0x24461c});
  aviso('frente', 8.26, 8.5, 4.02, 4.16, -0.37, 'VISA', {fondo: 0xf0f0f4, tinta: 0x21409a});
  pano('frente', 8.26, 8.5, 3.84, 3.98, -0.37, 'liso', 0xe6cf4a);

  // hanging banner on the right wall
  caja(8.85, 9.7, 0.6, 2.3, -0.03, 0, 'liso', 0xb7d63c);
  caja(8.82, 9.73, 2.28, 2.32, -0.05, 0, 'liso', 0x6b4a2c);
  caja(8.82, 9.73, 0.57, 0.61, -0.05, 0, 'liso', 0x6b4a2c);
  cuad([8.84, 2.3, -0.02], [8.84, 2.32, -0.02], [9.28, 2.55, -0.02], [9.28, 2.53, -0.02], 'liso', 0x2b2b2b);
  cuad([9.28, 2.53, -0.02], [9.28, 2.55, -0.02], [9.71, 2.32, -0.02], [9.71, 2.3, -0.02], 'liso', 0x2b2b2b);
  caja(9.26, 9.3, 2.52, 2.56, -0.04, 0, 'metal', 0x444444);
  const lineas = ['COCINAS', 'INTEGRALES', 'CLOSET', 'BIBLIOTECAS', 'MUEBLES', 'PARA BAÑO', 'CENTRO DE', 'ENTRETENIMIENTO'];
  for (let i = 0; i < 8; i++) {
    const y = 2.25 - i * 0.15;
    aviso('frente', 8.89, 9.66, y - 0.14, y, -0.04, lineas[i], {fondo: 0xb7d63c, tinta: 0x15200f});
  }
  aviso('frente', 8.89, 9.66, 0.8, 1.03, -0.04, 'SpaXio', {fondo: 0x7fb52c, tinta: 0xf5ea58});
  pano('frente', 8.95, 9.6, 0.66, 0.76, -0.04, 'liso', 0xdfe86a);

  // ---------- razor wire above the green wall ----------
  const zc = 0.12, yc = 4.69, r = 0.23, ALAM = 0x6d6f70;
  for (let i = 0; i < 4; i++) {
    const x = 5.75 + i * 1.3;
    caja(x - 0.015, x + 0.015, 4.45, 4.88, zc - 0.015, zc + 0.015, 'metal', ALAM);
  }
  caja(5.75, 9.65, 4.68, 4.695, zc - 0.007, zc + 0.007, 'metal', ALAM);
  const N = 12, vueltas = 13, x0 = 5.95, paso = 0.27;
  const punto = (k, rr) => {
    const a = k * 2 * Math.PI / N;
    return [x0 + paso * k / N + rr * Math.sin(a), yc - rr * Math.cos(a), zc + 0.05 * Math.sin(a)];
  };
  for (let k = 0; k < N * vueltas; k++) {
    cuad(punto(k, r), punto(k + 1, r), punto(k + 1, r - 0.014), punto(k, r - 0.014), 'metal', ALAM);
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.4, 9.4, 1.1, 2.4, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) return;
    ventana('fondo', a0, a1, y0, y1, F, {vidrio: 0x46545a, marco: 0xc8c8c4, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  caja(3.2, 4.15, 0, 2.15, F, F + 0.05, 'metal', 0x5c6468);
  caja(0, W, 2.7, 2.9, F, F + 0.04, 'concreto', 0x9a958c);
}
