export const medidas = { ancho: 7.7, fondo: 10.6, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242427, NEGRO2 = 0x2d2d31, MARCO = 0x17191c, BORDE = 0x4a4b4f;
  const TEJA = 0x3a3b3f, AMAR = 0xe2a52c, CARTEL = 0xd8c52e, METAL = 0xa9adb0;
  const VID = 0x66777c, W = 7.55, T = 2.4;

  // ---------- Low volume (bar) ----------
  caja(0, W, 0, 4.2, 0, 10.6, 'liso', NEGRO);
  const zA = 3.6, yF = 4.3, yA = 5.6, yB = 5.0;
  for (const x of [T, W]) {
    cuad([x, 4.2, 0], [x, 4.2, zA], [x, yA, zA], [x, yF, 0], 'liso', NEGRO);
    cuad([x, 4.2, zA], [x, 4.2, 10.6], [x, yB, 10.6], [x, yA, zA], 'liso', NEGRO);
  }
  cuad([T, yF, 0], [W, yF, 0], [W, yA, zA], [T, yA, zA], 'metal', TEJA);
  cuad([T, yA, zA], [W, yA, zA], [W, yB, 10.6], [T, yB, 10.6], 'metal', TEJA);
  pano('fondo', T, W, 4.2, yB, 10.6, 'liso', NEGRO);
  pano('frente', T, W, 4.2, yF, 0, 'liso', NEGRO);
  // light edge along the sloping roof
  cuad([W + 0.03, yF - 0.1, 0], [W + 0.03, yA - 0.1, zA], [W + 0.03, yA + 0.02, zA], [W + 0.03, yF + 0.02, 0], 'metal', BORDE);
  cuad([W + 0.03, yA - 0.1, zA], [W + 0.03, yB - 0.1, 10.6], [W + 0.03, yB + 0.02, 10.6], [W + 0.03, yA + 0.02, zA], 'metal', BORDE);
  cuad([W, yF + 0.02, 0], [W + 0.03, yF + 0.02, 0], [W + 0.03, yA + 0.02, zA], [W, yA + 0.02, zA], 'metal', BORDE);
  cuad([W, yA + 0.02, zA], [W + 0.03, yA + 0.02, zA], [W + 0.03, yB + 0.02, 10.6], [W, yB + 0.02, 10.6], 'metal', BORDE);

  // ---------- Tall gabled volume ----------
  const z0 = 0.6, z1 = 9.8, zm = 5.2, e = 9.5, c = 10.75;
  caja(0, T, 4.1, 9.4, z0, z1, 'concreto', NEGRO2);
  for (const x of [0, T]) {
    cuad([x, 9.4, z0], [x, 9.4, zm], [x, c, zm], [x, e, z0], 'concreto', NEGRO2);
    cuad([x, 9.4, zm], [x, 9.4, z1], [x, e, z1], [x, c, zm], 'concreto', NEGRO2);
  }
  pano('frente', 0, T, 9.4, e, z0, 'liso', NEGRO2);
  pano('fondo', 0, T, 9.4, e, z1, 'liso', NEGRO2);
  cuad([0, e, z0], [T, e, z0], [T, c, zm], [0, c, zm], 'metal', TEJA);
  cuad([0, c, zm], [T, c, zm], [T, e, z1], [0, e, z1], 'metal', TEJA);
  cuad([T + 0.04, e - 0.08, z0], [T + 0.04, c - 0.08, zm], [T + 0.04, c + 0.03, zm], [T + 0.04, e + 0.03, z0], 'metal', 0x77797c);
  cuad([T + 0.04, c - 0.08, zm], [T + 0.04, e - 0.08, z1], [T + 0.04, e + 0.03, z1], [T + 0.04, c + 0.03, zm], 'metal', 0x77797c);
  cuad([T, e + 0.03, z0], [T + 0.04, e + 0.03, z0], [T + 0.04, c + 0.03, zm], [T, c + 0.03, zm], 'metal', 0x77797c);
  cuad([T, c + 0.03, zm], [T + 0.04, c + 0.03, zm], [T + 0.04, e + 0.03, z1], [T, e + 0.03, z1], 'metal', 0x77797c);
  caja(T, T + 0.06, 5, 9.45, z0, z0 + 0.07, 'metal', BORDE);

  // Rooftop block
  caja(0, 1.4, 9.4, 11.8, 2.2, 6.5, 'concreto', NEGRO);
  for (const x of [0, 1.4]) {
    cuad([x, 11.8, 2.2], [x, 11.8, 4.5], [x, 12.2, 4.5], [x, 11.85, 2.2], 'concreto', NEGRO);
    cuad([x, 11.8, 4.5], [x, 11.8, 6.5], [x, 11.85, 6.5], [x, 12.2, 4.5], 'concreto', NEGRO);
  }
  cuad([0, 11.85, 2.2], [1.4, 11.85, 2.2], [1.4, 12.2, 4.5], [0, 12.2, 4.5], 'metal', TEJA);
  cuad([0, 12.2, 4.5], [1.4, 12.2, 4.5], [1.4, 11.85, 6.5], [0, 11.85, 6.5], 'metal', TEJA);
  caja(0.5, 0.9, 12.0, 12.3, 4.3, 4.7, 'ladrillo', 0x6b4638);
  caja(0.2, 1.4, 9.4, 10.85, 6.5, 7.5, 'concreto', NEGRO);

  // Dark perforated mesh on the street face of the tall volume
  pano('frente', 0.03, T - 0.03, 4.5, 9.4, z0 - 0.02, 'metal', 0x303238);
  for (let i = 0; i <= 4; i++) {
    const x = 0.02 + i * 0.58;
    caja(x, x + 0.04, 4.2, 9.42, z0 - 0.07, z0, 'metal', 0x45484e);
  }
  for (let j = 0; j <= 8; j++) {
    const y = 4.5 + j * 0.6;
    caja(0, T, y, y + 0.04, z0 - 0.06, z0, 'metal', 0x45484e);
  }

  // DIAVLA sign on the gabled wall
  aviso('der', 1.3, 4.9, 7.8, 9.1, T + 0.03, 'D·I·AV·L·A', {fondo: NEGRO2, tinta: 0xf2f2f2});

  // Galvanised duct
  caja(T - 0.05, T + 0.4, 4.9, 10.2, 9.25, 9.7, 'metal', METAL);
  for (let j = 0; j < 6; j++) caja(T - 0.05, T + 0.44, 5.5 + j * 0.85, 5.56 + j * 0.85, 9.21, 9.74, 'metal', 0xc3c6c8);
  caja(T - 0.1, T + 0.52, 10.2, 10.6, 9.12, 9.82, 'metal', 0xb9bbb8);

  // Tanks, pipes and dish on the low roof
  caja(3.2, 4.1, 5.3, 6.4, 3.8, 4.7, 'liso', 0x15161a);
  caja(3.12, 4.18, 6.4, 6.5, 3.72, 4.78, 'liso', 0x22242a);
  caja(3.0, 3.6, 4.6, 5.55, 1.1, 1.8, 'liso', 0xb9b9b2);
  caja(3.0, 3.5, 4.8, 5.7, 2.1, 2.5, 'liso', 0xc9c9c2);
  caja(3.6, 3.66, 5.3, 6.5, 5.0, 5.06, 'metal', METAL);
  caja(3.6, 3.66, 5.3, 6.5, 5.4, 5.46, 'metal', METAL);
  caja(3.6, 3.66, 6.44, 6.5, 5.0, 5.46, 'metal', METAL);
  caja(3.7, 3.76, 5.2, 6.1, 6.9, 6.96, 'metal', METAL);
  cuad([3.78, 5.8, 6.7], [3.78, 5.95, 7.25], [3.95, 6.45, 7.1], [3.95, 6.3, 6.55], 'metal', 0x77797a);

  // ---------- Right side, facing the car park ----------
  caja(W, W + 0.05, 0.45, 1.1, 0, 10.6, 'liso', AMAR);
  for (let i = 0; i < 11; i++) caja(W, W + 0.07, 0.45, 1.1, 0.75 + i * 0.95, 0.83 + i * 0.95, 'liso', 0x1b1b1c);
  caja(W, W + 0.05, 3.85, 3.93, 0.2, 7.4, 'metal', BORDE);
  caja(W, W + 0.05, 1.1, 3.93, 7.4, 7.47, 'metal', BORDE);
  caja(W, W + 0.05, 3.4, 3.46, 7.47, 10.4, 'metal', BORDE);
  caja(W, W + 0.05, 1.1, 3.46, 10.34, 10.4, 'metal', BORDE);
  caja(W, W + 0.1, 4.1, 4.28, 2.8, 3.1, 'liso', 0xcfcfc4);
  const s = W + 0.03, op = {fondo: CARTEL, tinta: 0x25241c};
  aviso('der', 1.1, 2.3, 1.65, 2.4, s, 'PARQUEADERO', op);
  aviso('der', 3.7, 4.65, 2.0, 2.4, s, 'CLIENTES', op);
  aviso('der', 3.2, 4.15, 1.3, 1.7, s, 'AVISO', op);
  aviso('der', 5.2, 7.05, 1.8, 2.5, s, 'POR FAVOR PARQUEAR EN REVERSA', op);
  aviso('der', 8.8, 9.35, 1.8, 2.35, s, 'PARE', {fondo: 0xe58a22, tinta: 0x25241c});
  caja(W, W + 0.08, 1.25, 1.85, 2.75, 3.0, 'liso', 0xa8281f);

  // ---------- Main facade: glazed bar front ----------
  const zF = -0.12;
  caja(0, W, 0, 0.5, zF, 0, 'liso', 0x22272d);
  for (const [a, b] of [[0, 0.12], [5.2, 5.42], [7.38, W]]) caja(a, b, 0, 4.2, zF - 0.04, 0, 'metal', MARCO);
  caja(0, W, 2.72, 2.95, zF - 0.02, 0, 'metal', 0x2b211d);
  caja(0, W, 4.02, 4.2, zF - 0.04, 0, 'metal', MARCO);
  ventana('frente', 0.12, 5.2, 0.5, 2.72, 0, {vidrio: VID, marco: MARCO, nx: 5, ny: 4, saliente: 0.08});
  ventana('frente', 0.12, 5.2, 2.95, 4.02, 0, {vidrio: 0x56656b, marco: MARCO, nx: 2, ny: 1, saliente: 0.06});
  // glazed door bay
  ventana('frente', 5.42, 7.38, 0.5, 2.72, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 4, saliente: 0.08});
  ventana('frente', 5.42, 7.38, 2.95, 4.02, 0, {vidrio: 0x56656b, marco: MARCO, nx: 2, ny: 1, saliente: 0.06});
  caja(6.36, 6.44, 0.05, 2.72, zF - 0.03, 0, 'metal', MARCO);
  caja(6.28, 6.32, 1.0, 1.5, zF - 0.08, 0, 'metal', METAL);

  // Ironwork arches in the transom
  const arco = (cx, rx) => {
    const n = 12, y0 = 2.95, ry = 0.98, zz = -0.08, g = 0.07;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      cuad([cx + rx * Math.cos(a), y0 + ry * Math.sin(a), zz],
           [cx + rx * Math.cos(b), y0 + ry * Math.sin(b), zz],
           [cx + (rx - g) * Math.cos(b), y0 + (ry - g) * Math.sin(b), zz],
           [cx + (rx - g) * Math.cos(a), y0 + (ry - g) * Math.sin(a), zz], 'metal', MARCO);
    }
    for (const t of [0.25, 0.75]) {
      const a = Math.PI * t, dx = Math.cos(a), dy = Math.sin(a);
      cuad([cx - 0.03, y0, zz], [cx + 0.03, y0, zz],
           [cx + rx * dx + 0.03, y0 + ry * dy, zz], [cx + rx * dx - 0.03, y0 + ry * dy, zz], 'metal', MARCO);
    }
  };
  arco(1.4, 1.24);
  arco(3.92, 1.24);
  arco(6.4, 0.95);

  // Lettering over the shopfront
  caja(0.14, 2.6, 2.9, 3.62, -0.2, 0, 'liso', 0x4a2a20);
  aviso('frente', 0.14, 2.6, 2.9, 3.62, -0.22, 'MENTO', {fondo: 0x4a2a20, tinta: 0xd5ddd6});
  aviso('frente', 5.5, 6.5, 3.05, 3.4, -0.14, 'VEDADO', {fondo: 0x262a2c, tinta: 0xd8d8d0});

  // Sloping glazed canopy with steel ribs
  inclinado(0, W, 4.12, -0.75, 4.42, 0.1, 'vidrio', 0x4d565b);
  caja(0, W, 4.03, 4.14, -0.8, -0.72, 'metal', MARCO);
  caja(0, W, 4.2, 4.44, 0, 0.12, 'metal', MARCO);
  for (let i = 0; i <= 6; i++) {
    const x = i * (W - 0.08) / 6;
    for (const q of [x, x + 0.08])
      cuad([q, 4.02, -0.78], [q, 4.05, 0], [q, 4.45, 0.05], [q, 4.18, -0.78], 'metal', MARCO);
    cuad([x, 4.18, -0.78], [x + 0.08, 4.18, -0.78], [x + 0.08, 4.46, 0.05], [x, 4.46, 0.05], 'metal', MARCO);
  }

  // Round projecting VEDADO BAR sign
  const cy = 3.05, cz = -0.72, R = 0.5, xa = 7.2, xb = 7.36, N = 20;
  caja(7.25, 7.31, 3.02, 3.08, -0.3, 0, 'metal', MARCO);
  for (let i = 0; i < N; i++) {
    const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
    const P = (x, r, t) => [x, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    cuad(P(xa, R, a), P(xa, R, b), P(xb, R, b), P(xb, R, a), 'metal', 0x18191b);
    for (const [x, d] of [[xa, -0.01], [xb, 0.01]]) {
      cuad(P(x, R, a), P(x, R, b), P(x, 0.03, b), P(x, 0.03, a), 'liso', 0x18191b);
      cuad(P(x + d, R - 0.06, a), P(x + d, R - 0.06, b), P(x + d, 0.02, b), P(x + d, 0.02, a), 'liso', 0xe6e6df);
    }
  }
  const tinta = {fondo: 0xe6e6df, tinta: 0x1b1b1b};
  aviso('izq', cz - 0.34, cz + 0.34, 3.08, 3.3, xa - 0.025, 'VEDADO BAR', tinta);
  aviso('der', cz - 0.34, cz + 0.34, 3.08, 3.3, xb + 0.025, 'VEDADO BAR', tinta);
  pano('izq', cz - 0.2, cz + 0.2, 2.86, 3.02, xa - 0.025, 'liso', 0x55575a);
  pano('der', cz - 0.2, cz + 0.2, 2.86, 3.02, xb + 0.025, 'liso', 0x55575a);

  // ---------- Back: service wall ----------
  caja(5.6, 6.6, 0, 2.2, 10.54, 10.6, 'metal', 0x3c3f43);
  pano('fondo', 5.65, 6.55, 0.05, 2.15, 10.6, 'metal', 0x4a4d52);
  pano('fondo', 1.0, 2.2, 2.4, 3.2, 10.6, 'vidrio', 0x4d5a60);
  pano('fondo', 3.2, 4.4, 2.4, 3.2, 10.6, 'vidrio', 0x4d5a60);
}
