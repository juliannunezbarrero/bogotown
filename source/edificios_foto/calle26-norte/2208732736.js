export const medidas = { ancho: 21.7, fondo: 36.2, alto: 48 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 4.0, H = 2.6, N = 16, T = G + N * H, P = T + 0.7;
  const BR = 0x9e9282, BR2 = 0x978b7c, BROWN = 0x51443f, GREY = 0x6d7476, STRIP = 0x7b8388;
  const CROWN = 0x5c5c60, FR = 0xd3d5d3, GLASS = 0x8fa5b4, RAIL = 0xa9bcc8, BASE = 0x85827b, ROOF = 0x77756f;
  const tones = [0x8fa5b4, 0x7e95a6, 0xa9b8c0, 0x6f8799, 0x9aafbc];
  const tone = (i, j) => tones[(i * 3 + j * 7 + ((i * j) % 4)) % 5];

  // ---------- MASSING ----------
  caja(1.9, 19.8, 0, T, 4.6, 34.8, 'ladrillo', BR2);
  // front: left brick end, grey strip, recess wall, projecting centre, right end
  caja(1.2, 3.9, 0, T, 1.9, 7.2, 'ladrillo', BR);
  caja(3.9, 4.6, 0, P, 2.05, 7.0, 'liso', STRIP);
  caja(4.6, 6.6, 0, T, 3.4, 4.7, 'ladrillo', BR2);
  caja(6.6, 15.1, 0, T, 0.1, 4.7, 'ladrillo', BR);
  caja(17.1, 17.8, 0, P, 3.25, 7.0, 'liso', STRIP);
  caja(17.8, 20.5, 0, T, 3.1, 8.3, 'ladrillo', BR);
  // left facade
  caja(0.6, 1.95, 0, T, 7.2, 8.1, 'liso', BROWN);
  caja(0.7, 1.95, 0, T, 12.3, 14.9, 'ladrillo', BR);
  caja(0.7, 1.95, 0, T, 18.7, 24.3, 'ladrillo', BR);
  caja(0.6, 1.95, 0, T, 28.9, 29.7, 'liso', BROWN);
  caja(1.2, 1.95, 0, T, 29.7, 34.8, 'ladrillo', BR);
  // right facade
  caja(19.75, 21.1, 0, T, 8.3, 9.1, 'liso', BROWN);
  caja(19.75, 21.0, 0, T, 12.3, 14.9, 'ladrillo', BR);
  caja(19.75, 21.0, 0, T, 18.7, 24.3, 'ladrillo', BR);
  caja(19.75, 21.1, 0, T, 28.9, 29.7, 'liso', BROWN);
  caja(19.75, 20.5, 0, T, 29.7, 34.8, 'ladrillo', BR);
  // back
  caja(3.9, 17.7, 0, T, 34.75, 36.1, 'ladrillo', BR);

  // ground floor closing the balcony bays
  const baysL = [[8.1, 12.3, 0.05], [14.9, 18.7, 0.3], [24.3, 28.9, 0.05]];
  const baysR = [[9.1, 12.3, 21.6], [14.9, 18.7, 21.4], [24.3, 28.9, 21.6]];
  for (const b of baysL) caja(0.8, 1.95, 0, G - 0.2, b[0], b[1], 'concreto', BASE);
  for (const b of baysR) caja(19.75, 20.9, 0, G - 0.2, b[0], b[1], 'concreto', BASE);

  // ---------- TOP ----------
  caja(0.45, 1.95, T - 0.45, P, 7.15, 29.75, 'liso', CROWN);
  caja(19.75, 21.25, T - 0.45, P, 8.25, 29.75, 'liso', CROWN);
  caja(4.6, 6.6, T - 0.35, P, 2.1, 3.65, 'liso', CROWN);
  caja(15.1, 17.1, T - 0.35, P, 3.3, 4.85, 'liso', CROWN);
  // brick parapets
  caja(1.2, 3.9, T, P, 1.9, 2.15, 'ladrillo', BR);
  caja(1.2, 1.45, T, P, 2.15, 7.15, 'ladrillo', BR);
  caja(6.6, 15.1, T, P, 0.1, 0.35, 'ladrillo', BR);
  caja(6.6, 6.85, T, P, 0.35, 3.6, 'ladrillo', BR);
  caja(14.85, 15.1, T, P, 0.35, 4.8, 'ladrillo', BR);
  caja(17.8, 20.5, T, P, 3.1, 3.35, 'ladrillo', BR);
  caja(20.25, 20.5, T, P, 3.35, 8.25, 'ladrillo', BR);
  caja(1.2, 1.45, T, P, 29.75, 34.8, 'ladrillo', BR);
  caja(20.25, 20.5, T, P, 29.75, 34.8, 'ladrillo', BR);
  caja(1.45, 3.9, T, P, 34.55, 34.8, 'ladrillo', BR);
  caja(17.7, 20.25, T, P, 34.55, 34.8, 'ladrillo', BR);
  caja(3.9, 17.7, T, P, 35.85, 36.1, 'ladrillo', BR);
  caja(3.9, 4.15, T, P, 34.55, 35.85, 'ladrillo', BR);
  caja(17.45, 17.7, T, P, 34.55, 35.85, 'ladrillo', BR);
  // dark copings on the street corner volumes
  caja(1.17, 3.9, P, P + 0.08, 1.87, 2.18, 'liso', CROWN);
  caja(1.17, 1.48, P, P + 0.08, 2.18, 7.15, 'liso', CROWN);
  caja(6.57, 15.13, P, P + 0.08, 0.07, 0.38, 'liso', CROWN);
  // roof deck and lift/stair core
  techo(1.95, 19.75, 4.7, 34.5, T + 0.03, 'concreto', ROOF);
  techo(6.85, 14.85, 0.35, 4.7, T + 0.03, 'concreto', ROOF);
  caja(7.6, 14.1, T, 47.9, 13.5, 21.0, 'concreto', 0x8b867c);
  techo(7.5, 14.2, 13.4, 21.1, 48, 'concreto', ROOF);

  // ---------- HELPERS ----------
  // sliding balcony door: glass with thin light frame lines
  function door(cara, a0, a1, y0, y1, p, s, col, full) {
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'vidrio', col);
    pano(cara, a0, a1, y1, y1 + 0.08, p + s * 0.04, 'metal', FR);
    if (full) {
      const n = (a1 - a0) > 2.5 ? 3 : 2;
      for (let k = 1; k < n; k++) {
        const c = a0 + (a1 - a0) * k / n;
        pano(cara, c - 0.035, c + 0.035, y0, y1, p + s * 0.05, 'metal', FR);
      }
    }
  }
  function flatWin(cara, a0, a1, y0, y1, p, s, col) {
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'metal', FR);
    pano(cara, a0, a1, y0, y1, p + s * 0.05, 'vidrio', col);
  }
  const win = (cara, a0, a1, y, p, col) =>
    ventana(cara, a0, a1, y + 0.75, y + 2.1, p, { vidrio: col, marco: FR, nx: 3, grosor: 0.06 });

  // ---------- TYPICAL FLOORS ----------
  for (let j = 0; j < N; j++) {
    const y = G + j * H;

    // LEFT (long visible facade)
    win('izq', 3.6, 6.75, y, 1.2, tone(0, j));
    win('izq', 19.9, 23.2, y, 0.7, tone(1, j));
    win('izq', 30.3, 33.4, y, 1.2, tone(2, j));
    for (let i = 0; i < 3; i++) {
      const b = baysL[i], x = b[2], mid = i === 1;
      const top = y + (mid ? 0.12 : 0.36);
      caja(x, 1.95, y - 0.2, top, b[0], b[1], 'concreto', GREY);
      baranda('izq', b[0] + 0.04, b[1] - 0.04, top, x + 0.06, { alto: mid ? 0.9 : 0.68, color: 0x9aa3a6, vidrio: RAIL });
      const h = top + (mid ? 0.86 : 0.64);
      for (const z of [b[0] + 0.05, b[1] - 0.05])
        cuad([x + 0.06, top, z], [0.75, top, z], [0.75, h, z], [x + 0.06, h, z], 'vidrio', RAIL);
      door('izq', b[0] + 0.3, b[1] - 0.3, top, y + 2.15, 1.9, -1, tone(i + 3, j), true);
    }

    // FRONT (main street)
    win('frente', 7.5, 10.2, y, 0.1, tone(4, j));
    win('frente', 11.5, 14.2, y, 0.1, tone(5, j));
    caja(4.6, 6.6, y - 0.2, y + 0.36, 1.75, 3.45, 'concreto', GREY);
    baranda('frente', 4.64, 6.56, y + 0.36, 1.81, { alto: 0.68, color: 0x9aa3a6, vidrio: RAIL });
    door('frente', 4.8, 6.4, y + 0.36, y + 2.15, 3.4, -1, tone(6, j), true);
    caja(15.1, 17.1, y - 0.2, y + 0.36, 2.45, 4.65, 'concreto', GREY);
    baranda('frente', 15.14, 17.06, y + 0.36, 2.51, { alto: 0.68, color: 0x9aa3a6, vidrio: RAIL });
    door('frente', 15.3, 16.9, y + 0.36, y + 2.15, 4.6, -1, tone(7, j), true);

    // RIGHT (inferred, mirrors the left)
    flatWin('der', 4.3, 7.4, y + 0.75, y + 2.1, 20.5, 1, tone(2, j));
    flatWin('der', 19.9, 23.2, y + 0.75, y + 2.1, 21.0, 1, tone(3, j));
    flatWin('der', 30.3, 33.4, y + 0.75, y + 2.1, 20.5, 1, tone(4, j));
    for (let i = 0; i < 3; i++) {
      const b = baysR[i], x = b[2];
      caja(19.75, x, y - 0.2, y + 0.36, b[0], b[1], 'concreto', GREY);
      cuad([x - 0.05, y + 0.36, b[0] + 0.04], [x - 0.05, y + 0.36, b[1] - 0.04],
           [x - 0.05, y + 1.04, b[1] - 0.04], [x - 0.05, y + 1.04, b[0] + 0.04], 'vidrio', RAIL);
      door('der', b[0] + 0.3, b[1] - 0.3, y + 0.36, y + 2.15, 19.8, 1, tone(i, j), false);
    }

    // BACK (inferred)
    rejilla(4.4, 17.2, y + 0.75, y + 2.1, 4, 1, (a0, a1, y0, y1, i) => {
      flatWin('fondo', a0, a1, y0, y1, 36.1, 1, tone(i, j));
    }, { margenX: 0.45, margenY: 0 });
  }

  // ---------- GROUND FLOOR ----------
  pano('frente', 6.6, 15.1, 0, 3.75, 0.07, 'concreto', BASE);
  ventana('frente', 7.1, 9.5, 0.3, 3.1, 0.06, { vidrio: 0x5f7482, marco: 0x4a4d50, nx: 2 });
  ventana('frente', 9.7, 12.0, 0.05, 3.1, 0.06, { vidrio: 0x6b8290, marco: 0x4a4d50, nx: 2 });
  ventana('frente', 12.2, 14.6, 0.3, 3.1, 0.06, { vidrio: 0x5f7482, marco: 0x4a4d50, nx: 2 });
  caja(6.9, 14.8, 3.3, 3.55, -0.9, 0.12, 'concreto', GREY);
  door('frente', 4.8, 6.4, 0.1, 2.6, 3.4, -1, 0x5f7482, true);
  door('frente', 15.3, 16.9, 0.1, 2.6, 4.6, -1, 0x5f7482, true);
  ventana('izq', 3.6, 6.75, 1.2, 2.8, 1.2, { vidrio: GLASS, marco: FR, nx: 3 });
  ventana('izq', 19.9, 23.2, 1.2, 2.8, 0.7, { vidrio: GLASS, marco: FR, nx: 3 });
  ventana('izq', 30.3, 33.4, 1.2, 2.8, 1.2, { vidrio: GLASS, marco: FR, nx: 3 });
  for (const b of baysL) door('izq', b[0] + 0.4, b[1] - 0.4, 0.15, 2.7, 0.8, -1, 0x6f8492, true);
  for (const b of baysR) door('der', b[0] + 0.4, b[1] - 0.4, 0.15, 2.7, 20.9, 1, 0x6f8492, false);
  flatWin('der', 4.3, 7.4, 1.2, 2.8, 20.5, 1, GLASS);
  flatWin('der', 19.9, 23.2, 1.2, 2.8, 21.0, 1, GLASS);
  flatWin('der', 30.3, 33.4, 1.2, 2.8, 20.5, 1, GLASS);
  pano('fondo', 9.8, 11.8, 0, 2.5, 36.13, 'metal', 0x55585a);
  flatWin('fondo', 5.0, 8.2, 1.2, 2.8, 36.1, 1, GLASS);
  flatWin('fondo', 13.4, 16.6, 1.2, 2.8, 36.1, 1, GLASS);
}
