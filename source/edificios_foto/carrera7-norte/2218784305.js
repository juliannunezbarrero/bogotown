export const medidas = { ancho: 15.3, fondo: 25.7, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xecebe8, GRIS = 0x8d8b87, LADR = 0xa9553f, MARCO = 0x25272a;
  const MURO = 0xc9c5bc, HORM = 0x8f8475, LOSA = 0x77756f;
  const CORT = 0xd3d5d2, OSC = 0x434b50, CIELO = 0x8c9ca5, MEDIO = 0x6c777d;
  const X0 = 0.15, X1 = 15.1;
  const YS = 2.9, YB = 13.55, YR = 13.7, YP = 14.2, PISO = 2.6;
  const G = 1.0;   // ground floor wall plane (recessed)
  const E = 2.0;   // entrance recess plane

  // ---------- MASSING ----------
  // recessed ground floor of the front block
  caja(X0, 5.1, 0, YS, G, 9.8, 'liso', BLANCO);
  caja(7.6, X1, 0, YS, G, 9.8, 'liso', BLANCO);
  caja(5.1, 7.6, 0, YS, E, 9.8, 'liso', 0xd9d6cf);
  // upper floors
  caja(X0, X1, YS, YR, 0.5, 9.8, 'concreto', MURO);
  // connector and rear block
  caja(5.4, 10.1, 0, YR, 9.8, 15.1, 'liso', MURO);
  caja(X0, 5.4, 0, YR, 12.8, 25.5, 'concreto', MURO);
  caja(5.4, 15.15, 0, YR, 15.1, 25.5, 'concreto', MURO);

  // facade strips: grey / white / brick / white / grey
  const franjas = [
    [X0, 1.5, 0, 'concreto', GRIS],
    [1.5, 4.8, 0.1, 'liso', BLANCO],
    [4.8, 10.4, 0.3, 'ladrillo', LADR],
    [10.4, 13.7, 0.1, 'liso', BLANCO],
    [13.7, X1, 0, 'concreto', GRIS]
  ];
  for (const [a, b, z, m, c] of franjas) {
    caja(a, b, YS, YB, z, 0.5, m, c);
    // soffit of the overhang
    cuad([a, YS, z], [b, YS, z], [b, YS, G], [a, YS, G], 'liso', 0xd6d4cf);
    if (z > 0) cuad([a, YB, 0], [b, YB, 0], [b, YB, z], [a, YB, z], 'concreto', 0x7d7b77);
  }
  cuad([5.1, YS - 0.01, G], [7.6, YS - 0.01, G], [7.6, YS - 0.01, E], [5.1, YS - 0.01, E], 'liso', 0xd6d4cf);
  // continuous grey crown band
  caja(X0, X1, YB, YP, 0, 0.5, 'concreto', GRIS);
  caja(X0, X1, YP, YP + 0.05, 0, 0.52, 'metal', 0x65645f);

  // ---------- UPPER WINDOWS ----------
  const vent = (a, b, y0, y1, p, vidrio, cortes, estor) => {
    ventana('frente', a, b, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06 });
    if (estor > 0) pano('frente', a + 0.06, b - 0.06, y1 - 0.06 - estor * (y1 - y0), y1 - 0.06, p - 0.045, 'liso', 0xe4e4e0);
    for (const t of cortes) {
      const x = a + (b - a) * t;
      caja(x - 0.025, x + 0.025, y0 + 0.03, y1 - 0.03, p - 0.06, p, 'metal', MARCO);
    }
  };
  // glass colour and blind fraction per floor (bottom to top), six windows per floor
  const vid = [
    [MEDIO, OSC, OSC, OSC, CIELO, OSC],
    [CORT, MEDIO, OSC, CORT, CIELO, CORT],
    [CORT, CIELO, OSC, OSC, CIELO, CIELO],
    [CIELO, CIELO, CIELO, CORT, CIELO, CORT]
  ];
  const est = [
    [0.45, 0, 0, 0.1, 0, 0.5],
    [0, 0, 0, 0, 0, 0],
    [0.6, 0, 0, 0.35, 0, 0.7],
    [0.3, 0.5, 0.6, 0, 0, 0.8]
  ];
  for (let f = 0; f < 4; f++) {
    const s = 4.25 + f * PISO, t = s + 1.38;
    const v = vid[f], e = est[f];
    vent(1.53, 3.0, s, t, 0.1, v[0], [0.74], e[0]);
    vent(3.13, 4.65, s, t, 0.1, v[1], [0.26], e[1]);
    vent(4.96, 7.5, s - 0.1, t, 0.3, v[2], [0.12, 0.85], e[2]);
    vent(7.9, 10.36, s - 0.1, t, 0.3, v[3], [0.15, 0.87], e[3]);
    vent(10.52, 12.05, s, t, 0.1, v[4], [0.25], e[4]);
    vent(12.18, 13.67, s, t, 0.1, v[5], [0.77], e[5]);
    // small ventilation grilles under the windows
    for (const x of [4.15, 10.85]) {
      caja(x, x + 0.2, s - 0.55, s - 0.35, 0.07, 0.1, 'liso', 0xcfcdc8);
      pano('frente', x + 0.03, x + 0.17, s - 0.52, s - 0.38, 0.065, 'liso', 0xb5b3ae);
    }
  }
  // "SE VENDE" notice, third upper level from the top
  aviso('frente', 12.45, 13.2, 7.1, 7.6, 0.03, 'SE VENDE', { fondo: 0xf5f5f2, tinta: 0x33363a });
  // downpipe at the brick corner
  caja(4.82, 4.9, YS, YB, 0.21, 0.3, 'metal', 0xb9b8b3);
  // building name on the brick
  aviso('frente', 5.95, 7.7, 3.42, 3.68, 0.28, 'EDIFICIO CODR III', { fondo: LADR, tinta: 0xf4f0ea });
  aviso('frente', 5.95, 7.7, 3.12, 3.38, 0.28, 'CRA. 7 No 148-93', { fondo: LADR, tinta: 0xf4f0ea });
  caja(5.02, 5.24, 3.48, 3.72, 0.24, 0.3, 'liso', 0xe6e3dc);

  // ---------- GROUND FLOOR ----------
  // dark shadow gap at the base
  pano('frente', 7.75, X1, 0, 0.1, G - 0.015, 'liso', 0x35332f);
  pano('frente', X0, 4.95, 0, 0.1, G - 0.015, 'liso', 0x35332f);
  // left window with striped blinds
  ventana('frente', 0.95, 3.25, 1.05, 2.8, G, { vidrio: OSC, marco: MARCO });
  for (let i = 0; i < 7; i++) {
    const y = 1.15 + i * 0.23;
    pano('frente', 1.03, 3.17, y, y + 0.14, G - 0.045, 'liso', 0xdededa);
  }
  for (const x of [1.45, 2.75]) caja(x - 0.025, x + 0.025, 1.08, 2.77, G - 0.065, G, 'metal', MARCO);
  // narrow window near the entrance
  ventana('frente', 3.8, 4.8, 1.2, 2.8, G, { vidrio: MEDIO, marco: 0x77787a, ny: 2 });
  // panel joints on the white wall
  for (const x of [3.52, 11.3]) pano('frente', x, x + 0.025, 0.1, 2.88, G - 0.012, 'liso', 0xbdbbb6);

  // security-grille windows
  const reja = (a, b, vidrio) => {
    const y0 = 1.1, y1 = 2.83;
    ventana('frente', a, b, y0, y1, G, { vidrio, marco: MARCO, grosor: 0.08 });
    for (const t of [0.16, 0.85]) {
      const x = a + (b - a) * t;
      caja(x - 0.03, x + 0.03, y0 + 0.03, y1 - 0.03, G - 0.075, G, 'metal', MARCO);
    }
    const n = 13, w = (b - a - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.08 + i * w;
      if (i > 0) pano('frente', x - 0.01, x + 0.01, y0 + 0.08, y1 - 0.08, G - 0.05, 'liso', 0xe8e8e4);
      for (let k = 0; k < 4; k++) {
        const y = y0 + 0.25 + k * 0.4 + (i % 2) * 0.2;
        if (y < y1 - 0.1) pano('frente', x, x + w, y - 0.01, y + 0.01, G - 0.048, 'liso', 0xe8e8e4);
      }
    }
  };
  reja(8.0, 10.6, 0x4d5558);
  reja(12.3, 14.9, 0xb4b8b6);
  // small lamp under the overhang
  caja(11.25, 11.45, 2.74, 2.86, G - 0.16, G, 'metal', 0x3b3b3b);

  // entrance: landing, glazed doors, dark jamb
  const H = 0.85;
  caja(5.1, 7.6, 0, H, 0.1, E, 'concreto', 0x9a6a5a);
  ventana('frente', 5.2, 5.85, H, 2.8, E, { vidrio: 0x3a3f42, marco: 0x4a4a4a });
  ventana('frente', 5.95, 7.2, H, 2.8, E, { vidrio: 0x50575a, marco: 0x4a4a4a, nx: 2 });
  caja(6.52, 6.56, 1.6, 2.0, E - 0.12, E, 'metal', 0xb8b8b4);
  caja(7.25, 7.6, H, 2.88, G + 0.1, E, 'liso', 0x55524e);
  // intercom
  caja(4.9, 5.02, 2.0, 2.3, G - 0.05, G, 'metal', 0x5c5c5c);

  // front steps
  const N = 5, zIni = -1.4, h = (0.1 - zIni) / N;
  for (let i = 0; i < N; i++) {
    const y = H * (i + 1) / (N + 1);
    caja(5.18, 7.52, 0, y, zIni + i * h, 0.1, 'concreto', i % 2 ? 0xa56c5b : 0x9b6353);
  }
  // sloping concrete side walls of the stair
  for (const [a, b] of [[4.98, 5.18], [7.52, 7.72]]) {
    const za = -1.45, zb = -0.1, ya = 0.75, yb = 1.75;
    caja(a, b, 0, yb, zb, G, 'concreto', HORM);
    cuad([a, 0, za], [a, 0, zb], [a, yb, zb], [a, ya, za], 'concreto', HORM);
    cuad([b, 0, za], [b, 0, zb], [b, yb, zb], [b, ya, za], 'concreto', HORM);
    cuad([a, 0, za], [b, 0, za], [b, ya, za], [a, ya, za], 'concreto', HORM);
    inclinado(a, b, ya, za, yb, zb, 'concreto', 0xa1968a);
  }

  // ---------- COURTYARDS AND REAR ----------
  const op = { vidrio: MEDIO, marco: MARCO, nx: 2 };
  for (let f = 0; f < 5; f++) {
    const s = f === 0 ? 1.1 : 4.25 + (f - 1) * PISO, t = s + 1.3;
    // light wells
    ventana('fondo', 1.2, 2.6, s, t, 9.8, op);
    ventana('fondo', 3.3, 4.6, s, t, 9.8, op);
    ventana('fondo', 10.9, 12.3, s, t, 9.8, op);
    ventana('fondo', 13.0, 14.4, s, t, 9.8, op);
    ventana('frente', 1.4, 4.2, s, t, 12.8, op);
    ventana('frente', 11.0, 14.2, s, t, 15.1, op);
    ventana('izq', 10.6, 12.0, s, t, 5.4, op);
    ventana('der', 11.4, 13.6, s, t, 10.1, op);
    // rear facade, same rhythm as the front
    const r = [[0.9, 2.5], [2.8, 4.4], [5.0, 7.4], [7.9, 10.3], [10.9, 12.5], [12.8, 14.4]];
    for (let i = 0; i < r.length; i++) {
      ventana('fondo', r[i][0], r[i][1], s, t, 25.5, { vidrio: (i + f) % 3 === 0 ? CORT : MEDIO, marco: MARCO, nx: 2 });
    }
  }
  // slab lines on the rear facade
  for (let f = 0; f < 5; f++) {
    const y = YS + f * PISO;
    pano('fondo', X0, 15.15, y, y + 0.12, 25.515, 'concreto', 0xaaa69d);
  }

  // ---------- ROOF ----------
  techo(X0 + 0.15, X1 - 0.15, 0.5, 9.65, YR + 0.015, 'concreto', LOSA);
  techo(5.55, 9.95, 9.65, 15.25, YR + 0.015, 'concreto', LOSA);
  techo(X0 + 0.15, 5.55, 12.95, 25.35, YR + 0.015, 'concreto', LOSA);
  techo(5.55, 15.0, 15.25, 25.35, YR + 0.015, 'concreto', LOSA);
  const pret = (a, b, c, d) => caja(a, b, YR, YP, c, d, 'concreto', 0xa5a29b);
  pret(X0, X0 + 0.15, 0.5, 9.8);
  pret(X1 - 0.15, X1, 0.5, 9.8);
  pret(X0 + 0.15, 5.4, 9.65, 9.8);
  pret(10.1, X1 - 0.15, 9.65, 9.8);
  pret(5.4, 5.55, 9.65, 12.95);
  pret(9.95, 10.1, 9.65, 15.25);
  pret(X0, 5.4, 12.8, 12.95);
  pret(10.1, 15.15, 15.1, 15.25);
  pret(X0, X0 + 0.15, 12.95, 25.5);
  pret(15.0, 15.15, 15.25, 25.5);
  pret(X0 + 0.15, 15.0, 25.35, 25.5);
  // stair head and water tanks, hidden from the street
  caja(6.2, 9.3, YR, 15.5, 10.6, 14.4, 'liso', 0xc2beb5);
  caja(6.1, 9.4, 15.5, 15.6, 10.5, 14.5, 'concreto', 0x85827c);
  pano('fondo', 7.2, 8.1, YR + 0.02, 15.3, 14.415, 'metal', 0x5d6064);
  caja(6.4, 7.6, YR, 14.9, 17.2, 18.4, 'liso', 0x3f4a52);
  caja(8.0, 9.2, YR, 14.9, 17.2, 18.4, 'liso', 0x3f4a52);
}
