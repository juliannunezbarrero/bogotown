export const medidas = { ancho: 9.2, fondo: 11.3, alto: 3.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low single-storey volume: the photos show only the mural wall, with trees above it.
  const H = 2.95, T = 3.12;
  const x0 = 0.03, xm = 4.46, x1 = 9.06;
  const zf = 0.25, zr = 4.07, zm = 8.08, zb = 11.2, ze = 4.83;
  const MURO = 0x4a2c3d, MORADO = 0x3a2540, BASE = 0x4b4541, LOSA = 0x8b877e;
  const GRIS = 0x77716a, MARCO = 0x2d2f33, VID = 0x3d4c55;

  // Main volumes
  caja(x0, xm, 0, H, zf, zm, 'ladrillo', MURO);
  caja(xm, x1, 0, H, zr, ze, 'ladrillo', MURO);

  // Oblique back wall and the rest of the left party wall
  cuad([x0, 0, zb], [x1, 0, ze], [x1, H, ze], [x0, H, zb], 'ladrillo', GRIS);
  pano('izq', zm, zb, 0, H, x0, 'ladrillo', MURO);

  // Roof slabs following the lot
  cuad([x0, H + 0.01, zf], [xm, H + 0.01, zf], [xm, H + 0.01, zm], [x0, H + 0.01, zb], 'concreto', LOSA);
  cuad([xm, H + 0.01, zr], [x1, H + 0.01, zr], [x1, H + 0.01, ze], [xm, H + 0.01, zm], 'concreto', LOSA);

  // Weathered coping
  caja(x0, xm, H, T - 0.04, zf, zf + 0.2, 'concreto', 0x8f897d);
  caja(xm - 0.2, xm, H, T - 0.04, zf + 0.2, zr + 0.2, 'concreto', 0x8f897d);
  caja(xm, x1, H, T - 0.04, zr, zr + 0.2, 'concreto', 0x8f897d);
  caja(x0, x0 + 0.2, H, T - 0.04, zf + 0.2, zb - 0.4, 'concreto', 0x8f897d);
  caja(x1 - 0.2, x1, H, T - 0.04, zr + 0.2, ze - 0.02, 'concreto', 0x8f897d);
  cuad([x0, H, zb], [x1, H, ze], [x1, T - 0.04, ze], [x0, T - 0.04, zb], 'concreto', 0x8f897d);

  // Irregular pale rubble along the top edge
  for (let i = 0; i < 14; i++) {
    const a = x0 + 0.08 + i * 0.31;
    const h = 0.015 + 0.025 * ((i * 7) % 5) / 4;
    caja(a, a + 0.1 + 0.03 * (i % 3), T - 0.04, T - 0.04 + h, zf + 0.04, zf + 0.14,
      'concreto', i % 3 ? 0xc2beb2 : 0x68704f);
  }

  // Graffiti mural, painted in very thin layers over the brick
  const lanza = (xa, ya, xb, yb, w, z, color) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const px = -dy / L * w / 2, py = dx / L * w / 2;
    const mx = xa + dx * 0.4, my = ya + dy * 0.4;
    cuad([xa, ya, z], [mx + px, my + py, z], [xb, yb, z], [mx - px, my - py, z], 'liso', color);
  };
  const azules = [0x263e59, 0x416b87, 0x6c91a5, 0x2d5475, 0x86a4b2, 0x1d2c42];

  const mural = (a0, a1, z) => {
    const W = a1 - a0;
    pano('frente', a0, a1, 0.3, 2.2, z - 0.01, 'liso', MORADO);
    cuad([a0, 0.95, z - 0.015], [a0 + W * 0.3, 0.85, z - 0.015],
         [a1, 0.32, z - 0.015], [a0, 0.32, z - 0.015], 'liso', 0x79566f);
    cuad([a0, 0.72, z - 0.02], [a0 + W * 0.25, 0.68, z - 0.02],
         [a0 + W * 0.72, 0.34, z - 0.02], [a0, 0.42, z - 0.02], 'liso', 0xa17c91);
    for (let i = 0; i < 24; i++) {
      const s = a0 + W * (0.02 + 0.68 * ((i * 7) % 24) / 24);
      const y = 0.8 + 0.8 * ((i * 5) % 11) / 11;
      const largo = W * (0.2 + 0.09 * (i % 4));
      const e = Math.min(a1 - 0.03, s + largo);
      const sube = i % 3 === 0 ? -0.24 : 0.16 + 0.1 * (i % 4);
      lanza(s, y, e, Math.min(2.12, y + sube), 0.13 + 0.035 * (i % 3),
        z - 0.024 - i * 0.001, azules[i % azules.length]);
    }
    lanza(a0 + W * 0.45, 1.98, a0 + W * 0.88, 2.0, 0.09, z - 0.052, 0x9eb1bd);
    // White paint flecks
    for (let i = 0; i < 14; i++) {
      const s = a0 + 0.12 + (W - 0.3) * ((i * 5) % 14) / 14;
      const y = 0.45 + 1.45 * ((i * 3) % 13) / 13;
      pano('frente', s, s + 0.045, y, y + 0.035, z - 0.054, 'liso', 0xaaa9aa);
    }
    // Dark, worn base
    caja(a0, a1, 0, 0.3, z - 0.05, z, 'concreto', BASE);
  };

  mural(x0, xm, zf);
  mural(xm + 0.02, 7.45, zr);

  // Ochre tag at the upper left
  const O = 0xa87935, zt = zf - 0.056;
  lanza(0.35, 2.12, 0.78, 2.14, 0.05, zt, O);
  lanza(0.55, 2.12, 0.5, 1.78, 0.05, zt, O);
  lanza(0.87, 1.78, 1.05, 2.15, 0.05, zt, O);
  lanza(1.05, 2.15, 1.2, 1.78, 0.05, zt, O);
  lanza(0.91, 1.91, 1.16, 1.92, 0.04, zt, O);

  // Inferred clerestory windows above the mural
  rejilla(x0 + 0.2, xm - 0.2, 2.3, 2.8, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, zf, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  rejilla(xm + 0.15, 7.4, 2.3, 2.8, 2, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, zr, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
  }, {margenX: 0.08, margenY: 0});

  // Inferred entrance in the recessed wing
  caja(7.58, 8.92, 0, 0.1, zr - 0.18, zr, 'concreto', 0x817c74);
  ventana('frente', 7.65, 8.85, 0.1, 2.3, zr, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 2});
  caja(7.5, 9.0, 2.42, 2.52, zr - 0.3, zr, 'concreto', LOSA);

  // Side of the front volume, facing the recess
  pano('der', zf, zr, 0, 0.3, xm + 0.012, 'concreto', BASE);
  ventana('der', 1.0, 2.9, 1.3, 2.4, xm, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});

  // Small roof details
  caja(1.5, 2.3, H, T, 5.0, 5.8, 'concreto', 0x7b786f);
  caja(3.0, 3.3, H, T, 6.2, 6.5, 'metal', 0x777b7c);
}
