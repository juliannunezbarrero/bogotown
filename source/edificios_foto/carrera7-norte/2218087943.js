export const medidas = { ancho: 7.1, fondo: 4.0, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x80604f, BRICK_D = 0x6b5044, CAP = 0xb39a68;
  const WHITE = 0xd6d8d6, MESH = 0xb9bfbd, DARK = 0x1c2720;
  const W = 7.1, T = 0.45;

  // Ground of the lot behind the wall
  caja(0, W, 0, 0.05, T, 4.0, 'concreto', 0x5d6349);

  // Continuous low brick wall with a slightly projecting footing
  caja(0, W, 0, 1.1, 0, T, 'ladrillo', BRICK);
  caja(0, W, 0, 0.14, -0.04, 0, 'concreto', 0x77706a);

  // Brick pillars with tan copings
  const pillars = [[0.05, 1.4], [5.7, 7.05]];
  for (const [a, b] of pillars) {
    caja(a, b, 1.1, 3.4, 0, T, 'ladrillo', BRICK);
    caja(a, b, 3.31, 3.4, -0.02, 0, 'ladrillo', BRICK_D);
    caja(a - 0.05, b + 0.05, 3.4, 3.5, -0.07, T + 0.07, 'concreto', CAP);
  }

  // White painted sill below the mesh panel
  const x0 = 1.4, x1 = 5.7, y0 = 1.17, y1 = 3.25;
  caja(x0, x1, 1.1, y0, -0.03, T + 0.02, 'liso', 0xe6e7e3);

  // Dark infill standing for the shaded greenery seen through the mesh
  const zf = 0.18, zb = 0.24;
  caja(x0, x1, y0, y1, zf, zb, 'liso', DARK);
  ventana('frente', x0, x1, y0, y1, zf, {vidrio: DARK, marco: WHITE, grosor: 0.09, saliente: 0.08});
  ventana('fondo', x0, x1, y0, y1, zb, {vidrio: DARK, marco: WHITE, grosor: 0.09, saliente: 0.08});

  // Diamond mesh, clipped to the inside of the frame
  const mx0 = x0 + 0.07, mx1 = x1 - 0.07, my0 = y0 + 0.07, my1 = y1 - 0.07;
  const s = 0.72, step = 0.17, h = 0.011;
  const run = (my1 - my0) / s;
  const n = Math.floor((mx1 - mx0 + run) / step);
  for (const z of [zf - 0.045, zb + 0.045]) {
    for (let i = 1; i <= n; i++) {
      const c = mx0 - run + i * step;
      const a = Math.max(mx0, c), b = Math.min(mx1, c + run);
      if (b - a < 0.04) continue;
      const ya = my0 + (a - c) * s, yb = my0 + (b - c) * s;
      cuad([a, ya - h, z], [b, yb - h, z], [b, yb + h, z], [a, ya + h, z], 'metal', MESH);
      const ra = my0 + my1 - ya, rb = my0 + my1 - yb;
      cuad([a, ra - h, z], [b, rb - h, z], [b, rb + h, z], [a, ra + h, z], 'metal', MESH);
    }
  }

  // Diagonal brace, from upper left to lower right
  for (const z of [zf - 0.07, zb + 0.07]) {
    cuad([mx0, my1 - 0.1, z], [mx1, my0, z], [mx1, my0 + 0.1, z], [mx0, my1, z], 'metal', WHITE);
  }

  // Hinges / fixings joining the frame to the pillars
  for (const y of [1.55, 2.8]) {
    caja(x0, x0 + 0.1, y, y + 0.07, 0.06, zf, 'metal', WHITE);
    caja(x1 - 0.1, x1, y, y + 0.07, 0.06, zf, 'metal', WHITE);
  }

  // Electric fence: post on the right pillar and five thin wires
  const px = 5.82, pz = 0.3;
  caja(px - 0.03, px + 0.03, 3.5, 4.85, pz - 0.03, pz + 0.03, 'metal', 0xcfd2d2);
  caja(px - 0.09, px + 0.09, 3.5, 3.54, pz - 0.09, pz + 0.09, 'metal', 0xaeb2b2);
  for (let i = 0; i < 5; i++) {
    const y = 3.68 + i * 0.25;
    caja(0, W, y, y + 0.012, pz - 0.045, pz - 0.03, 'metal', 0x8d9292);
    caja(px - 0.045, px + 0.045, y - 0.025, y + 0.035, pz - 0.055, pz - 0.02, 'liso', 0x2b2b2b);
  }
}
