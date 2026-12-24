export const medidas = { ancho: 15.5, fondo: 23.5, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xcbbb98, STONE2 = 0xd6c49c, STONE3 = 0xbfae8b, JOINT = 0x9a8d72;
  const WHITE = 0xc9c5be, BEIGE = 0xc2b8a8, GROUND = 0xdcdcdb;
  const SLATE = 0x4d5356, SLATE2 = 0x5b6164, STEP = 0xc4b594;
  const TEAL = 0x4b7f8c, DARKG = 0x33464e, FRAME = 0x4a4238, BLACK = 0x1c1b1d;
  const R = 15.46, B = 21.9, S = 1.8, XM = 7.3, ROOF = 15.2, H = 2.7;

  // ---------- Ground floor volumes ----------
  caja(0, 3.7, 0, 4.4, S, B, 'liso', GROUND);
  caja(3.7, 6.4, 0, 4.4, 3.2, B, 'liso', GROUND);
  caja(6.4, XM, 0, 4.4, S, B, 'liso', GROUND);
  caja(XM, 9.6, 0, 4.6, S, B, 'liso', GROUND);
  caja(9.6, 15.0, 0, 4.6, 2.9, B, 'liso', GROUND);
  caja(15.0, R, 0, 4.6, 0.8, B, 'liso', GROUND);
  caja(14.9, R, 0, 1.0, 0.25, 0.8, 'liso', GROUND);

  // ---------- Upper volumes ----------
  caja(0, XM, 4.4, ROOF, S, B, 'liso', BEIGE);
  caja(1.5, XM, 4.4, 12.9, 0, S, 'concreto', STONE);
  caja(0, XM, 12.9, ROOF, 0, S, 'concreto', STONE);
  caja(XM, R, 4.6, ROOF, 2.2, B, 'concreto', WHITE);
  caja(XM, 10.75, 4.6, ROOF, 0.8, 2.2, 'concreto', WHITE);
  caja(14.7, R, 4.6, ROOF, 0.8, 2.2, 'concreto', WHITE);
  const bx0 = 10.75, bx1 = 14.7;
  caja(bx0, bx1, 4.6, 5.5, 0.8, 2.2, 'concreto', WHITE);
  caja(bx0, bx1, 7.25, 8.2, 0.8, 2.2, 'concreto', WHITE);
  caja(bx0, bx1, 9.95, 10.9, 0.8, 2.2, 'concreto', WHITE);
  caja(bx0, bx1, 12.65, ROOF, 0.8, 2.2, 'concreto', WHITE);

  // ---------- Roof: parapets, coping, stair bulkhead ----------
  caja(0, XM, ROOF, 15.7, 0, 0.2, 'concreto', STONE);
  caja(0, XM, 15.7, 15.76, 0, 0.24, 'liso', 0x77716a);
  caja(XM - 0.2, XM, ROOF, 15.7, 0.24, 1.2, 'concreto', STONE);
  caja(XM, R, ROOF, 15.5, 0.8, 1.0, 'concreto', WHITE);
  caja(XM, R, 15.5, 15.56, 0.78, 1.04, 'liso', 0x8b8a88);
  caja(0, 0.18, ROOF, 15.6, 0.24, B, 'liso', BEIGE);
  caja(R - 0.18, R, ROOF, 15.5, 1.04, B, 'liso', WHITE);
  caja(0.18, R - 0.18, ROOF, 15.5, B - 0.18, B, 'liso', WHITE);
  techo(0.18, R - 0.18, 1.2, B - 0.18, ROOF + 0.02, 'concreto', 0x85827d);
  caja(5.6, 9.2, ROOF, 17.1, 12, 16, 'liso', WHITE);
  caja(5.5, 9.3, 17.1, 17.2, 11.9, 16.1, 'concreto', 0x8b8a88);
  pano('frente', 6.6, 7.5, ROOF, 17.0, 11.98, 'metal', 0x55585a);

  // ---------- Stone cladding: tile patches and joints ----------
  const tints = [STONE2, STONE3, 0xd2bd8c, 0xc6b999];
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 18; j++) {
      const h = (i * 7 + j * 11 + i * j * 3) % 9;
      if (h > 3) continue;
      const a = 4.35 + i * 0.58, y = 4.75 + j * 0.45;
      pano('frente', a, a + 0.56, y, y + 0.43, -0.008, 'concreto', tints[h]);
    }
  }
  for (let j = 0; j < 7; j++) {
    const a = 1.6 + ((j * 5) % 7) * 0.75;
    pano('frente', a, a + 0.6, 4.75, 5.15, -0.008, 'concreto', tints[j % 4]);
  }
  for (let f = 0; f < 4; f++) {
    const y = 4.7 + f * H, xl = f === 3 ? 0 : 1.5;
    pano('frente', xl, XM, y, y + 0.035, -0.015, 'liso', JOINT);
    pano('der', 0, 0.8, y, y + 0.035, XM + 0.012, 'liso', JOINT);
    if (f < 3) {
      pano('frente', 1.5, XM, y + 2.4, y + 2.435, -0.015, 'liso', JOINT);
      pano('der', 0, 0.8, y + 2.4, y + 2.435, XM + 0.012, 'liso', JOINT);
    }
  }
  pano('frente', 6.95, 6.975, 4.4, 15.7, -0.015, 'liso', JOINT);

  // ---------- Floors 2 to 4 ----------
  for (let f = 0; f < 3; f++) {
    const d = f * H;
    // corner window of the stone volume
    ventana('frente', 1.5, 4.2, 5.4 + d, 6.98 + d, 0, {vidrio: TEAL, marco: FRAME, grosor: 0.06, nx: f ? 2 : 1});
    ventana('izq', 0, 1.5, 5.4 + d, 6.98 + d, 1.5, {vidrio: TEAL, marco: FRAME, grosor: 0.06});
    pano('frente', 1.5, 4.2, 5.68 + d, 5.73 + d, -0.065, 'metal', FRAME);
    if (f > 0) {
      for (let k = 0; k < 7; k++) {
        const y = 5.82 + d + k * 0.155;
        pano('frente', 1.6, 2.8, y, y + 0.055, -0.045, 'liso', 0x84aebb);
        pano('frente', 2.9, 4.1, y, y + 0.055, -0.045, 'liso', 0x84aebb);
      }
    }
    // small window in the set-back beige wall
    ventana('frente', 0.45, 0.98, 6.35 + d, 6.9 + d, S, {vidrio: DARKG, marco: FRAME, grosor: 0.05, nx: 2, ny: 2});

    // white volume: tall window with narrow right-hand sash
    ventana('frente', 7.42, 8.72, 5.4 + d, 7.0 + d, 0.8, {vidrio: f === 1 ? DARKG : TEAL, marco: FRAME, grosor: 0.06});
    pano('frente', 8.38, 8.44, 5.45 + d, 6.95 + d, 0.73, 'metal', FRAME);
    pano('frente', 7.47, 8.67, 5.65 + d, 5.69 + d, 0.73, 'metal', FRAME);
    if (f === 0) pano('frente', 7.5, 7.95, 5.72, 6.92, 0.745, 'liso', 0xa9c4c6);
    // small bathroom window
    ventana('frente', 9.35, 10.02, 6.45 + d, 7.05 + d, 0.8, {vidrio: 0x46546b, marco: FRAME, grosor: 0.07, nx: 2, ny: 2});

    // recessed balcony
    const y0 = 5.5 + d, y1 = 7.25 + d, yc = y1 - 0.015;
    cuad([bx0, yc, 0.82], [bx1, yc, 0.82], [bx1, yc, 2.2], [bx0, yc, 2.2], 'liso', 0x65412d);
    ventana('frente', 11.1, 14.4, y0, y1 - 0.25, 2.2, {vidrio: 0x35506a, marco: 0x3a2f27, grosor: 0.09, nx: 3});
    baranda('frente', bx0, bx1, y0, 0.88, {alto: 0.72, color: 0x2a2626, cada: 0.13});
    for (let k = 0; k < 5; k++) {
      const x = 11.15 + k * 0.78;
      caja(x, x + 0.13, y0 + 0.24, y0 + 0.48, 0.86, 0.9, 'metal', 0x2a2626);
    }
    // lamp under the balcony
    caja(12.65, 12.85, y0 - 0.5, y0 - 0.36, 0.62, 0.8, 'metal', 0x5e584f);
  }

  // ---------- Top floor ----------
  ventana('frente', 0.5, 2.3, 13.6, 14.9, 0, {vidrio: DARKG, marco: FRAME, grosor: 0.06});
  pano('frente', 0.8, 0.85, 13.65, 14.85, -0.065, 'metal', FRAME);
  ventana('frente', 3.3, 5.1, 13.6, 14.9, 0, {vidrio: DARKG, marco: FRAME, grosor: 0.06});
  pano('frente', 3.6, 3.65, 13.65, 14.85, -0.065, 'metal', FRAME);
  ventana('frente', 7.42, 8.78, 13.6, 14.9, 0.8, {vidrio: TEAL, marco: FRAME, grosor: 0.06});
  pano('frente', 8.42, 8.47, 13.65, 14.85, 0.73, 'metal', FRAME);
  ventana('frente', 9.5, 11.25, 13.6, 14.9, 0.8, {vidrio: DARKG, marco: FRAME, grosor: 0.07});
  pano('frente', 9.78, 9.83, 13.65, 14.85, 0.73, 'metal', FRAME);
  pano('frente', 9.92, 11.1, 14.0, 14.6, 0.735, 'liso', 0xb9d9e2);
  ventana('frente', 13.05, 14.85, 14.15, 14.9, 0.8, {vidrio: 0x6f8790, marco: FRAME, grosor: 0.06});
  pano('frente', 13.35, 13.4, 14.2, 14.85, 0.73, 'metal', FRAME);

  // ---------- Ground floor, left part and main entrance ----------
  ventana('frente', 0.12, 2.2, 1.6, 3.45, S, {vidrio: 0x5d6b69, marco: 0x6b6459, grosor: 0.08, nx: 5, ny: 6});
  ventana('frente', 2.65, 3.2, 2.75, 3.4, S, {vidrio: DARKG, marco: FRAME, grosor: 0.06, nx: 2, ny: 2});
  caja(3.45, 3.55, 2.4, 2.65, 1.72, S, 'metal', 0x222222);
  pano('frente', 4.7, 6.38, 1.36, 4.1, 3.18, 'vidrio', 0x18191c);
  caja(4.7, 6.4, 3.95, 4.1, 3.08, 3.2, 'metal', BLACK);
  caja(4.7, 6.4, 1.36, 1.44, 3.08, 3.2, 'metal', BLACK);
  caja(4.7, 6.4, 2.6, 2.66, 3.08, 3.2, 'metal', BLACK);
  for (let k = 0; k < 13; k++) {
    const x = 4.7 + k * 0.138;
    caja(x, x + 0.035, 1.44, 3.95, 3.08, 3.12, 'metal', BLACK);
  }
  ventana('frente', 6.45, 7.28, 2.0, 3.95, S, {vidrio: 0x35616d, marco: FRAME, grosor: 0.05, ny: 2});
  // corner window by the wooden door
  ventana('frente', 8.72, 9.6, 2.3, 4.1, S, {vidrio: 0x35616d, marco: FRAME, grosor: 0.06, ny: 2});
  ventana('der', 1.8, 2.75, 2.3, 4.1, 9.6, {vidrio: 0x23383f, marco: FRAME, grosor: 0.06});

  // ---------- Wooden door ----------
  caja(9.75, 10.78, 1.36, 4.2, 2.8, 2.9, 'liso', 0x3f2418);
  caja(9.84, 10.69, 1.36, 4.1, 2.75, 2.8, 'liso', 0x6d3c25);
  rejilla(9.95, 10.58, 2.55, 3.95, 4, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.735, 'vidrio', 0xb8a892);
  }, {margenX: 0.025, margenY: 0.035});

  // ---------- Garage ----------
  caja(11.0, 15.0, 2.45, 3.2, 2.82, 2.9, 'concreto', STONE2);
  pano('frente', 11.0, 15.0, 2.8, 2.825, 2.81, 'liso', JOINT);
  caja(11.15, 14.95, 0, 2.45, 2.84, 2.9, 'metal', BLACK);
  for (let k = 0; k < 14; k++) {
    const x = 11.25 + k * 0.262;
    caja(x, x + 0.14, 0.12, 2.3, 2.79, 2.84, 'metal', 0x2b292b);
  }
  caja(11.15, 14.95, 2.3, 2.45, 2.78, 2.84, 'metal', BLACK);
  ventana('frente', 11.15, 11.55, 3.25, 4.5, 2.9, {vidrio: DARKG, marco: FRAME, grosor: 0.06});
  ventana('frente', 11.55, 14.3, 3.25, 4.5, 2.9, {vidrio: 0x3f5a4c, marco: FRAME, grosor: 0.06});
  ventana('frente', 14.3, 14.75, 3.25, 4.5, 2.9, {vidrio: DARKG, marco: FRAME, grosor: 0.06});
  caja(12.75, 13.05, 2.55, 2.65, 2.66, 2.82, 'metal', 0x2a2626);
  caja(13.3, 13.4, 2.62, 2.78, 2.74, 2.82, 'liso', 0xb5352b);

  // ---------- Stairs ----------
  for (let i = 0; i < 8; i++) {
    const z = -1.5 + i * 0.36, y = 0.17 * (i + 1);
    caja(2.9, 5.0, 0, y, z, z + 0.36, 'concreto', STEP);
    caja(9.4, 10.8, 0, y, z, z + 0.36, 'concreto', STEP);
    pano('frente', 2.9, 5.0, y - 0.05, y - 0.03, z - 0.005 < -1.5 ? -1.5 : z - 0.005, 'liso', 0x9b8e72);
    pano('frente', 9.4, 10.8, y - 0.05, y - 0.03, z - 0.005 < -1.5 ? -1.5 : z - 0.005, 'liso', 0x9b8e72);
  }
  caja(2.9, 6.4, 0, 1.36, 1.38, S, 'concreto', STEP);
  caja(3.7, 6.4, 0, 1.36, S, 3.2, 'concreto', STEP);
  caja(9.4, 10.8, 0, 1.36, 1.38, S, 'concreto', STEP);
  caja(9.6, 10.8, 0, 1.36, S, 2.9, 'concreto', STEP);

  // Slanted white wall between stair and garage ramp
  const wa = 10.8, wb = 11.0, za = -1.1, zb = 2.9, ya = 0.75, yb = 2.5;
  cuad([wa, 0, za], [wa, 0, zb], [wa, yb, zb], [wa, ya, za], 'liso', GROUND);
  cuad([wb, 0, za], [wb, 0, zb], [wb, yb, zb], [wb, ya, za], 'liso', GROUND);
  cuad([wa, 0, za], [wb, 0, za], [wb, ya, za], [wa, ya, za], 'liso', GROUND);
  inclinado(wa, wb, ya, za, yb, zb, 'liso', 0xe4e3e0);

  // ---------- Slate planters ----------
  caja(0, 2.9, 0, 1.3, 0.3, S, 'concreto', SLATE2);
  caja(1.7, 2.9, 0, 0.85, -0.5, 0.3, 'concreto', SLATE);
  caja(5.0, 6.4, 0, 1.6, 0.3, 1.38, 'concreto', SLATE);
  caja(6.4, 9.4, 0, 1.6, 0.3, S, 'concreto', SLATE);
  caja(5.0, 9.0, 0, 0.9, -1.3, 0.3, 'concreto', SLATE);
  for (let k = 1; k < 7; k++) {
    const x = 5.0 + k * 0.571;
    pano('frente', x, x + 0.015, 0, 0.9, -1.31, 'liso', 0x363b3e);
    pano('frente', x, x + 0.015, 0.9, 1.6, 0.29, 'liso', 0x363b3e);
  }
  pano('frente', 5.0, 9.0, 0.45, 0.465, -1.31, 'liso', 0x363b3e);
  pano('frente', 0, 2.9, 0.65, 0.665, 0.29, 'liso', 0x3e4447);
  // low hedges growing in the planters
  for (let k = 0; k < 9; k++) {
    const x = 5.15 + k * 0.41, v = ((k * 5) % 4) * 0.05;
    caja(x, x + 0.41, 0.9, 1.25 + v, -1.12 + v, 0.12, 'liso', k % 2 ? 0x354526 : 0x3e4f2b);
    caja(x, x + 0.41, 1.6, 2.02 + v, 0.42 + v, 1.2, 'liso', k % 2 ? 0x8a8a35 : 0x787f31);
  }
  for (let k = 0; k < 4; k++) {
    const x = 1.8 + k * 0.25;
    caja(x, x + 0.22, 0.85, 1.05 + (k % 2) * 0.08, -0.35, 0.1, 'liso', k % 2 ? 0x4d6a36 : 0x5f7940);
  }

  // ---------- Right party wall ----------
  pano('der', 3.0, 12.0, 0, 4.3, 15.49, 'liso', 0x7f868c);
  for (let k = 1; k < 5; k++) {
    pano('der', 3 + k * 1.8, 3.03 + k * 1.8, 0, 4.3, 15.5, 'liso', 0x646b71);
  }
  for (let f = 0; f < 4; f++) {
    pano('der', 0.8, B, 4.65 + f * H, 4.9 + f * H, 15.48, 'liso', 0xb9b7b2);
  }

  // ---------- Back facade ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.7 : 5.45 + (f - 1) * H;
    rejilla(0.6, 14.9, y, y + 1.45, 5, 1, (a0, a1, y0, y1, i) => {
      if (i === 2) ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.75, y1, B, {vidrio: DARKG, marco: FRAME, nx: 2});
      else ventana('fondo', a0, a1, y0, y1, B, {vidrio: TEAL, marco: FRAME, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
}
