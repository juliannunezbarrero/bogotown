export const medidas = { ancho: 16.9, fondo: 19.8, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc39a, CREMA2 = 0xc4b88f, MORADO = 0x5c4359, MORADO2 = 0x4c364a, ROJO = 0x7c403c;
  const REPISA = 0x7b6854, MARCO = 0xd9d9d3, VID = 0x8d9a9e, VID2 = 0x5d686c, GRIS = 0x8c8a84;
  const X = 16.2;                       // side street wall plane
  const S = [5.45, 8.05, 10.65];        // sills of the typical floors
  const vo = (nx, v) => ({ vidrio: v || VID, marco: MARCO, nx: nx || 1, ny: 1 });

  // ---------- main volumes ----------
  caja(0.5, X, 0, 13.0, 3, 19.7, 'concreto', CREMA);
  caja(11.5, X, 0, 13.0, 0.3, 3, 'concreto', CREMA);
  caja(4.0, 8.0, 0, 13.0, 0.65, 3, 'concreto', CREMA);

  // ---------- front towers with projecting bays ----------
  function torre(x0, x1, zg, frente, lado) {
    caja(x0, x1, 0, 4.3, zg, 3.1, 'concreto', frente);
    caja(x0, x1, 4.3, 15.2, 0, 3.4, 'concreto', lado);
    caja(x0, x0 + 0.25, 4.3, 15.2, -0.6, 0, 'concreto', lado);
    caja(x1 - 0.25, x1, 4.3, 15.2, -0.6, 0, 'concreto', lado);
    for (const s of [5.45, 8.05, 10.65, 13.25]) {
      caja(x0 + 0.03, x1 - 0.03, s - 1.15, s, -0.82, 0, 'concreto', frente);
      caja(x0 + 0.01, x1 - 0.01, s, s + 0.06, -0.87, 0, 'liso', REPISA);
      if (s < 13) ventana('frente', x0 + 0.35, x1 - 0.35, s + 0.08, s + 1.42, 0, vo(3));
    }
    // top bay, window nearly flush with the front
    caja(x0 + 0.25, x1 - 0.25, 13.3, 14.8, -0.45, 0, 'concreto', frente);
    ventana('frente', x0 + 0.3, x1 - 0.3, 13.38, 14.65, -0.45, vo(3));
    caja(x0, x1, 14.75, 15.2, -0.66, 0, 'concreto', frente);
    caja(x0 - 0.04, x1 + 0.04, 15.2, 15.3, -0.72, 3.4, 'liso', REPISA);
    // slanted brackets below the overhang
    for (const a of [x0, x1 - 0.3]) {
      const b = a + 0.3;
      for (const x of [a, b])
        cuad([x, 4.3, -0.8], [x, 4.3, zg], [x, 3.3, zg], [x, 4.15, -0.8], 'concreto', lado);
      cuad([a, 4.15, -0.8], [b, 4.15, -0.8], [b, 3.3, zg], [a, 3.3, zg], 'concreto', MORADO2);
      cuad([a, 4.3, -0.8], [b, 4.3, -0.8], [b, 4.15, -0.8], [a, 4.15, -0.8], 'concreto', frente);
    }
  }
  torre(0.15, 4.0, 0.36, MORADO, ROJO);
  torre(8.0, 11.5, 0.9, MORADO, MORADO);

  // ground levels of the towers
  ventana('frente', 0.75, 3.4, 2.75, 4.15, 0.36, vo(3));
  caja(0.6, 3.5, 2.62, 2.7, 0.28, 0.4, 'liso', REPISA);
  caja(0.6, 3.3, 0, 2.05, 0.3, 0.4, 'liso', 0xe3e2dc);          // white garage door
  for (let i = 1; i < 5; i++) caja(0.65, 3.25, i * 0.41, i * 0.41 + 0.03, 0.28, 0.31, 'liso', 0xb9b8b2);
  caja(1.93, 1.97, 0, 2.05, 0.28, 0.31, 'liso', 0xb0afa9);
  ventana('frente', 8.4, 11.1, 2.75, 4.15, 0.9, vo(3, VID2));
  caja(8.3, 11.2, 2.62, 2.7, 0.8, 0.95, 'liso', REPISA);
  ventana('frente', 8.4, 11.1, 0.3, 1.65, 0.9, vo(4));

  // ---------- cream bay between the towers ----------
  for (const s of S) {
    ventana('frente', 4.2, 5.85, s, s + 1.3, 0.65, vo(2));
    ventana('frente', 6.15, 7.8, s, s + 1.3, 0.65, vo(2));
    caja(4.02, 7.98, s - 0.1, s, 0.54, 0.7, 'liso', REPISA);
    for (const x of [5.55, 6.4])
      caja(x, x + 0.2, s - 0.72, s - 0.52, 0.62, 0.67, 'liso', 0x8e8468);
  }
  ventana('frente', 4.35, 5.85, 2.85, 4.05, 0.65, vo(2));
  ventana('frente', 6.15, 7.65, 2.85, 4.05, 0.65, vo(2));
  caja(4.02, 7.98, 2.74, 2.83, 0.55, 0.7, 'liso', REPISA);
  // grilled low window
  ventana('frente', 4.3, 5.75, 0.75, 1.75, 0.65, vo(2, VID2));
  baranda('frente', 4.3, 5.75, 0.75, 0.6, { alto: 1.0, color: 0xc9c2a6, cada: 0.14 });
  // entrance: white door with small glass panes, intercom
  caja(6.35, 7.4, 0, 2.15, 0.57, 0.7, 'liso', 0xe6e5df);
  rejilla(6.45, 7.3, 0.25, 2.05, 2, 5, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.56, 'vidrio', 0x3c464a);
  });
  caja(7.6, 7.8, 1.0, 1.5, 0.6, 0.67, 'metal', 0x4a4a4a);
  caja(6.15, 7.7, 2.25, 2.33, 0.4, 0.7, 'concreto', CREMA2);
  // terrace with railing and pergola
  caja(3.98, 8.02, 12.95, 13.06, 0.56, 0.95, 'liso', REPISA);
  baranda('frente', 4.02, 7.98, 13.06, 0.75, { alto: 0.75, color: 0xb9bab6, cada: 0.45 });
  caja(4.05, 4.15, 13.0, 14.86, 1.0, 1.1, 'metal', 0x6b5a4c);
  caja(7.85, 7.95, 13.0, 14.86, 1.0, 1.1, 'metal', 0x6b5a4c);
  caja(4.0, 8.0, 14.76, 14.88, 0.95, 1.1, 'metal', 0x5b4a3e);
  cuad([4, 14.88, 0.9], [8, 14.88, 0.9], [8, 15.2, 3.5], [4, 15.2, 3.5], 'liso', 0x6d6256);
  for (let i = 1; i < 6; i++) {
    const x = 4 + i * 0.667;
    cuad([x, 14.84, 0.95], [x, 14.7, 0.95], [x, 15.02, 3.5], [x, 15.16, 3.5], 'liso', 0x4c4038);
  }

  // ---------- corner section, front ----------
  S.forEach((s) => {
    ventana('frente', 11.65, 13.65, s, s + 1.32, 0.3, vo(2));
    ventana('frente', 13.95, X, s, s + 1.32, 0.3, vo(3));
    ventana('der', 0.3, 1.35, s, s + 1.32, X, vo(1));     // window turns the corner
    caja(11.52, X + 0.12, s - 0.11, s, 0.17, 0.35, 'liso', REPISA);
    caja(X - 0.05, X + 0.12, s - 0.11, s, 0.17, 1.5, 'liso', REPISA);
    caja(13.8, X + 0.1, s + 1.33, s + 1.41, 0.2, 0.35, 'liso', CREMA2);
    caja(X - 0.05, X + 0.1, s + 1.33, s + 1.41, 0.2, 1.45, 'liso', CREMA2);
  });
  ventana('frente', 11.75, 13.55, 2.85, 4.1, 0.3, vo(3, VID2));
  ventana('frente', 13.8, 15.75, 2.85, 4.1, 0.3, vo(3, VID2));
  caja(11.52, 15.9, 2.73, 2.83, 0.2, 0.35, 'liso', REPISA);
  caja(13.3, X, 4.38, 4.43, 0.25, 0.32, 'liso', 0xb5aa85);
  ventana('frente', 11.7, 12.35, 0.25, 1.6, 0.3, vo(1, VID2));
  ventana('frente', 14.1, 15.95, 0.2, 1.65, 0.3, vo(3));
  caja(14.0, 16.05, 1.68, 1.75, 0.2, 0.35, 'liso', REPISA);
  caja(15.45, 16.0, 2.05, 2.32, 0.26, 0.32, 'liso', 0x91866d);
  caja(X - 0.02, X + 0.04, 2.05, 2.32, 0.6, 1.1, 'liso', 0x91866d);
  caja(14.55, 14.85, 2.52, 2.68, 0.26, 0.32, 'liso', 0x4b5560);
  caja(13.25, 13.4, 4.42, 4.55, 0.02, 0.32, 'metal', 0xd0d0cc);   // camera

  // parapet cap and terrace railing
  caja(11.5, X + 0.08, 13.0, 13.12, 0.2, 0.55, 'liso', REPISA);
  caja(X - 0.3, X + 0.08, 13.0, 13.12, 0.2, 7.2, 'liso', REPISA);
  baranda('frente', 11.55, X - 0.1, 13.12, 0.4, { alto: 0.6, color: 0xb4b6b4, cada: 0.9 });
  baranda('der', 0.4, 7.15, 13.12, X - 0.1, { alto: 0.6, color: 0xb4b6b4, cada: 0.9 });

  // ---------- side street facade: blank part ----------
  for (const s of [2.85, 5.45, 8.05, 10.65]) {
    ventana('der', 5.4, 6.25, s + 0.1, s + 1.25, X, { vidrio: VID2, marco: 0x6b6558, nx: 1, ny: 1 });
    caja(X - 0.05, X + 0.09, s, s + 0.08, 5.3, 6.35, 'liso', REPISA);
  }

  // ---------- side street purple tower ----------
  const t0 = 7.2, t1 = 11.4;
  caja(X - 0.1, X + 0.2, 0, 4.3, t0, t1, 'concreto', MORADO);
  caja(X - 0.1, X + 0.5, 4.3, 15.2, t0, t0 + 0.28, 'concreto', MORADO);
  caja(X - 0.1, X + 0.5, 4.3, 15.2, t1 - 0.28, t1, 'concreto', MORADO);
  caja(X - 0.1, X + 0.06, 4.3, 15.2, t0 + 0.28, t1 - 0.28, 'concreto', MORADO2);
  for (const s of [5.45, 8.05, 10.65, 13.25]) {
    caja(X, X + 0.65, s - 1.15, s, t0 + 0.03, t1 - 0.03, 'concreto', MORADO);
    caja(X, X + 0.69, s, s + 0.06, t0 + 0.01, t1 - 0.01, 'liso', REPISA);
    if (s < 13) ventana('der', t0 + 0.4, t1 - 0.4, s + 0.08, s + 1.42, X + 0.06, vo(3));
  }
  caja(X, X + 0.4, 13.3, 14.8, t0 + 0.28, t1 - 0.28, 'concreto', MORADO);
  ventana('der', t0 + 0.32, t1 - 0.32, 13.38, 14.65, X + 0.4, vo(4));
  caja(X, X + 0.55, 14.75, 15.2, t0, t1, 'concreto', MORADO);
  caja(X - 2.2, X + 0.6, 15.2, 15.3, t0 - 0.04, t1 + 0.04, 'liso', REPISA);
  ventana('der', t0 + 0.5, t1 - 0.5, 2.75, 4.1, X + 0.2, vo(3, VID2));
  ventana('der', t0 + 0.4, t1 - 0.4, 0.75, 1.75, X + 0.2, vo(3, VID2));
  baranda('der', t0 + 0.4, t1 - 0.4, 0.75, X + 0.28, { alto: 1.0, color: 0x8d7a80, cada: 0.15 });

  // ---------- side street rear cream part ----------
  for (const s of [2.85, 5.45, 8.05, 10.65]) {
    ventana('der', 11.75, 12.85, s, s + 1.3, X, vo(1));
    ventana('der', 13.2, 16.1, s, s + 1.3, X, vo(3));
    ventana('der', 16.5, 19.3, s, s + 1.3, X, vo(3));
    caja(X - 0.05, X + 0.11, s - 0.1, s, 11.42, 19.65, 'liso', REPISA);
  }
  ventana('der', 11.8, 15.4, 0.75, 1.75, X, vo(4, VID2));
  ventana('der', 15.8, 19.3, 0.75, 1.75, X, vo(4, VID2));
  baranda('der', 11.8, 15.4, 0.75, X + 0.08, { alto: 1.0, color: 0xb7ae90, cada: 0.15 });
  baranda('der', 15.8, 19.3, 0.75, X + 0.08, { alto: 1.0, color: 0xb7ae90, cada: 0.15 });

  // ---------- penthouse level ----------
  caja(0.5, 11.4, 12.9, 15.1, 3.4, 19.7, 'concreto', CREMA);
  caja(11.4, X, 12.9, 15.1, 7.2, 19.7, 'concreto', CREMA);
  // blank set-back block at the corner
  caja(11.3, 14.7, 12.9, 15.8, 2.9, 9.0, 'concreto', CREMA);
  caja(11.25, 14.76, 15.8, 15.9, 2.84, 9.05, 'liso', 0xa99d80);
  // glazed gallery on the side street
  ventana('der', 11.5, 19.6, 13.2, 14.95, X, { vidrio: 0xa9b8bd, marco: 0xe2e3df, nx: 8, ny: 1 });
  caja(X - 0.05, X + 0.12, 12.98, 13.12, 11.42, 19.7, 'liso', REPISA);
  caja(13.0, X + 0.2, 15.1, 15.22, 11.42, 19.75, 'liso', 0xb9b8b0);
  // small lean-to glass enclosures on the terrace
  cuad([11.5, 13.0, 1.6], [12.7, 13.0, 1.6], [12.7, 14.3, 1.6], [11.5, 14.3, 1.6], 'vidrio', 0x7d8b8f);
  cuad([12.7, 13.0, 1.6], [12.7, 13.0, 2.95], [12.7, 14.9, 2.95], [12.7, 14.3, 1.6], 'vidrio', 0x7d8b8f);
  cuad([11.5, 14.3, 1.55], [12.75, 14.3, 1.55], [12.75, 14.92, 2.95], [11.5, 14.92, 2.95], 'metal', 0xc9cac5);
  caja(12.65, 12.75, 13.0, 14.32, 1.55, 1.65, 'metal', MARCO);
  cuad([14.7, 14.9, 5.2], [15.8, 14.4, 5.2], [15.8, 14.4, 7.25], [14.7, 14.9, 7.25], 'vidrio', 0x93a2a6);
  cuad([15.8, 13.0, 5.2], [15.8, 13.0, 7.25], [15.8, 14.4, 7.25], [15.8, 14.4, 5.2], 'vidrio', 0x7d8b8f);
  cuad([14.7, 13.0, 5.2], [15.8, 13.0, 5.2], [15.8, 14.4, 5.2], [14.7, 14.9, 5.2], 'vidrio', 0x7d8b8f);
  caja(15.75, 15.85, 13.0, 14.42, 5.15, 5.25, 'metal', MARCO);
  // terrace glazing behind the pergola
  ventana('frente', 4.2, 7.8, 13.1, 14.8, 3.4, vo(4, VID2));

  // ---------- roof ----------
  techo(0.5, 11.3, 3.4, 19.7, 15.12, 'concreto', GRIS);
  techo(11.3, X, 9.05, 19.7, 15.12, 'concreto', GRIS);
  caja(0.5, 0.7, 15.1, 15.35, 3.4, 19.7, 'concreto', CREMA2);
  caja(0.5, X, 15.1, 15.35, 19.5, 19.7, 'concreto', CREMA2);
  caja(5.5, 9.3, 15.1, 16.8, 8.5, 12.5, 'concreto', 0x9c8263);
  caja(5.4, 9.4, 16.8, 16.9, 8.4, 12.6, 'liso', 0x7f6b54);
  caja(6.9, 7.8, 15.1, 17.0 - 0.15, 12.5, 13.2, 'ladrillo', 0x94775a);

  // ---------- back facade ----------
  for (const s of [0.6, 2.85, 5.45, 8.05, 10.65, 13.35]) {
    for (const x of [1.3, 5.2, 9.1, 13.0]) {
      ventana('fondo', x, x + 2.2, s, s + 1.25, 19.7, vo(2));
    }
  }
}
