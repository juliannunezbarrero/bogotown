export const medidas = { ancho: 14.4, fondo: 22, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NARANJA = 0xe2703a, BLANCO = 0xe9e7e2, GRIS = 0xb9b6ae, BLOQUE = 0x85868a;
  const OSCURO = 0x2b2d30, NEGRO = 0x17181a, LOSA = 0xc6c3bb, CUBIERTA = 0x9b9a95;

  // ---------- enclosed volumes ----------
  caja(4.5, 9.0, 0, 4.5, 1.2, 12.2, 'ladrillo', BLOQUE);      // tyre shop
  caja(9.0, 14.3, 0, 4.5, 3.0, 12.2, 'concreto', 0x8f8f8c);   // Montallantas workshop
  caja(0.9, 4.5, 0, 4.5, 6.0, 12.2, 'ladrillo', BLOQUE);      // back of the open bay
  caja(0.9, 3.1, 0, 4.5, 12.2, 21.7, 'ladrillo', BLOQUE);     // rear wing

  // ---------- roof slabs ----------
  caja(0, 14.3, 4.5, 5.15, 0.1, 12.2, 'concreto', LOSA);
  caja(0, 4.2, 4.5, 5.15, 12.2, 16.0, 'concreto', LOSA);
  caja(0, 3.2, 4.5, 5.15, 16.0, 20.0, 'concreto', LOSA);
  caja(0, 4.2, 4.5, 5.15, 20.0, 22.0, 'concreto', LOSA);
  techo(0.2, 14.1, 0.4, 12.0, 5.17, 'concreto', CUBIERTA);
  techo(0.2, 3.0, 12.0, 21.8, 5.17, 'concreto', CUBIERTA);
  // low parapets
  caja(0, 0.18, 5.15, 5.35, 0.3, 22.0, 'concreto', LOSA);
  caja(14.12, 14.3, 5.15, 5.35, 0.3, 12.2, 'concreto', LOSA);
  caja(4.2, 14.12, 5.15, 5.35, 12.02, 12.2, 'concreto', LOSA);
  caja(0.18, 4.2, 5.15, 5.35, 21.82, 22.0, 'concreto', LOSA);
  // rooftop equipment
  caja(10.6, 11.7, 5.15, 5.7, 8.0, 9.0, 'metal', 0xa9acad);
  caja(6.2, 6.8, 5.15, 5.6, 9.2, 9.8, 'metal', 0xa9acad);

  // ---------- columns ----------
  for (const z of [0.2, 4.2, 8.2, 12.2, 16.2, 19.4, 21.6]) {
    caja(0.05, 0.35, 0, 4.5, z, z + 0.3, 'concreto', GRIS);
  }
  caja(4.3, 4.6, 0, 4.5, 0.2, 0.5, 'concreto', GRIS);
  caja(8.8, 9.1, 0, 4.5, 0.2, 0.5, 'concreto', GRIS);
  caja(14.0, 14.3, 0, 4.5, 0.2, 0.5, 'concreto', GRIS);

  // ---------- orange fascias ----------
  caja(0, 8.75, 4.5, 5.4, -0.15, 0.3, 'liso', NARANJA);
  caja(0, 8.75, 5.4, 5.46, -0.18, 0.32, 'liso', BLANCO);
  caja(0, 8.75, 4.44, 4.5, -0.18, 0.3, 'liso', BLANCO);
  aviso('frente', 2.5, 6.4, 4.58, 5.34, -0.18, 'Serviteca', {fondo: NARANJA, tinta: 0xffffff});
  caja(8.85, 14.3, 4.5, 5.75, -0.3, 0.35, 'liso', BLANCO);
  pano('frente', 9.12, 14.12, 4.66, 5.59, -0.32, 'liso', NARANJA);
  aviso('frente', 9.4, 13.85, 4.72, 5.53, -0.34, 'Montallantas', {fondo: NARANJA, tinta: 0xffffff});

  // NITROGENO sign hanging below the fascia
  caja(8.95, 14.15, 3.82, 4.5, -0.08, 0.15, 'liso', OSCURO);
  aviso('frente', 9.0, 14.1, 3.86, 4.45, -0.11, 'NITROGENO', {fondo: 0x20382f, tinta: 0xffffff});

  // vertical MONTALLANTAS sign
  caja(13.5, 14.05, 0.75, 3.82, -0.04, 0.2, 'liso', NEGRO);
  const letras = 'MONTALLANTAS';
  for (let i = 0; i < letras.length; i++) {
    const y1 = 3.78 - i * 0.25;
    aviso('frente', 13.55, 14.0, y1 - 0.24, y1, -0.07, letras[i], {fondo: NEGRO, tinta: 0xffffff});
  }

  // ---------- Serviteca front ----------
  // high strip of glass block
  ventana('frente', 5.8, 8.7, 3.6, 4.42, 1.2, {vidrio: 0xaebbc0, marco: 0xd0d0cc, nx: 10, ny: 3, grosor: 0.05});
  // black awning with lettering
  caja(4.7, 8.7, 2.9, 3.4, 0.6, 1.2, 'liso', NEGRO);
  aviso('frente', 4.75, 8.65, 2.94, 3.36, 0.57, 'SERVITECA', {fondo: NEGRO, tinta: 0xffffff});
  // tyre display
  pano('frente', 4.7, 7.1, 0, 2.9, 1.17, 'liso', OSCURO);
  for (const x of [4.7, 5.9, 7.04]) caja(x, x + 0.06, 0, 2.9, 0.8, 1.2, 'metal', 0x55585b);
  for (let j = 0; j < 4; j++) {
    const y = 0.12 + j * 0.7;
    caja(4.7, 7.1, y - 0.05, y, 0.8, 1.2, 'metal', 0x6a6d70);
    for (let i = 0; i < 4; i++) {
      const x = 4.8 + i * 0.57;
      // octagonal-looking tyre from two crossed boxes
      caja(x, x + 0.5, y + 0.13, y + 0.43, 0.85, 1.2, 'liso', 0x1b1c1e);
      caja(x + 0.1, x + 0.4, y, y + 0.56, 0.84, 1.2, 'liso', 0x1b1c1e);
      pano('frente', x + 0.16, x + 0.34, y + 0.19, y + 0.37, 0.82, 'metal', 0x9a9da0);
    }
  }
  // office glazing
  ventana('frente', 7.25, 8.05, 0.05, 2.75, 1.2, {vidrio: 0x3b4a50, marco: 0xc9c9c6, ny: 2});
  ventana('frente', 8.1, 8.75, 0.9, 2.75, 1.2, {vidrio: 0x3b4a50, marco: 0xc9c9c6});

  // ---------- Montallantas recessed bay ----------
  pano('frente', 9.05, 14.25, 0, 4.45, 2.97, 'liso', OSCURO);
  ventana('frente', 9.3, 11.6, 0.05, 3.5, 2.95, {vidrio: 0x26323a, marco: 0x77797b, nx: 3, ny: 3});
  ventana('frente', 11.8, 14.0, 0.05, 3.5, 2.95, {vidrio: 0x26323a, marco: 0x77797b, nx: 3, ny: 3});
  // right-hand wall enclosing the recessed bay
  caja(14.12, 14.3, 0, 4.5, 0.5, 3.0, 'concreto', GRIS);

  // ---------- open bay, left ----------
  pano('frente', 1.0, 4.4, 0, 0.5, 5.97, 'liso', 0x6d6f72);
  caja(2.9, 4.2, 0, 2.2, 5.4, 6.0, 'metal', 0xc9cbc8);        // steel cabinet
  pano('frente', 3.53, 3.57, 0.1, 2.1, 5.38, 'liso', 0x777a7a);
  // ladder against the block wall
  caja(1.4, 1.46, 0, 3.2, 5.88, 6.0, 'metal', 0xd2d3d0);
  caja(1.86, 1.92, 0, 3.2, 5.88, 6.0, 'metal', 0xd2d3d0);
  for (let i = 0; i < 9; i++) {
    caja(1.46, 1.86, 0.3 + i * 0.32, 0.35 + i * 0.32, 5.9, 6.0, 'metal', 0xd2d3d0);
  }

  // ---------- left side ----------
  ventana('izq', 7.0, 8.0, 2.6, 3.6, 0.9, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});
  ventana('izq', 9.6, 10.8, 2.6, 3.6, 0.9, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});
  pano('izq', 13.4, 14.4, 0, 2.2, 0.87, 'metal', 0x6f7376);
  ventana('izq', 17.2, 18.8, 2.6, 3.6, 0.9, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});

  // ---------- right side (under the station canopy) ----------
  pano('der', 0.5, 12.2, 0, 0.6, 14.32, 'liso', 0x77797b);
  ventana('der', 5.0, 6.6, 1.2, 2.6, 14.3, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});
  ventana('der', 8.4, 10.0, 1.2, 2.6, 14.3, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});

  // ---------- back ----------
  ventana('fondo', 6.0, 7.6, 2.6, 3.6, 12.2, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});
  ventana('fondo', 11.0, 12.6, 2.6, 3.6, 12.2, {vidrio: 0x46545a, marco: 0xb5b6b3, nx: 2});
  pano('fondo', 8.8, 9.8, 0, 2.2, 12.23, 'metal', 0x6f7376);
}
