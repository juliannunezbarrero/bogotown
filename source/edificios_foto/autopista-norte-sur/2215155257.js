export const medidas = { ancho: 33.3, fondo: 30.4, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e8, BLANCO2 = 0xd5d6d9, ROJO = 0xc4242b, ROJO2 = 0xd0353a;
  const GRIS = 0x3a3c44, NEGRO = 0x17181b, AMAR = 0xeab02c, VID = 0x8fa09f, VOSC = 0x2a3236;
  const XL = 15.55, XR = 33.15, ZU = 3.2, ZG = 4.8, ZE = 7.6, ZB = 20.9;
  const YS = 3.7, YR = 8.4;

  // half dome (helmet) made of vertical strips, facing the street
  const casco = (cx, y0, rx, ry, z, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = -1 + 2 * i / n, b = -1 + 2 * (i + 1) / n;
      const ya = y0 + 0.01 + ry * Math.sqrt(Math.max(0, 1 - a * a));
      const yb = y0 + 0.01 + ry * Math.sqrt(Math.max(0, 1 - b * b));
      cuad([cx + a * rx, y0, z], [cx + b * rx, y0, z], [cx + b * rx, yb, z], [cx + a * rx, ya, z], 'liso', col);
    }
  };

  // ---------- MASSING ----------
  caja(XL, 21.8, 0, YS, ZG, ZB, 'liso', BLANCO);
  caja(21.8, 27.4, 0, YS, ZE, ZB, 'liso', BLANCO2);
  caja(27.4, XR, 0, YS, ZG, ZB, 'liso', BLANCO);
  caja(XL, XR, YS, YR, ZU, ZB, 'liso', BLANCO);
  // soffits of the overhang and of the entrance recess
  cuad([XL, YS - 0.01, ZU], [XR, YS - 0.01, ZU], [XR, YS - 0.01, ZG], [XL, YS - 0.01, ZG], 'liso', 0xc3c5c9);
  cuad([21.8, YS - 0.01, ZG], [27.4, YS - 0.01, ZG], [27.4, YS - 0.01, ZE], [21.8, YS - 0.01, ZE], 'liso', 0xb4b6ba);

  // ---------- MAIN ROOF ----------
  techo(XL + 0.2, XR - 0.2, ZU + 0.2, ZB - 0.2, YR + 0.02, 'concreto', 0x8c8d8c);
  caja(XL, XL + 0.2, YR, 8.7, ZU, ZB, 'liso', BLANCO2);
  caja(XR - 0.2, XR, YR, 8.7, ZU, ZB, 'liso', BLANCO2);
  caja(XL + 0.2, XR - 0.2, YR, 8.7, ZB - 0.2, ZB, 'liso', BLANCO2);
  caja(XL + 0.2, XR - 0.2, YR, 8.75, ZU, ZU + 0.2, 'liso', BLANCO2);
  for (let i = 0; i < 3; i++) {
    const x = 18.2 + i * 5;
    caja(x, x + 2.2, YR, YR + 0.25, 9, 15, 'metal', 0x9a9d9f);
    techo(x + 0.12, x + 2.08, 9.12, 14.88, YR + 0.27, 'vidrio', 0x9fb2b8);
  }

  // ---------- REAR WAREHOUSE WING ----------
  const bx0 = 0.5, bx1 = 33.2, bz0 = ZB, bz1 = 30.3, zm = 25.6;
  caja(bx0, bx1, 0, 5.5, bz0, bz1, 'liso', 0xcfcfcd);
  inclinado(bx0, bx1, 5.5, bz0, 6.8, zm, 'metal', 0x92969a);
  inclinado(bx0, bx1, 6.8, zm, 5.5, bz1, 'metal', 0x92969a);
  for (const x of [bx0, bx1])
    cuad([x, 5.5, bz0], [x, 5.5, zm], [x, 5.5, bz1], [x, 6.8, zm], 'liso', 0xcfcfcd);
  for (let i = 0; i < 7; i++) {
    const x = 1.8 + i * 4.5;
    ventana('fondo', x, x + 2.8, 3.6, 4.7, bz1, {vidrio: VID, marco: GRIS, nx: 3, saliente: 0.04});
  }
  ventana('frente', 2.5, 6, 3.4, 4.6, bz0, {vidrio: VID, marco: GRIS, nx: 3, saliente: 0.04});
  ventana('frente', 9, 12.5, 3.4, 4.6, bz0, {vidrio: VID, marco: GRIS, nx: 3, saliente: 0.04});
  for (let i = 0; i < 3; i++) {
    const x = 18 + i * 5;
    ventana('fondo', x, x + 2.4, 6.9, 8, ZB, {vidrio: VID, marco: GRIS, nx: 2, saliente: 0.04});
  }

  // ---------- RED FASCIA ----------
  const F = 2.95;
  caja(15.45, 33.25, 6.75, 8.8, F, ZU, 'liso', ROJO);
  caja(15.45, 33.25, 8.8, 8.85, F, ZU + 0.05, 'metal', 0x9b9da0);
  cuad([15.45, 6.745, F], [33.25, 6.745, F], [33.25, 6.745, ZU], [15.45, 6.745, ZU], 'liso', 0x5e1518);
  for (let i = 1; i < 8; i++) {
    const x = 15.45 + i * 2.225;
    pano('frente', x - 0.008, x + 0.008, 6.75, 8.8, F - 0.006, 'liso', 0xa91f26);
  }
  aviso('frente', 16.0, 18.25, 7.98, 8.5, F - 0.02, 'Ferretería', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 21.2, 24.35, 7.8, 8.6, F - 0.02, 'disensa', {fondo: ROJO, tinta: 0xffffff});
  casco(24.08, 8.36, 0.3, 0.3, F - 0.05, AMAR);
  pano('frente', 23.72, 24.42, 8.32, 8.38, F - 0.05, 'liso', 0xd99a1f);
  aviso('frente', 24.55, 26.5, 7.8, 8.65, F - 0.02, 'MAX', {fondo: ROJO, tinta: 0x33343b});
  cuad([26.63, 8.08, F - 0.05], [26.77, 8.08, F - 0.05], [26.83, 8.62, F - 0.05], [26.57, 8.62, F - 0.05], 'liso', AMAR);
  caja(26.61, 26.79, 7.86, 8.01, F - 0.06, F, 'liso', AMAR);
  aviso('frente', 21.45, 24.1, 7.05, 7.5, F - 0.02, 'un miembro de', {fondo: ROJO, tinta: 0xffffff});
  // Holcim symbol: two interlocked hooks
  const H = F - 0.03;
  pano('frente', 24.2, 24.29, 7.1, 7.36, H, 'liso', 0xffffff);
  pano('frente', 24.2, 24.45, 7.05, 7.14, H, 'liso', 0xffffff);
  pano('frente', 24.37, 24.45, 7.14, 7.5, H, 'liso', 0xffffff);
  pano('frente', 24.45, 24.65, 7.44, 7.53, H, 'liso', 0xffffff);
  pano('frente', 24.57, 24.65, 7.23, 7.44, H, 'liso', 0xffffff);
  aviso('frente', 24.75, 26.5, 7.05, 7.55, F - 0.02, 'HOLCIM', {fondo: ROJO, tinta: 0xffffff});
  // dark block with the "a" logo and its stepped left edge
  caja(31.8, 33.25, 7.65, 8.8, F - 0.04, F, 'liso', GRIS);
  caja(31.55, 31.8, 8.4, 8.6, F - 0.04, F, 'liso', GRIS);
  caja(31.55, 31.8, 7.88, 8.12, F - 0.04, F, 'liso', GRIS);
  aviso('frente', 32.1, 32.95, 7.75, 8.5, F - 0.055, 'a', {fondo: GRIS, tinta: 0xffffff});
  casco(32.53, 8.32, 0.3, 0.3, F - 0.08, AMAR);
  pano('frente', 32.17, 32.87, 8.27, 8.33, F - 0.08, 'liso', 0xd99a1f);

  // ---------- UPPER FLOOR WINDOWS ----------
  const uy0 = 4.5, uy1 = 6.73, mo = 0x2b2f33;
  const izq = [16.3, 17.45, 19.0, 22.2, 23.35, 24.52];
  for (let i = 0; i < izq.length - 1; i++)
    ventana('frente', izq[i], izq[i + 1], uy0, uy1, ZU, {vidrio: i === 2 ? VOSC : VID, marco: mo, grosor: 0.045, saliente: 0.05});
  const der = [24.72, 29.9, 31.05, 32.45];
  for (let i = 0; i < der.length - 1; i++)
    ventana('frente', der[i], der[i + 1], uy0, uy1, ZU, {vidrio: VID, marco: mo, grosor: 0.045, saliente: 0.05});
  caja(16.25, 24.57, uy0 - 0.06, uy0, ZU - 0.08, ZU, 'metal', mo);
  caja(24.67, 32.5, uy0 - 0.06, uy0, ZU - 0.08, ZU, 'metal', mo);
  // low dark strip behind the blinds
  pano('frente', 22.25, 23.3, uy0 + 0.05, uy0 + 0.3, ZU - 0.03, 'vidrio', VOSC);

  // LED screen: three product cans
  const S = ZU - 0.035;
  pano('frente', 19.08, 22.12, uy0 + 0.05, uy1 - 0.05, S, 'liso', 0x20232d);
  for (const [a, b, k] of [[19.18, 20.02, 0], [20.25, 21.0, 1], [21.22, 22.02, 0]]) {
    const cuerpo = k ? 0x353a49 : 0xc8322f;
    pano('frente', a, b, 4.6, 6.5, S - 0.01, 'liso', cuerpo);
    pano('frente', a, b, 6.15, 6.5, S - 0.02, 'liso', 0xb9c3e6);
    pano('frente', a, b, 4.95, 5.35, S - 0.02, 'liso', 0xaab6e0);
    for (let j = 0; j < 3; j++)
      pano('frente', a, b, 6.2 + j * 0.1, 6.23 + j * 0.1, S - 0.025, 'liso', 0x6c79b5);
    if (k) {
      pano('frente', a + 0.05, b - 0.05, 5.75, 5.95, S - 0.02, 'liso', 0xd8432f);
      casco(20.62, 5.08, 0.18, 0.16, S - 0.03, 0x2c3350);
    }
  }
  aviso('frente', 19.22, 19.98, 5.65, 5.95, S - 0.02, 'disensa', {fondo: 0xc8322f, tinta: 0xffffff});
  pano('frente', 19.25, 19.95, 5.45, 5.57, S - 0.02, 'liso', AMAR);
  casco(21.62, 5.78, 0.3, 0.3, S - 0.03, AMAR);
  pano('frente', 21.32, 21.92, 5.55, 5.77, S - 0.03, 'liso', 0x292b38);

  // Poster: laptop, red blob and texts
  const P = 0xbccaca, Q = ZU - 0.035;
  pano('frente', 24.78, 29.85, uy0 + 0.05, uy1 - 0.05, Q, 'liso', P);
  for (let i = 0; i < 8; i++) {
    const g = t => 0.12 + 0.62 * (0.5 + 0.5 * Math.cos(Math.PI * t));
    cuad([24.78 + i * 0.125, uy1 - 0.05 - g(i / 8), Q - 0.01], [24.78 + (i + 1) * 0.125, uy1 - 0.05 - g((i + 1) / 8), Q - 0.01],
      [24.78 + (i + 1) * 0.125, uy1 - 0.05, Q - 0.01], [24.78 + i * 0.125, uy1 - 0.05, Q - 0.01], 'liso', 0xb9343a);
  }
  pano('frente', 25.0, 26.65, 4.98, 6.05, Q - 0.015, 'liso', 0x2c3036);
  pano('frente', 25.07, 26.58, 5.05, 5.98, Q - 0.02, 'liso', 0xdbe4e4);
  pano('frente', 24.88, 26.78, 4.88, 4.97, Q - 0.015, 'liso', 0x7b8588);
  pano('frente', 25.2, 25.62, 5.25, 5.72, Q - 0.025, 'liso', 0xf3f5f5);
  pano('frente', 25.2, 25.62, 5.32, 5.52, Q - 0.03, 'liso', 0x4ba3b5);
  pano('frente', 25.95, 26.4, 5.35, 5.45, Q - 0.025, 'liso', 0xe6c53a);
  for (let i = 0; i < 3; i++)
    pano('frente', 25.85, 26.45, 5.58 + i * 0.1, 5.61 + i * 0.1, Q - 0.025, 'liso', 0x8b9698);
  pano('frente', 26.84, 26.9, 5.3, 6.05, Q - 0.015, 'liso', 0xe6d23a);
  aviso('frente', 26.95, 28.85, 5.93, 6.13, Q - 0.015, 'Ahora puedes hacer', {fondo: P, tinta: 0xb3262d});
  aviso('frente', 26.95, 28.9, 5.72, 5.92, Q - 0.015, 'tus pedidos desde la', {fondo: P, tinta: 0xb3262d});
  aviso('frente', 26.95, 28.5, 5.48, 5.71, Q - 0.015, 'comodidad', {fondo: 0x2f3338, tinta: 0xffffff});
  aviso('frente', 26.95, 28.35, 5.23, 5.46, Q - 0.015, 'de tu casa', {fondo: P, tinta: 0xb3262d});
  aviso('frente', 26.95, 29.75, 4.9, 5.15, Q - 0.015, 'www.tiendadisensa.com', {fondo: P, tinta: 0xb3262d});
  casco(29.35, 5.78, 0.27, 0.3, Q - 0.012, 0xb3262d);
  casco(29.35, 5.78, 0.2, 0.22, Q - 0.018, P);
  aviso('frente', 28.92, 29.8, 5.33, 5.82, Q - 0.024, '24/7', {fondo: P, tinta: 0xb3262d});

  // ---------- GROUND FLOOR ----------
  // left shop window
  ventana('frente', 16.2, 21.05, 0.2, 3.3, ZG, {vidrio: 0x2b3439, marco: NEGRO, nx: 3, grosor: 0.06});
  // blue and white stock visible in the display, printed low on the glass
  for (const x of [18.3, 19.8])
    for (let j = 0; j < 4; j++) {
      pano('frente', x, x + 1.0, 0.42 + j * 0.4, 0.62 + j * 0.4, ZG - 0.03, 'liso', j % 2 ? 0x6d9fae : 0x44799c);
      pano('frente', x, x + 1.0, 0.37 + j * 0.4, 0.42 + j * 0.4, ZG - 0.03, 'liso', 0xb9c1c2);
    }
  aviso('frente', 21.12, 21.34, 2.35, 2.65, ZG - 0.02, 'P', {fondo: 0xc4242b, tinta: 0xffffff});
  // piers
  caja(21.38, 21.8, 0, YS, ZG - 0.12, ZG, 'liso', BLANCO);
  caja(27.4, 27.75, 0, YS, ZG - 0.12, ZG, 'liso', BLANCO);
  caja(27.95, 28.15, 0, YS, ZG - 0.06, ZG, 'liso', BLANCO2);
  caja(32.55, XR, 0, YS, ZG - 0.1, ZG, 'liso', BLANCO);
  // small yellow notices
  aviso('frente', 21.4, 21.78, 3.2, 3.42, ZG - 0.14, 'disensa', {fondo: AMAR, tinta: 0x222222});
  pano('frente', 21.4, 21.78, 2.8, 3.1, ZG - 0.14, 'liso', 0xd7d9dc);
  // details on the entrance side wall
  pano('der', 5.7, 6.0, 1.35, 2.2, 21.82, 'liso', 0x53585c);
  pano('der', 6.0, 6.6, 0.55, 0.85, 21.82, 'metal', 0x202225);
  // recessed entrance
  ventana('frente', 21.9, 23.45, 0.05, 3.3, ZE, {vidrio: 0x75827f, marco: 0xe2e4e4, nx: 2, grosor: 0.09});
  ventana('frente', 23.5, 27.3, 0.05, 3.3, ZE, {vidrio: 0x23282b, marco: NEGRO, nx: 3, grosor: 0.06});
  caja(23.5, 27.3, 2.55, 2.63, ZE - 0.08, ZE, 'metal', NEGRO);
  aviso('frente', 26.4, 27.1, 2.68, 3.15, ZE - 0.09, 'Oferta', {fondo: 0xc4242b, tinta: 0xf4d04a});
  caja(21.8, 27.4, 0, 0.06, ZG, ZE, 'concreto', 0xa39d92);
  // right shop window
  ventana('frente', 28.2, 32.5, 0.2, 3.35, ZG, {vidrio: 0x66756f, marco: mo, nx: 3, grosor: 0.06});
  pano('frente', 28.28, 32.42, 2.35, 2.75, ZG - 0.03, 'liso', 0xa7b1ac);
  aviso('frente', 30.55, 31.05, 3.0, 3.25, ZG - 0.07, 'disensa', {fondo: AMAR, tinta: 0x222222});

  // ---------- BOUNDARY WALLS ----------
  caja(15.45, 15.65, 0, 3.65, 0.6, ZG, 'liso', BLANCO2);
  aviso('der', 1.0, 3.9, 1.65, 3.4, 15.67, 'NUESTROS ALIADOS COMERCIALES', {fondo: 0xe4e4e6, tinta: 0xb3262d});
  caja(33.0, 33.2, 0, 1.45, 2.62, ZG, 'liso', BLANCO2);

  // ---------- FRONT WALLS, FENCES AND SIGNS ----------
  const reja = (a0, a1, z) => {
    caja(a0, a1, 0, 1.45, z, z + 0.2, 'liso', BLANCO);
    const zc = z + 0.1;
    caja(a0, a1, 1.58, 1.64, zc - 0.02, zc + 0.02, 'metal', NEGRO);
    caja(a0, a1, 2.58, 2.64, zc - 0.02, zc + 0.02, 'metal', NEGRO);
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.025, x + 0.025, 1.45, 2.85, zc - 0.025, zc + 0.025, 'metal', NEGRO);
    }
  };
  reja(15.65, 19.4, 0.62);
  reja(25.5, 33.2, 2.42);

  // left signs
  caja(16.1, 19.15, 1.88, 2.42, 0.6, 0.7, 'liso', ROJO2);
  aviso('frente', 16.15, 16.55, 1.93, 2.37, 0.58, 'P', {fondo: 0xffffff, tinta: ROJO2});
  aviso('frente', 16.6, 18.6, 1.9, 2.4, 0.58, 'Parqueadero clientes', {fondo: ROJO2, tinta: 0xffffff});
  pano('frente', 18.65, 18.88, 2.12, 2.18, 0.58, 'liso', 0xffffff);
  cuad([18.86, 2.03, 0.58], [19.05, 2.15, 0.58], [18.86, 2.27, 0.58], [18.9, 2.15, 0.58], 'liso', 0xffffff);
  const li = [['Pinturas', ROJO2], ['Pegantes', 0x4a4c55], ['Estucos', ROJO2]];
  for (let i = 0; i < 3; i++)
    aviso('frente', 15.8 + i * 1.17, 15.8 + (i + 1) * 1.17, 0.8, 1.3, 0.59, li[i][0], {fondo: li[i][1], tinta: 0xffffff});

  // right signs
  const arriba = ['Cerámica', 'Cemento', 'Iluminación'], abajo = ['Masillas', 'PVC', 'Tejas'];
  const sx = [26.3, 28.6, 30.75, 33.15];
  caja(26.3, 33.15, 1.88, 2.42, 2.4, 2.5, 'liso', GRIS);
  for (let i = 0; i < 3; i++) {
    const col = i === 1 ? 0x4a4c55 : ROJO2;
    aviso('frente', sx[i], sx[i + 1], 1.88, 2.42, 2.38, arriba[i], {fondo: col, tinta: 0xffffff});
    aviso('frente', sx[i], sx[i + 1], 0.8, 1.32, 2.39, abajo[i], {fondo: col, tinta: 0xffffff});
  }
  // PARE signs on the fence ends
  const pare = (cx, cy, z) => {
    const r = 0.22, k = 0.092;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], 'liso', 0xc9202a);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], 'liso', 0xc9202a);
    aviso('frente', cx - r, cx + r, cy - k, cy + k, z, 'PARE', {fondo: 0xc9202a, tinta: 0xffffff});
  };
  pare(19.2, 2.62, 0.67);
  pare(25.85, 2.55, 2.47);
  pano('frente', 25.65, 26.1, 1.9, 2.28, 2.47, 'liso', 0xe4e4e6);
  pano('frente', 25.65, 25.86, 1.9, 2.28, 2.46, 'liso', 0xc9202a);

  // open gate leaf, folded inwards beside the right wall
  caja(25.42, 25.5, 0, 2.85, 2.42, 2.5, 'metal', NEGRO);
  caja(25.42, 25.5, 0, 2.85, 4.5, 4.58, 'metal', NEGRO);
  for (const y of [0.1, 1.4, 2.72])
    caja(25.44, 25.48, y, y + 0.06, 2.5, 4.5, 'metal', NEGRO);
  for (let i = 1; i < 13; i++) {
    const z = 2.5 + i * 2 / 13;
    caja(25.445, 25.475, 0.1, 2.78, z - 0.015, z + 0.015, 'metal', NEGRO);
  }
}
