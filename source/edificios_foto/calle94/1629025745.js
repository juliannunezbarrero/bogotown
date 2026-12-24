export const medidas = { ancho: 19, fondo: 25, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb48c6e, LAD2 = 0xa87a5c, PIEDRA = 0x938a74, PIEDRA2 = 0x7d7562;
  const OSC = 0x5e4e47, NEGRO = 0x25262a, MARCO = 0x2e3034, GRIS = 0x8b8a86;
  const VCLARO = 0xc3ccd0, VOSC = 0x46525c, VMED = 0x8797a2;
  const X0 = 4.4, X1 = 14.4, S0 = 8.4, S1 = 10.2;
  const YB = 3.2, H = 2.75, N = 8, B = 0.8, TOPE = 26, AZ = 25.5;

  // ---------- tower volumes, widening towards the back ----------
  const vols = [
    [X0, X1, 1.3, 4.6],
    [3.7, 15.1, 4.6, 10],
    [3.0, 15.8, 10, 16.5],
    [2.4, 16.4, 16.5, 24]
  ];
  vols.forEach((v, i) => {
    caja(v[0], v[1], i === 0 ? YB : 0, AZ, v[2], v[3], 'ladrillo', LAD);
    techo(v[0] + 0.2, v[1] - 0.2, v[2], v[3], AZ + 0.02, 'concreto', GRIS);
    // parapets
    caja(v[0], v[0] + 0.2, AZ, TOPE, v[2], v[3], 'ladrillo', LAD);
    caja(v[1] - 0.2, v[1], AZ, TOPE, v[2], v[3], 'ladrillo', LAD);
    if (i > 0) {
      const a = vols[i - 1];
      caja(v[0], a[0] + 0.2, AZ, TOPE, v[2], v[2] + 0.2, 'ladrillo', LAD);
      caja(a[1] - 0.2, v[1], AZ, TOPE, v[2], v[2] + 0.2, 'ladrillo', LAD);
    }
  });
  caja(2.4, 16.4, AZ, TOPE, 23.8, 24, 'ladrillo', LAD);
  // lift / machine room
  caja(7.4, 11.6, AZ, 27.6, 10.5, 15, 'ladrillo', LAD2);
  caja(7.3, 11.7, 27.6, 27.8, 10.4, 15.1, 'concreto', GRIS);
  ventana('frente', 8.6, 10.4, 26.2, 27.2, 10.5, {vidrio: VOSC, marco: MARCO, nx: 2});

  // ---------- recessed ground floor ----------
  caja(X0, X1, 0, YB, 1.6, 4.6, 'liso', 0x4a3f3a);
  cuad([X0 - 0.1, YB - 0.01, -0.3], [X1 + 0.1, YB - 0.01, -0.3], [X1 + 0.1, YB - 0.01, 1.6], [X0 - 0.1, YB - 0.01, 1.6], 'liso', 0x6b645a);
  ventana('frente', 4.6, 7.7, 0.5, 2.95, 1.6, {vidrio: 0x353e45, marco: NEGRO, nx: 3});
  for (let k = 0; k < 6; k++) caja(7.95, 10.05, 0.3 + k * 0.45, 0.68 + k * 0.45, 1.5, 1.6, 'liso', OSC);
  ventana('frente', 10.3, 12.9, 0.05, 2.95, 1.6, {vidrio: 0x353e45, marco: NEGRO, nx: 4});
  caja(11.52, 11.57, 0.9, 1.6, 1.48, 1.6, 'metal', 0xb5b5b0);
  // brick wall with the building name
  caja(13.1, 14.7, 0, YB, 0.5, 1.7, 'ladrillo', LAD);
  aviso('frente', 13.4, 14.5, 1.75, 2.25, 0.48, 'R-94', {fondo: LAD, tinta: 0x2a2320});
  // front planters
  caja(4.5, 10.0, 0, 0.5, -0.7, 1.0, 'ladrillo', LAD2);
  caja(4.65, 9.85, 0.5, 0.75, -0.55, 0.85, 'liso', 0x4c6137);
  caja(12.9, 14.6, 0, 0.45, -0.6, 0.5, 'ladrillo', LAD2);
  caja(13.0, 14.5, 0.45, 0.7, -0.5, 0.45, 'liso', 0x566b3b);

  // ---------- garages on both sides ----------
  const HG = 3.9;
  function garaje(a, b, d0, d1) {
    caja(a, b, 0, HG, 1.3, 25, 'ladrillo', LAD);
    techo(a, b, 1.3, 25, HG + 0.02, 'concreto', 0x9a8f80);
    caja(a, d0, 0, HG, 0.6, 1.3, 'ladrillo', LAD);
    caja(d1, b, 0, HG, 0.6, 1.3, 'ladrillo', LAD);
    caja(d0, d1, 2.75, HG, 0.6, 1.3, 'ladrillo', LAD);
    cuad([d0, 2.74, 0.6], [d1, 2.74, 0.6], [d1, 2.74, 1.3], [d0, 2.74, 1.3], 'liso', 0x5a5049);
    caja(a, b, HG, HG + 0.12, 0.55, 1.35, 'concreto', 0xa08a74);
    pano('frente', d0, d1, 0, 2.74, 1.27, 'metal', 0x1d1c1e);
    for (let k = 0; k < 12; k++) caja(d0, d1, 0.1 + k * 0.22, 0.17 + k * 0.22, 1.17, 1.28, 'metal', 0x3a3330);
    for (let k = 0; k <= 4; k++) {
      const x = d0 + (d1 - d0 - 0.07) * k / 4;
      caja(x, x + 0.07, 0, 2.74, 1.12, 1.28, 'metal', 0x2a2526);
    }
    const m = (d0 + d1) / 2;
    pano('frente', m - 0.35, m + 0.35, 1.35, 1.75, 1.1, 'liso', 0xd9c23a);
    baranda('frente', a + 0.05, b - 0.05, HG + 0.12, 0.75, {alto: 1.15, color: NEGRO, cada: 0.16});
  }
  garaje(0, X0, 0.3, 3.6);
  garaje(X1, 19, 15.1, 18.5);
  baranda('izq', 0.8, 24.8, HG, 0.1, {alto: 1.1, color: NEGRO, cada: 0.4});
  caja(18.65, 19, HG, 5.0, 0.6, 9, 'ladrillo', LAD2);
  // rear part of the podium
  caja(X0, X1, 0, HG, 24, 25, 'ladrillo', LAD);
  techo(X0, X1, 24, 25, HG + 0.02, 'concreto', 0x9a8f80);

  // ---------- dark central strip ----------
  caja(S0, S1, YB, 26.25, -0.12, 1.3, 'ladrillo', OSC);
  for (let k = 1; k < 46; k++) {
    pano('frente', S0, S1, YB + k * 0.5, YB + k * 0.5 + 0.05, -0.135, 'liso', 0x40342f);
  }
  for (let f = 1; f < N; f++) {
    const y = YB + f * H;
    caja(S0 + 0.45, S1, y + 0.02, y + 0.42, -0.18, -0.12, 'metal', 0x34363b);
    for (let k = 0; k < 3; k++) pano('frente', S0 + 0.5, S1 - 0.05, y + 0.08 + k * 0.12, y + 0.12 + k * 0.12, -0.19, 'metal', 0x5b5e64);
  }

  // ---------- front bays ----------
  function banda(a, b, y) {
    caja(a, b, y, y + B, -0.3, 1.3, 'concreto', PIEDRA);
    pano('frente', a, b, y + 0.36, y + 0.41, -0.315, 'liso', PIEDRA2);
    caja(a, b, y + B - 0.07, y + B, -0.35, -0.3, 'concreto', 0xa39b86);
    cuad([a, y - 0.005, -0.3], [b, y - 0.005, -0.3], [b, y - 0.005, 1.3], [a, y - 0.005, 1.3], 'liso', 0x7a7468);
  }
  function barandal(a, b, y) {
    [0.28, 0.55, 0.82].forEach(h => caja(a, b, y + h, y + h + 0.045, -0.26, -0.21, 'metal', NEGRO));
    for (let k = 0; k <= 3; k++) {
      const x = a + (b - a - 0.05) * k / 3;
      caja(x, x + 0.05, y, y + 0.86, -0.26, -0.21, 'metal', NEGRO);
    }
  }
  function cuerpo(a, b, y0, y1, lado, tono) {
    caja(a, b, y0, y1, 0, 1.3, 'liso', 0x55585a);
    ventana('frente', a, b, y0, y1, 0, {vidrio: tono, marco: MARCO, nx: b - a > 3.2 ? 3 : 2, grosor: 0.06});
    if (lado < 0) ventana('izq', 0.02, 1.25, y0, y1, a, {vidrio: tono, marco: MARCO, grosor: 0.05});
    else ventana('der', 0.02, 1.25, y0, y1, b, {vidrio: tono, marco: MARCO, grosor: 0.05});
  }
  const tonosI = [VCLARO, VCLARO, VCLARO, VCLARO, VMED, VCLARO, VMED, VMED];
  const tonosD = [VCLARO, VMED, VCLARO, VCLARO, VOSC, VMED, VMED, VOSC];
  for (let f = 0; f < N; f++) {
    const y = YB + f * H, g0 = y + B, g1 = y + H;
    banda(X0 - 0.1, S0, y);
    banda(S1, X1 + 0.1, y);
    barandal(X0, S0, g0);
    barandal(S1, X1, g0);
    // left bay
    if (f < 4) {
      cuerpo(X0, 6.9, g0, g1, -1, tonosI[f]);
      ventana('frente', 6.95, 8.35, g0, g1 - 0.05, 1.3, {vidrio: 0x39434b, marco: NEGRO, nx: 2});
    } else {
      cuerpo(X0, S0, g0, g1, -1, tonosI[f]);
    }
    // right bay
    if (f < 5) {
      cuerpo(11.6, X1, g0, g1, 1, tonosD[f]);
      ventana('frente', 10.25, 11.55, g0, g1 - 0.05, 1.3, {vidrio: 0x39434b, marco: NEGRO, nx: 2});
    } else if (f < 7) {
      cuerpo(S1, X1, g0, g1, 1, tonosD[f]);
    } else {
      ventana('frente', S1 + 0.05, X1 - 0.1, g0, g1 - 0.05, 1.3, {vidrio: VOSC, marco: NEGRO, nx: 4});
      caja(X1 - 0.16, X1, g0, YB + N * H, -0.05, 0.11, 'metal', NEGRO);
    }
    // thin stone courses returning along the brick sides
    if (f > 0) {
      caja(X0 - 0.04, X0, y + 0.25, y + 0.6, 1.3, 4.6, 'concreto', PIEDRA);
      caja(X1, X1 + 0.04, y + 0.25, y + 0.6, 1.3, 4.6, 'concreto', PIEDRA);
    }
  }
  // top of the facade: stone band on the left, dark pergola on the right
  const YT = YB + N * H;
  banda(X0 - 0.1, S0, YT);
  techo(X0 - 0.1, S0, -0.3, 1.3, TOPE + 0.01, 'concreto', GRIS);
  caja(S1, X1 + 0.1, YT, YT + 0.35, -0.3, -0.12, 'metal', NEGRO);
  caja(X1 - 0.08, X1 + 0.1, YT, YT + 0.35, -0.12, 1.3, 'metal', NEGRO);
  for (let k = 0; k < 7; k++) {
    const x = S1 + 0.1 + k * 0.6;
    caja(x, x + 0.12, YT + 0.05, YT + 0.3, -0.12, 1.3, 'metal', 0x35363a);
    cuad([x, YT + 0.05, -0.12], [x + 0.12, YT + 0.05, -0.12], [x + 0.12, YT + 0.05, 1.3], [x, YT + 0.05, 1.3], 'metal', 0x35363a);
  }
  caja(S1, X1, AZ, TOPE, 1.3, 1.5, 'ladrillo', LAD);
  baranda('frente', X0, S0, TOPE, -0.15, {alto: 0.8, color: 0x5a5d60, cada: 0.8});
  baranda('izq', 0, 10, TOPE, X0 + 0.05, {alto: 0.8, color: 0x5a5d60, cada: 0.9});

  // ---------- side facades ----------
  for (let s = 0; s < 2; s++) {
    const cara = s === 0 ? 'izq' : 'der';
    const px = i => vols[i][s];
    const lam = (p, z0, z1, y0, y1, d, mat, col) => {
      if (s === 0) caja(p - d, p, y0, y1, z0, z1, mat, col);
      else caja(p, p + d, y0, y1, z0, z1, mat, col);
    };
    // brick piers and the brown vertical strip
    lam(px(1), 8.9, 10, HG, TOPE, 0.25, 'ladrillo', LAD);
    lam(px(2), 15.4, 16.5, HG, TOPE, 0.25, 'ladrillo', LAD);
    lam(px(3), 19.7, 20.3, HG, TOPE, 0.12, 'ladrillo', OSC);
    lam(px(3), 23.2, 24, HG, TOPE, 0.2, 'ladrillo', LAD);
    for (let f = 0; f < N; f++) {
      const y = YB + f * H + B + 0.15;
      const o = {vidrio: s === 0 ? VMED : 0x6f8dab, marco: MARCO};
      const chico = {vidrio: VOSC, marco: MARCO, grosor: 0.05};
      ventana(cara, 5.2, 6.9, y, y + 1.5, px(1), {...o, nx: 2});
      ventana(cara, 7.7, 8.25, y + 0.75, y + 1.4, px(1), chico);
      ventana(cara, 10.7, 11.5, y, y + 1.4, px(2), o);
      ventana(cara, 13.2, 14.0, y, y + 1.4, px(2), o);
      ventana(cara, 17.4, 18.2, y, y + 1.4, px(3), o);
      ventana(cara, 21.3, 22.1, y, y + 1.4, px(3), o);
      // sills
      lam(px(1), 5.1, 7.0, y - 0.1, y, 0.09, 'concreto', 0xa08a74);
    }
  }

  // ---------- back facade ----------
  for (let f = 0; f < N; f++) {
    const y = YB + f * H + B + 0.1;
    [[3.4, 5.6], [6.6, 7.6], [11.2, 12.2], [13.2, 15.4]].forEach(w => {
      ventana('fondo', w[0], w[1], y, y + 1.5, 24, {vidrio: VMED, marco: MARCO, nx: w[1] - w[0] > 2 ? 3 : 1});
    });
    caja(2.4, 16.4, y - 0.6, y - 0.4, 24, 24.05, 'concreto', PIEDRA);
  }
  caja(8.6, 10.2, HG, TOPE, 24, 24.15, 'ladrillo', OSC);
}
