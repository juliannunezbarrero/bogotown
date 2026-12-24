export const medidas = { ancho: 23.6, fondo: 35.4, alto: 38.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27a5c, LAD2 = 0xa66f53, BLA = 0xdedcd4, CON = 0xc4c1b8, LOSA = 0xd2d0ca;
  const VID = 0x8fa3ad, VOS = 0x46545a, OSC = 0x2b2b2b, TEJ = 0x8d8880, MB = 0xe9e8e3;
  const box = (a, b, c, d, e, f, col) => caja(a, b, c, d, e, f, 'ladrillo', col === undefined ? LAD : col);
  const cap = (a, b, y, e, f) => caja(a, b, y, y + 0.12, e, f, 'concreto', BLA);

  // ---------- PODIUM: ground floor and second storey ----------
  box(5.4, 23.4, 0, 3.3, 0, 14.9);
  box(5.4, 23.4, 3.3, 6.2, 2.5, 14.9);
  techo(5.4, 23.4, 0.25, 2.5, 3.32, 'concreto', TEJ);
  // left part, set back and following the oblique boundary
  box(0.4, 5.4, 0, 5.85, 0.9, 4.8);
  box(0.85, 5.4, 0, 6.2, 4.8, 9);
  box(1.45, 5.4, 0, 6.2, 9, 14.9);
  // rear parts
  box(5.4, 23.2, 0, 8.8, 14.9, 24.6, LAD2);
  box(12.3, 23.2, 0, 6.2, 24.6, 27.3, LAD2);
  box(7.2, 20.6, 0, 6.2, 27.3, 35.2, LAD2);
  box(20.6, 23.2, 0, 6.2, 27.3, 31.4, LAD2);
  techo(12.3, 23.2, 24.6, 27.3, 6.23, 'concreto', TEJ);
  techo(7.2, 20.6, 27.3, 35.2, 6.23, 'concreto', TEJ);
  for (let j = 0; j < 2; j++) {
    const y = 0.9 + j * 3;
    for (let i = 0; i < 4; i++) ventana('fondo', 8.2 + i * 3.1, 10.2 + i * 3.1, y, y + 1.4, 35.2, {vidrio: VID, marco: MB, nx: 2});
  }

  // ---------- GROUND FLOOR ----------
  // louvred service door
  caja(0.45, 1.85, 0, 2.6, 0.82, 0.9, 'liso', MB);
  for (let k = 0; k < 2; k++) {
    const a = 0.54 + k * 0.64;
    pano('frente', a, a + 0.55, 0.15, 2.45, 0.81, 'liso', 0x9c9b95);
    for (let i = 0; i < 18; i++) caja(a, a + 0.55, 0.18 + i * 0.125, 0.25 + i * 0.125, 0.78, 0.82, 'liso', MB);
  }
  // garage door with vertical bars
  caja(2.35, 5.3, 0, 2.7, 0.8, 0.9, 'liso', MB);
  for (let k = 0; k < 2; k++) {
    const a = 2.47 + k * 1.42;
    pano('frente', a, a + 1.29, 0.3, 2.55, 0.79, 'vidrio', 0x2f3436);
    for (let i = 0; i < 9; i++) {
      const x = a + 0.1 + i * 0.135;
      caja(x, x + 0.04, 0.3, 2.55, 0.74, 0.8, 'metal', MB);
    }
  }
  caja(3.78, 3.88, 1.2, 1.42, 0.72, 0.8, 'metal', 0x777777);
  // glazed lobby entrance
  ventana('frente', 6.45, 12.55, 0.05, 2.8, 0, {vidrio: 0x5d6b6c, marco: MB, grosor: 0.12, saliente: 0.08, nx: 5});
  for (let i = 0; i < 9; i++) pano('frente', 6.6, 12.4, 1.2 + i * 0.09, 1.25 + i * 0.09, -0.05, 'liso', 0xb9c1c0);
  caja(9.25, 9.3, 0.85, 1.75, -0.13, 0, 'metal', 0xd5d5d5);
  caja(9.7, 9.75, 0.85, 1.75, -0.13, 0, 'metal', 0xd5d5d5);
  caja(11.35, 11.4, 1.0, 1.7, -0.13, 0, 'metal', 0xd5d5d5);
  aviso('frente', 8.9, 9.9, 2.66, 2.94, -0.12, '88', {fondo: 0x6a635b, tinta: 0x15120f});
  caja(8.9, 9.9, 2.66, 2.96, -0.11, 0, 'liso', 0x6a635b);
  caja(12.9, 13.25, 2.45, 2.65, -0.05, 0, 'metal', 0x333333);
  // restaurant windows with white grilles
  const reja = (a, b) => {
    ventana('frente', a, b, 0.75, 2.45, 0, {vidrio: 0x3b3f42, marco: MB, grosor: 0.06, saliente: 0.1, nx: Math.round((b - a) / 0.36), ny: 4});
    caja(a - 0.08, b + 0.08, 2.5, 2.68, -0.05, 0, 'ladrillo', 0x8d5540);
  };
  reja(13.5, 15.4);
  reja(18.4, 21.4);
  reja(22.1, 23.2);
  // arched restaurant door
  {
    const cx = 16.9, r = 0.62, yb = 1.8, n = 8;
    pano('frente', cx - r, cx + r, 0, yb, -0.03, 'vidrio', 0x2a2422);
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const P = (q, t, z) => [cx - q * Math.cos(t), yb + q * Math.sin(t), z];
      const a = P(r, t0, -0.03), b = P(r, t1, -0.03);
      cuad([a[0], yb - 0.02, -0.03], [b[0], yb - 0.02, -0.03], b, a, 'vidrio', 0x2a2422);
      cuad(P(r, t0, -0.05), P(r, t1, -0.05), P(r + 0.2, t1, -0.05), P(r + 0.2, t0, -0.05), 'ladrillo', 0x8d5540);
    }
    caja(cx - r - 0.06, cx - r, 0, yb, -0.06, 0, 'metal', OSC);
    caja(cx + r, cx + r + 0.06, 0, yb, -0.06, 0, 'metal', OSC);
    caja(cx - 0.03, cx + 0.03, 0, yb + r, -0.06, 0, 'metal', OSC);
  }

  // ---------- WHITE CANOPY WITH ROUNDED CORNERS ----------
  const c0 = 2.95, c1 = 3.4, R = 1.2;
  caja(0.35, 5.15, c0 + 0.05, c1, 0.2, 0.9, 'concreto', BLA);
  caja(13.9, 23.5, c0 + 0.05, c1, -0.7, 0, 'concreto', BLA);
  caja(6.2, 12.8, c0, c1, -R, 0.05, 'concreto', BLA);
  for (let s = 0; s < 2; s++) {
    const cx = s ? 12.8 : 6.2, sg = s ? 1 : -1, n = 6;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI / 2 * i / n, t1 = Math.PI / 2 * (i + 1) / n;
      const xa = cx + sg * R * Math.sin(t0), za = -R * Math.cos(t0);
      const xb = cx + sg * R * Math.sin(t1), zb = -R * Math.cos(t1);
      cuad([xa, c0, za], [xb, c0, zb], [xb, c1, zb], [xa, c1, za], 'concreto', BLA);
      cuad([xa, c1, za], [xb, c1, zb], [xb, c1, 0.05], [xa, c1, 0.05], 'concreto', CON);
      cuad([xa, c0, za], [xb, c0, zb], [xb, c0, 0.05], [xa, c0, 0.05], 'concreto', 0x9b968c);
    }
  }
  caja(5.0, 5.4, c0, c1, 0, 0.9, 'concreto', BLA);

  // ---------- SECOND STOREY ----------
  // left: ribbon window, white sill and lintel
  caja(0.4, 5.4, 4.4, 4.5, 0.8, 0.9, 'concreto', BLA);
  ventana('frente', 0.5, 2.85, 4.5, 5.6, 0.9, {vidrio: VOS, marco: MB, nx: 3});
  ventana('frente', 3.05, 5.3, 4.5, 5.6, 0.9, {vidrio: VOS, marco: MB, nx: 3});
  caja(0.35, 5.45, 5.65, 5.95, 0.65, 1.15, 'concreto', BLA);
  techo(0.4, 5.4, 1.15, 4.8, 5.87, 'concreto', TEJ);
  // left: stepped brick terraces
  box(0.6, 5.4, 5.85, 6.65, 1.9, 4.8);
  cap(0.6, 5.4, 6.65, 1.82, 2.1);
  box(2.3, 5.4, 6.65, 7.3, 2.9, 4.8);
  cap(2.3, 5.4, 7.3, 2.82, 3.1);
  box(0.95, 5.4, 6.2, 8.0, 4.8, 9);
  cap(0.95, 5.4, 8.0, 4.72, 5);
  box(3.3, 5.4, 8.0, 8.6, 5.8, 9);
  cap(3.3, 5.4, 8.6, 5.72, 6);
  baranda('frente', 1.0, 3.2, 8.0, 6.2, {alto: 0.9, color: MB, cada: 0.24});
  // right: large brick parapet before the terrace
  box(5.4, 23.4, 3.3, 5.2, 0, 0.25);
  box(5.4, 5.65, 3.3, 5.2, 0.25, 2.5);
  box(23.15, 23.4, 3.3, 5.2, 0.25, 2.5);
  cap(5.35, 23.45, 5.2, -0.06, 0.32);
  // recessed wall with windows and awning
  ventana('frente', 6, 8.4, 4.2, 5.7, 2.5, {vidrio: VOS, marco: MB, nx: 3});
  ventana('frente', 9, 12.4, 4.2, 5.7, 2.5, {vidrio: VOS, marco: MB, nx: 4});
  ventana('frente', 13.4, 17.4, 4.2, 5.6, 2.5, {vidrio: VOS, marco: MB, nx: 4});
  ventana('frente', 18.2, 22.6, 4.2, 5.6, 2.5, {vidrio: VOS, marco: MB, nx: 4});
  inclinado(13, 23, 5.6, 1.0, 5.9, 2.5, 'metal', 0x4a3a32);
  caja(13, 23, 5.52, 5.6, 0.95, 1.03, 'metal', OSC);
  for (let i = 0; i < 4; i++) caja(13.05 + i * 3.28, 13.11 + i * 3.28, 3.3, 5.6, 0.95, 1.01, 'metal', OSC);
  // vent pipes
  caja(9.6, 9.85, 3.3, 6.0, 1.4, 1.65, 'metal', 0xbdbdb8);
  caja(11.8, 12.1, 3.3, 5.9, 1.4, 1.7, 'metal', 0xd0d0ca);
  caja(11.72, 12.18, 5.9, 6.15, 1.32, 1.78, 'metal', 0xd0d0ca);

  // ---------- THIRD STOREY: TERRACES ----------
  techo(5.4, 14.6, 2.5, 6, 6.23, 'concreto', TEJ);
  caja(5.4, 14.6, 6.05, 6.3, 2.4, 2.6, 'concreto', CON);
  baranda('frente', 5.5, 14.5, 6.3, 2.5, {alto: 1.1, color: MB, cada: 0.22});
  baranda('izq', 2.5, 4.7, 6.3, 5.5, {alto: 1.1, color: MB, cada: 0.24});
  aviso('frente', 5.75, 8.2, 6.5, 7.4, 2.38, 'VENDE APARTAMENTO', {fondo: 0xe8e6e0, tinta: 0xb8322c});
  caja(5.75, 8.2, 6.5, 7.4, 2.4, 2.5, 'liso', 0xe8e6e0);
  box(5.4, 14.6, 6.2, 8.8, 6, 9.8);
  techo(5.4, 14.6, 6, 8.5, 8.83, 'concreto', TEJ);
  ventana('frente', 6, 8.8, 6.35, 8.45, 6, {vidrio: VOS, marco: MB, nx: 3});
  ventana('frente', 9.7, 13.6, 6.35, 8.45, 6, {vidrio: VOS, marco: MB, nx: 4});
  baranda('frente', 5.5, 14.4, 8.8, 6.1, {alto: 1.0, color: MB, cada: 0.24});
  // stepped brick volumes to the right
  box(14.6, 23.35, 6.2, 7.5, 3.4, 6);
  cap(14.55, 23.35, 7.5, 3.32, 3.6);
  box(17.8, 23.35, 7.5, 8.3, 4.6, 6);
  cap(17.75, 23.35, 8.3, 4.52, 4.8);
  box(14.6, 23.35, 6.2, 9.2, 6, 14.9);
  cap(14.55, 23.35, 9.2, 5.92, 6.2);
  box(16.8, 23.3, 9.2, 10.1, 8, 14.9);
  cap(16.75, 23.3, 10.1, 7.92, 8.2);
  box(15.5, 23.15, 8.8, 11.2, 14.9, 24.6, LAD2);
  techo(16.8, 23.3, 8.2, 14.9, 10.13, 'concreto', TEJ);
  techo(15.5, 23.15, 14.9, 24.6, 11.23, 'concreto', TEJ);
  baranda('der', 8, 14.8, 10.1, 23.2, {alto: 1.0, color: 0x3a302b, cada: 0.35});

  // ---------- TOWER ----------
  const Y0 = 8.8, H = 2.7, N = 10, YT = Y0 + H * N;
  const X0 = 1.5, XA = 4.9, XB = 12.3, X1 = 15.5, XM = 8.6;
  box(X0, X1, 6.2, YT, 10.6, 14.9);
  box(5.4, X1, 8.8, YT, 14.9, 24.6);
  box(X0, XA, 6.2, YT, 9, 10.6);
  box(XB, X1, 6.2, YT, 9.8, 10.6);

  const vidDer = [1, 5, 6, 7], vidIzq = [7];
  for (let i = 0; i <= N; i++) {
    const y = Y0 + i * H;
    // balcony slab with brick edge
    caja(XA, XB, y - 0.22, y, 8.65, 10.6, 'concreto', LOSA);
    box(XA, XB, y - 0.35, y + 0.22, 8.5, 8.65);
    box(XB - 0.15, XB, y - 0.35, y + 0.22, 8.65, 9.8);
    if (i === N) break;
    baranda('frente', XA + 0.05, XB - 0.05, y + 0.22, 8.57, {alto: 0.85, color: MB, cada: 0.24});
    baranda('der', 8.6, 9.75, y + 0.22, XB - 0.07, {alto: 0.85, color: MB, cada: 0.24});
    // dividing wall and sliding glass doors
    caja(XM - 0.08, XM + 0.08, y, y + H - 0.22, 8.75, 10.6, 'liso', 0xcfc8bd);
    ventana('frente', XA + 0.2, XM - 0.25, y + 0.05, y + 2.3, 10.6, {vidrio: VOS, marco: MB, nx: 3});
    ventana('frente', XM + 0.25, XB - 0.2, y + 0.05, y + 2.3, 10.6, {vidrio: VOS, marco: MB, nx: 3});
    // balconies enclosed with glass
    if (vidDer.indexOf(i) >= 0) {
      caja(XM + 0.08, XB - 0.15, y, y + H - 0.22, 8.78, 8.84, 'vidrio', VID);
      ventana('frente', XM + 0.08, XB - 0.15, y + 0.05, y + H - 0.25, 8.78, {vidrio: VID, marco: MB, nx: 4});
      pano('der', 8.84, 9.8, y, y + H - 0.22, XB - 0.16, 'vidrio', VID);
    }
    if (vidIzq.indexOf(i) >= 0) {
      caja(XA, XM - 0.08, y, y + H - 0.22, 8.78, 8.84, 'vidrio', VID);
      ventana('frente', XA + 0.02, XM - 0.08, y + 0.05, y + H - 0.25, 8.78, {vidrio: VID, marco: MB, nx: 4});
    }
    // side bays: wide pane plus narrow casement
    const a = y + 0.85, b = y + 2.35;
    const g = i % 4 === 2 ? 0xc3c9c9 : VID;
    ventana('frente', X0 + 0.08, XA - 0.7, a, b, 9, {vidrio: g, marco: MB});
    ventana('frente', XA - 0.7, XA - 0.12, a, b, 9, {vidrio: g, marco: MB});
    caja(X0, XA, a - 0.08, a, 8.92, 9, 'concreto', BLA);
    ventana('frente', XB + 0.12, X1 - 0.65, a, b, 9.8, {vidrio: g, marco: MB});
    ventana('frente', X1 - 0.65, X1 - 0.08, a, b, 9.8, {vidrio: g, marco: MB});
    caja(XB, X1, a - 0.08, a, 9.72, 9.8, 'concreto', BLA);
    // right side
    if (i > 0) {
      ventana('der', 13.2, 13.8, y + 1.2, y + 2.1, X1, {vidrio: VOS, marco: MB});
      ventana('der', 15.6, 17.1, y + 0.95, y + 2.25, X1, {vidrio: VID, marco: MB, nx: 2});
      ventana('der', 21.6, 23.4, y + 0.95, y + 2.25, X1, {vidrio: VID, marco: MB, nx: 2});
    }
    // left side
    ventana('izq', 12.4, 13, y + 1.2, y + 2.1, X0, {vidrio: VOS, marco: MB});
    ventana('izq', 16.2, 17.7, y + 0.95, y + 2.25, 5.4, {vidrio: VID, marco: MB, nx: 2});
    ventana('izq', 19, 20.2, y + 0.95, y + 2.25, 5.4, {vidrio: VID, marco: MB});
    ventana('izq', 21.8, 23.5, y + 0.95, y + 2.25, 5.4, {vidrio: VID, marco: MB, nx: 2});
    // back
    ventana('fondo', 6, 8.2, y + 0.9, y + 2.3, 24.6, {vidrio: VID, marco: MB, nx: 2});
    ventana('fondo', 9.3, 10.3, y + 1.2, y + 2.2, 24.6, {vidrio: VOS, marco: MB});
    ventana('fondo', 11.2, 12.2, y + 1.2, y + 2.2, 24.6, {vidrio: VOS, marco: MB});
    ventana('fondo', 12.9, 15, y + 0.9, y + 2.3, 24.6, {vidrio: VID, marco: MB, nx: 2});
  }
  // projecting service bay on the right side
  box(X1, 16.3, 11.2, YT - 1.2, 18, 20.6, LAD2);
  for (let i = 1; i < N - 1; i++) {
    const y = Y0 + i * H;
    ventana('der', 18.5, 20.1, y + 1.0, y + 2.2, 16.3, {vidrio: VOS, marco: MB, nx: 2});
  }

  // ---------- ROOF ----------
  techo(X0, X1, 10.6, 14.9, YT + 0.03, 'concreto', TEJ);
  techo(5.4, X1, 14.9, 24.6, YT + 0.03, 'concreto', TEJ);
  const P = YT + 0.75;
  box(X0, XA, YT, P, 9, 9.2);
  box(XA, XB, YT, P, 8.5, 8.7);
  box(XA, XA + 0.2, YT, P, 8.7, 9.2);
  box(XB - 0.2, XB, YT, P, 8.7, 10);
  box(XB, X1, YT, P, 9.8, 10);
  box(X0, X0 + 0.2, YT, P, 9.2, 14.9);
  box(X0, 5.6, YT, P, 14.7, 14.9);
  box(5.4, 5.6, YT, P, 14.9, 24.6);
  box(X1 - 0.2, X1, YT, P, 10, 24.6);
  box(5.6, X1 - 0.2, YT, P, 24.4, 24.6);
  cap(X0, XA, P, 8.95, 9.25);
  cap(XA, XB, P, 8.45, 8.75);
  cap(XB, X1, P, 9.75, 10.05);
  baranda('frente', X0 + 0.1, XA, P + 0.12, 9.1, {alto: 0.5, color: 0xa9adad, cada: 1.1});
  baranda('frente', XA, XB, P + 0.12, 8.6, {alto: 0.5, color: 0xa9adad, cada: 1.2});
  baranda('frente', XB, X1 - 0.1, P + 0.12, 9.9, {alto: 0.5, color: 0xa9adad, cada: 1.1});
  // stair and lift core, water tank
  box(8, 12.6, YT, 38.4, 15.5, 20.5, LAD2);
  caja(7.9, 12.7, 38.4, 38.55, 15.4, 20.6, 'concreto', CON);
  ventana('der', 16.5, 18, YT + 1.1, YT + 2, 12.6, {vidrio: VOS, marco: MB});
  caja(13.2, 14.4, YT, YT + 1.6, 12, 13.2, 'metal', 0x8f9494);
}
