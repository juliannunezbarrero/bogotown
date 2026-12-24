export const medidas = { ancho: 7.3, fondo: 27.6, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.3, B = 27.1;
  const NEGRO = 0x1d1d20, NEGRO2 = 0x29292d, GRIS = 0x3a3b3f, ROJO = 0xb5322b, NARANJA = 0xb9573c;
  const BLANCO = 0xe9e9e6, MURO = 0xb9b2a2, VID = 0x2b3338, LAMINA = 0x8d9194;

  // ---------- Main volumes ----------
  caja(0, 3.75, 0, 2.75, 1.2, B, 'concreto', MURO);       // ground floor, left
  caja(3.75, W, 0, 2.75, 4.2, B, 'concreto', MURO);       // ground floor, behind vehicle bay
  caja(0, W, 2.75, 5.6, 1.2, B, 'concreto', MURO);        // upper floor
  caja(0, W, 2.75, 6.5, 0.25, 1.2, 'liso', NEGRO);        // front block behind the frame

  // Side walls of the vehicle bay and front pillars
  caja(6.95, W, 0, 2.75, 0, 4.2, 'liso', NEGRO);
  caja(0, 0.4, 0, 2.75, 0, 1.2, 'liso', NEGRO);
  caja(3.6, 3.85, 0, 2.75, 0.1, 1.25, 'liso', NEGRO);
  pano('der', 1.25, 4.2, 0, 2.75, 3.77, 'liso', 0x77777a);
  caja(3.85, 6.95, 0, 0.05, 0.1, 4.2, 'concreto', 0x77756f);

  // ---------- Projecting black frame, upper floor ----------
  caja(0, W, 2.75, 3.6, -0.3, 0.25, 'liso', NEGRO);       // logo band
  caja(0, W, 5.3, 6.5, -0.3, 0.25, 'liso', NEGRO);        // sign band
  caja(0, 0.5, 3.6, 5.3, -0.3, 0.25, 'liso', NEGRO);
  caja(6.7, W, 3.6, 5.3, -0.3, 0.25, 'liso', NEGRO);
  // Panel joints and edge trims
  caja(0, W, 5.28, 5.33, -0.33, -0.3, 'liso', GRIS);
  caja(0, W, 6.44, 6.5, -0.34, -0.3, 'metal', GRIS);
  caja(0, W, 2.75, 2.82, -0.34, -0.3, 'liso', ROJO);
  pano('frente', 0.48, 0.5, 3.6, 5.3, -0.305, 'liso', GRIS);
  pano('frente', 6.7, 6.72, 3.6, 5.3, -0.305, 'liso', GRIS);

  // ---------- Upper windows with red-orange surround ----------
  caja(0.5, 6.7, 5.14, 5.3, 0.05, 0.25, 'liso', NARANJA);
  caja(6.46, 6.7, 3.6, 5.14, 0.05, 0.25, 'liso', NARANJA);
  caja(0.5, 0.6, 3.6, 5.14, 0.05, 0.25, 'liso', NARANJA);
  const v = [[0.6, 2.55], [2.55, 4.5], [4.5, 6.46]];
  for (const [a, b] of v) {
    ventana('frente', a, b, 3.62, 5.14, 0.24,
      {vidrio: 0x4a3b38, marco: 0x18181a, grosor: 0.06, saliente: 0.07, nx: 2, ny: 1});
  }
  pano('frente', 0.66, 6.4, 4.72, 4.76, 0.16, 'liso', 0x18181a);

  // ---------- Main sign ----------
  aviso('frente', 1.55, 6.45, 5.58, 6.3, -0.32, 'AUTO ELEGANCE', {fondo: NEGRO, tinta: 0xf4f4f2});
  caja(2.6, 5.6, 5.47, 5.51, -0.33, -0.3, 'liso', ROJO);
  // Slanted emblem to the left of the name
  const z = -0.325;
  for (let i = 0; i < 3; i++) {
    const y = 5.62 + i * 0.2, x = 0.78 + i * 0.07, l = 0.26 + i * 0.09;
    cuad([x, y, z], [x + l, y, z], [x + l + 0.06, y + 0.13, z], [x + 0.06, y + 0.13, z],
      'liso', i === 0 ? ROJO : BLANCO);
  }

  // ---------- Row of car brand logos ----------
  const disco = (cx, cy, rx, ry, p, color) => {
    const k = 0.414;
    const pt = (u, w) => [cx + u * rx, cy + w * ry, p];
    cuad(pt(-k, -1), pt(k, -1), pt(1, -k), pt(-1, -k), 'liso', color);
    cuad(pt(-1, -k), pt(1, -k), pt(1, k), pt(-1, k), 'liso', color);
    cuad(pt(-1, k), pt(1, k), pt(k, 1), pt(-k, 1), 'liso', color);
  };
  const interiores = [0x2f7a52, NEGRO, NEGRO, 0x7a2430, NEGRO, 0x2f7a52, 0x34557f, NEGRO];
  for (let i = 0; i < 8; i++) {
    const cx = 0.95 + i * 0.77, cy = 3.22;
    const rx = (i === 2 || i === 3) ? 0.23 : 0.19;
    const ry = (i === 2 || i === 3) ? 0.14 : 0.19;
    disco(cx, cy, rx, ry, -0.31, 0xd9dcdc);
    disco(cx, cy, rx - 0.04, ry - 0.04, -0.318, interiores[i]);
    if (i % 2 === 0) {
      pano('frente', cx - 0.02, cx + 0.02, cy - ry + 0.03, cy + ry - 0.03, -0.325, 'liso', 0xd9dcdc);
    } else {
      pano('frente', cx - rx + 0.03, cx + rx - 0.03, cy - 0.02, cy + 0.02, -0.325, 'liso', 0xd9dcdc);
    }
  }

  // ---------- Ground floor: showroom window on the left ----------
  caja(0.4, 3.6, 0, 0.22, 0.4, 1.2, 'liso', NEGRO2);
  caja(0.4, 3.6, 2.55, 2.75, 0.4, 1.2, 'liso', NEGRO2);
  caja(0.4, 3.6, 0.22, 2.55, 0.5, 1.2, 'liso', 0x202226);
  rejilla(0.4, 3.6, 0.22, 2.55, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.49,
      {vidrio: VID, marco: 0x151517, grosor: 0.05, saliente: 0.06, nx: 1, ny: 2});
  }, {margenX: 0, margenY: 0});

  // ---------- Ground floor: recessed vehicle entrance on the right ----------
  caja(3.85, 6.95, 2.45, 2.75, 0.1, 0.4, 'liso', NEGRO2);     // rolled shutter housing
  caja(3.85, 3.92, 0, 2.45, 0.15, 0.3, 'metal', GRIS);        // shutter guides
  caja(6.88, 6.95, 0, 2.45, 0.15, 0.3, 'metal', GRIS);
  caja(3.75, 6.95, 2.69, 2.75, 0.4, 4.2, 'liso', 0xc9c9c5);   // ceiling
  for (let i = 0; i < 3; i++) {
    caja(4.2, 6.6, 2.65, 2.69, 1.0 + i * 1.1, 1.1 + i * 1.1, 'liso', 0xfafaf2);
  }
  ventana('frente', 3.95, 5.75, 0.05, 2.45, 4.19,
    {vidrio: VID, marco: 0x151517, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 5.8, 6.85, 0.05, 2.45, 4.19,
    {vidrio: VID, marco: 0x151517, grosor: 0.08, nx: 1, ny: 1});
  caja(6.0, 6.05, 1.0, 1.4, 4.08, 4.2, 'metal', 0xc0c2c4);

  // ---------- Roof: metal sheet between party-wall parapets ----------
  caja(0, 0.18, 5.6, 6.1, 1.2, B, 'concreto', MURO);
  caja(W - 0.18, W, 5.6, 6.1, 1.2, B, 'concreto', MURO);
  caja(0.18, W - 0.18, 5.6, 6.0, B - 0.18, B, 'concreto', MURO);
  inclinado(0.18, W - 0.18, 5.95, 1.2, 5.68, B - 0.18, 'metal', LAMINA);
  const yT = zz => 5.95 - 0.27 * (zz - 1.2) / (B - 1.38);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    inclinado(x - 0.03, x + 0.03, 5.975, 1.2, 5.705, B - 0.18, 'metal', 0x74787b);
  }
  // Translucent roof lights and an extractor
  for (let i = 0; i < 4; i++) {
    const z0 = 5 + i * 5.2, x0 = i % 2 ? 4.3 : 1.6;
    caja(x0, x0 + 1.2, 5.6, yT(z0) + 0.07, z0, z0 + 2.2, 'vidrio', 0xa9b8bd);
  }
  caja(5.3, 6.1, 5.6, 6.4, 3.2, 4.0, 'metal', 0xa3a6a8);
  caja(5.2, 6.2, 6.4, 6.47, 3.1, 4.1, 'metal', 0x7f8385);

  // ---------- Party walls: blank, with slab lines ----------
  pano('izq', 1.2, B, 2.68, 2.84, -0 + 0.0, 'concreto', 0xa39c8d);
  pano('der', 4.2, B, 2.68, 2.84, W, 'concreto', 0xa39c8d);

  // ---------- Back facade ----------
  rejilla(0.5, 6.8, 3.55, 4.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.01, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, B, B + 0.1, 'concreto', 0x9b9486);
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.8, 3.0, 1.0, 2.3, B + 0.01, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  caja(4.4, 5.5, 0, 2.2, B, B + 0.06, 'metal', 0x55585b);
  caja(0, W, 2.68, 2.84, B, B + 0.04, 'concreto', 0xa39c8d);
  caja(6.95, 7.05, 0, 5.7, B, B + 0.1, 'metal', 0x8b8e90);
}
