export const medidas = { ancho: 62.9, fondo: 59.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9da1, JUNTA = 0x5f6266, BLANCO = 0xe4e5e6, AZUL = 0x1450c4, AZUL2 = 0x0d3fa6;
  const ROJO = 0xc9303a, OSC = 0x262d31, MARCO = 0xb9bdc0, PANEL = 0xd6d8da, CROMO = 0x6d7175;
  const LADR = 0x8a4f3c, NAVE = 0xb4b6b5, CUB = 0x8d9194;
  const ALT = 7.0, FB = 4.4, G = 0.34;

  // ---------- main showroom volume ----------
  caja(0.15, 42.1, 0, 6.4, 0.35, 15, 'liso', BLANCO);
  techo(0.4, 41.9, 0.4, 14.8, 6.43, 'concreto', 0x85888a);
  // cladding fascia / parapet on all four sides
  caja(0.1, 42.2, FB, ALT, 0, 0.35, 'liso', GRIS);
  caja(0.1, 0.35, FB, ALT, 0.35, 15, 'liso', GRIS);
  caja(41.95, 42.2, FB, ALT, 0.35, 15, 'liso', GRIS);
  caja(0.1, 42.2, 5.2, ALT, 14.8, 15.05, 'liso', GRIS);
  cuad([0.1, FB, 0], [42.2, FB, 0], [42.2, FB, 0.35], [0.1, FB, 0.35], 'liso', 0x77797c);
  // panel joints
  pano('frente', 0.1, 42.2, 5.74, 5.77, -0.012, 'liso', JUNTA);
  for (let x = 2.4; x < 20.3; x += 2.6) pano('frente', x, x + 0.03, FB, ALT, -0.012, 'liso', JUNTA);
  for (let x = 23.2; x < 42; x += 2.32) pano('frente', x, x + 0.03, FB, ALT, -0.012, 'liso', JUNTA);
  pano('der', 0, 15, 5.74, 5.77, 42.212, 'liso', JUNTA);
  pano('izq', 0, 15, 5.74, 5.77, 0.088, 'liso', JUNTA);
  for (let z = 2.4; z < 14.8; z += 2.4) {
    pano('der', z, z + 0.03, FB, ALT, 42.212, 'liso', JUNTA);
    pano('izq', z, z + 0.03, FB, ALT, 0.088, 'liso', JUNTA);
  }
  // metal coping
  caja(0.08, 42.22, ALT, ALT + 0.04, -0.03, 0.37, 'metal', 0xb0b3b6);
  caja(41.93, 42.22, ALT, ALT + 0.04, 0.37, 15.05, 'metal', 0xb0b3b6);
  caja(0.08, 0.37, ALT, ALT + 0.04, 0.37, 15.05, 'metal', 0xb0b3b6);

  // ---------- helpers ----------
  const punto = (cara, u, v, p) => cara === 'der' ? [p, v, u] : [u, v, p];
  function anillo(cara, cu, cv, ru, rv, g, p, n, color) {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad(
        punto(cara, cu + Math.cos(a) * ru, cv + Math.sin(a) * rv, p),
        punto(cara, cu + Math.cos(b) * ru, cv + Math.sin(b) * rv, p),
        punto(cara, cu + Math.cos(b) * (ru - g), cv + Math.sin(b) * (rv - g), p),
        punto(cara, cu + Math.cos(a) * (ru - g), cv + Math.sin(a) * (rv - g), p),
        'metal', color);
    }
  }
  function emblema(cara, cu, cv, r, p) {
    const s = cara === 'der' ? 1 : -1, g = r * 0.15;
    anillo(cara, cu, cv, r, r * 0.66, g, p, 24, CROMO);
    anillo(cara, cu, cv + r * 0.29, r * 0.66, r * 0.28, g * 0.8, p + s * 0.004, 18, CROMO);
    anillo(cara, cu, cv - r * 0.02, r * 0.28, r * 0.6, g * 0.8, p + s * 0.008, 18, CROMO);
  }
  // shopfront bay: tall lower pane + transom light
  function vitrina(xs, claros) {
    for (let i = 0; i < xs.length - 1; i++) {
      const c = claros.indexOf(i) >= 0 ? 0x9aa8a4 : OSC;
      ventana('frente', xs[i], xs[i + 1], 0.12, 3.5, G, { vidrio: c, marco: MARCO, grosor: 0.05 });
      ventana('frente', xs[i], xs[i + 1], 3.5, FB, G, { vidrio: OSC, marco: MARCO, grosor: 0.05 });
    }
    caja(xs[0], xs[xs.length - 1], 0, 0.12, 0.22, 0.35, 'concreto', 0x9b9b97);
  }

  // ---------- CHEVROLET half ----------
  // blue line under the fascia
  caja(0.1, 20.5, FB, FB + 0.2, -0.05, 0, 'liso', AZUL);
  pano('izq', 0, 15, FB, FB + 0.2, 0.085, 'liso', AZUL);
  // white blind wall on the left
  caja(0.15, 3.1, 0, FB, 0.05, 0.35, 'liso', BLANCO);
  caja(0.4, 2.0, 1.15, 2.3, 0.01, 0.05, 'liso', 0x1d1d1f);
  pano('frente', 0.65, 1.75, 1.45, 1.65, 0, 'liso', 0xe8e8e8);
  cuad([0.85, 1.65, 0], [1.55, 1.65, 0], [1.35, 1.88, 0], [1.02, 1.88, 0], 'liso', 0xe8e8e8);
  caja(2.35, 2.65, 0.9, 1.6, -0.07, 0.05, 'metal', 0x44484c);
  caja(2.48, 2.52, 1.6, 2.8, 0.01, 0.05, 'metal', 0x55585c);
  vitrina([3.1, 4.5, 5.9, 7.2], []);
  vitrina([14.8, 16.7, 18.6, 20.5], [0]);
  aviso('frente', 1.7, 5.85, 4.92, 5.7, -0.03, 'AUTONIZA', { fondo: GRIS, tinta: 0x1f4fb0 });

  // projecting blue portal
  const PZ = -0.9;
  caja(7.2, 7.95, 0, 5.7, PZ, 0.35, 'liso', AZUL);
  caja(13.05, 14.8, 0, 5.7, PZ, 0.35, 'liso', AZUL);
  caja(7.95, 13.05, 3.5, 5.7, PZ, 0.35, 'liso', AZUL);
  cuad([7.95, 3.49, PZ], [13.05, 3.49, PZ], [13.05, 3.49, 0.35], [7.95, 3.49, 0.35], 'liso', AZUL2);
  pano('frente', 7.2, 14.8, 4.2, 4.22, PZ - 0.01, 'liso', AZUL2);
  for (const x of [9.1, 11.0, 12.9]) pano('frente', x, x + 0.02, 3.65, 5.7, PZ - 0.01, 'liso', AZUL2);
  // grey frame around the opening
  caja(7.95, 8.13, 0, 3.5, PZ - 0.06, 0.3, 'metal', 0x9fa4a9);
  caja(12.87, 13.05, 0, 3.5, PZ - 0.06, 0.3, 'metal', 0x9fa4a9);
  caja(7.95, 13.05, 3.48, 3.66, PZ - 0.06, PZ + 0.2, 'metal', 0x9fa4a9);
  // upper light, blue band and doors, recessed
  ventana('frente', 8.13, 12.87, 2.9, 3.48, 0.1, { vidrio: OSC, marco: 0x8b9095, nx: 3 });
  caja(8.13, 12.87, 2.62, 2.9, -0.3, 0.35, 'liso', AZUL);
  caja(8.13, 12.87, 2.9, 3.48, 0.1, 0.35, 'liso', OSC);
  ventana('frente', 8.13, 9.5, 0.05, 2.62, 0.3, { vidrio: OSC, marco: 0x8b9095 });
  ventana('frente', 9.5, 11.5, 0.05, 2.62, 0.3, { vidrio: 0x14191c, marco: 0x8b9095, nx: 2 });
  ventana('frente', 11.5, 12.87, 0.05, 2.62, 0.3, { vidrio: OSC, marco: 0x8b9095 });
  // bowtie and lettering
  const bz = PZ - 0.04, bx = 8.15, by = 4.72;
  function corbatin(e, p, c) {
    cuad([bx - 0.62 - e, by - 0.14 - e, p], [bx + 0.5 + e, by - 0.14 - e, p], [bx + 0.62 + e, by + 0.14 + e, p], [bx - 0.5 - e, by + 0.14 + e, p], 'metal', c);
    cuad([bx - 0.27 - e, by - 0.26 - e, p - 0.004], [bx + 0.19 + e, by - 0.26 - e, p - 0.004], [bx + 0.27 + e, by + 0.26 + e, p - 0.004], [bx - 0.19 - e, by + 0.26 + e, p - 0.004], 'metal', c);
  }
  corbatin(0.04, bz + 0.015, 0xd9dcde);
  corbatin(0, bz, 0xc08a3a);
  aviso('frente', 8.95, 14.3, 4.32, 5.12, PZ - 0.03, 'CHEVROLET', { fondo: AZUL, tinta: 0xf2f4f6 });

  // ---------- white pier between both dealers ----------
  caja(20.5, 21.15, 0, FB, -0.08, 0.35, 'liso', BLANCO);
  caja(20.68, 20.94, FB, ALT + 0.05, -0.08, 0.35, 'liso', BLANCO);

  // ---------- TOYOTA half ----------
  vitrina([21.15, 22.7, 24.25, 26.1, 28.1, 29.9, 30.55], [0, 1]);
  // QR poster and red notice on the glass
  caja(28.75, 29.6, 1.5, 2.4, 0.26, 0.34, 'liso', 0xeeeeee);
  rejilla(28.92, 29.43, 1.62, 2.12, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, 0.25, 'liso', 0x333333);
  });
  caja(29.0, 29.4, 0.95, 1.4, 0.26, 0.34, 'liso', ROJO);
  // main sign box
  caja(22.15, 27.6, 5.12, 6.26, -0.18, 0, 'liso', PANEL);
  emblema('frente', 23.05, 5.69, 0.64, -0.195);
  aviso('frente', 23.8, 27.45, 5.3, 6.08, -0.19, 'TOYOTA', { fondo: PANEL, tinta: 0xc41f2c });
  // CVI sign box
  caja(35.15, 41.15, 5.15, 6.3, -0.18, 0, 'metal', 0xc3c7ca);
  aviso('frente', 37.2, 39.1, 5.4, 6.05, -0.19, 'CVI', { fondo: 0xc3c7ca, tinta: 0x33373a });

  // red and white portal
  const TZ = -0.6;
  caja(30.55, 31.3, 0, 5.3, TZ, 0.35, 'liso', ROJO);
  caja(34.35, 35.15, 0, 5.3, TZ, 0.35, 'liso', ROJO);
  caja(31.3, 34.35, 3.05, 5.3, TZ + 0.04, 0.35, 'liso', 0xdfe0e2);
  cuad([31.3, 3.04, TZ + 0.04], [34.35, 3.04, TZ + 0.04], [34.35, 3.04, 0.35], [31.3, 3.04, 0.35], 'liso', 0x8c8e90);
  pano('frente', 30.55, 31.3, 3.04, 3.07, TZ - 0.01, 'liso', 0xe9c9cb);
  pano('frente', 34.35, 35.15, 3.04, 3.07, TZ - 0.01, 'liso', 0xe9c9cb);
  for (let k = 0; k < 4; k++) pano('frente', 34.55, 34.95, 1.2 + k * 0.13, 1.24 + k * 0.13, TZ - 0.01, 'liso', 0xe3a5a8);
  emblema('frente', 32.82, 4.42, 0.72, TZ + 0.02);
  aviso('frente', 31.75, 33.9, 3.3, 3.8, TZ + 0.025, 'TOYOTA', { fondo: 0xdfe0e2, tinta: 0xc41f2c });
  // entrance, recessed
  ventana('frente', 31.3, 31.95, 0.05, 3.05, 0.3, { vidrio: OSC, marco: 0x4a4e51 });
  ventana('frente', 31.95, 33.7, 0.05, 3.05, 0.32, { vidrio: 0x101417, marco: 0x4a4e51, nx: 2 });
  ventana('frente', 33.7, 34.35, 0.05, 3.05, 0.3, { vidrio: OSC, marco: 0x4a4e51 });

  // glass under the banner
  const vb = [35.15, 36.0, 37.95, 39.8, 41.65];
  for (let i = 0; i < 4; i++)
    ventana('frente', vb[i], vb[i + 1], 0.12, 2.5, G, { vidrio: i === 3 ? 0x9aa8a4 : OSC, marco: MARCO, grosor: 0.05 });
  caja(35.15, 41.65, 0, 0.12, 0.22, 0.35, 'concreto', 0x9b9b97);
  caja(36.5, 37.4, 0.4, 2.0, 0.26, 0.34, 'liso', 0xe6e8e8);
  // banner
  const BN = 0xc9c9ca, z1 = -0.05;
  caja(35.15, 41.65, 2.5, FB, -0.04, 0.35, 'liso', BN);
  cuad([35.15, 2.49, -0.04], [41.65, 2.49, -0.04], [41.65, 2.49, 0.35], [35.15, 2.49, 0.35], 'liso', 0x77797c);
  aviso('frente', 35.5, 37.15, 3.45, 3.85, z1, 'RENUEVA', { fondo: BN, tinta: 0x3a3a3c });
  aviso('frente', 35.5, 37.15, 3.16, 3.43, z1, 'TUS AVENTURAS', { fondo: 0x2b2b2d, tinta: 0xf0f0f0 });
  pano('frente', 35.3, 35.55, 2.62, 2.87, z1, 'liso', ROJO);
  aviso('frente', 37.4, 37.95, 3.78, 4.18, z1, '50%', { fondo: 0xd8433f, tinta: 0xffffff });
  aviso('frente', 38.0, 38.55, 3.82, 4.22, z1, '20%', { fondo: 0xe6e6e8, tinta: 0x666666 });
  aviso('frente', 38.6, 39.2, 3.78, 4.3, z1, '30%', { fondo: 0x2c2c2e, tinta: 0xffffff });
  // printed off-roader
  pano('frente', 37.45, 39.35, 2.95, 3.35, z1 - 0.004, 'liso', 0xeeeeec);
  cuad([37.6, 3.35, z1 - 0.004], [39.05, 3.35, z1 - 0.004], [38.85, 3.72, z1 - 0.004], [37.72, 3.72, z1 - 0.004], 'liso', 0x3a3e42);
  for (const x of [37.7, 38.75]) pano('frente', x, x + 0.36, 2.74, 3.08, z1 - 0.008, 'liso', 0x232426);
  aviso('frente', 39.55, 41.3, 3.42, 3.6, z1, 'FINANCIACION SIMPLE, RAPIDA', { fondo: BN, tinta: 0x3a3a3c });
  aviso('frente', 39.7, 41.15, 3.22, 3.4, z1, 'Y PERSONALIZADA', { fondo: BN, tinta: 0x3a3a3c });
  aviso('frente', 40.75, 41.5, 2.65, 2.85, z1, 'TOYOTA', { fondo: BN, tinta: 0x3a3a3c });

  // white corner column with orange sign
  caja(41.65, 42.18, 0, FB, -0.02, 0.7, 'liso', BLANCO);
  caja(41.72, 42.12, 2.5, 4.05, -0.08, -0.02, 'liso', 0xd9952f);
  for (let k = 0; k < 3; k++) pano('frente', 41.8, 42.04, 2.7 + k * 0.45, 2.95 + k * 0.45, -0.09, 'liso', 0xf3e3c4);

  // ---------- right side facade ----------
  const S = 42.11;
  const zs = [0.7, 2.3, 3.9, 5.5, 7.1];
  for (let i = 0; i < 4; i++) {
    ventana('der', zs[i], zs[i + 1], 2.65, 4.3, S, { vidrio: OSC, marco: MARCO, grosor: 0.05 });
    ventana('der', zs[i], zs[i + 1], 0.12, 2.4, S, { vidrio: i === 0 ? 0x8d9b98 : OSC, marco: MARCO, grosor: 0.05 });
  }
  caja(42.1, 42.18, 2.4, 2.65, 0.7, 11, 'liso', BLANCO);
  caja(42.1, 42.2, 0, FB, 7.1, 7.6, 'liso', BLANCO);
  for (let i = 0; i < 2; i++) {
    const a = 7.6 + i * 1.7;
    ventana('der', a, a + 1.7, 2.65, 4.3, S, { vidrio: OSC, marco: MARCO, grosor: 0.05, ny: 2 });
    ventana('der', a, a + 1.7, 0.05, 2.4, S, { vidrio: OSC, marco: MARCO, grosor: 0.05 });
  }
  caja(42.1, 42.18, 0, 3.9, 11, 15, 'ladrillo', LADR);
  caja(42.1, 42.18, 3.9, FB, 11, 15, 'liso', BLANCO);
  caja(42.1, 42.2, 0.4, 2.1, 3.95, 6.6, 'liso', 0xd5d7d8);
  aviso('der', 4.2, 6.3, 1.35, 1.75, 42.21, 'REPUESTOS', { fondo: 0xd5d7d8, tinta: 0xc41f2c });
  caja(42.1, 42.2, 1.9, 3.7, 0.85, 2.1, 'liso', 0xe9ebec);
  pano('der', 1.0, 1.95, 2.3, 3.0, 42.21, 'liso', 0x3e6f94);
  caja(42.1, 42.21, 3.95, 4.38, 0.1, 2.9, 'liso', 0xf0f0f0);
  aviso('der', 0.2, 2.8, 4.0, 4.33, 42.22, 'Servicio Repuestos', { fondo: 0xf0f0f0, tinta: 0x55585b });
  caja(42.1, 42.25, 5.12, 6.26, 1.5, 7.0, 'liso', PANEL);
  emblema('der', 2.4, 5.69, 0.64, 42.262);
  aviso('der', 3.15, 6.85, 5.3, 6.08, 42.26, 'TOYOTA', { fondo: PANEL, tinta: 0xc41f2c });

  // ---------- rooftop equipment ----------
  for (const [x, z] of [[9, 9], [15, 10], [27, 9], [33, 10]]) {
    caja(x, x + 1.6, 6.4, 7.35, z, z + 1.2, 'metal', 0xa9adaf);
    pano('frente', x + 0.15, x + 1.45, 6.6, 7.2, z - 0.01, 'metal', 0x6a6e71);
  }
  caja(16.6, 27, 6.4, 6.75, 10.3, 10.7, 'metal', 0x9da1a3);

  // ---------- rear workshop hall (inferred) ----------
  const HX0 = 0.2, HX1 = 42.0, HY = 5.2, RY = 6.7;
  caja(HX0, HX1, 0, HY, 15, 51.7, 'concreto', NAVE);
  inclinado(HX0, HX1, HY, 15.05, RY, 33, 'metal', CUB);
  inclinado(HX0, HX1, RY, 33.6, HY, 51.7, 'metal', CUB);
  techo(HX0, HX1, 33, 33.6, RY, 'metal', 0x7d8184);
  for (const x of [HX0, HX1])
    cuad([x, HY, 15.05], [x, HY, 51.7], [x, RY, 33.6], [x, RY, 33], 'metal', 0xa3a7a9);
  for (let x = 4; x < 40; x += 6) {
    inclinado(x, x + 1.1, HY + 0.24, 17.5, RY - 0.13, 31.9, 'vidrio', 0xb9c6c9);
    inclinado(x, x + 1.1, RY - 0.13, 34.9, HY + 0.24, 49.3, 'vidrio', 0xb9c6c9);
  }
  // brick base, pilasters, high windows and workshop doors
  caja(42.0, 42.08, 0, 2.6, 15, 51.4, 'ladrillo', LADR);
  for (let i = 0; i < 6; i++) {
    const z = 15.2 + i * 6;
    caja(42.0, 42.2, 0, HY, z, z + 0.4, 'concreto', 0xa2a4a3);
    ventana('der', z + 0.9, z + 5.5, 3.5, 4.6, 42.01, { vidrio: 0x3a4448, marco: 0x8c9093, nx: 4 });
    if (i === 1 || i === 3 || i === 4) {
      caja(42.0, 42.13, 0, 3.3, z + 1.2, z + 5.0, 'metal', 0x9ca1a4);
      for (let k = 1; k < 8; k++) pano('der', z + 1.2, z + 5.0, k * 0.4, k * 0.4 + 0.03, 42.14, 'metal', 0x74797c);
    }
    caja(0.12, 0.2, 0, HY, z, z + 0.4, 'concreto', 0xa2a4a3);
  }

  // ---------- rear wing, runs to the right of the lot ----------
  const WY = 4.8, WR = 5.7;
  caja(0.2, 62.7, 0, WY, 51.7, 58.9, 'concreto', 0xadb0af);
  inclinado(0.2, 62.7, WR, 51.7, WY, 58.9, 'metal', CUB);
  pano('frente', 42.0, 62.7, WY, WR, 51.7, 'metal', 0xa3a7a9);
  pano('fondo', 0.2, 42.0, WY, WR, 51.71, 'metal', 0xa3a7a9);
  for (const x of [0.2, 62.7])
    cuad([x, WY, 51.7], [x, WY, 58.9], [x, WY + 0.02, 58.9], [x, WR, 51.7], 'metal', 0xa3a7a9);
  for (let i = 0; i < 4; i++) {
    const x = 43.2 + i * 4.9;
    if (i % 2 === 0) {
      caja(x, x + 3.8, 0, 3.4, 51.6, 51.7, 'metal', 0x9ca1a4);
      for (let k = 1; k < 8; k++) pano('frente', x, x + 3.8, k * 0.42, k * 0.42 + 0.03, 51.59, 'metal', 0x74797c);
    } else {
      ventana('frente', x, x + 3.8, 1.1, 3.2, 51.69, { vidrio: 0x3a4448, marco: 0x8c9093, nx: 3, ny: 2 });
    }
  }
  for (let i = 0; i < 10; i++) {
    const x = 1.2 + i * 6.15;
    ventana('fondo', x, x + 3.8, 3.1, 4.2, 58.91, { vidrio: 0x3a4448, marco: 0x8c9093, nx: 3 });
    caja(x + 4.7, x + 5.05, 0, WY, 58.9, 59.0, 'concreto', 0x9fa2a1);
  }
}
