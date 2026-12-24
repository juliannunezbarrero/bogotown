export const medidas = { ancho: 27.0, fondo: 29.8, alto: 19.0 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e2, W2 = 0xd3d3cf, NEGRO = 0x24272a, BR = 0x7d4636, CAP = 0x9a6a5a;
  const V1 = 0x39444a, V2 = 0x8f9c9b, V3 = 0x4b5a58, BEIGE = 0xb5afa2;
  const F0 = 1.0, H = 2.77, N = 5, TOP = 14.85, ZB = 27.9, ZW = 6, XM = 20;
  const sill = i => F0 + H * i + 0.75;
  const head = i => F0 + H * i + 2.2;

  // ---- Main volumes
  caja(0, XM, 0, TOP, 1.25, ZB, 'liso', W);
  caja(XM, 27, 0, TOP, ZW + 0.2, ZB, 'liso', W);

  // ---- Projecting white spandrel bands
  for (let i = 0; i <= N; i++) {
    const a = i === 0 ? 0 : head(i - 1);
    const b = i === N ? TOP : sill(i);
    caja(0, XM, a, b, 1.0, 1.25, 'liso', W);
    caja(XM, 27, a, b, ZW, ZW + 0.2, 'liso', W);
  }
  // white end piers
  caja(0, 0.15, sill(0), head(N - 1), 1.0, 1.25, 'liso', W);
  caja(XM - 0.35, XM, sill(0), head(N - 1), 1.0, 1.25, 'liso', W);
  caja(26.7, 27, sill(0), head(N - 1), ZW, ZW + 0.2, 'liso', W);

  // ---- Main facade, ground floor: separate windows between white piers
  const g = [[0.18, 2.3], [2.5, 4.7], [4.95, 7.9], [8.1, 11.0], [11.2, 14.1], [14.3, 17.0], [17.2, 19.6]];
  g.forEach((w, k) => {
    ventana('frente', w[0], w[1], sill(0), head(0), 1.25,
      { vidrio: k % 3 === 1 ? V3 : V1, marco: NEGRO, nx: k < 3 ? 4 : 3, ny: k < 3 ? 3 : 1, grosor: 0.06 });
    if (k < g.length - 1) caja(w[1], g[k + 1][0], sill(0), head(0), 1.05, 1.25, 'liso', W2);
  });

  // ---- Main facade, upper floors: continuous ribbon windows
  const u = [[0.18, 2.2], [2.25, 4.9], [4.95, 7.75], [7.8, 8.7], [8.75, 11.6], [11.65, 14.4], [14.45, 17.0], [17.05, 19.62]];
  const tonos = [V1, V2, V3, BEIGE, V1, V3, V2, V1];
  for (let i = 1; i < N; i++) {
    u.forEach((w, k) => {
      ventana('frente', w[0], w[1], sill(i), head(i), 1.25,
        { vidrio: k === 3 ? 0x777a74 : tonos[(k + (i - 1) * 3) % 8], marco: NEGRO, nx: k === 3 ? 1 : (k % 2 ? 3 : 2), ny: 1, grosor: 0.07 });
    });
  }

  // ---- Recessed right wing, upper windows
  for (let i = 1; i < N; i++) {
    ventana('frente', 20.9, 23.7, sill(i), head(i), ZW + 0.2, { vidrio: V1, marco: NEGRO, nx: 3, ny: 1 });
    ventana('frente', 23.75, 26.65, sill(i), head(i), ZW + 0.2, { vidrio: i % 2 ? V3 : V1, marco: NEGRO, nx: 3, ny: 1 });
    caja(XM, 20.85, sill(i), head(i), ZW, ZW + 0.2, 'liso', W);
  }

  // ---- Entrance court
  caja(XM, 27, 0, F0, 3.0, ZW, 'concreto', 0xa7a199);
  for (let s = 0; s < 5; s++) {
    caja(21.7, 24.3, 0, 0.18 * (s + 1), 1.5 + s * 0.3, 3.0, 'concreto', 0xb3ada4);
  }
  // glazed entrance
  ventana('frente', 21.4, 25.0, F0, 3.25, ZW, { vidrio: 0x2d3536, marco: NEGRO, nx: 4, ny: 1, saliente: 0.08 });
  ventana('frente', 25.2, 26.6, 1.75, 3.2, ZW, { vidrio: V1, marco: NEGRO, nx: 2, ny: 1 });
  // canopy
  caja(21.0, 25.4, 3.4, 3.62, 2.9, 3.05, 'metal', 0x4b4e4d);
  caja(21.0, 21.12, 3.4, 3.62, 3.05, ZW, 'metal', 0x4b4e4d);
  caja(25.28, 25.4, 3.4, 3.62, 3.05, ZW, 'metal', 0x4b4e4d);
  caja(21.12, 25.28, 3.48, 3.54, 3.05, ZW, 'vidrio', 0x7f918f);
  for (let k = 1; k < 5; k++) caja(21.1 + k * 0.84, 21.16 + k * 0.84, 3.54, 3.62, 3.05, ZW, 'metal', 0x4b4e4d);
  caja(21.05, 21.17, F0, 3.4, 3.05, 3.17, 'metal', 0x4b4e4d);
  caja(25.23, 25.35, F0, 3.4, 3.05, 3.17, 'metal', 0x4b4e4d);
  // brick planter beside the steps
  caja(XM, 21.6, 0, 1.15, 1.0, 3.0, 'ladrillo', BR);
  caja(XM + 0.1, 21.5, 1.15, 1.5, 1.1, 2.9, 'liso', 0xa89a35);
  // access ramp and its white side wall
  inclinado(24.6, 26.7, 0.03, 1.0, F0, 3.0, 'concreto', 0xb7b2a9);
  caja(24.4, 24.6, 0, 1.15, 1.0, 3.0, 'ladrillo', BR);
  caja(26.7, 26.95, 0, 1.15, 1.0, 3.0, 'liso', W);
  baranda('der', 1.05, 2.95, 1.15, 26.82, { alto: 0.8, color: 0x55595a, cada: 0.4 });
  baranda('der', 1.05, 2.95, 1.15, 24.5, { alto: 0.8, color: 0x55595a, cada: 0.4 });

  // ---- Raised front garden with brick retaining wall
  caja(0, XM, 0, 0.92, -1.3, 1.0, 'ladrillo', BR);
  caja(0, XM, 0.92, 1.0, -1.35, -1.0, 'ladrillo', CAP);
  techo(0, XM, -1.0, 1.0, 0.94, 'liso', 0x55752f);
  for (let k = 0; k < 13; k++) {
    const x = 0.3 + k * 1.5;
    const h = 1.25 + ((k * 7) % 4) * 0.08;
    caja(x, x + 1.3, 0.9, h, 0.3, 0.95, 'liso', k % 3 === 0 ? 0x5d7038 : 0xa39a34);
  }
  caja(0.2, 1.3, 0.9, 1.65, -0.7, 0.3, 'liso', 0x586a3a);
  // service niche in the garden wall
  caja(4.6, 5.4, 0.05, 0.85, -1.36, -1.3, 'concreto', 0x77736a);
  pano('frente', 4.72, 5.28, 0.15, 0.75, -1.37, 'metal', 0x292b2a);

  // ---- Attic: dark sloped glazed storey
  const A1 = 17.2, ZA = 24, XA = 19.2;
  caja(0, XA, TOP, A1, 1.85, ZA, 'liso', 0x55504b);
  cuad([0, TOP, 1.05], [XM - 0.05, TOP, 1.05], [XA, A1, 1.85], [0, A1, 1.85], 'vidrio', 0x4a4643);
  cuad([XM - 0.05, TOP, 1.05], [XM - 0.05, TOP, ZA], [XA, A1, ZA], [XA, A1, 1.85], 'vidrio', 0x4a4643);
  cuad([0, TOP, 1.05], [0, TOP, 1.85], [0, A1, 1.85], [0, A1, 1.84], 'liso', W);
  cuad([XM - 0.05, TOP, ZA], [XA, TOP, ZA], [XA, A1, ZA], [XA, A1, ZA - 0.01], 'liso', W);
  // sloped mullions, front and right
  for (let k = 0; k <= 13; k++) {
    const x = 0.02 + k * 1.46;
    cuad([x, TOP, 1.02], [x + 0.08, TOP, 1.02], [x + 0.08, A1, 1.82], [x, A1, 1.82], 'metal', 0x25272a);
  }
  for (let k = 0; k <= 14; k++) {
    const z = 1.95 + k * 1.55;
    cuad([XM - 0.02, TOP, z], [XM - 0.02, TOP, z + 0.08], [XA + 0.03, A1, z + 0.08], [XA + 0.03, A1, z], 'metal', 0x25272a);
  }
  caja(0, XM - 0.05, TOP, TOP + 0.1, 1.0, 1.12, 'metal', 0x303234);
  // dark eave and roof
  caja(0, XA + 0.25, A1, A1 + 0.25, 1.55, ZA + 0.2, 'metal', 0x34373b);
  techo(0.2, XA + 0.05, 1.75, ZA, A1 + 0.27, 'concreto', 0x85837d);
  // lift and stair core
  caja(11, 16, A1 + 0.2, 18.9, 11, 16, 'liso', W2);
  caja(10.9, 16.1, 18.88, 19.0, 10.9, 16.1, 'concreto', 0x9a9890);
  ventana('frente', 12, 13.4, 17.8, 18.5, 11, { vidrio: V1, marco: NEGRO, nx: 2 });

  // ---- Right wing roof terrace
  techo(XM, 27, ZW, ZB, TOP + 0.02, 'concreto', 0x9d9a92);
  caja(XM, 27, TOP, TOP + 0.3, ZW, ZW + 0.18, 'liso', W);
  caja(26.82, 27, TOP, TOP + 0.3, ZW + 0.18, ZB, 'liso', W);
  baranda('frente', XM + 0.1, 26.9, TOP + 0.3, ZW + 0.09, { alto: 0.75, color: 0xc9cccb, cada: 0.7 });
  baranda('der', ZW + 0.1, 13, TOP + 0.3, 26.91, { alto: 0.75, color: 0xc9cccb, cada: 0.7 });
  // white set-back penthouse with thin projecting slab
  caja(XM, 25.6, TOP, 17.0, 13, 23, 'liso', W);
  caja(XM, 26.4, 17.0, 17.2, 11.6, 23.4, 'liso', W);
  caja(26.1, 26.22, TOP, 17.0, 11.8, 11.92, 'metal', 0xc9cccb);
  caja(XM + 0.3, XM + 0.42, TOP, 17.0, 11.8, 11.92, 'metal', 0xc9cccb);
  ventana('frente', 20.6, 25.2, TOP + 0.15, 16.8, 13, { vidrio: V1, marco: NEGRO, nx: 5 });
  ventana('der', 14, 18, TOP + 0.7, 16.6, 25.6, { vidrio: V1, marco: NEGRO, nx: 4 });

  // ---- Right side windows
  for (let i = 0; i < N; i++) {
    [[7.5, 10.3], [11.6, 14.4], [15.7, 18.5], [19.8, 22.6], [23.9, 26.7]].forEach((w, k) => {
      ventana('der', w[0], w[1], sill(i), head(i), 27 - 0.07,
        { vidrio: (i + k) % 3 ? V1 : V3, marco: NEGRO, nx: 3, saliente: 0.06 });
      pano('der', w[0], w[1], sill(i), head(i), 27.0 - 0.001, 'vidrio', (i + k) % 3 ? V1 : V3);
      for (let m = 0; m <= 3; m++) {
        const z = w[0] + (w[1] - w[0] - 0.07) * m / 3;
        pano('der', z, z + 0.07, sill(i), head(i), 27.0, 'metal', NEGRO);
      }
    });
  }

  // ---- Left side: mostly blank party wall, small windows on the rear light well
  for (let i = 1; i < N; i++) {
    [[15.5, 17], [20.5, 22]].forEach(w => {
      pano('izq', w[0], w[1], sill(i), head(i), 0.0, 'vidrio', V1);
    });
  }

  // ---- Back facade
  for (let i = 0; i < N; i++) {
    rejilla(0.6, 26.4, sill(i), head(i), 8, 1, (a0, a1, y0, y1, c) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: (c + i) % 3 ? V1 : V2, marco: NEGRO, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
  }
  // rear terrace behind the attic
  techo(0, XM, ZA, ZB, TOP + 0.02, 'concreto', 0x9d9a92);
  caja(0, 27, TOP, TOP + 0.9, ZB - 0.18, ZB, 'liso', W);
  caja(0, 0.18, TOP, TOP + 0.9, ZA, ZB - 0.18, 'liso', W);
  rejilla(0.8, 18.6, TOP + 0.6, 16.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZA, { vidrio: V1, marco: NEGRO, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
}
