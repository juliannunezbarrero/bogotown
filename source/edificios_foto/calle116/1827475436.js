export const medidas = { ancho: 13.1, fondo: 34.2, alto: 11.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc3c7c4, PANEL = 0xb4c1c3, PERFIL = 0xaeb6b9, JUNTA = 0x858c8d;
  const VIDRIO = 0x5a6b76, VOSCURO = 0x35424a, MARRON = 0x43291f, MARRON2 = 0x2e1b15;
  const AZUL = 0x2f7fd0, AMARILLO = 0xf0be22, TOLDO = 0xb9b0a2, NEGRO = 0x2b2d31;
  const X = 12.9;      // right wall plane
  const XG = 9.4;      // right end of the glazed volume
  const F = 0.1;       // main facade plane
  const R = 1.5;       // recessed entrance plane

  // ---------- MASSING ----------
  caja(0, XG, 0, 3.0, 0.5, 12, 'liso', 0x77797a);
  caja(0, XG, 3.0, 10.0, F, 12, 'liso', GRIS);
  caja(XG, X, 0, 10.0, R, 12, 'liso', GRIS);
  caja(XG, X, 8.4, 10.0, F, R, 'liso', 0xd6cfc2);
  caja(0, X, 0, 10.9, 12, 32.6, 'concreto', GRIS);
  caja(0, 6, 0, 10.9, 32.6, 34.2, 'concreto', GRIS);

  // ---------- ROOF ----------
  caja(0, X, 10.0, 10.4, F, F + 0.2, 'liso', PANEL);
  caja(0, 0.2, 10.0, 10.4, F + 0.2, 12, 'liso', GRIS);
  caja(X - 0.2, X, 10.0, 10.4, F + 0.2, 12, 'liso', GRIS);
  techo(0.2, X - 0.2, F + 0.2, 12, 10.02, 'concreto', 0x8b8d8a);
  caja(0, X, 10.9, 11.2, 12, 12.2, 'concreto', GRIS);
  caja(0, 0.2, 10.9, 11.2, 12.2, 34.2, 'concreto', GRIS);
  caja(X - 0.2, X, 10.9, 11.2, 12.2, 32.6, 'concreto', GRIS);
  caja(6, X - 0.2, 10.9, 11.2, 32.4, 32.6, 'concreto', GRIS);
  caja(0.2, 6, 10.9, 11.2, 34.0, 34.2, 'concreto', GRIS);
  techo(0.2, X - 0.2, 12.2, 32.4, 10.92, 'concreto', 0x858783);
  caja(3, 5, 10.9, 11.6, 17, 19, 'metal', 0x9da3a5);
  caja(7.5, 9, 10.9, 11.5, 22, 24, 'metal', 0xa5aaab);
  caja(3, 5.2, 10.9, 11.6, 27, 30, 'concreto', 0xb0b1ad);

  // ---------- UPPER CURTAIN WALL ----------
  const filas = [4.3, 5.15, 6.0, 6.8, 7.6, 8.4, 8.9];
  const cols = [0.12, 3.2, 6.3, XG];
  for (let j = 0; j < filas.length - 1; j++) {
    for (let i = 0; i < 3; i++) {
      ventana('frente', cols[i], cols[i + 1], filas[j], filas[j + 1], F,
        {vidrio: j === 1 ? 0x6b7a83 : VIDRIO, marco: PERFIL, grosor: 0.045, saliente: 0.05});
    }
    // glazed return towards the recessed entrance
    if (j < 5) ventana('der', F + 0.03, R - 0.06, filas[j], filas[j + 1], XG,
      {vidrio: 0x71828a, marco: PERFIL, grosor: 0.05, saliente: 0.04});
  }
  ventana('der', F + 0.03, R - 0.06, 3.05, 4.3, XG,
    {vidrio: VOSCURO, marco: PERFIL, grosor: 0.05, saliente: 0.04});
  caja(0, 0.12, 3.0, 10.4, F - 0.08, F, 'metal', 0xc5cacb);
  caja(XG - 0.05, XG + 0.06, 3.0, 8.4, F - 0.07, F + 0.05, 'metal', 0xc5cacb);

  // ---------- TOP BAND: pale translucent panels over the full width ----------
  pano('frente', 0.12, XG, 8.9, 10.4, F - 0.02, 'liso', PANEL);
  pano('frente', XG, X, 8.4, 10.4, F - 0.02, 'liso', PANEL);
  for (const x of [3.2, 6.3, XG, 11.15]) {
    caja(x - 0.025, x + 0.025, x > 9 ? 8.4 : 8.9, 10.4, F - 0.06, F, 'metal', JUNTA);
  }
  for (const y of [8.92, 9.35]) caja(0, X, y - 0.025, y + 0.025, F - 0.06, F, 'metal', JUNTA);
  caja(0, X, 10.36, 10.44, F - 0.08, F + 0.22, 'metal', 0x9ca3a4);
  caja(XG, X, 8.36, 8.44, F - 0.06, F + 0.04, 'metal', PERFIL);
  // soffit downlights
  for (const x of [10.5, 11.9]) caja(x - 0.12, x + 0.12, 8.37, 8.4, 0.7, 0.94, 'liso', 0xf5f0dc);

  // ---------- MAIN SIGN ----------
  caja(0, 9.3, 3.0, 4.3, -0.15, F, 'liso', AMARILLO);
  cuad([1.9, 3.03, -0.17], [9.2, 3.03, -0.17], [8.2, 4.27, -0.17], [3.1, 4.27, -0.17], 'liso', AZUL);
  aviso('frente', 4.0, 7.4, 3.45, 4.2, -0.19, 'mercado', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 5.6, 7.4, 3.1, 3.43, -0.19, 'Colsubsidio', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.95, 1.75, 3.4, 3.95, -0.19, '<m', {fondo: AZUL, tinta: 0xffffff});
  cuad([0.7, 3.67, -0.18], [0.95, 3.4, -0.18], [0.95, 3.95, -0.18], [0.7, 3.68, -0.18], 'liso', AZUL);
  cuad([1.75, 3.4, -0.18], [2.0, 3.67, -0.18], [2.0, 3.68, -0.18], [1.75, 3.95, -0.18], 'liso', AZUL);
  caja(0, 9.35, 4.28, 4.34, -0.17, F, 'metal', PERFIL);
  caja(0, 9.35, 2.95, 3.02, -0.17, F, 'metal', PERFIL);

  // ---------- GROUND FLOOR, LEFT: glazing, awning, terrace ----------
  rejilla(0.1, 7.6, 0.1, 2.95, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: VOSCURO, marco: 0x73797b, grosor: 0.06, ny: 2});
  });
  ventana('frente', 7.65, 9.35, 0.1, 2.95, 0.5, {vidrio: 0x46545b, marco: PERFIL, nx: 2, ny: 3});
  ventana('der', 0.55, 1.42, 0.1, 2.95, XG, {vidrio: 0x46545b, marco: PERFIL, saliente: 0.04, ny: 3});
  caja(8.55, 8.95, 0, 3.0, 0.12, 0.5, 'liso', 0xc9c8c0);
  caja(0, 0.2, 0, 3.0, F, 0.5, 'liso', 0xb9bbb8);

  const T0 = 0.03, T1 = 7.7;
  cuad([T0, 2.5, -1.4], [T1, 2.5, -1.4], [T1, 2.98, -0.14], [T0, 2.98, -0.14], 'liso', TOLDO);
  cuad([T0, 2.2, -1.4], [T1, 2.2, -1.4], [T1, 2.5, -1.4], [T0, 2.5, -1.4], 'liso', 0xa69d90);
  for (const x of [T0, T1]) {
    cuad([x, 2.2, -1.4], [x, 2.5, -1.4], [x, 2.98, -0.14], [x, 2.68, -0.14], 'liso', 0x9c9387);
  }
  for (const x of [0.15, 3.8, 7.5]) {
    caja(x - 0.04, x + 0.04, 0, 2.5, -1.39, -1.31, 'metal', 0xc4c6c4);
    caja(x - 0.03, x + 0.03, 2.4, 2.48, -1.35, 0.5, 'metal', 0x9a9d9d);
  }
  // dark terrace enclosure
  caja(0.03, 7.7, 0, 0.95, -1.3, -1.22, 'liso', NEGRO);
  caja(7.62, 7.7, 0, 0.95, -1.22, -0.2, 'liso', NEGRO);
  for (let i = 0; i <= 8; i++) {
    const x = 0.06 + i * 0.94;
    caja(x, x + 0.06, 0, 1.0, -1.34, -1.3, 'metal', 0x44474c);
  }
  baranda('frente', 7.75, 9.35, 0, -0.1, {alto: 0.95, color: 0xb5babb, cada: 0.8});
  caja(7.75, 9.35, 0.48, 0.52, -0.12, -0.08, 'metal', 0xb5babb);

  // ---------- RECESSED ENTRANCE ----------
  caja(XG, X, 3.0, 8.4, R - 0.05, R, 'liso', MARRON);
  for (const y of [4.1, 5.2, 6.3, 7.4]) pano('frente', XG, X, y - 0.012, y + 0.012, R - 0.06, 'liso', MARRON2);
  pano('frente', 11.14, 11.165, 3.0, 8.4, R - 0.06, 'liso', MARRON2);
  aviso('frente', 10.85, 11.5, 3.03, 3.28, R - 0.08, '16-27', {fondo: 0x1f3a30, tinta: 0xffffff});
  caja(XG, X, 2.9, 3.0, R - 0.1, R, 'metal', 0xc3c8c8);
  ventana('frente', 9.45, 10.15, 0.05, 2.35, R, {vidrio: VIDRIO, marco: 0xc3c8c8, ny: 3});
  ventana('frente', 10.15, 11.0, 0.03, 2.35, R, {vidrio: 0x62737b, marco: 0xd3d6d5, grosor: 0.09, saliente: 0.08});
  ventana('frente', 11.0, 11.85, 0.03, 2.35, R, {vidrio: 0x62737b, marco: 0xd3d6d5, grosor: 0.09, saliente: 0.08});
  ventana('frente', 11.85, 12.65, 0.05, 2.35, R, {vidrio: VIDRIO, marco: 0xc3c8c8, ny: 2});
  ventana('frente', 9.45, 12.65, 2.35, 2.9, R, {vidrio: VIDRIO, marco: 0xc3c8c8, nx: 4});
  caja(12.65, X, 0, 3.0, R - 0.12, R, 'liso', 0xd0d0c9);
  for (const x of [10.96, 11.04]) caja(x - 0.015, x + 0.015, 0.8, 1.5, R - 0.14, R - 0.05, 'metal', 0xe0e2e2);
  // posters
  pano('frente', 10.33, 10.78, 0.9, 1.55, R - 0.04, 'liso', 0x2467b8);
  pano('frente', 10.4, 10.71, 1.2, 1.42, R - 0.05, 'liso', 0xe9eef2);
  pano('frente', 11.18, 11.66, 0.8, 1.35, R - 0.04, 'liso', 0x2467b8);
  pano('frente', 11.18, 11.66, 1.38, 1.8, R - 0.04, 'liso', 0xdfe6ea);
  pano('frente', 12.0, 12.5, 1.25, 1.75, R - 0.04, 'liso', 0x2467b8);
  pano('frente', 12.08, 12.42, 1.42, 1.6, R - 0.05, 'liso', 0xf0c93a);

  // ---------- RIGHT SIDE ----------
  // brown cladding wraps the corner, over a glazed ground floor
  caja(X, X + 0.05, 3.0, 8.4, R - 0.05, 6.5, 'liso', MARRON);
  for (const y of [4.1, 5.2, 6.3, 7.4]) pano('der', R, 6.5, y - 0.012, y + 0.012, X + 0.06, 'liso', MARRON2);
  for (const z of [3.15, 4.8]) pano('der', z - 0.012, z + 0.012, 3.0, 8.4, X + 0.06, 'liso', MARRON2);
  rejilla(1.6, 6.5, 0.1, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X, {vidrio: VIDRIO, marco: 0xc3c8c8, ny: 3});
  });
  caja(X, X + 0.08, 2.9, 3.0, R, 6.5, 'metal', 0xc3c8c8);
  // vertical window strip
  rejilla(6.6, 7.6, 3.0, 8.4, 1, 6, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X, {vidrio: VIDRIO, marco: PERFIL, grosor: 0.05});
  });
  // top band and high side sign
  pano('der', F, 7.8, 8.4, 10.4, X + 0.01, 'liso', PANEL);
  for (const z of [1.5, 3.6, 5.7, 7.8]) pano('der', z - 0.02, z + 0.02, 8.4, 10.4, X + 0.02, 'metal', JUNTA);
  caja(X, X + 0.1, 9.05, 10.35, 0.3, 6.5, 'liso', AMARILLO);
  const S = X + 0.12;
  cuad([S, 9.08, 0.9], [S, 9.08, 6.4], [S, 10.32, 5.4], [S, 10.32, 1.7], 'liso', AZUL);
  aviso('der', 2.0, 5.0, 9.5, 10.25, S + 0.02, 'mercado', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 3.3, 5.0, 9.13, 9.46, S + 0.02, 'Colsubsidio', {fondo: AZUL, tinta: 0xffffff});
  // horizontal low window bands
  rejilla(8.2, 11.8, 0.9, 3.9, 2, 4, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X, {vidrio: 0x7b8789, marco: PERFIL, grosor: 0.06});
  });
  // large pale panel joints
  for (let y = 1.2; y < 10.8; y += 1.2) {
    pano('der', 12, 32.6, y - 0.012, y + 0.012, X + 0.01, 'liso', JUNTA);
    if (y > 4 && y < 10) pano('der', 7.8, 12, y - 0.012, y + 0.012, X + 0.012, 'liso', JUNTA);
  }
  for (let z = 12; z < 32; z += 2.55) pano('der', z - 0.012, z + 0.012, 0, 10.9, X + 0.01, 'liso', JUNTA);
  pano('der', 9.9, 9.925, 3.95, 10.0, X + 0.012, 'liso', JUNTA);
  caja(X, X + 0.08, 0, 10.9, 11.85, 12.1, 'concreto', 0xd0d1cc);
  caja(X - 0.22, X + 0.06, 11.18, 11.24, 12, 32.6, 'metal', 0x9ca3a4);

  // ---------- LEFT SIDE: blank party wall ----------
  for (const y of [3.0, 6.2, 9.4]) pano('izq', 0.5, 34.2, y - 0.02, y + 0.02, -0.01, 'liso', 0xa0a39f);
  for (let z = 6; z < 34; z += 5.6) pano('izq', z - 0.015, z + 0.015, 0, 10.0, -0.01, 'liso', 0xa0a39f);

  // ---------- BACK ----------
  for (const y of [4.4, 7.6]) {
    rejilla(0.6, 5.4, y, y + 1.5, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 34.2, {vidrio: VIDRIO, marco: PERFIL, nx: 2});
    }, {margenX: 0.25});
    rejilla(6.6, 12.4, y, y + 1.5, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 32.6, {vidrio: VIDRIO, marco: PERFIL, nx: 2});
    }, {margenX: 0.25});
  }
  caja(7.2, 10.2, 0, 2.9, 32.6, 32.66, 'metal', 0x7d8485);
  for (let y = 0.4; y < 2.8; y += 0.4) pano('fondo', 7.2, 10.2, y - 0.015, y + 0.015, 32.67, 'liso', 0x5f6667);
  caja(11.2, 12.2, 0, 2.2, 32.6, 32.66, 'metal', 0x5f6769);
}
