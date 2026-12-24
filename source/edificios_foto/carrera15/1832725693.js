export const medidas = { ancho: 12.0, fondo: 25.1, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa99c86, LOSA = 0x857d70, FIN = 0x8c8478, PIEDRA = 0xb3ab9b;
  const LADR = 0x8a5140, OSC = 0x2b2826, MARCO = 0x35363a, CLARO = 0xc9cac8;
  const BLANCO = 0xd9d8d2, PARED = 0x9a9183, AMAR = 0xf0b81c;
  const ZB = 22.05;

  // ---------- main volumes ----------
  caja(0, 12, 0, 11.1, 2, ZB, 'concreto', PARED);
  caja(2.5, 6.1, 0, 10.7, ZB, 24.95, 'concreto', PARED);
  caja(2.45, 6.15, 10.7, 10.85, ZB, 24.98, 'concreto', 0x5a5651);
  // projecting left bay
  caja(0, 6, 2.85, 5.75, 0, 2, 'concreto', BEIGE);
  caja(2, 6, 6.15, 8.45, 0, 2, 'concreto', BEIGE);
  caja(2, 6, 8.85, 10.8, 0, 2, 'concreto', BEIGE);
  // left edge wall beside the balconies
  caja(0, 0.22, 5.75, 10.8, -0.05, 2, 'concreto', FIN);
  // right bay, set back between the fins
  caja(6, 11.6, 2.9, 10.8, 0.4, 2, 'concreto', BEIGE);
  caja(11.6, 12, 0, 11.1, -0.1, 2, 'concreto', FIN);
  // continuous slab bands
  caja(0, 11.98, 5.75, 6.15, -0.12, 2, 'concreto', LOSA);
  caja(0, 11.98, 8.45, 8.85, -0.12, 2, 'concreto', LOSA);
  caja(0, 11.98, 10.8, 11.1, -0.12, 2, 'concreto', LOSA);

  // ---------- roof ----------
  caja(0, 12, 11.1, 11.34, -0.3, ZB, 'liso', 0x3b3632);
  techo(0.15, 11.85, -0.1, ZB - 0.15, 11.36, 'concreto', 0x6f6b66);
  caja(4.3, 5.0, 11.34, 11.62, 1.2, 1.9, 'liso', 0x35322f);
  const antena = (x, z, h) => {
    caja(x - 0.02, x + 0.02, 11.34, 11.34 + h, z - 0.02, z + 0.02, 'metal', 0x55575a);
    for (let k = 0; k < 3; k++) {
      const y = 11.34 + h - 0.08 - k * 0.2;
      caja(x - 0.3 + k * 0.06, x + 0.3 - k * 0.06, y, y + 0.03, z - 0.02, z + 0.02, 'metal', 0x55575a);
    }
  };
  antena(3.0, 1.0, 0.85);
  antena(4.1, 1.4, 1.04);

  // ---------- window helpers ----------
  const tira = (a0, a1, y0, y1, p, cortes, partidos, vidrios, marco) => {
    let a = a0;
    const w = a1 - a0;
    for (let i = 0; i < cortes.length; i++) {
      const b = a + cortes[i] * w;
      ventana('frente', a, b, y0, y1, p, { vidrio: vidrios[i % vidrios.length], marco: marco, grosor: 0.045, saliente: 0.06 });
      if (partidos[i]) {
        const ym = y0 + (y1 - y0) * 0.68;
        caja(a, b, ym - 0.025, ym + 0.025, p - 0.06, p, 'metal', marco);
      }
      a = b;
    }
    caja(a0 - 0.03, a1 + 0.03, y0 - 0.06, y0, p - 0.1, p, 'concreto', 0x7b7468);
  };
  // diamond security grille, clipped to the opening
  const rombos = (a0, a1, y0, y1, p, paso, color) => {
    const s = 1.4, h = y1 - y0, run = h / s, g = 0.012;
    for (let c = a0 - run + paso / 2; c < a1; c += paso) {
      const u0 = Math.max(a0, c), u1 = Math.min(a1, c + run);
      if (u1 - u0 < 0.04) continue;
      const v0 = (u0 - c) * s, v1 = (u1 - c) * s;
      cuad([u0 - g, y0 + v0, p], [u0 + g, y0 + v0, p], [u1 + g, y0 + v1, p], [u1 - g, y0 + v1, p], 'liso', color);
      cuad([u0 - g, y1 - v0, p], [u0 + g, y1 - v0, p], [u1 + g, y1 - v1, p], [u1 - g, y1 - v1, p], 'liso', color);
    }
  };
  const C4 = [0.24, 0.26, 0.26, 0.24], P4 = [1, 0, 0, 1];
  const C5 = [0.17, 0.24, 0.18, 0.24, 0.17], P5 = [1, 0, 1, 0, 1];
  const CORT = [0x8f9cab, 0xaab3bd, 0xa3adb8, 0x8793a2];
  const CORT5 = [0x76818c, 0xa9adb0, 0x858e97, 0xb0b2b2, 0x747e88];
  const AZUL = [0x2c3d58, 0x36507a, 0x2d4160, 0x385480, 0x2a374c];

  // storey 2: pale frames and diamond grilles
  tira(0.15, 1.95, 4.27, 5.7, 0, [0.5, 0.5], [0, 0], [0x7d858d, 0x8b939a], CLARO);
  rombos(0.2, 1.9, 4.32, 5.65, -0.08, 0.24, 0xd0d0cc);
  tira(2.12, 5.85, 4.27, 5.7, 0, C4, P4, [0x74808f, 0x8d9bb0, 0x8796ab, 0x7b8795], CLARO);
  rombos(2.17, 5.8, 4.32, 5.65, -0.08, 0.27, 0xd8d8d4);
  tira(6.1, 11.55, 4.08, 5.7, 0.4, C5, P5, [0x7b858e, 0x949ba1, 0x4d565e, 0x9aa0a5, 0x7a848d], CLARO);
  rombos(7.1, 8.25, 4.13, 5.65, 0.32, 0.27, 0xb9bbbb);
  rombos(8.36, 9.3, 4.13, 5.65, 0.32, 0.25, 0xe2e2de);
  rombos(9.4, 10.55, 4.13, 5.65, 0.32, 0.27, 0xb9bbbb);

  // storey 3
  tira(2.12, 5.85, 7.1, 8.42, 0, C4, P4, CORT, MARCO);
  tira(6.1, 11.55, 6.68, 8.42, 0.4, C5, P5, CORT5, MARCO);
  // storey 4
  tira(2.12, 5.85, 9.6, 10.77, 0, C4, P4, [0x7f8f9f, 0x9aa8b5, 0x93a2b0, 0x7c8c9c], MARCO);
  tira(6.1, 11.55, 9.2, 10.77, 0.4, C5, P5, AZUL, MARCO);

  // ---------- recessed balconies, storeys 3 and 4 ----------
  const balcon = (y, yt) => {
    pano('frente', 0.22, 2, y, yt, 1.98, 'liso', BLANCO);
    pano('izq', 0, 1.98, y, yt, 1.985, 'liso', BLANCO);
    pano('der', 0, 1.98, y, yt, 0.235, 'liso', 0xc9c6be);
    techo(0.22, 2, 0, 1.98, y + 0.01, 'concreto', 0x8a6a58);
    ventana('frente', 0.3, 1.05, y + 0.9, yt - 0.2, 1.97, { vidrio: 0x3c4348, marco: MARCO, nx: 2 });
    pano('frente', 1.15, 1.85, y, y + 1.85, 1.96, 'liso', 0x5a3a2c);
    baranda('frente', 0.22, 2, y, -0.03, { alto: 0.9, color: 0xe6e5df, cada: 0.13 });
    caja(0.22, 2, y + 0.88, y + 0.94, -0.07, 0.01, 'metal', 0x2e2d2c);
    caja(0.22, 0.27, y, y + 0.9, -0.07, 0.01, 'metal', 0x2e2d2c);
    caja(1.95, 2, y, y + 0.9, -0.07, 0.01, 'metal', 0x2e2d2c);
  };
  balcon(6.15, 8.45);
  balcon(8.85, 10.8);

  // ---------- rough stone band over the restaurant ----------
  caja(0, 6, 2.85, 4.18, -0.12, 0, 'concreto', PIEDRA);
  const tonos = [0xbdb6a6, 0xa69e8e, 0xc7c1b3, 0x958d7e, 0xb2a896, 0xcbc5b8, 0xa29a8b];
  for (let j = 0; j < 7; j++) {
    const y0 = 2.87 + j * 0.186;
    let x = 0.02, k = 0;
    while (x < 5.9) {
      const w = 0.28 + ((k * 5 + j * 3) % 7) * 0.055;
      const b = Math.min(5.98, x + w);
      pano('frente', x, b - 0.02, y0, y0 + 0.168, -0.135, 'concreto', tonos[(k * 3 + j * 5) % 7]);
      x = b; k++;
    }
  }

  // ---------- ground floor: restaurant ----------
  caja(0, 0.95, 0, 2.85, 0.3, 2, 'ladrillo', 0xa8754f);
  caja(0.4, 0.82, 0.45, 0.9, 0.26, 0.3, 'metal', 0xa7a7a2);
  for (let k = 0; k < 4; k++) pano('frente', 0.44, 0.78, 0.5 + k * 0.1, 0.55 + k * 0.1, 0.25, 'liso', 0x4c4b48);
  pano('frente', 0.95, 5.4, 0, 2.85, 1.98, 'liso', OSC);
  caja(0.95, 4.2, 0, 0.45, 0.4, 0.7, 'ladrillo', 0xa8754f);
  caja(0.95, 4.2, 0.45, 1.12, 0.45, 0.7, 'liso', 0x2f2a27);
  caja(0.95, 4.2, 1.12, 1.2, 0.25, 0.85, 'liso', 0xe4e2dc);
  ventana('frente', 1.1, 4.1, 1.3, 2.05, 1.95, { vidrio: 0x3d3a36, marco: 0x55504a, nx: 4 });
  caja(1.1, 4.1, 1.95, 2.02, 1.7, 1.98, 'liso', 0xb98b3a);
  caja(4.2, 4.32, 0, 2.85, 0.35, 2, 'liso', 0x33302d);
  caja(0.95, 4.35, 2.1, 2.82, 0.28, 0.42, 'liso', AMAR);
  aviso('frente', 0.98, 1.95, 2.14, 2.78, 0.265, 'El Fonsi', { fondo: 0xf3c433, tinta: 0xb3211d });
  aviso('frente', 1.95, 4.32, 2.14, 2.78, 0.265, 'empanadas de pipian', { fondo: AMAR, tinta: 0xc4261d });
  // restaurant door
  ventana('frente', 4.4, 5.35, 0, 2.3, 1.9, { vidrio: 0x3a3a38, marco: 0x24211f, nx: 2 });
  caja(4.32, 5.4, 2.3, 2.85, 0.35, 2, 'liso', 0x35302c);
  caja(5.4, 5.85, 0, 2.85, 0.05, 2, 'concreto', PIEDRA);
  for (let k = 0; k < 11; k++) {
    pano('frente', 5.42, 5.83, 0.03 + k * 0.255, 0.255 + k * 0.255, 0.035, 'concreto', tonos[(k * 3) % 7]);
  }

  // ---------- residential entrance ----------
  caja(5.85, 7.3, 2.45, 2.9, 0.5, 2, 'liso', 0x4b3027);
  caja(5.85, 7.3, 0, 2.45, 1.2, 2, 'liso', 0x3f2a24);
  rejilla(5.95, 7.2, 0.05, 2.4, 2, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.14, 1.2, 'liso', 0x5b372c);
    pano('frente', a0 + 0.1, a1 - 0.1, y0 + 0.15, 1.0, 1.13, 'liso', 0x4a2b23);
    ventana('frente', a0 + 0.1, a1 - 0.1, 1.2, y1 - 0.15, 1.14, { vidrio: 0x34383a, marco: 0x3a231d, grosor: 0.04 });
  }, { margenX: 0.03, margenY: 0 });
  caja(6.55, 6.6, 0.95, 1.25, 1.06, 1.14, 'metal', 0xb0a67e);

  // ---------- brick band and hardware store ----------
  caja(6, 11.6, 2.85, 3.95, -0.05, 0.4, 'ladrillo', LADR);
  caja(6, 11.6, 3.95, 4.02, -0.09, 0.4, 'concreto', 0x77675c);
  caja(7.3, 7.95, 0, 2.85, 0, 2, 'ladrillo', LADR);
  caja(11.3, 11.6, 0, 2.85, 0.05, 2, 'ladrillo', LADR);
  pano('frente', 11.6, 12, 0, 2.85, -0.11, 'ladrillo', LADR);
  // main sign box
  caja(7.8, 12, 2.88, 3.82, -0.28, -0.05, 'liso', AMAR);
  aviso('frente', 7.82, 8.95, 3.12, 3.8, -0.295, 'EL VIRREY', { fondo: 0xf6d24a, tinta: 0xc4271f });
  aviso('frente', 8.95, 11.98, 3.42, 3.8, -0.295, 'FERRE ELÉCTRICOS', { fondo: 0xf2c52e, tinta: 0x1c2350 });
  aviso('frente', 8.95, 11.98, 3.1, 3.42, -0.295, 'EL VIRREY', { fondo: 0xf2c52e, tinta: 0xc4271f });
  aviso('frente', 7.82, 11.98, 2.9, 3.1, -0.295, 'HERRAMIENTAS · PLOMERIA · DRYWALL · ELECTRICOS · CERRAJERIA', { fondo: 0x24489c, tinta: 0xffffff });
  // secondary signs below
  caja(7.95, 11.3, 2.42, 2.85, 0.1, 0.25, 'liso', 0x23407f);
  aviso('frente', 7.97, 9.2, 2.44, 2.84, 0.085, 'DOMICILIOS', { fondo: 0x23407f, tinta: 0xf4d23c });
  aviso('frente', 9.2, 11.28, 2.44, 2.84, 0.085, 'FERRETERIA', { fondo: 0xf2cf2f, tinta: 0x2a2a2a });
  // shop front: glass, display shelves
  pano('frente', 7.95, 11.3, 0, 2.85, 1.98, 'liso', 0x3a3c40);
  caja(7.95, 11.3, 0, 0.4, 0.6, 2, 'ladrillo', LADR);
  ventana('frente', 9.0, 11.3, 0.4, 2.42, 0.9, { vidrio: 0x6f8794, marco: 0xb9bcbd, nx: 3, ny: 1 });
  caja(8.95, 11.3, 2.42, 2.85, 0.25, 2, 'liso', 0x4a4a4a);
  caja(8.92, 9.0, 0, 2.85, 0.6, 2, 'metal', 0xa9acad);
  const prod = [0xd8432f, 0xe8e6df, 0x2f63b0, 0xf0c02c, 0x4f9a58, 0xdedede, 0xe07a28];
  for (let j = 0; j < 5; j++) {
    const y = 0.5 + j * 0.37;
    caja(9.05, 11.25, y - 0.04, y, 0.76, 0.9, 'metal', 0xc3c5c6);
    for (let i = 0; i < 11; i++) {
      const a = 9.08 + i * 0.197;
      pano('frente', a, a + 0.15, y, y + 0.15 + ((i * 2 + j) % 3) * 0.035, 0.8, 'liso', prod[(i * 3 + j * 2) % 7]);
    }
  }
  ventana('frente', 8.0, 8.9, 0.4, 2.4, 1.9, { vidrio: 0x47535c, marco: 0x8f9293, ny: 2 });

  // ---------- back ----------
  const pisosY = [1.0, 4.3, 7.0, 9.4];
  for (let f = 0; f < 4; f++) {
    const y = pisosY[f], h = f === 3 ? 1.2 : 1.35;
    ventana('fondo', 0.5, 2.0, y, y + h, ZB, { vidrio: 0x5f6d78, marco: MARCO, nx: 2 });
    ventana('fondo', 6.8, 8.9, y, y + h, ZB, { vidrio: 0x66747f, marco: MARCO, nx: 3 });
    ventana('fondo', 9.5, 11.5, y, y + h, ZB, { vidrio: 0x5f6d78, marco: MARCO, nx: 3 });
    ventana('fondo', 3.2, 5.4, y, y + h, 24.95, { vidrio: 0x66747f, marco: MARCO, nx: 3 });
  }
  for (const y of [2.95, 5.8, 8.5]) {
    caja(0, 2.4, y, y + 0.25, ZB, ZB + 0.04, 'concreto', LOSA);
    caja(6.45, 12, y, y + 0.25, ZB, ZB + 0.04, 'concreto', LOSA);
  }

  // ---------- blank party walls with slab lines ----------
  for (const y of [2.9, 5.8, 8.5]) {
    pano('izq', 2, ZB, y, y + 0.25, 0.0, 'concreto', LOSA);
    pano('der', 2, ZB, y, y + 0.25, 12.0, 'concreto', LOSA);
  }
}
