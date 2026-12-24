export const medidas = { ancho: 15, fondo: 17.7, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6bda4, BEIGE2 = 0xb5ac94, GRIS = 0x68686a, AZUL = 0x7d8896;
  const MARCO = 0x3a322b, CORT = 0x75665a, OSC = 0x2b2e30, JUNTA = 0x9a917b;
  const VERDE = 0x4a5240, REJA = 0x7a6f4c, TAPA = 0x6d6a60, NEGRO = 0x1d1c1b;
  const W = 14.92, ZT = 0.2, ZB = 0.7, ZR = 1.05, ZG = 2.2, ZF = 16.2, ZL = 17.55;
  const Y1 = 2.6, Y3 = 8.2, YR = 11.7, YP = 11.92;
  const XT = 3.55, ZTER = 4.2;

  // ---------- Main volumes ----------
  caja(0, W, 0, Y1, ZG, ZF, 'concreto', BEIGE2);
  caja(0, W, Y1, Y3, ZR, ZF, 'concreto', BEIGE);
  caja(XT, W, Y3, YR, ZT, ZF, 'concreto', BEIGE);
  caja(0, XT, Y3, YR, ZTER, ZF, 'concreto', BEIGE);
  caja(0, 6.1, 0, YR, ZF, ZL, 'concreto', BEIGE);

  // Projecting bays of floors 2 and 3, separated by dark recessed strips
  const bays = [[0, 3.45], [4.2, 10.75], [11.5, W]];
  for (const [a, b] of bays) {
    caja(a, b, Y1, Y3, ZB, ZR, 'concreto', BEIGE);
    pano('frente', a, b, 5.76, 5.79, ZB - 0.012, 'liso', JUNTA);
    pano('frente', a, b, 3.3, 3.32, ZB - 0.012, 'liso', JUNTA);
  }
  for (const [a, b] of [[3.45, 4.2], [10.75, 11.5]]) {
    pano('frente', a, b, Y1, Y3, ZR - 0.015, 'liso', GRIS);
    caja(a, b, 0, Y1, ZR, ZG, 'liso', GRIS);
  }
  // Soffits
  cuad([0, Y1, ZB], [W, Y1, ZB], [W, Y1, ZG], [0, Y1, ZG], 'liso', BEIGE2);
  cuad([0, Y3, ZT], [W, Y3, ZT], [W, Y3, ZR], [0, Y3, ZR], 'liso', BEIGE2);

  // ---------- Top floor ----------
  pano('frente', XT, W, 8.72, 8.75, ZT - 0.012, 'liso', JUNTA);
  pano('frente', XT, W, 11.2, 11.22, ZT - 0.012, 'liso', JUNTA);
  const v3 = [[4.2, 7.15], [7.75, 10.6], [12.0, 14.5]];
  for (let i = 0; i < 3; i++) {
    const [a, b] = v3[i];
    ventana('frente', a, b, 9.35, 10.88, ZT, {vidrio: i === 2 ? OSC : CORT, marco: MARCO, nx: 2, ny: 1});
    if (i === 2) pano('frente', (a + b) / 2 + 0.04, b - 0.08, 9.43, 10.8, ZT - 0.045, 'vidrio', CORT);
    caja(a - 0.05, b + 0.05, 9.27, 9.34, ZT - 0.07, ZT, 'liso', BEIGE2);
  }

  // ---------- Third storey (middle row) ----------
  const v2 = [[0.45, 3.1], [4.35, 7.15], [7.8, 10.6], [11.9, 14.45]];
  for (let i = 0; i < 4; i++) {
    const [a, b] = v2[i];
    ventana('frente', a, b, 6.6, 8.08, ZB, {vidrio: i === 0 ? 0x6d6f6d : OSC, marco: MARCO, nx: 2, ny: 1});
    if (i === 2) pano('frente', (a + b) / 2 + 0.04, b - 0.08, 6.68, 8.0, ZB - 0.045, 'vidrio', CORT);
    if (i === 3) pano('frente', a + 0.08, b - 0.08, 6.68, 6.98, ZB - 0.045, 'vidrio', CORT);
    caja(a - 0.05, b + 0.05, 6.52, 6.59, ZB - 0.07, ZB, 'liso', BEIGE2);
  }

  // ---------- Second storey: windows with horizontal blinds ----------
  const v1 = [[0.3, 2.95, 2], [4.3, 10.65, 4], [11.85, 14.45, 2]];
  for (const [a, b, n] of v1) {
    ventana('frente', a, b, 3.85, 5.48, ZB, {vidrio: 0x54483d, marco: MARCO, nx: n, ny: 1});
    const w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      for (let s = 0; s < 8; s++) {
        const y = 3.96 + s * 0.182;
        pano('frente', a + k * w + 0.08, a + (k + 1) * w - 0.08, y, y + 0.105, ZB - 0.045, 'liso', 0x9b8b75);
      }
    }
    caja(a - 0.05, b + 0.05, 3.77, 3.84, ZB - 0.07, ZB, 'liso', BEIGE2);
  }

  // ---------- Top-left terrace ----------
  caja(0, XT, Y3, 8.6, ZT, ZTER, 'concreto', BEIGE);
  caja(0, XT, 8.6, 9.35, ZT, ZT + 0.2, 'liso', AZUL);
  caja(0, 0.2, 8.6, 11.15, ZT + 0.2, ZTER, 'liso', AZUL);
  caja(0, 0.45, 9.35, 11.15, ZT, ZT + 0.3, 'liso', AZUL);
  techo(0.2, XT, ZT + 0.2, ZTER, 8.62, 'liso', 0x8a6f5c);
  baranda('frente', 0.45, XT, 9.35, ZT + 0.1, {alto: 0.35, color: VERDE, cada: 0.3});
  // Lattice beam under the glass canopy
  caja(0.45, XT, 10.72, 10.78, ZT + 0.05, ZT + 0.13, 'metal', VERDE);
  caja(0, XT, 11.1, 11.18, ZT, ZT + 0.15, 'metal', VERDE);
  for (let i = 0; i < 8; i++) {
    const w = (XT - 0.45) / 8, a = 0.45 + i * w, b = a + w, z = ZT + 0.09;
    const up = i % 2 === 0, ya = up ? 10.75 : 11.1, yb = up ? 11.1 : 10.75;
    cuad([a, ya, z], [b, yb, z], [b, yb + 0.05, z], [a, ya + 0.05, z], 'metal', VERDE);
  }
  cuad([0, 11.18, ZT], [XT, 11.18, ZT], [XT, YR, 2.0], [0, YR, 2.0], 'vidrio', 0x8fa3a3);
  cuad([0, YR, 2.0], [XT, YR, 2.0], [XT, YR, ZTER], [0, YR, ZTER], 'vidrio', 0x8fa3a3);
  cuad([0, 11.15, ZT], [0, 11.15, ZTER], [0, YR, ZTER], [0, YR, 2.0], 'liso', AZUL);
  for (let i = 0; i <= 4; i++) {
    const x = 0.02 + i * (XT - 0.1) / 4;
    cuad([x, 11.2, ZT], [x + 0.06, 11.2, ZT], [x + 0.06, YR + 0.02, 2.0], [x, YR + 0.02, 2.0], 'metal', VERDE);
  }
  ventana('frente', 0.5, 3.2, 8.7, 10.9, ZTER, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});

  // ---------- Ground floor ----------
  caja(0, 0.25, 0, Y1, ZB, ZG, 'concreto', BEIGE);
  caja(W - 0.25, W, 0, Y1, ZB, ZG, 'concreto', BEIGE);
  // Left parking bay
  pano('frente', 0.25, 3.45, 0, 2.5, ZG - 0.015, 'liso', NEGRO);
  baranda('frente', 0.25, 3.45, 0, ZG - 0.2, {alto: 2.5, color: 0x4a4335, cada: 0.2});
  // Pedestrian entrance with its concrete portal
  caja(4.2, 4.5, 0, Y1, 0.45, ZG, 'concreto', 0xa39c8b);
  caja(5.95, 6.2, 0, Y1, 0.45, ZG, 'concreto', 0xa39c8b);
  caja(4.2, 6.2, 2.25, Y1 + 0.05, 0.4, ZG, 'concreto', 0x969081);
  cuad([4.5, 2.25, 0.45], [5.95, 2.25, 0.45], [5.95, 2.25, ZG], [4.5, 2.25, ZG], 'liso', 0x8b8576);
  aviso('frente', 4.4, 6.0, 2.31, 2.58, 0.385, 'KRA 47', {fondo: 0x969081, tinta: 0x24221f});
  ventana('frente', 4.55, 5.9, 0.05, 2.2, ZG, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', 4.5, 5.95, 0, 1.0, {alto: 2.2, color: REJA, cada: 0.16});
  pano('frente', 4.28, 4.42, 1.2, 1.6, 0.435, 'metal', 0x4c5964);
  // Centre: planter wall, railing and dark glazing
  ventana('frente', 6.35, 10.6, 0.9, 2.45, ZG, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});
  caja(6.2, 10.75, 0, 0.75, ZB, ZB + 0.2, 'concreto', 0x8f8b80);
  caja(6.2, 10.75, 0, 0.6, ZB + 0.2, ZG, 'liso', 0x4b5b34);
  baranda('frente', 6.2, 10.75, 0.75, ZB + 0.1, {alto: 0.9, color: REJA, cada: 0.35});
  // Garage gate on the right
  pano('frente', 11.5, W - 0.25, 0, 2.5, ZG - 0.015, 'liso', NEGRO);
  baranda('frente', 11.5, W - 0.25, 0, ZG - 0.2, {alto: 2.5, color: 0x3b352b, cada: 0.15});
  for (const x of [11.5, 13.04, 14.59]) caja(x, x + 0.08, 0, Y1, ZG - 0.24, ZG - 0.14, 'metal', REJA);
  caja(11.5, W - 0.25, 1.1, 1.18, ZG - 0.24, ZG - 0.16, 'metal', REJA);
  caja(11.5, W - 0.25, 2.5, Y1, ZG - 0.24, ZG - 0.14, 'metal', REJA);

  // ---------- Roof ----------
  techo(XT + 0.2, W - 0.2, ZT + 0.2, ZF - 0.2, YR + 0.015, 'concreto', 0x85827a);
  techo(0.2, XT + 0.2, ZTER + 0.2, ZL - 0.2, YR + 0.015, 'concreto', 0x85827a);
  techo(XT + 0.2, 5.9, ZF - 0.2, ZL - 0.2, YR + 0.015, 'concreto', 0x85827a);
  const pret = [
    [XT, W, ZT, ZT + 0.2], [W - 0.2, W, ZT + 0.2, ZF], [6.1, W - 0.2, ZF - 0.2, ZF],
    [5.9, 6.1, ZF - 0.2, ZL], [0, 5.9, ZL - 0.2, ZL], [0, 0.2, ZTER, ZL - 0.2],
    [0.2, XT, ZTER, ZTER + 0.2], [XT, XT + 0.2, ZT + 0.2, ZTER + 0.2]
  ];
  for (const [a, b, c, d] of pret) {
    caja(a, b, YR, YP, c, d, 'concreto', BEIGE);
    caja(a, b, YP, YP + 0.08, c, d, 'liso', TAPA);
  }
  pano('frente', XT, W, YP - 0.02, YP + 0.08, ZT - 0.02, 'liso', TAPA);

  // Chimney / rooftop shaft beside the terrace
  caja(3.75, 5.0, YR, 13.25, 0.9, 3.4, 'concreto', BEIGE);
  caja(3.68, 5.07, 13.25, 13.38, 0.83, 3.47, 'liso', 0x55565a);
  cuad([3.68, 13.25, 0.83], [5.07, 13.25, 0.83], [5.07, 13.25, 3.47], [3.68, 13.25, 3.47], 'liso', 0x55565a);
  pano('der', 2.5, 3.1, 12.65, 13.05, 5.015, 'liso', NEGRO);

  // Small dark gabled skylight
  const sx = 12.3, sm = 12.75, ex = 13.2, s0 = 1.0, s1 = 2.4, sy = 12.5;
  cuad([sx, YR, s0], [sm, sy, s0], [sm, sy, s1], [sx, YR, s1], 'liso', 0x35332f);
  cuad([ex, YR, s0], [sm, sy, s0], [sm, sy, s1], [ex, YR, s1], 'liso', 0x35332f);
  for (const z of [s0, s1])
    cuad([sx, YR, z], [ex, YR, z], [sm + 0.02, sy, z], [sm - 0.02, sy, z], 'liso', 0x35332f);

  // ---------- Back facade (inferred) ----------
  for (const y of [3.85, 6.6, 9.35]) {
    for (const [a, b] of [[0.7, 2.7], [3.4, 5.4]])
      ventana('fondo', a, b, y, y + 1.45, ZL, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    for (const [a, b] of [[6.8, 9.0], [9.7, 11.6], [12.3, 14.3]])
      ventana('fondo', a, b, y, y + 1.45, ZF, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 1.2, 2.2, 0.05, 2.2, ZL, {vidrio: OSC, marco: MARCO});
  ventana('fondo', 7.5, 10.5, 0.05, 2.25, ZF, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  for (const y of [Y1, 5.76, 8.72]) {
    pano('fondo', 0, 6.1, y, y + 0.03, ZL + 0.012, 'liso', JUNTA);
    pano('fondo', 6.1, W, y, y + 0.03, ZF + 0.012, 'liso', JUNTA);
    // Blank party walls: floor joints only
    pano('izq', ZTER, ZL, y, y + 0.03, -0.012, 'liso', JUNTA);
    pano('der', ZR, ZF, y, y + 0.03, W + 0.012, 'liso', JUNTA);
  }
}
