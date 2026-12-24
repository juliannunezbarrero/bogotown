export const medidas = { ancho: 10.9, fondo: 9.7, alto: 3.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.9, D = 9.7, S = 7.9, T = 0.16;
  const AZUL = 0x93b3df, AZUL2 = 0x9dbce4, ZOCALO = 0x7f9cc4;
  const MARRON = 0x6b3b2a, OSCURO = 0x3a2c28, BLANCO = 0xd9e2ea;
  const LAMINA = 0x8b8780, LAMINA2 = 0x77736c, GRIS = 0x9a978f, LADR = 0x9c6a50;
  const VID = 0x2b343c;

  // ---- Main volumes (behind the front wall layer) ----
  caja(0, S, 0, 3.15, T, D, 'concreto', AZUL);
  caja(S, W, 0, 3.3, T, D, 'ladrillo', AZUL2);

  // ---- Front wall with real openings ----
  function muro(x0, x1, alto, huecos, mat, col){
    let x = x0;
    for (const h of huecos){
      if (h[0] > x) caja(x, h[0], 0, alto, 0, T, mat, col);
      if (h[2] > 0) caja(h[0], h[1], 0, h[2], 0, T, mat, col);
      caja(h[0], h[1], h[3], alto, 0, T, mat, col);
      x = h[1];
    }
    if (x < x1) caja(x, x1, 0, alto, 0, T, mat, col);
  }
  muro(0, S, 3.5, [
    [0.8, 2.9, 1.15, 2.3],
    [3.8, 4.8, 0.12, 2.3],
    [5.35, 7.55, 1.15, 2.35]
  ], 'concreto', AZUL);
  muro(S, W, 3.3, [[8.3, 9.55, 0.2, 2.4]], 'ladrillo', AZUL2);

  // Faint base band
  pano('frente', 0, 3.8, 0, 0.25, -0.01, 'concreto', ZOCALO);
  pano('frente', 4.8, S, 0, 0.25, -0.01, 'concreto', ZOCALO);
  pano('frente', S, 8.3, 0, 0.25, -0.01, 'concreto', ZOCALO);
  pano('frente', 9.55, W, 0, 0.25, -0.01, 'concreto', ZOCALO);

  // ---- Barred windows ----
  function ventanaReja(a0, a1, y0, y1, marco, nx, barras){
    ventana('frente', a0, a1, y0, y1, T - 0.02, {vidrio: VID, marco: marco, grosor: 0.07, saliente: 0.05, nx: nx, ny: 1});
    // outer frame of the grille
    caja(a0, a1, y0, y0 + 0.05, -0.03, 0.03, 'metal', marco);
    caja(a0, a1, y1 - 0.05, y1, -0.03, 0.03, 'metal', marco);
    caja(a0, a0 + 0.05, y0, y1, -0.03, 0.03, 'metal', marco);
    caja(a1 - 0.05, a1, y0, y1, -0.03, 0.03, 'metal', marco);
    for (let i = 1; i < barras; i++){
      const x = a0 + (a1 - a0) * i / barras;
      caja(x - 0.012, x + 0.012, y0, y1, -0.015, 0.015, 'metal', OSCURO);
    }
    const ym = (y0 + y1) / 2;
    caja(a0, a1, ym - 0.015, ym + 0.015, -0.02, 0.02, 'metal', OSCURO);
  }
  ventanaReja(0.8, 2.9, 1.15, 2.3, OSCURO, 3, 15);
  ventanaReja(5.35, 7.55, 1.15, 2.35, 0x4c332c, 4, 16);

  // ---- Brown metal door ----
  caja(3.8, 4.8, 0.12, 2.3, 0.1, T, 'metal', MARRON);
  caja(3.8, 3.88, 0.12, 2.3, 0.02, 0.1, 'metal', 0x552e21);
  caja(4.72, 4.8, 0.12, 2.3, 0.02, 0.1, 'metal', 0x552e21);
  caja(3.88, 4.72, 2.22, 2.3, 0.02, 0.1, 'metal', 0x552e21);
  ventana('frente', 3.95, 4.65, 1.3, 2.15, 0.1, {vidrio: 0x59636a, marco: MARRON, grosor: 0.05, saliente: 0.03, nx: 4, ny: 4});
  rejilla(3.95, 4.65, 0.22, 1.2, 2, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.03, a1 - 0.03, y0, y1, 0.075, 0.1, 'metal', 0x7d4833);
  });
  caja(4.58, 4.64, 1.18, 1.26, 0.03, 0.1, 'metal', 0xb8b4a8);
  caja(3.7, 4.9, 0, 0.12, -0.25, 0, 'concreto', GRIS);

  // ---- White and blue grille door in the brick section ----
  caja(8.3, 9.55, 0.2, 2.4, 0.11, T, 'metal', BLANCO);
  caja(8.3, 8.37, 0.2, 2.4, 0.01, 0.11, 'metal', BLANCO);
  caja(9.48, 9.55, 0.2, 2.4, 0.01, 0.11, 'metal', BLANCO);
  caja(8.37, 9.48, 2.33, 2.4, 0.01, 0.11, 'metal', BLANCO);
  ventana('frente', 8.4, 9.12, 1.05, 2.3, 0.11, {vidrio: 0x46565f, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 5});
  ventana('frente', 9.16, 9.46, 1.05, 2.3, 0.11, {vidrio: 0x46565f, marco: BLANCO, grosor: 0.04, saliente: 0.04, nx: 1, ny: 5});
  caja(8.45, 9.07, 0.3, 0.95, 0.085, 0.11, 'metal', 0xb9cbdc);
  caja(9.19, 9.43, 0.3, 0.95, 0.085, 0.11, 'metal', 0xb9cbdc);
  caja(8.2, 9.65, 0, 0.1, -0.5, 0, 'concreto', GRIS);
  caja(8.2, 9.65, 0.1, 0.2, -0.25, 0, 'concreto', GRIS);

  // ---- Meter box and small plate over the door ----
  caja(7.93, 8.2, 0.5, 0.85, -0.04, 0, 'metal', 0x34383c);
  caja(4.12, 4.42, 2.55, 2.8, -0.03, 0, 'liso', 0xb6b2a6);

  // ---- Left section: parapets and sheet roof ----
  caja(0, S, 3.5, 3.56, -0.04, T + 0.03, 'concreto', 0xa9b4c0);
  caja(0, 0.15, 3.15, 3.5, T, D, 'concreto', AZUL);
  caja(S - 0.12, S, 3.15, 3.5, T, D, 'concreto', GRIS);
  caja(0.15, S - 0.12, 3.15, 3.35, D - 0.15, D, 'concreto', GRIS);
  techo(0.15, S - 0.12, T, D - 0.15, 3.17, 'metal', LAMINA);
  for (let i = 0; i < 25; i++){
    const x = 0.3 + i * 0.305;
    caja(x - 0.04, x + 0.04, 3.15, 3.21, T, D - 0.15, 'metal', LAMINA2);
  }

  // ---- Right section: visible sloping corrugated eave ----
  const y0 = 3.3, y1 = 3.75, z0 = -0.22, z1 = 1.1;
  caja(S, W, y0 - 0.05, y0, z0, 0, 'metal', LAMINA2);
  const n = 20;
  for (let i = 0; i < n; i++){
    const a = S + (W - S) * i / n, b = S + (W - S) * (i + 1) / n;
    inclinado(a, b, y0, z0, y1, z1, 'metal', i % 2 ? LAMINA : LAMINA2);
  }
  cuad([S, y0, z0], [S, y0, z1], [S, y1, z1], [S, y1, z1], 'liso', LAMINA2);
  cuad([W, y0, z0], [W, y0, z1], [W, y1, z1], [W, y1, z1], 'liso', LAMINA2);
  caja(S, W, y0, y1, z1, D, 'ladrillo', LADR);
  techo(S, W, z1, D, y1 + 0.01, 'metal', LAMINA);
  for (let i = 0; i < 10; i++){
    const x = S + 0.15 + i * 0.29;
    caja(x - 0.04, x + 0.04, y1, y1 + 0.05, z1, D, 'metal', LAMINA2);
  }
  caja(S, W, y1, 3.85, D - 0.12, D, 'concreto', GRIS);

  // ---- Side party walls: plain, unpainted ----
  pano('izq', T, D, 0, 3.15, -0.005, 'concreto', 0xa7a49b);
  pano('der', T, D, 0, 3.3, W + 0.005, 'ladrillo', LADR);

  // ---- Back: inferred ----
  ventana('fondo', 1.2, 2.8, 1.1, 2.2, D, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  ventana('fondo', 5.4, 7.0, 1.1, 2.2, D, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  ventana('fondo', 8.9, 9.9, 1.3, 2.2, D, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(3.7, 4.6, 0, 2.1, D - 0.02, D + 0.03, 'metal', MARRON);
}
