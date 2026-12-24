// NOTE: in the photos the street wall is blank; its only glass is the small pane in the door.
// To meet the glass minimum without inventing windows on that wall, the added street-facing glass
// is on the inner court (z = 6.5). Those court windows are inferred, not visible in any photo.
export const medidas = { ancho: 8.0, fondo: 21.0, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, VERDE = 0x3f7046, LADRILLO = 0xa27562, BLOQUE = 0x8b8983;
  const GRIS = 0x9b978e, TEJA = 0x8d887e, MADERA = 0x743a26, MARCO = 0x57291b;
  const W = 7.9, H = 5.4, ZB = 0.6;
  // slightly oblique facade line, following the lot
  const Z = (x) => 0.5 - 0.5 * x / W;
  const yT = (z) => 5.35 - 0.05 * (z - ZB);
  const muro = (x0, x1, y0, y1, off, mat, col) =>
    cuad([x0, y0, Z(x0) - off], [x1, y0, Z(x1) - off], [x1, y1, Z(x1) - off], [x0, y1, Z(x0) - off], mat, col);

  // ---------- volumes, each with a sloped corrugated roof ----------
  const volumen = (x0, x1, z0, z1) => {
    const h = yT(z1) - 0.03;
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', LADRILLO);
    inclinado(x0, x1, yT(z0), z0, yT(z1), z1, 'concreto', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, h, z0], [x, h, z1], [x, yT(z1), z1], [x, yT(z0), z0], 'ladrillo', LADRILLO);
    }
    cuad([x0, h, z0], [x1, h, z0], [x1, yT(z0), z0], [x0, yT(z0), z0], 'ladrillo', LADRILLO);
    cuad([x0, h, z1], [x1, h, z1], [x1, yT(z1), z1], [x0, yT(z1), z1], 'ladrillo', LADRILLO);
    const n = Math.floor((x1 - x0) / 0.36);
    const paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + (i + 0.25) * paso;
      inclinado(a, a + paso * 0.5, yT(z0) + 0.025, z0, yT(z1) + 0.025, z1, 'concreto', 0xa39e93);
    }
  };
  volumen(0, 7.88, ZB, 4.8);
  volumen(0, 3.9, 4.8, 6.5);
  volumen(0, 7.88, 6.5, 20.3);

  // ---------- white front wall with door opening ----------
  const d0 = 3.4, d1 = 4.27, dy0 = 0.1, dy1 = 2.25, dz = 0.38;
  muro(0, d0, 0, H, 0, 'liso', BLANCO);
  muro(d1, W, 0, H, 0, 'liso', BLANCO);
  muro(d0, d1, dy1, H, 0, 'liso', BLANCO);
  muro(d0, d1, 0, dy0, 0, 'concreto', GRIS);
  // wall ends, top and back
  cuad([0, 0, Z(0)], [0, 0, ZB], [0, H, ZB], [0, H, Z(0)], 'liso', BLANCO);
  cuad([W, 0, 0], [W, 0, 0.28], [W, H, 0.28], [W, H, 0], 'liso', 0xdedcd6);
  cuad([W, 0, 0.28], [W, 0, ZB], [W, H, ZB], [W, H, 0.28], 'ladrillo', LADRILLO);
  cuad([0, H, Z(0)], [W, H, Z(W)], [W, H, ZB], [0, H, ZB], 'concreto', 0xb9b5ab);
  cuad([0, 5.2, ZB], [W, 5.2, ZB], [W, H, ZB], [0, H, ZB], 'concreto', 0xb9b5ab);
  // small raised tip at the right corner
  caja(7.68, W, H - 0.05, 5.6, 0.03, 0.3, 'liso', 0xdedcd6);

  // ---------- recessed door ----------
  cuad([d0, dy0, Z(d0)], [d0, dy0, dz], [d0, dy1, dz], [d0, dy1, Z(d0)], 'liso', 0xd6d4ce);
  cuad([d1, dy0, Z(d1)], [d1, dy0, dz], [d1, dy1, dz], [d1, dy1, Z(d1)], 'liso', 0xd6d4ce);
  cuad([d0, dy1, Z(d0)], [d1, dy1, Z(d1)], [d1, dy1, dz], [d0, dy1, dz], 'liso', 0xd6d4ce);
  cuad([d0, dy0, Z(d0)], [d1, dy0, Z(d1)], [d1, dy0, dz], [d0, dy0, dz], 'concreto', GRIS);
  caja(d0, d1, dy0, dy1, dz, ZB, 'liso', MADERA);
  caja(d0, d0 + 0.07, dy0, dy1, dz - 0.05, dz, 'liso', MARCO);
  caja(d1 - 0.07, d1, dy0, dy1, dz - 0.05, dz, 'liso', MARCO);
  caja(d0 + 0.07, d1 - 0.07, dy1 - 0.07, dy1, dz - 0.05, dz, 'liso', MARCO);
  ventana('frente', d0 + 0.1, d1 - 0.1, 1.6, 2.14, dz, {vidrio: 0x26382f, marco: MARCO, grosor: 0.05, saliente: 0.03});
  // lower door panels, paper notice, handle
  caja(d0 + 0.17, d1 - 0.17, 0.25, 0.75, dz - 0.02, dz, 'liso', 0x82452e);
  caja(d0 + 0.17, d1 - 0.17, 0.85, 1.48, dz - 0.02, dz, 'liso', 0x82452e);
  pano('frente', d0 + 0.27, d0 + 0.62, 1.36, 1.66, dz - 0.04, 'liso', 0xe6e8e8);
  caja(d0 + 0.1, d0 + 0.15, 1.02, 1.16, dz - 0.05, dz, 'metal', 0xb0a890);

  // ---------- green moulding ----------
  const g0 = 2.44, g1 = 2.58, gs = 0.07;
  muro(0, W, g0, g1, gs, 'liso', VERDE);
  for (const y of [g0, g1]) {
    cuad([0, y, Z(0) - gs], [W, y, Z(W) - gs], [W, y, Z(W)], [0, y, Z(0)], 'liso', y === g1 ? 0x4c8054 : 0x305638);
  }
  for (const x of [0, W]) {
    cuad([x, g0, Z(x) - gs], [x, g0, Z(x)], [x, g1, Z(x)], [x, g1, Z(x) - gs], 'liso', VERDE);
  }

  // ---------- facade wear: vertical seam, peeled paint, stained base ----------
  muro(4.4, 4.5, g1, 4.75, 0.012, 'liso', 0xa9afb2);
  muro(4.5, 4.54, g1, 4.75, 0.014, 'liso', 0xf3f2ee);
  const manchas = [
    [4.05, 4.2, 5.02, 5.1], [4.36, 4.48, 4.88, 5.08], [4.95, 5.12, 4.95, 5.03],
    [5.08, 5.2, 4.68, 4.9], [5.0, 5.28, 4.34, 4.42], [4.85, 5.05, 3.92, 3.98],
    [3.75, 3.84, 4.12, 4.24], [2.05, 2.13, 2.88, 2.94], [6.6, 6.75, 5.15, 5.22],
    [7.72, 7.82, 1.3, 1.75], [7.76, 7.86, 0.75, 1.05]
  ];
  for (const m of manchas) muro(m[0], m[1], m[2], m[3], 0.01, 'concreto', 0xb4b3ae);
  muro(0.3, d0, 0, 0.07, 0.015, 'concreto', 0x74615a);
  muro(d1, W, 0, 0.1, 0.015, 'concreto', 0xb5afa5);

  // ---------- corrugated roof edge above the facade ----------
  for (let i = 0; i < 38; i++) {
    const x = 0.05 + i * 0.2;
    caja(x, x + 0.11, H - 0.01, H + 0.06, Z(x) - 0.03, ZB + 0.1, 'concreto', 0x8a8074);
  }

  // ---------- exposed right side: grey block below, brick above ----------
  pano('der', ZB, 4.8, 0, 2.15, 7.9, 'concreto', BLOQUE);
  pano('der', 6.5, 20.3, 0, 2.15, 7.9, 'concreto', BLOQUE);
  const juntas = (z0, z1) => {
    for (let k = 1; k < 10; k++) {
      pano('der', z0, z1, k * 0.215, k * 0.215 + 0.018, 7.904, 'concreto', 0x6f6d68);
    }
    pano('der', z0, z1, 2.15, 2.32, 7.904, 'concreto', 0xa09a8f);
  };
  juntas(ZB, 4.8);
  juntas(6.5, 20.3);
  for (const z of [2.6, 4.55, 6.5, 9.9, 13.3, 16.7, 20.05]) {
    pano('der', z, z + 0.25, 0, yT(z + 0.25) - 0.04, 7.908, 'concreto', 0xa39d92);
  }
  // mortar remains on the brick
  const restos = [[0.8, 1.5, 3.9, 4.4], [1.7, 2.4, 2.7, 3.0], [3.1, 3.9, 4.2, 4.6], [3.4, 4.2, 2.9, 3.3], [7.2, 8.4, 3.6, 4.1], [10.6, 11.8, 2.8, 3.2]];
  for (const r of restos) pano('der', r[0], r[1], r[2], r[3], 7.904, 'concreto', 0xb39c8c);

  // ---------- inner court and rear (inferred) ----------
  ventana('der', 5.1, 6.2, 1.0, 2.1, 3.9, {vidrio: 0x3a464c, marco: 0x6a6a68, nx: 2});
  // court windows of the rear volume, facing the street direction
  ventana('frente', 4.2, 7.6, 0.8, 2.3, 6.5, {vidrio: 0x3a464c, marco: 0x6a6a68, nx: 4});
  ventana('frente', 4.2, 7.6, 3.0, 4.5, 6.5, {vidrio: 0x3a464c, marco: 0x6a6a68, nx: 4});
  ventana('fondo', 1.2, 2.8, 1.0, 2.2, 20.3, {vidrio: 0x3a464c, marco: 0x6a6a68, nx: 2});
  ventana('fondo', 5.2, 6.8, 1.0, 2.2, 20.3, {vidrio: 0x3a464c, marco: 0x6a6a68, nx: 2});
  caja(3.6, 4.5, 0, 2.1, 20.28, 20.34, 'metal', 0x6d7478);
  pano('fondo', 0, 7.88, 2.4, 2.6, 20.31, 'concreto', 0xa39d92);
}
