export const medidas = { ancho: 35.8, fondo: 33.7, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LAD2 = 0x965a41, JUNTA = 0x6b3f2f, CONC = 0x9c9184, CAP = 0x86705f;
  const AZUL = 0x1f2a5c, VID = 0x2f3b48, VCLARO = 0x8fa3b0, NEGRO = 0x1d1f24;
  const X0 = 0.1, X1 = 32.2, F = 1.1, FS = 2.6, B = 33.2, M0 = 1.7, M1 = 30.7;
  const YS = 5.9, YP = 13.5, YG = 15.2, YR = 16.4, R = 0.45;
  const filas = [[7.4, 9.0], [10.7, 12.3]];
  const plano = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p + d : p - d;
  // box placed by depth d (inwards) from a facade plane
  const bloque = (cara, a0, a1, y0, y1, p, d0, d1, mat, col) => {
    const q0 = plano(cara, p, d0), q1 = plano(cara, p, d1);
    const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  };
  const lineas = (cara, a0, a1, p) => {
    for (const y of [6.75, 9.75, 12.85]) pano(cara, a0, a1, y, y + 0.07, plano(cara, p, -0.012), 'liso', JUNTA);
    pano(cara, a0, a1, YS, YS + 0.3, plano(cara, p, -0.01), 'ladrillo', LAD2);
    pano(cara, a0, a1, YP - 0.16, YP, plano(cara, p, -0.01), 'ladrillo', LAD2);
  };
  // brick skin with truly recessed windows
  const muro = (cara, a0, a1, p, centros, w, abiertas) => {
    bloque(cara, a0, a1, YS, filas[0][0], p, 0, R, 'ladrillo', LAD);
    bloque(cara, a0, a1, filas[0][1], filas[1][0], p, 0, R, 'ladrillo', LAD);
    bloque(cara, a0, a1, filas[1][1], YP, p, 0, R, 'ladrillo', LAD);
    lineas(cara, a0, a1, p);
    filas.forEach(([y0, y1], j) => {
      let a = a0;
      for (let i = 0; i <= centros.length; i++) {
        const b = i < centros.length ? centros[i] - w / 2 : a1;
        bloque(cara, a, b, y0, y1, p, 0, R, 'ladrillo', LAD);
        pano(cara, a, b, y0 + 0.85, y0 + 0.92, plano(cara, p, -0.012), 'liso', JUNTA);
        if (i < centros.length) {
          const c0 = b, c1 = b + w;
          ventana(cara, c0, c1, y0, y1, plano(cara, p, R), {vidrio: VID, marco: AZUL, grosor: 0.09});
          pano(cara, c0 - 0.05, c1 + 0.05, y0 - 0.14, y0, plano(cara, p, -0.012), 'ladrillo', LAD2);
          if (abiertas.indexOf(j * 100 + i) >= 0) {
            const t = plano(cara, p, R - 0.05), s = plano(cara, p, 0.03);
            const e0 = c0 + 0.1, e1 = c1 - 0.1, yt = y1 - 0.08, yb = y0 + 0.3;
            if (cara === 'frente' || cara === 'fondo')
              cuad([e0, yb, s], [e1, yb, s], [e1, yt, t], [e0, yt, t], 'vidrio', VCLARO);
            else
              cuad([s, yb, e0], [s, yb, e1], [t, yt, e1], [t, yt, e0], 'vidrio', VCLARO);
          }
          a = c1;
        }
      }
    });
  };

  // ---------- Brick office floors ----------
  caja(X0 + R, X1 - R, YS, YP, FS + R, B - R, 'ladrillo', LAD);
  caja(M0, M1, YS, YP, F + R, FS + R, 'ladrillo', LAD);
  caja(X0, M0, YS, YP, FS, FS + R, 'ladrillo', LAD);
  caja(M1, X1, YS, YP, FS, FS + R, 'ladrillo', LAD);
  lineas('frente', X0, M0, FS);
  lineas('frente', M1, X1, FS);
  lineas('izq', F, FS, M0);
  lineas('der', F, FS, M1);
  const cf = [], cl = [], cb = [];
  for (let i = 0; i < 10; i++) {
    cf.push(M0 + 1.45 + 2.9 * i);
    cl.push(FS + 2.0 + 2.95 * i);
    cb.push(X0 + 1.9 + 3.144 * i);
  }
  muro('frente', M0, M1, F, cf, 1.95, [5, 7, 8, 102, 107]);
  muro('der', FS + R, B - R, X1, cl, 1.7, [100, 102, 104, 3]);
  muro('izq', FS + R, B - R, X0, cl, 1.7, [103]);
  muro('fondo', X0, X1, B, cb, 1.8, [4, 106]);

  // ---------- Top floor: recessed glazing ----------
  const T = 0.5;
  caja(X0 + T, X1 - T, YP, YG, FS + T, B - T, 'concreto', CONC);
  caja(M0 + T, M1 - T, YP, YG, F + T, FS + T, 'concreto', CONC);
  const og = {vidrio: 0x46586a, marco: 0x34373b, grosor: 0.05, nx: 3};
  for (let i = 0; i < 10; i++) {
    const a = M0 + T + 0.3 + i * 2.74;
    ventana('frente', a, a + 2.74, YP + 0.05, YG - 0.05, F + T, og);
    const z = FS + T + 0.15 + i * 2.93;
    ventana('der', z, z + 2.93, YP + 0.05, YG - 0.05, X1 - T, og);
    const x = X0 + T + 0.4 + i * 3.03;
    ventana('fondo', x, x + 3.03, YP + 0.05, YG - 0.05, B - T, og);
  }
  ventana('frente', M1 + 0.05, X1 - T - 0.08, YP + 0.05, YG - 0.05, FS + T, {vidrio: 0x46586a, marco: 0x34373b, grosor: 0.05});
  ventana('frente', X0 + T + 0.08, M0 - 0.05, YP + 0.05, YG - 0.05, FS + T, {vidrio: 0x46586a, marco: 0x34373b, grosor: 0.05});
  // left side: glazing groups separated by concrete piers
  for (let i = 0; i < 6; i++) {
    const z = FS + T + 0.05 + i * 4.92;
    ventana('izq', z + 0.35, z + 4.57, YP + 0.05, YG - 0.05, X0 + T, {vidrio: 0x46586a, marco: 0x34373b, grosor: 0.05, nx: 4});
    if (i > 0) caja(X0 + 0.1, X0 + T, YP, YG, z - 0.35, z + 0.35, 'concreto', 0xb0a899);
  }

  // ---------- Roof fascia following the stepped corners ----------
  caja(X0, X1, YG, YR - 0.35, FS, B, 'ladrillo', 0x9a6850);
  caja(M0, M1, YG, YR - 0.35, F, FS, 'ladrillo', 0x9a6850);
  caja(X0 - 0.05, X1 + 0.05, YR - 0.35, YR, FS - 0.05, B + 0.05, 'concreto', CAP);
  caja(M0 - 0.05, M1 + 0.05, YR - 0.35, YR, F - 0.05, FS - 0.05, 'concreto', CAP);
  techo(X0 + 0.3, X1 - 0.3, FS + 0.3, B - 0.3, YR + 0.015, 'concreto', 0x77756f);
  // low hipped roof, blue-grey
  {
    const a0 = 2.6, a1 = 29.8, b0 = 4.4, b1 = 17, y0 = YR, y1 = 17.7, s = 3.6, C = 0x4b5566;
    inclinado(a0 + s, a1 - s, y0, b0, y1, b0 + s, 'metal', C);
    cuad([a0, y0, b0], [a0 + s, y0, b0], [a0 + s, y1, b0 + s], [a0 + s, y1, b0 + s], 'metal', C);
    cuad([a1 - s, y0, b0], [a1, y0, b0], [a1 - s, y1, b0 + s], [a1 - s, y1, b0 + s], 'metal', C);
    cuad([a0, y0, b1], [a1, y0, b1], [a1 - s, y1, b1 - s], [a0 + s, y1, b1 - s], 'metal', C);
    cuad([a0, y0, b0], [a0, y0, b1], [a0 + s, y1, b1 - s], [a0 + s, y1, b0 + s], 'metal', C);
    cuad([a1, y0, b0], [a1, y0, b1], [a1 - s, y1, b1 - s], [a1 - s, y1, b0 + s], 'metal', C);
    techo(a0 + s, a1 - s, b0 + s, b1 - s, y1, 'metal', 0x566072);
  }
  // machine room and antennas
  caja(12, 19, YR, 18.3, 20, 25, 'ladrillo', LAD2);
  caja(11.9, 19.1, 18.3, 18.45, 19.9, 25.1, 'concreto', CAP);
  caja(13, 13.07, 18.45, 19.2, 21, 21.07, 'metal', 0x777777);
  caja(3, 3.07, YR, 19.0, 19, 19.07, 'metal', 0x777777);
  caja(4.2, 4.27, YR, 18.4, 20.5, 20.57, 'metal', 0x777777);
  caja(29, 29.07, YR, 17.8, 3.4, 3.47, 'metal', 0x777777);

  // ---------- Ground floor and mezzanine ----------
  const GX = 31.0, ZE = 4.6, ZW = 2.2, ZM = 2.6, BAY = 5.8;
  caja(X0, GX, 0, YS, ZE, B - 0.1, 'ladrillo', LAD);
  for (const [a, b] of [[M0 + 0.1, 13.3], [19.1, M1 - 0.1]]) {
    caja(a, b, 0, 4.4, ZW, ZE, 'ladrillo', LAD);
    caja(a, b, 4.4, YS, ZM, ZE, 'liso', 0x3a3533);
    pano('frente', a, b, 4.2, 4.4, ZW - 0.012, 'ladrillo', LAD2);
    pano('frente', a, b, 3.35, 3.42, ZW - 0.012, 'liso', JUNTA);
  }
  // pilasters with pale vertical strips
  for (let i = 0; i < 6; i++) {
    const c = Math.min(Math.max(M0 + BAY * i, M0 + 0.65), M1 - 0.65);
    caja(c - 0.6, c + 0.6, 0, YS, 1.6, i === 2 || i === 3 ? ZE : ZM, 'ladrillo', LAD);
    const s = i < 3 ? c - 0.3 : c + 0.15;
    caja(s, s + 0.15, 0.25, 4.3, 1.54, 1.6, 'liso', 0xb9b09a);
  }
  // mezzanine strip windows
  for (const i of [0, 1, 3, 4]) {
    const a = M0 + BAY * i + (i === 0 ? 1.3 : 0.65), b = M0 + BAY * (i + 1) - (i === 4 ? 1.3 : 0.65);
    ventana('frente', a, b, 4.42, YS - 0.05, ZM, {vidrio: 0x26303a, marco: NEGRO, nx: 5});
  }
  aviso('frente', 10.3, 12.5, 4.5, 5.7, ZM - 0.09, 'SE ARRIENDA 322 2112062', {fondo: 0xd8d8d4, tinta: 0xb5533f});
  // brick lattices in the two left bays
  for (const i of [0, 1]) {
    const c = M0 + BAY * (i + 0.5) + (i === 0 ? 0.3 : 0), a = c - 0.95, b = c + 0.95, y0 = 1.4, y1 = 3.15;
    pano('frente', a, b, y0, y1, ZW - 0.015, 'liso', 0x33241d);
    for (let k = 0; k <= 9; k++) {
      const x = a + (b - a - 0.08) * k / 9;
      caja(x, x + 0.08, y0, y1, ZW - 0.05, ZW, 'liso', 0xa87455);
      const y = y0 + (y1 - y0 - 0.07) * k / 9;
      caja(a, b, y, y + 0.07, ZW - 0.045, ZW, 'liso', 0xa87455);
    }
  }
  // right bays: ground windows and rental sign
  ventana('frente', 21.1, 23.0, 1.35, 3.2, ZW, {vidrio: 0x7f979c, marco: 0x4a4038});
  aviso('frente', 21.16, 22.94, 2.75, 3.1, ZW - 0.09, 'SE ARRIENDA', {fondo: 0xdadcd8, tinta: 0x333333});
  aviso('frente', 20.7, 23.2, 3.45, 4.15, ZW - 0.04, 'SE ARRIENDA 3222112062', {fondo: 0x2b2422, tinta: 0xffffff});
  ventana('frente', 26.6, 28.5, 1.35, 3.0, ZW, {vidrio: 0x1f4a78, marco: AZUL});
  aviso('frente', 28.6, 29.35, 2.95, 3.35, ZW - 0.03, 'AVISO', {fondo: 0xe4e6ea, tinta: 0x35508a});
  pano('frente', 28.3, 29.1, 0.3, 1.2, ZW - 0.02, 'metal', 0x6e5a4c);
  // entrance: brick beam, deep porch and open void above
  caja(13.9, 18.5, 3.2, 4.4, 1.9, ZE, 'ladrillo', LAD);
  pano('frente', 13.9, 18.5, 4.2, 4.4, 1.888, 'ladrillo', LAD2);
  pano('frente', 13.9, 18.5, 3.2, 3.42, 1.888, 'ladrillo', LAD2);
  aviso('frente', 14.1, 15.1, 3.5, 3.85, 1.87, '11-42', {fondo: LAD, tinta: 0x1c1715});
  aviso('frente', 17.3, 18.3, 3.5, 3.85, 1.87, '11-42', {fondo: LAD, tinta: 0x1c1715});
  caja(16.13, 16.27, 3.5, 4.1, 1.82, 1.9, 'metal', NEGRO);
  ventana('frente', 13.95, 18.45, 0.05, 3.15, ZE, {vidrio: 0x3a3d38, marco: NEGRO, nx: 4});
  caja(14.05, 18.35, 1.15, 1.25, ZE - 0.1, ZE, 'metal', 0xb08d3c);
  caja(16.5, 16.6, 0.9, 1.6, ZE - 0.16, ZE, 'metal', 0xc9a24a);
  ventana('frente', 13.95, 18.45, 4.45, YS - 0.05, ZE, {vidrio: 0x1e2836, marco: AZUL, nx: 3});

  // side and rear openings of the lower floors
  for (let i = 0; i < 5; i++) {
    const z = 5.6 + i * 5.6;
    ventana('der', z, z + 3.6, 4.5, 5.75, GX, {vidrio: 0x26303a, marco: NEGRO, nx: 4});
    if (z + 3.6 < 15) ventana('der', z + 0.8, z + 2.6, 1.4, 3.1, GX, {vidrio: VID, marco: AZUL});
    const x = 2 + i * 5.8;
    ventana('fondo', x, x + 3.8, 4.4, 5.7, B - 0.1, {vidrio: 0x26303a, marco: NEGRO, nx: 4});
    ventana('fondo', x + 0.9, x + 2.8, 1.4, 3.1, B - 0.1, {vidrio: VID, marco: AZUL});
  }
  // low rear-right annex behind its brick wall, with fence
  caja(GX, 35.7, 0, 4.0, 15.1, 33.4, 'ladrillo', 0x8f5a45);
  caja(GX, 35.7, 4.0, 4.15, 15.1, 33.4, 'concreto', CAP);
  techo(GX + 0.1, 35.6, 15.2, 33.3, 4.165, 'concreto', 0x77756f);
  for (let k = 1; k < 6; k++) pano('frente', GX, 35.7, k * 0.68, k * 0.68 + 0.04, 15.088, 'liso', JUNTA);
  baranda('frente', X1, 35.6, 4.15, 15.2, {alto: 0.7, color: 0x2a2a2a, cada: 0.25});
}
