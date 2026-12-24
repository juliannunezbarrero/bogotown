export const medidas = { ancho: 3.5, fondo: 28.6, alto: 4.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.5, D = 28.6;
  const NEGRO = 0x1b1c1f, CARBON = 0x34363b, AMAR = 0xe9d92b, GRIS = 0x8b8d8c;
  const BLANCO = 0xc9c7bf, TEJA = 0x9a9890, PISO = 0x86847d;
  const ZS = 7; // front of the covered shed

  // ---------- yard slab ----------
  caja(0, W, 0, 0.06, 0, D, 'concreto', PISO);
  for (let i = 0; i < 4; i++) {
    const z = 9 + i * 4.8;
    caja(0.15, 2.3, 0.06, 0.075, z, z + 0.1, 'liso', 0xd8c840);
  }

  // ---------- party walls of the open yard ----------
  caja(0, 0.12, 0, 2.6, 0.12, ZS, 'concreto', BLANCO);
  caja(0, 0.16, 2.6, 2.68, 0.12, ZS, 'concreto', GRIS);
  caja(W - 0.12, W, 0, 2.4, 0.12, ZS, 'concreto', 0x55575a);
  caja(W - 0.16, W, 2.4, 2.48, 0.12, ZS, 'concreto', GRIS);

  // ---------- shed: walls, fascia, roof ----------
  const yF = 4.55, yB = 3.6;
  const yR = z => yF + (yB - yF) * (z - ZS) / (D - ZS);
  caja(0, 0.12, 0, yB, ZS, D, 'concreto', CARBON);
  caja(W - 0.12, W, 0, yB, ZS, D, 'concreto', CARBON);
  caja(0, W, 0, yB, D - 0.15, D, 'concreto', 0x77766f);
  for (const x of [0, 0.12, W - 0.12, W]) {
    cuad([x, yB, ZS], [x, yF, ZS], [x, yB + 0.005, D], [x, yB, D], 'liso', CARBON);
  }
  // tall charcoal front above the opening
  caja(0, W, 2.95, 4.65, ZS, ZS + 0.15, 'liso', CARBON);
  caja(0, W, 4.65, 4.75, ZS - 0.04, ZS + 0.2, 'metal', 0x4b4d52);
  for (let i = 1; i < 7; i++) {
    caja(i * 0.5 - 0.01, i * 0.5 + 0.01, 2.95, 4.65, ZS - 0.015, ZS, 'metal', 0x292b2f);
  }
  // roof sheet, ribs and translucent panels
  cuad([0, yF, ZS + 0.1], [W, yF, ZS + 0.1], [W, yB, D], [0, yB, D], 'metal', TEJA);
  for (let i = 0; i <= 14; i++) {
    const x = Math.min(W - 0.04, i * 0.246);
    cuad([x, yF + 0.03, ZS + 0.15], [x + 0.04, yF + 0.03, ZS + 0.15],
         [x + 0.04, yB + 0.03, D], [x, yB + 0.03, D], 'metal', 0xb0aea6);
  }
  for (let i = 0; i < 3; i++) {
    const z0 = 10 + i * 6, z1 = z0 + 2.4;
    cuad([1.25, yR(z0) + 0.035, z0], [2.2, yR(z0) + 0.035, z0],
         [2.2, yR(z1) + 0.035, z1], [1.25, yR(z1) + 0.035, z1], 'vidrio', 0xb9c4c4);
  }
  // steel frames inside the shed
  for (let i = 0; i < 5; i++) {
    const z = ZS + 0.02 + i * 4.6;
    const y = Math.min(2.95, yR(z) - 0.25);
    caja(0.12, 0.24, 0, y + 0.1, z, z + 0.12, 'metal', NEGRO);
    caja(W - 0.24, W - 0.12, 0, y + 0.1, z, z + 0.12, 'metal', NEGRO);
    caja(0.12, W - 0.12, y, y + 0.16, z, z + 0.12, 'metal', NEGRO);
  }
  // light metal awning in front of the shed
  cuad([0, 2.72, ZS - 1.4], [W, 2.72, ZS - 1.4], [W, 3.02, ZS], [0, 3.02, ZS], 'metal', 0xa3a5a5);
  caja(0, W, 2.62, 2.74, ZS - 1.45, ZS - 1.38, 'metal', 0x6d7073);
  caja(0, 0.1, 0, 2.66, ZS - 1.45, ZS - 1.35, 'metal', NEGRO);
  caja(W - 0.1, W, 0, 2.66, ZS - 1.45, ZS - 1.35, 'metal', NEGRO);

  // small office at the far end of the shed
  caja(0.12, W - 0.12, 0, 2.7, 24.6, D - 0.15, 'liso', 0x4a4c50);
  ventana('frente', 0.4, 1.9, 1.0, 2.1, 24.6, {vidrio: 0x3b464c, marco: 0x9a9c9c, nx: 2, ny: 1});
  pano('frente', 2.2, 3.0, 0.06, 2.1, 24.58, 'metal', 0x25272a);

  // ---------- attendant booth behind the fence ----------
  caja(1.75, W - 0.12, 0, 2.35, 0.55, 2.3, 'liso', 0x3e4044);
  caja(1.65, W - 0.05, 2.35, 2.45, 0.45, 2.4, 'metal', 0x65686b);
  ventana('frente', 1.88, 3.28, 0.9, 2.15, 0.55, {vidrio: 0x46535a, marco: 0x17181a, nx: 2, ny: 1});
  ventana('izq', 0.7, 1.35, 1.0, 2.1, 1.75, {vidrio: 0x46535a, marco: 0x17181a});
  pano('izq', 1.5, 2.15, 0.06, 2.1, 1.735, 'metal', 0x25272a);

  // ---------- street front: portal ----------
  caja(0, 0.12, 0, 3.4, 0, 0.12, 'metal', NEGRO);
  caja(1.0, 1.12, 0, 2.8, 0, 0.12, 'metal', NEGRO);
  caja(W - 0.12, W, 0, 2.8, 0, 0.12, 'metal', NEGRO);
  caja(0, W, 2.66, 2.76, 0.02, 0.12, 'metal', NEGRO);
  caja(0, 1.0, 3.32, 3.4, 0.03, 0.1, 'metal', NEGRO);

  // fixed barred panel under the sign
  for (const y of [0.12, 1.2, 2.3]) {
    caja(1.12, W - 0.12, y, y + 0.06, 0.03, 0.09, 'metal', NEGRO);
  }
  for (let i = 0; i < 17; i++) {
    const x = 1.2 + i * 0.133;
    caja(x, x + 0.035, 0.06, 2.55, 0.042, 0.078, 'metal', NEGRO);
  }

  // gate leaf folded inwards along the left side
  for (const y of [0.12, 1.2, 2.3]) {
    caja(0.12, 0.18, y, y + 0.06, 0.1, 2.9, 'metal', NEGRO);
  }
  for (let i = 0; i < 20; i++) {
    const z = 0.16 + i * 0.14;
    caja(0.13, 0.165, 0.06, 2.55, z, z + 0.035, 'metal', NEGRO);
  }

  // ---------- PARQUEADERO sign ----------
  const sx0 = 0.92, sx1 = W, sy0 = 2.74, sy1 = 3.46;
  caja(sx0, sx1, sy0, sy1, 0, 0.14, 'liso', AMAR);
  aviso('frente', sx0 + 0.6, sx1 - 0.05, sy0 + 0.09, sy1 - 0.09, -0.012, 'PARQUEADERO',
        {fondo: 0x17181a, tinta: 0xffffff});

  // hexagonal emblem made of two trapezoids
  function hexagono(cx, cy, r, z, color) {
    const h = r * 0.866;
    cuad([cx - h, cy, z], [cx - h, cy + r / 2, z], [cx, cy + r, z], [cx, cy, z], 'liso', color);
    cuad([cx, cy, z], [cx, cy + r, z], [cx + h, cy + r / 2, z], [cx + h, cy, z], 'liso', color);
    cuad([cx - h, cy, z], [cx, cy, z], [cx, cy - r, z], [cx - h, cy - r / 2, z], 'liso', color);
    cuad([cx, cy, z], [cx + h, cy, z], [cx + h, cy - r / 2, z], [cx, cy - r, z], 'liso', color);
  }
  function emblema(cx, cy, r, z) {
    hexagono(cx, cy, r, z, 0x17181a);
    hexagono(cx, cy, r * 0.82, z - 0.006, 0xe8e6dc);
    hexagono(cx, cy, r * 0.74, z - 0.012, 0x17181a);
    pano('frente', cx - r * 0.5, cx + r * 0.5, cy - r * 0.12, cy + r * 0.14, z - 0.018, 'liso', 0xe8e6dc);
  }
  emblema(sx0 + 0.31, (sy0 + sy1) / 2, 0.3, -0.012);

  // ---------- yellow posters fixed to the bars ----------
  caja(1.14, 1.76, 0.3, 1.18, 0.01, 0.045, 'liso', AMAR);
  emblema(1.45, 0.82, 0.27, 0.002);
  aviso('frente', 1.18, 1.72, 0.34, 0.5, 0.002, 'PARQUEADERO', {fondo: AMAR, tinta: 0x17181a});

  for (const [a, b, titulo] of [[1.98, 2.5, 'TARIFAS'], [2.68, 3.22, 'HORARIO']]) {
    caja(a, b, 1.14, 2.12, 0.01, 0.045, 'liso', AMAR);
    aviso('frente', a + 0.04, b - 0.04, 1.92, 2.08, 0.002, titulo, {fondo: 0x17181a, tinta: AMAR});
    for (let k = 0; k < 6; k++) {
      const y = 1.24 + k * 0.105;
      pano('frente', a + 0.07, b - 0.07 - (k % 3) * 0.06, y, y + 0.04, 0.002, 'liso', 0x3a3820);
    }
  }
}
