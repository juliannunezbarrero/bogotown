export const medidas = { ancho: 20.0, fondo: 33.8, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9623f, LAD2 = 0x98553a, LADOSC = 0x7d4a38;
  const CON = 0xb3a78f, BLA = 0xd9d8d2, GRIS = 0x8b8c8a, OSC = 0x24211f;
  const VID = 0x5f6c73, VID2 = 0x8d979a, MAR = 0x8c8168, REJ = 0xd6d2c4;
  const H = 15.3;      // roof slab level
  const T = 3.75;      // top of the ground floor recess
  const A = 0.1;       // main facade plane
  const B = 0.45;      // recessed central bay
  const C = 0.3;       // right bay
  const X0 = 0.1, X1 = 20.0;

  // ---------- MASSING ----------
  // front strip, ground floor on both sides of the entrance recess
  caja(X0, 6.9, 0, T, A, 3.4, 'ladrillo', LAD);
  caja(13.1, 16.3, 0, T, A, 3.4, 'ladrillo', LAD);
  caja(16.3, X1, 0, T, C, 3.4, 'ladrillo', LAD);
  // front strip, upper floors with stepped bays
  caja(X0, 9.4, T, H, A, 3.4, 'ladrillo', LAD);
  caja(9.4, 12.7, T, H, B, 3.4, 'ladrillo', LAD2);
  caja(12.7, 16.3, T, H, A, 3.4, 'ladrillo', LAD);
  caja(16.3, X1, T, H, C, 3.4, 'ladrillo', LAD);
  // main bodies around the side light well
  caja(X0, X1, 0, H, 3.4, 12.1, 'ladrillo', LAD);
  caja(5.4, X1, 0, H, 12.1, 22.2, 'ladrillo', LAD);
  caja(X0, X1, 0, H, 22.2, 33.7, 'ladrillo', LAD);

  // ---------- ROOF SURFACE, CORNICE, PARAPETS ----------
  techo(X0, X1, 0.5, 12.1, H + 0.02, 'concreto', GRIS);
  techo(5.4, X1, 12.1, 22.2, H + 0.02, 'concreto', GRIS);
  techo(X0, X1, 22.2, 33.7, H + 0.02, 'concreto', GRIS);
  caja(X0, X1, 14.95, 15.65, -0.25, 0.6, 'concreto', CON);
  cuad([X0, 14.95, -0.25], [X1, 14.95, -0.25], [X1, 14.95, 0.5], [X0, 14.95, 0.5], 'concreto', 0x8f856f);
  caja(X0, X1, 15.65, 15.72, -0.3, 0.65, 'concreto', 0x9c917b);
  caja(X0, 0.35, H, 15.65, 0.6, 12.1, 'ladrillo', LAD2);
  caja(X1 - 0.25, X1, H, 15.65, 0.6, 33.7, 'ladrillo', LAD2);
  caja(X0, 5.4, H, 15.65, 11.85, 12.1, 'ladrillo', LAD2);
  caja(5.4, 5.65, H, 15.65, 11.85, 22.45, 'ladrillo', LAD2);
  caja(X0, 5.4, H, 15.65, 22.2, 22.45, 'ladrillo', LAD2);
  caja(X0, 0.35, H, 15.65, 22.45, 33.7, 'ladrillo', LAD2);
  caja(0.35, X1 - 0.25, H, 15.65, 33.45, 33.7, 'ladrillo', LAD2);

  // ---------- MAIN FACADE, UPPER FLOORS (4 rows) ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 4.88 + f * 2.72, y1 = y0 + 1.5;
    const cl = f % 2 ? VID : VID2;
    ventana('frente', 1.1, 2.4, y0, y1, A, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 3.7, 6.15, y0, y1, A, {vidrio: cl, marco: MAR, nx: 3});
    ventana('frente', 6.3, 8.8, y0, y1, A, {vidrio: VID, marco: MAR, nx: 3});
    ventana('frente', 10.2, 11.85, y0 + 0.1, y1, B, {vidrio: VID2, marco: MAR, nx: 2});
    ventana('frente', 13.4, 15.8, y0, y1, A, {vidrio: f === 0 ? 0x3d4448 : cl, marco: MAR, nx: 3});
    ventana('frente', 16.95, 18.5, y0 + 0.05, y1, C, {vidrio: f === 0 ? 0x3d4448 : VID, marco: MAR, nx: 2});
    // brick sills
    const s = [[1.0, 2.5, A], [3.6, 8.9, A], [10.1, 11.95, B], [13.3, 15.9, A], [16.85, 18.6, C]];
    for (let k = 0; k < s.length; k++) {
      caja(s[k][0], s[k][1], y0 - 0.1, y0, s[k][2] - 0.07, s[k][2] + 0.05, 'ladrillo', LADOSC);
    }
  }

  // ---------- GROUND FLOOR ----------
  // windows with pale security bars
  const bajos = [[1.1, 2.5, A], [3.7, 6.2, A], [13.4, 15.8, A], [16.85, 18.5, C]];
  for (let k = 0; k < bajos.length; k++) {
    const a0 = bajos[k][0], a1 = bajos[k][1], p = bajos[k][2];
    ventana('frente', a0, a1, 2.1, 3.6, p, {vidrio: 0x3a4042, marco: MAR, nx: 2});
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.018, x + 0.018, 2.13, 3.57, p - 0.07, 'metal', REJ);
    }
    caja(a0 - 0.1, a1 + 0.1, 2.0, 2.1, p - 0.08, p + 0.05, 'ladrillo', LADOSC);
  }
  // low plinth
  caja(X0, 6.9, 0, 0.35, A - 0.05, A + 0.05, 'concreto', 0x8a7a6a);
  caja(13.1, 16.3, 0, 0.35, A - 0.05, A + 0.05, 'concreto', 0x8a7a6a);
  caja(16.3, X1, 0, 0.35, C - 0.05, C + 0.05, 'concreto', 0x8a7a6a);

  // entrance recess: ceiling, dark lintel, back wall
  cuad([6.9, T - 0.01, A], [13.1, T - 0.01, A], [13.1, T - 0.01, 3.4], [6.9, T - 0.01, 3.4], 'liso', 0x5a4a40);
  caja(6.9, 13.1, 3.6, T, B, B + 0.25, 'concreto', 0x6e5a4c);
  // garage door (right) with brick band above
  pano('frente', 10.3, 13.0, 0, 1.75, 3.37, 'metal', OSC);
  for (let i = 0; i <= 14; i++) {
    const x = 10.35 + i * 0.185;
    pano('frente', x, x + 0.035, 0, 1.75, 3.33, 'metal', 0x46413c);
  }
  caja(10.2, 13.1, 1.75, 2.5, 2.9, 3.4, 'ladrillo', LAD2);
  cuad([10.2, 1.75, 2.9], [13.1, 1.75, 2.9], [13.1, 1.75, 3.4], [10.2, 1.75, 3.4], 'liso', 0x3a302a);
  ventana('frente', 10.4, 12.9, 2.6, 3.5, 3.4, {vidrio: 0x2c3336, marco: 0x3a3632, nx: 4});
  // raised entrance with steps (left)
  caja(6.9, 10.2, 0, 1.2, 2.1, 3.4, 'concreto', 0x94897a);
  for (let i = 0; i < 6; i++) {
    caja(7.6, 9.6, 0, 0.2 + i * 0.17, 0.55 + i * 0.26, 2.1, 'concreto', 0xa1978a);
  }
  ventana('frente', 7.5, 9.7, 1.2, 3.5, 3.4, {vidrio: 0x354044, marco: 0x4a4038, nx: 3});
  baranda('der', 2.15, 3.35, 1.2, 10.15, {alto: 0.85, color: 0xc9c7c0, cada: 0.2});
  // sloping handrails, resting on posts
  for (const x of [7.62, 9.54]) {
    caja(x, x + 0.05, 0, 1.1, 0.56, 0.61, 'metal', 0xc9c7c0);
    caja(x, x + 0.05, 1.0, 2.1, 2.1, 2.15, 'metal', 0xc9c7c0);
    inclinado(x, x + 0.05, 1.1, 0.56, 2.1, 2.15, 'metal', 0xc9c7c0);
  }

  // rainwater pipe at the right end
  caja(19.74, 19.86, 0, 14.95, C - 0.12, C + 0.02, 'metal', 0xb5b7b8);

  // ---------- PENTHOUSE LEVEL (set back, light volumes) ----------
  caja(0.9, 6.6, H, 17.5, 2.2, 10.8, 'liso', BLA);
  caja(0.7, 6.8, 17.5, 17.65, 2.0, 11.0, 'concreto', GRIS);
  ventana('frente', 1.2, 3.4, 15.85, 17.25, 2.2, {vidrio: VID, marco: 0x5c5f60, nx: 3});
  ventana('frente', 3.7, 6.3, 15.85, 17.25, 2.2, {vidrio: 0x434d52, marco: 0x5c5f60, nx: 4});
  caja(8.0, 13.6, H, 17.3, 2.6, 11.2, 'liso', 0xc4c3bd);
  inclinado(7.9, 13.7, 17.3, 2.5, 17.75, 6.5, 'metal', 0x6f7375);
  inclinado(7.9, 13.7, 17.75, 6.5, 17.3, 11.3, 'metal', 0x6f7375);
  for (const x of [8.0, 13.6]) {
    cuad([x, 17.3, 2.6], [x, 17.3, 11.2], [x, 17.74, 6.5], [x, 17.74, 6.5], 'liso', 0xc4c3bd);
  }
  ventana('frente', 8.3, 13.3, 15.85, 17.1, 2.6, {vidrio: 0x4b565b, marco: 0x5c5f60, nx: 6});
  caja(14.6, 19.3, H, 17.75, 1.9, 11.2, 'liso', BLA);
  caja(14.4, 19.5, 17.75, 17.9, 1.7, 11.4, 'concreto', GRIS);
  ventana('frente', 14.9, 18.9, 15.85, 17.5, 1.9, {vidrio: VID2, marco: 0x77797a, nx: 5});
  ventana('der', 2.4, 5.4, 15.85, 17.4, 19.3, {vidrio: VID, marco: 0x77797a, nx: 3});
  ventana('izq', 3.0, 6.0, 15.85, 17.2, 0.9, {vidrio: VID, marco: 0x5c5f60, nx: 3});
  // pergola in front of the left penthouse
  for (const x of [3.6, 6.5]) caja(x, x + 0.1, H, 17.35, 0.9, 1.0, 'metal', 0x5a4c40);
  caja(3.5, 6.7, 17.35, 17.45, 0.85, 1.0, 'metal', 0x5a4c40);
  for (let i = 0; i < 7; i++) {
    const x = 3.6 + i * 0.49;
    caja(x, x + 0.07, 17.35, 17.45, 1.0, 2.2, 'metal', 0x5a4c40);
  }
  // rear rooftop volumes: stair / lift core and rear penthouse
  caja(9.5, 14.0, H, 18.0, 13.5, 18.5, 'ladrillo', LAD2);
  caja(9.3, 14.2, 18.0, 18.15, 13.3, 18.7, 'concreto', GRIS);
  caja(3.0, 17.0, H, 17.5, 23.6, 31.0, 'liso', BLA);
  caja(2.8, 17.2, 17.5, 17.65, 23.4, 31.2, 'concreto', GRIS);
  rejilla(3.6, 16.4, 15.85, 17.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.0, {vidrio: VID, marco: 0x77797a, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  // chimneys
  for (const c of [[13.85, 3.0], [7.2, 5.0], [19.35, 5.8]]) {
    caja(c[0], c[0] + 0.4, H, 18.25, c[1], c[1] + 0.4, 'ladrillo', LADOSC);
    caja(c[0] - 0.06, c[0] + 0.46, 18.25, 18.35, c[1] - 0.06, c[1] + 0.46, 'concreto', GRIS);
    caja(c[0] + 0.1, c[0] + 0.3, 18.35, 18.6, c[1] + 0.1, c[1] + 0.3, 'metal', 0x6a6c6d);
  }

  // ---------- BACK FACADE AND LIGHT WELL ----------
  for (let f = 0; f < 5; f++) {
    const y0 = 2.1 + f * 2.72 + (f ? 0.06 : 0), y1 = y0 + 1.5;
    const xs = [[1.1, 2.6], [3.8, 6.4], [7.6, 9.2], [10.8, 12.4], [13.6, 16.2], [17.4, 18.9]];
    for (let k = 0; k < xs.length; k++) {
      ventana('fondo', xs[k][0], xs[k][1], y0, y1, 33.7, {vidrio: (f + k) % 3 ? VID : VID2, marco: MAR, nx: xs[k][1] - xs[k][0] > 2 ? 3 : 2});
    }
    // light well faces
    ventana('fondo', 1.4, 3.6, y0, y1, 12.1, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 1.4, 3.6, y0, y1, 22.2, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 13.3, 15.1, y0, y1, 5.4, {vidrio: VID2, marco: MAR, nx: 2});
    ventana('izq', 16.4, 17.9, y0 + 0.4, y1, 5.4, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 19.2, 21.0, y0, y1, 5.4, {vidrio: VID2, marco: MAR, nx: 2});
  }
  // back service door
  pano('fondo', 9.5, 10.5, 0, 2.1, 33.73, 'metal', 0x4a4540);

  // ---------- PARTY WALLS: slab lines on blank brick ----------
  for (let f = 1; f < 5; f++) {
    const y = 1.45 + f * 2.72;
    pano('izq', 3.4, 12.1, y, y + 0.2, X0 - 0.02, 'concreto', 0xa08d78);
    pano('izq', 22.2, 33.7, y, y + 0.2, X0 - 0.02, 'concreto', 0xa08d78);
    pano('der', 3.4, 33.7, y, y + 0.2, X1 - 0.0, 'concreto', 0xa08d78);
  }
}
