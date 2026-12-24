export const medidas = { ancho: 24, fondo: 5, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low walled compound: graffiti wall with mesh, small red pavilion, sheet-metal gate
  const BLANCO = 0xc4c4be, GRIS = 0x9a9b97, OXIDO = 0x80503c, ROJO = 0x9c4650;
  const AZUL = 0x27345f, AMAR = 0xe6d26a, NEGRO = 0x17181c, ROSA = 0xc58a92;
  const VERDE = 0xa9bd84, OSCURO = 0x2f4048;

  // ---------- yard slab and perimeter ----------
  caja(0, 24, 0, 0.1, 0, 5, 'concreto', 0x8f8c80);
  caja(0, 0.2, 0, 2.6, 0.25, 5, 'concreto', 0xa9a79e);
  caja(23.8, 24, 0, 2.6, 0.25, 5, 'concreto', 0xa9a79e);
  caja(0.2, 23.8, 0, 2.3, 4.8, 5, 'concreto', 0xa3a198);

  // ---------- street wall, left part ----------
  caja(0, 11.7, 0, 1.85, 0, 0.25, 'concreto', 0x8d9490);
  caja(0, 11.7, 1.85, 2.0, -0.05, 0.3, 'concreto', BLANCO);
  caja(0, 0.45, 0, 3.0, -0.04, 0.3, 'concreto', BLANCO);
  caja(11.7, 12.7, 0, 3.05, -0.04, 0.35, 'concreto', BLANCO);
  caja(23.5, 24, 0, 3.05, -0.04, 0.35, 'concreto', BLANCO);

  // rusty frame with wire mesh
  caja(0.45, 11.7, 2.0, 2.07, 0.08, 0.15, 'metal', OXIDO);
  caja(0.45, 11.7, 2.93, 3.0, 0.08, 0.15, 'metal', OXIDO);
  for (const x of [0.45, 4.2, 7.9, 11.62]) caja(x, x + 0.08, 2.0, 3.0, 0.07, 0.16, 'metal', OXIDO);
  for (let x = 0.65; x < 11.6; x += 0.2) pano('frente', x, x + 0.018, 2.07, 2.93, 0.11, 'metal', 0xa9a294);
  for (let y = 2.17; y < 2.92; y += 0.12) pano('frente', 0.53, 11.62, y, y + 0.018, 0.11, 'metal', 0xa9a294);

  // ---------- pavilion ----------
  const px0 = 1.2, px1 = 9.2, pz0 = 1.3, pz1 = 4.8;
  caja(px0, px1, 0, 4.0, pz0, pz1, 'liso', ROJO);
  caja(px0 - 0.03, px1 + 0.03, 0, 0.5, pz0 - 0.03, pz1, 'concreto', 0x77736c);
  caja(px0 + 0.2, px1 - 0.2, 1.75, 1.87, pz0 - 0.1, pz0, 'concreto', 0xb5aaa2);
  const vidrio = 0x59656b, marco = 0x6b3038;
  for (let i = 0; i < 4; i++) {
    const a = px0 + 0.3 + i * 1.87;
    ventana('frente', a, a + 1.75, 1.87, 3.4, pz0, { vidrio, marco, nx: i % 2 ? 1 : 2, ny: 1 });
  }
  ventana('der', 1.8, 3.0, 1.87, 3.4, px1, { vidrio, marco, nx: 2 });
  pano('der', 3.5, 4.4, 0.1, 2.4, px1 + 0.02, 'metal', 0x5c3339);
  ventana('izq', 2.2, 3.8, 1.87, 3.4, px0, { vidrio, marco, nx: 2 });
  ventana('fondo', 3.5, 6.5, 2.5, 3.4, pz1, { vidrio, marco, nx: 3 });

  // corrugated roof
  const rx0 = 0.85, rx1 = 9.55, rz0 = 0.8, rz1 = 5, ondas = 10, pasos = 6;
  caja(px0, px1, 3.9, 4.06, 1.0, pz1, 'liso', 0x4b3a38);
  const n = ondas * pasos;
  const rx = i => rx0 + (rx1 - rx0) * i / n;
  const ry = i => 4.13 + 0.09 * Math.cos(i / pasos * Math.PI * 2);
  for (let i = 0; i < n; i++) {
    const a = rx(i), b = rx(i + 1), ya = ry(i), yb = ry(i + 1);
    cuad([a, ya, rz0], [b, yb, rz0], [b, yb + 0.2, rz1], [a, ya + 0.2, rz1], 'concreto', 0x8b8981);
    cuad([a, ya - 0.07, rz0], [b, yb - 0.07, rz0], [b, yb, rz0], [a, ya, rz0], 'concreto', 0x5a5853);
  }
  // closes the gap under the sloping sheets at the back
  caja(px0, px1, 4.0, 4.23, 4.6, 4.8, 'liso', ROJO);

  // mast and posts standing in the yard
  caja(9.75, 9.85, 0, 7.8, 1.2, 1.3, 'metal', 0xb3a88f);
  caja(0.55, 0.63, 0, 5.0, 0.4, 0.48, 'metal', 0x8b7560);
  caja(11.1, 11.18, 0, 5.1, 0.4, 0.48, 'metal', 0x8b7560);

  // ---------- sheet-metal gate ----------
  const gx0 = 12.7, gx1 = 23.5;
  caja(gx0, gx1, 0.08, 2.95, 0.05, 0.13, 'metal', GRIS);
  caja(gx0, gx1, 0, 0.12, 0.02, 0.16, 'metal', 0x33353a);
  caja(gx0, gx1, 2.9, 3.0, 0.02, 0.16, 'metal', 0xa7a9a8);
  for (let x = gx0 + 0.15; x < gx1 - 0.1; x += 0.36)
    caja(x, x + 0.12, 0.12, 2.9, 0.02, 0.05, 'metal', 0xa2a4a4);

  // ---------- graffiti helpers ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  };
  const mancha = (cx, cy, r, s, z, color) => {
    const k = 16, p = i => [cx + r * Math.cos(i * 2 * Math.PI / k), cy + s * Math.sin(i * 2 * Math.PI / k), z];
    for (let i = 0; i < k; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
  };
  const globo = (cx, cy, r, s, relleno, borde, g) => {
    mancha(cx, cy, r + g, s + g, -0.005, borde);
    mancha(cx, cy, r, s, -0.015, relleno);
  };

  // green wildstyle piece on the masonry wall
  pano('frente', 0.45, 11.7, 0.05, 1.83, -0.01, 'liso', OSCURO);
  pano('frente', 0.45, 11.7, 0.05, 0.3, -0.014, 'liso', 0x7f8a84);
  const letras = [
    [[0.7, 1.5], [1.7, 1.2], [2.5, 0.55], [3.2, 0.35]],
    [[1.2, 0.4], [2.0, 0.9], [2.8, 1.6]],
    [[3.0, 1.65], [3.5, 0.9], [3.3, 0.35], [4.4, 0.5]],
    [[3.6, 1.0], [4.5, 1.5], [5.1, 1.55]],
    [[4.8, 0.4], [5.3, 1.1], [6.1, 1.6], [6.5, 1.1], [5.5, 0.8]],
    [[5.8, 0.75], [6.7, 0.35], [7.4, 0.6]],
    [[6.9, 1.6], [7.4, 1.0], [8.2, 0.5], [8.8, 0.9], [8.5, 1.5]],
    [[8.9, 0.35], [9.6, 0.8], [10.2, 1.6]],
    [[9.4, 0.5], [10.4, 0.45], [11.0, 1.0], [11.4, 1.6]]
  ];
  for (const l of letras) trazo(l, 0.42, -0.02, NEGRO);
  for (const l of letras) trazo(l, 0.3, -0.03, VERDE);
  for (const l of letras) trazo(l.map(q => [q[0] - 0.06, q[1] + 0.06]), 0.05, -0.04, 0xdbe3c2);
  mancha(3.0, 1.4, 0.35, 0.28, -0.045, 0xd8dbd6);
  trazo([[2.8, 1.45], [2.95, 1.35], [3.1, 1.5], [3.2, 1.3]], 0.05, -0.05, NEGRO);

  // red background patches on the gate
  mancha(13.4, 2.45, 0.5, 0.35, 0.01, 0xc94f55);
  mancha(17.2, 2.2, 0.9, 0.55, 0.01, 0xc96a6c);
  mancha(15.0, 0.5, 1.7, 0.32, 0.01, 0xc96a6c);
  mancha(18.3, 0.6, 1.0, 0.4, 0.01, 0xc96a6c);
  trazo([[13.05, 2.65], [13.25, 2.3], [13.45, 2.7], [13.65, 2.35]], 0.05, 0, NEGRO);

  // blue bubble letters with yellow outline
  const azules = [
    [13.7, 1.2, 0.55, 0.65], [14.5, 0.95, 0.85, 0.65], [14.9, 2.0, 0.55, 0.75],
    [15.8, 1.75, 0.6, 0.65], [16.6, 2.1, 0.7, 0.6], [16.5, 0.95, 0.85, 0.7]
  ];
  for (const a of azules) mancha(a[0], a[1], a[2] + 0.1, a[3] + 0.1, -0.005, AMAR);
  for (const a of azules) mancha(a[0], a[1], a[2], a[3], -0.015, AZUL);
  for (let i = 0; i < 3; i++) globo(13.45 + i * 0.45, 1.75, 0.2, 0.22, AZUL, AMAR, 0.06);
  trazo([[15.3, 2.4], [15.4, 1.5], [15.9, 1.3], [16.3, 1.6]], 0.08, -0.025, AMAR);
  trazo([[16.1, 2.3], [16.7, 2.2], [16.4, 1.6], [17.0, 1.3], [16.4, 0.7]], 0.08, -0.025, AMAR);
  trazo([[14.1, 0.7], [14.35, 0.95], [14.5, 0.7], [14.75, 0.95], [14.95, 0.72]], 0.05, -0.025, AMAR);

  // hooded character
  cuad([17.6, 0.3, -0.02], [18.5, 0.3, -0.02], [18.25, 1.9, -0.02], [17.85, 1.9, -0.02], 'liso', NEGRO);
  cuad([17.72, 0.8, -0.03], [18.4, 0.8, -0.03], [18.2, 1.8, -0.03], [17.9, 1.8, -0.03], 'liso', ROSA);
  mancha(18.05, 1.95, 0.22, 0.24, -0.03, 0xd8b5a4);
  trazo([[17.6, 2.1], [18.5, 2.02]], 0.1, -0.04, NEGRO);
  cuad([17.85, 2.1, -0.04], [18.3, 2.07, -0.04], [18.15, 2.42, -0.04], [17.95, 2.42, -0.04], 'liso', NEGRO);
  mancha(17.75, 0.75, 0.25, 0.22, -0.04, AMAR);

  // blue and yellow letter between the character and the pink piece
  const equis = [[[18.7, 0.35], [19.2, 1.2], [19.6, 2.1]], [[18.75, 2.0], [19.2, 1.2], [19.7, 0.4]]];
  for (const l of equis) trazo(l, 0.5, -0.005, AMAR);
  for (const l of equis) trazo(l, 0.34, -0.015, AZUL);

  // pink bubble letters with black outline
  const rosas = [[20.4, 1.75, 0.75, 0.85], [20.7, 0.95, 0.6, 0.65], [21.7, 1.55, 0.65, 1.05], [22.7, 1.6, 0.65, 0.95]];
  for (const a of rosas) mancha(a[0], a[1], a[2] + 0.11, a[3] + 0.11, -0.005, NEGRO);
  for (const a of rosas) mancha(a[0], a[1], a[2], a[3], -0.015, ROSA);
  trazo([[21.05, 2.2], [21.15, 1.4], [21.05, 0.7]], 0.09, -0.025, NEGRO);
  trazo([[21.7, 2.0], [21.75, 1.3]], 0.09, -0.025, NEGRO);
  trazo([[22.7, 2.2], [22.65, 1.6], [22.95, 1.45]], 0.09, -0.025, NEGRO);
  mancha(22.0, 0.32, 1.2, 0.16, -0.02, 0x3b5688);

  // paint marks on the piers
  mancha(12.2, 1.1, 0.3, 0.5, -0.05, 0x6f8580);
  trazo([[11.9, 0.4], [12.3, 1.0], [12.1, 1.6], [12.5, 2.0]], 0.08, -0.06, NEGRO);
  mancha(23.75, 1.5, 0.16, 0.5, -0.05, 0x4c7fa0);
}
