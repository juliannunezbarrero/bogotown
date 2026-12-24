export const medidas = { ancho: 16.1, fondo: 37.6, alto: 28.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87553, BR2 = 0xa96a4b, CLARO = 0xc98d6b, ROJO = 0x6e2b26;
  const VID = 0x6f7f86, VOSC = 0x3d464a, MARCO = 0x3a2f2a, NEGRO = 0x25211f;
  const N = 7, PISO = 2.8, SILL0 = 6.6, HV = 1.65;
  const F = 0.45;      // outer face of the brick bands
  const W = 0.7;       // recessed window plane
  const S = 1.45;      // shoulder plane, behind the projecting bay
  const G = 0.95;      // ground floor wall under the overhang
  const TOP = 26.0, TOP2 = 26.8;

  // ---------- main volumes ----------
  caja(0.95, 15.6, 0, TOP, S, 1.85, 'ladrillo', BR);
  caja(0.25, 15.6, 0, TOP, 1.85, 9, 'ladrillo', BR);
  caja(0.95, 15.2, 0, TOP2, 9, 36.0, 'ladrillo', BR2);
  const bloques = [[9, 13.4], [14.8, 25.6], [26.8, 36.3]];
  for (const [a, b] of bloques) {
    caja(15.2, 16.0, 0, TOP2, a, b, 'ladrillo', BR);
    caja(0.25, 0.95, 0, TOP2, a, b, 'ladrillo', BR);
  }
  caja(0.95, 15.2, 0, TOP2, 36.0, 36.3, 'ladrillo', BR);

  // ---------- projecting bay with chamfered right corner ----------
  caja(0.95, 12.805, 5.4, TOP, W, S, 'ladrillo', BR);

  function banda(y0, y1) {
    caja(0.95, 12.9, y0, y1, F, S, 'ladrillo', BR);
    cuad([12.9, y0, F], [14.1, y0, 1.5], [14.1, y1, 1.5], [12.9, y1, F], 'ladrillo', BR);
    cuad([12.9, y1, F], [14.1, y1, 1.5], [14.1, y1, 1.55], [12.9, y1, 1.55], 'ladrillo', CLARO);
    cuad([12.9, y0, F], [14.1, y0, 1.5], [14.1, y0, 1.55], [12.9, y0, 1.55], 'ladrillo', BR2);
  }
  // light strip that follows the front and the chamfer
  function cinta(y0, y1, mat, col) {
    pano('frente', 0.95, 12.9, y0, y1, F - 0.015, mat, col);
    cuad([12.9, y0, F - 0.015], [14.11, y0, 1.485], [14.11, y1, 1.485], [12.9, y1, F - 0.015], mat, col);
  }
  // quad on the recessed chamfer line, t from 0 to 1
  function chaflan(t0, t1, y0, y1, off, mat, col) {
    const px = t => 12.805 + 0.855 * t + 0.66 * off;
    const pz = t => W + 0.75 * t - 0.75 * off;
    cuad([px(t0), y0, pz(t0)], [px(t1), y0, pz(t1)], [px(t1), y1, pz(t1)], [px(t0), y1, pz(t0)], mat, col);
  }

  banda(5.4, SILL0);
  for (let k = 0; k < N; k++) {
    const y0 = SILL0 + k * PISO, y1 = y0 + HV;
    const yb = k === N - 1 ? TOP : y0 + PISO;
    banda(y1, yb);
    cinta(y0 - 0.24, y0 - 0.02, 'ladrillo', CLARO);
    cinta(y1 + 0.07, y1 + 0.29, 'ladrillo', CLARO);
    cinta(y1, y1 + 0.07, 'metal', ROJO);

    // brick piers, almost flush with the bands
    caja(0.95, 1.15, y0, y1, F + 0.06, W, 'ladrillo', BR);
    caja(7.7, 8.65, y0, y1, F + 0.06, W, 'ladrillo', BR);

    // left window: large panes plus the narrow end pane
    const v = k % 3 === 1 ? 0x9aa7a8 : VID;
    ventana('frente', 1.15, 7.2, y0, y1, W, { vidrio: v, marco: MARCO, nx: k === 0 || k === 2 ? 2 : 1, ny: 1 });
    ventana('frente', 7.2, 7.7, y0, y1, W, { vidrio: VOSC, marco: MARCO });
    // right window, turning the corner
    ventana('frente', 8.65, 9.15, y0, y1, W, { vidrio: VOSC, marco: MARCO });
    ventana('frente', 9.15, 12.78, y0, y1, W, { vidrio: VID, marco: MARCO, nx: k === 0 ? 2 : 1, ny: 1 });
    chaflan(0, 1, y0, y1, 0.02, 'vidrio', VID);
    chaflan(0, 0.07, y0, y1, 0.04, 'metal', MARCO);
    chaflan(0.92, 1, y0, y1, 0.04, 'metal', MARCO);
    chaflan(0, 1, y0, y0 + 0.07, 0.04, 'metal', MARCO);
    chaflan(0, 1, y1 - 0.07, y1, 0.04, 'metal', MARCO);
  }
  cinta(5.4, 5.62, 'ladrillo', CLARO);
  cinta(TOP - 0.12, TOP, 'metal', ROJO);

  // ---------- ground floor ----------
  caja(0.95, 1.35, 0, 2.6, G, S, 'ladrillo', BR2);
  caja(5.2, 13.4, 0, 2.6, G, S, 'ladrillo', BR);
  caja(0.95, 13.4, 2.6, 3.7, G, S, 'ladrillo', BR);
  caja(0.95, 1.9, 3.7, 5.4, G, S, 'ladrillo', BR2);
  caja(2.6, 13.4, 3.7, 5.4, G, S, 'ladrillo', BR);
  pano('frente', 1.9, 2.6, 3.7, 5.4, S - 0.02, 'vidrio', VOSC);

  // garage door with horizontal slats
  pano('frente', 1.35, 5.2, 0, 2.6, S - 0.02, 'metal', NEGRO);
  for (let i = 0; i < 10; i++) {
    caja(1.35, 5.2, 0.06 + i * 0.255, 0.23 + i * 0.255, S - 0.1, S, 'metal', 0x352c28);
  }
  caja(3.23, 3.31, 0, 2.6, S - 0.13, S, 'metal', NEGRO);
  aviso('frente', 3.5, 4.2, 1.85, 2.2, S - 0.14, 'GARAJE', { fondo: 0xe8e6e0, tinta: 0x222222 });

  // lobby windows
  ventana('frente', 2.6, 4.5, 3.85, 5.25, G, { vidrio: VOSC, marco: MARCO });
  ventana('frente', 4.5, 6.2, 3.85, 5.25, G, { vidrio: VOSC, marco: MARCO });
  ventana('frente', 9.4, 13.1, 3.7, 5.25, G, { vidrio: VOSC, marco: MARCO, nx: 3, ny: 1 });

  // name, address and small wall lamp
  aviso('frente', 6.6, 8.7, 4.05, 4.45, G - 0.02, 'ALPINO', { fondo: BR, tinta: 0x1c1a19 });
  aviso('frente', 6.6, 9.1, 3.75, 3.98, G - 0.02, 'CALLE 85 Nº 10-41', { fondo: BR, tinta: 0x1c1a19 });
  caja(6.8, 7.15, 4.7, 5.1, G - 0.07, G, 'metal', 0x3a2c25);

  // semi-basement openings
  ventana('frente', 10.5, 13.0, 1.75, 2.45, G, { vidrio: VOSC, marco: NEGRO, nx: 5, ny: 1 });
  pano('frente', 10.4, 13.0, 0.3, 1.4, G - 0.015, 'metal', 0x3b3c3e);

  // brick planter with clipped hedge
  caja(5.2, 10.3, 0, 2.0, 0.4, G, 'ladrillo', BR2);
  caja(5.2, 10.3, 2.0, 2.1, 0.37, G, 'ladrillo', CLARO);
  caja(5.3, 10.2, 2.1, 2.5, 0.42, G, 'liso', 0x8f9f35);
  pano('frente', 8.8, 10.2, 0.5, 1.6, 0.385, 'metal', 0x3b3c3e);

  // side entrance in the shoulder wall
  ventana('frente', 14.3, 15.3, 0, 2.3, S, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1 });
  caja(14.15, 15.45, 2.35, 2.5, S - 0.04, S, 'concreto', 0xa79a8c);

  // ---------- side facades ----------
  const oscuro = { vidrio: VOSC, marco: MARCO };
  for (let k = 0; k < N; k++) {
    const y0 = SILL0 + k * PISO, y1 = y0 + 1.5;
    // right side, front block
    ventana('der', 2.9, 3.85, y0, y1, 15.6, { vidrio: VID, marco: MARCO });
    ventana('der', 5.5, 7.5, y0, y1, 15.6, { vidrio: VID, marco: MARCO });
    // right side, rear blocks
    ventana('der', 9.9, 12.6, y0, y1, 16.0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('der', 13.7, 14.5, y0, y1, 15.2, oscuro);
    ventana('der', 15.4, 21.2, y0, y1, 16.0, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
    ventana('der', 22.0, 25.0, y0, y1, 16.0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('der', 25.8, 26.6, y0, y1, 15.2, oscuro);
    ventana('der', 27.8, 30.6, y0, y1, 16.0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('der', 32.4, 34.6, y0, y1, 16.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    // left side: quieter version of the same rhythm
    ventana('izq', 5.5, 7.3, y0, y1, 0.25, { vidrio: VID, marco: MARCO });
    ventana('izq', 10.2, 12.4, y0, y1, 0.25, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 13.7, 14.5, y0, y1, 0.95, oscuro);
    ventana('izq', 16.4, 20.0, y0, y1, 0.25, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('izq', 25.8, 26.6, y0, y1, 0.95, oscuro);
    ventana('izq', 28.4, 31.4, y0, y1, 0.25, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    // back
    ventana('fondo', 1.5, 5.6, y0, y1, 36.3, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', 7.4, 8.8, y0, y1, 36.3, oscuro);
    ventana('fondo', 10.6, 14.7, y0, y1, 36.3, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }
  // first level above the garage, towards the side garden
  for (const [a, b] of [[10, 12.6], [16, 20], [21.5, 25], [28, 31]]) {
    ventana('der', a, b, 3.7, 5.1, 16.0, { vidrio: VOSC, marco: MARCO, nx: 3, ny: 1 });
  }
  ventana('fondo', 2, 6, 3.4, 5.1, 36.3, { vidrio: VOSC, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 10, 14, 3.4, 5.1, 36.3, { vidrio: VOSC, marco: MARCO, nx: 3, ny: 1 });

  // ---------- roof ----------
  techo(1.2, 15.35, 2.1, 9, TOP + 0.02, 'concreto', 0x8d8780);
  techo(1.0, 15.15, 9.3, 36.0, TOP2 + 0.02, 'concreto', 0x8d8780);
  // front block parapets
  caja(0.95, 12.9, TOP, TOP + 0.3, F, F + 0.25, 'ladrillo', BR);
  cuad([12.9, TOP, F], [14.1, TOP, 1.5], [14.1, TOP + 0.3, 1.5], [12.9, TOP + 0.3, F], 'ladrillo', BR);
  caja(14.1, 15.6, TOP, TOP + 0.3, S, S + 0.25, 'ladrillo', BR);
  caja(15.35, 15.6, TOP, TOP + 0.3, S + 0.25, 9, 'ladrillo', BR);
  caja(0.25, 0.5, TOP, TOP + 0.3, 1.85, 9, 'ladrillo', BR);
  caja(0.5, 0.95, TOP, TOP + 0.3, 1.85, 2.1, 'ladrillo', BR);
  caja(0.95, 1.2, TOP, TOP + 0.3, F + 0.25, 2.1, 'ladrillo', BR);
  // rear block parapets
  for (const [a, b] of bloques) {
    caja(15.75, 16.0, TOP2, TOP2 + 0.35, a, b, 'ladrillo', CLARO);
    caja(0.25, 0.5, TOP2, TOP2 + 0.35, a, b, 'ladrillo', CLARO);
  }
  caja(0.5, 15.75, TOP2, TOP2 + 0.35, 9, 9.25, 'ladrillo', CLARO);
  caja(0.5, 15.75, TOP2, TOP2 + 0.35, 36.05, 36.3, 'ladrillo', CLARO);
  // lift and stair housings, tank, chimneys
  caja(5.8, 10.4, TOP2, 28.5, 13.2, 18.2, 'ladrillo', BR2);
  caja(5.7, 10.5, 28.5, 28.62, 13.1, 18.3, 'concreto', 0x9a9088);
  ventana('frente', 7.4, 8.8, 27.2, 28.2, 13.2, oscuro);
  caja(6.2, 9.8, TOP2, 28.2, 26, 29.5, 'ladrillo', BR2);
  for (const [x, z] of [[14.2, 12.2], [14.2, 24.4], [1.4, 12.2], [1.4, 24.4]]) {
    caja(x, x + 0.7, TOP2, 28.4, z, z + 0.7, 'ladrillo', BR);
    caja(x + 0.15, x + 0.55, 28.4, 28.9, z + 0.15, z + 0.55, 'metal', 0x6b6b6b);
  }
}
