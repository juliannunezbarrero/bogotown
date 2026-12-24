export const medidas = { ancho: 6.7, fondo: 21.0, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PINK = 0xcfaca6, PINKD = 0xb8958f, BEIGE = 0xcbba98, WHITE = 0xe6e8e8, GREY = 0x8d8c88;
  const L = 6.555, ux = 0.9306, uz = 0.3661;
  // Point on the oblique street facade: s along it, o outwards (towards the street)
  const F = (s, y, o) => [0.6 + ux * s + uz * o, y, uz * s - ux * o];
  const quad = (s0, s1, y0, y1, o, m, c) =>
    cuad(F(s0, y0, o), F(s0, y1, o), F(s1, y1, o), F(s1, y0, o), m, c);
  const obox = (s0, s1, y0, y1, o0, o1, m, c) => {
    quad(s0, s1, y0, y1, o1, m, c);
    quad(s0, s1, y0, y1, o0, m, c);
    cuad(F(s0, y0, o0), F(s0, y1, o0), F(s0, y1, o1), F(s0, y0, o1), m, c);
    cuad(F(s1, y0, o1), F(s1, y1, o1), F(s1, y1, o0), F(s1, y0, o0), m, c);
    cuad(F(s0, y1, o1), F(s0, y1, o0), F(s1, y1, o0), F(s1, y1, o1), m, c);
    cuad(F(s0, y0, o1), F(s1, y0, o1), F(s1, y0, o0), F(s0, y0, o0), m, c);
  };
  // Prism over [front-left, front-right, back-right, back-left]
  const prisma = (p, y0, y1, cols, mats, roof) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], mats[i], cols[i]);
    }
    for (const [y, c] of [[y1, roof], [y0, GREY]]) {
      cuad([p[0][0], y, p[0][1]], [p[3][0], y, p[3][1]], [p[2][0], y, p[2][1]], [p[1][0], y, p[1][1]], 'concreto', c);
    }
  };
  const vent = (s0, s1, y0, y1, o, glass, frame, nx, ny) => {
    const g = 0.06, d = o + 0.07;
    quad(s0, s1, y0, y1, o + 0.025, 'vidrio', glass);
    obox(s0, s1, y0, y0 + g, o, d, 'metal', frame);
    obox(s0, s1, y1 - g, y1, o, d, 'metal', frame);
    obox(s0, s0 + g, y0, y1, o, d, 'metal', frame);
    obox(s1 - g, s1, y0, y1, o, d, 'metal', frame);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      obox(s - 0.022, s + 0.022, y0, y1, o, o + 0.055, 'metal', frame);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      obox(s0, s1, y - 0.02, y + 0.02, o, o + 0.055, 'metal', frame);
    }
  };
  // Lettering, one small stepped panel per letter so it follows the oblique wall
  const letras = (txt, s0, s1, y0, y1, o, fondo, tinta) => {
    const w = (s1 - s0) / txt.length;
    for (let i = 0; i < txt.length; i++) {
      if (txt[i] === ' ') continue;
      const a = F(s0 + i * w, 0, o), b = F(s0 + (i + 1) * w, 0, o);
      aviso('frente', a[0], b[0], y0, y1, a[2] - 0.015, txt[i], { fondo, tinta });
    }
  };

  // ---------- Volumes ----------
  const mats = ['liso', 'liso', 'liso', 'liso'];
  // Ground floor, shopfront slightly recessed
  prisma([[0.605, 0.54], [6.695, 2.94], [6.695, 21], [0.005, 21]], 0, 3.0,
    [0xb9a19a, BEIGE, 0xb9ab92, 0xb9ab92], mats, GREY);
  // Second and third floors
  prisma([[0.6, 0], [6.7, 2.4], [6.7, 17], [0.12, 17]], 3.0, 8.3,
    [PINK, BEIGE, BEIGE, BEIGE], mats, 0x9a8f86);
  // Set-back top floor
  prisma([[0.566, 2.135], [6.69, 4.54], [6.69, 13], [0.235, 13]], 8.3, 10.8,
    [PINK, BEIGE, BEIGE, BEIGE], mats, GREY);
  // Roof edges of the top floor
  caja(6.52, 6.7, 10.8, 10.92, 4.56, 13, 'concreto', 0x77746e);
  caja(0.58, 6.7, 10.8, 10.92, 12.85, 13, 'concreto', 0x77746e);
  obox(0.78, 7.25, 10.78, 10.92, -2.15, -2.0, 'concreto', 0x77746e);

  // Piers beside the shopfront
  obox(0.2, 0.42, 0, 3.0, -0.5, 0, 'liso', PINK);
  obox(L - 0.28, L, 0, 3.0, -0.5, 0, 'liso', PINK);

  // ---------- Terrace parapet ----------
  obox(0.06, L, 8.3, 9.1, -0.15, 0, 'liso', PINK);
  caja(6.55, 6.7, 8.3, 9.25, 2.42, 4.56, 'liso', BEIGE);
  cuad([0.6, 8.3, 0.02], [0.6, 9.1, 0.02], [0.545, 9.1, 2.14], [0.545, 8.3, 2.14], 'liso', BEIGE);
  obox(0.08, L - 0.05, 9.22, 9.26, -0.1, -0.06, 'metal', 0xc9cbcb);
  for (let i = 0; i <= 6; i++) {
    const s = 0.1 + i * (L - 0.24) / 6;
    obox(s, s + 0.04, 9.08, 9.24, -0.1, -0.06, 'metal', 0xc9cbcb);
  }
  // Small lamp on the parapet
  obox(3.05, 3.17, 8.6, 8.82, 0, 0.14, 'metal', 0x2c2c2e);

  // Ledges
  obox(0, L - 0.08, 8.12, 8.24, 0, 0.18, 'concreto', 0x9c8a84);
  obox(0, L - 0.05, 5.58, 5.64, 0, 0.04, 'liso', PINKD);
  obox(0, L - 0.06, 3.0, 3.1, 0, 0.1, 'concreto', 0xa79993);

  // ---------- Third floor windows (white frames, light curtains) ----------
  vent(0.4, 1.95, 6.2, 7.85, 0, 0xaeb6bb, WHITE, 3, 1);
  vent(2.9, 6.05, 6.2, 7.95, 0, 0xa3adb4, WHITE, 4, 1);
  obox(2.9, 6.05, 6.58, 6.62, 0, 0.06, 'metal', WHITE);
  obox(0.4, 1.95, 6.56, 6.6, 0, 0.06, 'metal', WHITE);
  obox(0.35, 2.0, 6.12, 6.2, 0, 0.1, 'liso', PINKD);
  obox(2.85, 6.1, 6.12, 6.2, 0, 0.1, 'liso', PINKD);

  // ---------- Second floor shop windows ----------
  vent(0.35, 1.9, 3.6, 5.25, 0, 0x343a40, 0x6b5650, 2, 1);
  vent(2.7, 6.0, 3.6, 5.3, 0, 0x343a40, 0x6b5650, 3, 1);
  quad(0.42, 1.83, 4.87, 5.18, 0.075, 'liso', 0x1b1a1c);
  letras('ELITE', 0.6, 1.65, 4.89, 5.16, 0.08, 0x1b1a1c, 0xe0b63a);
  quad(2.77, 5.93, 4.87, 5.23, 0.075, 'liso', 0x1b1a1c);
  letras('FASHION ELITE', 2.85, 5.85, 4.89, 5.21, 0.08, 0x1b1a1c, 0xe3c56a);
  // Garments on display
  quad(4.05, 4.4, 3.72, 4.75, 0.04, 'liso', 0xa23a3f);
  quad(4.95, 5.25, 3.75, 4.7, 0.04, 'liso', 0x4f7f86);
  quad(0.75, 1.05, 3.8, 4.7, 0.04, 'liso', 0x9a7a3a);

  // ---------- Top floor openings ----------
  vent(4.3, 6.9, 9.15, 10.3, -2, 0x59636a, 0x7a5a4c, 4, 1);
  vent(2.0, 2.85, 8.35, 10.25, -2, 0x4c4a48, 0x8a5a3c, 1, 2);

  // ---------- Terrace awning: light sheet on a white frame ----------
  cuad(F(0.0, 10.3, 0.25), F(0.8, 10.78, -2.05), F(6.95, 10.78, -2.05), F(6.3, 10.3, 0.25), 'liso', 0xd3d6cf);
  for (let i = 0; i <= 10; i++) {
    const a = 0.02 + i * 0.626, b = 0.82 + i * 0.611;
    cuad(F(a, 10.18, 0.25), F(a, 10.29, 0.25), F(b, 10.77, -2.02), F(b, 10.66, -2.02), 'metal', WHITE);
  }
  obox(0, 6.3, 10.2, 10.28, 0.19, 0.25, 'metal', WHITE);
  obox(0.4, 6.55, 10.38, 10.46, -0.95, -0.89, 'metal', WHITE);
  obox(0.12, 0.18, 9.05, 10.24, -0.11, -0.05, 'metal', WHITE);
  obox(6.2, 6.26, 9.05, 10.24, -0.11, -0.05, 'metal', WHITE);

  // ---------- Ground floor shopfront ----------
  vent(0.5, 1.95, 0.1, 2.5, -0.5, 0x3b4248, WHITE, 2, 1);
  vent(2.05, 3.3, 0.05, 2.5, -0.5, 0x2f363c, WHITE, 2, 1);
  vent(3.45, 6.15, 0.3, 2.5, -0.5, 0x46525c, WHITE, 3, 2);
  // Merchandise seen in the doorway
  const merc = [0x2f6fae, 0xd9b23a, 0xc9d3d8, 0x3d8f9c];
  for (let i = 0; i < 4; i++) {
    obox(2.15 + i * 0.27, 2.38 + i * 0.27, 0, 0.75 + (i % 2) * 0.35, -0.46, -0.22, 'liso', merc[i]);
  }
  // Banner sign
  obox(0.05, 3.35, 2.5, 3.2, 0, 0.12, 'liso', 0xdfe5ea);
  quad(0.08, 1.25, 2.53, 3.17, 0.13, 'liso', 0x28477c);
  quad(0.2, 1.1, 2.86, 3.05, 0.14, 'liso', 0xe8dfb8);
  quad(1.25, 3.32, 2.53, 2.67, 0.13, 'liso', 0x3c79b4);
  quad(1.5, 2.6, 2.86, 3.02, 0.13, 'liso', 0x2f5f9e);
  quad(2.85, 3.2, 2.76, 3.08, 0.13, 'liso', 0x24406e);
  // Second panel over the gate
  obox(3.35, 6.2, 2.75, 3.12, 0, 0.1, 'liso', 0xc4cbcd);

  // White grille gates: left one flush with the facade
  const reja = (s0, s1, y1, o, n) => {
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.035) * i / n;
      obox(s, s + 0.035, 0, y1, o - 0.035, o, 'metal', WHITE);
    }
    for (const y of [0.08, 0.95, 1.65, y1 - 0.07]) {
      obox(s0, s1, y, y + 0.07, o - 0.045, o + 0.01, 'metal', WHITE);
    }
  };
  reja(0.45, 1.95, 2.5, 0.03, 9);
  // Projecting enclosure on the right
  const OG = 0.75;
  reja(3.4, 6.2, 2.6, OG, 16);
  quad(3.42, 6.18, 0.12, 0.6, OG - 0.02, 'metal', 0xd6d9da);
  obox(4.75, 4.83, 0, 2.6, OG - 0.06, OG + 0.02, 'metal', WHITE);
  for (const s of [3.4, 6.17]) {
    for (let k = 0; k < 6; k++) {
      const o = k * 0.14;
      obox(s, s + 0.03, 0, 2.62, o, o + 0.03, 'metal', WHITE);
    }
    for (const y of [0.08, 0.95, 1.65, 2.53]) {
      obox(s, s + 0.03, y, y + 0.07, 0, OG, 'metal', WHITE);
    }
  }
  // Sloped canopy over the enclosure
  cuad(F(3.35, 2.6, 0.82), F(3.35, 2.9, 0), F(6.2, 2.9, 0), F(6.2, 2.6, 0.82), 'metal', 0xbfc6c8);
  obox(3.35, 6.2, 2.54, 2.62, 0.74, 0.82, 'metal', WHITE);

  // ---------- Back ----------
  for (const y of [3.9, 6.5]) {
    ventana('fondo', 0.9, 2.7, y, y + 1.3, 17, { vidrio: 0x5d6a72, marco: WHITE, nx: 3, ny: 1 });
    ventana('fondo', 4.0, 5.8, y, y + 1.3, 17, { vidrio: 0x5d6a72, marco: WHITE, nx: 3, ny: 1 });
  }
  ventana('fondo', 1.2, 2.8, 9.2, 10.3, 13, { vidrio: 0x5d6a72, marco: WHITE, nx: 2, ny: 1 });
  ventana('fondo', 4.2, 5.1, 8.35, 10.4, 13, { vidrio: 0x4c4a48, marco: WHITE, nx: 1, ny: 2 });
  ventana('fondo', 2.2, 4.4, 1.0, 2.3, 21, { vidrio: 0x5d6a72, marco: WHITE, nx: 3, ny: 1, saliente: 0 });
  // Rear terrace parapets
  caja(0.13, 6.7, 8.3, 9.0, 16.85, 17, 'liso', BEIGE);
  caja(6.55, 6.7, 8.3, 9.0, 13, 16.85, 'liso', BEIGE);
  caja(0.24, 0.39, 8.3, 9.0, 13, 16.85, 'liso', BEIGE);

  // ---------- Satellite dish on the right edge of the roof ----------
  caja(6.4, 6.45, 10.8, 11.2, 6.0, 6.05, 'metal', 0x55585a);
  cuad([6.12, 11.0, 5.95], [6.2, 11.38, 6.1], [6.62, 11.38, 6.1], [6.66, 11.0, 5.95], 'metal', 0x6d7174);
}
