export const medidas = { ancho: 10.9, fondo: 11.5, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xb3ab9b, claro = 0xc3bbab, borde = 0x9a9284, sombra = 0x8a8478;
  const marco = 0xd2cdc0, vid = 0x66747a, oscuro = 0x35373a;
  const D = 10.4;   // right (mural) wall plane
  const F = -0.35;  // projecting front of floors 2-3

  // ---------- Volumes ----------
  caja(0, D, 0, 8.9, 0, 8.8, 'concreto', muro);
  caja(0.5, 3.0, 8.9, 10.4, 0, 8.8, 'concreto', muro);
  caja(3.0, D, 8.9, 10.75, 0, 8.8, 'concreto', muro);
  caja(4.1, D, 0, 10.75, 8.8, 9.2, 'concreto', muro);
  caja(4.1, 9.3, 0, 10.75, 9.2, 11.4, 'concreto', muro);
  caja(10.3, D, 0, 11.0, 9.2, 11.4, 'concreto', muro);
  // projecting floors 2-3 on the main facade
  caja(0, 8.9, 3.45, 8.9, F, 0, 'concreto', claro);
  cuad([0, 3.45, F], [8.9, 3.45, F], [8.9, 3.45, 0], [0, 3.45, 0], 'liso', sombra);

  // ---------- Roof, parapets, cornices ----------
  techo(3.15, 10.25, 0.15, 8.8, 10.77, 'concreto', 0x7d7a74);
  techo(4.25, 9.15, 8.8, 11.25, 10.77, 'concreto', 0x7d7a74);
  techo(0.65, 3.0, 0.15, 8.65, 10.42, 'concreto', 0x7d7a74);
  caja(3.0, D, 10.75, 11.0, 0, 0.15, 'concreto', muro);
  caja(10.25, D, 10.75, 11.0, 0.15, 9.2, 'concreto', muro);
  caja(3.0, 3.15, 10.4, 11.0, 0.15, 8.8, 'concreto', muro);
  caja(3.0, 4.25, 10.75, 11.0, 8.65, 8.8, 'concreto', muro);
  caja(4.1, 4.25, 10.75, 11.0, 8.8, 11.25, 'concreto', muro);
  caja(4.1, 9.3, 10.75, 11.0, 11.25, 11.4, 'concreto', muro);
  caja(9.15, 9.3, 10.75, 11.0, 9.2, 11.25, 'concreto', muro);
  caja(9.3, 10.25, 10.75, 11.0, 9.05, 9.2, 'concreto', muro);
  caja(3.0, 10.5, 10.95, 11.09, -0.14, 0.18, 'concreto', borde);
  caja(10.25, 10.5, 10.95, 11.09, 0.18, 11.4, 'concreto', borde);
  caja(0.45, 3.0, 10.4, 10.53, -0.14, 0.18, 'concreto', borde);
  caja(0.45, 0.65, 10.4, 10.53, 0.18, 8.8, 'concreto', borde);

  // black water tanks
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      const k = 0.72;
      const xc = cx + r * k * Math.cos(a), zc = cz + r * k * Math.sin(a);
      const xd = cx + r * k * Math.cos(b), zd = cz + r * k * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1 - 0.15, zb], [xa, y1 - 0.15, za], 'liso', 0x1d1e20);
      cuad([xa, y1 - 0.15, za], [xb, y1 - 0.15, zb], [xd, y1, zd], [xc, y1, zc], 'liso', 0x292a2c);
      cuad([xc, y1, zc], [xd, y1, zd], [cx, y1, cz], [cx, y1, cz], 'liso', 0x292a2c);
    }
  };
  caja(8.0, 9.8, 10.75, 11.1, 6.4, 8.7, 'concreto', borde);
  tanque(8.9, 7.0, 0.55, 11.1, 12.05);
  tanque(8.9, 8.13, 0.55, 11.1, 12.1);

  // ---------- Main facade ----------
  const cols = [[0.65, 2.95], [3.6, 5.5], [6.6, 8.3]];
  for (const [y0, y1] of [[3.95, 5.6], [6.75, 8.4]]) {
    cols.forEach(([a, b], i) => {
      ventana('frente', a, b, y0, y1, F, {vidrio: vid, marco, nx: i === 0 ? 3 : 2, ny: 1});
      caja(a - 0.12, b + 0.12, y0 - 0.14, y0 - 0.03, F - 0.14, F, 'concreto', borde);
      caja(a - 0.12, b + 0.12, y1 + 0.03, y1 + 0.13, F - 0.14, F, 'concreto', borde);
    });
  }
  for (const x of [0, 3.13, 5.9, 8.65]) caja(x, x + 0.25, 3.45, 8.9, F - 0.1, F, 'concreto', claro);
  for (const y of [3.45, 6.15, 8.8]) caja(0, 8.9, y, y + 0.16, F - 0.13, F, 'concreto', borde);
  for (const y of [3.65, 8.8]) caja(8.9, 10.5, y, y + 0.14, -0.1, 0, 'concreto', borde);
  // top floor
  ventana('frente', 1.0, 2.5, 9.25, 10.15, 0, {vidrio: vid, marco, nx: 2});
  ventana('frente', 4.3, 6.1, 9.5, 10.6, 0, {vidrio: vid, marco, nx: 2});
  ventana('frente', 7.3, 8.6, 9.5, 10.6, 0, {vidrio: vid, marco, nx: 2});
  for (const x of [3.0, 6.55, 10.1]) caja(x, x + 0.25, 8.9, 10.95, -0.08, 0, 'concreto', claro);

  // ground floor
  pano('frente', 0, 8.6, 0, 0.45, -0.02, 'liso', 0x77736c);
  caja(0.45, 1.55, 0, 2.45, -0.05, 0, 'metal', 0xd4d3cc);
  ventana('frente', 0.6, 1.4, 2.5, 3.0, 0, {vidrio: vid, marco});
  ventana('frente', 1.95, 3.6, 1.0, 2.6, 0, {vidrio: 0x454e52, marco: 0xe0ddd4, nx: 3, ny: 2});
  pano('frente', 4.0, 6.5, 0, 2.8, -0.03, 'metal', 0x53575a);
  for (let i = 1; i < 12; i++) caja(4.0, 6.5, i * 0.23, i * 0.23 + 0.03, -0.055, -0.03, 'metal', 0x737779);
  caja(3.9, 4.0, 0, 2.9, -0.08, 0, 'metal', 0xc6c3ba);
  caja(6.5, 6.6, 0, 2.9, -0.08, 0, 'metal', 0xc6c3ba);
  caja(3.9, 6.6, 2.8, 2.9, -0.08, 0, 'metal', 0xc6c3ba);
  caja(7.05, 8.05, 0, 2.3, -0.05, 0, 'metal', oscuro);

  // ---------- Right facade: structure ----------
  for (const z of [0, 4.3, 8.4, 11.15]) caja(D, 10.48, 3.65, 10.95, z, z + 0.24, 'concreto', claro);
  for (const y of [3.65, 6.2, 8.8]) caja(D, 10.5, y, y + 0.14, 0, 11.4, 'concreto', borde);

  // wide windows, floors 2 and 3
  for (const [y0, y1] of [[4.0, 5.55], [6.8, 8.35]]) {
    ventana('der', 4.7, 8.25, y0, y1, D, {vidrio: vid, marco, nx: 4});
    ventana('der', 8.8, 11.0, y0, y1, D, {vidrio: vid, marco, nx: 3});
    caja(D, 10.5, y0 - 0.12, y0 - 0.02, 4.6, 8.35, 'concreto', borde);
    caja(D, 10.5, y0 - 0.12, y0 - 0.02, 8.7, 11.1, 'concreto', borde);
  }
  // top floor windows
  for (const [a, b, n] of [[0.8, 2.4, 2], [4.8, 6.35, 2], [7.0, 8.15, 2], [9.0, 10.4, 2]]) {
    ventana('der', a, b, 9.5, 10.6, D, {vidrio: vid, marco, nx: n});
    caja(D, 10.5, 9.38, 9.48, a - 0.08, b + 0.08, 'concreto', borde);
  }
  // small vent on the blank bay
  caja(D, 10.5, 5.0, 5.35, 1.35, 2.0, 'metal', 0x77746d);
  inclinado(D, 10.5, 5.35, 1.35, 5.5, 2.0, 'metal', 0x66635d);

  // ---------- Mural ----------
  const tonos = [0xc9678a, 0x5fa394, 0xd98a55, 0x8b6ba6, 0x86ac58, 0xd9b458, 0x5a8fb5, 0xc7565a];
  const mz = 8.3, ns = 22, nb = 5;
  const alt = (z, j) => {
    if (j === 0) return 0.25;
    if (j === nb) return 2.95;
    return 0.25 + 2.7 * j / nb + 0.2 * Math.sin(z * 1.7 + j * 1.9);
  };
  pano('der', 0, 8.4, 0, 3.6, D + 0.01, 'liso', 0xb8a78f);
  pano('der', 0, 8.4, 0, 0.25, D + 0.02, 'liso', 0x6d6a66);
  for (let i = 0; i < ns; i++) {
    const a = 0.1 + (mz - 0.1) * i / ns, b = 0.1 + (mz - 0.1) * (i + 1) / ns;
    for (let j = 0; j < nb; j++) {
      const c = tonos[(j * 3 + Math.floor((i + j * 2) / 4)) % tonos.length];
      cuad([D + 0.025, alt(a, j), a], [D + 0.025, alt(b, j), b],
           [D + 0.025, alt(b, j + 1), b], [D + 0.025, alt(a, j + 1), a], 'liso', c);
    }
  }
  // mural wrapping round the corner
  for (let i = 0; i < 6; i++) {
    const a = 8.65 + 1.7 * i / 6, b = 8.65 + 1.7 * (i + 1) / 6;
    for (let j = 0; j < nb; j++) {
      cuad([a, alt(a, j), -0.02], [b, alt(b, j), -0.02], [b, alt(b, j + 1), -0.02], [a, alt(a, j + 1), -0.02],
        'liso', tonos[(j * 3 + Math.floor((i + j) / 2) + 2) % tonos.length]);
    }
  }
  // shutter divisions
  for (const z of [1.45, 2.95, 4.4]) caja(D, D + 0.06, 0, 2.95, z, z + 0.07, 'metal', 0x9b8f86);

  // portrait
  const elipse = (cz, cy, rz, ry, x, color, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const w0 = rz * Math.cos(t0), w1 = rz * Math.cos(t1);
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      cuad([x, y0, cz - w0], [x, y0, cz + w0], [x, y1, cz + w1], [x, y1, cz - w1], 'liso', color);
    }
  };
  elipse(6.0, 2.5, 1.0, 0.85, D + 0.035, 0x2b2327, 10);
  for (const [z, y] of [[5.15, 2.25], [5.3, 2.85], [5.85, 3.2], [6.5, 3.05], [6.85, 2.45]])
    elipse(z, y, 0.32, 0.32, D + 0.038, 0x2b2327, 6);
  elipse(6.0, 1.65, 0.72, 1.1, D + 0.045, 0xc48a61, 12);
  elipse(6.27, 1.55, 0.4, 0.85, D + 0.05, 0xd9a577, 10);
  for (const z of [5.72, 6.28]) {
    elipse(z, 1.9, 0.17, 0.08, D + 0.057, 0xece4d8, 6);
    elipse(z, 1.9, 0.07, 0.08, D + 0.063, 0x241c1a, 6);
    pano('der', z - 0.2, z + 0.2, 2.06, 2.11, D + 0.057, 'liso', 0x3a2822);
  }
  pano('der', 5.95, 6.05, 1.4, 1.85, D + 0.057, 'liso', 0xa56f4c);
  elipse(6.0, 1.07, 0.24, 0.09, D + 0.057, 0xa1484b, 6);

  // ---------- Sign ----------
  caja(D, D + 0.07, 2.92, 3.64, 0.1, 4.2, 'liso', 0x2878b4);
  aviso('der', 0.95, 3.3, 2.95, 3.44, D + 0.08, 'FELIPE', {fondo: 0x2878b4, tinta: 0xffffff});
  aviso('der', 0.95, 3.3, 3.44, 3.61, D + 0.08, 'SUPERMERCADO', {fondo: 0x2878b4, tinta: 0xe8f0f5});
  pano('der', 0.2, 0.85, 3.0, 3.58, D + 0.08, 'liso', 0x65b5d5);
  pano('der', 3.4, 3.75, 3.0, 3.58, D + 0.08, 'liso', 0xe3c545);
  pano('der', 3.78, 4.12, 3.0, 3.58, D + 0.08, 'liso', 0x65a850);

  // ---------- Barred entrance ----------
  pano('der', 8.4, 11.4, 0, 3.6, D + 0.01, 'liso', 0x9b968c);
  pano('der', 8.75, 10.65, 0, 2.75, D + 0.02, 'liso', 0x2b2d30);
  for (let i = 0; i <= 12; i++) {
    const z = 8.75 + i * 1.87 / 12;
    caja(D, D + 0.06, 0, 2.75, z, z + 0.03, 'metal', 0x8b8d8c);
  }
  for (const y of [0.1, 1.1, 2.05, 2.7]) caja(D, D + 0.07, y, y + 0.06, 8.7, 10.7, 'metal', 0x8b8d8c);
  caja(D, D + 0.08, 0, 2.85, 8.62, 8.72, 'metal', 0xaaa79f);
  caja(D, D + 0.08, 0, 2.85, 10.68, 10.78, 'metal', 0xaaa79f);

  // ---------- Back ----------
  for (const y of [1.1, 4.0, 6.8, 9.4]) {
    ventana('fondo', 4.8, 6.3, y, y + 1.15, 11.4, {vidrio: vid, marco, nx: 2});
    ventana('fondo', 7.2, 8.5, y, y + 1.15, 11.4, {vidrio: vid, marco, nx: 2});
  }
  for (const y of [4.0, 6.8]) ventana('fondo', 1.2, 2.8, y, y + 1.2, 8.8, {vidrio: vid, marco, nx: 2});
  caja(1.4, 2.4, 0, 2.2, 8.8, 8.84, 'metal', 0x6b6e70);
}
