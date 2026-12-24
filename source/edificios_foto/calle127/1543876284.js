export const medidas = { ancho: 13.2, fondo: 22.8, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbd94, BLANCO = 0xdedbd2, AZUL = 0x25348f, AMARILLO = 0xf0ae35;
  const NEGRO = 0x1d1c20, CAFE = 0x65452f, ROJIZO = 0x6e3026, TEJA = 0x9a6046;
  const VIDRIO = 0x3a444c;

  // ---------- main volumes ----------
  caja(0.4, 9.5, 0, 3.0, 6, 15.4, 'liso', BLANCO);            // ground floor
  caja(0.4, 12, 3.0, 5.24, 6, 15.4, 'liso', CREMA);           // upper floor
  caja(0.4, 9.5, 0, 3.5, 15.4, 17, 'liso', BLANCO);           // rear link
  caja(0.4, 13.0, 0, 3.5, 17, 22.6, 'liso', BLANCO);          // rear single storey
  caja(0.4, 13.05, 3.5, 3.62, 15.4, 22.65, 'concreto', 0x9b9a95);
  caja(0.4, 4.4, 0, 3.15, 4.55, 6, 'liso', 0xc2ad7c);         // low garage behind the gate
  caja(0.4, 4.5, 3.15, 3.27, 4.45, 6, 'concreto', 0x9a8a6c);

  // ---------- tiled gable roof, ridge parallel to the street ----------
  const X0 = 0.4, X1 = 12.6, ZF = 5.5, ZR = 10.7, ZB = 15.9, YE = 5.1, YR = 6.7;
  cuad([X0, YE, ZF], [X1, YE, ZF], [X1, YR, ZR], [X0, YR, ZR], 'liso', 0x7d4a36);
  cuad([X0, YE, ZB], [X1, YE, ZB], [X1, YR, ZR], [X0, YR, ZR], 'liso', 0x7d4a36);
  const tonos = [TEJA, 0xa66a4c, 0x8c553e, 0xb07a58, 0x94593f];
  const n = 46, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, m = a + paso * 0.4, b = a + paso * 0.8;
    const c = tonos[(i * 7 + (i % 3)) % 5];
    for (const z of [ZF, ZB]) {
      cuad([a, YE + 0.01, z], [m, YE + 0.08, z], [m, YR + 0.07, ZR], [a, YR + 0.01, ZR], 'liso', c);
      cuad([m, YE + 0.08, z], [b, YE + 0.01, z], [b, YR + 0.01, ZR], [m, YR + 0.07, ZR], 'liso', c);
    }
  }
  caja(X0, X1, 6.66, 6.79, ZR - 0.13, ZR + 0.13, 'liso', 0x8a5038);
  // eaves
  caja(X0, X1, 4.98, 5.09, ZF, 6, 'liso', 0xd8d3c4);
  caja(X0, X1, 4.98, 5.09, 15.4, ZB, 'liso', 0xd8d3c4);
  caja(X0, X1, 4.95, 5.08, ZF - 0.07, ZF, 'metal', 0x77716a);
  // gables
  cuad([12, 5.24, 6], [12, 6.68, ZR], [12, 5.24, 15.4], [12, 5.24, ZR], 'ladrillo', 0x9b5b45);
  cuad([0.42, 5.24, 6], [0.42, 6.68, ZR], [0.42, 5.24, 15.4], [0.42, 5.24, ZR], 'liso', BLANCO);
  // white verge boards and soffit on the right
  for (const z of [ZF, ZB]) {
    cuad([X1, YE - 0.18, z], [X1, YE + 0.03, z], [X1, YR + 0.03, ZR], [X1, YR - 0.18, ZR], 'liso', 0xe9e7e0);
    cuad([12, YE - 0.05, z], [X1, YE - 0.05, z], [X1, YR - 0.05, ZR], [12, YR - 0.05, ZR], 'liso', 0xd9d6cc);
  }

  // ---------- upper floor, main facade ----------
  pano('frente', 5.35, 12, 3.0, 4.98, 5.985, 'liso', 0x8597b5);
  const vent = [[0.85, 2.3], [2.8, 4.95], [5.6, 7.9], [9.0, 11.3]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, 3.55, 4.8, 5.98, {vidrio: VIDRIO, marco: 0xe0dccf, nx: b - a > 2 ? 3 : 2, ny: 1});
    caja(a - 0.08, b + 0.08, 3.44, 3.54, 5.86, 6, 'concreto', 0xb7ab8d);
    const k = Math.round((b - a) / 0.16);
    for (let i = 0; i <= k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.012, x + 0.012, 3.52, 4.85, 5.87, 5.895, 'metal', 0xc9c5b8);
    }
    for (const y of [3.6, 4.2, 4.78]) caja(a, b, y, y + 0.025, 5.87, 5.99, 'metal', 0xc9c5b8);
  }

  // ---------- left gates ----------
  caja(0.4, 0.62, 0, 2.75, 4.3, 4.56, 'liso', 0xd5cfbd);
  caja(4.3, 4.55, 0, 2.75, 4.3, 4.56, 'liso', 0xcfc29c);
  caja(0.62, 4.3, 2.5, 2.68, 4.34, 4.56, 'metal', CAFE);
  pano('frente', 0.62, 4.3, 0.05, 2.5, 4.5, 'metal', 0x4c3425);
  for (const [a, b] of [[0.64, 2.44], [2.48, 4.28]]) {
    for (const y of [0.08, 1.2, 2.4]) caja(a, b, y, y + 0.1, 4.36, 4.52, 'metal', CAFE);
    for (let i = 0; i <= 12; i++) {
      const x = a + (b - a - 0.07) * i / 12;
      caja(x, x + 0.07, 0.08, 2.5, 4.38, 4.52, 'metal', 0x7a563a);
    }
  }
  // reddish grille and covered access
  caja(4.55, 7.0, 2.62, 2.85, 4.32, 4.44, 'metal', ROJIZO);
  caja(4.4, 7.0, 2.85, 2.95, 4.32, 6, 'metal', 0x7a4a3c);
  for (let i = 0; i <= 7; i++) {
    const x = 4.57 + i * 0.12;
    caja(x, x + 0.035, 0, 2.65, 4.35, 4.39, 'metal', ROJIZO);
  }
  for (let i = 0; i <= 6; i++) {
    const x = 6.2 + i * 0.12;
    caja(x, x + 0.035, 0, 2.65, 4.35, 4.39, 'metal', ROJIZO);
  }
  for (const y of [0.1, 1.2, 2.1]) {
    caja(4.55, 5.45, y, y + 0.06, 4.34, 4.4, 'metal', ROJIZO);
    caja(6.18, 6.97, y, y + 0.06, 4.34, 4.4, 'metal', ROJIZO);
  }
  for (let i = 0; i < 18; i++) {
    const x = 4.57 + i * 0.135;
    caja(x, x + 0.03, 2.94, 3.2, 4.34, 4.37, 'metal', ROJIZO);
  }
  caja(4.55, 6.97, 3.18, 3.22, 4.33, 4.38, 'metal', ROJIZO);
  caja(4.4, 7.0, 0, 0.04, 4.35, 6, 'liso', 0x8d4a3a);
  ventana('frente', 4.8, 6.8, 0.9, 2.4, 6, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 3});

  // ---------- CARMAX porch ----------
  caja(7.0, 13.0, 0, 0.04, 1.0, 6, 'liso', 0x8d4a3a);
  caja(9.5, 13.0, 0, 0.04, 6, 17, 'concreto', 0x8a8580);
  caja(7.0, 13.0, 3.5, 3.65, 0.6, 6, 'concreto', 0x8c8b88);
  caja(12, 13.0, 3.5, 3.65, 6, 15.4, 'concreto', 0x8c8b88);
  caja(9.5, 13.0, 3.3, 3.5, 15.4, 17, 'concreto', 0x8c8b88);
  // blue fascias
  caja(7.0, 13.15, 2.7, 3.95, 0.5, 0.7, 'liso', AZUL);
  caja(12.95, 13.15, 2.7, 3.95, 0.7, 18.2, 'liso', AZUL);
  caja(7.0, 7.15, 2.7, 3.95, 0.7, 4.35, 'liso', AZUL);
  aviso('frente', 7.1, 13.08, 2.76, 3.9, 0.48, 'CARMAX', {fondo: AZUL, tinta: AMARILLO});
  aviso('der', 0.65, 5.6, 2.76, 3.9, 13.17, 'CARMAX', {fondo: AZUL, tinta: AMARILLO});
  aviso('der', 6.6, 15.6, 2.8, 3.86, 13.17, 'Compra su Vehiculo', {fondo: AZUL, tinta: AMARILLO});
  // floodlights on top of the fascia
  for (const x of [8.0, 10.1, 12.0]) {
    caja(x - 0.02, x + 0.02, 3.94, 4.06, 0.56, 0.6, 'metal', NEGRO);
    caja(x - 0.15, x + 0.15, 4.04, 4.16, 0.42, 0.64, 'metal', NEGRO);
  }
  // posts
  for (const z of [1.0, 6.0, 11.4]) caja(12.8, 12.98, 0, 3.5, z, z + 0.18, 'metal', z > 5 ? 0xd8d6cf : NEGRO);
  caja(7.03, 7.15, 0, 2.75, 0.55, 0.69, 'metal', NEGRO);
  // front black grilles, open in the middle
  for (const [a, b] of [[7.15, 8.7], [11.2, 12.95]]) {
    const k = Math.round((b - a) / 0.12);
    for (let i = 0; i <= k; i++) {
      const x = a + (b - a - 0.03) * i / k;
      caja(x, x + 0.03, 0, 2.75, 0.6, 0.63, 'metal', NEGRO);
    }
    for (const y of [0.12, 1.25, 2.45]) caja(a, b, y, y + 0.06, 0.59, 0.65, 'metal', NEGRO);
  }
  // folded leaves turned inwards
  for (const x of [8.67, 11.2]) {
    for (let i = 0; i <= 9; i++) caja(x, x + 0.03, 0, 2.5, 0.65 + i * 0.12, 0.68 + i * 0.12, 'metal', NEGRO);
    for (const y of [0.12, 1.25, 2.45]) caja(x, x + 0.035, y, y + 0.06, 0.6, 1.77, 'metal', NEGRO);
  }
  // side grilles
  for (const [a, b] of [[0.65, 6.0], [11.58, 13.6]]) {
    const k = Math.round((b - a) / 0.14);
    for (let i = 0; i <= k; i++) {
      const z = a + (b - a - 0.03) * i / k;
      caja(13.0, 13.03, 0, 2.75, z, z + 0.03, 'metal', NEGRO);
    }
    for (const y of [0.12, 1.25, 2.45]) caja(12.99, 13.05, y, y + 0.06, a, b, 'metal', NEGRO);
  }
  // showroom wall behind the porch
  ventana('frente', 7.3, 9.3, 0.15, 2.5, 6, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 3, ny: 1});
  for (let i = 0; i < 3; i++) {
    const z = 6.6 + i * 2.9;
    ventana('der', z, z + 2.1, i === 1 ? 0.05 : 0.9, 2.4, 9.5, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 2});
  }

  // ---------- right side, upper floor ----------
  pano('der', 6, 10.7, 3.65, 5.24, 12.012, 'ladrillo', 0x9b5b45);
  pano('der', 10.7, 15.4, 3.65, 5.24, 12.012, 'liso', 0xd8d6cf);
  ventana('der', 11.6, 13.6, 3.95, 4.95, 12.015, {vidrio: VIDRIO, marco: 0x5a4a40, nx: 3});

  // ---------- right side, rear volume ----------
  pano('der', 18.6, 20.6, 0, 2.5, 13.015, 'metal', 0x77797a);
  for (let i = 1; i < 9; i++) caja(13.0, 13.04, i * 0.28, i * 0.28 + 0.03, 18.6, 20.6, 'metal', 0x5f6163);
  ventana('der', 21.0, 22.2, 1.0, 2.3, 13.0, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 2});
  caja(12.95, 13.12, 3.1, 3.65, 18.2, 22.6, 'liso', 0xe6e4dd);

  // ---------- back ----------
  rejilla(1.0, 12.4, 1.0, 2.4, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 22.6, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 2});
  }, {margenX: 0.6, margenY: 0.05});
  for (const [a, b] of [[1.2, 3.0], [4.8, 6.6], [8.6, 10.6]]) {
    ventana('fondo', a, b, 3.95, 4.85, 15.4, {vidrio: VIDRIO, marco: 0xe4e1d8, nx: 2});
  }
  // translucent skylights on the rear roof
  for (let i = 0; i < 3; i++) techo(2 + i * 3.6, 3.4 + i * 3.6, 18, 21, 3.64, 'metal', 0xb9bdbd);
}
