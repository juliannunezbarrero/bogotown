export const medidas = { ancho: 13.2, fondo: 33.5, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa3262e, ROJO2 = 0x8c1f27, BLANCO = 0xe4e4e1, BLANCO2 = 0xd2d3d1;
  const GRIS = 0xa7a49b, GRIS2 = 0x96938b, VID = 0x35434a, NEGRO = 0x2b2c2e;
  const W = 13.2, F = 33.5;

  // ---------- main volume ----------
  caja(0.08, W - 0.08, 0, 5.7, 0.4, F - 0.08, 'concreto', GRIS);

  // ---------- front wall: red frame around the recessed shopfront ----------
  caja(0, 1.1, 0, 2.65, 0, 0.4, 'liso', ROJO);
  caja(12.0, W, 0, 2.65, 0, 0.4, 'liso', ROJO);
  caja(0, W, 2.65, 6.4, 0, 0.4, 'liso', ROJO);
  caja(0, W, 6.4, 6.5, 0, 0.45, 'liso', ROJO2);
  caja(0, 1.1, 0, 0.25, -0.03, 0, 'liso', ROJO2);

  // ---------- side and rear parapets ----------
  caja(0.08, 0.3, 5.7, 6.2, 0.4, F - 0.08, 'concreto', GRIS);
  caja(W - 0.3, W - 0.08, 5.7, 6.2, 0.4, F - 0.08, 'concreto', GRIS);
  caja(0.3, W - 0.3, 5.7, 6.2, F - 0.3, F - 0.08, 'concreto', GRIS);
  caja(0.02, 0.34, 6.2, 6.27, 0.45, F - 0.02, 'concreto', GRIS2);
  caja(W - 0.34, W - 0.02, 6.2, 6.27, 0.45, F - 0.02, 'concreto', GRIS2);
  caja(0.34, W - 0.34, 6.2, 6.27, F - 0.34, F - 0.02, 'concreto', GRIS2);

  // ---------- low gabled metal roof behind the parapets ----------
  const xi = 0.3, xd = W - 0.3, xm = W / 2, ya = 5.72, yb = 6.12, za = 0.4, zb = F - 0.3;
  cuad([xi, ya, za], [xm, yb, za], [xm, yb, zb], [xi, ya, zb], 'metal', 0x9a9d9e);
  cuad([xm, yb, za], [xd, ya, za], [xd, ya, zb], [xm, yb, zb], 'metal', 0x9a9d9e);
  caja(xm - 0.15, xm + 0.15, 6.06, 6.16, za, zb, 'metal', 0x858889);
  const alt = x => ya + (yb - ya) * (1 - Math.abs(x - xm) / (xm - xi));
  for (let i = 1; i < 32; i++) {
    const z = za + i * 1.02;
    cuad([xi, ya + 0.02, z], [xm, yb + 0.02, z], [xm, yb + 0.02, z + 0.07], [xi, ya + 0.02, z + 0.07], 'metal', 0x7f8283);
    cuad([xm, yb + 0.02, z], [xd, ya + 0.02, z], [xd, ya + 0.02, z + 0.07], [xm, yb + 0.02, z + 0.07], 'metal', 0x7f8283);
  }
  for (let i = 0; i < 4; i++) {
    const z = 4.6 + i * 7.14;
    for (const r of [[2.2, 5.0], [8.2, 11.0]]) {
      cuad([r[0], alt(r[0]) + 0.03, z], [r[1], alt(r[1]) + 0.03, z],
           [r[1], alt(r[1]) + 0.03, z + 0.85], [r[0], alt(r[0]) + 0.03, z + 0.85], 'liso', 0xcfd8d6);
    }
  }

  // ---------- large white fascia panel ----------
  caja(1.1, 12.0, 2.62, 4.95, -0.08, 0, 'liso', BLANCO);
  caja(1.1, 12.0, 2.5, 2.65, -0.12, 0.4, 'liso', BLANCO2);
  for (const x of [3.82, 9.4]) pano('frente', x - 0.012, x + 0.012, 2.67, 4.95, -0.086, 'liso', 0xc3c4c2);
  caja(1.05, 12.05, 4.95, 5.0, -0.1, 0, 'liso', ROJO2);

  // ---------- louvred vent in the red band ----------
  caja(5.15, 7.9, 5.4, 5.84, -0.06, 0, 'metal', 0x4a4743);
  caja(5.05, 8.0, 5.84, 5.93, -0.22, 0, 'metal', 0xc9c6bd);
  for (let i = 0; i < 4; i++) caja(5.2, 7.85, 5.44 + i * 0.1, 5.48 + i * 0.1, -0.1, -0.06, 'metal', 0x8a857b);

  // ---------- floodlights ----------
  for (const x of [0.62, 10.5]) {
    caja(x - 0.04, x + 0.04, 5.12, 5.2, -0.25, 0, 'metal', NEGRO);
    caja(x - 0.17, x + 0.17, 5.02, 5.27, -0.4, -0.25, 'metal', 0x55585a);
    pano('frente', x - 0.13, x + 0.13, 5.06, 5.23, -0.41, 'liso', 0xd9dbd6);
  }

  // ---------- D1 sign ----------
  const sx0 = 5.95, sx1 = 7.4, sy0 = 3.12, sy1 = 4.93, sp = -0.26;
  caja(sx0, sx1, sy0, sy1, sp, -0.08, 'liso', 0xf0efec);
  pano('frente', sx0 + 0.06, sx1 - 0.06, sy0 + 0.33, sy1 - 0.06, sp - 0.008, 'liso', 0xc8202c);
  aviso('frente', sx0 + 0.2, sx1 - 0.2, 4.59, 4.83, sp - 0.016, 'Tiendas', { fondo: 0xc8202c, tinta: 0xffffff });
  aviso('frente', sx0 + 0.08, sx1 - 0.08, sy0 + 0.05, sy0 + 0.31, sp - 0.012, 'de todos!', { fondo: 0xf0efec, tinta: 0xb81c28 });
  // white, slightly tilted D
  const ext = [[0, 0], [0.42, 0], [0.66, 0.13], [0.78, 0.36], [0.78, 0.6], [0.66, 0.83], [0.42, 0.96], [0, 0.96]];
  const int = [[0.21, 0.2], [0.38, 0.2], [0.5, 0.27], [0.56, 0.4], [0.56, 0.56], [0.5, 0.69], [0.38, 0.76], [0.21, 0.76]];
  const pd = q => [6.13 + q[0] - (q[1] - 0.48) * 0.12, 3.53 + q[1] + (0.39 - q[0]) * 0.1, sp - 0.018];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    cuad(pd(ext[i]), pd(ext[j]), pd(int[j]), pd(int[i]), 'liso', 0xffffff);
  }
  // yellow disc with the 1
  const cx = 6.98, cy = 4.3, cr = 0.25;
  const pc = (k, r) => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), sp - 0.028];
  for (let k = 0; k < 12; k += 2) {
    cuad([cx, cy, sp - 0.028], pc(k, cr), pc(k + 1, cr), pc(k + 2, cr), 'liso', 0xf2b61d);
  }
  pano('frente', cx - 0.03, cx + 0.05, cy - 0.16, cy + 0.17, sp - 0.036, 'liso', 0xb81c28);
  cuad([cx - 0.11, cy + 0.06, sp - 0.036], [cx - 0.03, cy + 0.08, sp - 0.036],
       [cx - 0.03, cy + 0.17, sp - 0.036], [cx - 0.11, cy + 0.11, sp - 0.036], 'liso', 0xb81c28);

  // ---------- recessed shopfront ----------
  caja(1.1, 9.42, 0, 0.32, 0.16, 0.4, 'liso', BLANCO2);
  for (const x of [1.1, 3.75, 6.55, 9.28]) caja(x, x + 0.17, 0, 2.5, 0.06, 0.4, 'liso', BLANCO);
  const op = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05 };
  ventana('frente', 1.27, 3.75, 0.32, 2.5, 0.4, { ...op, nx: 2, ny: 1 });
  ventana('frente', 3.92, 6.55, 0.32, 2.5, 0.4, { ...op, nx: 3, ny: 1 });
  ventana('frente', 6.72, 9.28, 0.32, 2.5, 0.4, { ...op, nx: 2, ny: 1 });

  // posters on the glass
  const cartel = (a, b, y0, y1, c, tinta) => {
    caja(a, b, y0, y1, 0.32, 0.4, 'liso', c);
    pano('frente', a + 0.08, b - 0.08, y1 - 0.42, y1 - 0.1, 0.312, 'liso', tinta);
    pano('frente', a + 0.12, b - 0.12, y0 + 0.14, y1 - 0.55, 0.312, 'liso', 0xb4b9b8);
  };
  cartel(1.62, 2.42, 1.0, 2.2, 0xe6e7e4, 0x6b6f72);
  cartel(2.72, 3.48, 1.0, 2.2, 0xe6e7e4, 0x6b6f72);
  cartel(4.12, 4.75, 0.6, 2.2, 0xdfe7ec, 0x4b83ad);

  // glazed entrance
  caja(9.45, 9.95, 0, 2.5, 0.3, 0.4, 'liso', BLANCO);
  caja(11.75, 12.0, 0, 2.5, 0.2, 0.4, 'liso', BLANCO);
  ventana('frente', 9.95, 11.75, 2.1, 2.5, 0.4, { ...op, nx: 2, ny: 1 });
  ventana('frente', 9.95, 10.85, 0.04, 2.1, 0.4, { ...op, grosor: 0.09 });
  ventana('frente', 10.85, 11.75, 0.04, 2.1, 0.4, { ...op, grosor: 0.09 });
  caja(10.71, 10.75, 0.85, 1.35, 0.28, 0.36, 'metal', 0x6d7072);
  caja(10.95, 10.99, 0.85, 1.35, 0.28, 0.36, 'metal', 0x6d7072);
  caja(9.95, 11.75, 0, 0.04, 0.05, 0.4, 'concreto', 0x8d8b85);

  // ---------- low white wall with fence at the right end ----------
  caja(12.0, W, 0, 2.8, -0.35, 0, 'liso', BLANCO);
  caja(12.0, W, 2.8, 2.86, -0.38, 0, 'liso', BLANCO2);
  baranda('frente', 12.03, W - 0.03, 2.86, -0.2, { alto: 1.15, color: 0xd5d3ca, cada: 0.17 });
  caja(12.5, 12.98, 1.35, 1.65, -0.38, -0.35, 'metal', 0x3a3c3e);

  // ---------- blind concrete party walls ----------
  for (let i = 0; i < 7; i++) {
    const z = 0.45 + i * 5.42;
    caja(0, 0.08, 0, 5.7, z, z + 0.35, 'concreto', GRIS2);
    caja(W - 0.08, W, 0, 5.7, z, z + 0.35, 'concreto', GRIS2);
  }
  for (const y of [2.75, 5.45]) {
    caja(0.03, 0.08, y, y + 0.25, 0.4, F - 0.08, 'concreto', GRIS2);
    caja(W - 0.08, W - 0.03, y, y + 0.25, 0.4, F - 0.08, 'concreto', GRIS2);
  }

  // ---------- plain rear facade ----------
  const pz = F - 0.08;
  caja(0.08, W - 0.08, 2.75, 3.0, pz, F - 0.02, 'concreto', GRIS2);
  rejilla(1.2, 12.0, 3.6, 4.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, pz, { vidrio: VID, marco: 0x707375, nx: 3, ny: 1 });
  }, { margenX: 0.4, margenY: 0 });
  caja(5.0, 7.6, 0, 2.5, pz, F - 0.03, 'metal', 0x74787a);
  for (let i = 1; i < 9; i++) pano('fondo', 5.0, 7.6, i * 0.27, i * 0.27 + 0.03, F - 0.022, 'metal', 0x5b5f61);
  caja(9.6, 10.6, 0, 2.15, pz, F - 0.03, 'metal', 0x5f6365);
}
