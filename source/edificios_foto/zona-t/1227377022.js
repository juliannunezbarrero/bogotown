export const medidas = { ancho: 10, fondo: 14, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8d4c8, CREMA2 = 0xc9c5b9, NEGRO = 0x1b1d21, MARCO = 0x2b2d31;
  const VID = [0x20262d, 0x262c34, 0x1b2027];
  const X0 = 0.1, X1 = 10, ZC = 0.9, ZB = 7.8, ZT = 13.8, YR = 12.2, YT = 12.6;

  // Slightly oblique facade line
  const zf = x => 0.6 - 0.6 * (x - 0.1) / 9.9;
  const plano = (a, b, y0, y1, d, mat, col) =>
    cuad([a, y0, zf(a) + d], [b, y0, zf(b) + d], [b, y1, zf(b) + d], [a, y1, zf(a) + d], mat, col);
  // Prism following the facade, from offset d back to depth zb (or to offset e)
  const prisma = (a, b, y0, y1, d, e, mat, col) => {
    const fa = zf(a) + d, fb = zf(b) + d;
    const ba = e === null ? ZC : zf(a) + e, bb = e === null ? ZC : zf(b) + e;
    cuad([a, y0, fa], [b, y0, fb], [b, y1, fb], [a, y1, fa], mat, col);
    cuad([a, y0, ba], [a, y0, fa], [a, y1, fa], [a, y1, ba], mat, col);
    cuad([b, y0, fb], [b, y0, bb], [b, y1, bb], [b, y1, fb], mat, col);
    cuad([a, y1, fa], [b, y1, fb], [b, y1, bb], [a, y1, ba], mat, col);
    cuad([a, y0, fa], [b, y0, fb], [b, y0, bb], [a, y0, ba], mat, col);
  };

  // Main volumes
  caja(X0, X1, 0, YR, ZC, ZB, 'liso', CREMA);
  caja(2.5, 7.5, 0, YR, ZB, ZT, 'liso', CREMA2);

  // Cream facade frame: edges, broad central band, crown
  const bays = [[0.5, 4.1], [6.2, 9.65]];
  prisma(X0, 0.5, 0, YR, 0, null, 'liso', CREMA);
  prisma(4.1, 6.2, 3.3, YR, 0, null, 'liso', CREMA);
  prisma(9.65, X1, 0, YR, 0, null, 'liso', CREMA);
  prisma(X0, X1, YR, YT, 0, null, 'liso', CREMA);
  // Fine panel joints in the central band
  for (const y of [6.27, 9.23]) plano(4.1, 6.2, y - 0.015, y + 0.015, -0.006, 'liso', 0xaaa69b);

  // Dark curtain-wall bays, three upper storeys
  const Y0 = 3.3, H = (YR - Y0) / 3;
  bays.forEach(([a, b], k) => {
    const n = 3, w = (b - a) / n;
    for (let f = 0; f < 3; f++) {
      const y = Y0 + f * H;
      for (let i = 0; i < n; i++) {
        const xa = a + i * w;
        plano(xa, xa + w, y, y + 0.75, 0.13, 'vidrio', 0x171b20);
        plano(xa, xa + w, y + 0.75, y + H, 0.13, 'vidrio', VID[(i + f * 2 + k) % 3]);
      }
      prisma(a, b, y, y + 0.1, 0.06, 0.13, 'metal', MARCO);
      prisma(a, b, y + 0.73, y + 0.79, 0.07, 0.13, 'metal', MARCO);
    }
    prisma(a, b, YR - 0.08, YR, 0.06, 0.13, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(b - 0.03, Math.max(a + 0.03, a + i * w));
      prisma(c - 0.03, c + 0.03, Y0, YR, 0.05, 0.13, 'metal', MARCO);
    }
  });

  // Ground floor: dark fascia, recessed shopfronts and entrance
  prisma(0.5, 9.65, 2.65, 3.3, -0.05, null, 'liso', NEGRO);
  prisma(4.1, 4.5, 0, 2.65, 0.02, null, 'liso', NEGRO);
  prisma(5.8, 6.2, 0, 2.65, 0.02, null, 'liso', NEGRO);
  for (const [a, b] of bays) {
    plano(a, b, 0, 2.65, 0.24, 'vidrio', 0x2a2b2c);
    prisma(a, b, 0, 0.3, 0.14, 0.24, 'liso', NEGRO);
    prisma(a, b, 2.05, 2.12, 0.15, 0.24, 'metal', MARCO);
    for (let i = 0; i <= 4; i++) {
      const c = Math.min(b - 0.035, Math.max(a + 0.035, a + i * (b - a) / 4));
      prisma(c - 0.035, c + 0.035, 0, 2.65, 0.14, 0.24, 'metal', MARCO);
    }
  }
  // Central entrance door
  plano(4.5, 5.8, 0, 2.65, 0.26, 'vidrio', 0x25282b);
  prisma(4.5, 5.8, 2.12, 2.2, 0.16, 0.26, 'metal', 0x55575a);
  prisma(5.12, 5.18, 0, 2.12, 0.16, 0.26, 'metal', 0x55575a);
  prisma(5.24, 5.28, 0.8, 1.5, 0.1, 0.26, 'metal', 0xb0b0b0);

  // Signs on small boxes attached to the fascia
  const letrero = (a, b, t) => {
    const p = zf(b) - 0.1;
    caja(a, b, 2.76, 3.2, p, zf(a) + 0.02, 'liso', NEGRO);
    aviso('frente', a + 0.03, b - 0.03, 2.78, 3.18, p - 0.01, t, {fondo: 0x17181b, tinta: 0xe9e4d8});
  };
  letrero(6.7, 9.2, 'CAFETERIA');

  // Roof surfaces and parapets
  techo(X0 + 0.15, X1 - 0.15, ZC, ZB - 0.15, YR + 0.02, 'concreto', 0x85847f);
  techo(2.65, 7.35, ZB - 0.15, ZT - 0.15, YR + 0.02, 'concreto', 0x85847f);
  caja(X0, X0 + 0.15, YR, YT, ZC, ZB, 'liso', CREMA);
  caja(X1 - 0.15, X1, YR, YT, ZC, ZB, 'liso', CREMA);
  caja(X0, 2.65, YR, YT, ZB - 0.15, ZB, 'liso', CREMA);
  caja(7.35, X1, YR, YT, ZB - 0.15, ZB, 'liso', CREMA);
  caja(2.5, 2.65, YR, YT, ZB, ZT, 'liso', CREMA2);
  caja(7.35, 7.5, YR, YT, ZB, ZT, 'liso', CREMA2);
  caja(2.5, 7.5, YR, YT, ZT - 0.15, ZT, 'liso', CREMA2);
  // Inner face of the front parapet
  pano('fondo', X0, X1, YR, YT, ZC, 'liso', CREMA2);

  // Low stair head, set back from the street
  caja(3.6, 6.2, YR, 13.4, 7, 10, 'liso', CREMA2);
  caja(3.5, 6.3, 13.4, 13.5, 6.9, 10.1, 'concreto', 0x8b8983);
  pano('der', 7.6, 8.5, YR + 0.02, 13.2, 6.21, 'metal', 0x5b5e61);

  // Rooftop antenna
  caja(1.5, 1.55, YR, 14, 2.5, 2.55, 'metal', 0x777777);
  caja(1.1, 1.95, 13.7, 13.74, 2.5, 2.55, 'metal', 0x777777);
  caja(1.25, 1.8, 13.4, 13.44, 2.5, 2.55, 'metal', 0x777777);

  // Rear and light-well windows; street-side party walls stay blank
  const op = {vidrio: 0x36424b, marco: 0x55585b, nx: 2, ny: 1};
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.1 : Y0 + (f - 1) * H + 0.95;
    const t = y + 1.45;
    if (f > 0) ventana('fondo', 2.95, 4.75, y, t, ZT, op);
    ventana('fondo', 5.25, 7.05, y, t, ZT, op);
    ventana('fondo', 0.6, 2.0, y, t, ZB, op);
    ventana('fondo', 8.0, 9.4, y, t, ZB, op);
    ventana('izq', 9.6, 11.2, y, t, 2.5, op);
    ventana('der', 9.6, 11.2, y, t, 7.5, op);
  }
  pano('fondo', 3.3, 4.3, 0, 2.2, ZT + 0.02, 'metal', 0x4c4f52);
}
