export const medidas = { ancho: 15.2, fondo: 39.4, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08063, BR2 = 0xa67659, BROWN = 0x6b5240, CREAM = 0xd6d0c2;
  const GL = 0x7f919b, GD = 0x4a575f, FR = 0x2b2c2d, SL = 0xc4c6c4, ROOF = 0x85807a;
  const H = 16.5, T = 17.1, L = 0.12, R = 15.08, B = 39.28;
  const FH = 2.72;
  const sill = i => 0.95 + FH * i;
  const WH = 1.5;

  // ---------- massing: staggered brick volumes ----------
  const vol = (x0, x1, z0, z1) => caja(x0, x1, 0, H, z0, z1, 'ladrillo', BR);
  vol(1.8, 3.4, 2, 12);
  vol(3.4, 5.6, 2.25, 12);
  vol(L, 5.6, 12, 24);
  vol(0.9, 5.6, 24, 33);
  vol(5.6, 10.6, 0.1, 36);
  vol(10.6, 13, 6.25, B);
  vol(13, R, 6, B);

  // ---------- parapets ----------
  const t = 0.25;
  const par = (x0, x1, z0, z1) => caja(x0, x1, H, T, z0, z1, 'ladrillo', BR);
  par(1.8, 5.6, 2, 2 + t);
  par(5.6, 5.6 + t, 0.1, 2 + t);
  par(5.6 + t, 10.6 - t, 0.1, 0.1 + t);
  par(10.6 - t, 10.6, 0.1, 6);
  par(10.6 - t, R, 6, 6 + t);
  par(R - t, R, 6 + t, B - t);
  par(10.6, R, B - t, B);
  par(10.6, 10.6 + t, 36, B - t);
  par(5.6, 10.6, 36 - t, 36);
  par(5.6, 5.6 + t, 33, 36 - t);
  par(0.9, 5.6 + t, 33 - t, 33);
  par(0.9, 0.9 + t, 24, 33 - t);
  par(L, 0.9 + t, 24 - t, 24);
  par(L, L + t, 12 + t, 24 - t);
  par(L, 1.8 + t, 12, 12 + t);
  par(1.8, 1.8 + t, 2 + t, 12);

  // ---------- roof ----------
  const rf = (x0, x1, z0, z1) => techo(x0, x1, z0, z1, H + 0.03, 'concreto', ROOF);
  rf(1.8, 5.6, 2.25, 12);
  rf(L, 5.6, 12, 24);
  rf(0.9, 5.6, 24, 33);
  rf(5.6, 10.6, 0.1, 36);
  rf(10.6, R, 6.25, B);
  caja(6.4, 9.8, H, 18.5, 17, 21.5, 'ladrillo', BR2);
  techo(6.4, 9.8, 17, 21.5, 18.53, 'concreto', ROOF);
  caja(7, 9, H, 17.5, 28, 30, 'concreto', 0x9a958c);

  // ---------- helpers ----------
  const slab = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  // window with projecting vertical louvres
  const persiana = (cara, a0, a1, y0, y1, p) => {
    slab(cara, a0, a1, y0, y1, p, 0.02, 'liso', 0x4b4f50);
    const n = Math.max(4, Math.round((a1 - a0) / 0.24));
    const s = (a1 - a0) / n;
    for (let k = 0; k < n; k++) {
      slab(cara, a0 + s * (k + 0.2), a0 + s * (k + 0.75), y0, y1, p, 0.1, 'liso', SL);
    }
  };
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GL, marco: FR, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: ny || 1 });

  // ---------- FRONT, left volume: recessed window strip ----------
  pano('frente', 3.4, 5.6, sill(0), H, 2.23, 'liso', BROWN);
  caja(3.4, 5.6, 16.0, H, 2, 2.25, 'ladrillo', BR);
  caja(3.4, 5.6, 0, sill(0), 2, 2.25, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    vent('frente', 3.42, 5.58, sill(i), sill(i) + WH, 2.22, 4);
  }
  for (let k = 0; k < 9; k++) {
    const x = 3.55 + k * 0.235;
    caja(x, x + 0.05, sill(0), sill(0) + WH, 2.1, 2.22, 'metal', 0xc9cac8);
  }

  // ---------- FRONT, projecting central volume ----------
  const F = 0.1;
  // top floor corner window, wrapping to the left
  vent('frente', 5.62, 8.7, sill(5) - 0.05, sill(5) + 1.5, F, 5);
  vent('izq', F, 1.2, sill(5) - 0.05, sill(5) + 1.5, 5.6, 1);
  persiana('frente', 6.7, 9.0, sill(4) + 0.1, sill(4) + 1.25, F);
  vent('frente', 6.7, 9.2, sill(3), sill(3) + WH, F, 4);
  persiana('frente', 7.0, 9.2, sill(2) + 0.1, sill(2) + 1.3, F);
  vent('frente', 6.7, 9.2, sill(1), sill(1) + WH, F, 4);
  persiana('frente', 6.7, 9.4, sill(0), sill(0) + 1.4, F);

  // right flank of the central volume: blank brick with slits
  for (let i = 0; i < 6; i++) {
    vent('der', 4.3, 4.85, sill(i), sill(i) + 1.4, 10.6, 1);
  }

  // ---------- FRONT, set-back right volume ----------
  const G = 6.23;
  caja(10.6, 13, 0, 0.9, 6, 6.25, 'ladrillo', BR);
  aviso('frente', 10.75, 12.9, 0.95, 1.75, 6.2, 'ABRIL PELUQUERIA', { fondo: 0x1d3b2c, tinta: 0xe8efe6 });
  vent('frente', 10.65, 12.95, 1.8, 4.6, G, 4, 2);
  pano('frente', 10.6, 13, 4.62, 5.15, G, 'liso', CREAM);
  caja(10.6, 13, 5.15, sill(2), 6, 6.25, 'ladrillo', BR);
  vent('frente', 10.65, 12.95, sill(2), sill(2) + WH, G, 4);
  caja(10.6, 13, sill(2) + WH, sill(4) - 0.6, 6, 6.25, 'ladrillo', BR);
  pano('frente', 10.6, 13, sill(4) - 0.6, H, G, 'liso', BROWN);
  vent('frente', 10.65, 12.95, sill(4), sill(4) + WH, G, 4);
  vent('frente', 10.65, 12.95, sill(5), sill(5) + WH, G, 4);
  caja(10.6, 13, 16.0, H, 6, 6.25, 'ladrillo', BR);

  // ---------- RIGHT SIDE: long facade, four upper floors ----------
  for (let m = 0; m < 2; m++) {
    const o = 6 + m * 16.6;
    for (let i = 2; i < 6; i++) {
      const y = sill(i), y1 = y + WH;
      vent('der', o + 0.9, o + 2.3, y, y1, R, 2);
      vent('der', o + 3.0, o + 6.2, y, y1, R, 5);
      if (i === 3 || i === 5) pano('der', o + 3.0, o + 6.2, y - (FH - WH), y, R + 0.02, 'liso', BROWN);
      persiana('der', o + 7.0, o + 8.4, y + 0.1, y1 - 0.1, R);
      vent('der', o + 9.2, o + 10.0, y, y1, R, 1);
      vent('der', o + 10.7, o + 13.9, y, y1, R, 5);
      if (i === 3 || i === 5) pano('der', o + 10.7, o + 13.9, y - (FH - WH), y, R + 0.02, 'liso', BROWN);
      vent('der', o + 14.7, o + 16.0, y, y1, R, 2);
    }
  }

  // ---------- RIGHT SIDE: ground floor shopfronts ----------
  vent('der', 6.8, 8.6, 0.9, 4.7, R, 2, 3);
  // cream framed storefront with entrance
  pano('der', 9.4, 21.4, 0, 5.1, R + 0.02, 'liso', CREAM);
  for (let k = 0; k < 5; k++) {
    const a = 9.65 + k * 2.36;
    ventana('der', a, a + 2.0, k === 2 ? 0.08 : 0.5, 2.95, R + 0.03, { vidrio: GD, marco: FR, saliente: 0.05, nx: 2 });
    ventana('der', a, a + 2.0, 3.55, 4.8, R + 0.03, { vidrio: GD, marco: FR, saliente: 0.05, nx: 3 });
  }
  aviso('der', 14.2, 18.6, 3.0, 3.5, R + 0.07, 'LOCAL COMERCIAL', { fondo: 0x24569b, tinta: 0xffffff });
  for (let k = 0; k < 5; k++) {
    const a = 22.4 + k * 3.35;
    pano('der', a - 0.12, a + 2.32, 0.3, 4.85, R + 0.02, 'liso', k % 2 ? BROWN : CREAM);
    ventana('der', a, a + 2.2, 0.45, 4.7, R + 0.03, { vidrio: GD, marco: FR, saliente: 0.05, nx: 3, ny: 2 });
  }

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 6; i++) {
    const y = sill(i), y1 = y + WH;
    vent('izq', 7.2, 10.2, y, y1, 1.8, 4);
    vent('izq', 14.0, 16.8, y, y1, L, 4);
    if (i % 2) persiana('izq', 18.2, 19.6, y + 0.1, y1 - 0.1, L);
    else vent('izq', 18.2, 19.6, y, y1, L, 2);
    vent('izq', 20.8, 22.8, y, y1, L, 3);
    vent('izq', 25.4, 28.2, y, y1, 0.9, 4);
    vent('izq', 29.6, 31.6, y, y1, 0.9, 3);
  }

  // ---------- BACK ----------
  for (let i = 0; i < 6; i++) {
    const y = sill(i), y1 = y + WH;
    vent('fondo', 2.2, 4.6, y, y1, 33, 3);
    if (i > 0) vent('fondo', 6.7, 9.3, y, y1, 36, 4);
    vent('fondo', 11.6, 14.0, y, y1, B, 3);
  }
  ventana('fondo', 7.2, 8.8, 0.05, 2.3, 36, { vidrio: GD, marco: FR, nx: 2 });
}
