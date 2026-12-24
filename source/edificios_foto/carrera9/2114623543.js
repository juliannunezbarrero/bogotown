export const medidas = { ancho: 11.5, fondo: 10.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0x2b2e35, W2 = 0x23262c, NEGRO = 0x15171a, ORO = 0xc9a240, GRIS = 0xa3a6a8;
  const CLARO = 0xcfc4bf, VID = 0x6f8290, MARCO = 0x8b8570, GRAF = 0xaeb4bd;
  const L = 0.1, F = 0.1, R = 7.9, F2 = 1.3, R2 = 11.4;

  // ---------- Volumes ----------
  caja(L, R, 0, 6.4, 1.0, 9.8, 'liso', W);
  caja(3.6, R, 0, 6.4, F, 1.0, 'liso', W);
  caja(L, 3.6, 2.8, 6.4, F, 1.0, 'liso', W);
  caja(L, 0.42, 0, 2.8, F, 1.0, 'liso', W);
  caja(R, R2, 0, 6.6, F2, 9.7, 'liso', W);

  // ---------- Parapets and copings ----------
  caja(L, 4.5, 6.4, 6.72, F, F + 0.2, 'liso', W);
  caja(4.5, R, 6.4, 6.9, F, F + 0.2, 'liso', W);
  caja(L, L + 0.2, 6.4, 6.72, F + 0.2, 9.8, 'liso', W);
  caja(L, R, 6.4, 6.72, 9.6, 9.8, 'liso', W);
  caja(R - 0.2, R, 6.4, 6.9, F + 0.2, 9.6, 'liso', W);
  caja(R, R2, 6.6, 7.02, F2, F2 + 0.2, 'liso', W);
  caja(R2 - 0.2, R2, 6.6, 7.02, F2 + 0.2, 9.7, 'liso', CLARO);
  caja(R, R2, 6.6, 7.02, 9.5, 9.7, 'liso', W);
  caja(L, 4.5, 6.72, 6.8, F - 0.06, F + 0.24, 'metal', NEGRO);
  caja(4.5, R, 6.9, 6.98, F - 0.06, F + 0.24, 'metal', NEGRO);
  caja(L - 0.06, L + 0.24, 6.72, 6.8, F + 0.24, 9.8, 'metal', NEGRO);
  caja(R, R2, 7.02, 7.1, F2 - 0.06, F2 + 0.24, 'metal', NEGRO);
  caja(R2 - 0.24, R2 + 0.04, 7.02, 7.1, F2 + 0.24, 9.7, 'metal', CLARO);

  // Low sheet roofs behind the parapets
  inclinado(L + 0.2, R - 0.2, 6.42, F + 0.2, 6.68, 5, 'metal', 0x5b5f63);
  inclinado(L + 0.2, R - 0.2, 6.68, 5, 6.42, 9.6, 'metal', 0x5b5f63);
  techo(R, R2 - 0.2, F2 + 0.2, 9.5, 6.63, 'concreto', 0x62656a);

  // Pale plaster party wall on the right
  pano('der', F2, 9.7, 0, 6.6, R2 + 0.015, 'liso', CLARO);

  // ---------- Entrance: recessed glass door, pale jambs, steps ----------
  caja(0.42, 3.6, 0, 0.36, F, 1.0, 'concreto', GRIS);
  ventana('frente', 0.75, 3.3, 0.36, 2.8, 0.99, {vidrio: 0x39444b, marco: 0x24272a, nx: 3, ny: 1});
  caja(1.98, 2.02, 1.1, 1.7, 0.9, 0.99, 'metal', 0xc8c8c8);
  caja(0.42, 0.72, 0.36, 2.8, 0.02, 1.0, 'liso', 0xb9bcbd);
  caja(3.3, 3.6, 0.36, 2.8, 0.02, 1.0, 'liso', 0xb9bcbd);
  caja(0.42, 3.6, 2.7, 2.84, 0.0, 0.25, 'liso', W2);
  caja(0.2, 3.75, 0, 0.36, -0.55, F, 'concreto', GRIS);
  caja(0.2, 3.75, 0, 0.24, -0.85, -0.55, 'concreto', GRIS);
  caja(0.2, 3.75, 0, 0.12, -1.15, -0.85, 'concreto', GRIS);
  // ramp on the right of the steps
  cuad([3.75, 0.36, -0.75], [3.75, 0.36, F], [5.3, 0.01, F], [5.3, 0.01, -0.75], 'concreto', GRIS);
  cuad([3.75, 0, -0.75], [3.75, 0.36, -0.75], [5.3, 0.01, -0.75], [5.3, 0, -0.75], 'concreto', 0x8f9294);

  // Large upper window with projecting surround
  caja(0.2, 3.5, 5.2, 5.32, -0.12, F, 'liso', W2);
  caja(0.2, 3.5, 3.18, 3.3, -0.12, F, 'liso', W2);
  caja(0.2, 0.32, 3.3, 5.2, -0.12, F, 'liso', W2);
  caja(3.38, 3.5, 3.3, 5.2, -0.12, F, 'liso', W2);
  ventana('frente', 0.32, 3.38, 3.3, 5.2, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('frente', 0.4, 1.28, 3.4, 5.1, F - 0.035, 'liso', 0xd5d8d8);

  // Poster window beside the entrance
  ventana('frente', 3.72, 4.52, 0.8, 3.0, F, {vidrio: 0x46545c, marco: NEGRO});
  pano('frente', 3.8, 4.44, 0.9, 2.65, F - 0.035, 'liso', 0xb5633f);
  aviso('frente', 3.8, 4.44, 2.65, 2.9, F - 0.04, 'OROCCA', {fondo: 0x3f8f93, tinta: 0xe8f0ee});
  pano('frente', 3.98, 4.27, 1.75, 2.45, F - 0.045, 'liso', 0x2a1c1a);
  pano('frente', 4.05, 4.2, 1.95, 2.25, F - 0.055, 'liso', 0x8c5238);
  pano('frente', 3.93, 4.32, 0.95, 1.75, F - 0.05, 'liso', 0xc4473f);

  // ---------- Gold lettering, reused on both faces ----------
  const letrero = (P) => {
    const t = (s0, y0, s1, y1, w) => {
      const dx = s1 - s0, dy = y1 - y0, n = Math.sqrt(dx * dx + dy * dy) || 1;
      const a = -dy / n * w / 2, b = dx / n * w / 2;
      cuad(P(s0 + a, y0 + b), P(s1 + a, y1 + b), P(s1 - a, y1 - b), P(s0 - a, y0 - b), 'metal', ORO);
    };
    // I
    t(0.72, 0.72, 0.72, 1.32, 0.09); t(0.62, 1.32, 0.84, 1.32, 0.04); t(0.62, 0.72, 0.82, 0.72, 0.04);
    // S
    t(0.3, 0.58, 0.1, 0.6, 0.05); t(0.1, 0.6, 0.06, 0.45, 0.06); t(0.06, 0.45, 0.28, 0.22, 0.08);
    t(0.28, 0.22, 0.24, 0.05, 0.06); t(0.24, 0.05, 0.02, 0.05, 0.05);
    // A
    t(0.36, 0.02, 0.5, 0.62, 0.04); t(0.5, 0.62, 0.66, 0.02, 0.09); t(0.42, 0.22, 0.6, 0.22, 0.035);
    // L, oversized
    t(0.94, 0, 0.94, 1.4, 0.16); t(0.8, 1.4, 1.1, 1.4, 0.05); t(0.76, 0.02, 1.42, 0.02, 0.06);
    t(1.42, 0.02, 1.46, 0.14, 0.04);
    // O
    for (let i = 0; i < 14; i++) {
      const a = i * Math.PI / 7, b = (i + 1) * Math.PI / 7;
      t(1.52 + 0.23 * Math.cos(a), 0.36 + 0.28 * Math.sin(a), 1.52 + 0.23 * Math.cos(b), 0.36 + 0.28 * Math.sin(b), 0.06);
    }
    // N
    t(1.86, 0.06, 1.86, 0.68, 0.045); t(1.86, 0.68, 2.16, 0.06, 0.09); t(2.16, 0.06, 2.16, 0.72, 0.045);
    // E
    t(2.36, 0.06, 2.36, 0.72, 0.09); t(2.3, 0.7, 2.68, 0.7, 0.04);
    t(2.36, 0.4, 2.58, 0.4, 0.04); t(2.3, 0.07, 2.66, 0.07, 0.04);
  };
  letrero((s, y) => [4.75 + s, 3.82 + y, F - 0.05]);
  aviso('frente', 4.75, 7.45, 3.38, 3.68, F - 0.03, 'ASESORES DE IMAGEN', {fondo: W, tinta: ORO});
  letrero((s, y) => [L - 0.05, 3.1 + y * 0.66, 1.98 - s * 0.66]);
  aviso('izq', 0.2, 1.98, 2.8, 3.0, L - 0.03, 'ASESORES DE IMAGEN', {fondo: W, tinta: ORO});

  // ---------- Graffiti ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const dx = x1 - x0, dy = y1 - y0, n = Math.sqrt(dx * dx + dy * dy) || 1;
      const a = -dy / n * w / 2, b = dx / n * w / 2;
      cuad([x0 + a, y0 + b, z], [x1 + a, y1 + b, z], [x1 - a, y1 - b, z], [x0 - a, y0 - b, z], 'liso', color);
    }
  };
  for (let k = 0; k < 11; k++) {
    const x = 4.8 + k * 0.27, h = 1.95 + 0.4 * Math.sin(k * 2.1), pts = [];
    for (let i = 0; i <= 8; i++) {
      const v = i / 8;
      pts.push([x + 0.13 * Math.sin(v * 5 + k * 1.3), 0.3 + v * h]);
    }
    trazo(pts, 0.06 + 0.025 * (k % 3), F - 0.012 - k * 0.001, k % 2 ? GRAF : 0x858b95);
    if (k % 2 === 0) {
      const c = [], cy = 1.0 + 0.35 * (k % 3);
      for (let i = 0; i <= 8; i++) c.push([x + 0.15 * Math.cos(i * 0.7), cy + 0.2 * Math.sin(i * 0.7)]);
      trazo(c, 0.05, F - 0.026, GRAF);
    }
  }
  const zg = F2 - 0.015;
  for (let k = 0; k < 3; k++) {
    const c = [];
    for (let i = 0; i <= 9; i++) c.push([8.45 + k * 0.23 + 0.12 * Math.cos(i * 0.7), 0.95 + 0.2 * Math.sin(i * 0.7)]);
    trazo(c, 0.035, zg, GRAF);
  }
  trazo([[8.8, 1.2], [8.9, 1.4], [9.15, 1.45], [9.5, 1.3], [9.85, 1.25], [10.05, 1.42], [10.1, 0.95]], 0.035, zg, GRAF);
  trazo([[9.6, 1.15], [9.6, 0.75], [9.45, 0.2]], 0.035, zg, GRAF);
  trazo([[9.42, 0.8], [9.8, 0.85]], 0.035, zg, GRAF);
  trazo([[10.0, 0.95], [10.25, 0.95]], 0.035, zg, GRAF);
  trazo([[10.6, 1.35], [10.45, 1.25], [10.45, 1.0], [10.62, 0.95]], 0.035, zg, GRAF);
  trazo([[10.7, 1.1], [10.75, 0.65], [10.92, 0.75], [10.75, 0.9], [10.88, 1.05], [10.7, 1.1]], 0.035, zg, GRAF);
  trazo([[10.98, 0.85], [11.03, 0.45], [11.14, 0.45], [11.16, 0.85]], 0.035, zg, GRAF);

  // ---------- Recessed right wing: tall window ----------
  const a0 = 9.05, a1 = 10.3;
  ventana('frente', a0, a1, 1.6, 5.5, F2, {vidrio: 0x8295a3, marco: MARCO, nx: 2, ny: 7});
  // blinds in the upper rows
  rejilla(a0 + 0.07, a1 - 0.07, 4.4, 5.43, 2, 2, (x0, x1, y0, y1) => {
    pano('frente', x0, x1, y0, y1, F2 - 0.035, 'liso', 0xb9bec2);
  }, {margenX: 0.04, margenY: 0.04});
  // folding security grille in the lower rows
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 4; j++) {
      const x = a0 + 0.08 + i * 0.136, y = 1.68 + j * 0.33;
      cuad([x, y, F2 - 0.05], [x + 0.02, y, F2 - 0.05], [x + 0.136, y + 0.33, F2 - 0.05], [x + 0.116, y + 0.33, F2 - 0.05], 'metal', 0xa9a99f);
      cuad([x + 0.116, y, F2 - 0.052], [x + 0.136, y, F2 - 0.052], [x + 0.02, y + 0.33, F2 - 0.052], [x, y + 0.33, F2 - 0.052], 'metal', 0xa9a99f);
    }
  }
  caja(a0 - 0.12, a1 + 0.1, 1.48, 1.6, F2 - 0.12, F2, 'liso', W2);
  // floodlight, conduit and downpipe
  caja(9.9, 9.96, 5.98, 6.04, F2 - 0.2, F2, 'metal', NEGRO);
  caja(9.82, 10.04, 6.0, 6.14, F2 - 0.3, F2 - 0.15, 'metal', NEGRO);
  trazo([[8.1, 5.7], [9.93, 5.98]], 0.04, F2 - 0.02, NEGRO);
  caja(8.02, 8.12, 0, 6.6, F2 - 0.1, F2, 'metal', W2);

  // ---------- Return wall: narrow window and hanging banner ----------
  ventana('der', 0.32, 1.08, 1.5, 4.25, R, {vidrio: 0x4b5960, marco: MARCO, nx: 1, ny: 5});
  caja(R, R + 0.09, 1.4, 1.5, 0.26, 1.14, 'liso', W2);
  caja(R, R + 0.07, 4.25, 7.3, 0.15, 1.15, 'liso', 0x55719a);
  const b = R + 0.07;
  for (let i = 0; i < 14; i++) {
    const y = 4.3 + i * 0.18, c = i % 2 ? 0xe4e2dc : 0x2d3f66;
    pano('der', 0.16, 0.22, y, y + 0.1, b + 0.005, 'liso', c);
    pano('der', 1.08, 1.14, y, y + 0.1, b + 0.005, 'liso', c);
  }
  pano('der', 0.23, 1.07, 4.35, 6.85, b + 0.008, 'liso', 0xc8744a);
  aviso('der', 0.15, 1.15, 6.88, 7.3, b + 0.01, 'OROCCA', {fondo: 0x4b9a9c, tinta: 0xe8f0ee});
  const q = b + 0.014;
  cuad([q, 5.5, 0.42], [q, 5.6, 0.86], [q, 6.65, 0.74], [q, 6.65, 0.54], 'liso', 0x241a1c);
  pano('der', 0.57, 0.71, 6.25, 6.52, q + 0.005, 'liso', 0x8f5a42);
  cuad([q + 0.005, 5.05, 0.36], [q + 0.005, 5.05, 0.92], [q + 0.005, 6.15, 0.78], [q + 0.005, 6.15, 0.5], 'liso', 0xd9cfc4);
  for (let i = 0; i < 5; i++) {
    const y = 5.12 + i * 0.2, c = i % 2 ? 0x2c2a30 : 0xb8433c;
    cuad([q + 0.01, y, 0.43], [q + 0.01, y + 0.1, 0.64], [q + 0.01, y + 0.17, 0.64], [q + 0.01, y + 0.07, 0.43], 'liso', c);
    cuad([q + 0.01, y + 0.1, 0.64], [q + 0.01, y, 0.85], [q + 0.01, y + 0.07, 0.85], [q + 0.01, y + 0.17, 0.64], 'liso', c);
  }
  pano('der', 0.46, 0.6, 4.4, 5.05, q + 0.005, 'liso', 0x8f5a42);
  pano('der', 0.68, 0.82, 4.4, 5.05, q + 0.005, 'liso', 0x8f5a42);

  // ---------- Left facade: two double-height windows ----------
  ventana('izq', 2.1, 5.0, 0.6, 5.15, L, {vidrio: 0x788790, marco: MARCO, nx: 4, ny: 6});
  ventana('izq', 5.45, 8.9, 0.45, 5.0, L, {vidrio: 0x5d6a70, marco: MARCO, nx: 4, ny: 6});
  rejilla(2.17, 4.93, 2.9, 5.08, 4, 3, (z0, z1, y0, y1) => {
    pano('izq', z0, z1, y0, y1, L - 0.035, 'liso', 0xaeb3b3);
  }, {margenX: 0.05, margenY: 0.05});
  pano('izq', 2.2, 4.9, 2.2, 2.75, L - 0.035, 'liso', 0x6c3a55);
  pano('izq', 5.55, 8.8, 2.05, 2.6, L - 0.035, 'liso', 0x6c3a55);
  caja(L - 0.08, L, 0.5, 0.6, 2.0, 5.1, 'liso', W2);
  caja(L - 0.08, L, 0.35, 0.45, 5.35, 9.0, 'liso', W2);

  // ---------- Back: inferred, plain with small windows ----------
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 1.2 + i * 2.2, 2.4 + i * 2.2, 4.1, 5.3, 9.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 9.0, 10.2, 4.1, 5.3, 9.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
