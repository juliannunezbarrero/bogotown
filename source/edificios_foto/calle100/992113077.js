export const medidas = { ancho: 8.5, fondo: 25.1, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3201f, ROJO2 = 0x8c1717, GRIS = 0x74777a, GRIS2 = 0x5f6265;
  const AZUL = 0x1f4fa8, AZUL2 = 0x173d88, BLANCO = 0xd9dad6, OSCURO = 0x2a2c2e;
  const VID = 0x2b3740;

  // ---------- 1. RED BURGER SHOP (front strip) ----------
  const R = 3.55, H = 3.3;
  caja(0.15, R, 0, H, 1.4, 13.75, 'liso', ROJO);
  caja(0.15, 2.15, 0, H, 0, 1.4, 'liso', ROJO);
  caja(3.37, R, 0, H, 0, 1.4, 'liso', ROJO);
  caja(2.15, 3.37, 2.4, H, 0, 1.4, 'liso', ROJO);
  // grey boundary wall on the left side, with coping
  caja(0.03, 0.15, 0, 3.5, 0, 13.7, 'concreto', GRIS);
  caja(0, 0.2, 3.5, 3.58, 0, 13.7, 'concreto', 0x8d8f8e);
  for (let z = 2.7; z < 13; z += 2.7) pano('izq', z, z + 0.04, 0, 3.5, 0.02, 'liso', GRIS2);

  // corrugated sheet ribs, front
  for (let x = 0.22; x < 2.1; x += 0.16) pano('frente', x, x + 0.06, 0.05, 0.95, -0.015, 'metal', ROJO2);
  for (let x = 2.2; x < 3.5; x += 0.16) pano('frente', x, x + 0.06, 2.42, 3.28, -0.015, 'metal', ROJO2);
  // corrugated sheet ribs, right side
  for (let z = 0.08; z < 7.9; z += 0.2) pano('der', z, z + 0.08, 0.05, 3.28, R + 0.015, 'metal', ROJO2);
  // rear part of the strip in grey render
  pano('der', 8, 13.7, 0, H, R + 0.02, 'concreto', GRIS);

  // counter window, shelf and awning
  ventana('frente', 0.3, 2.05, 1.08, 2.05, 0, {vidrio: VID, marco: 0x3a1a18, nx: 3, ny: 1});
  caja(0.2, 2.13, 0.97, 1.07, -0.3, 0.05, 'liso', 0x4a2a20);
  inclinado(0.2, 2.13, 2.12, -0.6, 2.45, 0, 'metal', 0xa32020);
  caja(0.2, 2.13, 2.06, 2.13, -0.61, -0.57, 'metal', ROJO2);
  cuad([0.2, 2.12, -0.6], [0.2, 2.45, 0], [0.2, 2.12, 0], [0.2, 2.1, -0.3], 'metal', ROJO2);
  cuad([2.13, 2.12, -0.6], [2.13, 2.45, 0], [2.13, 2.12, 0], [2.13, 2.1, -0.3], 'metal', ROJO2);
  // main sign
  caja(0.2, 2.13, 2.56, 3.14, -0.1, 0, 'liso', 0xf0eeea);
  aviso('frente', 0.25, 2.08, 2.6, 3.1, -0.115, 'BURGUERS', {fondo: 0xf4f2ee, tinta: 0xc8201f});

  // recessed entrance
  pano('frente', 2.15, 3.37, 0, 2.4, 1.385, 'liso', 0x35191a);
  ventana('frente', 2.3, 3.22, 0.05, 2.2, 1.37, {vidrio: 0x241c1c, marco: 0x4a2320, nx: 2});
  pano('der', 0, 1.4, 0, 2.4, 2.165, 'liso', 0x5a1a19);
  pano('izq', 0, 1.4, 0, 2.4, 3.355, 'liso', 0x5a1a19);
  caja(2.15, 3.37, 0, 0.04, 0, 1.4, 'concreto', 0x85827b);
  caja(2.1, 2.2, 0, 2.45, -0.04, 0.02, 'liso', 0x2c1714);
  caja(3.33, 3.43, 0, 2.45, -0.04, 0.02, 'liso', 0x2c1714);

  // menu board on the right side
  caja(R, R + 0.07, 1.15, 2.95, 1.7, 5.2, 'liso', 0xf1ebdd);
  rejilla(1.8, 5.1, 1.22, 2.88, 3, 2, (a0, a1, y0, y1, i, j) => {
    const p = R + 0.085, w = a1 - a0, h = y1 - y0;
    aviso('der', a0 + 0.08, a1 - 0.08, y1 - h * 0.28, y1 - 0.04, p, 'Combo ' + (j * 3 + i + 1), {fondo: 0xf1ebdd, tinta: 0xb3261e});
    pano('der', a0 + w * 0.08, a0 + w * 0.55, y0 + h * 0.18, y0 + h * 0.65, p, 'liso', (i + j) % 2 ? 0xc9772b : 0x7a3a1c);
    pano('der', a0 + w * 0.6, a0 + w * 0.92, y0 + h * 0.3, y0 + h * 0.65, p, 'liso', 0xd8a53a);
    pano('der', a0 + w * 0.6, a0 + w * 0.92, y0 + h * 0.08, y0 + h * 0.24, p, 'liso', 0xc3241f);
  }, {margenX: 0.04, margenY: 0.04});

  // thin sheet roof with eaves
  caja(0.2, 3.7, H, H + 0.09, -0.5, 13.7, 'metal', 0x6f6b66);
  caja(0.2, 3.7, H - 0.08, H + 0.1, -0.54, -0.48, 'metal', 0x3a302c);
  for (let x = 0.35; x < 3.65; x += 0.3) caja(x, x + 0.07, H + 0.08, H + 0.13, -0.5, 13.7, 'metal', 0x85807a);
  for (let i = 0; i < 3; i++) caja(0.6 + i * 1.2, 0.75 + i * 1.2, H - 0.18, H, -0.44, -0.3, 'liso', 0xf3efdc);

  // ---------- 2. BLUE TOWER ----------
  const T = 10.8, tz0 = 13.7, tz1 = 18.6;
  caja(0.05, 3.95, 0, T, tz0, tz1, 'liso', AZUL);
  pano('izq', tz0, tz1, 0, 5.8, 0.035, 'concreto', GRIS);
  for (let y = 3.75; y < 10.7; y += 0.35) {
    pano('frente', 0.05, 3.95, y, y + 0.035, tz0 - 0.012, 'liso', AZUL2);
    pano('der', tz0, tz1, y, y + 0.035, 3.962, 'liso', AZUL2);
    if (y > 5.8) {
      pano('izq', tz0, tz1, y, y + 0.035, 0.038, 'liso', AZUL2);
      pano('fondo', 0.05, 3.95, y, y + 0.035, tz1 + 0.012, 'liso', AZUL2);
    }
  }
  caja(0.02, 3.98, T, T + 0.1, tz0 - 0.03, tz1 + 0.03, 'metal', AZUL2);
  techo(0.2, 3.8, tz0 + 0.15, tz1 - 0.15, T + 0.1, 'concreto', 0x7d8083);
  // the two small windows low on the tower front
  ventana('frente', 0.85, 1.7, 4.45, 5.4, tz0, {vidrio: VID, marco: 0x1b2430, nx: 2, ny: 1});
  ventana('frente', 2.1, 2.95, 4.45, 5.4, tz0, {vidrio: VID, marco: 0x1b2430, nx: 2, ny: 1});
  // black water tank and blue ducts at the foot of the tower
  caja(2.75, 3.6, H + 0.05, 4.3, 12.6, 13.45, 'liso', 0x1d1e20);
  caja(2.9, 3.45, 4.3, 4.4, 12.75, 13.3, 'liso', 0x2a2b2e);
  caja(0.9, 2.5, 3.85, 3.95, 13.5, 13.72, 'metal', AZUL2);
  caja(0.9, 1.0, H + 0.05, 3.95, 13.5, 13.6, 'metal', AZUL2);

  // ---------- 3. REAR GREY VOLUME ----------
  caja(0.05, 4.0, 0, 5.8, tz1, 24.75, 'concreto', GRIS);
  caja(0.02, 4.0, 5.8, 5.92, tz1, 24.78, 'concreto', GRIS2);
  techo(0.2, 3.9, tz1 + 0.1, 24.6, 5.93, 'concreto', 0x8a8c8b);

  // ---------- 4. "BIRRAS" WHITE VOLUME, oblique front ----------
  const B = 7.0, BX = 7.87, bz = 17.25;
  caja(3.95, BX, 0, B, bz, 24.45, 'liso', BLANCO);
  const L = 5.25, dx = 0.762, dz = 0.648;
  const P = (u, y, o) => [4 + dx * u + dz * (o - 0.2), y, 13.7 + dz * u - dx * (o - 0.2)];
  const Q = (u0, u1, y0, y1, o, mat, col) => cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), mat, col);
  Q(0, L, 0, B, 0, 'liso', BLANCO);
  cuad(P(0, B, 0), P(L, B, 0), [BX, B, bz + 0.1], [3.9, B, bz + 0.1], 'concreto', 0x8f9190);
  Q(0.1, L, B - 0.12, B, 0.03, 'liso', 0xb9bab6);
  // sign band
  Q(0.75, 4.75, 5.55, 6.7, 0.04, 'liso', 0x77736a);
  Q(0.85, 4.65, 5.65, 6.6, 0.06, 'liso', OSCURO);
  const letras = {
    B: [[0,0,0,1],[0,1,0.85,1],[0,0.5,0.85,0.5],[0,0,0.85,0],[0.85,0.5,0.85,1],[1,0,1,0.5]],
    I: [[0.5,0,0.5,1]],
    R: [[0,0,0,1],[0,1,0.95,1],[0,0.5,0.95,0.5],[0.95,0.5,0.95,1],[0.4,0.5,1,0]],
    A: [[0,0,0.5,1],[0.5,1,1,0],[0.2,0.35,0.8,0.35]],
    S: [[0,1,1,1],[0,0.5,1,0.5],[0,0,1,0],[0,0.5,0,1],[1,0,1,0.5]]
  };
  const palabra = 'BIRRAS';
  const lw = 0.36, lh = 0.55, t = 0.045;
  for (let k = 0; k < palabra.length; k++) {
    const u0 = 1.13 + k * 0.58;
    for (const s of letras[palabra[k]]) {
      const ua = u0 + s[0] * lw, ub = u0 + s[2] * lw;
      const ya = 5.85 + s[1] * lh, yb = 5.85 + s[3] * lh;
      const col = 0xf2efe4, o = 0.085;
      if (Math.abs(ub - ua) > Math.abs(yb - ya))
        cuad(P(ua - t, ya - t, o), P(ub + t, yb - t, o), P(ub + t, yb + t, o), P(ua - t, ya + t, o), 'liso', col);
      else
        cuad(P(ua - t, ya, o), P(ua + t, ya, o), P(ub + t, yb, o), P(ub - t, yb, o), 'liso', col);
    }
  }
  // upper windows
  Q(0.75, 4.75, 3.85, 5.3, 0.03, 'metal', 0x3b3e40);
  for (let i = 0; i < 4; i++) Q(0.83 + i * 0.98, 1.73 + i * 0.98, 3.93, 5.22, 0.05, 'vidrio', VID);
  Q(0.1, L, 3.3, 3.5, 0.03, 'liso', 0x8b8d8b);
  // ground floor: glazed shopfront and door
  Q(0.75, 4.75, 0, 2.9, 0.03, 'metal', OSCURO);
  for (let i = 0; i < 4; i++) Q(0.83 + i * 0.98, 1.73 + i * 0.98, i === 2 ? 0.08 : 0.6, 2.8, 0.05, 'vidrio', VID);

  // right side
  rejilla(17.7, 24.1, 3.8, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, BX, {vidrio: VID, marco: 0x45484a, nx: 2});
  }, {margenX: 0.2, margenY: 0.05});
  pano('der', bz, 24.45, 3.3, 3.5, BX + 0.02, 'liso', 0x8b8d8b);
  pano('der', bz, 24.45, 0, 0.6, BX + 0.02, 'concreto', GRIS);

  // back: modest service openings
  ventana('fondo', 4.7, 5.7, 4.0, 5.2, 24.45, {vidrio: VID, marco: 0x45484a, nx: 2});
  ventana('fondo', 6.2, 7.2, 4.0, 5.2, 24.45, {vidrio: VID, marco: 0x45484a, nx: 2});
  pano('fondo', 5.0, 6.0, 0, 2.2, 24.47, 'metal', GRIS2);
  ventana('fondo', 1.4, 2.6, 3.8, 4.8, 24.75, {vidrio: VID, marco: 0x45484a, nx: 2});

  // roof: parapets, surface and equipment
  caja(BX - 0.15, BX, B, B + 0.3, bz, 24.45, 'liso', BLANCO);
  caja(3.95, BX, B, B + 0.3, 24.3, 24.45, 'liso', BLANCO);
  caja(3.95, 4.1, B, B + 0.3, tz1, 24.45, 'liso', BLANCO);
  Q(0, L, B, B + 0.3, 0, 'liso', BLANCO);
  techo(4.1, BX - 0.15, bz, 24.3, B + 0.02, 'concreto', 0x8f9190);
  caja(5.2, 6.4, B, B + 0.8, 20.5, 21.5, 'metal', 0xa3a6a6);
}
