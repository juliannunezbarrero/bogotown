export const medidas = { ancho: 18.0, fondo: 24.9, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xbdb8a8, CREMA2 = 0xaea898, MARRON = 0x3a2d28, MARCO = 0x2b2523;
  const VID = 0x4c565b, VIDOSC = 0x3a4448, ANTEP = 0x3f2b28, NEGRO = 0x1a1a1b;
  const PAPEL = 0xc6cabd, TECHO = 0x77756f;
  const W = 17.8, F = 0.9, B = 24.6, PB = 1.3;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.8, PB, B, 'concreto', CREMA2);
  caja(0, W, 2.8, 12.2, F, B, 'concreto', CREMA);
  techo(0.2, W - 0.2, F, B - 0.2, 12.22, 'concreto', TECHO);

  // concrete band above the ground floor, and top parapet
  caja(0, W, 2.75, 3.4, 0.6, PB, 'concreto', CREMA);
  caja(0, W, 11.2, 12.7, 0.6, F, 'concreto', CREMA);
  caja(0, 0.2, 12.2, 12.7, F, B, 'concreto', CREMA);
  caja(W - 0.2, W, 12.2, 12.7, F, B, 'concreto', CREMA);
  caja(0.2, W - 0.2, 12.2, 12.7, B - 0.2, B, 'concreto', CREMA);
  // edge of the right side wall
  caja(17.45, W, 3.4, 11.2, 0.6, F, 'concreto', CREMA);
  caja(17.45, W, 0, 2.75, 0.7, PB, 'concreto', CREMA2);

  // ---------- curtain wall: 4 bays x 5 rows ----------
  const ejes = [0.15, 4.4, 8.75, 13.1, 17.35];
  const filas = [
    [3.4, 5.6, 0],
    [5.6, 7.0, 1],
    [7.0, 8.4, 0],
    [8.4, 9.8, 1],
    [9.8, 11.2, 0]
  ];
  pano('frente', 0, 17.45, 3.4, 11.2, F - 0.01, 'liso', MARCO);
  for (let i = 0; i < 5; i++) {
    const h = (i === 0 || i === 4) ? 0.12 : 0.19;
    caja(ejes[i] - h, ejes[i] + h, 3.4, 11.2, 0.62, F, 'metal', MARRON);
  }
  for (let b = 0; b < 4; b++) {
    const x0 = ejes[b] + (b === 0 ? 0.12 : 0.19);
    const x1 = ejes[b + 1] - (b === 3 ? 0.12 : 0.19);
    const a = x0 + 0.38, c = x1 - 0.38, m = (a + c) / 2;
    for (let r = 0; r < 5; r++) {
      const y0 = filas[r][0], y1 = filas[r][1], ant = filas[r][2];
      const v = ant ? ANTEP : (r === 0 ? VIDOSC : VID);
      const o = { vidrio: v, marco: MARCO, grosor: 0.04, saliente: 0.05 };
      ventana('frente', x0, a, y0, y1, F - 0.02, o);
      ventana('frente', c, x1, y0, y1, F - 0.02, o);
      if (r === 0) {
        ventana('frente', a, c, y0, y1, F - 0.02, o);
      } else {
        // pale curtains behind the top floor glass of the two left bays
        const o2 = (r === 4 && b < 2)
          ? { vidrio: 0x8b908e, marco: MARCO, grosor: 0.04, saliente: 0.05 } : o;
        ventana('frente', a, m, y0, y1, F - 0.02, o2);
        ventana('frente', m, c, y0, y1, F - 0.02, o2);
      }
      if (r > 0) caja(x0, x1, y0 - 0.035, y0 + 0.035, 0.77, F, 'metal', MARCO);
    }
    // projecting vertical mullions
    caja(a - 0.035, a + 0.035, 3.4, 11.2, 0.72, F, 'metal', MARRON);
    caja(c - 0.035, c + 0.035, 3.4, 11.2, 0.72, F, 'metal', MARRON);
    caja(m - 0.03, m + 0.03, 5.6, 11.2, 0.75, F, 'metal', MARRON);
  }
  // white notice stuck on the first floor window
  pano('frente', 2.65, 3.7, 3.6, 4.4, 0.81, 'liso', 0xd8dcda);

  // ---------- recessed ground floor ----------
  pano('frente', 0, 17.45, 0, 2.75, PB - 0.01, 'liso', NEGRO);
  const pilares = [[0, 0.5], [4.15, 4.5], [8.3, 8.65], [12.65, 12.95], [17.15, 17.45]];
  for (const q of pilares) caja(q[0], q[1], 0, 2.75, 1.05, PB, 'liso', NEGRO);
  caja(0, 17.45, 0, 0.12, 1.12, PB, 'concreto', 0x4a4744);
  caja(0, 17.45, 2.2, 2.3, 1.12, PB, 'metal', NEGRO);
  const vb = (x0, x1, y0, y1, vidrio, nx) =>
    ventana('frente', x0, x1, y0, y1, PB - 0.02, { vidrio: vidrio, marco: 0x202020, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: 1 });
  // transom lights
  vb(0.5, 4.15, 2.3, 2.75, 0x2b3032, 2);
  vb(4.5, 8.3, 2.3, 2.75, 0x2b3032, 2);
  vb(8.65, 12.65, 2.3, 2.75, 0x2b3032, 2);
  vb(12.95, 17.15, 2.3, 2.75, 0x2b3032, 2);
  // bay 1: papered window and door
  vb(0.5, 3.2, 0.12, 2.2, PAPEL);
  vb(3.25, 4.15, 0.12, 2.2, 0xaeb5a9);
  // bay 2: papered door and window
  vb(4.5, 5.45, 0.12, 2.2, 0xb5bcaf);
  vb(5.5, 8.3, 0.12, 2.2, PAPEL);
  caja(5.24, 5.29, 0.85, 1.4, 1.18, PB, 'metal', 0x222222);
  // bay 3: security grille and door
  vb(8.65, 11.5, 0.12, 2.2, 0x23282a, 2);
  for (let x = 8.8; x < 11.45; x += 0.15) {
    caja(x, x + 0.025, 0.12, 2.2, 1.19, 1.24, 'metal', 0x36383a);
  }
  caja(8.65, 11.5, 1.1, 1.15, 1.19, 1.24, 'metal', 0x36383a);
  vb(11.55, 12.65, 0.12, 2.2, 0x4a5052);
  // bay 4: door and window
  vb(12.95, 13.9, 0.12, 2.2, 0x353c3e);
  vb(13.95, 17.15, 0.12, 2.2, 0x353c3e);
  // posters and moving notices
  aviso('frente', 1.4, 2.3, 1.72, 2.08, 1.22, 'NOS TRASLADAMOS', { fondo: 0xd2d5cb, tinta: 0x333333 });
  aviso('frente', 6.5, 7.4, 1.72, 2.08, 1.22, 'NOS TRASLADAMOS', { fondo: 0xd2d5cb, tinta: 0x333333 });
  pano('frente', 11.75, 12.4, 1.55, 2.08, 1.22, 'liso', 0xb9a79c);
  pano('frente', 13.1, 13.7, 1.55, 2.08, 1.22, 'liso', 0xb8bfc0);
  pano('frente', 14.1, 14.55, 0.65, 1.45, 1.22, 'liso', 0xd0d3ce);

  // ---------- set back glazed penthouse ----------
  const P = 1.4, PF = 15.5, XM = 8.9;
  caja(0.25, XM, 12.2, 14.45, P, PF, 'liso', 0x4a4340);
  caja(XM, 17.5, 12.2, 14.3, P, PF, 'liso', 0x4a4340);
  // left half: deep dark eave
  caja(0, XM + 0.1, 14.45, 14.8, 0.65, PF + 0.2, 'metal', 0x3c4242);
  techo(0.1, XM, 0.75, PF + 0.1, 14.805 - 0.01, 'metal', 0x6b6f6e);
  const op = { vidrio: 0x687175, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  for (let b = 0; b < 2; b++) {
    const x0 = b === 0 ? 0.3 : 4.55, x1 = b === 0 ? 4.25 : 8.75;
    const a = x0 + 0.35, c = x1 - 0.35, m = (a + c) / 2;
    ventana('frente', x0, a, 12.5, 14.4, P, op);
    ventana('frente', a, m, 12.5, 14.4, P, op);
    ventana('frente', m, c, 12.5, 14.4, P, op);
    ventana('frente', c, x1, 12.5, 14.4, P, op);
  }
  caja(4.27, 4.53, 12.2, 14.45, 1.25, P, 'metal', MARRON);
  // right half: continuous glass under a thin ribbed roof
  const n = 6, paso = (17.5 - XM) / n;
  for (let i = 0; i < n; i++) {
    const x = XM + i * paso;
    ventana('frente', x, x + paso, 12.5, 14.25, P, { vidrio: 0x5a5553, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    if (i % 2 === 0) caja(x, x + 0.1, 12.2, 14.3, 1.25, P, 'metal', MARRON);
  }
  caja(17.4, 17.5, 12.2, 14.3, 1.25, P, 'metal', MARRON);
  caja(XM + 0.1, 17.65, 14.3, 14.4, 0.85, PF + 0.1, 'metal', 0x4a3f3a);
  for (let i = 0; i <= 12; i++) {
    const x = XM + 0.15 + i * 0.695;
    caja(x, x + 0.06, 14.4, 14.48, 0.75, 3.2, 'metal', MARCO);
  }
  // penthouse glazing on the sides and back
  for (let i = 0; i < 8; i++) {
    const z = P + 0.1 + i * 1.72;
    ventana('der', z, z + 1.72, 12.75, 14.25, 17.5, op);
  }
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 0.8 + i * 4.15, 4.4 + i * 4.15, 12.6, 14.2, PF, { vidrio: VID, marco: MARCO, nx: 3 });
  }

  // ---------- rear roof: stair and machine room ----------
  caja(6.5, 11, 12.2, 14.5, 18.5, 22.5, 'concreto', CREMA2);
  techo(6.6, 10.9, 18.6, 22.4, 14.52, 'concreto', TECHO);
  ventana('fondo', 7.2, 8.4, 13.2, 14.0, 22.5, { vidrio: VID, marco: MARCO });
  pano('frente', 8.2, 9.1, 12.22, 14.2, 18.48, 'metal', 0x55585a);

  // ---------- back facade ----------
  const pisos = [[4.1, 5.6], [7.0, 8.4], [9.8, 11.1]];
  for (const q of pisos) {
    for (let b = 0; b < 4; b++) {
      const x0 = 0.6 + b * 4.25;
      ventana('fondo', x0, x0 + 3.8, q[0], q[1], B, { vidrio: VID, marco: MARCO, nx: 4 });
    }
  }
  for (let b = 0; b < 3; b++) {
    ventana('fondo', 0.6 + b * 4.25, 4.4 + b * 4.25, 1.1, 2.4, B, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  }
  pano('fondo', 14.2, 15.4, 0, 2.3, B + 0.02, 'metal', 0x4a4d4e);
}
