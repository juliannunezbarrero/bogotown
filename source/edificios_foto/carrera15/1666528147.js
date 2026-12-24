export const medidas = { ancho: 8, fondo: 28, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe1e4, BLANCO2 = 0xd2d5d9, ZOCALO = 0x7c8087;
  const AZUL = 0x2440a0, AZULOSC = 0x1b3180, MARINO = 0x1c2c62;
  const VID = 0x4a5a60, MARCO = 0x8d9398, TECHO = 0x8f9190;
  const W = 7.6; // right wall plane; the eave and the side sign project up to 8

  // ---------- Massing ----------
  caja(0, W, 0, 4.15, 0.5, 16, 'concreto', BLANCO);
  caja(0, W, 4.15, 5.95, 0, 4, 'concreto', BLANCO);
  caja(0, W, 4.15, 4.95, 4, 16, 'concreto', BLANCO2);
  caja(0, W, 0, 4.0, 16, 28, 'concreto', BLANCO);

  // Tall parapet of the front block
  caja(0, W, 5.95, 6.4, 0, 0.22, 'concreto', BLANCO);
  caja(0, W, 5.95, 6.4, 3.78, 4, 'concreto', BLANCO);
  caja(0, 0.22, 5.95, 6.4, 0.22, 3.78, 'concreto', BLANCO);
  caja(W - 0.22, W, 5.95, 6.4, 0.22, 3.78, 'concreto', BLANCO);
  techo(0.22, W - 0.22, 0.22, 3.78, 5.97, 'concreto', TECHO);
  // Panel joints on the parapet
  [1.5, 3.0, 4.3, 6.95].forEach(x => pano('frente', x, x + 0.02, 4.78, 6.4, -0.01, 'liso', 0xb9bdc2));
  pano('der', 1.95, 1.97, 4.78, 6.4, W + 0.01, 'liso', 0xb9bdc2);

  // Rear roofs with low parapets
  techo(0.15, W - 0.15, 4.05, 15.85, 4.97, 'metal', TECHO);
  caja(0, W, 4.95, 5.12, 15.85, 16, 'concreto', BLANCO);
  caja(W - 0.15, W, 4.95, 5.12, 4, 15.85, 'concreto', BLANCO);
  caja(0, 0.15, 4.95, 5.12, 4, 15.85, 'concreto', BLANCO);
  techo(0.15, W - 0.15, 16.05, 27.85, 4.02, 'metal', TECHO);
  caja(W - 0.15, W + 0.08, 3.85, 4.2, 16, 28, 'concreto', BLANCO);
  caja(0, 0.15, 4.0, 4.2, 16, 28, 'concreto', BLANCO);
  caja(0.15, W - 0.15, 4.0, 4.2, 27.85, 28, 'concreto', BLANCO);
  caja(2.2, 3.8, 4.97, 5.7, 9, 10.4, 'metal', 0xa9adb0);
  caja(4.6, 5.8, 4.97, 5.6, 12, 13.1, 'metal', 0xa9adb0);
  caja(2.5, 4.0, 4.0, 4.6, 20, 21.2, 'metal', 0xa9adb0);

  // ---------- Main facade: piers and recessed shopfront ----------
  caja(0, 0.65, 0, 4.15, 0, 0.5, 'concreto', BLANCO);
  caja(6.55, W, 0, 4.15, 0, 0.5, 'concreto', BLANCO);
  caja(0, 0.67, 0, 0.9, -0.03, 0.5, 'concreto', ZOCALO);
  caja(6.53, W + 0.03, 0, 0.9, -0.03, 0.5, 'concreto', ZOCALO);
  for (let y = 1.2; y < 4.1; y += 0.3) {
    pano('frente', 6.55, W, y, y + 0.015, -0.01, 'liso', 0xc3c7cc);
    pano('frente', 0, 0.65, y, y + 0.015, -0.01, 'liso', 0xc3c7cc);
  }

  // Left shop window, with a blue graphic along its base
  caja(0.65, 4.4, 0, 0.12, 0.25, 0.5, 'concreto', ZOCALO);
  caja(0.65, 4.4, 0.12, 1.2, 0.3, 0.5, 'liso', 0x1c3f93);
  cuad([0.7, 0.14, 0.28], [1.5, 0.14, 0.28], [1.2, 1.18, 0.28], [0.7, 1.18, 0.28], 'liso', 0x2f69c4);
  ventana('frente', 0.65, 4.4, 1.2, 3.0, 0.45, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 0.65, 4.4, 3.0, 4.13, 0.45, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  pano('frente', 1.9, 2.5, 1.5, 2.6, 0.36, 'liso', 0x1f7fc4);
  pano('frente', 1.98, 2.42, 2.15, 2.5, 0.35, 'liso', 0xe8d34a);
  pano('frente', 1.98, 2.42, 1.6, 2.0, 0.35, 'liso', 0xd9e8f2);

  // Entrance: tall glazing over a projecting pale portal
  ventana('frente', 4.4, 6.55, 2.7, 4.13, 0.45, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.4, 6.55, 2.3, 2.72, 0.1, 0.5, 'liso', 0xd5d6d6);
  caja(4.4, 4.53, 0, 2.3, 0.1, 0.5, 'liso', 0xd5d6d6);
  caja(6.45, 6.55, 0, 2.3, 0.1, 0.5, 'liso', 0xd5d6d6);
  ventana('frente', 4.53, 5.35, 0.05, 2.3, 0.45, {vidrio: VID, marco: MARCO});
  ventana('frente', 5.35, 6.45, 0.05, 2.3, 0.45, {vidrio: 0x5d6a6c, marco: 0xb4b8ba, nx: 2, ny: 1});
  pano('frente', 4.62, 5.26, 0.5, 1.75, 0.36, 'liso', 0xe0a040);
  pano('frente', 4.72, 5.16, 0.65, 1.2, 0.35, 'liso', 0x6b4630);
  pano('frente', 4.72, 5.16, 1.4, 1.62, 0.35, 'liso', 0xf6ecd2);

  // ---------- Blue ribbed metal eave, front and right side ----------
  const yb = 4.15, yt = 4.78, e = 0.35;
  cuad([0, yb, -e], [W + e, yb, -e], [W, yt, 0], [0, yt, 0], 'metal', AZUL);
  cuad([W + e, yb, -e], [W + e, yb, 16], [W, yt, 16], [W, yt, 0], 'metal', AZUL);
  cuad([0, yb, -e], [W + e, yb, -e], [W + e, yb, 0.02], [0, yb, 0.02], 'liso', AZULOSC);
  cuad([W, yb, 0], [W + e, yb, 0], [W + e, yb, 16], [W, yb, 16], 'liso', AZULOSC);
  cuad([0, yb, -e], [0, yb, 0], [0, yt, 0], [0, yt, 0], 'liso', AZULOSC);
  cuad([W, yb, 16], [W + e, yb, 16], [W, yt, 16], [W, yt, 16], 'liso', AZULOSC);
  for (let i = 1; i < 30; i++) {
    const x = i * 0.25;
    cuad([x, yb, -e - 0.015], [x + 0.035, yb, -e - 0.015], [x + 0.035, yt, -0.015], [x, yt, -0.015], 'liso', AZULOSC);
  }
  for (let i = 0; i < 53; i++) {
    const z = 0.1 + i * 0.3;
    cuad([W + e + 0.015, yb, z], [W + e + 0.015, yb, z + 0.035], [W + 0.015, yt, z + 0.035], [W + 0.015, yt, z], 'liso', AZULOSC);
  }

  // ---------- Blue triangular gable above the entrance ----------
  const g0 = 4.2, g1 = 6.8, gm = 5.5, gt = 6.45, gz = -0.6;
  cuad([g0, yb, gz], [g1, yb, gz], [gm, gt, gz], [gm, gt, gz], 'metal', AZUL);
  cuad([g0, yb, gz], [gm, gt, gz], [gm, gt, 0.05], [g0, yb, 0.05], 'metal', AZUL);
  cuad([g1, yb, gz], [gm, gt, gz], [gm, gt, 0.05], [g1, yb, 0.05], 'metal', AZUL);
  cuad([g0, yb, gz], [g1, yb, gz], [g1, yb, 0.05], [g0, yb, 0.05], 'liso', AZULOSC);
  for (let i = 1; i < 13; i++) {
    const x = g0 + i * 0.2;
    const h = yb + (gt - yb) * (1 - Math.abs(x - gm) / (gm - g0));
    pano('frente', x - 0.017, x + 0.017, yb, Math.max(yb + 0.1, h - 0.03), gz - 0.012, 'liso', AZULOSC);
  }
  cuad([g0, yb, gz - 0.02], [g0 + 0.1, yb, gz - 0.02], [gm, gt - 0.16, gz - 0.02], [gm, gt, gz - 0.02], 'liso', 0x3454b8);
  cuad([g1, yb, gz - 0.02], [g1 - 0.1, yb, gz - 0.02], [gm, gt - 0.16, gz - 0.02], [gm, gt, gz - 0.02], 'liso', 0x3454b8);

  // ---------- Logo: pale tile with a blue four-petal mark ----------
  function logo(cara, a, y, s, p) {
    const out = cara === 'frente' ? -1 : 1;
    const P = (u, v, d) => cara === 'frente'
      ? [a + u * s, y + v * s, p + out * d]
      : [p + out * d, y + v * s, a + u * s];
    pano(cara, a, a + s, y, y + s, p, 'liso', 0xe9f0f8);
    const petalo = (cx, cy, r) => cuad(
      P(cx - r, cy, 0.012), P(cx, cy - r, 0.012), P(cx + r, cy, 0.012), P(cx, cy + r, 0.012), 'liso', 0x2a58b0);
    petalo(0.3, 0.68, 0.19);
    petalo(0.7, 0.68, 0.19);
    petalo(0.5, 0.44, 0.17);
    cuad(P(0.46, 0.08, 0.012), P(0.54, 0.08, 0.012), P(0.54, 0.4, 0.012), P(0.46, 0.4, 0.012), 'liso', 0x2a58b0);
  }

  // Front sign, projecting from the left pier across the shop window
  caja(0.05, 4.35, 2.95, 3.7, -0.2, 0.46, 'liso', MARINO);
  logo('frente', 0.12, 3.03, 0.58, -0.215);
  aviso('frente', 0.78, 3.2, 3.0, 3.65, -0.215, 'FARMATODO', {fondo: MARINO, tinta: 0xffffff});
  pano('frente', 3.22, 4.35, 2.95, 3.7, -0.212, 'liso', 0x24479f);
  aviso('frente', 3.3, 4.25, 3.2, 3.55, -0.225, '24 horas', {fondo: 0x24479f, tinta: 0xe0405a});

  // Large side sign standing over the eave
  caja(W - 0.1, W + 0.3, 4.6, 6.2, 3.3, 10.3, 'liso', MARINO);
  logo('der', 3.5, 4.88, 1.15, W + 0.315);
  aviso('der', 4.8, 9.1, 4.8, 6.05, W + 0.315, 'FARMATODO', {fondo: MARINO, tinta: 0xffffff});
  pano('der', 9.3, 10.3, 4.6, 6.2, W + 0.312, 'liso', 0x24479f);

  // ---------- Right side, facing the car park ----------
  pano('der', 0.5, 3.2, 0, 0.9, W + 0.02, 'concreto', ZOCALO);
  for (let y = 1.2; y < 4.1; y += 0.3) pano('der', 0, 3.2, y, y + 0.015, W + 0.01, 'liso', 0xc3c7cc);
  // Pebble-patterned panel with a high window strip above
  caja(W - 0.05, W + 0.06, 0.3, 3.0, 3.4, 9.4, 'concreto', 0x9fb5b0);
  for (let i = 0; i < 20; i++) {
    for (let j = 0; j < 9; j++) {
      const c = 3.55 + i * 0.3 + (j % 2) * 0.12, v = 0.45 + j * 0.29;
      const r = 0.085 + ((i * 7 + j * 5) % 4) * 0.012, q = W + 0.075;
      cuad([q, v - r, c + 0.02], [q, v + 0.02, c + r], [q, v + r, c - 0.03], [q, v - 0.02, c - r],
        'liso', (i * 3 + j * 2) % 5 < 3 ? 0xdfe6e1 : 0x7e9c98);
    }
  }
  ventana('der', 3.4, 9.4, 3.15, 4.05, W, {vidrio: VID, marco: MARCO, nx: 6, ny: 1});
  caja(W - 0.05, W + 0.08, 0, 4.1, 9.55, 9.95, 'concreto', BLANCO);
  pano('der', 10.4, 11.2, 1.7, 2.8, W + 0.02, 'liso', 0x2c86b8);
  ventana('der', 10.3, 15.6, 3.15, 4.05, W, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
  pano('der', 9.95, 28, 0, 0.5, W + 0.015, 'concreto', 0xa5a9ad);
  for (let i = 0; i < 4; i++) {
    const z = 16.8 + i * 2.8;
    ventana('der', z, z + 1.8, 2.6, 3.5, W, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- Back (inferred) ----------
  ventana('fondo', 1, 2.8, 2.2, 3.2, 28, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  pano('fondo', 4.6, 5.7, 0, 2.2, 28.01, 'metal', 0x6d747b);

  // ---------- Floodlights on the parapet ----------
  [0.8, 6.6].forEach(x => {
    caja(x + 0.12, x + 0.18, 6.38, 6.52, 0.08, 0.14, 'metal', 0x55595d);
    caja(x, x + 0.3, 6.5, 6.65, 0, 0.2, 'metal', 0x44484c);
  });
}
