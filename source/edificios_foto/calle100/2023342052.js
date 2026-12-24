export const medidas = { ancho: 29.7, fondo: 57.4, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa4614a, BR2 = 0x98573f, CREMA = 0xcabd98, TEJA1 = 0xa9705a, TEJA2 = 0x935c49;
  const MARCO = 0xdedcd2, VID = 0x5d6b72, TUBO = 0xb9b6ae;
  const HE = 12.8, HR = 15.6, F = 0.46, PISO = 2.5;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const P = (p, y) => [p[0], y, p[1]];

  // oblique wall helper: s = distance along the wall, o = outward offset
  function pared(A, B, sg) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const nx = -dz * sg, nz = dx * sg;
    const pt = (s, y, o) => [A[0] + dx * s + nx * o, y, A[1] + dz * s + nz * o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c);
    return { L, pt, q, nx, nz };
  }

  function ventObl(w, s0, s1, y0, y1) {
    w.q(s0, s1, y0, y1, 0.04, 'metal', MARCO);
    const g = 0.07, m = (s0 + s1) / 2;
    w.q(s0 + g, m - 0.03, y0 + g, y1 - g, 0.06, 'vidrio', VID);
    w.q(m + 0.03, s1 - g, y0 + g, y1 - g, 0.06, 'vidrio', VID);
    w.q(s0 - 0.08, s1 + 0.08, y1, y1 + 0.13, 0.05, 'concreto', CREMA);
    w.q(s0 - 0.08, s1 + 0.08, y0 - 0.1, y0, 0.1, 'concreto', CREMA);
    cuad(w.pt(s0 - 0.08, y0, 0), w.pt(s1 + 0.08, y0, 0), w.pt(s1 + 0.08, y0, 0.1), w.pt(s0 - 0.08, y0, 0.1), 'concreto', CREMA);
  }

  function filas(A, B, sg, cols) {
    const w = pared(A, B, sg);
    for (let f = 0; f < 5; f++)
      for (const c of cols) ventObl(w, c[0], c[1], 0.9 + f * PISO, 2.2 + f * PISO);
  }

  function hastial(A, B) {
    const r = mix(A, B, F);
    cuad(P(A, 0), P(r, 0), P(r, HR), P(A, HE), 'ladrillo', BR);
    cuad(P(r, 0), P(B, 0), P(B, HE), P(r, HR), 'ladrillo', BR);
  }

  // volume with a pitched roof, ridge running front to back
  function volumen(FL, FR, BRr, BL, o) {
    const rf = mix(FL, FR, F), rb = mix(BL, BRr, F);
    if (o.f) hastial(FL, FR);
    if (o.b) hastial(BL, BRr);
    const lados = [[FL, BL, 1, o.l], [FR, BRr, -1, o.r]];
    for (const [A, B, sg, libre] of lados) {
      const w = pared(A, B, sg);
      w.q(0, w.L, 0, HE, 0, 'ladrillo', sg > 0 ? BR : BR2);
      const ov = libre ? 0.3 : 0, ye = libre ? HE - 0.18 : HE;
      const n = Math.max(2, Math.round(w.L / 0.5));
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n;
        cuad(w.pt(w.L * t0, ye, ov), w.pt(w.L * t1, ye, ov), P(mix(rf, rb, t1), HR), P(mix(rf, rb, t0), HR),
          'liso', i % 2 ? TEJA1 : TEJA2);
      }
      if (libre) {
        const yb = 12.35, yt = 12.68;
        w.q(0, w.L, yb, yt, ov, 'concreto', CREMA);
        cuad(w.pt(0, yb, 0), w.pt(w.L, yb, 0), w.pt(w.L, yb, ov), w.pt(0, yb, ov), 'concreto', CREMA);
        for (const s of [0, w.L])
          cuad(w.pt(s, yb, 0), w.pt(s, yb, ov), w.pt(s, yt, ov), w.pt(s, HE, 0), 'concreto', CREMA);
      }
    }
  }

  // raised firewall crossing the roof
  function cortafuego(FL, FR, BRr, BL, t, e) {
    const L = Math.hypot(BL[0] - FL[0], BL[1] - FL[1]), t1 = t + e / L, h = 0.3;
    const a0 = mix(FL, BL, t), a1 = mix(FL, BL, t1), b0 = mix(FR, BRr, t), b1 = mix(FR, BRr, t1);
    const r0 = mix(a0, b0, F), r1 = mix(a1, b1, F);
    for (const [e0, e1] of [[a0, a1], [b0, b1]]) {
      cuad(P(e0, HE - 0.1), P(r0, HR - 0.1), P(r0, HR + h), P(e0, HE + h), 'ladrillo', BR);
      cuad(P(e1, HE - 0.1), P(r1, HR - 0.1), P(r1, HR + h), P(e1, HE + h), 'ladrillo', BR);
      cuad(P(e0, HE + h), P(r0, HR + h), P(r1, HR + h), P(e1, HE + h), 'concreto', 0x8d7568);
      cuad(P(e0, HE - 0.1), P(e1, HE - 0.1), P(e1, HE + h), P(e0, HE + h), 'ladrillo', BR);
    }
  }

  // street gable: left half set back, right half projecting, parapet above the roof
  function frenteHastial(xa, xr, xb, zL, zR, zB) {
    const ye = HE + 0.35, yr = HR + 0.35, cop = 0x7d6257;
    const mitad = (x0, y0, x1, y1, z) => {
      cuad([x0, 0, z], [x1, 0, z], [x1, y1, z], [x0, y0, z], 'ladrillo', BR);
      cuad([x0, 0, zB], [x1, 0, zB], [x1, y1, zB], [x0, y0, zB], 'ladrillo', BR);
      cuad([x0, y0, z], [x1, y1, z], [x1, y1, zB], [x0, y0, zB], 'concreto', cop);
      cuad([x0, y0 - 0.1, z - 0.03], [x1, y1 - 0.1, z - 0.03], [x1, y1, z - 0.03], [x0, y0, z - 0.03], 'concreto', cop);
    };
    mitad(xa, ye, xr, yr, zL);
    mitad(xr, yr, xb, ye, zR);
    pano('izq', zL, zB, 0, ye, xa, 'ladrillo', BR);
    pano('der', zR, zB, 0, ye, xb, 'ladrillo', BR2);
    pano('izq', zR, zL, 0, yr, xr, 'ladrillo', BR2);
    // downpipe in the step
    caja(xr - 0.15, xr - 0.02, 0, 15.6, zL - 0.13, zL, 'metal', TUBO);
    // french windows beside the ridge line
    for (let f = 0; f < 5; f++) {
      const y = 0.7 + f * PISO, x0 = xr - 1.3, x1 = xr - 0.25;
      ventana('frente', x0, x1, y, y + 1.65, zL, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      caja(x0 - 0.08, x1 + 0.06, y + 1.65, y + 1.79, zL - 0.06, zL + 0.05, 'concreto', CREMA);
      caja(x0 - 0.08, x1 + 0.06, y - 0.1, y, zL - 0.14, zL + 0.05, 'concreto', CREMA);
      baranda('frente', x0, x1, y, zL - 0.09, { alto: 0.5, color: MARCO, cada: 0.17 });
    }
  }

  function ventFrente(x0, x1, y0, y1, z) {
    ventana('frente', x0, x1, y0, y1, z, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    caja(x0 - 0.1, x1 + 0.1, y1, y1 + 0.14, z - 0.06, z + 0.05, 'concreto', CREMA);
    caja(x0 - 0.1, x1 + 0.1, y0 - 0.1, y0, z - 0.1, z + 0.05, 'concreto', CREMA);
  }

  function puerta(x0, x1, z) {
    caja(x0 - 0.12, x1 + 0.12, 2.15, 2.35, z - 0.35, z + 0.05, 'concreto', CREMA);
    caja(x0 - 0.12, x1 + 0.12, 0, 0.12, z - 0.25, z + 0.05, 'concreto', 0x9a948a);
    ventana('frente', x0, x1, 0.12, 2.15, z, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  }

  // ---------- solid cores ----------
  caja(11.8, 18, 0, 12, 1.2, 9.1, 'ladrillo', BR);
  caja(11, 14, 0, 12, 9, 25.6, 'ladrillo', BR);
  caja(2.6, 8.7, 0, 12, 10.2, 34, 'ladrillo', BR);
  caja(9.2, 13.8, 0, 12, 25.5, 45, 'ladrillo', BR);
  caja(18.5, 24, 0, 12, 46, 55, 'ladrillo', BR);

  // ---------- volumes ----------
  const A = [[11.61, 0.9], [20.19, 0.9], [18.2, 11.5], [10.8, 9.3]];
  const A2 = [[10.8, 9.3], [18.2, 11.5], [14.0, 25.4], [9.6, 25.4]];
  const B = [[2.35, 10.0], [10.75, 10.0], [8.7, 37.1], [0.4, 35.5]];
  const C1 = [[9.6, 25.4], [14.0, 25.4], [20.9, 41.7], [8.7, 37.1]];
  const C2 = [[8.7, 37.1], [20.9, 41.7], [16.2, 47.2], [7.9, 45.8]];
  const D1 = [[20.9, 41.7], [28.9, 45.5], [27.2, 49.8], [16.2, 47.2]];
  const D2 = [[16.2, 47.2], [27.2, 49.8], [24.2, 57.2], [15.1, 55.9]];
  volumen(...A, { f: 1, b: 0, l: 1, r: 1 });
  volumen(...A2, { f: 0, b: 0, l: 0, r: 1 });
  volumen(...B, { f: 1, b: 1, l: 1, r: 0 });
  volumen(...C1, { f: 1, b: 0, l: 0, r: 1 });
  volumen(...C2, { f: 0, b: 1, l: 1, r: 0 });
  volumen(...D1, { f: 1, b: 0, l: 0, r: 1 });
  volumen(...D2, { f: 0, b: 1, l: 1, r: 1 });

  // ---------- street gables ----------
  frenteHastial(11.7, 15.7, 20.3, 0.75, 0.3, 1.1);
  frenteHastial(2.2, 6.1, 10.8, 9.75, 9.3, 10.1);

  // pale repaired band on the front gable
  pano('frente', 11.7, 14.35, 10.0, 10.5, 0.735, 'ladrillo', 0xb39a82);
  pano('izq', 0.75, 1.1, 10.0, 10.5, 11.685, 'ladrillo', 0xb39a82);

  // right half of the front gable: 4 rows, blank at the top
  for (let f = 1; f < 4; f++) ventFrente(17.8, 18.85, 0.5 + f * PISO, 1.6 + f * PISO, 0.3);
  puerta(17.5, 18.95, 0.3);
  // right half of the set back gable
  for (let f = 1; f < 5; f++) ventFrente(9.3, 10.45, 0.45 + f * PISO, 1.6 + f * PISO, 9.3);
  puerta(8.2, 9.6, 9.3);

  // ---------- side windows ----------
  filas(A[0], A[3], 1, [[1.1, 2.7], [4.5, 6.0], [7.1, 7.8]]);
  filas(B[0], B[3], 1, [[1.2, 2.7], [5.0, 6.7], [8.0, 9.5], [12.6, 14.8], [17.6, 19.2], [20.4, 21.7], [23.4, 24.7]]);
  filas(A[1], A[2], -1, [[1.5, 3.0], [4.8, 6.4], [8.2, 9.6]]);
  filas(A2[1], A2[2], -1, [[1.4, 3.0], [4.8, 6.4], [8.2, 9.8], [11.6, 13.0]]);
  filas(C1[1], C1[2], -1, [[1.6, 3.1], [5.0, 6.7], [8.8, 10.5], [12.4, 13.9], [15.3, 16.7]]);
  filas(C2[0], C2[3], 1, [[1.4, 3.0], [5.4, 7.0]]);
  filas(D1[1], D1[2], -1, [[1.6, 3.1]]);
  filas(D2[1], D2[2], -1, [[1.2, 2.8], [5.0, 6.6]]);
  filas(D2[0], D2[3], 1, [[1.4, 3.0], [5.4, 7.0]]);
  // rear gables and the hidden inner gable
  filas(B[3], B[2], 1, [[2.2, 3.4], [5.4, 6.6]]);
  filas(C2[3], C2[2], 1, [[2.2, 3.4], [5.4, 6.6]]);
  filas(D2[3], D2[2], 1, [[2.4, 3.6], [5.8, 7.0]]);
  filas(D1[0], D1[1], -1, [[2.4, 3.5], [5.6, 6.7]]);

  // ---------- roof details ----------
  cortafuego(...B, 0.36, 0.3);
  cortafuego(...B, 0.7, 0.3);
  cortafuego(...B, 0.985, 0.35);
  cortafuego(...A, 0.94, 0.3);
  cortafuego(...C2, 0.94, 0.35);
  cortafuego(...D1, 0.02, 0.35);
  cortafuego(...D2, 0.95, 0.35);
  // vents and small chimneys along the ridges
  const chim = (V, t, a, m, c) => {
    const r = mix(mix(V[0], V[1], F), mix(V[3], V[2], F), t);
    caja(r[0] - a, r[0] + a, 14.9, 16.05, r[1] - a, r[1] + a, m, c);
    caja(r[0] - a - 0.07, r[0] + a + 0.07, 16.05, 16.2, r[1] - a - 0.07, r[1] + a + 0.07, 'concreto', 0x8f867b);
  };
  chim(A, 0.5, 0.2, 'metal', 0x9b9a96);
  chim(B, 0.16, 0.2, 'metal', 0x9b9a96);
  chim(B, 0.52, 0.32, 'ladrillo', BR);
  chim(B, 0.84, 0.2, 'metal', 0x9b9a96);
  chim(A2, 0.55, 0.3, 'ladrillo', BR);
  chim(C1, 0.6, 0.3, 'ladrillo', BR);
  chim(D2, 0.4, 0.3, 'ladrillo', BR);
}
