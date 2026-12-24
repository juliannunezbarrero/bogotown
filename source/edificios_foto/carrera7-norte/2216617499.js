export const medidas = { ancho: 6.9, fondo: 10.3, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.9, D = 10.3;
  const ROJO = 0xc8303a, ROJO2 = 0xe2606a, OSC = 0x2c2a36, BLANCO = 0xe9e7e2;
  const GRIS = 0x8c8d90, CREMA = 0xd2cec2, VID = 0x2c3a42;
  const H0 = 4.4, HT = 5.45;

  // ---- Canopy: soffit slab, roof deck, perimeter fascia ----
  caja(0.1, W - 0.1, H0, H0 + 0.7, 0.1, D - 0.1, 'liso', BLANCO);
  techo(0.15, W - 0.15, 0.15, D - 0.15, H0 + 0.72, 'metal', 0x9a9c9e);
  // front: dark band over a projecting red stripe
  caja(0.03, W - 0.03, H0 + 0.36, HT, 0, 0.16, 'liso', OSC);
  caja(0.03, W - 0.03, H0, H0 + 0.36, -0.06, 0.16, 'liso', ROJO);
  // back
  caja(0.03, W - 0.03, H0 + 0.36, HT, D - 0.16, D - 0.02, 'liso', OSC);
  caja(0.03, W - 0.03, H0, H0 + 0.36, D - 0.16, D - 0.02, 'liso', ROJO);
  // sides: red, with a lighter lower strip and dark ends
  for (const s of [0, 1]) {
    const a = s ? W - 0.16 : 0.03, b = s ? W - 0.03 : 0.16;
    const c = s ? 'der' : 'izq', p = s ? W - 0.02 : 0.02;
    caja(a, b, H0, HT - 0.1, 0.16, D - 0.16, 'liso', ROJO);
    pano(c, 0.16, D - 0.35, H0 + 0.02, H0 + 0.32, p, 'liso', ROJO2);
    pano(c, D - 0.35, D - 0.03, H0, HT - 0.1, p, 'liso', OSC);
    pano(c, 0, 0.16, H0 + 0.36, HT, p, 'liso', OSC);
  }
  // metal coping
  caja(0, W, HT - 0.06, HT + 0.03, -0.03, 0.2, 'metal', 0x4a4a50);
  caja(0, W, HT - 0.06, HT + 0.03, D - 0.2, D, 'metal', 0x4a4a50);
  caja(0, 0.2, HT - 0.12, HT + 0.03, 0.2, D - 0.2, 'metal', 0x6a6b70);
  caja(W - 0.2, W, HT - 0.12, HT + 0.03, 0.2, D - 0.2, 'metal', 0x6a6b70);

  // ---- Star emblem (disc, five-point star, T) ----
  const estrella = (cx, cy, z, r) => {
    const n = 20;
    const pt = (ang, rr, zz) => [cx + Math.sin(ang) * rr, cy + Math.cos(ang) * rr, zz];
    for (let i = 0; i < n; i += 2) {
      const t = Math.PI * 2 / n;
      cuad([cx, cy, z], pt(i * t, r, z), pt((i + 1) * t, r, z), pt((i + 2) * t, r, z), 'liso', ROJO);
    }
    for (let i = 0; i < 5; i++) {
      const t = i * Math.PI * 2 / 5, h = Math.PI / 5;
      cuad([cx, cy, z - 0.015], pt(t - h, r * 0.36, z - 0.015), pt(t, r * 0.88, z - 0.015), pt(t + h, r * 0.36, z - 0.015), 'liso', 0xf5f3f0);
    }
    pano('frente', cx - r * 0.24, cx + r * 0.24, cy + r * 0.1, cy + r * 0.24, z - 0.025, 'liso', ROJO);
    pano('frente', cx - r * 0.07, cx + r * 0.07, cy - r * 0.3, cy + r * 0.1, z - 0.025, 'liso', ROJO);
  };
  caja(5.75, 6.25, H0 + 0.3, H0 + 0.85, -0.07, 0.02, 'liso', ROJO);
  estrella(6.0, H0 + 0.57, -0.085, 0.42);

  // ---- Soffit joints and lights ----
  for (let i = 1; i < 7; i++) {
    caja(0.2, W - 0.2, H0 - 0.012, H0 + 0.02, i * D / 7 - 0.015, i * D / 7 + 0.015, 'liso', 0xc9c7c2);
  }
  for (const x of [1.5, 5.2]) for (const z of [2.2, 5.15, 8.1]) {
    caja(x - 0.25, x + 0.25, H0 - 0.05, H0 + 0.02, z - 0.25, z + 0.25, 'liso', 0xfafaf5);
  }

  // ---- Two pump islands, each with its column ----
  const CX = 2.95;
  for (const z of [2.5, 6.4]) {
    caja(0.9, 5.9, 0, 0.16, z - 0.55, z + 0.55, 'concreto', 0xb4b1a8);
    caja(0.88, 0.98, 0, 0.17, z - 0.56, z + 0.56, 'liso', 0xd8b02c);
    caja(5.82, 5.92, 0, 0.17, z - 0.56, z + 0.56, 'liso', 0xd8b02c);

    // column with base plate, capital and round-style red marker
    caja(CX - 0.17, CX + 0.17, 0.1, H0 + 0.05, z - 0.17, z + 0.17, 'liso', 0xb9bcbd);
    caja(CX - 0.21, CX + 0.21, 0.1, 0.95, z - 0.21, z + 0.21, 'liso', 0x9b9ea0);
    caja(CX - 0.25, CX + 0.25, H0 - 0.12, H0 + 0.02, z - 0.25, z + 0.25, 'metal', 0xa8abad);
    caja(CX - 0.42, CX - 0.15, 3.05, 3.32, z - 0.08, z + 0.08, 'liso', ROJO);
    caja(CX + 0.15, CX + 0.42, 3.05, 3.32, z - 0.08, z + 0.08, 'liso', ROJO);

    // red and white cabinets left of the column
    caja(1.15, 1.85, 0.1, 1.42, z - 0.32, z + 0.32, 'liso', ROJO);
    caja(1.95, 2.65, 0.1, 1.42, z - 0.32, z + 0.32, 'liso', ROJO);
    for (const [c, p] of [['frente', z - 0.335], ['fondo', z + 0.335]]) {
      pano(c, 1.22, 1.78, 0.75, 1.3, p, 'liso', BLANCO);
      pano(c, 2.02, 2.58, 0.4, 1.3, p, 'liso', BLANCO);
      pano(c, 2.1, 2.5, 0.55, 0.85, p + (c === 'frente' ? -0.01 : 0.01), 'liso', ROJO);
    }

    // main dispenser
    caja(3.4, 4.3, 0.1, 2.15, z - 0.28, z + 0.28, 'liso', 0xc9cbcc);
    caja(3.37, 4.33, 0.1, 0.95, z - 0.3, z + 0.3, 'liso', ROJO);
    caja(3.4, 3.5, 2.1, 2.5, z - 0.1, z + 0.1, 'metal', GRIS);
    caja(4.2, 4.3, 2.1, 2.5, z - 0.1, z + 0.1, 'metal', GRIS);
    ventana('frente', 3.52, 4.18, 1.5, 2.02, z - 0.28, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
    ventana('fondo', 3.52, 4.18, 1.5, 2.02, z + 0.28, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
    // nozzles and hoses
    for (let i = 0; i < 3; i++) {
      const x = 3.55 + i * 0.26;
      caja(x, x + 0.1, 1.08, 1.4, z - 0.36, z - 0.26, 'liso', 0x25252a);
      caja(x, x + 0.1, 1.08, 1.4, z + 0.26, z + 0.36, 'liso', 0x25252a);
      caja(x + 0.03, x + 0.07, 0.45, 1.1, z - 0.35, z - 0.29, 'liso', 0x18181b);
      caja(x + 0.03, x + 0.07, 0.45, 1.1, z + 0.29, z + 0.35, 'liso', 0x18181b);
    }
    // illuminated header, red with white end
    caja(3.2, 4.65, 2.45, 3.0, z - 0.2, z + 0.2, 'liso', ROJO);
    caja(4.3, 4.68, 2.43, 3.02, z - 0.21, z + 0.21, 'liso', BLANCO);
    aviso('frente', 3.25, 4.25, 2.52, 2.93, z - 0.215, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
    aviso('fondo', 3.25, 4.25, 2.52, 2.93, z + 0.215, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});

    // secondary white dispenser / product display
    caja(4.75, 5.4, 0.1, 1.5, z - 0.27, z + 0.27, 'liso', BLANCO);
    caja(4.73, 5.42, 1.4, 1.58, z - 0.29, z + 0.29, 'liso', ROJO);
    for (let i = 0; i < 3; i++) {
      const y = 0.32 + i * 0.35;
      pano('frente', 4.82, 5.33, y, y + 0.24, z - 0.285, 'liso', [0x55606a, 0xc9793a, 0x6a7078][i]);
      pano('fondo', 4.82, 5.33, y, y + 0.24, z + 0.285, 'liso', 0x6a7078);
    }
    // white bollards
    for (const x of [1.04, 5.62]) {
      caja(x - 0.06, x + 0.06, 0.1, 0.95, z - 0.45, z - 0.33, 'liso', BLANCO);
      caja(x - 0.065, x + 0.065, 0.65, 0.8, z - 0.455, z - 0.325, 'liso', ROJO);
    }
  }

  // ---- Low service building at the rear, under the canopy ----
  const Z = 8.75, HB = 3.3;
  caja(0.1, W - 0.1, 0, HB, Z, D - 0.1, 'concreto', CREMA);
  caja(0.05, W - 0.05, HB - 0.08, HB + 0.08, Z - 0.06, D - 0.05, 'concreto', 0xaaa79e);
  // rear wall rising from the service building into the canopy slab (joins both volumes)
  caja(0.3, W - 0.3, HB - 0.1, H0 + 0.1, D - 0.4, D - 0.18, 'concreto', CREMA);
  caja(0.1, W - 0.1, 2.4, 3.05, Z - 0.12, Z + 0.05, 'liso', OSC);
  aviso('frente', 0.35, 3.0, 2.48, 2.97, Z - 0.135, 'MONTALLANTAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 3.6, 6.55, 2.48, 2.97, Z - 0.135, 'SERVITECA', {fondo: 0x1f1e24, tinta: 0xffffff});
  // shopfront glazing and door
  ventana('frente', 0.35, 2.75, 0.55, 2.3, Z, {vidrio: VID, marco: 0x5a5c60, nx: 3});
  ventana('frente', 2.95, 3.95, 0.05, 2.3, Z, {vidrio: VID, marco: 0x3b3c42, nx: 2});
  ventana('frente', 4.15, 6.55, 0.55, 2.3, Z, {vidrio: 0x2f5a48, marco: 0x5a5c60, nx: 3});
  aviso('frente', 4.35, 6.35, 0.1, 0.48, Z - 0.02, 'LUBRICANTES', {fondo: 0x2f8a5a, tinta: 0xffffff});
  pano('frente', 0.35, 2.75, 0.08, 0.48, Z - 0.02, 'liso', ROJO);
  // plain sides and rear with modest openings
  for (const [c, p] of [['izq', 0.085], ['der', W - 0.085]]) {
    pano(c, Z + 0.02, D - 0.12, 0, 0.35, p, 'liso', GRIS);
  }
  rejilla(0.7, W - 0.7, 1.9, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.1, {vidrio: VID, marco: 0x5a5c60, nx: 2, saliente: 0.04});
  }, {margenX: 0.3, margenY: 0});
  pano('fondo', 0.12, W - 0.12, 0, 0.35, D - 0.085, 'liso', GRIS);
}
