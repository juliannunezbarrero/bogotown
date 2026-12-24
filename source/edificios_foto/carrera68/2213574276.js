export const medidas = { ancho: 8.9, fondo: 17.9, alto: 11.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5a44, WHITE = 0xd3d3d0, CONC = 0xb9b4a6, DARK = 0x2f2a28;
  const SHUT = 0x7b8087, SHUT2 = 0x656a72, GLASS = 0xaab6bc;
  const X1 = 8.8, F = 0.2, B = 0.45, ZS = 6.5, ZR = 14.25;

  // ---------- Main volumes ----------
  caja(0, X1, 0, 8.4, B, ZS, 'liso', WHITE);
  caja(0, X1, 0, 10.1, ZS, ZR, 'liso', WHITE);
  caja(0, 4.5, 0, 6.0, ZR, 17.85, 'liso', 0xc4c1b9);
  techo(0, X1, B, ZS, 8.42, 'concreto', 0x8f8c85);
  techo(0, 4.5, ZR, 17.85, 6.02, 'concreto', 0x8f8c85);

  // Front brick skin with parapet, over the recessed ground floor
  caja(0, X1, 3.15, 8.7, F, B, 'ladrillo', BRICK);
  caja(0, X1, 8.7, 8.77, F - 0.04, B + 0.03, 'concreto', 0x6f625a);
  // Side parapets of the front volume
  caja(X1 - 0.15, X1, 8.4, 8.7, B, ZS, 'liso', WHITE);
  caja(0, 0.15, 8.4, 8.7, B, ZS, 'ladrillo', BRICK);
  caja(X1 - 0.18, X1 + 0.03, 8.7, 8.75, B, ZS, 'concreto', 0x77736c);
  // Rear wing parapet
  caja(0, 4.5, 6.0, 6.35, 17.7, 17.85, 'liso', 0xc4c1b9);
  caja(4.35, 4.5, 6.0, 6.35, ZR, 17.7, 'liso', 0xc4c1b9);

  // ---------- Concrete bands ----------
  caja(0, X1, 2.8, 3.2, F - 0.12, B, 'concreto', 0xb5b3ab);
  caja(0, X1, 5.66, 5.9, F - 0.04, F + 0.02, 'concreto', 0xc0b49a);

  // ---------- Ground floor: piers, shutters, door ----------
  const piers = [[0, 0.13], [1.35, 1.5], [3.72, 4.08], [6.78, 7.0], [7.8, X1]];
  for (const [a, b] of piers) caja(a, b, 0, 2.8, F, B, 'concreto', CONC);
  caja(0, X1, 0, 0.06, F, B, 'concreto', 0x8d8a82);

  const shutters = [[0.13, 1.35], [1.5, 3.72], [4.08, 6.78]];
  for (const [a, b] of shutters) {
    pano('frente', a, b, 0.06, 2.8, B - 0.02, 'metal', SHUT2);
    for (let i = 0; i < 19; i++) {
      const y = 0.08 + i * 0.143;
      caja(a, b, y, y + 0.1, B - 0.06, B, 'metal', SHUT);
    }
    caja(a, a + 0.05, 0.06, 2.8, B - 0.09, B, 'metal', 0x565b61);
    caja(b - 0.05, b, 0.06, 2.8, B - 0.09, B, 'metal', 0x565b61);
  }
  // Barred entrance door beside the last pier
  pano('frente', 7.0, 7.8, 0.06, 2.8, B - 0.02, 'metal', 0x3c4249);
  ventana('frente', 7.08, 7.72, 1.1, 2.7, B - 0.02, {vidrio: 0x59636b, marco: 0x4a525c, grosor: 0.05, nx: 1, ny: 2});
  for (let i = 0; i < 6; i++) {
    const x = 7.05 + i * 0.134;
    caja(x, x + 0.025, 0.06, 2.8, B - 0.11, B, 'metal', 0x515963);
  }

  // ---------- Facade windows ----------
  const win = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, F, {vidrio: GLASS, marco: DARK, grosor: 0.06, saliente: 0.05, nx, ny});
    caja(a - 0.06, b + 0.06, y0 - 0.09, y0, F - 0.09, F + 0.02, 'concreto', 0x594b43);
  };
  // Third floor
  win(0.75, 2.75, 6.95, 8.2, 2, 1);
  win(4.0, 4.55, 7.5, 8.2, 1, 1);
  win(4.85, 7.0, 6.95, 8.2, 3, 1);
  // Second floor
  win(1.35, 3.95, 4.3, 5.6, 4, 1);
  win(4.3, 4.85, 4.85, 5.6, 1, 1);
  win(5.65, 7.5, 4.3, 5.6, 3, 1);
  // Security bars on the wide second floor window
  for (let i = 1; i < 13; i++) {
    const x = 1.35 + i * 0.2;
    caja(x - 0.008, x + 0.008, 4.34, 5.56, F - 0.035, F, 'metal', 0x8b8c8a);
  }

  // ---------- Signs ----------
  caja(5.0, X1, 2.98, 4.08, F - 0.22, F, 'metal', 0x4a4a4a);
  pano('frente', 5.0, X1, 2.98, 4.08, F - 0.23, 'liso', 0xe9e9e6);
  aviso('frente', 5.08, 8.72, 3.45, 4.04, F - 0.24, 'PERSIANAS', {fondo: 0xe9e9e6, tinta: 0x25272b});
  aviso('frente', 5.3, 8.5, 3.21, 3.45, F - 0.24, 'Venta - Mantenimiento', {fondo: 0xe9e9e6, tinta: 0x33363b});
  aviso('frente', 5.05, 8.75, 3.0, 3.2, F - 0.24, '314 228 219', {fondo: 0x3a3d42, tinta: 0xf2f2f2});

  caja(0.22, 1.18, 1.2, 2.02, B - 0.1, B - 0.04, 'liso', 0x1f4a94);
  aviso('frente', 0.24, 1.16, 1.68, 2.0, B - 0.11, 'ARRIENDA', {fondo: 0x1f4a94, tinta: 0xffffff});
  aviso('frente', 0.24, 1.16, 1.36, 1.68, B - 0.11, '3223453509', {fondo: 0xf2f2f2, tinta: 0x1b2f63});

  // ---------- Facade services ----------
  caja(0.04, 0.1, 0.6, 6.2, F - 0.06, F, 'metal', 0x4b4846);
  caja(0.0, 0.17, 3.3, 3.65, F - 0.13, F, 'metal', 0x2b2b2b);
  caja(0.0, 0.2, 5.4, 5.6, F - 0.13, F, 'metal', 0x3a3a3a);
  caja(2.7, 2.82, 6.15, 6.3, F - 0.1, F, 'metal', 0x2b2b2b);
  caja(4.5, 4.75, 4.5, 4.62, F - 0.12, F, 'metal', 0x2b2b2b);

  // ---------- White party wall: weathering and floodlights ----------
  const stains = [
    [0.5, 2.1, 0, 0.75, 0xaaa69b], [2.1, 4.4, 0, 0.45, 0xb3afa5],
    [4.4, 6.3, 0, 0.9, 0xb0aba0], [6.3, 9.5, 0, 0.4, 0xb7b4ab],
    [9.5, 14.2, 0, 0.6, 0xb1aea6], [2.6, 3.7, 1.2, 2.0, 0xbeb9ae],
    [5.0, 6.1, 1.4, 2.1, 0xbdb8ad], [0.9, 1.6, 1.3, 1.9, 0xb9b4a8]
  ];
  for (const [a, b, y0, y1, c] of stains) pano('der', a, b, y0, y1, X1 + 0.012, 'concreto', c);
  // Subtle damp streaks below the roof edge
  for (let i = 0; i < 9; i++) {
    const z = 6.9 + i * 0.8;
    pano('der', z, z + 0.16, 9.45 - (i % 3) * 0.25, 10.1, X1 + 0.01, 'liso', 0xc6c6c2);
  }
  for (const z of [5.8, 11.6]) {
    caja(X1, 8.89, 3.1, 3.28, z, z + 0.3, 'metal', 0x33322f);
  }

  // ---------- Rear volume roof ----------
  const ZT = 8.2;
  techo(0, X1, ZS, ZT, 10.12, 'concreto', 0x8c8981);
  caja(0, X1, 10.1, 10.18, ZS, ZS + 0.15, 'concreto', 0x77736c);
  caja(X1 - 0.15, X1, 10.1, 10.18, ZS, ZT, 'concreto', 0x77736c);
  // Exposed brick on the step above the front roof
  pano('frente', 0, X1, 8.42, 10.1, ZS - 0.012, 'ladrillo', 0x8f5c49);
  ventana('frente', 1.2, 2.6, 8.95, 9.8, ZS - 0.012, {vidrio: 0x7f8d95, marco: 0x4b4b49, nx: 2, ny: 1});
  pano('frente', 6.6, 7.5, 8.42, 9.95, ZS - 0.02, 'metal', 0x6d706f);

  // Closing walls below the corrugated shed roof
  const YR = 10.17, YL = 10.6;
  cuad([0, 10.08, ZT], [X1, 10.08, ZT], [X1, YR, ZT], [0, YL, ZT], 'liso', WHITE);
  cuad([0, 10.08, ZR], [X1, 10.08, ZR], [X1, YR, ZR], [0, YL, ZR], 'liso', WHITE);
  pano('izq', ZT, ZR, 10.08, YL, 0, 'ladrillo', BRICK);
  pano('der', ZT, ZR, 10.08, YR, X1, 'liso', WHITE);
  // Corrugated sheets, folded in narrow ribs
  const cols = [0x837b6e, 0x746e65, 0x8d8170, 0x69645e];
  const N = 28, dz = (ZR - ZT) / N;
  for (let i = 0; i < N; i++) {
    const z0 = ZT + i * dz, z1 = z0 + dz;
    const h0 = i % 2 ? 0.07 : 0, h1 = i % 2 ? 0 : 0.07;
    const c = cols[Math.floor(i / 4) % 4];
    cuad([0, YL + h0, z0], [8.9, YR + h0, z0], [8.9, YR + h1, z1], [0, YL + h1, z1], 'metal', c);
  }
  caja(X1 - 0.05, 8.88, 10.08, 10.17, ZT, ZR, 'metal', 0x5d574f);

  // ---------- Black water tanks ----------
  const tank = (cx, cz, r, y0, h) => {
    const n = 12, y1 = y0 + h, yt = y1 + 0.13;
    const q = r * 0.86, t = r * 0.35;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + q * ca, y0, cz + q * sa], [cx + q * cb, y0, cz + q * sb],
           [cx + r * cb, y1, cz + r * sb], [cx + r * ca, y1, cz + r * sa], 'liso', 0x222426);
      cuad([cx + r * ca, y1, cz + r * sa], [cx + r * cb, y1, cz + r * sb],
           [cx + t * cb, yt, cz + t * sb], [cx + t * ca, yt, cz + t * sa], 'liso', 0x2c2e30);
    }
    caja(cx - t, cx + t, y1, yt + 0.03, cz - t, cz + t, 'liso', 0x1d1f20);
  };
  caja(6.8, 8.5, 10.1, 10.22, 6.75, 8.1, 'concreto', 0x85817a);
  tank(7.7, 7.4, 0.58, 10.2, 1.05);
  caja(4.9, 6.1, 10.1, 10.2, 6.8, 8.0, 'concreto', 0x85817a);
  tank(5.5, 7.4, 0.48, 10.18, 0.85);

  // ---------- Back facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.9;
    ventana('fondo', 5.4, 7.6, y, y + 1.3, ZR, {vidrio: 0x87959c, marco: 0x55524e, nx: 3, ny: 1});
    caja(5.3, 7.7, y - 0.08, y, ZR - 0.02, ZR + 0.05, 'concreto', 0x9b978e);
  }
  for (let f = 0; f < 2; f++) {
    const y = 1.0 + f * 2.9;
    ventana('fondo', 0.7, 2.0, y, y + 1.3, 17.85, {vidrio: 0x87959c, marco: 0x55524e, saliente: 0.04, nx: 2, ny: 1});
    ventana('fondo', 2.7, 3.9, y, y + 1.3, 17.85, {vidrio: 0x87959c, marco: 0x55524e, saliente: 0.04, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 3.2, 7.2, 8.5, ZR, {vidrio: 0x87959c, marco: 0x55524e, nx: 3, ny: 1});
}
