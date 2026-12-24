export const medidas = { ancho: 35.3, fondo: 30.5, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4a4e54, OSC = 0x35383d, NEGRO = 0x26282c, JUNTA = 0x2c2f33;
  const CLARO = 0xb4b6b9, BLANCO = 0xe2e4e5, VID = 0x71838d, VOSC = 0x3b464e, PERS = 0xcdd5d9;
  const L = 0.4, R = 29.6, F = 1.5, G = 1.9, B = 29.9, H = 13.2, T = 13.7;

  // ---------- Main volumes ----------
  caja(L, R, 0, H, G, B, 'liso', GRIS);
  caja(R, 31.55, 0, 12.8, 5, 14.2, 'liso', OSC);
  caja(R, 30.9, 0, 12.8, 14.2, B, 'liso', GRIS);
  techo(L + 0.3, R - 0.3, 2.3, B - 0.3, H + 0.02, 'concreto', 0x85868a);

  // Parapets
  caja(L, L + 0.25, H, T, G, B, 'liso', GRIS);
  caja(R - 0.25, R, H, T, G, B, 'liso', GRIS);
  caja(L + 0.25, R - 0.25, H, T, B - 0.25, B, 'liso', GRIS);

  // ---------- Front: solid frame around the glazing ----------
  caja(L, 3.85, 0, 10.95, F, G, 'liso', GRIS);
  caja(26.8, R, 0, 10.95, F, G, 'liso', OSC);
  caja(3.85, 13.5, 3.85, 4.55, F, G, 'liso', NEGRO);
  caja(21.5, 26.8, 3.85, 4.55, F, G, 'liso', NEGRO);
  caja(3.85, 13.5, 0, 0.2, F, G, 'liso', NEGRO);
  caja(21.5, 26.8, 0, 0.2, F, G, 'liso', NEGRO);
  pano('frente', L, 3.85, 0, 3.85, F - 0.02, 'liso', OSC);

  // Sign band, in three colours
  caja(L, 13.05, 10.95, T, 1.3, G, 'liso', GRIS);
  caja(13.05, 20.4, 10.95, T + 0.05, 1.22, G, 'liso', OSC);
  caja(20.4, 26.6, 10.95, T, 1.3, G, 'liso', CLARO);
  caja(26.6, R, 10.95, T, 1.45, G, 'liso', GRIS);

  // Cladding joints
  for (let i = 1; i < 6; i++) pano('frente', L + i * 2.11, L + i * 2.11 + 0.03, 10.95, T, 1.28, 'liso', JUNTA);
  pano('frente', L, 13.05, 13.2, 13.23, 1.28, 'liso', JUNTA);
  pano('frente', L, 13.05, 11.6, 11.63, 1.28, 'liso', JUNTA);
  for (let i = 1; i < 4; i++) pano('frente', 20.4 + i * 1.55, 20.42 + i * 1.55, 10.95, T, 1.28, 'liso', 0x8f9194);
  for (let y = 1.3; y < 10.9; y += 1.3) pano('frente', L, 3.85, y, y + 0.03, F - 0.04, 'liso', JUNTA);
  pano('frente', 2.1, 2.13, 0, 10.95, F - 0.04, 'liso', JUNTA);

  // White columns
  caja(6.7, 7.15, 4.55, 10.95, 1.6, G, 'liso', BLANCO);
  caja(6.7, 7.1, 0.2, 3.85, 1.6, G, 'liso', BLANCO);
  caja(13.3, 13.8, 4.55, 10.95, 1.55, G, 'liso', BLANCO);
  caja(20.1, 20.6, 6, 10.95, 1.55, G, 'liso', BLANCO);

  // Curtain wall on the upper two storeys
  const g = 1.84;
  const muro = (a0, a1, y0, n, col) => {
    const w = (a1 - a0) / n;
    const ys = y0 < 5 ? [y0, 6.6, 8.55, 10.95] : [y0, 8.55, 10.95];
    for (let i = 0; i < n; i++) for (let j = 0; j < ys.length - 1; j++)
      ventana('frente', a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], g, {vidrio: col, marco: 0x9aa2a6, grosor: 0.03, saliente: 0.03});
    // slab edge seen behind the glass
    caja(a0, a1, 8.5, 8.72, 1.74, G, 'liso', 0xaeb2b1);
  };
  muro(3.85, 6.7, 4.55, 2, VID);
  muro(7.15, 13.3, 4.55, 4, VID);
  muro(13.8, 20.1, 6, 4, VID);
  muro(20.6, 23.3, 4.55, 2, VID);
  muro(23.3, 26.8, 4.55, 2, PERS);
  for (const [a, b] of [[3.85, 6.7], [7.15, 13.3], [20.6, 23.3]])
    pano('frente', a, b, 4.6, 4.8, 1.76, 'liso', 0xb79a35);

  // Ground-floor shop windows
  const vitrina = (a0, a1, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      ventana('frente', a0 + i * w, a0 + (i + 1) * w, 0.2, 3.85, g, {vidrio: VOSC, marco: 0x8d9498, grosor: 0.04, saliente: 0.04});
  };
  vitrina(3.85, 6.7, 2);
  vitrina(7.1, 13.5, 4);
  vitrina(21.5, 26.8, 4);
  aviso('frente', 3.95, 6.6, 3.0, 3.8, 1.72, '$109.990.000', {fondo: 0x17181a, tinta: 0xffffff});
  aviso('frente', 9.6, 11.8, 2.8, 3.6, 1.72, 'HYBRID', {fondo: 0x2f373d, tinta: 0xffffff});
  aviso('frente', 21.8, 25.0, 3.2, 3.75, 1.72, 'PEUGEOT HYBRID', {fondo: 0xd4d6d7, tinta: 0x222427});
  pano('frente', 25.2, 26.7, 0.4, 2.8, 1.74, 'liso', 0x2c78a8);
  aviso('frente', 25.3, 26.6, 2.1, 2.6, 1.71, 'PEUGEOT', {fondo: 0x2c78a8, tinta: 0xffffff});

  // Projecting entrance portal
  const P = 1.1;
  caja(13.5, 15.4, 0, 6, P, G, 'liso', GRIS);
  caja(19.2, 21.5, 0, 6, P, G, 'liso', GRIS);
  caja(15.4, 19.2, 3.55, 6, P, G, 'liso', GRIS);
  pano('frente', 13.5, 21.5, 4.55, 4.58, P - 0.02, 'liso', JUNTA);
  for (const x of [15.4, 17.3, 19.2]) pano('frente', x, x + 0.03, 3.55, 6, P - 0.02, 'liso', JUNTA);
  for (const y of [1.5, 3.0]) {
    pano('frente', 13.5, 15.4, y, y + 0.03, P - 0.02, 'liso', JUNTA);
    pano('frente', 19.2, 21.5, y, y + 0.03, P - 0.02, 'liso', JUNTA);
  }
  ventana('frente', 15.4, 16.35, 0, 3.55, g, {vidrio: 0x2b3238, marco: NEGRO});
  ventana('frente', 16.35, 18.25, 0, 2.8, g, {vidrio: 0x39434a, marco: 0xb8bcbe, nx: 2});
  ventana('frente', 16.35, 18.25, 2.8, 3.55, g, {vidrio: 0x2b3238, marco: NEGRO});
  ventana('frente', 18.25, 19.2, 0, 3.55, g, {vidrio: 0x2b3238, marco: NEGRO});

  // ---------- Brand signs ----------
  const escudo = (x, y, w, h, z, c1, c2) => {
    const s = (k, zz, c) => {
      const a = w / 2 * k, b = h / 2 * k;
      cuad([x - a, y + b, zz], [x + a, y + b, zz], [x + a, y - b * 0.2, zz], [x - a, y - b * 0.2, zz], 'liso', c);
      cuad([x - a, y - b * 0.2, zz], [x + a, y - b * 0.2, zz], [x + a * 0.15, y - b, zz], [x - a * 0.15, y - b, zz], 'liso', c);
    };
    s(1, z, c1); s(0.8, z - 0.015, c2);
    cuad([x - w * 0.22, y + h * 0.28, z - 0.03], [x + w * 0.2, y + h * 0.3, z - 0.03], [x + w * 0.1, y - h * 0.3, z - 0.03], [x - w * 0.05, y - h * 0.05, z - 0.03], 'liso', c1);
  };
  aviso('frente', 1.2, 4.65, 11.85, 13.1, 1.26, 'Jeep', {fondo: GRIS, tinta: 0xffffff});
  escudo(6.05, 12.45, 0.8, 0.95, 1.26, 0xf0f0f0, GRIS);
  aviso('frente', 6.8, 9.5, 12.1, 12.8, 1.26, 'RAM', {fondo: GRIS, tinta: 0xffffff});
  aviso('frente', 10.3, 11.8, 11.95, 12.95, 1.26, 'FIAT', {fondo: GRIS, tinta: 0xffffff});
  escudo(14.15, 12.4, 1.1, 1.35, 1.18, 0xe8e8e8, OSC);
  aviso('frente', 15.0, 20.0, 11.95, 12.85, 1.18, 'PEUGEOT', {fondo: OSC, tinta: 0xffffff});
  cuad([21, 12.95, 1.26], [21.4, 12.6, 1.26], [21.4, 11.8, 1.26], [21, 11.95, 1.26], 'liso', 0xc4262e);
  cuad([21.8, 12.95, 1.26], [21.45, 12.6, 1.26], [21.45, 11.8, 1.26], [21.8, 11.95, 1.26], 'liso', 0xc4262e);
  aviso('frente', 22.1, 26.3, 11.6, 13.1, 1.26, 'JMC', {fondo: CLARO, tinta: 0xc4262e});

  // ---------- Tall Peugeot Days banner ----------
  caja(26.7, 29.5, 1.3, 13.55, 1.36, F, 'liso', 0x5f86bd);
  const tonos = [0x1f5fc0, 0x2463c2, 0x2b68c0, 0x3a70bd, 0x4c7dbd, 0x6b90c2, 0x88a3c8, 0x8fa8cb, 0x86a2c9, 0x7d9cc7];
  const hb = 12.25 / tonos.length;
  tonos.forEach((c, i) => pano('frente', 26.7, 29.5, 1.3 + i * hb, 1.3 + (i + 1) * hb, 1.34, 'liso', c));
  escudo(28.1, 12.2, 1.2, 1.4, 1.31, 0xe6ecf4, 0x7d9cc7);
  aviso('frente', 27.0, 29.2, 10.1, 10.65, 1.31, 'PEUGEOT', {fondo: 0x86a2c9, tinta: 0x1d2a4a});
  aviso('frente', 27.0, 29.2, 9.2, 10.05, 1.31, 'DAYS', {fondo: 0x27304f, tinta: 0xffffff});
  for (const x of [26.9, 28.15]) {
    pano('frente', x, x + 1.15, 7.65, 7.98, 1.31, 'liso', 0x2a3c5c);
    pano('frente', x + 0.25, x + 0.9, 7.98, 8.22, 1.31, 'liso', 0xc9d6e4);
  }
  aviso('frente', 27.1, 29.1, 6.3, 6.8, 1.31, 'ENTREGA INMEDIATA', {fondo: 0x4c7dbd, tinta: 0xffffff});
  aviso('frente', 27.1, 29.1, 5.25, 5.75, 1.31, 'BENEFICIOS EXCLUSIVOS', {fondo: 0x3a70bd, tinta: 0xffffff});
  aviso('frente', 27.1, 29.1, 4.2, 4.7, 1.31, 'APROBACION', {fondo: 0x2b68c0, tinta: 0xffffff});
  aviso('frente', 26.95, 29.25, 2.2, 2.9, 1.31, 'COMAGRO', {fondo: 0x1f5fc0, tinta: 0xffffff});

  // ---------- Left facade ----------
  const op = {vidrio: 0x7e949f, marco: 0xaab0b3, nx: 2, ny: 2, saliente: 0.08};
  for (const [a, b] of [[2.2, 5.6], [6.4, 10.0], [16.4, 19.8], [20.6, 24.4]]) {
    ventana('izq', a, b, 9.6, 12.0, L, op);
    ventana('izq', a, b, 5.4, 7.9, L, op);
  }
  ventana('izq', 26.3, 28.7, 5.4, 7.9, L, op);
  for (const y of [4.55, 8.75]) pano('izq', F, B, y, y + 0.04, L - 0.02, 'liso', JUNTA);
  for (const z of [6, 11, 15.6, 20.2, 25.4]) pano('izq', z, z + 0.03, 8.79, T, L - 0.02, 'liso', JUNTA);
  pano('izq', F, 2.6, 0, 3.8, L - 0.02, 'liso', OSC);
  ventana('izq', 2.7, 5.8, 0, 3.7, L, {vidrio: VOSC, marco: 0x9aa0a3, nx: 2});
  // roller shutters
  const porton = (a, b) => {
    pano('izq', a, b, 0, 3.7, L - 0.03, 'metal', 0x8b9094);
    for (let y = 0.45; y < 3.6; y += 0.45) pano('izq', a, b, y, y + 0.04, L - 0.05, 'metal', 0x5e6367);
    caja(L - 0.12, L, 3.7, 3.85, a - 0.1, b + 0.1, 'metal', NEGRO);
  };
  porton(7.0, 11.0);
  porton(12.6, 16.6);
  pano('izq', 20.2, 25.6, 0, 3.8, L - 0.03, 'liso', 0x17191b);
  caja(L - 0.15, L, 0, 3.8, 22.7, 23.1, 'liso', GRIS);
  aviso('izq', 20.2, 25.6, 3.95, 4.5, L - 0.05, 'SERVICIO DE TALLER', {fondo: NEGRO, tinta: 0xffffff});

  // Ventilation ducts that bend over the parapet
  for (const z of [11.6, 27.6]) {
    caja(0.04, L, 10.6, 13.9, z, z + 1.3, 'metal', 0xa3a8ab);
    caja(0.04, 1.8, T, 14.5, z, z + 1.3, 'metal', 0xb0b5b8);
    caja(1.0, 1.8, H, T, z, z + 1.3, 'metal', 0x9ba0a3);
  }

  // ---------- Right side: set-back volume ----------
  for (const [a, b] of [[1.2, 3.6], [5.3, 7.7], [8.7, 10.6]])
    ventana('frente', 29.75, 31.1, a, b, 5, {vidrio: 0xa9b7be, marco: 0x5d6266, ny: 2});
  for (let i = 0; i < 5; i++) caja(29.75, 31.1, 11.1 + i * 0.25, 11.2 + i * 0.25, 4.9, 5, 'metal', 0x9da2a5);
  caja(31.15, 31.55, 0, 13.1, 4.75, 5.15, 'liso', OSC);
  caja(R, 31.55, 12.8, 13.1, 4.75, 5.15, 'liso', OSC);
  for (const y of [1.2, 5.4, 9.5]) {
    for (const z of [5.9, 10.1]) ventana('der', z, z + 3.2, y, y + 2.4, 31.55, op);
    for (const z of [15.6, 20.4, 25.2]) ventana('der', z, z + 3.4, y, y + 2.4, 30.9, {vidrio: 0x7e949f, marco: 0xaab0b3, nx: 2, ny: 2, saliente: 0.05});
  }

  // Low boundary wall and white fence, following the oblique lot edge
  caja(R, 35.0, 0, 1.05, 1.5, 1.7, 'liso', OSC);
  aviso('frente', 29.7, 33.8, 0.1, 0.98, 1.47, 'VICNS', {fondo: OSC, tinta: 0x55c3ea});
  baranda('frente', 29.7, 34.95, 1.05, 1.6, {alto: 1.05, color: 0xd9dbdc, cada: 0.2});
  const q0 = [35.0, 1.6], q1 = [31.55, 13.9];
  const q = t => [q0[0] + (q1[0] - q0[0]) * t, q0[1] + (q1[1] - q0[1]) * t];
  cuad([q0[0], 0, q0[1]], [q1[0], 0, q1[1]], [q1[0], 1.05, q1[1]], [q0[0], 1.05, q0[1]], 'liso', OSC);
  cuad([q0[0], 2.02, q0[1]], [q1[0], 2.02, q1[1]], [q1[0], 2.1, q1[1]], [q0[0], 2.1, q0[1]], 'metal', 0xd9dbdc);
  for (let i = 0; i <= 56; i++) {
    const t = i / 57, a = q(t), b = q(t + 0.004);
    cuad([a[0], 1.0, a[1]], [b[0], 1.0, b[1]], [b[0], 2.1, b[1]], [a[0], 2.1, a[1]], 'metal', 0xd9dbdc);
  }

  // ---------- Back ----------
  rejilla(1.5, 29, 4.6, 12.6, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x7e949f, marco: 0xaab0b3, nx: 3, ny: 2});
  }, {margenX: 0.7, margenY: 0.8});
  pano('fondo', 4, 8, 0, 3.6, B + 0.03, 'metal', 0x8b9094);
  pano('fondo', 21, 22.2, 0, 2.3, B + 0.03, 'metal', 0x5e6367);

  // ---------- Roof equipment ----------
  // dark extractors showing above the front parapet
  for (const x of [4.2, 6.6, 9.4, 13.9, 16.4, 18.5, 25.6]) {
    const e = x === 13.9 ? 0.25 : 0;
    caja(x - 0.55, x + 0.55, H, 13.75 + e, 2.7, 3.8, 'metal', 0x3c3f43);
    caja(x - 0.75, x + 0.75, 13.75 + e, 13.95 + e, 2.5, 4.0, 'metal', 0x2b2d30);
    caja(x - 0.5, x + 0.5, 13.95 + e, 14.08 + e, 2.75, 3.75, 'metal', 0x3c3f43);
  }
  // terrace with canopy on the left side
  for (const z of [14.2, 17.2, 20.2]) for (const x of [0.75, 4.2])
    caja(x, x + 0.1, H, 15.6, z, z + 0.1, 'metal', 0xd5d8da);
  caja(0.6, 4.5, 15.6, 15.75, 14, 20.5, 'metal', 0x4b5357);
  baranda('izq', 13.2, 22, T, L + 0.12, {alto: 0.95, color: 0xd5d8da, cada: 0.5});
  caja(9, 14, H, 15.2, 20, 25, 'concreto', 0x8b8d90);
  caja(17, 19, H, 14.3, 11, 13, 'metal', 0xa5aaad);

  // ---------- Rooftop billboard: V-shaped on a single mast ----------
  const ac = 0xc3c8cb, Y = 20;
  caja(26.2, 26.9, H, Y + 0.1, 19.7, 20.4, 'metal', ac);
  const viga = (a, b, y) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / n * 0.18, nz = dx / n * 0.18;
    cuad([a[0] - nx, y, a[1] - nz], [b[0] - nx, y, b[1] - nz], [b[0] + nx, y, b[1] + nz], [a[0] + nx, y, a[1] + nz], 'metal', ac);
    cuad([a[0], y - 0.2, a[1]], [b[0], y - 0.2, b[1]], [b[0], y + 0.1, b[1]], [a[0], y + 0.1, a[1]], 'metal', ac);
  };
  const A0 = [24.2, 12.8], A1 = [30.2, 22.6], B0 = [18.2, 19.6], B1 = [29.4, 23.6], M = [26.55, 20.05];
  viga(A0, A1, Y); viga(B0, B1, Y); viga(A0, B0, Y); viga(A1, B1, Y);
  viga(M, A0, Y); viga(M, B0, Y); viga(M, A1, Y); viga(M, B1, Y);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // patch on a panel: t along its length, d = offset [x, z]
  const placa = (a, b, t0, t1, y0, y1, d, col, mat) => {
    const p = mix(a, b, t0), r = mix(a, b, t1);
    cuad([p[0] + d[0], y0, p[1] + d[1]], [r[0] + d[0], y0, r[1] + d[1]], [r[0] + d[0], y1, r[1] + d[1]], [p[0] + d[0], y1, p[1] + d[1]], mat || 'liso', col);
  };
  // advert facing the front-right
  const n1 = [0.085, -0.052], n2 = [0.13, -0.08], n0 = [0, 0];
  placa(A0, A1, 0, 1, Y, 25.5, n0, 0x8d9294, 'metal');
  placa(A0, A1, 0, 1, Y + 0.5, 25.5, n1, 0x1d2350);
  placa(A0, A1, 0.08, 0.36, 21.0, 23.8, n2, 0x2f5fa8);
  placa(A0, A1, 0.17, 0.27, 21.0, 23.4, [0.16, -0.1], 0x15182c);
  placa(A0, A1, 0.06, 0.3, 24.4, 24.9, n2, 0xffffff);
  placa(A0, A1, 0.48, 0.92, 23.6, 24.2, n2, 0xf2f4f8);
  placa(A0, A1, 0.46, 0.9, 22.6, 23.1, n2, 0xf2f4f8);
  placa(A0, A1, 0.46, 0.94, 21.9, 22.4, n2, 0x4f8fe0);
  placa(A0, A1, 0.5, 0.9, 21.0, 21.25, n2, 0xf2f4f8);
  // second panel, its unpainted back faces the street
  placa(B0, B1, 0, 1, Y, 25, n0, 0xa3a69f, 'metal');
  const m1 = [0.03, -0.085], m2 = [0.05, -0.14];
  for (let i = 0; i <= 8; i++) placa(B0, B1, i * 0.123, i * 0.123 + 0.012, Y, 25, m2, 0x6c7072, 'metal');
  for (let j = 0; j <= 4; j++) placa(B0, B1, 0, 1, Y + j * 1.22, Y + j * 1.22 + 0.1, m1, 0x747879, 'metal');
  placa(B0, B1, 0, 1, 24.3, 24.85, [0.02, -0.06], 0x5c605f, 'metal');
  // advert on the rear side of the second panel
  placa(B0, B1, 0, 1, Y + 0.3, 25, [-0.03, 0.085], 0x274a86);
}
