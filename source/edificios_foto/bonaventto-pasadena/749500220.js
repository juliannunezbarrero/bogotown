export const medidas = { ancho: 9.0, fondo: 24.0, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5a684, BEIGE2 = 0xa39473, OSC = 0x7d7360, BLANCO = 0xdcdcda, SUCIO = 0xb4b3ae;
  const AMAR = 0xdcc88e, AMAR2 = 0xc9b378, PUERTA = 0xe4e5e6, NEGRO = 0x1d1f22;
  const VID = 0x2f3a42, MARCO = 0xd0d2d2, TECHO = 0x8b8983, GRIS = 0x77797a;
  const D = 8.94;

  // ---------- main volumes ----------
  caja(0, D, 0, 2.75, 0.9, 5.9, 'concreto', BEIGE);
  caja(0, D, 2.75, 6.2, 0.4, 5.9, 'concreto', BEIGE);
  caja(0, 6.5, 0, 6.0, 5.9, 9.0, 'concreto', BLANCO);
  caja(0, D, 0, 5.6, 9.0, 16.0, 'concreto', BLANCO);
  caja(0, D, 0, 5.0, 16.0, 20.2, 'concreto', BLANCO);
  caja(3.45, D, 0, 5.0, 20.2, 23.9, 'concreto', BLANCO);

  // ---------- projecting upper floor ----------
  caja(0, D, 2.75, 3.95, 0, 0.95, 'concreto', BEIGE);
  caja(0, 9.0, 5.6, 6.25, -0.12, 0.95, 'concreto', BEIGE2);
  caja(0, 9.0, 6.25, 6.33, -0.17, 1.0, 'concreto', OSC);
  caja(0, D, 3.95, 4.02, -0.05, 0.42, 'concreto', BEIGE2);
  pano('frente', 0, D, 2.75, 2.85, -0.01, 'liso', OSC);
  // piers between the upper windows
  caja(0, 0.3, 3.95, 5.6, 0.05, 0.42, 'concreto', BEIGE);
  caja(3.45, 3.85, 3.95, 5.6, 0.05, 0.42, 'concreto', BEIGE);
  caja(8.5, D, 3.95, 5.6, 0.05, 0.42, 'concreto', BEIGE);

  // upper windows: narrow - wide - narrow rhythm
  const altas = [
    [0.3, 0.75], [0.75, 2.95], [2.95, 3.45],
    [3.85, 4.35], [4.35, 5.75], [5.75, 6.15],
    [6.15, 6.55], [6.55, 8.05], [8.05, 8.5]
  ];
  for (const [a, b] of altas)
    ventana('frente', a, b, 4.02, 5.6, 0.39, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.08});
  // pale notice behind the glass
  pano('frente', 6.8, 7.6, 4.95, 5.45, 0.36, 'liso', 0xb9bcbb);

  // ---------- ground floor ----------
  caja(0, 3.4, 0, 0.45, 0.8, 0.95, 'concreto', BEIGE2);
  ventana('frente', 0.25, 1.75, 0.45, 2.45, 0.89, {vidrio: VID, marco: 0xb9b8b2, nx: 2, ny: 1});
  ventana('frente', 1.75, 3.2, 0.45, 2.45, 0.89, {vidrio: VID, marco: 0xb9b8b2, nx: 2, ny: 1});
  pano('frente', 3.45, 3.72, 1.75, 1.92, 0.88, 'metal', 0x3a3630);
  pano('frente', 3.54, 3.64, 1.25, 1.5, 0.88, 'liso', 0x5b5446);

  // white garage gate, four leaves with vertical slots
  const g0 = 3.95, g1 = 8.4, n = 4, w = (g1 - g0) / n;
  pano('frente', g0 - 0.06, g1 + 0.06, 0, 2.7, 0.89, 'liso', NEGRO);
  for (let i = 0; i < n; i++) {
    const a = g0 + i * w + 0.015, b = g0 + (i + 1) * w - 0.015;
    caja(a, b, 0.07, 2.62, 0.82, 0.9, 'metal', PUERTA);
    const m = 0.13, s = (b - a - 2 * m) / 5;
    for (let k = 0; k < 5; k++) {
      const c = a + m + (k + 0.5) * s;
      pano('frente', c - 0.05, c + 0.05, 0.36, 2.34, 0.81, 'liso', NEGRO);
    }
  }
  // house number
  aviso('frente', 5.75, 6.1, 2.8, 2.96, -0.03, '8-20', {fondo: 0x24413a, tinta: 0xffffff});
  // lamp under the band
  caja(5.35, 5.5, 3.3, 3.42, -0.12, 0, 'metal', 0x4a4a48);
  // utility grille beside the gate
  caja(8.47, 8.83, 0.1, 0.7, 0.78, 0.92, 'metal', 0xb9bab6);
  rejilla(8.49, 8.81, 0.14, 0.66, 3, 4, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.77, 'liso', 0x4b4c4b);
  }, {margenX: 0.02, margenY: 0.02});
  // yellow corner pipe
  caja(8.86, 8.99, 0, 2.75, 0.76, 0.92, 'liso', 0xd9a02c);

  // ---------- right side, along the driveway ----------
  caja(8.9, 9.0, 0, 2.6, 0.92, 9.0, 'liso', AMAR);
  caja(8.9, 9.0, 0, 2.95, 9.0, 23.9, 'liso', AMAR);
  for (const z of [4.6, 9.0, 13.8, 18.8])
    pano('der', z, z + 0.22, 0, z < 9 ? 2.6 : 2.95, 9.0, 'liso', AMAR2);
  pano('der', 0.95, 23.9, 0, 0.16, 9.0, 'liso', 0x9b8d69);
  // white weathered party wall
  caja(8.88, 8.98, 2.6, 6.3, 0.95, 5.95, 'concreto', BLANCO);
  caja(8.88, 8.98, 2.6, 3.3, 5.95, 9.0, 'concreto', BLANCO);
  caja(8.84, 9.0, 6.3, 6.37, 1.0, 5.95, 'concreto', OSC);
  caja(8.84, 9.0, 5.6, 5.67, 9.0, 16.0, 'concreto', GRIS);
  caja(8.84, 9.0, 5.0, 5.07, 16.0, 23.9, 'concreto', GRIS);
  // damp stains and peeled paint
  const manchas = [
    [1.0, 1.12, 2.7, 6.2], [1.5, 1.85, 4.3, 4.42], [1.3, 1.5, 2.75, 3.15],
    [2.3, 2.42, 5.3, 6.28], [3.2, 3.55, 2.62, 2.85], [3.7, 3.8, 5.5, 6.28],
    [4.7, 4.95, 2.62, 3.0], [5.2, 5.3, 5.2, 6.28]
  ];
  for (const [a, b, c, d] of manchas) pano('der', a, b, c, d, 8.99, 'concreto', SUCIO);
  // conduits at the front corner
  caja(8.94, 9.0, 2.75, 5.6, 0.6, 0.66, 'metal', 0x4b4a47);
  caja(8.94, 9.0, 3.7, 4.0, 0.45, 0.75, 'metal', 0x6b6a66);

  // louvred screen closing the side patio
  for (const z of [5.95, 7.42, 8.92])
    caja(8.88, 8.95, 3.3, 5.6, z, z + 0.07, 'metal', 0x8b8c8b);
  for (let i = 0; i < 12; i++) {
    const y = 3.4 + i * 0.185;
    caja(8.9, 8.98, y, y + 0.08, 5.95, 9.0, 'metal', 0xc3c4c2);
  }
  // patio windows
  ventana('der', 6.4, 8.5, 0.9, 2.3, 6.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 6.4, 8.5, 3.7, 5.2, 6.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- roofs ----------
  techo(0.15, 8.8, 1.0, 5.9, 6.22, 'concreto', TECHO);
  techo(0.1, 6.4, 5.9, 9.0, 6.02, 'concreto', TECHO);
  techo(0.1, 8.8, 9.0, 16.0, 5.62, 'concreto', TECHO);
  techo(0.1, 8.8, 16.0, 20.2, 5.02, 'concreto', TECHO);
  techo(3.5, 8.8, 20.2, 23.9, 5.02, 'concreto', TECHO);
  // left party wall parapet
  caja(0, 0.14, 6.2, 6.4, 1.0, 5.9, 'concreto', SUCIO);
  caja(0, 0.14, 5.6, 5.85, 9.0, 16.0, 'concreto', SUCIO);

  // set-back white rooftop volume
  caja(1.5, 6.5, 5.6, 8.35, 4.6, 11.5, 'concreto', 0xcfd1d0);
  caja(1.4, 6.6, 8.35, 8.5, 4.5, 11.6, 'concreto', GRIS);
  ventana('frente', 2.2, 4.0, 6.9, 7.9, 4.6, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 6.3, 8.6, 6.9, 7.9, 6.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 2.4, 5.4, 6.5, 7.8, 11.5, {vidrio: VID, marco: MARCO, nx: 3});

  // electric service mast at the front right corner
  caja(8.62, 8.68, 6.2, 7.35, 1.2, 1.26, 'metal', 0x4d4e4e);
  for (let i = 0; i < 3; i++)
    caja(8.5, 8.8, 6.75 + i * 0.22, 6.81 + i * 0.22, 1.17, 1.29, 'metal', 0x3b3c3c);

  // ---------- back ----------
  for (const y of [0.9, 3.3]) {
    ventana('fondo', 4.1, 5.9, y, y + 1.3, 23.9, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 6.6, 8.4, y, y + 1.3, 23.9, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 0.6, 2.8, 3.3, 4.6, 20.2, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 0.6, 2.8, 0.1, 2.3, 20.2, {vidrio: VID, marco: MARCO, nx: 2});
}
