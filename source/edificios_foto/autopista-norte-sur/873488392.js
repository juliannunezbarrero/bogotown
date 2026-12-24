export const medidas = { ancho: 8, fondo: 16.5, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xd2322a, ROJO2 = 0xb92a24, BLANCO = 0xe6e5e0, GRIS = 0xa9a9a4, GRIS2 = 0x85878a;
  const OSCURO = 0x2b2e32, AMARILLO = 0xe9b62c, VIDRIO = 0x4a5c68;

  // Prism extruded along x from a [z, y] quadrilateral
  function prisma(x0, x1, q, mat, col){
    const a = q.map(p => [x0, p[1], p[0]]);
    const b = q.map(p => [x1, p[1], p[0]]);
    cuad(a[0], a[1], a[2], a[3], mat, col);
    cuad(b[0], b[1], b[2], b[3], mat, col);
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(a[i], a[j], b[j], b[i], mat, col);
    }
  }

  // ---------- Forecourt slab ----------
  caja(0, 8, 0, 0.08, 0, 16.5, 'concreto', 0xa7a59e);

  // ---------- Rear shop / service building ----------
  const zs = 12.7;
  caja(0, 8, 0, 4.5, zs, 16.5, 'liso', BLANCO);
  caja(0, 8, 4.5, 4.75, 16.3, 16.5, 'liso', GRIS);
  caja(0, 0.2, 4.5, 4.75, zs + 0.3, 16.3, 'liso', GRIS);
  caja(7.8, 8, 4.5, 4.75, zs + 0.3, 16.3, 'liso', GRIS);
  techo(0.2, 7.8, zs + 0.2, 16.3, 4.52, 'concreto', 0x8b8a85);
  caja(5.6, 6.8, 4.5, 5.2, 14.6, 15.6, 'metal', GRIS2);
  // red volume on the left
  caja(0, 2.2, 0.08, 4.5, zs - 0.12, zs, 'liso', ROJO);
  ventana('frente', 0.55, 1.65, 0.12, 2.3, zs - 0.12, {vidrio: VIDRIO, marco: OSCURO, nx: 2});
  aviso('frente', 0.4, 1.8, 2.75, 3.3, zs - 0.14, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  // upper strip of windows
  rejilla(2.3, 7.9, 2.65, 4.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zs, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2});
  }, {margenX: 0.05, margenY: 0.05});
  caja(2.2, 8, 2.4, 2.6, zs - 0.15, zs, 'liso', GRIS);
  // ground floor: glass shopfront and roller shutters
  ventana('frente', 2.4, 4.1, 0.12, 2.35, zs, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 2});
  for (let k = 0; k < 2; k++){
    const a = 4.3 + k * 1.85;
    caja(a, a + 1.7, 0.08, 2.35, zs - 0.04, zs, 'metal', 0x9b9d9e);
    for (let i = 1; i < 9; i++)
      caja(a, a + 1.7, 0.08 + i * 0.25, 0.11 + i * 0.25, zs - 0.07, zs - 0.04, 'metal', 0x737678);
  }
  // back wall
  for (let k = 0; k < 3; k++)
    ventana('fondo', 0.9 + k * 2.4, 2.3 + k * 2.4, 2.7, 3.7, 16.44, {vidrio: VIDRIO, marco: GRIS2, saliente: 0.05, nx: 2});

  // ---------- Canopy ----------
  const cz0 = 2.4, cz1 = 13, f = 0.35;
  const ys = 4.65, yr = 5.3, yt = 5.9;
  caja(f, 8 - f, ys, yr, cz0 + f, cz1 - f, 'liso', ROJO);
  // recessed-looking grey soffit
  caja(f + 0.08, 8 - f - 0.08, ys - 0.06, ys, cz0 + f + 0.08, cz1 - f - 0.08, 'metal', 0xb4b4b0);
  // flared metal fascia
  const b = [[f, yr, cz0 + f], [8 - f, yr, cz0 + f], [8 - f, yr, cz1 - f], [f, yr, cz1 - f]];
  const t = [[0, yt, cz0], [8, yt, cz0], [8, yt, cz1], [0, yt, cz1]];
  for (let i = 0; i < 4; i++){
    const j = (i + 1) % 4;
    cuad(b[i], b[j], t[j], t[i], 'metal', GRIS);
  }
  techo(0, 8, cz0, cz1, yt, 'metal', 0x9c9c97);
  // soffit lights
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++){
    const x = 1.7 + i * 4, z = 4 + j * 2.4;
    caja(x, x + 0.6, ys - 0.1, ys - 0.06, z, z + 0.6, 'liso', 0xf4f3ea);
  }
  // red oval badge on the front fascia
  const cx = 3.6, cy = 5.61, rx = 1.65, ry = 0.27;
  const n = 14;
  for (let i = 0; i < n; i++){
    const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n, u = (u0 + u1) / 2;
    const h = ry * Math.pow(1 - Math.pow(Math.abs(u), 4), 0.5);
    caja(cx + u0 * rx, cx + u1 * rx, cy - h, cy + h, cz0 - 0.02, cz0 + f, 'liso', ROJO2);
  }
  aviso('frente', cx - 0.5, cx + 1.1, cy - 0.21, cy + 0.21, cz0 - 0.035, 'terpel', {fondo: ROJO2, tinta: 0xffffff});
  for (let i = 0; i < 8; i++){
    const a = i * Math.PI / 4, c = a + Math.PI / 4, m = a + Math.PI / 8;
    const X = cx - 0.75, Z = cz0 - 0.035, r = 0.17;
    cuad([X, cy, Z], [X + r * Math.cos(a), cy + r * Math.sin(a), Z],
         [X + r * Math.cos(m), cy + r * Math.sin(m), Z],
         [X + r * Math.cos(c), cy + r * Math.sin(c), Z], 'liso', i < 3 || i > 6 ? 0xf3d67a : AMARILLO);
  }

  // ---------- Pump island, columns and pumps ----------
  caja(3.4, 4.8, 0.08, 0.24, 4, 11.2, 'concreto', 0xc4c2ba);
  caja(3.36, 4.84, 0.08, 0.2, 3.92, 4, 'liso', AMARILLO);
  caja(3.36, 4.84, 0.08, 0.2, 11.2, 11.28, 'liso', AMARILLO);
  for (const z of [4.6, 9.9]){
    caja(3.78, 4.42, 0.24, ys, z, z + 0.7, 'liso', 0xdededa);
    caja(3.74, 4.46, 0.24, 0.6, z - 0.04, z + 0.74, 'liso', GRIS2);
  }
  aviso('frente', 3.86, 4.34, 1.5, 2.1, 4.58, 'terpel', {fondo: 0xf2f1ec, tinta: ROJO});
  for (const z of [6.1, 8.1]){
    caja(3.75, 4.45, 0.24, 1.2, z, z + 1.1, 'liso', 0xd9d9d5);
    caja(3.75, 4.45, 1.2, 1.95, z, z + 1.1, 'liso', OSCURO);
    caja(3.7, 4.5, 1.95, 2.25, z - 0.05, z + 1.15, 'liso', ROJO);
    pano('izq', z + 0.25, z + 0.85, 1.35, 1.8, 3.73, 'vidrio', 0x8fa3a8);
    pano('der', z + 0.25, z + 0.85, 1.35, 1.8, 4.47, 'vidrio', 0x8fa3a8);
    for (let k = 0; k < 3; k++){
      const c = [ROJO, 0x2c6e49, 0x2a4f8f][k], zz = z + 0.15 + k * 0.32;
      caja(3.65, 3.75, 0.75, 1.1, zz, zz + 0.13, 'liso', c);
      caja(4.45, 4.55, 0.75, 1.1, zz, zz + 0.13, 'liso', c);
    }
  }

  // ---------- Front planter kerb and tall vent pipes ----------
  caja(3.1, 7.9, 0.08, 0.24, 0.9, 1.05, 'liso', AMARILLO);
  caja(7.75, 7.9, 0.08, 0.24, 1.05, 2.3, 'liso', AMARILLO);
  caja(3.1, 3.25, 0.08, 0.24, 1.05, 2.3, 'liso', AMARILLO);
  caja(3.25, 7.75, 0.08, 0.18, 1.05, 2.3, 'liso', 0x5d6b3c);
  for (let i = 0; i < 4; i++){
    const x = 5.75 + i * 0.24;
    caja(x, x + 0.08, 0.08, 6.7, 2.1, 2.18, 'metal', 0x9da0a1);
    caja(x - 0.03, x + 0.11, 6.7, 6.8, 2.07, 2.21, 'metal', 0x8a8d8e);
  }
  for (const y of [1.6, 3.6]) caja(5.7, 6.6, y, y + 0.06, 2.18, 2.23, 'metal', GRIS2);

  // ---------- Totem: broad faces look along the street ----------
  const tx0 = 0.2, tx1 = 0.75;
  caja(0.1, 0.9, 0.08, 0.3, 0.2, 2.1, 'concreto', 0xb0aea6);
  // red shaft, gently leaning toward the street as it rises
  prisma(tx0, tx1, [[0.62, 0.1], [1.95, 0.1], [1.8, 5], [0.45, 5]], 'liso', ROJO);
  prisma(tx0, tx1, [[0.45, 5], [1.8, 5], [1.7, 9], [0.28, 9]], 'liso', ROJO);
  prisma(tx0 + 0.02, tx1 - 0.02, [[0.28, 9], [0.7, 9], [0.7, 11.75], [0.2, 11.75]], 'liso', ROJO);
  // pale fin on the street edge
  prisma(tx0 - 0.04, tx1 + 0.04, [[0.32, 0.1], [0.62, 0.1], [0.45, 5], [0.17, 5]], 'metal', 0xd3d4d2);
  prisma(tx0 - 0.04, tx1 + 0.04, [[0.17, 5], [0.45, 5], [0.24, 10.3], [0.0, 10.3]], 'metal', 0xd3d4d2);
  // white head
  const hx0 = 0.12, hx1 = 0.83, hz0 = 0.55, hz1 = 2.25;
  caja(hx0, hx1, 8.75, 12, hz0, hz1, 'liso', 0xe2e1da);
  // price panel
  caja(hx0, hx1, 5.3, 7.1, 0.65, 2.15, 'liso', 0xe4e4de);
  // Mobil panel
  caja(hx0, hx1, 4.55, 5.12, 0.65, 2.15, 'liso', 0xdfe2e6);

  const caras = [['izq', hx0 - 0.02], ['der', hx1 + 0.02]];
  for (const [cara, p] of caras){
    // two-tone ring logo
    const zc = 1.4, yc = 10.85, N = 24;
    const s = cara === 'izq' ? -1 : 1; // image-right direction on each face
    for (let i = 0; i < N; i++){
      const a = i * 2 * Math.PI / N, c = (i + 1) * 2 * Math.PI / N, m = (a + c) / 2;
      const P = (r, g) => [p, yc + r * Math.sin(g), zc + s * r * Math.cos(g)];
      const amarillo = Math.cos(m - 0.35) > 0;
      cuad(P(0.34, a), P(0.78, a), P(0.78, c), P(0.34, c), 'liso', amarillo ? AMARILLO : 0xc5302b);
    }
    aviso(cara, 0.68, 2.12, 9.15, 9.8, p, 'terpel', {fondo: 0xe2e1da, tinta: 0xc5302b});
    // price rows
    for (let k = 1; k < 4; k++)
      pano(cara, 0.7, 2.1, 5.3 + k * 0.45 - 0.02, 5.3 + k * 0.45 + 0.02, p, 'liso', 0x8c8f90);
    aviso(cara, 0.7, 2.1, 4.6, 5.07, p, 'Mobil', {fondo: 0xe8eaed, tinta: 0x24459a});
  }
}
