export const medidas = { ancho: 8.9, fondo: 23.1, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2de, LADR = 0x8a5240, LADR2 = 0x7a4636, MADERA = 0x4a2923, MADERA2 = 0x5c352b;
  const MARCO = 0x35211d, TEJA = 0x8c5a48, TEJA2 = 0x6f4438, VID = 0x46545c, GRIS = 0xb9b2a6;
  const zR = 8.4, yE = 5.2, yR = 6.5, zB = 16.7;

  // Three bays stepping back along the oblique lot front
  const bays = [
    { x0: 0.05, x1: 3.3, z: 0 },
    { x0: 3.3, x1: 6.9, z: 1.2 },
    { x0: 6.9, x1: 8.85, z: 2.1 }
  ];
  for (const b of bays) {
    caja(b.x0, b.x1, 0, 2.5, b.z + 0.35, 9, 'ladrillo', LADR);
    caja(b.x0, b.x1, 2.5, 5.15, b.z, 9, 'liso', BLANCO);
    // dark lintel under the white parapet band
    caja(b.x0, b.x1, 2.44, 2.52, b.z + 0.02, b.z + 0.4, 'liso', MARCO);
  }
  // Rear part of the main two-storey volume
  caja(0.05, 8.8, 0, 5.15, 9, zB, 'concreto', GRIS);
  // Single-storey back wing around the patio
  caja(0.1, 5.0, 0, 2.8, zB, 18.65, 'concreto', GRIS);
  caja(0.1, 8.8, 0, 2.8, 18.65, 22.9, 'concreto', GRIS);
  caja(0.1, 8.8, 2.8, 2.98, 22.75, 22.9, 'concreto', 0xa39c91);
  caja(0.1, 0.25, 2.8, 2.98, zB, 22.75, 'concreto', 0xa39c91);
  caja(8.65, 8.8, 2.8, 2.98, 18.65, 22.75, 'concreto', 0xa39c91);
  techo(0.25, 8.65, 18.65, 22.75, 2.82, 'concreto', 0x8f8a82);

  // Tiled gable roof
  for (const b of bays) {
    const ze = b.z - 0.15;
    inclinado(b.x0, b.x1, yE, ze, yR, zR, 'liso', TEJA);
    inclinado(b.x0, b.x1, yR, zR, yE, zB + 0.15, 'liso', TEJA);
    caja(b.x0, b.x1, 5.1, 5.19, ze, b.z + 0.1, 'liso', MARCO);
    const n = Math.round((b.x1 - b.x0) / 0.24), w = (b.x1 - b.x0) / n;
    for (let i = 0; i < n; i++) {
      const a = b.x0 + i * w + w * 0.2, c = a + w * 0.55;
      caja(a, c, 5.16, 5.27, ze - 0.03, ze + 0.25, 'liso', i % 3 ? TEJA : TEJA2);
      inclinado(a, c, yE + 0.03, ze, yR + 0.03, zR, 'liso', i % 3 ? TEJA2 : 0x7c4e3f);
      inclinado(a, c, yR + 0.03, zR, yE + 0.03, zB + 0.15, 'liso', TEJA2);
    }
    // gable ends
    for (const x of [b.x0, b.x1]) {
      cuad([x, 5.12, ze], [x, 5.12, zR], [x, yR, zR], [x, yE, ze], 'liso', BLANCO);
      cuad([x, 5.12, zR], [x, 5.12, zB + 0.15], [x, yE, zB + 0.15], [x, yR, zR], 'liso', BLANCO);
    }
  }
  caja(0.05, 8.85, yR - 0.08, yR + 0.08, zR - 0.13, zR + 0.13, 'liso', TEJA2);
  caja(0.05, 8.8, 5.08, 5.19, zB, zB + 0.15, 'liso', MARCO);

  // Brick buttress walls with sloping front edge
  function aleta(x0, x1, zb, zt, zf, h) {
    for (const x of [x0, x1]) {
      cuad([x, 0, zb], [x, 0, zf], [x, h, zf], [x, h, zt], 'ladrillo', LADR);
    }
    inclinado(x0, x1, 0, zb, h, zt, 'ladrillo', LADR2);
    techo(x0, x1, zt, zf, h, 'ladrillo', LADR2);
    pano('fondo', x0, x1, 5.1, h, zf, 'ladrillo', LADR);
    caja(x0 - 0.02, x1 + 0.02, h - 0.02, h + 0.06, zt - 0.03, zf + 0.02, 'ladrillo', LADR2);
  }
  aleta(2.95, 3.33, -0.8, -0.22, 1.6, 5.6);
  aleta(6.55, 6.93, 0.4, 0.98, 2.5, 5.6);
  // Flush brick piers at both ends
  caja(0.03, 0.27, 0, 5.1, -0.04, 0.5, 'ladrillo', LADR);
  caja(8.62, 8.87, 0, 5.1, 2.06, 2.6, 'ladrillo', LADR);

  // Upper floor: continuous dark-framed window strips
  function franja(a0, a1, corte, z) {
    const o = { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06 };
    ventana('frente', a0, corte, 3.68, 4.8, z, { ...o, nx: 2, ny: 1 });
    ventana('frente', corte, a1, 3.68, 4.8, z, { ...o, nx: 1, ny: 1 });
    caja(a0, a1, 3.6, 3.69, z - 0.1, z + 0.05, 'liso', MARCO);
    caja(a0, a1, 4.79, 4.86, z - 0.08, z + 0.05, 'liso', MARCO);
  }
  franja(0.27, 2.95, 2.3, 0);
  franja(3.34, 6.55, 5.75, 1.2);
  franja(6.94, 8.62, 8.1, 2.1);

  // Garage: glazed transom and timber gate
  const zg = 0.35;
  ventana('frente', 0.27, 2.95, 2.13, 2.44, zg, { vidrio: 0x39434a, marco: MARCO, grosor: 0.06, nx: 5, ny: 1 });
  caja(0.27, 2.95, 0, 2.13, zg - 0.05, zg + 0.05, 'liso', MADERA);
  rejilla(0.3, 2.92, 0.06, 2.08, 4, 1, (a0, a1, y0, y1) => {
    const z0 = zg - 0.1, z1 = zg - 0.04;
    caja(a0, a0 + 0.07, y0, y1, z0, z1, 'liso', MADERA2);
    caja(a1 - 0.07, a1, y0, y1, z0, z1, 'liso', MADERA2);
    for (const y of [y0, 0.95, y1 - 0.09]) {
      caja(a0 + 0.07, a1 - 0.07, y, y + 0.09, z0, z1, 'liso', MADERA2);
    }
    const s = (a1 - a0 - 0.14) / 4;
    for (let k = 1; k < 4; k++) {
      const x = a0 + 0.07 + k * s;
      caja(x - 0.02, x + 0.02, y0 + 0.09, y1 - 0.09, zg - 0.08, z1, 'liso', MADERA2);
    }
  }, { margenX: 0.02, margenY: 0 });
  caja(1.66, 1.7, 0.98, 1.2, zg - 0.14, zg - 0.05, 'metal', 0x8d8579);

  // Middle bay: large ground-floor window with diamond grille
  const zw = 1.55, wx0 = 3.45, wx1 = 6.5, wc = 5.75, wy0 = 1.0, wy1 = 2.42;
  ventana('frente', wx0, wc, wy0, wy1, zw, { vidrio: 0x66737a, marco: MARCO, grosor: 0.08, nx: 2, ny: 1 });
  ventana('frente', wc, wx1, wy0, wy1, zw, { vidrio: 0x66737a, marco: MARCO, grosor: 0.08 });
  caja(wx0 - 0.05, wx1 + 0.03, wy0 - 0.09, wy0, zw - 0.13, zw + 0.03, 'ladrillo', LADR2);
  const gx0 = wx0 + 0.08, gx1 = wx1 - 0.08, gy0 = wy0 + 0.08, gy1 = wy1 - 0.08;
  const nd = 13, md = 6, dx = (gx1 - gx0) / nd, dy = (gy1 - gy0) / md, t = 0.011, zq = zw - 0.045;
  for (let i = 0; i < nd; i++) for (let j = 0; j < md; j++) {
    const xa = gx0 + i * dx, xb = xa + dx, ya = gy0 + j * dy, yb = ya + dy;
    const p = (i + j) % 2 ? [ya, yb] : [yb, ya];
    cuad([xa, p[0] - t, zq], [xb, p[1] - t, zq], [xb, p[1] + t, zq], [xa, p[0] + t, zq], 'metal', 0xc9c8c2);
  }

  // Right bay: timber entrance door with sidelight
  const zd = 2.45;
  caja(7.05, 8.0, 0, 2.15, zd - 0.06, zd + 0.05, 'liso', MADERA);
  rejilla(7.13, 7.92, 0.12, 2.05, 2, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, zd - 0.09, zd - 0.05, 'liso', MADERA2);
  }, { margenX: 0.04, margenY: 0.05 });
  caja(7.86, 7.91, 1.0, 1.12, zd - 0.13, zd - 0.05, 'metal', 0xb09a68);
  ventana('frente', 7.05, 8.0, 2.15, 2.44, zd, { vidrio: VID, marco: MARCO, grosor: 0.06 });
  ventana('frente', 8.04, 8.6, 0.5, 2.44, zd, { vidrio: VID, marco: MARCO, ny: 2 });
  caja(6.94, 8.62, 0, 0.12, 2.12, zd, 'ladrillo', LADR2);

  // Back facades and patio
  const back = { vidrio: VID, marco: MARCO, nx: 2, ny: 1 };
  ventana('fondo', 0.8, 2.6, 3.65, 4.75, zB, back);
  ventana('fondo', 3.4, 5.0, 3.65, 4.75, zB, back);
  ventana('fondo', 6.0, 8.0, 3.65, 4.75, zB, back);
  ventana('fondo', 5.7, 8.1, 0.1, 2.3, zB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 17.0, 18.3, 1.0, 2.2, 5.0, back);
  ventana('frente', 5.8, 7.8, 1.0, 2.2, 18.65, back);
  ventana('fondo', 1.0, 3.0, 1.0, 2.2, 22.9, back);
  ventana('fondo', 5.6, 7.6, 1.0, 2.2, 22.9, back);

  // Rooftop TV antenna
  caja(1.83, 1.87, 5.45, 6.68, 2.98, 3.02, 'metal', 0x6b6b6b);
  caja(1.4, 2.3, 6.5, 6.53, 2.985, 3.015, 'metal', 0x6b6b6b);
  for (let i = 0; i < 5; i++) {
    const x = 1.45 + i * 0.2;
    caja(x, x + 0.02, 6.5, 6.52, 2.8, 3.2, 'metal', 0x6b6b6b);
  }
}
