export const medidas = { ancho: 7.0, fondo: 6.4, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0;
  const BLANCO = 0xdedcd5, BLANCO2 = 0xd2d0c8, MADERA = 0x6f3a22, MADERA2 = 0x653319;
  const OSCURO = 0x33251f, NEGRO = 0x1c1d1d, MORTERO = 0xaaa396;
  const ZC = 2.2;          // plane of the set-back two-storey house
  const ZB = 6.15;         // back wall

  // Barrel tiles, from the low edge (zA,yA) to the high edge (zB,yB)
  const tejas = (n, zA, yA, zB, yB, filas, h, cols, tapa) => {
    const w = W / n;
    for (let i = 0; i < n; i++) {
      const x0 = i * w + 0.015, x3 = (i + 1) * w - 0.015;
      const x1 = x0 + w * 0.24, x2 = x3 - w * 0.24;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
        const ya = yA + (yB - yA) * t0, yb = yA + (yB - yA) * t1;
        const c = cols[(i * 7 + j * 11 + ((i * j) % 3)) % cols.length];
        const ha = h + 0.03, hb = h;
        cuad([x0, ya, za], [x1, ya + ha, za], [x1, yb + hb, zb], [x0, yb, zb], 'liso', c);
        cuad([x1, ya + ha, za], [x2, ya + ha, za], [x2, yb + hb, zb], [x1, yb + hb, zb], 'liso', c);
        cuad([x2, ya + ha, za], [x3, ya, za], [x3, yb, zb], [x2, yb + hb, zb], 'liso', c);
        if (tapa) cuad([x0, ya, za], [x3, ya, za], [x2, ya + ha, za], [x1, ya + ha, za], 'liso', 0x5b4033);
      }
    }
  };
  const TEJA_BAJA = [0xb07a58, 0xa06a4b, 0xbb8763, 0x94644a, 0xa9775a];
  const TEJA_ALTA = [0xa9694f, 0x9c5f48, 0xb47659, 0x91573f, 0xa56e56];

  // ===== MAIN TWO-STOREY HOUSE =====
  caja(0, W, 0, 4.9, ZC, ZB, 'concreto', BLANCO);
  for (const x of [0, W]) {
    cuad([x, 4.88, ZC], [x, 5.83, 4.3], [x, 4.99, ZB], [x, 4.88, ZB], 'concreto', BLANCO2);
  }
  pano('fondo', 0, W, 4.88, 4.98, ZB, 'concreto', BLANCO);

  // Main gable roof
  cuad([0, 4.72, 1.8], [W, 4.72, 1.8], [W, 5.85, 4.3], [0, 5.85, 4.3], 'liso', 0x6b4435);
  cuad([0, 5.85, 4.3], [W, 5.85, 4.3], [W, 4.9, 6.4], [0, 4.9, 6.4], 'liso', 0x6b4435);
  tejas(30, 1.8, 4.72, 4.3, 5.85, 8, 0.065, TEJA_ALTA, true);
  tejas(30, 6.4, 4.9, 4.3, 5.85, 3, 0.065, TEJA_ALTA, true);
  caja(0, W, 5.82, 5.97, 4.2, 4.4, 'liso', 0xa0644c);
  // Eaves
  caja(0, W, 4.62, 4.74, 1.82, ZC, 'liso', 0x4a332a);
  caja(0, W, 4.8, 4.92, ZB, 6.38, 'liso', 0x4a332a);

  // Upper storey windows
  ventana('frente', 0.4, 1.55, 3.35, 4.4, ZC, {vidrio: 0xa9aaa2, marco: 0x4a2f24, nx: 2, ny: 1});
  for (let k = 1; k < 8; k++) {
    caja(0.48, 0.94, 3.36 + k * 0.12, 3.38 + k * 0.12, ZC - 0.03, ZC, 'liso', 0xc6c5bb);
  }
  for (let k = 1; k < 4; k++) {
    caja(1.0, 1.5, 3.36 + k * 0.25, 3.39 + k * 0.25, ZC - 0.04, ZC, 'liso', 0x4a2f24);
  }
  caja(1.23, 1.26, 3.38, 4.38, ZC - 0.04, ZC, 'liso', 0x4a2f24);

  ventana('frente', 3.2, 4.4, 3.35, 4.4, ZC, {vidrio: 0x7f817c, marco: 0x3a2a24, nx: 3, ny: 1});
  for (let k = 1; k < 4; k++) {
    caja(3.25, 3.6, 3.36 + k * 0.25, 3.39 + k * 0.25, ZC - 0.04, ZC, 'liso', 0x3a2a24);
  }

  // Dark timber bay window on the right
  caja(5.2, 6.95, 3.12, 4.64, 1.95, ZC, 'liso', 0x3d2a23);
  ventana('frente', 5.28, 5.68, 3.35, 4.45, 1.95, {vidrio: 0x565b5b, marco: 0x4a3027, nx: 2, ny: 4, grosor: 0.05});
  ventana('frente', 5.7, 6.88, 3.35, 4.45, 1.95, {vidrio: 0x858a89, marco: 0x4a3027, nx: 2, ny: 1, grosor: 0.05});

  // Downpipe
  caja(4.85, 4.93, 3.0, 4.66, ZC - 0.08, ZC, 'liso', 0xcfcdc6);

  // Chimney
  caja(3.5, 4.1, 5.0, 6.28, 2.9, 3.4, 'concreto', BLANCO);
  pano('frente', 3.6, 3.76, 6.08, 6.22, 2.89, 'liso', NEGRO);
  pano('frente', 3.84, 4.0, 6.08, 6.22, 2.89, 'liso', NEGRO);
  pano('izq', 3.0, 3.3, 6.08, 6.22, 3.49, 'liso', NEGRO);
  pano('der', 3.0, 3.3, 6.08, 6.22, 4.11, 'liso', NEGRO);
  caja(3.44, 4.16, 6.28, 6.34, 2.84, 3.46, 'liso', 0x8f5f49);
  for (let k = 0; k < 4; k++) {
    caja(3.46 + k * 0.175, 3.6 + k * 0.175, 6.34, 6.41, 2.84, 3.46, 'liso', TEJA_ALTA[k]);
  }

  // TV antenna
  caja(2.9, 2.93, 5.8, 7.2, 4.28, 4.31, 'metal', 0x55585a);
  caja(2.5, 3.33, 6.5, 6.52, 4.285, 4.305, 'metal', 0x55585a);
  for (let k = 0; k < 5; k++) {
    caja(2.52 + k * 0.19, 2.54 + k * 0.19, 6.42, 6.6, 4.285, 4.305, 'metal', 0x55585a);
  }

  // House ground floor, glimpsed through the gate
  ventana('frente', 0.9, 2.5, 0.8, 2.1, ZC, {vidrio: 0x5c6463, marco: 0x4a2f24, nx: 3, ny: 2});
  caja(3.2, 4.1, 0, 2.1, ZC - 0.05, ZC, 'liso', 0x55301f);

  // ===== STREET FRONT =====
  caja(0, W, 0, 0.04, 0, ZC, 'concreto', 0x77736b);
  // Left pillar and party wall
  caja(0, 0.6, 0, 2.6, 0, 0.9, 'concreto', BLANCO);
  caja(0, 0.12, 0, 2.6, 0.9, ZC, 'concreto', BLANCO2);
  // Small dark niche on the pillar's side
  pano('der', 0.3, 0.5, 1.5, 2.15, 0.605, 'liso', OSCURO);

  // Right volume with rough white stucco
  caja(4.6, W, 0, 2.6, 0, ZC, 'concreto', BLANCO);
  // Shallow hand-trowelled relief
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < 8; i++) {
      const x = 4.68 + i * 0.29 + (j % 2) * 0.12;
      const y = 0.42 + j * 0.13 + ((i * 5 + j * 3) % 4) * 0.012;
      if (x + 0.2 > 6.95) continue;
      if (x + 0.2 > 5.78 && x < 6.8 && y + 0.06 > 0.75) continue;
      if (x < 5.18 && y < 0.8) continue;
      cuad([x, y, -0.002], [x + 0.2, y + 0.015, -0.002], [x + 0.17, y + 0.06, -0.022], [x + 0.03, y + 0.05, -0.022], 'concreto', 0xe6e4de);
    }
  }
  caja(5.15, W, 0, 0.28, -0.05, 0, 'liso', 0x6a4338);

  // Green window with projecting iron grille
  ventana('frente', 5.88, 6.68, 0.85, 2.15, 0, {vidrio: 0x24483a, marco: 0x1d3529, nx: 2, ny: 2});
  const gz = -0.2;
  for (let k = 0; k <= 8; k++) {
    const x = 5.8 + k * 0.12;
    caja(x - 0.009, x + 0.009, 0.78, 2.22, gz, gz + 0.018, 'metal', NEGRO);
  }
  for (const y of [0.78, 1.25, 1.75, 2.2]) {
    caja(5.79, 6.77, y, y + 0.022, gz, gz + 0.02, 'metal', NEGRO);
    caja(5.79, 5.81, y, y + 0.022, gz, 0, 'metal', NEGRO);
    caja(6.75, 6.77, y, y + 0.022, gz, 0, 'metal', NEGRO);
  }
  // Curled ends at the foot of the grille
  for (let k = 0; k < 8; k++) {
    const x = 5.82 + k * 0.12;
    cuad([x, 0.78, gz], [x + 0.08, 0.78, gz], [x + 0.06, 0.7, gz], [x + 0.02, 0.7, gz], 'metal', NEGRO);
  }

  // Ventilation grille
  caja(4.75, 5.1, 0.25, 0.72, -0.03, 0, 'metal', 0xc4c1b8);
  rejilla(4.77, 5.08, 0.27, 0.7, 5, 7, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.035, 'liso', 0x3a3a37);
  }, {margenX: 0.012, margenY: 0.012});

  // Timber gate: two leaves of round-topped planks
  const tabla = (a, b, c) => {
    const w = b - a, z = 0.08, yt = 2.1;
    caja(a, b, 0.07, yt, z, z + 0.035, 'liso', c);
    cuad([a, yt, z], [b, yt, z], [b - w * 0.12, yt + 0.07, z], [a + w * 0.12, yt + 0.07, z], 'liso', c);
    cuad([a + w * 0.12, yt + 0.07, z], [b - w * 0.12, yt + 0.07, z], [b - w * 0.34, yt + 0.11, z], [a + w * 0.34, yt + 0.11, z], 'liso', c);
  };
  const hoja = (a0, a1) => {
    const n = 10, p = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      tabla(a0 + i * p + 0.018, a0 + (i + 1) * p - 0.018, i % 3 === 1 ? MADERA2 : MADERA);
    }
    for (const y of [0.3, 1.1, 1.85]) {
      caja(a0, a1, y, y + 0.09, 0.115, 0.16, 'liso', 0x4c2718);
    }
    const m = (a0 + a1) / 2;
    for (const y of [1.0, 1.28]) {
      caja(m + 0.05, m + 0.1, y, y + 0.05, 0.05, 0.085, 'metal', 0xb9b5aa);
    }
  };
  hoja(0.6, 2.53);
  hoja(2.67, 4.6);
  caja(2.53, 2.67, 0, 2.4, 0.03, 0.2, 'liso', OSCURO);

  // Beam, rafter tails and mortar edge below the tiled canopy
  caja(0.6, 4.6, 2.3, 2.66, 0.02, 0.2, 'liso', 0x402c23);
  caja(0, W, 2.36, 2.5, -0.06, 0.02, 'liso', 0x4b3328);
  for (let k = 0; k < 13; k++) {
    const x = 0.08 + k * 0.56;
    caja(x, x + 0.1, 2.33, 2.46, -0.38, 0, 'liso', 0x503529);
  }
  caja(0, W, 2.43, 2.51, -0.43, 0, 'concreto', MORTERO);

  // Tiled canopy over the street front
  cuad([0, 2.5, -0.45], [W, 2.5, -0.45], [W, 3.4, 1.4], [0, 3.4, 1.4], 'liso', 0x65483a);
  cuad([0, 3.4, 1.4], [W, 3.4, 1.4], [W, 3.02, ZC], [0, 3.02, ZC], 'liso', 0x65483a);
  tejas(30, -0.45, 2.5, 1.4, 3.4, 6, 0.075, TEJA_BAJA, true);
  tejas(30, ZC, 3.02, 1.4, 3.4, 1, 0.06, TEJA_BAJA, false);
  caja(0, W, 3.37, 3.52, 1.31, 1.49, 'liso', 0xa8775a);
  // Canopy gable ends
  for (const x of [0, W]) {
    cuad([x, 2.5, -0.43], [x, 3.39, 1.4], [x, 3.01, ZC], [x, 2.5, ZC], 'concreto', BLANCO2);
  }

  // ===== BACK FACADE (inferred) =====
  ventana('fondo', 0.7, 2.3, 3.3, 4.4, ZB, {vidrio: 0x6d7678, marco: 0x4a2f24, nx: 3, ny: 1});
  ventana('fondo', 3.1, 3.8, 3.7, 4.4, ZB, {vidrio: 0x8b9492, marco: 0x4a2f24});
  ventana('fondo', 4.7, 6.3, 3.3, 4.4, ZB, {vidrio: 0x6d7678, marco: 0x4a2f24, nx: 3, ny: 1});
  ventana('fondo', 0.7, 2.6, 0.9, 2.1, ZB, {vidrio: 0x6d7678, marco: 0x4a2f24, nx: 3, ny: 1});
  ventana('fondo', 4.5, 6.3, 0.9, 2.1, ZB, {vidrio: 0x6d7678, marco: 0x4a2f24, nx: 3, ny: 1});
  caja(3.1, 4.0, 0, 2.1, ZB, ZB + 0.05, 'liso', 0x55301f);
}
