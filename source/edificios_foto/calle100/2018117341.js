export const medidas = { ancho: 33, fondo: 34.3, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98a5e, BR2 = 0xa87850, BR3 = 0x9c6c48, CREMA = 0xcfc6b4, CORN = 0xb9b3a6;
  const VID = 0x51606a, VID2 = 0x6f8288, NEGRO = 0x1f2023, OSC = 0x2b2a2b, TEJA = 0x323135;
  const BEIGE = 0x8f8058, VERDE = 0x56683a;
  const L = 0.4, R = 26, ZB = 33.9, H = 2.8, Y0 = 3.3, YT = 14.5;
  const marco = { vidrio: VID, marco: CREMA, grosor: 0.17, saliente: 0.08 };
  const vent = (cara, a0, a1, y0, y1, p, nx, extra) =>
    ventana(cara, a0, a1, y0, y1, p, Object.assign({}, marco, { nx: nx, ny: 1 }, extra || {}));

  // ---------- main volumes ----------
  caja(1.2, R, 0, Y0, 1.2, 33.5, 'ladrillo', BR2);
  caja(L, 25, Y0, YT, 1.0, ZB, 'ladrillo', BR);
  // front layer, leaving the central recess and the corner bays open
  caja(1.9, 8.6, Y0, YT, 0, 1.0, 'ladrillo', BR);
  caja(13.4, 22, Y0, YT, 0, 1.0, 'ladrillo', BR);
  caja(8.6, 9.1, Y0, YT, 0.5, 1.0, 'ladrillo', BR2);
  // right-hand layer, with two recessed balconies on the top floor
  const yTop = Y0 + 3 * H;
  caja(25, R, Y0, yTop, 1.0, ZB, 'ladrillo', BR);
  caja(25, R, yTop, YT, 1.0, 8, 'ladrillo', BR);
  caja(25, R, yTop, YT, 10.2, 18.8, 'ladrillo', BR);
  caja(25, R, yTop, YT, 21.4, ZB, 'ladrillo', BR);
  for (const [a, b] of [[8, 10.2], [18.8, 21.4]]) {
    caja(25, R, 14.0, YT, a, b, 'ladrillo', BR);
    ventana('der', a + 0.15, b - 0.15, yTop + 0.1, 13.9, 25, { vidrio: VID, marco: OSC, nx: 2 });
    baranda('der', a, b, yTop, 25.93, { alto: 1.0, color: NEGRO, cada: 0.2 });
  }

  // ---------- corner bays ----------
  for (const [x0, x1, lado, pl, corner] of [[22, R, 'der', R, 1], [L, 1.9, 'izq', L, 0]]) {
    const s = corner ? -1 : 1;
    for (let f = 0; f < 3; f++) {
      const y = Y0 + f * H;
      caja(x0, x1, y, y + 0.3, 0, 1.0, 'ladrillo', BR);
      caja(x0, x1, y + 2.65, y + H, 0, 1.0, 'ladrillo', BR);
      ventana('frente', x0 + 0.1, x1 - 0.1, y + 0.32, y + 2.62, 1.0,
        { vidrio: VID2, marco: OSC, nx: corner ? 4 : 2 });
      // railing and security grille
      baranda('frente', x0, x1, y + 0.3, 0.07, { alto: 1.0, color: NEGRO, cada: 0.18 });
      baranda(lado, 0.05, 1.0, y + 0.3, pl + s * 0.07, { alto: 1.0, color: NEGRO, cada: 0.18 });
      baranda('frente', x0, x1, y + 0.3, 0.12, { alto: 2.35, color: NEGRO, cada: 0.36 });
      baranda(lado, 0.05, 1.0, y + 0.3, pl + s * 0.12, { alto: 2.35, color: NEGRO, cada: 0.32 });
      const c = pl + s * 0.06;
      caja(c - 0.05, c + 0.05, y + 0.3, y + 2.65, 0.01, 0.11, 'metal', NEGRO);
    }
    // top floor: glazed corner
    caja(x0, x1, yTop, YT, 0, 1.0, 'ladrillo', BR);
    vent('frente', x0 + (corner ? 0.05 : 0.02), x1 - 0.02, yTop + 0.4, yTop + 2.4, 0, corner ? 2 : 1, { vidrio: VID2 });
    vent(lado, 0.02, 0.98, yTop + 0.4, yTop + 2.4, pl, 1, { vidrio: VID2 });
  }

  // ---------- main facade windows ----------
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H;
    vent('frente', 3.6, 7.4, y + 0.4, y + 2.4, 0, 3);
    vent('frente', 14.4, 19.1, y + 0.4, y + 2.4, 0, 3);
    // horizontal strips in the central recess
    ventana('frente', 9.3, 13.3, y + 0.85, y + 2.05, 1.0, { vidrio: VID, marco: OSC, grosor: 0.07, nx: 4 });
    caja(9.1, 13.4, y + 0.67, y + 0.82, 0.85, 1.0, 'ladrillo', BR3);
  }
  // brick courses
  caja(1.9, 8.6, 14.0, 14.12, -0.05, 0, 'ladrillo', BR3);
  caja(13.4, 22, 14.0, 14.12, -0.05, 0, 'ladrillo', BR3);
  caja(R, R + 0.05, 14.0, 14.12, 1.0, ZB, 'ladrillo', BR3);
  caja(1.9, 8.6, Y0, Y0 + 0.14, -0.05, 0, 'ladrillo', BR3);
  caja(13.4, 22, Y0, Y0 + 0.14, -0.05, 0, 'ladrillo', BR3);

  // ---------- right side ----------
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H;
    vent('der', 1.4, 4.7, y + 0.4, y + 2.4, R, 2);
    if (f < 3) {
      if (f > 0) ventana('der', 6.4, 7.4, y + 0.9, y + 1.95, R, { vidrio: VID, marco: OSC });
      vent('der', 8.8, 14, y + 0.4, y + 2.4, R, 3);
      vent('der', 16.4, 22, y + 0.4, y + 2.4, R, 3);
      vent('der', 25.2, 28.2, y + 0.4, y + 2.4, R, 2);
    } else {
      vent('der', 10.8, 13.4, y + 0.4, y + 2.4, R, 2);
      vent('der', 15.2, 17.5, y + 0.4, y + 2.4, R, 1);
      vent('der', 28.4, 33, y + 0.4, y + 2.4, R, 2);
    }
  }

  // ---------- left side and back (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H;
    for (const [a, b, n] of [[3, 6.6, 2], [9, 13.5, 3], [20, 24.5, 3], [27.5, 31.5, 2]])
      vent('izq', a, b, y + 0.4, y + 2.4, L, n);
    ventana('izq', 16, 17.2, y + 0.9, y + 1.95, L, { vidrio: VID, marco: OSC });
    for (const [a, b, n] of [[2.5, 6.5, 2], [8.5, 12, 2], [15, 18.5, 2], [20.5, 24.5, 2]])
      vent('fondo', a, b, y + 0.4, y + 2.4, ZB, n);
  }
  for (const a of [5, 12, 19, 26])
    ventana('izq', a, a + 2, 1.2, 2.4, 1.2, { vidrio: VID, marco: OSC, nx: 2 });

  // ---------- cornice ----------
  caja(0.2, 26.2, 14.3, 14.55, -0.2, 34.1, 'concreto', 0xa8a195);
  caja(0, 26.4, YT, 15.1, -0.4, 34.3, 'concreto', CORN);

  // ---------- dark hipped roof with flat top ----------
  const a0 = 0.5, a1 = 25.9, c0 = 0.1, c1 = 33.8, d = 3.5, yb = 15.1, yr = 18.1;
  const A = [a0, yb, c0], B = [a1, yb, c0], C = [a1, yb, c1], D = [a0, yb, c1];
  const E = [a0 + d, yr, c0 + d], F = [a1 - d, yr, c0 + d], G = [a1 - d, yr, c1 - d], I = [a0 + d, yr, c1 - d];
  cuad(A, B, F, E, 'liso', TEJA);
  cuad(B, C, G, F, 'liso', TEJA);
  cuad(C, D, I, G, 'liso', TEJA);
  cuad(D, A, E, I, 'liso', TEJA);
  techo(a0 + d, a1 - d, c0 + d, c1 - d, yr, 'liso', 0x3b3a3d);
  // roof dormers
  for (const x of [5.4, 14]) {
    caja(x, x + 2.6, yb, 17.2, 1.1, 3.6, 'ladrillo', BR3);
    caja(x - 0.12, x + 2.72, 17.2, 17.32, 0.95, 3.6, 'liso', TEJA);
    ventana('frente', x + 0.2, x + 2.4, 16.1, 17.1, 1.1, { vidrio: VID, marco: 0x7a4a33, nx: 2 });
  }
  for (const z of [8, 20]) {
    caja(22.6, 24.9, yb, 17.2, z, z + 2.6, 'ladrillo', BR3);
    caja(22.6, 25.05, 17.2, 17.32, z - 0.12, z + 2.72, 'liso', TEJA);
    ventana('der', z + 0.2, z + 2.4, 16.1, 17.1, 24.9, { vidrio: VID, marco: 0x7a4a33, nx: 2 });
  }

  // ---------- chimneys ----------
  for (const [x, w] of [[2.2, 1.2], [19.5, 1.4]]) {
    const z0 = 0, z1 = 1.2;
    caja(x, x + w, 15.0, 16.9, z0, z1, 'ladrillo', BR2);
    caja(x - 0.08, x + w + 0.08, 16.9, 17.05, z0 - 0.08, z1 + 0.08, 'ladrillo', BR3);
    caja(x + 0.14, x + w - 0.14, 17.05, 17.6, z0 + 0.14, z1 - 0.14, 'liso', 0x2a211c);
    for (let i = 0; i < 4; i++) {
      const px = x + i * (w - 0.18) / 3;
      caja(px, px + 0.18, 17.05, 17.6, z0, z0 + 0.18, 'ladrillo', BR2);
      caja(px, px + 0.18, 17.05, 17.6, z1 - 0.18, z1, 'ladrillo', BR2);
    }
    caja(x - 0.08, x + w + 0.08, 17.6, 17.8, z0 - 0.08, z1 + 0.08, 'ladrillo', BR3);
  }

  // ---------- ground floor, main facade ----------
  // entrance canopy with the building name
  caja(7.6, 13.7, 2.75, 3.45, -1.0, 1.2, 'concreto', 0xc4baa2);
  aviso('frente', 8.2, 11.6, 2.83, 3.38, -1.02, 'ASTURIAS', { fondo: 0xc4baa2, tinta: 0x3a3029 });
  pano('frente', 8.4, 13.2, 0.1, 2.75, 1.17, 'liso', 0x3a2c24);
  ventana('frente', 8.6, 10, 0.3, 2.6, 1.16, { vidrio: VID, marco: 0x5b3a28, nx: 2 });
  ventana('frente', 10.2, 12, 0.1, 2.6, 1.16, { vidrio: VID, marco: 0x5b3a28, nx: 2 });
  ventana('frente', 12.2, 13.1, 0.3, 2.6, 1.16, { vidrio: VID, marco: 0x5b3a28 });
  caja(7.8, 13.5, 0, 0.12, -0.6, 1.2, 'concreto', 0x9a8f82);
  ventana('frente', 14.2, 15, 1.1, 2.6, 1.2, { vidrio: VID, marco: 0x8a5433, grosor: 0.12, ny: 2 });
  // metal gate
  pano('frente', 15.8, 18, 0.05, 2.7, 1.17, 'metal', BEIGE);
  pano('frente', 15.95, 17.85, 1.7, 2.55, 1.15, 'liso', OSC);
  baranda('frente', 15.8, 18, 0.05, 1.12, { alto: 2.65, color: BEIGE, cada: 0.2 });
  ventana('frente', 20.2, 22.2, 1.1, 2.6, 1.2, { vidrio: VID, marco: 0x8a5433, grosor: 0.1, nx: 3 });
  ventana('frente', 3.8, 5.4, 1.3, 2.5, 1.2, { vidrio: VID, marco: 0x8a5433, nx: 2 });

  // brick planters
  for (const [x0, x1, h] of [[2, 7.2, 0.65], [18.5, 24.6, 0.9]]) {
    caja(x0, x1, 0, h, -1.4, 1.2, 'ladrillo', BR2);
    caja(x0 - 0.05, x1 + 0.05, h, h + 0.08, -1.45, 1.2, 'ladrillo', BR3);
    caja(x0 + 0.25, x1 - 0.25, h, h + 0.3, -1.15, 0.8, 'liso', VERDE);
  }

  // ---------- garage podium with planted terrace ----------
  caja(R, 33, 0, Y0, 1.0, 33.5, 'ladrillo', BR2);
  techo(R, 32.6, 1.4, 33.1, Y0 + 0.02, 'concreto', 0x9b8878);
  caja(32.3, 33, 0, 3.2, 0.4, 1.0, 'ladrillo', BR);
  caja(R, 26.35, 0, 3.2, 0.4, 1.2, 'ladrillo', BR2);
  caja(R, 33, 3.1, 5.2, 0.4, 1.7, 'ladrillo', BR);
  caja(32.5, 33, Y0, 5.2, 1.7, 33.5, 'ladrillo', BR);
  caja(R, 32.5, Y0, 5.2, 33.1, 33.5, 'ladrillo', BR);
  caja(R, 33, 5.2, 5.28, 0.36, 0.7, 'ladrillo', BR3);
  caja(R + 0.1, 32.6, 5.2, 5.75, 0.75, 1.6, 'liso', VERDE);
  caja(31.7, 32.5, Y0, 5.7, 1.7, 32.8, 'liso', VERDE);
  baranda('frente', R, 33, 5.28, 0.5, { alto: 1.15, color: NEGRO, cada: 0.22 });
  baranda('der', 0.5, 33.4, 5.2, 32.92, { alto: 1.2, color: NEGRO, cada: 0.35 });

  // garage door: beige sheet with barred openings
  pano('frente', 26.35, 32.3, 0, 3.1, 0.95, 'metal', BEIGE);
  pano('frente', 26.5, 32.15, 2.4, 2.98, 0.93, 'liso', OSC);
  pano('frente', 26.5, 32.15, 1.35, 2.1, 0.93, 'liso', OSC);
  baranda('frente', 26.35, 32.3, 0.02, 0.89, { alto: 3.05, color: BEIGE, cada: 0.22 });
  caja(26.35, 32.3, 2.12, 2.36, 0.84, 0.95, 'metal', BEIGE);
  caja(26.35, 32.3, 1.15, 1.32, 0.84, 0.95, 'metal', BEIGE);
  caja(29.27, 29.4, 0, 3.1, 0.84, 0.95, 'metal', 0x7d6f4b);
  caja(29.5, 30.1, 1.4, 1.8, 0.8, 0.95, 'liso', 0xe3d22c);
  caja(29.4, 30.3, 1.12, 1.32, 0.8, 0.95, 'liso', 0xe3d22c);
}
