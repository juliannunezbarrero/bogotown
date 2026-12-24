export const medidas = { ancho: 9.6, fondo: 23.0, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 23, H = 7.0, ZM = 17;
  const PIEDRA = 0xb5aca1, JUNTA = 0x988f85, CLARA = 0xc3bbb0, OSCURA = 0xa79e93;
  const NEGRO = 0x2b2c30, NEGRO2 = 0x38393e, BLANCO = 0xdedcd6, MURO = 0xcfccc5;
  const VID = 0x5d6b72, VIDOSC = 0x39444a;
  const X0 = 1.3, X1 = 8.7, YT = 5.2; // dark recessed frontage
  const F = 0.22;                    // plane of the recessed frontage

  // --- Massing ---
  caja(0, W, 0, 6.55, 0.4, ZM, 'liso', MURO);
  caja(0, W, 0, 3.3, ZM, D, 'liso', MURO);

  // --- Stone front skin around the opening ---
  caja(0, X0, 0, H, 0, 0.4, 'concreto', PIEDRA);
  caja(X1, W, 0, H, 0, 0.4, 'concreto', PIEDRA);
  caja(X0, X1, YT, H, 0, 0.4, 'concreto', PIEDRA);

  // Stone courses: horizontal joints, staggered vertical joints, tonal pieces
  const curso = 0.28;
  const nC = Math.floor(H / curso);
  for (let r = 0; r < nC; r++) {
    const y = r * curso, y2 = y + curso;
    const tramos = y2 > YT + curso ? [[0, W]] : [[0, X0], [X1, W]];
    for (const [a, b] of tramos) {
      if (r > 0) pano('frente', a, b, y - 0.009, y + 0.009, -0.012, 'liso', JUNTA);
      const paso = 0.9, off = (r % 3) * 0.3;
      let k = 0;
      for (let x = off; x < b; x += paso, k++) {
        if (x > a + 0.08 && x < b - 0.08)
          pano('frente', x - 0.007, x + 0.007, y, y2, -0.012, 'liso', JUNTA);
        const s = (r * 7 + k * 5) % 6;
        const p0 = Math.max(a, x), p1 = Math.min(b, x + paso);
        if (s < 2 && p1 - p0 > 0.1)
          pano('frente', p0, p1, y, y2, -0.006, 'concreto', s === 0 ? CLARA : OSCURA);
      }
    }
  }

  // Parapet and coping
  caja(0, 0.18, 6.55, H, 0.4, ZM, 'liso', MURO);
  caja(W - 0.18, W, 6.55, H, 0.4, ZM, 'liso', MURO);
  caja(0.18, W - 0.18, 6.55, H, ZM - 0.18, ZM, 'liso', MURO);
  caja(0, W, H, H + 0.07, -0.04, 0.44, 'concreto', 0xd0cac0);
  caja(0, 0.2, H, H + 0.05, 0.44, ZM, 'concreto', 0xbdb8b0);
  caja(W - 0.2, W, H, H + 0.05, 0.44, ZM, 'concreto', 0xbdb8b0);
  caja(0.2, W - 0.2, H, H + 0.05, ZM - 0.2, ZM, 'concreto', 0xbdb8b0);

  // --- Dark recessed frontage ---
  caja(X0, X1, 0, YT, F, 0.4, 'liso', NEGRO);
  caja(X0, X1, 2.52, 3.18, 0.05, F, 'liso', NEGRO2);        // slab band
  caja(X0, X1, 5.12, YT, 0.05, F, 'metal', NEGRO);          // head
  caja(X0, X0 + 0.08, 0, 5.12, 0.05, F, 'metal', NEGRO);
  caja(X1 - 0.08, X1, 0, 5.12, 0.05, F, 'metal', NEGRO);
  caja(3.25, 3.6, 0, 5.12, 0.05, F, 'liso', NEGRO2);        // columns
  caja(6.85, 7.2, 0, 5.12, 0.05, F, 'liso', NEGRO2);

  // --- Upper floor ---
  ventana('frente', 1.4, 3.23, 3.7, 5.1, F - 0.01, {vidrio: VID, marco: 0x4a4b4f, grosor: 0.05, nx: 2});
  caja(1.4, 3.23, 3.2, 3.68, 0.13, F, 'liso', 0xb9bab8);
  ventana('frente', 3.62, 6.83, 3.7, 5.1, F - 0.01, {vidrio: VID, marco: 0x4a4b4f, grosor: 0.05, nx: 3});
  caja(3.6, 6.85, 3.18, 3.68, 0.1, F, 'liso', NEGRO);
  ventana('frente', 7.22, 8.6, 3.22, 5.1, F - 0.01, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 2});
  for (let i = 1; i < 10; i++) {
    const x = 7.2 + i * 0.142;
    caja(x - 0.01, x + 0.01, 3.18, 5.12, 0.08, 0.1, 'metal', 0x1f2022);
  }
  for (let j = 1; j < 5; j++) {
    const y = 3.18 + j * 0.388;
    caja(7.2, 8.62, y - 0.012, y + 0.012, 0.08, 0.1, 'metal', 0x1f2022);
  }

  // --- Ground floor: glazed double door ---
  ventana('frente', 1.4, 3.23, 0.06, 2.5, F - 0.01, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.07, nx: 4});
  caja(1.38, 3.25, 2.0, 2.07, 0.1, F, 'metal', NEGRO2);
  caja(2.27, 2.36, 0, 2.52, 0.1, F, 'metal', NEGRO2);
  caja(2.2, 2.23, 0.9, 1.25, 0.06, 0.16, 'metal', 0xa8a8a8);
  caja(2.4, 2.43, 0.9, 1.25, 0.06, 0.16, 'metal', 0xa8a8a8);

  // Shopfront
  ventana('frente', 3.62, 6.83, 0.06, 2.5, F - 0.01, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.07, nx: 3});

  // Security grilles over door and shopfront
  const reja = (a, b, n, m) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.007, x + 0.007, 0, 2.52, 0.08, 0.095, 'metal', 0x6d7072);
    }
    for (let j = 1; j < m; j++) {
      const y = 2.52 * j / m;
      caja(a, b, y - 0.007, y + 0.007, 0.08, 0.095, 'metal', 0x6d7072);
    }
  };
  reja(1.38, 3.25, 10, 7);
  reja(3.6, 6.85, 18, 9);

  // White garage door with a glazed top row
  caja(7.2, 8.62, 0.03, 2.45, 0.12, F, 'liso', BLANCO);
  for (let i = 1; i < 8; i++) {
    const x = 7.2 + i * 1.42 / 8;
    pano('frente', x - 0.008, x + 0.008, 0.05, 1.95, 0.11, 'liso', 0xa9a8a3);
  }
  caja(7.2, 8.62, 1.95, 2.0, 0.09, 0.12, 'metal', 0xc9c7c1);
  rejilla(7.24, 8.58, 2.03, 2.42, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.11, 'vidrio', VIDOSC);
  }, {margenX: 0.035, margenY: 0.03});
  caja(7.89, 7.93, 0.03, 1.95, 0.09, 0.12, 'metal', 0xb5b3ad);
  caja(8.0, 8.06, 0.95, 1.1, 0.07, 0.12, 'metal', 0x55565a);

  // Rental posters
  caja(4.55, 5.65, 3.83, 4.95, 0.09, F, 'liso', 0xf0f1ec);
  aviso('frente', 4.58, 5.62, 4.6, 4.92, 0.08, 'SE ARRIENDA', {fondo: 0x2f8f80, tinta: 0xffffff});
  aviso('frente', 4.58, 5.62, 3.87, 4.57, 0.08, 'INFORMES', {fondo: 0xf0f1ec, tinta: 0x28776c});
  caja(4.05, 5.2, 0.8, 1.9, 0.05, F, 'liso', 0xf0f1ec);
  aviso('frente', 4.08, 5.17, 1.55, 1.87, 0.04, 'SE ARRIENDA', {fondo: 0x2f8f80, tinta: 0xffffff});
  aviso('frente', 4.08, 5.17, 0.84, 1.52, 0.04, 'INFORMES', {fondo: 0xf0f1ec, tinta: 0x28776c});

  // Meter boxes on the left pier, small plate on the right pier
  for (const x of [0.58, 0.9]) {
    caja(x, x + 0.27, 1.4, 2.05, -0.04, 0, 'metal', 0x8b8780);
    pano('frente', x + 0.05, x + 0.22, 1.72, 1.95, -0.05, 'vidrio', 0x3a3f42);
  }
  caja(9.0, 9.28, 1.5, 1.75, -0.03, 0, 'metal', 0xd8d6d0);

  // Plinth
  caja(0, X0, 0, 0.12, -0.03, 0, 'concreto', 0x8c857c);
  caja(X1, W, 0, 0.12, -0.03, 0, 'concreto', 0x8c857c);

  // --- Roof ---
  techo(0.18, W - 0.18, 0.4, ZM - 0.18, 6.57, 'concreto', 0x8d8c88);
  caja(3.6, 6.0, 6.55, 6.8, 8.5, 11, 'concreto', 0xa5a29b);
  techo(3.7, 5.9, 8.6, 10.9, 6.82, 'vidrio', 0x8fa3aa);
  // TV antenna
  caja(4.98, 5.02, 6.55, 7.78, 2.48, 2.52, 'metal', 0x77797b);
  caja(4.6, 5.4, 7.6, 7.63, 2.485, 2.515, 'metal', 0x77797b);
  for (let i = 0; i < 5; i++) {
    const x = 4.65 + i * 0.17;
    caja(x, x + 0.02, 7.6, 7.625, 2.25, 2.75, 'metal', 0x77797b);
  }

  // --- Back: upper floor and lower rear volume ---
  ventana('fondo', 1.2, 3.4, 4.2, 5.6, ZM, {vidrio: VID, marco: 0x55575a, nx: 2});
  ventana('fondo', 6.2, 8.4, 4.2, 5.6, ZM, {vidrio: VID, marco: 0x55575a, nx: 2});
  ventana('fondo', 4.3, 5.2, 3.35, 5.6, ZM, {vidrio: VIDOSC, marco: 0x55575a, ny: 2});
  techo(0, W, ZM, D, 3.32, 'concreto', 0x94928d);
  caja(0, 0.15, 3.3, 3.7, ZM, D, 'liso', MURO);
  caja(W - 0.15, W, 3.3, 3.7, ZM, D, 'liso', MURO);
  caja(0.15, W - 0.15, 3.3, 3.7, D - 0.15, D, 'liso', MURO);
  ventana('fondo', 1.2, 3.4, 1.0, 2.4, D - 0.08, {vidrio: VID, marco: 0x55575a, nx: 2, saliente: 0.06});
  pano('fondo', 1.27, 3.33, 1.07, 2.33, D, 'vidrio', VID);
  pano('fondo', 6.2, 8.4, 1.0, 2.4, D, 'vidrio', VID);
  pano('fondo', 4.4, 5.3, 0.02, 2.2, D, 'metal', 0x6a6c6e);
}
