export const medidas = { ancho: 43.5, fondo: 9.9, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = [0x9a5a42, 0x945540, 0x9e5e45];
  const BRICK_D = 0x7d4634, TILE = 0xa2674a, TILE_D = 0x7f4c38;
  const FRAME = 0xd6d3ca, GLASS = 0x5d6b73, SILL = 0xb0a596;
  const W = 7.25, FH = 2.7;

  // Staggered row of three-storey brick houses.
  // z0/z1: front and back walls, e: eaves height, w: front window columns [offset, width]
  const mods = [
    { z0: 2.2, z1: 9.6, e: 8.2, w: [[1.0, 1.5], [4.6, 1.5]], door: 3.0 },
    { z0: 0.0, z1: 7.6, e: 8.4, w: [[1.1, 1.3], [4.9, 1.3]], door: 3.0 },
    { z0: 0.0, z1: 7.6, e: 8.4, w: [[5.4, 1.1]], door: 0 },
    { z0: 2.2, z1: 9.6, e: 8.2, w: [[1.0, 1.5], [4.6, 1.5]], door: 3.0 },
    { z0: 0.9, z1: 8.3, e: 8.0, w: [[1.0, 1.4], [4.7, 1.4]], door: 3.0 },
    { z0: 2.2, z1: 9.6, e: 7.8, w: [[1.0, 1.4], [4.7, 1.4]], door: 3.0 }
  ];

  mods.forEach((m, i) => {
    const x0 = i * W, x1 = x0 + W, { z0, z1, e } = m;
    const col = BRICK[i % 3];
    const zm = (z0 + z1) / 2, rise = 1.45, s = rise / (zm - z0), ov = 0.3;
    const yr = e + rise;

    // Main volume and base
    caja(x0, x1, 0, e, z0, z1, 'ladrillo', col);
    caja(x0, x1, 0, 0.3, z0 - 0.05, z1 + 0.05, 'concreto', 0x81796f);

    // Brick gables
    for (const x of [x0 + 0.02, x1 - 0.02]) {
      cuad([x, e, z0], [x, yr, zm], [x, e, z1], [x, e, zm], 'ladrillo', col);
    }

    // Clay tile roof, two slopes, slightly above the gables
    const t = 0.06, ye = e - ov * s + t;
    cuad([x0, ye, z0 - ov], [x1, ye, z0 - ov], [x1, yr + t, zm], [x0, yr + t, zm], 'liso', TILE);
    cuad([x1, ye, z1 + ov], [x0, ye, z1 + ov], [x0, yr + t, zm], [x1, yr + t, zm], 'liso', TILE);
    const n = 18, st = W / n;
    for (let k = 0; k < n; k++) {
      const a = x0 + k * st + 0.12, b = a + 0.14, r = 0.025;
      cuad([a, ye + r, z0 - ov], [b, ye + r, z0 - ov], [b, yr + t + r, zm], [a, yr + t + r, zm], 'liso', TILE_D);
      cuad([b, ye + r, z1 + ov], [a, ye + r, z1 + ov], [a, yr + t + r, zm], [b, yr + t + r, zm], 'liso', TILE_D);
    }
    caja(x0, x1, yr - 0.02, yr + 0.13, zm - 0.12, zm + 0.12, 'liso', TILE_D);

    // Eaves: soffit and fascia joined to the wall
    caja(x0, x1, ye - 0.14, ye, z0 - ov, z0 + 0.02, 'liso', 0x6b4a3b);
    caja(x0, x1, ye - 0.14, ye, z1 - 0.02, z1 + ov, 'liso', 0x6b4a3b);

    // Subtle brick courses at floor levels
    for (let f = 1; f < 3; f++) {
      caja(x0, x1, f * FH - 0.08, f * FH + 0.08, z0 - 0.03, z0 + 0.02, 'ladrillo', BRICK_D);
      caja(x0, x1, f * FH - 0.08, f * FH + 0.08, z1 - 0.02, z1 + 0.03, 'ladrillo', BRICK_D);
    }

    for (let f = 0; f < 3; f++) {
      const y0 = f * FH + 0.95, y1 = y0 + 1.25;
      // Front windows
      for (const [o, w] of m.w) {
        const a = x0 + o, b = a + w;
        ventana('frente', a, b, y0, y1, z0, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
        caja(a - 0.1, b + 0.1, y0 - 0.12, y0, z0 - 0.1, z0 + 0.02, 'concreto', SILL);
        caja(a - 0.1, b + 0.1, y1, y1 + 0.16, z0 - 0.04, z0 + 0.02, 'ladrillo', BRICK_D);
      }
      // Small stair window above the entrance
      if (f > 0 && m.door) {
        ventana('frente', x0 + 3.2, x0 + 3.8, y0 + 0.35, y1, z0, { vidrio: GLASS, marco: FRAME });
      }
      // Rear windows
      for (const o of [0.9, 4.75]) {
        const a = x0 + o, b = a + 1.6;
        ventana('fondo', a, b, y0, y1, z1, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
        caja(a - 0.1, b + 0.1, y0 - 0.12, y0, z1 - 0.02, z1 + 0.1, 'concreto', SILL);
      }
    }

    // Front entrance with a small canopy
    if (m.door) {
      const a = x0 + m.door, b = a + 1.0;
      caja(a - 0.08, b + 0.08, 0, 2.23, z0 - 0.07, z0 + 0.02, 'liso', FRAME);
      caja(a, b, 0, 2.15, z0 - 0.1, z0 + 0.02, 'metal', 0x4a3a30);
      caja(a - 0.3, b + 0.3, 2.32, 2.44, z0 - 0.7, z0 + 0.02, 'concreto', SILL);
      caja(a - 0.2, b + 0.2, 0, 0.14, z0 - 0.5, z0 + 0.02, 'concreto', 0x8d867c);
    }
    // Rear service door
    caja(x0 + 3.1, x0 + 4.0, 0, 2.1, z1 - 0.02, z1 + 0.08, 'metal', 0x5a5550);

    // Downpipe on the front
    caja(x1 - 0.2, x1 - 0.1, 0, ye - 0.1, z0 - 0.1, z0 + 0.01, 'metal', 0x6f4a3b);
  });

  // End walls: mostly blank brick with one small column of windows
  for (let f = 1; f < 3; f++) {
    const y0 = f * FH + 1.1;
    ventana('izq', 5.5, 6.3, y0, y0 + 1.0, 0, { vidrio: GLASS, marco: FRAME, saliente: 0 });
    ventana('der', 5.5, 6.3, y0, y0 + 1.0, 43.5, { vidrio: GLASS, marco: FRAME, saliente: 0 });
  }
}
