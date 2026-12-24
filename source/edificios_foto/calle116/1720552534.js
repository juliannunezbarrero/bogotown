export const medidas = { ancho: 40.1, fondo: 34.8, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 40.1, X0 = 0.5, B = 7.82, H = 2.7, S0 = 2.05, VH = 1.55;
  const CREMA = 0xd9cfac, VERDE = 0x46564d, VERDEOSC = 0x2c3a35, GRIS = 0x808a88,
        MARCO = 0x22282a, REMATE = 0x66695f, BLANCO = 0xe4e3dc, LADR = 0x8f4e3c,
        MADERA = 0x7a4630, NEGRO = 0x15191a, AMAR = 0xe0ac2c;
  const bx = i => X0 + B * i;
  const e0 = bx(2), e1 = bx(3);           // entrance bay
  const TOP = 14.4, TERR = 15.2;

  // ---------- main volumes ----------
  caja(0, e0, 0, 3.6, 0.45, 15, 'liso', CREMA);
  caja(e1, W, 0, 3.6, 0.45, 15, 'liso', CREMA);
  caja(e0, e1, 0, 3.6, 6, 15, 'liso', CREMA);
  caja(0, W, 3.6, TERR, 0.45, 15, 'liso', CREMA);
  caja(14, 26, 0, TERR, 15, 20, 'liso', 0xcfc6a8);
  caja(2.5, 37.6, 0, TERR, 20, 34.8, 'liso', CREMA);

  // ---------- end piers ----------
  caja(0, X0, 0, 15.35, -0.5, 0.6, 'liso', VERDE);
  caja(W - X0, W, 0, 15.35, -0.5, 0.6, 'liso', VERDEOSC);

  // ---------- semi-basement base ----------
  const bases = [[X0, e0], [e1, W - X0]];
  for (const [a, b] of bases) {
    caja(a, b, 0, 0.42, -0.4, 0.46, 'liso', VERDEOSC);
    caja(a, b, 0.42, 0.54, -0.45, 0.1, 'ladrillo', LADR);
    pano('frente', a, b, 0.42, 1.05, 0.43, 'liso', NEGRO);
    baranda('frente', a, b, 0.54, 0.02, { alto: 0.5, color: 0x26312d, cada: 0.45 });
    caja(a, b, 1.05, S0, 0, 0.5, 'liso', CREMA);
    caja(a, b, S0 - 0.07, S0, -0.06, 0.45, 'concreto', REMATE);
  }

  // ---------- cream spandrel bands ----------
  for (let f = 1; f < 5; f++) {
    const y1 = S0 + H * f, y0 = y1 - (H - VH);
    caja(X0, W - X0, y0, y1, 0, 0.5, 'liso', CREMA);
    caja(X0, W - X0, y1 - 0.07, y1, -0.06, 0.45, 'concreto', REMATE);
  }

  // ---------- front windows ----------
  const CL = 0xc9cecb, PE = 0xa9b0b0, OS = 0x3b444b, GR = 0x788186, NA = 0xc28a45, BL = 0xdadcd8;
  const dobles = [
    [[CL, CL], [PE, PE], null, [CL, CL], [PE, CL]],
    [[OS, OS], [PE, CL], [BL, PE], [GR, CL], [GR, PE]],
    [[GR, PE], [GR, GR], [GR, GR], [OS, OS], [OS, PE]]
  ];
  const triples = [
    [[CL, CL, CL], [PE, BL, NA], null, [BL, BL, BL], [OS, BL, GR]],
    [[CL, CL, CL], [BL, BL, BL], [PE, BL, PE], [GR, GR, GR], [BL, PE, BL]]
  ];

  const grupoDoble = (a, b, y0, y1, p, col) => {
    const v = 0.42;
    ventana('frente', a, a + v, y0, y1, p, { vidrio: GR, marco: MARCO, ny: 2, grosor: 0.06 });
    ventana('frente', a + v, b - v, y0, y1, p, { vidrio: col, marco: MARCO, nx: 2 });
    ventana('frente', b - v, b, y0, y1, p, { vidrio: GR, marco: MARCO, ny: 2, grosor: 0.06 });
  };
  const reja = (a, b, y0, y1, p, nx, ny, color) => {
    for (let i = 1; i < nx; i++) {
      const x = a + (b - a) * i / nx;
      pano('frente', x - 0.015, x + 0.015, y0, y1, p, 'liso', color);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', a, b, y - 0.015, y + 0.015, p, 'liso', color);
    }
  };

  for (let f = 0; f < 5; f++) {
    const y0 = S0 + H * f, y1 = y0 + VH;
    const hundida = f % 2 === 0;
    if (!hundida) caja(X0, W - X0, y0, y1, 0.16, 0.5, 'liso', VERDEOSC);
    for (let i = 0; i < 5; i++) {
      if (f === 0 && i === 2) continue;
      const a = bx(i) + (i === 0 ? 0.05 : 0.2), b = bx(i + 1) - (i === 4 ? 0.05 : 0.2);
      if (hundida) {
        const c = dobles[f / 2][i], m = (a + b) / 2;
        pano('frente', a, b, y0, y1, 0.44, 'liso', VERDEOSC);
        grupoDoble(a, m - 0.08, y0, y1, 0.43, c[0]);
        grupoDoble(m + 0.08, b, y0, y1, 0.43, c[1]);
        if (f === 2 && i === 4) reja(m + 0.5, b - 0.42, y0, y1, 0.35, 9, 5, BLANCO);
        if (f === 0 && i === 1) reja(m + 0.5, m + 1.9, y0, y1, 0.35, 8, 4, NEGRO);
      } else if (f === 1 && i === 2) {
        const m = a + (b - a) * 0.42;
        ventana('frente', a, a + 0.4, y0, y1, 0.16, { vidrio: GR, marco: MARCO, ny: 2 });
        ventana('frente', a + 0.4, m - 0.05, y0, y1, 0.16, { vidrio: CL, marco: MARCO, nx: 2 });
        ventana('frente', m + 0.05, b - 0.4, y0, y1, 0.16, { vidrio: CL, marco: MARCO, nx: 2 });
        ventana('frente', b - 0.4, b, y0, y1, 0.16, { vidrio: GR, marco: MARCO, ny: 2 });
        reja(a + 0.4, m - 0.05, y0, y1, 0.08, 10, 7, BLANCO);
        reja(m + 0.05, b - 0.4, y0, y1, 0.08, 16, 7, BLANCO);
      } else {
        const c = triples[(f - 1) / 2][i], g = (b - a) / 3;
        for (let k = 0; k < 3; k++) {
          const u0 = a + g * k + 0.05, u1 = a + g * (k + 1) - 0.05;
          ventana('frente', u0, u1 - 0.5, y0, y1, 0.16, { vidrio: c[k], marco: MARCO });
          ventana('frente', u1 - 0.5, u1, y0, y1, 0.16, { vidrio: k === 1 ? GR : c[k], marco: MARCO, grosor: 0.06 });
        }
      }
    }
    // green columns between bays
    for (let i = 1; i < 5; i++) {
      caja(bx(i) - 0.19, bx(i) + 0.19, y0, y1, hundida ? 0.06 : 0.08, 0.5, 'liso', VERDE);
    }
  }
  // "for sale" sign, third row
  aviso('frente', bx(3) + 2.3, bx(3) + 3.1, S0 + 2 * H + 0.65, S0 + 2 * H + 1.1, 0.34, 'VENDE', { fondo: 0xf0e8e8, tinta: 0xc02a3a });

  // ---------- entrance ----------
  caja(e0 - 0.19, e0 + 0.12, 0, 3.6, 0, 0.6, 'liso', CREMA);
  caja(e1 - 0.12, e1 + 0.19, 0, 3.6, 0, 0.6, 'liso', CREMA);
  // canopy
  caja(e0 - 0.3, e1 + 0.3, 3.5, 4.2, -1.42, 0.1, 'liso', 0x2f4f45);
  caja(e0 - 0.35, e1 + 0.35, 4.2, 4.28, -1.48, 0.1, 'metal', 0x52665e);
  aviso('frente', e0 + 2.4, e1 - 2.0, 3.86, 4.17, -1.45, 'ALHAMBRA IV', { fondo: 0x2f4f45, tinta: 0xc9a544 });
  aviso('frente', e0 + 2.2, e1 - 1.8, 3.54, 3.84, -1.45, 'CALLE 116 - 50A-64', { fondo: 0x2f4f45, tinta: 0xc9a544 });
  // garage opening on the left
  pano('frente', e0 + 0.3, e0 + 2.3, 0, 1.75, 5.97, 'liso', NEGRO);
  ventana('frente', e0 + 0.4, e0 + 1.5, 2.6, 3.1, 5.98, { vidrio: OS, marco: MARCO, nx: 2 });
  // raised lobby, steps and glazed doors
  caja(e0 + 2.6, e1, 0, 1.05, 3.6, 6, 'concreto', 0x6f675c);
  for (let s = 0; s < 6; s++) {
    caja(e1 - 2.4, e1, 0, 0.175 * (s + 1), 1.8 + 0.3 * s, 3.7, 'ladrillo', 0x84503f);
  }
  ventana('frente', e0 + 2.7, e0 + 5.6, 1.05, 3.4, 5.97, { vidrio: 0x2a3135, marco: MARCO, nx: 3 });
  ventana('frente', e0 + 6.0, e1 - 0.5, 2.3, 3.0, 5.97, { vidrio: OS, marco: MARCO });
  baranda('frente', e0 + 2.6, e1 - 2.4, 1.05, 3.65, { alto: 0.85, color: NEGRO, cada: 0.3 });
  // planter
  caja(e0 + 2.6, e1 - 2.5, 0, 0.5, 2.2, 3.6, 'ladrillo', LADR);
  caja(e0 + 2.75, e1 - 2.65, 0.5, 0.85, 2.35, 3.5, 'liso', 0x3c5530);
  // striped ramp kerb
  for (let k = 0; k < 8; k++) {
    const a = e0 + 1.0 + k * 0.5;
    caja(a, a + 0.5, 0, 0.18, 1.5, 1.7, 'liso', k % 2 ? NEGRO : AMAR);
  }
  // orange notices
  aviso('frente', e0 - 0.95, e0 - 0.2, 1.5, 1.85, -0.02, 'PARQUEO PRIVADO', { fondo: 0xe58a2c, tinta: 0x5a2010 });
  aviso('frente', e1 + 0.2, e1 + 0.95, 1.5, 1.85, -0.02, 'PARQUEO PRIVADO', { fondo: 0xe58a2c, tinta: 0x5a2010 });

  // ---------- grey crown and terrace ----------
  caja(X0, W - X0, TOP, TERR, -0.5, 0.6, 'concreto', GRIS);
  caja(X0, W - X0, TERR, TERR + 0.08, -0.58, 0.1, 'concreto', 0x9aa19e);
  techo(0, W, 0.6, 2.2, TERR + 0.02, 'concreto', 0x8d8a82);
  const T = TERR + 0.08;
  for (let i = 0; i < 10; i++) {
    const a = X0 + i * B / 2, b = a + B / 2;
    caja(a, a + 0.9, T, T + 0.55, -0.4, -0.25, 'liso', BLANCO);
    baranda('frente', a + 0.9, b, T, -0.33, { alto: 0.65, color: 0xc9ccc6, vidrio: 0x8e9b9d });
  }

  // ---------- set-back penthouse ----------
  const PH = 17.4;
  caja(0.3, W - 0.3, TERR, PH, 2.2, 13.8, 'liso', 0xc8bea2);
  caja(0.2, W - 0.2, PH, PH + 0.16, 1.1, 14, 'liso', 0x3b3431);
  for (let i = 0; i < 10; i++) {
    const a = 0.5 + i * 3.91;
    ventana('frente', a + 0.25, a + 3.65, TERR + 0.1, PH - 0.25, 2.2, { vidrio: i % 3 ? 0x4b555a : 0x8c9696, marco: 0x3a3532, nx: 3 });
  }
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(Math.max(bx(i), 0.45), W - 0.45);
    caja(x - 0.12, x + 0.12, TERR, PH, 0.9, 2.3, 'liso', i % 2 ? BLANCO : VERDE);
  }
  // timber pergolas and awnings
  const perg = [[2.9, 8.2, MADERA], [8.6, 11.8, 0xb98c5c], [16.5, 20.2, 0xd6d6cc], [24.2, 27.6, MADERA], [32, 35.5, MADERA]];
  for (const [a, b, c] of perg) {
    inclinado(a, b, PH - 0.4, 0.2, PH + 0.02, 1.4, 'liso', c);
    for (const x of [a, b - 0.08]) caja(x, x + 0.08, TERR, PH - 0.4, 0.2, 0.28, 'liso', 0x5a3a2a);
  }

  // ---------- roofs ----------
  techo(0.2, W - 0.2, 1.1, 14, PH + 0.17, 'concreto', 0x86807a);
  caja(16, 24, PH, 19.2, 6.5, 12, 'liso', 0xbfb69c);
  caja(15.8, 24.2, 19.2, 19.4, 6.3, 12.2, 'concreto', 0x77756f);
  ventana('frente', 17, 19, 18, 18.8, 6.5, { vidrio: OS, marco: MARCO, nx: 2 });
  for (const x of [5, 11.5, 28.5, 35]) {
    caja(x, x + 0.8, PH, 18.6, 8, 8.8, 'liso', VERDE);
    caja(x - 0.1, x + 0.9, 18.6, 18.72, 7.9, 8.9, 'concreto', 0x55605a);
  }
  for (const x of [7.5, 31]) caja(x, x + 2, PH, PH + 0.5, 10, 11.6, 'vidrio', 0x9fb0b6);
  techo(2.5, 37.6, 20, 34.8, TERR + 0.02, 'concreto', 0x8d8a82);
  techo(14, 26, 15, 20, TERR + 0.02, 'concreto', 0x85827b);
  caja(2.5, 37.6, TERR, 15.9, 20, 20.2, 'liso', GRIS);
  caja(2.5, 37.6, TERR, 15.9, 34.6, 34.8, 'liso', GRIS);
  caja(2.5, 2.7, TERR, 15.9, 20.2, 34.6, 'liso', GRIS);
  caja(37.4, 37.6, TERR, 15.9, 20.2, 34.6, 'liso', GRIS);
  caja(16.5, 23.5, TERR, 17.6, 25, 30, 'liso', 0xbfb69c);
  caja(16.3, 23.7, 17.6, 17.78, 24.8, 30.2, 'concreto', 0x77756f);

  // ---------- rear and courtyard faces ----------
  for (let f = 0; f < 5; f++) {
    const y0 = S0 + H * f, y1 = y0 + 1.45;
    for (let i = 0; i < 10; i++) {
      const a = 3 + i * 3.44;
      ventana('fondo', a + 0.3, a + 2.9, y0, y1, 34.8, { vidrio: (i + f) % 3 ? GR : CL, marco: MARCO, nx: 2 });
    }
    for (let i = 0; i < 6; i++) {
      const a = i < 3 ? 2.8 + i * 3.7 : 27 + (i - 3) * 3.5;
      ventana('fondo', a, a + 2.4, y0, y1, 15, { vidrio: OS, marco: MARCO, nx: 2 });
      ventana('frente', a, a + 2.4, y0, y1, 20, { vidrio: GR, marco: MARCO, nx: 2 });
    }
    pano('fondo', 2.5, 37.6, y0 - 0.2, y0 - 0.08, 34.79, 'concreto', REMATE);
  }

  // ---------- blank party walls: dark base and slab lines ----------
  pano('izq', 0.6, 15, 0, 1.05, -0 + 0.0, 'liso', VERDEOSC);
  pano('der', 0.6, 15, 0, 1.05, W, 'liso', VERDEOSC);
  pano('izq', 0.6, 15, TOP, TERR, 0, 'concreto', GRIS);
  pano('der', 0.6, 15, TOP, TERR, W, 'concreto', GRIS);
}
