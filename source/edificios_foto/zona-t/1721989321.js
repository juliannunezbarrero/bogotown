export const medidas = { ancho: 10, fondo: 16.2, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 16.2, H = 7.3;
  const BLANCO = 0xecedec, BLANCO2 = 0xdedfdd, BEIGE = 0xb9b1a2, BEIGE2 = 0xc4bdb0;
  const NEGRO = 0x1b1a1c, MARCO = 0x37302c, VID = 0x3a444b, GRIS = 0x8b8e8e;
  const TOLDO = 0x6b433d, TOLDO2 = 0x5a3631;
  const F = -0.6; // front plane of the projecting white frame

  // ---------- main volumes ----------
  caja(0, W, 0, 3.6, 0.3, D, 'concreto', BEIGE);
  caja(0, W, 3.6, 6.8, 0, D, 'concreto', BEIGE);
  // painted party walls and back
  pano('izq', 0.3, D, 0, 3.6, -0.0, 'liso', BLANCO2);
  pano('der', 0.3, D, 0, 3.6, W, 'liso', BLANCO2);

  // ---------- roof: flat slab behind parapets ----------
  techo(0.15, W - 0.15, 0.15, D - 0.15, 6.82, 'concreto', 0x8f8d88);
  caja(0, 0.15, 6.8, 7.2, 0.15, D, 'liso', BLANCO2);
  caja(W - 0.15, W, 6.8, 7.2, 0.15, D, 'liso', BLANCO2);
  caja(0.15, W - 0.15, 6.8, 7.2, D - 0.15, D, 'liso', BLANCO2);
  caja(3.8, 5.8, 6.8, 7.05, 7, 9, 'metal', 0x9a9d9e);
  techo(3.9, 5.7, 7.1, 8.9, 7.07, 'vidrio', 0x6f8088);
  caja(7.4, 8.6, 6.8, 7.25, 11.5, 12.7, 'liso', 0x77797a);

  // ---------- projecting white frame, upper floor ----------
  caja(0, W, 6.5, H, F, 0.15, 'ladrillo', BLANCO);
  caja(0, W, 3.6, 4.7, F, 0, 'ladrillo', BLANCO);
  caja(0, 0.42, 4.7, 6.5, F, 0, 'ladrillo', BLANCO);
  caja(9.1, W, 4.7, 6.5, F, 0, 'ladrillo', BLANCO);
  // metal coping and sill line
  caja(0, W, H - 0.05, H, F - 0.03, F, 'metal', 0xc9cbca);
  caja(0.42, 9.1, 4.7, 4.73, F, 0, 'liso', BLANCO2);
  // soffit lights
  for (const x of [2.75, 5.75]) caja(x - 0.09, x + 0.09, 6.46, 6.5, -0.36, -0.18, 'metal', 0x2b2b2b);

  // upper windows
  const alta = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05};
  const sup = [[0.45, 2.45], [3.0, 5.2], [6.25, 9.08]];
  sup.forEach(([a, b], i) => {
    ventana('frente', a, b, 4.76, 6.42, 0, {...alta, nx: i === 1 ? 1 : 2, ny: 1});
  });
  // small round yellow sticker plate in the first window
  pano('frente', 0.86, 1.06, 5.62, 5.82, -0.03, 'liso', 0xc9bf52);

  // ---------- ground floor piers (openings are recessed 0.3 m) ----------
  caja(0, 0.12, 0, 3.6, 0, 0.3, 'concreto', BEIGE2);
  caja(1.5, 2.02, 0, 3.6, 0, 0.3, 'concreto', BEIGE2);
  caja(4.65, 5.75, 0, 3.6, 0, 0.3, 'concreto', BEIGE2);
  caja(9.02, 9.75, 0, 3.6, 0, 0.3, 'concreto', BEIGE2);
  caja(9.75, W, 0, 3.6, F, 0.3, 'ladrillo', BLANCO);
  // raised thresholds
  caja(0.12, 1.5, 0, 0.36, 0, 0.3, 'concreto', GRIS);
  caja(2.02, 4.65, 0, 0.36, 0, 0.3, 'concreto', GRIS);
  caja(5.75, 9.02, 0, 0.36, 0, 0.3, 'concreto', GRIS);
  // entrance steps
  caja(0.12, 9.75, 0, 0.36, -0.4, 0, 'concreto', GRIS);
  caja(0.12, 9.75, 0, 0.18, -0.8, -0.4, 'concreto', 0x979a99);

  // left shop
  ventana('frente', 0.12, 1.5, 0.36, 2.75, 0.3, {vidrio: 0x262b30, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 0.12, 1.5, 2.75, 3.6, 0.3, {vidrio: 0x262b30, marco: NEGRO, nx: 2, ny: 1});

  // central entrance "78 90" with black folding grille
  ventana('frente', 2.02, 4.65, 0.36, 3.05, 0.3, {vidrio: 0x2a2724, marco: NEGRO, nx: 2, ny: 1});
  caja(2.02, 4.65, 3.05, 3.6, 0.04, 0.3, 'liso', NEGRO);
  aviso('frente', 2.35, 4.4, 3.1, 3.55, 0.03, '78 90', {fondo: 0x1b1a1c, tinta: 0xf1f1ee});
  const n = 14, paso = 2.63 / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(2.02 + i * paso, 4.625);
    caja(x, x + 0.025, 0.36, 3.05, 0.13, 0.155, 'metal', 0x191719);
  }
  for (const y of [0.4, 1.68, 2.98])
    caja(2.02, 4.65, y, y + 0.04, 0.12, 0.16, 'metal', 0x191719);
  // lattice diagonals
  const filas = 5, alto = 2.6 / filas;
  for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) {
    const xa = 2.02 + i * paso, xb = xa + paso;
    const ya = 0.4 + j * alto, yb = ya + alto;
    const s = (i + j) % 2 === 0;
    const y0 = s ? ya : yb - 0.025, y1 = s ? yb - 0.025 : ya;
    cuad([xa, y0, 0.14], [xb, y1, 0.14], [xb, y1 + 0.025, 0.14], [xa, y0 + 0.025, 0.14], 'metal', 0x242022);
  }

  // Matt London logo on the beige pier
  aviso('frente', 4.92, 5.5, 2.8, 3.1, -0.015, 'ml', {fondo: BEIGE2, tinta: 0x2a2725});
  aviso('frente', 4.72, 5.7, 2.56, 2.78, -0.015, 'MATT LONDON', {fondo: BEIGE2, tinta: 0x2a2725});
  aviso('frente', 4.92, 5.5, 2.43, 2.54, -0.015, 'SHOES & BAGS', {fondo: BEIGE2, tinta: 0x4a4541});

  // Matt London shopfront: bright open half and dark glass doors
  ventana('frente', 5.75, 7.25, 0.36, 3.5, 0.3, {vidrio: 0x9b8b76, marco: NEGRO, grosor: 0.06});
  caja(5.81, 5.98, 0.4, 3.42, 0.08, 0.3, 'liso', 0x6f4c35);
  for (let k = 0; k < 4; k++)
    pano('frente', 6.45 + k * 0.17, 6.48 + k * 0.17, 1.2, 2.75, 0.27, 'liso', 0xffdf9e);
  ventana('frente', 7.25, 9.02, 0.36, 2.85, 0.3, {vidrio: 0x30383d, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 7.25, 9.02, 2.85, 3.5, 0.3, {vidrio: 0x30383d, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1});
  caja(5.75, 9.02, 3.5, 3.6, 0.1, 0.3, 'metal', NEGRO);
  caja(8.08, 8.11, 1.2, 1.9, 0.18, 0.3, 'metal', 0xb9bbbb);

  // small dark blade sign beside the entrance
  caja(9.26, 9.34, 2.85, 3.45, -0.42, 0, 'liso', 0x25272c);

  // built-in white planter in front of the logo pier
  caja(3.65, 5.55, 0, 0.7, -1.2, -0.4, 'concreto', 0xd9d7d1);
  caja(3.73, 5.47, 0.7, 0.86, -1.12, -0.48, 'liso', 0x55733a);

  // ---------- brown awning over the left shop ----------
  const ax = 2.4, yt = 4.6, yb = 3.35, zf = -1.45;
  cuad([0, yb, zf], [ax, yb, zf], [ax, yt, F], [0, yt, F], 'liso', TOLDO);
  cuad([ax, yb, zf], [ax, yb, F], [ax, yt, F], [ax, yt, F], 'liso', TOLDO2);
  cuad([0, yb, zf], [0, yb, F], [0, yt, F], [0, yt, F], 'liso', TOLDO2);
  caja(0, ax, yb - 0.3, yb, zf - 0.02, zf + 0.01, 'liso', TOLDO2);
  aviso('frente', 0.1, 1.55, yb - 0.27, yb - 0.04, zf - 0.03, 'Cr 13 #78-94', {fondo: TOLDO2, tinta: 0xeee6dc});
  aviso('frente', 1.75, 2.3, yb - 0.27, yb - 0.04, zf - 0.03, 'DWS', {fondo: TOLDO2, tinta: 0xeee6dc});
  for (const x of [0, ax - 0.04])
    caja(x, x + 0.04, yb - 0.04, yb, zf, 0.02, 'metal', 0x3a3634);
  caja(0, ax, yt - 0.03, yt + 0.05, F - 0.06, F, 'metal', TOLDO2);

  // ---------- back facade (inferred) ----------
  pano('fondo', 0, W, 0, 6.8, D + 0.0, 'liso', BLANCO2);
  rejilla(0.5, 9.5, 4.3, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.2});
  ventana('fondo', 1.0, 3.2, 1.1, 2.6, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 6.4, 9.0, 1.1, 2.6, D, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 4.4, 5.4, 0, 2.3, D + 0.0, 'metal', 0x55504b);
}
