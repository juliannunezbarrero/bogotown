export const medidas = { ancho: 83.3, fondo: 68.3, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3553b, LAD2 = 0x8f4934, CON = 0xbab6ae, CON2 = 0xa8a39a, PINK = 0xb48a78;
  const VID = 0x3b484d, MAR = 0x2c2b29, ROOF = 0x85817a, OSC = 0x3a302b;
  const XL = 9.1, XR = 75.1;      // main block
  const P = 3.2, F = 5.5, G = 8.2; // podium front, arcade front, recessed glass
  const T = 4.6, H = 12.5;        // terrace level, parapet top

  // parapet ring with coping
  function parapeto(x0, x1, z0, z1, y0, y1) {
    const e = 0.35;
    caja(x0, x1, y0, y1, z0, z0 + e, 'ladrillo', LAD);
    caja(x0, x1, y0, y1, z1 - e, z1, 'ladrillo', LAD);
    caja(x0, x0 + e, y0, y1, z0 + e, z1 - e, 'ladrillo', LAD);
    caja(x1 - e, x1, y0, y1, z0 + e, z1 - e, 'ladrillo', LAD);
    caja(x0, x1, y1, y1 + 0.12, z0, z0 + e, 'concreto', 0x75655c);
    caja(x0, x1, y1, y1 + 0.12, z1 - e, z1, 'concreto', 0x75655c);
    caja(x0, x0 + e, y1, y1 + 0.12, z0 + e, z1 - e, 'concreto', 0x75655c);
    caja(x1 - e, x1, y1, y1 + 0.12, z0 + e, z1 - e, 'concreto', 0x75655c);
  }

  // ---------- main volumes ----------
  caja(XL, XR, 0, 12, G, 49.2, 'ladrillo', LAD);
  caja(XL, XR, 11, 12, F, G, 'ladrillo', LAD);
  techo(XL + 0.3, XR - 0.3, F + 0.3, 48.9, 12.03, 'concreto', ROOF);
  parapeto(XL, XR, F, 49.2, 12, H);

  // rear block
  caja(6.9, 76.4, 0, 10, 49.2, 68.3, 'ladrillo', LAD);
  techo(7.2, 76.1, 49.5, 68, 10.03, 'concreto', ROOF);
  parapeto(6.9, 76.4, 49.2, 68.3, 10, 10.5);

  // lower side wings
  const W = 8.4;
  for (const [x0, x1] of [[2.3, XL], [XR, 81.6]]) {
    caja(x0, x1, 0, W, 16.8, 44.4, 'ladrillo', LAD);
    techo(x0 + 0.3, x1 - 0.3, 17.1, 44.1, W + 0.03, 'concreto', ROOF);
    parapeto(x0, x1, 16.8, 44.4, W, W + 0.45);
  }
  // oblique rear corners of the wings
  cuad([2.3, 0, 44.4], [6.9, 0, 49.2], [6.9, W, 49.2], [2.3, W, 44.4], 'ladrillo', LAD);
  cuad([2.3, W, 44.4], [XL, W, 44.4], [XL, W, 49.2], [6.9, W, 49.2], 'concreto', ROOF);
  cuad([81.6, 0, 44.4], [76.4, 0, 49.2], [76.4, W, 49.2], [81.6, W, 44.4], 'ladrillo', LAD);
  cuad([81.6, W, 44.4], [XR, W, 44.4], [XR, W, 49.2], [76.4, W, 49.2], 'concreto', ROOF);

  // ---------- podium and terrace ----------
  caja(XL, XR, 2.6, T, P, G, 'ladrillo', LAD);
  caja(XL, XR, 0, 2.6, 4.6, G, 'ladrillo', LAD2);
  techo(XL, XR, P, G, T + 0.02, 'concreto', 0x9a7263);
  caja(XL, XR, T - 0.16, T + 0.06, P - 0.1, P + 0.3, 'concreto', PINK);
  caja(XL, XR, 3.98, 4.06, P - 0.05, P, 'ladrillo', LAD2);
  caja(XL, XR, 2.6, 2.72, P - 0.05, P, 'concreto', 0x8a6556);

  // ---------- arcade ----------
  const X0 = 10.7, paso = (73.5 - 10.7) / 9, S = 9.2;
  const ao = paso / 2, ai = ao - 0.3, rise = 1.2;
  const R = (ai * ai + rise * rise) / (2 * rise), Ro = R + 0.3, cy = S + rise - R;
  const yi = s => cy + Math.sqrt(R * R - ai * ai * s * s);
  const yo = s => cy + Math.sqrt(Ro * Ro - ao * ao * s * s);
  const A = F - 0.1, N = 12;

  // solid brick ends
  caja(XL, X0, T, 11, F, G, 'ladrillo', LAD);
  caja(73.5, XR, T, 11, F, G, 'ladrillo', LAD);

  // columns
  for (let k = 0; k <= 9; k++) {
    const x = X0 + k * paso;
    const extremo = k === 0 || k === 9, doble = k === 3 || k === 6;
    const h = doble ? 0.42 : 0.3;
    caja(x - h, x + h, T, S + 0.1, A - (doble ? 0.04 : 0), extremo ? G : F + 0.75, 'concreto', CON);
    if (!extremo) caja(x - 0.3, x + 0.3, S - 0.02, S + 0.12, F + 0.75, G, 'concreto', CON2);
    if (doble) {
      pano('frente', x - 0.03, x + 0.03, T, S + 0.1, A - 0.05, 'liso', 0x55514c);
      pano('frente', x - 0.03, x + 0.03, S + 0.13, H, F - 0.015, 'liso', 0x5e3a2e);
    }
  }

  for (let k = 0; k < 9; k++) {
    const c = X0 + (k + 0.5) * paso;
    const g = G - 0.06;
    // recessed glazing, rectangular part
    ventana('frente', c - 3.25, c + 3.25, T + 0.05, S, G - 0.03, {vidrio: VID, marco: MAR, nx: 6, ny: 3, grosor: 0.08});
    for (let i = 0; i < N; i++) {
      const s0 = -1 + 2 * i / N, s1 = -1 + 2 * (i + 1) / N;
      const i0 = c + ai * s0, i1 = c + ai * s1, o0 = c + ao * s0, o1 = c + ao * s1;
      const yi0 = yi(s0), yi1 = yi(s1), yo0 = yo(s0), yo1 = yo(s1);
      // brick spandrel
      cuad([o0, yo0, F], [o1, yo1, F], [o1, 11, F], [o0, 11, F], 'ladrillo', LAD);
      // concrete arch ring, front and upper edge
      cuad([i0, yi0, A], [i1, yi1, A], [o1, yo1, A], [o0, yo0, A], 'concreto', CON);
      cuad([o0, yo0, A], [o1, yo1, A], [o1, yo1, F], [o0, yo0, F], 'concreto', CON);
      // vaulted soffit
      cuad([i0, yi0, A], [i1, yi1, A], [i1, yi1, G], [i0, yi0, G], 'concreto', CON2);
      // arched glass above springing
      cuad([i0, S, g], [i1, S, g], [i1, yi1, g], [i0, yi0, g], 'vidrio', VID);
      // dark curved edge frame
      cuad([i0, yi0 - 0.1, g - 0.04], [i1, yi1 - 0.1, g - 0.04], [i1, yi1, g - 0.04], [i0, yi0, g - 0.04], 'metal', MAR);
    }
    for (let m = 1; m < 6; m++) {
      const x = c - 3.25 + 6.5 * m / 6;
      caja(x - 0.035, x + 0.035, S - 0.05, yi((x - c) / ai), g - 0.06, G, 'metal', MAR);
    }
  }

  // ---------- recessed lower floor ----------
  const E0 = 37.6, E1 = 53.6; // solid brick base around the staircase
  caja(E0, E1, 0, 2.6, P, 4.6, 'ladrillo', LAD);
  for (let k = 0; k < 9; k++) {
    const a = X0 + k * paso + 0.45, b = X0 + (k + 1) * paso - 0.45;
    const tramos = [];
    if (b < E0 || a > E1) tramos.push([a, b]);
    else if (a < E0 - 1.5) tramos.push([a, E0 - 0.3]);
    else if (b > E1 + 1.5) tramos.push([E1 + 0.3, b]);
    for (const [u, v] of tramos) {
      ventana('frente', u, v, 0.95, 2.45, 4.6, {vidrio: 0x46525a, marco: MAR, nx: Math.max(2, Math.round((v - u) / 1.2)), ny: 1});
      caja(u, v, 0.8, 0.95, 4.48, 4.6, 'concreto', CON2);
      // light blinds seen in the upper part of some windows
      if (k % 2 === 0) pano('frente', u + 0.1, u + (v - u) * 0.5, 1.75, 2.38, 4.52, 'liso', 0xc3c5c1);
    }
  }
  for (let k = 0; k <= 9; k++) {
    const x = X0 + k * paso;
    if (x < E0 - 0.4 || x > E1 + 0.4) caja(x - 0.3, x + 0.3, 0, 2.6, P + 0.5, 4.6, 'ladrillo', LAD);
  }
  caja(XL, XL + 0.5, 0, 2.6, P, 4.6, 'ladrillo', LAD);
  caja(XR - 0.5, XR, 0, 2.6, P, 4.6, 'ladrillo', LAD);
  ventana('frente', 51.9, 53.2, 0.02, 2.2, P, {vidrio: 0x2f3437, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 38.0, 39.3, 0.02, 2.2, P, {vidrio: 0x2f3437, marco: MAR, nx: 2, ny: 1});

  // ---------- monumental staircase ----------
  const SX0 = 41.8, SX1 = 49.4, Z0 = -1.4, NS = 17;
  const hu = (P - Z0) / NS, al = (T + 0.02) / NS;
  for (let i = 0; i < NS; i++) {
    const z = Z0 + i * hu, y = (i + 1) * al;
    caja(SX0, SX1, 0, y, z, z + hu, 'ladrillo', i % 2 ? 0x84604f : 0x7a5647);
    pano('frente', SX0, SX1, y - 0.06, y, z - 0.012, 'concreto', 0xa58e80);
  }
  // stepped and sloping cheek walls with concrete caps
  const perfil = [[-1.4, 1.35], [-0.5, 1.35], [0.6, 3.3], [1.6, 3.3], [2.8, 5.5], [4.3, 5.5]];
  for (const [a, b] of [[SX0 - 1.9, SX0], [SX1, SX1 + 1.9]]) {
    for (let i = 0; i < perfil.length - 1; i++) {
      const [z0, y0] = perfil[i], [z1, y1] = perfil[i + 1];
      for (const x of [a, b]) {
        const xc = x === a ? a - 0.05 : b + 0.05;
        cuad([x, 0, z0], [x, 0, z1], [x, y1, z1], [x, y0, z0], 'ladrillo', LAD);
        cuad([xc, y0 - 0.35, z0], [xc, y1 - 0.35, z1], [xc, y1, z1], [xc, y0, z0], 'concreto', PINK);
        cuad([x, y0 - 0.35, z0], [x, y1 - 0.35, z1], [xc, y1 - 0.35, z1], [xc, y0 - 0.35, z0], 'concreto', PINK);
      }
      cuad([a - 0.05, y0, z0], [b + 0.05, y0, z0], [b + 0.05, y1, z1], [a - 0.05, y1, z1], 'concreto', 0xc09c8b);
    }
    pano('frente', a, b, 0, 1.0, Z0, 'ladrillo', LAD);
    pano('frente', a - 0.05, b + 0.05, 1.0, 1.35, Z0, 'concreto', PINK);
    pano('fondo', a - 0.05, b + 0.05, T, 5.5, 4.3, 'concreto', PINK);
  }
  // terracotta planters on the terrace
  for (const x of [38.6, 42.5, 48.7, 52.6]) {
    caja(x - 0.35, x + 0.35, T, T + 0.65, 4.0, 4.7, 'liso', 0xa8553a);
    caja(x - 0.43, x + 0.43, T + 0.65, T + 0.8, 3.92, 4.78, 'liso', 0xb7634a);
  }

  // ---------- side facades (inferred) ----------
  for (const [cara, p, q, r] of [['izq', 2.3, 6.9, -1], ['der', 81.6, 76.4, 1]]) {
    rejilla(17.6, 43.6, 0, 8.4, 5, 2, (a0, a1, y0, y1, i, j) => {
      const yb = j === 0 ? 1 : 5.2;
      ventana(cara, a0 + 0.6, a1 - 0.6, yb, yb + 2.2, p, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
    });
    rejilla(50, 67.5, 0, 10, 3, 2, (a0, a1, y0, y1, i, j) => {
      const yb = j === 0 ? 1 : 5.4;
      ventana(cara, a0 + 0.6, a1 - 0.6, yb, yb + (j ? 3 : 2.2), q, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
    });
    // floor band
    const u = r < 0 ? p - 0.05 : p, v = r < 0 ? p : p + 0.05;
    caja(u, v, 4.3, 4.55, 16.8, 44.4, 'concreto', PINK);
    const m = r < 0 ? q - 0.05 : q, n = r < 0 ? q : q + 0.05;
    caja(m, n, 4.3, 4.55, 49.2, 68.3, 'concreto', PINK);
  }
  ventana('frente', 3.5, 7.9, 5.2, 7.4, 16.8, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
  ventana('frente', 76.3, 80.4, 5.2, 7.4, 16.8, {vidrio: VID, marco: MAR, nx: 4, ny: 2});

  // ---------- back facade (inferred, same nine-bay rhythm) ----------
  rejilla(7.9, 75.4, 0, 10, 9, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 4) {
      ventana('fondo', a0 + 1.5, a1 - 1.5, 0.02, 2.8, 68.24, {vidrio: 0x333b3f, marco: MAR, nx: 4, ny: 1, saliente: 0.05});
    } else {
      const yb = j === 0 ? 1 : 5.2;
      ventana('fondo', a0 + 0.6, a1 - 0.6, yb, yb + (j ? 3.4 : 2), 68.24, {vidrio: VID, marco: MAR, nx: 5, ny: 2, saliente: 0.05});
    }
  });

  // ---------- roof details ----------
  for (let i = 0; i < 4; i++) {
    const x = 17 + i * 14.5;
    caja(x, x + 6, 12, 12.35, 22, 34, 'concreto', CON2);
    techo(x + 0.2, x + 5.8, 22.2, 33.8, 12.38, 'vidrio', 0x65757c);
  }
  for (const x of [12.5, 35.2, 54.6, 72]) {
    caja(x - 0.15, x + 0.15, H + 0.1, H + 0.2, F + 0.02, F + 0.3, 'metal', OSC);
  }
}
