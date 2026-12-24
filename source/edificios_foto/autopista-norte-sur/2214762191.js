export const medidas = { ancho: 16.2, fondo: 8.1, alto: 7.1 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5640, WHITE = 0xe4e0d6, TRIM = 0xf0ede5, RED = 0xa3262a;
  const TILE = 0xa85a3c, TILE2 = 0x964e34, GLASS = 0x35424a, WOOD = 0x5a3a28, GREY = 0x8d8a84;
  const X0 = 0.5, X1 = 15.8, L = 4.1, R = 11.4, F = 0.1, C = 1.3, B = 8.0;
  const H1 = 2.7, H2 = 5.2;

  // ---- massing: recessed centre between two projecting wings ----
  caja(X0, L, 0, H1, F, B, 'ladrillo', BRICK);
  caja(X0, L, H1, H2, F, B, 'liso', WHITE);
  caja(R, X1, 0, H1, F, B, 'ladrillo', BRICK);
  caja(R, X1, H1, H2, F, B, 'liso', WHITE);
  caja(L, R, 0, H1, C, B, 'ladrillo', BRICK);
  caja(L, R, H1, H2, C, B, 'liso', WHITE);

  // plinths
  caja(X0, L, 0, 0.3, F - 0.04, F, 'concreto', GREY);
  caja(R, X1, 0, 0.3, F - 0.04, F, 'concreto', GREY);
  caja(L, R, 0, 0.12, 0.3, C, 'concreto', GREY);

  // floor bands and balcony slab
  caja(X0, L, H1 - 0.1, H1 + 0.12, F - 0.08, F, 'liso', TRIM);
  caja(R, X1, H1 - 0.1, H1 + 0.12, F - 0.08, F, 'liso', TRIM);
  caja(L, R, H1 - 0.1, H1 + 0.12, 0.2, C, 'liso', TRIM);
  baranda('frente', L, R, H1 + 0.12, 0.25, {alto: 0.9, color: 0xeeeeea, cada: 0.16});

  // party wall between the two houses
  const M = 7.75;
  caja(M - 0.1, M + 0.1, 0, H2, 0.2, C, 'ladrillo', BRICK);

  // white security grille over a window
  const reja = (a0, a1, y0, y1, p) => {
    const n = Math.max(2, Math.round((a1 - a0) / 0.2));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.1, p, 'metal', TRIM);
    }
    [y0, (y0 + y1) / 2, y1].forEach(y =>
      caja(a0, a1, y - 0.015, y + 0.015, p - 0.1, p, 'metal', TRIM));
  };
  const vent = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GLASS, marco: TRIM, nx: nx, ny: ny});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.12, p, 'liso', TRIM);
  };

  // ---- ground floor, left wing: red garage door ----
  caja(0.95, 3.65, 0, 2.35, F - 0.06, F, 'metal', RED);
  for (let i = 1; i < 9; i++) {
    const x = 0.95 + 2.7 * i / 9;
    caja(x - 0.02, x + 0.02, 0.08, 2.27, F - 0.09, F - 0.05, 'metal', 0x7f1c20);
  }
  caja(0.85, 3.75, 2.35, 2.47, F - 0.08, F, 'liso', TRIM);

  // ---- ground floor, right wing: barred window ----
  vent(12.2, 15.0, 0.95, 2.3, F, 4, 1);
  reja(12.2, 15.0, 0.95, 2.3, F);

  // ---- ground floor, recessed centre ----
  const puerta = (a, col) => {
    caja(a - 0.08, a + 1.03, 0.12, 2.4, C - 0.05, C, 'liso', TRIM);
    caja(a, a + 0.95, 0.12, 2.3, C - 0.09, C - 0.04, 'liso', col);
    pano('frente', a + 0.3, a + 0.65, 1.4, 2.05, C - 0.1, 'vidrio', GLASS);
    caja(a + 0.82, a + 0.87, 1.0, 1.15, C - 0.13, C - 0.08, 'metal', 0xc0b080);
  };
  puerta(6.4, WOOD);
  puerta(8.15, RED);
  vent(4.5, 6.0, 0.95, 2.3, C, 2, 1);
  reja(4.5, 6.0, 0.95, 2.3, C);
  vent(9.5, 11.0, 0.95, 2.3, C, 2, 1);
  reja(9.5, 11.0, 0.95, 2.3, C);

  // ---- upper floor ----
  vent(1.1, 3.5, 3.55, 4.8, F, 3, 1);
  vent(12.3, 14.9, 3.55, 4.8, F, 3, 1);
  ventana('frente', 4.7, 7.0, H1 + 0.15, 4.8, C, {vidrio: GLASS, marco: TRIM, nx: 3, ny: 1});
  ventana('frente', 8.5, 10.8, H1 + 0.15, 4.8, C, {vidrio: GLASS, marco: TRIM, nx: 3, ny: 1});

  // ---- back facade ----
  rejilla(X0, X1, H1, H2, 4, 1, (a0, a1) => {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 0.75, m + 0.75, 3.6, 4.75, B, {vidrio: GLASS, marco: TRIM, nx: 2});
  });
  [2.4, 6.2, 9.4, 13.6].forEach((m, i) => {
    if (i === 1 || i === 2) {
      pano('fondo', m - 0.45, m + 0.45, 0, 2.15, B + 0.02, 'metal', 0xd2cec4);
    } else {
      ventana('fondo', m - 0.75, m + 0.75, 1.0, 2.2, B, {vidrio: GLASS, marco: TRIM, nx: 2});
    }
  });

  // ---- side party walls: exposed slab edge ----
  caja(X0 - 0.03, X0, H1 - 0.1, H1 + 0.1, F, 7.9, 'concreto', 0xb5b0a6);

  // ---- roof: eaves slab and two clay-tile slopes ----
  const E0 = -0.2, E1 = 8.1, ZR = 3.95, YE = 5.35, YR = 7.0;
  caja(X0, X1, H2, YE, E0, E1, 'liso', TRIM);
  const n = 50;
  for (let i = 0; i < n; i++) {
    const a = X0 + (X1 - X0) * i / n, b = X0 + (X1 - X0) * (i + 1) / n;
    const c = i % 2 ? TILE : TILE2;
    inclinado(a, b, YE, E0, YR, ZR, 'liso', c);
    inclinado(a, b, YE, E1, YR, ZR, 'liso', c);
  }
  // gable ends
  [X0, X1].forEach(x => cuad(
    [x, YE, E0], [x, YE, E1], [x, YR, ZR],
    [x, (YE + YR) / 2, (E0 + ZR) / 2], 'ladrillo', BRICK));
  // ridge cap
  caja(X0, X1, YR - 0.1, YR + 0.07, ZR - 0.13, ZR + 0.13, 'liso', 0x8a452e);
  // front gutter
  caja(X0, X1, YE - 0.12, YE, E0 - 0.1, E0, 'metal', 0xcfcac0);
  // downpipes
  caja(L - 0.2, L - 0.1, 0, H2, F - 0.1, F, 'metal', 0xcfcac0);
  caja(R + 0.1, R + 0.2, 0, H2, F - 0.1, F, 'metal', 0xcfcac0);
}
