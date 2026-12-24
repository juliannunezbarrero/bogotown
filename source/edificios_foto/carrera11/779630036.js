export const medidas = { ancho: 29.1, fondo: 13.8, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd2c8a2, MOLD = 0xc6ba92, ZOC = 0x8b6039, NEGRO = 0x1d1c1c, MADERA = 0x3a2a20;
  const TEJA = 0x8f7463, TEJA2 = 0xb39c8a, ALERO = 0x2b2422, VID = 0x20262b;
  const S = 0.4, E = 6.4;

  // ---------- helpers ----------
  const tri = (a, b, c, col) =>
    cuad(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, c, 'liso', col);
  const tejasFrente = (x0, x1, ze, dmax, y0, s, recto) => {
    for (let x = x0 + 0.17; x < x1 - 0.1; x += 0.34) {
      const d = recto ? dmax : Math.min(x - x0, x1 - x, dmax);
      if (d < 0.1) continue;
      cuad([x - 0.07, y0 + 0.04, ze], [x + 0.07, y0 + 0.04, ze],
        [x + 0.07, y0 + 0.04 + d * s, ze + d], [x - 0.07, y0 + 0.04 + d * s, ze + d], 'liso', TEJA2);
    }
  };
  const canes = (x0, x1, z0, z1, y) => {
    for (let x = x0; x <= x1; x += 0.62) caja(x - 0.05, x + 0.05, y - 0.15, y, z0, z1, 'liso', ALERO);
  };
  const bajante = (x, y0, y1, z) => caja(x - 0.06, x + 0.06, y0, y1, z - 0.12, z, 'metal', NEGRO);

  // Arched opening on the front plane p
  const arco = (a0, a1, y0, y1, p, vid, nx) => {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, ys = y1 - r, n = 8;
    ventana('frente', a0, a1, y0, ys, p, { vidrio: vid, marco: MADERA, grosor: 0.06, nx: nx, ny: 3 });
    const P = (i, rr, z) => {
      const t = Math.PI * i / n;
      return [c - Math.cos(t) * rr, ys + Math.sin(t) * rr, z];
    };
    for (let i = 0; i < n; i += 2)
      cuad([c, ys, p - 0.03], P(i, r, p - 0.03), P(i + 1, r, p - 0.03), P(i + 2, r, p - 0.03), 'vidrio', vid);
    for (let i = 0; i < n; i++) {
      cuad(P(i, r - 0.06, p - 0.05), P(i + 1, r - 0.06, p - 0.05), P(i + 1, r, p - 0.05), P(i, r, p - 0.05), 'liso', MADERA);
      cuad(P(i, r, p - 0.04), P(i + 1, r, p - 0.04), P(i + 1, r + 0.14, p - 0.04), P(i, r + 0.14, p - 0.04), 'liso', MOLD);
    }
    caja(c - 0.025, c + 0.025, ys, y1 - 0.03, p - 0.06, p, 'liso', MADERA);
  };
  // Projecting wrought-iron grille
  const reja = (a0, a1, y0, y1, cs, r) => {
    const z = -0.28, t = 0.03;
    const n = Math.max(4, Math.round((a1 - a0) / 0.17));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - t) * i / n;
      caja(x, x + t, y0, y1, z, z + t, 'metal', NEGRO);
    }
    for (const y of [y0 + 0.08, (y0 + y1) / 2, y1 - 0.12]) {
      caja(a0, a1, y, y + t, z - 0.01, z + 0.03, 'metal', NEGRO);
      caja(a0, a0 + t, y, y + t, z, 0, 'metal', NEGRO);
      caja(a1 - t, a1, y, y + t, z, 0, 'metal', NEGRO);
    }
    for (const c of cs) {
      const yb = y1 - 0.12, m = 8;
      for (let i = 0; i < m; i++) {
        const t0 = Math.PI * i / m, t1 = Math.PI * (i + 1) / m;
        cuad([c - Math.cos(t0) * r, yb + Math.sin(t0) * r, z], [c - Math.cos(t1) * r, yb + Math.sin(t1) * r, z],
          [c - Math.cos(t1) * (r - 0.05), yb + Math.sin(t1) * (r - 0.05), z],
          [c - Math.cos(t0) * (r - 0.05), yb + Math.sin(t0) * (r - 0.05), z], 'metal', NEGRO);
      }
      caja(c - 0.015, c + 0.015, yb, yb + r, z, z + t, 'metal', NEGRO);
      caja(c - 0.015, c + 0.015, yb + r - 0.04, yb + r - 0.01, z, 0, 'metal', NEGRO);
    }
  };

  // ---------- MAIN BLOCK (right) ----------
  caja(13.4, 27.6, 0, 6.3, 0, 8.9, 'liso', MURO);
  caja(21.9, 27.6, 0, 6.3, 8.9, 12.55, 'liso', MURO);
  caja(13.37, 27.63, 0, 1.25, -0.03, 0.2, 'liso', ZOC);
  caja(27.5, 27.63, 0, 1.25, 0.2, 12.5, 'liso', ZOC);
  // eaves
  caja(13.0, 28.0, 6.3, E, -0.5, 9.2, 'liso', ALERO);
  caja(21.6, 28.0, 6.3, E, 9.2, 12.85, 'liso', ALERO);
  canes(13.5, 27.7, -0.45, 0, 6.3);
  for (let z = 0.3; z < 12.5; z += 0.62) caja(27.6, 27.96, 6.15, 6.3, z - 0.05, z + 0.05, 'liso', ALERO);
  // L-shaped hipped roof
  {
    const R = E + 4.85 * S, W = E + 3.2 * S;
    const A = [17.85, R, 4.35], B = [23.15, R, 4.35], C = [24.8, W, 6.0], D = [24.8, W, 9.65];
    cuad([13, E, -0.5], [28, E, -0.5], B, A, 'liso', TEJA);
    tri([13, E, -0.5], [13, E, 9.2], A, TEJA);
    cuad([13, E, 9.2], [28, E, 9.2], B, A, 'liso', TEJA);
    cuad([28, E, -0.5], B, C, [28, E, 9.2], 'liso', TEJA);
    cuad([28, E, 9.2], C, D, [28, E, 12.85], 'liso', TEJA);
    cuad([21.6, E, 9.2], [21.6, E, 12.85], D, C, 'liso', TEJA);
    tri([21.6, E, 12.85], [28, E, 12.85], D, TEJA);
    tejasFrente(13, 28, -0.5, 4.85, E, S, false);
    for (let z = -0.3; z < 12.7; z += 0.34) {
      const d = Math.min(z + 0.5, 12.85 - z, Math.max(3.2, 9.2 - z));
      if (d < 0.1) continue;
      cuad([28, E + 0.04, z - 0.07], [28, E + 0.04, z + 0.07],
        [28 - d, E + 0.04 + d * S, z + 0.07], [28 - d, E + 0.04 + d * S, z - 0.07], 'liso', TEJA2);
    }
  }
  // upper windows
  const alta = (a0, a1) => {
    ventana('frente', a0, a1, 4.35, 5.68, 0, { vidrio: VID, marco: MADERA, grosor: 0.07, nx: 4, ny: 4 });
  };
  const marcoAlto = (a0, a1) => {
    caja(a0 - 0.2, a1 + 0.2, 5.68, 5.88, -0.04, 0, 'liso', MOLD);
    caja(a0 - 0.2, a0, 4.35, 5.68, -0.04, 0, 'liso', MOLD);
    caja(a1, a1 + 0.2, 4.35, 5.68, -0.04, 0, 'liso', MOLD);
    caja(a0 - 0.28, a1 + 0.28, 4.23, 4.35, -0.12, 0, 'liso', MOLD);
  };
  alta(14.6, 15.45); marcoAlto(14.6, 15.45);
  alta(18.0, 18.66); alta(18.95, 19.6); marcoAlto(18.0, 19.6);
  caja(18.66, 18.95, 4.35, 5.68, -0.04, 0, 'liso', MOLD);
  alta(21.75, 22.7); marcoAlto(21.75, 22.7);
  alta(25.05, 26.05); marcoAlto(25.05, 26.05);
  // arched ground-floor windows
  arco(14.65, 15.45, 1.5, 3.0, 0, VID, 3);
  reja(14.4, 15.7, 1.4, 2.85, [15.05], 0.5);
  arco(17.65, 18.23, 1.5, 2.85, 0, VID, 2);
  arco(18.47, 19.05, 1.5, 2.85, 0, VID, 2);
  arco(19.32, 19.9, 1.5, 2.85, 0, VID, 2);
  reja(17.45, 20.1, 1.4, 2.7, [17.94, 18.76, 19.61], 0.38);
  arco(21.8, 22.75, 1.5, 3.05, 0, VID, 4);
  reja(21.55, 23.0, 1.4, 2.85, [22.27], 0.58);
  arco(25.15, 26.15, 1.5, 3.05, 0, VID, 4);
  reja(24.9, 26.4, 1.4, 2.85, [25.65], 0.58);
  for (const s of [[14.35, 15.75], [17.4, 20.15], [21.5, 23.05], [24.85, 26.45]])
    caja(s[0], s[1], 1.3, 1.4, -0.3, 0, 'liso', MOLD);
  // downpipes
  bajante(17.05, 1.2, 6.3, 0);
  bajante(20.55, 1.9, 6.3, 0);
  bajante(13.45, 0, 3.3, 0);
  bajante(27.35, 0, 2.6, 0);
  // sign and graffiti
  aviso('frente', 21.6, 22.85, 3.82, 4.12, -0.03, '310 425 2724', { fondo: 0x15151a, tinta: 0xf4f4f4 });
  aviso('frente', 18.45, 19.2, 3.3, 3.75, -0.02, 'CANY', { fondo: MURO, tinta: 0x1a1a1a });
  aviso('frente', 25.3, 26.5, 3.65, 4.05, -0.02, 'SMARL', { fondo: MURO, tinta: 0x2a2a2a });
  aviso('frente', 24.85, 27.25, 0.1, 1.22, -0.05, 'LPU', { fondo: 0x4a4644, tinta: 0xc3c5c8 });
  aviso('frente', 14.5, 16.9, 0.12, 1.22, -0.05, 'JMS', { fondo: 0x4b4a5c, tinta: 0xb9bcc4 });
  aviso('frente', 17.25, 19.15, 0.2, 1.2, -0.05, 'AMSG', { fondo: ZOC, tinta: 0xd8703a });
  aviso('frente', 19.3, 20.3, 0.12, 1.2, -0.05, 'OSK', { fondo: 0x3a3a3c, tinta: 0xd2d2d2 });
  aviso('frente', 21.9, 22.9, 0.25, 1.2, -0.05, 'OE', { fondo: 0x5a4a40, tinta: 0xc8c8c8 });
  pano('frente', 23.15, 24.6, 1.3, 2.05, -0.02, 'liso', 0xb9a878);
  rejilla(23.2, 24.55, 1.35, 2.0, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, -0.03, 'liso', (i + j) % 2 ? 0xc9b45c : 0x9a6a55);
  });

  // ---------- RIGHT SIDE ----------
  const xd = 27.6;
  caja(xd, xd + 0.12, 0.3, 6.3, 0.75, 0.87, 'metal', NEGRO);
  ventana('der', 1.7, 2.75, 3.4, 5.7, xd, { vidrio: VID, marco: 0x5a3d2a, nx: 2, ny: 4 });
  caja(xd, 28.0, 3.25, 3.4, 1.4, 3.05, 'liso', MOLD);
  baranda('der', 1.4, 3.05, 3.4, 27.96, { alto: 0.95, color: NEGRO, cada: 0.13 });
  caja(xd, 27.98, 4.3, 4.34, 1.4, 1.44, 'metal', NEGRO);
  caja(xd, 27.98, 4.3, 4.34, 3.01, 3.05, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    const z = 5.4 + i * 0.95;
    ventana('der', z, z + 0.55, 4.1, 5.68, xd, { vidrio: VID, marco: 0xb5a57d, nx: 1, ny: 4 });
  }
  caja(xd, xd + 0.1, 3.98, 4.1, 5.2, 8.05, 'liso', MOLD);
  caja(xd, xd + 0.12, 0.3, 6.3, 9.0, 9.12, 'metal', NEGRO);
  for (const z of [1.6, 5.7]) {
    ventana('der', z, z + 1.4, 1.4, 2.85, xd, { vidrio: VID, marco: MADERA, nx: 4, ny: 3 });
    baranda('der', z - 0.1, z + 1.5, 1.35, xd + 0.1, { alto: 1.6, color: NEGRO, cada: 0.16 });
    caja(xd, xd + 0.15, 1.25, 1.35, z - 0.15, z + 1.55, 'liso', MOLD);
  }
  ventana('der', 9.6, 10.5, 0.1, 2.3, xd, { vidrio: VID, marco: MADERA, nx: 2, ny: 3 });
  // timber oriel
  const OR = 0x74402a, OR2 = 0x55301f;
  caja(xd, 28.5, 2.6, 2.85, 11.1, 12.5, 'liso', MURO);
  caja(xd, 28.8, 2.85, 3.1, 11.0, 12.55, 'liso', MURO);
  caja(xd, 28.95, 3.1, 5.9, 10.98, 12.6, 'liso', OR);
  caja(xd, 29.05, 5.9, 6.05, 10.92, 12.75, 'liso', TEJA);
  caja(xd, 29.0, 4.0, 4.1, 10.94, 12.64, 'liso', OR2);
  caja(xd, 29.0, 3.1, 3.2, 10.94, 12.64, 'liso', OR2);
  ventana('der', 11.1, 12.5, 4.15, 5.7, 28.95, { vidrio: 0x46545a, marco: OR2, nx: 3, ny: 3 });
  ventana('frente', 28.0, 28.85, 4.15, 5.7, 10.98, { vidrio: 0x46545a, marco: OR2, saliente: 0.04, nx: 2, ny: 3 });
  for (let i = 0; i < 3; i++)
    pano('der', 11.12 + i * 0.48, 11.5 + i * 0.48, 3.3, 3.9, 28.97, 'liso', OR2);

  // ---------- LINK (upper floor set back) ----------
  caja(7.6, 13.4, 0, 3.35, 0, 9.3, 'liso', MURO);
  caja(7.6, 13.4, 3.35, 5.5, 1.2, 9.3, 'liso', MURO);
  caja(7.6, 13.37, 0, 1.25, -0.03, 0.2, 'liso', ZOC);
  caja(7.6, 13.4, 3.25, 3.35, -0.25, 0.1, 'liso', ALERO);
  inclinado(7.6, 13.4, 3.36, -0.25, 3.8, 1.2, 'liso', TEJA);
  tejasFrente(7.6, 13.4, -0.25, 1.45, 3.36, 0.44 / 1.45, true);
  for (const x of [7.95, 10.05, 12.2])
    ventana('frente', x, x + 0.85, 3.95, 5.15, 1.2, { vidrio: VID, marco: MADERA, nx: 2, ny: 3 });
  caja(7.6, 13.4, 5.5, 5.6, 0.7, 9.55, 'liso', ALERO);
  canes(7.95, 13.2, 0.75, 1.2, 5.5);
  inclinado(5.8, 15.4, 5.6, 0.7, 7.3, 5.12, 'liso', TEJA);
  inclinado(5.8, 15.4, 5.6, 9.55, 7.3, 5.12, 'liso', TEJA);
  tejasFrente(8.1, 13.0, 0.7, 4.42, 5.6, 1.7 / 4.42, true);
  aviso('frente', 7.75, 9.1, 1.05, 2.6, -0.06, 'RECARGAS TONER LASER TINTAS', { fondo: 0x1b1b1f, tinta: 0xf0f0f0 });
  caja(7.75, 9.1, 1.05, 2.6, -0.05, 0, 'liso', 0x1b1b1f);
  aviso('frente', 9.4, 12.2, 0.95, 2.0, -0.05, 'ATOMS', { fondo: 0xb9a99a, tinta: 0xc4604f });
  aviso('frente', 10.9, 11.6, 0.25, 0.85, -0.05, 'M', { fondo: ZOC, tinta: 0xd8d4cc });

  // ---------- LEFT WING ----------
  caja(0.15, 4.5, 0, 3.4, 0, 13.1, 'liso', MURO);
  caja(4.5, 7.6, 0, 3.4, 0.8, 13.1, 'liso', MURO);
  caja(0.5, 7.6, 3.4, 6.3, 1.2, 13.1, 'liso', MURO);
  caja(0.13, 4.5, 0, 1.25, -0.03, 0.2, 'liso', ZOC);
  // terrace parapet
  caja(0.15, 4.5, 3.4, 4.0, 0, 0.15, 'liso', MURO);
  caja(0.15, 0.3, 3.4, 4.0, 0.15, 1.2, 'liso', MURO);
  caja(0.15, 4.5, 4.0, 4.08, -0.06, 0.2, 'liso', MOLD);
  caja(0.15, 4.5, 3.3, 3.4, -0.06, 0, 'liso', MOLD);
  ventana('frente', 1.1, 2.0, 3.5, 5.6, 1.2, { vidrio: VID, marco: MADERA, nx: 2, ny: 4 });
  ventana('frente', 3.2, 4.1, 3.5, 5.6, 1.2, { vidrio: VID, marco: MADERA, nx: 2, ny: 4 });
  // hipped roof
  caja(0.1, 8.1, 6.3, E, 0.7, 13.4, 'liso', ALERO);
  {
    const R = E + 4 * S, A = [4.1, R, 4.7], B = [4.1, R, 9.4];
    tri([0.1, E, 0.7], [8.1, E, 0.7], A, TEJA);
    tri([0.1, E, 13.4], [8.1, E, 13.4], B, TEJA);
    cuad([0.1, E, 0.7], [0.1, E, 13.4], B, A, 'liso', TEJA);
    cuad([8.1, E, 0.7], [8.1, E, 13.4], B, A, 'liso', TEJA);
    tejasFrente(0.1, 8.1, 0.7, 4, E, S, false);
  }
  canes(0.8, 4.2, 0.75, 1.2, 6.3);

  // ---------- SHOP TOWER ----------
  caja(4.5, 4.65, 0, 2.05, 0, 0.8, 'liso', MURO);
  caja(7.2, 7.6, 0, 2.05, 0, 0.8, 'liso', MURO);
  caja(4.5, 7.6, 2.05, 6.3, 0, 1.3, 'liso', MURO);
  caja(4.2, 8.1, 6.3, E, -0.4, 0.75, 'liso', ALERO);
  canes(4.6, 7.8, -0.35, 0, 6.3);
  {
    const R = E + 1.95 * S, A = [6.15, R, 1.55], B = [6.15, R, 2.65];
    tri([4.2, E, -0.4], [8.1, E, -0.4], A, TEJA);
    cuad([4.2, E, -0.4], [4.2, E, 0.7], B, A, 'liso', TEJA);
    cuad([8.1, E, -0.4], [8.1, E, 0.7], B, A, 'liso', TEJA);
    tejasFrente(4.2, 8.1, -0.4, 1.95, E, S, false);
  }
  arco(5.2, 6.2, 4.5, 5.85, 0, 0x2b2526, 4);
  caja(5.0, 6.4, 4.36, 4.48, -0.12, 0, 'liso', MOLD);
  // signs
  caja(4.55, 7.1, 2.65, 3.85, -0.12, 0, 'metal', 0x17181b);
  aviso('frente', 4.6, 7.05, 3.25, 3.78, -0.14, 'GRUPO TONNER', { fondo: 0x17181b, tinta: 0xe8e8ea });
  aviso('frente', 4.6, 7.05, 2.7, 3.2, -0.14, 'RECARGA DE TONER Y TINTAS', { fondo: 0x20242c, tinta: 0xaebccb });
  caja(4.55, 7.2, 2.05, 2.42, -0.1, 0, 'metal', 0x141414);
  aviso('frente', 4.6, 7.15, 2.08, 2.39, -0.12, 'FOTOCOPIAS', { fondo: 0x141414, tinta: 0xffffff });
  caja(3.5, 4.4, 2.3, 2.72, -0.12, 0, 'metal', 0x101010);
  aviso('frente', 3.52, 4.38, 2.33, 2.69, -0.14, 'LIBERTY', { fondo: 0x0c0c14, tinta: 0x4fe07a });
  // recessed shopfront
  caja(4.65, 7.2, 0, 0.1, -0.02, 0.8, 'liso', 0xb9b7b0);
  ventana('frente', 4.7, 6.1, 0.1, 2.0, 0.8, { vidrio: 0x3a3a38, marco: 0x8a8d90, nx: 2, ny: 2 });
  ventana('frente', 6.15, 7.15, 0.1, 2.0, 0.8, { vidrio: 0x4a4e52, marco: 0x8a8d90, nx: 2, ny: 5 });
  caja(4.7, 6.25, 0.1, 1.25, 0.3, 0.74, 'vidrio', 0x8fa0a4);
  for (const y of [0.1, 0.65, 1.22]) caja(4.68, 6.27, y, y + 0.05, 0.27, 0.74, 'metal', 0xc4c7c9);
  for (const x of [4.68, 5.45, 6.22]) caja(x, x + 0.05, 0.1, 1.27, 0.27, 0.32, 'metal', 0xc4c7c9);
  // posters and murals on the left wall
  rejilla(1.6, 3.4, 1.3, 2.45, 3, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + 0.04, y1 - 0.04, -0.03, 'liso', (i + j) % 2 ? 0xb39b6a : 0xc4b48c);
    pano('frente', a0 + 0.12, a1 - 0.12, y0 + 0.2, y1 - 0.2, -0.04, 'liso', 0x3a332c);
  });
  aviso('frente', 0.3, 1.45, 1.35, 2.3, -0.03, 'RK', { fondo: 0xcf9f98, tinta: 0x3f7f9f });
  aviso('frente', 0.9, 4.1, 0.15, 1.1, -0.05, 'SKEOS', { fondo: 0x6f5a48, tinta: 0x3a7fa8 });

  // ---------- BACK ----------
  caja(11.7, 16.5, 0, 4.9, 8.8, 12.25, 'liso', MURO);
  inclinado(11.65, 16.55, 4.92, 12.4, 5.85, 8.9, 'liso', TEJA);
  for (const x of [11.7, 16.5])
    tri([x, 4.88, 12.25], [x, 4.88, 8.9], [x, 5.84, 8.9], MURO);
  const atras = (a0, a1, y0, y1, p) =>
    ventana('fondo', a0, a1, y0, y1, p, { vidrio: VID, marco: MADERA, nx: 2, ny: 3 });
  for (const y of [1.1, 4.2]) {
    atras(1.4, 2.5, y, y + 1.3, 13.1);
    atras(3.6, 4.7, y, y + 1.3, 13.1);
    atras(5.8, 6.9, y, y + 1.3, 13.1);
    atras(17.4, 18.5, y, y + 1.3, 8.9);
    atras(19.7, 20.8, y, y + 1.3, 8.9);
    atras(22.7, 23.8, y, y + 1.3, 12.55);
    atras(25.4, 26.5, y, y + 1.3, 12.55);
  }
  for (const y of [1.1, 3.3]) {
    atras(12.4, 13.4, y, y + 1.2, 12.25);
    atras(14.7, 15.7, y, y + 1.2, 12.25);
  }
  atras(9.7, 10.7, 3.8, 5.0, 9.3);
  atras(9.7, 10.7, 0.1, 2.2, 9.3);
}
