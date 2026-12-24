export const medidas = { ancho: 15.1, fondo: 28.7, alto: 19.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc08a66, LAD2 = 0xb07a58, ROJO = 0x7c2a2d, ROJO2 = 0x5a2022, SIGN = 0xb5262c;
  const MARCO = 0x35302a, VID = 0x66757b, VIDOSC = 0x39434a, TECHO = 0x8b8780, BLANCO = 0xf2eeee;
  const N = 5, H = 2.7, Y0 = 5.6, HV = 1.75;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MASSING ----------
  caja(4.2, 14.55, 0, 4.5, 1.1, 22, 'ladrillo', LAD);          // ground floor, set back
  caja(3.85, 14.3, 4.5, 18.3, 0.55, 22, 'ladrillo', LAD);      // upper core
  soffit(3.7, 14.8, 0.2, 22, 4.49, ROJO2);
  caja(0, 4.2, 0, 4.4, 1.1, 25.3, 'ladrillo', LAD2);           // low annex on the left
  caja(0, 6, 0, 4.4, 25.3, 28.6, 'ladrillo', LAD2);
  caja(6, 14.55, 0, 3.4, 22, 25.3, 'ladrillo', LAD2);          // low rear volume
  caja(4.2, 6, 0, 3.4, 22, 25.3, 'ladrillo', LAD2);
  techo(0.15, 3.8, 1.3, 25.3, 4.42, 'concreto', TECHO);
  techo(0.15, 5.85, 25.3, 28.45, 4.42, 'concreto', TECHO);
  techo(4.3, 14.4, 22, 25.2, 3.42, 'concreto', TECHO);
  caja(0, 3.7, 4.4, 4.6, 1.0, 1.3, 'ladrillo', LAD);

  // Right side skin: leaves the two balcony columns recessed
  const X = 14.8;
  caja(14.3, X, 4.5, 18.7, 0.55, 5.2, 'ladrillo', LAD);
  caja(14.3, X, 4.5, 18.7, 8.1, 12.5, 'ladrillo', LAD);
  caja(14.3, X, 4.5, 18.7, 15.4, 22, 'ladrillo', LAD);
  // raised brick towers above the roof line
  caja(12.9, X, 18.3, 19.5, 0.6, 5.2, 'ladrillo', LAD);
  caja(12.6, X, 18.3, 19.4, 15.4, 19.8, 'ladrillo', LAD);
  techo(13, 14.7, 0.7, 5.1, 19.51 - 0.01, 'concreto', LAD2);

  // ---------- ROOF ----------
  techo(3.9, 14.3, 0.6, 21.9, 18.32, 'concreto', TECHO);
  caja(3.85, 4.1, 18.3, 18.7, 0.55, 22, 'ladrillo', LAD2);
  caja(3.85, 14.8, 18.3, 18.7, 21.75, 22, 'ladrillo', LAD2);
  caja(3.55, 14.9, 18.2, 18.7, 0, 0.75, 'ladrillo', LAD2);     // front cornice
  soffit(3.55, 14.9, 0, 0.75, 18.19, ROJO2);
  caja(3.5, 14.95, 18.7, 18.78, -0.05, 0.8, 'concreto', 0x6e5148);
  caja(3.55, 3.85, 18.2, 18.7, 0.75, 6.4, 'ladrillo', LAD2);
  soffit(3.55, 3.85, 0.75, 6.4, 18.19, ROJO2);
  for (const [a, b] of [[5.2, 8.1], [8.1, 12.5], [12.5, 15.4], [19.8, 22]])
    caja(14.25, 14.95, 18.45, 18.75, a, b, 'ladrillo', 0x9c5f48);
  caja(6.8, 10.2, 18.3, 19.4, 10, 14, 'ladrillo', LAD2);       // stair / tank room
  techo(6.9, 10.1, 10.1, 13.9, 19.42, 'concreto', TECHO);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  caja(5.4, 6.8, 4.5, 18.2, 0.12, 0.55, 'ladrillo', LAD);
  caja(11.4, 12.9, 4.5, 18.2, 0.12, 0.55, 'ladrillo', LAD);
  caja(3.7, 5.4, 4.5, Y0, 0.25, 0.55, 'ladrillo', LAD);
  caja(3.7, 3.85, 4.5, Y0, 0.55, 2.1, 'ladrillo', LAD);
  caja(12.9, X, 4.5, Y0, 0.25, 0.55, 'ladrillo', LAD);
  pano('frente', 6.8, 11.4, 5.3, 18.2, 0.53, 'liso', ROJO);
  caja(6.8, 11.4, 4.5, 5.0, 0.3, 0.55, 'ladrillo', LAD2);
  caja(6.6, 11.6, 4.98, 5.35, -0.2, 0.53, 'ladrillo', LAD);    // long ledge
  caja(6.55, 11.65, 5.35, 5.43, -0.25, 0.53, 'ladrillo', LAD2);
  soffit(6.6, 11.6, -0.2, 0.3, 4.97, LAD2);

  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, t = y + HV;
    // corner glazing, left (wraps round) and right
    for (const [a, b, m] of [[3.87, 5.4, 4.95], [12.9, 14.72, 13.4]]) {
      ventana('frente', a, b, y + 0.42, t, 0.55, { vidrio: VID, marco: MARCO, nx: 1, ny: 1 });
      ventana('frente', a, b, y, y + 0.42, 0.55, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
      caja(m - 0.04, m + 0.04, y + 0.42, t, 0.47, 0.55, 'metal', MARCO);
    }
    ventana('izq', 0.6, 2.05, y + 0.42, t, 3.85, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 0.6, 2.05, y, y + 0.42, 3.85, { vidrio: VID, marco: MARCO, nx: 2 });
    if (i < N - 1) {
      caja(3.7, 5.4, t, y + H, 0.22, 0.55, 'liso', ROJO);
      caja(3.7, 3.85, t, y + H, 0.55, 2.1, 'liso', ROJO);
      caja(12.9, X, t, y + H, 0.22, 0.55, 'liso', ROJO);
      soffit(3.7, 5.4, 0.22, 0.55, t - 0.005, ROJO2);
      soffit(12.9, X, 0.22, 0.55, t - 0.005, ROJO2);
    }
    // two windows at the edges of the red panel
    const wy = y + 0.12;
    ventana('frente', 6.85, 7.95, wy, wy + 1.45, 0.53, { vidrio: VIDOSC, marco: MARCO });
    caja(7.18, 7.23, wy, wy + 1.45, 0.46, 0.53, 'metal', MARCO);
    ventana('frente', 10.25, 11.35, wy, wy + 1.45, 0.53, { vidrio: VID, marco: MARCO });
    caja(10.97, 11.02, wy, wy + 1.45, 0.46, 0.53, 'metal', MARCO);
    if (i === 2 || i === 4) {
      for (const [a, b] of [[6.7, 8.05], [10.15, 11.5]]) {
        caja(a, b, wy - 0.4, wy - 0.08, -0.12, 0.53, 'ladrillo', LAD);
        caja(a - 0.04, b + 0.04, wy - 0.08, wy, -0.16, 0.53, 'ladrillo', LAD2);
        soffit(a, b, -0.12, 0.53, wy - 0.41, LAD2);
      }
    }
  }
  caja(6.9, 7.9, Y0 + 2 * H + 0.12, Y0 + 2 * H + 0.3, -0.05, 0.25, 'liso', 0x4f6a35); // planter

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  const G = 1.1;
  // supermarket window
  ventana('frente', 4.75, 6.2, 2.75, 4.2, G, { vidrio: 0x8b9396, marco: MARCO });
  aviso('frente', 4.75, 6.2, 2.25, 2.72, G - 0.05, 'SUPERMERCADO EL CAMINO', { fondo: 0xe2b53a, tinta: 0x1c2a5a });
  ventana('frente', 4.75, 6.2, 1.0, 2.22, G, { vidrio: VIDOSC, marco: MARCO });
  aviso('frente', 4.75, 6.2, 0.5, 0.97, G - 0.05, 'VIVERES RANCHO LICORES', { fondo: 0xe2b53a, tinta: 0x1c2a5a });
  caja(6.2, 7.15, 0, 4.45, G - 0.06, G, 'liso', ROJO);
  // supermarket door
  ventana('frente', 7.15, 8.65, 2.75, 4.2, G, { vidrio: 0x8b9396, marco: MARCO, nx: 2 });
  pano('frente', 7.15, 8.65, 2.25, 2.75, G - 0.02, 'liso', 0x191919);
  aviso('frente', 7.65, 8.3, 2.4, 2.62, G - 0.04, 'PISO', { fondo: 0x191919, tinta: 0xf0d0d8 });
  ventana('frente', 7.15, 8.65, 0, 2.25, G, { vidrio: 0x20262a, marco: 0x1d1b1a, nx: 2 });
  for (let k = 0; k < 6; k++)
    caja(6.8 + k * 0.13, 6.83 + k * 0.13, 0.05, 2.2, G - 0.13, G - 0.06, 'metal', 0x241c1a);
  caja(5.75, 8.5, 3.55, 4.4, G - 0.2, G, 'metal', 0x8c2a22);
  aviso('frente', 5.78, 8.47, 4.02, 4.37, G - 0.22, 'AUTO SERVICIO EL CAMINO', { fondo: 0xb03a28, tinta: 0xf4efe6 });
  aviso('frente', 5.78, 8.47, 3.8, 4.02, G - 0.22, 'VIVERES RANCHO Y LICORES', { fondo: 0xb03a28, tinta: 0xf0c840 });
  aviso('frente', 5.78, 8.47, 3.58, 3.8, G - 0.22, '601 455 7474  320 848 9155', { fondo: 0xe8dfd0, tinta: 0x2a2020 });
  // MAPFRE front
  ventana('frente', 9.35, 10.05, 2.2, 3.7, G, { vidrio: VIDOSC, marco: MARCO });
  ventana('frente', 9.35, 10.05, 0.45, 2.15, G, { vidrio: VID, marco: MARCO, nx: 4, ny: 8, grosor: 0.035 });
  ventana('frente', 10.8, 12.2, 2.2, 3.7, G, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('frente', 10.8, 12.2, 0, 2.2, G, { vidrio: 0x2c363c, marco: MARCO, nx: 2 });
  for (let k = 0; k < 7; k++)
    caja(10.08 + k * 0.11, 10.1 + k * 0.11, 0.05, 2.15, G - 0.08, G, 'metal', 0x3a2420);
  caja(10.05, 10.8, 2.1, 2.15, G - 0.08, G, 'metal', 0x3a2420);
  caja(12.2, 13.1, 0, 4.45, G - 0.06, G, 'liso', ROJO);
  ventana('frente', 13.1, 14.2, 2.2, 3.7, G, { vidrio: VID, marco: MARCO });
  ventana('frente', 13.1, 14.2, 0.45, 2.15, G, { vidrio: VID, marco: MARCO, nx: 6, ny: 8, grosor: 0.035 });
  caja(9.25, 14.7, 3.7, 4.42, G - 0.2, G, 'liso', SIGN);
  aviso('frente', 12.05, 13.95, 3.82, 4.32, G - 0.215, 'MAPFRE', { fondo: SIGN, tinta: BLANCO });
  caja(14.55, 14.72, 3.7, 4.42, G - 0.2, 8.6, 'liso', SIGN);
  aviso('der', 3.9, 6.7, 3.8, 4.34, 14.735, 'MAPFRE', { fondo: SIGN, tinta: BLANCO });

  // round umbrella logo
  const logo = (P) => {
    const n = 14, R = 0.29, r = 0.245;
    for (let k = 0; k < n; k++) {
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      cuad(P(R * Math.cos(a), R * Math.sin(a)), P(R * Math.cos(b), R * Math.sin(b)),
        P(r * Math.cos(b), r * Math.sin(b)), P(r * Math.cos(a), r * Math.sin(a)), 'liso', BLANCO);
    }
    for (let k = 0; k < 6; k++) {
      const a = Math.PI * k / 6, b = Math.PI * (k + 1) / 6;
      cuad(P(0.18 * Math.cos(a), 0.17 * Math.sin(a)), P(0.18 * Math.cos(b), 0.17 * Math.sin(b)),
        P(0.14 * Math.cos(b), 0.13 * Math.sin(b)), P(0.14 * Math.cos(a), 0.13 * Math.sin(a)), 'liso', BLANCO);
    }
    cuad(P(-0.18, -0.03), P(0.18, -0.03), P(0.18, 0.01), P(-0.18, 0.01), 'liso', BLANCO);
    cuad(P(-0.02, -0.17), P(0.02, -0.17), P(0.02, 0.15), P(-0.02, 0.15), 'liso', BLANCO);
  };
  logo((u, v) => [11.65 + u, 4.06 + v, G - 0.22]);
  logo((u, v) => [14.74, 4.06 + v, 3.5 + u]);

  // ---------- LOW ANNEX (Chalet del Gato) ----------
  caja(0.85, 3.5, 3.72, 4.25, G - 0.12, G, 'liso', 0xd8c935);
  aviso('frente', 1.45, 3.48, 3.76, 4.21, G - 0.135, 'Chalet del Gato', { fondo: 0xd8c935, tinta: 0x1c1a16 });
  caja(1.0, 1.4, 3.82, 4.16, G - 0.17, G - 0.12, 'liso', 0x1a1a1a);
  caja(1.0, 1.1, 4.16, 4.28, G - 0.17, G - 0.12, 'liso', 0x1a1a1a);
  caja(1.3, 1.4, 4.16, 4.28, G - 0.17, G - 0.12, 'liso', 0x1a1a1a);
  ventana('frente', 0.8, 3.5, 2.15, 3.68, G, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  ventana('frente', 0.7, 2.4, 0.4, 2.1, G, { vidrio: 0x4a3f34, marco: MARCO, nx: 2 });
  caja(2.4, 3.45, 0, 2.1, G - 0.05, G, 'metal', 0x1f1c1b);
  ventana('frente', 2.6, 3.3, 1.05, 1.95, G - 0.05, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2, grosor: 0.04 });
  pano('frente', 0.2, 0.55, 2.2, 2.7, G - 0.02, 'metal', 0x2a2726);
  caja(3.75, 3.83, 2.95, 3.5, G - 0.5, G, 'liso', 0x1d1b18);

  // ---------- RIGHT SIDE ----------
  const arco = (x, zc, y, R, mat, col) => {
    const n = 12;
    for (let k = 0; k < n; k += 2) {
      const f = (j) => [x, y + R * Math.sin(Math.PI * j / n), zc + R * Math.cos(Math.PI * j / n)];
      cuad([x, y, zc], f(k), f(k + 1), f(k + 2), mat, col);
    }
  };
  const aro = (x, zc, y, R, r, col) => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      cuad([x, y + R * Math.sin(a), zc + R * Math.cos(a)], [x, y + R * Math.sin(b), zc + R * Math.cos(b)],
        [x, y + r * Math.sin(b), zc + r * Math.cos(b)], [x, y + r * Math.sin(a), zc + r * Math.cos(a)], 'liso', col);
    }
  };
  for (const [a, b] of [[5.2, 8.1], [12.5, 15.4]]) {
    caja(14.3, X, 4.5, 5.45, a, b, 'ladrillo', LAD);
    baranda('der', a, b, 5.45, 14.76, { alto: 0.5, color: 0x3a3230, cada: 0.5 });
    for (let i = 0; i < N; i++) {
      const y = 5.45 + i * H;
      if (i > 0) {
        caja(14.3, 15.05, y - 0.95, y, a - 0.08, b + 0.08, 'liso', ROJO);
        soffit(14.3, 15.05, a - 0.08, b + 0.08, y - 0.96, ROJO2);
        baranda('der', a, b, y, 15.0, { alto: 0.45, color: 0x3a3230, cada: 0.5 });
      }
      if (i < N - 1) {
        ventana('der', a + 0.05, b - 0.05, y, y + 1.73, 14.3, { vidrio: VID, marco: MARCO, nx: 3 });
      } else {
        const c = (a + b) / 2, R = 1.22, s = y + 0.75;
        pano('der', a, b, y, 18.45, 14.31, 'liso', ROJO);
        ventana('der', c - R, c + R, y, s, 14.32, { vidrio: VID, marco: MARCO, nx: 3 });
        arco(14.34, c, s, R, 'vidrio', 0x8d979a);
        aro(14.37, c, s, R + 0.05, R - 0.05, MARCO);
        for (const d of [-0.4, 0.4])
          caja(14.3, 14.37, s, s + 1.12, c + d - 0.025, c + d + 0.025, 'metal', MARCO);
      }
    }
  }
  pano('der', 17.4, 19.7, Y0 - 0.1, 18.2, X + 0.02, 'liso', ROJO);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('der', 2.6, 3.2, y + 0.75, y + 1.35, X, { vidrio: VIDOSC, marco: MARCO });
    ventana('der', 8.35, 9.3, y + 0.35, y + 1.3, X, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
    ventana('der', 11.25, 12.2, y + 0.35, y + 1.3, X, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
    ventana('der', 17.45, 19.65, y + 0.4, y + HV, X + 0.02, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 17.45, 19.65, y, y + 0.4, X + 0.02, { vidrio: VID, marco: MARCO, nx: 3 });
    if (i > 0) {
      caja(X, 14.95, y - 0.95, y, 17.4, 19.7, 'liso', ROJO);
      soffit(X, 14.95, 17.4, 19.7, y - 0.96, ROJO2);
    }
  }
  // side ground floor
  const S = 14.55;
  for (const [a, b, h] of [[4.5, 8.5, 3.7], [11.6, 15.2, 4.4]]) {
    caja(S, S + 0.05, 0.75, h, a, b, 'liso', ROJO);
    ventana('der', a + 0.7, b - 0.7, 2.5, 3.55, S + 0.05, { vidrio: VID, marco: 0xb9b4aa, nx: 6, ny: 2, grosor: 0.04 });
    ventana('der', a + 0.7, b - 0.7, 0.85, 2.15, S + 0.05, { vidrio: VIDOSC, marco: 0xb9b4aa, nx: 8, ny: 5, grosor: 0.04 });
  }
  ventana('der', 1.7, 3.0, 0.45, 3.6, S, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 3 });
  // residential entrance: wooden door with arched light above
  caja(S, S + 0.12, 2.05, 2.35, 16.8, 18.7, 'ladrillo', LAD2);
  caja(S, S + 0.05, 0, 2.05, 16.95, 18.55, 'liso', 0x4a2a1a);
  rejilla(16.95, 18.55, 0.05, 2.0, 4, 4, (a, b, c, d) => {
    pano('der', a, b, c, d, S + 0.065, 'liso', 0x6b4128);
  }, { margenX: 0.06, margenY: 0.06 });
  caja(S, S + 0.1, 0, 2.05, 17.73, 17.77, 'metal', 0x2a1a12);
  pano('der', 16.95, 18.55, 2.35, 2.75, S + 0.02, 'liso', ROJO);
  arco(S + 0.02, 17.75, 2.75, 0.95, 'liso', ROJO);
  ventana('der', 17.1, 18.4, 2.4, 2.75, S + 0.02, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  arco(S + 0.05, 17.75, 2.75, 0.65, 'vidrio', VIDOSC);
  aro(S + 0.07, 17.75, 2.75, 0.68, 0.6, MARCO);
  ventana('der', 19.5, 21.0, 0.95, 2.1, S, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  pano('der', 19.8, 20.6, 2.5, 2.75, S + 0.02, 'metal', 0x4a3a30);

  // ---------- LEFT SIDE ----------
  for (const i of [3, 4]) {                                   // two upper balconies
    const y = Y0 + i * H;
    caja(3.0, 3.85, y - 0.95, y - 0.05, 2.5, 6.2, 'liso', ROJO);
    cuad([3.7, y - 0.95, 2.1], [3.0, y - 0.95, 2.5], [3.0, y - 0.05, 2.5], [3.7, y - 0.05, 2.1], 'liso', ROJO);
    cuad([3.7, y - 0.05, 2.1], [3.0, y - 0.05, 2.5], [3.85, y - 0.05, 2.5], [3.85, y - 0.05, 2.1], 'liso', ROJO);
    soffit(3.0, 3.85, 2.5, 6.2, y - 0.96, ROJO2);
    baranda('izq', 2.5, 6.2, y - 0.05, 3.05, { alto: 0.55, color: 0x3a3230, cada: 0.5 });
    baranda('frente', 3.05, 3.8, y - 0.05, 2.55, { alto: 0.55, color: 0x3a3230, cada: 0.4 });
    baranda('fondo', 3.05, 3.8, y - 0.05, 6.15, { alto: 0.55, color: 0x3a3230, cada: 0.4 });
    ventana('izq', 2.5, 5.9, y - 0.03, y + HV, 3.85, { vidrio: VID, marco: MARCO, nx: 4 });
  }
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    ventana('izq', 10.5, 11.5, y + 0.4, y + 1.4, 3.85, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
    ventana('izq', 16.5, 18.3, y + 0.1, y + 1.55, 3.85, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- BACK ----------
  rejilla(4.4, 14.2, Y0 - 0.45, Y0 - 0.45 + N * H, 4, N, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 22, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0.6 });
  ventana('fondo', 7.5, 9.3, 1.0, 2.4, 25.3, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('fondo', 11, 12.8, 1.0, 2.4, 25.3, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('fondo', 2, 4, 1.2, 2.6, 28.6, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
}
