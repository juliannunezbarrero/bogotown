export const medidas = { ancho: 9.4, fondo: 8.7, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa98060, ROJO = 0x9c4a3a, NAR = 0xb5694a, CON = 0x9a9186;
  const OSC = 0x1c1a19, MARRON = 0x4d3f34, MARCO = 0x3a312b;
  const W = 9.4, ZB = 7.5, ZT = 0.22;
  const XI = 0.05, XD = 9.34;
  const TERR = 8.05, ALTO = 8.4;

  // ---- Main volume and lower rear volume ----
  caja(XI, XD, 0, TERR, ZT, ZB, 'ladrillo', NAR);
  caja(XI, XD, 0, 6.1, ZB, 8.65, 'ladrillo', NAR);
  techo(XI, XD, ZT, ZB, TERR + 0.01, 'concreto', 0x8d877e);

  // ---- Left party wall: red painted render ----
  caja(0, XI, 0, ALTO, 0.02, ZB, 'liso', ROJO);
  caja(0, XI, 0, 6.1, ZB, 8.65, 'liso', ROJO);
  // conduit on the red wall
  caja(0, 0.03, 0.02, 5.0, 0.7, 0.75, 'metal', 0x5a3a33);

  // ---- Rear sloping roof ----
  inclinado(0, W, 8.1, ZB, 6.2, 8.7, 'metal', 0x6d6863);
  cuad([0.03, 6.1, ZB], [0.03, 6.1, 8.68], [0.03, 6.2, 8.68], [0.03, 8.1, ZB], 'liso', 0x33302e);
  cuad([9.37, 6.1, ZB], [9.37, 6.1, 8.68], [9.37, 6.2, 8.68], [9.37, 8.1, ZB], 'liso', 0x33302e);
  caja(0, W, 6.05, 6.2, 8.6, 8.7, 'concreto', CON);

  // ---- Main facade: brick skin with real openings ----
  const fila = (y0, y1, h0, h1, huecos) => {
    if (h0 > y0) caja(XI, W, y0, h0, 0, ZT, 'ladrillo', LAD);
    if (y1 > h1) caja(XI, W, h1, y1, 0, ZT, 'ladrillo', LAD);
    let x = XI;
    for (const h of huecos) {
      caja(x, h[0], h0, h1, 0, ZT, 'ladrillo', LAD);
      x = h[1];
    }
    caja(x, W, h0, h1, 0, ZT, 'ladrillo', LAD);
  };

  const piso3 = [[0.48, 2.02, 2], [3.12, 3.96, 1], [5.3, 6.2, 1], [7.3, 8.9, 2]];
  const piso2 = [[0.52, 2.08, 2], [3.25, 4.1, 1], [5.45, 6.35, 1], [7.42, 9.0, 3]];
  const puertas = [[0.42, 1.05], [1.2, 2.55], [2.7, 4.05], [4.3, 6.2], [6.55, 9.1]];

  fila(0, 2.95, 0, 2.7, puertas);
  fila(2.95, 5.4, 4.02, 5.27, piso2);
  fila(5.4, ALTO, 6.45, 7.75, piso3);

  // Third floor: dark, almost bare openings
  for (const h of piso3) {
    ventana('frente', h[0], h[1], 6.45, 7.75, 0.21,
      {vidrio: 0x15181b, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: h[2], ny: 1});
    caja(h[0] - 0.05, h[1] + 0.05, 6.39, 6.45, -0.04, 0.2, 'concreto', 0x8f7a66);
  }
  // Second floor: glazed windows
  for (const h of piso2) {
    ventana('frente', h[0], h[1], 4.02, 5.27, 0.16,
      {vidrio: 0x3d4242, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: h[2], ny: 1});
    // close the gap between the glass and the core
    caja(h[0], h[1], 4.02, 5.27, 0.17, ZT, 'liso', OSC);
    caja(h[0] - 0.05, h[1] + 0.05, 3.96, 4.02, -0.04, 0.16, 'concreto', 0x8f7a66);
  }

  // Slim ledge between second and third floors, and ground floor lintel
  caja(XI, W, 5.36, 5.45, -0.1, 0.02, 'concreto', 0xa18b75);
  caja(XI, W, 2.7, 2.82, -0.03, 0.02, 'concreto', 0x7d6652);

  // ---- Ground floor doors and gates ----
  // Narrow entrance door with a glazed transom
  caja(0.42, 1.05, 0, 2.2, 0.13, ZT, 'metal', 0x3b2c25);
  ventana('frente', 0.42, 1.05, 2.2, 2.7, 0.18,
    {vidrio: 0x24282a, marco: 0x3b2c25, grosor: 0.05, saliente: 0.05});
  caja(0.93, 0.97, 1.0, 1.15, 0.09, 0.13, 'metal', 0xb0aba0);

  const porton = (x0, x1, n, color) => {
    caja(x0, x1, 0, 2.7, 0.13, ZT, 'metal', color);
    const d = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(x0 + i * d, x0 + 0.025), x1 - 0.025);
      caja(c - 0.025, c + 0.025, 0, 2.7, 0.09, 0.13, 'metal', 0x3f342b);
    }
    for (const y of [0.05, 1.3, 2.1, 2.62]) {
      caja(x0, x1, y, y + 0.05, 0.1, 0.13, 'metal', 0x3f342b);
    }
  };
  porton(1.2, 2.55, 4, 0x5b4b3e);
  porton(6.55, 9.1, 6, 0x6a5842);

  // Open, dark bays with folded door leaves
  for (const h of [[2.7, 4.05], [4.3, 6.2]]) {
    pano('frente', h[0], h[1], 0, 2.7, 0.205, 'liso', OSC);
    caja(h[0], h[0] + 0.3, 0, 2.6, 0.08, 0.21, 'metal', MARRON);
    caja(h[1] - 0.3, h[1], 0, 2.6, 0.08, 0.21, 'metal', MARRON);
    caja(h[0], h[1], 2.6, 2.7, 0.08, 0.21, 'metal', MARRON);
  }
  // small wall lamp beside the upper-right window
  caja(9.1, 9.25, 5.1, 5.2, -0.16, 0.01, 'metal', 0xd2cec4);

  // ---- Right party wall: orange brick with exposed concrete frame ----
  for (const z of [1.2, 4.2, 7.22]) {
    caja(XD - 0.02, W, 0, TERR, z, z + 0.28, 'concreto', CON);
  }
  for (const y of [2.7, 5.3, 7.83]) {
    caja(XD - 0.02, W - 0.01, y, y + 0.22, ZT, ZB, 'concreto', CON);
  }

  // ---- Parapets and coping ----
  caja(9.22, W, TERR, ALTO, ZT, ZB, 'ladrillo', NAR);
  caja(XI, 0.18, TERR, ALTO, ZT, ZB, 'ladrillo', NAR);
  caja(0.18, 9.22, TERR, ALTO, 7.35, ZB, 'ladrillo', NAR);
  caja(0, W, ALTO, 8.45, 0, 0.24, 'concreto', 0xa06a50);
  caja(0, 0.2, ALTO, 8.45, 0.24, ZB, 'concreto', 0x8d5140);
  caja(9.2, W, ALTO, 8.45, 0.24, ZB, 'concreto', 0xa65f45);
  caja(0.2, 9.2, ALTO, 8.45, 7.33, ZB, 'concreto', 0xa06a50);

  // ---- Column starter bars and roof poles ----
  const varillas = (x, z, h) => {
    for (const dx of [0, 0.12]) for (const dz of [0, 0.16]) {
      caja(x + dx, x + dx + 0.02, TERR, h, z + dz, z + dz + 0.02, 'metal', 0x6b5548);
    }
  };
  varillas(9.03, 1.2, 8.95);
  varillas(9.03, 4.2, 8.8);
  varillas(0.22, 4.2, 8.75);
  varillas(0.22, 7.1, 8.9);
  caja(9.0, 9.06, TERR, 9.2, 1.6, 1.66, 'metal', 0x8b8883);
  caja(0.22, 0.28, TERR, 9.2, 1.4, 1.46, 'metal', 0x77736e);

  // ---- Back: inferred modest windows ----
  for (const y of [1.1, 4.02]) {
    for (const x of [1.3, 4.1, 6.9]) {
      ventana('fondo', x, x + 1.2, y, y + 1.15, 8.65,
        {vidrio: 0x3d4242, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    }
  }
}
