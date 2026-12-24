export const medidas = { ancho: 50, fondo: 15, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9674b, BRICK2 = 0x995a41, CREAM = 0xc9c3b0, SILL = 0xa79f90;
  const FRAME = 0x6f6c64, BLACK = 0x1d1e20, DARK = 0x20272b, ROOF = 0x77746e;
  const X0 = 0.12, X1 = 49.65, R = 0.28, H = 6.92;
  const yA0 = 1.0, yA1 = 2.5, yB0 = 4.05, yB1 = 5.5;
  const EX0 = 39.8, EX1 = 47.6;

  // Main volumes, following the stepped lot
  caja(X0, X1, 0, 6.5, R, 7.45, 'ladrillo', BRICK);
  caja(4.05, 45.95, 0, 6.5, 7.45, 13.9, 'ladrillo', BRICK);
  caja(45.95, X1, 0, 6.5, 7.45, 9.25, 'ladrillo', BRICK);

  // Front brick skin: the window strips stay recessed between its bands
  const cols = [3.6, 10.7, 17.8, 24.9, 32.0, 39.2, 46.3];
  caja(X0, EX0, 0, yA0, 0, R, 'ladrillo', BRICK);
  caja(X0, cols[0], yA0, yA1, 0, R, 'ladrillo', BRICK);
  caja(cols[5], EX0, yA0, yA1, 0, R, 'ladrillo', BRICK);
  caja(EX1, X1, 0, yA1, 0, R, 'ladrillo', BRICK);
  caja(X0, X1, yA1, yB0, 0, R, 'ladrillo', BRICK);
  caja(X0, cols[0], yB0, yB1, 0, R, 'ladrillo', BRICK);
  caja(cols[6], X1, yB0, yB1, 0, R, 'ladrillo', BRICK);
  caja(X0, X1, yB1, H, 0, R, 'ladrillo', BRICK);

  // Fine horizontal joints in the brickwork
  for (const y of [3.0, 3.55, 6.0, 6.45]) {
    pano('frente', X0, X1, y, y + 0.035, -0.006, 'ladrillo', BRICK2);
  }

  // Sills
  caja(cols[0], cols[5], yA0 - 0.07, yA0 + 0.02, -0.05, R, 'concreto', SILL);
  caja(cols[0], cols[6], yB0 - 0.07, yB0 + 0.02, -0.05, R, 'concreto', SILL);

  // Window strips with cream piers
  const upGlass = [0x8b897b, 0x777a72, 0x59615f, 0x858376];
  const loGlass = [0x71807f, 0x3e484a, 0x657070, 0x4b5556];
  const strip = (n, y0, y1, glass) => {
    for (let i = 0; i <= n; i++) {
      const a = i === 0 ? cols[0] : cols[i] - 0.25;
      const b = i === n ? cols[n] : cols[i] + 0.25;
      caja(a, b, y0, y1, 0.1, R, 'liso', CREAM);
    }
    for (let i = 0; i < n; i++) {
      const a = cols[i] + (i === 0 ? 0 : 0.25);
      const b = cols[i + 1] - (i === n - 1 ? 0 : 0.25);
      const s = i === 0 ? a + 0.25 : a;
      const e = i === n - 1 ? b - 0.25 : b;
      const m = (s + e) / 2;
      ventana('frente', s, m - 0.05, y0 + 0.02, y1, R - 0.01,
        {vidrio: glass[(i * 2) % 4], marco: FRAME, grosor: 0.06, nx: 3, ny: 1});
      ventana('frente', m + 0.05, e, y0 + 0.02, y1, R - 0.01,
        {vidrio: glass[(i * 2 + 1 + i % 2) % 4], marco: FRAME, grosor: 0.06, nx: 3, ny: 1});
      caja(m - 0.06, m + 0.06, y0, y1, 0.16, R, 'liso', CREAM);
    }
  };
  strip(5, yA0, yA1, loGlass);
  strip(6, yB0, yB1, upGlass);

  // Entrance: recessed dark glazing below the black sign canopy
  ventana('frente', EX0, 42.3, 0.05, yA1, R - 0.01, {vidrio: DARK, marco: BLACK, nx: 2, ny: 1});
  ventana('frente', 42.3, 45.1, 0.05, yA1, R - 0.01, {vidrio: 0x2b3437, marco: BLACK, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 45.1, EX1, 0.05, yA1, R - 0.01, {vidrio: DARK, marco: BLACK, nx: 2, ny: 1});
  caja(EX0, EX1, 0, 0.06, 0, R, 'concreto', 0x6b6963);
  caja(43.55, 43.6, 0.9, 1.5, 0.12, R, 'metal', 0xb5b7b8);
  caja(43.8, 43.85, 0.9, 1.5, 0.12, R, 'metal', 0xb5b7b8);
  caja(EX0, 49.0, 2.45, 3.4, -1.2, 0, 'liso', BLACK);
  caja(EX0 - 0.04, 49.04, 3.4, 3.46, -1.24, 0, 'metal', 0x4b4d50);
  caja(EX0, EX0 + 0.14, 0, 2.45, -1.15, -1.01, 'metal', BLACK);
  caja(48.8, 48.94, 0, 2.45, -1.15, -1.01, 'metal', BLACK);
  // Logo and lettering
  cuad([41.45, 2.72, -1.215], [41.8, 2.72, -1.215], [42.05, 3.12, -1.215], [41.7, 3.12, -1.215], 'liso', 0xc3272f);
  aviso('frente', 42.1, 43.8, 2.62, 3.22, -1.215, 'VECOL', {fondo: BLACK, tinta: 0xf2f2f2});
  aviso('frente', 43.95, 48.85, 2.7, 3.14, -1.215, 'EMPRESA COLOMBIANA DE PRODUCTOS VETERINARIOS', {fondo: BLACK, tinta: 0xe6e6e6});

  // Parapets around the flat roof
  const P = 0.25;
  caja(X0, X0 + P, 6.5, H, R, 7.45, 'ladrillo', BRICK);
  caja(X0 + P, 4.05 + P, 6.5, H, 7.45 - P, 7.45, 'ladrillo', BRICK);
  caja(4.05, 4.05 + P, 6.5, H, 7.45, 13.9, 'ladrillo', BRICK);
  caja(4.05 + P, 45.95, 6.5, H, 13.9 - P, 13.9, 'ladrillo', BRICK);
  caja(45.95 - P, 45.95, 6.5, H, 9.25, 13.9 - P, 'ladrillo', BRICK);
  caja(45.95 - P, X1, 6.5, H, 9.25 - P, 9.25, 'ladrillo', BRICK);
  caja(X1 - P, X1, 6.5, H, R, 9.25 - P, 'ladrillo', BRICK);

  // Thin coping
  const COP = 0x8a5845;
  caja(X0, X1, H, 6.98, -0.03, R, 'concreto', COP);
  caja(X0, X0 + P, H, 6.98, R, 7.45, 'concreto', COP);
  caja(X0 + P, 4.05 + P, H, 6.98, 7.45 - P, 7.45, 'concreto', COP);
  caja(4.05, 4.05 + P, H, 6.98, 7.45, 13.9, 'concreto', COP);
  caja(4.05 + P, 45.95, H, 6.98, 13.9 - P, 13.9, 'concreto', COP);
  caja(45.95 - P, 45.95, H, 6.98, 9.25, 13.9 - P, 'concreto', COP);
  caja(45.95 - P, X1, H, 6.98, 9.25 - P, 9.25, 'concreto', COP);
  caja(X1 - P, X1, H, 6.98, R, 9.25 - P, 'concreto', COP);

  // Roof finish and low skylights hidden behind the parapet
  techo(X0 + P, X1 - P, R, 7.2, 6.52, 'concreto', ROOF);
  techo(4.3, 45.7, 7.2, 13.65, 6.52, 'concreto', ROOF);
  techo(45.7, X1 - P, 7.2, 9.0, 6.52, 'concreto', ROOF);
  for (let i = 0; i < 5; i++) {
    const x = 8 + i * 8;
    caja(x, x + 1.6, 6.5, 6.78, 6.6, 8.2, 'metal', 0x9a9c9b);
    techo(x + 0.12, x + 1.48, 6.72, 8.08, 6.8, 'vidrio', 0x7d8d92);
  }

  // Left side: blank brick wall with a grey service door near the back
  pano('izq', 5.75, 6.95, 0, 2.35, X0 - 0.01, 'metal', 0xb3b5b0);
  pano('izq', 5.85, 6.33, 0.05, 2.25, X0 - 0.018, 'metal', 0x8f979a);
  pano('izq', 6.37, 6.85, 0.05, 2.25, X0 - 0.018, 'metal', 0x8f979a);

  // Right side: inferred, mostly blank
  for (const y of [yA0, yB0]) {
    ventana('der', 3.2, 6.2, y, y + 1.45, X1, {vidrio: 0x59615f, marco: FRAME, nx: 3, ny: 1});
    caja(X1 - 0.05, X1 + 0.05, y - 0.08, y, 3.1, 6.3, 'concreto', SILL);
  }

  // Back: inferred, same bay rhythm as the front
  for (let i = 0; i < 6; i++) {
    const a = 4.9 + i * 6.8, b = a + 6.2, m = (a + b) / 2;
    for (let f = 0; f < 2; f++) {
      const y0 = f ? yB0 : yA0, y1 = f ? yB1 : yA1;
      if (f === 0 && i === 3) {
        pano('fondo', m - 1.0, m + 1.0, 0, 2.4, 13.915, 'metal', 0x7f8688);
        pano('fondo', m - 0.02, m + 0.02, 0, 2.4, 13.925, 'metal', 0x4b5052);
        continue;
      }
      ventana('fondo', a, m - 0.06, y0, y1, 13.9, {vidrio: f ? 0x777a72 : 0x4b5556, marco: FRAME, nx: 3, ny: 1});
      ventana('fondo', m + 0.06, b, y0, y1, 13.9, {vidrio: f ? 0x59615f : 0x657070, marco: FRAME, nx: 3, ny: 1});
      caja(a - 0.05, b + 0.05, y0 - 0.08, y0, 13.85, 13.97, 'concreto', SILL);
    }
  }
}
