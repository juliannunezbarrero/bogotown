export const medidas = { ancho: 12.0, fondo: 12.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, ZB = 12.6;          // width, back wall plane
  const G = 0.6;                    // ground floor set back under the overhang
  const B0 = 4.9, B1 = 7.1;         // blue stair bay
  const YS = 2.5, YT = 7.6;         // soffit and top of wall
  const CREMA = 0xcdc3a0, AZUL = 0x2f5f94, AZUL2 = 0x28527f;
  const NEGRO = 0x1f2224, MARCO = 0x2a2724, TEJA = 0x4a4a48, TEJA2 = 0x5b5b58;
  const ZOCALO = 0xb5ad94, CORTINA = 0x8d959b, OSCURO = 0x4a545c, REJA = 0xc9c8c0;

  // ---------- massing ----------
  caja(0, B0, 0, YS, G, ZB, 'liso', AZUL);
  caja(B1, W, 0, YS, G, ZB, 'liso', AZUL);
  caja(B0, B1, 0, YS, 1.5, ZB, 'liso', AZUL2);
  caja(0, W, YS, YT, 0, ZB, 'concreto', CREMA);
  // blue stair bay, slightly proud of the cream wall
  caja(B0, B1, YS - 0.1, YT - 0.05, -0.12, 0.2, 'liso', AZUL);
  // dark drip line under the overhang
  caja(0, B0, YS - 0.06, YS + 0.02, -0.02, 0.12, 'liso', 0x5a5648);
  caja(B1, W, YS - 0.06, YS + 0.02, -0.02, 0.12, 'liso', 0x5a5648);
  // plinth
  caja(0, B0, 0, 0.32, G - 0.05, G + 0.05, 'concreto', ZOCALO);
  caja(B1, W, 0, 0.32, G - 0.05, G + 0.05, 'concreto', ZOCALO);

  // ---------- entrance ----------
  caja(B0, B0 + 0.35, 0, YS, G, 1.55, 'liso', AZUL);
  caja(B1 - 0.45, B1, 0, YS, G, 1.55, 'liso', AZUL);
  caja(B0 + 0.35, B1 - 0.45, 0, 0.45, 0.45, 1.55, 'concreto', 0x9a958a);
  caja(B0 + 0.15, B1 - 0.15, 0, 0.3, 0.1, 0.6, 'concreto', 0xa29d92);
  caja(B0 + 0.05, B1 - 0.05, 0, 0.15, -0.25, 0.3, 'concreto', 0xa8a398);
  ventana('frente', B0 + 0.4, B0 + 1.35, 0.45, 2.4, 1.5, {vidrio: 0x23282c, marco: NEGRO, grosor: 0.08, nx: 2, ny: 3});
  caja(B0 + 0.84, B0 + 0.91, 1.3, 1.5, 1.4, 1.5, 'metal', 0x9a9a92);
  pano('frente', B1 - 0.36, B1 - 0.12, 1.55, 1.8, G - 0.01, 'liso', 0xd8d8d0);

  // ---------- upper windows ----------
  const pisos = [[3.55, 4.82], [5.92, 7.2]];
  const vanos = [[1.0, 2.5], [3.1, 4.4], [8.05, 9.5], [10.15, 11.4]];
  const alf = (a, b, y, z) => caja(a - 0.06, b + 0.06, y - 0.07, y, z - 0.09, z + 0.02, 'concreto', 0xa39a7e);
  pisos.forEach(([y0, y1], j) => {
    vanos.forEach(([a, b], i) => {
      const claro = j === 0;
      ventana('frente', a, b, y0, y1, 0, {
        vidrio: claro ? CORTINA : (i < 2 ? 0x6b7a78 : OSCURO),
        marco: MARCO, nx: i < 2 ? 3 : 2, ny: 1
      });
      alf(a, b, y0, 0);
      if (claro) {
        // window grilles
        const n = 7;
        for (let k = 1; k < n; k++) {
          const x = a + (b - a) * k / n;
          caja(x - 0.012, x + 0.012, y0 + 0.05, y1 - 0.05, -0.05, 0, 'metal', REJA);
        }
        if (i === 0) for (let k = 1; k < 4; k++) {
          const y = y0 + (y1 - y0) * k / 4;
          caja(a + 0.05, b - 0.05, y - 0.012, y + 0.012, -0.055, 0, 'metal', REJA);
        }
      }
    });
  });
  // sale notices on the right-hand top windows
  aviso('frente', 8.93, 9.33, 6.4, 6.78, -0.065, 'SE VENDE', {fondo: 0xe8e8e4, tinta: 0xb04a48});
  aviso('frente', 10.88, 11.25, 6.4, 6.78, -0.065, 'SE VENDE', {fondo: 0xe8e8e4, tinta: 0xb04a48});

  // stair bay windows
  ventana('frente', 5.3, 6.65, 3.3, 4.85, -0.12, {vidrio: 0x5b666d, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 5.3, 6.65, 5.75, 7.2, -0.12, {vidrio: 0x5b666d, marco: NEGRO, nx: 2, ny: 1});

  // ---------- ground floor windows with grilles ----------
  [[0.75, 2.5], [3.05, 4.5], [7.65, 9.15], [9.9, 11.25]].forEach(([a, b]) => {
    const y0 = 0.95, y1 = 2.25;
    ventana('frente', a, b, y0, y1, G, {vidrio: CORTINA, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, G - 0.09, G + 0.02, 'concreto', 0x27496e);
    const n = 8;
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      caja(x - 0.012, x + 0.012, y0 + 0.05, y1 - 0.05, G - 0.05, G, 'metal', REJA);
    }
    for (let k = 1; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 4;
      caja(a + 0.05, b - 0.05, y - 0.012, y + 0.012, G - 0.055, G, 'metal', REJA);
    }
  });

  // nursery banners
  caja(0.85, 2.75, 1.78, 2.44, G - 0.1, G, 'liso', 0xe3dfd6);
  aviso('frente', 0.85, 2.75, 1.78, 2.44, G - 0.11, 'GIMNASIO CUENTOS Y CRAYOLAS', {fondo: 0xe3dfd6, tinta: 0xc8323c});
  caja(3.1, 4.75, 1.8, 2.44, G - 0.1, G, 'liso', 0xe3dfd6);
  aviso('frente', 3.1, 4.75, 1.8, 2.44, G - 0.11, 'GUARDERIA CUENTOS Y CRAYOLAS', {fondo: 0xe3dfd6, tinta: 0xc8323c});

  // globe lamp on its arm
  caja(6.8, 6.85, 2.72, 2.77, -0.62, -0.1, 'metal', NEGRO);
  caja(6.8, 6.85, 2.72, 2.95, -0.62, -0.57, 'metal', NEGRO);
  caja(6.725, 6.925, 2.94, 3.18, -0.695, -0.495, 'liso', 0xe6e8e6);
  caja(6.765, 6.885, 2.9, 3.22, -0.655, -0.535, 'liso', 0xe6e8e6);

  // ---------- black downpipes at both party lines ----------
  [[0.02, 0.15], [0.3, 0.43], [11.84, 11.97]].forEach(([a, b]) => {
    caja(a, b, 2.4, 7.55, -0.13, 0.02, 'metal', NEGRO);
    caja(a, b, 2.36, 2.48, -0.13, G + 0.02, 'metal', NEGRO);
    caja(a, b, 0, 2.48, G - 0.13, G + 0.02, 'metal', NEGRO);
  });
  // small wall box and cable
  caja(0.75, 0.9, 5.35, 5.45, -0.08, 0.01, 'liso', 0x3a3a38);
  caja(0.43, 4.9, 5.2, 5.22, -0.025, 0.01, 'liso', NEGRO);
  caja(7.1, 11.9, 5.3, 5.32, -0.025, 0.01, 'liso', NEGRO);

  // ---------- roof ----------
  const ZF = -0.3, ZR = 6.3, ZE = 12.8, YE = 7.62, YR = 9.15;
  caja(0, W, 7.48, 7.62, ZF + 0.04, 0.05, 'liso', 0x2c2b29);
  caja(0, W, 7.48, 7.62, ZB - 0.05, ZE - 0.02, 'liso', 0x2c2b29);
  inclinado(0, W, YE, ZF, YR, ZR, 'concreto', TEJA);
  inclinado(0, W, YE, ZE, YR, ZR, 'concreto', TEJA);
  // corrugated tiles: ribs with rounded ends visible at the eave
  const N = 48, paso = W / N;
  for (let i = 0; i < N; i++) {
    const a = i * paso + 0.05, b = a + 0.15;
    inclinado(a, b, YE + 0.06, ZF, YR + 0.06, ZR, 'concreto', TEJA2);
    inclinado(a, b, YE + 0.06, ZE, YR + 0.06, ZR, 'concreto', TEJA2);
    caja(a, b, YE - 0.05, YE + 0.06, ZF, ZF + 0.12, 'concreto', 0x3b3a38);
  }
  caja(0, W, YR - 0.05, YR + 0.1, ZR - 0.14, ZR + 0.14, 'concreto', TEJA2);
  // gable ends
  [0, W].forEach(x => {
    cuad([x, YT, 0], [x, YT, ZR], [x, YR, ZR], [x, YE + 0.05, 0], 'concreto', CREMA);
    cuad([x, YT, ZR], [x, YT, ZB], [x, YE + 0.03, ZB], [x, YR, ZR], 'concreto', CREMA);
  });

  // satellite dish by the right-hand party line
  caja(11.5, 11.55, 7.5, 8.1, -0.2, -0.15, 'metal', 0x6d7880);
  cuad([11.2, 7.95, -0.2], [11.75, 8.0, -0.3], [11.85, 8.35, -0.12], [11.3, 8.3, -0.04], 'metal', 0x7fa0b8);
  caja(11.5, 11.55, 8.05, 8.2, -0.2, -0.13, 'metal', 0x6d7880);

  // ---------- back facade ----------
  pisos.forEach(([y0, y1]) => {
    vanos.forEach(([a, b]) => {
      ventana('fondo', a, b, y0, y1, ZB, {vidrio: OSCURO, marco: MARCO, nx: 2});
    });
    ventana('fondo', 5.5, 6.5, y0 + 0.3, y1, ZB, {vidrio: OSCURO, marco: MARCO});
  });
  [[0.9, 2.4], [9.7, 11.2]].forEach(([a, b]) =>
    ventana('fondo', a, b, 0.95, 2.2, ZB, {vidrio: CORTINA, marco: MARCO, nx: 2}));
  [[3.3, 4.2], [7.8, 8.7]].forEach(([a, b]) =>
    ventana('fondo', a, b, 0.05, 2.15, ZB, {vidrio: 0x30383c, marco: NEGRO, ny: 2}));
}
