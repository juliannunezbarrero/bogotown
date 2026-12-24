export const medidas = { ancho: 12, fondo: 10.1, alto: 11.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242528, MURO = 0x303135, MURO2 = 0x3a3b3f, GRIS = 0x9b9ea0, GRIS2 = 0x868a8d;
  const PANEL = 0x292c31, BLANCO = 0xd4d5d3, METAL = 0x17181a, ORO = 0xd6a83c;

  // ---------- MAIN VOLUMES ----------
  caja(0, 5.7, 0, 7.1, 3, 10.1, 'liso', MURO);
  caja(5.7, 10.6, 0, 8.4, 2, 10.1, 'liso', MURO);
  caja(10.6, 12, 0, 11, 0.3, 10.1, 'liso', PANEL);

  // roofs and copings
  techo(0.15, 5.7, 3.2, 9.95, 7.11, 'concreto', 0x55565a);
  techo(5.85, 10.6, 2.2, 9.95, 8.41, 'concreto', 0x55565a);
  caja(0, 5.7, 7.1, 7.3, 3, 3.18, 'liso', MURO2);
  caja(0, 0.16, 7.1, 7.3, 3.18, 10.1, 'liso', MURO2);
  caja(0.16, 5.7, 7.1, 7.3, 9.94, 10.1, 'liso', MURO2);
  caja(5.7, 5.86, 8.4, 8.6, 2, 10.1, 'liso', MURO2);
  caja(5.86, 10.6, 8.4, 8.6, 9.94, 10.1, 'liso', MURO2);

  // ---------- UPPER LEFT, RECESSED ----------
  caja(3.5, 5.7, 7.3, 7.65, 3, 3.3, 'liso', MURO);
  pano('frente', 4.05, 4.3, 7.2, 7.48, 2.985, 'liso', 0xc9ced2);
  ventana('frente', 2.75, 3.65, 5.3, 6.15, 3, {vidrio: 0x59656c, marco: METAL, nx: 2});
  ventana('frente', 3.85, 4.95, 5.3, 6.15, 3, {vidrio: 0x59656c, marco: METAL, nx: 2});
  caja(0, 5.7, 6.45, 6.53, 2.95, 3, 'liso', NEGRO);
  for (let i = 0; i < 9; i++) {
    const y = 0.9 + i * 0.58;
    pano('frente', 0.05, 1.88, y, y + 0.03, 2.985, 'liso', 0x6b6d70);
  }

  // ---------- UPPER RIGHT, OTRO TRAGO ----------
  caja(5.7, 10.6, 6.85, 8.6, 1.82, 2, 'liso', MURO2);
  for (let i = 1; i < 10; i++) {
    pano('frente', 5.72, 9.75, 6.85 + i * 0.17, 6.87 + i * 0.17, 1.81, 'liso', 0x292a2d);
  }
  caja(9.8, 10.6, 6.9, 8.6, 1.74, 1.82, 'liso', 0x333438);
  caja(5.7, 6.1, 5.1, 6.85, 1.85, 2, 'liso', MURO);
  caja(9.85, 10.6, 5.1, 6.6, 1.85, 2, 'liso', MURO);
  for (let i = 0; i < 4; i++) {
    pano('frente', 9.9, 10.55, 6.63 + i * 0.055, 6.655 + i * 0.055, 1.98, 'metal', 0x6a6c6e);
  }
  pano('frente', 6.1, 9.85, 6.28, 6.85, 1.97, 'liso', 0xb9bdba);
  ventana('frente', 6.1, 9.85, 5.12, 6.28, 2, {vidrio: 0x14347e, marco: METAL, grosor: 0.05});
  pano('frente', 6.9, 9.2, 5.16, 6.2, 1.93, 'liso', 0x173b9c);
  aviso('frente', 7.0, 9.1, 5.42, 5.86, 1.915, 'Otro Trago', {fondo: 0x173b9c, tinta: 0xe9e63a});
  aviso('frente', 7.6, 8.5, 5.18, 5.4, 1.915, 'BAR', {fondo: 0x173b9c, tinta: 0xd9a0e8});
  const copa = (cx, y, s, z) => {
    cuad([cx, y, z], [cx - 0.55 * s, y + 0.34 * s, z], [cx - 0.4 * s, y + 0.36 * s, z], [cx + 0.05 * s, y, z], 'liso', 0xe4d63c);
    cuad([cx, y, z], [cx + 0.55 * s, y + 0.34 * s, z], [cx + 0.4 * s, y + 0.36 * s, z], [cx - 0.05 * s, y, z], 'liso', 0xe4d63c);
    cuad([cx, y, z], [cx - 0.25 * s, y + 0.3 * s, z], [cx, y + 0.22 * s, z], [cx + 0.25 * s, y + 0.3 * s, z], 'liso', 0xd98a4a);
  };
  copa(8.05, 5.86, 0.9, 1.91);

  // ---------- GROUND FLOOR SHOPFRONT ----------
  caja(1.9, 10.6, 0, 3.3, 0.1, 3, 'liso', NEGRO);
  caja(1.9, 10.6, 3.3, 5.1, 1, 3, 'liso', 0x111113);
  caja(1.9, 10.6, 5.0, 5.12, 0.05, 3, 'metal', 0x3c3e41);
  caja(1.9, 10.6, 0, 0.16, 0, 0.1, 'concreto', 0x5b5c5d);
  const vid = 0x4a5254;
  ventana('frente', 2.0, 4.55, 0.16, 3.25, 0.1, {vidrio: vid, marco: METAL, grosor: 0.05});
  ventana('frente', 4.55, 6.2, 0.16, 3.25, 0.1, {vidrio: vid, marco: 0x5a5548, grosor: 0.05});
  ventana('frente', 6.2, 7.85, 0.16, 3.25, 0.1, {vidrio: vid, marco: 0x5a5548, grosor: 0.05});
  ventana('frente', 7.85, 10.5, 0.16, 3.25, 0.1, {vidrio: vid, marco: METAL, grosor: 0.05});
  ventana('izq', 0.2, 2.9, 0.16, 3.25, 1.9, {vidrio: vid, marco: METAL, nx: 2});
  caja(6.05, 6.1, 1.2, 1.75, -0.03, 0.1, 'metal', 0xb9b3a0);
  caja(6.3, 6.35, 1.2, 1.75, -0.03, 0.1, 'metal', 0xb9b3a0);
  // light metal canopy edge
  caja(1.7, 10.6, 3.3, 3.43, -0.3, 1, 'metal', 0xa5a8a8);
  // small sloping awning on the left
  inclinado(2.0, 4.0, 3.44, -0.2, 4.05, 1, 'metal', 0x77797a);
  // frame posts
  caja(1.9, 2.02, 0, 5.2, 0.0, 0.12, 'metal', METAL);
  caja(10.48, 10.6, 0, 5.2, 0.0, 0.12, 'metal', METAL);
  // floodlight brackets
  caja(9.8, 10.45, 3.43, 3.95, 0.35, 0.42, 'metal', 0x8d9192);
  caja(9.88, 10.37, 3.5, 3.88, 0.33, 0.35, 'liso', 0x252729);

  // timber sign board
  caja(2.25, 10.5, 4.05, 5.3, -0.08, 0.1, 'liso', 0x39443f);
  const tablas = [0x4c5851, 0x3b4b47, 0x57574a, 0x40524e, 0x4d4a3e, 0x36423f];
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 4; k++) {
      const a = 2.3 + k * 2.04;
      pano('frente', a, a + 2.03, 4.09 + i * 0.196, 4.27 + i * 0.196, -0.09, 'liso', tablas[(i + k * 2) % 6]);
    }
  }
  caja(5.6, 7.4, 4.0, 5.32, -0.13, -0.08, 'liso', 0x35303d);
  // pink neon frame
  pano('frente', 6.0, 7.0, 5.03, 5.06, -0.145, 'liso', 0xc25bd0);
  pano('frente', 6.0, 6.03, 4.08, 5.06, -0.145, 'liso', 0xc25bd0);
  pano('frente', 6.97, 7.0, 4.08, 5.06, -0.145, 'liso', 0xc25bd0);
  copa(6.5, 4.8, 1.1, -0.15);
  aviso('frente', 5.75, 7.25, 4.36, 4.78, -0.155, 'Otro Trago', {fondo: 0x35303d, tinta: 0xf0e23c});
  aviso('frente', 6.15, 6.85, 4.09, 4.32, -0.155, 'BAR', {fondo: 0x35303d, tinta: 0xc25bd0});
  aviso('frente', 7.5, 8.05, 4.18, 4.5, -0.1, 'Bar', {fondo: 0x40524e, tinta: 0xd8dcd6});
  // white lamp above the sign
  caja(6.35, 6.7, 5.3, 5.52, -0.05, 0.08, 'liso', 0xc9cbc6);

  // ---------- FREESTANDING-LOOKING ARCH ----------
  const z0 = 1.05, z1 = 1.8, cx = 2.6, r = 1.45, ys = 6.5, top = 9.05;
  caja(0.45, 0.92, 0, 6.2, 1.2, 1.65, 'concreto', GRIS);
  caja(4.28, 4.75, 5.1, 6.2, 1.2, 1.65, 'concreto', GRIS);
  caja(0.38, 0.99, 0, 0.75, 1.13, 1.72, 'concreto', GRIS2);
  for (const c of [0.685, 4.515]) {
    caja(c - 0.36, c + 0.36, 6.12, 6.3, 1.1, 1.75, 'concreto', GRIS2);
    caja(c - 0.47, c + 0.47, 6.3, 6.5, 1.03, 1.82, 'concreto', GRIS);
    caja(c - 0.07, c + 0.07, 5.95, 6.1, 1.6, 3, 'metal', 0x4a4c4f);
  }
  caja(0.2, cx - r, ys, top, z0, z1, 'concreto', GRIS);
  caja(cx + r, 5.0, ys, top, z0, z1, 'concreto', GRIS);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = cx + r * Math.cos(t0), ya = ys + r * Math.sin(t0);
    const xb = cx + r * Math.cos(t1), yb = ys + r * Math.sin(t1);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, top, z0], [xa, top, z0], 'concreto', GRIS);
    cuad([xa, ya, z1], [xb, yb, z1], [xb, top, z1], [xa, top, z1], 'concreto', GRIS);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'concreto', GRIS2);
    // archivolt
    const R = r + 0.2;
    cuad([xa, ya, z0 - 0.025], [xb, yb, z0 - 0.025],
      [cx + R * Math.cos(t1), ys + R * Math.sin(t1), z0 - 0.025],
      [cx + R * Math.cos(t0), ys + R * Math.sin(t0), z0 - 0.025], 'concreto', 0xaaadae);
  }
  caja(0.12, 5.08, top - 0.02, top + 0.15, z0 - 0.08, z1 + 0.08, 'concreto', GRIS2);
  for (let i = 0; i < 5; i++) {
    pano('frente', 0.22, 4.98, 8.2 + i * 0.16, 8.212 + i * 0.16, z0 - 0.01, 'liso', 0x85898b);
  }

  // ---------- LEFT ENTRY: STEPS AND RAILING ----------
  for (let i = 0; i < 5; i++) {
    caja(0, 1.9, 0, 0.16 * (i + 1), 0.35 + i * 0.35, 3, 'ladrillo', 0x74584a);
  }
  ventana('frente', 0.95, 1.75, 0.82, 2.95, 3, {vidrio: 0x30363a, marco: METAL});
  const barra = (xa, ya, xb, yb) => cuad([xa, ya, 0.08], [xb, yb, 0.08], [xb, yb + 0.05, 0.08], [xa, ya + 0.05, 0.08], 'metal', METAL);
  caja(0.95, 1.9, 1.2, 1.27, 0.05, 0.11, 'metal', METAL);
  caja(0.95, 1.9, 0.12, 0.18, 0.05, 0.11, 'metal', METAL);
  caja(0.95, 1.01, 0, 1.27, 0.05, 0.11, 'metal', METAL);
  caja(1.4, 1.46, 0, 1.27, 0.05, 0.11, 'metal', METAL);
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      const a = 0.98 + i * 0.45, b = 0.15 + j * 0.52;
      barra(a, b, a + 0.45, b + 0.52);
      barra(a, b + 0.52, a + 0.45, b);
    }
  }

  // ---------- RIGHT TOWER WITH MEDALLIONS ----------
  caja(10.6, 12, 5.05, 11, 0.2, 0.3, 'liso', PANEL);
  caja(10.6, 12, 10.98, 11.08, 0.18, 10.1, 'metal', 0x3b3d40);
  caja(10.7, 11.6, 0, 4.3, 0.12, 0.3, 'liso', 0x414347);
  pano('frente', 11.62, 12, 0, 4.1, 0.28, 'liso', 0x141614);
  for (let i = 0; i < 8; i++) {
    caja(11.62, 11.74, i * 0.5, i * 0.5 + 0.42, 0.2, 0.3, 'liso', i % 2 ? 0x3f6a2c : 0x4e7d35);
  }
  aviso('frente', 10.8, 11.5, 2.8, 3.02, 0.105, 'Exotik', {fondo: 0x414347, tinta: 0xc9cbcb});
  // end of the marbled stone canopy
  cuad([10.75, 4.2, -0.1], [12, 4.2, -0.1], [12, 5.05, -0.1], [11.5, 4.8, -0.1], 'concreto', 0x7b7065);
  cuad([10.75, 4.2, -0.1], [11.5, 4.8, -0.1], [11.5, 4.8, 0.3], [10.75, 4.2, 0.3], 'concreto', 0x6d635a);
  cuad([11.5, 4.8, -0.1], [12, 5.05, -0.1], [12, 5.05, 0.3], [11.5, 4.8, 0.3], 'concreto', 0x6d635a);
  cuad([10.75, 4.2, -0.1], [12, 4.2, -0.1], [12, 4.2, 0.3], [10.75, 4.2, 0.3], 'concreto', 0x4b443e);
  // panel seams
  pano('frente', 11.3, 11.315, 5.05, 11, 0.19, 'liso', 0x15171a);
  for (let i = 1; i < 4; i++) {
    pano('frente', 10.6, 12, 5.05 + i * 1.48, 5.065 + i * 1.48, 0.19, 'liso', 0x15171a);
  }
  const medallon = (mx, my, R) => {
    const n = 12, za = 0.18, zb = 0.172;
    const P = (q, k, z) => [mx + q * Math.cos(k * 2 * Math.PI / n), my + q * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k++) {
      cuad(P(R, k, za), P(R, k + 1, za), P(R * 0.86, k + 1, za), P(R * 0.86, k, za), 'liso', BLANCO);
      cuad(P(R * 0.58, k, za), P(R * 0.58, k + 1, za), P(R * 0.44, k + 1, za), P(R * 0.44, k, za), 'liso', BLANCO);
      // petals linking both rings
      cuad(P(R * 0.88, k, zb), P(R * 0.7, k + 0.35, zb), P(R * 0.5, k, zb), P(R * 0.7, k - 0.35, zb), 'liso', BLANCO);
    }
    for (let k = 0; k < 6; k++) {
      cuad(P(R * 0.46, k * 2, zb), P(R * 0.22, k * 2 + 0.8, zb), P(0, 0, zb), P(R * 0.22, k * 2 - 0.8, zb), 'liso', BLANCO);
    }
  };
  for (let i = 0; i < 8; i++) medallon(10.96, 5.42 + i * 0.735, 0.32);
  medallon(11.65, 5.42, 0.32);
  medallon(11.65, 5.42 + 7 * 0.735, 0.32);

  // NEXXUS lettering on the exposed left side
  caja(10.52, 10.6, 9.45, 10.95, 1.2, 9.9, 'liso', 0x34363a);
  aviso('izq', 1.9, 9.2, 9.6, 10.8, 10.505, 'NEXXUS', {fondo: 0x34363a, tinta: ORO});
  for (const z of [1.45, 9.5]) {
    for (let i = 0; i < 5; i++) {
      const y = 9.65 + i * 0.22;
      cuad([10.5, y, z], [10.5, y + 0.11, z + 0.13], [10.5, y + 0.22, z], [10.5, y + 0.11, z - 0.13], 'liso', ORO);
    }
  }
  // light metal roofs over the tower
  caja(10.45, 12, 11.08, 11.2, 1.6, 4.6, 'metal', 0x2f3133);
  caja(10.45, 12, 11.08, 11.2, 6.2, 9.2, 'metal', 0x2f3133);
  inclinado(10.45, 12, 11.2, 1.6, 11.33, 4.6, 'metal', 0x4a4c4e);
  inclinado(10.45, 12, 11.2, 6.2, 11.33, 9.2, 'metal', 0x4a4c4e);

  // ---------- ROOFTOP EQUIPMENT ----------
  caja(7.2, 8.3, 8.4, 9.0, 6.5, 7.4, 'metal', 0x8b8f91);
  caja(2.4, 2.7, 7.1, 8.3, 7.6, 7.9, 'metal', 0xa3a7a8);
  caja(2.3, 2.8, 8.3, 8.42, 7.5, 8.0, 'metal', 0x8b8f91);

  // ---------- INFERRED BACK ----------
  rejilla(0.6, 10.2, 4.3, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.2, 10.1, {vidrio: 0x4c565c, marco: METAL, nx: 2, saliente: 0});
  }, {margenX: 0.5, margenY: 0});
}
