export const medidas = { ancho: 56, fondo: 16.5, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 56, D = 16.5, H = 3.35, ZR = 9.5;
  const muro = 0xa39a88, muro2 = 0x9b9281, junta = 0x7d7566, zocalo = 0x7f7768;
  const lamina = 0xd3d6d6, nervio = 0xb4b9ba, borde = 0x6d6a63, viejo = 0x85806f;
  const vid = 0x23292c, marco = 0x4d4a43, teal = 0x1f8f86, azul = 0x2b5f94;
  const yr = z => 3.42 + z * 0.05;

  // Volumes: [x0, x1, front plane]
  const seg = [
    [0, 7.6, 1.2, muro],
    [7.6, 10.5, 2.7, muro2],
    [10.5, 35.1, 0.6, muro],
    [35.1, 40.2, 0.3, muro2],
    [40.2, W, 0, muro]
  ];
  seg.forEach(([a, b, z, c], i) => {
    caja(a, b, 0, H, z, D, 'concreto', c);
    const zf = i === 1 ? 1.2 : z;
    // front lip and metal roof
    caja(a, b, 3.2, yr(zf), zf - 0.12, zf + 0.1, 'concreto', borde);
    inclinado(a, b, yr(zf - 0.12) + 0.01, zf - 0.12, yr(ZR) + 0.01, ZR, 'metal', lamina);
    for (let x = a + 0.3; x < b - 0.1; x += 0.6) {
      inclinado(x, x + 0.09, yr(zf - 0.12) + 0.05, zf - 0.12, yr(ZR) + 0.05, ZR, 'metal', nervio);
    }
    if (i !== 1 && i !== 3) pano('frente', a, b, 0, 0.22, z - 0.015, 'concreto', zocalo);
  });

  // Roof gable ends
  cuad([0, H, 1.2], [0, H, ZR], [0, yr(ZR), ZR], [0, yr(1.2), 1.2], 'concreto', muro);
  cuad([W, H, 0], [W, H, ZR], [W, yr(ZR), ZR], [W, yr(0), 0], 'concreto', muro);

  // Set-back parapet around the rear roof
  const pa = 1.5, pb = 54.5, pz = 16.3;
  caja(0, pa, H - 0.05, yr(ZR), ZR - 0.15, ZR, 'concreto', muro2);
  caja(pb, W, H - 0.05, yr(ZR), ZR - 0.15, ZR, 'concreto', muro2);
  caja(pa, pb, H - 0.05, 4.22, ZR - 0.05, ZR + 0.15, 'concreto', viejo);
  caja(pa, pb, H - 0.05, 4.22, pz - 0.2, pz, 'concreto', viejo);
  caja(pa, pa + 0.2, H - 0.05, 4.22, ZR + 0.15, pz - 0.2, 'concreto', viejo);
  caja(pb - 0.2, pb, H - 0.05, 4.22, ZR + 0.15, pz - 0.2, 'concreto', viejo);
  caja(pa - 0.05, pb + 0.05, 4.2, 4.3, ZR - 0.1, ZR + 0.2, 'concreto', borde);
  caja(pa - 0.05, pb + 0.05, 4.2, 4.3, pz - 0.25, pz + 0.05, 'concreto', borde);
  techo(pa + 0.2, pb - 0.2, ZR + 0.15, pz - 0.2, H + 0.04, 'concreto', 0x8c8b84);
  for (let x = pa + 3; x < pb - 1; x += 3) {
    pano('frente', x, x + 0.06, 3.86, 4.2, ZR - 0.065, 'concreto', 0x625e52);
  }

  const joint = (x, z) => pano('frente', x - 0.03, x + 0.03, 0.22, 3.2, z - 0.012, 'concreto', junta);
  const win = (cx, z, i) => {
    const a = cx - 0.92, b = cx + 0.92;
    ventana('frente', a, b, 0.68, 2.1, z, {vidrio: vid, marco, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, 0.6, 0.68, z - 0.09, z + 0.02, 'concreto', viejo);
    if (i === 3) pano('frente', cx + 0.05, b - 0.08, 0.76, 2.02, z - 0.055, 'liso', 0x2f6f6b);
    if (i === 1) pano('frente', a + 0.08, cx - 0.05, 0.76, 1.5, z - 0.055, 'liso', 0x9a8f80);
    if (i === 6) pano('frente', a + 0.08, cx - 0.05, 0.76, 2.02, z - 0.055, 'liso', 0x6d695f);
  };

  // Left wing front: two wide openings
  ventana('frente', 0.75, 3.05, 0.6, 2.2, 1.2, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('frente', 4.3, 6.5, 0.6, 2.2, 1.2, {vidrio: vid, marco, nx: 2, ny: 1});
  joint(3.7, 1.2);
  joint(7.1, 1.2);

  // Recessed dark entrance
  caja(7.6, 10.5, 2.5, H, 1.2, 2.75, 'concreto', muro2);
  pano('frente', 7.65, 10.45, 0, 2.5, 2.68, 'liso', 0x302e2a);
  ventana('frente', 7.9, 10.2, 0.05, 2.4, 2.68, {vidrio: 0x191d1f, marco: 0x3a3833, nx: 3, ny: 1});
  caja(7.6, 10.5, 0, 0.1, 1.1, 2.7, 'concreto', 0x8d5f4b);

  // Central run: eight windows on a 3 m module
  for (let i = 0; i < 8; i++) {
    const c = 12.4 + i * 3;
    win(c, 0.6, i);
    joint(c + 1.5, 0.6);
  }
  joint(10.8, 0.6);
  // downpipe
  caja(22.82, 22.92, 0, 3.25, 0.5, 0.62, 'metal', 0x6b665b);

  // Main entrance: blue door between teal screens
  const ez = 0.3;
  pano('frente', 35.4, 39.95, 0, 2.4, ez - 0.02, 'liso', 0x24423f);
  ventana('frente', 35.45, 37.15, 0.08, 2.35, ez - 0.02, {vidrio: teal, marco: 0x2c5a55, nx: 2, ny: 1});
  ventana('frente', 37.15, 38.2, 0.08, 2.35, ez - 0.02, {vidrio: 0x25405c, marco: azul, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 38.2, 39.9, 0.08, 2.35, ez - 0.02, {vidrio: teal, marco: 0x2c5a55, nx: 2, ny: 1});
  pano('frente', 35.6, 37.0, 0.2, 2.25, ez - 0.075, 'liso', teal);
  pano('frente', 38.35, 39.75, 0.2, 2.25, ez - 0.075, 'liso', 0x23998e);
  caja(35.3, 40.05, 0, 0.08, -0.4, ez + 0.02, 'concreto', 0xa7a298);

  // Right run
  for (let i = 0; i < 5; i++) {
    const c = 42.2 + i * 3.02;
    win(c, 0, i + 10);
    if (i < 4) joint(c + 1.51, 0);
  }
  joint(40.6, 0);

  // Weather streaks under the lip
  for (let i = 0; i < 46; i++) {
    const x = 11 + i * 0.97;
    if (x > 34.8 && x < 40.4) continue;
    const z = x < 35.1 ? 0.6 : 0;
    const l = 0.3 + ((i * 7) % 5) * 0.13;
    pano('frente', x, x + 0.1 + (i % 3) * 0.05, 3.2 - l, 3.2, z - 0.008, 'concreto', 0x8c8374);
  }

  // Left side: two dark windows near the street, two boarded ones behind
  const lados = [3.2, 6.6, 10.3, 13.9];
  lados.forEach((c, i) => {
    const op = i > 1;
    ventana('izq', c - 0.95, c + 0.95, op ? 0.8 : 0.6, 2.15, 0,
      {vidrio: op ? 0xb5b1a5 : vid, marco, nx: op ? 1 : 2, ny: 1, saliente: 0.03});
    ventana('der', c - 0.9, c + 0.9, 0.68, 2.1, W, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.03});
  });
  [4.9, 8.45, 12.1].forEach(z => {
    pano('izq', z - 0.03, z + 0.03, 0, 3.3, -0.01, 'concreto', junta);
    pano('der', z - 0.03, z + 0.03, 0, 3.3, W + 0.01, 'concreto', junta);
  });

  // Back: inferred, same module
  for (let i = 0; i < 18; i++) {
    const c = 2.5 + i * 3;
    if (i === 5 || i === 12) {
      ventana('fondo', c - 0.6, c + 0.6, 0.03, 2.2, D, {vidrio: 0x34383a, marco, saliente: 0.03});
    } else {
      ventana('fondo', c - 0.9, c + 0.9, 0.68, 2.1, D, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.03});
    }
    if (i < 17) pano('fondo', c + 1.47, c + 1.53, 0, 3.3, D + 0.01, 'concreto', junta);
  }
}
