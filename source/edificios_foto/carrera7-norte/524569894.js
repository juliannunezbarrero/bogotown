export const medidas = { ancho: 12.3, fondo: 7.4, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5640, LAD2 = 0x874936, CREMA = 0xd3c8a4, BLANCO = 0xdcdcd8;
  const TEJA = 0x4b525c, TEJA2 = 0x656d78, VID = 0x3a4650, MARCO = 0xe2e2de;
  const ROJO = 0xb3262e, CONC = 0xa8a39a, METAL = 0xa3adb0, OSC = 0x35302d;

  // ---------- helpers for the oblique saw-tooth front ----------
  // point on wall A->B at distance t, pushed outwards by o
  const pt = (A, B, t, y, o) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    return [A[0] + dx / L * t + dz / L * o, y, A[1] + dz / L * t - dx / L * o];
  };
  const largo = (A, B) => Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
  const placa = (A, B, t0, t1, y0, y1, o, m, c) =>
    cuad(pt(A, B, t0, y0, o), pt(A, B, t1, y0, o), pt(A, B, t1, y1, o), pt(A, B, t0, y1, o), m, c);
  const bloque = (A, B, t0, t1, y0, y1, o, m, c) => {
    placa(A, B, t0, t1, y0, y1, o, m, c);
    cuad(pt(A, B, t0, y1, 0), pt(A, B, t1, y1, 0), pt(A, B, t1, y1, o), pt(A, B, t0, y1, o), m, c);
    cuad(pt(A, B, t0, y0, 0), pt(A, B, t1, y0, 0), pt(A, B, t1, y0, o), pt(A, B, t0, y0, o), m, c);
    cuad(pt(A, B, t0, y0, 0), pt(A, B, t0, y0, o), pt(A, B, t0, y1, o), pt(A, B, t0, y1, 0), m, c);
    cuad(pt(A, B, t1, y0, 0), pt(A, B, t1, y0, o), pt(A, B, t1, y1, o), pt(A, B, t1, y1, 0), m, c);
  };
  const ventOb = (A, B, t0, t1, y0, y1, nx, ny, marco) => {
    const g = 0.07, s = 0.07;
    placa(A, B, t0, t1, y0, y1, 0.025, 'vidrio', VID);
    bloque(A, B, t0, t1, y0, y0 + g, s, 'metal', marco);
    bloque(A, B, t0, t1, y1 - g, y1, s, 'metal', marco);
    bloque(A, B, t0, t0 + g, y0 + g, y1 - g, s, 'metal', marco);
    bloque(A, B, t1 - g, t1, y0 + g, y1 - g, s, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const t = t0 + (t1 - t0) * i / nx;
      bloque(A, B, t - 0.025, t + 0.025, y0 + g, y1 - g, 0.055, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      bloque(A, B, t0 + g, t1 - g, y - 0.025, y + 0.025, 0.055, 'metal', marco);
    }
  };

  // ---------- main two-storey body ----------
  const X0 = 0.08, X1 = 12.22, ZF = 2.05, ZB = 5.35, HB = 7.0, HD = 6.35;
  caja(X0, X1, 0, HB, ZF, ZB, 'liso', CREMA);
  pano('frente', X0, X1, HD - 0.1, HB, ZF - 0.012, 'ladrillo', LAD);
  pano('der', ZF, ZB, 0, HB, X1 + 0.012, 'ladrillo', LAD);

  // white fascia on the cream left side, wrapping to the back
  caja(0.01, 0.2, 6.0, 7.1, ZF, ZB, 'liso', BLANCO);
  caja(0.01, 8.6, 6.3, 7.1, ZB - 0.1, ZB + 0.04, 'liso', BLANCO);
  caja(0.03, 0.12, 0, 0.45, ZF, ZB, 'concreto', CONC);

  // clerestory strip above the projecting bays
  for (let i = 0; i < 4; i++) {
    ventana('frente', 0.5 + i * 2.0, 2.2 + i * 2.0, 6.48, 6.92, ZF - 0.015,
      { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3 });
  }

  // ---------- saw-tooth projecting bays ----------
  const P = [[X0, ZF], [2.5, 0.4], [3.4, ZF], [5.8, 0.2], [7.4, ZF], [9.8, 0.12], [X1, ZF]];
  for (let b = 0; b < 3; b++) {
    const A = P[b * 2], V = P[b * 2 + 1], C = P[b * 2 + 2];
    const L1 = largo(A, V), L2 = largo(V, C);
    placa(A, V, 0, L1, 0, HD, 0, 'ladrillo', LAD);
    placa(V, C, 0, L2, 0, HD, 0, 'ladrillo', LAD2);
    // flat roof of the bay
    cuad([A[0], HD - 0.08, A[1]], [V[0], HD - 0.08, V[1]], [C[0], HD - 0.08, C[1]],
      [(A[0] + C[0]) / 2, HD - 0.08, ZF], 'concreto', 0x86837d);
    // coping, slab line and plinth
    bloque(A, V, 0, L1, HD - 0.14, HD, 0.06, 'concreto', CONC);
    bloque(V, C, 0, L2, HD - 0.14, HD, 0.06, 'concreto', CONC);
    bloque(A, V, 0, L1, 3.12, 3.28, 0.04, 'concreto', CONC);
    bloque(V, C, 0, L2, 3.12, 3.28, 0.04, 'concreto', CONC);
    bloque(A, V, 0, L1, 0, 0.3, 0.04, 'concreto', 0x8b8780);
    bloque(V, C, 0, L2, 0, 0.3, 0.04, 'concreto', 0x8b8780);

    // upper floor: big white-framed window with a pale panel above
    ventOb(A, V, 0.4, L1 - 0.5, 3.75, 5.5, 3, 2, MARCO);
    bloque(A, V, 0.4, L1 - 0.5, 5.5, 6.05, 0.05, 'liso', BLANCO);
    ventOb(V, C, 0.5, L2 - 0.4, 3.75, 5.5, b === 0 ? 1 : 2, 2, MARCO);

    // ground floor
    if (b === 1) {
      ventOb(A, V, 0.4, L1 - 0.45, 0.32, 2.5, 3, 1, OSC);
      // entrance door
      bloque(V, C, 0.45, 1.65, 0.05, 2.45, 0.05, 'metal', OSC);
      placa(V, C, 0.55, 1.02, 0.35, 2.33, 0.06, 'vidrio', VID);
      placa(V, C, 1.08, 1.55, 0.35, 2.33, 0.06, 'vidrio', VID);
    } else {
      ventOb(A, V, 0.4, L1 - 0.5, 0.75, 2.6, 3, 1, MARCO);
      ventOb(V, C, 0.5, L2 - 0.4, 0.75, 2.6, b === 0 ? 1 : 2, 1, MARCO);
    }
  }

  // red awning over the central ground floor
  const toldo = (A, B, t0, t1) => {
    const s = 0.55;
    cuad(pt(A, B, t0, 3.1, 0), pt(A, B, t1, 3.1, 0), pt(A, B, t1, 2.8, s), pt(A, B, t0, 2.8, s), 'liso', ROJO);
    placa(A, B, t0, t1, 2.56, 2.8, s, 'liso', 0x9c1f27);
    cuad(pt(A, B, t0, 3.1, 0), pt(A, B, t0, 2.8, s), pt(A, B, t0, 2.56, s), pt(A, B, t0, 2.56, 0), 'liso', ROJO);
    cuad(pt(A, B, t1, 3.1, 0), pt(A, B, t1, 2.8, s), pt(A, B, t1, 2.56, s), pt(A, B, t1, 2.56, 0), 'liso', ROJO);
  };
  toldo(P[2], P[3], 0.45, largo(P[2], P[3]));
  toldo(P[3], P[4], 0, largo(P[3], P[4]) - 0.45);

  // ---------- dark ribbed roof, rising towards the back ----------
  const RX = 8.7, RY0 = 7.08, RY1 = 7.75, RZ0 = 1.95, RZ1 = 5.35;
  inclinado(X0, RX, RY0, RZ0, RY1, RZ1, 'metal', TEJA);
  pano('fondo', X0, RX, HB, RY1, RZ1, 'liso', BLANCO);
  cuad([X0, HB, RZ0], [X0, HB, RZ1], [X0, RY1, RZ1], [X0, RY0, RZ0], 'liso', BLANCO);
  caja(X0, RX, HB - 0.03, RY0, RZ0, ZF + 0.05, 'metal', 0x8d9296);
  for (let i = 0; i <= 20; i++) {
    const x = X0 + 0.04 + i * 0.425;
    inclinado(x, x + 0.07, RY0 + 0.025, RZ0, RY1 + 0.025, RZ1, 'metal', TEJA2);
  }

  // ---------- taller brick block on the right ----------
  caja(RX, 11.1, HB, 8.15, ZF, ZB, 'ladrillo', LAD);
  caja(RX - 0.05, 11.15, 8.15, 8.27, ZF - 0.05, ZB + 0.04, 'concreto', CONC);

  // low flat roof and parapet at the right end
  techo(11.1, X1, ZF, ZB, HB + 0.01, 'concreto', 0x86837d);
  caja(11.1, X1, HB, 7.2, ZF, ZF + 0.12, 'concreto', CONC);
  caja(X1 - 0.12, X1, HB, 7.2, ZF, ZB, 'concreto', CONC);
  caja(11.1, X1, HB, 7.2, ZB - 0.12, ZB, 'concreto', CONC);

  // galvanised duct with its cap
  caja(11.4, 11.85, HB, 8.6, 4.4, 4.85, 'metal', METAL);
  caja(11.33, 11.92, 8.6, 8.72, 4.33, 4.92, 'metal', 0x8c979a);
  for (let i = 0; i < 2; i++) {
    caja(11.38, 11.87, 7.5 + i * 0.55, 7.54 + i * 0.55, 4.38, 4.87, 'metal', 0x8c979a);
  }

  // ---------- lower rear volume following the lot ----------
  const Q = [[X0, ZB], [X0, 6.62], [5.45, 7.32], [6.4, ZB]];
  const HR = 4.9;
  for (let i = 0; i < 3; i++) {
    const a = Q[i], c = Q[i + 1];
    cuad([a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], HR, c[1]], [a[0], HR, a[1]], 'liso', CREMA);
  }
  cuad([Q[0][0], HR - 0.15, Q[0][1]], [Q[1][0], HR - 0.15, Q[1][1]],
    [Q[2][0], HR - 0.15, Q[2][1]], [Q[3][0], HR - 0.15, Q[3][1]], 'concreto', 0x86837d);
  // white band around the top of the rear volume (B->A order points outwards)
  for (let i = 0; i < 3; i++) {
    const a = Q[i + 1], c = Q[i];
    bloque(a, c, 0, largo(a, c), HR - 0.5, HR, -0.04, 'liso', BLANCO);
    bloque(a, c, 0, largo(a, c), HR - 0.5, HR, 0.04, 'liso', BLANCO);
  }

  // ---------- side and back openings ----------
  ventana('izq', 2.9, 4.5, 3.9, 5.2, X0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 2.8, 4.5, 3.8, 5.3, X1 + 0.015, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 7.2, 8.8, 3.8, 5.2, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.8, 11.4, 3.8, 5.2, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.8, 11.4, 1.0, 2.4, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(7.4, 8.4, 0, 2.2, ZB - 0.02, ZB + 0.04, 'metal', 0x6d7274);
}
