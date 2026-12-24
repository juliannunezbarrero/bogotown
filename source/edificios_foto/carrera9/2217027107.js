export const medidas = { ancho: 26, fondo: 78.3, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5946, BR2 = 0x7d4c3c, BRD = 0x6b4236;
  const VERDE = 0x3c6b50, OSC = 0x23292b, SETO = 0x1b2a1f, MARCO = 0xd5d5cf;
  const VID = 0x5d6b73;

  // common paved base
  caja(0, 26, 0, 0.08, 0, 78.3, 'concreto', 0x8b8780);

  // ---------- gabled brick blocks (ridge runs along the depth) ----------
  function casa(x0, x1, xp, z0, z1, eL, eR, pk, mods, puertaIzq){
    const b = Math.min(eL, eR) - 0.5;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', BR);
    pano('izq', z0, z1, b, eL, x0, 'ladrillo', BR);
    pano('der', z0, z1, b, eR, x1, 'ladrillo', BR);
    for (const z of [z0, z1]) {
      cuad([x0, b, z], [xp, b, z], [xp, pk, z], [x0, eL, z], 'ladrillo', BR);
      cuad([xp, b, z], [x1, b, z], [x1, eR, z], [xp, pk, z], 'ladrillo', BR);
    }
    // green roof with small side eaves
    const o = 0.2;
    const sL = (pk - eL) / (xp - x0), sR = (pk - eR) / (x1 - xp);
    const yl = eL - sL * o + 0.03, yr = eR - sR * o + 0.03, yp = pk + 0.03;
    cuad([x0 - o, yl, z0], [xp, yp, z0], [xp, yp, z1], [x0 - o, yl, z1], 'metal', VERDE);
    cuad([xp, yp, z0], [x1 + o, yr, z0], [x1 + o, yr, z1], [xp, yp, z1], 'metal', VERDE);
    // gutters
    caja(x0 - o, x0, yl - 0.14, yl, z0 + 0.05, z1 - 0.05, 'metal', VERDE);
    caja(x1, x1 + o, yr - 0.14, yr, z0 + 0.05, z1 - 0.05, 'metal', VERDE);
    // dark brick coping along the gable edges
    for (const z of [z0 - 0.03, z1 + 0.03]) {
      cuad([x0, eL - 0.13, z], [xp, pk - 0.13, z], [xp, pk + 0.04, z], [x0, eL + 0.04, z], 'ladrillo', BRD);
      cuad([xp, pk - 0.13, z], [x1, eR - 0.13, z], [x1, eR + 0.04, z], [xp, pk + 0.04, z], 'ladrillo', BRD);
    }
    // repeated house modules on the long sides
    const m = (z1 - z0) / mods;
    for (let i = 0; i < mods; i++) {
      const a = z0 + i * m;
      for (const lado of ['izq', 'der']) {
        const p = lado === 'izq' ? x0 : x1;
        const entrada = (lado === 'izq') === puertaIzq;
        ventana(lado, a + m * 0.5, a + m * 0.5 + 1.7, 3.5, 4.8, p, {vidrio: VID, marco: MARCO, nx: 2});
        ventana(lado, a + m * 0.5, a + m * 0.5 + 1.7, 5.9, 6.9, p, {vidrio: VID, marco: MARCO, nx: 2});
        ventana(lado, a + m * 0.5, a + m * 0.5 + 1.7, 0.9, 2.2, p, {vidrio: VID, marco: MARCO, nx: 2});
        if (entrada) {
          const q = lado === 'izq' ? p - 0.03 : p + 0.03;
          pano(lado, a + 0.8, a + 1.75, 0.08, 2.2, q, 'liso', 0x4a3327);
          if (lado === 'izq') caja(p - 0.7, p, 2.35, 2.47, a + 0.6, a + 1.95, 'metal', VERDE);
          else caja(p, p + 0.7, 2.35, 2.47, a + 0.6, a + 1.95, 'metal', VERDE);
        }
      }
      // chimney on alternate modules
      if (i % 2 === 1) {
        caja(xp + 0.5, xp + 1.3, b - 0.1, 10.1, a + 0.2, a + 0.9, 'ladrillo', BR2);
        caja(xp + 0.42, xp + 1.38, 10.1, 10.22, a + 0.12, a + 0.98, 'concreto', 0x8d857b);
      }
    }
  }

  // left row: the large gable seen behind the wall
  casa(2.2, 13.1, 9.2, 5.5, 36, 7.9, 7.5, 9.5, 5, false);
  casa(2.2, 13.1, 9.2, 42, 75, 7.9, 7.5, 9.5, 5, false);
  // right row: second gable, set further back
  casa(17.9, 25.5, 21.6, 17, 43, 8.2, 8.1, 9.5, 4, true);
  casa(17.9, 25.5, 21.6, 49, 75, 8.2, 8.1, 9.5, 4, true);

  // gable windows, front block
  const wo = {vidrio: VID, marco: MARCO, grosor: 0.06};
  ventana('frente', 10.05, 10.85, 3.45, 4.85, 5.5, wo);
  ventana('frente', 10.05, 10.75, 6.1, 6.95, 5.5, wo);
  ventana('frente', 2.75, 3.35, 3.6, 4.8, 5.5, wo);
  ventana('frente', 5.2, 7.2, 0.5, 2.3, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 9.4, 11.4, 0.5, 2.3, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
  for (const x of [10.05, 2.7]) caja(x - 0.05, x + 0.9, 3.33, 3.43, 5.42, 5.5, 'ladrillo', BRD);

  // gable windows, right block
  for (const x of [18.8, 23.1]) {
    ventana('frente', x, x + 1.4, 3.5, 4.8, 17, {vidrio: VID, marco: 0x3a3f42, nx: 2});
    ventana('frente', x, x + 1.4, 5.9, 7.0, 17, {vidrio: VID, marco: 0x3a3f42, nx: 2});
    ventana('frente', x, x + 1.4, 0.8, 2.3, 17, {vidrio: VID, marco: 0x3a3f42, nx: 2});
  }
  // rear gable windows
  for (const x of [4.2, 10.2, 19, 23]) {
    ventana('fondo', x, x + 1.2, 3.5, 4.8, 75, {vidrio: VID, marco: MARCO});
    ventana('fondo', x, x + 1.2, 5.9, 6.9, 75, {vidrio: VID, marco: MARCO});
  }

  // light carport roof behind the right part of the wall
  caja(15, 25.4, 2.65, 2.8, 1.6, 6.6, 'metal', 0xa9adad);
  for (const x of [15.1, 18.5, 21.9, 25.2])
    for (const z of [1.7, 6.4]) caja(x, x + 0.12, 0, 2.65, z, z + 0.12, 'metal', OSC);

  // ---------- street boundary ----------
  const H = 2.7;
  // left stretch: hedge behind dark green mesh on a brick plinth
  caja(0, 4.6, 0, 0.32, 0, 0.3, 'ladrillo', BR);
  caja(0, 4.6, 0.32, 2.45, 0.1, 0.8, 'liso', SETO);
  for (const y of [0.9, 1.85, 2.4]) caja(0, 4.6, y, y + 0.07, 0.03, 0.1, 'metal', 0x16302a);
  for (const x of [0, 1.5, 3.0]) caja(x, x + 0.07, 0.32, 2.5, 0.02, 0.1, 'metal', 0x16302a);
  baranda('frente', 0, 4.6, 2.45, 0.14, {alto: 0.4, color: OSC, cada: 0.17});

  // graffiti wall, two stretches
  caja(4.6, 14.6, 0, H, 0, 0.25, 'ladrillo', BR);
  caja(4.6, 14.6, H, H + 0.07, -0.03, 0.28, 'ladrillo', BR2);
  caja(14.6, 25, 0, H, 0, 0.25, 'ladrillo', BR2);
  caja(14.6, 25, H, H + 0.14, -0.08, 0.32, 'metal', OSC);
  caja(4.55, 4.95, 0, H + 0.07, -0.05, 0.35, 'ladrillo', BR);
  caja(14.45, 14.8, 0, H + 0.14, -0.06, 0.35, 'ladrillo', BRD);
  baranda('frente', 4.6, 14.6, H + 0.07, 0.12, {alto: 0.85, color: OSC, cada: 0.17});
  baranda('frente', 14.6, 25, H + 0.14, 0.12, {alto: 0.95, color: OSC, cada: 0.17});
  for (let x = 15.6; x < 25; x += 1.9) caja(x, x + 0.08, H - 0.25, H + 1.12, -0.06, 0.06, 'metal', OSC);
  // right end hedge
  caja(25, 26, 0, 2.5, 0.05, 0.9, 'liso', SETO);
  baranda('frente', 25, 26, 2.5, 0.14, {alto: 0.4, color: OSC, cada: 0.17});

  // graffiti
  const g = -0.025;
  aviso('frente', 5.5, 8.7, 0.65, 2.1, g, 'PSKTL', {fondo: BR, tinta: 0xc9b9cc});
  aviso('frente', 8.85, 10.9, 0.8, 2.2, g, 'WOKE', {fondo: BR, tinta: 0x4f93ae});
  aviso('frente', 11, 12.2, 0.8, 2.0, g, 'DUGO', {fondo: BR, tinta: 0xb9b2b0});
  aviso('frente', 12.7, 14.4, 0.9, 2.2, g, 'CBW', {fondo: BR, tinta: 0xc79a2c});
  pano('frente', 15.0, 15.5, 0.85, 2.05, g, 'liso', 0x27436f);
  pano('frente', 15.12, 15.38, 1.5, 1.75, g - 0.015, 'liso', 0x6fa3d8);
  aviso('frente', 15.65, 16.45, 1.1, 2.0, g, 'OO', {fondo: BR2, tinta: 0xb58a8c});
  aviso('frente', 16.55, 18.35, 0.6, 2.2, g, 'OWA', {fondo: 0x3a3b3f, tinta: 0xa9abad});
  aviso('frente', 18.6, 20.8, 0.6, 2.2, g, 'CREEK', {fondo: 0x54716a, tinta: 0xc3cbc2});
  aviso('frente', 20.95, 21.8, 0.7, 1.7, g, 'oOo', {fondo: BR2, tinta: 0x7fb3a4});
  aviso('frente', 21.95, 23.5, 1.65, 2.5, g, 'SRY', {fondo: BR2, tinta: 0x86b09f});
  aviso('frente', 22.9, 24.8, 0.8, 1.6, g, 'MOZ', {fondo: BR2, tinta: 0xa8b2b4});

  // small service niches and wall lights
  caja(22.05, 22.7, 0.08, 0.8, -0.05, 0.02, 'concreto', 0x77695d);
  pano('frente', 22.15, 22.6, 0.14, 0.68, -0.065, 'liso', 0x17181a);
  pano('frente', 12.35, 12.65, 0.3, 0.75, g, 'metal', 0x24211f);
  for (const x of [7.8, 10.8]) caja(x, x + 0.2, 2.4, 2.5, -0.18, 0, 'liso', 0xdedfdd);

  // ---------- side and rear boundaries ----------
  const n = 12, paso = 77.2 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.9 + i * paso, b = a + paso;
    for (const x of [0, 25.75]) {
      caja(x, x + 0.25, 0, 0.35, a, b, 'ladrillo', BR);
      caja(x + 0.04, x + 0.21, 0.35, 2.3, a, b, 'liso', SETO);
      caja(x, x + 0.25, 0.35, 2.55, a, a + 0.45, 'ladrillo', BR);
    }
  }
  caja(0, 26, 0, 2.6, 78.05, 78.3, 'ladrillo', BR2);
}
