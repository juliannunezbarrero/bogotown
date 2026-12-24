export const medidas = { ancho: 6.1, fondo: 11.0, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa3987c, MURO2 = 0x978c72, SUCIO = 0x5f5a4e, LINTEL = 0x857a63;
  const PUERTA = 0x596170, PUERTA2 = 0x6b7484, OSCURO = 0x2c3036;
  const MARCO = 0xa8967e, CORTINA = 0xb4babd, VOSC = 0x3d444b;
  const W = 6.05, B = 2.5, R = 8.1, T = 8.7;

  // ---------- Main volumes (rear side patio left open) ----------
  caja(0, W, 0, B, 0.7, 5.9, 'concreto', MURO2);
  caja(0, W, B, R, 0, 5.9, 'concreto', MURO);
  caja(0, 3.95, 0, R, 5.9, 7.35, 'concreto', MURO2);
  caja(0, 6.0, 0, R, 7.35, 11.0, 'concreto', MURO2);

  // ---------- Parapets ----------
  caja(0, W, R, T, 0, 0.18, 'concreto', MURO);
  caja(0, 0.15, R, T, 0.18, 11.0, 'concreto', MURO2);
  caja(W - 0.15, W, R, T, 0.18, 5.9, 'concreto', MURO2);
  caja(5.85, 6.0, R, T, 7.35, 11.0, 'concreto', MURO2);
  caja(0.15, 5.85, R, T, 10.85, 11.0, 'concreto', MURO2);
  caja(3.95, W - 0.15, R, T, 5.75, 5.9, 'concreto', MURO2);
  caja(3.95, 5.85, R, T, 7.35, 7.5, 'concreto', MURO2);
  // weathered top edge
  caja(0, W, T, T + 0.05, 0, 0.2, 'concreto', SUCIO);
  for (let i = 0; i < 11; i++) {
    const a = i * 0.55, h = 0.16 + 0.1 * ((i * 7) % 4) / 3;
    pano('frente', a, a + 0.55, T - h, T, -0.012, 'concreto', i % 2 ? 0x69634f : SUCIO);
  }
  techo(0.15, 5.9, 0.18, 5.75, R + 0.01, 'concreto', 0x77736a);

  // ---------- Rear rooftop room and zinc canopy ----------
  caja(0.15, 3.95, R, 11.2, 5.6, 10.85, 'concreto', 0x8f8874);
  caja(0.15, 3.95, 11.2, 11.3, 5.6, 10.85, 'concreto', SUCIO);
  inclinado(0.15, 2.4, 10.4, 4.0, 11.1, 5.62, 'metal', 0x747d86);
  caja(0.15, 2.4, 10.32, 10.4, 4.0, 4.08, 'metal', 0x4b5158);
  caja(0.15, 0.23, R, 10.35, 4.0, 4.08, 'metal', 0x4b5158);
  caja(2.32, 2.4, R, 10.35, 4.0, 4.08, 'metal', 0x4b5158);
  for (let i = 0; i < 9; i++) {
    const x = 0.2 + i * 0.26;
    cuad([x, 10.415, 4.0], [x + 0.06, 10.415, 4.0], [x + 0.06, 11.115, 5.62], [x, 11.115, 5.62], 'metal', 0x5a636c);
  }
  ventana('frente', 2.6, 3.6, 9.2, 10.4, 5.6, {vidrio: VOSC, marco: MARCO, nx: 2});
  pano('frente', 0.8, 1.6, R, 10.1, 5.58, 'metal', PUERTA);

  // ---------- Upper storey windows: narrow / wide / narrow ----------
  const tripleVentana = (a0, a1, y0, y1, c) => {
    const w = a1 - a0, m1 = a0 + w * 0.2, m2 = a0 + w * 0.73;
    ventana('frente', a0, m1, y0, y1, 0, {vidrio: c[0], marco: MARCO, grosor: 0.05});
    ventana('frente', m1, m2, y0, y1, 0, {vidrio: c[1], marco: MARCO, grosor: 0.05});
    ventana('frente', m2, a1, y0, y1, 0, {vidrio: c[2], marco: MARCO, grosor: 0.05});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, -0.09, 0, 'concreto', LINTEL);
    // curtain folds
    const n = 6;
    for (let i = 1; i < n; i++) {
      const x = m1 + (m2 - m1) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0 + 0.07, y1 - 0.07, -0.045, 'liso', 0x9da4a8);
    }
  };
  tripleVentana(1.1, 3.0, 3.75, 5.2, [CORTINA, CORTINA, VOSC]);
  tripleVentana(4.0, 5.85, 3.75, 5.25, [0x7d868c, CORTINA, CORTINA]);
  tripleVentana(1.1, 2.8, 6.3, 7.65, [0x8b9398, CORTINA, CORTINA]);
  tripleVentana(3.85, 5.7, 6.3, 7.7, [CORTINA, CORTINA, VOSC]);
  // pale leaf beside the top left window
  caja(0.42, 1.04, 6.35, 7.55, -0.05, 0, 'liso', 0xa5a69c);
  pano('frente', 0.48, 0.98, 6.41, 7.49, -0.06, 'vidrio', 0xb0b5b3);

  // continuous thin ledges over both window rows
  caja(0, W, 5.27, 5.35, -0.07, 0, 'concreto', LINTEL);
  caja(0, W, 7.73, 7.81, -0.07, 0, 'concreto', LINTEL);
  // lower edge of the overhang
  caja(0, W, B, B + 0.07, -0.02, 0, 'concreto', LINTEL);

  // cable bracket and drop wire
  caja(3.2, 3.45, 6.0, 6.08, -0.18, 0, 'metal', OSCURO);
  caja(3.28, 3.4, 5.72, 6.2, -0.12, 0, 'metal', OSCURO);
  caja(3.37, 3.39, 2.7, 5.72, -0.02, 0, 'liso', 0x4c483e);

  // house number plate
  aviso('frente', 4.12, 4.42, 2.72, 2.88, -0.025, '81', {fondo: 0x28594c, tinta: 0xe8ebe4});

  // ---------- Ground floor, set back beneath the overhang ----------
  caja(0, 0.7, 0, B, 0.5, 0.7, 'concreto', MURO2);
  caja(3.5, 4.0, 0, B, 0.5, 0.7, 'concreto', MURO2);
  caja(5.0, W, 0, 0.95, 0.5, 0.7, 'concreto', MURO2);
  caja(0.7, 3.5, 2.42, B, 0.5, 0.7, 'metal', PUERTA);
  caja(4.0, W, 2.42, B, 0.5, 0.7, 'metal', PUERTA);
  caja(4.94, 5.02, 0, 2.42, 0.5, 0.7, 'metal', PUERTA);

  const hoja = (a0, a1) => {
    const z = 0.64, w = a1 - a0;
    caja(a0, a1, 0.03, 2.42, z, 0.7, 'metal', PUERTA);
    // ribbed lower panel
    for (let i = 0; i < 6; i++) {
      const x = a0 + 0.1 + (w - 0.2) * (i + 0.5) / 6;
      caja(x - 0.025, x + 0.025, 0.15, 0.98, z - 0.02, z, 'metal', PUERTA2);
    }
    // glazed upper panel with ornamental bars
    pano('frente', a0 + 0.1, a1 - 0.1, 1.12, 2.32, z - 0.01, 'vidrio', OSCURO);
    for (let i = 0; i <= 5; i++) {
      const x = a0 + 0.1 + (w - 0.2) * i / 5;
      caja(x - 0.012, x + 0.012, 1.1, 2.34, z - 0.035, z, 'metal', PUERTA2);
    }
    for (let j = 0; j < 4; j++) {
      const y = 1.12 + j * 0.4;
      caja(a0 + 0.08, a1 - 0.08, y - 0.015, y + 0.015, z - 0.04, z, 'metal', PUERTA2);
    }
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
      const cx = a0 + 0.1 + (w - 0.2) * (i + 0.5) / 5, cy = 1.32 + j * 0.4;
      cuad([cx - 0.05, cy, z - 0.03], [cx, cy - 0.09, z - 0.03], [cx + 0.05, cy, z - 0.03], [cx, cy + 0.09, z - 0.03], 'metal', PUERTA2);
    }
    // leaf edges
    caja(a0, a0 + 0.04, 0.03, 2.42, z - 0.03, z, 'metal', PUERTA2);
    caja(a1 - 0.04, a1, 0.03, 2.42, z - 0.03, z, 'metal', PUERTA2);
  };
  for (let i = 0; i < 3; i++) hoja(0.7 + i * 2.8 / 3, 0.7 + (i + 1) * 2.8 / 3);
  hoja(4.0, 4.94);
  caja(4.82, 4.87, 1.0, 1.15, 0.57, 0.64, 'metal', 0xb0b0a8);

  // barred window beside the entrance
  ventana('frente', 5.02, 6.03, 0.95, 2.42, 0.7, {vidrio: 0x959c98, marco: PUERTA, nx: 3});
  caja(5.02, 6.03, 0.95, 1.0, 0.52, 0.7, 'metal', PUERTA);
  for (let i = 0; i <= 7; i++) {
    const x = 5.04 + i * 0.138;
    caja(x - 0.01, x + 0.01, 0.95, 2.42, 0.54, 0.56, 'metal', PUERTA);
  }
  for (let j = 1; j < 4; j++) caja(5.02, 6.03, 0.95 + j * 0.37, 0.975 + j * 0.37, 0.535, 0.565, 'metal', PUERTA);

  // blue-grey vent below it
  caja(5.35, 6.0, 0.12, 0.62, 0.47, 0.5, 'metal', PUERTA);
  for (let j = 0; j < 5; j++) caja(5.4, 5.95, 0.18 + j * 0.085, 0.21 + j * 0.085, 0.45, 0.47, 'metal', OSCURO);
  // small meter boxes on the pier
  caja(3.66, 3.84, 1.75, 1.98, 0.46, 0.5, 'liso', 0xc3c1b5);
  caja(3.68, 3.82, 1.48, 1.66, 0.47, 0.5, 'liso', 0xb2afa2);
  // stained base
  pano('frente', 0, 0.7, 0, 0.3, 0.49, 'concreto', 0x777060);
  pano('frente', 3.5, 4.0, 0, 0.3, 0.49, 'concreto', 0x777060);

  // ---------- Inferred rear facade and patio ----------
  for (let f = 0; f < 3; f++) {
    const y = [1.0, 3.75, 6.3][f];
    ventana('fondo', 0.7, 2.3, y, y + 1.35, 11.0 - 0.07, {vidrio: 0x7d868c, marco: MARCO, nx: 3, saliente: 0.07});
    if (f > 0) ventana('fondo', 3.6, 5.2, y, y + 1.35, 11.0 - 0.07, {vidrio: 0x7d868c, marco: MARCO, nx: 3, saliente: 0.07});
    ventana('der', 6.2, 7.05, y, y + 1.3, 3.95, {vidrio: 0x7d868c, marco: MARCO, nx: 2});
  }
  caja(3.9, 4.9, 0, 2.2, 10.95, 11.0, 'metal', PUERTA);
}
