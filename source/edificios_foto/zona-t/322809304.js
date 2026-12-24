export const medidas = { ancho: 24, fondo: 32.5, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24, D = 32.5, ZT = 28;
  const MURO = 0xa79d90, MURO2 = 0x978d80, PLAF = 0xcbc1b6, COL = 0x9b8e7c;
  const OSC = 0x1b2224, MARCO = 0x1d2729, REJA = 0xb9ae98, ORO = 0xc9a64a;
  const SOF = 6.5, GY0 = 8.2, GY1 = 18.7, TOP = 20, ALT = 22;
  const GX0 = 1.1, GX1 = 22.3;

  // ---------- Upper volume ----------
  caja(0, W, SOF, TOP, 0.25, ZT, 'concreto', MURO);
  caja(0, W, SOF, GY0, 0, 0.25, 'concreto', MURO);
  caja(0, W, GY1, TOP, 0, 0.25, 'concreto', MURO);
  caja(0, GX0, GY0, GY1, 0, 0.25, 'concreto', MURO);
  caja(GX1, W, GY0, GY1, 0, 0.25, 'concreto', MURO);
  caja(0.02, W - 0.02, SOF - 0.06, SOF, 0.03, 9, 'liso', PLAF);

  // ---------- Roof: sloped front, flat behind ----------
  const ZR = 3.5;
  caja(0, W, TOP, ALT, ZR, ZT, 'concreto', MURO);
  inclinado(0, W, TOP, 0, ALT, ZR, 'metal', 0x8b8d8b);
  for (const x of [0, W]) {
    cuad([x, ALT, ZR], [x, TOP, ZR], [x, TOP, ZR / 2], [x, TOP, 0], 'concreto', MURO);
  }
  const ry = z => TOP + (ALT - TOP) * z / ZR;
  for (let i = 0; i < 5; i++) {
    const a = 1.4 + i * 4.4;
    inclinado(a, a + 3.0, ry(1.3) + 0.03, 1.3, ry(3.1) + 0.03, 3.1, 'vidrio', 0x2b3538);
    for (let k = 0; k <= 3; k++) {
      inclinado(a + k - 0.04, a + k + 0.04, ry(1.25) + 0.05, 1.25, ry(3.15) + 0.05, 3.15, 'metal', 0x6b6e6d);
    }
  }
  for (let i = 1; i < 12; i++) {
    inclinado(i * 2 - 0.025, i * 2 + 0.025, ry(0.05) + 0.02, 0.05, ry(3.4) + 0.02, 3.4, 'metal', 0x747674);
  }

  // ---------- Curtain wall: 16 columns x 7 rows ----------
  const NX = 16, NY = 7, cw = (GX1 - GX0) / NX, rh = (GY1 - GY0) / NY;
  const tonos = [0x376c70, 0x3f777a, 0x32646a, 0x427b7d, 0x396f75];
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const a = GX0 + i * cw, b = GY0 + j * rh;
      pano('frente', a, a + cw, b, b + rh, 0.2, 'vidrio', tonos[(i * 3 + j * 7 + ((i * j) % 3)) % 5]);
    }
  }
  for (let i = 0; i <= NX; i++) {
    const x = GX0 + i * cw;
    caja(Math.max(GX0, x - 0.035), Math.min(GX1, x + 0.035), GY0, GY1, 0.1, 0.25, 'metal', MARCO);
  }
  for (let j = 0; j <= NY; j++) {
    const y = GY0 + j * rh;
    caja(GX0, GX1, Math.max(GY0, y - 0.03), Math.min(GY1, y + 0.03), 0.11, 0.25, 'metal', MARCO);
  }
  // Awning vents: every third column, every second row
  for (let j = 0; j < NY; j += 2) {
    for (let i = 0; i < NX; i += 3) {
      const a = GX0 + i * cw + 0.035, b = a + cw - 0.07;
      const y1 = GY0 + (j + 1) * rh - 0.03, y0 = y1 - 0.38;
      const claro = (i * 2 + j * 5) % 7 === 0 || (j === 0 && i > 3);
      pano('frente', a, b, y0, y1, 0.17, 'liso', 0x11181a);
      caja(a, b, y0 - 0.05, y0, 0.1, 0.22, 'metal', MARCO);
      inclinado(a, b, y0 + 0.03, -0.14, y1, 0.12, 'vidrio', claro ? 0x7fa3a3 : 0x26393c);
      caja(a, b, y0, y0 + 0.05, -0.16, -0.11, 'metal', MARCO);
      for (const x of [a, b - 0.04]) {
        cuad([x, y1, 0.12], [x, y0 + 0.03, -0.14], [x, y0, 0.12], [x, y0 + 0.19, 0.12], 'metal', MARCO);
      }
    }
  }

  // ---------- Fascia lettering ----------
  aviso('frente', 0.6, 10.6, 6.9, 7.65, -0.02, 'Universidad de Santander', {fondo: MURO, tinta: ORO});
  aviso('frente', 11.2, 13.9, 6.85, 7.9, -0.02, 'UDES', {fondo: MURO, tinta: ORO});
  aviso('frente', 14.4, 22.4, 7.0, 7.6, -0.02, 'CENTRO DE PROYECTOS ESPECIALES.', {fondo: MURO, tinta: 0xe0d6c0});

  // ---------- Lower rear mass ----------
  caja(0, W, 0, SOF, 9, ZT, 'concreto', MURO);
  caja(0, W, 0, SOF, ZT, D, 'concreto', MURO2);
  techo(0.2, W - 0.2, ZT + 0.05, D - 0.2, SOF + 0.03, 'liso', 0x777570);

  // ---------- Left ground volume ----------
  const LX = 6.4, LZ = 1.2;
  caja(0, LX, 0, SOF, LZ, 9, 'concreto', MURO2);
  caja(0, 0.75, 0, SOF, 0.3, LZ, 'concreto', COL);
  ventana('frente', 0.85, LX - 0.05, 3.85, 6.2, LZ, {vidrio: 0x2c3b42, marco: MARCO, nx: 4, ny: 1});
  ventana('der', LZ + 0.05, 8.8, 3.85, 6.2, LX, {vidrio: 0x232c36, marco: MARCO, nx: 5, ny: 1});
  aviso('frente', 1.6, 4.6, 3.05, 3.65, LZ - 0.03, 'UDES', {fondo: MURO2, tinta: ORO});
  caja(0.8, 5.3, 0.45, 2.85, LZ - 0.06, LZ, 'liso', 0xd9dde0);
  aviso('frente', 0.9, 2.7, 2.2, 2.7, LZ - 0.08, 'Universidad de Santander', {fondo: 0xd9dde0, tinta: 0x2c4a7c});
  aviso('frente', 3.7, 5.2, 2.2, 2.7, LZ - 0.08, 'Tecnológica Autónoma', {fondo: 0xd9dde0, tinta: 0x2f7f9a});
  const rombo = (x, y, r, c) => cuad([x - r, y, LZ - 0.08], [x, y + r, LZ - 0.08], [x + r, y, LZ - 0.08], [x, y - r, LZ - 0.08], 'liso', c);
  rombo(2.8, 1.75, 0.4, 0x35527f);
  rombo(3.25, 1.27, 0.4, 0x8fa3b5);
  rombo(2.35, 1.27, 0.4, 0xb4a88f);
  rombo(2.8, 0.85, 0.35, 0x35527f);

  // ---------- Lobby: steps, platform, balcony ----------
  const RX = 18;
  caja(LX, RX, 0, 0.2, 1.45, 9, 'concreto', 0x8f8a82);
  caja(LX, RX, 0.2, 0.4, 1.75, 9, 'concreto', 0x969188);
  caja(LX, RX, 0.4, 0.6, 2.05, 9, 'concreto', 0x9d978e);
  caja(LX, RX, 2.95, 3.7, 3.2, 9, 'concreto', MURO2);
  baranda('frente', LX, RX, 3.7, 3.3, {alto: 1.0, color: 0x4a4640, cada: 0.3});
  for (let i = 0; i < 6; i++) {
    const x = 7.3 + i * 1.95;
    caja(x - 0.2, x + 0.2, 3.7, 4.65, 3.27, 3.32, 'metal', 0x6e675b);
  }
  aviso('frente', 11.7, 13.7, 3.05, 3.6, 3.17, 'UDES', {fondo: MURO2, tinta: ORO});
  caja(LX, RX, 0.6, 2.95, 6, 9, 'liso', 0x3a3632);
  rejilla(LX + 0.3, RX - 0.3, 0.65, 2.85, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6, {vidrio: 0x27343a, marco: 0x5d564b, nx: 2});
  }, {margenX: 0.08, margenY: 0.05});
  rejilla(LX + 0.2, RX - 0.2, 3.75, 6.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 9, {vidrio: 0x323a3a, marco: 0x4b463e, nx: 2});
  }, {margenX: 0.08, margenY: 0.05});

  // ---------- Round columns ----------
  const columna = (cx, cz, r, y0, y1) => {
    const n = 14;
    for (let k = 0; k < n; k++) {
      const t0 = k / n * Math.PI * 2, t1 = (k + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(t0), za = cz + r * Math.sin(t0);
      const xb = cx + r * Math.cos(t1), zb = cz + r * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', COL);
    }
  };
  columna(5.9, 0.85, 0.47, 0, SOF);
  columna(11.9, 0.85, 0.47, 0, SOF);
  columna(18.1, 0.85, 0.47, 0, SOF);
  columna(13.2, 6.2, 0.42, 3.7, SOF);

  // ---------- Ornamental gates ----------
  const gz = 2.15, gy0 = 0.6, gy1 = 2.92;
  const reja = (a, b) => {
    for (const y of [gy0 + 0.05, gy0 + 0.62, gy0 + 1.6, gy1 - 0.06]) {
      caja(a, b, y - 0.03, y + 0.03, gz, gz + 0.05, 'metal', REJA);
    }
    const n = Math.round((b - a) / 0.2), s = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + i * s, g = i % 7 === 0 ? 0.04 : 0.016;
      caja(Math.max(a, x - g), Math.min(b, x + g), gy0, gy1, gz, gz + 0.04, 'metal', REJA);
    }
    const m = Math.round((b - a) / 0.7), t = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const x = a + (i + 0.5) * t, y = gy0 + (i % 2 ? 1.25 : 0.98), h = 0.27, w = 0.22;
      caja(x - w, x + w, y + h - 0.025, y + h + 0.025, gz - 0.03, gz + 0.02, 'metal', REJA);
      caja(x - w, x + w, y - h - 0.025, y - h + 0.025, gz - 0.03, gz + 0.02, 'metal', REJA);
      caja(x - w, x - w + 0.045, y - h, y + h, gz - 0.03, gz + 0.02, 'metal', REJA);
      caja(x + w - 0.045, x + w, y - h, y + h, gz - 0.03, gz + 0.02, 'metal', REJA);
      if (i % 2 === 0) caja(x - 0.17, x + 0.17, gy0 + 0.68, gy0 + 0.8, gz - 0.03, gz + 0.02, 'metal', ORO);
    }
  };
  reja(LX, 11.85);
  reja(11.95, RX);
  aviso('frente', 9.0, 9.5, 1.95, 2.3, gz - 0.05, 'UDES', {fondo: 0x5fa9c4, tinta: 0xffffff});

  // ---------- Parking entrance ----------
  caja(RX, 18.4, 0, SOF, 1.3, 9, 'concreto', MURO2);
  caja(23.45, W, 0, SOF, 0.15, 9, 'concreto', MURO2);
  caja(18.4, 23.45, 2.95, SOF, 5, 9, 'concreto', MURO2);
  ventana('frente', 18.8, 20.8, 4.5, 6.0, 5, {vidrio: 0x20292d, marco: MARCO, nx: 2});
  aviso('frente', 19.3, 20.7, 3.0, 3.3, 4.97, '80-35', {fondo: MURO2, tinta: 0x25221e});
  pano('frente', 18.4, 23.45, 0, 2.95, 8.96, 'liso', 0x201f1e);
  caja(21.6, 23.45, 0, 1.1, 8.8, 9, 'liso', 0x64783a);
  // Green sign fixed to the column and the right pier
  const VERDE = 0x9cbd35;
  caja(17.8, 23.98, 3.1, 4.25, 0.16, 0.4, 'liso', VERDE);
  aviso('frente', 17.95, 19.4, 3.72, 4.1, 0.14, 'SALIDA', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 19.5, 21.6, 3.66, 4.2, 0.14, 'Ⓟ parking', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 21.7, 23.2, 3.72, 4.1, 0.14, 'ENTRADA', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 17.95, 23.2, 3.16, 3.6, 0.14, 'PARQUEADERO PÚBLICO   24 HORAS', {fondo: VERDE, tinta: 0xffffff});
  // Tariff board on the column
  caja(18.0, 18.65, 1.2, 2.5, 0.3, 0.45, 'liso', 0x2f6f73);
  aviso('frente', 18.03, 18.62, 1.9, 2.45, 0.28, 'PARKING', {fondo: 0x2f6f73, tinta: 0xffffff});
  aviso('frente', 18.03, 18.62, 1.25, 1.85, 0.28, '24 HORAS', {fondo: VERDE, tinta: 0xffffff});

  // ---------- Side party walls: subtle joints ----------
  for (const y of [SOF, 10, 13.4, 16.8, TOP]) {
    pano('der', 0.3, ZT - 0.1, y - 0.02, y + 0.02, W - 0.001 + 0.001, 'liso', 0x8f867a);
    pano('izq', 0.3, ZT - 0.1, y - 0.02, y + 0.02, 0, 'liso', 0x8f867a);
  }

  // ---------- Back facade ----------
  rejilla(1.2, W - 1.2, 7.2, 19.6, 7, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: 0x3a686c, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.7});
  rejilla(1.2, W - 1.2, 3.5, 6.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07 + 0.0, {vidrio: 0x3a5658, marco: MARCO, nx: 2, saliente: 0.07});
  }, {margenX: 0.6, margenY: 0.4});

  // ---------- Flat roof finish ----------
  techo(0.25, W - 0.25, ZR + 0.25, ZT - 0.25, ALT - 0.001 + 0.001, 'liso', 0x85837d);
}
