export const medidas = { ancho: 41.9, fondo: 36.1, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x4b4b50, PIEDRA2 = 0x424247, JUNTA = 0x2b2b2f, NEGRO = 0x18191c, GRIS = 0xa3a39c;
  const VID = [0x6d8cab, 0x64839f, 0x7694b1, 0x5f7c99], VOSC = 0x30404e, VLOC = 0x2c353c, CREMA = 0xffe2a8;
  const L = 0.15, R = 39.4, F = 2.3, B = 29.5, REC = 0.4;
  const Y0 = 5.6, H = 3.6, N = 6, YT = Y0 + H * N, TOP = 29.6;

  // box attached to a wall plane, projecting d outwards
  const bx = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'der') caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
    else caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  const disco = (cara, a, y, r, p, col) => {
    const n = 16, pt = (i) => {
      const t = i / n * Math.PI * 2, u = a + r * Math.cos(t), v = y + r * Math.sin(t);
      return cara === 'frente' ? [u, v, p] : [p, v, u];
    };
    const c = cara === 'frente' ? [a, y, p] : [p, y, a];
    for (let i = 0; i < n; i += 2) cuad(c, pt(i), pt(i + 1), pt(i + 2), 'liso', col);
  };

  // ---------- MASSING ----------
  caja(L, R, 0, 4.2, 4, B, 'liso', NEGRO);                       // ground floor, recessed lobby
  caja(L, R, 4.2, Y0, F, B, 'liso', PIEDRA);                     // stone band
  cuad([L, 4.19, F], [R, 4.19, F], [R, 4.19, 4], [L, 4.19, 4], 'liso', 0x2a2a2d);
  caja(L, R - REC, Y0, 28.3, F + REC, B - REC, 'liso', NEGRO);   // tower core
  techo(L + 0.4, R - REC, F + REC, B - REC, 28.32, 'concreto', 0x77777a);
  caja(L, 41.6, 0, Y0, B, 35.8, 'liso', PIEDRA);                 // rear podium
  caja(R, 41.6, 0, Y0, 24, B, 'liso', PIEDRA);
  techo(L, 41.6, B, 35.8, Y0 + 0.02, 'concreto', 0x6d6d6e);

  // parapet / top frame
  caja(L, R, YT, TOP, F, F + REC, 'liso', PIEDRA);
  caja(L, R, YT, TOP, B - REC, B, 'liso', PIEDRA);
  caja(R - REC, R, YT, TOP, F + REC, B - REC, 'liso', PIEDRA);
  caja(L, L + 0.4, 28.2, TOP, F + REC, B - REC, 'liso', PIEDRA);

  // roof plant
  caja(13, 23, 28.3, 31.4, 13, 21, 'liso', 0x5c5d61);
  techo(12.9, 23.1, 12.9, 21.1, 31.42, 'concreto', 0x77777a);
  for (let i = 0; i < 3; i++) caja(26 + i * 2.6, 28 + i * 2.6, 28.3, 29.5, 15, 17, 'metal', 0x9a9da0);

  // ---------- GLAZED FACADES ----------
  // each storey: low strip, ledge, tall panes, ledge, high strip, pale spandrel
  const bandas = (cara, p, a0, a1, n) => {
    const w = (a1 - a0) / n, q = fuera(cara, p, 0.03);
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * H;
      pano(cara, a0, a1, y, y + 0.5, q, 'vidrio', VOSC);
      pano(cara, a0, a1, y + 2.84, y + 3.25, q, 'vidrio', VOSC);
      for (let i = 0; i < n; i++)
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y + 0.62, y + 2.72, q, 'vidrio', VID[(i * 3 + f * 5 + ((i * f) % 3)) % 4]);
      bx(cara, a0, a1, y + 0.5, y + 0.63, p, 0.22, 'metal', NEGRO);
      bx(cara, a0, a1, y + 2.71, y + 2.85, p, 0.27, 'metal', NEGRO);
      if (f < N - 1) bx(cara, a0, a1, y + 3.25, y + 3.6, p, 0.2, 'liso', GRIS);
      else bx(cara, a0, a1, y + 3.25, y + 3.6, p, 0.15, 'metal', NEGRO);
    }
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - 0.05, Math.max(a0, a0 + i * w - 0.025));
      bx(cara, a, a + 0.05, Y0, YT, p, 0.09, 'metal', 0x23262a);
    }
  };
  bandas('frente', F + REC, 2.6, 34.2, 22);
  bandas('der', R - REC, 5.9, 26.3, 14);
  bandas('fondo', B - REC, 2.2, 34.9, 22);

  // pale concrete piers (from the third storey up)
  bx('frente', 32.2, 33.1, Y0 + H, YT, F + REC, 0.3, 'concreto', GRIS);
  bx('frente', 4.8, 5.5, Y0 + 5 * H, YT, F + REC, 0.3, 'concreto', GRIS);
  bx('der', 6.9, 7.8, Y0 + H, YT, R - REC, 0.3, 'concreto', GRIS);
  bx('der', 24.4, 25.1, Y0 + H, YT, R - REC, 0.3, 'concreto', GRIS);

  // ---------- STONE FRAME ----------
  const yS = 9.2, yS1 = 26.8;
  // front left pier with niche window
  caja(L, 1.3, Y0, YT, F, F + REC, 'liso', PIEDRA);
  caja(2.0, 2.6, Y0, YT, F, F + REC, 'liso', PIEDRA);
  caja(1.3, 2.0, Y0, 23.2, F, F + REC, 'liso', PIEDRA);
  caja(1.3, 2.0, 26.0, YT, F, F + REC, 'liso', PIEDRA);
  ventana('frente', 1.3, 2.0, 23.2, 26.0, F + REC, {vidrio: VOSC, marco: NEGRO});
  // front corner panel with vertical slit
  caja(34.2, 36.2, Y0, YT, F, F + REC, 'liso', PIEDRA);
  caja(37.6, R, Y0, YT, F, F + REC, 'liso', PIEDRA);
  caja(36.2, 37.6, Y0, yS, F, F + REC, 'liso', PIEDRA);
  caja(36.2, 37.6, yS1, YT, F, F + REC, 'liso', PIEDRA);
  for (let f = 1; f < N; f++) {
    const y = Y0 + f * H;
    ventana('frente', 36.2, 37.6, y + 0.05, y + 0.6, F + REC, {vidrio: VOSC, marco: NEGRO});
    ventana('frente', 36.2, 37.6, y + 0.62, Math.min(y + 3.15, yS1), F + REC, {vidrio: VID[f % 4], marco: NEGRO});
    if (f < N - 1) bx('frente', 36.2, 37.6, y + 3.15, y + 3.6, F + REC, 0.15, 'liso', PIEDRA2);
  }
  // right side
  caja(R - REC, R, Y0, YT, F + REC, 5.9, 'liso', PIEDRA);
  caja(R - REC, R, Y0, YT, 26.3, B - REC, 'liso', PIEDRA);
  // back
  caja(34.9, R, Y0, YT, B - REC, B, 'liso', PIEDRA);
  caja(L, 2.2, Y0, YT, B - REC, B, 'liso', PIEDRA);

  // cladding joints
  for (let k = 0; k < 27; k++) {
    const y = Y0 + 0.02 + k * 0.9;
    if (y > TOP - 0.1) break;
    const enSlit = y > yS - 0.05 && y < yS1;
    if (enSlit) {
      pano('frente', 34.2, 36.2, y, y + 0.03, F - 0.012, 'liso', JUNTA);
      pano('frente', 37.6, R, y, y + 0.03, F - 0.012, 'liso', JUNTA);
    } else pano('frente', 34.2, R, y, y + 0.03, F - 0.012, 'liso', JUNTA);
    pano('der', F, 5.9, y, y + 0.03, R + 0.012, 'liso', JUNTA);
    pano('der', 26.3, B, y, y + 0.03, R + 0.012, 'liso', JUNTA);
    pano('fondo', 34.9, R, y, y + 0.03, B + 0.012, 'liso', JUNTA);
    pano('frente', L, y > 23.1 && y < 26 ? 1.3 : 2.6, y, y + 0.03, F - 0.012, 'liso', JUNTA);
    pano('izq', F, B, y, y + 0.03, L - 0.012, 'liso', JUNTA);
  }
  pano('frente', L, R, 4.88, 4.91, F - 0.012, 'liso', JUNTA);
  pano('der', F, 24, 4.88, 4.91, R + 0.012, 'liso', JUNTA);
  pano('der', 24, 35.8, 4.88, 4.91, 41.612, 'liso', JUNTA);
  for (let i = 1; i < 17; i++) pano('frente', L + i * 2.3, L + i * 2.3 + 0.03, 4.2, Y0, F - 0.012, 'liso', JUNTA);
  for (let i = 1; i < 10; i++) pano('der', F + i * 2.3, F + i * 2.3 + 0.03, 4.2, Y0, R + 0.012, 'liso', JUNTA);

  // ITA logos on the corner
  const logo = (cara, a, p) => {
    const s = cara === 'frente' ? -1 : 1;
    disco(cara, a, 28.8, 0.68, p + s * 0.03, 0xc3d0d8);
    disco(cara, a, 28.8, 0.56, p + s * 0.045, 0x55798f);
    disco(cara, a + 0.12, 28.9, 0.27, p + s * 0.06, 0xc3d0d8);
    aviso(cara, a - 0.95, a + 0.95, 27.25, 28.05, p + s * 0.03, 'ITA', {fondo: PIEDRA, tinta: 0xdfe5e8});
  };
  logo('frente', 37.0, F);
  logo('der', 4.2, R);

  // left side: mostly blank wall with small windows
  for (let f = 0; f < N; f++) for (let i = 0; i < 3; i++) {
    const z = 9 + i * 6.5, y = Y0 + f * H;
    ventana('izq', z, z + 1.6, y + 0.9, y + 2.6, L, {vidrio: VOSC, marco: NEGRO, nx: 2});
  }

  // ---------- LOBBY (front left) ----------
  caja(L, 1.8, 0, 4.2, F, 4.02, 'liso', PIEDRA2);
  aviso('frente', 0.35, 1.65, 1.0, 1.8, F - 0.03, 'Calle 93', {fondo: 0x1c1c1f, tinta: 0xe6e6e2});
  ventana('frente', 2.0, 5.2, 0.1, 3.9, 4, {vidrio: VLOC, marco: NEGRO, nx: 2});
  bx('frente', 5.4, 6.8, 0, 4.2, 4, 0.8, 'liso', 0x202024);
  for (let i = 0; i < 5; i++) {
    const a = 7.0 + i * 2.72;
    if (i === 2) {
      ventana('frente', a, a + 2.64, 2.75, 3.95, 4, {vidrio: VLOC, marco: NEGRO});
      ventana('frente', a, a + 1.31, 0.06, 2.7, 4, {vidrio: 0x3a464f, marco: NEGRO});
      ventana('frente', a + 1.33, a + 2.64, 0.06, 2.7, 4, {vidrio: 0x3a464f, marco: NEGRO});
      bx('frente', a + 1.12, a + 1.17, 0.8, 1.9, 4, 0.13, 'metal', 0xc8cacc);
      bx('frente', a + 1.47, a + 1.52, 0.8, 1.9, 4, 0.13, 'metal', 0xc8cacc);
    } else ventana('frente', a, a + 2.64, 0.06, 3.95, 4, {vidrio: VLOC, marco: NEGRO});
    bx('frente', a - 0.08, a, 0, 4.2, 4, 0.18, 'metal', NEGRO);
  }
  bx('frente', 20.6, 21.12, 0, 4.2, 4, 1.4, 'liso', PIEDRA2);

  // ---------- LA LUCHA: projecting glass enclosure around the corner ----------
  caja(21.1, 41.3, 0, 3.5, 0.95, 4.0, 'liso', NEGRO);
  caja(R, 41.3, 0, 3.5, 4.0, 22, 'liso', NEGRO);
  caja(21.1, 41.55, 3.4, 4.18, 0.7, 4.0, 'metal', 0x1d1e21);
  caja(R, 41.55, 3.4, 4.18, 4.0, 22.2, 'metal', 0x1d1e21);
  caja(21.1, 41.62, 4.1, 4.2, 0.65, 2.32, 'metal', 0x2c2d31);
  caja(R, 41.62, 4.1, 4.2, 2.32, 22.25, 'metal', 0x2c2d31);
  for (let i = 0; i < 9; i++) {
    const a = 21.2 + i * 2.22;
    ventana('frente', a, a + 2.16, 0.12, 3.36, 0.95, {vidrio: 0x4b4a42, marco: NEGRO, nx: i % 2 ? 2 : 1});
  }
  for (let i = 0; i < 9; i++) {
    const a = 1.05 + i * 2.32;
    ventana('der', a, a + 2.26, 0.12, 3.36, 41.3, {vidrio: 0x4b4a42, marco: NEGRO, nx: i % 2 ? 2 : 1});
  }
  ventana('izq', 1.05, 2.5, 0.12, 3.3, 21.1, {vidrio: 0x4b4a42, marco: NEGRO});
  for (let i = 0; i < 28; i++) {
    const a = 21.5 + i * 0.72;
    caja(a, a + 0.17, 3.23, 3.42, 0.72, 0.88, 'liso', CREMA);
  }
  for (let i = 0; i < 28; i++) {
    const a = 1.3 + i * 0.74;
    caja(41.37, 41.53, 3.23, 3.42, a, a + 0.17, 'liso', CREMA);
  }
  aviso('frente', 21.8, 31.2, 3.48, 4.08, 0.68, 'LA LUCHA SANGUCHERÍA CRIOLLA', {fondo: 0x1d1e21, tinta: 0xf0efe9});
  aviso('der', 1.1, 10.5, 3.48, 4.08, 41.57, 'LA LUCHA SANGUCHERÍA CRIOLLA', {fondo: 0x1d1e21, tinta: 0xf0efe9});
  aviso('der', 17.4, 21.6, 1.9, 2.9, 41.39, 'LOS MEJORES SANGUCHES', {fondo: 0xe0c48c, tinta: 0x2a2420});
  aviso('der', 17.4, 21.6, 1.25, 1.9, 41.39, 'Criollos', {fondo: 0xe0c48c, tinta: 0xb8392b});
  disco('der', 14.6, 2.3, 0.5, 41.39, 0xe9e6dc);
  disco('der', 14.6, 2.3, 0.42, 41.405, 0x24324a);
  aviso('der', 14.28, 14.92, 2.15, 2.45, 41.42, 'La Lucha', {fondo: 0x24324a, tinta: 0xf0efe9});
  disco('frente', 22.3, 2.3, 0.5, 0.86, 0xe9e6dc);
  disco('frente', 22.3, 2.3, 0.42, 0.845, 0x24324a);
  aviso('frente', 21.98, 22.62, 2.15, 2.45, 0.83, 'La Lucha', {fondo: 0x24324a, tinta: 0xf0efe9});

  // passage between the restaurants
  ventana('der', 22.4, 23.8, 0.05, 2.8, R, {vidrio: VLOC, marco: NEGRO, nx: 2});

  // ---------- REAR SHOPS on the side street ----------
  bx('der', 24, 35.8, 3.45, 4.2, 41.6, 0.12, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const a = 24.15 + i * 2.32;
    ventana('der', a, a + 2.2, i === 2 ? 0.04 : 0.2, 3.42, 41.6, {vidrio: 0x3b3a35, marco: NEGRO, nx: 2});
  }
  aviso('der', 24.5, 27, 3.52, 4.12, 41.74, 'La Plaza', {fondo: 0x16171a, tinta: 0xf0efe9});
  disco('der', 28.4, 2.8, 0.5, 41.7, 0xe2ae32);
  aviso('der', 28.05, 28.75, 2.62, 2.98, 41.72, 'TIKA', {fondo: 0xe2ae32, tinta: 0x1a1a1a});
  disco('der', 33.2, 3.83, 0.3, 41.74, 0xd9b45c);
  disco('der', 33.2, 3.83, 0.17, 41.755, NEGRO);

  // podium rear face: glazed shop corner, then service openings
  for (let i = 0; i < 3; i++)
    ventana('fondo', 35.4 + i * 2.02, 37.36 + i * 2.02, 0.2, 3.42, 35.8, {vidrio: 0x3b3a35, marco: NEGRO, nx: 2});
  bx('fondo', 35.3, 41.6, 3.45, 4.2, 35.8, 0.1, 'metal', NEGRO);
  bx('fondo', 28, 33, 0, 3.2, 35.8, 0.06, 'metal', 0x2b2c2f);
  for (let i = 0; i < 6; i++)
    ventana('fondo', 3 + i * 4, 5.2 + i * 4, 1.4, 3.2, 35.8, {vidrio: VOSC, marco: NEGRO, nx: 2});
  pano('fondo', L, 41.6, 4.88, 4.91, 35.812, 'liso', JUNTA);

  // terrace fence on the podium
  const reja = {alto: 1.8, color: 0x222326, cada: 0.4};
  baranda('fondo', 0.3, 41.45, Y0, 35.65, reja);
  baranda('der', 24.15, 35.65, Y0, 41.45, reja);
  baranda('izq', B, 35.65, Y0, 0.3, reja);
  baranda('frente', R, 41.45, Y0, 24.15, reja);
}
