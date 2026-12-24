export const medidas = { ancho: 18.1, fondo: 17.2, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d20, VIGA = 0x252a31, ROJO = 0xb3242b, ROJO2 = 0xa82630, CREMA = 0xc9c4b3;
  const VID = 0x2b343b, BLANCO = 0xe9ebee, NEON = 0xff4a3a, LUZ = 0xf0e6a8, GRIS = 0xb9bec2;
  // flat stroke parallel to the main facade
  const trazo = (x1, y1, x2, y2, t, z, color) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad([x1 + nx, y1 + ny, z], [x2 + nx, y2 + ny, z], [x2 - nx, y2 - ny, z], [x1 - nx, y1 - ny, z], 'liso', color);
  };
  const disco = (cx, cy, r, z, color) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -1.5 + 3 * i / n, b = -1.5 + 3 * (i + 1) / n;
      cuad([cx - r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z], [cx - r * Math.cos(b), cy + r * Math.sin(b), z], 'liso', color);
    }
  };
  const hojas = (x, y, z, s, k) => {
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + k * 1.3, r = s * (0.75 + 0.25 * Math.sin(i * 2.1 + k));
      const c = Math.cos(a), d = Math.sin(a), w = s * 0.2;
      const col = [0x4f7a35, 0x3c652c, 0x86a044][(i + k) % 3];
      const h = s * (0.8 + 0.35 * Math.sin(i * 1.7 + k));
      cuad([x - d * w * 0.5, y - 0.02, z + c * w * 0.5], [x + d * w * 0.5, y - 0.02, z - c * w * 0.5],
           [x + c * r * 0.7 + d * w, y + h, z + d * r * 0.7 - c * w], [x + c * r * 0.7 - d * w, y + h, z + d * r * 0.7 + c * w], 'liso', col);
    }
  };

  // ===== LEFT WING: red taqueria =====
  caja(0.1, 7.1, 0, 3.2, 0.8, 16.7, 'liso', ROJO2);
  pano('izq', 0.8, 16.7, 0, 3.2, 0.09, 'concreto', 0x8d8880);
  pano('fondo', 0.1, 7.1, 0, 3.2, 16.71, 'concreto', 0x9a958c);
  techo(0.1, 7.1, 0.8, 16.7, 3.22, 'concreto', 0x6d6d6b);
  // painted brick base, either side of the door
  caja(0.1, 2.9, 0, 0.95, 0.7, 0.82, 'ladrillo', 0xb52c34);
  caja(4.1, 7.1, 0, 0.95, 0.7, 0.82, 'ladrillo', 0xb52c34);
  caja(0.1, 2.9, 0.95, 1.03, 0.64, 0.82, 'liso', 0x7e1b22);
  caja(4.1, 7.1, 0.95, 1.03, 0.64, 0.82, 'liso', 0x7e1b22);
  ventana('frente', 0.35, 2.75, 1.05, 2.45, 0.8, {vidrio: 0x3a4246, marco: 0x8e1f27, nx: 4, ny: 2});
  ventana('frente', 4.25, 6.9, 1.05, 2.45, 0.8, {vidrio: 0x3a4246, marco: 0x8e1f27, nx: 4, ny: 2});
  ventana('frente', 3.05, 3.95, 0.08, 2.4, 0.8, {vidrio: 0x2c3032, marco: 0x8e1f27, nx: 2, ny: 3});
  for (const x of [0.1, 2.85, 4.0, 6.98]) caja(x, x + 0.12, 0, 2.6, 0.66, 0.82, 'liso', 0x8e1f27);
  caja(0.1, 7.1, 2.55, 3.05, 0.55, 0.82, 'liso', ROJO);
  aviso('frente', 0.3, 6.9, 2.6, 3.0, 0.54, 'LA BIRRIA DEL GORDO', {fondo: 0xb3242b, tinta: 0xf3ece2});
  inclinado(0.1, 7.1, 3.06, 0.5, 3.5, 2.6, 'metal', 0x9da3a4);
  caja(0.1, 7.1, 3.2, 3.48, 2.5, 2.65, 'metal', 0x4a4d4f);
  for (let i = 0; i <= 7; i++) {
    const x = 0.14 + i * 0.97;
    inclinado(x, x + 0.06, 3.08, 0.5, 3.52, 2.6, 'metal', 0x3a3d3f);
  }
  // second storey: black corrugated volume with shed roof
  caja(0.4, 6.9, 3.2, 5.3, 4, 16.2, 'metal', 0x24272a);
  pano('frente', 0.4, 6.9, 5.3, 6.02, 4, 'metal', 0x24272a);
  for (const x of [0.4, 6.9])
    cuad([x, 5.3, 4], [x, 5.3, 16.2], [x, 5.36, 16.2], [x, 6.04, 4], 'ladrillo', x > 1 ? 0x9b563c : 0x6b4a3c);
  pano('der', 4.6, 16.2, 3.6, 5.3, 6.91, 'ladrillo', 0x9b563c);
  inclinado(0.25, 7.05, 6.1, 3.7, 5.36, 16.4, 'metal', 0x3b4044);
  caja(0.25, 7.05, 5.94, 6.1, 3.7, 4, 'metal', 0x2c3033);
  for (let i = 0; i < 26; i++) caja(0.42 + i * 0.25, 0.49 + i * 0.25, 3.2, 5.95, 3.95, 4.02, 'metal', 0x303438);
  ventana('frente', 1.2, 2.6, 4.0, 5.1, 3.94, {vidrio: VID, marco: 0x111315, nx: 2});
  ventana('frente', 4.4, 5.8, 4.0, 5.1, 3.94, {vidrio: VID, marco: 0x111315, nx: 2});
  ventana('der', 6.5, 8.1, 4.0, 5.0, 6.91, {vidrio: VID, marco: NEGRO, nx: 2});
  rejilla(0.8, 6.5, 3.7, 5.1, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 16.2, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.35, margenY: 0.1});
  // flag on an inclined pole
  cuad([6.55, 2.95, 0.55], [6.6, 2.95, 0.55], [6.6, 4.1, -0.1], [6.55, 4.1, -0.1], 'metal', 0xb0b0b0);
  [0x23744a, 0xe8e6df, 0xb92e35].forEach((c, i) => {
    const y = 4.05 - i * 0.27, z = -0.07 + i * 0.153;
    cuad([6.57, y, z], [6.57, y - 0.27, z + 0.153], [6.2, y - 0.62, z + 0.153], [6.2, y - 0.35, z], 'liso', c);
  });

  // ===== RECESSED CENTRE: patio, back pavilion and street fence =====
  caja(7.1, 13.1, 0, 3.6, 5.1, 16.85, 'liso', 0x2a2b2c);
  techo(7.1, 13.1, 5.1, 16.85, 3.62, 'metal', 0x73777a);
  caja(7.1, 13.1, 3.4, 3.75, 5.1, 5.3, 'metal', 0x4b4640);
  rejilla(7.2, 13.0, 0.1, 2.8, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 5.1, {vidrio: VID, marco: 0x15171a, nx: 2, ny: 2}), {margenX: 0.08, margenY: 0.05});
  rejilla(7.4, 12.8, 1.0, 2.7, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 16.85, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.4, margenY: 0.1});
  // white brick planter wall and ironwork
  caja(7.1, 7.5, 0, 1.15, 0.6, 0.95, 'ladrillo', 0xd9dad8);
  caja(8.3, 11.3, 0, 0.9, 0.6, 1.0, 'ladrillo', 0xd9dad8);
  caja(8.35, 11.25, 0.88, 0.94, 0.65, 0.95, 'liso', 0x3d3327);
  for (let i = 0; i < 9; i++) hojas(8.55 + i * 0.31, 0.93, 0.8, 0.32, i);
  baranda('frente', 7.5, 8.3, 0, 0.75, {alto: 1.15, color: 0xd5d5d0, cada: 0.12});
  baranda('frente', 11.3, 13.1, 0, 0.66, {alto: 2.7, color: 0x121315, cada: 0.13});
  for (const x of [7.12, 8.24, 11.24, 13.0]) caja(x, x + 0.08, 0, 3.2, 0.6, 0.7, 'metal', 0x121315);
  caja(7.1, 13.1, 2.65, 2.72, 0.6, 0.7, 'metal', 0x121315);
  caja(7.1, 13.1, 3.14, 3.24, 0.58, 0.72, 'metal', 0x121315);
  for (let i = 0; i < 15; i++) {
    const x = 7.15 + i * 0.395;
    trazo(x, 2.7, x + 0.395, 3.16, 0.035, 0.65, 0x121315);
    trazo(x, 3.16, x + 0.395, 2.7, 0.035, 0.65, 0x121315);
  }
  for (const x of [7.55, 9.6]) {
    caja(x - 0.02, x + 0.02, 2.5, 2.68, 0.6, 0.64, 'metal', 0x121315);
    disco(x, 2.33, 0.25, 0.61, 0x202020);
    disco(x, 2.33, 0.22, 0.6, 0xe6e2d8);
    trazo(x - 0.13, 2.33, x + 0.13, 2.33, 0.05, 0.59, 0x4a4540);
  }

  // ===== RIGHT WING: CAMACHO'S =====
  caja(13.2, 17.3, 0, 3.2, 1.3, 9, 'liso', NEGRO);
  caja(13.2, 17.3, 3.2, 5.2, 3.2, 9, 'liso', NEGRO);
  caja(13.1, 18.05, 0, 5.2, 9, 17.1, 'liso', 0x222427);
  caja(13.1, 13.2, 0, 5.2, 0.3, 9, 'metal', 0x202327);
  for (let i = 0; i < 18; i++) caja(13.06, 13.11, 0, 5.1, 0.4 + i * 0.26, 0.46 + i * 0.26, 'metal', 0x2b2f34);
  // roof: translucent panels within deep steel fascia
  caja(13.1, 18.1, 5.2, 5.27, 0.3, 17.1, 'liso', GRIS);
  caja(13.1, 18.1, 5.08, 5.6, 0.2, 0.4, 'metal', VIGA);
  caja(13.1, 18.1, 5.08, 5.6, 16.95, 17.15, 'metal', VIGA);
  caja(13.1, 13.28, 5.08, 5.6, 0.4, 16.95, 'metal', VIGA);
  caja(17.92, 18.1, 5.08, 5.6, 0.4, 16.95, 'metal', VIGA);
  for (let i = 0; i < 8; i++) caja(13.35 + i * 0.63, 13.4 + i * 0.63, 5.32, 5.37, 0.16, 0.21, 'metal', 0x4a515a);
  for (let i = 1; i < 14; i++) caja(13.28, 17.92, 5.26, 5.33, 0.4 + i * 1.18, 0.48 + i * 1.18, 'metal', 0x3a4047);
  caja(15.4, 16.8, 5.26, 5.95, 12.2, 13.5, 'metal', 0x8b9093);
  // trusses beneath the canopy
  for (const z of [0.95, 1.8, 2.65]) {
    caja(13.2, 18.0, 5.1, 5.2, z, z + 0.07, 'metal', 0x15181b);
    caja(13.2, 18.0, 4.68, 4.74, z, z + 0.07, 'metal', 0x15181b);
    for (let i = 0; i < 8; i++) {
      const x = 13.2 + i * 0.6;
      trazo(x, i % 2 ? 5.14 : 4.71, x + 0.6, i % 2 ? 4.71 : 5.14, 0.05, z + 0.03, 0x15181b);
    }
  }
  for (let i = 0; i < 6; i++) caja(13.4 + i * 0.88, 13.46 + i * 0.88, 5.1, 5.2, 0.4, 3.25, 'metal', 0x15181b);
  for (let i = 0; i < 7; i++) caja(17.3, 17.95, 5.08, 5.2, 3.4 + i * 0.85, 3.47 + i * 0.85, 'metal', 0x15181b);
  for (const z of [0.3, 3.2, 6.1, 8.85]) caja(17.94, 18.08, 0, 5.2, z, z + 0.14, 'metal', NEGRO);
  caja(17.96, 18.04, 4.68, 4.75, 0.4, 9, 'metal', 0x15181b);
  // front glazing
  ventana('frente', 15.75, 17.25, 1.0, 2.95, 1.3, {vidrio: VID, marco: 0x101214, nx: 2});
  ventana('frente', 14.7, 15.7, 1.0, 2.95, 1.3, {vidrio: 0x23292e, marco: 0x101214, saliente: 0.03});
  caja(14.6, 17.35, 2.98, 3.22, 1.2, 1.32, 'metal', 0x15171a);
  // clerestory behind the sign
  ventana('frente', 14.7, 17.2, 3.35, 4.6, 3.2, {vidrio: 0x272e34, marco: 0x101214, nx: 4});
  // neon burger over derrick
  const zn = 1.25, bx = 15.2;
  trazo(bx - 0.28, 1.1, bx - 0.05, 2.35, 0.025, zn, LUZ);
  trazo(bx + 0.28, 1.1, bx + 0.05, 2.35, 0.025, zn, LUZ);
  for (let i = 0; i < 5; i++) {
    const y0 = 1.1 + i * 0.25, w0 = 0.28 - i * 0.046, w1 = w0 - 0.046;
    trazo(bx - w0, y0, bx + w1, y0 + 0.25, 0.018, zn, i % 2 ? 0xc9ccd0 : 0xd6b34a);
    trazo(bx + w0, y0, bx - w1, y0 + 0.25, 0.018, zn, i % 2 ? 0xc9ccd0 : 0xd6b34a);
    trazo(bx - w0, y0, bx + w0, y0, 0.018, zn, 0xd6b34a);
  }
  trazo(bx - 0.23, 2.4, bx + 0.23, 2.4, 0.09, zn, 0xb98a45);
  trazo(bx - 0.26, 2.48, bx + 0.26, 2.48, 0.05, zn, 0xd9b23c);
  trazo(bx - 0.25, 2.54, bx + 0.25, 2.54, 0.05, zn, 0x6b3b22);
  cuad([bx - 0.26, 2.58, zn], [bx + 0.26, 2.58, zn], [bx + 0.15, 2.78, zn], [bx - 0.15, 2.78, zn], 'liso', 0xb98a45);
  for (const s of [-1, 1]) for (const y of [2.12, 2.78]) {
    trazo(bx + s * 0.32, y, bx + s * 0.4, y + 0.07, 0.035, zn, NEON);
    trazo(bx + s * 0.37, y + 0.08, bx + s * 0.45, y + 0.03, 0.03, zn, NEON);
  }
  // neon ring sign standing over the front glazing
  caja(14.95, 17.15, 3.2, 3.78, 1.32, 1.42, 'liso', 0x1a1112);
  aviso('frente', 15.0, 17.1, 3.27, 3.7, 1.31, 'SOMOS PURO POWER', {fondo: 0x1a1112, tinta: NEON});
  for (const y of [3.23, 3.74]) caja(14.95, 17.15, y, y + 0.03, 1.28, 1.33, 'liso', NEON);

  // CAMACHO'S brush lettering, carried by two rails hung from the beam
  const letras = {
    C: [[[1, 0.86], [0.7, 1], [0.12, 0.42], [0.1, 0.08], [0.95, 0.24]]],
    A: [[[0, 0], [0.55, 1], [0.95, 0]], [[0.12, 0.34], [0.95, 0.4]]],
    M: [[[0.02, 0], [0.18, 1], [0.5, 0.42], [0.8, 1], [1, 0]]],
    H: [[[0.12, 0], [0.12, 1]], [[0.88, -0.12], [0.88, 1.1]], [[0.0, 0.48], [1, 0.58]]],
    O: [[[0.5, 1], [0.1, 0.7], [0.15, 0.1], [0.5, 0], [0.9, 0.35], [0.85, 0.85], [0.5, 1]]],
    S: [[[1, 0.92], [0.55, 1], [0.15, 0.68], [0.88, 0.4], [0.7, 0.05], [0, 0.12]]]
  };
  const base = 3.86, alto = 0.92, paso = 0.42;
  'CAMACHO'.split('').concat(['S']).forEach((l, i) => {
    const x0 = 14.5 + i * paso + (i === 7 ? 0.08 : 0), yb = base + i * 0.015;
    letras[l].forEach(pl => {
      for (let k = 0; k < pl.length - 1; k++)
        trazo(x0 + pl[k][0] * 0.35, yb + pl[k][1] * alto, x0 + pl[k + 1][0] * 0.35, yb + pl[k + 1][1] * alto, 0.085, 0.3 - (k % 2) * 0.004, BLANCO);
    });
  });
  trazo(17.46, 4.68, 17.5, 4.98, 0.07, 0.298, BLANCO);
  caja(14.5, 17.94, 4.12, 4.15, 0.31, 0.35, 'metal', 0x2a2e33);
  caja(14.5, 17.94, 4.7, 4.73, 0.31, 0.35, 'metal', 0x2a2e33);
  for (const x of [14.55, 15.7, 16.8, 17.9]) caja(x, x + 0.03, 4.12, 5.1, 0.32, 0.35, 'metal', 0x2a2e33);

  // entrance: dark doorway and five nested red arches
  pano('frente', 13.3, 14.5, 0, 3.0, 1.29, 'liso', 0x0b0c0d);
  ventana('frente', 13.5, 14.3, 0.05, 2.3, 1.28, {vidrio: 0x171b1e, marco: 0x0e0f10});
  const ax = 13.9;
  for (let k = 0; k < 5; k++) {
    const z = 0.22 + k * 0.21, r = 0.68 - k * 0.035, yc = 3.0 - k * 0.03, t = 0.065;
    caja(ax - r, ax - r + t, 0, yc, z, z + t, 'metal', ROJO);
    caja(ax + r - t, ax + r, 0, yc, z, z + t, 'metal', ROJO);
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * i / 12, b = Math.PI * (i + 1) / 12, q = r - t;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([ax + r * ca, yc + r * sa, z], [ax + r * cb, yc + r * sb, z], [ax + q * cb, yc + q * sb, z], [ax + q * ca, yc + q * sa, z], 'metal', ROJO);
      cuad([ax + r * ca, yc + r * sa, z], [ax + r * cb, yc + r * sb, z], [ax + r * cb, yc + r * sb, z + t], [ax + r * ca, yc + r * sa, z + t], 'metal', 0xc4323a);
      cuad([ax + q * ca, yc + q * sa, z], [ax + q * cb, yc + q * sb, z], [ax + q * cb, yc + q * sb, z + t], [ax + q * ca, yc + q * sa, z + t], 'metal', 0x861a21);
    }
  }
  // round neon hand sign with the vertical strip below
  caja(ax - 0.03, ax + 0.03, 3.1, 3.64, 0.23, 0.28, 'metal', ROJO);
  disco(ax, 2.9, 0.34, 0.25, ROJO);
  disco(ax, 2.9, 0.3, 0.235, 0x111214);
  const zh = 0.222;
  trazo(ax - 0.08, 2.75, ax + 0.08, 2.75, 0.02, zh, LUZ);
  trazo(ax - 0.08, 2.75, ax - 0.1, 2.93, 0.02, zh, LUZ);
  trazo(ax + 0.08, 2.75, ax + 0.1, 2.93, 0.02, zh, LUZ);
  trazo(ax - 0.1, 2.93, ax + 0.1, 2.93, 0.02, zh, LUZ);
  trazo(ax - 0.03, 2.93, ax - 0.02, 3.12, 0.045, zh, LUZ);
  trazo(ax + 0.06, 2.93, ax + 0.1, 3.06, 0.03, zh, LUZ);
  trazo(ax - 0.1, 2.88, ax - 0.17, 3.0, 0.025, zh, LUZ);
  trazo(ax - 0.18, 2.72, ax - 0.06, 2.68, 0.025, zh, LUZ);
  caja(ax - 0.06, ax + 0.06, 1.75, 2.6, 0.24, 0.27, 'liso', 0x111214);
  for (let i = 0; i < 14; i++) trazo(ax - 0.03, 2.52 - i * 0.055, ax + 0.03, 2.52 - i * 0.055, 0.028, 0.232, 0xd8d8d4);

  // street planters, front
  caja(14.6, 18.05, 0, 0.35, 0.22, 1.32, 'liso', 0x202327);
  for (let i = 0; i < 6; i++) {
    const x = 14.68 + i * 0.54 + Math.floor(i / 2) * 0.03;
    caja(x, x + 0.51, 0.35, 1.0, 0.28, 0.78, 'concreto', CREMA);
    caja(x + 0.03, x + 0.48, 0.99, 1.02, 0.31, 0.75, 'liso', 0x3b2f24);
    hojas(x + 0.14, 1.02, 0.45, 0.34, i);
    hojas(x + 0.38, 1.02, 0.6, 0.4, i + 3);
  }
  baranda('frente', 14.6, 18.0, 0.35, 0.86, {alto: 0.98, color: 0x15171a, cada: 0.55});
  // glazed right side with its own planters
  caja(17.3, 18.05, 0, 0.35, 1.32, 9, 'liso', 0x202327);
  rejilla(1.4, 8.9, 1.0, 2.95, 5, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 17.3, {vidrio: VID, marco: 0x101214, nx: 2}), {margenX: 0.04, margenY: 0});
  caja(17.28, 17.38, 2.98, 3.22, 1.3, 9, 'metal', 0x15171a);
  for (let i = 0; i < 13; i++) {
    const z = 1.42 + i * 0.57;
    caja(17.5, 17.92, 0.35, 1.0, z, z + 0.53, 'concreto', CREMA);
    caja(17.53, 17.89, 0.99, 1.02, z + 0.03, z + 0.5, 'liso', 0x3b2f24);
    hojas(17.7, 1.02, z + 0.27, 0.36, i + 1);
  }
  caja(17.2, 17.3, 3.2, 3.78, 1.42, 4.4, 'liso', 0x1a1112);
  aviso('der', 1.5, 4.3, 3.27, 3.7, 17.31, 'SOMOS PURO POWER', {fondo: 0x1a1112, tinta: NEON});
  for (const y of [3.23, 3.74]) caja(17.28, 17.33, y, y + 0.03, 1.42, 4.4, 'liso', NEON);
  ventana('der', 4.8, 8.6, 3.5, 4.6, 17.3, {vidrio: 0x272e34, marco: 0x101214, nx: 4});
  // rear part: party wall ribs, back door and high windows
  for (let i = 0; i < 9; i++) caja(18.04, 18.08, 0, 5.1, 9.4 + i * 0.9, 9.47 + i * 0.9, 'metal', 0x2f3338);
  pano('fondo', 13.6, 14.6, 0, 2.2, 17.12, 'metal', 0x4a4e52);
  rejilla(14.9, 17.9, 2.6, 3.8, 2, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 17.1, {vidrio: VID, marco: 0x101214, nx: 2}), {margenX: 0.2, margenY: 0.1});
}
