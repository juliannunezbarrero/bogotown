export const medidas = { ancho: 13.5, fondo: 21.1, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xcfc3a8, BE2 = 0xc2b598, GR = 0x5b606b, GR2 = 0x4c515b, MA = 0x5f4c53;
  const OSC = 0x2b2124, LAMA = 0x55434a, BLANCO = 0xd9d8d2, VID = 0x8fa3ad, CLARO = 0xc9d0d2, ALU = 0xc8cacb;
  const W = 13.5, F = -0.35, R = 1.3;
  const N = [3.6, 6.6, 9.5, 12.4, 15.3], TOP = 18.2;

  // ---------- main volumes ----------
  caja(0, 10.9, 0, 2.85, 0.5, 2.2, 'liso', OSC);
  caja(0.03, 10.9, 0, 2.85, 2.2, 2.8, 'liso', GR);
  caja(0, 11.4, 2.85, 6.2, R, 2.2, 'liso', BE);
  caja(0.03, 11.4, 2.85, 6.2, 2.2, 2.8, 'liso', GR);
  caja(0, W, 6.2, TOP, R, 2.2, 'liso', BE);
  caja(0.03, 13.47, 6.2, TOP, 2.2, 2.8, 'liso', GR);
  caja(0.03, 13.47, 0, TOP, 2.8, 9.7, 'liso', GR);
  caja(3, 13.47, 0, TOP, 9.7, 10.6, 'liso', GR);
  caja(3, 11.3, 0, TOP, 10.6, 11.6, 'liso', BLANCO);
  caja(0.03, 13.47, 0, TOP, 11.6, 20.65, 'liso', GR);

  // side frames, with the lower right column set back
  caja(0, 0.35, 0, 18.4, 0, R, 'liso', BE);
  caja(13.15, W, 6.2, 18.4, 0, R, 'liso', BE);
  caja(12.95, W, 0, 6.2, 0.9, 2.2, 'liso', BE);
  caja(12.95, 13.47, 0, 6.2, 2.2, 2.8, 'liso', GR);
  // top beam and roof slab over the balconies
  caja(0.35, 13.15, 17.9, 18.4, 0, R, 'liso', BE);

  // balcony slabs
  caja(0.05, 11.4, 2.85, N[0], F, R, 'liso', BE);
  caja(0.05, 13.3, 6.2, N[1], F, R, 'liso', BE);
  caja(0.05, 13.3, 9.05, N[2], F, R, 'liso', BE);
  caja(0.05, 13.3, 11.98, N[3], F, R, 'liso', BE);
  caja(0.05, 13.3, 14.88, N[4], F, R, 'liso', BE);

  // solid staggered panels between balconies
  caja(6.5, 8.2, N[0], 6.2, F, R, 'liso', BE);
  caja(11.0, 11.4, N[0], 6.2, F, R, 'liso', BE);
  caja(11.65, 13.3, N[1], 9.05, F, R, 'liso', BE);
  caja(0.05, 1.8, N[2], 11.98, F, R, 'liso', BE);
  caja(5.2, 6.65, N[2], 11.98, F, R, 'liso', BE);
  caja(2.7, 4.1, N[3], 14.88, F, R, 'liso', BE);
  caja(6.45, 7.8, N[4], 17.9, 0, R, 'liso', BE);

  // ---------- helpers ----------
  const persiana = (a, b, y0, y1) => {
    caja(a, b, y0, y1, R - 0.09, R, 'liso', 0x1f1a1c);
    const n = 15, h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a + 0.04, b - 0.04, y0 + i * h + 0.03, y0 + i * h + h * 0.68, R - 0.14, R - 0.09, 'liso', 0x40353a);
  };
  const vent = (a, b, k, nx, vidrio) =>
    ventana('frente', a, b, N[k] + 0.08, N[k] + 2.25, R, { vidrio: vidrio || VID, marco: ALU, nx: nx || 1, ny: 1 });
  const reja = (a, b, k) => baranda('frente', a, b, N[k], -0.27, { alto: 0.95, color: 0x46363b, cada: 0.13 });
  const lleno = (a, b, k) => caja(a, b, N[k], N[k] + 0.95, -0.33, -0.25, 'liso', MA);

  // ---------- floor 2 ----------
  vent(1.1, 2.5, 0, 1, CLARO);
  vent(3.1, 5.9, 0, 1, CLARO);
  vent(8.35, 9.5, 0, 1, CLARO);
  persiana(9.5, 10.6, N[0] + 0.08, N[0] + 2.25);
  vent(10.6, 10.95, 0, 1, CLARO);
  lleno(0.1, 2.6, 0);
  reja(2.6, 6.5, 0);
  reja(8.2, 11.0, 0);

  // ---------- floor 3 (planted balcony) ----------
  vent(0.95, 1.8, 1);
  persiana(1.8, 2.5, N[1] + 0.08, N[1] + 2.25);
  vent(4.0, 6.25, 1);
  vent(6.45, 9.75, 1, 2);
  vent(9.95, 10.6, 1);
  persiana(10.6, 11.55, N[1] + 0.08, N[1] + 2.25);
  reja(0.1, 1.4, 1);
  lleno(1.4, 5.75, 1);
  reja(5.75, 11.65, 1);

  // ---------- floor 4 ----------
  persiana(1.9, 2.5, N[2] + 0.08, N[2] + 2.25);
  vent(2.5, 5.0, 2, 2, CLARO);
  vent(6.8, 9.6, 2, 2, CLARO);
  persiana(9.7, 11.0, N[2] + 0.08, N[2] + 2.25);
  vent(11.0, 12.6, 2, 1, CLARO);
  reja(1.8, 5.2, 2);
  reja(6.65, 13.25, 2);

  // ---------- floor 5 ----------
  vent(0.6, 2.55, 3, 2);
  vent(4.2, 6.3, 3, 2);
  vent(6.5, 7.7, 3);
  persiana(7.7, 8.8, N[3] + 0.08, N[3] + 2.25);
  vent(8.8, 9.9, 3);
  vent(10.1, 11.1, 3);
  persiana(11.1, 12.3, N[3] + 0.08, N[3] + 2.25);
  vent(12.3, 12.9, 3);
  reja(0.1, 2.7, 3);
  reja(4.1, 7.4, 3);
  lleno(7.4, 12.0, 3);
  reja(12.0, 13.25, 3);

  // ---------- floor 6 ----------
  vent(0.9, 3.4, 4, 2);
  vent(3.9, 6.3, 4, 2, CLARO);
  vent(7.95, 9.5, 4, 2, CLARO);
  persiana(9.5, 10.7, N[4] + 0.08, N[4] + 2.25);
  vent(10.7, 12.4, 4, 1, CLARO);
  lleno(0.1, 2.5, 4);
  reja(2.5, 6.45, 4);
  reja(6.45, 7.8, 4);
  reja(7.8, 13.25, 4);

  // ---------- balcony planters ----------
  const VE = [0x3f5533, 0x4d6539, 0x35482d];
  const maceta = (x, y, z, h) => caja(x - 0.2, x + 0.2, y, y + h, z - 0.2, z + 0.2, 'concreto', 0x77736f);
  const cipres = (x, y) => {
    const z = 0.3, b = y + 0.55, t = y + 2.35;
    maceta(x, y, z, 0.6);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), r = 0.21, q = 0.07;
      cuad([x - c * r, b, z - s * r], [x + c * r, b, z + s * r],
           [x + c * q, t, z + s * q], [x - c * q, t, z - s * q], 'liso', VE[i % 3]);
    }
  };
  cipres(0.75, N[0]);
  cipres(2.75, N[0]);
  cipres(6.05, N[0]);
  cipres(8.75, N[0]);
  cipres(10.1, N[0]);
  const mata = (x, k) => {
    const y = N[1], z = 0.2;
    maceta(x, y, z, 0.65);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4 + k, r = 0.34 + 0.05 * (i % 3), h = 1.0 + 0.13 * ((i + k) % 4);
      const c = Math.cos(a), s = Math.sin(a), w = 0.1;
      cuad([x - s * 0.03, y + 0.62, z + c * 0.03], [x + s * 0.03, y + 0.62, z - c * 0.03],
           [x + c * r + s * w, y + h, z + s * r - c * w], [x + c * r - s * w, y + h, z + s * r + c * w],
           'liso', VE[(i + k) % 3]);
    }
  };
  [0.75, 4.6, 5.4, 6.2, 6.9, 7.6, 8.3, 9.0, 9.7, 10.4, 11.1].forEach((x, k) => mata(x, k));

  // ---------- ground floor: slatted garage front ----------
  const ns = 26, ps = 2.83 / ns;
  for (let i = 0; i < ns; i++)
    caja(0.35, 10.9, i * ps + 0.02, i * ps + 0.085, 0.45, 0.5, 'liso', LAMA);
  caja(5.55, 5.63, 0, 2.85, 0.43, 0.5, 'metal', 0x1c181a);
  aviso('frente', 8.95, 10.5, 1.95, 2.45, 0.44, 'Athikia', { fondo: 0x3f3135, tinta: 0xd8d8d6 });
  aviso('frente', 9.25, 10.4, 1.74, 1.92, 0.44, 'CRA 9 97-34', { fondo: 0x3f3135, tinta: 0xb8b6b4 });
  // small spotlights under and on the beam
  [6.9, 11.15].forEach(x => {
    caja(x - 0.04, x + 0.04, 3.1, 3.32, F - 0.12, F, 'metal', 0x252525);
  });
  [4.6, 9.0].forEach(x => {
    caja(x - 0.07, x + 0.07, 2.7, 2.85, 0.1, 0.28, 'metal', 0xd0d0d0);
  });

  // ---------- recessed double-height entrance ----------
  caja(10.9, 11.1, 0, 1.0, 0.5, 2.8, 'concreto', 0x6d706c);
  caja(11.1, 12.95, 0, 0.9, 0.9, 2.8, 'concreto', 0xa5a39c);
  for (let k = 0; k < 5; k++)
    caja(11.1, 13.4, k * 0.18, (k + 1) * 0.18, -0.8 + 0.34 * k, 0.9, 'concreto', k % 2 ? 0xaeaca5 : 0x9c9a93);
  ventana('frente', 11.12, 12.93, 0.92, 2.83, 2.8, { vidrio: 0x5f7470, marco: 0x8b9492, nx: 2, ny: 1 });
  ventana('frente', 11.42, 12.93, 2.87, 6.15, 2.8, { vidrio: 0x71847f, marco: 0x8b9492, nx: 1, ny: 2 });
  aviso('frente', 12.35, 12.65, 1.9, 2.5, 2.72, 'AVISO', { fondo: 0xdfe8e6, tinta: 0x3a7f96 });
  // steel railings
  baranda('izq', 0.9, 2.7, 0.9, 11.15, { alto: 0.9, color: 0xb4b8ba, cada: 0.6 });
  [11.15, 13.3].forEach(x => {
    for (let k = 0; k < 5; k += 2) {
      const z = -0.65 + 0.34 * k, y = (k + 1) * 0.18;
      caja(x - 0.02, x + 0.02, y, y + 0.9, z - 0.02, z + 0.02, 'metal', 0xb4b8ba);
    }
    [0.45, 0.88].forEach(h => {
      cuad([x, 0.18 + h, -0.65], [x, 0.9 + h, 0.71], [x, 0.94 + h, 0.71], [x, 0.22 + h, -0.65], 'metal', 0xb4b8ba);
      cuad([x - 0.025, 0.22 + h, -0.65], [x + 0.025, 0.22 + h, -0.65],
           [x + 0.025, 0.94 + h, 0.71], [x - 0.025, 0.94 + h, 0.71], 'metal', 0xb4b8ba);
    });
  });

  // ---------- blank side walls: construction joints ----------
  N.forEach(y => {
    pano('der', 2.2, 10.6, y - 0.05, y, 13.49, 'liso', GR2);
    pano('der', 11.6, 20.65, y - 0.05, y, 13.49, 'liso', GR2);
    pano('izq', 2.2, 9.7, y - 0.05, y, 0.01, 'liso', GR2);
    pano('izq', 11.6, 20.65, y - 0.05, y, 0.01, 'liso', GR2);
    // light wells
    caja(11.3, 13.2, y - 0.15, y, 10.6, 11.6, 'liso', BLANCO);
    ventana('izq', 10.0, 11.3, y + 0.9, y + 2.1, 3, { vidrio: VID, marco: ALU, nx: 2, ny: 1 });
  });
  // floodlight on the right-hand corner
  caja(13.2, 13.42, 6.35, 6.5, F - 0.12, 0, 'metal', 0x4a4a4a);

  // ---------- back facade ----------
  pano('fondo', 0.03, 13.47, 0, TOP, 20.66, 'liso', BE2);
  N.forEach(y => {
    caja(0.03, 13.47, y - 0.25, y, 20.65, 20.74, 'liso', BE);
    rejilla(0.6, 12.9, y + 0.5, y + 2.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.67, { vidrio: VID, marco: ALU, nx: 2, ny: 1 });
    }, { margenX: 0.35, margenY: 0 });
  });
  ventana('fondo', 1.0, 5.5, 0.1, 2.4, 20.67, { vidrio: VID, marco: ALU, nx: 4, ny: 1 });
  ventana('fondo', 7.5, 12.5, 0.1, 2.4, 20.67, { vidrio: VID, marco: ALU, nx: 4, ny: 1 });

  // ---------- roof ----------
  const RO = 0x8a8781;
  techo(0.2, 13.3, 1.3, 9.6, TOP + 0.02, 'concreto', RO);
  techo(3.1, 11.2, 9.6, 11.7, TOP + 0.02, 'concreto', RO);
  techo(0.2, 13.3, 11.7, 20.5, TOP + 0.02, 'concreto', RO);
  // parapets
  caja(0, 0.2, TOP, 18.4, R, 2.2, 'liso', BE);
  caja(13.3, W, TOP, 18.4, R, 2.2, 'liso', BE);
  caja(0.03, 0.2, TOP, 18.4, 2.2, 9.7, 'liso', GR);
  caja(13.3, 13.47, TOP, 18.4, 2.2, 10.6, 'liso', GR);
  caja(0.03, 0.2, TOP, 18.4, 11.6, 20.65, 'liso', GR);
  caja(13.3, 13.47, TOP, 18.4, 11.6, 20.65, 'liso', GR);
  caja(0.2, 13.3, TOP, 18.4, 20.48, 20.65, 'liso', BE2);
  caja(0.2, 3, TOP, 18.4, 9.53, 9.7, 'liso', GR);
  caja(0.2, 3, TOP, 18.4, 11.6, 11.77, 'liso', GR);
  caja(11.3, 13.3, TOP, 18.4, 10.43, 10.6, 'liso', GR);
  caja(11.3, 13.3, TOP, 18.4, 11.6, 11.77, 'liso', GR);
  // stair and lift housing flush with the right side
  caja(9.6, 13.47, TOP, 20.1, 7.6, 10.6, 'liso', GR);
  caja(9.55, 13.48, 20.1, 20.2, 7.55, 10.6, 'liso', GR2);
  ventana('izq', 8.4, 9.3, 18.25, 20.0, 9.6, { vidrio: 0x55606a, marco: 0x7d8082 });
  // white chimney
  caja(11.6, 12.5, TOP, 19.55, 4.6, 5.5, 'liso', 0xe2e1dc);
  caja(11.5, 12.6, 19.55, 19.68, 4.5, 5.6, 'liso', 0xcfcec9);
  // skylight and rear plant room
  caja(5.2, 7.6, TOP, 18.6, 5.2, 7.0, 'metal', 0x9a9d9e);
  techo(5.3, 7.5, 5.3, 6.9, 18.62, 'vidrio', VID);
  caja(5.0, 8.4, TOP, 19.5, 14.0, 17.0, 'liso', BLANCO);
  // small antenna rack near the front left corner
  [0.6, 1.5, 2.4].forEach(x => caja(x - 0.03, x + 0.03, TOP, 19.2, 1.9, 1.96, 'metal', 0x9fa3a5));
  caja(0.57, 2.43, 18.75, 18.8, 1.9, 1.96, 'metal', 0x9fa3a5);
  caja(0.57, 2.43, 19.15, 19.2, 1.9, 1.96, 'metal', 0x9fa3a5);
  caja(0.57, 0.63, 19.2, 20.3, 1.9, 1.96, 'metal', 0x9fa3a5);
  caja(0.5, 0.7, 19.5, 20.2, 1.84, 1.9, 'liso', 0xd5d7d8);
}
