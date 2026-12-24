export const medidas = { ancho: 15.9, fondo: 30.0, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe7e4da, BLANCO2 = 0xdcd8cc, SOFITO = 0xc9c5b9, REPISA = 0xb0a68f;
  const MARCO = 0xe2dfd4, OSCURO = 0x3a4147, MEDIO = 0x737a7a, CLARO = 0xb4b4ac;
  const GRIS = 0x8d8b85, NEGRO = 0x2b2c2d;
  const X0 = 0.1, X1 = 15.8;
  const ZL = 1.1;   // recessed lower storeys
  const ZU = 0.6;   // upper wall, outer columns
  const ZB = 0;     // projecting central bay and top band
  const YG = 2.05, YS = 4.95, YP = 12.9, YR = 13.3, YT = 14.3;

  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- FRONT BLOCK ----------
  // ground floor, with a deep garage recess on the left
  caja(X0, 0.75, 0, YG, ZL, 12.8, 'liso', BLANCO);
  caja(0.75, 8.0, 0, YG, 4.6, 12.8, 'liso', 0x4a4a48);
  caja(8.0, 11.6, 0, YG, ZL, 12.8, 'liso', BLANCO);
  caja(11.6, 12.65, 0, YG, 2.0, 12.8, 'liso', BLANCO2);
  caja(12.65, X1, 0, YG, ZL, 12.8, 'liso', BLANCO);
  // first storey
  caja(X0, X1, YG, YS, ZL, 12.8, 'liso', BLANCO);
  sofito(0.75, 8.0, ZL, 4.6, YG - 0.01, 0x77756f);
  sofito(11.6, 12.65, ZL, 2.0, YG - 0.01, SOFITO);
  // upper storeys, projecting over the first one
  caja(X0, X1, YS, YR, ZU, 12.8, 'liso', BLANCO);
  sofito(X0, X1, ZU, ZL, YS, SOFITO);
  // central bay
  const B0 = 4.05, B1 = 12.3;
  caja(B0, B1, YS, YP, ZB, ZU, 'liso', BLANCO);
  sofito(B0, B1, ZB, ZU, YS, SOFITO);
  // continuous top band / parapet
  caja(X0, X1, YP, YT, ZB, ZU + 0.1, 'liso', BLANCO);
  sofito(X0, B0, ZB, ZU, YP, SOFITO);
  sofito(B1, X1, ZB, ZU, YP, SOFITO);
  caja(X0, X1, YT, YT + 0.06, ZB, ZU + 0.1, 'concreto', 0xbab6aa);

  // ---------- FRONT WINDOWS ----------
  // widths as fractions; narrow leaves carry a transom
  const patA = [[0.18, 1], [0.64, 0], [0.18, 1]];
  const patB = [[0.37, 0], [0.13, 1], [0.37, 0], [0.13, 1]];
  const patC = [[0.13, 1], [0.37, 0], [0.13, 1], [0.37, 0]];
  const ventanal = (a0, a1, y0, y1, p, pat, vidrio) => {
    let a = a0;
    const w = a1 - a0;
    for (const [f, t] of pat) {
      const b = a + f * w;
      ventana('frente', a, b, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.055, saliente: 0.05 });
      if (t) {
        const yt = y0 + (y1 - y0) * 0.72;
        caja(a, b, yt, yt + 0.06, p - 0.05, p, 'metal', MARCO);
      }
      a = b;
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, p - 0.13, p, 'concreto', REPISA);
  };
  const filas = [[3.45, 4.82], [6.1, 7.6], [8.85, 10.3], [11.5, 12.85]];
  const cols = [
    [0.95, 3.4, patA, [MEDIO, CLARO, CLARO, MEDIO]],
    [4.25, 7.7, patB, [CLARO, OSCURO, OSCURO, CLARO]],
    [8.65, 12.05, patC, [OSCURO, CLARO, MEDIO, OSCURO]],
    [12.75, 15.2, patA, [MEDIO, MEDIO, CLARO, CLARO]]
  ];
  for (let c = 0; c < 4; c++) {
    const [a0, a1, pat, tonos] = cols[c];
    for (let f = 0; f < 4; f++) {
      const p = f === 0 ? ZL : (c === 1 || c === 2 ? ZB : ZU);
      ventanal(a0, a1, filas[f][0], filas[f][1], p, pat, tonos[f]);
    }
  }

  // ---------- GROUND FLOOR ----------
  // garage and residential entrance
  techo(0.75, 8.0, ZL, 4.6, 0.02, 'concreto', 0x5c5b58);
  ventana('frente', 1.0, 3.4, 0.7, 1.85, 4.6, { vidrio: OSCURO, marco: 0x8f908c, nx: 4 });
  pano('frente', 3.8, 6.3, 0.02, 1.9, 4.58, 'metal', NEGRO);
  caja(4.3, 4.6, 0, YG, 1.5, 1.8, 'liso', BLANCO2);
  caja(6.5, 6.7, 0, YG, ZL, 4.6, 'liso', BLANCO2);
  caja(6.7, 8.0, 0, YG, 2.1, 4.6, 'liso', 0x5b5a56);
  ventana('frente', 6.75, 7.95, 0.05, 1.98, 2.1, { vidrio: OSCURO, marco: 0xa9a69c, nx: 3 });
  caja(0.75, 6.5, 0, 0.3, ZL, ZL + 0.18, 'liso', BLANCO2);
  aviso('frente', 5.35, 6.25, 2.2, 2.42, ZL - 0.02, '97-41', { fondo: BLANCO, tinta: 0x4a4640 });

  // GELIPOO shop
  ventana('frente', 8.7, 9.55, 0.1, 1.95, ZL, { vidrio: 0xa9c0b4, marco: MARCO });
  ventana('frente', 9.55, 10.45, 0.1, 1.95, ZL, { vidrio: 0x8fa69c, marco: MARCO });
  aviso('frente', 8.0, 10.75, 2.5, 3.12, ZL - 0.02, 'GELIPOO', { fondo: BLANCO, tinta: 0x2e2b28 });
  aviso('frente', 8.7, 10.0, 2.22, 2.44, ZL - 0.02, 'NAILS', { fondo: BLANCO, tinta: 0x5a554e });
  caja(8.6, 10.55, 0, 0.1, ZL - 0.25, ZL, 'concreto', GRIS);

  // 97-43 entrance, recessed, with grille
  ventana('frente', 11.68, 12.57, 0.12, 1.95, 2.0, { vidrio: OSCURO, marco: 0xd8d5ca, nx: 4, ny: 3 });
  caja(11.6, 12.65, 0, 0.12, ZL, 2.0, 'concreto', GRIS);
  aviso('frente', 11.7, 12.55, 2.2, 2.42, ZL - 0.02, '97-43', { fondo: BLANCO, tinta: 0x4a4640 });

  // right shop: glazing over a plinth, blue banner above
  caja(12.7, 15.75, 0, 0.42, ZL - 0.05, ZL, 'concreto', 0xa9a59a);
  rejilla(12.8, 15.65, 0.45, 1.92, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, ZL, { vidrio: i % 2 ? 0x59605c : OSCURO, marco: MARCO });
  }, { margenX: 0.02, margenY: 0 });
  // coloured garments on display
  const prendas = [0xb8443c, 0xd3a53a, 0x4d8a62, 0xc06a86, 0x3f78a6, 0xd8d2c4];
  for (let i = 0; i < 6; i++) {
    const a = 12.98 + i * 0.45;
    pano('frente', a, a + 0.22, 0.75, 1.45, ZL - 0.025, 'liso', prendas[i]);
  }
  caja(12.72, 15.65, 2.02, 3.25, ZL - 0.08, ZL, 'liso', 0x4a9ccb);
  const zb = ZL - 0.095;
  pano('frente', 12.78, 15.59, 2.07, 2.32, zb, 'liso', 0x2f79ad);
  pano('frente', 13.45, 14.95, 2.92, 3.1, zb, 'liso', 0xe6cf55);
  for (let i = 0; i < 4; i++) {
    const a = 13.05 + i * 0.65;
    pano('frente', a, a + 0.24, 2.5, 2.84, zb, 'liso', i % 2 ? 0xd9a07c : 0xe9e4da);
    pano('frente', a + 0.02, a + 0.1, 2.16, 2.5, zb - 0.01, 'liso', 0x25303a);
    pano('frente', a + 0.14, a + 0.22, 2.16, 2.5, zb - 0.01, 'liso', 0x25303a);
  }

  // drainpipe at the right party edge
  caja(15.66, 15.76, YS, YP, ZU - 0.1, ZU, 'metal', 0x9b9a94);

  // ---------- CONNECTOR AND REAR BLOCK (side light wells) ----------
  caja(3.5, 11.3, 0, YR, 12.8, 17.3, 'liso', BLANCO2);
  caja(X0, X1, 0, YR, 17.3, 29.85, 'liso', BLANCO2);
  const pisos = [[0.9, 2.1], [3.45, 4.8], [6.1, 7.55], [8.85, 10.3], [11.45, 12.8]];
  for (let f = 0; f < 5; f++) {
    const [y0, y1] = pisos[f];
    // back facade
    const atras = [[0.95, 3.4], [4.25, 7.6], [8.4, 11.75], [12.6, 15.0]];
    for (let c = 0; c < 4; c++) {
      ventana('fondo', atras[c][0], atras[c][1], y0, y1, 29.85,
        { vidrio: (f + c) % 3 ? OSCURO : CLARO, marco: MARCO, nx: c === 1 || c === 2 ? 4 : 3 });
      caja(atras[c][0] - 0.05, atras[c][1] + 0.05, y0 - 0.1, y0, 29.85, 29.93, 'concreto', REPISA);
    }
    // light wells
    ventana('izq', 13.6, 16.4, y0, y1, 3.5, { vidrio: MEDIO, marco: MARCO, nx: 3 });
    ventana('der', 14.1, 16.7, y0, y1, 11.3, { vidrio: MEDIO, marco: MARCO, nx: 3 });
    ventana('fondo', 0.8, 2.8, y0, y1, 12.8, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    ventana('fondo', 12.4, 15.0, y0, y1, 12.8, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    ventana('frente', 0.8, 2.8, y0, y1, 17.3, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    ventana('frente', 12.4, 15.0, y0, y1, 17.3, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  }

  // ---------- ROOF ----------
  techo(X0 + 0.2, X1 - 0.2, 0.7, 12.6, YR + 0.02, 'concreto', 0x9a8f82);
  techo(3.5, 11.3, 12.6, 17.5, YR + 0.02, 'concreto', 0x96928a);
  techo(X0 + 0.2, X1 - 0.2, 17.5, 29.65, YR + 0.02, 'concreto', 0x96928a);
  // side and rear parapets
  caja(X0, X0 + 0.2, YR, YT, 0.7, 12.8, 'liso', BLANCO);
  caja(X1 - 0.2, X1, YR, YT, 0.7, 12.8, 'liso', BLANCO);
  caja(X0, 3.5, YR, YR + 0.8, 12.6, 12.8, 'liso', BLANCO2);
  caja(11.3, X1, YR, YR + 0.8, 12.6, 12.8, 'liso', BLANCO2);
  caja(X0, X0 + 0.2, YR, YR + 0.8, 17.3, 29.85, 'liso', BLANCO2);
  caja(X1 - 0.2, X1, YR, YR + 0.8, 17.3, 29.85, 'liso', BLANCO2);
  caja(X0, X1, YR, YR + 0.8, 29.65, 29.85, 'liso', BLANCO2);
  caja(X0, 3.5, YR, YR + 0.8, 17.3, 17.5, 'liso', BLANCO2);
  caja(11.3, X1, YR, YR + 0.8, 17.3, 17.5, 'liso', BLANCO2);

  // set-back rooftop rooms
  caja(1.6, 10.7, YR, 15.2, 4.2, 11.5, 'liso', BLANCO2);
  caja(1.5, 10.8, 15.2, 15.32, 4.1, 11.6, 'concreto', 0xa9a59b);
  ventana('frente', 2.0, 5.0, 13.5, 15.0, 4.2, { vidrio: OSCURO, marco: MARCO, nx: 4 });
  ventana('frente', 5.5, 9.5, 13.5, 15.0, 4.2, { vidrio: OSCURO, marco: MARCO, nx: 5 });
  ventana('fondo', 3.0, 9.0, 13.6, 14.9, 11.5, { vidrio: OSCURO, marco: MARCO, nx: 5 });
  // stair / lift core
  caja(5.2, 9.6, YR, 15.6, 12.8, 16.8, 'liso', BLANCO2);
  caja(5.1, 9.7, 15.6, 15.72, 12.7, 16.9, 'concreto', 0xa9a59b);

  // glazed pergola on the front terrace
  const PM = 0x55544f;
  for (const x of [5.3, 7.5, 9.7]) caja(x, x + 0.1, YR, 14.95, 1.7, 1.8, 'metal', PM);
  caja(5.2, 9.9, 14.9, 15.02, 1.65, 1.8, 'metal', PM);
  inclinado(5.2, 9.9, 15.04, 1.7, 15.2, 4.2, 'vidrio', 0x7d8a8c);
  for (let i = 0; i < 9; i++) {
    const x = 5.2 + i * 0.575;
    caja(x, x + 0.08, 14.98, 15.12, 1.65, 4.2, 'metal', PM);
  }

  // chimney
  caja(9.95, 10.65, YR, 16.25, 3.4, 4.2, 'liso', 0xcac6ba);
  caja(9.87, 10.73, 16.25, 16.38, 3.32, 4.28, 'concreto', 0x8e8b83);

  // terrace railings
  baranda('frente', 10.8, 15.55, YT + 0.06, 0.45, { alto: 0.4, color: 0x8a8983, cada: 0.6 });
  baranda('frente', 1.0, 5.1, YT + 0.06, 0.45, { alto: 0.3, color: 0x8a8983, cada: 0.6 });
}
