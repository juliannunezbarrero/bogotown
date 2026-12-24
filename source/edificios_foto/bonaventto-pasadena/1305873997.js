export const medidas = { ancho: 36.1, fondo: 27.2, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674a, BR2 = 0x8f5139, CR = 0xcfc5b0, CR2 = 0xc4b99f, MET = 0xb4b8ba, RAIL = 0x85898b;
  const GL = 0x9aa8b0, GD = 0x66747c, FROST = 0x8c9ca3, DARK = 0x4a4b50, WOOD = 0x7d3b26;
  const W = 0.7, R = 2.2, B = 26.7, X0 = 0.12, X1 = 36.04, TOP = 14.2;
  const F = [3.45, 6.1, 8.75, 11.4];

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.8, 0.9, B, 'liso', CR);
  caja(X0, X1, 2.8, TOP, R, B, 'ladrillo', BR);
  const muro = (a, b, y0, y1, z) => caja(a, b, y0, y1, z, R, 'ladrillo', BR);
  const pretil = (a, b, y1, z) => caja(a, b, TOP, y1, z, z + 0.3, 'ladrillo', BR);
  muro(X0, 7.1, 2.8, TOP, W);      pretil(X0, 7.1, 14.65, W);
  muro(7.1, 8.9, 8.2, TOP, 0.25);  pretil(7.1, 8.9, 14.9, 0.25);
  muro(11.7, 13.1, 2.8, 14.1, 0.4);
  muro(15.4, 20.4, 2.8, TOP, W);   pretil(15.4, 20.4, 14.65, W);
  muro(22.3, 24.8, 2.8, TOP, 0.4);
  caja(22.3, 24.8, TOP, 15.4, 0.4, 2.4, 'ladrillo', BR);
  muro(28.6, X1, 2.8, TOP, W);     pretil(28.6, X1, 14.65, W);

  // soldier course along the bottom of the brickwork
  [[X0, 1.1], [3.8, 7.1], [15.6, 20.4], [28.7, 31.9], [34.9, X1]].forEach(s =>
    pano('frente', s[0], s[1], 2.8, 3.03, W - 0.012, 'ladrillo', BR2));
  pano('frente', 11.7, 13.1, 2.8, 3.03, 0.388, 'ladrillo', BR2);
  pano('frente', 22.3, 24.8, 2.8, 3.03, 0.388, 'ladrillo', BR2);
  pano('frente', 7.1, 8.9, 8.2, 8.45, 0.238, 'ladrillo', BR2);

  // ---------- helpers ----------
  // steel railing with horizontal bars and side returns
  const reja = (a, b, y, z, h, zb) => {
    const t = 0.035, n = 5;
    for (let i = 1; i <= n; i++) {
      const yy = y + h * i / n, g = i === n ? 0.055 : 0.025;
      caja(a, b, yy - g, yy, z, z + t, 'metal', RAIL);
      if (zb > z + 0.1) {
        caja(a, a + t, yy - g, yy, z, zb, 'metal', RAIL);
        caja(b - t, b, yy - g, yy, z, zb, 'metal', RAIL);
      }
    }
    const m = Math.max(1, Math.round((b - a) / 1.0));
    for (let i = 0; i <= m; i++) {
      const x = a + (b - a - 0.04) * i / m;
      caja(x, x + 0.04, y, y + h, z, z + 0.045, 'metal', RAIL);
    }
  };
  // punched window with brick lintel and sill
  const hueco = (a, b, y0, y1, z, nx, ny) => {
    pano('frente', a - 0.08, b + 0.08, y1, y1 + 0.22, z - 0.012, 'ladrillo', BR2);
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0, z - 0.06, z + 0.05, 'ladrillo', BR2);
    ventana('frente', a, b, y0, y1, z, {vidrio: GL, marco: MET, grosor: 0.06, nx: nx || 2, ny: ny || 1});
  };

  // ---------- projecting stone bays with corner glazing ----------
  const VB = [[3.9, 5.3], [6.42, 7.85], [9.0, 10.55], [11.45, 13.2]];
  const mirador = (a, b, zf, nx) => {
    caja(a, b, 2.8, 13.25, zf, W + 0.05, 'concreto', CR);
    caja(a, b, 13.25, 15.0, zf, 1.2, 'ladrillo', BR);
    pano('frente', a, b, 13.25, 13.47, zf - 0.012, 'ladrillo', BR2);
    VB.forEach((v, k) => {
      ventana('frente', a + 0.04, b - 0.04, v[0], v[1], zf, {vidrio: GL, marco: MET, grosor: 0.06, nx: nx});
      ventana('der', zf + 0.03, W - 0.03, v[0], v[1], b, {vidrio: GL, marco: MET, grosor: 0.05, saliente: 0.03});
      ventana('izq', zf + 0.03, W - 0.03, v[0], v[1], a, {vidrio: GL, marco: MET, grosor: 0.05, saliente: 0.03});
      if (k === 3) reja(a + 0.03, b - 0.03, v[0], zf - 0.1, 0.8, zf);
    });
  };
  mirador(1.1, 3.8, 0.15, 3);
  mirador(31.9, 34.9, 0.2, 3);

  // central bay: two glazed floors below, two open balconies above
  caja(20.4, 22.3, 2.8, 7.9, 0.2, R, 'concreto', CR);
  for (let k = 0; k < 2; k++) {
    ventana('frente', 20.44, 22.26, VB[k][0], VB[k][1], 0.2, {vidrio: GL, marco: MET, grosor: 0.06, nx: 2});
    ventana('izq', 0.23, W - 0.03, VB[k][0], VB[k][1], 20.4, {vidrio: GL, marco: MET, grosor: 0.05, saliente: 0.03});
  }
  caja(20.4, 22.3, 7.9, 8.8, 0.15, R, 'concreto', CR);
  caja(20.4, 22.3, 10.75, 11.4, -0.1, R, 'concreto', CR);
  caja(20.4, 22.3, 13.55, 15.0, 0.2, R, 'ladrillo', BR);
  pano('frente', 20.4, 22.3, 13.55, 13.77, 0.188, 'ladrillo', BR2);
  ventana('frente', 20.6, 22.1, 8.85, 10.6, R, {vidrio: GL, marco: MET, nx: 2});
  ventana('frente', 20.6, 22.1, 11.45, 13.35, R, {vidrio: GL, marco: MET, nx: 2});
  reja(20.44, 22.26, 8.8, 0.18, 0.75, W);
  reja(20.44, 22.26, 11.4, -0.06, 0.85, 0.4);

  // ---------- recessed balconies ----------
  const balcon = (a, b, k, zf, sa, sb, nx) => {
    const y = F[k], bot = k === 0 ? 2.8 : y - 0.6;
    caja(sa, sb, bot, y, zf, 0.4, 'concreto', CR);
    caja(a, b, bot, y - 0.05, 0.4, R, 'concreto', CR2);
    ventana('frente', a + 0.3, b - 0.3, y, y + 1.9, R, {vidrio: GD, marco: MET, grosor: 0.07, nx: nx});
    reja(sa + 0.04, sb - 0.04, y, zf + 0.05, 0.85, 0.4);
  };
  for (let k = 0; k < 4; k++) {
    if (k < 2) {
      balcon(7.1, 11.7, k, -0.25, 6.95, 11.7, 4);
      // connect slab end to the wall where it overlaps the brickwork
      caja(6.95, 7.1, k === 0 ? 2.8 : F[k] - 0.6, F[k], 0.4, W + 0.02, 'concreto', CR);
      // white security grille in front of the sliding doors
      baranda('frente', 7.45, 11.4, F[k] - 0.05, R - 0.15, {alto: 1.95, color: 0xd6d8d6, cada: 0.22});
    } else {
      balcon(8.9, 11.7, k, -0.2, 8.9, 11.7, 3);
    }
    balcon(13.1, 15.4, k, -0.25, 13.1, 15.65, 2);
    caja(15.4, 15.65, k === 0 ? 2.8 : F[k] - 0.6, F[k], 0.4, W + 0.02, 'concreto', CR);
    balcon(24.8, 28.6, k, -0.25, 24.8, 28.75, 4);
    caja(28.6, 28.75, k === 0 ? 2.8 : F[k] - 0.6, F[k], 0.4, W + 0.02, 'concreto', CR);
  }
  // planters visible on the balconies
  caja(25.0, 28.0, F[0], F[0] + 0.35, 0.05, 0.4, 'concreto', 0xb9b2a4);
  caja(7.3, 11.3, F[0], F[0] + 0.2, 0.0, 0.25, 'liso', 0x8a4a35);

  // ---------- punched windows ----------
  const VY = [[3.88, 5.3], [6.42, 7.85], [9.05, 10.5], [11.45, 13.2]];
  [[15.9, 17.3], [18.3, 19.7], [29.9, 31.2]].forEach(c => {
    VY.forEach((v, k) => {
      hueco(c[0], c[1], v[0], v[1], W, 2, 1);
      if (k === 3) reja(c[0], c[1], v[0], W - 0.1, 0.75, W);
    });
  });
  hueco(4.5, 6.0, 3.88, 5.3, W, 2, 2);
  hueco(4.5, 6.0, 6.42, 7.85, W, 2, 2);
  hueco(4.6, 6.0, 9.95, 10.45, W, 3, 1);
  hueco(4.6, 6.0, 12.6, 13.1, W, 3, 1);
  // upper projecting brick box
  hueco(7.25, 8.75, 8.95, 10.6, 0.25, 2, 1);
  hueco(7.25, 8.75, 11.5, 13.2, 0.25, 2, 1);
  reja(7.25, 8.75, 8.95, 0.15, 0.75, 0.25);
  reja(7.25, 8.75, 11.5, 0.15, 0.75, 0.25);

  // ---------- dark canopies and chimney ----------
  caja(8.9, 15.75, 14.1, 14.42, -0.65, 2.7, 'liso', DARK);
  caja(24.8, 28.75, 14.1, 14.42, -0.65, 2.7, 'liso', DARK);
  caja(11.6, 13.2, 14.2, 15.5, 1.3, 3.0, 'ladrillo', BR);
  caja(11.52, 13.28, 15.5, 15.6, 1.22, 3.08, 'ladrillo', BR2);

  // ---------- ground floor ----------
  const G = 0.9;
  const persiana = (a, b, y0, y1, n, fondo, tinta) => {
    pano('frente', a, b, y0, y1, G - 0.015, 'metal', fondo);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(a + 0.05, b - 0.05, y + 0.02, y + (y1 - y0) / n * 0.6, G - 0.05, G, 'metal', tinta);
    }
    caja(a, a + 0.06, y0, y1, G - 0.07, G, 'metal', tinta);
    caja(b - 0.06, b, y0, y1, G - 0.07, G, 'metal', tinta);
    caja(a, b, y1 - 0.06, y1, G - 0.07, G, 'metal', tinta);
  };
  persiana(0.45, 1.7, 0.1, 2.72, 20, 0x35383a, 0x6d7173);
  persiana(1.7, 2.95, 0.1, 2.72, 20, 0x35383a, 0x6d7173);
  persiana(3.15, 4.05, 0.1, 2.72, 20, 0x35383a, 0x6d7173);
  persiana(4.05, 4.95, 0.1, 2.72, 20, 0x35383a, 0x6d7173);
  persiana(5.4, 6.3, 0.03, 2.7, 24, 0x6c7479, 0xa7afb4);
  pano('frente', 5.0, 5.35, 2.3, 2.52, G - 0.02, 'liso', 0xe0b52a);
  // stone cladding joints and vent
  [7.6, 9.0, 10.3].forEach(x => pano('frente', x, x + 0.015, 0, 2.8, G - 0.008, 'liso', 0xa79d88));
  pano('frente', 6.35, 10.85, 1.4, 1.415, G - 0.008, 'liso', 0xa79d88);
  pano('frente', 8.6, 9.1, 0.12, 0.6, G - 0.015, 'metal', 0x55585a);

  const vitrina = (a, b, y0, nx, ny) => {
    ventana('frente', a, b, y0, 2.74, G, {vidrio: FROST, marco: MET, grosor: 0.06, nx: nx, ny: ny});
    // louvred strip at the top
    for (let i = 0; i < 5; i++) {
      const y = 2.2 + i * 0.1;
      caja(a + 0.05, b - 0.05, y, y + 0.035, G - 0.05, G, 'metal', 0x596267);
    }
  };
  vitrina(10.95, 12.2, 0.35, 1, 4);
  vitrina(18.8, 23.9, 0.35, 4, 4);
  vitrina(25.75, 28.45, 0.08, 1, 4);
  vitrina(28.95, 29.7, 0.35, 1, 4);
  vitrina(31.2, 33.8, 0.35, 2, 4);
  ventana('frente', 30.15, 30.75, 1.6, 2.25, G, {vidrio: 0x3c4448, marco: MET});

  // timber garage gate
  pano('frente', 12.7, 17.6, 0.03, 2.78, G - 0.015, 'liso', 0x3e1d14);
  for (let i = 0; i < 18; i++) {
    const y = 0.06 + i * 0.151;
    caja(12.72, 17.58, y, y + 0.115, G - 0.07, G, 'liso', i % 3 === 1 ? 0x87432c : WOOD);
  }
  [12.7, 15.11, 17.52].forEach(x => caja(x, x + 0.08, 0.03, 2.78, G - 0.09, G, 'liso', 0x64301f));
  aviso('frente', 14.95, 15.3, 2.2, 2.58, G - 0.11, 'E', {fondo: 0xe3b92c, tinta: 0x222222});
  caja(14.95, 15.3, 2.2, 2.58, G - 0.1, G, 'liso', 0xe3b92c);

  // main entrance: glass doors with steel handles
  ventana('frente', 24.25, 25.7, 0.04, 2.74, G, {vidrio: 0x44525a, marco: MET, grosor: 0.06, nx: 2});
  for (let i = 0; i < 5; i++) pano('frente', 24.32, 25.63, 1.5 + i * 0.12, 1.54 + i * 0.12, G - 0.07, 'liso', 0xc3cccf);
  caja(24.84, 24.88, 0.7, 1.5, G - 0.13, G, 'metal', 0xd2d5d6);
  caja(25.06, 25.10, 0.7, 1.5, G - 0.13, G, 'metal', 0xd2d5d6);
  caja(23.98, 24.12, 1.3, 1.6, G - 0.06, G, 'metal', 0x6f7476);
  aviso('frente', 24.35, 24.75, 3.06, 3.22, 0.38, '104B-20', {fondo: 0x2c4c78, tinta: 0xffffff});
  // small lamps
  [5.1, 20.9, 30.45].forEach(x => caja(x, x + 0.18, 2.5, 2.65, G - 0.16, G, 'metal', 0x333537));

  // ---------- side party walls ----------
  pano('der', 2.0, B, 0, TOP, X1 + 0.02, 'liso', 0xd3bd8a);
  pano('izq', 3.0, B, 0, TOP, X0 - 0.015, 'liso', 0xcbb88d);
  for (let k = 0; k < 4; k++) {
    pano('der', 2.0, B, F[k] - 0.3, F[k] - 0.27, X1 + 0.03, 'liso', 0xb8a476);
  }

  // ---------- back facade ----------
  for (let k = 0; k < 4; k++) {
    rejilla(0.8, 35.4, F[k] + 0.4, F[k] + 1.85, 11, 1, (a0, a1, y0, y1, i) => {
      const m = i % 3 === 1 ? 0.45 : 0.75;
      ventana('fondo', a0 + m, a1 - m, y0, y1, B, {vidrio: GL, marco: MET, nx: 2});
    });
    pano('fondo', X0, X1, F[k] - 0.4, F[k] - 0.1, B + 0.015, 'concreto', CR2);
  }
  rejilla(1.2, 35.0, 0.9, 2.3, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1.2, a1 - 1.2, y0, y1, B, {vidrio: GD, marco: MET, nx: 2});
  });

  // ---------- roof ----------
  techo(X0, X1, R, B, TOP + 0.015, 'concreto', 0x8d8a84);
  caja(X0, X0 + 0.25, TOP, 14.65, W + 0.3, B, 'ladrillo', BR);
  caja(X1 - 0.25, X1, TOP, 14.65, W + 0.3, B, 'ladrillo', BR);
  caja(X0 + 0.25, X1 - 0.25, TOP, 14.65, B - 0.25, B, 'ladrillo', BR);
  // stair and lift housings, kept low and away from the street
  caja(16.5, 20.5, TOP, 15.55, 12, 16.5, 'ladrillo', BR);
  caja(16.35, 20.65, 15.55, 15.68, 11.85, 16.65, 'concreto', 0x9b968c);
  caja(5.5, 8.0, TOP, 15.2, 13, 16, 'ladrillo', BR);
  caja(28.5, 31.0, TOP, 15.2, 13, 16, 'ladrillo', BR);
  // skylights
  [[10.5, 13.0], [23.5, 26.0]].forEach(s => {
    caja(s[0], s[1], TOP, 14.5, 12.5, 15.5, 'concreto', 0xaaa69c);
    inclinado(s[0], s[1], 14.52, 12.5, 14.95, 14.0, 'vidrio', 0xa9b9bf);
    inclinado(s[0], s[1], 14.95, 14.0, 14.52, 15.5, 'vidrio', 0xa9b9bf);
  });
}
