export const medidas = { ancho: 5.6, fondo: 7.0, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.6, D = 7.0, F = 1.0;
  const BLANCO = 0xe4e5df, VERDE = 0x4fae98, LADR = 0x7a5548, PIEDRA = 0xb59a70;
  const TAPA = 0xa7a59c, HIERRO = 0x25231f, MARRON = 0x35261d, GRIS = 0x8b8d8a;

  // Base and main single-storey volume
  caja(0, W, 0, 0.1, 0.05, D, 'concreto', 0x96938b);
  caja(0.04, W - 0.04, 0.1, 2.85, F, D - 0.04, 'liso', BLANCO);

  // Flat roof: projecting slab, low parapets, pale roof sheet
  caja(0, W, 2.85, 3.0, F - 0.2, D, 'concreto', 0xd4d4ce);
  caja(0, W, 3.0, 3.18, F - 0.2, F - 0.05, 'liso', BLANCO);
  caja(0, W, 3.0, 3.18, D - 0.15, D, 'liso', BLANCO);
  caja(0, 0.15, 3.0, 3.18, F - 0.05, D - 0.15, 'liso', BLANCO);
  caja(W - 0.15, W, 3.0, 3.18, F - 0.05, D - 0.15, 'liso', BLANCO);
  techo(0.15, W - 0.15, F - 0.05, D - 0.15, 3.02, 'metal', 0xc3c8c8);

  // Dark rooftop tank and small equipment
  caja(3.5, 4.8, 3.0, 3.12, 4.3, 5.5, 'concreto', GRIS);
  caja(3.6, 4.7, 3.12, 3.85, 4.4, 5.4, 'liso', 0x25282a);
  caja(3.55, 4.75, 3.85, 3.93, 4.35, 5.45, 'liso', 0x303436);
  caja(0.8, 1.3, 3.0, 3.6, 4.6, 5.1, 'metal', 0x3c4142);

  // Front wall: green painted field with a slanted edge
  cuad([0.05, 0.4, F - 0.012], [W - 0.05, 0.4, F - 0.012],
       [W - 0.05, 2.7, F - 0.012], [0.65, 2.7, F - 0.012], 'liso', VERDE);
  caja(0.04, W - 0.04, 0.1, 0.4, F - 0.05, F, 'ladrillo', LADR);
  ventana('frente', 0.95, 2.65, 1.0, 2.35, F - 0.015, {vidrio: 0x496168, marco: 0xe8e8e2, nx: 3, ny: 1});
  ventana('frente', 2.95, 3.65, 1.0, 2.35, F - 0.015, {vidrio: 0x496168, marco: 0xe8e8e2, nx: 1, ny: 1});
  ventana('frente', 3.85, 4.75, 0.12, 2.35, F - 0.05, {vidrio: 0x3c5054, marco: HIERRO, nx: 2, ny: 2});

  // Brick gate piers with stone inlay and concrete caps
  const piedras = [0xb59a70, 0xc3aa80, 0xa58a62, 0xbca27a, 0xad936d];
  for (let k = 0; k < 2; k++) {
    const x0 = k === 0 ? 0.04 : 4.76, x1 = x0 + 0.8;
    caja(x0, x1, 0, 2.38, 0.04, 0.64, 'ladrillo', LADR);
    caja(x0 - 0.04, x1 + 0.04, 2.38, 2.56, 0, 0.68, 'concreto', TAPA);
    pano('frente', x0 + 0.2, x1 - 0.2, 0.05, 2.36, 0.03, 'concreto', PIEDRA);
    for (let i = 0; i < 6; i++) {
      const y0 = 0.07 + i * 0.38, y1 = y0 + 0.35;
      const s = (i + k) % 2 ? 0.05 : -0.04;
      cuad([x0 + 0.22, y0, 0.02], [x1 - 0.22, y0 + s * 0.5, 0.02],
           [x1 - 0.22, y1 + s * 0.5, 0.02], [x0 + 0.22, y1, 0.02],
           'concreto', piedras[(i * 2 + k) % 5]);
    }
    // Protruding brick courses at the pier corners
    for (let i = 0; i < 10; i++) {
      const y = 0.08 + i * 0.23;
      caja(x0, x0 + 0.17, y, y + 0.11, 0.01, 0.05, 'ladrillo', i % 2 ? 0x876052 : 0x674940);
      caja(x1 - 0.17, x1, y, y + 0.11, 0.01, 0.05, 'ladrillo', i % 2 ? 0x674940 : 0x876052);
    }
    // Short return walls joining the piers to the building
    const r0 = k === 0 ? 0.04 : W - 0.29;
    caja(r0, r0 + 0.25, 0, 2.3, 0.6, F + 0.02, 'ladrillo', LADR);
  }

  // Wrought-iron gate with curved top rail and pointed bars
  const g0 = 0.84, g1 = 4.76, cx = 2.8;
  const curva = x => 2.12 + 0.24 * (1 - Math.pow((x - cx) / 1.96, 2));
  caja(g0, g1, 0.16, 0.22, 0.26, 0.32, 'metal', HIERRO);
  caja(g0, g1, 0.62, 0.67, 0.26, 0.32, 'metal', HIERRO);
  const nb = 20;
  for (let i = 0; i <= nb; i++) {
    const x = g0 + 0.03 + (g1 - g0 - 0.06) * i / nb;
    const top = curva(x) + (i % 2 ? 0.3 : 0.18);
    caja(x - 0.014, x + 0.014, 0.08, top, 0.276, 0.304, 'metal', HIERRO);
    cuad([x - 0.035, top, 0.29], [x, top - 0.04, 0.29],
         [x + 0.035, top, 0.29], [x, top + 0.12, 0.29], 'metal', HIERRO);
  }
  for (let i = 0; i < 16; i++) {
    const a = g0 + (g1 - g0) * i / 16, b = g0 + (g1 - g0) * (i + 1) / 16;
    cuad([a, curva(a), 0.268], [b, curva(b), 0.268],
         [b, curva(b) + 0.055, 0.268], [a, curva(a) + 0.055, 0.268], 'metal', HIERRO);
  }
  caja(cx - 0.035, cx + 0.035, 0.08, 2.36, 0.265, 0.315, 'metal', HIERRO);

  // Circular horse emblem on the gate
  const cy = 1.3, R = 0.72, zd = 0.255;
  const pt = (i, r, z) => {
    const t = i * Math.PI / 12;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
  };
  for (let i = 0; i < 24; i += 2)
    cuad([cx, cy, zd], pt(i, R, zd), pt(i + 1, R, zd), pt(i + 2, R, zd), 'liso', 0xd3d0c2);
  for (let i = 0; i < 24; i++)
    cuad(pt(i, R - 0.04, 0.245), pt(i + 1, R - 0.04, 0.245),
         pt(i + 1, R + 0.02, 0.245), pt(i, R + 0.02, 0.245), 'metal', HIERRO);
  const h = (a, b, c, d, col) => {
    const q = p => [cx + p[0], cy + p[1], col === undefined ? 0.24 : 0.232];
    cuad(q(a), q(b), q(c), q(d), 'liso', col === undefined ? MARRON : col);
  };
  h([-0.56, -0.22], [-0.38, -0.32], [-0.1, 0.12], [-0.28, 0.24]); // muzzle
  h([-0.28, 0.24], [-0.1, 0.0], [0.14, 0.2], [-0.02, 0.45]);      // head
  h([-0.16, 0.36], [-0.03, 0.38], [-0.05, 0.5], [-0.13, 0.62]);   // ear
  h([-0.02, 0.45], [0.02, 0.12], [0.32, 0.05], [0.26, 0.4]);      // crest
  h([-0.06, 0.08], [0.32, 0.12], [0.46, -0.32], [0.04, -0.3]);    // neck
  h([0.04, -0.28], [0.46, -0.3], [0.3, -0.56], [-0.08, -0.6]);    // chest
  h([0.22, 0.4], [0.24, 0.24], [0.52, 0.14], [0.44, 0.34]);       // mane locks
  h([0.3, 0.16], [0.32, 0.02], [0.62, -0.08], [0.54, 0.1]);
  h([0.36, -0.06], [0.4, -0.2], [0.62, -0.28], [0.58, -0.12]);
  h([-0.18, 0.2], [-0.11, 0.17], [-0.06, 0.23], [-0.13, 0.27], 0xd3d0c2);
  h([0.04, 0.0], [0.1, 0.04], [0.2, -0.36], [0.12, -0.42], 0xd3d0c2);
  h([0.22, 0.02], [0.28, 0.03], [0.36, -0.28], [0.28, -0.34], 0xd3d0c2);
  h([-0.48, -0.42], [-0.18, -0.24], [-0.1, -0.36], [-0.4, -0.54], 0xb98a35);

  // Side facades: brick plinth, green band and modest windows
  caja(0.01, 0.05, 0.1, 0.4, F, D - 0.04, 'ladrillo', LADR);
  caja(W - 0.05, W - 0.01, 0.1, 0.4, F, D - 0.04, 'ladrillo', LADR);
  pano('izq', F, D - 0.04, 2.55, 2.75, 0.03, 'liso', VERDE);
  pano('der', F, D - 0.04, 2.55, 2.75, W - 0.03, 'liso', VERDE);
  for (let i = 0; i < 2; i++) {
    const z = 2.0 + i * 2.5;
    ventana('izq', z, z + 1.2, 1.1, 2.2, 0.04, {vidrio: 0x496168, marco: 0xd8d9d3, saliente: 0.03, nx: 2, ny: 1});
    ventana('der', z, z + 1.2, 1.1, 2.2, W - 0.04, {vidrio: 0x496168, marco: 0xd8d9d3, saliente: 0.03, nx: 2, ny: 1});
  }

  // Back: service door and window
  pano('fondo', 0.7, 1.6, 0.1, 2.2, D - 0.025, 'metal', 0x68716d);
  ventana('fondo', 2.7, 4.4, 1.1, 2.2, D - 0.04, {vidrio: 0x496168, marco: 0xd8d9d3, saliente: 0.03, nx: 2, ny: 1});
}
