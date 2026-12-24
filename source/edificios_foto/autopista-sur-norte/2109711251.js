export const medidas = { ancho: 25.6, fondo: 14.6, alto: 37.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.45, X1 = 25.15, ZB = 14.15, R = 0.3;
  const X = v => X0 + v * (X1 - X0) / 25.6;
  const LAD = 0xa8694a, LAD2 = 0x8f5539, NEG = 0x292725, BLANCO = 0xe4e4e0;
  const ROJO = 0xc4262c, AZUL = 0x2462ad, ORO = 0xe0a92a, JARD = 0x6c7587, GRIS = 0x85857f;
  const VID = [0x8b99a3, 0x74838f, 0x9aa5ab, 0x65737f];
  const E0 = X(9.35), E1 = X(15.05);
  const S1 = X(17.7), S2 = X(19.3), S3 = X(21.4);
  const piso = k => 4.35 + 3 * k;

  // ---------- helpers ----------
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  // box measured inwards from the outer face of each side
  const bloque = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, ZB - d1, ZB - d0, mat, col);
    else if (cara === 'izq') caja(X0 + d0, X0 + d1, y0, y1, a0, a1, mat, col);
    else caja(X1 - d1, X1 - d0, y0, y1, a0, a1, mat, col);
  };
  const plano = (cara, d) =>
    cara === 'frente' ? d : cara === 'fondo' ? ZB - d : cara === 'izq' ? X0 + d : X1 - d;
  const dintel = (cara, a0, a1, y) => {
    if (cara === 'frente') sofito(a0, a1, 0, R, y, 'ladrillo', LAD2);
    else if (cara === 'fondo') sofito(a0, a1, ZB - R, ZB, y, 'ladrillo', LAD2);
    else if (cara === 'izq') sofito(X0, X0 + R, a0, a1, y, 'ladrillo', LAD2);
    else sofito(X1 - R, X1, a0, a1, y, 'ladrillo', LAD2);
  };
  // brick skin of one storey with truly recessed windows: [a0, a1, panes]
  const muro = (cara, a0, a1, yb, yt, vs, k) => {
    const s = yb + 0.5, t = yb + 1.75;
    bloque(cara, a0, a1, yb, s, 0, R, 'ladrillo', LAD);
    bloque(cara, a0, a1, t, yt, 0, R, 'ladrillo', LAD);
    let c = a0;
    vs.forEach((v, i) => {
      bloque(cara, c, v[0], s, t, 0, R, 'ladrillo', LAD);
      c = v[1];
      dintel(cara, v[0], v[1], t);
      const n = v[2];
      ventana(cara, v[0], v[1], s, t, plano(cara, R),
        { vidrio: VID[(k * 3 + i) % 4], marco: NEG, grosor: 0.08, nx: n, ny: 1 });
      const w = (v[1] - v[0]) / n;
      for (let j = 1; j < n; j++)
        bloque(cara, v[0] + j * w - 0.12, v[0] + j * w + 0.12, s, t, R - 0.09, R, 'metal', NEG);
      if (n === 1)
        bloque(cara, v[0] + 0.17, v[0] + 0.23, s, t, R - 0.07, R, 'metal', NEG);
    });
    bloque(cara, c, a1, s, t, 0, R, 'ladrillo', LAD);
  };

  // ---------- plinth, ground floor ----------
  caja(X0, X1, 0, 1.0, 0, ZB, 'concreto', GRIS);
  caja(X0 + 0.2, E0, 1.0, 4.35, 0.45, ZB - 0.1, 'liso', BLANCO);
  caja(E0, E1, 1.0, 4.35, 1.0, ZB - 0.1, 'liso', BLANCO);
  caja(E1, X1 - 0.4, 1.0, 4.35, 0.45, ZB - 0.1, 'liso', BLANCO);

  // ---------- brick cores ----------
  const zc = ZB - R;
  caja(X0 + R, E0, 4.35, 10.35, R, zc, 'ladrillo', LAD);
  caja(E0, E1, 4.35, 10.35, 1.0, zc, 'ladrillo', LAD);
  caja(E1, X1 - R, 4.35, 10.35, R, zc, 'ladrillo', LAD);
  caja(X0 + R, X1 - R, 10.35, 19.35, R, zc, 'ladrillo', LAD);
  caja(X0 + R, S1, 19.35, 31.35, R, zc, 'ladrillo', LAD);
  caja(X0 + R, S1, 31.35, 33.3, 0.9, zc, 'ladrillo', LAD);
  caja(S1, S2, 19.35, 28.35, R, 2.6, 'ladrillo', LAD);
  caja(S2, S3, 19.35, 22.35, R, 2.6, 'ladrillo', LAD);
  caja(S1, X1 - R, 19.35, 33.3, 2.6, zc, 'ladrillo', LAD);

  // ---------- main facade ----------
  const izqT = [X(1.45), X(7.1), 3];
  const medT = [X(9.45), X(15.1), 3];
  const derT = [X(17.5), X(23.1), 3];
  const esq = [X(23.8), X(25.15), 1];
  const q = a => [X(a), X(a + 1.4), 1];
  // storeys crossed by the entrance bay
  muro('frente', X0, E0, piso(0), piso(1), [izqT], 0);
  muro('frente', E1, X(22.1), piso(0), piso(1), [q(17.7), q(20.0)], 1);
  muro('frente', X0, E0, piso(1), piso(2), [izqT], 1);
  muro('frente', E1, X1, piso(1), piso(2), [derT, esq], 2);
  caja(E0, E1, 9.1, 10.35, 0, 1.0, 'ladrillo', LAD);
  sofito(E0, E1, 0, 1.0, 9.1, 'ladrillo', LAD2);
  // typical storeys
  muro('frente', X0, X1, piso(2), piso(3), [izqT, q(9.5), q(11.65), q(13.8), derT, esq], 2);
  muro('frente', X0, X1, piso(3), piso(4), [izqT, medT, derT, esq], 3);
  muro('frente', X0, X1, piso(4), piso(5), [izqT, medT, q(17.3), q(19.4), q(21.5), q(23.6)], 4);
  muro('frente', X0, S3, piso(5), piso(6), [izqT, medT, q(17.3), q(19.5)], 5);
  muro('frente', X0, S2, piso(6), piso(7), [izqT, medT, q(17.35)], 6);
  muro('frente', X0, S2, piso(7), piso(8), [izqT, medT, q(17.35)], 7);
  muro('frente', X0, S1, piso(8), piso(9), [izqT, q(9.6), q(11.9), q(14.2)], 8);

  // stepped parapets
  caja(S3, X1, 19.35, 19.6, 0, 0.3, 'ladrillo', LAD2);
  caja(X1 - 0.3, X1, 19.35, 19.6, 0.3, 2.6, 'ladrillo', LAD2);
  caja(S2, S3, 22.35, 22.65, 0, 0.7, 'ladrillo', LAD2);
  caja(S1, S2, 28.35, 28.65, 0, 0.7, 'ladrillo', LAD2);
  caja(X0, S1, 31.35, 31.85, 0, 0.3, 'ladrillo', LAD);
  caja(X0, X0 + 0.3, 31.35, 31.85, 0.3, 0.9, 'ladrillo', LAD);

  // recessed attic ribbon under the eave
  ventana('frente', X0 + R, S1, 31.75, 33.2, 0.9, { vidrio: 0x46525c, marco: NEG, nx: 12, ny: 1 });

  // ---------- stepped curtain wall and yellow column ----------
  const GX = 24.55;
  caja(S1, GX, 19.35, 33.3, 0.7, 2.6, 'vidrio', 0x43566a);
  for (let k = 5; k < 10; k++) {
    const a = k === 5 ? S3 : k < 8 ? S2 : S1;
    const y0 = piso(k), y1 = k === 9 ? 33.3 : piso(k + 1), ym = y0 + (k === 9 ? 0.6 : 1.3);
    const n = Math.round((GX - a) / 1.25);
    ventana('frente', a, GX, y0, ym, 0.7, { vidrio: 0x3a4a5a, marco: NEG, nx: n, ny: 1, grosor: 0.06 });
    ventana('frente', a, GX, ym, y1, 0.7, { vidrio: 0x64798c, marco: NEG, nx: n, ny: 1, grosor: 0.06 });
    ventana('der', 0.8, 2.6, y0, ym, GX, { vidrio: 0x3a4a5a, marco: NEG, nx: 2, ny: 1, grosor: 0.06 });
    ventana('der', 0.8, 2.6, ym, y1, GX, { vidrio: 0x64798c, marco: NEG, nx: 2, ny: 1, grosor: 0.06 });
  }
  const N = 14, cr = 0.5;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = GX + cr * Math.cos(a), az = 0.7 + cr * Math.sin(a);
    const bx = GX + cr * Math.cos(b), bz = 0.7 + cr * Math.sin(b);
    cuad([ax, 19.35, az], [bx, 19.35, bz], [bx, 33.3, bz], [ax, 33.3, az], 'liso', 0xd9a02c);
  }

  // ---------- wrap-around corner ribbon, first upper storey ----------
  const rx = X(22.1);
  caja(rx, X1, 4.35, 4.7, 0, R, 'concreto', 0x5d5a56);
  caja(X1 - R, X1, 4.35, 4.7, R, ZB - R, 'concreto', 0x5d5a56);
  caja(rx, X1, 6.1, 7.35, 0, R, 'ladrillo', LAD);
  caja(X1 - R, X1, 6.1, 7.35, R, ZB - R, 'ladrillo', LAD);
  sofito(rx, X1, 0, R, 6.1, 'ladrillo', LAD2);
  sofito(X1 - R, X1, R, ZB - R, 6.1, 'ladrillo', LAD2);
  ventana('frente', rx, X1 - R, 4.7, 6.1, R, { vidrio: 0x8b99a3, marco: NEG, nx: 2, ny: 1 });
  ventana('der', R, ZB - R, 4.7, 6.1, X1 - R, { vidrio: 0x8b99a3, marco: NEG, nx: 9, ny: 1 });

  // ---------- left side ----------
  for (let k = 0; k < 10; k++) {
    muro('izq', k === 9 ? 0.9 : R, ZB - R, piso(k), k === 9 ? 33.3 : piso(k + 1),
      [[1.1, 2.6, 1], [4.9, 12.5, 4]], k + 1);
  }
  // ---------- right side ----------
  for (let k = 1; k < 10; k++) {
    let vs;
    if (k < 4) vs = [[1.1, 2.5, 1], [5.0, 11.2, 3]];
    else if (k === 4) vs = [[1.1, 2.5, 1], [4.4, 5.8, 1], [7.7, 9.1, 1], [11.0, 12.4, 1]];
    else vs = [[4.4, 5.8, 1], [7.7, 9.1, 1], [11.0, 12.4, 1]];
    muro('der', k > 4 ? 2.6 : R, ZB - R, piso(k), k === 9 ? 33.3 : piso(k + 1), vs, k + 2);
  }
  // ---------- back ----------
  for (let k = 0; k < 10; k++) {
    muro('fondo', X0, X1, piso(k), k === 9 ? 33.3 : piso(k + 1),
      [[X(2), X(7.6), 3], [X(10.2), X(11.6), 1], [X(14), X(15.4), 1], [X(18), X(23.6), 3]], k);
  }

  // ---------- entrance bay ----------
  const bandas = [[1.0, 3.3, 0x20262b], [3.3, 4.85, 0x2c3846], [4.85, 6.1, 0x93a0a8],
    [6.1, 7.85, 0x2c3a50], [7.85, 9.1, 0x93a0a8]];
  bandas.forEach((b, i) => ventana('frente', E0, E1, b[0], b[1], 1.0,
    { vidrio: b[2], marco: NEG, nx: i === 0 ? 6 : 3, ny: 1, grosor: 0.08 }));
  const ew = (E1 - E0) / 3;
  for (let i = 1; i < 3; i++)
    caja(E0 + i * ew - 0.15, E0 + i * ew + 0.15, 3.3, 9.1, 0.84, 1.0, 'metal', NEG);
  caja(E0, E1, 3.22, 3.4, 0.8, 1.0, 'metal', NEG);

  // ---------- shopfronts ----------
  ventana('frente', X(1.85), X(7.1), 1.0, 3.25, 0.45, { vidrio: 0x2b3034, marco: NEG, nx: 5, ny: 1 });
  pano('frente', X(6.1), X(6.95), 1.25, 2.75, 0.37, 'liso', 0x4c3a78);
  ventana('frente', X(17.2), X(18.5), 1.75, 3.05, 0.45, { vidrio: 0x3a4146, marco: NEG });
  ventana('frente', X(19.4), X(20.8), 1.75, 3.05, 0.45, { vidrio: 0x3a4146, marco: NEG });
  ventana('frente', X(21.6), X(23.6), 1.0, 3.25, 0.45, { vidrio: 0x2e3438, marco: NEG, nx: 2 });
  aviso('frente', X(15.45), X(16.9), 2.35, 3.0, 0.42, 'PANORAMA 100', { fondo: 0x9fb5a8, tinta: 0x26352e });
  ventana('der', 1.2, 6.2, 1.0, 3.25, X1 - 0.4, { vidrio: 0x343b40, marco: NEG, nx: 4 });
  ventana('der', 7.6, 11.8, 1.0, 3.25, X1 - 0.4, { vidrio: 0x343b40, marco: NEG, nx: 3 });
  pano('fondo', X(11.5), X(13.5), 1.0, 3.2, ZB - 0.08, 'metal', 0x55585a);

  // ---------- sign fascias ----------
  const F = -0.15, y0 = 3.3, y1 = 4.35;
  const xb = X(19.4), fl = X0 - 0.15, fr = X1 + 0.15;
  caja(fl, E0, y0 + 0.14, y1, F, 0.45, 'liso', ROJO);
  caja(fl, E0, y0, y0 + 0.14, F, 0.45, 'liso', ORO);
  caja(fl, X0 + 0.2, y0 + 0.14, y1, 0.45, ZB - 0.3, 'liso', ROJO);
  caja(fl, X0 + 0.2, y0, y0 + 0.14, 0.45, ZB - 0.3, 'liso', ORO);
  caja(E1 + 0.3, xb, y0, y1, F, 0.45, 'liso', AZUL);
  caja(xb, fr, y0, y1, F, 0.45, 'liso', ROJO);
  caja(X1 - 0.4, fr, y0, y1, 0.45, 5.2, 'liso', AZUL);
  caja(X1 - 0.4, fr, y0, y1, 5.2, ZB - 0.3, 'liso', ROJO);
  caja(E1, E1 + 0.3, y0, y1, 0, 0.45, 'ladrillo', LAD);
  sofito(fl, E0, F, 0.45, y0, 'liso', 0xb8b6b0);
  sofito(E1, fr, F, 0.45, y0, 'liso', 0xb8b6b0);
  sofito(fl, X0 + 0.2, 0.45, ZB - 0.3, y0, 'liso', 0xb8b6b0);
  sofito(X1 - 0.4, fr, 0.45, ZB - 0.3, y0, 'liso', 0xb8b6b0);
  pano('frente', xb - 0.06, xb + 0.06, y0, y1, F - 0.02, 'liso', 0xf2f2f2);

  // OXXO logos
  caja(X(3.4), X(5.1), 3.46, 4.33, F - 0.05, F, 'liso', ORO);
  aviso('frente', X(3.46), X(5.04), 3.56, 4.23, F - 0.07, 'OXXO', { fondo: ROJO, tinta: 0xffffff });
  caja(fl - 0.05, fl, 3.46, 4.33, 4.6, 6.5, 'liso', ORO);
  aviso('izq', 4.66, 6.44, 3.56, 4.23, fl - 0.07, 'OXXO', { fondo: ROJO, tinta: 0xffffff });
  // paint shop signs
  aviso('frente', X(16.0), X(18.9), 3.4, 4.27, F - 0.02, 'Tiendas del Color', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', X(20.3), X(22.9), 3.4, 4.27, F - 0.02, 'SAPOLIN', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', X(23.7), X(25.2), 3.55, 4.12, F - 0.02, 'Invesa', { fondo: 0xf0dcd8, tinta: ROJO });
  aviso('der', 0.8, 4.4, 3.4, 4.27, fr + 0.02, 'Tiendas del Color', { fondo: AZUL, tinta: 0xffffff });
  aviso('der', 6.2, 9.8, 3.4, 4.27, fr + 0.02, 'SAPOLIN', { fondo: ROJO, tinta: 0xffffff });
  aviso('der', 11.0, 13.0, 3.55, 4.12, fr + 0.02, 'Invesa', { fondo: 0xf0dcd8, tinta: ROJO });

  // ---------- entrance steps and blue-grey planters ----------
  for (let i = 0; i < 5; i++) {
    const h = 0.2 * (i + 1), z = -1.5 + 0.3 * i;
    caja(X(9.6), X(15.6), h - 0.2, h, z, 0, 'concreto', i % 2 ? 0x7f7f7b : 0x8b8b86);
    caja(X(1.9), X(3.4), h - 0.2, h, z, 0, 'concreto', i % 2 ? 0x7f7f7b : 0x8b8b86);
  }
  const jardinera = (a, b) => {
    caja(a, b, 0, 1.5, -1.5, 0.02, 'liso', JARD);
    techo(a + 0.15, b - 0.15, -1.35, -0.1, 1.515, 'liso', 0x4b5a35);
    const n = Math.max(1, Math.round((b - a) / 1.3));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 0, 1.5, -1.5 + 0.0, 'liso', 0x596173);
    }
  };
  jardinera(0.05, X(1.9));
  jardinera(X(3.4), X(9.6));
  jardinera(X(15.6), 25.55);

  // ---------- roof: deep overhanging eave ----------
  caja(0, 25.6, 33.3, 33.6, -0.9, 14.6, 'metal', 0x3d3d3b);
  sofito(0, 25.6, -0.9, 14.6, 33.3, 'liso', 0x353432);
  caja(0.15, 25.45, 33.6, 34.45, -0.75, 14.45, 'concreto', 0x85877f);
  caja(0.05, 25.55, 34.45, 34.6, -0.85, 14.55, 'metal', 0x4a4b49);
  techo(0.4, 25.2, -0.5, 14.2, 34.615, 'concreto', 0x77766f);
  for (let i = 1; i < 20; i++) {
    const x = 0.15 + 25.3 * i / 20;
    pano('frente', x - 0.02, x + 0.02, 33.6, 34.45, -0.765, 'liso', 0x65675f);
  }
  for (let i = 1; i < 12; i++) {
    const z = -0.75 + 15.2 * i / 12;
    pano('izq', z - 0.02, z + 0.02, 33.6, 34.45, 0.135, 'liso', 0x65675f);
    pano('der', z - 0.02, z + 0.02, 33.6, 34.45, 25.465, 'liso', 0x65675f);
  }
  // machine room
  caja(6.6, 10.8, 34.6, 35.8, 2.2, 7.5, 'concreto', 0x74756f);
  ventana('frente', 6.8, 10.6, 34.95, 35.6, 2.2, { vidrio: 0x5d6b75, marco: NEG, nx: 4 });
  caja(6.4, 11.0, 35.8, 35.98, 2.0, 7.7, 'metal', 0x36414f);
  // antennas
  const antena = (x, z, h) => {
    caja(x - 0.04, x + 0.04, 34.6, h, z - 0.04, z + 0.04, 'metal', 0x8d9092);
    caja(x - 0.12, x + 0.12, h - 1.2, h - 0.2, z - 0.1, z + 0.1, 'metal', 0xc9cbca);
  };
  antena(1.6, 6.5, 37.2);
  antena(2.4, 8.5, 37.0);
  antena(1.6, 10.5, 37.2);
  antena(20.0, 3.0, 37.0);
  antena(21.2, 3.4, 36.6);
  antena(22.0, 3.0, 36.5);
  caja(3.37, 3.43, 34.6, 37.5, 5.97, 6.03, 'metal', 0x8d9092);
}
