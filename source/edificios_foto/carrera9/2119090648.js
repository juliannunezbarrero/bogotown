export const medidas = { ancho: 13.0, fondo: 14.3, alto: 15.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, ZB = 14.0;
  const tops = [3.4, 6.5, 9.6, 12.7, 15.8];
  const CONC = 0x98968f, CLARO = 0xaaa597, OSC = 0x7b7e80;
  const NEGRO = 0x1d1e21, LAD = 0x9a5f4a, CINTA = 0xc9a52c;

  // base slab, which also ties the front fence to the building
  caja(0, W, 0, 0.08, -1.45, 14.25, 'concreto', 0x8d8b85);

  // side party walls: set back at ground level, flush on floors 2 and 3
  caja(0, 0.18, 0.08, 2.98, 0.9, 14.2, 'concreto', 0xaaa8a2);
  caja(W - 0.18, W, 0.08, 2.98, 0.9, 14.2, 'concreto', 0x77787a);
  caja(0, 0.18, 2.98, 9.6, 0, 14.2, 'concreto', 0x8d9194);
  caja(W - 0.18, W, 2.98, 9.6, 0, 14.2, 'concreto', 0x36373b);

  // rear wall of the three lower storeys
  caja(0.18, W - 0.18, 0.08, 9.6, ZB, 14.2, 'concreto', 0x85868a);

  // columns
  const colX = [0.25, 6.25, 12.2];
  const colZ = [0.9, 5.1, 9.3, 13.4];
  for (const x of colX) for (const z of colZ) {
    caja(x, x + 0.55, 0.08, 9.45, z, z + 0.5, 'concreto', 0xb0b1b0);
    caja(x, x + 0.55, 9.45, 15.62, z, z + 0.5, 'concreto', CLARO);
  }

  // floor slabs: edge bands, metal deck, beams and steel joists
  tops.forEach((t, n) => {
    const low = n < 3;
    const xa = low ? 0.18 : 0, xb = W - xa;
    const zb = low ? ZB : 14.2;
    const c = low ? OSC : CLARO;
    const cb = low ? 0x77756f : 0x9c978b;
    const h = 0.42;
    caja(xa, xb, t - h, t, 0, 0.25, 'concreto', c);
    if (!low) {
      caja(xa, xb, t - h, t, zb - 0.25, zb, 'concreto', c);
      caja(xa, xa + 0.25, t - h, t, 0.25, zb - 0.25, 'concreto', c);
      caja(xb - 0.25, xb, t - h, t, 0.25, zb - 0.25, 'concreto', c);
    }
    const ia = low ? xa : xa + 0.25, ib = low ? xb : xb - 0.25;
    const iz = low ? zb : zb - 0.25;
    caja(ia, ib, t - 0.1, t - 0.02, 0.25, iz, 'concreto', CONC);
    caja(ia, ib, t - 0.2, t - 0.1, 0.25, iz, 'metal', low ? 0x4b4d51 : 0x9a9f9f);
    // deck ribs
    for (let z = 0.6; z < 13.7; z += 0.6)
      caja(ia, ib, t - 0.24, t - 0.2, z, z + 0.2, 'metal', low ? 0x3d3f43 : 0x858a8a);
    // concrete beams along the facade
    for (const z of colZ)
      caja(ia, ib, t - 0.62, t - 0.2, z + 0.06, z + 0.44, 'concreto', cb);
    // concrete beams running into the depth
    for (const x of colX)
      caja(x + 0.08, x + 0.47, t - 0.6, t - 0.2, 0.25, iz, 'concreto', cb);
    // steel joists
    for (const x of [1.9, 3.4, 4.9, 8.1, 9.6, 11.0])
      caja(x, x + 0.12, t - 0.42, t - 0.2, 0.25, iz, 'metal', low ? 0x55575a : 0x4a4b4d);
    // weathering stains on the slab edge
    for (let k = 0; k < 13; k++) {
      const a = 0.35 + k * 0.95 + ((k * 7 + n * 3) % 5) * 0.06;
      const w = 0.14 + ((k * 5 + n) % 4) * 0.09;
      const d = 0.2 + ((k * 3 + n * 2) % 4) * 0.06;
      pano('frente', a, a + w, t - d, t - 0.01, -0.008, 'concreto',
        k % 3 === 0 ? (low ? 0x969794 : 0xbab4a5) : (low ? 0x606468 : 0x8b887f));
    }
  });

  // spalled concrete on the first slab
  pano('frente', 1.3, 2.3, 3.0, 3.24, -0.014, 'concreto', 0xb5ada0);
  pano('frente', 1.5, 2.1, 3.24, 3.33, -0.014, 'concreto', 0xb5ada0);
  pano('frente', 5.4, 6.4, 3.27, 3.39, -0.014, 'concreto', 0xb8b3a6);

  // openings in the rear wall, seen through the open frame and from the back
  const base = [0.08, 3.4, 6.5];
  const vanos = [[1.2, 3.2], [3.8, 5.8], [7.1, 8.9], [9.4, 11.0], [11.2, 12.15]];
  for (let n = 0; n < 3; n++) {
    vanos.forEach((v, i) => {
      const bloque = i === 4;
      const y0 = base[n] + 0.95, y1 = base[n] + 2.35;
      const op = {
        vidrio: bloque ? 0xaebbb8 : 0xb9c8cf, marco: 0xa5a6a3,
        nx: bloque ? 5 : 2, ny: bloque ? 6 : 1, grosor: 0.05
      };
      ventana('frente', v[0], v[1], y0, y1, ZB, op);
      ventana('fondo', v[0], v[1], y0, y1, 14.2, op);
    });
  }

  // yellow caution tape
  const cinta = (xa, ya, xb, yb, z) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.03, ny = dx / l * 0.03;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z],
         [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', CINTA);
  };
  const zig = (pts, z) => {
    for (let i = 0; i < pts.length - 1; i++)
      cinta(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], z);
  };
  zig([[0.9, 3.42], [1.1, 3.8], [1.6, 3.42], [2.1, 3.85], [2.7, 3.45], [3.2, 3.95],
       [3.8, 3.45], [4.4, 4.05], [4.9, 3.5], [5.5, 4.25], [5.9, 3.42], [6.4, 4.4],
       [6.8, 3.6], [7.0, 4.35], [7.2, 3.6], [7.4, 4.3], [7.6, 3.65], [7.9, 4.2],
       [8.2, 3.65], [8.5, 4.2], [9.3, 3.75], [10.0, 4.25], [10.9, 3.7], [12.0, 4.4],
       [12.8, 3.5]], 0.1);
  zig([[2.6, 3.42], [2.95, 5.2], [3.1, 6.52], [4.1, 6.75], [4.4, 7.1], [4.3, 6.5]], 0.06);
  zig([[7.0, 6.5], [7.3, 7.15], [7.5, 6.65], [7.7, 7.15], [7.9, 6.7], [8.4, 6.6],
       [8.9, 6.85], [9.2, 7.15], [9.1, 6.5]], 0.1);
  zig([[10.9, 6.5], [11.0, 7.15], [12.0, 7.25], [12.85, 7.3]], 0.1);

  // front fence: vehicle gate, brick plinth, pedestrian door
  const F0 = -1.32, F1 = -1.24;
  const barras = (a, b, y0, y1, paso) => {
    const n = Math.round((b - a) / paso);
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.5) * (b - a) / n;
      caja(x - 0.045, x + 0.045, y0, y1, F0, F1, 'metal', i % 4 === 1 ? 0x2c2d31 : NEGRO);
    }
  };
  // vehicle gate
  caja(0, 0.12, 0.08, 2.5, -1.36, -1.2, 'metal', NEGRO);
  caja(3.1, 3.24, 0.08, 2.5, -1.36, -1.2, 'metal', NEGRO);
  caja(0.12, 3.1, 0.1, 0.24, -1.34, -1.22, 'metal', NEGRO);
  caja(0.12, 3.1, 2.2, 2.3, -1.34, -1.22, 'metal', NEGRO);
  barras(0.12, 3.1, 0.2, 2.42, 0.18);
  // brick plinths
  caja(3.24, 7.3, 0.08, 0.85, -1.4, -1.16, 'ladrillo', LAD);
  caja(9.0, W, 0.08, 0.85, -1.4, -1.16, 'ladrillo', LAD);
  // fence panels
  for (const s of [[3.24, 7.3], [9.0, 13.0]]) {
    barras(s[0], s[1], 0.83, 2.5, 0.19);
    caja(s[0], s[1], 0.95, 1.02, -1.25, -1.19, 'metal', NEGRO);
    caja(s[0], s[1], 2.2, 2.27, -1.25, -1.19, 'metal', NEGRO);
  }
  // pedestrian door
  caja(7.3, 7.46, 0.08, 2.62, -1.38, -1.18, 'metal', NEGRO);
  caja(8.84, 9.0, 0.08, 2.62, -1.38, -1.18, 'metal', NEGRO);
  caja(7.3, 9.0, 2.52, 2.62, -1.39, -1.17, 'metal', 0x292a2d);
  caja(7.46, 8.84, 0.12, 0.24, -1.34, -1.22, 'metal', NEGRO);
  barras(7.46, 8.84, 0.2, 2.53, 0.16);
  caja(7.46, 7.6, 1.1, 1.35, -1.36, -1.22, 'metal', 0x34353a);

  // black plastic sheets tied to the bars
  for (const s of [[0.3, 0.85, 0.3, 1.95], [1.4, 2.2, 0.25, 1.95], [3.65, 4.05, 0.9, 2.3],
                   [5.0, 5.65, 0.87, 2.3], [10.1, 10.8, 0.87, 2.3]]) {
    caja(s[0], s[1], s[2], s[3], -1.345, -1.31, 'liso', 0x26272b);
    for (let k = 1; k < 5; k++) {
      const y = s[2] + (s[3] - s[2]) * k / 5;
      cuad([s[0] + 0.04, y, -1.35], [s[1] - 0.04, y + 0.08, -1.35],
           [s[1] - 0.04, y + 0.1, -1.35], [s[0] + 0.04, y + 0.03, -1.35], 'liso', 0x55575d);
    }
  }
  // address plate and graffiti
  pano('frente', 4.12, 4.36, 1.86, 1.97, -1.33, 'liso', 0x9db5a6);
  aviso('frente', 3.4, 6.5, 0.2, 0.78, -1.41, 'SANJORGEZ-18', { fondo: LAD, tinta: 0x2b2525 });
  // whitish wear on the right-hand plinth
  pano('frente', 9.3, 10.5, 0.2, 0.6, -1.408, 'ladrillo', 0xb08d7c);

  // fence returns to the building line
  for (const x of [0.02, W - 0.1]) {
    caja(x, x + 0.08, 2.2, 2.28, -1.24, 0.95, 'metal', NEGRO);
    caja(x, x + 0.08, 0.08, 0.2, -1.24, 0.95, 'metal', NEGRO);
    for (let z = -1.05; z < 0.85; z += 0.2)
      caja(x, x + 0.08, 0.1, 2.42, z, z + 0.08, 'metal', NEGRO);
  }
}
