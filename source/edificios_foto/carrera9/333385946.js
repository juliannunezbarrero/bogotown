export const medidas = { ancho: 5.4, fondo: 19.9, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad8, LADR = 0x96694f, GRIS = 0x77736b, NEGRO = 0x1d1f22;
  const AZUL = 0x6f86bd, AMAR = 0xd9a520, ROSA = 0xb0486a, ZINC = 0x8d9092;
  const zB = 7;

  // ---------- Rear brick volume ----------
  caja(0.05, 5.35, 0, 6.15, zB, 19.8, 'ladrillo', LADR);
  caja(0, 5.4, 6.1, 6.3, zB - 0.06, zB + 0.2, 'concreto', GRIS);
  caja(0, 5.4, 6.1, 6.3, 19.64, 19.86, 'concreto', GRIS);
  caja(0, 0.22, 6.1, 6.3, zB + 0.2, 19.64, 'concreto', GRIS);
  caja(5.18, 5.4, 6.1, 6.3, zB + 0.2, 19.64, 'concreto', GRIS);
  techo(0.22, 5.18, zB + 0.2, 19.64, 6.17, 'concreto', 0x86837c);
  // worn plaster patches on the party walls
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 2.9;
    pano('izq', z, z + 1.5 + (i % 2) * 0.6, 3.6 + (i % 2) * 0.7, 5.3 + (i % 2) * 0.5, 0.025, 'concreto', i % 2 ? 0xa59a8b : 0xb3ada2);
    pano('der', z + 0.4, z + 1.8, 3.2 + (i % 2) * 0.8, 5.0 + (i % 2) * 0.6, 5.375, 'concreto', i % 2 ? 0xb3ada2 : 0xa08f7e);
  }
  pano('izq', zB, 19.8, 0, 2.6, 0.03, 'liso', BLANCO);
  pano('der', zB, 19.8, 0, 2.6, 5.37, 'concreto', 0xaaa69d);
  // upper front window
  ventana('frente', 2.55, 4.75, 4.45, 5.75, zB, {vidrio: 0x9aa6a8, marco: 0x4a4b4a, nx: 3, ny: 1});
  caja(2.45, 4.85, 4.3, 4.4, zB - 0.1, zB, 'concreto', GRIS);
  // back facade
  rejilla(0.5, 4.9, 3.3, 5.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, 19.8, {vidrio: 0x7f8c90, marco: 0x4a4b4a, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 2.1, 3.1, 0, 2.2, 19.83, 'metal', 0x55585a);

  // ---------- Left passage and barred gate ----------
  caja(0, 0.12, 0, 2.9, 0, zB, 'liso', BLANCO);
  caja(1.22, 1.42, 0, 3.45, -0.02, 0.25, 'liso', BLANCO);
  techo(0.12, 1.4, 0, zB, 0.03, 'concreto', 0x7d7c78);
  pano('frente', 0.3, 1.2, 0.03, 2.2, zB - 0.03, 'metal', 0x4c4f52);
  for (const y of [0.1, 0.85, 1.65, 2.5]) caja(0.1, 1.24, y, y + 0.06, 0.08, 0.13, 'metal', NEGRO);
  for (let i = 0; i <= 9; i++) {
    const x = 0.12 + i * 0.119;
    caja(x, x + 0.028, 0, 2.62, 0.09, 0.12, 'metal', NEGRO);
  }
  // diamond ornament
  const rombo = (cx, cy, r) => {
    const e = 0.035, z = 0.075;
    const q = [[cx, cy + r], [cx + r, cy], [cx, cy - r], [cx - r, cy]];
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      const k = (r - e) / r;
      cuad([a[0], a[1], z], [b[0], b[1], z],
        [cx + (b[0] - cx) * k, cy + (b[1] - cy) * k, z],
        [cx + (a[0] - cx) * k, cy + (a[1] - cy) * k, z], 'metal', NEGRO);
    }
  };
  rombo(0.66, 1.28, 0.36);
  // rusty frame above the gate
  caja(0.02, 0.09, 2.85, 3.5, 0.06, 0.13, 'metal', 0x6d5a50);
  caja(0.02, 1.3, 3.42, 3.5, 0.06, 0.13, 'metal', 0x6d5a50);
  caja(0.02, 1.3, 2.88, 2.95, 0.06, 0.13, 'metal', 0x6d5a50);
  for (let i = 0; i < 8; i++) {
    const x = 0.09 + i * 0.145;
    cuad([x, 2.93, 0.1], [x + 0.02, 2.93, 0.1], [x + 0.165, 3.44, 0.1], [x + 0.145, 3.44, 0.1], 'metal', 0x9a9c9d);
    cuad([x + 0.145, 2.93, 0.11], [x + 0.165, 2.93, 0.11], [x + 0.02, 3.44, 0.11], [x, 3.44, 0.11], 'metal', 0x9a9c9d);
  }

  // ---------- Motorcycle wash shop ----------
  caja(1.4, 3.05, 0, 3.45, 0, zB, 'liso', 0x55707a);
  caja(3.05, 5.35, 0, 3.45, 1.6, zB, 'liso', 0x3a3d40);
  caja(3.05, 5.35, 2.5, 3.45, 0, 1.6, 'liso', 0x2b3036);
  caja(5.2, 5.35, 0, 2.5, 0, 1.6, 'liso', 0x34383c);
  pano('izq', 0.25, zB, 0, 3.45, 1.385, 'liso', BLANCO);
  techo(3.05, 5.2, 0, 1.6, 0.04, 'concreto', 0x68676a);
  caja(3.05, 5.35, 0, 0.12, -0.12, 0, 'concreto', 0x7a4a48);

  // sloped corrugated roof with closed sides
  const y0 = 3.55, y1 = 4.05, zf = -0.4;
  inclinado(1.3, 5.4, y0, zf, y1, zB, 'metal', ZINC);
  for (let i = 0; i < 20; i++) {
    const x = 1.34 + i * 0.205;
    inclinado(x, x + 0.08, y0 + 0.025, zf, y1 + 0.025, zB, 'metal', 0xa5a8a9);
  }
  const yEn0 = y0 + (y1 - y0) * (0 - zf) / (zB - zf);
  for (const x of [1.4, 5.35])
    cuad([x, 3.44, 0], [x, 3.44, zB], [x, y1, zB], [x, yEn0, 0], 'liso', 0x8a8c8c);
  caja(1.3, 3.7, 3.4, 3.58, zf, 0, 'liso', AZUL);
  caja(3.7, 5.4, 3.4, 3.58, zf, 0, 'liso', ROSA);

  // ---------- Mural ----------
  const m = -0.015;
  pano('frente', 1.42, 3.05, 0, 3.4, m, 'liso', 0x3f6f86);
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([1.42, 1.5], [2.2, 2.1], [1.9, 3.4], [1.42, 3.4], -0.022, 0x6d8c3f);
  q([2.2, 1.7], [3.05, 1.3], [3.05, 2.5], [2.5, 2.9], -0.022, 0x7f9a3c);
  q([1.75, 2.75], [2.7, 2.9], [2.6, 3.3], [1.65, 3.25], -0.026, 0x2f4668);
  q([1.42, 0], [3.05, 0], [3.05, 0.45], [1.42, 0.3], -0.022, 0x9fc4d8);
  q([1.6, 0.1], [2.4, 0.05], [2.1, 0.5], [1.75, 0.42], -0.026, 0xd6e6ec);
  const disco = (cx, cy, r, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(1.82, 0.72, 0.36, -0.03, 0x17191b);
  disco(1.82, 0.72, 0.24, -0.034, 0x7d868a);
  disco(1.82, 0.72, 0.08, -0.038, 0x17191b);
  disco(2.72, 0.66, 0.31, -0.03, 0x17191b);
  disco(2.72, 0.66, 0.19, -0.034, 0x7d868a);
  q([1.95, 0.6], [2.6, 0.55], [2.6, 1.15], [2.0, 1.3], -0.032, 0x25282b);
  q([1.8, 0.75], [1.9, 0.72], [2.1, 1.75], [1.98, 1.78], -0.036, 0x2a2d30);
  q([1.9, 1.35], [2.45, 1.05], [2.6, 1.45], [2.02, 1.85], -0.04, 0xe6e8e6);
  q([2.45, 1.05], [2.95, 1.15], [3.0, 1.35], [2.55, 1.45], -0.04, 0xe6e8e6);
  q([1.55, 1.05], [2.0, 1.15], [2.0, 1.28], [1.6, 1.17], -0.04, 0xe6e8e6);
  q([1.82, 1.8], [2.25, 1.9], [2.24, 1.96], [1.8, 1.87], -0.04, 0x17191b);

  // ---------- Signs ----------
  caja(2.8, 4.45, 2.5, 3.36, -0.1, 0, 'liso', 0x24282d);
  aviso('frente', 2.85, 4.4, 2.92, 3.32, -0.115, 'PILEN WILSH', {fondo: 0x2a3138, tinta: 0xe9e4d2});
  aviso('frente', 2.85, 4.4, 2.54, 2.88, -0.115, 'MOTO LAVADO', {fondo: 0x5a2630, tinta: 0xf2f0ea});
  q([3.52, 3.3], [3.62, 3.38], [3.72, 3.3], [3.62, 3.25], -0.125, 0xd8c52a);

  // ---------- Recessed entrance and yellow doors ----------
  caja(3.05, 3.17, 0, 2.5, -0.04, 0.12, 'metal', AMAR);
  caja(4.42, 4.54, 0, 2.5, -0.04, 0.12, 'metal', AMAR);
  caja(4.54, 5.12, 0.08, 2.42, 0.02, 0.08, 'metal', AMAR);
  for (const y of [0.25, 1.35])
    pano('frente', 4.64, 5.02, y, y + 0.95, 0.01, 'metal', 0xb98a1a);
  aviso('frente', 3.3, 4.3, 1.65, 2.3, 1.58, 'SERVICIOS', {fondo: 0xd8d3c4, tinta: 0xb3322c});
  pano('frente', 3.3, 4.3, 0.35, 1.62, 1.58, 'liso', 0xd8d3c4);
  for (let i = 0; i < 6; i++) {
    const y = 0.48 + i * 0.18;
    pano('frente', 3.4, 3.9 + (i % 3) * 0.1, y, y + 0.06, 1.565, 'liso', i % 2 ? 0xb3322c : 0xc9702a);
  }
  ventana('frente', 4.4, 5.12, 0.9, 2.3, 1.6, {vidrio: 0x39444a, marco: 0x55585a, nx: 2});
  // glazed strip above the canopy side
  ventana('frente', 4.52, 5.3, 2.62, 3.32, 0, {vidrio: 0x3a444a, marco: 0x2a2c2e, nx: 2});

  // ---------- Metal flue against the brick wall ----------
  caja(1.65, 1.95, 3.4, 6.95, 6.6, 6.9, 'metal', 0x85878a);
  for (const y of [4.6, 5.6, 6.5]) caja(1.62, 1.98, y, y + 0.06, 6.57, 7.02, 'metal', 0x65676a);
  caja(1.55, 2.05, 6.95, 7.05, 6.5, 7.0, 'metal', 0x6b6d70);
  caja(1.68, 1.92, 7.05, 7.2, 6.63, 6.87, 'metal', 0x6b6d70);
}
