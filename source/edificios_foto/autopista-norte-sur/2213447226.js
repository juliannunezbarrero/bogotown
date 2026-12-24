export const medidas = { ancho: 6, fondo: 6, alto: 3.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92989a, GRISOSC = 0x676d70, BLANCO = 0xc9cbc6, AZUL = 0x1d3263;
  const OSCURO = 0x272c33, CREMA = 0xc2b292, VID = 0x33444d, MARCO = 0x30353a;
  const S = 2.7; // underside of the roof slab

  // ---- Massing: main room + recessed left porch ----
  caja(2.1, 5.6, 0, S, 0, 5.6, 'liso', BLANCO);
  caja(0.5, 2.1, 0, S, 1.0, 5.6, 'liso', BLANCO);
  // plinth
  caja(2.08, 5.64, 0, 0.15, -0.04, 5.64, 'concreto', 0x777873);
  caja(0.46, 2.1, 0, 0.15, 0.96, 5.64, 'concreto', 0x777873);

  // ---- Projecting flat roof with deep fascia ----
  caja(0.1, 5.9, S, 2.82, -0.8, 5.9, 'liso', GRISOSC);
  caja(0, 6, 2.82, 3.2, -0.9, 6, 'concreto', GRIS);
  // metal edge trim and roof surface
  caja(0, 6, 3.2, 3.3, -0.9, -0.78, 'metal', 0xa9afb0);
  caja(0, 6, 3.2, 3.3, 5.88, 6, 'metal', 0xa9afb0);
  caja(0, 0.12, 3.2, 3.3, -0.78, 5.88, 'metal', 0xa9afb0);
  caja(5.88, 6, 3.2, 3.3, -0.78, 5.88, 'metal', 0xa9afb0);
  techo(0.12, 5.88, -0.78, 5.88, 3.215, 'concreto', 0x74787a);

  // ---- Front: left porch with cream screen panels ----
  pano('frente', 0.5, 2.1, 0.15, S, 0.985, 'liso', AZUL);
  ventana('frente', 0.75, 1.9, 1.0, 2.45, 0.98, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++) {
    const a = 0.5 + i * 0.533;
    caja(a, a + 0.505, 0, 1.75, 0, 0.07, 'liso', i === 1 ? 0xcbbb9b : CREMA);
  }
  caja(0.5, 2.1, 1.75, 1.81, -0.01, 0.08, 'metal', 0x8d8778);
  caja(0.5, 0.58, 0, S, 0.07, 0.15, 'metal', 0x8b9092);

  // ---- Front: blue pier with emblem ----
  caja(2.1, 2.7, 0, S, -0.08, 0.02, 'liso', AZUL);
  pano('frente', 2.27, 2.53, 1.65, 1.95, -0.09, 'liso', 0xdfe3df);
  pano('frente', 2.33, 2.47, 1.71, 1.89, -0.1, 'liso', 0x3d7a55);

  // ---- Front: sign band, glazing and base ----
  caja(2.7, 5.6, 2.12, S, -0.08, 0.02, 'liso', OSCURO);
  aviso('frente', 2.8, 3.75, 2.18, 2.62, -0.09, 'CAI', {fondo: OSCURO, tinta: 0xf2f4f4});
  aviso('frente', 3.85, 5.45, 2.43, 2.62, -0.09, 'POLICIA NACIONAL', {fondo: OSCURO, tinta: 0xdfe4e6});
  aviso('frente', 3.85, 5.45, 2.18, 2.41, -0.09, 'TEL: 6714697', {fondo: OSCURO, tinta: 0xf2f4f4});
  pano('frente', 2.7, 5.6, 0.15, 0.85, -0.015, 'liso', 0x39434d);
  ventana('frente', 2.75, 4.45, 0.85, 2.1, -0.01, {vidrio: VID, marco: MARCO, nx: 2});
  pano('frente', 2.95, 3.5, 1.15, 1.8, -0.05, 'liso', 0x6fa69d);
  aviso('frente', 2.98, 3.47, 1.5, 1.72, -0.06, 'POLICIA', {fondo: 0x6fa69d, tinta: 0xffffff});
  ventana('frente', 4.5, 5.52, 0.18, 2.1, -0.02, {vidrio: 0x28363e, marco: MARCO, nx: 2});
  caja(4.93, 4.97, 0.95, 1.3, -0.12, -0.02, 'metal', 0xb8bdbf);

  // ---- Right side: corner glazing, then pale block grid ----
  pano('der', 0, 1.7, 2.12, S, 5.615, 'liso', OSCURO);
  pano('der', 0, 1.7, 0.15, 0.85, 5.615, 'liso', 0x39434d);
  ventana('der', 0.1, 1.65, 0.85, 2.1, 5.61, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 1.75, 5.55, 0.15, S, 5.61, 'liso', 0x9da19d);
  rejilla(1.75, 5.55, 0.15, S, 13, 9, (a0, a1, y0, y1) => {
    pano('der', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 5.625, 'concreto', 0xd4d6d1);
  });

  // ---- Left side: blue front return, strip windows, block grid ----
  pano('izq', 1.0, 1.8, 0.15, S, 0.485, 'liso', AZUL);
  ventana('izq', 2.0, 3.9, 1.2, 2.4, 0.49, {vidrio: VID, marco: MARCO, nx: 3});
  pano('izq', 4.15, 5.55, 0.15, S, 0.49, 'liso', 0x9da19d);
  rejilla(4.15, 5.55, 0.15, S, 5, 9, (a0, a1, y0, y1) => {
    pano('izq', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 0.475, 'concreto', 0xd4d6d1);
  });

  // ---- Back: low pale wall, strip windows, brown door, beige wall ----
  pano('fondo', 0.5, 1.75, 0.15, S, 5.615, 'liso', 0xb7a88c);
  ventana('fondo', 0.8, 1.45, 1.75, 2.35, 5.62, {vidrio: VID, marco: MARCO});
  caja(1.8, 2.7, 0, 2.3, 5.58, 5.66, 'liso', 0x49352b);
  caja(1.87, 2.63, 0.12, 2.22, 5.66, 5.69, 'liso', 0x5b4031);
  caja(2.5, 2.56, 1.0, 1.15, 5.69, 5.74, 'metal', 0xb9b9b0);
  ventana('fondo', 1.8, 2.7, 2.33, 2.64, 5.61, {vidrio: VID, marco: MARCO});
  pano('fondo', 2.75, 5.6, 0.15, 1.2, 5.615, 'concreto', 0xbfc2bf);
  ventana('fondo', 2.8, 5.5, 1.25, 2.5, 5.61, {vidrio: VID, marco: MARCO, nx: 5});
  caja(2.75, 5.55, 1.18, 1.25, 5.58, 5.7, 'concreto', 0xa5a9a7);
}
