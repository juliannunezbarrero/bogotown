export const medidas = { ancho: 10, fondo: 18.4, alto: 9.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6cfc0, LATERAL = 0xb3a48c, MARMOL = 0xd9c2ae, JUNTA = 0xb39c89;
  const OCRE = 0xc79a4a, TERRA = 0xb0714c, MARCO = 0x5a4840, VID = 0x59636b;
  const BLANCO = 0xe4e1d8, NEGRO = 0x24211f, GRIS = 0x84857f;
  const X0 = 0.02, X1 = 9.98, F = 0.25, B = 10.95;

  // ---------- Volumes ----------
  // ground floor, set back under the upper storeys, with a deep entrance
  caja(X0, 5.45, 0, 2.55, 0.75, B, 'concreto', CREMA);
  caja(5.45, 7.0, 0, 2.55, 1.7, B, 'concreto', 0xc9b99f);
  caja(7.0, X1, 0, 2.55, 0.75, B, 'concreto', 0xcdbda2);
  // second floor, with the caged balcony recess on the right
  caja(X0, 6.4, 2.55, 5.3, F, B, 'concreto', CREMA);
  caja(6.4, X1, 2.55, 5.3, 0.95, B, 'concreto', CREMA);
  caja(9.78, X1, 2.55, 5.3, F, 0.95, 'liso', CREMA);
  caja(6.4, 9.78, 2.55, 2.75, F, 0.95, 'concreto', CREMA);
  caja(6.4, 9.78, 2.75, 3.3, F, 0.4, 'liso', BLANCO);
  // third floor
  caja(X0, X1, 5.3, 8.35, F, B, 'concreto', JUNTA);
  // lower rear wing
  caja(6.42, X1, 0, 5.5, B, 18.25, 'concreto', LATERAL);
  caja(6.42, X1, 5.5, 5.62, B, 18.25, 'concreto', 0x8d8778);

  // ---------- Weathered party walls ----------
  pano('der', F, B, 5.3, 8.35, 9.99, 'concreto', LATERAL);
  pano('izq', F, B, 2.55, 8.35, 0.01, 'concreto', LATERAL);
  pano('fondo', X0, X1, 5.62, 8.35, 10.96, 'concreto', LATERAL);

  // ---------- Marble cladding on the third floor ----------
  const tonos = [0xdcc6b3, 0xd6bfab, 0xdfccba, 0xd8bfa6, 0xd3bca9];
  rejilla(X0, X1, 5.3, 8.3, 10, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.008, a1 - 0.008, y0 + 0.008, y1 - 0.008, 0.235,
      'liso', tonos[(i * 3 + j * 2) % 5]);
    const w = a1 - a0, h = y1 - y0;
    for (let k = 0; k < 2; k++) {
      const s = a0 + w * (0.1 + 0.42 * k + 0.06 * ((i + j) % 3));
      const yb = y0 + h * (0.12 + 0.1 * ((i + k) % 3));
      const yt = y0 + h * (0.65 + 0.1 * ((j + k) % 3));
      cuad([s, yb, 0.228], [s + 0.05, yb, 0.228],
        [s + 0.32, yt, 0.228], [s + 0.28, yt, 0.228], 'liso', 0xc7a48c);
    }
  }, { margenX: 0, margenY: 0 });
  // lower edge of the cladding
  caja(X0, 6.2, 5.24, 5.3, 0.22, F, 'liso', 0xbda895);

  // ---------- Third floor windows ----------
  for (const w of [[0.5, 3.4], [6.8, 9.6]]) {
    const a = w[0], b = w[1];
    ventana('frente', a, b, 6.6, 8.08, 0.21,
      { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 1, ny: 3 });
    const l = (b - a) / 3.75;
    for (const m of [a + l, b - l])
      caja(m - 0.02, m + 0.02, 6.6, 8.08, 0.16, F, 'metal', MARCO);
    caja(a - 0.05, b + 0.05, 6.53, 6.6, 0.13, F, 'liso', 0xc4ad99);
  }

  // ---------- Second floor windows ----------
  ventana('frente', 0.5, 3.5, 3.2, 5.08, F,
    { vidrio: 0x8f9999, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 9, ny: 6 });
  caja(0.42, 3.58, 3.12, 3.2, 0.13, F, 'liso', 0x75594d);
  // shallow pilaster between the windows
  caja(3.66, 4.0, 2.75, 5.24, 0.19, F, 'liso', BLANCO);
  ventana('frente', 4.1, 5.95, 4.15, 5.1, F,
    { vidrio: 0x74807f, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 4, ny: 2 });
  caja(4.03, 6.03, 4.08, 4.15, 0.12, F, 'liso', 0x75594d);
  // wall lantern
  caja(5.66, 5.8, 3.3, 3.62, 0.1, 0.2, 'metal', 0x4a4742);
  caja(5.7, 5.76, 3.58, 3.66, 0.18, F, 'metal', NEGRO);

  // ---------- Ochre frame and balcony cage ----------
  caja(6.2, 6.42, 2.75, 5.42, 0.08, F, 'liso', OCRE);
  caja(6.42, X1, 5.24, 5.42, 0.08, F, 'liso', OCRE);
  caja(6.16, X1, 5.42, 5.5, 0.06, F, 'liso', TERRA);
  caja(X0, X1, 2.55, 2.76, 0.08, F, 'liso', OCRE);
  ventana('frente', 6.6, 9.6, 3.05, 5.1, 0.95,
    { vidrio: 0x4b5355, marco: 0x6b5a4e, nx: 4, ny: 2 });
  for (let i = 0; i <= 20; i++) {
    const x = 6.45 + i * 0.165;
    caja(x - 0.011, x + 0.011, 3.3, 5.24, 0.29, 0.315, 'metal', BLANCO);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 3.36 + j * 0.3;
    caja(6.42, 9.78, y - 0.012, y + 0.012, 0.28, 0.32, 'metal', BLANCO);
  }
  // small ornamental squares in the cage
  for (let i = 0; i < 10; i++) {
    const x = 6.45 + i * 0.33, y = 3.66 + (i % 3) * 0.45;
    caja(x, x + 0.165, y + 0.13, y + 0.155, 0.28, 0.315, 'metal', BLANCO);
    caja(x, x + 0.165, y + 0.29, y + 0.315, 0.28, 0.315, 'metal', BLANCO);
  }

  // ---------- Ground floor ----------
  // pale brick facing
  pano('frente', 3.0, 5.45, 0, 2.55, 0.74, 'ladrillo', 0xd2cabb);
  pano('frente', X0, 3.0, 0, 0.6, 0.74, 'ladrillo', 0xc9c0b0);

  // windows with white security grilles
  const reja = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, 0.73,
      { vidrio: 0x3b4243, marco: BLANCO, grosor: 0.06, saliente: 0.05 });
    for (let i = 0; i <= nx; i++) {
      const x = a + (b - a) * i / nx;
      caja(x - 0.011, x + 0.011, y0, y1, 0.65, 0.68, 'metal', BLANCO);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(a, b, y - 0.011, y + 0.011, 0.65, 0.74, 'metal', BLANCO);
    }
  };
  reja(0.5, 2.85, 0.75, 2.4, 14, 9);
  reja(3.35, 4.55, 0.4, 2.45, 7, 11);

  // brown plaque beside the entrance
  caja(4.75, 5.3, 1.15, 2.15, 0.69, 0.75, 'liso', 0x4c342c);

  // recessed entrance
  caja(5.45, 7.0, 0, 0.12, 0.75, 1.7, 'concreto', 0xa39c90);
  caja(5.55, 6.45, 0.12, 2.35, 1.63, 1.7, 'liso', 0x35231f);
  caja(5.65, 5.95, 0.3, 2.2, 1.6, 1.63, 'liso', 0x492f28);
  caja(6.05, 6.35, 0.3, 2.2, 1.6, 1.63, 'liso', 0x492f28);
  caja(6.0, 6.04, 1.05, 1.25, 1.57, 1.63, 'metal', 0xb09a62);

  // house number on the ochre band
  aviso('frente', 5.75, 6.2, 2.56, 2.75, 0.065, '79 54', { fondo: 0xe8e6dc, tinta: 0x2b2b2b });

  // garage door with dark transom
  caja(7.3, 9.75, 0, 2.05, 0.69, 0.75, 'metal', 0x4d302b);
  for (let i = 0; i <= 12; i++) {
    const x = 7.32 + i * 0.2;
    caja(x - 0.012, x + 0.012, 0.05, 2.02, 0.665, 0.69, 'metal', 0x38221f);
  }
  caja(7.3, 9.75, 1.0, 1.06, 0.66, 0.69, 'metal', 0x38221f);
  ventana('frente', 7.3, 9.75, 2.08, 2.48, 0.74,
    { vidrio: 0x30383b, marco: 0x3c2b27, grosor: 0.05, nx: 6, ny: 1 });

  // ---------- Low-pitched roof ----------
  inclinado(X0, X1, 8.42, 0.05, 8.98, 5.5, 'concreto', 0x8a8076);
  inclinado(X0, X1, 8.98, 5.5, 8.36, 10.98, 'concreto', 0x81776d);
  for (const x of [0.03, 9.97])
    cuad([x, 8.34, F], [x, 8.34, B], [x, 8.97, 5.5], [x, 8.655, 2.875], 'concreto', LATERAL);
  // sheet ribs
  for (let i = 1; i < 20; i++) {
    const x = i * 0.5;
    inclinado(x - 0.03, x + 0.03, 8.44, 0.06, 9.0, 5.5, 'concreto', 0x9b9288);
    inclinado(x - 0.03, x + 0.03, 9.0, 5.5, 8.38, 10.97, 'concreto', 0x928980);
  }
  caja(X0, X1, 8.94, 9.03, 5.38, 5.62, 'concreto', 0x79665a);
  // front gutter, fascia and downpipe
  caja(X0, X1, 8.3, 8.44, 0.04, F, 'metal', GRIS);
  caja(X0, X1, 8.24, 8.3, 0.14, F, 'liso', 0x625c54);
  caja(9.84, 9.93, 5.5, 8.3, 0.14, 0.235, 'metal', 0xc9c5bb);

  // ---------- Rear elevations (inferred) ----------
  for (const y of [0.9, 3.6, 6.5])
    for (const x of [0.8, 3.5])
      ventana('fondo', x, x + 1.8, y, y + 1.3, 10.97,
        { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  ventana('fondo', 7.2, 9.2, 6.6, 7.9, 10.97,
    { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  for (const y of [0.9, 3.5]) {
    ventana('fondo', 7.2, 9.2, y, y + 1.3, 18.25,
      { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3, ny: 2 });
  }
  // parapet of the rear wing
  caja(6.42, 6.56, 5.62, 5.95, B, 18.25, 'concreto', LATERAL);
  caja(9.84, X1, 5.62, 5.95, B, 18.25, 'concreto', LATERAL);
  caja(6.56, 9.84, 5.62, 5.95, 18.11, 18.25, 'concreto', LATERAL);
}
