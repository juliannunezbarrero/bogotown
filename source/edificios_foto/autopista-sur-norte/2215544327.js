export const medidas = { ancho: 16.5, fondo: 19, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb8402f, ROJO_LAT = 0xc9543f, JUNTA = 0x8f3024;
  const BLANCO = 0xd3d6d8, VID = 0x56626c, VID_OSC = 0x2b3238;
  const NEGRO = 0x1f2226, AZUL = 0x1d2230, PANEL = 0xdcdcd8;
  const F = 0.6;    // plane of the projecting box and roof fascia
  const R = 2.8;    // recessed wall plane (terrace, right-hand strip, entrance)
  const W = 16.4, D = 18.7, BX = 12.6;
  const Y1 = 3.9, YT = 11.8, YS = 14.2, YR = 15.6, H = 16.1;

  // ---------- massing ----------
  caja(0, W, 0, YR, R, D, 'liso', ROJO);
  caja(0, BX, Y1, YT, F, R, 'liso', ROJO);
  caja(0, W, YS, YR, F, R, 'liso', ROJO);
  caja(0, 0.25, YT, YS, F, F + 0.25, 'liso', ROJO);

  // parapets and roof
  caja(0, W, YR, H, F, F + 0.25, 'liso', ROJO);
  caja(0, W, YR, H, D - 0.25, D, 'liso', ROJO);
  caja(0, 0.25, YR, H, F + 0.25, D - 0.25, 'liso', ROJO);
  caja(W - 0.25, W, YR, H, F + 0.25, D - 0.25, 'liso', ROJO);
  techo(0.25, W - 0.25, F + 0.25, D - 0.25, YR + 0.02, 'concreto', 0x85837e);
  caja(3, 5.2, YR, H - 0.05, 11, 13, 'metal', 0xa5a8aa);
  caja(9.5, 11, YR, H - 0.1, 12, 13.2, 'metal', 0xa5a8aa);

  // lighter right-hand party wall
  pano('der', R, D, 0, YS, W + 0.01, 'liso', ROJO_LAT);
  pano('der', F, D, YS, H, W + 0.01, 'liso', ROJO_LAT);

  // cladding joints
  for (const x of [4.1, 8.2, 12.3]) {
    pano('frente', x, x + 0.025, YS, H, F - 0.01, 'liso', JUNTA);
  }
  for (const x of [4.35, 8.5]) {
    pano('frente', x, x + 0.025, 7.5, 8.85, F - 0.01, 'liso', JUNTA);
  }
  for (const y of [Y1, 8, YT]) {
    pano('frente', BX, W, y, y + 0.025, R - 0.01, 'liso', JUNTA);
    pano('der', R, D, y, y + 0.025, W + 0.02, 'liso', JUNTA);
    pano('izq', R, D, y, y + 0.025, -0.01, 'liso', JUNTA);
  }
  for (const z of [6.8, 10.8, 14.8]) {
    pano('der', z, z + 0.025, 0, H, W + 0.02, 'liso', JUNTA);
    pano('izq', z, z + 0.025, 0, H, -0.01, 'liso', JUNTA);
  }

  // ---------- large glazed bays ----------
  const hojas = (a0, a1, y0) => {
    const n = 9, paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const cx = a0 + paso * (i + 0.5);
      const alto = 0.5 + 0.22 * ((i * 5) % 4) / 3;
      for (let k = -2; k <= 2; k++) {
        const ang = k * 0.42;
        const L = alto * (1 - 0.1 * Math.abs(k));
        const dx = Math.sin(ang), dy = Math.cos(ang), w = 0.035;
        const tx = Math.max(a0, Math.min(a1, cx + dx * L));
        const mx = cx + dx * L * 0.55, my = y0 + dy * L * 0.55;
        cuad([cx, y0, F - 0.04], [mx + dy * w, my - dx * w, F - 0.04],
             [tx, y0 + dy * L, F - 0.04], [mx - dy * w, my + dx * w, F - 0.04],
             'liso', 0x98a3a6);
      }
    }
  };
  const modulo = (a0, a1, y0, y1) => {
    const s = 0.38, yt = y1 - 0.45;
    ventana('frente', a0, a0 + s, y0, yt, F, {vidrio: VID, marco: BLANCO, grosor: 0.06});
    ventana('frente', a0 + s, a1, y0, yt, F, {vidrio: VID, marco: BLANCO, grosor: 0.07});
    ventana('frente', a0, a0 + s, yt, y1, F, {vidrio: VID, marco: BLANCO, grosor: 0.05});
    ventana('frente', a0 + s, a1, yt, y1, F, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 3});
    hojas(a0 + s + 0.12, a1 - 0.12, y0 + 0.07);
    // low louvre in the narrow side light
    for (let i = 0; i < 5; i++) {
      pano('frente', a0 + 0.07, a0 + s - 0.07, y0 + 0.15 + i * 0.13, y0 + 0.2 + i * 0.13, F - 0.04, 'metal', BLANCO);
    }
  };
  // third storey: three bays
  modulo(0.35, 4.35, 8.95, 11.3);
  modulo(4.35, 8.5, 8.95, 11.3);
  modulo(8.5, 12.52, 8.95, 11.3);
  // second storey: two bays, right of the logo
  modulo(4.6, 8.6, 4.8, 7.4);
  modulo(8.6, 12.52, 4.8, 7.4);
  // glazing that turns the corner of the box
  for (const [y0, y1] of [[8.95, 11.3], [4.8, 7.4]]) {
    ventana('der', F + 0.08, R - 0.2, y0, y1 - 0.45, BX, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('der', F + 0.08, R - 0.2, y1 - 0.45, y1, BX, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 2});
  }

  // ---------- window signs ----------
  aviso('frente', 5.35, 8.3, 6.05, 6.7, F - 0.07, 'Hazlo fácil', {fondo: 0x9a7fd1, tinta: 0x1d1830});
  aviso('frente', 9.6, 11.9, 6.32, 6.54, F - 0.07, 'Productos únicos y vigentes', {fondo: 0x353a48, tinta: 0xffffff});
  aviso('frente', 9.9, 11.9, 6.06, 6.3, F - 0.07, 'Pregunta por nuestro', {fondo: 0x8d74c6, tinta: 0xffffff});
  aviso('frente', 10.1, 11.9, 5.82, 6.04, F - 0.07, 'Diseño gratis', {fondo: 0x8d74c6, tinta: 0xffffff});
  aviso('frente', 11.25, 11.7, 6.58, 6.92, F - 0.07, 'α', {fondo: 0xd9573f, tinta: 0xffffff});

  // ---------- ALFA logo ----------
  const L0 = 0.7, L1 = 3.85, M0 = 5.05, M1 = 7.95, g = 0.13;
  const PLATA = 0xd9dbdc;
  caja(L0, L1, M1 - g, M1, F - 0.12, F, 'metal', PLATA);
  caja(L0, L1, M0, M0 + g, F - 0.12, F, 'metal', PLATA);
  caja(L0, L0 + g, M0 + g, M1 - g, F - 0.12, F, 'metal', PLATA);
  caja(L1 - g, L1, M0 + g, M1 - g, F - 0.12, F, 'metal', PLATA);
  const cx = 2.17, cy = 6.87, zl = F - 0.04, NS = 24;
  for (let i = 0; i < NS; i++) {
    const a = i * 2 * Math.PI / NS, b = (i + 1) * 2 * Math.PI / NS;
    const ro = 0.58, ri = 0.29;
    cuad([cx + ro * Math.cos(a), cy + ro * Math.sin(a), zl],
         [cx + ro * Math.cos(b), cy + ro * Math.sin(b), zl],
         [cx + ri * Math.cos(b), cy + ri * Math.sin(b), zl],
         [cx + ri * Math.cos(a), cy + ri * Math.sin(a), zl], 'liso', 0xf2f2f0);
  }
  cuad([2.62, 7.45, zl - 0.005], [2.95, 7.45, zl - 0.005], [2.74, 6.75, zl - 0.005], [2.43, 6.75, zl - 0.005], 'liso', 0xf2f2f0);
  cuad([2.43, 6.75, zl - 0.005], [2.74, 6.75, zl - 0.005], [2.78, 6.29, zl - 0.005], [2.5, 6.29, zl - 0.005], 'liso', 0xf2f2f0);
  cuad([2.5, 6.52, zl - 0.005], [2.96, 6.52, zl - 0.005], [2.96, 6.29, zl - 0.005], [2.5, 6.29, zl - 0.005], 'liso', 0xf2f2f0);
  aviso('frente', 1.2, 3.35, 5.4, 6.05, F - 0.02, 'ALFA', {fondo: ROJO, tinta: 0xf2f2f0});

  // ---------- fourth-storey terrace ----------
  ventana('frente', 0.4, 4.1, YT + 0.03, 13.6, R, {vidrio: VID_OSC, marco: 0x4a4d50, nx: 3});
  ventana('frente', 4.6, 8.9, YT + 0.03, 13.6, R, {vidrio: VID_OSC, marco: 0x4a4d50, nx: 3});
  baranda('frente', 0.25, BX - 0.05, YT, F + 0.08, {alto: 1.2, color: BLANCO, vidrio: 0xa9b7bd, cada: 1.0});
  baranda('izq', F + 0.25, R, YT, 0.08, {alto: 1.2, color: BLANCO, vidrio: 0xa9b7bd, cada: 1.0});
  baranda('der', F + 0.1, R, YT, BX - 0.08, {alto: 1.2, color: BLANCO, vidrio: 0xa9b7bd, cada: 1.0});

  // ---------- ground floor: Comodisimos ----------
  const S = 2.0, YG = 2.45;
  caja(0.05, 5.6, YG, Y1, S, R, 'liso', AZUL);
  caja(0.05, 0.25, 0, YG, S, R, 'liso', AZUL);
  aviso('frente', 0.5, 5.2, 2.62, 3.28, S - 0.02, 'COMODISIMOS', {fondo: AZUL, tinta: 0xf4f4f4});
  const curva = [[1.7, 3.36], [2.1, 3.44], [2.45, 3.62], [2.75, 3.66], [3.05, 3.52], [3.35, 3.56], [3.7, 3.44], [4.2, 3.36]];
  for (let i = 0; i < curva.length - 1; i++) {
    const p = curva[i], q = curva[i + 1];
    cuad([p[0], p[1], S - 0.02], [q[0], q[1], S - 0.02], [q[0], q[1] + 0.045, S - 0.02], [p[0], p[1] + 0.045, S - 0.02], 'liso', 0xf4f4f4);
  }
  ventana('frente', 0.3, 5.5, 0.05, YG, R, {vidrio: VID_OSC, marco: 0x4a4d50, nx: 5});
  // white lattice gates
  const GR = 0xc9ccca, np = 5, gw = 5.3 / np;
  for (let i = 0; i < np; i++) {
    const a = 0.27 + i * gw, b = a + gw - 0.03;
    caja(a, a + 0.07, 0, YG + 0.05, S - 0.08, S, 'metal', GR);
    caja(b - 0.07, b, 0, YG + 0.05, S - 0.08, S, 'metal', GR);
    caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0.08, YG, S - 0.06, S - 0.01, 'metal', GR);
    for (let j = 0; j < 11; j++) {
      const y = 0.08 + j * 0.23, h = (j === 0 || j === 10) ? 0.08 : 0.045;
      caja(a + 0.07, b - 0.07, y, y + h, S - 0.06, S - 0.01, 'metal', GR);
    }
  }

  // ---------- ground floor: Bienvenidos ----------
  caja(5.6, 10, YG, Y1, S, R, 'liso', PANEL);
  caja(9.9, 10, 0, YG, S, R, 'liso', ROJO);
  aviso('frente', 6.05, 7.35, 3.1, 3.65, S - 0.02, '¡Bien', {fondo: PANEL, tinta: 0xd9552f});
  aviso('frente', 7.35, 9.45, 3.1, 3.65, S - 0.02, 'venidos!', {fondo: PANEL, tinta: 0x33363a});
  aviso('frente', 6.15, 9.5, 2.72, 3.05, S - 0.02, 'Un gusto que nos visites.', {fondo: PANEL, tinta: 0x33363a});
  ventana('frente', 5.65, 9.85, 0.05, YG, R, {vidrio: VID_OSC, marco: NEGRO, nx: 4});
  for (const x of [5.6, 7.0, 8.4, 9.82]) {
    caja(x, x + 0.08, 0, YG + 0.05, S - 0.02, S + 0.06, 'metal', NEGRO);
  }
  for (let j = 0; j < 17; j++) {
    const y = 0.06 + j * 0.142;
    caja(5.68, 9.82, y, y + 0.085, S, S + 0.05, 'metal', 0x2b2e32);
  }
  caja(9.6, 9.65, 0.9, 1.4, S - 0.05, S, 'metal', 0x8c8f92);

  // ---------- recessed red wall: small window, entrance, service door ----------
  aviso('frente', 10.25, 10.65, 1.45, 1.95, R - 0.02, 'AVISO', {fondo: 0xe6e6e2, tinta: 0x555555});
  ventana('frente', 10.9, 12.25, 1.25, 2.3, R, {vidrio: VID_OSC, marco: NEGRO, nx: 2});
  ventana('frente', 12.5, 14.75, 0.03, 2.35, R, {vidrio: 0x8f9a9c, marco: 0xb9bcbc, nx: 3});
  aviso('frente', 12.6, 13.2, 1.75, 2.2, R - 0.07, 'ALFA', {fondo: 0xe9e9e6, tinta: 0xc0392b});
  aviso('frente', 13.35, 13.9, 1.6, 2.2, R - 0.07, 'ENTRADA', {fondo: 0xe9e9e6, tinta: 0xc0392b});
  cuad([14.02, 1.15, R - 0.07], [14.25, 1.05, R - 0.07], [14.68, 1.95, R - 0.07], [14.45, 2.05, R - 0.07], 'liso', 0xe9e9e6);
  caja(15.25, 16.1, 0, 2.35, R - 0.05, R, 'metal', NEGRO);
  for (let j = 0; j < 8; j++) {
    pano('frente', 15.35, 16.0, 0.2 + j * 0.26, 0.3 + j * 0.26, R - 0.06, 'metal', 0x3a3e42);
  }

  // ---------- back (inferred) ----------
  for (const y of [4.9, 8.95, 12.6]) {
    rejilla(1.2, 15.2, y, y + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: BLANCO, nx: 3});
    }, {margenX: 0.5, margenY: 0});
  }
  caja(2, 3.1, 0, 2.2, D, D + 0.04, 'metal', 0x4a4d50);
}
