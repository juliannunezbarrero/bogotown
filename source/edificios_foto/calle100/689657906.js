export const medidas = { ancho: 43.1, fondo: 85.7, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8e91, GRISL = 0x9a9c9d, OSC = 0x4b4e52, JUNTA = 0x44474a;
  const ROJO = 0xc9202a, ROJO2 = 0x86151c, BLANCO = 0xf0f0ee;
  const VID = 0x2c4c58, MARCO = 0xb8bcbd, REJA = 0x7d959c;
  const H = 5.95, HT = 5.5, HP = 7.0, ZF = 1.2, ZM = 1.6, ZP = 0.6, ZB = 64.7;
  const PX0 = 23.1, PX1 = 36.1, OX0 = 24.1, OX1 = 35.1;
  const FILAS = [1.05, 2.4, 3.75, 5.05];
  // slightly oblique side walls
  const xl = z => 17.1 + 0.0168 * z;
  const xr = z => 41.6 + 0.0216 * z;
  const ladoI = (z0, z1, y0, y1, o, m, c) =>
    cuad([xl(z0) - o, y0, z0], [xl(z1) - o, y0, z1], [xl(z1) - o, y1, z1], [xl(z0) - o, y1, z0], m, c);
  const ladoD = (z0, z1, y0, y1, o, m, c) =>
    cuad([xr(z0) + o, y0, z0], [xr(z1) + o, y0, z1], [xr(z1) + o, y1, z1], [xr(z0) + o, y1, z0], m, c);

  // ---------- main volume ----------
  ladoI(ZM, ZB, 0, H, 0, 'liso', GRIS);
  ladoD(ZM, ZB, 0, H, 0, 'liso', GRISL);
  pano('fondo', xl(ZB), xr(ZB), 0, H, ZB, 'concreto', GRISL);
  pano('frente', PX0 - 0.1, PX1 + 0.1, 0, H, ZM, 'liso', OSC);
  cuad([xl(ZM), HT, ZM], [xr(ZM), HT, ZM], [xr(ZB), HT, ZB], [xl(ZB), HT, ZB], 'metal', 0x9b9d9c);
  // front walls on both sides of the portal
  caja(xl(ZF), PX0 + 0.1, 0, H, ZF, ZM + 0.05, 'liso', GRIS);
  caja(PX1 - 0.1, xr(ZF), 0, H, ZF, ZM + 0.05, 'liso', GRISL);
  // parapets
  const e = 0.3;
  cuad([xl(ZM), H, ZM], [xl(ZM) + e, H, ZM], [xl(ZB) + e, H, ZB], [xl(ZB), H, ZB], 'metal', 0x77797b);
  cuad([xl(ZM) + e, HT, ZM], [xl(ZB) + e, HT, ZB], [xl(ZB) + e, H, ZB], [xl(ZM) + e, H, ZM], 'liso', GRIS);
  cuad([xr(ZM) - e, H, ZM], [xr(ZM), H, ZM], [xr(ZB), H, ZB], [xr(ZB) - e, H, ZB], 'metal', 0x77797b);
  cuad([xr(ZM) - e, HT, ZM], [xr(ZB) - e, HT, ZB], [xr(ZB) - e, H, ZB], [xr(ZM) - e, H, ZM], 'liso', GRIS);
  caja(xl(ZB), xr(ZB) - 0.02, HT - 0.1, H, ZB - e, ZB, 'liso', GRIS);

  // window with transom and horizontal security bars, on the front
  const vitrina = (a0, a1, y0, yt, y1, p, n) => {
    ventana('frente', a0, a1, y0, yt, p, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
    ventana('frente', a0, a1, yt, y1, p, { vidrio: 0x20323b, marco: MARCO, nx: n, ny: 1 });
    for (let y = y0 + 0.17; y < yt - 0.08; y += 0.17) pano('frente', a0 + 0.05, a1 - 0.05, y, y + 0.025, p - 0.035, 'metal', REJA);
    pano('frente', a0 + 0.05, a1 - 0.05, (yt + y1) / 2 - 0.012, (yt + y1) / 2 + 0.012, p - 0.035, 'metal', REJA);
  };
  const jv = (x, y0, y1, p, c) => pano('frente', x - 0.015, x + 0.015, y0, y1, p, 'liso', c);
  const jh = (x0, x1, y, p, c) => pano('frente', x0, x1, y - 0.015, y + 0.015, p, 'liso', c);

  // ---------- left grey wing ----------
  const L0 = xl(ZF), LW0 = 18.25, LW1 = 22.2;
  pano('frente', L0, LW0, 0, 1.05, ZF - 0.015, 'liso', OSC);
  pano('frente', LW1, PX0, 0, 1.05, ZF - 0.015, 'liso', OSC);
  pano('frente', LW0, LW1, 0, 0.3, ZF - 0.015, 'liso', OSC);
  vitrina(LW0, LW1, 0.3, 2.25, 2.65, ZF - 0.01, 5);
  jh(L0, PX0, 5.05, ZF - 0.02, JUNTA);
  jh(L0, PX0, 3.75, ZF - 0.02, JUNTA);
  jh(L0, PX0, 2.75, ZF - 0.02, JUNTA);
  for (let i = 1; i < 7; i++) jv(L0 + (PX0 - L0) * i / 7, 2.75, H, ZF - 0.02, JUNTA);
  jh(L0, LW0, 1.9, ZF - 0.02, JUNTA);

  // ---------- right grey wing + red corner ----------
  const RG = 40.15, RX = xr(ZF);
  pano('frente', PX1, RX, 0, 1.05, ZF - 0.015, 'liso', OSC);
  pano('frente', RG, RX, 1.05, H, ZF - 0.015, 'liso', ROJO);
  for (const y of FILAS) {
    jh(PX1, RG, y, ZF - 0.025, JUNTA);
    jh(RG, RX, y, ZF - 0.025, ROJO2);
  }
  for (let i = 1; i <= 5; i++) jv(PX1 + (RG - PX1) * i / 5, 1.05, H, ZF - 0.025, JUNTA);
  jv(RG + 0.48, 1.05, H, ZF - 0.025, ROJO2);
  for (let i = 1; i < 4; i++) jv(PX1 + (RX - PX1) * i / 4, 0, 1.05, ZF - 0.025, 0x36393c);

  // ---------- red portal ----------
  caja(PX0, PX1, 5.05, HP, ZP, 2.0, 'liso', ROJO);
  caja(PX0, OX0, 0, 5.05, ZP, 2.0, 'liso', ROJO);
  caja(OX1, PX1, 0, 5.05, ZP, 2.0, 'liso', ROJO);
  caja(PX0 - 0.04, OX0 + 0.04, 0, 0.12, ZP - 0.05, 1.9, 'liso', ROJO2);
  caja(OX1 - 0.04, PX1 + 0.04, 0, 0.12, ZP - 0.05, 1.9, 'liso', ROJO2);
  for (const y of FILAS) {
    jh(PX0, OX0, y, ZP - 0.01, ROJO2);
    jh(OX1, PX1, y, ZP - 0.01, ROJO2);
    pano('izq', ZP, ZF, y - 0.015, y + 0.015, PX0 - 0.01, 'liso', ROJO2);
    pano('der', ZP, ZF, y - 0.015, y + 0.015, PX1 + 0.01, 'liso', ROJO2);
  }
  jv(OX0, 5.05, HP, ZP - 0.01, 0xb01b24);
  jv(OX1, 5.05, HP, ZP - 0.01, 0xb01b24);
  caja(PX0 - 0.03, PX1 + 0.03, HP, HP + 0.05, ZP - 0.03, 2.03, 'metal', 0xa81a22);
  // soffit downlights
  for (let i = 0; i < 6; i++) caja(25 + i * 1.83, 25.2 + i * 1.83, 5.0, 5.06, 0.9, 1.1, 'metal', BLANCO);

  // wooden louvres in the recess
  pano('frente', OX0, OX1, 2.85, 5.05, ZM - 0.02, 'liso', 0x241d1b);
  for (let i = 0; i < 17; i++) {
    const y = 2.9 + i * 0.126;
    caja(OX0, OX1, y, y + 0.055, 1.36, ZM - 0.01, 'liso', i % 3 === 1 ? 0x6a4e41 : 0x513c33);
  }
  for (let i = 1; i < 9; i++) {
    const x = OX0 + (OX1 - OX0) * i / 9;
    caja(x - 0.03, x + 0.03, 2.86, 5.05, 1.42, ZM - 0.01, 'liso', 0x2e2522);
  }
  caja(OX0, OX1, 2.62, 2.86, 1.34, ZM, 'liso', 0xaaa69b);

  // ground floor under the portal
  const P = ZM - 0.02;
  caja(29.2, 30.05, 0, 2.62, 1.3, ZM, 'liso', 0x5b5d61);
  vitrina(30.05, OX1, 0.2, 2.15, 2.6, P, 5);
  caja(30.05, OX1, 0, 0.2, 1.48, ZM, 'liso', OSC);
  vitrina(OX0, 25.9, 0.2, 2.15, 2.6, P, 3);
  caja(OX0, 25.9, 0, 0.2, 1.48, ZM, 'liso', OSC);
  // entrance
  pano('frente', 25.9, 27.35, 0, 2.15, P, 'vidrio', 0x15191c);
  caja(25.88, 25.96, 0, 2.6, 1.46, ZM, 'metal', MARCO);
  caja(27.3, 27.38, 0, 2.6, 1.46, ZM, 'metal', MARCO);
  ventana('frente', 25.9, 29.2, 2.15, 2.6, P, { vidrio: 0x20323b, marco: MARCO, nx: 4, ny: 1 });
  vitrina(27.38, 29.2, 0.1, 2.1, 2.15 + 0.4, P, 2);
  // promotional banners
  caja(27.42, 28.24, 0.3, 2.4, 1.42, 1.56, 'liso', 0x3f8a35);
  aviso('frente', 27.44, 28.22, 1.65, 2.35, 1.41, '%20', { fondo: 0x4f9a3a, tinta: 0xffffff });
  pano('frente', 27.5, 28.16, 1.0, 1.55, 1.41, 'liso', 0xb8402c);
  pano('frente', 27.5, 28.16, 0.62, 0.92, 1.41, 'liso', 0x7fae3c);
  caja(28.3, 29.14, 0.45, 2.2, 1.42, 1.56, 'liso', 0xd22a28);
  aviso('frente', 28.34, 29.1, 1.5, 1.9, 1.41, 'PRECIOS', { fondo: 0xd22a28, tinta: 0xffffff });
  aviso('frente', 28.34, 29.1, 1.12, 1.5, 1.41, 'ROJOS', { fondo: 0xd22a28, tinta: 0xffffff });

  // ---------- flame logo ----------
  const perfil = [[0, 0.3, 0.68], [0.12, 0.1, 0.88], [0.32, 0, 1], [0.52, 0.08, 0.95], [0.7, 0.26, 0.76], [0.86, 0.36, 0.58], [1, 0.36, 0.4]];
  const llama = (pt, w, h) => {
    const capas = [[1, 0, 0, BLANCO], [0.7, 0.15, 0.07, 0x24328f], [0.38, 0.31, 0.08, 0xd9282c]];
    capas.forEach(([s, du, dv, col], k) => {
      for (let i = 0; i < perfil.length - 1; i++) {
        const a = perfil[i], b = perfil[i + 1];
        const q = (u, v) => pt((du + u * s) * w, (dv + v * s) * h, 0.02 + k * 0.012);
        cuad(q(a[1], a[0]), q(a[2], a[0]), q(b[2], b[0]), q(b[1], b[0]), 'liso', col);
      }
    });
  };
  llama((u, v, o) => [25.15 + u, 5.55 + v, ZP - o], 1.2, 1.0);
  aviso('frente', 26.5, 33.9, 5.6, 6.5, ZP - 0.02, 'OLIMPICA', { fondo: ROJO, tinta: 0xf4f4f2 });

  // ---------- right side (side street) ----------
  ladoD(ZF, ZB, 0, 1.05, 0.02, 'liso', OSC);
  ladoD(ZF, 6.6, 1.05, H, 0.02, 'liso', ROJO);
  for (const y of FILAS) ladoD(ZF, 6.6, y - 0.012, y + 0.012, 0.03, 'liso', ROJO2);
  for (let i = 1; i < 4; i++) ladoD(ZF + i * 1.35, ZF + i * 1.35 + 0.025, 1.05, H, 0.03, 'liso', ROJO2);
  for (let z = 9; z < ZB; z += 3) ladoD(z, z + 0.03, 1.05, H, 0.012, 'liso', 0x85888a);
  const pd = xr(5.4) + 0.045;
  llama((u, v, o) => [pd + o - 0.01, 3.95 + v, 3.05 + u], 1.5, 1.2);
  aviso('der', 2.2, 5.4, 3.2, 3.8, pd, 'OLIMPICA', { fondo: ROJO, tinta: 0xffffff });
  // meat poster
  const mx = xr(8);
  caja(mx - 0.1, mx + 0.1, 2.2, 5.1, 8, 12.6, 'liso', 0x2a2321);
  const mp = mx + 0.11;
  const carne = (z, y, w, h, c, o) => cuad([mp + o, y - h, z - w * 0.6], [mp + o, y - h * 0.5, z + w], [mp + o, y + h, z + w * 0.5], [mp + o, y + h * 0.4, z - w], 'liso', c);
  carne(9.5, 4.2, 1.15, 0.65, 0xc98a78, 0);
  carne(9.5, 4.2, 0.95, 0.5, 0x9c3730, 0.01);
  carne(11.5, 3.5, 0.8, 0.5, 0xcf9583, 0);
  carne(11.5, 3.5, 0.62, 0.36, 0xa8443a, 0.01);
  carne(9.6, 2.9, 0.75, 0.38, 0xb25a4b, 0);
  carne(11.6, 4.5, 0.5, 0.25, 0x4d6b35, 0);

  // ---------- left side (parking lane) ----------
  const ventI = (z0, z1, y0, y1, n, m) => {
    const p = xl(z0) - 0.03;
    ventana('izq', z0, z1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: n, ny: m });
    for (let y = y0 + 0.2; y < y1 - 0.1; y += 0.2) pano('izq', z0 + 0.05, z1 - 0.05, y, y + 0.025, p - 0.035, 'metal', REJA);
  };
  for (const [a, b] of [[ZF, 2.0], [3.7, 4.5], [6.7, 8], [11, 18], [24, 26], [42, ZB]]) ladoI(a, b, 0, 1.05, 0.02, 'liso', OSC);
  for (const [a, b] of [[3.7, 4.5], [6.7, 8]]) ladoI(a, b, 1.05, 2.7, 0.02, 'liso', 0x65686b);
  for (const [a, b] of [[4.5, 6.7], [8, 11], [18, 20.7], [21.3, 24]]) {
    ladoI(a, b, 0, 0.3, 0.02, 'liso', OSC);
    ventI(a, b, 0.3, 2.65, 2, 1);
  }
  ladoI(20.7, 21.3, 0, 2.65, 0.02, 'liso', OSC);
  // Bancolombia door and sign
  ventana('izq', 2.0, 3.7, 0, 2.6, xl(2) - 0.02, { vidrio: 0x38474c, marco: 0x55585b, nx: 2, ny: 1 });
  pano('izq', 2.1, 2.75, 0.7, 2.1, xl(2) - 0.06, 'liso', 0xe3b62c);
  pano('izq', 2.2, 2.65, 1.0, 1.6, xl(2) - 0.07, 'liso', 0x7c4c9c);
  caja(xl(2) - 0.08, xl(2) + 0.12, 2.72, 3.4, 1.7, 4.1, 'liso', 0x17181a);
  aviso('izq', 1.75, 4.05, 2.84, 3.36, xl(2) - 0.09, 'Bancolombia', { fondo: 0x17181a, tinta: 0xffffff });
  pano('izq', 1.7, 4.1, 2.72, 2.79, xl(2) - 0.095, 'liso', 0xf2c21a);
  // panel joints
  for (let z = 3.6; z < 26; z += 1.6) ladoI(z, z + 0.025, 3.45, H, 0.012, 'liso', 0x74777a);
  for (let z = 44; z < ZB; z += 2) ladoI(z, z + 0.025, 1.05, H, 0.012, 'liso', 0x74777a);
  // red secondary entrance volume
  const ra = xl(26) - 0.07, rb = xl(42) - 0.07;
  cuad([ra, 2.8, 26], [rb, 2.8, 42], [rb, 6.5, 42], [ra, 6.5, 26], 'liso', ROJO);
  cuad([ra, 2.8, 26], [20, 2.8, 26], [20, 6.5, 26], [ra, 6.5, 26], 'liso', ROJO);
  cuad([rb, 2.8, 42], [20, 2.8, 42], [20, 6.5, 42], [rb, 6.5, 42], 'liso', ROJO);
  pano('der', 26, 42, HT, 6.5, 20, 'liso', ROJO);
  cuad([ra, 6.5, 26], [20, 6.5, 26], [20, 6.5, 42], [rb, 6.5, 42], 'metal', 0x9b2028);
  ladoI(26, 42, 0, 2.8, 0.01, 'liso', 0x2c2f32);
  for (let i = 0; i < 8; i++) {
    const z = 26 + i * 2;
    if (i > 0) ladoI(z - 0.15, z + 0.15, 0, 2.8, 0.06, 'liso', OSC);
    ventana('izq', z + 0.2, z + 1.8, 0.05, 2.6, xl(z) - 0.03, { vidrio: 0x24343b, marco: 0x6d7072, nx: 2, ny: 1 });
    ventana('izq', z + 0.1, z + 1.9, 3.2, 4.8, xl(z) - 0.085, { vidrio: 0x3b5560, marco: 0xe4e4e2, nx: 2, ny: 2 });
  }
  aviso('izq', 31.5, 36.5, 5.15, 6.15, xl(31.5) - 0.09, 'OLIMPICA', { fondo: ROJO, tinta: 0xffffff });

  // ---------- back of main volume ----------
  pano('fondo', 30, 33.5, 0, 3.2, ZB + 0.02, 'metal', 0x6c7073);
  for (let y = 0.4; y < 3.2; y += 0.4) pano('fondo', 30, 33.5, y, y + 0.03, ZB + 0.03, 'metal', 0x54585b);
  pano('fondo', 37, 38, 0, 2.2, ZB + 0.02, 'metal', 0x55595c);

  // ---------- rear link and rear bar ----------
  caja(18.25, 22.1, 0, 4.6, ZB - 0.1, 77, 'concreto', 0x9a9b99);
  caja(14.35, 18.3, 0, 4.6, 66.5, 77, 'concreto', 0x9a9b99);
  caja(0.2, 35.5, 0, 4.8, 76.95, 84.2, 'concreto', 0x949694);
  caja(0.2, 35.5, 4.8, 5.05, 76.95, 77.15, 'liso', GRIS);
  caja(0.2, 35.5, 4.8, 5.05, 84.0, 84.2, 'liso', GRIS);
  caja(0.2, 0.4, 4.8, 5.05, 77.15, 84.0, 'liso', GRIS);
  caja(35.3, 35.5, 4.8, 5.05, 77.15, 84.0, 'liso', GRIS);
  for (let i = 0; i < 5; i++) ventana('frente', 1 + i * 2.6, 2.9 + i * 2.6, 1.1, 2.7, 76.93, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  for (let i = 0; i < 4; i++) ventana('frente', 23.6 + i * 2.9, 25.6 + i * 2.9, 1.1, 2.7, 76.93, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  for (let i = 0; i < 8; i++) ventana('fondo', 2 + i * 4.2, 3.6 + i * 4.2, 2.6, 3.6, 84.22, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  pano('izq', 79, 81, 0, 2.4, 0.18, 'metal', 0x5b5f62);

  // ---------- roof ----------
  for (let i = 0; i < 9; i++) {
    const z = 8 + i * 6.2;
    techo(21, 27, z, z + 1.1, HT + 0.03, 'liso', 0xcdd5d6);
    techo(31, 39, z, z + 1.1, HT + 0.03, 'liso', 0xcdd5d6);
  }
  for (let z = 5; z < 64; z += 3.1) techo(18.7, 41.3, z, z + 0.06, HT + 0.02, 'metal', 0x7f8282);
  caja(22.2, 23.05, HT, 6.65, 2.4, 3.6, 'metal', 0xd8dad8);
  for (const [x, z] of [[29, 12], [29, 24.5], [28.8, 37], [29, 49.5]]) {
    caja(x - 1, x + 1, HT, HT + 1.1, z - 0.8, z + 0.8, 'metal', 0xb9bdbd);
    caja(x - 0.5, x + 0.5, HT + 1.1, HT + 1.2, z - 0.5, z + 0.5, 'metal', 0x4c5052);
  }
  // floodlights on parapets
  const foco = (x, y, z) => {
    caja(x - 0.03, x + 0.03, y, y + 0.12, z, z + 0.06, 'metal', 0x333638);
    caja(x - 0.15, x + 0.15, y + 0.1, y + 0.24, z - 0.12, z + 0.1, 'metal', 0x55595b);
  };
  for (const x of [24.6, 28, 32.2]) foco(x, HP + 0.04, 0.8);
  foco(20.2, H, 1.35);
  foco(40.9, H, 1.35);
  // antenna
  caja(35.5, 35.54, HP, 8.15, 1.7, 1.74, 'metal', 0x4a4d50);
  caja(35.2, 35.84, 7.95, 7.98, 1.7, 1.74, 'metal', 0x4a4d50);
  caja(35.3, 35.74, 7.75, 7.78, 1.7, 1.74, 'metal', 0x4a4d50);
  caja(35.5, 35.54, 7.85, 7.88, 1.4, 2.05, 'metal', 0x4a4d50);
}
