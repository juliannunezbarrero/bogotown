export const medidas = { ancho: 49.7, fondo: 51.5, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc7b2, BLANCO = 0xd9d6cc, OSCURO = 0x3b3833, OXIDO = 0x6b3f30;
  const ACERO = 0x4a443e, LAMINA = 0x8f8d86, HIEDRA = 0x44592a, HIEDRA2 = 0x587034;

  // ---------- helpers ----------
  // perimeter wall following the oblique lot outline
  const muro = (x0, z0, x1, z1, h, mat, col) => {
    const dx = x1 - x0, dz = z1 - z0, l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * 0.2, nz = -dx / l * 0.2;
    cuad([x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0], mat, col);
    cuad([x0 + nx, 0, z0 + nz], [x1 + nx, 0, z1 + nz], [x1 + nx, h, z1 + nz], [x0 + nx, h, z0 + nz], mat, col);
    cuad([x0, h, z0], [x1, h, z1], [x1 + nx, h, z1 + nz], [x0 + nx, h, z0 + nz], 'concreto', OSCURO);
  };
  const cilindro = (cx, cz, r, y0, y1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
      if (i % 2 === 0) {
        const c = (i + 2) / n * Math.PI * 2;
        cuad([cx, y1, cz], [ax, y1, az], [bx, y1, bz], [cx + r * Math.cos(c), y1, cz + r * Math.sin(c)], mat, col);
      }
    }
  };
  // painted stroke on a wall facing the street
  const trazo = (p, x0, y0, x1, y1, w, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', col);
  };
  // letters: [x0,y0,x1,y1,colour], pale outline under coloured fill
  const letras = (p, ox, lista, w, borde) => {
    lista.forEach(s => trazo(p, ox + s[0], s[1], ox + s[2], s[3], w + 0.16, borde));
    lista.forEach(s => trazo(p - 0.03, ox + s[0], s[1], ox + s[2], s[3], w, s[4]));
  };
  const disco = (p, cx, cy, rx, ry, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + rx * Math.cos(k / n * Math.PI * 2), cy + ry * Math.sin(k / n * Math.PI * 2), p];
      cuad([cx, cy, p], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };

  // ---------- street wall ----------
  const H = 2.8;
  caja(1.4, 25.7, 0, H, 6.75, 7.0, 'ladrillo', 0x35567f);
  caja(1.4, 25.7, H, H + 0.14, 6.7, 7.05, 'concreto', OSCURO);
  caja(26.45, 45.65, 0, H, 0.12, 0.37, 'ladrillo', 0x6f8f88);
  caja(26.45, 45.65, H, H + 0.14, 0.07, 0.42, 'concreto', OSCURO);
  cuad([26.47, 0, 0.14], [25.65, 0, 6.8], [25.65, H, 6.8], [26.47, H, 0.14], 'ladrillo', 0x747a7c);
  cuad([26.67, 0, 0.14], [25.85, 0, 6.8], [25.85, H, 6.8], [26.67, H, 0.14], 'ladrillo', 0x747a7c);
  cuad([26.47, H, 0.14], [25.65, H, 6.8], [25.85, H, 6.8], [26.67, H, 0.14], 'concreto', OSCURO);
  pano('frente', 1.4, 25.7, 0, 0.16, 6.72, 'concreto', 0x3a4450);
  pano('frente', 26.45, 45.65, 0, 0.16, 0.09, 'concreto', 0x55574f);

  // Mural 1: pastel letters
  const P = 6.71, ROSA = 0xb0567f, CEL = 0x62b4c4, NAR = 0xc98a55, LILA = 0x8d6fa8;
  letras(P, 1.5, [
    [0.7, 2.5, 1.5, 1.2, CEL], [1.5, 1.2, 2.1, 2.5, NAR], [2.1, 2.5, 1.9, 0.6, ROSA], [0.4, 0.8, 1.5, 1.2, ROSA],
    [3.9, 2.3, 2.9, 2.2, NAR], [2.9, 2.2, 2.7, 0.8, CEL], [2.7, 0.7, 3.9, 0.6, ROSA], [3.9, 0.6, 3.9, 1.4, CEL],
    [4.7, 0.5, 4.7, 2.5, CEL], [4.7, 2.4, 5.7, 2.2, ROSA], [5.7, 2.2, 5.6, 1.4, NAR], [5.6, 1.4, 4.8, 1.3, NAR], [5.2, 1.3, 6.6, 0.4, CEL]
  ], 0.5, 0xe0d2a6);
  disco(P - 0.035, 7.9, 1.65, 0.55, 0.68, 0xe0d2a6);
  disco(P - 0.05, 7.9, 1.65, 0.46, 0.58, 0x6fa9b8);
  disco(P - 0.065, 7.7, 1.5, 0.19, 0.22, 0x5a2a4c);
  disco(P - 0.065, 8.1, 1.5, 0.19, 0.22, 0x5a2a4c);

  // Mural 2: orange creature
  disco(P, 10.4, 1.6, 1.15, 0.95, 0xc9743a);
  disco(P - 0.015, 10.4, 2.3, 0.6, 0.35, 0xdf9a3e);
  disco(P - 0.03, 10.4, 1.0, 0.45, 0.5, 0x9a5a9c);
  disco(P - 0.045, 10.4, 0.65, 0.3, 0.32, 0x55a9b5);
  disco(P - 0.045, 10.15, 1.3, 0.13, 0.09, 0x231c22);
  disco(P - 0.045, 10.65, 1.3, 0.13, 0.09, 0x231c22);
  disco(P - 0.045, 10.4, 2.6, 0.17, 0.12, 0x4f9a55);
  [-1, 1].forEach(s => {
    trazo(P, 10.4 + s * 0.9, 1.9, 10.4 + s * 1.5, 2.4, 0.22, 0xb04a52);
    trazo(P, 10.4 + s * 0.9, 1.3, 10.4 + s * 1.55, 1.1, 0.3, 0xc26a3c);
    trazo(P, 10.4 + s * 1.4, 0.2, 10.4 + s * 1.4, 0.95, 0.12, 0x9b6fa6);
    trazo(P, 10.4 + s * 0.6, 0.3, 10.4 + s * 1.2, 0.6, 0.14, 0x7fa83c);
  });

  // Mural 3: SKCR wild style
  letras(P, 12.4, [
    [1.6, 2.3, 0.5, 2.1, 0x4f9e9c], [0.5, 2.1, 1.4, 1.3, ROSA], [1.4, 1.3, 0.3, 0.6, 0x54589c],
    [2.1, 0.5, 2.1, 2.5, 0xb04c62], [3.1, 2.5, 2.2, 1.5, LILA], [2.2, 1.5, 3.2, 0.5, 0x54589c],
    [4.6, 2.4, 3.8, 2.1, 0x4f9e9c], [3.8, 2.1, 3.7, 0.9, 0xb04c62], [3.7, 0.8, 4.6, 0.6, LILA],
    [5.1, 0.5, 5.1, 2.4, 0x4f9e9c], [5.1, 2.3, 5.9, 1.9, 0xb04c62], [5.9, 1.9, 5.2, 1.4, LILA], [5.3, 1.4, 6.0, 0.5, 0x6d8fc0]
  ], 0.44, 0xd8c79a);

  // Murals 4 and 5: grey RATS KUERNA
  aviso('frente', 18.8, 25.6, 0.2, 2.72, P, 'RATS', { fondo: 0x596772, tinta: 0xa9aca6 });
  aviso('frente', 26.5, 32.4, 0.2, 2.72, 0.08, 'KUERNA', { fondo: 0x596772, tinta: 0xa9aca6 });

  // Mural 6: dragon
  const Q = 0.08;
  pano('frente', 32.5, 36.1, 0.2, 2.7, Q + 0.015, 'ladrillo', 0x7c8a86);
  [[32.9, 2.2, 33.8, 1.7, 0x7a8a3c], [33.6, 1.8, 34.7, 1.5, 0x7c5c86], [34.5, 1.5, 35.5, 2.3, 0xb0643c],
    [34.2, 1.4, 34.6, 0.7, 0x6a6a9c], [34.8, 1.4, 35.9, 0.9, 0x8f5c80], [33.3, 1.5, 33.0, 0.8, 0xb0643c]]
    .forEach(s => trazo(Q - 0.01, s[0], s[1], s[2], s[3], 0.34, s[4]));

  // Mural 7: turquoise wall with green creatures
  pano('frente', 36.3, 45.6, 1.1, 2.75, Q + 0.015, 'ladrillo', 0x4c9a90);
  pano('frente', 36.3, 45.6, 0.16, 1.1, Q + 0.015, 'ladrillo', 0x8c9284);
  disco(Q - 0.005, 40.0, 2.1, 0.6, 0.42, 0x6f9440);
  trazo(Q - 0.02, 39.5, 2.0, 40.5, 2.05, 0.06, 0x2c3a24);
  [[36.9, 1.9, 38.0, 2.3, 0x6d8a48], [37.4, 2.3, 37.7, 1.1, 0x80603c], [38.8, 1.1, 40.3, 1.35, 0x6f9440],
    [40.7, 0.9, 41.9, 1.0, 0x5f8a44], [41.0, 1.5, 42.0, 1.7, 0x7a9c48], [42.4, 1.2, 43.6, 1.3, 0x64863a],
    [42.7, 1.3, 43.3, 2.4, 0x7a9c48], [43.2, 1.4, 44.1, 1.1, 0x64863a], [42.2, 2.4, 43.0, 2.45, 0xb8663f], [43.4, 1.9, 43.9, 1.6, 0xb8663f]]
    .forEach(s => trazo(Q - 0.02, s[0], s[1], s[2], s[3], 0.3, s[4]));
  [36.2, 40.3, 45.45].forEach(x => caja(x - 0.12, x + 0.12, 0, H, 0.04, 0.2, 'concreto', 0x5b6b64));
  // meter box
  caja(43.6, 44.75, 1.65, 2.45, 0.03, 0.2, 'metal', 0x6a5a48);
  pano('frente', 43.72, 44.63, 1.75, 2.35, 0.015, 'metal', 0x8a8172);
  pano('frente', 44.0, 44.3, 1.9, 2.2, 0.005, 'metal', 0x3c3a36);

  // ---------- perimeter ----------
  const L = [[1.45, 6.85], [0.2, 25.2], [6.4, 25.8], [14.15, 40.2], [28.4, 41.8], [28.0, 49.7], [43.0, 51.3],
    [43.9, 39.9], [49.2, 40.1], [49.5, 31.0], [45.8, 27.3], [45.6, 0.2]];
  for (let i = 0; i < L.length - 1; i++) muro(L[i][0], L[i][1], L[i + 1][0], L[i + 1][1], 2.7, 'ladrillo', i > 8 ? 0x8d8778 : 0x9a9384);

  // ---------- white brick pillars ----------
  const pilar = (x, z, w, h) => {
    caja(x, x + w, 0, h, z, z + w, 'ladrillo', CREMA);
    caja(x - 0.06, x + w + 0.06, h, h + 0.15, z - 0.06, z + w + 0.06, 'concreto', 0x5d574d);
  };
  [9.6, 16.4, 23.0].forEach(z => pilar(2.2, z, 1.2, 8.5));
  [15.0, 21.4, 27.6].forEach(z => pilar(8.6, z, 1.1, 8.3));
  // weathered canopy over the front pillar
  caja(1.3, 5.6, 8.65, 8.78, 8.6, 12.4, 'metal', 0x4c4038);
  cuad([1.3, 8.78, 8.6], [5.6, 8.78, 8.6], [5.6, 9.15, 12.4], [1.3, 9.15, 12.4], 'metal', 0x6d6257);
  pano('fondo', 1.3, 5.6, 8.78, 9.15, 12.4, 'metal', 0x4c4038);
  caja(2.7, 2.8, 8.7, 11.8, 10.1, 10.2, 'metal', 0x77746c);
  caja(2.6, 2.9, 11.8, 12.2, 10.0, 10.3, 'metal', 0x8a8340);
  // remaining steel beams
  caja(3.1, 3.35, 8.1, 8.4, 10.5, 24.0, 'metal', OXIDO);
  caja(8.7, 8.95, 7.9, 8.2, 15.5, 28.5, 'metal', OXIDO);
  [16.8, 23.4].forEach(z => caja(3.2, 8.9, 8.05, 8.25, z, z + 0.2, 'metal', ACERO));
  caja(3.3, 8.7, 8.3, 8.5, 15.3, 17.0, 'metal', 0x5b5046);
  cuad([3.4, 8.3, 10.6], [3.4, 7.9, 10.6], [8.7, 7.1, 15.4], [8.7, 7.5, 15.4], 'metal', OXIDO);

  // ---------- long low shed ----------
  const sx0 = 14, sx1 = 35, sz0 = 8.6, sz1 = 25, zm = 16.8, e = 3.4, r = 4.7;
  caja(sx0, sx1, 0, e, sz0, sz1, 'ladrillo', BLANCO);
  [sx0, sx1].forEach(x => cuad([x, e, sz0], [x, e, sz1], [x, r, zm], [x, r, zm], 'ladrillo', BLANCO));
  inclinado(sx0 - 0.2, sx1 + 0.1, e - 0.02, sz0 - 0.3, r + 0.06, zm, 'metal', LAMINA);
  inclinado(sx0 - 0.2, sx1 + 0.1, r + 0.06, zm, e - 0.02, sz1 + 0.3, 'metal', 0x858279);
  for (let x = sx0; x < sx1; x += 1.5) {
    inclinado(x, x + 0.12, e + 0.03, sz0 - 0.3, r + 0.11, zm, 'metal', 0x6d6a63);
    inclinado(x, x + 0.12, r + 0.11, zm, e + 0.03, sz1 + 0.3, 'metal', 0x6d6a63);
  }
  for (let i = 0; i < 6; i++) {
    const a = 15 + i * 1.95;
    ventana('frente', a, a + 1.4, 1.0, 2.6, sz0, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
  }
  for (let i = 0; i < 7; i++) {
    const a = 15.2 + i * 2.8;
    ventana('fondo', a, a + 1.8, 1.4, 2.8, sz1, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
  }
  pano('izq', 14.5, 17.5, 0, 2.8, sx0 - 0.03, 'metal', 0x5a5149);

  // darker front annex
  caja(27.2, 35, 0, 3.5, 3.2, 8.7, 'ladrillo', 0x5e5548);
  inclinado(27.0, 35.1, 3.52, 2.9, 3.95, 8.7, 'metal', 0x77736a);
  cuad([27.2, 3.5, 3.2], [27.2, 3.5, 8.7], [27.2, 3.94, 8.7], [27.2, 3.52, 3.2], 'ladrillo', 0x5e5548);
  for (let x = 27.2; x < 35; x += 0.7) inclinado(x, x + 0.12, 3.57, 2.9, 4.0, 8.7, 'metal', 0x55514a);
  for (let i = 0; i < 3; i++) ventana('frente', 28 + i * 2.3, 29.5 + i * 2.3, 1.0, 2.5, 3.2, { vidrio: 0x5c6a6c, marco: 0x5a5046, nx: 2, ny: 2 });

  // ivy hanging over the eaves
  for (let i = 0; i < 9; i++) {
    const a = 17.6 + i * 0.95, k = (i * 7) % 5;
    caja(a, a + 1.05, 2.5 - k * 0.12, 3.6 + k * 0.07, 8.1 - k * 0.04, 9.0, 'liso', i % 2 ? HIEDRA : HIEDRA2);
  }
  for (let i = 0; i < 7; i++) {
    const a = 27.1 + i * 0.85, k = (i * 3) % 5;
    caja(a, a + 0.95, 2.4 - k * 0.1, 3.75 + k * 0.08, 2.75 - k * 0.04, 3.7, 'liso', i % 2 ? HIEDRA2 : HIEDRA);
  }

  // ---------- cream brick shed on the right ----------
  caja(35, 43.3, 0, 4.4, 4, 20, 'ladrillo', 0xbdb08c);
  caja(34.95, 43.4, 4.4, 4.58, 3.92, 4.25, 'concreto', 0x6f6858);
  inclinado(35, 43.4, 4.56, 4.2, 4.42, 20.2, 'metal', LAMINA);
  for (let x = 35.8; x < 43; x += 1.4) inclinado(x, x + 0.12, 4.61, 4.25, 4.47, 20.2, 'metal', 0x6d6a63);
  for (let i = 0; i < 3; i++) ventana('frente', 36 + i * 2.4, 37.6 + i * 2.4, 1.0, 2.5, 4, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
  for (let i = 0; i < 4; i++) ventana('der', 6 + i * 3.5, 7.8 + i * 3.5, 1.6, 3.2, 43.3, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
  pano('fondo', 37.5, 40.5, 0, 3, 20.03, 'metal', 0x5a5149);

  // ---------- small gabled house before the tanks ----------
  caja(26.3, 32, 0, 5.2, 28.6, 32.6, 'concreto', 0xb5ad9c);
  [28.6, 32.6].forEach(z => cuad([26.3, 5.2, z], [32, 5.2, z], [29.15, 6.7, z], [29.15, 6.7, z], 'concreto', 0xb5ad9c));
  cuad([25.9, 5.02, 28.2], [29.15, 6.75, 28.2], [29.15, 6.75, 33], [25.9, 5.02, 33], 'metal', 0x5b554d);
  cuad([32.4, 5.02, 28.2], [29.15, 6.75, 28.2], [29.15, 6.75, 33], [32.4, 5.02, 33], 'metal', 0x5b554d);
  ventana('frente', 27.0, 28.4, 3.6, 4.9, 28.6, { vidrio: 0x48504f, marco: 0x6b5d4c, nx: 2, ny: 2 });
  ventana('frente', 29.8, 31.2, 3.6, 4.9, 28.6, { vidrio: 0x48504f, marco: 0x6b5d4c, nx: 2, ny: 2 });
  pano('frente', 28.6, 29.6, 0, 2.2, 28.57, 'metal', 0x54483c);
  // low link joining the house to the kiln block behind it
  caja(29.8, 31.8, 0, 4.2, 32.4, 34.8, 'concreto', 0xa39b8a);

  // ---------- tanks on their platform ----------
  caja(15.2, 28, 0, 3.7, 35.2, 38.8, 'concreto', 0x6e685c);
  [17.0, 20.0, 23.0, 26.2].forEach((x, i) => {
    const top = i === 3 ? 9.3 : 8.5, rad = i === 3 ? 1.5 : 1.35;
    cilindro(x, 37, rad, 3.7, top, 14, 'concreto', i === 2 ? 0xa58f80 : 0xaaa594);
    [5.2, 7.2].forEach(y => cilindro(x, 37, rad + 0.04, y, y + 0.12, 14, 'metal', 0x6f6a5e));
  });
  caja(25.5, 26.9, 9.3, 10.1, 36.3, 37.7, 'metal', 0x7d776a);
  [15.4, 18.5, 21.5, 24.55, 27.8].forEach(x => caja(x - 0.1, x + 0.1, 3.6, 8.7, 35.25, 35.45, 'metal', 0x66705f));
  [3.7, 6.1, 8.5].forEach(y => caja(15.3, 27.9, y, y + 0.18, 35.22, 35.42, 'metal', 0x66705f));

  // open steel roof over the kiln area
  const za = 33.9, zb = 40.0;
  const R = [[14.8, 9.4], [29, 12.0], [39, 9.9]];
  for (let i = 0; i < 2; i++) {
    const a = R[i], b = R[i + 1];
    cuad([a[0], a[1], za], [b[0], b[1], za], [b[0], b[1], zb], [a[0], a[1], zb], 'metal', 0x584a41);
    [za, zb].forEach(z => cuad([a[0], a[1] - 0.22, z], [b[0], b[1] - 0.22, z], [b[0], b[1], z], [a[0], a[1], z], 'metal', OXIDO));
  }
  [[15, 9.4], [22, 10.65], [29, 11.95], [34, 10.9], [38.8, 9.9]].forEach(c => {
    [za + 0.05, zb - 0.25].forEach(z => caja(c[0] - 0.1, c[0] + 0.1, 0, c[1], z, z + 0.2, 'metal', OXIDO));
  });
  [za + 0.05, zb - 0.25].forEach(z => {
    caja(15, 38.8, 9.1, 9.25, z, z + 0.15, 'metal', ACERO);
    caja(29, 38.8, 8.3, 8.42, z, z + 0.15, 'metal', ACERO);
    caja(29, 38.8, 5.0, 5.15, z, z + 0.15, 'metal', ACERO);
  });
  for (let i = 0; i < 8; i++) {
    const a = 29 + i * 1.225, u = i % 2 === 0;
    trazo(za + 0.1, a, u ? 8.35 : 9.15, a + 1.225, u ? 9.15 : 8.35, 0.1, ACERO);
  }
  // kiln block below the roof
  caja(29.6, 38.2, 0, 4.6, 34.6, 39.4, 'ladrillo', 0x75503f);
  for (let i = 0; i < 3; i++) pano('frente', 32.6 + i * 1.8, 33.7 + i * 1.8, 2.2, 4.0, 34.57, 'liso', 0x2c2724);

  // red brick chimney with twin pots
  caja(30.4, 31.7, 0, 12.6, 35.0, 36.2, 'ladrillo', 0x8e4d3b);
  caja(30.25, 31.85, 12.6, 12.85, 34.85, 36.35, 'ladrillo', 0x7a4334);
  cilindro(30.72, 35.6, 0.3, 12.85, 13.9, 8, 'ladrillo', 0x9a5542);
  cilindro(31.4, 35.6, 0.3, 12.85, 13.9, 8, 'ladrillo', 0x9a5542);

  // tall black steel stack
  caja(34.5, 35.7, 0, 0.8, 32.5, 33.7, 'concreto', 0x6e685c);
  cilindro(35.1, 33.1, 0.32, 0.8, 16.4, 10, 'metal', 0x2f2c2b);
  [6, 11, 16.2].forEach(y => cilindro(35.1, 33.1, 0.38, y, y + 0.2, 10, 'metal', 0x3c3734));

  // ---------- rear shed ----------
  caja(29.2, 42.4, 0, 5.4, 42.6, 49.2, 'ladrillo', 0xb9b19d);
  inclinado(29, 42.6, 5.42, 42.3, 6.6, 49.3, 'metal', 0x7d7a73);
  pano('fondo', 29.2, 42.4, 5.4, 6.55, 49.2, 'ladrillo', 0xb9b19d);
  [29.2, 42.4].forEach(x => cuad([x, 5.4, 42.6], [x, 5.4, 49.2], [x, 6.57, 49.2], [x, 5.45, 42.6], 'ladrillo', 0xb9b19d));
  for (let i = 0; i < 4; i++) {
    const a = 30.2 + i * 3.1;
    ventana('frente', a, a + 1.8, 3.2, 4.6, 42.6, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
    ventana('fondo', a, a + 1.8, 3.2, 4.6, 49.2, { vidrio: 0x5c6a6c, marco: 0x6a5f52, nx: 3, ny: 2 });
  }
}
