export const medidas = { ancho: 30, fondo: 25, alto: 34.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e4, W2 = 0xd6d7d6, BR = 0x80685c, BR2 = 0x8a5846;
  const DK = 0x2b2a2b, GL = 0x66757a, GD = 0x475257, MR = 0x35312f, RF = 0x8b8a86;
  const B = 2.2, H = 2.75, N = 11, T = B + H * N, P = T + 0.5, BT = T + 1.1;
  const F = 1.3, C = 2.0, X0 = 0.2, X1 = 29.8, ZM = 13.5, RX0 = 1.4, RX1 = 28.6, ZB = 24;
  const op = { vidrio: GL, marco: MR };

  // ---- Base: brick plinth with a dark recessed gap above ----
  caja(0.5, 29.5, 0, B, 2.4, ZM, 'liso', DK);
  caja(X0, X1, 0, 1.35, F + 0.2, 2.4, 'ladrillo', BR2);
  caja(X0, 0.5, 0, B, 2.4, ZM, 'ladrillo', BR2);
  caja(29.5, X1, 0, B, 2.4, ZM, 'ladrillo', BR2);
  caja(RX0, RX1, 0, B, ZM, ZB, 'ladrillo', BR2);
  baranda('frente', X0, X1, 1.35, F + 0.3, { alto: 0.8, color: 0x1d1d1e, cada: 0.6 });

  // ---- Main volumes ----
  caja(X0, X1, B, T, C, ZM, 'liso', W);
  caja(RX0, RX1, B, T, ZM, ZB, 'liso', W);
  techo(X0, X1, C, ZM, T + 0.02, 'concreto', RF);
  techo(RX0, RX1, ZM, ZB, T + 0.02, 'concreto', RF);

  // ---- Roof parapets ----
  caja(X0, X0 + 0.2, T, P, C, ZM, 'liso', W);
  caja(X1 - 0.2, X1, T, P, C, ZM, 'liso', W);
  caja(X0, RX0 + 0.2, T, P, ZM - 0.2, ZM, 'liso', W);
  caja(RX1 - 0.2, X1, T, P, ZM - 0.2, ZM, 'liso', W);
  caja(RX0, RX0 + 0.2, T, P, ZM, ZB, 'liso', W);
  caja(RX1 - 0.2, RX1, T, P, ZM, ZB, 'liso', W);
  caja(RX0, RX1, T, P, ZB - 0.2, ZB, 'liso', W);
  // lift and stair head, set well back
  caja(12, 18, T, 34.6, 9, 14, 'ladrillo', BR);
  techo(11.9, 18.1, 8.9, 14.1, 34.59, 'concreto', RF);

  // ---- Main facade: two mirrored halves ----
  for (let s = 0; s < 2; s++) {
    const m = (a, b) => s ? [30 - b, 30 - a] : [a, b];
    const box = (a, b, y0, y1, z0, z1, mat, col) => {
      const q = m(a, b);
      caja(q[0], q[1], y0, y1, z0, z1, mat, col);
    };
    const win = (a, b, y0, y1, p, o) => {
      const q = m(a, b);
      ventana('frente', q[0], q[1], y0, y1, p, o);
    };
    const top = B + H * (N - 1);

    // white piers and brick window column
    box(2.1, 3.5, B, top, F, C, 'liso', W);
    box(3.5, 5.7, B, top, F + 0.12, C, 'ladrillo', BR);
    box(5.7, 6.4, B, P, F, C, 'liso', W);
    // corner spandrels, leaving notched corner windows
    box(0.2, 2.1, B, B + 0.95, F, C, 'liso', W);
    for (let i = 0; i < N - 1; i++) {
      const y = B + i * H;
      const yEnd = i === N - 2 ? top : y + H + 0.95;
      box(0.2, 2.1, y + 2.45, yEnd, F, C, 'liso', W);
      win(0.28, 2.06, y + 0.98, y + 2.42, C, { vidrio: GL, marco: MR, nx: 2 });
      win(3.62, 5.58, y + 0.95, y + 2.4, F + 0.12, { vidrio: i % 3 === 1 ? 0x8b9694 : GL, marco: MR, nx: 2 });
    }
    // brick top storey with continuous window band
    box(0.2, 5.7, top, top + 0.45, F, C, 'liso', W);
    box(0.2, 5.7, top + 0.45, P, F - 0.05, C, 'ladrillo', BR);
    win(0.35, 5.6, top + 0.65, top + 2.05, F - 0.05, { vidrio: GL, marco: MR, nx: 4 });

    // projecting balcony bay
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      box(6.4, 11.7, y, y + 1.0, 0.05, C, 'liso', W);
      const open = (s === 0 && i === 7) || (s === 1 && i === 9);
      if (open) {
        win(6.6, 11.5, y + 1.0, y + H, C, { vidrio: GD, marco: MR, nx: 4 });
        box(6.4, 6.6, y + 1.0, y + H, 1.3, C, 'liso', W2);
        box(11.5, 11.7, y + 1.0, y + H, 1.3, C, 'liso', W2);
        const q = m(6.5, 11.6);
        baranda('frente', q[0], q[1], y + 1.0, 0.15, { alto: 0.55, color: DK, vidrio: 0x7d8c90 });
      } else {
        box(6.6, 11.5, y + 1.0, y + H, 0.35, C, 'vidrio', GL);
        win(6.6, 11.5, y + 1.0, y + H, 0.35, { vidrio: i % 4 === 1 ? 0x82918f : GL, marco: MR, nx: 4 });
        box(6.45, 11.65, y + 1.0, y + 1.09, 0.08, 0.36, 'metal', DK);
      }
    }
    box(6.4, 11.7, T, BT, 0.05, 4.5, 'liso', W);

    // dark glazed strip beside the central fin
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      const q = m(11.7, 14.1);
      pano('frente', q[0], q[1], y, y + 0.55, C - 0.03, 'ladrillo', BR);
      win(11.75, 14.1, y + 0.55, y + H, C - 0.02, { vidrio: GD, marco: DK, nx: 2, ny: 2 });
    }
    box(11.7, 14.1, T, P, C - 0.1, C + 0.3, 'ladrillo', BR);
  }
  // central white fin, down to the ground
  caja(14.1, 15.9, 0, P + 0.2, F - 0.1, C + 0.4, 'liso', W);

  // ---- Side facades ----
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq';
    const d = s ? 1 : -1;
    const p = s ? X1 : X0;
    const r = s ? RX1 : RX0;
    const e = 0.03 * d;
    // narrow brick strip and tall glazed strip framed in brick
    pano(cara, 7.3, 8.3, B, T, p + e, 'ladrillo', BR2);
    pano(cara, 9.6, 13.1, B, T, p + e, 'ladrillo', BR2);
    if (s) caja(X1 - 0.3, X1 + 0.05, T, BT, 9.6, 13.1, 'ladrillo', BR);
    else caja(X0 - 0.05, X0 + 0.3, T, BT, 9.6, 13.1, 'ladrillo', BR);
    ventana(cara, 10.4, 12.3, 0.05, B - 0.1, p, { vidrio: GD, marco: DK, nx: 2 });
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      ventana(cara, 7.5, 8.1, y + 0.95, y + 2.3, p + e, op);
      ventana(cara, 10.4, 12.3, y + 0.1, y + H - 0.05, p + e, { vidrio: GD, marco: DK, nx: 2, ny: 2 });
      ventana(cara, 14.9, 15.5, y + 1.2, y + 1.9, r, op);
      // rear balcony stack
      const a = s ? RX1 : 0.1, b = s ? 29.9 : RX0;
      caja(a, b, y, y + 1.0, 17, 22.5, 'liso', W);
      const ga = s ? RX1 : 0.4, gb = s ? 29.6 : RX0;
      caja(ga, gb, y + 1.0, y + H, 17.2, 22.3, 'vidrio', GL);
      ventana(cara, 17.2, 22.3, y + 1.0, y + H, s ? 29.6 : 0.4, { vidrio: GL, marco: MR, nx: 4 });
    }
    caja(s ? RX1 - 1 : 0.1, s ? 29.9 : RX0 + 1, T, T + 0.8, 17, 22.5, 'liso', W);
  }

  // ---- Back facade (inferred, same language) ----
  pano('fondo', 4.2, 6.6, B, T, ZB + 0.03, 'ladrillo', BR2);
  pano('fondo', 23.4, 25.8, B, T, ZB + 0.03, 'ladrillo', BR2);
  pano('fondo', 13.6, 16.4, B, T, ZB + 0.03, 'ladrillo', BR2);
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    ventana('fondo', 4.4, 6.4, y + 0.95, y + 2.4, ZB + 0.03, op);
    ventana('fondo', 23.6, 25.6, y + 0.95, y + 2.4, ZB + 0.03, op);
    ventana('fondo', 14, 16, y + 0.5, y + 2.6, ZB + 0.03, { vidrio: GD, marco: DK });
    for (let s = 0; s < 2; s++) {
      const a = s ? 17.8 : 7.4, b = a + 4.8;
      caja(a, b, y, y + 1.0, ZB, 24.9, 'liso', W);
      caja(a + 0.2, b - 0.2, y + 1.0, y + H, ZB, 24.6, 'vidrio', GL);
      ventana('fondo', a + 0.2, b - 0.2, y + 1.0, y + H, 24.6, { vidrio: GL, marco: MR, nx: 3 });
    }
  }
  caja(7.4, 12.2, T, T + 0.8, ZB - 1, 24.9, 'liso', W);
  caja(17.8, 22.6, T, T + 0.8, ZB - 1, 24.9, 'liso', W);
}
