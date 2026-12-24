export const medidas = { ancho: 12.6, fondo: 22.0, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xcbb58c, STONE2 = 0xd4bf98, STONE3 = 0xbfa579;
  const CONC = 0x98958a, CONC2 = 0x858379, DARK = 0x23262d, NAVY = 0x1d2a3f;
  const GLASS = 0x46525a, FRAME = 0x4a4a48, TEAL = 0x1c8f7c, TEAL2 = 0x15705f;
  const RED = 0x8c2f2c, ROOF = 0x77746e, WHITE = 0xd9d8d2;
  const X0 = 1.3, X1 = 12.33, ZF = 0.4, ZB = 21.9;
  const G = 3.7, T = 12.5, CT = 12.9;
  const pisos = [4.0, 6.9, 9.8];

  // ---------- massing ----------
  // ground floor, recessed under the front overhang
  caja(X0, X1, 0, G, 2.2, 9.4, 'liso', DARK);
  caja(X0, 7.1, 0, G, 9.4, 11.5, 'concreto', CONC2);
  caja(X0, X1, 0, G, 11.5, 15.5, 'concreto', CONC2);
  caja(X0, 8.0, 0, G, 15.5, ZB, 'concreto', CONC2);
  // upper floors
  caja(X0, X1, G, T, ZF, 9.4, 'liso', STONE);
  caja(X0, 7.1, G, T, 9.4, 11.5, 'liso', STONE);
  caja(X0, X1, G, T, 11.5, 15.5, 'liso', STONE);
  caja(X0, 8.0, G, T, 15.5, ZB, 'liso', STONE);
  // roof finish
  techo(X0, X1, ZF, 9.4, T + 0.02, 'concreto', ROOF);
  techo(X0, 7.1, 9.4, 11.5, T + 0.02, 'concreto', ROOF);
  techo(X0, X1, 11.5, 15.5, T + 0.02, 'concreto', ROOF);
  techo(X0, 8.0, 15.5, ZB, T + 0.02, 'concreto', ROOF);

  // exposed right side and patio walls in grey concrete
  pano('der', ZF, 9.4, G, T, X1 + 0.02, 'concreto', CONC);
  pano('der', 11.5, 15.5, G, T, X1 + 0.02, 'concreto', CONC);
  pano('der', 2.2, 9.4, 0, G, X1 + 0.02, 'concreto', CONC2);

  // ---------- slab bands ----------
  for (const y of [3.7, 6.6, 9.5]) {
    caja(1.18, 12.4, y, y + 0.3, 0.26, ZF, 'concreto', CONC);
    caja(1.18, X0, y, y + 0.3, ZF, ZB, 'concreto', CONC);
    caja(X1, 12.4, y, y + 0.3, ZF, 9.4, 'concreto', CONC2);
    // shadow groove in the middle of each band
    pano('izq', ZF, ZB, y + 0.13, y + 0.17, 1.165, 'liso', 0x6f6d66);
    pano('frente', 1.18, 12.4, y + 0.13, y + 0.17, 0.245, 'liso', 0x6f6d66);
  }

  // ---------- cornice / parapet with red flashing ----------
  const corn = (a, b, c, d) => {
    caja(a, b, 12.4, CT, c, d, 'concreto', CONC);
    caja(a, b, CT, 13.0, c, d, 'metal', RED);
  };
  corn(0.7, 12.4, -0.45, 0.65);
  corn(0.7, 1.5, 0.65, ZB);
  corn(12.1, 12.4, 0.65, 9.4);
  corn(7.1, 12.1, 9.2, 9.4);
  corn(6.9, 7.1, 9.2, 11.7);
  corn(7.1, 12.1, 11.5, 11.7);
  corn(12.1, 12.4, 11.5, 15.5);
  corn(8.0, 12.1, 15.3, 15.5);
  corn(7.8, 8.0, 15.3, ZB);
  corn(1.5, 7.8, 21.7, ZB);
  // lower lip of the cornice
  caja(1.0, 12.4, 12.25, 12.4, 0.0, ZF, 'concreto', CONC2);
  caja(1.0, X0, 12.25, 12.4, ZF, ZB, 'concreto', CONC2);

  // ---------- main facade, 3 upper storeys ----------
  const bay = (a, b, y, n) => {
    // concrete spandrel, sill, head and jambs around a recessed ribbon
    caja(a, b, y, y + 0.8, 0.22, ZF, 'concreto', CONC);
    caja(a - 0.08, b + 0.08, y + 0.8, y + 0.93, 0.02, ZF, 'concreto', 0xa5a297);
    caja(a - 0.08, b + 0.08, y + 2.48, y + 2.6, 0.08, ZF, 'concreto', CONC);
    caja(a - 0.08, a + 0.06, y + 0.93, y + 2.48, 0.08, ZF, 'concreto', CONC);
    caja(b - 0.06, b + 0.08, y + 0.93, y + 2.48, 0.08, ZF, 'concreto', CONC);
    const w = (b - a - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const s = a + 0.06 + i * w;
      ventana('frente', s + 0.03, s + w - 0.03, y + 0.95, y + 2.46, ZF,
        { vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.04, ny: 2 });
      if (i > 0) caja(s - 0.05, s + 0.05, y + 0.93, y + 2.48, 0.12, ZF, 'concreto', CONC);
    }
  };
  for (const y of pisos) {
    bay(3.6, 6.5, y, 3);
    bay(7.3, 11.35, y, 5);
    // concrete end pier
    caja(11.5, 12.4, y, y + 2.6, 0.3, ZF, 'concreto', CONC);
    // stone joints on the left panel
    pano('frente', X0, 3.45, y + 1.28, y + 1.31, ZF - 0.02, 'liso', STONE3);
    pano('frente', 2.35, 2.38, y, y + 2.6, ZF - 0.02, 'liso', STONE3);
  }

  // ---------- left facade: stone cladding ----------
  pisos.forEach((y, k) => {
    // two courses of large slabs with slight tone changes
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 2; j++) {
        const a = ZF + i * 1.3, m = (i * 5 + j * 3 + k * 4) % 7;
        if (m < 3) pano('izq', a, a + 1.3, y + j * 1.3, y + (j + 1) * 1.3, X0 - 0.012,
          'liso', [STONE2, 0xc4ab7d, 0xd0b88c][m]);
      }
    }
    pano('izq', ZF, 12.9, y + 1.29, y + 1.31, X0 - 0.022, 'liso', STONE3);

    // small square window with a thick concrete surround, tight under the band
    const a = 9.6, b = 11.0, y0 = y + 1.45, y1 = y + 2.55;
    caja(1.12, X0, y0, y0 + 0.14, a, b, 'concreto', CONC2);
    caja(1.12, X0, y1 - 0.14, y1, a, b, 'concreto', CONC2);
    caja(1.12, X0, y0 + 0.14, y1 - 0.14, a, a + 0.15, 'concreto', CONC2);
    caja(1.12, X0, y0 + 0.14, y1 - 0.14, b - 0.15, b, 'concreto', CONC2);
    ventana('izq', a + 0.15, b - 0.15, y0 + 0.14, y1 - 0.14, X0 - 0.025,
      { vidrio: 0x30383d, marco: 0x353535, grosor: 0.05, saliente: 0.04, ny: 2 });

    // stair/room strips toward the back: window over concrete spandrel
    for (const [c, d, n] of [[13.1, 15.1, 2], [17.4, 19.9, 3]]) {
      caja(1.2, X0, y, y + 0.95, c, d, 'concreto', CONC);
      caja(1.14, X0, y + 0.95, y + 1.05, c - 0.06, d + 0.06, 'concreto', CONC2);
      caja(1.2, X0, y + 1.05, y + 2.6, c - 0.06, c + 0.06, 'concreto', CONC);
      caja(1.2, X0, y + 1.05, y + 2.6, d - 0.06, d + 0.06, 'concreto', CONC);
      ventana('izq', c + 0.06, d - 0.06, y + 1.05, y + 2.55, X0,
        { vidrio: 0x59656a, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: n });
    }
  });

  // ---------- ground floor, main street ----------
  // soffit fascia and columns under the overhang
  caja(X0, X1, 3.5, G, 0.5, 2.2, 'concreto', CONC2);
  for (const x of [1.35, 4.6, 7.9, 11.9]) {
    caja(x, x + 0.4, 0, 3.5, 0.6, 1.0, 'liso', 0x2b2d33);
  }
  caja(X0, X1, 0, 0.12, 0.45, 2.2, 'concreto', 0x8a857c);
  // restaurant glazing, entrance and dark blue panels
  ventana('frente', 1.6, 4.5, 0.6, 3.2, 2.2, { vidrio: 0x35424a, marco: 0x24272b, nx: 3, ny: 2 });
  ventana('frente', 4.9, 6.7, 0.14, 3.2, 2.2, { vidrio: 0x2c363d, marco: 0x1f4a78, grosor: 0.1, nx: 2 });
  caja(5.72, 5.76, 1.1, 1.6, 2.05, 2.2, 'metal', 0xb8b8b4);
  caja(6.9, 9.3, 0.12, 3.5, 2.1, 2.2, 'liso', NAVY);
  ventana('frente', 7.2, 9.0, 1.0, 3.0, 2.1, { vidrio: 0x35424a, marco: 0x24272b, nx: 2 });
  caja(9.3, X1, 0.12, 3.5, 2.12, 2.2, 'liso', 0x20283a);
  ventana('frente', 10.0, 11.1, 0.14, 2.6, 2.12, { vidrio: 0x2c363d, marco: 0x15181c, grosor: 0.1 });
  // planter by the entrance
  caja(1.9, 4.4, 0.12, 0.6, 1.1, 1.5, 'liso', 0x3a3632);
  caja(1.95, 4.35, 0.6, 1.0, 1.13, 1.47, 'liso', 0x4c6b35);

  // ---------- restaurant terrace along the left side ----------
  const TA = 1.0, TB = 20.0, XT = 0.3;
  caja(XT, X0, 0, 0.12, TA, TB, 'concreto', 0x8a857c);
  caja(XT - 0.05, XT + 0.12, 0, 0.75, TA, TB, 'concreto', 0xa79f90);
  caja(XT, X0, 0, 0.75, TA, TA + 0.12, 'concreto', 0xa79f90);
  caja(XT, X0, 0, 0.75, TB - 0.12, TB, 'concreto', 0xa79f90);
  const n = 10, w = (TB - TA) / n;
  for (let i = 0; i < n; i++) {
    ventana('izq', TA + i * w, TA + (i + 1) * w, 0.75, 2.75, XT + 0.05,
      { vidrio: 0x4d5c5e, marco: 0x8b8f8e, grosor: 0.04, saliente: 0.04, ny: 2 });
  }
  ventana('frente', XT + 0.05, X0, 0.75, 2.75, TA + 0.05,
    { vidrio: 0x4d5c5e, marco: 0x8b8f8e, grosor: 0.04, saliente: 0.04, ny: 2 });
  ventana('fondo', XT + 0.05, X0, 0.75, 2.75, TB - 0.05,
    { vidrio: 0x4d5c5e, marco: 0x8b8f8e, grosor: 0.04, saliente: 0.04 });
  // green awning: slope, cheeks, valance, white flashing
  const XA = 0.13, YA = 2.72, YT = 3.62;
  cuad([XA, YA, TA - 0.2], [XA, YA, TB], [X0, YT, TB], [X0, YT, TA - 0.2], 'liso', TEAL);
  cuad([XA, YA, TA - 0.2], [X0, YT, TA - 0.2], [X0, YA, TA - 0.2], [0.7, YA, TA - 0.2], 'liso', TEAL2);
  cuad([XA, YA, TB], [X0, YT, TB], [X0, YA, TB], [0.7, YA, TB], 'liso', TEAL2);
  cuad([XA, 2.42, TA - 0.2], [XA, 2.42, TB], [XA, YA, TB], [XA, YA, TA - 0.2], 'liso', TEAL2);
  cuad([XA, 2.42, TA - 0.2], [X0, 2.42, TA - 0.2], [X0, YA, TA - 0.2], [XA, YA, TA - 0.2], 'liso', TEAL2);
  caja(1.0, X0, 3.62, 3.72, TA - 0.3, TB, 'liso', WHITE);
  // awning seams
  for (let i = 1; i < 8; i++) {
    const z = TA + i * (TB - TA) / 8;
    cuad([XA, YA + 0.015, z], [XA, YA + 0.015, z + 0.04], [X0, YT + 0.015, z + 0.04], [X0, YT + 0.015, z], 'liso', TEAL2);
  }
  aviso('izq', 9.9, 11.7, 2.44, 2.71, XA - 0.015, 'Philippe', { fondo: TEAL2, tinta: 0xf2f0e6 });
  // striped piece of valance
  for (let i = 0; i < 5; i++) {
    pano('izq', 6.4 + i * 0.36, 6.58 + i * 0.36, 2.44, 2.71, XA - 0.015, 'liso', 0xe8e6dc);
  }

  // ---------- back and patio (inferred) ----------
  for (const y of pisos) {
    pano('fondo', X0, 8.0, y - 0.3, y, ZB + 0.02, 'concreto', CONC);
    for (const a of [2.0, 5.0]) {
      ventana('fondo', a, a + 2.2, y + 0.95, y + 2.45, ZB, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }
    ventana('fondo', 8.6, 11.6, y + 0.95, y + 2.45, 15.5, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('der', 17.0, 20.0, y + 0.95, y + 2.45, 8.0, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('fondo', 8.2, 11.4, y + 0.95, y + 2.45, 9.4, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('frente', 8.2, 11.4, y + 0.95, y + 2.45, 11.5, { vidrio: GLASS, marco: FRAME, nx: 3 });
  }
  ventana('fondo', 2.0, 3.0, 0.05, 2.2, ZB, { vidrio: 0x3a4146, marco: FRAME });
  ventana('fondo', 4.6, 7.0, 1.2, 2.7, ZB, { vidrio: GLASS, marco: FRAME, nx: 3 });

  // ---------- black water tanks on the rear roof ----------
  const tanque = (cx, cz, r, y1) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    const v = (i, y) => [p[i % 8][0], y, p[i % 8][1]];
    for (let i = 0; i < 8; i++) {
      cuad(v(i, T), v(i + 1, T), v(i + 1, y1), v(i, y1), 'liso', 0x202124);
    }
    cuad(v(0, y1), v(1, y1), v(2, y1), v(3, y1), 'liso', 0x2c2d30);
    cuad(v(0, y1), v(3, y1), v(4, y1), v(7, y1), 'liso', 0x2c2d30);
    cuad(v(4, y1), v(5, y1), v(6, y1), v(7, y1), 'liso', 0x2c2d30);
    caja(cx - 0.25, cx + 0.25, y1 - 0.02, y1 + 0.1, cz - 0.25, cz + 0.25, 'liso', 0x17181a);
  };
  tanque(2.5, 20.6, 0.7, 14.1);
  tanque(2.5, 18.9, 0.7, 14.0);
  tanque(4.1, 20.4, 0.65, 13.9);
}
