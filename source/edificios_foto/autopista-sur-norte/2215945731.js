export const medidas = { ancho: 51.1, fondo: 87.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5b43, BR2 = 0x8a4d39, OSC = 0x3a302b, MARCO = 0x4a4038, GRIS = 0x77716c,
        NEGRO = 0x26221f, BLANCO = 0xe4e4e0, TECHO = 0x77706a;
  const CLARO = 0xaab4b8, MEDIO = 0x7d8a90, OSCURO = 0x3b464d;
  const tono = [CLARO, MEDIO, CLARO, OSCURO, MEDIO];

  // ---------- helpers for oblique geometry ----------
  // local frame of the street facade (u along it, w inward)
  const P = (u, w) => [14.7 + 0.9915 * u + 0.1302 * w, 3.4 - 0.1302 * u + 0.9915 * w];
  // local frame of the left end (s from back-left to the street corner, i inward)
  const S = (s, i) => [9 + 0.548 * s + 0.836 * i, 12.1 - 0.836 * s + 0.548 * i];

  // four-sided prism, points: front-left, front-right, back-right, back-left
  function vol(q, y0, y1, par, col, colTecho) {
    for (let k = 0; k < 4; k++) {
      const a = q[k], b = q[(k + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', col);
    }
    const t = y1 - par;
    cuad([q[0][0], t, q[0][1]], [q[1][0], t, q[1][1]], [q[2][0], t, q[2][1]], [q[3][0], t, q[3][1]], 'concreto', colTecho);
  }
  // wall face, A to B left to right as seen from outside
  function cara(A, B) {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ex = dx / L, ez = dz / L;
    return { L: L, p: (u, y, o) => [A[0] + ex * u + ez * o, y, A[1] + ez * u - ex * o] };
  }
  function plano(F, u0, u1, y0, y1, o, mat, col) {
    cuad(F.p(u0, y0, o), F.p(u1, y0, o), F.p(u1, y1, o), F.p(u0, y1, o), mat, col);
  }
  function bloque(F, u0, u1, y0, y1, o0, o1, mat, col, corto) {
    plano(F, u0, u1, y0, y1, o1, mat, col);
    cuad(F.p(u0, y1, o1), F.p(u1, y1, o1), F.p(u1, y1, o0), F.p(u0, y1, o0), mat, col);
    cuad(F.p(u0, y0, o0), F.p(u1, y0, o0), F.p(u1, y0, o1), F.p(u0, y0, o1), mat, col);
    if (corto) return;
    cuad(F.p(u0, y0, o0), F.p(u0, y0, o1), F.p(u0, y1, o1), F.p(u0, y1, o0), mat, col);
    cuad(F.p(u1, y0, o1), F.p(u1, y0, o0), F.p(u1, y1, o0), F.p(u1, y1, o1), mat, col);
  }
  function vidrios(F, u0, u1, y0, y1, pesos, o, g, col) {
    let tot = 0;
    for (const w of pesos) tot += w;
    const util = u1 - u0 - g * (pesos.length + 1);
    let u = u0 + g;
    for (const w of pesos) {
      const a = util * w / tot;
      plano(F, u, u + a, y0 + g, y1 - g, o, 'vidrio', col);
      u += a + g;
    }
  }
  // detailed window
  function vent(F, u0, u1, y0, y1, pesos, col, marco, sinAlfeizar) {
    const m = marco === undefined ? MARCO : marco;
    plano(F, u0, u1, y0, y1, 0.06, 'metal', m);
    cuad(F.p(u0, y0, 0), F.p(u0, y0, 0.06), F.p(u0, y1, 0.06), F.p(u0, y1, 0), 'metal', m);
    cuad(F.p(u1, y0, 0.06), F.p(u1, y0, 0), F.p(u1, y1, 0), F.p(u1, y1, 0.06), 'metal', m);
    vidrios(F, u0, u1, y0, y1, pesos, 0.09, 0.06, col);
    if (!sinAlfeizar) bloque(F, u0 - 0.06, u1 + 0.06, y0 - 0.12, y0, 0, 0.15, 'liso', OSC, true);
  }
  // economical window for the rear faces
  function ventSimple(F, u0, u1, y0, y1, col) {
    plano(F, u0, u1, y0 - 0.08, y1, 0.04, 'metal', MARCO);
    vidrios(F, u0, u1, y0, y1, [1, 2], 0.07, 0.07, col);
  }
  // sign box attached to an oblique wall
  function letrero(F, u0, u1, y0, y1, texto, fondo, tinta) {
    const a = F.p(u0, 0, 0), b = F.p(u1, 0, 0);
    const z = Math.min(a[2], b[2]) - 0.12;
    caja(a[0], b[0], y0, y1, z, Math.max(a[2], b[2]) + 0.08, 'liso', fondo);
    if (texto) aviso('frente', a[0], b[0], y0, y1, z - 0.02, texto, { fondo: fondo, tinta: tinta });
  }
  // white security grille
  function reja(F, u0, u1, y0, y1, n, col) {
    for (let i = 0; i <= n; i++) {
      const u = u0 + (u1 - u0 - 0.04) * i / n;
      plano(F, u, u + 0.04, y0, y1, 0.13, 'metal', col);
    }
    for (let j = 0; j < 4; j++) {
      const y = y0 + (y1 - y0 - 0.04) * j / 3;
      plano(F, u0, u1, y, y + 0.04, 0.135, 'metal', col);
    }
  }
  function rombos(F, u0, u1, y0, y1, n, col) {
    const a = (u1 - u0) / n, m = 3, h = (y1 - y0) / m, g = 0.05;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const u = u0 + i * a, y = y0 + j * h;
      cuad(F.p(u, y, 0.13), F.p(u + g, y, 0.13), F.p(u + a, y + h, 0.13), F.p(u + a - g, y + h, 0.13), 'metal', col);
      cuad(F.p(u + a - g, y, 0.135), F.p(u + a, y, 0.135), F.p(u + g, y + h, 0.135), F.p(u, y + h, 0.135), 'metal', col);
    }
  }

  // ---------- massing ----------
  vol([P(0, .3), P(4.6, .3), P(4.6, 7), S(8.3, 0)], 0, 12.9, .35, BR, TECHO);        // corner bay (drugstore)
  vol([P(4.6, .7), P(9.7, .7), P(9.7, 11), P(4.6, 11)], 0, 12.65, .35, BR, TECHO);
  vol([P(9.7, 1.5), P(16.3, 1.5), P(16.3, 11), P(9.7, 11)], 0, 12.45, .35, BR, TECHO); // recessed centre
  vol([P(16.3, .7), P(21.4, .7), P(21.4, 11), P(16.3, 11)], 0, 12.65, .35, BR, TECHO);
  vol([P(21.4, .3), P(26.1, .3), P(26.1, 11), P(21.4, 11)], 0, 12.9, .35, BR, TECHO);
  vol([P(4.6, 11), P(26.1, 11), [41.5, 15.5], [21.3, 14.8]], 0, 12.5, .3, BR, TECHO);
  vol([P(26.1, 9.4), P(30.4, 9.4), [50.8, 15.9], [41.5, 15.5]], 0, 12.55, .35, BR, TECHO); // right wing
  vol([S(0, .7), S(8.3, .7), P(4.6, 7), [21.3, 14.8]], 0, 12.6, .35, BR, TECHO);
  vol([S(0, .7), [21.3, 14.8], [30, 30.5], [11.5, 30.5]], 0, 12.6, .37, BR, TECHO);
  vol([[11.5, 30.5], [30, 30.5], [33, 38.1], [12.5, 37.8]], 0, 12.4, .35, BR, TECHO);
  vol([[19.5, 38], [33, 38.1], [38, 50.8], [23, 50.8]], 0, 12.6, .35, BR, TECHO);
  vol([[23, 50.8], [38, 50.8], [40.7, 73], [28.8, 73.1]], 0, 12.4, .35, BR, TECHO);
  vol([[0.2, 71.95], [28.8, 73.1], [29.5, 85], [9.9, 87.1]], 0, 12.6, .35, BR, TECHO);
  vol([[28.8, 73], [40.7, 73], [41.1, 76], [29, 76.1]], 0, 12.5, .33, BR, TECHO);
  vol([[29, 76], [41.1, 76], [35.6, 84.4], [29.5, 85]], 0, 12.5, .35, BR, TECHO);

  // chimneys
  vol([S(3.2, .75), S(4.3, .75), S(4.3, 1.6), S(3.2, 1.6)], 12, 14.7, 0, BR2, GRIS);
  vol([S(8.5, .25), S(9.6, .25), S(9.6, 1.1), S(8.5, 1.1)], 12.3, 14.9, 0, BR2, GRIS);
  vol([P(24.7, 1.3), P(25.6, 1.3), P(25.6, 2.3), P(24.7, 2.3)], 12.3, 14.4, 0, BR2, GRIS);
  caja(14, 15, 12, 14.5, 26, 27, 'ladrillo', BR2);
  caja(30, 31, 12, 14.5, 55, 56, 'ladrillo', BR2);
  caja(12, 13, 12, 14.5, 78, 79, 'ladrillo', BR2);
  // stair heads on the roof
  caja(19, 22, 12, 13.9, 24, 27.5, 'ladrillo', BR);
  caja(30, 33, 12, 13.9, 62, 65.5, 'ladrillo', BR);
  caja(17, 20.5, 12, 13.9, 77, 80, 'ladrillo', BR);

  // ---------- street facade ----------
  const Fa = cara(P(0, .3), P(4.6, .3));
  const Fb = cara(P(4.6, .7), P(9.7, .7));
  const Fc = cara(P(9.7, 1.5), P(16.3, 1.5));
  const Fd = cara(P(16.3, .7), P(21.4, .7));
  const Fe = cara(P(21.4, .3), P(26.1, .3));
  const Fe2 = cara(P(26.1, .3), P(26.1, 9.4));
  const Fa2 = cara(S(8.3, 0), P(0, .3));
  const grande = [1, .35, 2.3, .35, 1.1];
  for (let n = 0; n < 3; n++) {
    const b = 4.85 + 2.6 * n, t = b + 1.55;
    // wide corner windows
    vent(Fa, .04, 4.35, b, t, grande, n === 1 ? MEDIO : CLARO);
    vent(Fa2, Fa2.L - 1.0, Fa2.L - .04, b, t, [1], CLARO);
    vent(Fe, .2, 4.66, b, t, grande, n === 1 ? OSCURO : MEDIO);
    vent(Fe2, .04, 1.1, b, t, [1], MEDIO);
    // high strip windows
    vent(Fb, .6, 3.8, t - .85, t, [1, 1, 1, 1, 1], n === 2 ? MEDIO : OSCURO);
    vent(Fd, 1.1, 4.4, t - .85, t, [1, 1, 1, 1, 1, 1], n === 1 ? MEDIO : OSCURO);
    // small vents
    plano(Fb, 3.6, 3.86, b - .5, b - .24, .03, 'liso', NEGRO);
    plano(Fd, 1.15, 1.41, b - .5, b - .24, .03, 'liso', NEGRO);
    // paired windows in the recess
    vent(Fc, .9, 2.95, b + .15, t, [.35, 1.8], n === 0 ? OSCURO : CLARO);
    vent(Fc, 3.7, 5.7, b + .15, t, [1.8, .35], n === 0 ? MEDIO : CLARO);
    // side return at the right
    vent(Fe2, 3.4, 4.2, b + .2, t, [1], MEDIO);
    vent(Fe2, 6.6, 7.8, b + .2, t, [1, 1], CLARO);
  }
  // grey band below the parapet
  for (const F of [Fa, Fb, Fc, Fd, Fe]) bloque(F, 0, F.L, 11.62, 11.86, 0, .13, 'concreto', GRIS);
  bloque(Fe2, 0, Fe2.L, 11.62, 11.86, 0, .1, 'concreto', GRIS);
  // black flues in the corners of the recess
  for (const u of [.04, 6.2]) {
    bloque(Fc, u, u + .36, 1.6, 14.1, 0, .45, 'metal', NEGRO);
    bloque(Fc, u - .03, u + .39, 14.1, 14.35, .02, .48, 'metal', NEGRO);
  }

  // raised brick terrace and steps
  const T = cara(P(0, 0), P(26.1, 0));
  bloque(T, 0, 4.4, 0, 1.6, -.6, -.1, 'ladrillo', BR2);
  for (let i = 1; i <= 5; i++) bloque(T, .2, 4.4, 0, 1.6 - .27 * i, -.3, -.1 + .14 * i, 'ladrillo', BR2);
  bloque(T, 4.4, 26.1, 0, 1.55, -1.6, .5, 'ladrillo', BR2);
  bloque(T, 4.4, 26.1, 1.55, 1.63, -1.6, .54, 'concreto', 0xa98270);

  // ground floor: drugstore
  vent(Fa, .25, 1.6, 1.62, 3.8, [1, 1], MEDIO, BLANCO, true);
  vent(Fa, 1.85, 4.4, 1.85, 3.8, [1, 1, 1], MEDIO, BLANCO, true);
  reja(Fa, 1.9, 4.35, 1.9, 3.75, 10, BLANCO);
  letrero(Fa, .05, 1.45, 3.92, 4.6, 'FARMAUNIÓN', 0x2b3f9b, 0xffffff);
  letrero(Fa, 1.45, 4.55, 3.92, 4.6, 'DROGUERÍA CRUZ AZUL', 0xe2603a, 0xffffff);
  // grille and white double door
  vent(Fb, .8, 1.95, 1.64, 3.7, [1, 1], OSCURO, BLANCO, true);
  reja(Fb, .85, 1.9, 1.7, 3.65, 6, BLANCO);
  bloque(Fb, 2.25, 4.25, 1.63, 3.7, 0, .08, 'metal', BLANCO);
  for (let k = 0; k < 2; k++) {
    plano(Fb, 2.38 + k * .97, 3.14 + k * .97, 2.6, 3.55, .1, 'vidrio', OSCURO);
    reja(Fb, 2.38 + k * .97, 3.14 + k * .97, 2.6, 3.55, 5, BLANCO);
  }
  plano(Fb, 3.23, 3.27, 1.65, 3.68, .1, 'metal', GRIS);
  // recessed shops
  vent(Fc, .7, 1.7, 1.63, 3.75, [1], OSCURO, BLANCO, true);
  vent(Fc, 1.8, 3.0, 1.9, 3.75, [1, 1], MEDIO, BLANCO, true);
  vent(Fc, 3.5, 4.7, 1.9, 3.75, [1, 1], OSCURO, BLANCO, true);
  vent(Fc, 4.8, 5.8, 1.63, 3.75, [1], MEDIO, BLANCO, true);
  letrero(Fc, .6, 3.0, 3.9, 4.55, '', 0xe0b040, 0x7a1f2a);
  letrero(Fc, 3.3, 5.9, 3.9, 4.65, 'LAVASECO', 0x25242c, 0xffffff);
  // Variedades
  vent(Fd, .7, 2.4, 1.64, 3.6, [1, 1], OSCURO, BLANCO, true);
  vent(Fd, 2.75, 4.35, 1.64, 3.6, [1, 1], OSCURO, BLANCO, true);
  rombos(Fd, .75, 2.35, 1.7, 3.55, 4, BLANCO);
  rombos(Fd, 2.8, 4.3, 1.7, 3.55, 4, BLANCO);
  letrero(Fd, .4, 1.4, 3.72, 4.72, '', 0xdfe5e0, 0x2f8f7c);
  letrero(Fd, 1.4, 4.6, 3.72, 4.72, 'VARIEDADES', 0x4fa893, 0x1c2422);
  // pink shop
  plano(Fe, .3, 1.0, 1.65, 2.2, .04, 'liso', 0xd77a9c);
  vent(Fe, 1.05, 2.0, 1.63, 3.75, [1], 0x20262a, NEGRO, true);
  vent(Fe, 2.15, 4.4, 1.64, 3.75, [1, 1, 1], MEDIO, 0x8b8378, true);
  reja(Fe, 2.2, 4.35, 1.7, 3.7, 9, 0xb9b2a4);
  letrero(Fe, .25, 4.6, 3.88, 4.5, 'PIÑACOLOMA', 0xb8475f, 0xf0cf5a);

  // ---------- right wing ----------
  const Fw = cara(P(26.1, 9.4), P(30.4, 9.4));
  const Fr = cara(P(30.4, 9.4), [50.8, 15.9]);
  for (let n = 0; n < 4; n++) {
    const b = 2.35 + 2.6 * n, t = b + 1.4;
    vent(Fw, .35, .85, b, t, [1], OSCURO);
    vent(Fw, 2.2, 4.0, b, t, [1.8, .35], CLARO);
    vent(Fr, .5, 2.6, b, t, [1, 1.8], CLARO);
    vent(Fr, 4.8, 6.6, b, t, [1.8, .5], MEDIO);
    if (n > 0) bloque(Fr, .02, 3.2, b - 1.05, b - .13, 0, .2, 'ladrillo', BR);
  }
  bloque(Fw, 0, Fw.L, 11.62, 11.86, 0, .1, 'concreto', GRIS);
  bloque(Fr, 0, Fr.L, 11.62, 11.86, 0, .1, 'concreto', GRIS);

  // ---------- left end ----------
  const Fs = cara(S(0, .7), S(8.3, .7));
  const Fl = cara([11.5, 30.5], S(0, .7));
  const Fl2 = cara([12.5, 37.8], [11.5, 30.5]);
  // projecting bay hanging above the garden
  bloque(Fs, 6.2, 8.3, 1.35, 12.45, 0, .5, 'ladrillo', BR);
  const Bf = { L: 2.1, p: (u, y, o) => Fs.p(6.2 + u, y, .5 + o) };
  const Bl = cara([Fs.p(6.2, 0, 0)[0], Fs.p(6.2, 0, 0)[2]], [Fs.p(6.2, 0, .5)[0], Fs.p(6.2, 0, .5)[2]]);
  for (let n = 0; n < 4; n++) {
    const b = 2.3 + 2.6 * n, t = b + 1.5;
    vent(Fs, .04, 1.95, b, t, [1], n === 1 ? OSCURO : CLARO);
    vent(Fs, 4.2, 5.6, b, t, [1.8, .5], n === 1 ? OSCURO : MEDIO);
    vent(Bf, .04, 1.75, b, t, [1.5, .35], n === 1 ? OSCURO : MEDIO);
    plano(Bl, .06, .47, b, t, .05, 'vidrio', MEDIO);
    // long side along the inner street
    const L = Fl.L;
    vent(Fl, L - 4.3, L - .04, b, t, grande, tono[n]);
    vent(Fl, L - 6.9, L - 5.2, b + .4, t, [1, 1], OSCURO);
    vent(Fl, L - 10.9, L - 9.2, b + .2, t, [1, 1], MEDIO);
    vent(Fl, 1.2, 5.2, b, t, grande, tono[n + 1]);
    vent(Fl2, 1.2, 5.6, b, t, grande, tono[(n + 2) % 5]);
  }
  aviso;
  bloque(Fl, Fl.L - 8.2, Fl.L - 7.85, 0, 14, 0, .35, 'metal', NEGRO);

  // ---------- rear and courtyard faces ----------
  const traseras = [
    [[50.8, 15.9], [41.5, 15.5]], [[41.5, 15.5], [21.3, 14.8]],
    [[21.3, 14.8], [30, 30.5]], [[30, 30.5], [33, 38.1]], [[33, 38.1], [38, 50.8]],
    [[38, 50.8], [40.7, 73]], [[41.1, 76], [35.6, 84.4]], [[35.6, 84.4], [29.5, 85]],
    [[29.5, 85], [9.9, 87.1]], [[9.9, 87.1], [0.2, 71.95]], [[0.2, 71.95], [28.8, 73.1]],
    [[28.8, 73.1], [23, 50.8]], [[23, 50.8], [19.5, 38]], [[19.5, 38], [12.5, 37.8]]
  ];
  traseras.forEach((e, k) => {
    const F = cara(e[0], e[1]);
    const n = Math.max(1, Math.floor(F.L / 3.9)), paso = F.L / n;
    for (let i = 0; i < n; i++) {
      const ancho = i % 3 === 1 ? 1.5 : 2.1, c = paso * (i + .5);
      for (let j = 0; j < 4; j++) {
        const b = 2.3 + 2.6 * j;
        ventSimple(F, c - ancho / 2, c + ancho / 2, i % 3 === 1 ? b + .4 : b, b + 1.5, tono[(i + j * 2 + k) % 5]);
      }
    }
  });
}
