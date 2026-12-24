export const medidas = { ancho: 9.5, fondo: 36, alto: 11.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, OSC = 0x2a2b2e, GRIS = 0xa3a7ac, GRISC = 0xc3c5c6, MADERA = 0x7a4a2c;
  const ORO = 0xb0935a, VID = 0x2a3236, BLANCO = 0xdedfdc, CAFE = 0x66564a, ROJO = 0x9c2a22;
  const X0 = 0.08, X1 = 6.75, F = 0.2, U = 5.05;

  // ---------- Volumes ----------
  caja(X0, X1, 0, 3.9, F, U, 'liso', OSC);
  caja(X0, X1, 3.9, 4.1, F - 0.08, U, 'liso', NEGRO);
  caja(X0, X1, 0, 10.2, U, 18, 'liso', GRIS);
  caja(X1, 8.25, 0, 7.4, U, 6.45, 'liso', 0x85898d);
  caja(X1, 9.35, 0, 7.4, 6.45, 18, 'liso', 0x85898d);
  caja(X0, 9.35, 0, 7.0, 18, 35.7, 'concreto', 0x9d9b95);

  // Tall volume: single pitch roof falling to the back
  caja(X0, X1, 10.2, 11.2, U, U + 0.2, 'liso', GRIS);
  cuad([X0, 10.2, U], [X0, 11.2, U], [X0, 10.35, 18], [X0, 10.2, 18], 'liso', GRIS);
  cuad([X1, 10.2, U], [X1, 11.2, U], [X1, 10.35, 18], [X1, 10.2, 18], 'liso', GRIS);
  cuad([X0, 10.2, 18], [X1, 10.2, 18], [X1, 10.35, 18], [X0, 10.35, 18], 'liso', GRIS);
  inclinado(X0, X1, 11.2, U, 10.35, 18, 'metal', 0x777b80);

  // ---------- Ground floor, main facade ----------
  caja(X0, X1, 0, 0.3, 0.04, F, 'concreto', 0x9a7a5c);
  caja(X0, X1, 3.55, 3.9, F - 0.06, F, 'metal', NEGRO);
  for (const [a, b] of [[X0, 0.22], [1.02, 1.1], [1.52, 1.6], [2.68, 2.76], [4.44, 4.52], [5.34, 5.42], [6.52, X1]])
    caja(a, b, 0.3, 3.55, F - 0.08, F, 'metal', NEGRO);

  const lamas = (a, b, y0, y1, n) => {
    pano('frente', a, b, y0, y1, F - 0.01, 'liso', 0x111213);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) caja(a, b, y0 + i * h, y0 + (i + 0.55) * h, F - 0.05, F, 'metal', 0x3a3c3f);
  };
  const greca = (a, b, y, h, p, n, col) => {
    const w = (b - a) / n, t = h * 0.17;
    pano('frente', a, b, y, y + t, p, 'liso', col);
    pano('frente', a, b, y + h - t, y + h, p, 'liso', col);
    for (let i = 0; i < n; i++) {
      const x = a + i * w;
      pano('frente', x + w * 0.08, x + w * 0.26, y + t, y + h * 0.68, p, 'liso', col);
      pano('frente', x + w * 0.26, x + w * 0.76, y + h * 0.52, y + h * 0.68, p, 'liso', col);
      pano('frente', x + w * 0.58, x + w * 0.76, y + h * 0.3, y + h * 0.52, p, 'liso', col);
    }
  };

  // left gridded glazing
  ventana('frente', 0.22, 1.02, 0.35, 3.1, F, { vidrio: VID, marco: NEGRO, nx: 4, ny: 6 });
  lamas(0.22, 1.02, 3.12, 3.52, 5);
  ventana('frente', 1.1, 1.52, 0.35, 3.5, F, { vidrio: VID, marco: NEGRO, nx: 2, ny: 6 });
  // window with fret and frosted base
  ventana('frente', 1.6, 2.68, 0.35, 3.5, F, { vidrio: VID, marco: NEGRO });
  pano('frente', 1.67, 2.61, 0.42, 0.85, F - 0.035, 'liso', 0x8d8b87);
  greca(1.67, 2.61, 1.05, 0.26, F - 0.035, 4, 0x8c7058);
  greca(1.67, 2.61, 1.36, 0.26, F - 0.035, 4, 0x8c7058);
  pano('frente', 2.33, 2.58, 1.95, 2.12, F - 0.035, 'liso', BLANCO);
  // gridded double doors
  ventana('frente', 2.76, 3.6, 0.3, 3.3, F, { vidrio: VID, marco: NEGRO, nx: 4, ny: 7, saliente: 0.08 });
  ventana('frente', 3.6, 4.44, 0.3, 3.3, F, { vidrio: 0x171b1d, marco: NEGRO, nx: 4, ny: 7, saliente: 0.08 });
  caja(3.52, 3.56, 1.2, 1.8, F - 0.14, F, 'metal', 0x77797b);
  // menu cabinet
  caja(4.54, 5.06, 1.0, 2.75, F - 0.12, F, 'metal', 0x4b4e50);
  pano('frente', 4.59, 5.01, 1.05, 2.7, F - 0.13, 'vidrio', 0x68706d);
  lamas(4.54, 5.06, 2.85, 3.5, 7);
  caja(4.65, 4.97, 0.45, 0.88, F - 0.07, F, 'metal', 0x101112);
  pano('frente', 4.74, 4.88, 0.55, 0.75, F - 0.08, 'liso', 0x8b8d8e);
  ventana('frente', 5.08, 5.34, 0.35, 3.5, F, { vidrio: VID, marco: 0x393b3e, nx: 1, ny: 7, grosor: 0.05 });
  // right window
  ventana('frente', 5.42, 6.2, 0.35, 3.5, F, { vidrio: 0x3a3632, marco: OSC });
  pano('frente', 5.49, 6.13, 0.42, 0.8, F - 0.035, 'liso', 0x8d8b87);
  pano('frente', 5.49, 6.13, 3.12, 3.43, F - 0.035, 'liso', 0x8f9393);
  greca(5.49, 6.13, 1.05, 0.24, F - 0.035, 3, 0x9a7a60);
  greca(5.49, 6.13, 1.34, 0.24, F - 0.035, 3, 0x9a7a60);
  aviso('frente', 5.67, 5.98, 1.8, 2.02, F - 0.04, 'RESERVADO', { fondo: 0xe6e6e2, tinta: 0x222222 });
  lamas(6.2, 6.52, 1.9, 3.5, 16);
  caja(6.24, 6.46, 1.2, 1.65, F - 0.1, F, 'metal', 0x56595c);

  // URBANA sign
  caja(0.1, 1.05, 3.2, 3.55, F - 0.14, F, 'metal', NEGRO);
  aviso('frente', 0.1, 1.05, 3.2, 3.55, F - 0.15, 'URBANA', { fondo: 0x1b1c1e, tinta: 0xf0f0ee });

  // Awning
  inclinado(2.05, 5.6, 3.35, -1.1, 3.9, F - 0.06, 'liso', 0x303236);
  caja(2.05, 5.6, 3.29, 3.35, -1.14, -1.08, 'metal', 0xcfcfcc);
  pano('frente', 2.05, 5.6, 3.12, 3.3, -1.11, 'liso', 0x292b2e);
  for (const x of [2.05, 5.6]) {
    cuad([x, 3.29, -1.1], [x, 3.35, -1.1], [x, 3.9, 0.14], [x, 3.6, 0.14], 'liso', 0x25272a);
  }

  // ---------- Terrace ----------
  baranda('frente', X0, X1, 4.1, F, { alto: 0.9, color: NEGRO, cada: 0.13 });
  baranda('izq', F, U, 4.1, X0 + 0.04, { alto: 0.9, color: NEGRO, cada: 0.15 });
  baranda('der', F, U, 4.1, X1 - 0.04, { alto: 0.9, color: NEGRO, cada: 0.15 });
  caja(X0, X1, 4.98, 5.05, F - 0.06, F + 0.08, 'liso', MADERA);
  caja(X0, X0 + 0.12, 4.98, 5.05, F, U, 'liso', MADERA);
  caja(X1 - 0.12, X1, 4.98, 5.05, F, U, 'liso', MADERA);
  caja(X0, X1, 4.78, 4.98, F - 0.03, F + 0.03, 'liso', 0x29251f);
  greca(X0, X1, 4.8, 0.16, F - 0.045, 32, ORO);
  caja(X0, X1, 4.1, 4.28, F - 0.03, F + 0.03, 'liso', 0x29251f);
  greca(X0, X1, 4.11, 0.16, F - 0.045, 32, ORO);
  // horizontal timber slats on the left railing
  for (let i = 0; i < 3; i++) caja(X0, X0 + 0.05, 4.25 + i * 0.24, 4.33 + i * 0.24, F, U, 'liso', 0x4d3a2b);

  // main sign, fixed to the railing
  caja(2.55, 4.6, 4.2, 5.02, F - 0.14, F, 'liso', NEGRO);
  aviso('frente', 2.55, 4.6, 4.2, 5.02, F - 0.15, 'La Chula', { fondo: 0x1e1f21, tinta: 0xf0f0f2 });
  caja(4.6, 5.55, 4.2, 4.42, F - 0.12, F, 'liso', NEGRO);
  aviso('frente', 4.6, 5.55, 4.2, 4.42, F - 0.13, 'MARIACHIS', { fondo: 0x1e1f21, tinta: 0xf0f0f2 });

  // pergola
  for (const x of [X0, 2.25, 4.45, X1 - 0.1]) caja(x, x + 0.1, 4.1, 6.65, F + 0.05, F + 0.15, 'metal', NEGRO);
  for (const x of [X0, X1 - 0.1]) caja(x, x + 0.1, 4.1, 6.65, 2.6, 2.7, 'metal', NEGRO);
  caja(X0, X1, 6.65, 6.82, F - 0.1, F + 0.05, 'metal', NEGRO);
  caja(X0, X0 + 0.1, 6.65, 6.82, F, U, 'metal', NEGRO);
  caja(X1 - 0.1, X1, 6.65, 6.82, F, U, 'metal', NEGRO);
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * (X1 - X0) / 10;
    caja(x - 0.03, x + 0.03, 6.67, 6.8, F, U, 'metal', 0x26272a);
  }
  caja(X0, X1, 6.8, 6.87, F - 0.1, U, 'metal', 0x323438);

  // planters and plants on the terrace
  const mata = (x, z, c) => {
    caja(x - 0.2, x + 0.2, 4.1, 4.65, z - 0.2, z + 0.2, 'liso', c);
    caja(x - 0.05, x + 0.05, 4.65, 5.15, z - 0.05, z + 0.05, 'liso', 0x5b5136);
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, cx = Math.cos(a), sz = Math.sin(a);
      cuad([x, 4.7, z], [x + cx * 0.2 - sz * 0.07, 5.35, z + sz * 0.2 + cx * 0.07],
        [x + cx * 0.36, 5.5, z + sz * 0.36], [x + cx * 0.2 + sz * 0.07, 5.25, z + sz * 0.2 - cx * 0.07], 'liso', k % 2 ? 0x55713a : 0x6f8547);
    }
  };
  mata(0.6, 0.75, 0x9a958a);
  mata(3.7, 0.8, ROJO);
  mata(5.7, 0.75, ROJO);
  mata(6.25, 0.75, 0x9a958a);
  caja(4.55, 5.4, 4.1, 5.05, 0.5, 0.8, 'liso', 0x3b2c22);
  caja(4.5, 5.45, 5.05, 5.25, 0.45, 0.85, 'liso', 0x4c6538);

  // ---------- Set-back upper facade ----------
  // pierced white block screen
  caja(0.15, 3.1, 4.1, 8.6, U - 0.12, U, 'liso', BLANCO);
  rejilla(0.2, 3.05, 4.15, 8.55, 14, 21, (a, b, y0, y1, i, j) => {
    const cx = (a + b) / 2, cy = (y0 + y1) / 2, r = 0.066, s = 0.036, p = U - 0.13;
    cuad([cx - r, cy - s, p], [cx - r, cy + s, p], [cx + r, cy + s, p], [cx + r, cy - s, p], 'liso', 0x34373a);
    cuad([cx - s, cy - r, p], [cx - s, cy + r, p], [cx + s, cy + r, p], [cx + s, cy - r, p], 'liso', 0x34373a);
  }, { margenX: 0, margenY: 0 });
  caja(0.95, 2.05, 5.0, 6.3, U - 0.17, U - 0.1, 'liso', ROJO);
  pano('frente', 1.15, 1.85, 5.25, 6.05, U - 0.18, 'liso', 0xc78a55);
  // glazing on the right half
  ventana('frente', 3.2, 6.6, 4.15, 6.6, U, { vidrio: VID, marco: NEGRO, nx: 5, ny: 2 });
  ventana('frente', 3.2, 6.6, 6.95, 8.1, U, { vidrio: VID, marco: NEGRO, nx: 5, ny: 1 });
  inclinado(3.15, 6.7, 7.95, 4.1, 8.4, U, 'liso', 0x3a3c40);
  caja(3.15, 6.7, 7.87, 7.95, 4.07, 4.14, 'metal', GRISC);
  for (const x of [3.15, 6.7]) cuad([x, 7.87, 4.1], [x, 7.95, 4.1], [x, 8.4, U], [x, 8.2, U], 'liso', 0x3a3c40);

  // crown box with corrugated brown sign panel
  caja(X0, X1, 8.6, 8.9, U - 0.4, U, 'liso', GRISC);
  caja(X0, X1, 10.85, 11.25, U - 0.5, U + 0.1, 'liso', 0x8f9398);
  caja(X0, X1, 11.25, 11.32, U - 0.55, U + 0.2, 'metal', 0x6d7176);
  caja(X0, X0 + 0.15, 8.9, 10.85, U - 0.4, U, 'liso', GRISC);
  caja(X1 - 0.15, X1, 8.9, 10.85, U - 0.4, U, 'liso', GRISC);
  caja(X0 + 0.15, X1 - 0.15, 8.9, 10.85, U - 0.2, U, 'metal', CAFE);
  for (let i = 0; i < 40; i++) {
    const x = X0 + 0.18 + i * 0.158;
    pano('frente', x, x + 0.07, 8.9, 10.85, U - 0.21, 'metal', i % 3 ? 0x7a6858 : 0x86705c);
  }
  caja(1.75, 4.95, 9.1, 10.65, U - 0.27, U - 0.2, 'metal', CAFE);
  aviso('frente', 1.75, 4.95, 9.1, 10.65, U - 0.28, 'La Chula', { fondo: CAFE, tinta: 0xd8b45c });

  // ---------- Left side ----------
  for (let i = 0; i < 24; i++) caja(0.03, X0, 0.3 + i * 0.148, 0.38 + i * 0.148, F, U, 'metal', 0x34363a);
  for (let i = 0; i < 5; i++) caja(0.01, X0, 0, 3.9, F + i * 1.18, F + 0.08 + i * 1.18, 'metal', NEGRO);
  const PX = 0.05;
  for (const z of [5.05, 8.2, 11.4, 14.6, 17.86]) caja(0.03, X0, 0, 10.2, z, z + 0.14, 'metal', 0x8c9196);
  for (const y of [4.0, 7.1, 9.2]) caja(0.03, X0, y, y + 0.12, U, 18, 'metal', 0x8c9196);
  const diag = (z0, y0, z1, y1) => cuad([PX, y0, z0], [PX, y0 + 0.14, z0], [PX, y1 + 0.14, z1], [PX, y1, z1], 'metal', 0x8c9196);
  for (let i = 0; i < 4; i++) {
    const a = 5.15 + i * 3.2, b = a + 3.1;
    diag(a, 4.1, b, 7.0);
    if (i % 2) diag(a, 7.2, b, 9.1); else diag(a, 9.1, b, 7.2);
  }
  caja(0.03, X0, 9.5, 10.05, 6.2, 7.9, 'metal', 0x5d6267);
  for (let i = 0; i < 5; i++) caja(0.01, 0.04, 9.54 + i * 0.1, 9.59 + i * 0.1, 6.25, 7.85, 'metal', 0x92979b);

  // ---------- Right side ----------
  for (let i = 0; i < 12; i++) {
    const y = 4.2 + i * 0.26;
    caja(X1, 8.25, y, y + 0.05, U - 0.02, U, 'metal', 0x6d7276);
    caja(8.25, 9.35, y, y + 0.05, 6.42, 6.45, 'metal', 0x6d7276);
  }
  ventana('der', 8, 9.6, 8.1, 9.2, X1, { vidrio: VID, marco: OSC, nx: 2 });
  ventana('der', 12, 13.6, 8.1, 9.2, X1, { vidrio: VID, marco: OSC, nx: 2 });
  caja(X1, 9.4, 7.4, 7.52, 6.45, 18, 'metal', 0x6a6e72);
  caja(X1, 8.28, 7.4, 7.52, U, 6.45, 'metal', 0x6a6e72);

  // ---------- Rear volume: parapet, skylights, equipment ----------
  caja(X0, X0 + 0.15, 7.0, 7.35, 18, 35.7, 'concreto', 0x8f8d87);
  caja(9.2, 9.35, 7.0, 7.35, 18, 35.7, 'concreto', 0x8f8d87);
  caja(X0, 9.35, 7.0, 7.35, 35.55, 35.7, 'concreto', 0x8f8d87);
  techo(X0 + 0.15, 9.2, 18, 35.55, 7.02, 'concreto', 0x77766f);
  for (const z of [21, 25.5, 30]) {
    caja(3.2, 6.2, 7.0, 7.3, z, z + 1.8, 'metal', 0x6d7175);
    techo(3.3, 6.1, z + 0.1, z + 1.7, 7.32, 'vidrio', 0x7b8f98);
  }
  caja(7.2, 8.5, 7.0, 8.0, 22, 23.4, 'metal', 0x9b9ea0);
  caja(1.0, 1.9, 7.0, 7.9, 28, 29, 'metal', 0x9b9ea0);

  // back facades
  rejilla(0.5, 8.9, 4.0, 6.5, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a + 0.3, b - 0.3, 4.5, 6.0, 35.7, { vidrio: 0x4a585e, marco: OSC, nx: 2 });
  });
  ventana('fondo', 0.8, 2.6, 1.0, 2.5, 35.7, { vidrio: 0x4a585e, marco: OSC, nx: 2 });
  ventana('fondo', 6.6, 8.4, 1.0, 2.5, 35.7, { vidrio: 0x4a585e, marco: OSC, nx: 2 });
  caja(4.0, 5.2, 0, 2.4, 35.7, 35.76, 'metal', 0x3d4043);
  ventana('fondo', 1.2, 3.0, 8.0, 9.4, 18, { vidrio: 0x4a585e, marco: OSC, nx: 2 });
  ventana('fondo', 3.9, 5.7, 8.0, 9.4, 18, { vidrio: 0x4a585e, marco: OSC, nx: 2 });
}
