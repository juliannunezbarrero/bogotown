export const medidas = { ancho: 20.9, fondo: 29.1, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6ccb8, TAN = 0xb99c70, NEGRO = 0x25242a, NEGRO2 = 0x34333a;
  const GRIS = 0x8c8e92, BLANCO = 0xdedbd2, VID = 0x3b4650, MARCO = 0x2b2c30, TECHO = 0x8b8780;
  const H = 15.3;
  const fl = [3.4, 6.35, 9.3, 12.25, 15.2];

  // Oblique right facade: s runs along it, d is the outward offset (0 = lot line)
  const P = (s, y, d) => [16.3 + 0.1572 * s + 0.9876 * d, y, 0.2 + 0.9876 * s - 0.1572 * d];
  const ob = (s0, s1, y0, y1, d0, d1, m, c) => {
    const a = P(s0, y0, d0), b = P(s1, y0, d0), e = P(s1, y0, d1), f = P(s0, y0, d1);
    const A = P(s0, y1, d0), B = P(s1, y1, d0), E = P(s1, y1, d1), F = P(s0, y1, d1);
    cuad(f, e, E, F, m, c);
    cuad(b, a, A, B, m, c);
    cuad(a, f, F, A, m, c);
    cuad(e, b, B, E, m, c);
    cuad(A, F, E, B, m, c);
    cuad(a, b, e, f, m, c);
  };

  // ---------- main volumes ----------
  caja(3.7, 14.9, 0, H, 0.6, 28.95, 'concreto', CREMA);
  caja(0.35, 3.7, 0, H, 6.1, 28.95, 'concreto', CREMA);
  const W0 = P(0.3, 0, -1.3), W1 = P(28.9, 0, -1.3);
  const up = (p, y) => [p[0], y, p[2]];
  cuad(W0, W1, up(W1, H), up(W0, H), 'liso', CREMA);
  cuad([14.9, 0, 28.95], W1, up(W1, H), [14.9, H, 28.95], 'concreto', CREMA);
  cuad([14.9, H, 0.6], up(W0, H), up(W1, H), [14.9, H, 28.95], 'concreto', TECHO);
  techo(3.75, 14.9, 0.6, 28.9, H + 0.01, 'concreto', TECHO);
  techo(0.4, 3.75, 6.15, 28.9, H + 0.01, 'concreto', TECHO);

  // ---------- black front wall ----------
  caja(3.7, 16.2, 0, 15.9, 0.25, 0.65, 'liso', NEGRO);
  caja(3.7, 16.2, 15.9, 16.0, 0.23, 0.67, 'metal', NEGRO2);
  for (let i = 0; i <= 10; i++) {
    const x = 3.75 + i * 1.235;
    caja(x, x + 0.04, 0.3, 15.9, 0.22, 0.27, 'liso', NEGRO2);
  }
  for (let k = 0; k < 4; k++) {
    caja(3.7, 16.2, fl[k] - 0.05, fl[k], 0.22, 0.27, 'liso', NEGRO2);
    ventana('frente', 4.4, 10.2, fl[k] + 0.75, fl[k] + 2.45, 0.25, { vidrio: 0x20262d, marco: NEGRO2, nx: 5, ny: 1 });
    ventana('frente', 11.5, 14.3, fl[k] + 0.75, fl[k] + 2.45, 0.25, { vidrio: 0x20262d, marco: NEGRO2, nx: 2, ny: 1 });
  }
  ventana('frente', 4.4, 10.2, 0.6, 2.8, 0.25, { vidrio: 0x20262d, marco: NEGRO2, nx: 5, ny: 1 });
  ventana('frente', 11.7, 14.1, 0.05, 2.7, 0.25, { vidrio: 0x20262d, marco: NEGRO2, nx: 2, ny: 1 });

  // ---------- cream balcony facade ----------
  ob(0.1, 1.4, 0, 16, -1.4, -0.03, 'liso', CREMA);      // tall corner fin
  ob(28.4, 28.9, 0, 16, -1.35, -0.1, 'liso', CREMA);    // far end fin
  ob(1.4, 28.4, 0, 0.25, -1.4, -0.05, 'concreto', BLANCO);
  const piers = [1.4, 7.2, 12.6, 18.0, 23.2, 28.4];
  for (let i = 1; i < 5; i++) {
    ob(piers[i] - 0.2, piers[i] + 0.2, 0, 15.5, -1.4, -0.35, 'liso', CREMA);
  }
  for (let k = 0; k < 4; k++) {
    ob(1.3, 28.5, fl[k] - 0.3, fl[k], -1.4, k === 0 ? -0.04 : -0.15, 'liso', BLANCO);
  }
  ob(1.3, 28.5, 15.0, 16.0, -1.4, -0.12, 'liso', CREMA);

  const vidriera = (a, b, y0, y1, n) => {
    ob(a, b, y0, y1, -1.34, -1.24, 'vidrio', VID);
    ob(a, b, y1 - 0.07, y1, -1.34, -1.19, 'metal', MARCO);
    ob(a, b, y0, y0 + 0.07, -1.34, -1.19, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a - 0.06) * i / n;
      ob(s, s + 0.06, y0, y1, -1.34, -1.19, 'metal', MARCO);
    }
  };

  for (let i = 0; i < 5; i++) {
    const a = piers[i] + (i === 0 ? 0 : 0.2), b = piers[i + 1] - (i === 4 ? 0 : 0.2);
    // upper storeys
    for (let k = 0; k < 4; k++) {
      const y = fl[k];
      vidriera(a + 0.45, b - 0.45, y + 0.05, y + 2.4, 4);
      if (k === 0) {
        // dark bar railing on the second storey
        ob(a, b, y + 0.98, y + 1.05, -0.24, -0.17, 'metal', MARCO);
        ob(a, b, y + 0.1, y + 0.15, -0.23, -0.18, 'metal', MARCO);
        const n = 14;
        for (let j = 0; j <= n; j++) {
          const s = a + (b - a - 0.04) * j / n;
          ob(s, s + 0.04, y - 0.02, y + 1.0, -0.23, -0.19, 'metal', MARCO);
        }
      } else if (i % 2 === 0) {
        // projecting solid grey balcony parapet
        ob(a, b, y - 0.32, y + 0.95, -0.22, -0.03, 'liso', GRIS);
        ob(a, b, y + 0.95, y + 1.02, -0.25, -0.02, 'liso', BLANCO);
      } else {
        // glass balustrade
        ob(a, b, y - 0.02, y + 0.95, -0.24, -0.2, 'vidrio', 0x9fb0b6);
        ob(a, b, y + 0.95, y + 1.01, -0.26, -0.18, 'metal', 0xb8babb);
      }
    }
    // ground floor: tan cladding alternating with dark glazed openings
    const w = (b - a) / 2;
    ob(a, a + w, 0.2, 3.12, -1.4, -0.95, 'liso', TAN);
    ob(a + w * 0.5 - 0.02, a + w * 0.5 + 0.02, 0.25, 3.1, -1.0, -0.93, 'liso', 0x8f764f);
    vidriera(a + w + 0.1, b - 0.1, 0.24, 2.8, 2);
  }

  // ---------- recessed left front wing ----------
  for (let k = 0; k < 4; k++) {
    ventana('frente', 1.0, 3.0, fl[k] + 0.8, fl[k] + 2.3, 6.1, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  ventana('frente', 1.0, 3.0, 0.8, 2.6, 6.1, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- left side: mostly blank party wall ----------
  for (let k = 0; k < 4; k++) {
    caja(0.32, 0.4, fl[k] - 0.12, fl[k], 6.5, 28.9, 'liso', BLANCO);
    ventana('izq', 13, 14.4, fl[k] + 0.9, fl[k] + 2.2, 0.35, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2 });
    ventana('izq', 21, 22.4, fl[k] + 0.9, fl[k] + 2.2, 0.35, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2 });
  }

  // ---------- back ----------
  for (let k = 0; k < 4; k++) {
    rejilla(1, 19, fl[k] + 0.8, fl[k] + 2.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28.95, { vidrio: VID, marco: MARCO, nx: 3 });
    }, { margenX: 0.6, margenY: 0 });
  }
  ventana('fondo', 8.5, 10.5, 0.05, 2.5, 28.95, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- roof ----------
  caja(0.35, 0.55, H, 16, 6.1, 28.95, 'concreto', CREMA);
  caja(0.35, 3.9, H, 16, 6.1, 6.3, 'concreto', CREMA);
  caja(3.7, 3.9, H, 16, 0.65, 6.3, 'concreto', CREMA);
  caja(0.35, 19.4, H, 16, 28.7, 28.9, 'concreto', CREMA);
  // tan rooftop volumes seen above the black wall
  caja(4.3, 11.6, H, 17.1, 1.1, 7, 'concreto', TAN);
  caja(4.2, 11.6, 17.1, 17.22, 1.0, 7.1, 'liso', CREMA);
  caja(11.6, 14.7, H, 17.9, 1.1, 5.6, 'concreto', TAN);
  caja(11.5, 14.8, 17.9, 18.02, 1.0, 5.7, 'liso', CREMA);
  caja(12.6, 16.6, H, 17.6, 14, 18.6, 'concreto', TAN);
  caja(12.5, 16.7, 17.6, 17.72, 13.9, 18.7, 'liso', CREMA);
  ventana('izq', 15.2, 17.2, 15.9, 17.1, 12.6, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 6, 9.5, 15.8, 16.8, 7, { vidrio: VID, marco: MARCO, nx: 3 });
  // small equipment and antenna
  caja(12.1, 13.0, 18.0, 18.7, 2.2, 3.1, 'metal', 0x4a4b4e);
  caja(12.5, 12.57, 18.65, 19.4, 2.6, 2.67, 'metal', 0x55565a);
  caja(12.25, 12.82, 19.1, 19.15, 2.61, 2.66, 'metal', 0x55565a);
}
