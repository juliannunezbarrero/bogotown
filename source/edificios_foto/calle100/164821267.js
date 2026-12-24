export const medidas = { ancho: 34.0, fondo: 30.1, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbab5a9, BANDA = 0xc4bfb3, REMATE = 0x5f5a52, PIEDRA = 0xa39c8f;
  const ALU = 0xb4b6b4, BLANCO = 0xdcdedb, OSCURO = 0x1d2022, CUBIERTA = 0x77756f;
  const VID = [0x59646a, 0x3b454b, 0x8b9496, 0x4a555b, 0x767f84];
  const sill = k => 3.85 + 2.65 * k;
  const HV = 1.65;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);

  // ---------- Main volumes ----------
  caja(0.3, 33.9, 0, 2.8, 1.3, 13.1, 'concreto', PIEDRA);
  caja(0.3, 33.9, 2.8, 14.2, 0.9, 13.1, 'concreto', MURO);
  soffit(0.3, 33.9, 0.9, 1.3, 2.8, 0x8d897f);
  caja(5.7, 28.0, 0, 14.0, 13.1, 17.6, 'concreto', MURO);
  caja(0.1, 33.6, 0, 14.0, 17.6, 30.0, 'concreto', MURO);
  // side skin at street level, same render as above
  pano('izq', 1.3, 13.1, 0, 2.8, 0.28, 'concreto', MURO);
  pano('der', 1.3, 13.1, 0, 2.8, 33.92, 'concreto', MURO);

  // Roof surfaces and parapets
  techo(0.4, 33.8, 1.0, 13.0, 14.23, 'concreto', CUBIERTA);
  techo(5.8, 27.9, 13.1, 17.6, 14.03, 'concreto', CUBIERTA);
  techo(0.2, 33.5, 17.7, 29.9, 14.03, 'concreto', CUBIERTA);
  const pretil = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', MURO);
    caja(x0, x1, y1, y1 + 0.05, z0, z1, 'concreto', REMATE);
  };
  pretil(0.3, 0.52, 14.2, 14.5, 1.5, 13.1);
  pretil(33.68, 33.9, 14.2, 14.5, 1.5, 13.1);
  pretil(0.52, 33.68, 14.2, 14.5, 12.88, 13.1);
  pretil(0.52, 33.68, 14.2, 14.35, 0.9, 1.12);
  pretil(0.1, 0.32, 14.0, 14.4, 17.6, 30.0);
  pretil(33.38, 33.6, 14.0, 14.4, 17.6, 30.0);
  pretil(0.32, 33.38, 14.0, 14.4, 29.78, 30.0);
  pretil(0.32, 5.7, 14.0, 14.4, 17.6, 17.82);
  pretil(28.0, 33.38, 14.0, 14.4, 17.6, 17.82);

  // ---------- Setback penthouse with wide flat eaves ----------
  caja(5.0, 29.0, 14.2, 16.0, 2.6, 11.6, 'concreto', 0xa8a49a);
  caja(3.6, 30.4, 16.0, 16.5, 1.0, 12.5, 'concreto', BANDA);
  caja(3.55, 30.45, 16.5, 16.56, 0.95, 12.55, 'concreto', REMATE);
  techo(3.7, 30.3, 1.1, 12.4, 16.58, 'concreto', CUBIERTA);
  soffit(3.6, 30.4, 1.0, 12.5, 16.0, 0x8f8c84);
  caja(16.9, 17.15, 14.2, 16.0, 1.15, 2.6, 'concreto', BANDA);
  caja(22.2, 22.5, 14.2, 16.0, 1.6, 2.6, 'concreto', BANDA);
  [[5.6, 11.0, 5], [11.6, 16.7, 5], [17.4, 21.9, 4], [22.8, 28.6, 5]].forEach(([a, b, n]) => {
    ventana('frente', a, b, 14.55, 15.8, 2.6, { vidrio: 0x39434a, marco: ALU, nx: n, ny: 1, grosor: 0.06 });
    ventana('fondo', a, b, 14.6, 15.7, 11.6, { vidrio: 0x4a555b, marco: ALU, nx: 3, ny: 1 });
  });
  ventana('izq', 4.0, 6.5, 14.6, 15.7, 5.0, { vidrio: 0x39434a, marco: ALU, nx: 2, ny: 1 });
  ventana('der', 4.0, 6.5, 14.6, 15.7, 29.0, { vidrio: 0x39434a, marco: ALU, nx: 2, ny: 1 });
  // stair and tank housing on the rear block
  caja(13.5, 19.5, 14.0, 15.9, 20.5, 25.0, 'concreto', MURO);
  techo(13.6, 19.4, 20.6, 24.9, 15.92, 'concreto', CUBIERTA);

  // ---------- Projecting bays of the main facade ----------
  // splits: pane boundaries as fractions of the window
  const TRES = [0, 0.27, 0.35, 0.65, 0.73, 1];
  const ESQ = [0, 0.22, 0.56, 0.71, 1];
  const bahias = [
    { x0: 0.2, x1: 4.2, izq: true, vanos: [[0.3, 4.05, ESQ]] },
    { x0: 5.4, x1: 11.4, vanos: [[5.6, 11.25, TRES]] },
    { x0: 12.8, x1: 21.2, vanos: [
      [12.95, 14.95, [0, 0.76, 1]],
      [15.95, 17.95, [0, 0.2, 1]],
      [18.95, 21.05, [0, 0.77, 1]] ] },
    { x0: 22.5, x1: 28.8, vanos: [[22.65, 28.6, TRES]] },
    { x0: 30.0, x1: 34.0, der: true, vanos: [[30.15, 33.9, [0, 0.29, 0.44, 0.78, 1]]] }
  ];
  bahias.forEach((b, bi) => {
    const esquina = b.izq || b.der;
    const zb = esquina ? 1.5 : 0.95;
    caja(b.x0 + 0.1, b.x1 - 0.1, 2.8, 14.4, 0.4, 0.9, 'concreto', MURO);
    for (let k = 0; k <= 4; k++) {
      const y0 = k === 0 ? 2.8 : sill(k - 1) + HV;
      const y1 = k === 4 ? 14.55 : sill(k);
      caja(b.x0, b.x1, y0, y1, 0.1, zb, 'concreto', BANDA);
      soffit(b.x0, b.x1, 0.1, k === 0 ? 0.9 : zb, y0, 0x8d897f);
      // dark weathered coping
      caja(b.x0, b.x1, y1, y1 + 0.05, 0.05, zb, 'concreto', REMATE);
      // small round spotlights / drains near the band ends
      if (!esquina && k < 4) {
        caja(b.x0 + 0.5, b.x0 + 0.62, y0 + 0.58, y0 + 0.7, -0.02, 0.1, 'metal', 0x3b3936);
        caja(b.x1 - 0.62, b.x1 - 0.5, y0 + 0.58, y0 + 0.7, -0.02, 0.1, 'metal', 0x3b3936);
      }
    }
    for (let k = 0; k < 4; k++) {
      const y0 = sill(k) + 0.05, y1 = sill(k) + HV;
      b.vanos.forEach(([a0, a1, s], vi) => {
        for (let i = 0; i < s.length - 1; i++) {
          let c = VID[(bi * 2 + k * 3 + vi + (i >> 1)) % 5];
          if (esquina) c = (k + i) % 3 === 0 ? 0x7d878b : 0x989fa0;
          if (bi === 1 && (k === 1 || k === 2)) c = 0x2d363b;
          if (bi === 2 && k === 2) c = 0x333d43;
          ventana('frente', a0 + (a1 - a0) * s[i], a0 + (a1 - a0) * s[i + 1], y0, y1, 0.4,
            { vidrio: c, marco: ALU, grosor: 0.05, saliente: 0.05 });
        }
      });
      // corner windows return around the side
      if (b.izq) ventana('izq', 0.42, 1.45, y0, y1, 0.3, { vidrio: 0x59646a, marco: ALU, grosor: 0.05 });
      if (b.der) ventana('der', 0.42, 1.45, y0, y1, 33.9, { vidrio: 0x7d878b, marco: ALU, grosor: 0.05 });
    }
  });

  // Planters on the top floor
  const V1 = 0x47552f, V2 = 0x34452a;
  const yp = sill(3) + 0.03;
  [[12.8, 14.2, 0.32], [14.7, 15.1, 0.2], [16.1, 17.0, 0.32], [17.1, 17.8, 0.26], [19.2, 20.7, 0.42],
   [23.2, 24.0, 0.25], [24.7, 25.4, 0.2], [27.3, 27.65, 0.6]].forEach(([a, b, h], i) => {
    caja(a, b, yp, yp + h, 0.08, 0.32, 'liso', i % 2 ? V2 : V1);
    caja(a + 0.12, b - 0.12, yp + h, yp + h + 0.1, 0.13, 0.27, 'liso', i % 2 ? V1 : V2);
  });
  caja(12.72, 13.15, 10.9, 11.95, 0.0, 0.14, 'liso', 0x5c5a38);
  caja(12.76, 13.0, 10.1, 10.9, 0.02, 0.14, 'liso', 0x6b6140);
  soffit(12.72, 13.15, 0.0, 0.14, 10.9, V2);

  // ---------- Street level ----------
  const G = 1.3;
  const vit = (a0, a1, y0, y1, o) => ventana('frente', a0, a1, y0, y1, G, o);
  const letrero = (a0, a1, y0, y1, t, fondo, tinta) => {
    caja(a0, a1, y0, y1, 1.16, G, 'liso', fondo);
    soffit(a0, a1, 1.16, G, y0, fondo);
    aviso('frente', a0, a1, y0, y1, 1.14, t, { fondo, tinta });
  };
  // Shop 1, far left
  vit(0.9, 2.6, 0.45, 2.25, { vidrio: 0x7a8686, marco: BLANCO, nx: 2, ny: 1 });
  letrero(0.9, 2.6, 2.32, 2.7, 'MINIMARKET', 0x5a7a45, 0xf4f1e4);
  aviso('frente', 1.0, 1.7, 1.15, 1.5, 1.22, 'ALMUERZOS', { fondo: 0xe9e6df, tinta: 0xc03028 });
  vit(2.7, 4.1, 0.02, 2.6, { vidrio: OSCURO, marco: 0x55534e });
  // Shop 2, orange sign
  vit(4.8, 6.6, 0.45, 2.1, { vidrio: 0x74868a, marco: BLANCO, nx: 2, ny: 1 });
  letrero(4.7, 6.8, 2.15, 2.75, 'TAMBAJA', 0xe39a2c, 0xb52a25);
  vit(6.9, 8.4, 0.02, 2.65, { vidrio: 0x3a4648, marco: BLANCO, nx: 2, ny: 1 });
  // Yellow poster, building entrance
  caja(9.6, 10.65, 0.05, 2.1, 1.22, G, 'liso', 0xd9a92e);
  aviso('frente', 9.7, 10.55, 0.4, 0.95, 1.2, '$5.000', { fondo: 0x3a2a1c, tinta: 0xf4d24a });
  vit(10.75, 11.45, 0.02, 2.65, { vidrio: 0x15181a, marco: 0x4a4640 });
  caja(11.5, 12.0, 0.35, 2.3, 1.2, G, 'liso', 0xe6e2d8);
  aviso('frente', 11.53, 11.97, 1.85, 2.2, 1.18, 'MENU', { fondo: 0xc6402f, tinta: 0xffffff });
  // TOSTAO
  caja(12.05, 15.6, 0.12, 2.15, 1.24, G, 'metal', 0xc9ccca);
  for (let i = 0; i < 5; i++) caja(12.05, 15.6, 0.16 + i * 0.07, 0.19 + i * 0.07, 1.21, 1.24, 'metal', 0x8d918f);
  ventana('frente', 12.35, 15.3, 0.55, 2.05, 1.24, { vidrio: 0x2f3739, marco: BLANCO, nx: 2, ny: 1 });
  letrero(12.05, 15.6, 2.17, 2.75, "TOSTAO'", 0xd0d1cd, 0x17181a);
  // Address plaque
  letrero(16.45, 17.1, 1.75, 2.35, '19A-87', 0x2c2d2e, 0xf0f0ec);
  // Garage gate with white horizontal slats
  pano('frente', 17.3, 20.1, 0.02, 2.7, 1.28, 'liso', 0x17191a);
  for (let i = 0; i < 15; i++) caja(17.3, 20.1, 0.08 + i * 0.175, 0.16 + i * 0.175, 1.2, 1.27, 'metal', BLANCO);
  [17.3, 18.66, 20.02].forEach(x => caja(x, x + 0.08, 0.02, 2.72, 1.18, 1.28, 'metal', BLANCO));
  caja(18.95, 19.5, 1.2, 1.65, 1.16, 1.2, 'metal', BLANCO);
  caja(19.02, 19.43, 1.27, 1.58, 1.14, 1.16, 'liso', 0x4c5052);
  // SERVIENTREGA
  const VERDE = 0x0c5a35, NEON = 0x35b551;
  vit(20.3, 22.4, 0.35, 2.1, { vidrio: 0x3c5148, marco: ALU });
  vit(22.9, 24.0, 0.05, 2.1, { vidrio: 0x3c5148, marco: BLANCO });
  letrero(20.25, 24.0, 2.15, 2.75, 'SERVIENTREGA', VERDE, 0xf2f5f0);
  vit(24.05, 25.2, 0.02, 2.65, { vidrio: 0x121516, marco: 0x5b5f5e });
  vit(25.2, 26.35, 0.02, 2.65, { vidrio: 0x3c5148, marco: BLANCO });
  vit(26.35, 27.6, 0.02, 2.65, { vidrio: 0x3c5148, marco: BLANCO });
  [[20.4, 22.3], [23.0, 23.9], [25.3, 26.25], [26.45, 27.5]].forEach(([a, b]) =>
    pano('frente', a, b, 1.16, 1.27, 1.22, 'liso', NEON));
  // Narrow opening, white door, red door
  vit(27.85, 28.2, 0.9, 2.55, { vidrio: 0x2b3133, marco: ALU });
  vit(28.5, 29.55, 0.02, 2.6, { vidrio: 0x394245, marco: BLANCO, nx: 1, ny: 2 });
  caja(29.75, 30.6, 0.02, 2.5, 1.24, G, 'metal', 0x7c1f24);
  ventana('frente', 29.9, 30.45, 0.9, 2.3, 1.24, { vidrio: 0x2a2224, marco: 0x5e171b });
  // Envia
  vit(31.1, 33.3, 0.5, 2.2, { vidrio: 0x465053, marco: BLANCO, nx: 2, ny: 1 });
  letrero(32.0, 33.85, 2.25, 2.72, 'envia', 0xb3202c, 0xffffff);
  // Stone cladding joints on the visible piers
  [[8.5, 9.5], [15.7, 16.4], [22.45, 22.85], [30.65, 31.0]].forEach(([a, b]) => {
    [0.7, 1.4, 2.1].forEach(y => pano('frente', a, b, y, y + 0.025, 1.285, 'liso', 0x827c71));
  });
  // Grey plinth
  [[0.3, 0.9], [4.1, 6.8], [8.45, 9.55], [15.65, 17.25], [22.45, 22.85], [30.65, 33.9]].forEach(([a, b]) =>
    caja(a, b, 0, 0.2, 1.26, G, 'concreto', 0x7d786e));

  // ---------- Side facades of the front block ----------
  for (let k = 0; k < 4; k++) {
    const y0 = sill(k) - 0.05, y1 = y0 + 1.45;
    [[4.0, 4.9], [5.75, 6.65]].forEach(([a, b], i) => {
      const o = { vidrio: (k + i) % 2 ? 0x47525a : 0x6d777b, marco: 0x8d8b84, grosor: 0.05, nx: 1, ny: 2 };
      ventana('izq', a, b, y0, y1, 0.3, o);
      ventana('der', a, b, y0, y1, 33.9, o);
      caja(0.22, 0.3, y0 - 0.07, y0, a - 0.05, b + 0.05, 'concreto', REMATE);
      caja(33.9, 33.98, y0 - 0.07, y0, a - 0.05, b + 0.05, 'concreto', REMATE);
    });
  }
  ventana('der', 3.8, 5.4, 0.9, 2.2, 33.92, { vidrio: 0x2f383c, marco: 0x6a665f, nx: 2, ny: 1 });

  // ---------- Light wells, rear block and back facade ----------
  for (let k = 0; k < 4; k++) {
    const y0 = sill(k) - 0.05, y1 = y0 + 1.4;
    const o = { vidrio: k % 2 ? 0x3b454b : 0x68737a, marco: ALU, nx: 3, ny: 1, grosor: 0.05 };
    // rear block faces looking to the street through the wells
    [[1.6, 4.2], [29.4, 32.0]].forEach(([a, b]) => {
      ventana('frente', a, b, y0, y1, 17.6, o);
      caja(a - 0.05, b + 0.05, y0 - 0.08, y0, 17.52, 17.6, 'concreto', REMATE);
      ventana('fondo', a, b, y0, y1, 13.1, o);
    });
    ventana('izq', 14.4, 16.2, y0, y1, 5.7, { vidrio: 0x4a555b, marco: ALU, nx: 2, ny: 1 });
    ventana('der', 14.4, 16.2, y0, y1, 28.0, { vidrio: 0x4a555b, marco: ALU, nx: 2, ny: 1 });
    // sides of the rear block
    [[21.5, 22.4], [23.3, 24.2]].forEach(([a, b]) => {
      ventana('izq', a, b, y0, y1, 0.1, { vidrio: 0x47525a, marco: 0x8d8b84, grosor: 0.05 });
      ventana('der', a, b, y0, y1, 33.6, { vidrio: 0x47525a, marco: 0x8d8b84, grosor: 0.05 });
    });
    // back facade
    [[1.0, 4.4], [6.0, 10.8], [12.8, 15.6], [18.0, 20.8], [22.8, 27.6], [29.2, 32.6]].forEach(([a, b], i) => {
      ventana('fondo', a, b, y0, y1, 30.0,
        { vidrio: VID[(i + k * 2) % 5], marco: ALU, nx: i === 1 || i === 4 ? 4 : 3, ny: 1, grosor: 0.05 });
      caja(a - 0.05, b + 0.05, y0 - 0.08, y0, 30.0, 30.08, 'concreto', REMATE);
    });
  }
  [[1.0, 4.4], [6.0, 10.8], [22.8, 27.6], [29.2, 32.6]].forEach(([a, b]) =>
    ventana('fondo', a, b, 1.0, 2.4, 30.0, { vidrio: 0x47525a, marco: ALU, nx: 3, ny: 1 }));
  ventana('fondo', 16.0, 17.6, 0.02, 2.4, 30.0, { vidrio: 0x2f383c, marco: 0x6a665f, nx: 2, ny: 1 });
}
