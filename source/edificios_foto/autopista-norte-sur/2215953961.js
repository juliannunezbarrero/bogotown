export const medidas = { ancho: 10, fondo: 12.1, alto: 14.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x393d4a, OSC = 0x2b2e39, PILAR = 0x31343f, MALVA = 0x80697a;
  const MARCO = 0x8d9196, VID = 0x77858d, GRIS = 0x777a80, CONC = 0x77736c;
  const BLANCO = 0xe9e8e4, ROJO = 0xc32a35, NEGRO = 0x15181f, AZUL = 0x1d3f7c;

  // ---------- main volumes ----------
  caja(0, 10, 0, 3.05, 0.6, 12.1, 'liso', MURO);
  caja(0, 10, 3.05, 8.7, 0, 12.1, 'liso', MURO);
  techo(0.2, 9.8, 0.2, 11.9, 8.71, 'concreto', 0x6f6d69);

  // parapets and mauve cornice
  caja(0, 10, 8.55, 9.1, -0.28, 0.2, 'liso', MALVA);
  caja(0, 10, 8.46, 8.55, -0.2, 0, 'liso', OSC);
  caja(0, 0.2, 8.7, 9.1, 0.2, 12.1, 'liso', MURO);
  caja(9.8, 10, 8.7, 9.1, 0.2, 12.1, 'liso', MURO);
  caja(0.2, 9.8, 8.7, 9.1, 11.9, 12.1, 'liso', MURO);

  // facade relief: piers and floor bands
  caja(0, 0.25, 0, 8.46, -0.1, 0.6, 'liso', PILAR);
  caja(9.75, 10, 0, 8.46, -0.1, 0.6, 'liso', PILAR);
  caja(5.72, 6.12, 3.05, 8.46, -0.1, 0, 'liso', PILAR);
  caja(0.25, 5.72, 6.0, 6.55, -0.05, 0, 'liso', MURO);
  caja(6.12, 9.75, 6.0, 6.55, -0.05, 0, 'liso', MURO);

  // ---------- upper windows: uneven panes ----------
  function ventanal(cortes, y0, y1){
    const a = cortes[0], b = cortes[cortes.length - 1];
    for (let i = 0; i < cortes.length - 1; i++){
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, 0,
        {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    }
    caja(a - 0.04, b + 0.04, y0 - 0.08, y0, -0.12, 0, 'liso', OSC);
  }
  // second floor
  ventanal([0.35, 2.75, 3.4], 4.5, 5.95);
  ventanal([4.0, 4.6, 5.6], 4.5, 5.95);
  ventanal([6.25, 6.75, 9.1, 9.65], 4.5, 5.95);
  // third floor
  ventanal([0.4, 2.95, 3.5], 6.75, 8.3);
  ventanal([3.72, 4.3, 5.6], 6.75, 8.3);
  ventanal([6.25, 6.75, 9.1, 9.65], 6.75, 8.3);

  // ---------- signs over the ground floor ----------
  caja(0.2, 5.75, 3.05, 4.36, -0.2, 0, 'liso', BLANCO);
  aviso('frente', 0.35, 2.2, 3.4, 3.85, -0.215, 'BEMADERA', {fondo: BLANCO, tinta: 0x33333a});
  aviso('frente', 0.6, 1.95, 3.18, 3.38, -0.215, 'FLOORING', {fondo: BLANCO, tinta: 0x77777c});
  // elephant-like logo
  caja(0.95, 1.55, 4.12, 4.2, -0.22, -0.2, 'liso', 0x33333a);
  caja(0.95, 1.02, 3.88, 4.12, -0.22, -0.2, 'liso', 0x33333a);
  caja(1.22, 1.29, 3.88, 4.12, -0.22, -0.2, 'liso', 0x33333a);
  caja(1.48, 1.55, 3.88, 4.12, -0.22, -0.2, 'liso', 0x33333a);
  // red graphic and centre message
  cuad([2.3, 3.22, -0.213], [2.75, 3.22, -0.213], [3.0, 4.34, -0.213], [2.5, 4.34, -0.213], 'liso', ROJO);
  aviso('frente', 3.05, 4.15, 3.95, 4.2, -0.215, 'NOS TRASLADAMOS', {fondo: BLANCO, tinta: 0x44444a});
  aviso('frente', 3.05, 4.15, 3.65, 3.91, -0.215, 'NUEVA DIRECCION', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 3.05, 4.15, 3.3, 3.58, -0.215, 'Calle 170', {fondo: BLANCO, tinta: ROJO});
  pano('frente', 4.22, 5.75, 3.25, 4.36, -0.21, 'liso', 0xd8d4ca);
  aviso('frente', 4.35, 5.6, 3.8, 4.1, -0.22, 'CARDdesign', {fondo: 0xd8d4ca, tinta: 0x55534f});
  aviso('frente', 4.5, 5.45, 3.48, 3.7, -0.22, 'AUTOPISTA', {fondo: 0xd8d4ca, tinta: 0x8a867e});
  aviso('frente', 2.2, 5.75, 3.05, 3.23, -0.225, 'www.bemadera.co', {fondo: ROJO, tinta: 0xffffff});

  caja(6.12, 9.8, 3.05, 4.4, -0.2, 0, 'liso', NEGRO);
  cuad([8.75, 3.05, -0.212], [9.1, 3.05, -0.212], [9.5, 3.75, -0.212], [9.2, 3.75, -0.212], 'liso', 0x2c9bd6);
  cuad([9.2, 3.75, -0.212], [9.5, 3.75, -0.212], [8.95, 4.4, -0.212], [8.6, 4.4, -0.212], 'liso', 0x2c9bd6);
  cuad([9.1, 3.05, -0.211], [9.8, 3.05, -0.211], [9.8, 3.75, -0.211], [9.5, 3.75, -0.211], 'liso', 0xa8a29a);
  cuad([9.5, 3.75, -0.211], [9.8, 3.75, -0.211], [9.8, 4.4, -0.211], [8.95, 4.4, -0.211], 'liso', 0xa8a29a);
  cuad([6.22, 4.08, -0.212], [6.4, 3.92, -0.212], [6.62, 4.08, -0.212], [6.42, 4.28, -0.212], 'liso', 0x2c9bd6);
  aviso('frente', 6.7, 8.65, 4.06, 4.32, -0.216, 'COCINAS INTEGRALES', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 6.8, 8.6, 3.84, 4.03, -0.216, 'INNOVACION Y CALIDAD', {fondo: 0x2c9bd6, tinta: 0xffffff});
  aviso('frente', 6.25, 8.7, 3.61, 3.8, -0.216, 'COCINAS - CLOSETS - MUEBLES DE BAÑO', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 6.25, 8.7, 3.4, 3.58, -0.216, 'CENTROS DE ENTRETENIMIENTO - BIBLIOTECAS', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 6.25, 8.7, 3.1, 3.35, -0.216, '314 476 8788   319 350 0164', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- recessed ground floor ----------
  // left shop: glazing behind a security grille
  ventana('frente', 0.35, 3.3, 0.12, 2.8, 0.6, {vidrio: 0x30363d, marco: 0x4c4f55, nx: 3, ny: 1});
  baranda('frente', 0.35, 3.3, 0, 0.47, {alto: 2.85, color: 0x85888c, cada: 0.16});
  for (let k = 0; k < 9; k++){
    const y = 0.2 + k * 0.31;
    pano('frente', 0.25, 3.4, y, y + 0.03, 0.44, 'metal', 0x85888c);
  }
  caja(0.25, 0.35, 0, 3.05, 0.4, 0.6, 'metal', 0x4c4f55);
  caja(1.78, 1.86, 0, 3.05, 0.42, 0.6, 'metal', 0x4c4f55);
  caja(3.3, 3.6, 0, 3.05, 0.1, 0.6, 'liso', PILAR);
  // grey metal gate
  caja(3.6, 5.3, 0, 2.95, 0.5, 0.6, 'metal', GRIS);
  for (let k = 1; k < 6; k++){
    const x = 3.6 + k * 1.7 / 6;
    caja(x - 0.015, x + 0.015, 0.05, 2.9, 0.47, 0.5, 'metal', 0x5f6268);
  }
  caja(4.95, 5.0, 1.0, 1.3, 0.43, 0.5, 'metal', 0x2c2e32);
  // white wall
  caja(5.3, 6.3, 0, 3.05, 0.12, 0.6, 'liso', 0xdcdad3);
  // kitchen showroom
  caja(6.3, 9.75, 2.45, 3.05, 0.2, 0.6, 'liso', AZUL);
  aviso('frente', 6.4, 9.7, 2.52, 2.98, 0.185, 'COCINAS INTEGRALES', {fondo: AZUL, tinta: 0xffffff});
  caja(6.3, 9.75, 0, 0.12, 0.45, 0.6, 'liso', 0x4a4a4e);
  ventana('frente', 6.4, 7.75, 0.12, 2.42, 0.6, {vidrio: 0x53616a, marco: 0x25282d});
  ventana('frente', 7.75, 8.65, 0.12, 2.42, 0.6, {vidrio: 0x5d6b73, marco: 0x25282d});
  ventana('frente', 8.65, 9.7, 0.12, 2.42, 0.6, {vidrio: 0x53616a, marco: 0x25282d});
  caja(7.86, 7.9, 0.9, 1.5, 0.5, 0.6, 'metal', 0xb8babd);

  // ---------- set-back fourth floor ----------
  const PZ = 4.8;
  caja(3, 10, 8.7, 11.7, PZ, 12.1, 'liso', MURO);
  caja(2.95, 10, 11.7, 12.05, PZ - 0.2, 12.1, 'liso', MALVA);
  techo(3.1, 9.9, PZ, 12.0, 12.06, 'concreto', 0x6f6d69);
  caja(3, 3.25, 8.7, 11.7, PZ - 0.12, PZ, 'liso', PILAR);
  caja(5.35, 5.75, 8.7, 11.7, PZ - 0.12, PZ, 'liso', PILAR);
  caja(9.75, 10, 8.7, 11.7, PZ - 0.12, PZ, 'liso', PILAR);
  caja(3.25, 9.75, 11.45, 11.7, PZ - 0.08, PZ, 'liso', OSC);
  ventana('frente', 3.5, 5.15, 9.2, 10.5, PZ, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 6.0, 9.5, 9.2, 10.5, PZ, {vidrio: VID, marco: MARCO, nx: 4});

  // lower rear-left volume with weathered brick party wall
  caja(0.2, 3, 8.7, 10.6, 8, 12.1, 'liso', MURO);
  caja(0, 0.2, 8.7, 10.7, 6.8, 12.1, 'ladrillo', 0x837159);
  techo(0.2, 3, 8, 12.1, 10.61, 'concreto', 0x6f6d69);
  pano('frente', 1.4, 2.3, 8.72, 10.4, 7.98, 'metal', 0x55585e);

  // ---------- water tank platform ----------
  const px = [3.15, 6.65], pz = [7.2, 10.4];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
    caja(px[i], px[i] + 0.2, 12.05, 12.45, pz[j], pz[j] + 0.2, 'concreto', CONC);
  caja(3.05, 6.95, 12.45, 12.65, 7.05, 10.75, 'concreto', CONC);

  function tanque(cx, cz, r0, r1, y0, y1, color){
    const n = 12, abajo = [], arriba = [];
    for (let i = 0; i < n; i++){
      const t = i * Math.PI * 2 / n, c = Math.cos(t), s = Math.sin(t);
      abajo.push([cx + r0 * c, y0, cz + r0 * s]);
      arriba.push([cx + r1 * c, y1, cz + r1 * s]);
    }
    for (let i = 0; i < n; i++){
      const j = (i + 1) % n;
      cuad(abajo[i], abajo[j], arriba[j], arriba[i], 'liso', color);
    }
    for (let i = 1; i < n - 2; i += 2)
      cuad(arriba[0], arriba[i], arriba[i + 1], arriba[i + 2], 'liso', 0x34373a);
  }
  tanque(3.75, 7.8, 0.45, 0.58, 12.65, 13.75, 0x303336);
  tanque(4.95, 8.6, 0.45, 0.55, 12.65, 13.55, 0x3b3e41);
  tanque(6.1, 7.85, 0.5, 0.62, 12.65, 13.95, 0x46494b);
  tanque(3.8, 9.8, 0.45, 0.55, 12.65, 13.6, 0x35383b);
  // supply pipe
  caja(6.75, 6.81, 12.05, 13.3, 6.99, 7.05, 'metal', 0x77797c);

  // ---------- rear facade ----------
  for (let f = 0; f < 2; f++){
    const y = 4.5 + f * 2.25;
    rejilla(0.6, 9.4, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.1, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 4.0, 6.0, 9.7, 10.9, 12.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 9.0, 9.7, 10.9, 12.1, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 1.2, 2.2, 0, 2.2, 12.1 - 0.0 + 0.01 - 0.01, 'metal', GRIS);
  ventana('fondo', 3.5, 5.5, 1.1, 2.4, 12.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.7, 8.7, 1.1, 2.4, 12.1, {vidrio: VID, marco: MARCO, nx: 2});

  // side of the set-back floor facing the terrace
  ventana('izq', 5.6, 7.2, 9.6, 10.8, 3, {vidrio: VID, marco: MARCO, nx: 2});
}
