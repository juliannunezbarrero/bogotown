export const medidas = { ancho: 15.6, fondo: 13.5, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BROWN = 0x8b7252, BROWN2 = 0x75603f, ORANGE = 0xd9713c, WHITE = 0xe4e4e0;
  const YEL = 0xcf9a2e, GREY = 0x9a9b98, DARK = 0x33373c, CONC = 0xa9a59b, GLASS = 0x4d6068;

  // ---------- oblique axes of the canopy: u along its front, v towards the back ----------
  const P = (u, v, y) => [4.5 + 0.859 * u - 0.512 * v, y, 0.512 * u + 0.859 * v];
  const obox = (u0, u1, v0, v1, y0, y1, mat, col, base) => {
    cuad(P(u0, v0, y0), P(u1, v0, y0), P(u1, v0, y1), P(u0, v0, y1), mat, col);
    cuad(P(u1, v1, y0), P(u0, v1, y0), P(u0, v1, y1), P(u1, v1, y1), mat, col);
    cuad(P(u0, v1, y0), P(u0, v0, y0), P(u0, v0, y1), P(u0, v1, y1), mat, col);
    cuad(P(u1, v0, y0), P(u1, v1, y0), P(u1, v1, y1), P(u1, v0, y1), mat, col);
    cuad(P(u0, v0, y1), P(u1, v0, y1), P(u1, v1, y1), P(u0, v1, y1), mat, col);
    if (base) cuad(P(u0, v0, y0), P(u0, v1, y0), P(u1, v1, y0), P(u1, v0, y0), mat, col);
  };

  // ---------- fuel canopy ----------
  const U = 10.3, V0 = 0.08, V1 = 8.45, B = 4.75, T = 5.7;
  obox(0.04, U - 0.04, V0, V1, B, T, 'liso', WHITE, true);
  // perimeter lip and roof sheet
  obox(0.3, U - 0.3, V0 + 0.3, V1 - 0.3, T, T + 0.04, 'metal', 0xb9bbb9);
  for (let i = 1; i < 14; i++) {
    const u = 0.3 + i * (U - 0.6) / 14;
    obox(u - 0.03, u + 0.03, V0 + 0.35, V1 - 0.35, T + 0.03, T + 0.08, 'metal', 0xa4a6a4);
  }
  // orange fascia with the curved start at the left, white strip left visible below
  const yLow = B + 0.24, yTop = T - 0.05;
  const faja = (at, len, curva) => {
    const n = 10, c = curva ? 1.5 : 0, s = 0.15;
    for (let i = 0; i < n && curva; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const h0 = yLow + (yTop - yLow) * Math.sqrt(1 - (1 - t0) * (1 - t0));
      const h1 = yLow + (yTop - yLow) * Math.sqrt(1 - (1 - t1) * (1 - t1));
      cuad(at(s + t0 * c, yLow), at(s + t1 * c, yLow), at(s + t1 * c, h1), at(s + t0 * c, h0), 'liso', ORANGE);
    }
    const a = curva ? s + c : 0.04;
    cuad(at(a, yLow), at(len, yLow), at(len, yTop), at(a, yTop), 'liso', ORANGE);
  };
  faja((a, y) => P(a, V0 - 0.03, y), U - 0.04, true);
  faja((a, y) => P(U - a, V1 + 0.03, y), U - 0.04, true);
  faja((a, y) => P(U - 0.01, V0 + a, y), V1 - V0, false);
  // grey joints on the white left side
  for (let i = 1; i < 6; i++) {
    const v = V0 + i * (V1 - V0) / 6;
    cuad(P(0.02, v - 0.015, B), P(0.02, v + 0.015, B), P(0.02, v + 0.015, T), P(0.02, v - 0.015, T), 'liso', 0xbfc0bd);
  }
  // soffit: joints and light panels
  for (let i = 1; i < 10; i++) {
    const u = i * U / 10;
    cuad(P(u - 0.02, V0 + 0.1, B - 0.01), P(u + 0.02, V0 + 0.1, B - 0.01), P(u + 0.02, V1 - 0.1, B - 0.01), P(u - 0.02, V1 - 0.1, B - 0.01), 'liso', 0xb5b6b3);
  }
  for (const u of [2.6, 4.6, 7.2]) for (const v of [2, 4.2, 6.4])
    obox(u - 0.3, u + 0.3, v - 0.3, v + 0.3, B - 0.05, B + 0.01, 'liso', 0xfafaf2, true);

  // ---------- pump islands, columns, dispensers ----------
  for (const u of [1.6, 5.8]) {
    obox(u - 0.5, u + 0.5, 0.9, 6.9, 0, 0.17, 'concreto', CONC);
    obox(u - 0.52, u + 0.52, 0.86, 1.1, 0, 0.19, 'liso', YEL);
    obox(u - 0.52, u + 0.52, 6.7, 6.94, 0, 0.19, 'liso', YEL);
    for (const v of [1.9, 5.9]) {
      obox(u - 0.15, u + 0.15, v - 0.15, v + 0.15, 0.1, B + 0.02, 'metal', YEL);
      obox(u - 0.21, u + 0.21, v - 0.21, v + 0.21, 0.1, 0.4, 'liso', 0xb98524);
    }
    // dispensers
    for (const v of [3.0, 4.6]) {
      obox(u - 0.28, u + 0.28, v - 0.45, v + 0.45, 0.15, 1.45, 'metal', 0xb9bcbd);
      obox(u - 0.3, u + 0.3, v - 0.47, v + 0.47, 1.45, 2.0, 'liso', DARK);
      obox(u - 0.3, u + 0.3, v - 0.47, v + 0.47, 2.0, 2.25, 'liso', ORANGE);
      for (const s of [-1, 1]) {
        const q = u + s * 0.315;
        cuad(P(q, v - 0.35, 1.52), P(q, v + 0.35, 1.52), P(q, v + 0.35, 1.93), P(q, v - 0.35, 1.93), 'vidrio', GLASS);
        for (const d of [-0.25, 0, 0.25])
          obox(u + s * 0.33 - 0.06, u + s * 0.33 + 0.06, v + d - 0.04, v + d + 0.04, 0.75, 1.3, 'liso', d === 0 ? 0x2f6b46 : DARK);
      }
    }
    // hanging pump number sign on the front column
    obox(u - 0.3, u + 0.3, 1.7, 1.77, 3.0, 3.55, 'liso', 0x3a4650, true);
    // yellow U-shaped guards at both ends
    for (const v of [1.2, 6.55]) {
      obox(u - 0.48, u - 0.4, v - 0.04, v + 0.04, 0.1, 0.95, 'metal', YEL);
      obox(u + 0.4, u + 0.48, v - 0.04, v + 0.04, 0.1, 0.95, 'metal', YEL);
      obox(u - 0.48, u + 0.48, v - 0.04, v + 0.04, 0.87, 0.95, 'metal', YEL, true);
      obox(u - 0.48, u + 0.48, v - 0.03, v + 0.03, 0.5, 0.56, 'metal', YEL, true);
    }
  }
  // red bin and extinguisher box by the right-hand island
  obox(6.02, 6.28, 2.1, 2.4, 0.1, 0.85, 'liso', 0xa5322b);

  // ---------- convenience store ----------
  const X0 = 9.0, X1 = 15.6, Z0 = 6.2, Z1 = 12.2, H = 4.3;
  caja(8.55, X1, 0, 0.14, 5.8, Z1, 'concreto', CONC);
  caja(8.5, X1, 0, 0.16, 5.74, 5.86, 'liso', YEL);
  caja(8.5, 8.62, 0, 0.16, 5.86, Z1, 'liso', YEL);
  caja(X0, X1, 0, 4.0, Z0, Z1, 'liso', BROWN);
  // parapet around the recessed flat roof
  caja(X0, X1, 3.98, H, Z0, Z0 + 0.18, 'liso', BROWN);
  caja(X0, X1, 3.98, H, Z1 - 0.18, Z1, 'liso', BROWN);
  caja(X0, X0 + 0.18, 3.98, H, Z0 + 0.18, Z1 - 0.18, 'liso', BROWN);
  caja(X1 - 0.18, X1, 3.98, H, Z0 + 0.18, Z1 - 0.18, 'liso', BROWN);
  techo(X0 + 0.18, X1 - 0.18, Z0 + 0.18, Z1 - 0.18, 4.02, 'concreto', 0x8f8d86);
  caja(X0 - 0.03, X1, H, H + 0.05, Z0 - 0.03, Z0 + 0.2, 'metal', 0x9c8767);
  caja(X0 - 0.03, X0 + 0.2, H, H + 0.05, Z0 + 0.2, Z1, 'metal', 0x9c8767);
  caja(X1 - 0.2, X1, H, H + 0.05, Z0 + 0.2, Z1, 'metal', 0x9c8767);
  caja(X0 + 0.2, X1 - 0.2, H, H + 0.05, Z1 - 0.2, Z1, 'metal', 0x9c8767);

  // panel joints and base course
  for (const y of [1.45, 2.88]) {
    pano('frente', X0, X1, y, y + 0.025, Z0 - 0.01, 'liso', BROWN2);
    pano('izq', Z0, Z1, y, y + 0.025, X0 - 0.01, 'liso', BROWN2);
    pano('fondo', X0, X1, y, y + 0.025, Z1 + 0.01, 'liso', BROWN2);
  }
  for (const x of [10.3, 11.9, 13.45]) pano('frente', x, x + 0.025, 0.14, H, Z0 - 0.01, 'liso', BROWN2);
  for (const z of [8.2, 10.2]) pano('izq', z, z + 0.025, 0.14, H, X0 - 0.01, 'liso', BROWN2);
  for (const x of [11.2, 13.4]) pano('fondo', x, x + 0.025, 0, H, Z1 + 0.01, 'liso', BROWN2);
  pano('frente', X0, 12.5, 0.14, 0.4, Z0 - 0.015, 'liso', 0x6d5a40);

  // front: signs
  caja(10.45, 11.75, 3.1, 3.48, Z0 - 0.1, Z0, 'liso', WHITE);
  aviso('frente', 10.5, 11.7, 3.14, 3.44, Z0 - 0.12, 'ALTOQUE', {fondo: ORANGE, tinta: 0xffffff});
  caja(11.2, 12.7, 2.2, 2.82, Z0 - 0.06, Z0, 'liso', 0xb52a27);
  aviso('frente', 11.22, 12.68, 2.5, 2.8, Z0 - 0.08, 'best mart', {fondo: 0xc8302c, tinta: 0xffffff});
  aviso('frente', 11.22, 12.68, 2.22, 2.5, Z0 - 0.08, 'ABIERTO 24 HORAS', {fondo: 0xc8302c, tinta: 0xffffff});
  caja(12.82, 13.28, 3.08, 3.54, Z0 - 0.08, Z0, 'liso', 0xc8302c);
  aviso('frente', 12.84, 13.26, 3.12, 3.5, Z0 - 0.1, '24', {fondo: 0xc8302c, tinta: 0xffffff});
  aviso('frente', 13.36, 14.4, 3.02, 3.6, Z0 - 0.03, 'best', {fondo: BROWN, tinta: 0xffffff});
  aviso('frente', 14.4, 15.45, 3.02, 3.6, Z0 - 0.03, 'mart', {fondo: BROWN, tinta: 0xc8302c});

  // front: white service door and glazed entrance
  caja(12.5, 13.3, 0.14, 2.12, Z0 - 0.05, Z0, 'metal', 0xc9c9c4);
  caja(12.56, 13.24, 0.14, 2.06, Z0 - 0.08, Z0 - 0.04, 'liso', 0xeceae4);
  caja(13.12, 13.18, 1.0, 1.12, Z0 - 0.13, Z0 - 0.07, 'metal', DARK);
  ventana('frente', 13.7, 15.4, 0.16, 2.35, Z0 - 0.01, {vidrio: 0x5f7a85, marco: 0xc4c8ca, grosor: 0.07, nx: 2, ny: 1});
  caja(14.46, 14.5, 0.9, 1.4, Z0 - 0.13, Z0 - 0.02, 'metal', DARK);
  caja(14.6, 14.64, 0.9, 1.4, Z0 - 0.13, Z0 - 0.02, 'metal', DARK);
  // gas-bottle cabinet and white bollards beside the door
  caja(11.75, 12.3, 0.1, 1.2, Z0 - 0.35, Z0, 'metal', 0xd8d6ce);
  caja(12.34, 12.44, 0.1, 0.8, 5.88, 5.98, 'liso', WHITE);
  caja(13.38, 13.48, 0.1, 0.8, 5.88, 5.98, 'liso', WHITE);

  // left side: white roof ladder, grey cabinet, window and door
  for (const z of [6.5, 7.05]) {
    caja(8.7, 8.76, 0.1, 4.65, z, z + 0.06, 'metal', 0xe6e6e2);
    for (const y of [1.0, 2.5, 4.0]) caja(8.75, X0 + 0.02, y, y + 0.05, z, z + 0.06, 'metal', 0xe6e6e2);
  }
  for (let i = 0; i < 14; i++) caja(8.71, 8.75, 0.4 + i * 0.31, 0.44 + i * 0.31, 6.52, 7.09, 'metal', 0xe6e6e2);
  caja(8.6, X0, 0.1, 1.9, 7.5, 8.5, 'metal', GREY);
  pano('izq', 7.98, 8.01, 0.2, 1.85, 8.59, 'liso', 0x6d6f6d);
  for (let i = 0; i < 5; i++) pano('izq', 7.6, 7.9, 1.4 + i * 0.08, 1.43 + i * 0.08, 8.59, 'liso', 0x6d6f6d);
  ventana('izq', 9.0, 10.3, 1.1, 2.2, X0, {vidrio: GLASS, marco: 0xb8bbbc, nx: 2, ny: 1});
  caja(X0 - 0.05, X0, 0.14, 2.15, 10.8, 11.7, 'metal', 0x85888a);

  // back: mostly blind, service door and high vents
  caja(10.0, 10.9, 0, 2.1, Z1, Z1 + 0.05, 'metal', 0x85888a);
  for (const x of [12.0, 13.8]) ventana('fondo', x, x + 1.0, 2.9, 3.4, Z1, {vidrio: GLASS, marco: 0xb8bbbc, nx: 2, ny: 1});

  // roof equipment: white water tank and AC unit
  caja(13.9, 14.9, 4.0, 4.2, 7.4, 8.4, 'concreto', CONC);
  caja(14.0, 14.8, 4.2, 5.05, 7.5, 8.3, 'liso', 0xe2dfd6);
  caja(14.1, 14.7, 5.05, 5.15, 7.6, 8.2, 'liso', 0xd2cfc6);
  caja(13.2, 14.4, 4.0, 4.65, 10.0, 10.9, 'metal', 0xb4b7b6);
  pano('frente', 13.3, 14.3, 4.12, 4.55, 9.99, 'liso', 0x5a5d5e);
}
