export const medidas = { ancho: 31.6, fondo: 20.1, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98a62, BR2 = 0xa2714c, BR3 = 0xc9a878, GRIS = 0x9aa0aa, MARCO = 0xd6d6d2;
  const VID = 0x3c4850, VOSC = 0x232a2e, OSC = 0x2a2725, CONC = 0x8d8880, AZUL = 0x1f4fa8;
  const X0 = 0.15, X1 = 31.45, ZB = 19.95, YB = 3.9, YT = 15.4, D = 0.22;
  const F = [[5.8, 7.5], [9.1, 10.8], [12.3, 13.95]];

  // ---------- helpers ----------
  // brick skin with real openings, in front of a core wall
  function muro(x0, x1, yb, yt, p, filas){
    let y = yb;
    for (const f of filas){
      caja(x0, x1, y, f.y0, p, p + D, 'ladrillo', BR);
      let x = x0;
      for (const h of f.h){
        if (h[0] - x > 0.01) caja(x, h[0], f.y0, f.y1, p, p + D, 'ladrillo', BR);
        x = h[1];
      }
      if (x1 - x > 0.01) caja(x, x1, f.y0, f.y1, p, p + D, 'ladrillo', BR);
      y = f.y1;
    }
    caja(x0, x1, y, yt, p, p + D, 'ladrillo', BR);
  }
  const vid = (cara, a, b, y0, y1, p, nx) =>
    ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nx || 1, ny: 1});
  // glass / narrow grey panel / glass
  function trio(cara, a, b, y0, y1, p){
    const w = b - a, m0 = a + w * 0.39, m1 = a + w * 0.63;
    vid(cara, a, m0, y0, y1, p);
    vid(cara, m1, b, y0, y1, p);
    const s = (cara === 'frente' || cara === 'izq') ? -0.03 : 0.03;
    pano(cara, m0, m1, y0, y1, p + s, 'liso', GRIS);
  }
  // sill course on the front
  const alfeizar = (a, b, y, p) => caja(a - 0.08, b + 0.08, y - 0.14, y, p - 0.05, p + D, 'ladrillo', BR2);

  // ---------- cores ----------
  caja(X0, X1, 0, YB, 1.5, ZB, 'ladrillo', BR);
  caja(X0, X1, YB, 14.8, D, ZB, 'ladrillo', BR);
  cuad([X0, 3.89, -0.5], [10.8, 3.89, -0.5], [10.8, 3.89, 1.5], [X0, 3.89, 1.5], 'concreto', CONC);
  cuad([10.8, 3.89, 0], [X1, 3.89, 0], [X1, 3.89, 1.5], [10.8, 3.89, 1.5], 'concreto', CONC);

  // ---------- left tower with rooftop lettering ----------
  caja(X0, 10.8, YB, 16.0, -0.5 + D, 5.5, 'ladrillo', BR);
  const vt = [3.4, 8.2];
  muro(X0, 10.8, YB, 16.0, -0.5, F.map(f => ({y0: f[0], y1: f[1], h: [vt]})));
  for (const f of F){
    trio('frente', vt[0], vt[1], f[0], f[1], -0.5 + D);
    alfeizar(vt[0], vt[1], f[0], -0.5);
  }
  aviso('frente', 2.9, 8.5, 14.62, 15.72, -0.54, 'Habitel', {fondo: BR, tinta: AZUL});
  aviso('frente', 2.9, 8.5, 14.16, 14.56, -0.54, 'Centro de Convenciones', {fondo: BR, tinta: 0x3a3a48});

  // ---------- central body ----------
  const a1 = [12.75, 16.73], a2 = [19.45, 24.25];
  muro(10.8, 24.4, YB, YT, 0, [
    {y0: F[0][0], y1: F[0][1], h: [[12.5, 16.55], [19.25, 24.25]]},
    {y0: F[1][0], y1: F[1][1], h: [a1, a2]},
    {y0: F[2][0], y1: F[2][1], h: [[10.9, 24.3]]}
  ]);
  trio('frente', 12.5, 16.55, F[0][0], F[0][1], D);
  trio('frente', 19.25, 24.25, F[0][0], F[0][1], D);
  trio('frente', a1[0], a1[1], F[1][0], F[1][1], D);
  trio('frente', a2[0], a2[1], F[1][0], F[1][1], D);
  alfeizar(12.5, 16.55, F[0][0], 0);
  alfeizar(19.25, 24.25, F[0][0], 0);
  // light brick spandrel between floors 2 and 3
  pano('frente', 12.75, 16.55, F[0][1] + 0.05, F[1][0] - 0.02, -0.015, 'ladrillo', BR3);
  // projecting string courses
  caja(18.2, 24.4, 8.75, 9.08, -0.08, 0, 'ladrillo', BR2);
  caja(10.8, 24.4, 11.85, 12.25, -0.08, 0, 'ladrillo', BR2);
  // continuous top-floor strip: alternating grey panels and glass
  const tira = [10.9, 12.84, 14.45, 16.24, 17.7, 19.55, 21.35, 22.46, 24.3];
  for (let i = 0; i < 8; i++){
    if (i % 2) vid('frente', tira[i], tira[i + 1], F[2][0], F[2][1], D, i === 1 ? 2 : 1);
    else caja(tira[i], tira[i + 1], F[2][0], F[2][1], D - 0.09, D, 'liso', GRIS);
  }

  // ---------- projecting brick pier ----------
  caja(24.4, 27.6, YB, 15.75, -0.35, 1.5, 'ladrillo', BR);
  caja(24.4, 27.6, 0, YB, 0, 1.5, 'ladrillo', BR);
  cuad([24.4, 3.89, -0.35], [27.6, 3.89, -0.35], [27.6, 3.89, 0], [24.4, 3.89, 0], 'concreto', CONC);

  // ---------- right bay ----------
  const vr = [27.7, 30.55];
  muro(27.6, X1, YB, YT, 0, F.map(f => ({y0: f[0], y1: f[1], h: [vr]})));
  for (const f of F){
    trio('frente', vr[0], vr[1], f[0], f[1], D);
    alfeizar(vr[0] + 0.1, vr[1], f[0], 0);
  }
  caja(30.6, X1, F[1][0], 14.7, -0.06, 0, 'liso', GRIS);
  for (let k = 1; k < 7; k++) caja(30.6, X1, 9.1 + k * 0.8, 9.13 + k * 0.8, -0.075, -0.06, 'liso', 0x7d838d);

  // brick base course of the overhang
  caja(10.8, 24.4, YB, 4.2, -0.05, 0, 'ladrillo', BR2);
  caja(27.6, X1, YB, 4.2, -0.05, 0, 'ladrillo', BR2);
  caja(X0, 10.8, YB, 4.2, -0.55, -0.5, 'ladrillo', BR2);

  // ---------- ground floor ----------
  // tower: brick piers, glazed entrance and steel canopy
  for (const c of [[X0, 1.1], [2.7, 3.7], [9.2, 10.8]]) caja(c[0], c[1], 0, YB, -0.3, 1.5, 'ladrillo', BR);
  ventana('frente', 1.1, 2.7, 0.7, 3.3, 1.5, {vidrio: VOSC, marco: 0x4a4a48, nx: 2, ny: 1});
  ventana('frente', 3.9, 9.0, 0.05, 3.2, 1.5, {vidrio: VOSC, marco: 0x55585a, nx: 4, ny: 1});
  pano('frente', 6.2, 6.26, 1.0, 1.6, 1.4, 'metal', 0xc8c8c8);
  caja(6.17, 6.29, 1.0, 1.6, 1.4, 1.5, 'metal', 0xc8c8c8);
  caja(3.3, 9.6, 3.35, 3.55, -1.4, 1.5, 'metal', 0x4c4a47);
  cuad([3.3, 3.34, -1.4], [9.6, 3.34, -1.4], [9.6, 3.34, 1.5], [3.3, 3.34, 1.5], 'metal', 0x3c3a38);
  caja(3.5, 3.62, 0, 3.35, -1.25, -1.13, 'metal', 0x4c4a47);
  caja(9.28, 9.4, 0, 3.35, -1.25, -1.13, 'metal', 0x4c4a47);

  // central: dark glazing in the recess
  ventana('frente', 11.2, 17.6, 0.7, 3.3, 1.5, {vidrio: VOSC, marco: 0x5a5148, nx: 6, ny: 1});
  ventana('frente', 20.2, 24.2, 0.7, 3.3, 1.5, {vidrio: VOSC, marco: 0x5a5148, nx: 4, ny: 1});
  caja(17.9, 18.4, 0, YB, 0.1, 1.5, 'ladrillo', BR);
  aviso('frente', 18.65, 19.95, 1.9, 3.1, 1.44, 'Habitel', {fondo: 0xd9482b, tinta: 0x2a1a18});

  // brick sign wall with the blue Habitel Hotels board
  caja(10.8, 17.9, 0, 2.25, 0, 0.35, 'ladrillo', BR3);
  caja(10.8, 17.9, 2.25, 2.37, -0.04, 0.39, 'ladrillo', BR2);
  caja(12.0, 16.7, 1.05, 3.05, -0.14, 0, 'liso', 0x1c2f78);
  caja(12.2, 16.5, 2.37, 3.0, 0, 0.12, 'metal', 0x4a4d55);
  aviso('frente', 12.05, 16.65, 1.75, 3.0, -0.16, 'Habitel', {fondo: 0x1c2f78, tinta: 0xffffff});
  aviso('frente', 12.05, 16.65, 1.1, 1.75, -0.16, 'HOTELS', {fondo: 0x1c2f78, tinta: 0xffffff});

  // garage entrance on the right
  caja(31.05, X1, 0, YB, 0, 1.5, 'ladrillo', BR);
  pano('frente', 27.6, 31.05, 0, 3.0, 1.47, 'liso', 0x171615);
  caja(27.6, 31.05, 3.0, YB, 0.5, 1.5, 'concreto', 0x6e6860);
  for (let k = 0; k < 6; k++) caja(27.6, 31.05, 0.4 + k * 0.42, 0.44 + k * 0.42, 1.42, 1.47, 'metal', OSC);
  aviso('frente', 28.1, 30.6, 2.68, 2.98, 0.52, 'ALTURA MAXIMA 2.10', {fondo: 0x1b1b1b, tinta: 0xe8e4d8});
  caja(28.1, 30.6, 2.66, 3.0, 0.54, 0.6, 'metal', 0x1b1b1b);

  // ---------- right side: vertical grey panels, windows, balconies ----------
  caja(X1, X1 + 0.07, YB, 14.8, 4.2, 6.1, 'liso', GRIS);
  caja(X1, X1 + 0.07, 0, 10.9, 11.9, 13.3, 'liso', GRIS);
  for (const f of F){
    vid('der', 2.2, 4.1, f[0], f[1], X1, 2);
    vid('der', 6.2, 8.1, f[0], f[1], X1, 2);
    vid('der', 9.6, 11.2, f[0], f[1], X1);
    ventana('der', 13.7, 16.3, f[0] - 0.7, f[1], X1, {vidrio: VOSC, marco: MARCO, nx: 3});
    caja(X1, X1 + 0.13, f[0] - 1.05, f[0] + 0.2, 13.5, 16.5, 'ladrillo', BR2);
    vid('der', 17.2, 18.9, f[0], f[1], X1, 2);
  }
  for (const z of [3, 7, 9.8, 14.2, 17.2])
    ventana('der', z, z + 1.7, 1.2, 2.9, X1, {vidrio: VOSC, marco: 0x5a5148, nx: 2});

  // ---------- left side ----------
  for (const f of F){
    for (const z of [1.6, 7.0, 11.4, 15.6]) trio('izq', z, z + 3, f[0], f[1], X0);
  }
  for (const z of [3, 7.2, 11.6, 15.8])
    ventana('izq', z, z + 2.6, 0.9, 3.1, X0, {vidrio: VOSC, marco: 0x5a5148, nx: 3});

  // ---------- back ----------
  for (const f of F){
    rejilla(X0 + 0.6, X1 - 0.6, f[0], f[1], 6, 1, (a, b, y0, y1) => trio('fondo', a, b, y0, y1, ZB), {margenX: 0.7, margenY: 0});
  }
  rejilla(X0 + 0.6, X1 - 0.6, 1.0, 3.0, 6, 1, (a, b, y0, y1, i) => {
    if (i === 2) caja(a, b, 0, 2.7, ZB, ZB + 0.06, 'metal', 0x5d6165);
    else ventana('fondo', a, b, y0, y1, ZB, {vidrio: VOSC, marco: 0x5a5148, nx: 3});
  }, {margenX: 0.9, margenY: 0});

  // string courses around sides and back
  for (const y of [YB, 11.85]){
    caja(X0 - 0.05, X0, y, y + 0.3, D, ZB, 'ladrillo', BR2);
    caja(X0, X1, y, y + 0.3, ZB, ZB + 0.05, 'ladrillo', BR2);
  }

  // ---------- roof ----------
  techo(X0 + 0.25, X1 - 0.25, D, ZB - 0.25, 14.82, 'concreto', 0x85827c);
  caja(X0, X0 + 0.25, 14.8, YT, 5.5, ZB, 'ladrillo', BR);
  caja(X1 - 0.25, X1, 14.8, YT, D, ZB, 'ladrillo', BR);
  caja(X0 + 0.25, X1 - 0.25, 14.8, YT, ZB - 0.25, ZB, 'ladrillo', BR);
  // copings
  caja(10.8, 24.4, YT, YT + 0.07, -0.04, 0.27, 'concreto', 0x9c8570);
  caja(27.6, X1, YT, YT + 0.07, -0.04, 0.27, 'concreto', 0x9c8570);
  caja(X0, X0 + 0.29, YT, YT + 0.07, 5.5, ZB, 'concreto', 0x9c8570);
  caja(X1 - 0.29, X1, YT, YT + 0.07, 0.27, ZB, 'concreto', 0x9c8570);
  caja(X0 + 0.29, X1 - 0.29, YT, YT + 0.07, ZB - 0.29, ZB, 'concreto', 0x9c8570);
  techo(X0 + 0.1, 10.7, -0.4, 5.4, 15.995, 'concreto', 0x85827c);
  // stair core, skylights and plant
  caja(12, 16.5, 14.8, 15.95, 10, 14, 'ladrillo', BR);
  caja(19, 23, 14.8, 15.15, 8, 12, 'concreto', CONC);
  techo(19.2, 22.8, 8.2, 11.8, 15.17, 'vidrio', 0x55656e);
  caja(25.5, 27, 14.8, 15.8, 13, 14.6, 'metal', 0xa4a7a8);
  caja(27.6, 29.1, 14.8, 15.8, 13, 14.6, 'metal', 0xa4a7a8);
  caja(4, 6.5, 14.8, 15.7, 11, 13, 'metal', 0x9a9d9e);
}
