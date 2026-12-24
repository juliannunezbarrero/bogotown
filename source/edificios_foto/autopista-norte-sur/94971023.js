export const medidas = { ancho: 10.5, fondo: 24.3, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.5;
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d4d3, JUNTA = 0xb4b6b7;
  const GRIS = 0x5b5d66, GRIS2 = 0x494b53, NEGRO = 0x1d1e21;
  const VID = 0x6f7f83, MARCO = 0xd5d8d8, PERSIANA = 0x9a9ea1;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.9, 0.8, 18, 'liso', BLANCO);        // recessed ground floor
  caja(0, W, 2.9, 6.6, 0, 18, 'liso', BLANCO);        // upper floor, overhanging
  caja(0, W, 0, 3.3, 18, 24.1, 'liso', BLANCO2);      // low rear volume
  caja(0, 0.28, 0, 2.9, 0, 0.8, 'liso', BLANCO);      // end piers
  caja(10.2, W, 0, 2.9, 0, 0.8, 'liso', BLANCO);
  caja(0.28, 10.2, 0, 0.12, 0.05, 0.8, 'concreto', 0x9b9a96); // threshold

  // ---------- projecting ground floor box ----------
  const BX0 = 1.3, BX1 = 4.5, BZ = -0.6;
  caja(BX0, BX1, 0, 3.0, BZ, 0.8, 'liso', 0xe9e9e7);
  caja(BX0 - 0.06, BX1 + 0.06, 3.0, 3.12, BZ - 0.06, 0.02, 'concreto', 0xc9c9c6);
  pano('frente', BX0, BX1, 0, 0.18, BZ - 0.01, 'concreto', 0xa3a29e);

  // ---------- grey fascia and parapets ----------
  caja(0, W, 5.6, 7.4, -0.1, 0.25, 'liso', GRIS);
  caja(0, 0.2, 6.6, 7.4, 0.25, 4, 'liso', GRIS);
  caja(W - 0.2, W, 6.6, 7.4, 0.25, 4, 'liso', GRIS);
  caja(0, 0.2, 6.6, 7.0, 4, 18, 'liso', BLANCO2);
  caja(W - 0.2, W, 6.6, 7.0, 4, 18, 'liso', BLANCO2);
  caja(0.2, W - 0.2, 6.6, 7.0, 17.8, 18, 'liso', BLANCO2);
  caja(0, W, 7.36, 7.42, -0.13, 0.28, 'metal', GRIS2);
  caja(0, W, 5.54, 5.62, -0.13, 0.02, 'metal', GRIS2);
  for (let i = 1; i < 7; i++) {
    const x = i * W / 7;
    pano('frente', x - 0.012, x + 0.012, 5.62, 7.36, -0.106, 'liso', GRIS2);
  }
  pano('frente', 0, W, 6.02, 6.04, -0.106, 'liso', GRIS2);

  // ---------- sign and logo ----------
  aviso('frente', 3.6, 9.4, 6.15, 6.98, -0.125, 'COODONTOLOGOS', {fondo: GRIS, tinta: 0xf2f3f3});
  const arco = (cx, cy, r0, r1, g0, g1, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  arco(2.3, 6.5, 0.4, 0.64, 75, 265, 14, -0.125, 0xdfe5e5);
  arco(2.3, 6.5, 0.4, 0.5, 100, 215, 9, -0.13, 0x7fa5a3);
  arco(2.65, 6.38, 0.2, 0.4, 0, 180, 10, -0.135, 0xeff2f2);
  pano('frente', 2.85, 3.05, 5.9, 6.38, -0.135, 'liso', 0xeff2f2);
  pano('frente', 2.25, 2.45, 6.15, 6.38, -0.135, 'liso', 0x9dbcba);

  // ---------- upper floor ----------
  for (const y of [3.25, 3.6, 5.32]) {
    pano('frente', 0, W, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  }
  for (const y of [4.02, 4.45, 4.88]) {
    pano('frente', 0, 0.72, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
    pano('frente', 4.2, 6.3, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
    pano('frente', 9.5, W, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  }
  ventana('frente', 0.75, 4.2, 3.65, 5.28, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 4, grosor: 0.06});
  ventana('frente', 6.3, 9.5, 3.65, 5.28, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 4, grosor: 0.06});
  ventana('frente', 4.8, 5.85, 4.95, 5.4, 0, {vidrio: 0x34383a, marco: 0x77736b, nx: 2, ny: 1, grosor: 0.05});
  caja(0.68, 4.27, 3.57, 3.64, -0.09, 0, 'concreto', 0xc4c5c4);
  caja(6.23, 9.57, 3.57, 3.64, -0.09, 0, 'concreto', 0xc4c5c4);
  caja(4.56, W, 2.86, 2.96, -0.06, 0.05, 'concreto', 0xc2c3c2);

  // ---------- ground floor openings ----------
  const persiana = (a0, a1, y0, y1, z, col) => {
    pano('frente', a0, a1, y0, y1, z - 0.015, 'metal', col);
    const n = Math.round((y1 - y0) / 0.13);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a0, a1, y - 0.012, y + 0.012, z - 0.022, 'metal', 0x71757a);
    }
    caja(a0 - 0.05, a0, y0, y1 + 0.05, z - 0.05, z, 'metal', 0x85898c);
    caja(a1, a1 + 0.05, y0, y1 + 0.05, z - 0.05, z, 'metal', 0x85898c);
    caja(a0, a1, y1, y1 + 0.05, z - 0.05, z, 'metal', 0x85898c);
  };
  // left louvred service door with yellow warning sign
  persiana(0.38, 1.2, 0.12, 2.45, 0.8, 0x8e9396);
  pano('frente', 0.62, 0.94, 1.7, 2.15, 0.76, 'liso', 0xd0a637);
  pano('frente', 0.69, 0.87, 1.82, 2.02, 0.755, 'liso', 0x2a2622);
  // roller shutter and address plate
  persiana(4.85, 5.8, 0.12, 2.4, 0.8, PERSIANA);
  aviso('frente', 4.85, 5.8, 2.98, 3.17, -0.015, 'K 98A', {fondo: 0xe4e4e2, tinta: 0x55585c});
  // barred shop window
  ventana('frente', 6.3, 9.4, 0.45, 2.6, 0.8, {vidrio: 0x5c6a6e, marco: MARCO, nx: 4, ny: 3, grosor: 0.06});
  for (let i = 1; i < 16; i++) {
    const x = 6.3 + 3.1 * i / 16;
    pano('frente', x - 0.01, x + 0.01, 0.48, 2.57, 0.735, 'metal', 0xc3c7c8);
  }
  caja(6.22, 9.48, 0.36, 0.45, 0.7, 0.8, 'concreto', 0xb9bab8);

  // vent grille on the left side of the projecting box
  pano('izq', -0.2, 0.3, 1.95, 2.6, BX0 - 0.012, 'metal', 0x8b8f91);
  for (let i = 1; i < 6; i++) {
    const y = 1.95 + 0.65 * i / 6;
    pano('izq', -0.2, 0.3, y - 0.015, y + 0.015, BX0 - 0.02, 'metal', 0x55595c);
  }

  // ---------- graffiti ----------
  const trazo = (pts, g, col, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z],
           [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', col);
    }
  };
  const GZ = BZ - 0.012, TINTA = 0x242428, ROSA = 0xb8587f;
  trazo([[2.0,2.25],[1.7,2.3],[1.55,2.0],[1.65,1.7],[1.5,1.4],[1.65,1.05],[2.05,1.0],[2.25,1.25],[2.1,1.6],[2.25,1.95],[2.0,2.25]], 0.07, TINTA, GZ);
  trazo([[1.8,2.0],[2.0,1.95],[1.85,1.75]], 0.06, TINTA, GZ);
  trazo([[1.8,1.4],[2.0,1.35],[1.85,1.2]], 0.06, TINTA, GZ);
  trazo([[2.75,2.2],[2.4,2.25],[2.25,1.9],[2.3,1.3],[2.55,1.02],[2.9,1.15],[2.85,1.4],[2.6,1.4],[2.85,1.65],[2.9,2.0],[2.75,2.2]], 0.07, TINTA, GZ);
  trazo([[3.35,2.3],[3.05,2.2],[2.95,1.85],[3.2,1.6],[2.95,1.35],[3.1,1.0],[3.45,1.05],[3.55,1.4],[3.4,1.7],[3.55,2.0],[3.35,2.3]], 0.07, TINTA, GZ);
  trazo([[3.55,2.25],[3.85,2.3],[3.95,1.95],[3.75,1.65],[3.95,1.3],[3.75,1.0],[3.5,1.05]], 0.07, TINTA, GZ);
  trazo([[1.5,0.9],[2.2,0.82],[3.0,0.88],[3.9,0.8]], 0.04, TINTA, GZ);
  trazo([[1.8,2.55],[2.0,2.7],[2.1,2.5],[2.3,2.7],[2.45,2.52],[2.7,2.66]], 0.03, ROSA, GZ);
  trazo([[4.05,2.5],[4.2,2.65],[4.15,2.35],[4.4,2.55],[4.3,2.25]], 0.035, ROSA, GZ);
  trazo([[4.05,1.8],[4.35,2.0],[4.15,1.55],[4.42,1.7],[4.1,1.25],[4.4,1.35]], 0.035, ROSA, GZ);
  trazo([[3.0,0.65],[3.3,0.4],[3.5,0.7],[3.75,0.4],[4.0,0.68],[4.35,0.45]], 0.035, ROSA, GZ);
  // tag on the left side of the box
  const lado = [[-0.45,1.7],[-0.2,1.85],[-0.35,1.4],[0.05,1.65],[-0.1,1.1],[0.3,1.5],[0.2,0.9],[0.5,1.3]];
  for (let i = 0; i < lado.length - 1; i++) {
    const [az, ay] = lado[i], [bz, by] = lado[i + 1], x = BX0 - 0.012;
    cuad([x, ay, az], [x, by, bz], [x, by + 0.07, bz + 0.04], [x, ay + 0.07, az + 0.04], 'liso', TINTA);
  }

  // ---------- downpipes and cables ----------
  caja(0.42, 0.52, 5.5, 7.4, -0.2, -0.1, 'metal', NEGRO);
  caja(0.42, 0.52, 3.05, 5.6, -0.1, 0, 'metal', NEGRO);
  caja(0.42, 1.3, 3.0, 3.09, -0.1, 0, 'metal', NEGRO);
  caja(10.34, 10.43, 2.9, 5.6, -0.1, 0, 'metal', NEGRO);
  caja(10.34, 10.43, 0, 2.95, -0.09, 0, 'metal', NEGRO);
  caja(0.1, 0.22, 3.9, 4.15, -0.12, 0, 'metal', 0x3a3c40);

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.25, 17.8, 6.615, 'concreto', 0x8d8c88);
  techo(0, W, 18, 24.1, 3.315, 'concreto', 0x918f8a);
  caja(0.45, 0.57, 6.6, 7.8, 0.4, 0.52, 'metal', 0x303236);
  caja(0.38, 0.64, 7.8, 7.88, 0.33, 0.59, 'metal', 0x303236);
  // water tank (octagonal) on a plinth
  caja(2.1, 3.7, 6.6, 6.75, 2.2, 3.8, 'concreto', 0x87857f);
  const N = 10, tx = 2.9, tz = 3, tr = 0.7;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const ax = tx + tr * Math.cos(a), az = tz + tr * Math.sin(a);
    const bx = tx + tr * Math.cos(b), bz = tz + tr * Math.sin(b);
    cuad([ax, 6.74, az], [bx, 6.74, bz], [bx, 7.65, bz], [ax, 7.65, az], 'liso', 0x34363a);
    cuad([ax, 7.65, az], [bx, 7.65, bz], [tx, 7.82, tz], [tx, 7.82, tz + 0.01], 'liso', 0x3e4044);
  }
  // skylight and stair housing
  caja(6.2, 8.6, 6.6, 6.9, 7, 9.4, 'concreto', 0xa5a49f);
  techo(6.3, 8.5, 7.1, 9.3, 6.915, 'vidrio', 0x7d8f95);
  caja(1.2, 3.8, 6.6, 7.5, 12.5, 15.5, 'liso', BLANCO2);

  // ---------- rear ----------
  rejilla(0.6, 9.9, 4.0, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 1.2, 3.6, 1.0, 2.4, 24.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.8, 9.2, 1.0, 2.4, 24.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('fondo', 4.7, 5.7, 0, 2.2, 24.115, 'metal', 0x7d8285);
}
