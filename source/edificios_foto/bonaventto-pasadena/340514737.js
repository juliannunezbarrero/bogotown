export const medidas = { ancho: 9.5, fondo: 26.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e3, W2 = 0xd6d8d8, DOOR = 0xdcdfe1, TILE = 0x9c3a30, TILE2 = 0x7f2c26;
  const STONE = 0x34373c, STONE2 = 0x454950, STEEL = 0x9da3a8, GLASS = 0x39444c, DARK = 0x2c2e31;
  const ROOF = 0x85868a;

  // ---------- STREET WALL ----------
  caja(0.02, 1.9, 0, 3.7, 0, 0.25, 'concreto', W);
  caja(1.9, 2.85, 2.6, 3.7, 0, 0.25, 'liso', W);
  caja(2.85, 3.08, 0, 3.7, 0, 0.25, 'liso', W);
  caja(3.08, 8.0, 2.9, 3.7, 0, 0.25, 'liso', W);
  caja(8.0, 8.25, 0, 3.7, -0.04, 0.25, 'liso', W);
  // stepped base of the plaster wall
  caja(0.02, 1.86, 0, 0.8, -0.02, 0, 'concreto', W2);
  // projecting beam over door and garage
  caja(1.05, 8.27, 2.92, 3.45, -0.28, 0, 'liso', W);
  caja(1.05, 8.27, 3.45, 3.7, -0.33, 0, 'liso', 0xeeefed);
  // cap below the tiles
  caja(0.02, 8.35, 3.7, 3.9, 0.02, 0.3, 'liso', W2);

  // corrugated clay-red coping
  const tejas = (x0, x1, zf, yf, zb, yb, n) => {
    const s = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, xs = [a, a + s * 0.25, a + s * 0.6, a + s * 0.85, a + s], hs = [0, h, h, 0, 0];
      for (let k = 0; k < 4; k++) {
        cuad([xs[k], yf + hs[k], zf], [xs[k + 1], yf + hs[k + 1], zf],
             [xs[k + 1], yb + hs[k + 1], zb], [xs[k], yb + hs[k], zb], 'liso', k === 3 ? TILE2 : TILE);
      }
      // rounded lip of each tile
      cuad([xs[0], yf - 0.05, zf], [xs[3], yf - 0.05, zf], [xs[2], yf + h, zf], [xs[1], yf + h, zf], 'liso', TILE);
    }
  };
  tejas(0.02, 1.1, -0.22, 3.72, 0.32, 3.9, 6);
  tejas(1.1, 3.2, -0.45, 3.76, 0.32, 3.98, 11);
  tejas(3.2, 8.35, -0.48, 3.72, 0.32, 3.95, 27);

  // embossed pyramid panels of the steel doors
  const relieve = (x0, x1, y0, y1, nx, ny, z, d) => {
    rejilla(x0, x1, y0, y1, nx, ny, (a0, a1, b0, b1) => {
      const cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, e = 0.03, q = z - d;
      cuad([a0, b0, z], [a1, b0, z], [cx + e, cy - e, q], [cx - e, cy - e, q], 'liso', 0xc9cdd1);
      cuad([a1, b0, z], [a1, b1, z], [cx + e, cy + e, q], [cx + e, cy - e, q], 'liso', 0xd5d8db);
      cuad([a1, b1, z], [a0, b1, z], [cx - e, cy + e, q], [cx + e, cy + e, q], 'liso', 0xe8eaeb);
      cuad([a0, b1, z], [a0, b0, z], [cx - e, cy - e, q], [cx - e, cy + e, q], 'liso', 0xe0e3e5);
      pano('frente', cx - e, cx + e, cy - e, cy + e, q, 'liso', 0xe6e8ea);
    }, { margenX: 0.015, margenY: 0.015 });
  };

  // pedestrian door
  caja(1.9, 2.85, 0, 2.6, 0.12, 0.2, 'liso', DOOR);
  caja(1.9, 1.97, 0, 2.6, 0.02, 0.12, 'liso', 0xcfd2d4);
  caja(2.78, 2.85, 0, 2.6, 0.02, 0.12, 'liso', 0xcfd2d4);
  caja(1.97, 2.78, 2.53, 2.6, 0.02, 0.12, 'liso', 0xcfd2d4);
  caja(1.9, 2.85, 0, 0.1, -0.08, 0.12, 'concreto', 0x8f8a82);
  relieve(2.0, 2.75, 0.15, 2.5, 2, 4, 0.115, 0.035);
  caja(2.12, 2.44, 0.88, 0.92, 0.06, 0.12, 'metal', DARK);
  caja(2.67, 2.74, 1.35, 1.55, 0.03, 0.12, 'metal', 0x55585b);

  // garage gate, two leaves
  caja(3.08, 8.0, 0.04, 2.86, 0.12, 0.2, 'liso', DOOR);
  caja(3.08, 8.0, 0, 0.06, 0.08, 0.22, 'metal', 0x77797a);
  caja(3.08, 8.0, 2.84, 2.9, 0.06, 0.22, 'metal', 0x6c6660);
  relieve(3.14, 5.5, 0.1, 2.82, 4, 4, 0.115, 0.075);
  relieve(5.58, 7.95, 0.1, 2.82, 4, 4, 0.115, 0.075);
  caja(5.5, 5.58, 0.06, 2.84, 0.06, 0.12, 'liso', 0xd0d3d5);
  caja(3.08, 3.14, 0.06, 2.84, 0.06, 0.12, 'liso', 0xd0d3d5);

  // yellow security sign
  caja(5.0, 5.3, 2.56, 2.83, 0.01, 0.12, 'liso', 0x3a3428);
  aviso('frente', 5.01, 5.29, 2.58, 2.81, 0.0, 'ALARMA', { fondo: 0xd8c354, tinta: 0x2a2418 });

  // meter box
  caja(0.27, 0.67, 1.83, 2.55, -0.12, 0, 'metal', 0xb4b6b3);
  pano('frente', 0.38, 0.56, 2.24, 2.46, -0.125, 'vidrio', 0x32383c);
  caja(0.33, 0.37, 2.08, 2.18, -0.14, -0.12, 'metal', 0x4b4e50);
  pano('frente', 0.36, 0.52, 1.9, 2.02, -0.125, 'liso', 0x7c7f7d);
  // round lamp (octagonal)
  caja(1.38, 1.56, 2.7, 2.8, -0.09, 0, 'metal', 0x55585a);
  caja(1.42, 1.52, 2.66, 2.84, -0.09, 0, 'metal', 0x55585a);
  caja(1.43, 1.51, 2.71, 2.79, -0.12, -0.09, 'liso', 0xd9d7c8);
  // address plaque, bell, intercom
  caja(1.52, 1.84, 2.42, 2.6, -0.03, 0, 'liso', 0x7a5b3c);
  aviso('frente', 1.54, 1.82, 2.44, 2.58, -0.035, 'CARRERA', { fondo: 0xd9cba6, tinta: 0x40301f });
  caja(1.68, 1.8, 2.05, 2.2, -0.03, 0, 'liso', 0xd8c7a5);
  caja(1.58, 1.77, 1.73, 1.95, -0.05, 0, 'liso', 0xc4c7c8);
  pano('frente', 1.6, 1.66, 1.77, 1.91, -0.055, 'liso', 0x8d9193);
  // house number on the beam
  aviso('frente', 2.34, 2.66, 3.0, 3.12, -0.29, '108-17', { fondo: 0x26353a, tinta: 0xf0f0e8 });
  aviso('frente', 2.18, 2.3, 3.3, 3.37, -0.29, '17', { fondo: 0x3b3f42, tinta: 0xe8e8e0 });

  // dark slate pier
  caja(8.25, 8.85, 0, 3.05, 0, 0.35, 'concreto', STONE);
  for (let i = 0; i < 19; i++) {
    const y = 0.03 + i * 0.158, o = (i % 3) * 0.14;
    caja(8.26 + o, 8.52 + o, y, y + 0.13, -0.025, 0, 'concreto', i % 2 ? STONE2 : 0x292c31);
  }
  caja(8.25, 8.85, 3.05, 3.7, 0.05, 0.3, 'liso', W);

  // barred gate strip at the right end
  caja(8.85, 9.48, 0, 0.1, 0.05, 0.25, 'concreto', 0x8c857c);
  caja(8.85, 9.48, 0.55, 0.6, 0.1, 0.15, 'metal', STEEL);
  caja(8.85, 9.48, 2.3, 2.35, 0.1, 0.15, 'metal', STEEL);
  caja(8.85, 9.48, 3.0, 3.06, 0.1, 0.15, 'metal', STEEL);
  for (let i = 0; i < 5; i++) {
    const x = 8.89 + i * 0.137;
    caja(x, x + 0.035, 0.1, 3.0, 0.1, 0.14, 'metal', STEEL);
  }
  // translucent canopy behind it
  inclinado(8.8, 9.46, 3.2, 0.12, 3.55, 5.0, 'liso', 0xb9b4a8);
  caja(8.8, 9.46, 3.06, 3.2, 0.1, 0.16, 'metal', 0xc9cbca);

  // ---------- FRONT PATIO AND GARAGE COVER ----------
  techo(0.1, 9.44, 0.2, 5.0, 0.03, 'concreto', 0x8b867e);
  caja(0.08, 0.22, 0, 3.7, 0.25, 5.05, 'concreto', W2);
  caja(9.32, 9.45, 0, 3.1, 0.2, 5.05, 'concreto', W2);
  caja(3.0, 8.8, 3.3, 3.5, 0.25, 5.0, 'concreto', 0xa3a3a0);
  caja(2.9, 3.05, 0, 3.5, 0.25, 5.0, 'liso', W2);

  // ---------- MAIN TWO-STOREY HOUSE ----------
  caja(0.2, 9.37, 0, 6.1, 5.0, 16.7, 'liso', W);
  caja(3.25, 9.35, 0, 6.1, 16.7, 19.8, 'liso', W);
  // projecting white eaves
  caja(0.2, 9.37, 6.1, 6.38, 4.5, 16.7, 'liso', 0xeaebea);
  caja(0.2, 9.37, 6.38, 6.42, 4.46, 4.6, 'metal', 0x6f7173);
  caja(3.25, 9.35, 6.1, 6.3, 16.7, 19.8, 'liso', W2);
  techo(3.3, 9.3, 16.7, 19.75, 6.31, 'concreto', ROOF);
  // low pitched fibre-cement roof
  inclinado(0.2, 9.37, 6.39, 4.55, 6.75, 10.4, 'concreto', ROOF);
  inclinado(0.2, 9.37, 6.75, 10.8, 6.39, 16.65, 'concreto', ROOF);
  techo(0.2, 9.37, 10.4, 10.8, 6.75, 'concreto', 0x737478);
  for (const x of [0.2, 9.37])
    cuad([x, 6.38, 4.55], [x, 6.38, 16.65], [x, 6.75, 10.8], [x, 6.75, 10.4], 'liso', W2);

  // upper front windows, irregular as seen above the wall
  const op = { vidrio: GLASS, marco: 0xd9dbda, grosor: 0.05 };
  const v = (a, b, y0, y1, nx) => {
    ventana('frente', a, b, y0, y1, 5.0, Object.assign({ nx: nx, ny: 1 }, op));
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, 4.92, 5.0, 'liso', W2);
  };
  v(0.32, 1.1, 5.3, 5.8, 2);
  v(2.1, 3.02, 4.6, 5.95, 1);
  v(3.52, 4.42, 5.4, 5.88, 2);
  v(5.25, 6.52, 4.6, 5.85, 3);
  v(8.0, 9.25, 4.75, 5.85, 3);
  pano('frente', 5.72, 5.9, 4.68, 5.78, 4.93, 'liso', 0xe6e4dc);
  // downpipes at the joints of the facade
  caja(3.18, 3.26, 3.5, 6.1, 4.9, 5.0, 'liso', 0xf0f0ee);
  caja(7.28, 7.34, 3.5, 6.1, 4.93, 5.0, 'metal', 0x9a9c9c);
  // ground floor inside the patio
  ventana('frente', 0.6, 2.5, 0.9, 2.4, 5.0, { vidrio: GLASS, marco: 0xd9dbda, nx: 3, ny: 1 });
  caja(3.4, 4.35, 0, 2.2, 4.94, 5.0, 'liso', 0x6a4a34);
  ventana('frente', 5.2, 7.6, 0.9, 2.3, 5.0, { vidrio: GLASS, marco: 0xd9dbda, nx: 3, ny: 1 });

  // ---------- REAR ----------
  caja(0.32, 9.3, 0, 3.2, 19.8, 24.2, 'liso', W2);
  caja(0.32, 9.3, 3.2, 3.38, 19.8, 24.35, 'concreto', 0xa6a6a3);
  // rear yard walls
  caja(0.32, 0.47, 0, 2.6, 24.2, 26.85, 'concreto', W2);
  caja(9.14, 9.29, 0, 2.6, 24.2, 26.85, 'concreto', W2);
  caja(0.32, 9.29, 0, 2.6, 26.7, 26.85, 'concreto', W2);
  techo(0.47, 9.14, 24.2, 26.7, 0.03, 'concreto', 0x8b867e);
  // rear windows
  ventana('fondo', 0.8, 2.6, 4.2, 5.5, 16.7, { vidrio: GLASS, marco: 0xd9dbda, nx: 2, ny: 1 });
  ventana('fondo', 3.9, 5.7, 4.2, 5.5, 19.8, { vidrio: GLASS, marco: 0xd9dbda, nx: 2, ny: 1 });
  ventana('fondo', 6.8, 8.6, 4.2, 5.5, 19.8, { vidrio: GLASS, marco: 0xd9dbda, nx: 2, ny: 1 });
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, 24.2, { vidrio: GLASS, marco: 0xd9dbda, nx: 3, ny: 1 });
  ventana('fondo', 6.2, 8.4, 0.9, 2.3, 24.2, { vidrio: GLASS, marco: 0xd9dbda, nx: 3, ny: 1 });
  caja(4.4, 5.3, 0, 2.2, 24.2, 24.25, 'liso', 0x6a4a34);
  ventana('izq', 17.3, 19.2, 4.3, 5.4, 3.25, { vidrio: GLASS, marco: 0xd9dbda, nx: 2, ny: 1 });

  // ---------- ROOFTOP ----------
  // black water tank
  caja(6.1, 6.9, 6.4, 6.92, 6.5, 7.1, 'liso', 0x24282a);
  caja(6.2, 6.8, 6.4, 6.92, 6.4, 7.2, 'liso', 0x24282a);
  caja(6.25, 6.75, 6.92, 7.0, 6.55, 7.05, 'liso', 0x33383a);
  // antennas
  caja(6.98, 7.02, 6.4, 7.5, 6.0, 6.04, 'metal', DARK);
  caja(7.66, 7.7, 6.4, 7.88, 6.0, 6.04, 'metal', DARK);
  for (let i = 0; i < 4; i++) {
    caja(6.92, 7.08, 6.8 + i * 0.18, 6.82 + i * 0.18, 6.0, 6.03, 'metal', DARK);
    caja(7.59, 7.77, 7.05 + i * 0.2, 7.07 + i * 0.2, 6.0, 6.03, 'metal', DARK);
  }
  cuad([7.42, 6.4, 6.02], [7.46, 6.4, 6.02], [7.69, 7.3, 6.02], [7.66, 7.3, 6.02], 'metal', DARK);

  // electric-fence posts on the street wall
  caja(0.8, 0.85, 3.7, 5.3, 0.24, 0.29, 'metal', 0x54585b);
  caja(7.92, 7.98, 3.7, 5.5, 0.22, 0.28, 'metal', 0x7d8183);
  caja(7.78, 7.82, 3.7, 5.6, 0.24, 0.28, 'metal', DARK);
  caja(7.78, 7.98, 5.42, 5.47, 0.23, 0.27, 'metal', DARK);
  cuad([7.5, 3.9, 0.26], [7.56, 3.9, 0.26], [7.82, 5.3, 0.26], [7.78, 5.3, 0.26], 'metal', DARK);
  for (let i = 0; i < 5; i++)
    caja(7.9, 8.0, 4.25 + i * 0.24, 4.29 + i * 0.24, 0.19, 0.23, 'liso', 0x3a3d40);
  // stay from the post down to the pier
  cuad([7.95, 4.5, 0.21], [7.95, 4.55, 0.21], [8.8, 3.68, 0.21], [8.8, 3.63, 0.21], 'metal', 0x8f9496);
}
