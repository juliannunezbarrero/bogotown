export const medidas = { ancho: 24.2, fondo: 16.4, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87553, BLANCO = 0xdedfdd, MARCO = 0xb4b8b6, COP = 0x6f5a4e, GRIS = 0x8d8c88;
  const VID = [0x8f9a9c, 0xa9b0ae, 0x7f8b90, 0xb4b8b3, 0x748187];
  const X0 = 1.6, X1 = 22.6, ZF = 16.3, H = 13.6, HW = 13.25;
  const F = 0.15, P = 2.55;
  const piso = i => F + P * i;
  const vid = k => VID[k % VID.length];

  // ---------- Massing ----------
  caja(X0, X1, 0, 13.2, 0, ZF, 'ladrillo', LAD);
  caja(0, X0, 0, 12.95, 3.5, 13, 'ladrillo', LAD);
  caja(X1, 24.2, 0, 12.95, 3.5, 13, 'ladrillo', LAD);

  // Main parapet and coping
  const pared = (a, b, c, d, y0, y1) => {
    caja(a, b, y0, y1, c, d, 'ladrillo', LAD);
    caja(a, b, y1, y1 + 0.07, c, d, 'metal', COP);
  };
  pared(X0, X1, 0, 0.2, 13.2, H);
  pared(X0, X1, ZF - 0.2, ZF, 13.2, H);
  pared(X0, X0 + 0.2, 0.2, ZF - 0.2, 13.2, H);
  pared(X1 - 0.2, X1, 0.2, ZF - 0.2, 13.2, H);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZF - 0.2, 13.22, 'concreto', GRIS);

  // Side wing parapets
  pared(0, 0.2, 3.5, 13, 12.95, HW);
  pared(0.2, X0, 3.5, 3.7, 12.95, HW);
  pared(0.2, X0, 12.8, 13, 12.95, HW);
  pared(24, 24.2, 3.5, 13, 12.95, HW);
  pared(X1, 24, 3.5, 3.7, 12.95, HW);
  pared(X1, 24, 12.8, 13, 12.95, HW);
  techo(0.2, X0, 3.7, 12.8, 12.97, 'concreto', GRIS);
  techo(X1, 24, 3.7, 12.8, 12.97, 'concreto', GRIS);

  // ---------- Main facade: punched windows ----------
  for (let i = 0; i < 5; i++) {
    const y0 = piso(i) + 0.85, y1 = piso(i) + 2.35;
    // left pair, joined by a white panel on floors 1-4
    ventana('frente', 2.8, 4.05, y0, y1, 0, { vidrio: vid(i), marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 5.1, 6.35, y0, y1, 0, { vidrio: vid(i + 2), marco: MARCO, nx: 2, ny: 1 });
    if (i < 4) caja(4.05, 5.1, y0, y1, -0.03, 0, 'liso', BLANCO);
    // right columns
    ventana('frente', 17.95, 19.2, y0, y1, 0, { vidrio: vid(i + 1), marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 20.2, 21.45, y0, y1, 0, { vidrio: vid(i + 3), marco: MARCO, nx: 2, ny: 1 });
    // vertical white panels between floors 1-4 on the inner column
    if (i < 3) caja(17.95, 19.2, y1, piso(i + 1) + 0.85, -0.03, 0, 'liso', BLANCO);
  }

  // ---------- Main facade: balcony bays ----------
  const ZB = -0.8;
  const YT = piso(5) - 0.12;

  // horizontal tube railing with a return on its free side
  const tubos = (a, b, y, libre) => {
    for (const h of [0.3, 0.6, 0.9]) {
      caja(a, b, y + h - 0.02, y + h + 0.02, ZB + 0.04, ZB + 0.08, 'metal', 0xb9bdbd);
      caja(libre - 0.02, libre + 0.02, y + h - 0.02, y + h + 0.02, ZB + 0.08, 0, 'metal', 0xb9bdbd);
    }
    for (let k = 0; k <= 3; k++) {
      const x = a + 0.03 + (b - a - 0.06) * k / 3;
      caja(x - 0.02, x + 0.02, y, y + 0.92, ZB + 0.04, ZB + 0.08, 'metal', 0xa9adad);
    }
  };

  // Left bay: full-height pillar on its right, slabs growing from it
  caja(10.42, 10.77, 0, YT + 0.2, ZB, 0, 'liso', BLANCO);
  caja(7.3, 10.42, YT, YT + 0.2, ZB, 0, 'liso', BLANCO);
  // Right bay: tall outer pillar with top slab, and inner frame on floors 2-4
  caja(11.75, 12.1, 0, YT + 0.2, ZB, 0, 'liso', BLANCO);
  caja(12.1, 16.6, YT, YT + 0.2, ZB, 0, 'liso', BLANCO);
  caja(12.93, 13.25, piso(1) - 0.2, piso(4), ZB, 0, 'liso', BLANCO);

  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    const base = i === 0 ? 0 : y - 0.2;
    const mat = i === 0 ? 'concreto' : 'liso';
    const col = i === 0 ? GRIS : BLANCO;
    caja(7.4, 10.42, base, y, ZB, 0, mat, col);
    caja(i === 0 || i === 4 ? 13.25 : 13.25, 16.5, base, y, ZB, 0, mat, col);
    ventana('frente', 7.6, 10.38, y + 0.05, y + 2.3, 0, { vidrio: vid(i + 4), marco: MARCO, nx: 3, ny: 1 });
    ventana('frente', 13.3, 16.3, y + 0.05, y + 2.3, 0, { vidrio: vid(i + 1), marco: MARCO, nx: 3, ny: 1 });
    tubos(7.45, 10.42, y, 7.47);
    tubos(13.25, 16.45, y, 16.43);
  }

  // ---------- Left recessed wing: white bands and small balconies ----------
  caja(0.12, X0, 12.5, 13.1, 3.44, 3.5, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    ventana('frente', 0.15, 1.5, i === 0 ? y + 0.6 : y + 0.05, y + 2.3, 3.5,
      { vidrio: vid(i + 2), marco: MARCO, nx: 2, ny: 1 });
    if (i > 0) {
      caja(0, X0, y - 0.18, y, 2.75, 3.5, 'liso', BLANCO);
      for (const h of [0.3, 0.6, 0.9]) {
        caja(0.03, X0, y + h - 0.02, y + h + 0.02, 2.79, 2.83, 'metal', 0xb9bdbd);
        caja(0.03, 0.07, y + h - 0.02, y + h + 0.02, 2.83, 3.5, 'metal', 0xb9bdbd);
      }
      caja(0.03, 0.07, y, y + 0.92, 2.79, 2.83, 'metal', 0xa9adad);
      caja(0.8, 0.84, y, y + 0.92, 2.79, 2.83, 'metal', 0xa9adad);
    }
  }

  // ---------- Right recessed wing: stacked glazing with white spandrels ----------
  caja(X1, 23.95, 0, 13.1, 3.44, 3.5, 'liso', BLANCO);
  caja(23.95, 24.2, 0, 13.25, 3.3, 3.5, 'ladrillo', LAD);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    ventana('frente', 22.68, 23.92, y + 0.45, y + 0.9, 3.44, { vidrio: 0x9aa19f, marco: MARCO, nx: 1, ny: 1 });
    ventana('frente', 22.68, 23.92, y + 0.9, y + 2.3, 3.44, { vidrio: vid(i + 2), marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- Left side: mostly blank brick, two narrow window columns ----------
  for (let i = 0; i < 4; i++) {
    const y0 = piso(i) + 0.85, y1 = piso(i) + 2.35;
    ventana('izq', 7.2, 7.95, y0, y1, 0.0 + 0.07, { vidrio: vid(i), marco: MARCO, nx: 1, ny: 1 });
    ventana('izq', 8.6, 9.35, y0, y1, 0.0 + 0.07, { vidrio: vid(i + 1), marco: MARCO, nx: 1, ny: 1 });
    pano('izq', 7.2, 7.95, y0, y1, 0, 'vidrio', vid(i));
    pano('izq', 8.6, 9.35, y0, y1, 0, 'vidrio', vid(i + 1));
    if (i < 3) {
      pano('izq', 7.2, 7.95, y1, piso(i + 1) + 0.85, 0, 'liso', BLANCO);
      pano('izq', 8.6, 9.35, y1, piso(i + 1) + 0.85, 0, 'liso', 0xd2b56a);
    }
  }

  // ---------- Back facade (inferred, same rhythm) ----------
  const cols = [[2.8, 4.05], [5.1, 6.35], [7.7, 10.3], [13.6, 16.2], [17.95, 19.2], [20.2, 21.45]];
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    cols.forEach((c, j) => {
      const ancha = c[1] - c[0] > 2;
      ventana('fondo', c[0], c[1], y + (ancha ? 0.4 : 0.85), y + 2.35, ZF,
        { vidrio: vid(i + j), marco: MARCO, nx: ancha ? 3 : 2, ny: 1, saliente: 0.05 });
    });
    if (i > 0) {
      ventana('fondo', 11.3, 12.6, y + 0.85, y + 2.35, ZF,
        { vidrio: vid(i), marco: MARCO, nx: 2, ny: 1, saliente: 0.05 });
    }
    ventana('fondo', 0.35, 1.3, y + 0.85, y + 2.35, 13, { vidrio: vid(i + 1), marco: MARCO, nx: 1, ny: 1 });
    ventana('fondo', 22.9, 23.85, y + 0.85, y + 2.35, 13, { vidrio: vid(i + 3), marco: MARCO, nx: 1, ny: 1 });
  }
  ventana('fondo', 11.2, 12.7, 0.05, 2.4, ZF, { vidrio: 0x5f6a6e, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.05 });
}
