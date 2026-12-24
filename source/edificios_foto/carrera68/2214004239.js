export const medidas = { ancho: 39.4, fondo: 12.0, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92959e, LATERAL = 0x666762, VERDE = 0x2c5a3c, VERDE_OSC = 0x1d3f2a;
  const POSTIGO = 0x3c403f, VIDRIO = 0x3d474e, MARCO = 0xd6d6d1, MARCO_OSC = 0x4a4c4c;
  const AZOTEA = 0x6d706c, ZOCALO = 0x6f7278, REPISA = 0xa9abb0;
  const EAVE = 8.0, TOP = 10.7, VUELO = 0.28, METE = 0.45;
  // sill / head heights of the three masonry storeys
  const pisos = [[0.95, 2.55], [3.55, 5.15], [6.15, 7.7]];

  // Wall volume crowned by a sloped green mansard on its four sides
  function bloque(x0, x1, z0, z1, top, color) {
    caja(x0, x1, 0, EAVE, z0, z1, 'ladrillo', color);
    const a0 = x0 - VUELO, a1 = x1 + VUELO, b0 = z0 - VUELO, b1 = z1 + VUELO;
    const c0 = x0 + METE, c1 = x1 - METE, d0 = z0 + METE, d1 = z1 - METE;
    const e = EAVE + 0.1;
    caja(a0, a1, EAVE - 0.08, e, b0, b1, 'liso', VERDE_OSC);
    caja(c0, c1, e, top, d0, d1, 'concreto', VERDE);
    cuad([a0, e, b0], [a1, e, b0], [c1, top, d0], [c0, top, d0], 'concreto', VERDE);
    cuad([a1, e, b1], [a0, e, b1], [c0, top, d1], [c1, top, d1], 'concreto', VERDE);
    cuad([a0, e, b1], [a0, e, b0], [c0, top, d0], [c0, top, d1], 'concreto', VERDE);
    cuad([a1, e, b0], [a1, e, b1], [c1, top, d1], [c1, top, d0], 'concreto', VERDE);
    caja(c0 + 0.2, c1 - 0.2, top - 0.05, top + 0.03, d0 + 0.2, d1 - 0.2, 'concreto', AZOTEA);
  }

  // Narrow window flanked by dark shutters, on the front or the back
  function conPostigos(cara, xc, y0, y1, p) {
    const w = 0.48, s = 0.48;
    ventana(cara, xc - w, xc + w, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: 2 });
    const za = cara === 'frente' ? p - 0.07 : p - 0.02;
    const zb = cara === 'frente' ? p + 0.02 : p + 0.07;
    caja(xc - w - s, xc - w - 0.02, y0 - 0.03, y1 + 0.03, za, zb, 'liso', POSTIGO);
    caja(xc + w + 0.02, xc + w + s, y0 - 0.03, y1 + 0.03, za, zb, 'liso', POSTIGO);
  }

  // Small dormer window set in the mansard
  function buhardilla(cara, xc, half, p, y0, y1, nx) {
    if (cara === 'frente') {
      caja(xc - half - 0.08, xc + half + 0.08, y0 - 0.08, y1 + 0.08, p - 0.2, p + 0.6, 'liso', VERDE_OSC);
      ventana(cara, xc - half, xc + half, y0, y1, p - 0.2, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx });
    } else {
      caja(xc - half - 0.08, xc + half + 0.08, y0 - 0.08, y1 + 0.08, p - 0.6, p + 0.2, 'liso', VERDE_OSC);
      ventana(cara, xc - half, xc + half, y0, y1, p + 0.2, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx });
    }
  }

  const ZB = 9.95;    // general back wall
  const ZR = 1.2;     // front plane of the recessed bays

  // ---- Massing: three projecting blocks and two recessed bays ----
  bloque(0.6, 8.3, 0, ZB, TOP, GRIS);
  bloque(11.8, 26.8, 0, ZB, TOP, GRIS);
  bloque(30.3, 38.0, 0, ZB, TOP, GRIS);

  const TR = 10.45;
  const huecos = [[8.3, 11.8], [26.8, 30.3]];
  for (const [a, b] of huecos) {
    caja(a, b, 0, EAVE, ZR, ZB, 'ladrillo', GRIS);
    caja(a, b, EAVE - 0.08, EAVE + 0.1, ZR - VUELO, ZB, 'liso', VERDE_OSC);
    caja(a - 0.5, b + 0.5, EAVE + 0.1, TR, ZR + 0.3, ZB - METE, 'concreto', VERDE);
    inclinado(a - 0.4, b + 0.4, EAVE + 0.1, ZR - VUELO, TR, ZR + 0.3, 'concreto', VERDE);
    techo(a - 0.4, b + 0.4, ZR + 0.4, ZB - METE - 0.1, TR + 0.02, 'concreto', AZOTEA);
  }

  // Rear projecting volumes
  bloque(5.1, 14.2, 7.5, 10.85, TOP - 0.06, GRIS);
  bloque(24.6, 33.0, 7.5, 11.3, TOP - 0.06, GRIS);

  // Side projection on the right end
  bloque(36.5, 38.5, 4.0, 8.2, TOP - 0.04, LATERAL);

  // Darker paint on the end walls
  pano('der', 0.0, ZB, 0, EAVE - 0.08, 38.02, 'ladrillo', LATERAL);
  pano('izq', 0.0, ZB, 0, EAVE - 0.08, 0.58, 'ladrillo', LATERAL);

  // ---- Main facade: shuttered windows, 2 + 4 + 2 ----
  const ejes = [2.2, 5.1, 13.9, 17.3, 21.3, 24.7, 33.5, 36.4];
  for (const x of ejes) {
    for (const [y0, y1] of pisos) conPostigos('frente', x, y0, y1, 0);
    buhardilla('frente', x, 0.43, 0, 8.75, 10.2, 2);
  }

  // Recessed bays: wide three-part windows
  for (const [a, b] of huecos) {
    const c = (a + b) / 2;
    for (const [y0, y1] of pisos) {
      ventana('frente', c - 1.25, c + 1.25, y0, y1, ZR, { vidrio: VIDRIO, marco: MARCO_OSC, grosor: 0.07, nx: 3 });
      caja(c - 1.32, c + 1.32, y0 - 0.1, y0 - 0.02, ZR - 0.1, ZR + 0.02, 'concreto', REPISA);
    }
    buhardilla('frente', c, 1.38, ZR, 8.6, 10.0, 3);
  }

  // Low plinth
  for (const [a, b] of [[0.6, 8.3], [11.8, 26.8], [30.3, 38.0]]) {
    caja(a, b, 0, 0.3, -0.04, 0.05, 'concreto', ZOCALO);
  }
  for (const [a, b] of huecos) caja(a, b, 0, 0.3, ZR - 0.04, ZR + 0.05, 'concreto', ZOCALO);

  // ---- Right side: windows on the projecting part ----
  for (const z of [5.1, 7.1]) {
    for (const [y0, y1] of pisos) {
      ventana('der', z - 0.5, z + 0.5, y0, y1, 38.5, { vidrio: 0x77807f, marco: MARCO, nx: 2 });
    }
    caja(37.6, 38.62, 8.67, 10.2, z - 0.55, z + 0.55, 'liso', VERDE_OSC);
    ventana('der', z - 0.45, z + 0.45, 8.75, 10.12, 38.62, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }

  // ---- Left side ----
  for (const z of [3.2, 6.8]) {
    for (const [y0, y1] of pisos) {
      ventana('izq', z - 0.5, z + 0.5, y0, y1, 0.58, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    }
    caja(0.42, 1.3, 8.67, 10.2, z - 0.55, z + 0.55, 'liso', VERDE_OSC);
    ventana('izq', z - 0.45, z + 0.45, 8.75, 10.12, 0.42, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }

  // ---- Back ----
  const atras = [
    [2.6, ZB], [16.6, ZB], [19.4, ZB], [22.2, ZB], [35.6, ZB],
    [6.6, 10.85], [12.7, 10.85], [26.1, 11.3], [31.5, 11.3]
  ];
  for (const [x, p] of atras) {
    for (const [y0, y1] of pisos) conPostigos('fondo', x, y0, y1, p);
    buhardilla('fondo', x, 0.43, p, 8.75, 10.2, 2);
  }
  // Stairwell glazing and entrance doors at the back
  for (const [x, p] of [[9.65, 10.85], [28.8, 11.3]]) {
    ventana('fondo', x - 0.8, x + 0.8, 0.05, 2.35, p, { vidrio: VIDRIO, marco: MARCO_OSC, nx: 2 });
    caja(x - 1.1, x + 1.1, 2.5, 2.65, p - 0.05, p + 0.28, 'concreto', REPISA);
    ventana('fondo', x - 0.8, x + 0.8, 3.55, 5.15, p, { vidrio: VIDRIO, marco: MARCO_OSC, nx: 3 });
    ventana('fondo', x - 0.8, x + 0.8, 6.15, 7.7, p, { vidrio: VIDRIO, marco: MARCO_OSC, nx: 3 });
  }

  // ---- Rooftop TV antenna above the right recessed bay ----
  const ax = 28.2, az = 3.0, M = 0x777b7d;
  caja(ax - 0.03, ax + 0.03, TR - 0.1, 12.95, az - 0.03, az + 0.03, 'metal', M);
  caja(ax - 0.7, ax + 1.2, 12.78, 12.83, az - 0.025, az + 0.025, 'metal', M);
  for (let i = 0; i < 6; i++) {
    const x = ax - 0.6 + i * 0.34;
    caja(x - 0.015, x + 0.015, 12.79, 12.82, az - 0.4, az + 0.4, 'metal', M);
  }
  caja(ax - 0.5, ax + 0.5, 11.9, 11.94, az - 0.025, az + 0.025, 'metal', M);
}
