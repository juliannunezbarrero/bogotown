export const medidas = { ancho: 10.4, fondo: 10.0, alto: 3.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ZINC = 0x8d9190, ZINC2 = 0x777c7b, OXIDO = 0x75604f, BLOQUE = 0xa48f72,
        JUNTA = 0x82705a, MADERA = 0x5b4938, OSCURO = 0x3b3835, AZUL = 0x3f62a8, CLARO = 0xc3cbd6;

  // ---------- Left shed: metal sheets, asymmetric gable ----------
  const F = 0.12, B = 9.95, R = 1.1, HE = 2.7, HP = 3.55;
  caja(0.05, 3.0, 0, HE, F, B, 'metal', ZINC);
  for (const z of [F, B]) {
    cuad([0.05, HE, z], [3.0, HE, z], [R + 0.05, HP, z], [R - 0.05, HP, z], 'metal', ZINC2);
  }
  // sloping roof sheets
  cuad([0.0, HE, 0.0], [0.0, HE, 10.0], [R, HP + 0.04, 10.0], [R, HP + 0.04, 0.0], 'metal', 0x9a9c98);
  cuad([R, HP + 0.04, 0.0], [R, HP + 0.04, 10.0], [3.1, HE, 10.0], [3.1, HE, 0.0], 'metal', 0xa3a5a1);
  // timber edges of the gable
  for (const z of [0.0, 9.99]) {
    cuad([0.0, HE - 0.12, z], [R, HP - 0.08, z], [R, HP + 0.04, z], [0.0, HE, z], 'liso', MADERA);
    cuad([R, HP - 0.08, z], [3.1, HE - 0.12, z], [3.1, HE, z], [R, HP + 0.04, z], 'liso', MADERA);
  }
  // roof corrugation and rusty sheets
  for (let i = 0; i < 25; i++) {
    const z = 0.2 + i * 0.4;
    const c = i % 6 === 2 ? OXIDO : 0x7f8381;
    const w = i % 6 === 2 ? 0.3 : 0.06;
    const z1 = Math.min(z + w, 9.98);
    cuad([0.0, HE + 0.015, z], [0.0, HE + 0.015, z1], [R, HP + 0.055, z1], [R, HP + 0.055, z], 'metal', c);
    cuad([R, HP + 0.055, z], [R, HP + 0.055, z1], [3.1, HE + 0.015, z1], [3.1, HE + 0.015, z], 'metal', c);
  }
  caja(R - 0.12, R + 0.12, HP - 0.02, HP + 0.09, 0.0, 10.0, 'metal', ZINC2);
  // vertical sheet ribs
  for (let i = 0; i < 15; i++) {
    const x = 0.08 + i * 0.2;
    caja(x, x + 0.05, 0, HE, F - 0.03, F + 0.01, 'metal', i % 4 === 1 ? OXIDO : ZINC2);
    pano('fondo', x, x + 0.05, 0, HE, B + 0.02, 'metal', ZINC2);
  }
  for (let i = 0; i < 32; i++) {
    const z = 0.25 + i * 0.3;
    caja(0.02, 0.06, 0, HE, z, z + 0.06, 'metal', i % 5 === 2 ? OXIDO : ZINC2);
  }
  // timber posts, door and window
  for (const x of [0.03, 1.3, 2.86]) caja(x, x + 0.12, 0, HE, F - 0.07, F + 0.02, 'liso', MADERA);
  caja(0.28, 1.18, 0, 2.05, F - 0.06, F + 0.02, 'metal', 0x656b69);
  caja(0.34, 1.12, 0.08, 1.0, F - 0.08, F, 'metal', 0x747b78);
  caja(0.34, 1.12, 1.08, 1.98, F - 0.08, F, 'metal', 0x747b78);
  caja(1.03, 1.09, 0.98, 1.12, F - 0.12, F, 'metal', OSCURO);
  ventana('frente', 1.6, 2.7, 1.05, 2.0, F - 0.035, {vidrio: 0x3c4749, marco: MADERA, nx: 2, ny: 1});

  // ---------- Right wing: unplastered block, low sheet roof ----------
  const W = 2.12, H = 2.4;
  const yr = z => 2.46 + (z - 1.9) * 0.055;
  caja(3.0, 7.3, 0, H, W, 9.95, 'concreto', BLOQUE);
  caja(7.3, 10.28, 0, H, W, 9.05, 'concreto', BLOQUE);
  // infill between wall top and sloping roof
  cuad([10.28, H, W], [10.28, H, 9.05], [10.28, yr(9.05), 9.05], [10.28, yr(W), W], 'concreto', BLOQUE);
  cuad([7.3, H, 9.05], [7.3, H, 9.95], [7.3, yr(9.95), 9.95], [7.3, yr(9.05), 9.05], 'concreto', BLOQUE);
  pano('frente', 3.0, 10.28, H, yr(W), W, 'concreto', BLOQUE);
  pano('fondo', 7.3, 10.28, H, yr(9.05), 9.05, 'concreto', BLOQUE);
  pano('fondo', 3.0, 7.3, H, yr(9.95), 9.95, 'concreto', BLOQUE);
  // roof sheets
  inclinado(3.0, 7.3, yr(1.92), 1.92, yr(10), 10.0, 'metal', 0x85847e);
  inclinado(7.3, 10.3, yr(1.92), 1.92, yr(9.1), 9.1, 'metal', 0x85847e);
  caja(3.0, 10.3, 2.37, 2.47, 1.92, 2.14, 'liso', OSCURO);
  for (let i = 0; i < 24; i++) {
    const x = 3.1 + i * 0.3, zb = x < 7.2 ? 9.98 : 9.08;
    const w = i % 7 === 3 ? 0.26 : 0.07;
    const x1 = Math.min(x + w, 10.29);
    inclinado(x, x1, yr(1.92) + 0.02, 1.92, yr(zb) + 0.02, zb, 'metal', i % 7 === 3 ? OXIDO : 0x6d6e6a);
  }
  // stones and timbers holding down the sheets
  for (let i = 0; i < 15; i++) {
    const x = 3.3 + i * 0.46, z = 2.15 + (i * 7 % 5) * 0.22, s = 0.16 + (i * 3 % 4) * 0.04;
    caja(x, x + s, yr(z) - 0.02, yr(z) + 0.1 + (i % 3) * 0.03, z, z + s, 'concreto', i % 3 ? 0x6b6258 : 0x8d8170);
  }
  for (const z of [5.2, 7.6]) caja(3.2, 10.1, yr(z) - 0.03, yr(z) + 0.1, z, z + 0.1, 'liso', MADERA);

  // block courses on the front and right side
  for (let j = 1; j < 12; j++) {
    const y = j * 0.2;
    pano('frente', 3.0, 10.28, y, y + 0.018, W - 0.008, 'liso', JUNTA);
    pano('der', W, 9.05, y, y + 0.018, 10.288, 'liso', JUNTA);
  }
  for (let j = 0; j < 12; j++) {
    for (let i = 0; i < 18; i++) {
      const x = 3.15 + i * 0.4 + (j % 2) * 0.2;
      if (x < 10.2) pano('frente', x, x + 0.016, j * 0.2, j * 0.2 + 0.2, W - 0.008, 'liso', JUNTA);
    }
    for (let i = 0; i < 17; i++) {
      const z = 2.3 + i * 0.4 + (j % 2) * 0.2;
      if (z < 9.0) pano('der', z, z + 0.016, j * 0.2, j * 0.2 + 0.2, 10.288, 'liso', JUNTA);
    }
  }
  // concrete base and corner columns
  caja(3.0, 10.29, 0, 0.18, W - 0.04, W + 0.02, 'concreto', 0x77705f);
  for (const x of [3.0, 10.06]) caja(x, x + 0.22, 0, H, W - 0.03, W + 0.05, 'concreto', 0x8f8674);

  // small square openings beneath the eave, plus one wider window
  for (const x of [5.35, 6.75, 8.15, 9.45]) {
    ventana('frente', x, x + 0.42, 1.88, 2.24, W - 0.01, {vidrio: 0x22282b, marco: 0x6e604e, grosor: 0.04, saliente: 0.03});
  }
  ventana('frente', 3.55, 4.75, 1.05, 2.0, W - 0.01, {vidrio: 0x394548, marco: 0x5e5a52, nx: 2, ny: 1});
  caja(3.45, 4.85, 0.95, 1.05, W - 0.09, W + 0.02, 'concreto', 0x8f8674);

  // blue bubble-letter graffiti
  const anillo = (cx, cy, rx, ry, g, p, col) => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, b = (k + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, p],
           [cx + Math.cos(b) * rx, cy + Math.sin(b) * ry, p],
           [cx + Math.cos(b) * (rx - g), cy + Math.sin(b) * (ry - g), p],
           [cx + Math.cos(a) * (rx - g), cy + Math.sin(a) * (ry - g), p], 'liso', col);
    }
  };
  const letras = [[5.65, 1.0, 0.42, 0.55], [6.4, 0.95, 0.46, 0.5], [7.15, 1.05, 0.42, 0.6],
                  [7.9, 0.98, 0.46, 0.52], [8.65, 1.04, 0.44, 0.58], [9.4, 0.96, 0.48, 0.5]];
  letras.forEach(([x, y, rx, ry], i) => {
    const p = W - 0.016 - i * 0.002;
    anillo(x, y, rx - 0.06, ry - 0.06, 0.16, p, CLARO);
    anillo(x, y, rx, ry, 0.07, p - 0.001, AZUL);
    anillo(x + 0.03, y - 0.04, rx * 0.45, ry * 0.42, 0.06, p - 0.001, AZUL);
    pano('frente', x + rx * 0.5, x + rx * 0.5 + 0.07, y - ry * 0.75, y + ry * 0.35, p - 0.001, 'liso', AZUL);
  });

  // ---------- Back: plain openings ----------
  ventana('fondo', 4.2, 5.2, 1.1, 1.95, 9.96, {vidrio: 0x394548, marco: 0x5e5a52, saliente: 0.03, nx: 2, ny: 1});
  pano('fondo', 5.9, 6.75, 0, 2.05, 9.97, 'metal', 0x656b69);
  ventana('fondo', 8.4, 9.2, 1.3, 1.95, 9.06, {vidrio: 0x394548, marco: 0x5e5a52, saliente: 0.03});
}
