export const medidas = { ancho: 30.8, fondo: 15.9, alto: 18.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb0b4b6, GRIS2 = 0xa3a7a9, SOMBRA = 0x85898b, PIEDRA = 0xcfc8bb, JUNTA = 0xaaa396;
  const NEGRO = 0x24272a, MARCO = 0x303336;
  const XI = 3.1, XD = 30.65, W0 = 3.75, W1 = 29.95;
  const ZF = 0.12, ZV = 0.8;
  const ROOF = 15.4;
  const pisos = [[4.35, 6.0], [7.3, 8.85], [10.2, 11.7], [13.1, 14.5]];

  // ---------- Massing ----------
  caja(0.3, XI, 0, ROOF, 1.2, 13.4, 'liso', GRIS2);
  caja(XI, 30.0, 0, ROOF, ZV, 13.4, 'liso', GRIS2);
  caja(0.3, 22.8, 0, ROOF, 13.4, 15.75, 'liso', GRIS2);
  techo(0.3, 30.0, 1.2, 13.4, ROOF + 0.02, 'concreto', 0x8b8a86);
  techo(0.3, 22.8, 13.4, 15.75, ROOF + 0.02, 'concreto', 0x8b8a86);

  // ---------- Projecting facade bands ----------
  const soffit = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // stone band over the shops
  caja(XI, XD, 2.95, 4.35, ZF, ZV, 'liso', PIEDRA);
  // painted bands between window ribbons
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][1], y1 = pisos[i + 1][0];
    caja(XI, XD, y0, y1, ZF, ZV, 'liso', GRIS);
    soffit(W0, W1, y0, ZF, ZV, SOMBRA);
  }
  // top band and parapet, slightly lower at the right end
  caja(XI, 25.2, 14.5, 16.4, ZF, ZV, 'liso', GRIS);
  caja(25.2, XD, 14.5, 16.15, ZF, ZV, 'liso', GRIS);
  soffit(W0, W1, 14.5, ZF, ZV, SOMBRA);
  // end piers
  for (const [y0, y1] of pisos) {
    caja(XI, W0, y0, y1, ZF, ZV, 'liso', GRIS);
    caja(W1, XD, y0, y1, ZF, ZV, 'liso', GRIS);
  }
  // left return where the facade advances over the recessed strip
  caja(XI, XI + 0.25, 0, 16.4, ZV, 1.25, 'liso', GRIS);
  // dark groove on the right pier and thin downpipe on the parapet
  pano('frente', 30.2, 30.29, 4.35, 16.1, ZF - 0.01, 'liso', 0x4b4f52);
  pano('frente', 19.9, 19.96, 14.5, 16.4, ZF - 0.01, 'liso', SOMBRA);

  // ---------- Ribbon windows: 8 bays per floor ----------
  const D = 0x2b3236, B = 0x8d8878, S = 0x7892a8, M = 0x4a4644, G = 0x68777d;
  const vidrios = [
    [D, D, G, D, B, M, G, D],
    [D, D, D, D, D, D, B, B],
    [B, D, D, M, S, S, M, M],
    [D, M, D, M, S, S, B, B]
  ];
  const bay = (W1 - W0) / 8;
  for (let f = 0; f < 4; f++) {
    const [y0, y1] = pisos[f];
    for (let i = 0; i < 8; i++) {
      const a = W0 + i * bay, b = a + bay, c = vidrios[f][i];
      const m = b - 0.86;
      ventana('frente', a + 0.04, m, y0, y1, ZV - 0.01, { vidrio: c, marco: MARCO, grosor: 0.07 });
      ventana('frente', m, b - 0.12, y0, y1, ZV - 0.01, { vidrio: D, marco: NEGRO, grosor: 0.08, saliente: 0.1, nx: 2 });
      caja(b - 0.12, b + 0.04 > W1 ? W1 : b + 0.04, y0, y1, ZV - 0.16, ZV, 'metal', NEGRO);
    }
    // sill
    caja(W0, W1, y0, y0 + 0.05, ZF + 0.05, ZV, 'liso', 0x94989a);
  }
  // for-sale / to-let notices behind the glass
  const nota = (a0, a1, y0, y1, t, fondo, tinta) =>
    aviso('frente', a0, a1, y0, y1, ZV - 0.03, t, { fondo, tinta });
  nota(4.9, 5.95, 13.4, 14.1, 'ARRIENDO', 0xe6e2da, 0xb3262b);
  nota(7.4, 8.5, 13.4, 14.1, 'VENDO', 0xe6e2da, 0xb3262b);
  nota(8.65, 9.4, 13.4, 14.1, 'ARRIENDO', 0xe6e2da, 0xb3262b);
  nota(4.9, 5.9, 4.75, 5.45, 'ARRIENDO', 0xd9b92e, 0x2a2a2a);

  // ---------- Stone band: joints and carved panels ----------
  for (const y of [3.4, 3.87]) pano('frente', XI, XD, y, y + 0.025, ZF - 0.008, 'liso', JUNTA);
  for (let x = XI + 1.1; x < XD; x += 1.1)
    pano('frente', x, x + 0.02, 2.95, 4.35, ZF - 0.008, 'liso', JUNTA);
  for (let k = 0; k < 5; k++) {
    const c = 4.4 + k * 5.35;
    caja(c - 0.8, c + 0.8, 3.12, 4.25, ZF - 0.07, ZF, 'liso', 0xc4bcae);
    rejilla(c - 0.72, c + 0.72, 3.2, 4.17, 4, 3, (a0, a1, y0, y1, i, j) => {
      pano('frente', a0, a1, y0, y1, ZF - 0.08, 'liso', (i + j) % 2 ? 0xada596 : 0xd3ccbf);
    }, { margenX: 0.06, margenY: 0.06 });
  }

  // ---------- Ground floor ----------
  const huecos = [[4.0, 6.4], [7.2, 9.6], [11.4, 13.3], [14.2, 16.5], [17.2, 19.5], [21.1, 23.3], [25.0, 27.3], [27.8, 30.0]];
  let px = XI;
  for (const [a, b] of huecos) {
    caja(px, a, 0, 2.95, 0.2, ZV, 'liso', PIEDRA);
    for (let y = 0.5; y < 2.3; y += 0.5)
      pano('frente', px, a, y, y + 0.025, 0.19, 'liso', JUNTA);
    caja(a, b, 2.4, 2.95, 0.2, ZV, 'liso', PIEDRA);
    soffit(a, b, 2.4, 0.2, ZV, 0x77736b);
    px = b;
  }
  caja(px, XD, 0, 2.95, 0.2, ZV, 'liso', PIEDRA);

  const ZS = ZV - 0.01;
  // OXXO entrance
  ventana('frente', 4.0, 5.2, 0.05, 2.4, ZS, { vidrio: 0x3a3f42, marco: 0x55585a, nx: 2 });
  ventana('frente', 5.2, 6.4, 0.05, 2.4, ZS, { vidrio: 0x4b4540, marco: 0x55585a });
  // red advertising shop window
  ventana('frente', 7.2, 9.6, 0.05, 2.4, ZS, { vidrio: 0x7a3a35, marco: 0xb9b4aa });
  pano('frente', 7.35, 9.45, 0.2, 2.28, ZS - 0.03, 'liso', 0xcf3330);
  aviso('frente', 7.5, 9.3, 1.65, 2.15, ZS - 0.045, 'COMBO OXXO', { fondo: 0xcf3330, tinta: 0xffffff });
  aviso('frente', 7.6, 8.9, 1.0, 1.5, ZS - 0.045, '$11.800', { fondo: 0xb3201f, tinta: 0xffe9c0 });
  pano('frente', 7.8, 9.1, 0.4, 0.75, ZS - 0.045, 'liso', 0xe2a24a);
  // drugstore
  for (const [a, b] of [[11.4, 13.3], [14.2, 16.5]]) {
    ventana('frente', a, b, 0.05, 2.4, ZS, { vidrio: 0x5f7780, marco: 0xc9cccb, nx: 3 });
    pano('frente', a + 0.1, b - 0.1, 0.15, 0.55, ZS - 0.03, 'liso', 0x3f6f9c);
  }
  // dark door with grille
  ventana('frente', 17.2, 19.5, 0.05, 2.4, ZS, { vidrio: 0x2e3230, marco: 0x4a4a42, nx: 4, ny: 2 });
  // Cruz Verde
  ventana('frente', 21.1, 23.3, 0.05, 2.4, ZS, { vidrio: 0xa9aca8, marco: 0xd5d3cc });
  rejilla(21.2, 23.2, 0.1, 1.05, 3, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZS - 0.03, 'liso', 0xe3e2dc);
  }, { margenX: 0.08, margenY: 0.05 });
  ventana('frente', 25.0, 27.3, 0.05, 2.4, ZS, { vidrio: 0x5c6f6b, marco: 0xb9bcb8, nx: 2 });
  ventana('frente', 27.8, 30.0, 0.05, 2.4, ZS, { vidrio: 0x566a70, marco: 0xb9bcb8, nx: 3 });

  // sign fascias
  const letrero = (a, b, c) => {
    caja(a, b, 2.42, 2.97, -0.12, 0.2, 'liso', c);
    soffit(a, b, 2.42, -0.12, 0.2, c);
  };
  const ROJO = 0xc22a26, VERDE = 0x3f8f3c, OLIVA = 0x6f7440, VOSC = 0x1c5438;
  letrero(3.1, 10.5, ROJO);
  letrero(10.65, 17.05, VERDE);
  letrero(17.1, 19.95, OLIVA);
  letrero(20.0, 30.65, VOSC);
  const ZL = -0.135;
  pano('frente', 4.4, 6.1, 2.42, 2.5, ZL, 'liso', 0xf0b323);
  pano('frente', 4.4, 6.1, 2.89, 2.97, ZL, 'liso', 0xf0b323);
  aviso('frente', 4.4, 6.1, 2.5, 2.89, ZL, 'OXXO', { fondo: 0xd32a27, tinta: 0xffffff });
  // pharmacy cross
  pano('frente', 10.8, 11.25, 2.47, 2.92, ZL, 'liso', 0xe9efe6);
  pano('frente', 10.97, 11.08, 2.52, 2.87, ZL - 0.01, 'liso', 0x1f8a46);
  pano('frente', 10.86, 11.19, 2.64, 2.75, ZL - 0.01, 'liso', 0x1f8a46);
  aviso('frente', 11.4, 16.7, 2.46, 2.93, ZL, 'Droguería Bristol plus 93', { fondo: VERDE, tinta: 0xe9f0a8 });
  aviso('frente', 17.6, 19.5, 2.48, 2.91, ZL, 'Fs Tienda', { fondo: OLIVA, tinta: 0x7fd0b4 });
  aviso('frente', 23.9, 26.2, 2.46, 2.93, ZL, 'Cruz Verde', { fondo: VOSC, tinta: 0xffffff });
  cuad([26.4, 2.68, ZL], [26.6, 2.48, ZL], [27.2, 2.9, ZL], [27.0, 2.95, ZL], 'liso', 0x74c04a);

  // ---------- Recessed left strip with slit windows ----------
  caja(0.22, XI, 0, 4.35, 1.1, 1.2, 'liso', PIEDRA);
  for (let y = 0.45; y < 4.3; y += 0.45)
    pano('frente', 0.22, XI, y, y + 0.025, 1.09, 'liso', JUNTA);
  for (let f = 0; f < 4; f++) {
    const y0 = pisos[f][0];
    ventana('frente', 1.3, 1.72, y0 + 0.1, y0 + 1.5, f === 0 ? 1.19 : 1.2, { vidrio: 0x3a444a, marco: 0x5f6466, grosor: 0.05 });
  }
  caja(1.4, 2.4, 0, 2.3, 1.04, 1.1, 'metal', 0x8b8d8b);
  for (let i = 0; i < 6; i++)
    pano('frente', 1.5, 2.3, 1.3 + i * 0.15, 1.37 + i * 0.15, 1.03, 'metal', 0x5c5f5f);

  // ---------- Left side ----------
  caja(0.2, 0.3, 0, 4.35, 1.1, 15.75, 'liso', PIEDRA);
  for (let y = 0.45; y < 4.3; y += 0.45)
    pano('izq', 1.1, 15.75, y, y + 0.025, 0.19, 'liso', JUNTA);
  for (let f = 0; f < 4; f++) {
    const y0 = pisos[f][0] + 0.1;
    // small windows with projecting surrounds
    for (const z of [4.6, 9.8]) {
      caja(0.05, 0.3, y0 + 1.2, y0 + 1.3, z - 0.1, z + 1.4, 'liso', GRIS);
      caja(0.05, 0.3, y0, y0 + 1.2, z - 0.1, z, 'liso', GRIS);
      ventana('izq', z, z + 1.3, y0, y0 + 1.2, 0.29, { vidrio: 0x55636b, marco: 0x6a6e70, nx: 2 });
    }
    ventana('izq', 7.3, 7.9, y0 + 0.5, y0 + 1.2, 0.29, { vidrio: 0x3f494e, marco: 0x6a6e70 });
  }

  // ---------- Right side: projecting bands and recessed ribbons ----------
  const sofD = (y) => cuad([30.0, y, ZV], [XD, y, ZV], [XD, y, 11.4], [30.0, y, 11.4], 'liso', SOMBRA);
  caja(30.0, XD, 2.95, 4.35, ZV, 11.4, 'liso', PIEDRA);
  sofD(2.95);
  for (let i = 0; i < 3; i++) {
    caja(30.0, XD, pisos[i][1], pisos[i + 1][0], ZV, 11.4, 'liso', GRIS);
    sofD(pisos[i][1]);
  }
  caja(30.0, XD, 14.5, 16.15, ZV, 11.4, 'liso', GRIS);
  sofD(14.5);
  for (let f = 0; f < 4; f++) {
    const [y0, y1] = pisos[f];
    caja(30.0, XD, y0, y1, ZV, 1.9, 'liso', GRIS);
    caja(30.0, XD, y0, y1, 10.8, 11.4, 'liso', GRIS);
    rejilla(1.9, 10.8, y0, y1, 3, 1, (a0, a1, b0, b1, i) => {
      ventana('der', a0, a1, b0, b1, 30.01, { vidrio: (i + f) % 3 === 0 ? B : G, marco: MARCO, nx: 3 });
    }, { margenX: 0.03, margenY: 0 });
  }
  caja(30.0, XD, 0, 2.95, ZV, 1.3, 'liso', PIEDRA);
  pano('der', 1.3, 13.4, 0, 2.95, 30.01, 'liso', PIEDRA);
  for (const z of [1.7, 4.9, 8.1])
    ventana('der', z, z + 2.6, 0.1, 2.4, 30.02, { vidrio: 0x566a70, marco: 0xb9bcb8, nx: 2 });

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const [y0, y1] = pisos[f];
    for (let i = 0; i < 6; i++)
      ventana('fondo', 1.6 + i * 3.5, 4.0 + i * 3.5, y0 + 0.1, y1, 15.76, { vidrio: i % 3 ? D : B, marco: MARCO, nx: 2 });
    for (let i = 0; i < 2; i++)
      ventana('fondo', 23.6 + i * 3.1, 25.9 + i * 3.1, y0 + 0.1, y1, 13.41, { vidrio: G, marco: MARCO, nx: 2 });
  }
  pano('fondo', 10.5, 12.0, 0, 2.3, 15.77, 'metal', 0x6a6e70);

  // ---------- Parapets ----------
  const P = 16.15;
  caja(0.3, XI, ROOF, 16.4, 1.2, 1.45, 'liso', GRIS);
  caja(0.3, 0.55, ROOF, 16.2, 1.45, 15.75, 'liso', GRIS);
  caja(0.55, 22.8, ROOF, P, 15.5, 15.75, 'liso', GRIS);
  caja(22.55, 22.8, ROOF, P, 13.15, 15.5, 'liso', GRIS);
  caja(22.8, 30.0, ROOF, P, 13.15, 13.4, 'liso', GRIS);
  caja(29.75, 30.0, ROOF, P, 11.4, 13.15, 'liso', GRIS);

  // ---------- Rooftop ----------
  caja(14.6, 17.1, ROOF, 18.1, 3.0, 6.6, 'liso', 0xb6babc);
  caja(14.5, 17.2, 18.1, 18.2, 2.9, 6.7, 'liso', 0x9b9fa1);
  pano('fondo', 15.3, 16.2, ROOF, 17.4, 6.61, 'metal', 0x5d6163);
  caja(20.4, 20.9, ROOF, 17.0, 1.6, 2.1, 'liso', 0xa5a9ab);
  caja(20.32, 20.98, 17.0, 17.08, 1.52, 2.18, 'liso', 0x808486);
  caja(7.0, 9.2, ROOF, 16.1, 7.5, 9.0, 'metal', 0x979b9c);
  caja(23.5, 25.0, ROOF, 16.1, 7.0, 8.4, 'metal', 0x979b9c);
}
