export const medidas = { ancho: 13, fondo: 49.3, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, ZB = 47.7, G = 1.8;
  const NEGRO = 0x25272b, NEGRO2 = 0x1b1d20, BLANCO = 0xdfe1e0, GRIS = 0x9a9a95, REJA = 0x1d1b1c;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.8, G, ZB, 'concreto', 0xa5a29a);
  // projecting black fascia
  caja(0, W, 4.9, 7.17, 0, 2.6, 'liso', NEGRO);
  caja(0, W, 7.17, 7.25, 0, 2.6, 'metal', 0x34373c);
  // side returns of the recessed shopfront
  caja(0, 0.2, 0, 4.9, 0, G, 'liso', BLANCO);
  caja(W - 0.2, W, 0, 4.9, 0, G, 'liso', BLANCO);
  // forecourt slab
  caja(0, W, 0, 0.06, -1.4, G, 'concreto', 0x8f8d88);

  // ---------- Pitched metal roof behind the fascia ----------
  const E = 5.8, R = 6.8, M = W / 2, Z0 = 2.6;
  cuad([0, E, Z0], [M, R, Z0], [M, R, ZB], [0, E, ZB], 'metal', 0x8b9092);
  cuad([M, R, Z0], [W, E, Z0], [W, E, ZB], [M, R, ZB], 'metal', 0x83888a);
  cuad([0, E, ZB], [M, E, ZB], [W, E, ZB], [M, R, ZB], 'concreto', 0xa5a29a);
  caja(M - 0.18, M + 0.18, R - 0.1, R + 0.05, Z0, ZB, 'metal', 0x6f7476);
  const yr = (x) => E + (R - E) * (x < M ? x / M : (W - x) / M) + 0.03;
  for (let i = 0; i < 6; i++) {
    const z = 7 + i * 7;
    for (const [a, b] of [[1.2, 5.4], [7.6, 11.8]]) {
      cuad([a, yr(a), z], [b, yr(b), z], [b, yr(b), z + 1.1], [a, yr(a), z + 1.1], 'liso', 0xc9d3d3);
    }
  }
  // roof seams
  for (let z = 4; z < ZB; z += 2) {
    cuad([0, yr(0), z], [M, yr(M), z], [M, yr(M), z + 0.06], [0, yr(0), z + 0.06], 'metal', 0x6f7476);
    cuad([M, yr(M), z], [W, yr(W), z], [W, yr(W), z + 0.06], [M, yr(M), z + 0.06], 'metal', 0x6f7476);
  }

  // ---------- Fascia: panel joints and signs ----------
  for (const x of [2.6, 5.2, 7.8, 10.4]) {
    pano('frente', x - 0.02, x + 0.02, 4.9, 7.17, -0.01, 'liso', 0x101113);
  }
  pano('frente', 0, W, 4.9, 4.98, -0.012, 'metal', 0x3a3d42);
  aviso('frente', 5.0, 10.7, 5.78, 6.68, -0.025, 'Audioconcept', {fondo: NEGRO, tinta: 0xf2f3f3});
  aviso('frente', 1.7, 11.7, 5.22, 5.5, -0.025,
    'DISTRIBUIDOR MAYORISTA DE AUDIO, VIDEO, AUTOMATIZACIÓN E ILUMINACIÓN. PROFESIONAL / COMERCIAL / CORPORATIVA / RESIDENCIAL / HIFI',
    {fondo: NEGRO, tinta: 0xd5d7d8});
  // round logo
  const cx = 4.42, cy = 6.23, r = 0.55, N = 24;
  const pt = (k) => [cx + r * Math.cos(k * 2 * Math.PI / N), cy + r * Math.sin(k * 2 * Math.PI / N), -0.035];
  for (let k = 0; k < N; k += 2) {
    cuad([cx, cy, -0.035], pt(k), pt(k + 1), pt(k + 2), 'liso', 0xf0f1f1);
  }
  const zl = -0.045;
  cuad([cx - 0.34, cy - 0.27, zl], [cx - 0.19, cy - 0.27, zl], [cx + 0.02, cy + 0.2, zl], [cx - 0.07, cy + 0.36, zl], 'liso', NEGRO2);
  cuad([cx + 0.34, cy - 0.27, zl], [cx + 0.19, cy - 0.27, zl], [cx - 0.07, cy + 0.36, zl], [cx + 0.07, cy + 0.36, zl], 'liso', NEGRO2);

  // soffit downlights
  for (const x of [1.7, 4.9, 8.1, 11.3]) {
    caja(x - 0.12, x + 0.12, 4.84, 4.9, 0.7, 0.94, 'liso', 0xf3efdc);
  }

  // ---------- Recessed shopfront: four bays, white columns ----------
  const cols = [3.3, 6.5, 9.7];
  for (const x of cols) caja(x - 0.12, x + 0.12, 0.06, 4.9, G - 0.2, G, 'liso', BLANCO);
  caja(0.2, W - 0.2, 0.06, 0.2, G - 0.1, G, 'liso', 0x55575a);

  // bay 1: blue-grey crane mural on the glass
  ventana('frente', 0.25, 3.18, 0.2, 4.85, G, {vidrio: 0x8097ad, marco: 0x4b5157, nx: 2, ny: 1});
  const zm = G - 0.045;
  const linea = (xa, ya, xb, yb, t, c) => {
    const d = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    const nx = -(yb - ya) / d * t / 2, ny = (xb - xa) / d * t / 2;
    cuad([xa + nx, ya + ny, zm], [xb + nx, yb + ny, zm], [xb - nx, yb - ny, zm], [xa - nx, ya - ny, zm], 'liso', c);
  };
  linea(0.45, 3.95, 3.0, 2.95, 0.07, 0x2c3440);
  linea(0.45, 3.5, 3.0, 2.6, 0.07, 0x2c3440);
  for (let i = 0; i < 6; i++) {
    const a = 0.45 + i * 0.425, b = a + 0.425;
    const s = (x) => 3.95 - (x - 0.45) * 0.392;
    const f = (x) => 3.5 - (x - 0.45) * 0.353;
    if (i % 2) linea(a, f(a), b, s(b), 0.045, 0x2c3440);
    else linea(a, s(a), b, f(b), 0.045, 0x2c3440);
  }
  linea(1.1, 0.3, 1.1, 3.3, 0.09, 0x37414e);
  linea(1.5, 0.3, 1.5, 3.15, 0.09, 0x37414e);
  for (let i = 0; i < 5; i++) linea(1.1, 0.4 + i * 0.55, 1.5, 0.9 + i * 0.55, 0.045, 0x37414e);

  // bay 2: colourful poster above, display window below
  ventana('frente', 3.42, 6.38, 2.55, 4.85, G, {vidrio: 0x46545f, marco: 0x2a2c2f});
  ventana('frente', 3.42, 6.38, 0.2, 2.45, G, {vidrio: 0x3b4247, marco: 0x2a2c2f, nx: 3});
  const mancha = (a, b, c, d, e, f, g, h, col) =>
    cuad([a, b, zm], [c, d, zm], [e, f, zm], [g, h, zm], 'liso', col);
  mancha(3.7, 2.8, 4.3, 2.7, 4.5, 4.0, 4.0, 4.4, 0x6d7f8c);
  mancha(4.5, 2.7, 5.1, 2.7, 5.2, 3.7, 4.7, 4.2, 0x8a4a48);
  mancha(5.2, 2.8, 6.1, 2.7, 6.0, 3.8, 5.4, 4.5, 0x4d7c74);
  mancha(4.4, 4.2, 4.9, 4.1, 5.3, 4.6, 4.6, 4.65, 0xb9b3a4);

  // bay 3: dark transom with web address, bright showroom glass below
  ventana('frente', 6.62, 9.58, 2.75, 4.85, G, {vidrio: 0x23282d, marco: 0x1c1d1f});
  mancha(6.9, 2.95, 7.8, 2.9, 9.2, 4.3, 8.7, 4.55, 0x4a4038);
  mancha(8.1, 2.9, 9.3, 2.95, 9.35, 3.7, 9.0, 3.8, 0x59636a);
  aviso('frente', 6.62, 9.58, 2.45, 2.75, G - 0.05, 'audioconcept.com.co', {fondo: NEGRO2, tinta: 0xffffff});
  ventana('frente', 6.62, 9.58, 0.2, 2.45, G, {vidrio: 0xa9b3b2, marco: 0x2a2c2f, nx: 2});

  // bay 4: entrance
  ventana('frente', 9.82, 12.78, 2.75, 4.85, G, {vidrio: 0x23282d, marco: 0x1c1d1f});
  pano('frente', 9.82, 12.78, 2.45, 2.75, G - 0.05, 'liso', NEGRO2);
  ventana('frente', 9.82, 12.78, 0.08, 2.45, G, {vidrio: 0x93a09f, marco: 0x2a2c2f, nx: 3});
  for (const x of [11.18, 11.42]) caja(x - 0.02, x + 0.02, 0.8, 1.7, G - 0.12, G, 'metal', 0xc3c6c8);

  // brand panel on the left return
  rejilla(0.25, 1.6, 2.6, 4.6, 2, 5, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, 0.215, 'liso', (i + j) % 3 === 0 ? 0x6b7075 : 0x9ba0a3);
  }, {margenX: 0.13, margenY: 0.13});
  // panel ribs on the right return
  for (let i = 1; i < 6; i++) {
    pano('izq', i * 0.3 - 0.015, i * 0.3 + 0.015, 0.06, 4.9, W - 0.215, 'liso', 0xb4b7b7);
  }

  // ---------- Black street fence ----------
  const ZF = -1.3, HF = 2.95;
  const postes = [0.06, 3.3, 6.5, 9.7, W - 0.06];
  for (const x of postes) caja(x - 0.06, x + 0.06, 0, HF + 0.05, ZF - 0.05, ZF + 0.07, 'metal', REJA);
  for (const y of [0.3, 2.3]) caja(0, W, y, y + 0.07, ZF + 0.02, ZF + 0.07, 'metal', REJA);
  for (let i = 1; i < 65; i++) {
    const x = i * 0.2;
    caja(x - 0.04, x + 0.04, 0.08, HF, ZF - 0.03, ZF + 0.03, 'metal', REJA);
  }
  for (const x of [0, W - 0.07]) {
    for (const y of [0.3, 2.3]) caja(x, x + 0.07, y, y + 0.07, ZF, 0.02, 'metal', REJA);
    for (let i = 1; i <= 6; i++) {
      const z = ZF + i * 0.2;
      caja(x, x + 0.07, 0.05, HF, z - 0.03, z + 0.03, 'metal', REJA);
    }
  }
  // no-parking sign on the fence
  caja(7.9, 8.4, 1.95, 2.65, ZF - 0.05, ZF - 0.02, 'liso', 0xc23a35);
  aviso('frente', 7.94, 8.36, 2.15, 2.61, ZF - 0.06, 'P', {fondo: 0xf0eeea, tinta: 0xb52a28});
  aviso('frente', 7.94, 8.36, 1.98, 2.13, ZF - 0.06, 'PROHIBIDO PARQUEAR', {fondo: 0xc23a35, tinta: 0xffffff});

  // ---------- Party walls: inferred, blank with structural joints ----------
  for (let i = 0; i < 9; i++) {
    const z = 6 + i * 5;
    pano('izq', z, z + 0.3, 0, 5.8, -0.0, 'concreto', 0x8c8982);
    pano('der', z, z + 0.3, 0, 5.8, W, 'concreto', 0x8c8982);
  }

  // ---------- Back facade: inferred ----------
  rejilla(0.6, 12.4, 3.5, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4d5a60, marco: 0x3a3c3e, nx: 3});
  }, {margenX: 0.35, margenY: 0.1});
  caja(4.6, 8.4, 0, 3.0, ZB, ZB + 0.06, 'metal', 0x54585b);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 4.6, 8.4, i * 0.3, i * 0.3 + 0.03, ZB + 0.07, 'metal', 0x3b3e41);
  }
  caja(10.2, 11.2, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x3f4346);
}
