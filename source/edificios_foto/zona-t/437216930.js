export const medidas = { ancho: 12.5, fondo: 14.2, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xdcdad5, DARK = 0x2b2623, BRICK = 0x8c503c, ROOF = 0x51403a,
        TILE = 0x8f5040, GLASS = 0x3d4850, FRAME = 0xf0eee8, IRON = 0x1d1f20;

  // Sloped roof slab between two profile points, extruded along z
  function slab(xa, ya, xb, yb, z0, z1, t, col) {
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', col);
    cuad([xa, ya - t, z0], [xb, yb - t, z0], [xb, yb - t, z1], [xa, ya - t, z1], 'liso', DARK);
    cuad([xa, ya - t, z0], [xb, yb - t, z0], [xb, yb, z0], [xa, ya, z0], 'liso', DARK);
    cuad([xa, ya - t, z1], [xb, yb - t, z1], [xb, yb, z1], [xa, ya, z1], 'liso', DARK);
    cuad([xa, ya - t, z0], [xa, ya, z0], [xa, ya, z1], [xa, ya - t, z1], 'liso', DARK);
    cuad([xb, yb - t, z0], [xb, yb, z0], [xb, yb, z1], [xb, yb - t, z1], 'liso', DARK);
  }
  // Half-timber beam on a wall at depth z; s = -1 faces the street, 1 the back
  function beam(xa, ya, xb, yb, w, z, s) {
    const L = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    const nx = -(yb - ya) / L * w / 2, ny = (xb - xa) / L * w / 2;
    const f = z + s * 0.05;
    cuad([xa + nx, ya + ny, f], [xb + nx, yb + ny, f], [xb - nx, yb - ny, f], [xa - nx, ya - ny, f], 'liso', DARK);
    cuad([xa + nx, ya + ny, f], [xb + nx, yb + ny, f], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', DARK);
    cuad([xa - nx, ya - ny, f], [xb - nx, yb - ny, f], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', DARK);
  }
  const win = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.07, nx: nx, ny: ny });

  // ---------- Main massing ----------
  caja(0.3, 11.9, 0, 4.3, 1.7, 9.2, 'liso', WHITE);
  caja(2.5, 11.9, 0, 4.3, 9.2, 13.8, 'liso', WHITE);
  caja(0.26, 11.94, 0, 1.0, 1.66, 9.24, 'ladrillo', BRICK);
  caja(2.46, 11.94, 0, 1.0, 9.2, 13.84, 'ladrillo', BRICK);

  // Upper walls following the roof profile
  const yl = x => 6.8 - (5.9 - x) * 0.35;
  for (const z of [1.7, 13.8]) {
    const xl = z < 5 ? 0.3 : 2.5;
    cuad([xl, 4.3, z], [5.9, 4.3, z], [5.9, 6.8, z], [xl, yl(xl), z], 'liso', WHITE);
    cuad([5.9, 4.3, z], [9.5, 4.3, z], [9.5, 5.25, z], [5.9, 6.8, z], 'liso', WHITE);
    cuad([9.5, 4.3, z], [11.9, 4.3, z], [11.9, 4.5, z], [9.5, 5.25, z], 'liso', WHITE);
  }
  cuad([0.3, 4.3, 9.2], [2.5, 4.3, 9.2], [2.5, yl(2.5), 9.2], [0.3, yl(0.3), 9.2], 'liso', WHITE);
  cuad([0.3, 4.3, 1.7], [0.3, 4.3, 9.2], [0.3, yl(0.3), 9.2], [0.3, yl(0.3), 1.7], 'liso', WHITE);
  cuad([2.5, 4.3, 9.2], [2.5, 4.3, 13.8], [2.5, yl(2.5), 13.8], [2.5, yl(2.5), 9.2], 'liso', WHITE);
  cuad([11.9, 4.3, 1.7], [11.9, 4.3, 13.8], [11.9, 4.5, 13.8], [11.9, 4.5, 1.7], 'liso', WHITE);

  // ---------- Main roof: asymmetric, flared toward the right eave ----------
  const rl = x => 6.93 - (5.9 - x) * 0.35;
  slab(0.02, rl(0.02), 2.4, rl(2.4), 1.1, 9.35, 0.24, ROOF);
  slab(2.4, rl(2.4), 5.9, 6.93, 1.1, 14.05, 0.24, ROOF);
  slab(5.9, 6.93, 9.5, 5.38, 1.1, 14.05, 0.24, ROOF);
  slab(9.5, 5.38, 12.18, 4.55, 1.1, 14.05, 0.24, ROOF);
  caja(5.78, 6.02, 6.84, 6.98, 1.1, 14.05, 'liso', DARK);

  // Brick chimney
  caja(1.0, 1.7, 4.6, 6.35, 5.8, 6.5, 'ladrillo', BRICK);
  caja(0.92, 1.78, 6.35, 6.5, 5.72, 6.58, 'concreto', 0x8b8178);
  caja(1.15, 1.55, 6.5, 6.72, 5.95, 6.35, 'ladrillo', 0x6f4032);

  // ---------- Large steep half-timbered gable ----------
  const ZA = 1.35;
  caja(0.75, 9.2, 0, 2.4, ZA, 1.7, 'ladrillo', BRICK);
  cuad([0.75, 2.4, ZA], [5.9, 2.4, ZA], [5.9, 3.2, ZA], [1.55, 3.2, ZA], 'ladrillo', BRICK);
  cuad([5.9, 2.4, ZA], [9.2, 2.4, ZA], [8.6, 3.2, ZA], [5.9, 3.2, ZA], 'liso', WHITE);
  cuad([1.55, 3.2, ZA], [5.9, 3.2, ZA], [5.9, 6.65, ZA], [3.725, 4.925, ZA], 'liso', WHITE);
  cuad([5.9, 3.2, ZA], [8.6, 3.2, ZA], [7.25, 4.925, ZA], [5.9, 6.65, ZA], 'liso', WHITE);
  slab(0.5, 2.48, 5.9, 6.8, 0.8, 1.7, 0.32, ROOF);
  slab(5.9, 6.8, 9.4, 2.3, 0.8, 1.7, 0.42, ROOF);

  // Timbers and upper window of the large gable
  beam(1.5, 3.26, 5.9, 3.26, 0.16, ZA, -1);
  beam(2.75, 3.3, 3.2, 4.4, 0.15, ZA, -1);
  beam(5.05, 3.3, 5.55, 6.3, 0.17, ZA, -1);
  beam(5.75, 3.6, 6.15, 6.2, 0.17, ZA, -1);
  beam(6.45, 4.1, 6.75, 5.5, 0.15, ZA, -1);
  beam(5.2, 4.6, 6.6, 4.6, 0.13, ZA, -1);
  beam(3.4, 4.42, 5.2, 4.42, 0.12, ZA, -1);
  win('frente', 3.45, 4.85, 3.42, 4.32, ZA, 4, 3);
  // Ground floor window in the brick part
  win('frente', 1.7, 3.3, 1.1, 2.2, ZA, 4, 3);
  caja(1.6, 3.4, 1.0, 1.1, ZA - 0.1, ZA, 'concreto', 0xb5aca0);

  // ---------- Small gable in front, sharing the right slope ----------
  const ZB = 1.0;
  caja(4.5, 9.15, 0, 1.0, ZB, 1.36, 'ladrillo', BRICK);
  caja(4.5, 9.15, 1.0, 2.35, ZB, 1.36, 'liso', WHITE);
  cuad([4.5, 2.35, ZB], [7.4, 2.35, ZB], [7.4, 4.72, ZB], [5.95, 3.535, ZB], 'liso', WHITE);
  cuad([7.4, 2.35, ZB], [9.15, 2.35, ZB], [8.275, 3.535, ZB], [7.4, 4.72, ZB], 'liso', WHITE);
  slab(4.2, 2.3, 7.4, 4.87, 0.6, 1.4, 0.3, ROOF);
  slab(7.4, 4.87, 9.4, 2.3, 0.6, 0.85, 0.4, ROOF);

  beam(4.55, 2.4, 9.1, 2.4, 0.18, ZB, -1);
  beam(4.55, 1.03, 9.1, 1.03, 0.12, ZB, -1);
  for (const x of [4.6, 5.25, 8.55, 9.06]) beam(x, 1.03, x, 2.4, 0.15, ZB, -1);
  beam(6.1, 2.45, 6.45, 3.75, 0.15, ZB, -1);
  beam(6.95, 2.45, 6.95, 4.2, 0.13, ZB, -1);
  beam(7.85, 2.45, 7.85, 4.0, 0.13, ZB, -1);
  beam(8.35, 2.45, 8.15, 3.5, 0.14, ZB, -1);
  beam(6.95, 3.1, 7.85, 3.1, 0.13, ZB, -1);
  win('frente', 7.1, 7.7, 3.22, 3.95, ZB, 2, 3);
  rejilla(5.35, 8.45, 1.12, 2.26, 3, 1, (a0, a1, y0, y1) => {
    win('frente', a0, a1, y0, y1, ZB, 3, 3);
  }, { margenX: 0.05, margenY: 0 });

  // ---------- Right wing ----------
  win('frente', 8.95, 9.6, 3.5, 4.2, 1.7, 3, 3);
  win('frente', 10.3, 11.5, 3.2, 4.0, 1.7, 4, 3);
  caja(9.2, 11.92, 0, 2.5, 1.62, 1.7, 'ladrillo', BRICK);
  // Tiled pent roof over the entrance
  cuad([9.35, 2.4, 0.95], [12.05, 2.4, 0.95], [12.05, 2.92, 1.7], [9.35, 2.92, 1.7], 'liso', TILE);
  cuad([9.35, 2.3, 0.95], [12.05, 2.3, 0.95], [12.05, 2.8, 1.7], [9.35, 2.8, 1.7], 'liso', DARK);
  caja(9.35, 12.05, 2.28, 2.41, 0.95, 1.03, 'liso', DARK);
  for (let i = 0; i <= 12; i++) {
    const x = 9.38 + i * 0.217;
    cuad([x, 2.43, 0.95], [x + 0.06, 2.43, 0.95], [x + 0.06, 2.95, 1.7], [x, 2.95, 1.7], 'liso', 0x70392d);
  }
  caja(11.85, 12.0, 0, 2.35, 0.98, 1.12, 'liso', DARK);
  // Entrance door and window
  caja(9.55, 10.5, 0, 2.2, 1.55, 1.64, 'liso', FRAME);
  caja(9.64, 10.41, 0.08, 2.1, 1.51, 1.57, 'liso', 0x4a2f22);
  win('frente', 9.8, 10.25, 1.45, 1.95, 1.51, 2, 2);
  win('frente', 10.75, 11.7, 1.1, 2.1, 1.62, 3, 3);

  // ---------- Left side ----------
  win('izq', 2.8, 4.2, 1.2, 2.2, 0.3, 4, 3);
  win('izq', 6.4, 7.8, 1.2, 2.2, 0.3, 4, 3);
  win('izq', 2.9, 4.1, 3.2, 4.1, 0.3, 4, 3);
  win('izq', 6.5, 7.7, 3.2, 4.1, 0.3, 4, 3);
  caja(0.25, 0.3, 2.6, 2.76, 1.7, 9.2, 'liso', DARK);
  win('izq', 10.7, 12.1, 1.2, 2.2, 2.5, 4, 3);
  win('izq', 10.8, 12.0, 3.2, 4.1, 2.5, 4, 3);

  // ---------- Right side ----------
  for (const z of [3.4, 7.2, 11.0]) {
    win('der', z, z + 1.2, 3.1, 3.9, 11.9, 4, 3);
    win('der', z, z + 1.2, 1.2, 2.1, 11.9, 4, 3);
  }

  // ---------- Back ----------
  win('fondo', 3.4, 4.8, 3.2, 4.1, 13.8, 4, 3);
  win('fondo', 6.4, 7.8, 3.2, 4.1, 13.8, 4, 3);
  win('fondo', 9.6, 10.8, 3.2, 4.1, 13.8, 4, 3);
  win('fondo', 3.4, 4.8, 1.2, 2.2, 13.8, 4, 3);
  win('fondo', 9.6, 10.8, 1.2, 2.2, 13.8, 4, 3);
  caja(6.6, 7.6, 0, 2.15, 13.8, 13.9, 'liso', 0x4a2f22);
  beam(2.55, 2.7, 11.85, 2.7, 0.16, 13.8, 1);
  beam(2.55, 4.4, 11.85, 4.4, 0.16, 13.8, 1);
  beam(5.9, 4.4, 5.9, 6.65, 0.16, 13.8, 1);
  beam(4.3, 4.4, 5.0, 6.2, 0.15, 13.8, 1);
  beam(7.5, 4.4, 6.8, 6.1, 0.15, 13.8, 1);
  win('fondo', 1.0, 1.9, 3.2, 4.1, 9.2, 3, 3);

  // ---------- Front yard, brick piers and iron fence ----------
  caja(0.1, 12.1, 0, 0.08, 0.15, 1.75, 'concreto', 0x7d7b70);
  const piers = [0.12, 2.6, 4.2, 9.35, 11.75];
  for (const x of piers) {
    caja(x, x + 0.38, 0, 2.15, 0.15, 0.5, 'ladrillo', BRICK);
    caja(x - 0.03, x + 0.41, 2.15, 2.25, 0.13, 0.53, 'concreto', 0xa3988b);
  }
  for (let i = 0; i < piers.length - 1; i++) {
    const a = piers[i] + 0.38, b = piers[i + 1];
    const gate = i === 1;
    if (!gate) caja(a, b, 0, 0.45, 0.22, 0.42, 'ladrillo', BRICK);
    const y = gate ? 0.08 : 0.45;
    baranda('frente', a, b, y, 0.32, { alto: 2.0 - y, color: IRON, cada: 0.16 });
    caja(a, b, y + 0.12, y + 0.17, 0.3, 0.34, 'metal', IRON);
  }
}
