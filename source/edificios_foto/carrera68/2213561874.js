export const medidas = { ancho: 40.0, fondo: 11.5, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9dad5, MURO2 = 0xc6c8c4, ZOC = 0x8f918d, VERDE = 0x5d8f82, VERDE2 = 0x47766b;
  const VID = 0x2b363c, MARCO = 0xeceeea, OSC = 0x4a4f50;
  const N = 5, H = 2.6, T = N * H;
  const X0 = 0.9, X1 = 39.1, ZF = 1.35, ZB = 11.35;

  // Main body
  caja(X0, X1, 0, T, ZF, ZB, 'liso', MURO);

  // Projecting front volumes, stepped to follow the lot outline
  const cuerpos = [
    [5.75, 9.0, 0.5], [9.0, 12.3, 0.87],
    [24.65, 27.8, 0.45], [27.8, 33.85, 0.73]
  ];
  for (const [a, b, z] of cuerpos) caja(a, b, 0, T, z, ZF + 0.1, 'liso', MURO);

  // Shallow projections on the side facades
  caja(0.35, X0 + 0.05, 0, T - 0.3, 3.0, 6.5, 'liso', MURO2);
  caja(X1 - 0.05, 39.65, 0, T - 0.3, 3.0, 6.8, 'liso', MURO2);

  // Front wall sections: x0, x1, wall plane, windows [centre, width, panes]
  const tramos = [
    [0.9, 5.75, ZF, [[2.2, 1.3, 2], [4.4, 1.3, 2]]],
    [5.75, 9.0, 0.5, [[7.375, 2.3, 3]]],
    [9.0, 12.3, 0.87, [[10.65, 2.3, 3]]],
    [12.3, 18.2, ZF, [[13.8, 1.4, 2], [16.5, 1.4, 2]]],
    [21.2, 24.65, ZF, [[22.9, 1.4, 2]]],
    [24.65, 27.8, 0.45, [[26.22, 2.3, 3]]],
    [27.8, 33.85, 0.73, [[29.4, 2.0, 3], [32.2, 2.0, 3]]],
    [33.85, 39.1, ZF, [[35.4, 1.3, 2], [37.7, 1.3, 2]]]
  ];
  for (const [a, b, z, vs] of tramos) {
    // plinth
    pano('frente', a, b, 0, 0.5, z - 0.015, 'concreto', ZOC);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) pano('frente', a, b, y - 0.08, y + 0.08, z - 0.015, 'liso', MURO2);
      for (const [c, w, nx] of vs) {
        ventana('frente', c - w / 2, c + w / 2, y + 0.92, y + 2.25, z,
          { vidrio: VID, marco: MARCO, nx: nx, ny: 1 });
        caja(c - w / 2 - 0.1, c + w / 2 + 0.1, y + 0.8, y + 0.9, z - 0.12, z + 0.02, 'concreto', MURO2);
      }
    }
  }

  // Central stairwell and entrance
  pano('frente', 18.2, 21.2, 0, T, ZF - 0.015, 'liso', MURO2);
  for (let f = 1; f < N; f++) {
    ventana('frente', 18.9, 20.5, f * H + 0.5, f * H + 2.2, ZF - 0.015,
      { vidrio: VID, marco: OSC, nx: 2, ny: 2 });
  }
  ventana('frente', 18.6, 20.8, 0.05, 2.25, ZF - 0.015, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
  caja(18.2, 21.2, 2.4, 2.58, 0.75, ZF + 0.02, 'concreto', MURO2);

  // Return windows on the deeper bay sides, narrow strips of glass
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('izq', 0.65, 1.2, y + 0.92, y + 2.25, 5.75, { vidrio: VID, marco: MARCO });
    ventana('izq', 0.6, 1.2, y + 0.92, y + 2.25, 24.65, { vidrio: VID, marco: MARCO });
  }

  // Back facade
  pano('fondo', X0, X1, 0, 0.5, ZB + 0.015, 'concreto', ZOC);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) pano('fondo', X0, X1, y - 0.08, y + 0.08, ZB + 0.015, 'liso', MURO2);
    rejilla(X0 + 0.5, X1 - 0.5, y + 0.92, y + 2.25, 12, 1, (a, b, c, d, i) => {
      const m = (a + b) / 2, w = i % 3 === 1 ? 0.5 : 0.85;
      ventana('fondo', m - w, m + w, c, d, ZB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }, { margenX: 0, margenY: 0 });
  }

  // Side facades
  for (const [cara, p, q, zq] of [['izq', X0, 0.35, 4.75], ['der', X1, 39.65, 4.9]]) {
    const s = cara === 'izq' ? -1 : 1;
    pano(cara, ZF, 3.0, 0, 0.5, p + s * 0.015, 'concreto', ZOC);
    pano(cara, 6.8, ZB, 0, 0.5, p + s * 0.015, 'concreto', ZOC);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) pano(cara, 6.8, ZB, y - 0.08, y + 0.08, p + s * 0.015, 'liso', MURO2);
      ventana(cara, zq - 0.9, zq + 0.9, y + 0.92, y + 2.1, q, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      ventana(cara, 8.2, 9.7, y + 0.92, y + 2.25, p, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // Green pitched roof, ridge parallel to the street
  const ZR = 6.35, YR = 15.8, E = T + 0.05;
  caja(X0, X1, T - 0.15, E, ZF - 0.12, ZB + 0.1, 'metal', VERDE2);
  inclinado(X0, X1, E, ZF - 0.12, YR, ZR, 'metal', VERDE);
  inclinado(X0, X1, E, ZB + 0.1, YR, ZR, 'metal', VERDE);
  for (const x of [X0 + 0.02, X1 - 0.02]) {
    cuad([x, E, ZF - 0.12], [x, E, ZB + 0.1], [x, YR, ZR + 0.03], [x, YR, ZR - 0.03], 'liso', MURO);
  }
  caja(X0, X1, YR - 0.12, YR + 0.06, ZR - 0.14, ZR + 0.14, 'metal', VERDE2);

  // Roof extensions over the projecting volumes
  const pend = (YR - E) / (ZR - (ZF - 0.12));
  for (const [a, b, z] of cuerpos) {
    const ze = z - 0.1, zf = 3.0, yf = E + pend * (zf - (ZF - 0.12)) + 0.02;
    caja(a, b, T - 0.15, E, ze, ZF, 'metal', VERDE2);
    inclinado(a, b, E, ze, yf, zf, 'metal', VERDE);
    for (const x of [a, b]) {
      cuad([x, E, ze], [x, E, ZF], [x, yf, zf], [x, yf - 0.02, zf - 0.02], 'metal', VERDE2);
    }
  }

  // Standing seams on the front slope
  for (let i = 1; i < 32; i++) {
    const x = X0 + (X1 - X0) * i / 32;
    inclinado(x - 0.035, x + 0.035, E + pend * (3.1 - ZF + 0.12) + 0.03, 3.1, YR + 0.03, ZR, 'metal', VERDE2);
  }

  // Side projection caps, tucked under the eaves
  caja(0.35, X0 + 0.05, T - 0.3, T - 0.15, 3.0, 6.5, 'metal', VERDE2);
  caja(X1 - 0.05, 39.65, T - 0.3, T - 0.15, 3.0, 6.8, 'metal', VERDE2);

  // Chimneys / vents through the roof
  for (const x of [8.5, 19.7, 30.8]) {
    caja(x - 0.5, x + 0.5, T, 15.95, 7.2, 8.1, 'liso', MURO);
    caja(x - 0.6, x + 0.6, 15.95, 16.1, 7.1, 8.2, 'concreto', MURO2);
  }
}
