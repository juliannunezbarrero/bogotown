export const medidas = { ancho: 87, fondo: 101.5, alto: 48.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xa39b8e, STONE2 = 0x8d867b, BROWN = 0x5a4038, BLACK = 0x1c1d20;
  const MULL = 0x3c444c, GREY = 0x8a8d8f, TERRA = 0x9a6a58, RED = 0xc23a2c;
  const sale = { frente: -1, izq: -1, der: 1, fondo: 1 };

  // box attached to a wall plane, projecting d metres outwards
  function pieza(cara, a0, a1, y0, y1, p, d, mat, col){
    const q = p + sale[cara] * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }
  // curtain wall: tinted glass panels with a projecting mullion grid
  function muro(cara, a0, a1, y0, y1, p, nx, ny, detalle, semilla){
    const s = sale[cara], dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    if (detalle) {
      const claros = [0xa9bccb, 0x9db3c6, 0xb4c3ce, 0x93abc0];
      const azules = [0x5f86b4, 0x6c90ba, 0x7d9cc0];
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const h = (i * 7 + j * 13 + i * j * 3 + semilla) % 41;
        const nube = Math.sin(i * 0.42 + semilla) + Math.cos(j * 0.6 + i * 0.16);
        let c = nube > 0.75 ? azules[h % 3] : claros[h % 4];
        if (h === 5) c = 0x252c33;
        else if (h === 17) c = 0x59656f;
        pano(cara, a0 + i * dx, a0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy, p + s * 0.03, 'vidrio', c);
      }
    } else {
      pano(cara, a0, a1, y0, y1, p + s * 0.03, 'vidrio', 0x8fa8bd);
    }
    for (let i = 0; i <= nx; i++) {
      const c = Math.min(a1 - 0.04, Math.max(a0 + 0.04, a0 + i * dx));
      if (detalle) pieza(cara, c - 0.04, c + 0.04, y0, y1, p, 0.09, 'metal', MULL);
      else pano(cara, c - 0.04, c + 0.04, y0, y1, p + s * 0.06, 'metal', MULL);
    }
    for (let j = 0; j <= ny; j++) {
      const c = Math.min(y1 - 0.04, Math.max(y0 + 0.04, y0 + j * dy));
      if (detalle) pieza(cara, a0, a1, c - 0.04, c + 0.04, p, 0.08, 'metal', MULL);
      else pano(cara, a0, a1, c - 0.04, c + 0.04, p + s * 0.055, 'metal', MULL);
    }
  }

  // ===================== LEFT TOWER (car showrooms + 6 glass storeys) =====================
  const L0 = 0.5, L1 = 24, LZ = 32, LT = 36;
  caja(L0, L1, 0, 16.4, 0.7, LZ, 'liso', 0x77736e);
  caja(L0, L1, 16.4, LT, 0.3, LZ, 'liso', 0x59636c);

  // ground floor showroom
  caja(L0, L1, 0, 0.25, 0.5, 0.7, 'concreto', STONE2);
  for (let i = 0; i < 8; i++) {
    const w = (L1 - L0 - 0.6) / 8, a = L0 + 0.3 + i * w;
    ventana('frente', a + 0.05, a + w - 0.05, 0.25, 4.5, 0.7, { vidrio: i === 2 ? 0x55666c : 0x3d4a50, marco: 0x22252a, nx: 2 });
  }
  pano('frente', 13.5, 14.8, 0.3, 4.4, 0.6, 'liso', 0xd8c63c);
  aviso('frente', 15.4, 20.8, 0.5, 3.6, 0.58, 'KARDIAN', { fondo: 0x9c3324, tinta: 0xffffff });
  for (let i = 0; i <= 4; i++) {
    const x = L0 + 0.05 + i * 5.75;
    caja(x, x + 0.4, 0, 8.5, 0.35, 0.7, 'liso', 0x2b2c2f);
  }
  // black fascia wrapping the plaza corner
  caja(L0, L1, 4.6, 6.1, -0.3, 0.7, 'liso', BLACK);
  caja(L1, L1 + 0.8, 4.6, 6.1, -0.3, 20, 'liso', BLACK);
  aviso('frente', 1.2, 6.2, 4.9, 5.8, -0.34, 'RENAULT', { fondo: BLACK, tinta: 0xf2f2f2 });
  aviso('frente', 18.2, 23, 4.9, 5.8, -0.34, 'RENAULT', { fondo: BLACK, tinta: 0xf2f2f2 });
  aviso('der', 1, 6, 4.9, 5.8, L1 + 0.84, 'RENAULT', { fondo: BLACK, tinta: 0xf2f2f2 });
  // second floor glazing
  for (let i = 0; i < 8; i++) {
    const w = (L1 - L0 - 0.6) / 8, a = L0 + 0.3 + i * w;
    ventana('frente', a + 0.05, a + w - 0.05, 6.15, 8.45, 0.7, { vidrio: 0x52636b, marco: 0x33373b, nx: 2 });
  }
  // sign band
  caja(L0, L1, 8.5, 10.6, 0.1, 0.7, 'liso', 0xb9bcbd);
  aviso('frente', L0, 8.2, 8.55, 10.55, 0.06, 'SUBARU', { fondo: 0x173f8c, tinta: 0xffffff });
  pano('frente', 8.4, 16.4, 8.55, 10.55, 0.06, 'metal', 0xaeb2b4);
  aviso('frente', 16.6, L1, 8.55, 10.55, 0.06, 'AV CHILE', { fondo: RED, tinta: 0xffffff });
  caja(L1, L1 + 0.3, 8.5, 10.6, 0.1, 20, 'liso', RED);
  // pale glass strip above the signs
  caja(L0, L1, 10.6, 10.8, 0.2, 0.7, 'metal', GREY);
  for (let i = 0; i < 8; i++) {
    const w = (L1 - L0) / 8, a = L0 + i * w;
    ventana('frente', a + 0.03, a + w - 0.03, 10.8, 12.5, 0.7, { vidrio: 0x9aa9ae, marco: 0xa7aaab, nx: 2 });
  }
  caja(L0, L1, 12.5, 12.75, 0.2, 0.7, 'metal', GREY);
  // third level: terracotta panels to the left, glass to the right
  for (let i = 0; i < 5; i++) {
    const a = L0 + i * 2.7;
    pano('frente', a, a + 2.62, 12.75, 16.3, 0.66, 'liso', i % 2 ? 0xa67562 : TERRA);
  }
  ventana('frente', 1.6, 5, 13.2, 15.8, 0.64, { vidrio: 0x2c2f33, marco: 0x4a3a34, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const w = (L1 - 14) / 4, a = 14 + i * w;
    ventana('frente', a + 0.03, a + w - 0.03, 12.8, 16.3, 0.7, { vidrio: 0x74838a, marco: 0x51575c, nx: 2, ny: 2 });
  }
  pano('frente', 19.8, 23.6, 13.2, 15.9, 0.58, 'liso', 0x30363d);

  // plaza side, lower floors
  for (let i = 0; i < 6; i++) {
    const w = 19 / 6, a = 0.9 + i * w;
    ventana('der', a + 0.05, a + w - 0.05, 0.25, 4.5, L1, { vidrio: 0x3d4a50, marco: 0x22252a, nx: 2 });
    ventana('der', a + 0.05, a + w - 0.05, 6.15, 8.45, L1, { vidrio: 0x52636b, marco: 0x33373b, nx: 2 });
    ventana('der', a + 0.05, a + w - 0.05, 10.8, 12.5, L1, { vidrio: 0x9aa9ae, marco: 0xa7aaab, nx: 2 });
    ventana('der', a + 0.05, a + w - 0.05, 12.8, 16.2, L1, { vidrio: 0x74838a, marco: 0x51575c, nx: 2, ny: 2 });
  }
  // curtain walls
  caja(L0, L1, 16.3, 16.55, 0.15, 0.7, 'metal', 0x4a5057);
  muro('frente', L0, L1, 16.5, LT - 0.3, 0.3, 15, 12, true, 3);
  muro('der', 0.3, LZ, 16.5, LT - 0.3, L1, 20, 12, true, 11);
  muro('izq', 0.3, LZ, 16.5, LT - 0.3, L0, 20, 12, false, 0);
  muro('fondo', L0, L1, 16.5, LT - 0.3, LZ, 15, 12, false, 0);

  // roof of the left tower
  techo(L0, L1, 0.3, LZ, LT + 0.02, 'concreto', 0x85837e);
  caja(L0, L1, LT - 0.3, LT + 0.5, 0.15, 0.5, 'metal', 0x6d757c);
  caja(L0, L1, LT - 0.3, LT + 0.5, LZ - 0.3, LZ, 'metal', 0x6d757c);
  caja(L0, L0 + 0.3, LT - 0.3, LT + 0.5, 0.5, LZ - 0.3, 'metal', 0x6d757c);
  caja(L1 - 0.3, L1, LT - 0.3, LT + 0.5, 0.5, LZ - 0.3, 'metal', 0x6d757c);
  caja(8, 16, LT, LT + 2.4, 17, 25, 'concreto', 0x7d7973);
  // telecom antenna
  caja(11.2, 13.8, LT, LT + 0.3, 3.2, 5.2, 'concreto', 0x77756f);
  caja(12.42, 12.58, LT, LT + 5, 4.12, 4.28, 'metal', 0x9a9d9f);
  caja(11.2, 13.8, LT + 1.6, LT + 1.72, 4.14, 4.26, 'metal', 0x9a9d9f);
  caja(11.2, 13.8, LT + 3, LT + 3.12, 4.14, 4.26, 'metal', 0x9a9d9f);
  for (const x of [11.2, 12.1, 12.9, 13.55]) caja(x, x + 0.25, LT + 1.5, LT + 4, 4, 4.2, 'liso', 0xc9cccd);
  caja(5.5, 5.6, LT, LT + 2, 4, 4.1, 'metal', 0x9a9d9f);

  // ===================== RECESSED LINK =====================
  caja(L1, 30, 0, 13.2, 20, 60, 'liso', 0x4a4b4c);
  caja(L1, 30, 13.2, 14.2, 19.6, 60, 'concreto', STONE2);
  for (let j = 0; j < 3; j++) {
    ventana('frente', 24.4, 29.7, 4.7 + j * 2.8, 7.3 + j * 2.8, 20, { vidrio: 0x353f45, marco: 0x24282b, nx: 4 });
  }
  ventana('frente', 24.4, 29.7, 0.1, 3.6, 20, { vidrio: 0x46545a, marco: 0x24282b, nx: 4 });
  caja(L1, 30, 3.7, 4.5, 18.6, 20, 'liso', BLACK);
  caja(25, 29, 14.2, 16, 26, 32, 'liso', 0x8c3a30);

  // ===================== SHOPPING CENTRE PODIUM =====================
  const P0 = 30, P1 = 86.5, PZ = 18, PB = 82;
  caja(P0, P1, 0, 7.6, PZ + 0.6, PB, 'ladrillo', BROWN);
  caja(P0, P1, 7.6, 14.5, PZ, PB, 'concreto', STONE);
  // joints and ledges of the stone wall
  caja(P0, P1, 7.4, 7.9, PZ - 0.35, PZ + 0.6, 'concreto', 0xb7afa2);
  caja(P0, P1, 14.2, 14.8, PZ - 0.3, PZ + 0.4, 'concreto', 0xb7afa2);
  for (let j = 1; j < 4; j++) pano('frente', P0, P1, 7.9 + j * 1.55, 7.95 + j * 1.55, PZ - 0.02, 'liso', 0x7f786d);
  for (let i = 1; i < 14; i++) {
    const x = P0 + i * 4.036;
    pano('frente', x, x + 0.05, 7.9, 14.2, PZ - 0.02, 'liso', 0x7f786d);
  }
  // main logo sign
  caja(31.2, 43, 11.2, 13.9, PZ - 0.2, PZ, 'liso', 0x26221f);
  aviso('frente', 31.2, 34.2, 11.2, 13.9, PZ - 0.24, 'D', { fondo: 0xd63a26, tinta: 0xffffff });
  aviso('frente', 34.2, 43, 12.2, 13.9, PZ - 0.24, 'AvenidaChile', { fondo: 0x26221f, tinta: 0xf08a3a });
  aviso('frente', 34.2, 43, 11.2, 12.2, PZ - 0.24, 'centro comercial y financiero', { fondo: 0x26221f, tinta: 0xffffff });
  // shopfronts, entrance and canopies
  for (let i = 0; i < 10; i++) {
    const a = P0 + 0.6 + i * 5.6;
    if (i === 2) {
      ventana('frente', a, a + 4.8, 0.05, 4.2, PZ + 0.6, { vidrio: 0x5b6a70, marco: 0xa0a3a5, nx: 4, ny: 2 });
      caja(a - 0.3, a + 5.1, 4.3, 5, PZ - 1.6, PZ + 0.6, 'metal', 0x4a4c4e);
      aviso('frente', a, a + 4.8, 4.35, 4.95, PZ - 1.64, 'AVENIDA CHILE', { fondo: 0x2b2624, tinta: 0xffffff });
    } else {
      ventana('frente', a, a + 4.8, 0.3, 3.4, PZ + 0.6, { vidrio: 0x3b4448, marco: 0x2a2624, nx: 3 });
      pieza('frente', a, a + 4.8, 3.5, 4.3, PZ + 0.6, 0.15, 'liso', i % 3 === 0 ? 0xb8402c : 0x2b2624);
      inclinado(a, a + 4.8, 3.1, PZ - 1.3, 3.8, PZ + 0.5, 'liso', 0x6b4a40);
    }
  }
  for (let j = 0; j < 4; j++) pano('frente', P0, P1, 4.9 + j * 0.65, 4.95 + j * 0.65, PZ + 0.57, 'liso', 0x432e28);

  // podium sides and back
  for (let i = 0; i < 10; i++) {
    const a = 21 + i * 6;
    ventana('der', a, a + 3.6, 9.5, 12.2, P1, { vidrio: 0x5f6f76, marco: 0x55585a, nx: 3 });
    ventana('der', a, a + 3.6, 2, 5, P1, { vidrio: 0x46545a, marco: 0x3a3532, nx: 3 });
  }
  for (let i = 0; i < 9; i++) {
    const a = 32 + i * 6;
    ventana('fondo', a, a + 3.6, 9.5, 12.2, PB, { vidrio: 0x5f6f76, marco: 0x55585a, nx: 3 });
  }
  // rear service block
  caja(36, 74, 0, 9, PB, 97, 'concreto', STONE2);
  caja(35.8, 74.2, 9, 9.5, PB, 97.2, 'concreto', 0xb0a89b);
  for (let i = 0; i < 6; i++) {
    const a = 38 + i * 6;
    ventana('fondo', a, a + 3.8, 5.2, 7.6, 97, { vidrio: 0x5f6f76, marco: 0x55585a, nx: 3 });
    if (i % 2 === 0) pano('fondo', a, a + 3.8, 0, 3.8, 97.04, 'metal', 0x74787a);
  }

  // podium roof
  techo(P0, P1, PZ, PB, 14.52, 'concreto', 0x8b8780);
  caja(P1 - 0.3, P1, 14.5, 15.3, PZ + 0.4, PB, 'concreto', STONE);
  caja(P0, P1 - 0.3, 14.5, 15.3, PB - 0.3, PB, 'concreto', STONE);
  // skylight over the mall
  caja(44, 64, 14.5, 15.2, 54, 74, 'concreto', STONE2);
  inclinado(44, 64, 15.2, 54, 18, 64, 'vidrio', 0x8fa8ad);
  inclinado(44, 64, 18, 64, 15.2, 74, 'vidrio', 0x8fa8ad);
  cuad([44, 15.2, 54], [44, 15.2, 74], [44, 18, 64], [44, 18, 64], 'liso', GREY);
  cuad([64, 15.2, 54], [64, 15.2, 74], [64, 18, 64], [64, 18, 64], 'liso', GREY);
  for (let i = 0; i < 4; i++) caja(70 + i * 3.6, 72.5 + i * 3.6, 14.5, 16.3, 60, 63, 'metal', 0x9b9fa1);

  // ===================== RIGHT TOWER =====================
  const R0 = 30, R1 = 72, RZ = 21, RB = 45, RT = 43;
  // recessed glazed storey between podium and curtain wall
  caja(R0 + 0.4, R1 - 0.4, 14.5, 17, RZ + 0.6, RB - 0.6, 'liso', 0x5b625e);
  rejilla(R0 + 0.6, R1 - 0.6, 14.85, 16.8, 14, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, RZ + 0.6, { vidrio: 0x6d8a7c, marco: 0x4a504e, nx: 2 });
  }, { margenX: 0.05, margenY: 0.02 });
  caja(R0, R1, 17, RT, RZ, RB, 'liso', 0x59636c);
  caja(R0 - 0.15, R1 + 0.15, 16.9, 17.5, RZ - 0.2, RB + 0.15, 'concreto', 0xa8a297);
  muro('frente', R0, R1, 17.5, RT - 0.4, RZ, 28, 15, true, 7);
  muro('izq', RZ, RB, 17.5, RT - 0.4, R0, 16, 15, true, 19);
  muro('der', RZ, RB, 17.5, RT - 0.4, R1, 16, 15, false, 0);
  muro('fondo', R0, R1, 17.5, RT - 0.4, RB, 28, 15, false, 0);

  // crown and roof
  techo(R0, R1, RZ, RB, RT + 0.02, 'concreto', 0x85837e);
  caja(R0 - 0.12, R1 + 0.12, RT - 0.4, RT + 0.6, RZ - 0.15, RZ + 0.2, 'metal', 0x9a9a98);
  caja(R0 - 0.12, R1 + 0.12, RT - 0.4, RT + 0.6, RB - 0.2, RB + 0.15, 'metal', 0x9a9a98);
  caja(R0 - 0.12, R0 + 0.2, RT - 0.4, RT + 0.6, RZ + 0.2, RB - 0.2, 'metal', 0x9a9a98);
  caja(R1 - 0.2, R1 + 0.12, RT - 0.4, RT + 0.6, RZ + 0.2, RB - 0.2, 'metal', 0x9a9a98);
  // brown lift and plant room
  caja(40, 51, RT, RT + 3, RZ + 3, RZ + 13, 'ladrillo', 0x5b4038);
  caja(39.8, 51.2, RT + 3, RT + 3.25, RZ + 2.8, RZ + 13.2, 'concreto', 0x6d5a52);
  pano('frente', 44, 47, RT + 0.6, RT + 2.3, RZ + 2.96, 'metal', 0x4a3c37);
  caja(56, 62, RT, RT + 1.8, RZ + 8, RZ + 14, 'metal', 0x8f9496);
  // masts beside the plant room
  for (const x of [37.2, 39]) {
    caja(x, x + 0.14, RT, RT + 4.8, RZ + 2, RZ + 2.14, 'metal', 0x55595c);
    caja(x - 0.12, x + 0.26, RT + 3.2, RT + 4.7, RZ + 1.85, RZ + 2.05, 'liso', 0x3b3e41);
  }
}
