export const medidas = { ancho: 41.8, fondo: 42.0, alto: 34.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MAD = 0x5a3426, LIS = [0x8a5238, 0x7a4630, 0x965c40, 0x824b34];
  const NEG = 0x24262a, CON = 0x98958d, CLARO = 0xc4c2ba, OSC = 0x55534f;
  const VID = 0x3c4a55, VER = [0x3f6a2c, 0x4f7d35, 0x315822];

  // vertical timber slats laid over a wooden backing
  const listones = (cara, a0, a1, y0, y1, p, paso) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      pano(cara, a0 + (i + 0.16) * w, a0 + (i + 0.84) * w, y0 + 0.04, y1 - 0.04, p + s * 0.03, 'liso', LIS[(i * 7 + (i % 5)) % 4]);
    }
  };

  // ---------- PODIUM ----------
  const PT = 10.6;
  caja(13, 39, 0, 10.2, 1.6, 37.5, 'concreto', CON);
  caja(0.15, 13, 8.2, 10.2, 1.6, 11, 'concreto', CON);
  caja(0.15, 13, 0, 10.2, 11, 37.5, 'concreto', CON);
  caja(36.9, 39, 0, 10.2, 37.5, 41.8, 'concreto', CON);
  caja(0.15, 0.5, 0, 8.2, 6, 11, 'concreto', CLARO);

  // front timber skin
  caja(0.15, 13, 8.2, PT, 1, 1.6, 'liso', MAD);
  caja(13, 17, 0, PT, 1, 1.6, 'liso', MAD);
  caja(17, 39.6, 5, 6.9, 1, 1.6, 'liso', MAD);
  caja(17, 39.6, 9, PT, 1, 1.6, 'liso', MAD);
  listones('frente', 0.15, 13, 8.35, PT, 1, 0.36);
  listones('frente', 13.15, 17, 0, 3.4, 1, 0.3);
  listones('frente', 13.15, 17, 3.4, 6.9, 1, 0.3);
  listones('frente', 13.15, 17, 6.9, PT, 1, 0.3);
  listones('frente', 17, 39.6, 5.1, 6.9, 1, 0.36);
  listones('frente', 17, 39.6, 9.05, PT, 1, 0.36);

  // second-floor window strip, recessed behind round-looking columns
  const cols = [21.8, 27.5, 33.2, 38.9];
  let ini = 17.15;
  for (const c of cols) {
    ventana('frente', ini, c - 0.45, 7.05, 8.85, 1.6, { vidrio: VID, marco: NEG, nx: 3, ny: 1 });
    caja(c - 0.45, c + 0.45, 6.9, 9, 1.2, 1.6, 'concreto', CLARO);
    caja(c - 0.28, c + 0.28, 6.9, 9, 1.08, 1.2, 'concreto', CLARO);
    ini = c + 0.45;
  }
  caja(16.85, 39.75, 8.87, 9.03, 0.7, 1.6, 'metal', NEG);
  caja(16.85, 39.75, 6.87, 7.0, 0.8, 1.6, 'metal', NEG);
  caja(16.85, 17.02, 6.87, 9.03, 0.7, 1.6, 'metal', NEG);

  // ground-floor restaurant glass behind the terrace
  for (let i = 0; i < 5; i++) {
    const a = 17.1 + i * 4.35;
    ventana('frente', a, a + 4.2, 0.2, 4.7, 1.6, { vidrio: 0x2b343b, marco: NEG, nx: 3 });
  }

  // porte-cochere
  caja(12.85, 13.12, 0, 8.35, 0.88, 1.6, 'concreto', CLARO);
  caja(0.15, 13.12, 8.15, 8.35, 0.88, 1.6, 'concreto', CLARO);
  pano('frente', 0.5, 8.2, 0, 8.2, 10.97, 'liso', 0x6d6b66);
  for (let i = 0; i < 20; i++) {
    const a = 0.65 + i * 0.38;
    pano('frente', a, a + 0.2, 0.2, 3.7, 10.93, 'liso', 0xd2cec2);
    pano('frente', a + 0.08, a + 0.26, 4.2, 8.0, 10.93, 'liso', 0xd2cec2);
  }
  ventana('frente', 8.8, 12.6, 0.1, 3.4, 11, { vidrio: VID, marco: NEG, nx: 4 });
  pano('izq', 4.5, 10.5, 0, 8.1, 12.96, 'liso', MAD);
  ventana('izq', 5.5, 9.5, 0.1, 3.2, 12.95, { vidrio: VID, marco: NEG, nx: 3 });

  // front signs
  aviso('frente', 15.2, 16.5, 7.7, 8.7, 0.92, 'BRERA', { fondo: 0x30323c, tinta: 0xf2f2f2 });
  aviso('frente', 15.1, 16.6, 7.25, 7.55, 0.92, 'Italian Restaurant & Wine Bar', { fondo: MAD, tinta: 0xf0e8dc });
  aviso('frente', 15.4, 16.4, 5.5, 6.8, 0.92, 'KO', { fondo: MAD, tinta: 0x17181a });
  aviso('frente', 13.3, 14.4, 7.1, 7.6, 0.92, 'VILLA', { fondo: MAD, tinta: 0xf0e8dc });
  aviso('frente', 13.3, 14.3, 5.6, 6.1, 0.92, 'KO', { fondo: MAD, tinta: 0xf0e8dc });

  // right side timber skin
  caja(39, 39.6, 5, 6.9, 1.6, 7, 'liso', MAD);
  caja(39, 39.6, 9, PT, 1.6, 41.8, 'liso', MAD);
  caja(39, 39.6, 0, 9, 7, 11, 'liso', MAD);
  caja(39, 39.6, 0, 9, 22, 41.8, 'liso', MAD);
  listones('der', 1, 7, 5.1, 6.9, 39.6, 0.36);
  listones('der', 1, 41.8, 9.05, PT, 39.6, 0.4);
  listones('der', 7, 11, 0, 5, 39.6, 0.36);
  listones('der', 7, 11, 5, 9, 39.6, 0.36);
  listones('der', 22, 41.8, 0, 4.6, 39.6, 0.5);
  listones('der', 22, 41.8, 4.6, 9, 39.6, 0.5);
  ventana('der', 1.9, 6.9, 7.05, 8.85, 39, { vidrio: VID, marco: NEG, nx: 3 });
  caja(39, 39.85, 8.87, 9.03, 1, 7.15, 'metal', NEG);
  caja(39, 39.85, 6.87, 7.02, 1, 7.15, 'metal', NEG);
  caja(39, 39.85, 6.87, 9.03, 7, 7.15, 'metal', NEG);
  ventana('der', 1.8, 6.9, 0.2, 4.8, 39, { vidrio: 0x2b343b, marco: NEG, nx: 3 });
  // large shop window and lobby entrance
  ventana('der', 11.1, 21.9, 4.6, 8.9, 39, { vidrio: VID, marco: NEG, nx: 5 });
  ventana('der', 11.1, 21.9, 0.1, 4.0, 39, { vidrio: 0x2b343b, marco: NEG, nx: 6 });
  caja(39, 39.75, 4.1, 4.5, 11, 22, 'concreto', CLARO);
  caja(39, 39.75, 0, 9.05, 10.9, 11.1, 'concreto', CLARO);
  caja(39, 39.75, 0, 9.05, 21.9, 22.1, 'concreto', CLARO);
  caja(39, 39.75, 8.95, 9.15, 10.9, 22.1, 'concreto', CLARO);
  aviso('der', 8.1, 9.4, 7.7, 8.7, 39.68, 'BRERA', { fondo: 0x30323c, tinta: 0xf2f2f2 });
  aviso('der', 8.0, 9.5, 7.25, 7.55, 39.68, 'Italian Restaurant & Wine Bar', { fondo: MAD, tinta: 0xf0e8dc });
  aviso('der', 8.3, 9.4, 5.5, 6.8, 39.68, 'KO', { fondo: MAD, tinta: 0x17181a });
  for (let i = 0; i < 3; i++) ventana('der', 25 + i * 5.5, 28 + i * 5.5, 5.8, 7.9, 39.6, { vidrio: VID, marco: NEG, nx: 2 });

  // left and back of the podium
  for (let i = 0; i < 4; i++) ventana('izq', 14 + i * 5.8, 17 + i * 5.8, 5.6, 7.6, 0.15, { vidrio: VID, marco: NEG, nx: 2 });
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 2.5 + i * 5.6, 5.5 + i * 5.6, 5.6, 7.6, 37.5, { vidrio: VID, marco: NEG, nx: 2 });
    if (i % 2 === 0) pano('fondo', 2.5 + i * 5.6, 5.5 + i * 5.6, 0, 3, 37.53, 'metal', 0x5a5d60);
  }

  // terrace glass balustrade
  caja(0.15, 0.35, 10.2, PT, 1.6, 37.5, 'concreto', CON);
  caja(0.35, 36.9, 10.2, PT, 37.3, 37.5, 'concreto', CON);
  baranda('frente', 7, 39.4, PT, 1.4, { alto: 0.7, color: 0x9aa4aa, vidrio: 0x9fb4c0 });
  baranda('der', 1.4, 37, PT, 39.3, { alto: 0.7, color: 0x9aa4aa, vidrio: 0x9fb4c0 });

  // ---------- RESTAURANT TERRACE: front ----------
  const hoja = (cara, a, p, k) => {
    const c = VER[k % 3], h = 1.35 + (k * 5 % 4) * 0.14, d = 0.34;
    if (cara === 'frente') cuad([a, 0.95, p], [a + d, h - 0.15, p - 0.14], [a + 0.1, h + 0.15, p], [a - d, h - 0.1, p + 0.1], 'liso', c);
    else cuad([p, 0.95, a], [p + 0.12, h - 0.15, a + d], [p, h + 0.15, a + 0.1], [p - 0.1, h - 0.1, a - d], 'liso', c);
  };
  const T0 = 16.6, T1 = 39.4, NB = 5, bw = (T1 - T0) / NB;
  inclinado(T0, T1, 3.95, -1.4, 5.1, 1.0, 'liso', 0x58534f);
  cuad([T0, 3.9, -1.38], [T1, 3.9, -1.38], [T1, 5.04, 1.0], [T0, 5.04, 1.0], 'liso', 0x3b3836);
  caja(T0, T1, 3.72, 3.97, -1.42, -1.25, 'metal', NEG);
  caja(T0, T1, 5.0, 5.18, 0.8, 1.0, 'metal', 0x8b8d8e);
  caja(T0, T1, 2.75, 2.85, -1.36, -1.28, 'metal', NEG);
  caja(T0, T1, 0, 0.12, -1.36, 1.0, 'concreto', CON);
  for (let i = 0; i <= NB; i++) {
    const x = Math.min(T0 + i * bw, T1 - 0.16);
    caja(x, x + 0.16, 0, 3.8, -1.42, -1.25, 'metal', NEG);
    inclinado(x, x + 0.16, 4.02, -1.42, 5.17, 1.0, 'metal', NEG);
    if (i < NB) {
      pano('frente', x + 0.16, T0 + (i + 1) * bw, 0.9, 2.76, -1.27, 'vidrio', 0x35404a);
      pano('frente', x + 0.3, T0 + (i + 1) * bw - 0.12, 2.86, 3.7, -1.3, 'vidrio', 0x59534e);
      for (let j = 0; j < 2; j++) caja(x + 0.18 + j * bw / 2, x + 0.1 + (j + 1) * bw / 2, 0, 1.0, -1.48, -1.0, 'metal', 0x202226);
    }
  }
  for (let i = 0; i < 44; i++) hoja('frente', T0 + 0.5 + i * 0.5, -1.3, i);
  for (const x of [T0 + 0.02, T1 - 0.02])
    cuad([x, 0.1, -1.35], [x, 0.1, 1.0], [x, 5.05, 1.0], [x, 3.9, -1.35], 'vidrio', 0x4a5760);

  // planters in front of the solid timber wall
  for (let i = 0; i < 2; i++) caja(13.2 + i * 1.7, 14.85 + i * 1.7, 0, 0.95, 0.3, 1.0, 'metal', 0x202226);
  for (let i = 0; i < 6; i++) hoja('frente', 13.6 + i * 0.5, 0.6, i + 1);

  // terrace: right side
  const S0 = 1.2, S1 = 12.4, X1 = 41.7;
  cuad([X1, 3.95, S0], [X1, 3.95, S1], [39.6, 5.1, S1], [39.6, 5.1, S0], 'liso', 0x58534f);
  caja(X1 - 0.17, X1, 3.72, 3.97, S0, S1, 'metal', NEG);
  caja(39.6, 39.8, 5.0, 5.18, S0, S1, 'metal', 0x8b8d8e);
  caja(X1 - 0.12, X1 - 0.04, 2.75, 2.85, S0, S1, 'metal', NEG);
  caja(39.6, X1, 0, 0.12, S0, S1, 'concreto', CON);
  for (let i = 0; i <= 2; i++) {
    const z = Math.min(S0 + i * 5.6, S1 - 0.16);
    caja(X1 - 0.17, X1, 0, 3.8, z, z + 0.16, 'metal', NEG);
    cuad([X1, 4.03, z], [X1, 4.03, z + 0.16], [39.6, 5.18, z + 0.16], [39.6, 5.18, z], 'metal', NEG);
    if (i < 2) {
      pano('der', z + 0.16, z + 5.6, 0.9, 2.76, X1 - 0.13, 'vidrio', 0x35404a);
      pano('der', z + 0.3, z + 5.45, 2.86, 3.7, X1 - 0.11, 'vidrio', 0x59534e);
      for (let j = 0; j < 2; j++) caja(X1 - 0.45, X1 + 0.05, 0, 1.0, z + 0.2 + j * 2.7, z + 2.8 + j * 2.7, 'metal', 0x202226);
    }
  }
  for (let i = 0; i < 21; i++) hoja('der', S0 + 0.5 + i * 0.5, X1 - 0.12, i);
  for (const z of [S0 + 0.02, S1 - 0.02])
    cuad([X1 - 0.03, 0.1, z], [39.6, 0.1, z], [39.6, 5.05, z], [X1 - 0.03, 3.9, z], 'vidrio', 0x4a5760);

  // ---------- RECESSED THIRD LEVEL ----------
  caja(10, 36.5, 10.2, 13.7, 5, 33, 'concreto', OSC);
  for (let i = 0; i < 6; i++) pano('frente', 10.3 + i * 4.35, 14.4 + i * 4.35, 10.4, 11.9, 4.96, 'vidrio', VID);
  for (let i = 0; i < 6; i++) pano('der', 5.4 + i * 4.55, 9.7 + i * 4.55, 10.4, 11.9, 36.54, 'vidrio', VID);
  caja(11, 37.5, 12, 13.7, 3.2, 34, 'liso', MAD);
  listones('frente', 11, 37.5, 12, 13.7, 3.2, 0.45);
  listones('der', 3.2, 34, 12, 13.7, 37.5, 0.6);
  for (let i = 0; i < 6; i++) {
    const x = 12.5 + i * 4.7;
    cuad([x, 12.2, 3.18], [x + 0.18, 12.2, 3.18], [x + 0.18, 13.72, 0.9], [x, 13.72, 0.9], 'metal', NEG);
  }
  cuad([37.45, 12.1, 3.2], [37.45, 12.35, 3.2], [40.8, 13.9, 0.9], [40.8, 13.7, 0.9], 'metal', NEG);
  for (let i = 0; i < 5; i++) {
    const z = 7 + i * 5.5;
    cuad([37.5, 12.2, z], [37.5, 12.2, z + 0.18], [40.7, 13.72, z + 0.18], [40.7, 13.72, z], 'metal', NEG);
  }
  caja(9.3, 10.1, 10.2, 13.7, 3.4, 4.2, 'concreto', CON);
  caja(9.3, 10.1, 10.2, 13.7, 31, 31.8, 'concreto', CON);

  // ---------- TOWER ----------
  const B0 = 13.7, H = 3.0, N = 6, AB = 1.6, TOP = B0 + N * H;
  const L = 7, R = 41, F = 0.6, K = 36;
  caja(9, 39, B0, TOP, 2.6, 34, 'concreto', 0x8a8780);
  for (let k = 0; k < N; k++) {
    const b = B0 + k * H, t = b + AB, m = b + 0.78;
    const xr = k === 2 ? 35.5 : R;
    // slabs
    caja(L, xr, b, b + 0.25, F, 2.6, 'concreto', CON);
    caja(L, 9, b, b + 0.25, 2.6, 34, 'concreto', CON);
    caja(L, R, b, b + 0.25, 34, K, 'concreto', CON);
    // front timber band
    caja(L, xr, b, t, F, F + 0.15, 'liso', MAD);
    listones('frente', L, xr, b, m, F, 0.45);
    listones('frente', L, xr, m, t, F, 0.45);
    caja(L, xr, t, t + 0.06, F - 0.05, F + 0.18, 'metal', NEG);
    if (k < 2) caja(L, xr, b + 0.3, b + 0.35, F - 0.09, F, 'metal', 0xa9a6a0);
    // left band
    caja(L, L + 0.15, b, t, F + 0.15, K, 'liso', MAD);
    listones('izq', F, K, b, t, L, 0.8);
    caja(L - 0.04, L + 0.18, t, t + 0.06, F, K, 'metal', NEG);
    // back band
    caja(L, R, b, t, K - 0.15, K, 'liso', MAD);
    listones('fondo', L, R, b, t, K, 0.9);
    // right side
    if (k < 2) {
      caja(39, R, b, b + 0.25, 2.6, 34, 'concreto', CON);
      caja(R - 0.15, R, b, t, F + 0.15, K, 'liso', MAD);
      listones('der', F, K, b, m, R, 0.5);
      listones('der', F, K, m, t, R, 0.5);
      caja(R - 0.18, R + 0.05, t, t + 0.06, F, K, 'metal', NEG);
    } else {
      const z0 = k === 2 ? 6 : F;
      caja(39, R, b, b + 0.25, k === 2 ? 6 : 2.6, 8, 'concreto', CON);
      caja(R - 0.15, R, b, t, k === 2 ? 6 : F + 0.15, 8, 'liso', MAD);
      listones('der', z0, 8, b, t, R, 0.4);
      caja(39, 39.8, b, b + 0.25, 8, 34, 'concreto', CON);
      // staggered pale concrete balconies
      for (let i = 0; i < 4; i++) {
        const z = 8.6 + i * 6.4 + (k % 2) * 0.9;
        const x = (i + k) % 2 ? 40.9 : 40.4;
        caja(39, x, b, b + 1.15, z, z + 4.9, 'concreto', CLARO);
        if ((i + k) % 3 !== 1) caja(x - 0.45, x + 0.08, b + 1.1, b + 1.4, z + 0.5, z + 3.8, 'liso', VER[(i + k) % 3]);
      }
      if (k === 2) {
        caja(39, 40.5, b, b + 1.1, 2.8, 5.7, 'concreto', CLARO);
        caja(40.1, 40.58, b + 1.05, b + 1.35, 3.1, 5.1, 'liso', VER[0]);
        caja(35.35, 35.5, b, t, F + 0.15, 2.6, 'liso', MAD);
        listones('der', F, 2.6, b, t, 35.5, 0.4);
      }
    }
    // front windows and dividing walls
    const bw2 = 30 / 7;
    for (let i = 0; i < 7; i++) {
      const x = 9 + i * bw2;
      ventana('frente', x + 0.2, x + bw2 - 0.2, b + 0.28, b + 2.85, 2.6, { vidrio: VID, marco: 0x3a3b3d, nx: 2 });
      if (k === 0) caja(x, x + 0.12, b + 0.2, b + H, 0.8, 0.92, 'metal', 0x9a9a96);
      else if (!(k === 2 && x > 35)) caja(x - 0.1, x + 0.12, b + 0.2, b + H, 0.95, 2.6, 'concreto', CLARO);
    }
    if (k === 2) caja(35.1, 35.35, b + 0.2, b + H, 0.75, 2.6, 'concreto', CLARO);
    if (k !== 2) caja(R - 0.35, R - 0.2, b + 0.2, b + H, 0.8, 0.95, 'metal', 0x9a9a96);
    // right windows
    const dz = 31.4 / 6;
    for (let i = 0; i < 6; i++) {
      const z = 2.6 + i * dz;
      ventana('der', z + 0.3, z + dz - 0.3, b + 0.28, b + 2.8, 39, { vidrio: VID, marco: 0x3a3b3d, nx: 2 });
      pano('izq', z + 0.4, z + dz - 0.4, b + 0.28, b + 2.8, 8.96, 'vidrio', VID);
      if (k < 2) caja(R - 0.35, R - 0.2, b + 0.2, b + H, z + 0.4, z + 0.55, 'metal', 0x9a9a96);
    }
    // back windows
    for (let i = 0; i < 7; i++) pano('fondo', 9.4 + i * bw2, 8.6 + (i + 1) * bw2, b + 0.28, b + 2.8, 34.04, 'vidrio', VID);
    // balcony planting
    for (let i = 0; i < 2; i++) {
      const x = 10 + ((k * 7 + i * 13) % 23);
      if (k > 0) caja(x, x + 1.9, t - 0.1, t + 0.32, F - 0.08, F + 0.4, 'liso', VER[(k + i) % 3]);
    }
  }
  // vertical timber pier on the right side
  caja(R - 0.15, R, B0 + H + AB, TOP, 6, 8, 'liso', MAD);
  for (let k = 1; k < N; k++) listones('der', 6, 8, B0 + k * H + AB, B0 + (k + 1) * H, R, 0.4);

  // ---------- ROOF ----------
  caja(L, R, TOP, TOP + 0.3, F, K, 'concreto', CLARO);
  const Y = TOP + 0.3;
  caja(L, R, Y, Y + 0.7, F, F + 0.2, 'concreto', CLARO);
  caja(L, R, Y, Y + 0.7, K - 0.2, K, 'concreto', CLARO);
  caja(L, L + 0.2, Y, Y + 0.7, F + 0.2, K - 0.2, 'concreto', CLARO);
  caja(R - 0.2, R, Y, Y + 0.7, F + 0.2, K - 0.2, 'concreto', CLARO);
  techo(L + 0.2, R - 0.2, F + 0.2, K - 0.2, Y + 0.02, 'concreto', 0x7d7a74);
  caja(13, 35, Y, 34.1, 8, 28, 'concreto', 0x77746e);
  techo(13, 35, 8, 28, 34.12, 'concreto', 0x6a6863);
  for (let i = 0; i < 5; i++) ventana('frente', 13.3 + i * 4.35, 17.3 + i * 4.35, Y + 0.1, 33.8, 8, { vidrio: VID, marco: NEG, nx: 2 });
  caja(20, 27, 34.1, 34.8, 14, 22, 'concreto', CON);
  // dark steel pergola along the front edge
  for (let i = 0; i <= 6; i++) {
    const x = 9 + i * 4.95;
    caja(x, x + 0.14, Y, 34.1, 1.5, 1.64, 'metal', NEG);
    caja(x, x + 0.14, Y, 34.1, 7.2, 7.34, 'metal', NEG);
    caja(x, x + 0.14, 34.0, 34.2, 1.3, 8.1, 'metal', NEG);
  }
  for (let i = 0; i < 14; i++) caja(9, 38.84, 34.2, 34.28, 1.3 + i * 0.48, 1.5 + i * 0.48, 'metal', 0x34363a);
  for (let i = 0; i < 4; i++) caja(10 + i * 7.5, 12.6 + i * 7.5, Y + 0.6, Y + 1.0, 0.7, 1.2, 'liso', VER[i % 3]);
}
