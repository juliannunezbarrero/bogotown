export const medidas = { ancho: 27.4, fondo: 25.6, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0705a, LAD2 = 0x9c5d49, LADG = 0xa3523a, CON = 0xa39c8e, CON2 = 0x8d8678;
  const VID = 0x8b9bb0, VID2 = 0x5d6b74, MAR = 0xb8b4a8, OSC = 0x3a2c27, AZUL = 0x1b2f8f;
  const H0 = 5.6, PISO = 2.9, ZB = 24.8, W = 18.3, ZG = 2.6;

  // ---- helpers for oblique geometry (points in plan are [x, z]) ----
  const muro = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  const muros = (pts, y0, y1, m, c) => {
    for (let i = 0; i < pts.length - 1; i++) muro(pts[i], pts[i + 1], y0, y1, m, c);
  };
  const tapa = (pts, y, m, c) => {
    const v = (p) => [p[0], y, p[1]];
    const n = pts.length;
    for (let i = 1; i < n - 1; i += 2) {
      if (i + 2 < n) cuad(v(pts[0]), v(pts[i]), v(pts[i + 1]), v(pts[i + 2]), m, c);
      else {
        const a = pts[i + 1], b = pts[0];
        cuad(v(b), v(pts[i]), v(a), [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], m, c);
      }
    }
  };
  // panel lying on the oblique wall p->q, pushed outwards by off
  const franja = (p, q, t0, t1, y0, y1, off, m, c) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    muro([p[0] + dx * t0 + nx, p[1] + dz * t0 + nz],
         [p[0] + dx * t1 + nx, p[1] + dz * t1 + nz], y0, y1, m, c);
  };
  const ventObl = (p, q, t0, t1, y0, y1, n) => {
    franja(p, q, t0, t1, y0, y1, 0.03, 'metal', MAR);
    const L = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2), g = 0.07 / L;
    const w = (t1 - t0) / n;
    for (let i = 0; i < n; i++)
      franja(p, q, t0 + i * w + g, t0 + (i + 1) * w - g, y0 + 0.07, y1 - 0.07, 0.06, 'vidrio', VID);
  };

  // ================= GROUND FLOOR + MEZZANINE (set back) =================
  const D = [24.6, 9.5], E = [26.8, ZB];
  caja(0, 23.2, 0, H0, ZG, 9.5, 'concreto', CON2);
  caja(0, 24.4, 0, H0, 9.5, ZB, 'ladrillo', LAD);
  const g1 = [23.2, 3.4], g2 = [24.4, 9.5];
  muro(g1, g2, 0, H0, 'concreto', CON);
  muro(g2, D, 0, H0, 'concreto', CON);
  muro(D, E, 0, H0, 'ladrillo', LAD);
  muro(E, [24.4, ZB], 0, H0, 'ladrillo', LAD);
  ventObl(g1, g2, 0.14, 0.52, 0.35, 2.45, 2);
  ventObl(g1, g2, 0.56, 0.94, 0.35, 2.45, 2);
  ventObl(g1, g2, 0.14, 0.52, 3.6, 5.4, 2);
  ventObl(g1, g2, 0.56, 0.94, 3.6, 5.4, 2);
  franja(g1, g2, 0.12, 0.96, 3.05, 3.45, 0.05, 'ladrillo', LADG);

  // left brick wing wall with the corporate lettering
  caja(0, 0.35, 0, H0, 0, ZG, 'ladrillo', LADG);
  aviso('der', 0.55, 2.35, 3.1, 3.55, 0.37, 'AXA COLPATRIA', {fondo: 0xa3523a, tinta: 0x4a3a34});
  pano('der', 0.65, 1.25, 3.7, 4.35, 0.37, 'metal', 0x54443d);
  pano('der', 1.5, 2.15, 3.7, 4.35, 0.37, 'metal', 0x54443d);

  // entrance bay (Av. 15 No 104-33)
  caja(0.35, 6.0, 4.95, H0, 2.35, ZG, 'ladrillo', LADG);
  caja(1.5, 2.2, 0, 4.95, 2.2, ZG, 'concreto', CON);
  caja(4.5, 5.25, 0, 4.95, 2.2, ZG, 'concreto', CON);
  caja(0.35, 6.0, 2.85, 3.55, 2.3, ZG, 'concreto', CON);
  aviso('frente', 2.2, 4.5, 2.98, 3.4, 2.28, 'AV. 15 N° 104-33', {fondo: 0xa39c8e, tinta: 0x2c2824});
  ventana('frente', 0.4, 1.5, 3.6, 4.9, ZG, {vidrio: VID2, marco: 0x6d665b});
  ventana('frente', 2.2, 4.5, 3.6, 4.9, ZG, {vidrio: VID2, marco: 0x6d665b});
  ventana('frente', 5.25, 6.0, 3.6, 4.9, ZG, {vidrio: VID2, marco: 0x6d665b});
  ventana('frente', 0.4, 1.5, 0.15, 2.8, ZG, {vidrio: VID2, marco: 0x6d665b});
  ventana('frente', 2.2, 4.5, 0.05, 2.8, ZG, {vidrio: VID2, marco: 0xa99a78, nx: 3});
  ventana('frente', 5.25, 6.0, 0.15, 2.8, ZG, {vidrio: VID2, marco: 0x6d665b});
  caja(2.75, 3.25, 1.0, 1.06, 2.5, ZG, 'metal', 0xc2a45a);
  caja(3.45, 3.95, 1.0, 1.06, 2.5, ZG, 'metal', 0xc2a45a);

  // brick pier and big concrete columns
  caja(6.0, 6.7, 0, H0, 1.9, ZG, 'ladrillo', LADG);
  caja(11.4, 12.25, 0, H0, 1.95, ZG, 'concreto', CON);
  caja(16.4, 17.5, 0, H0, 1.95, ZG, 'concreto', CON);
  caja(22.2, 23.3, 0, H0, 2.1, 3.7, 'concreto', CON);

  // three shopfronts
  const locales = [[6.7, 11.4, '104-37', 2], [12.25, 16.4, '104-41', 2], [17.5, 22.2, '104-45', 3]];
  for (let k = 0; k < 3; k++) {
    const [a, b, num, n] = locales[k], m = (a + b) / 2;
    caja(a, b, 0, 0.28, 2.35, ZG, 'concreto', CON);
    ventana('frente', a + 0.05, b - 0.05, 0.28, 2.45, ZG, {vidrio: k === 2 ? 0x5f86ad : VID2, marco: 0xa99a78, nx: n});
    caja(a, b, 2.45, 3.08, 2.4, ZG, 'concreto', CON);
    caja(a, b, 3.08, 3.5, 2.3, ZG, 'ladrillo', LADG);
    aviso('frente', m - 0.6, m + 0.6, 3.13, 3.45, 2.28, num, {fondo: 0xa3523a, tinta: 0x2c2420});
    ventana('frente', a + 0.05, b - 0.05, 3.55, 5.45, ZG, {vidrio: VID2, marco: 0x5a544c, nx: 2});
  }
  pano('frente', 13.5, 14.3, 1.45, 2.05, 2.52, 'liso', 0xe8e8ee);
  pano('frente', 15.6, 16.1, 1.35, 2.05, 2.52, 'liso', 0xe8e8ee);

  // dark soffit under the overhang, with downlights
  cuad([0, 5.59, 0], [W, 5.59, 0], [W, 5.59, ZG], [0, 5.59, ZG], 'liso', OSC);
  for (let i = 0; i < 11; i++) {
    const x = 1.2 + i * 1.6;
    cuad([x, 5.57, 1.0], [x + 0.16, 5.57, 1.0], [x + 0.16, 5.57, 1.16], [x, 5.57, 1.16], 'liso', 0xfff2d0);
  }

  // ================= MAIN BRICK BLOCK =================
  const ZN = 0.3; // plane of the recessed windows and grooves
  const YT = 22.1;
  caja(0, W, H0, 21.3, ZN, ZB, 'ladrillo', LAD);
  techo(0.25, W - 0.25, 0.3, ZB - 0.25, 21.32, 'concreto', 0x77736b);
  const alf = (i) => 7.5 + i * PISO, ALTV = 1.45;
  const cuerpos = [
    [0, 4.95, 0.8, 4.65],
    [5.45, 12.35, 6.0, 11.85],
    [12.85, W, 13.4, 17.5]
  ];
  const cortes = [
    [0, 0.13, 0.87, 1],
    [0, 0.08, 0.42, 0.5, 0.58, 0.92, 1],
    [0, 0.1, 0.88, 1]
  ];
  for (let b = 0; b < 3; b++) {
    const [x0, x1, v0, v1] = cuerpos[b];
    for (let i = 0; i <= 5; i++) {
      const ya = i === 0 ? H0 : alf(i - 1) + ALTV;
      const yb = i === 5 ? 21.0 : alf(i);
      caja(x0, x1, ya, yb, 0, ZN, 'ladrillo', LAD);
      // underside of the lintel
      if (i > 0) cuad([v0, ya, 0], [v1, ya, 0], [v1, ya, ZN], [v0, ya, ZN], 'ladrillo', LAD2);
    }
    for (let i = 0; i < 5; i++) {
      const y0 = alf(i), y1 = y0 + ALTV;
      caja(x0, v0, y0, y1, 0, ZN, 'ladrillo', LAD);
      caja(v1, x1, y0, y1, 0, ZN, 'ladrillo', LAD);
      const c = cortes[b], w = v1 - v0;
      for (let k = 0; k < c.length - 1; k++) {
        ventana('frente', v0 + w * c[k], v0 + w * c[k + 1], y0, y1, ZN,
          {vidrio: b === 0 ? 0xaab2b8 : VID, marco: MAR, grosor: 0.05});
      }
    }
  }
  // stepped rib inside each vertical groove
  caja(5.1, 5.3, H0, 21.0, 0.14, ZN, 'ladrillo', LAD2);
  caja(12.5, 12.7, H0, 21.0, 0.14, ZN, 'ladrillo', LAD2);
  // "available" sign on the second row
  aviso('frente', 9.5, 11.35, alf(1) + 0.68, alf(1) + 1.38, 0.22, 'INMUEBLE DISPONIBLE', {fondo: 0x22305e, tinta: 0xffffff});
  aviso('frente', 9.5, 11.35, alf(1) + 0.08, alf(1) + 0.68, 0.22, '316 397 9827', {fondo: 0xf2f2f2, tinta: 0x22305e});

  // parapet and coping
  caja(0, W, 21.0, YT, 0, 0.3, 'ladrillo', LAD);
  caja(0, 0.25, 21.3, YT, 0.3, ZB, 'ladrillo', LAD);
  caja(W - 0.25, W, 21.3, YT, 0.3, ZB, 'ladrillo', LAD);
  caja(0.25, W - 0.25, 21.3, YT, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(0, W, YT, YT + 0.1, 0, 0.35, 'concreto', 0x6f675e);
  caja(0, 0.3, YT, YT + 0.1, 0.35, ZB, 'concreto', 0x6f675e);
  caja(W - 0.3, W, YT, YT + 0.1, 0.35, ZB, 'concreto', 0x6f675e);
  caja(0.3, W - 0.3, YT, YT + 0.1, ZB - 0.3, ZB, 'concreto', 0x6f675e);
  // lift / stair housing
  caja(7, 12, 21.3, 23.4, 12, 18, 'ladrillo', LAD2);
  caja(6.9, 12.1, 23.4, 23.6, 11.9, 18.1, 'concreto', CON2);

  // ================= FACETED CONCRETE CORNER =================
  const A = [W, 1.5], B = [22.0, 1.5], C = [23.6, 3.4];
  const V = [A, B, C, D];
  const O = [[W, 1.2], [22.15, 1.2], [23.9, 3.3], [24.88, 9.5]];
  muros(V, H0, 17.4, 'vidrio', 0x7f8f9c);
  tapa([A, B, C, D, [W, 9.5]], 5.58, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const yb = i === 0 ? 5.5 : 5.85 + i * PISO;
    const ym = 6.6 + i * PISO, yt = 7.0 + i * PISO;
    muros(O, yb, ym, 'concreto', CON);
    for (let k = 0; k < 3; k++) {
      const p = O[k], q = O[k + 1], r = V[k + 1], s = V[k];
      cuad([p[0], ym, p[1]], [q[0], ym, q[1]], [r[0], yt, r[1]], [s[0], yt, s[1]], 'concreto', 0xb0a99b);
      cuad([p[0], yb, p[1]], [q[0], yb, q[1]], [r[0], yb, r[1]], [s[0], yb, s[1]], 'concreto', CON2);
    }
    cuad([O[3][0], yb, 9.5], [D[0], yb, 9.5], [D[0], yt, 9.5], [O[3][0], ym, 9.5], 'concreto', CON);
    // aluminium mullions
    const y1 = 8.75 + i * PISO;
    const mont = [[A, B, [0.0, 0.8, 0.975]], [B, C, [0.0, 0.48, 0.95]], [C, D, [0.12, 0.4, 0.68, 0.97]]];
    for (const [p, q, ts] of mont) {
      for (const t of ts) franja(p, q, t, t + 0.025, yt, y1, 0.03, 'metal', 0x6f6b64);
      franja(p, q, 0, 1, yt, yt + 0.06, 0.03, 'metal', 0x6f6b64);
    }
  }
  // vertical concrete pillar at the bend
  caja(23.2, 23.95, H0, 17.4, 3.3, 4.0, 'concreto', CON);

  // blue corner sign with AXA lettering made of strokes
  const s0 = O[1], s1 = O[2];
  franja(s0, s1, 0.0, 1.0, 5.6, 6.5, 0.06, 'liso', AZUL);
  {
    const dx = s1[0] - s0[0], dz = s1[1] - s0[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * 0.09, nz = -dx / L * 0.09;
    const P = (u, y) => [s0[0] + dx * u / L + nx, y, s0[1] + dz * u / L + nz];
    const trazo = (u0, y0, u1, y1, c) =>
      cuad(P(u0 - 0.04, y0), P(u0 + 0.04, y0), P(u1 + 0.04, y1), P(u1 - 0.04, y1), 'liso', c);
    const barra = (u0, u1, y) =>
      cuad(P(u0, y), P(u1, y), P(u1, y + 0.07), P(u0, y + 0.07), 'liso', 0xffffff);
    const letraA = (u) => {
      trazo(u, 5.8, u + 0.2, 6.3, 0xffffff);
      trazo(u + 0.4, 5.8, u + 0.2, 6.3, 0xffffff);
      barra(u + 0.09, u + 0.31, 5.95);
    };
    letraA(0.45);
    trazo(1.0, 5.8, 1.36, 6.3, 0xffffff);
    trazo(1.36, 5.8, 1.0, 6.3, 0xffffff);
    letraA(1.5);
    trazo(2.02, 5.75, 2.3, 6.38, 0xd8232a);
  }

  // projecting pointed terrace slab
  const S = [[W, 1.0], [23.7, 1.0], [24.4, 6.0], [24.88, 9.5]];
  muros(S, 17.3, 18.0, 'concreto', CON);
  tapa([S[0], S[1], S[2], S[3], [W, 9.5]], 17.3, 'concreto', CON2);
  tapa([S[0], S[1], S[2], S[3], [W, 9.5]], 18.0, 'concreto', CON);
  muro(S[3], D, 17.3, 18.0, 'concreto', CON);
  // sloping underside bracket towards the point
  cuad([22.15, 17.3, 1.2], [23.9, 16.0, 3.3], [23.8, 16.65, 2.15], [23.7, 17.3, 1.0], 'concreto', CON2);
  cuad([23.9, 16.0, 3.3], [23.8, 16.65, 2.15], [23.7, 17.3, 1.0], [24.4, 17.3, 6.0], 'concreto', CON2);
  baranda('frente', 18.4, 23.6, 18.0, 1.12, {alto: 0.9, color: 0x3b3d3c, cada: 0.6});
  baranda('der', 1.12, 7.5, 18.0, 23.6, {alto: 0.9, color: 0x3b3d3c, cada: 0.6});

  // recessed top floor
  const T = [[W, 1.9], [20.9, 1.9], [22.6, 4.2], [23.6, 9.5]];
  muros(T, 18.0, 20.0, 'vidrio', 0x7f8f9c);
  muro(T[3], D, 18.0, 20.6, 'ladrillo', LAD);
  for (let k = 0; k < 3; k++) {
    for (const t of [0, 0.48, 0.96])
      franja(T[k], T[k + 1], t, t + 0.03, 18.0, 20.0, 0.03, 'metal', 0x6f6b64);
  }
  // roof slab and open triangular concrete frame
  const R = [[W, 1.2], [21.3, 1.2], [22.9, 4.2], [24.0, 9.5]];
  muros(R, 20.0, 20.6, 'concreto', CON);
  tapa([R[0], R[1], R[2], R[3], [W, 9.5]], 20.0, 'concreto', CON2);
  tapa([R[0], R[1], R[2], R[3], [W, 9.5]], 20.6, 'concreto', 0x8a857b);
  caja(21.3, 23.6, 20.0, 20.6, 1.2, 1.75, 'concreto', CON);
  cuad([21.3, 20, 1.2], [23.6, 20, 1.2], [23.6, 20, 1.75], [21.3, 20, 1.75], 'concreto', CON2);
  const v1 = [[23.6, 1.2], [24.75, 9.5], [24.0, 9.5], [23.05, 1.75], [23.6, 1.2]];
  muros(v1, 20.0, 20.6, 'concreto', CON);
  tapa(v1.slice(0, 4), 20.0, 'concreto', CON2);
  tapa(v1.slice(0, 4), 20.6, 'concreto', CON);
  // slanted strut holding the point of the frame
  const q0 = [[22.4, 3.2], [23.0, 3.0], [23.3, 3.6], [22.7, 3.8]];
  const q1 = [[22.9, 1.6], [23.4, 1.3], [23.55, 2.0], [23.1, 2.3]];
  for (let k = 0; k < 4; k++) {
    const n = (k + 1) % 4;
    cuad([q0[k][0], 18.0, q0[k][1]], [q0[n][0], 18.0, q0[n][1]],
         [q1[n][0], 20.0, q1[n][1]], [q1[k][0], 20.0, q1[k][1]], 'concreto', CON);
  }

  // ================= RIGHT REAR BRICK WING =================
  const F = [W, ZB];
  muros([[W, 9.5], D, E, F], H0, 21.2, 'ladrillo', LAD);
  tapa([[W, 9.5], D, E, F], 20.7, 'concreto', 0x77736b);
  franja(D, E, 0, 1, 21.0, 21.2, 0.04, 'concreto', 0x6f675e);
  // set-back upper volume seen behind the concrete corner
  caja(W, 21.0, 20.5, 21.9, 4.5, ZB, 'ladrillo', LAD);
  caja(W, 21.15, 21.9, 22.2, 4.3, ZB, 'concreto', 0x6f675e);
  for (let i = 0; i < 5; i++) {
    const y0 = alf(i) - 0.1;
    ventObl(D, E, 0.07, 0.28, y0, y0 + ALTV, 3);
    ventObl(D, E, 0.39, 0.61, y0, y0 + ALTV, 3);
    ventObl(D, E, 0.72, 0.93, y0, y0 + ALTV, 3);
  }
  ventObl(D, E, 0.07, 0.28, 3.6, 5.0, 3);
  ventObl(D, E, 0.39, 0.61, 3.6, 5.0, 3);
  ventObl(D, E, 0.72, 0.93, 3.6, 5.0, 3);

  // ================= BACK FACADE =================
  const tras = [[1.2, 4.6], [6.2, 11.6], [13.3, 17.1], [19.6, 24.6]];
  for (let i = 0; i < 5; i++) {
    for (const [a, b] of tras)
      ventana('fondo', a, b, alf(i), alf(i) + ALTV, ZB, {vidrio: VID, marco: MAR, nx: 3});
  }
  for (const [a, b] of tras.slice(0, 3))
    ventana('fondo', a, b, 3.5, 4.9, ZB, {vidrio: VID2, marco: MAR, nx: 3});
  caja(0, W, H0 - 0.15, H0 + 0.15, ZB, ZB + 0.08, 'concreto', CON);
  pano('fondo', 7.5, 10.5, 0, 2.6, ZB + 0.03, 'metal', 0x6a6a68);
  pano('fondo', 14.5, 15.5, 0, 2.2, ZB + 0.03, 'metal', 0x55585a);
}
