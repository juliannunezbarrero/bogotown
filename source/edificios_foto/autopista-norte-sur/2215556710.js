export const medidas = { ancho: 10.2, fondo: 23.5, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 23.5;
  const CON = 0xa39b84, CON2 = 0x8b8470, SUCIO = 0x6f6a5b, BLANCO = 0xd2d0c6;
  const LAD = 0xa2623f, MARCO = 0x4a4540, OSC = 0x1d1a18, VERDE = 0x7d8468;

  // ---------- VOLUMES ----------
  const G = 0.8;                                    // ground floor recess
  caja(0, 5.25, 0, 4.85, G, F, 'concreto', CON);    // left part of the ground floor
  caja(5.25, 9.85, 0, 4.85, 5, F, 'concreto', OSC); // back of the warehouse opening
  caja(9.85, W, 0, 4.85, G, F, 'concreto', CON);    // right side wall
  caja(0, W, 4.85, 10.6, 0, F, 'concreto', CON);    // projecting upper storeys
  caja(0, W, 10.6, 13.1, 1.5, F, 'concreto', CON);  // first setback storey
  caja(0, W, 13.1, 14.8, 3.2, F, 'concreto', CON2); // second setback storey

  // front terrace parapet
  caja(0, W, 10.6, 11.55, 0, 0.2, 'concreto', CON);
  caja(0, 0.2, 10.6, 11.55, 0.2, 1.5, 'concreto', CON);
  caja(W - 0.2, W, 10.6, 11.75, 0.2, 1.5, 'concreto', CON);
  caja(W - 0.6, W, 11.55, 11.75, 0, 0.2, 'concreto', CON);
  techo(0.2, W - 0.2, 0.2, 1.5, 10.62, 'concreto', CON2);

  // ---------- UPPER FACADE ----------
  const vanos = [[0.12, 0.95, 2], [1.3, 4.85, 5], [5.25, 7.6, 3], [8.0, 9.8, 3]];
  const pisos = [
    { y0: 6.15, y1: 7.75, v: [0x6d504a, 0x8a5549, 0x7b6a60, 0x7a6d62] },
    { y0: 8.85, y1: 10.3, v: [0x5d6062, 0x6e6b69, 0x686462, 0x5c5450] }
  ];
  for (const p of pisos) {
    vanos.forEach((v, i) => {
      ventana('frente', v[0], v[1], p.y0, p.y1, 0, { vidrio: p.v[i], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: v[2], ny: 1 });
      caja(v[0] - 0.05, v[1] + 0.05, p.y0 - 0.1, p.y0, -0.1, 0, 'concreto', CON2);
      // damp streaks under the sills
      pano('frente', v[0], v[0] + 0.12, p.y0 - 0.65, p.y0 - 0.1, -0.012, 'concreto', CON2);
      pano('frente', v[1] - 0.15, v[1], p.y0 - 0.5, p.y0 - 0.1, -0.012, 'concreto', CON2);
    });
  }
  // slab lines
  caja(0, W, 4.85, 5.0, -0.04, 0, 'concreto', CON2);
  pano('frente', 0, W, 8.1, 8.16, -0.012, 'concreto', CON2);
  // weathered parapet edge
  caja(0, W - 0.6, 11.5, 11.6, -0.04, 0.24, 'concreto', SUCIO);
  caja(W - 0.6, W, 11.75, 11.82, -0.04, 0.24, 'concreto', SUCIO);
  for (let i = 0; i < 20; i++) {
    const x = 0.05 + i * 0.5, h = 0.14 + ((i * 7) % 5) * 0.08;
    pano('frente', x, x + 0.3, 11.5 - h, 11.5, -0.014, 'concreto', SUCIO);
  }
  // floodlights on the facade
  for (const x of [3.6, 8.6]) {
    caja(x, x + 0.05, 10.82, 10.87, -0.6, 0, 'metal', 0x77777a);
    caja(x - 0.12, x + 0.17, 10.76, 10.88, -0.85, -0.55, 'metal', 0xb9bab8);
  }

  // ---------- FIRST SETBACK STOREY ----------
  rejilla(0.2, W - 0.2, 11.55, 12.7, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.1, a1 - 0.1, y0, y1, 1.5, { vidrio: 0x4d565c, marco: BLANCO, grosor: 0.08, nx: 4, ny: 1 });
  });
  for (let i = 0; i <= 4; i++) {
    const x = 0.05 + i * (W - 0.32) / 4;
    caja(x, x + 0.22, 10.6, 12.8, 1.36, 1.5, 'liso', BLANCO);
  }
  caja(0, W, 12.8, 13.1, 1.3, 1.5, 'concreto', CON2);
  caja(0, W, 13.1, 13.18, 1.3, 3.2, 'concreto', SUCIO);

  // ---------- SECOND SETBACK STOREY ----------
  rejilla(0.15, W - 0.15, 13.45, 14.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.08, a1 - 0.08, y0, y1, 3.2, { vidrio: 0x49525a, marco: 0x6b685f, nx: 3, ny: 1 });
  });

  // ---------- ROOF ----------
  caja(0, 10.2, 14.8, 14.92, 2.8, F, 'metal', 0x6a7065);
  techo(0.05, W, 2.9, F - 0.05, 14.935, 'metal', 0x858880);
  for (let i = 0; i < 12; i++) {
    const x = 0.4 + i * 0.84;
    caja(x, x + 0.05, 14.92, 14.98, 2.9, F - 0.1, 'metal', 0x777b73);
  }

  // ---------- GROUND FLOOR: SHOP ----------
  // white columns and lintels
  caja(0, 0.12, 0, 4.85, G - 0.12, G, 'liso', BLANCO);
  caja(1.0, 1.28, 0, 4.85, G - 0.14, G, 'liso', BLANCO);
  caja(4.93, 5.25, 0, 4.85, G - 0.2, G, 'liso', BLANCO);
  caja(0.12, 1.0, 2.15, 2.6, G - 0.08, G, 'liso', BLANCO);
  caja(1.28, 4.93, 2.15, 2.6, G - 0.08, G, 'liso', BLANCO);
  // glazing above
  ventana('frente', 0.12, 1.0, 2.6, 4.8, G, { vidrio: 0x2b2f32, marco: 0x55544e, nx: 2, ny: 3 });
  ventana('frente', 1.28, 4.93, 2.6, 4.8, G, { vidrio: 0x2b2f32, marco: 0x55544e, nx: 4, ny: 2 });
  // green doors and dark shop entrance
  const puerta = (a, b, n) => {
    pano('frente', a, b, 0, 2.15, G - 0.02, 'metal', VERDE);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.04) * i / n;
      caja(x, x + 0.04, 0, 2.15, G - 0.05, G, 'metal', 0x666d55);
    }
    caja(a, b, 1.05, 1.11, G - 0.05, G, 'metal', 0x666d55);
  };
  puerta(0.12, 1.0, 2);
  puerta(1.28, 2.25, 2);
  pano('frente', 2.25, 4.93, 0, 2.15, G - 0.015, 'liso', OSC);
  caja(2.25, 4.93, 1.85, 2.15, G - 0.06, G, 'metal', VERDE);
  // small street-number plates
  pano('frente', 0.45, 0.68, 2.3, 2.45, G - 0.09, 'liso', 0x3f7a4a);
  pano('frente', 3.6, 3.85, 2.3, 2.45, G - 0.09, 'liso', 0x3f7a4a);

  // shop sign
  caja(0.9, 4.0, 2.95, 4.1, 0.6, G, 'metal', 0x20241c);
  aviso('frente', 0.92, 3.98, 3.8, 4.08, 0.59, 'COMERCIALIZADORA', { fondo: 0x1f261b, tinta: 0xf0f0e6 });
  aviso('frente', 0.92, 3.98, 3.54, 3.8, 0.59, 'PISOS Y MADERAS 129', { fondo: 0x1f261b, tinta: 0xf0f0e6 });
  pano('frente', 0.92, 3.98, 3.17, 3.54, 0.59, 'liso', 0x6fa32f);
  for (let i = 0; i < 4; i++) {
    const x = 1.0 + i * 0.75;
    pano('frente', x, x + 0.63, 3.21, 3.5, 0.58, 'liso', [0xb9c48a, 0x8a5c34, 0xc9b98a, 0x9cc060][i]);
  }
  aviso('frente', 0.92, 3.98, 2.96, 3.17, 0.59, '320 8218168', { fondo: 0x1f261b, tinta: 0xf0f0e6 });
  // vertical notice on the central column
  pano('frente', 4.99, 5.19, 1.6, 2.9, G - 0.21, 'liso', 0xeeeeea);
  for (let i = 0; i < 6; i++) {
    pano('frente', 5.03, 5.15, 1.7 + i * 0.2, 1.8 + i * 0.2, G - 0.22, 'liso', 0x44484c);
  }

  // ---------- GROUND FLOOR: WAREHOUSE OPENING ----------
  pano('der', G, 5, 0, 4.85, 5.262, 'concreto', 0x3a3129);
  pano('izq', G, 5, 0, 4.85, 9.838, 'concreto', 0x4a4338);
  pano('frente', 5.25, 9.85, 0, 4.85, 4.985, 'liso', OSC);
  techo(5.25, 9.85, G, 5, 0.02, 'concreto', 0x4b4740);
  caja(5.25, 9.85, 4.55, 4.85, G, G + 0.2, 'concreto', 0x6b6455);
  // corrugated metal gate, folded to the right
  caja(8.45, 9.85, 0, 4.55, G + 0.05, G + 0.12, 'metal', 0x9a968a);
  for (let i = 0; i < 10; i++) {
    const x = 8.45 + i * 0.14;
    caja(x, x + 0.07, 0.03, 4.52, G, G + 0.05, 'metal', 0xaaa698);
  }

  // ---------- RIGHT SIDE: exposed brick in a concrete frame ----------
  const zs = [1.6, 6, 10.4, 14.8, 19.2, 23.5];
  const ys = [[5.7, 7.85], [8.1, 10.5], [10.75, 13.0], [13.25, 14.75]];
  for (let i = 0; i < 5; i++) {
    ys.forEach((y, j) => {
      const z0 = (j === 3 && i === 0) ? 3.35 : zs[i] + 0.12;
      const z1 = zs[i + 1] - 0.15;
      const tono = [LAD, 0x985a3b, 0xa96a47][(i + j) % 3];
      pano('der', z0, z1, y[0], y[1], W + 0.015, 'ladrillo', tono);
      pano('izq', z0, z1, y[0], y[1], -0.0 + 0.0, 'ladrillo', tono);
    });
  }
  // white-painted lower wall with green base band
  caja(W, 10.17, 0, 5.55, 2.0, F, 'liso', 0xd9dad4);
  caja(W, 10.19, 5.45, 5.6, 2.0, F, 'concreto', 0xbdbdb5);
  pano('der', 2.0, F, 0.25, 1.1, 10.18, 'liso', 0x6fae3c);
  pano('der', 2.0, F, 1.3, 1.42, 10.18, 'liso', 0x2f7a45);
  for (let i = 1; i < 5; i++) {
    caja(W, 10.195, 1.42, 5.45, zs[i] - 0.12, zs[i] + 0.12, 'liso', 0xc9cac4);
  }
  // tall pale pilaster by the front corner
  caja(9.95, 10.2, 0, 7.2, 1.3, 2.0, 'concreto', 0xc8c8c0);

  // ---------- BACK ----------
  const filas = [[1.2, 2.6], [6.15, 7.6], [8.85, 10.2], [11.4, 12.6]];
  filas.forEach((f) => {
    rejilla(0.5, W - 0.5, f[0], f[1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, F - 0.07, { vidrio: 0x565d60, marco: MARCO, nx: 2, ny: 1, saliente: 0.07 });
      pano('fondo', a0 + 0.35, a1 - 0.35, y0, y1, F, 'vidrio', 0x565d60);
    });
  });
}
