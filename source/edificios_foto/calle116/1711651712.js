export const medidas = { ancho: 37.0, fondo: 57.2, alto: 27.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xaa9d8b, NEG = 0x27282c, SILL = 0x625b4f, MAR = 0x1b1d20;
  const CLARO = 0xc3cbcf, GRIS = 0x87929a, OSC = 0x3a4147;
  const X0 = 18.56, X1 = 36.92, F = 0.95, B = 27.0, R = 0.3;
  const P = F + R, XI = X0 + R, XD = X1 - R, ZB = B - R;
  const N = 7, H = 2.85, S0 = 5.4, Y1 = 4.2, HV = 1.8;
  const YT = S0 + (N - 1) * H + HV; // underside of the parapet band
  const TOP = 25.8, ROOF = 24.9;
  const sill = k => S0 + k * H;

  // ---------- main volumes ----------
  caja(XI, XD, 0, Y1, P + 0.5, ZB, 'liso', NEG);
  caja(XI, XD, Y1, ROOF, P, ZB, 'liso', NEG);
  techo(XI, XD, P, ZB, ROOF + 0.02, 'concreto', 0x85837d);

  // brick box with its underside closed (seen from the street)
  const bloque = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    const y = y0 - 0.006;
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', 0x6d6559);
  };
  // soffit of the overhang above the ground floor
  cuad([XI, Y1 - 0.01, P], [XD, Y1 - 0.01, P], [XD, Y1 - 0.01, P + 0.5], [XI, Y1 - 0.01, P + 0.5], 'liso', 0x3a3835);

  const huecos = (a, b, ops, fn) => {
    let c = a;
    for (const o of ops) {
      if (o[0] - c > 0.02) fn(c, o[0]);
      c = o[1];
    }
    if (b - c > 0.02) fn(c, b);
  };

  // ---------- front facade ----------
  const u = v => X0 + v * (X1 - X0) / 18.5;
  const A0 = u(0.9), A1 = u(2.5);    // left window
  const T0 = u(3.45), T1 = u(5.4);   // continuous dark vertical strip
  const C0 = u(6.3), C1 = u(8.2);    // third window
  const D0 = u(9.4), D1 = u(11.4);   // fourth window

  const barraV = (x, y0, y1) => caja(x - 0.03, x + 0.03, y0, y1, P - 0.06, P, 'metal', MAR);
  const barraH = (x0, x1, y) => caja(x0, x1, y - 0.03, y + 0.03, P - 0.06, P, 'metal', MAR);
  const conRejilla = (a, b, y0, y1, vid) => {
    const m = a + 0.42;
    ventana('frente', a, m, y0, y1, P, {vidrio: OSC, marco: MAR, grosor: 0.05});
    ventana('frente', m, b, y0, y1, P, {vidrio: vid, marco: MAR, grosor: 0.06});
    barraH(a, b, y0 + 0.38);
    for (let i = 0; i < 4; i++) {
      const y = y1 - 0.14 - i * 0.12;
      caja(a + 0.05, m - 0.05, y - 0.035, y + 0.035, P - 0.05, P, 'metal', 0x303338);
    }
  };

  for (let k = 0; k < N; k++) {
    const s = sill(k), yb = k === 0 ? Y1 : s - (H - HV);
    const y0 = s + 0.03, y1 = s + 1.65;

    // horizontal brick bands with their dark coping
    if (k === 0) {
      bloque(X0, X1, yb, s, F, P);
      caja(T0, X1, s, s + 0.06, F - 0.06, P, 'concreto', SILL);
    } else {
      bloque(X0, T0, yb, s, F, P);
      bloque(T1, X1, yb, s, F, P);
      caja(C0, X1, s, s + 0.06, F - 0.06, P, 'concreto', SILL);
    }
    caja(A0 - 0.08, A1 + 0.08, s, s + 0.05, F - 0.06, P, 'concreto', SILL);

    // brick piers
    caja(X0, A0, s, s + HV, F, P, 'ladrillo', BR);
    caja(A1, T0, s, s + HV, F, P, 'ladrillo', BR);
    if (k > 0) caja(T1, C0, s, s + HV, F, P, 'ladrillo', BR);

    // left window: mullion on the right, low transom
    ventana('frente', A0, A1, y0, y1, P, {vidrio: CLARO, marco: MAR});
    barraV(A1 - 0.42, y0, y1);
    barraH(A0, A1, y0 + 0.38);

    // strip window with louvre
    conRejilla(T0 + 0.05, T1 - 0.08, y0, y1, k % 3 === 0 ? GRIS : 0xa9b3b8);

    // third window: mullion on the left, low transom
    ventana('frente', C0 + 0.03, C1, y0, y1, P, {vidrio: CLARO, marco: MAR});
    barraV(C0 + 0.42, y0, y1);
    barraH(C0 + 0.03, C1, y0 + 0.38);

    // fourth window with louvre
    conRejilla(D0, D1, y0, y1, k % 2 === 0 ? 0xb4bcbf : GRIS);

    // small black vents under the louvres
    caja(D0 + 0.1, D0 + 0.4, s - 0.28, s, F - 0.05, F, 'metal', 0x2c2d30);
    if (k === 0) caja(T0 + 0.02, T0 + 0.3, s - 0.28, s, F - 0.05, F, 'metal', 0x2c2d30);
  }
  // parapet
  bloque(X0, X1, YT, TOP, F, P);

  // ---------- right side ----------
  const negroFin = 6.0;
  const vDer = [[7.2, 9.4], [10.6, 12.8], [14.6, 16.8], [18.0, 20.2], [22.0, 24.2]];
  for (let k = 0; k < N; k++) {
    const s = sill(k), yb = k === 0 ? Y1 : s - (H - HV);
    const y0 = s + 0.03, y1 = s + 1.65;
    bloque(XD, X1, yb, s, P, ZB);
    caja(XD, X1 + 0.06, s, s + 0.06, F - 0.06, negroFin, 'concreto', SILL);
    // corner window in the dark band
    ventana('der', P + 0.2, P + 2.2, y0, y1, XD, {vidrio: 0xd0d8da, marco: MAR, nx: 2});
    ventana('der', P + 2.7, P + 4.2, y0, y1, XD, {vidrio: OSC, marco: MAR});
    huecos(negroFin, ZB, vDer, (a, b) => caja(XD, X1, s, s + HV, a, b, 'ladrillo', BR));
    for (const v of vDer) {
      ventana('der', v[0], v[1], y0, y1, XD, {vidrio: CLARO, marco: MAR, nx: 3});
      caja(XD, X1 + 0.05, s, s + 0.05, v[0], v[1], 'concreto', SILL);
    }
  }
  bloque(XD, X1, YT, TOP, P, ZB);

  // ---------- left side ----------
  const vIzq = [[6.0, 7.6], [11.0, 12.6], [16.0, 17.6], [21.0, 22.6]];
  for (let k = 0; k < N; k++) {
    const s = sill(k), yb = k === 0 ? Y1 : s - (H - HV);
    bloque(X0, XI, yb, s, P, ZB);
    huecos(P, ZB, vIzq, (a, b) => caja(X0, XI, s, s + HV, a, b, 'ladrillo', BR));
    for (const v of vIzq)
      ventana('izq', v[0], v[1], s + 0.03, s + 1.65, XI, {vidrio: CLARO, marco: MAR, nx: 2});
  }
  bloque(X0, XI, YT, TOP, P, ZB);

  // ---------- back of the tower ----------
  const vFon = [[20.2, 22.2], [23.8, 25.8], [29.4, 31.4], [33.0, 35.0]];
  for (let k = 0; k < N; k++) {
    const s = sill(k), yb = k === 0 ? Y1 : s - (H - HV);
    bloque(X0, X1, yb, s, ZB, B);
    huecos(X0, X1, vFon, (a, b) => caja(a, b, s, s + HV, ZB, B, 'ladrillo', BR));
    for (const v of vFon)
      ventana('fondo', v[0], v[1], s + 0.03, s + 1.65, ZB, {vidrio: CLARO, marco: MAR, nx: 2});
  }
  bloque(X0, X1, YT, TOP, ZB, B);

  // ---------- parapet coping ----------
  caja(X0, X1, TOP, TOP + 0.07, F - 0.05, P, 'concreto', 0x8b8375);
  caja(X0, X1, TOP, TOP + 0.07, ZB, B, 'concreto', 0x8b8375);
  caja(X0, XI, TOP, TOP + 0.07, P, ZB, 'concreto', 0x8b8375);
  caja(XD, X1 + 0.05, TOP, TOP + 0.07, P, ZB, 'concreto', 0x8b8375);

  // ---------- roof: stair and lift core ----------
  caja(24.5, 29.5, ROOF, 27.1, 15.5, 20.5, 'ladrillo', BR);
  caja(24.4, 29.6, 27.1, 27.2, 15.4, 20.6, 'concreto', 0x8b8375);
  pano('frente', 26.4, 27.3, ROOF + 0.03, 26.9, 15.48, 'metal', 0x4a4c4f);
  caja(31.5, 33.0, ROOF, 25.9, 17, 18.5, 'metal', 0x8e9294);

  // ---------- side entrance on the ground floor ----------
  ventana('der', 7.0, 10.4, 0.05, 2.9, XD, {vidrio: OSC, marco: MAR, nx: 4});
  caja(XD, X1, 2.95, 3.1, 6.7, 10.7, 'metal', MAR);

  // ---------- low rear volume ----------
  const PX0 = 1.6, PZ1 = 55.3, PH = 4.1;
  caja(PX0, X1, 0, PH, B, PZ1, 'concreto', 0x8f887c);
  techo(PX0, X1, B, PZ1, PH + 0.02, 'concreto', 0x7d7b76);
  caja(PX0, X0, PH, 4.6, B, B + 0.25, 'concreto', 0x9a9284);
  caja(PX0, X1, PH, 4.6, PZ1 - 0.25, PZ1, 'concreto', 0x9a9284);
  caja(PX0, PX0 + 0.25, PH, 4.6, B + 0.25, PZ1 - 0.25, 'concreto', 0x9a9284);
  caja(X1 - 0.25, X1, PH, 4.6, B + 0.25, PZ1 - 0.25, 'concreto', 0x9a9284);
  for (let i = 0; i < 4; i++) {
    const a = 3.0 + i * 3.9;
    ventana('frente', a, a + 2.2, 1.1, 3.0, B, {vidrio: GRIS, marco: MAR, nx: 2});
  }
  for (let i = 0; i < 7; i++) {
    const a = 3.6 + i * 4.8;
    ventana('fondo', a, a + 2.4, 1.1, 3.0, PZ1, {vidrio: GRIS, marco: MAR, nx: 2});
  }
}
