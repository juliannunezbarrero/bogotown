export const medidas = { ancho: 19, fondo: 32.9, alto: 5.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24252a, NEGRO2 = 0x1b1c20, PARDO = 0x2f292b, BLANCO = 0xe6e7e4;
  const VERDE = 0x11603a, AMAR = 0xe0b02c, GRIS = 0x7d8286, VID = 0x5d6b70, VOSC = 0x2c363b;
  const CUB = 0x77756f, MURO = 0xb3aea3;

  // ---------- main body ----------
  caja(0.03, 18.97, 0, 4.1, 5.0, 25.75, 'concreto', MURO);
  techo(0.05, 18.95, 9.05, 25.7, 4.12, 'concreto', CUB);
  caja(0.03, 10.95, 0, 3.8, 25.75, 32.75, 'concreto', MURO);
  techo(0.05, 10.9, 25.8, 32.7, 3.82, 'concreto', CUB);
  // parapets
  caja(0.03, 0.2, 4.1, 4.4, 9, 25.75, 'concreto', MURO);
  caja(18.8, 18.97, 4.1, 4.4, 9, 25.75, 'concreto', MURO);
  caja(0.2, 18.8, 4.1, 4.4, 25.58, 25.75, 'concreto', MURO);
  caja(0.03, 0.2, 3.8, 4.05, 25.75, 32.75, 'concreto', MURO);
  caja(10.78, 10.95, 3.8, 4.05, 25.75, 32.75, 'concreto', MURO);
  caja(0.2, 10.78, 3.8, 4.05, 32.58, 32.75, 'concreto', MURO);
  // skylights
  for (let i = 0; i < 3; i++) {
    const z = 12 + i * 4.3;
    for (const x of [4, 12]) {
      caja(x, x + 2.6, 4.1, 4.35, z, z + 1.6, 'metal', 0x8d9194);
      techo(x + 0.1, x + 2.5, z + 0.1, z + 1.5, 4.37, 'vidrio', 0x8fa3aa);
    }
  }
  // back faces
  for (let i = 0; i < 3; i++) ventana('fondo', 1.2 + i * 3.2, 3.2 + i * 3.2, 1.5, 2.8, 32.75, {vidrio: VID, marco: 0xc9cbc9, nx: 3});
  for (let i = 0; i < 2; i++) ventana('fondo', 12.2 + i * 2.3, 13.9 + i * 2.3, 1.5, 2.8, 25.75, {vidrio: VID, marco: 0xc9cbc9, nx: 2});
  pano('fondo', 17.1, 18.1, 0, 2.2, 25.78, 'metal', 0x4a4d50);

  // ---------- low dark wall behind the pharmacy ----------
  caja(0.02, 6.35, 3.0, 4.6, 4.7, 9.0, 'liso', NEGRO);
  techo(0.1, 6.3, 4.8, 8.95, 4.62, 'concreto', CUB);

  // ---------- TANGO ----------
  caja(6.35, 11.25, 2.62, 5.5, 4.65, 9.0, 'liso', NEGRO);
  caja(11.25, 15.0, 2.62, 5.5, 4.75, 9.0, 'liso', PARDO);
  techo(6.45, 14.9, 4.85, 8.9, 5.52, 'concreto', CUB);
  caja(6.35, 11.25, 5.5, 5.57, 4.65, 4.8, 'metal', 0x3a3b3f);
  caja(11.25, 15.0, 5.5, 5.57, 4.75, 4.9, 'metal', 0x3a3b3f);
  for (const x of [12.5, 13.75]) pano('frente', x, x + 0.02, 2.95, 5.45, 4.74, 'liso', 0x1c191a);
  aviso('frente', 7.5, 11.15, 4.42, 5.42, 4.63, 'tango', {fondo: NEGRO, tinta: 0xf0f0ee});
  aviso('frente', 10.25, 11.15, 4.2, 4.38, 4.63, 'Est. 1991', {fondo: NEGRO, tinta: 0xd8d8d6});
  // louvres
  pano('frente', 7.5, 11.0, 3.6, 4.16, 4.64, 'liso', 0x131417);
  for (let i = 0; i < 6; i++) caja(7.5, 11.0, 3.62 + i * 0.095, 3.655 + i * 0.095, 4.6, 4.66, 'metal', 0x34363b);
  aviso('frente', 7.45, 11.05, 3.05, 3.5, 4.63, 'DISCOS Y LIBROS', {fondo: NEGRO, tinta: 0xeeeeec});
  // light strip with street number
  caja(6.35, 10.85, 2.62, 2.88, 4.58, 4.7, 'liso', 0xd2d2ce);
  aviso('frente', 8.7, 9.5, 2.65, 2.85, 4.57, '6863', {fondo: 0xd2d2ce, tinta: 0x2a2a2c});
  // yellow mural
  caja(11.4, 13.7, 3.75, 4.35, 4.71, 4.78, 'liso', 0xe3ad3c);
  const mural = [0xf0d27a, 0xd98a2b, 0xefc65a, 0xc97a35, 0xf3dfa0, 0xe09a30];
  for (let i = 0; i < 6; i++) {
    const x = 11.46 + i * 0.37, d = (i % 3) * 0.09;
    cuad([x, 3.8 + d, 4.7], [x + 0.26, 3.86 + d, 4.7], [x + 0.32, 4.06 + d, 4.7], [x + 0.06, 4.1 + d, 4.7], 'liso', mural[i]);
  }
  // recessed ground floor
  pano('frente', 6.2, 13.95, 0, 2.62, 4.97, 'liso', NEGRO2);
  caja(6.2, 6.5, 0, 2.62, 4.67, 5.0, 'liso', NEGRO);
  caja(7.85, 8.05, 0, 2.62, 4.67, 5.0, 'liso', NEGRO);
  caja(10.7, 11.35, 0, 2.62, 4.67, 5.0, 'liso', NEGRO);
  caja(13.72, 13.95, 0, 2.62, 4.77, 5.0, 'liso', NEGRO);
  caja(6.5, 7.85, 0, 0.5, 4.75, 5.0, 'liso', NEGRO);
  caja(9.2, 10.7, 0, 0.5, 4.75, 5.0, 'liso', NEGRO);
  ventana('frente', 6.5, 7.85, 0.5, 2.6, 4.95, {vidrio: VID, marco: 0x55585b, nx: 2});
  ventana('frente', 8.05, 9.2, 0.03, 2.6, 4.95, {vidrio: VOSC, marco: 0x8a2a28, nx: 2});
  ventana('frente', 9.2, 10.7, 0.5, 2.6, 4.95, {vidrio: VID, marco: 0x55585b, nx: 2});
  caja(11.35, 12.2, 0, 0.55, 4.8, 5.0, 'liso', NEGRO);
  ventana('frente', 11.35, 12.2, 0.55, 2.4, 4.95, {vidrio: VOSC, marco: 0xa9acad});
  ventana('frente', 12.25, 13.72, 0.03, 2.4, 4.95, {vidrio: VOSC, marco: 0xa9acad, nx: 2});

  // ---------- CRUZ VERDE (left wing) ----------
  caja(0.05, 6.0, 0, 2.6, 0.4, 5.0, 'liso', 0xc9ceca);
  caja(0.02, 6.25, 2.4, 3.25, 0.12, 4.7, 'liso', BLANCO);
  caja(0.02, 0.4, 0, 2.4, 0.12, 0.6, 'liso', BLANCO);
  caja(5.8, 6.25, 0, 2.4, 0.12, 0.6, 'liso', BLANCO);
  caja(5.85, 6.25, 0, 2.4, 4.3, 4.68, 'liso', BLANCO);
  caja(0.4, 5.8, 0, 0.14, 0.2, 0.45, 'concreto', 0xa8a69f);
  caja(5.95, 6.2, 0, 0.14, 0.6, 4.3, 'concreto', 0xa8a69f);
  ventana('frente', 0.4, 2.1, 0.14, 2.4, 0.38, {vidrio: 0x7d9394, marco: 0xc4c8c8});
  ventana('frente', 2.1, 4.1, 0.14, 2.4, 0.38, {vidrio: 0x5f7476, marco: 0xc4c8c8, nx: 2});
  ventana('frente', 4.1, 5.8, 0.14, 2.4, 0.38, {vidrio: 0x7d9394, marco: 0xc4c8c8});
  ventana('der', 0.6, 4.3, 0.14, 2.4, 6.02, {vidrio: 0x7d9394, marco: 0xc4c8c8, nx: 3});
  // posters and coloured display
  pano('frente', 4.55, 5.25, 1.1, 2.0, 0.3, 'liso', 0xa9cfdd);
  pano('frente', 4.65, 5.15, 1.15, 1.42, 0.29, 'liso', 0x2d62a8);
  caja(4.55, 5.25, 1.1, 2.0, 0.305, 0.4, 'liso', 0xa9cfdd);
  caja(6.0, 6.1, 1.35, 2.1, 0.95, 1.5, 'liso', 0xc2304a);
  caja(6.0, 6.1, 0.55, 1.25, 0.95, 1.5, 'liso', 0xd5e3ec);
  caja(6.0, 6.1, 0.2, 2.35, 3.3, 3.75, 'liso', 0x8fae3a);
  // wrap-around sign box
  caja(0.02, 6.5, 2.72, 3.45, -0.22, 4.55, 'liso', VERDE);
  caja(0.02, 6.53, 2.62, 2.73, -0.25, 4.55, 'liso', AMAR);
  techo(0.05, 6.45, -0.18, 4.5, 3.47, 'metal', 0x8b8e8c);
  aviso('frente', 0.4, 1.75, 2.88, 3.16, -0.235, 'DROGUERÍA', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 2.85, 4.85, 2.82, 3.32, -0.235, 'CruzVerde.', {fondo: VERDE, tinta: 0xffffff});
  cuad([4.95, 2.74, -0.23], [5.4, 2.74, -0.23], [5.4, 2.95, -0.23], [5.36, 3.1, -0.23], 'liso', BLANCO);
  cuad([5.95, 3.43, -0.23], [6.48, 3.43, -0.23], [6.48, 2.74, -0.23], [6.25, 3.0, -0.23], 'liso', BLANCO);
  caja(5.62, 5.8, 2.79, 3.39, -0.25, -0.2, 'liso', 0xffffff);
  caja(5.41, 6.01, 3.0, 3.18, -0.25, -0.2, 'liso', 0xffffff);
  // return side of the sign (facing the courtyard)
  aviso('der', 1.45, 2.45, 2.9, 3.14, 6.515, 'DROGUERÍA', {fondo: VERDE, tinta: 0xffffff});
  aviso('der', 2.6, 3.85, 2.85, 3.28, 6.515, 'CruzVerde.', {fondo: VERDE, tinta: 0xffffff});
  cuad([6.51, 2.74, -0.2], [6.51, 2.74, 0.15], [6.51, 3.2, 0.12], [6.51, 3.43, -0.2], 'liso', BLANCO);
  cuad([6.51, 2.74, 0.85], [6.51, 2.74, 1.2], [6.51, 3.43, 1.4], [6.51, 3.43, 1.15], 'liso', BLANCO);
  for (const z of [0.52, 4.2]) {
    caja(6.48, 6.53, 2.82, 3.36, z - 0.08, z + 0.08, 'liso', 0xffffff);
    caja(6.48, 6.53, 3.01, 3.17, z - 0.27, z + 0.27, 'liso', 0xffffff);
  }
  // bunting under the sign
  const band = [0xcdb4dc, 0xf1eef0, 0xb79acb, 0xe9d3dc];
  for (let i = 0; i < 15; i++) {
    const x = 0.15 + i * 0.42;
    cuad([x, 2.64, -0.2], [x + 0.26, 2.64, -0.2], [x + 0.14, 2.36, -0.2], [x + 0.12, 2.36, -0.2], 'liso', band[i % 4]);
  }
  for (let i = 0; i < 11; i++) {
    const z = 0 + i * 0.41;
    cuad([6.48, 2.64, z], [6.48, 2.64, z + 0.26], [6.48, 2.36, z + 0.14], [6.48, 2.36, z + 0.12], 'liso', band[i % 4]);
  }

  // ---------- CARLOS NIETO (right wing) ----------
  caja(14.0, 18.93, 0, 3.1, 0.42, 5.0, 'liso', NEGRO2);
  caja(13.95, 18.95, 3.1, 4.55, 0.35, 9.0, 'metal', GRIS);
  techo(14.05, 18.9, 0.45, 4.7, 4.57, 'concreto', CUB);
  techo(15.05, 18.9, 4.7, 8.95, 4.57, 'concreto', CUB);
  caja(13.92, 18.96, 4.5, 4.62, 0.32, 0.45, 'metal', 0x3c3f42);
  caja(13.92, 14.05, 4.5, 4.62, 0.45, 4.62, 'metal', 0x3c3f42);
  caja(13.88, 18.96, 3.05, 3.27, 0.1, 0.5, 'liso', 0xb9bbba);
  caja(13.88, 14.05, 3.05, 3.27, 0.5, 4.62, 'liso', 0xb9bbba);
  // panel joints
  for (let i = 1; i < 6; i++) {
    const x = 13.95 + i * 0.833;
    caja(x - 0.02, x + 0.02, 3.27, 4.5, 0.32, 0.36, 'metal', 0x33363a);
  }
  for (let i = 1; i < 5; i++) {
    const z = 0.35 + i * 0.85;
    caja(13.92, 13.96, 3.27, 4.5, z - 0.02, z + 0.02, 'metal', 0x33363a);
  }
  // main sign
  caja(14.85, 18.1, 3.63, 4.12, 0.25, 0.36, 'metal', 0xa9adb0);
  aviso('frente', 14.88, 18.07, 3.65, 4.1, 0.235, 'carlos nieto', {fondo: 0xa9adb0, tinta: 0x2f5fa8});
  // shop window
  caja(14.0, 18.93, 0, 0.45, 0.3, 0.45, 'liso', 0x202126);
  caja(14.0, 14.65, 0.45, 2.65, 0.3, 0.45, 'liso', 0x202126);
  caja(18.78, 18.93, 0.45, 2.65, 0.3, 0.45, 'liso', 0x202126);
  caja(14.0, 18.93, 2.65, 3.06, 0.3, 0.45, 'liso', 0x202126);
  ventana('frente', 14.65, 18.6, 0.45, 2.65, 0.4, {vidrio: 0x46535a, marco: 0x17181b});
  caja(18.6, 18.78, 0.45, 1.2, 0.33, 0.45, 'liso', 0x2f4fa0);
  caja(18.6, 18.78, 1.2, 1.9, 0.33, 0.45, 'liso', 0x7a3a78);
  caja(18.6, 18.78, 1.9, 2.65, 0.33, 0.45, 'liso', 0xc22f35);
  // tile joints on the black cladding
  for (let i = 1; i < 6; i++) pano('frente', 14.0 + i * 0.82, 14.015 + i * 0.82, 0.02, 0.43, 0.29, 'liso', 0x3c3d42);
  // courtyard side: entrance and dark blue sign
  ventana('izq', 1.7, 2.9, 0.03, 2.35, 13.99, {vidrio: VOSC, marco: 0x5a5d61, nx: 2});
  ventana('izq', 0.75, 1.45, 0.5, 2.35, 13.99, {vidrio: VOSC, marco: 0x2a2b2e});
  caja(13.86, 14.0, 2.72, 3.75, 1.5, 3.1, 'liso', 0x1b2140);
  aviso('izq', 1.6, 3.0, 2.95, 3.4, 13.85, 'carlos nieto', {fondo: 0x1b2140, tinta: 0x4f7fd0});

  // ---------- rooftop equipment ----------
  caja(16.4, 17.3, 4.55, 5.1, 6.2, 7.1, 'liso', 0x2a2b2d);
  caja(17.6, 18.3, 4.55, 4.95, 6.4, 7.0, 'metal', 0x8f9396);
  caja(15.0, 15.5, 4.55, 5.35, 5.6, 7.6, 'metal', 0x85898c);
  caja(2.0, 3.1, 4.1, 4.9, 10.0, 10.8, 'metal', 0xa3a6a7);
}
