export const medidas = { ancho: 40.4, fondo: 27.0, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a4b40, BR2 = 0x7c4239, BE = 0xd0c4a2, BE2 = 0xdcd3ba, CAP = 0x8f8674;
  const MA = 0x5e584b, VI = 0x5d686f, VO = 0x2f373b, VERDE = 0x4b6632;
  const S = 3.5, T = 15.1, P = 15.6, C = 19.45;
  const pisos = [4.5, 7.15, 9.8, 12.45], H = 1.7;

  // ---------- main volumes ----------
  caja(0.25, 40.1, 0, S, 2.3, 26.6, 'ladrillo', BR2);
  caja(0.5, 39.85, S, 14.7, 1.35, 26.6, 'concreto', BE);
  techo(0.75, 39.6, 1.95, 26.35, 14.72, 'concreto', 0x8b8880);

  // beige parapets
  caja(0.5, 4.1, 14.7, T, 1.35, 1.6, 'concreto', BE);
  caja(34.8, 39.85, 14.7, T, 1.35, 1.6, 'concreto', BE);
  caja(0.5, 0.75, 14.7, T, 1.6, 26.6, 'concreto', BE);
  caja(39.6, 39.85, 14.7, T, 1.6, 26.6, 'concreto', BE);
  caja(0.75, 39.6, 14.7, T, 26.35, 26.6, 'concreto', BE);

  // ---------- window with lower vent strip ----------
  function vent(cara, a0, a1, y0, p, nx, lado) {
    const o = { vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05 };
    const yt = y0 + 0.36, w = 0.42;
    ventana(cara, a0, a1, y0, yt, p, { ...o, nx: nx + 1, ny: 1 });
    if (lado === 'a') {
      ventana(cara, a0, a0 + w, yt, y0 + H, p, { ...o, nx: 1, ny: 1 });
      ventana(cara, a0 + w, a1, yt, y0 + H, p, { ...o, nx, ny: 1 });
    } else if (lado === 'b') {
      ventana(cara, a1 - w, a1, yt, y0 + H, p, { ...o, nx: 1, ny: 1 });
      ventana(cara, a0, a1 - w, yt, y0 + H, p, { ...o, nx, ny: 1 });
    } else {
      ventana(cara, a0, a1, yt, y0 + H, p, { ...o, nx, ny: 1 });
    }
  }

  // ---------- front: projecting brick piers ----------
  const pilas = [[4.12, 6.1], [10.5, 13.1], [25.8, 28.4], [32.8, 34.78]];
  for (const [a, b] of pilas) {
    caja(a, b, S, P, 0.05, 1.9, 'ladrillo', BR);
    caja(a, b, P, P + 0.06, 0.05, 1.9, 'concreto', CAP);
  }
  // brick return beside the right corner bay
  caja(34.78, 36.2, S, P - 0.2, 1.3, 1.9, 'ladrillo', BR);

  // wide beige bays
  for (const [a, b, l] of [[6.1, 10.5, 'a'], [28.4, 32.8, 'b']]) {
    caja(a, b, S, T, 0.45, 1.7, 'concreto', BE);
    for (const y of pisos) vent('frente', a + 0.05, b - 0.05, y, 0.45, 2, l);
  }
  // narrow beige bays, glazed round the corner facing the centre
  caja(13.1, 14.95, S, T, 0.35, 1.7, 'concreto', BE);
  caja(23.95, 25.8, S, T, 0.35, 1.7, 'concreto', BE);
  for (const y of pisos) {
    vent('frente', 13.15, 14.95, y, 0.35, 1, 'a');
    vent('der', 0.35, 1.16, y, 14.95, 1, '');
    vent('frente', 23.95, 25.75, y, 0.35, 1, 'b');
    vent('izq', 0.35, 1.16, y, 23.95, 1, '');
    // end corner bays
    vent('frente', 0.5, 4.05, y, 1.35, 2, 'b');
    vent('izq', 1.35, 3.75, y, 0.5, 1, '');
    vent('frente', 36.25, 39.85, y, 1.35, 2, 'a');
    vent('der', 1.35, 3.75, y, 39.85, 1, '');
  }

  // ---------- centre: stepped brick with arched curtain wall ----------
  caja(14.95, 23.95, S, 15.4, 1.2, 1.9, 'ladrillo', BR);
  caja(15.85, 23.05, 15.4, 16.0, 1.2, 1.9, 'ladrillo', BR);
  caja(17.1, 21.8, 16.0, 16.6, 1.2, 1.9, 'ladrillo', BR);
  caja(17.1, 21.8, 16.6, 16.66, 1.2, 1.9, 'concreto', CAP);
  const R = 2.8, YS = 12.4, Y0 = 3.62, zg = 1.16;
  pano('frente', C - R, C + R, Y0, YS, zg, 'vidrio', 0x71828a);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = C + R * Math.cos(t0), xb = C + R * Math.cos(t1);
    const ya = YS + R * Math.sin(t0), yb = YS + R * Math.sin(t1);
    cuad([xa, YS, zg], [xb, YS, zg], [xb, yb, zg], [xa, ya, zg], 'vidrio', 0x71828a);
    const q = R + 0.11;
    cuad([xa, ya, 1.11], [xb, yb, 1.11],
      [C + q * Math.cos(t1), YS + q * Math.sin(t1), 1.11],
      [C + q * Math.cos(t0), YS + q * Math.sin(t0), 1.11], 'metal', 0x8d8c82);
  }
  const MC = 0x8d8c82;
  for (const d of [-2.8, -2.25, -0.2, 0.2, 2.25, 2.8]) {
    const top = YS + Math.sqrt(Math.max(0, R * R - d * d));
    caja(C + d - 0.035, C + d + 0.035, Y0, top, 1.08, 1.2, 'metal', MC);
  }
  const hor = [Y0];
  for (const y of pisos) hor.push(y, y + 0.42);
  hor.push(YS + 1.75);
  for (const y of hor) {
    const m = y > YS ? Math.sqrt(R * R - (y - YS) * (y - YS)) : R;
    caja(C - m, C + m, y - 0.03, y + 0.03, 1.09, 1.2, 'metal', MC);
  }

  // building name on the right-hand pier
  aviso('frente', 26.3, 27.9, 5.05, 5.4, 0.03, 'EDIFICIO', { fondo: BR, tinta: 0x2b2a2a });
  aviso('frente', 26.0, 28.2, 4.6, 5.02, 0.03, 'LA CAPILLA', { fondo: BR, tinta: 0x2b2a2a });
  aviso('frente', 25.95, 28.25, 4.22, 4.54, 0.03, 'CRA. 11 Nº 119-39', { fondo: BR, tinta: 0x2b2a2a });

  // ---------- recessed ground floor ----------
  caja(7.4, 11.9, 0, S, 2.2, 2.35, 'concreto', BE2);
  caja(13.3, 25.6, 0, S, 2.2, 2.35, 'concreto', BE2);
  caja(27.0, 31.5, 0, S, 2.2, 2.35, 'concreto', BE2);
  caja(11.9, 13.3, 0, S, 1.7, 2.35, 'ladrillo', BR2);
  caja(25.6, 27.0, 0, S, 1.7, 2.35, 'ladrillo', BR2);
  const og = { vidrio: VO, marco: MA, grosor: 0.07 };
  ventana('frente', 7.5, 8.7, 2.75, 3.35, 2.2, { ...og, nx: 2 });
  ventana('frente', 9.0, 11.3, 1.45, 3.35, 2.2, { ...og, nx: 2, ny: 1 });
  ventana('frente', 13.4, 15.1, 1.45, 3.35, 2.2, { ...og, nx: 6 });
  ventana('frente', 17.0, 19.3, 1.45, 3.35, 2.2, { ...og, nx: 2 });
  ventana('frente', 22.9, 25.4, 1.45, 3.35, 2.2, { ...og, nx: 2 });
  ventana('frente', 27.6, 29.9, 1.45, 3.35, 2.2, { ...og, nx: 2 });
  ventana('frente', 30.2, 31.4, 2.75, 3.35, 2.2, { ...og, nx: 2 });
  // marble joints
  for (const x of [15.6, 16.4, 19.6]) pano('frente', x, x + 0.02, 1.25, S, 2.19, 'liso', 0xb9ae93);

  // garage gate (upper part, the ramp sinks below street level)
  caja(13.35, 18.35, 0, 1.2, 2.14, 2.25, 'metal', 0x2c2b22);
  for (let i = 0; i < 6; i++) {
    const d = i * 0.24;
    cuad([14.5 + d, 0.03, 2.11], [14.63 + d, 0.03, 2.11], [13.55 + d, 1.15, 2.11], [13.42 + d, 1.15, 2.11], 'metal', 0x6d6748);
    cuad([17.2 - d, 0.03, 2.11], [17.07 - d, 0.03, 2.11], [18.15 - d, 1.15, 2.11], [18.28 - d, 1.15, 2.11], 'metal', 0x6d6748);
  }
  caja(15.81, 15.89, 0, 1.2, 2.08, 2.2, 'metal', 0x6d6748);
  caja(13.35, 18.35, 1.14, 1.22, 2.08, 2.25, 'metal', 0x6d6748);

  // entrance: steps, door and gate
  for (let i = 0; i < 6; i++) {
    caja(19.9, 22.6, i * 0.19, (i + 1) * 0.19, 0.1 + i * 0.27, 2.25, 'concreto', i % 2 ? 0xa9775f : 0xa36f59);
  }
  ventana('frente', 20.2, 22.3, 1.14, 3.35, 2.2, { vidrio: VO, marco: 0x25231f, grosor: 0.08, nx: 2 });
  baranda('frente', 19.95, 22.55, 1.14, 1.75, { alto: 2.3, color: 0x1f1e1c, cada: 0.16 });
  aviso('frente', 19.45, 19.85, 2.9, 3.1, 2.17, '119-39', { fondo: 0x1d1d1d, tinta: 0xe0dccf });

  // two-tier brick planters under the overhang
  for (const [a, b] of [[4.15, 13.1], [22.6, 34.75]]) {
    caja(a, b, 0, 0.45, 0.06, 0.75, 'ladrillo', BR);
    caja(a, b, 0.45, 0.52, 0.06, 0.2, 'concreto', CAP);
    caja(a + 0.1, b - 0.1, 0.45, 0.68, 0.2, 0.7, 'liso', VERDE);
    caja(a, b, 0, 1.0, 0.75, 2.25, 'ladrillo', BR);
    caja(a, b, 1.0, 1.1, 0.72, 0.98, 'concreto', CAP);
    caja(a + 0.1, b - 0.1, 1.0, 1.32, 0.98, 1.68, 'liso', 0x5b7336);
  }
  // soffit edge line under the corner bays
  caja(0.5, 4.1, S - 0.06, S, 1.35, 2.35, 'concreto', 0xb8ad90);
  caja(34.8, 39.85, S - 0.06, S, 1.35, 2.35, 'concreto', 0xb8ad90);

  // ---------- right side ----------
  for (const [a, b] of [[3.8, 8.6], [14.2, 17.2], [23.0, 26.7]]) {
    caja(39.5, 40.1, S, P, a, b, 'ladrillo', BR);
    caja(39.5, 40.1, P, P + 0.06, a, b, 'concreto', CAP);
  }
  for (const y of pisos) {
    vent('der', 8.7, 14.1, y, 39.85, 3, '');
    vent('der', 17.3, 22.9, y, 39.85, 3, '');
  }
  // service door and louvres at ground level
  caja(40.05, 40.13, 0, 2.3, 5.2, 6.3, 'metal', 0xc9c0a4);
  for (let i = 0; i < 6; i++) caja(40.05, 40.15, 0.3 + i * 0.3, 0.42 + i * 0.3, 5.3, 6.2, 'metal', 0xa89f86);
  ventana('der', 9.5, 13.3, 1.2, 2.9, 40.1, { ...og, nx: 3 });
  ventana('der', 18.0, 22.0, 1.2, 2.9, 40.1, { ...og, nx: 3 });

  // ---------- left side: mostly blank brick ----------
  for (const [a, b] of [[3.8, 17.2], [22.0, 26.7]]) {
    caja(0.25, 0.9, S, P, a, b, 'ladrillo', BR);
    caja(0.25, 0.9, P, P + 0.06, a, b, 'concreto', CAP);
  }
  for (const y of pisos) vent('izq', 17.3, 21.9, y, 0.5, 2, '');

  // ---------- back ----------
  const atras = [[0.9, 3.0], [9.0, 11.4], [17.6, 21.6], [28.4, 30.8], [37.2, 39.5]];
  for (const [a, b] of atras) {
    caja(a, b, 0, P, 26.2, 26.8, 'ladrillo', BR);
    caja(a, b, P, P + 0.06, 26.2, 26.8, 'concreto', CAP);
  }
  for (let k = 0; k < 4; k++) {
    const a = atras[k][1] + 0.3, b = atras[k + 1][0] - 0.3;
    for (const y of pisos) vent('fondo', a, b, y, 26.6, 3, '');
    ventana('fondo', a + 0.6, b - 0.6, 1.0, 2.9, 26.6, { ...og, nx: 3 });
  }
  for (const y of pisos) ventana('fondo', 18.8, 20.4, y + 0.3, y + 1.4, 26.8, { vidrio: VI, marco: MA, nx: 2 });

  // ---------- roof ----------
  caja(16.6, 22.4, 14.7, 17.1, 9.5, 15.0, 'ladrillo', BR2);
  caja(16.5, 22.5, 17.1, 17.2, 9.4, 15.1, 'concreto', CAP);
  caja(18.2, 19.1, 14.7, 16.8, 9.44, 9.55, 'metal', 0x55534c);
  ventana('der', 11.0, 13.5, 15.8, 16.6, 22.4, { vidrio: VI, marco: MA, nx: 2 });
  // skylight behind the arch
  caja(17.2, 21.7, 14.7, 15.1, 4.0, 7.4, 'concreto', 0xa39d8d);
  inclinado(17.2, 21.7, 15.1, 4.0, 15.8, 5.7, 'vidrio', 0x71828a);
  cuad([17.2, 15.8, 5.7], [21.7, 15.8, 5.7], [21.7, 15.1, 7.4], [17.2, 15.1, 7.4], 'vidrio', 0x71828a);
  cuad([17.2, 15.1, 4.0], [17.2, 15.1, 7.4], [17.2, 15.8, 5.7], [17.2, 15.8, 5.7], 'metal', MC);
  cuad([21.7, 15.1, 4.0], [21.7, 15.1, 7.4], [21.7, 15.8, 5.7], [21.7, 15.8, 5.7], 'metal', MC);
  // chimneys and vents
  for (const [x, z] of [[8, 8], [8, 19], [31, 8], [31, 19]]) {
    caja(x, x + 1.2, 14.7, 15.9, z, z + 0.8, 'ladrillo', BR2);
    caja(x - 0.08, x + 1.28, 15.9, 16.0, z - 0.08, z + 0.88, 'concreto', CAP);
  }
}
