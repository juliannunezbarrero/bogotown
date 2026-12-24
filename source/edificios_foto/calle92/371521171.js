export const medidas = { ancho: 13.8, fondo: 36.7, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e6a54, BR2 = 0x7a4636, CREMA = 0xcfc8b2, BLANCO = 0xe4e4de;
  const VID = 0x8b9a9c, CORT = 0xa3aaa3, TRANS = 0xcfd6cc;
  const ZB = 28.6, C = 1.5;

  // Floor-plate outline: stepped front, chamfered left corner, optional inset
  function planta(y0, y1, L, ins, mat, col) {
    const xl = L + ins, xr = 13.8 - ins, zd = 0.1 + ins, zi = 0.5 + ins;
    const c = C - 0.586 * ins, zc = zi + c, zb = ZB - ins;
    caja(6.2 + ins, xr, y0, y1, zd, zc, mat, col);
    caja(xl + c, 6.2 + ins, y0, y1, zi, zc, mat, col);
    caja(xl, xr, y0, y1, zc, zb, mat, col);
    cuad([xl, y0, zc], [xl + c, y0, zi], [xl + c, y1, zi], [xl, y1, zc], mat, col);
    for (const y of [y0, y1]) {
      cuad([xl + c, y, zi], [xl, y, zc], [xl + c / 2, y, zc], [xl + c, y, zc], mat, col);
    }
  }

  // Panel on the chamfer (t from 0 to 1 along it)
  function obl(t0, t1, y0, y1, off, mat, col) {
    const c = C - 0.586 * 0.35, d = off * 0.707;
    const P = (t, y) => [0.85 + c * t - d, y, 0.85 + c * (1 - t) - d];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  }
  function ventanaObl(y0, y1, vid) {
    obl(0.06, 0.94, y0, y1, 0.03, 'vidrio', vid);
    obl(0.06, 0.94, y0, y0 + 0.07, 0.06, 'metal', BLANCO);
    obl(0.06, 0.94, y1 - 0.07, y1, 0.06, 'metal', BLANCO);
    for (const t of [0.06, 0.48, 0.90]) obl(t, t + 0.04, y0, y1, 0.065, 'metal', BLANCO);
  }

  // ---------- Main volumes ----------
  planta(0, 12.75, 0.5, 0.35, 'liso', CREMA);
  planta(0, 1.35, 0.5, 0.15, 'concreto', BR);
  const bandas = [[3.1, 4.35], [5.9, 7.15], [8.7, 9.95], [11.5, 12.8]];
  bandas.forEach((b, i) => {
    const L = i === 3 ? 0 : 0.5;
    planta(b[0], b[0] + 0.1, L, 0.06, 'liso', BR2);
    planta(b[0] + 0.1, b[1], L, 0, 'concreto', BR);
  });
  // rear volumes
  caja(0.04, 9.8, 0, 12.9, 21, 31.3, 'concreto', BR);
  caja(3.3, 9.7, 0, 12.9, 31.3, 36.4, 'concreto', BR);

  const pisos = [[1.35, 3.1], [4.35, 5.9], [7.15, 8.7], [9.95, 11.5]];

  // ---------- Main facade ----------
  caja(3.5, 6.2, 0, 3.1, 0.5, 1.3, 'concreto', BR);
  pisos.forEach((p, i) => {
    const y0 = p[0] + 0.03, y1 = p[1] - 0.05;
    const v = i === 0 ? CORT : VID;
    ventanaObl(y0, y1, v);
    if (i === 0) {
      ventana('frente', 2.25, 3.45, y0, y1, 0.85, {vidrio: v, marco: BLANCO});
      ventana('frente', 6.65, 8.75, y0, y1, 0.45, {vidrio: v, marco: BLANCO, nx: 2});
      ventana('frente', 8.75, 9.3, y0, y1, 0.45, {vidrio: v, marco: BLANCO});
      ventana('frente', 10.2, 13.3, y0, y1, 0.45, {vidrio: v, marco: BLANCO, nx: 2});
    } else {
      // rough solid wall between bands
      caja(2.0, 6.25, p[0], p[1], 0.5, 1.3, 'concreto', BR);
      ventana('frente', 4.2, 5.05, p[0] + 0.2, p[1] - 0.3, 0.5, {vidrio: VID, marco: BLANCO});
      ventana('frente', 6.6, 7.05, y0, y1, 0.45, {vidrio: v, marco: BLANCO});
      ventana('frente', 7.05, 9.25, y0, y1, 0.45, {vidrio: v, marco: BLANCO, nx: 2});
      ventana('frente', 10.15, 10.6, y0, y1, 0.45, {vidrio: v, marco: BLANCO});
      ventana('frente', 10.6, 13.35, y0, y1, 0.45, {vidrio: v, marco: BLANCO});
    }
  });
  // horizontal vent beside the ground-floor block
  pano('frente', 4.6, 6.1, 2.85, 3.05, 0.48, 'metal', 0x3c3a38);
  // downpipe
  caja(2.02, 2.1, 3.1, 11.5, 0.43, 0.52, 'metal', 0x8a5a48);

  // ---------- Right side ----------
  const baysD = [[1.0, 4.5, 2], [4.5, 5.3, 1], [6.3, 9.6, 2], [10.6, 13.6, 2],
                 [14.5, 17.9, 3], [18.9, 22.1, 2], [23.1, 27.3, 3]];
  pisos.forEach((p, i) => {
    baysD.forEach(b => ventana('der', b[0], b[1], p[0] + 0.03, p[1] - 0.05, 13.45,
      {vidrio: i === 0 ? CORT : VID, marco: BLANCO, nx: b[2]}));
  });

  // ---------- Left side ----------
  const baysI = [[2.5, 6.0, 2], [6.0, 6.6, 1], [7.5, 9.9, 2], [10.8, 14.2, 3],
                 [15.0, 17.0, 2], [17.8, 20.6, 2]];
  pisos.forEach((p, i) => {
    baysI.forEach((b, j) => {
      if (i === 0 && j === 5) return;
      ventana('izq', b[0], b[1], p[0] + 0.03, p[1] - 0.05, 0.85,
        {vidrio: i === 0 ? CORT : VID, marco: BLANCO, nx: b[2]});
    });
    // rear projecting volume
    ventana('izq', 21.9, 25.1, p[0], p[1], 0.04, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('izq', 26.3, 30.3, p[0], p[1], 0.04, {vidrio: VID, marco: BLANCO, nx: 3});
  });
  // entrance
  caja(0.55, 0.9, 0, 3.1, 17.4, 17.7, 'liso', CREMA);
  caja(0.6, 0.9, 0, 3.1, 17.7, 20.7, 'liso', CREMA);
  ventana('izq', 18.3, 20.2, 0.1, 2.6, 0.6, {vidrio: 0x3a4042, marco: 0x4a3a32, nx: 2});
  caja(0.1, 0.6, 0, 0.12, 17.9, 20.6, 'ladrillo', 0x96543f);

  // ---------- Back ----------
  pisos.forEach(p => {
    ventana('fondo', 10.4, 13.0, p[0] + 0.03, p[1] - 0.05, 28.25, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 4.0, 6.1, p[0], p[1], 36.4, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 6.9, 9.0, p[0], p[1], 36.4, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 1.0, 2.5, p[0], p[1], 31.3, {vidrio: VID, marco: BLANCO});
    ventana('der', 32.5, 35.0, p[0], p[1], 9.7, {vidrio: VID, marco: BLANCO, nx: 2});
  });

  // ---------- Fifth floor ----------
  const X0 = 1.7, X1 = 13.45, Z0 = 2.1, Z1 = 24, YB = 13.1, YT = 15.1;
  caja(X0, X1, 12.75, YT, Z0, Z1, 'concreto', BR);
  // curb and white ledge under the canopy
  caja(X0, X1, 12.75, YB - 0.08, 0.6, Z0, 'concreto', BR);
  caja(X0, X1 + 0.05, YB - 0.08, YB, 0.52, Z0, 'liso', BLANCO);
  caja(0.2, X0, 12.75, YB - 0.08, Z0, 21, 'concreto', BR);
  caja(0.12, X0, YB - 0.08, YB, Z0, 21, 'liso', BLANCO);
  cuad([X0, 12.75, 0.6], [0.2, 12.75, Z0], [0.2, YB, Z0], [X0, YB, 0.6], 'concreto', BR);

  // translucent sloped canopy, front and left, with hip at the chamfer
  inclinado(X0, X1, YB, 0.6, YT, Z0, 'vidrio', TRANS);
  cuad([0.2, YB, Z0], [0.2, YB, 21], [X0, YT, 21], [X0, YT, Z0], 'vidrio', TRANS);
  cuad([X0, YB, 0.6], [0.95, YB, 1.35], [0.2, YB, Z0], [X0, YT, Z0], 'vidrio', TRANS);
  // glazed ends
  cuad([X1, YB, 0.6], [X1, YB, 1.35], [X1, YB, Z0], [X1, YT, Z0], 'vidrio', VID);
  cuad([0.2, YB, 21], [0.95, YB, 21], [X0, YB, 21], [X0, YT, 21], 'vidrio', VID);
  // ribs
  for (let i = 0; i <= 9; i++) {
    const x = X0 + i * (X1 - X0 - 0.07) / 9;
    cuad([x, YB + 0.03, 0.58], [x + 0.07, YB + 0.03, 0.58],
         [x + 0.07, YT + 0.03, Z0 - 0.02], [x, YT + 0.03, Z0 - 0.02], 'metal', BLANCO);
  }
  for (let i = 0; i <= 14; i++) {
    const z = Z0 + i * (21 - Z0 - 0.07) / 14;
    cuad([0.18, YB + 0.03, z], [0.18, YB + 0.03, z + 0.07],
         [X0 - 0.02, YT + 0.03, z + 0.07], [X0 - 0.02, YT + 0.03, z], 'metal', BLANCO);
  }

  // penthouse windows, right side and back
  const baysP = [[2.3, 5.6, 2], [6.3, 9.6, 2], [10.4, 13.8, 3], [14.5, 17.9, 3], [18.7, 23.2, 4]];
  baysP.forEach(b => ventana('der', b[0], b[1], 12.95, 14.95, X1, {vidrio: VID, marco: BLANCO, nx: b[2]}));
  ventana('fondo', 2.6, 6.8, 12.95, 14.9, Z1, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 8.0, 12.4, 12.95, 14.9, Z1, {vidrio: VID, marco: BLANCO, nx: 3});

  // roof cap
  caja(X0 - 0.05, 13.75, YT, 15.65, Z0 - 0.05, Z1 + 0.15, 'concreto', BR);
  techo(X0 + 0.2, 13.5, Z0 + 0.2, Z1 - 0.1, 15.67, 'concreto', 0x8f8a82);
  caja(5.0, 7.6, 15.6, 16.35, 13, 16.5, 'concreto', 0x9a8272);
  caja(9.2, 10.2, 15.6, 16.1, 6, 7, 'metal', 0x6e7072);
  caja(10.9, 11.9, 15.6, 16.1, 6, 7, 'metal', 0x6e7072);

  // rear terrace
  techo(0.2, 9.7, 24.2, 31.2, 12.92, 'concreto', 0x9b8d80);
  techo(3.4, 9.6, 31.2, 36.3, 12.92, 'concreto', 0x8f8a82);
  baranda('izq', 21.1, 31.2, 12.9, 0.12, {alto: 0.9, color: BLANCO, vidrio: 0xa9b6b6});
  baranda('fondo', 0.15, 3.3, 12.9, 31.2, {alto: 0.9, color: BLANCO, vidrio: 0xa9b6b6});
  baranda('der', 24.2, 28.5, 12.8, 13.7, {alto: 0.9, color: BLANCO, vidrio: 0xa9b6b6});
  baranda('fondo', 9.85, 13.7, 12.8, 28.5, {alto: 0.9, color: BLANCO, vidrio: 0xa9b6b6});
}
