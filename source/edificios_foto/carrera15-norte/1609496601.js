export const medidas = { ancho: 16.7, fondo: 39.6, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.7, D = 39.6;
  const GRIS = 0x6d7178, GRISOSC = 0x5c6067, AMAR = 0xd9b13f, PANEL = 0xe0a21c;
  const BLANCO = 0xe4e3de, NEGRO = 0x33343a, MURO = 0xc9c6bd, TECHO = 0x8d9194;
  const R = 3; // depth of the open service bays

  // ---------- main shed ----------
  caja(0.05, W - 0.05, 0, 6.2, R, D - 0.05, 'concreto', MURO);
  caja(0.05, W - 0.05, 4.1, 6.2, 0.4, R, 'concreto', MURO);

  // low gable roof, ridge running front to back
  const xm = W / 2, yr = 7.4, z0 = 0.4, z1 = D - 0.05;
  cuad([0.05, 6.22, z0], [xm, yr, z0], [xm, yr, z1], [0.05, 6.22, z1], 'metal', TECHO);
  cuad([xm, yr, z0], [W - 0.05, 6.22, z0], [W - 0.05, 6.22, z1], [xm, yr, z1], 'metal', TECHO);
  cuad([0.05, 6.15, z1], [xm, 6.15, z1], [xm, yr, z1], [0.05, 6.22, z1], 'concreto', MURO);
  cuad([xm, 6.15, z1], [W - 0.05, 6.15, z1], [W - 0.05, 6.22, z1], [xm, yr, z1], 'concreto', MURO);
  caja(xm - 0.2, xm + 0.2, yr - 0.1, yr + 0.06, z0, z1, 'metal', 0x7b7f83);
  const yt = x => 6.22 + (yr - 6.22) * (1 - Math.abs(x - xm) / (xm - 0.05)) + 0.04;
  for (let i = 0; i < 5; i++) {
    const a = 6 + i * 6.6, b = a + 3.2;
    for (const [xa, xb] of [[2.6, 5.4], [W - 5.4, W - 2.6]]) {
      cuad([xa, yt(xa), a], [xb, yt(xb), a], [xb, yt(xb), b], [xa, yt(xa), b], 'liso', 0xc9d2d2);
    }
  }

  // ---------- ground floor: piers and open bays ----------
  caja(0, W, 0, 0.06, 0, R, 'concreto', 0xaaa9a4);
  caja(0, 0.9, 0.06, 4.1, 0, 0.5, 'liso', BLANCO);
  caja(5.8, 6.1, 0.06, 4.1, 0, 0.4, 'liso', BLANCO);
  caja(10.9, 11.2, 0.06, 4.1, 0, 0.4, 'liso', BLANCO);
  caja(16.2, W, 0.06, 4.1, 0, 0.5, 'liso', BLANCO);
  caja(0.05, 0.3, 0.06, 4.1, 0.5, R, 'liso', BLANCO);
  caja(16.3, W - 0.05, 0.06, 4.1, 0.5, R, 'liso', BLANCO);
  // painted stripes on side walls and right pier
  pano('izq', 0.5, R, 0.06, 1.4, 16.28, 'liso', 0x85888c);
  pano('izq', 0.5, R, 1.9, 2.2, 16.28, 'liso', PANEL);
  pano('der', 0.5, R, 0.06, 1.4, 0.32, 'liso', 0x85888c);
  pano('der', 0.5, R, 1.9, 2.2, 0.32, 'liso', PANEL);
  pano('frente', 16.2, W, 1.9, 2.2, -0.02, 'liso', PANEL);

  const bahias = [[0.9, 5.8], [6.1, 10.9], [11.2, 16.2]];
  // recessed back plane of the bays
  pano('frente', 0.3, 16.3, 0.06, 4.1, R - 0.02, 'liso', 0xb9b7b0);
  pano('frente', 0.3, 16.3, 3.2, 3.75, R - 0.04, 'liso', PANEL);
  bahias.forEach(([a, b]) => {
    ventana('frente', a + 0.1, b - 0.1, 0.1, 3.1, R - 0.05,
      {vidrio: 0x23282c, marco: 0x4a4d50, nx: 3, ny: 1});
    // shutter box and guide rails
    caja(a, b, 3.86, 4.1, 0.05, 0.4, 'metal', 0x9a9c9b);
    caja(a, a + 0.08, 0.06, 3.86, 0.12, 0.24, 'metal', 0xa5a7a6);
    caja(b - 0.08, b, 0.06, 3.86, 0.12, 0.24, 'metal', 0xa5a7a6);
  });
  aviso('frente', 7.1, 10.3, 3.22, 3.73, R - 0.07, 'ENERGITECA', {fondo: PANEL, tinta: NEGRO});

  // ---------- white lintel band ----------
  caja(0, W, 4.1, 4.75, -0.06, 0.4, 'liso', 0xdcdbd5);
  caja(0, W, 4.75, 5.4, -0.14, 0.4, 'liso', BLANCO);
  caja(0, W, 4.68, 4.76, -0.24, 0, 'liso', 0xc4c3bd);
  caja(0, W, 4.1, 4.18, -0.12, 0, 'liso', 0xb5b4ae);

  // ---------- corrugated metal fascia ----------
  caja(0, W, 5.4, 8.36, -0.2, 0.4, 'metal', GRIS);
  caja(0, W, 8.36, 8.44, -0.24, 0.44, 'metal', 0x7d8188);
  // side returns
  caja(0.02, 0.25, 5.4, 8.36, 0.4, 4.5, 'metal', GRISOSC);
  caja(W - 0.25, W - 0.02, 5.4, 8.36, 0.4, 4.5, 'metal', GRISOSC);
  // yellow band
  pano('frente', 0, W, 6.6, 8.08, -0.22, 'liso', AMAR);
  // corrugation ribs
  for (let i = 0; i < 56; i++) {
    const x = 0.12 + i * 0.3;
    pano('frente', x, x + 0.05, 5.42, 6.6, -0.225, 'metal', GRISOSC);
    pano('frente', x, x + 0.05, 8.08, 8.35, -0.225, 'metal', GRISOSC);
    if (x < 3.3 || x > 14.3) {
      pano('frente', x, x + 0.035, 6.6, 8.08, -0.235, 'liso', 0xc9a238);
    }
  }

  // raised sign panel
  caja(3.4, 14.2, 6.56, 8.1, -0.32, -0.2, 'liso', PANEL);
  // dark horizontal lines either side of the name
  pano('frente', 0, 3.4, 7.42, 7.52, -0.25, 'liso', NEGRO);
  pano('frente', 3.4, 4.5, 7.42, 7.52, -0.34, 'liso', NEGRO);
  pano('frente', 13.3, 14.2, 7.42, 7.52, -0.34, 'liso', NEGRO);
  pano('frente', 14.2, W, 7.42, 7.52, -0.25, 'liso', NEGRO);
  aviso('frente', 4.75, 13.05, 6.68, 7.82, -0.34, 'ENERGITECA', {fondo: PANEL, tinta: NEGRO});

  // blue swoosh: [x, y, half thickness]
  const zs = -0.36;
  const arco = [
    [8.0, 6.64, 0.01], [7.3, 6.66, 0.03], [6.75, 6.76, 0.05], [6.48, 6.95, 0.07],
    [6.55, 7.2, 0.08], [6.9, 7.46, 0.08], [7.4, 7.68, 0.08], [8.0, 7.82, 0.07],
    [8.6, 7.87, 0.06], [9.2, 7.83, 0.05], [9.9, 7.68, 0.015]
  ];
  const borde = arco.map((q, i) => {
    const a = arco[Math.max(0, i - 1)], b = arco[Math.min(arco.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * q[2], ny = dx / l * q[2];
    return [[q[0] + nx, q[1] + ny, zs], [q[0] - nx, q[1] - ny, zs]];
  });
  for (let i = 0; i < borde.length - 1; i++) {
    cuad(borde[i][0], borde[i + 1][0], borde[i + 1][1], borde[i][1], 'liso', 0x2f6fc0);
  }
  // red dot
  const cx = 9.25, cy = 7.84, r = 0.17;
  for (let i = 0; i < 4; i++) {
    const p = k => {
      const t = k * Math.PI / 4;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), zs - 0.015];
    };
    cuad([cx, cy, zs - 0.015], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'liso', 0xd2452f);
  }

  // address lettering
  aviso('frente', 10.9, 15.75, 5.6, 6.2, -0.245, 'MAC AV. 15/107', {fondo: GRIS, tinta: 0xffffff});
  // small pale plate on the left of the fascia
  cuad([1.3, 5.62, -0.24], [1.72, 5.72, -0.24], [1.72, 6.32, -0.24], [1.3, 6.2, -0.24], 'liso', 0xc3c6c8);

  // ---------- small lattice mast behind the parapet ----------
  const mx = 3.9, mz = 2.6;
  for (const dx of [-0.16, 0.12]) for (const dz of [-0.16, 0.12]) {
    caja(mx + dx, mx + dx + 0.04, 6.3, 9.7, mz + dz, mz + dz + 0.04, 'metal', 0x3c3e42);
  }
  for (let i = 0; i < 6; i++) {
    const y = 7.0 + i * 0.5;
    caja(mx - 0.16, mx + 0.16, y, y + 0.04, mz - 0.16, mz + 0.16, 'metal', 0x3c3e42);
  }
  caja(mx - 0.22, mx + 0.22, 9.7, 9.78, mz - 0.22, mz + 0.22, 'metal', 0x3c3e42);

  // ---------- party walls: shallow piers ----------
  for (let i = 0; i < 7; i++) {
    const z = 5 + i * 5.6;
    caja(0, 0.1, 0, 6.2, z, z + 0.35, 'concreto', 0xb5b2a9);
    caja(W - 0.1, W, 0, 6.2, z, z + 0.35, 'concreto', 0xb5b2a9);
  }

  // ---------- back ----------
  const zb = D - 0.05;
  for (const a of [1.5, 5.0, 9.3, 12.8]) {
    ventana('fondo', a, a + 2.4, 3.6, 4.8, zb,
      {vidrio: 0x3b474e, marco: 0x74777a, saliente: 0.04, nx: 3, ny: 1});
  }
  pano('fondo', 7.8, 8.9, 0, 2.2, zb + 0.02, 'metal', 0x6d7178);
}
