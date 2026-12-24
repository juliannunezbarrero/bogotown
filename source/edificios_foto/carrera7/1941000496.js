export const medidas = { ancho: 12.2, fondo: 22.4, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb5392f, ROJO2 = 0x96302a, LAD = 0xa9704f, ACERO = 0x34393d, ACERO2 = 0x596064;
  const VID = 0x8b9a9f, VID2 = 0x66757b, GRIS = 0x8d9092, NEGRO = 0x1d1f21, CLARO = 0xb9b8b2;
  const X0 = 0.1, X1 = 12.1;
  const Y1 = 3.2, Y2 = 7.0, YT = 16.6, TOP = 18, H = 3.2;

  // ---------- Base volumes ----------
  caja(X0, X1, 0, Y1, 1.2, 9.2, 'liso', 0x3a3c3e);
  caja(X0, X1, Y1, Y2, 0.1, 9.2, 'concreto', GRIS);
  caja(X0, 8.7, 0, YT, 9.2, 12.7, 'concreto', GRIS);
  caja(X0, X1, 0, 13.4, 12.7, 22.0, 'concreto', CLARO);
  // glass tower, with a chamfered right corner
  caja(X0, 10.6, Y2, YT, 0.4, 9.2, 'liso', 0x4a5256);
  caja(10.6, 11.95, Y2, YT, 2.2, 9.2, 'concreto', GRIS);
  cuad([10.6, YT, 0.4], [11.95, YT, 2.2], [11.95, YT, 2.3], [10.6, YT, 2.3], 'concreto', 0x85878a);

  // ---------- Brick piers ----------
  caja(10.3, X1, 0, Y2, -0.1, 1.2, 'ladrillo', LAD);
  caja(X0, 0.9, 0, Y2, -0.1, 1.2, 'ladrillo', LAD);
  caja(10.3, X1, Y2, Y2 + 0.12, -0.15, 0.4, 'liso', 0x55585a);

  // ---------- Projecting red box ----------
  const rx0 = 0.9, rx1 = 10.3, wx0 = 2.0, wx1 = 9.3, wy0 = 4.5, wy1 = 6.2;
  caja(rx0, rx1, Y1, wy0, -0.75, 0.1, 'liso', ROJO);
  caja(rx0, rx1, wy1, Y2, -0.75, 0.1, 'liso', ROJO);
  caja(rx0, wx0, wy0, wy1, -0.75, 0.1, 'liso', ROJO);
  caja(wx1, rx1, wy0, wy1, -0.75, 0.1, 'liso', ROJO);
  caja(rx0, rx1, Y2, Y2 + 0.08, -0.8, 0.4, 'liso', ROJO2);
  caja(wx0, wx1, wy0, wy1, -0.5, 0.1, 'liso', 0x2b2f31);
  rejilla(wx0, wx1, wy0, wy1, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.5, {vidrio: 0xa3b3b5, marco: 0x24282a, grosor: 0.08, saliente: 0.07});
  }, {margenX: 0.01, margenY: 0.01});

  // ---------- Round white sign ----------
  const sx = 10.05, sy = 4.95, R = 0.88, N = 12;
  for (let i = 0; i < N; i++) {
    const ya = -R + 2 * R * i / N, yb = -R + 2 * R * (i + 1) / N, ym = (ya + yb) / 2;
    const w = Math.sqrt(R * R - ym * ym);
    caja(sx - w, sx + w, sy + ya, sy + yb, -1.1, -0.9, 'liso', 0xe9e7e1);
  }
  caja(sx - 0.3, sx + 0.1, sy - 0.1, sy + 0.1, -0.92, -0.7, 'metal', ACERO);
  aviso('frente', sx - 0.7, sx + 0.7, sy - 0.22, sy + 0.26, -1.12, 'DELI', {fondo: 0xe9e7e1, tinta: 0xc0302a});

  // ---------- Ground floor ----------
  caja(X0, X1, 0, 0.1, -1.4, 1.25, 'concreto', 0x8f8c86);
  const puertas = [3, 4];
  rejilla(0.9, 10.3, 0.1, 3.0, 8, 1, (a0, a1, y0, y1, i) => {
    if (puertas.includes(i)) {
      ventana('frente', a0, a1, y0, 2.4, 1.2, {vidrio: 0x46545a, marco: NEGRO, grosor: 0.1});
      ventana('frente', a0, a1, 2.45, y1, 1.2, {vidrio: 0x56646a, marco: NEGRO});
      const m = i === 3 ? a1 - 0.17 : a0 + 0.12;
      caja(m, m + 0.05, 0.95, 1.5, 1.06, 1.2, 'metal', 0xb8bbbd);
    } else {
      caja(a0, a1, 0.1, 0.55, 1.1, 1.2, 'liso', 0x2a2b2c);
      ventana('frente', a0, a1, 0.55, y1, 1.2, {vidrio: 0x4d5c62, marco: NEGRO, ny: 2});
    }
  }, {margenX: 0.03, margenY: 0});
  // dark awning
  const ax0 = 2.4, ax1 = 10.3;
  inclinado(ax0, ax1, 2.72, -1.42, 3.2, -0.6, 'liso', 0x26282b);
  caja(ax0, ax1, 3.12, 3.22, -0.74, -0.55, 'metal', NEGRO);
  caja(ax0, ax1, 2.48, 2.74, -1.45, -1.4, 'liso', 0x1f2123);
  for (const x of [ax0, 5.0, 7.65, ax1 - 0.05]) {
    cuad([x, 2.7, -1.42], [x, 3.18, -0.6], [x, 3.08, -0.6], [x, 2.6, -1.42], 'metal', NEGRO);
  }
  // terrace planters and hedge, entrance in the middle
  for (const [a, b] of [[0.9, 4.3], [6.8, 11.9]]) {
    caja(a, b, 0.1, 0.65, -1.38, -0.98, 'liso', 0x35383a);
    const n = Math.round((b - a) / 0.42), d = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.92 + 0.13 * ((i * 7) % 4) / 3;
      caja(a + i * d + 0.02, a + (i + 1) * d - 0.02, 0.62, h, -1.33, -1.03, 'liso', i % 2 ? 0x4f6b35 : 0x5f7c3e);
    }
  }
  // brick pier light
  caja(11.1, 11.3, 2.3, 2.65, -0.22, -0.1, 'metal', NEGRO);

  // ---------- Curtain wall of the tower ----------
  const nb = 8, bw = (10.6 - X0) / nb;
  for (let f = 0; f < 3; f++) {
    const y = Y2 + f * H;
    for (let i = 0; i < nb; i++) {
      const a0 = X0 + i * bw + 0.03, a1 = X0 + (i + 1) * bw - 0.03;
      pano('frente', a0, a1, y + 0.3, y + 1.15, 0.37, 'vidrio', VID2);
      ventana('frente', a0, a1, y + 1.15, y + H - 0.1, 0.38,
        {vidrio: (i + f) % 3 === 0 ? 0xa4afb0 : VID, marco: ACERO, grosor: 0.06, nx: 2});
    }
  }
  // steel exoskeleton
  for (let i = 0; i <= nb; i++) {
    const x = Math.min(X0 + i * bw, 10.5);
    caja(x, x + 0.1, Y2, TOP, 0.02, 0.16, 'metal', ACERO);
    if (i < nb) caja(x + bw / 2 + 0.02, x + bw / 2 + 0.07, Y2, TOP - 0.1, 0.08, 0.14, 'metal', ACERO2);
  }
  for (let f = 0; f <= 3; f++) {
    const y = Y2 + f * H;
    caja(X0, 10.6, y, y + 0.24, 0.0, 0.42, 'metal', ACERO);
    if (f < 3) {
      caja(X0, 10.6, y + 1.12, y + 1.2, 0.06, 0.14, 'metal', ACERO);
      caja(X0, 10.6, y + 2.15, y + 2.2, 0.08, 0.14, 'metal', ACERO2);
      // fine horizontal lines of the metal mesh in front of the sills
      for (let k = 1; k <= 3; k++) caja(X0, 10.6, y + 0.24 + k * 0.21, y + 0.265 + k * 0.21, 0.09, 0.12, 'metal', ACERO2);
    }
  }

  // chamfered corner: glass and steel
  const P = (t, y, o) => [10.6 + 1.35 * t + 0.8 * o, y, 0.4 + 1.8 * t - 0.6 * o];
  const ch = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  ch(0, 1, Y2, YT, 0, 'vidrio', VID2);
  for (let f = 0; f < 3; f++) {
    const y = Y2 + f * H;
    for (let i = 0; i < 2; i++) ch(i / 2 + 0.04, i / 2 + 0.46, y + 1.2, y + H - 0.1, 0.02, 'vidrio', i ? VID : 0xa4afb0);
    ch(0, 1, y, y + 0.24, 0.05, 'metal', ACERO);
    ch(0, 1, y + 1.12, y + 1.2, 0.05, 'metal', ACERO);
    ch(0, 1, y + 2.15, y + 2.2, 0.05, 'metal', ACERO2);
  }
  ch(0, 1, YT - 0.1, YT + 0.24, 0.05, 'metal', ACERO);
  ch(0, 1, TOP - 0.25, TOP, 0.05, 'metal', ACERO2);
  for (const t of [0, 0.25, 0.48, 0.73, 0.95]) ch(t, t + 0.05, Y2, TOP, 0.055, 'metal', ACERO);

  // glazed return on the right side
  for (let f = 0; f < 3; f++) {
    const y = Y2 + f * H;
    for (let i = 0; i < 2; i++) {
      ventana('der', 2.3 + i * 1.3, 3.55 + i * 1.3, y + 0.3, y + H - 0.1, 11.95, {vidrio: VID, marco: ACERO, ny: 2});
    }
    caja(11.9, 12.05, y, y + 0.24, 2.2, 4.95, 'metal', ACERO);
  }

  // ---------- Open crown frame and roof ----------
  caja(X0, 10.6, TOP - 0.25, TOP, 0.0, 0.2, 'metal', ACERO2);
  caja(X0, X0 + 0.15, TOP - 0.25, TOP, 0.2, 5.0, 'metal', ACERO2);
  caja(11.8, 11.95, TOP - 0.25, TOP, 2.2, 5.0, 'metal', ACERO2);
  caja(X0, 11.95, TOP - 0.25, TOP, 4.9, 5.05, 'metal', ACERO2);
  for (const z of [2.3, 4.9]) {
    caja(X0, X0 + 0.12, YT, TOP - 0.2, z, z + 0.12, 'metal', ACERO);
    caja(11.82, 11.94, YT, TOP - 0.2, z, z + 0.12, 'metal', ACERO);
  }
  for (const x of [2.7, 5.3, 7.95]) {
    caja(x, x + 0.1, TOP - 0.2, TOP - 0.05, 0.1, 5.0, 'metal', ACERO);
    caja(x, x + 0.1, YT, TOP - 0.2, 4.9, 5.0, 'metal', ACERO);
  }
  techo(X0 + 0.1, 10.5, 0.5, 9.1, YT + 0.02, 'concreto', 0x8a8780);
  // set-back rooftop room with a tan roof
  caja(1.4, 8.4, YT, 17.6, 5.6, 12.2, 'liso', 0xa7a08f);
  caja(1.2, 8.6, 17.6, 17.75, 5.4, 12.4, 'liso', 0xb39a72);
  rejilla(1.6, 8.2, YT + 0.15, 17.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.6, {vidrio: VID2, marco: ACERO});
  }, {margenX: 0.08, margenY: 0});
  // parapets of the front block
  caja(X0, X0 + 0.15, YT, YT + 0.5, 5.1, 12.7, 'concreto', GRIS);
  caja(11.8, 11.95, YT, YT + 0.5, 5.1, 9.2, 'concreto', GRIS);
  caja(8.7, 11.95, YT, YT + 0.5, 9.05, 9.2, 'concreto', GRIS);

  // ---------- Rear block: roof, parapets, equipment ----------
  techo(0.3, 11.9, 12.8, 21.8, 13.42, 'concreto', 0x85827b);
  caja(X0, X0 + 0.18, 13.4, 14.0, 12.7, 22.0, 'concreto', CLARO);
  caja(X1 - 0.18, X1, 13.4, 14.0, 12.7, 22.0, 'concreto', CLARO);
  caja(X0, X1, 13.4, 14.0, 21.82, 22.0, 'concreto', CLARO);
  caja(8.7, X1, 13.4, 14.0, 12.7, 12.88, 'concreto', CLARO);
  caja(2.0, 3.6, 13.4, 14.5, 16, 17.3, 'metal', 0x9a9d9e);
  caja(4.4, 6.0, 13.4, 14.5, 16, 17.3, 'metal', 0x9a9d9e);
  caja(8.6, 11.0, 13.4, 15.4, 17.5, 20.3, 'concreto', 0xa5a39c);

  // ---------- Back facade ----------
  rejilla(0.7, 11.5, 0.2, 13.2, 4, 4, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 1) {
      caja(a0 + 0.5, a1 - 0.5, 0, 2.4, 21.95, 22.04, 'metal', 0x4b4f52);
    } else {
      ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.4, 22.0, {vidrio: VID2, marco: ACERO, nx: 2});
    }
  }, {margenX: 0.3, margenY: 0});

  // ---------- Light well on the right side ----------
  for (let f = 0; f < 4; f++) {
    const y = 0.4 + f * 3.3;
    ventana('der', 9.8, 12.1, y + 0.8, y + 2.4, 8.7, {vidrio: VID2, marco: ACERO, nx: 2});
    ventana('frente', 9.5, 11.4, y + 0.8, y + 2.4, 12.7, {vidrio: VID2, marco: ACERO, nx: 2});
    ventana('fondo', 9.5, 11.4, y + 0.8, y + 2.4, 9.2, {vidrio: VID2, marco: ACERO, nx: 2});
  }

  // ---------- Party walls: slab lines ----------
  for (const y of [Y2, Y2 + H, Y2 + 2 * H]) {
    pano('izq', 0.5, 12.7, y, y + 0.2, X0 - 0.01, 'concreto', 0x777a7c);
    pano('der', 5.0, 9.2, y, y + 0.2, 11.96, 'concreto', 0x777a7c);
  }
}
