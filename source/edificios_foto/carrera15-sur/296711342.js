export const medidas = { ancho: 10, fondo: 16.3, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b303d, AZUL2 = 0x232732, NEGRO = 0x17191d, CREMA = 0xcfcbbd;
  const GRIS = 0x8d8f90, MARCO = 0x24272c, ALU = 0x9a9ea0, VID = 0xa9b5b9, VOSC = 0x26302f;
  const X = 1.75; // junction between the stair strip and the main body

  // ---------- Massing ----------
  caja(X, 10, 0, 3.1, 1.3, 16.3, 'liso', 0x3a3b3d);          // ground floor, recessed shopfront
  caja(X, 10, 3.0, 10.6, 0, 13.8, 'liso', AZUL);             // main body, floors 2 to 4
  caja(0, X, 0, 10.7, 0.8, 13.8, 'liso', AZUL2);             // recessed stair strip
  caja(0, X, 0, 3.1, 13.8, 16.3, 'liso', 0x3a3b3d);          // rear ground floor
  caja(0, 10, 10.5, 12.85, 2.1, 12.6, 'liso', 0x2a2c33);     // set-back attic
  caja(0, 10, 12.85, 13, 1.85, 12.8, 'metal', 0x202227);     // attic roof edge
  techo(0.15, 9.85, 2.0, 12.65, 13, 'concreto', 0x6b6c6c);
  techo(X + 0.1, 9.9, 0.1, 2.05, 10.61, 'concreto', 0x77736c);
  techo(0.1, 9.9, 12.85, 13.7, 10.71, 'concreto', 0x77736c);
  techo(0.1, 9.9, 13.9, 16.2, 3.11, 'concreto', 0x77736c);

  // Terrace edge and railing
  caja(X, 10, 10.5, 10.78, -0.08, 0.14, 'liso', 0x1f222a);
  baranda('frente', X + 0.05, 9.95, 10.78, 0.05, {alto: 0.95, color: 0x25272b, cada: 0.45});
  baranda('izq', 0.05, 2.1, 10.6, X + 0.08, {alto: 1.1, color: 0x25272b, cada: 0.45});
  baranda('der', 0.05, 2.1, 10.6, 9.92, {alto: 1.1, color: 0x25272b, cada: 0.45});

  // Attic windows
  ventana('frente', 0.3, 2.3, 11.35, 12.45, 2.1, {vidrio: 0x9da5a7, marco: 0xb5b8b8, nx: 2});
  for (let i = 0; i < 6; i++)
    caja(0.38, 2.22, 11.47 + i * 0.16, 11.5 + i * 0.16, 2.03, 2.11, 'metal', 0xc0c3c3);
  ventana('frente', 3.2, 5.8, 10.95, 12.45, 2.1, {vidrio: 0x7e8b91, marco: MARCO, nx: 3});
  ventana('frente', 6.6, 9.4, 10.95, 12.45, 2.1, {vidrio: 0x7e8b91, marco: MARCO, nx: 3});

  // ---------- Main facade windows ----------
  const barras = (a0, a1, y0, y1, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.015, x + 0.015, y0, y1, -0.09, 0.01, 'metal', 0x15171a);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      caja(a0, a1, y - 0.015, y + 0.015, -0.085, 0.01, 'metal', 0x15171a);
    }
  };

  // Group of panes sharing one frame, given its vertical divisions
  const grupo = (cortes, y0, y1, color) => {
    for (let i = 0; i < cortes.length - 1; i++)
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, 0, {vidrio: color, marco: MARCO, grosor: 0.05});
    caja(cortes[0] - 0.05, cortes[cortes.length - 1] + 0.05, y0 - 0.09, y0, -0.12, 0.02, 'liso', 0x4a4e57);
  };

  // Floor 2: transom band above, security bars on the narrow panes
  grupo([2.05, 2.65, 5.45, 6.1], 3.55, 4.95, VID);
  grupo([6.5, 9.0, 9.85], 3.55, 4.95, VID);
  ventana('frente', 2.05, 6.1, 4.95, 5.32, 0, {vidrio: 0x6d777b, marco: MARCO, grosor: 0.05, nx: 9});
  ventana('frente', 6.5, 9.85, 4.95, 5.32, 0, {vidrio: 0x6d777b, marco: MARCO, grosor: 0.05, nx: 7});
  barras(2.1, 2.62, 3.6, 4.92, 5);
  barras(5.48, 6.05, 3.6, 4.92, 5);

  // Floor 3: wide panes with narrow side panes
  grupo([2.15, 2.75, 5.4, 6.1], 6.2, 7.85, 0xb4bcbb);
  grupo([6.5, 9.0, 9.7], 6.2, 7.85, 0xa3b1b7);
  for (const [a, b] of [[2.15, 6.1], [6.5, 9.7]])
    caja(a, b, 7.55, 7.6, -0.07, 0.01, 'metal', MARCO);

  // Floor 4
  grupo([2.15, 2.65, 5.4, 6.1], 8.75, 10.2, 0xa8b1b2);
  grupo([6.5, 9.0, 9.7], 8.75, 10.2, 0xa8b1b2);
  barras(2.2, 2.62, 8.8, 10.15, 3);
  for (let i = 1; i < 6; i++)
    caja(2.7, 5.35, 8.75 + i * 0.24, 8.77 + i * 0.24, -0.05, 0.01, 'metal', 0x858c8e);

  // Pale edge on the right end of the facade
  caja(9.88, 10, 3.0, 10.5, -0.04, 0.3, 'concreto', 0x9b9a96);

  // ---------- Stair strip ----------
  ventana('frente', 0.4, 1.4, 3.75, 5.65, 0.8, {vidrio: 0x8f9b9e, marco: MARCO, ny: 2});
  ventana('frente', 0.4, 1.4, 5.75, 7.35, 0.8, {vidrio: 0xaab3b3, marco: MARCO});
  ventana('frente', 0.4, 1.4, 7.45, 9.95, 0.8, {vidrio: 0x7f8b90, marco: MARCO, ny: 2});
  aviso('frente', 0.55, 1.25, 6.15, 6.6, 0.72, 'APPENDIX', {fondo: 0xe9e4e4, tinta: 0xb5486a});
  caja(0, X, 10.3, 10.78, 0.7, 0.9, 'liso', 0x1f222a);
  caja(0, 0.12, 0, 10.4, 0.7, 0.85, 'liso', 0x3a3f4a);

  // Arched double door
  const cx = 0.9, R = 0.7, ys = 2.15, zp = 0.76, N = 12;
  pano('frente', cx - R, cx + R, 0, ys, 0.77, 'liso', 0x1b2624);
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const r2 = R + 0.09;
    cuad([cx, ys, zp], [cx + R * c0, ys + R * s0, zp],
         [cx + R * (c0 + c1) / 2, ys + R * (s0 + s1) / 2, zp],
         [cx + R * c1, ys + R * s1, zp], 'vidrio', 0x2c4640);
    cuad([cx + R * c0, ys + R * s0, 0.74], [cx + r2 * c0, ys + r2 * s0, 0.74],
         [cx + r2 * c1, ys + r2 * s1, 0.74], [cx + R * c1, ys + R * s1, 0.74], 'metal', 0x111416);
  }
  caja(cx - R - 0.09, cx - R, 0, ys, 0.72, 0.82, 'metal', 0x111416);
  caja(cx + R, cx + R + 0.09, 0, ys, 0.72, 0.82, 'metal', 0x111416);
  caja(cx - R, cx + R, ys - 0.05, ys + 0.04, 0.71, 0.82, 'metal', 0x111416);
  for (const [a, b] of [[cx - R + 0.04, cx - 0.03], [cx + 0.03, cx + R - 0.04]]) {
    ventana('frente', a, b, 0.75, 2.05, 0.77, {vidrio: 0x34544b, marco: 0x15201e, nx: 2, ny: 3});
    caja(a + 0.06, b - 0.06, 0.12, 0.65, 0.73, 0.78, 'liso', 0x22312e);
  }
  caja(cx - 0.09, cx - 0.06, 0.95, 1.35, 0.67, 0.78, 'metal', 0xb09a5a);
  caja(cx + 0.06, cx + 0.09, 0.95, 1.35, 0.67, 0.78, 'metal', 0xb09a5a);
  caja(0.55, 1.25, 2.95, 3.28, 0.7, 0.81, 'liso', 0x27201c);
  pano('frente', 0.58, 1.22, 2.98, 3.25, 0.69, 'liso', 0xd5622d);
  cuad([0.7, 3.03, 0.68], [1.1, 3.03, 0.68], [0.98, 3.17, 0.68], [0.84, 3.2, 0.68], 'liso', 0x2a1a14);

  // ---------- Subway shopfront ----------
  caja(X, 2.15, 0, 3.0, 0, 1.3, 'liso', CREMA);
  caja(6.05, 6.35, 0, 3.0, 0, 1.3, 'liso', 0x55575a);
  caja(9.75, 10, 0, 3.0, 0, 1.3, 'concreto', GRIS);
  caja(X, 6.35, 2.4, 3.22, -0.16, 0.1, 'liso', CREMA);
  aviso('frente', 2.3, 4.05, 2.47, 3.15, -0.18, 'SUB', {fondo: CREMA, tinta: 0xd9a90f});
  aviso('frente', 4.05, 5.9, 2.47, 3.15, -0.18, 'WAY', {fondo: CREMA, tinta: 0x3f9a35});

  // Glazed left bay and dark open entrance
  caja(2.15, 3.45, 0, 0.45, 0.3, 1.3, 'liso', 0x3c4a3e);
  ventana('frente', 2.15, 3.45, 0.45, 2.4, 0.4, {vidrio: VOSC, marco: MARCO, nx: 2});
  caja(2.15, 3.45, 0.45, 2.4, 0.4, 1.3, 'liso', NEGRO);
  pano('frente', 3.45, 6.05, 0, 2.95, 1.27, 'liso', NEGRO);
  ventana('frente', 3.5, 4.75, 0.05, 2.4, 1.26, {vidrio: VOSC, marco: 0x3b4440, nx: 2});
  ventana('frente', 4.75, 6.0, 0.05, 2.4, 1.26, {vidrio: VOSC, marco: 0x3b4440});
  caja(4.8, 5.75, 1.95, 2.28, 1.05, 1.28, 'liso', 0x1a1a1a);
  aviso('frente', 4.84, 5.71, 1.98, 2.25, 1.03, 'ABIERTO', {fondo: 0x1a1a1a, tinta: 0xe5482f});
  pano('frente', 5.0, 5.6, 1.0, 1.8, 1.17, 'liso', 0x3f7a3a);
  for (let i = 0; i < 3; i++)
    pano('frente', 5.06, 5.54, 1.07 + i * 0.24, 1.24 + i * 0.24, 1.15, 'liso', i % 2 ? 0xe0b53a : 0xd8d2bd);

  // Right-hand unit: dark recessed entrance under a flat canopy
  pano('frente', 6.35, 9.75, 0, 2.95, 1.27, 'liso', 0x1c1c1e);
  ventana('frente', 6.45, 8.25, 0.5, 2.5, 1.26, {vidrio: 0x2a3032, marco: MARCO, nx: 3});
  caja(6.35, 8.3, 0, 0.45, 0.7, 1.3, 'concreto', 0x5b5650);
  ventana('frente', 8.45, 9.65, 0.03, 2.5, 1.26, {vidrio: 0x202527, marco: 0x0f1012, nx: 2, ny: 3});
  caja(6.3, 10, 2.72, 2.84, -1.2, 0.1, 'metal', 0x4a4b4c);
  caja(6.3, 10, 2.84, 2.96, -1.24, -1.12, 'metal', 0x8b8c8a);
  inclinado(6.3, 10, 2.94, -1.15, 3.2, 0, 'metal', 0x3a3c3e);
  for (let i = 0; i < 5; i++) {
    const x = 6.35 + i * 0.89;
    caja(x, x + 0.05, 2.64, 2.73, -1.18, 0.05, 'metal', 0x2a2b2d);
  }

  // Ground-floor base trims
  caja(X, 2.17, 0, 0.18, -0.03, 0.2, 'liso', 0x55575a);
  caja(6.03, 6.37, 0, 0.18, -0.03, 0.2, 'liso', 0x3a3b3d);

  // ---------- Side party walls ----------
  for (const y of [3.05, 5.75, 8.4]) {
    pano('der', 0.3, 13.8, y, y + 0.16, 10, 'concreto', 0x55575c);
    pano('izq', 0.9, 13.8, y, y + 0.16, 0, 'concreto', 0x45474d);
  }

  // ---------- Rear ----------
  for (const y of [3.95, 6.5, 9.0])
    rejilla(0.5, 9.5, y, y + 1.35, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 13.8, {vidrio: 0x87949a, marco: MARCO, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.2, 4.2, 11.1, 12.4, 12.6, {vidrio: 0x87949a, marco: MARCO, nx: 3});
  ventana('fondo', 5.8, 8.8, 11.1, 12.4, 12.6, {vidrio: 0x87949a, marco: MARCO, nx: 3});
  baranda('fondo', 0.1, 9.9, 3.1, 16.2, {alto: 1, color: 0x25272b, cada: 0.5});
  pano('fondo', 1.2, 2.2, 0, 2.2, 16.3, 'metal', 0x4d5254);
  pano('fondo', 4.0, 8.5, 1.1, 2.3, 16.3, 'vidrio', 0x5d696d);

  // Rooftop stair head/tank, kept below the attic roof line
  caja(6.8, 8.8, 10.6, 12.2, 12.6, 13.6, 'concreto', 0x6f7070);
}
