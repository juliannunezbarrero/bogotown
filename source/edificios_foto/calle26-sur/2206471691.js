export const medidas = { ancho: 41, fondo: 85.3, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6b6e70, PANEL = 0x93968f, JUNTA = 0x6f7370, ROJO = 0xd22f3a, ROJO2 = 0x9c1f2a;
  const VID = 0x5d7682, VOSC = 0x26323a, MARCO = 0x3d474d, NEGRO = 0x1f2225, BLANCO = 0xf2f2f0;
  const X0 = 0.5, X1 = 40.5, ZR = 3.5, ZB = 81.6, PB = 4.5, H = 3.7, TOP = 23, ALTO = 24.4;

  // ---- Volumes
  caja(X0, X1, 0, TOP, ZR, ZB, 'liso', PANEL);
  caja(8.9, 34.7, 0, TOP, ZB, 85.2, 'liso', PANEL);
  // front portal: piers and roof slab
  caja(X0, 1.7, 0, TOP, 0, ZR, 'liso', GRIS);
  caja(39.3, X1, 0, TOP, 0, ZR, 'liso', GRIS);
  caja(X0, X1, TOP, ALTO, 0, ZR + 0.4, 'liso', GRIS);
  for (let i = 1; i < 14; i++) {
    const x = X0 + i * 40 / 14;
    pano('frente', x - 0.025, x + 0.025, TOP, ALTO, -0.02, 'liso', 0x505356);
  }
  for (let f = 0; f < 6; f++) {
    const y = PB + f * H;
    if (y < TOP) {
      pano('frente', X0, 1.7, y - 0.025, y + 0.025, -0.02, 'liso', 0x505356);
      pano('frente', 39.3, X1, y - 0.025, y + 0.025, -0.02, 'liso', 0x505356);
    }
  }

  // ---- Red projecting volume
  const RA = 6, RB = 26.7, RZ = 0.3;
  caja(RA, RB, PB, TOP, RZ, ZR, 'liso', ROJO);
  for (let i = 1; i < 10; i++) {
    const x = RA + i * (RB - RA) / 10;
    pano('frente', x - 0.03, x + 0.03, PB, TOP, RZ - 0.03, 'liso', ROJO2);
  }
  for (let f = 1; f < 5; f++) {
    const y = PB + f * H;
    pano('frente', RA, RB, y - 0.035, y + 0.035, RZ - 0.03, 'liso', ROJO2);
    pano('izq', RZ, ZR, y - 0.035, y + 0.035, RA - 0.03, 'liso', ROJO2);
    pano('der', RZ, ZR, y - 0.035, y + 0.035, RB + 0.03, 'liso', ROJO2);
  }
  pano('izq', 1.87, 1.93, PB, TOP, RA - 0.03, 'liso', ROJO2);
  pano('der', 1.87, 1.93, PB, TOP, RB + 0.03, 'liso', ROJO2);

  // logo
  aviso('frente', 8.3, 15.8, 20.6, 22.5, RZ - 0.07, 'avianca', {fondo: ROJO, tinta: BLANCO});
  const bz = RZ - 0.09;
  cuad([15.95, 22.85, bz], [16.35, 22.3, bz], [17.1, 21.55, bz], [16.3, 21.75, bz], 'liso', BLANCO);
  cuad([15.95, 22.85, bz], [16.3, 21.75, bz], [16.15, 21.7, bz], [15.9, 22.3, bz], 'liso', BLANCO);
  cuad([16.0, 21.5, bz], [17.1, 21.5, bz], [18.0, 20.95, bz], [17.1, 21.1, bz], 'liso', BLANCO);

  // ---- Recessed curtain walls at both sides of the red volume
  for (let f = 0; f < 5; f++) {
    const y = PB + f * H;
    pano('frente', 1.7, RA, y, y + 0.55, ZR - 0.04, 'liso', 0x55636b);
    pano('frente', RB, 39.3, y, y + 0.55, ZR - 0.04, 'liso', 0x55636b);
    ventana('frente', 1.7, RA, y + 0.55, y + H, ZR, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('frente', RB, 33, y + 0.55, y + H, ZR, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    ventana('frente', 33, 39.3, y + 0.55, y + H, ZR, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }

  // ---- Ground floor, front
  pano('frente', 1.7, 39.3, 3.8, PB, ZR - 0.05, 'liso', NEGRO);
  pano('frente', 1.7, 39.3, 0, 0.3, ZR - 0.05, 'liso', NEGRO);
  for (let i = 0; i < 8; i++) {
    const a = 1.7 + i * 4.7;
    if (i === 3) {
      ventana('frente', a, a + 4.7, 0.05, 3.8, ZR, {vidrio: VOSC, marco: 0x9aa0a3, nx: 4, ny: 1, grosor: 0.1, saliente: 0.1});
    } else {
      ventana('frente', a, a + 4.7, 0.3, 3.8, ZR, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1});
    }
  }
  [6.3, 12.9, 19.4, 25.9].forEach(x => caja(x, x + 0.5, 0, PB, 0.7, 1.2, 'concreto', 0x777a7a));

  // ---- Long side facades: grey panels with staggered narrow windows
  const BA = 42, BB = 52;
  const lado = (cara, p, s) => {
    const n = 32, z0 = ZR + 0.3, w = (ZB - 0.3 - z0) / n;
    for (let f = 0; f < 5; f++) {
      const y = PB + f * H;
      pano(cara, 0, ZB, y - 0.04, y + 0.04, p + s * 0.02, 'liso', JUNTA);
      for (let i = 0; i < n; i++) {
        const a = z0 + i * w;
        if (cara === 'izq' && a + w > BA && a < BB) continue;
        const off = (i + f) % 2 ? 0.25 : 0.95;
        if ((i + f) % 2) {
          ventana(cara, a + off, a + off + 1.1, y + 0.75, y + 3.15, p, {vidrio: VID, marco: 0x5b6265});
        } else {
          pano(cara, a + off, a + off + 1.1, y + 0.75, y + 3.15, p + s * 0.03, 'vidrio', VID);
          pano(cara, a + off - 0.45, a + off, y + 0.75, y + 3.15, p + s * 0.03, 'liso', 0xb4b8b5);
        }
      }
    }
    for (let i = 0; i <= n; i += 2) {
      const z = z0 + i * w;
      pano(cara, z - 0.03, z + 0.03, PB, TOP, p + s * 0.02, 'liso', JUNTA);
    }
    // ground floor glazing
    pano(cara, ZR, ZB, 0, PB - 0.05, p + s * 0.02, 'liso', 0x3a3e41);
    for (let i = 0; i < 16; i++) {
      const a = 4.2 + i * 4.8;
      ventana(cara, a, a + 4.3, 0.4, 3.7, p + s * 0.02, {vidrio: VOSC, marco: NEGRO, nx: 3});
    }
  };
  lado('izq', X0, -1);
  lado('der', X1, 1);

  // black projecting frame, left side
  caja(0, X0, PB, 22, BA, BA + 0.7, 'liso', NEGRO);
  caja(0, X0, PB, 22, BB - 0.7, BB, 'liso', NEGRO);
  caja(0, X0, 21.3, 22, BA + 0.7, BB - 0.7, 'liso', NEGRO);
  caja(0, X0, PB, PB + 0.6, BA + 0.7, BB - 0.7, 'liso', NEGRO);
  for (let f = 0; f < 5; f++) {
    const y = PB + f * H;
    ventana('izq', BA + 0.7, BB - 0.7, y + 0.6, Math.min(y + H, 21.3), X0, {vidrio: VOSC, marco: NEGRO, nx: 5});
  }

  // red canopy band, right side
  caja(X1, 40.98, 4.0, 4.75, 9, 48, 'liso', ROJO);

  // ---- Back
  for (let f = 0; f < 5; f++) {
    const y = PB + f * H;
    pano('fondo', 8.9, 34.7, y - 0.04, y + 0.04, 85.22, 'liso', JUNTA);
    for (let i = 0; i < 8; i++) {
      const a = 9.6 + i * 3.1;
      ventana('fondo', a, a + 2.3, y + 0.8, y + 3.1, 85.2, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('fondo', 2.5, 7, y + 0.8, y + 3.1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 36, 39.5, y + 0.8, y + 3.1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 11, 16, 0, 3.6, 85.23, 'metal', 0x7b8084);
  pano('fondo', 18, 23, 0, 3.6, 85.23, 'metal', 0x7b8084);
  pano('fondo', 27, 28.4, 0, 2.4, 85.23, 'metal', 0x4b5054);

  // ---- Roof
  techo(X0 + 0.3, X1 - 0.3, ZR + 0.4, ZB - 0.3, TOP + 0.03, 'concreto', 0x9b9c98);
  techo(9.2, 34.4, ZB - 0.3, 84.9, TOP + 0.03, 'concreto', 0x9b9c98);
  caja(X0, X0 + 0.3, TOP, ALTO, ZR + 0.4, ZB, 'liso', PANEL);
  caja(X1 - 0.3, X1, TOP, ALTO, ZR + 0.4, ZB, 'liso', PANEL);
  caja(X0 + 0.3, 8.9, TOP, ALTO, ZB - 0.3, ZB, 'liso', PANEL);
  caja(34.7, X1 - 0.3, TOP, ALTO, ZB - 0.3, ZB, 'liso', PANEL);
  caja(8.9, 9.2, TOP, ALTO, ZB - 0.3, 85.2, 'liso', PANEL);
  caja(34.4, 34.7, TOP, ALTO, ZB - 0.3, 85.2, 'liso', PANEL);
  caja(9.2, 34.4, TOP, ALTO, 84.9, 85.2, 'liso', PANEL);
  // central skylight
  caja(16, 25, TOP, TOP + 0.5, 24, 52, 'liso', GRIS);
  inclinado(16, 25, TOP + 0.5, 24, TOP + 0.9, 38, 'vidrio', VID);
  inclinado(16, 25, TOP + 0.9, 38, TOP + 0.5, 52, 'vidrio', VID);
  [16, 25].forEach(x => cuad([x, TOP + 0.5, 24], [x, TOP + 0.9, 38], [x, TOP + 0.5, 52], [x, TOP + 0.5, 38], 'liso', GRIS));
  // plant rooms and air-conditioning units
  caja(14, 27, TOP, TOP + 1.35, 60, 70, 'liso', 0x85898a);
  for (let i = 0; i < 6; i++) {
    caja(6, 8.4, TOP, TOP + 1.15, 18 + i * 6, 20.6 + i * 6, 'metal', 0xb3b7b8);
    caja(31, 33.4, TOP, TOP + 1.15, 18 + i * 6, 20.6 + i * 6, 'metal', 0xb3b7b8);
  }
}
