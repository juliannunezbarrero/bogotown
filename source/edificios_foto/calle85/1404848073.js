export const medidas = { ancho: 17.4, fondo: 33.8, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x96593f, CON = 0x8f876d, CON2 = 0xa39c86, MAR = 0x3b342d,
        BLA = 0xe4e2dc, OSC = 0x1f1f20, ROOF = 0x8a8478;
  const H = 2.65, B = 1.1, N = 9, YR = B + H * N, YP = YR + 0.55, YS = B + H;
  const niv = i => B + H * i;
  const vidrios = [0x4a4f52, 0xa3aaab, 0xb4babb, 0x6d7a82, 0x74848e, 0x93a7b4, 0xa6b8c4, 0x9fb3c0, 0xa9bcc8];

  // --- helpers for walls at any angle (outline runs so that the outward normal is (dz,-dx))
  const lado = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return { P, L, d: [dx / L, dz / L], n: [dz / L, -dx / L] };
  };
  const pt = (e, s, y, o) => [e.P[0] + e.d[0] * s + e.n[0] * o, y, e.P[1] + e.d[1] * s + e.n[1] * o];
  const muro = (e, s0, s1, y0, y1, o, m, c) =>
    cuad(pt(e, s0, y0, o), pt(e, s1, y0, o), pt(e, s1, y1, o), pt(e, s0, y1, o), m, c);
  const repisa = (e, s0, s1, y, o0, o1, m, c) =>
    cuad(pt(e, s0, y, o0), pt(e, s1, y, o0), pt(e, s1, y, o1), pt(e, s0, y, o1), m, c);
  const canto = (e, s, y0, y1, o0, o1, m, c) =>
    cuad(pt(e, s, y0, o0), pt(e, s, y0, o1), pt(e, s, y1, o1), pt(e, s, y1, o0), m, c);
  const ventObl = (e, s0, s1, y0, y1, o, cortes, vid, g0, g1) => {
    const f = o + 0.07, g = 0.07;
    muro(e, s0, s1, y0, y1, o + 0.025, 'vidrio', vid);
    muro(e, s0, s1, y0, y0 + g, f, 'metal', MAR);
    muro(e, s0, s1, y1 - g, y1, f, 'metal', MAR);
    muro(e, s0, s0 + g0, y0, y1, f, 'metal', MAR);
    muro(e, s1 - g1, s1, y0, y1, f, 'metal', MAR);
    cortes.forEach(k => {
      const s = s0 + (s1 - s0) * k;
      muro(e, s - 0.035, s + 0.035, y0, y1, f, 'metal', MAR);
    });
    repisa(e, s0, s1, y0, o, f, 'metal', MAR);
    repisa(e, s0, s1, y1, o, f, 'metal', MAR);
    canto(e, s0, y0, y1, o, f, 'metal', MAR);
    canto(e, s1, y0, y1, o, f, 'metal', MAR);
  };

  // --- tower outline
  const V = [[4.9, 1.7], [5.9, 1.7], [8.2, 0], [16.5, 5.9], [16.5, 8.4], [17.2, 9.1],
             [17.2, 19], [15.6, 19], [15.6, 29], [3, 29], [3, 14], [4.9, 14]];
  const E = V.map((p, i) => lado(p, V[(i + 1) % V.length]));
  const izqF = E[1], derF = E[2], LD = derF.L;
  const tG = LD * 1.7 / 5.9;               // where the ground-floor wall meets the oblique face
  const b0 = LD * 0.37, b1 = LD * 0.90;    // concrete window bay

  caja(5.3, 15, 0, YR - 0.05, 6.5, 28.5, 'ladrillo', BR);
  E.forEach((e, i) => {
    if (i === 2) return;
    muro(e, 0, e.L, i < 2 ? YS : 0, YP, 0, 'ladrillo', BR);
  });
  // main oblique face
  muro(derF, 0, tG, YS, YP, 0, 'ladrillo', BR);
  muro(derF, tG, b0, 0, YP, 0, 'ladrillo', BR);
  muro(derF, b1, LD, 0, YP, 0, 'ladrillo', BR);
  muro(derF, b0, b1, YR - 0.25, YP, 0, 'ladrillo', BR);
  muro(derF, b0, b1, 1.0, 1.72, 0, 'ladrillo', BR);
  muro(derF, b0, b1, 1.6, YR - 0.2, -0.14, 'concreto', CON);
  canto(derF, b0, 1.6, YR - 0.2, -0.14, 0, 'ladrillo', BR2);
  canto(derF, b1, 1.6, YR - 0.2, -0.14, 0, 'ladrillo', BR2);
  repisa(derF, b0, b1, 1.72, -0.14, 0, 'ladrillo', BR2);
  repisa(derF, b0, b1, YR - 0.25, -0.14, 0, 'concreto', CON);

  // semi-basement garage with louvres
  muro(derF, b0, b1, 0, 1.0, -0.5, 'liso', OSC);
  repisa(derF, b0, b1, 1.0, -0.5, 0, 'concreto', CON);
  canto(derF, b0, 0, 1.0, -0.5, 0, 'ladrillo', BR2);
  canto(derF, b1, 0, 1.0, -0.5, 0, 'ladrillo', BR2);
  const bl = b1 - b0;
  for (let k = 0; k < 2; k++) {
    const s0 = b0 + 0.15 + k * bl * 0.3, s1 = s0 + bl * 0.26;
    for (let j = 0; j < 5; j++) muro(derF, s0, s1, 0.2 + j * 0.15, 0.28 + j * 0.15, -0.4, 'metal', 0xb9b8b2);
    muro(derF, s0 - 0.05, s0, 0, 1.0, -0.4, 'metal', MAR);
    muro(derF, s1, s1 + 0.05, 0, 1.0, -0.4, 'metal', MAR);
  }
  muro(derF, b0 + bl * 0.62, b0 + bl * 0.67, 0, 1.0, -0.1, 'concreto', CON2);

  // --- windows of the bay and of the glazed prow corner
  for (let i = 0; i < N; i++) {
    const y = niv(i), a = y + 0.65, b = y + 2.12, g = vidrios[i];
    ventObl(derF, b0 + 0.04, b1 - 0.04, a, b, -0.14, [0.07, 0.36, 0.43], g, 0.07, 0.07);
    if (i > 0) {
      ventObl(izqF, izqF.L - 2.45, izqF.L, a, b, 0, [0.17], vidrios[(i + 1) % N], 0.07, 0.03);
      ventObl(derF, 0, LD * 0.21, a, b, 0, [0.82], g, 0.03, 0.07);
    }
  }

  // --- white soffit under the prow
  const xG = 8.2 + 8.3 * 1.7 / 5.9;
  cuad([5.9, YS - 0.1, 1.7], [8.2, YS - 0.1, 0], [xG, YS - 0.1, 1.7], [8.2, YS - 0.1, 1.7], 'liso', BLA);
  muro(izqF, 0, izqF.L, YS - 0.1, YS + 0.04, 0.03, 'liso', BLA);
  muro(derF, 0, tG, YS - 0.1, YS + 0.04, 0.03, 'liso', BLA);
  muro(E[0], 0, E[0].L, YS - 0.1, YS + 0.04, 0.03, 'liso', BLA);

  // --- ground floor and low left wing
  pano('frente', 4.9, xG, 0, YS, 1.7, 'ladrillo', BR);
  caja(0, 4.9, 0, 3.9, 1.7, 14, 'ladrillo', BR);
  caja(0, 4.9, 3.9, 4.0, 1.62, 14, 'ladrillo', BR2);
  techo(0.2, 4.8, 1.9, 13.9, 4.02, 'concreto', ROOF);
  caja(1.1, 5.45, 1.85, 3.35, 1.66, 1.72, 'concreto', CON);
  // stepped window, left
  ventana('frente', 0.25, 0.68, 2.85, 3.3, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  ventana('frente', 0.68, 1.12, 2.85, 3.3, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  ventana('frente', 0.68, 1.12, 2.3, 2.85, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  ventana('frente', 1.12, 2.3, 1.95, 3.3, 1.65, { vidrio: 0xc3c6c2, marco: 0x5a4d3b });
  ventana('frente', 2.3, 2.62, 1.95, 3.3, 1.65, { vidrio: 0x8b918e, marco: 0x5a4d3b });
  // small square window with bars
  ventana('frente', 3.5, 3.95, 2.65, 3.3, 1.65, { vidrio: 0x6c7577, marco: MAR, nx: 3, ny: 3, grosor: 0.04 });
  // stepped window, right
  ventana('frente', 5.4, 5.72, 1.95, 3.35, 1.65, { vidrio: 0x8b918e, marco: 0x5a4d3b });
  ventana('frente', 5.72, 6.95, 1.95, 3.35, 1.65, { vidrio: 0xc3c6c2, marco: 0x5a4d3b });
  ventana('frente', 6.95, 7.4, 2.9, 3.35, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  ventana('frente', 6.95, 7.4, 2.4, 2.9, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  ventana('frente', 7.4, 7.88, 2.9, 3.35, 1.65, { vidrio: 0x7f8785, marco: 0x5a4d3b });
  aviso('frente', 7.75, 9.25, 2.4, 2.72, 1.67, 'EDIFICIO', { fondo: BR, tinta: 0x1d1a18 });
  aviso('frente', 7.75, 10.05, 2.05, 2.37, 1.67, 'TORRELADERA', { fondo: BR, tinta: 0x1d1a18 });

  // --- side and rear windows
  for (let i = 0; i < N; i++) {
    const y = niv(i), op = { vidrio: vidrios[(i * 2 + 3) % N], marco: MAR };
    // narrow column next to the front right corner, with concrete spandrels
    pano('der', 6.75, 7.55, y - 0.5, y + 0.65, 16.52, 'concreto', CON);
    ventana('der', 6.75, 7.55, y + 0.65, y + 2.1, 16.5, op);
    [9.9, 13.1, 16.4].forEach(z => ventana('der', z, z + 1.5, y + 0.95, y + 2.1, 17.2, { vidrio: op.vidrio, marco: MAR, nx: 2 }));
    [20.8, 25.2].forEach(z => ventana('der', z, z + 1.5, y + 0.95, y + 2.1, 15.6, { vidrio: op.vidrio, marco: MAR, nx: 2 }));
    [4, 7, 10, 13].forEach(x => ventana('fondo', x, x + 1.8, y + 0.8, y + 2.1, 29, { vidrio: op.vidrio, marco: MAR, nx: 2 }));
    [15.5, 20, 24.8].forEach(z => ventana('izq', z, z + 1.6, y + 0.9, y + 2.1, 3, { vidrio: op.vidrio, marco: MAR, nx: 2 }));
    if (i > 1) ventana('izq', 10, 11.1, y + 1.1, y + 2.1, 4.9, op);
  }

  // --- roof slab
  techo(4.9, 16.5, 5.9, 14, YR, 'concreto', ROOF);
  techo(3, 15.6, 14, 29, YR, 'concreto', ROOF);
  techo(15.6, 16.5, 14, 19, YR, 'concreto', ROOF);
  techo(16.5, 17.2, 9.1, 19, YR, 'concreto', ROOF);
  techo(4.9, 5.9, 1.7, 5.9, YR, 'concreto', ROOF);
  cuad([5.9, YR, 1.7], [8.2, YR, 0], [8.2, YR, 5.9], [5.9, YR, 5.9], 'concreto', ROOF);
  cuad([8.2, YR, 0], [12.35, YR, 2.95], [16.5, YR, 5.9], [8.2, YR, 5.9], 'concreto', ROOF);
  cuad([16.5, YR, 8.4], [17.2, YR, 9.1], [16.5, YR, 9.1], [16.5, YR, 8.75], 'concreto', ROOF);

  // parapet thickness, coping and thin railing along the whole edge
  E.forEach(e => {
    repisa(e, 0, e.L, YP, 0.04, -0.22, 'concreto', CON2);
    muro(e, 0, e.L, YP - 0.1, YP, 0.04, 'concreto', CON2);
    muro(e, 0, e.L, YR, YP, -0.22, 'ladrillo', BR2);
    muro(e, 0, e.L, YP + 0.62, YP + 0.67, -0.1, 'metal', MAR);
    muro(e, 0, e.L, YP + 0.12, YP + 0.15, -0.1, 'metal', MAR);
    const n = Math.max(2, Math.round(e.L / 0.3));
    for (let k = 0; k <= n; k++) {
      const s = 0.02 + (e.L - 0.04) * k / n;
      muro(e, s - 0.015, s + 0.015, YP, YP + 0.65, -0.1, 'metal', MAR);
    }
  });

  // --- chimney near the right corner, stair and machine room
  caja(14.8, 16.1, YR, 27.7, 7, 8.5, 'ladrillo', BR2);
  caja(14.7, 16.2, 27.7, 27.9, 6.9, 8.6, 'concreto', CON2);
  caja(7.5, 12.5, YR, 27.4, 14.5, 20, 'ladrillo', BR);
  caja(7.35, 12.65, 27.4, 27.55, 14.35, 20.15, 'concreto', CON2);
  ventana('frente', 8.2, 9.6, YR + 0.9, YR + 1.9, 14.5, { vidrio: 0x7d8d96, marco: MAR, nx: 2 });
  pano('frente', 10.8, 11.7, YR, YR + 2.05, 14.47, 'metal', 0x5b554c);
}
