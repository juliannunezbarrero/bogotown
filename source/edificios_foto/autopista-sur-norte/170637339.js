export const medidas = { ancho: 32.1, fondo: 30.1, alto: 19.25 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e6149, LAD2 = 0x92573f, LADOSC = 0x7d4b39;
  const NEGRO = 0x1d1e22, MARCO = 0x202225, GRIS = 0x8b8881;
  const XI = 0.1, XD = 32.0, ZF = 29.9;
  const PB = 3.0, H = 2.7, N = 5;
  const ROOF = 16.6, TOP = 17.3;
  const tonos = [0xa9afad, 0x7d8687, 0x4a5255, 0xb9bcb6, 0x626c6f, 0x90999a, 0x3b4246];
  const tono = (i, j) => tonos[(i * 3 + j * 5 + i * j) % tonos.length];
  const base = f => PB + f * H;

  // ---------- main volume ----------
  caja(XI, XD, 0, ROOF, 0.3, ZF, 'ladrillo', LAD);
  techo(XI + 0.25, XD - 0.25, 0.3, ZF - 0.25, ROOF + 0.02, 'concreto', GRIS);

  // front brick skin: end bays and centre
  caja(XI, 3.1, 0, TOP, 0, 0.3, 'ladrillo', LAD);
  caja(11.0, 21.1, 0, TOP, 0, 0.3, 'ladrillo', LAD);
  caja(29.0, XD, 0, TOP, 0, 0.3, 'ladrillo', LAD);

  // parapets on sides and back
  caja(XI, XI + 0.25, ROOF, TOP, 0.3, ZF, 'ladrillo', LAD);
  caja(XD - 0.25, XD, ROOF, TOP, 0.3, ZF, 'ladrillo', LAD);
  caja(XI + 0.25, XD - 0.25, ROOF, TOP, ZF - 0.25, ZF, 'ladrillo', LAD);

  // projecting brick coping
  caja(XI - 0.07, XD + 0.07, TOP - 0.14, TOP + 0.05, -0.08, 0.32, 'ladrillo', LADOSC);
  caja(XI - 0.07, XI + 0.28, TOP - 0.14, TOP + 0.05, 0.32, ZF + 0.07, 'ladrillo', LADOSC);
  caja(XD - 0.28, XD + 0.07, TOP - 0.14, TOP + 0.05, 0.32, ZF + 0.07, 'ladrillo', LADOSC);
  caja(XI + 0.28, XD - 0.28, TOP - 0.14, TOP + 0.05, ZF - 0.28, ZF + 0.07, 'ladrillo', LADOSC);

  // ---------- projecting piers ending in chimney-like towers ----------
  const torre = (x0, x1) => {
    const z0 = -0.3, z1 = 1.2, c = (x0 + x1) / 2, r = 0.25;
    caja(x0, x1, 0, TOP, z0, 0.3, 'ladrillo', LAD2);
    caja(x0, x1, ROOF, TOP, 0.3, z1, 'ladrillo', LAD2);
    const s = 17.95, a = 18.35, t = 18.85;
    caja(x0, x1, TOP, s, z0, z1, 'ladrillo', LAD2);
    // real see-through arched opening
    caja(x0, c - r, s, t, z0, z1, 'ladrillo', LAD2);
    caja(c + r, x1, s, t, z0, z1, 'ladrillo', LAD2);
    caja(c - r, c + r, a + r, t, z0, z1, 'ladrillo', LAD2);
    const n = 5;
    for (let k = 0; k < n; k++) {
      const y0 = a + r * k / n, y1 = a + r * (k + 1) / n;
      const m = (k + 0.5) / n;
      const w = r * Math.sqrt(1 - m * m);
      caja(c - r, c - w, y0, y1, z0, z1, 'ladrillo', LAD2);
      caja(c + w, c + r, y0, y1, z0, z1, 'ladrillo', LAD2);
    }
    // stepped cap
    caja(x0 - 0.06, x1 + 0.06, t, t + 0.12, z0 - 0.06, z1 + 0.06, 'ladrillo', LAD2);
    caja(x0 - 0.13, x1 + 0.13, t + 0.12, t + 0.32, z0 - 0.13, z1 + 0.13, 'ladrillo', LADOSC);
    caja(x0 - 0.05, x1 + 0.05, t + 0.32, t + 0.4, z0 - 0.05, z1 + 0.05, 'ladrillo', LADOSC);
  };
  torre(3.1, 4.7);
  torre(9.4, 11.0);
  torre(21.1, 22.7);
  torre(27.4, 29.0);

  // ---------- window with narrow side sashes ----------
  const vent = (cara, a0, a1, y0, y1, p, izq, der, v) => {
    const s = 0.34;
    let b0 = a0, b1 = a1;
    if (izq) {
      ventana(cara, a0, a0 + s, y0, y1, p, { vidrio: 0x4a5255, marco: MARCO, grosor: 0.06 });
      b0 = a0 + s;
    }
    if (der) {
      ventana(cara, a1 - s, a1, y0, y1, p, { vidrio: 0x4a5255, marco: MARCO, grosor: 0.06 });
      b1 = a1 - s;
    }
    ventana(cara, b0, b1, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.07 });
  };

  // ---------- main facade, five upper storeys ----------
  for (let f = 0; f < N; f++) {
    const y0 = base(f) + 0.9, y1 = y0 + 1.6;
    // end bays: windows nearly fill the bay up to the corner
    vent('frente', 0.35, 3.0, y0, y1, 0, false, true, tono(f, 1));
    vent('frente', 29.1, 31.75, y0, y1, 0, true, false, tono(f, 4));
    // centre: small, large, large, small
    vent('frente', 11.3, 12.8, y0, y1, 0, true, false, tono(f, 2));
    vent('frente', 13.5, 15.7, y0, y1, 0, true, true, tono(f, 3));
    vent('frente', 16.4, 18.6, y0, y1, 0, true, true, tono(f, 5));
    vent('frente', 19.3, 20.8, y0, y1, 0, false, true, tono(f, 6));
    // brick sills
    const sills = [[0.3, 3.05], [11.25, 12.85], [13.45, 15.75], [16.35, 18.65], [19.25, 20.85], [29.05, 31.8]];
    for (const s of sills) caja(s[0], s[1], y0 - 0.1, y0, -0.05, 0.05, 'ladrillo', LADOSC);
  }

  // ---------- recessed black vertical bays ----------
  const franja = (x0, x1, q) => {
    caja(x0, x1, 0, 16.3, 0.16, 0.3, 'liso', NEGRO);
    caja(x0, x1, 16.3, TOP, 0, 0.3, 'ladrillo', LAD);
    const m = (x0 + x1) / 2;
    for (let f = 0; f < N; f++) {
      const y0 = base(f) + 0.9, y1 = y0 + 1.6;
      ventana('frente', x0 + 0.04, m - 0.05, y0, y1, 0.16, { vidrio: tono(f + q, 2), marco: MARCO, nx: 3, ny: 1 });
      ventana('frente', m + 0.05, x1 - 0.04, y0, y1, 0.16, { vidrio: tono(f + q, 5), marco: MARCO, nx: 3, ny: 1 });
      // spandrel edge lines
      caja(x0, x1, y0 - 0.08, y0, 0.08, 0.16, 'metal', 0x2a2b2f);
      if (f > 0) caja(x0, x1, y0 - 1.1, y0 - 1.04, 0.1, 0.16, 'metal', 0x2a2b2f);
    }
  };
  franja(4.7, 9.4, 0);
  franja(22.7, 27.4, 3);

  // ---------- ground floor (hidden behind the viaduct: inferred) ----------
  caja(XI, 3.1, 0, 0.45, -0.05, 0, 'concreto', 0x77736c);
  caja(29.0, XD, 0, 0.45, -0.05, 0, 'concreto', 0x77736c);
  vent('frente', 0.35, 3.0, 0.95, 2.5, 0, false, true, 0x4a5255);
  vent('frente', 29.1, 31.75, 0.95, 2.5, 0, true, false, 0x626c6f);
  // garage door in the left dark bay
  pano('frente', 4.95, 9.15, 0.05, 2.5, 0.13, 'metal', 0x4b4d50);
  for (let k = 0; k < 8; k++) caja(4.95, 9.15, 0.25 + k * 0.29, 0.29 + k * 0.29, 0.09, 0.16, 'metal', 0x35373a);
  // glazing in the right dark bay
  ventana('frente', 22.74, 25.0, 0.9, 2.5, 0.16, { vidrio: 0x4a5255, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 25.1, 27.36, 0.9, 2.5, 0.16, { vidrio: 0x7d8687, marco: MARCO, nx: 3, ny: 1 });
  // entrance
  vent('frente', 11.3, 12.8, 0.95, 2.5, 0, true, false, 0x4a5255);
  ventana('frente', 14.4, 17.7, 0.05, 2.5, 0, { vidrio: 0x3b4246, marco: MARCO, nx: 4, ny: 1 });
  caja(14.0, 18.1, 2.6, 2.8, -1.1, 0, 'concreto', 0x8d877d);
  vent('frente', 19.3, 20.8, 0.95, 2.5, 0, false, true, 0x4a5255);

  // ---------- side facades ----------
  const lateral = (cara, p, q) => {
    for (let f = -1; f < N; f++) {
      const b = f < 0 ? 0.1 : base(f);
      // wide low window near the front, with small vent beneath
      vent(cara, 3.6, 5.9, b + 1.2, b + 2.4, p, false, true, tono(f + 1 + q, 6));
      if (cara === 'der') caja(p, p + 0.07, b + 0.65, b + 0.85, 3.4, 3.8, 'metal', 0x2b2c2e);
      else caja(p - 0.07, p, b + 0.65, b + 0.85, 3.4, 3.8, 'metal', 0x2b2c2e);
      // taller windows further back
      vent(cara, 9.8, 11.7, b + 0.9, b + 2.5, p, true, false, tono(f + 1 + q, 2));
      vent(cara, 13.7, 15.6, b + 0.9, b + 2.5, p, true, false, tono(f + 1 + q, 4));
      vent(cara, 19.0, 20.9, b + 0.9, b + 2.5, p, false, true, tono(f + 1 + q, 1));
      vent(cara, 24.6, 26.9, b + 1.2, b + 2.4, p, true, false, tono(f + 1 + q, 6));
    }
  };
  lateral('der', XD, 0);
  lateral('izq', XI, 2);

  // ---------- back facade ----------
  for (let f = -1; f < N; f++) {
    const b = f < 0 ? 0.1 : base(f);
    rejilla(1.2, 30.9, b + 0.9, b + 2.5, 8, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: tono(f + 1, i), marco: MARCO, nx: i % 2 ? 2 : 3, ny: 1 });
    }, { margenX: 0.7, margenY: 0 });
  }

  // ---------- roof: set-back brick volumes ----------
  caja(21.5, 30.6, ROOF, 18.3, 11.5, 20.5, 'ladrillo', LAD);
  caja(21.42, 30.68, 18.2, 18.38, 11.42, 20.58, 'ladrillo', LADOSC);
  techo(21.6, 30.5, 11.6, 20.4, 18.4, 'concreto', GRIS);
  ventana('frente', 24.0, 26.0, 17.2, 18.0, 11.5, { vidrio: 0x4a5255, marco: MARCO, nx: 2, ny: 1 });
  caja(3.5, 9.5, ROOF, 18.1, 13, 19, 'ladrillo', LAD);
  caja(3.42, 9.58, 18.0, 18.18, 12.92, 19.08, 'ladrillo', LADOSC);
  techo(3.5, 9.5, 13, 19, 18.2, 'concreto', GRIS);
  // skylights
  for (let k = 0; k < 3; k++) {
    const x = 12.2 + k * 2.9;
    caja(x, x + 1.8, ROOF, 17.0, 14, 16.4, 'concreto', 0x9a968d);
    techo(x + 0.12, x + 1.68, 14.12, 16.28, 17.03, 'vidrio', 0x6f7c80);
  }
  // small roof antenna
  caja(16.0, 16.05, ROOF, 18.9, 3.0, 3.05, 'metal', 0x77797b);
  caja(15.6, 16.45, 18.65, 18.69, 3.0, 3.05, 'metal', 0x77797b);
}
