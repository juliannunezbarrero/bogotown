export const medidas = { ancho: 20, fondo: 18, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, ACERO = 0x2a2b2f, COBRE = 0x7a4528, COBRE2 = 0xb06a48;
  const ORO = 0xb88a35, VID = 0x36414a, LADR = 0xa3604a, MADERA = 0x80583a, BLANCO = 0xe6e4e2;

  // flat disc facing the street, with a small backing block that ties it to the wall
  const disco = (cx, cy, r, z, zb, color) => {
    const n = 16, P = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n;
      P.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P[i], P[i + 1], P[(i + 2) % n], 'liso', color);
    if (zb > z) caja(cx - r * 0.5, cx + r * 0.5, cy - r * 0.5, cy + r * 0.5, z + 0.005, zb, 'liso', NEGRO);
  };

  // ===================== 1. JUANCHORIZO (x 0 - 5.1) =====================
  caja(0, 5.1, 0, 3.05, 0.3, 17.9, 'liso', 0x38312d);
  caja(0, 5.1, 3.05, 4.55, 2.6, 17.9, 'ladrillo', LADR);
  caja(0, 5.1, 4.55, 4.75, 2.5, 2.85, 'ladrillo', 0x8c4d39);
  caja(0, 0.2, 4.55, 4.75, 2.85, 17.9, 'ladrillo', 0x8c4d39);
  caja(0, 5.1, 4.55, 4.75, 17.7, 17.9, 'ladrillo', 0x8c4d39);
  techo(0.2, 5.1, 2.85, 17.7, 4.57, 'concreto', 0x77736d);
  caja(0, 5.1, 3.68, 3.78, 2.5, 2.6, 'liso', 0xd5d2cc);
  // tiled lean-to roof
  inclinado(0, 5.1, 3.2, -0.2, 3.7, 2.6, 'liso', 0x94413c);
  for (let i = 0; i <= 25; i++) {
    const x = 0.03 + i * 0.2;
    cuad([x, 3.225, -0.2], [x + 0.07, 3.225, -0.2], [x + 0.07, 3.725, 2.6], [x, 3.725, 2.6], 'liso', 0x75302e);
  }
  cuad([0.01, 3.05, 0.3], [0.01, 3.05, 2.6], [0.01, 3.7, 2.6], [0.01, 3.25, 0.3], 'liso', NEGRO);
  caja(0, 5.1, 2.98, 3.2, -0.2, 0.3, 'metal', NEGRO);
  // columns and glazed front
  caja(0, 0.16, 0, 3.0, 0.12, 0.3, 'metal', NEGRO);
  caja(4.94, 5.1, 0, 3.0, 0.12, 0.3, 'metal', NEGRO);
  ventana('frente', 0.16, 1.6, 0.05, 2.6, 0.3, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  pano('frente', 1.6, 3.2, 0.05, 2.6, 0.28, 'vidrio', 0x191a1c);
  ventana('frente', 3.2, 4.94, 0.05, 2.6, 0.3, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 2});
  ventana('frente', 0.16, 4.94, 2.6, 2.98, 0.3, {vidrio: VID, marco: NEGRO, grosor: 0.04, nx: 3});
  caja(0.16, 4.94, 2.57, 2.62, 0.2, 0.3, 'metal', 0xb9bcbd);
  caja(1.57, 1.63, 0, 2.6, 0.2, 0.3, 'metal', 0x8d9092);
  caja(3.17, 3.23, 0, 2.6, 0.2, 0.3, 'metal', 0x8d9092);
  // round sign
  disco(2.42, 2.6, 0.42, 0.09, 0.3, 0xd8dde2);
  disco(2.42, 2.6, 0.39, 0.08, 0, 0x1d4f94);
  aviso('frente', 2.13, 2.71, 2.7, 2.83, 0.065, 'RESTAURANTE', {fondo: 0x1d4f94, tinta: 0xd8453e});
  caja(2.29, 2.55, 2.58, 2.62, 0.055, 0.08, 'liso', 0xf0eee8);
  caja(2.34, 2.5, 2.62, 2.69, 0.055, 0.08, 'liso', 0xf0eee8);
  aviso('frente', 2.1, 2.74, 2.43, 2.56, 0.065, 'JUANCHORIZO', {fondo: 0x1d4f94, tinta: 0xf1cf45});
  aviso('frente', 2.27, 2.57, 2.27, 2.4, 0.065, 'BAR', {fondo: 0x1d4f94, tinta: 0xf1cf45});
  // window posters
  for (const x of [0.48, 3.62]) {
    caja(x, x + 0.8, 1.05, 2.05, 0.21, 0.3, 'liso', 0x1f55a0);
    aviso('frente', x + 0.05, x + 0.75, 1.85, 2.0, 0.2, 'RESTAURANTE', {fondo: 0x1f55a0, tinta: 0xd8453e});
    caja(x + 0.22, x + 0.58, 1.68, 1.72, 0.19, 0.21, 'liso', 0xf0eee8);
    caja(x + 0.29, x + 0.51, 1.72, 1.82, 0.19, 0.21, 'liso', 0xf0eee8);
    caja(x + 0.32, x + 0.48, 1.54, 1.68, 0.19, 0.21, 'liso', 0xd9a987);
    aviso('frente', x + 0.05, x + 0.75, 1.36, 1.52, 0.2, 'JUANCHORIZO', {fondo: 0x1f55a0, tinta: 0xf1cf45});
    caja(x + 0.18, x + 0.62, 1.12, 1.27, 0.19, 0.21, 'liso', 0xd88b3c);
  }
  pano('frente', 0.2, 0.42, 2.1, 2.42, 0.2, 'liso', 0xe8e6e4);
  pano('frente', 4.72, 4.92, 2.05, 2.38, 0.2, 'liso', 0xe8e6e4);

  // ===================== 2. TORO McCOY (x 5.1 - 10.9) =====================
  const Z = 0.1, X0 = 5.1, X1 = 10.9;
  caja(X0, X1, 0, 5.3, Z, 17.9, 'liso', NEGRO);
  caja(X0 - 0.12, 11, 4.98, 5.4, -0.35, Z + 0.15, 'metal', ACERO);
  caja(X0 - 0.12, 11, 5.4, 5.46, -0.4, Z + 0.2, 'metal', 0x3c3e43);
  caja(X0, X0 + 0.15, 5.3, 5.46, 0.3, 17.9, 'metal', ACERO);
  caja(X1 - 0.15, X1, 5.3, 5.46, 0.3, 17.9, 'metal', ACERO);
  caja(X0, X1, 5.3, 5.46, 17.7, 17.9, 'metal', ACERO);
  techo(X0 + 0.15, X1 - 0.15, 0.3, 17.7, 5.32, 'concreto', 0x5d5b58);
  pano('izq', Z + 0.2, 17.9, 4.75, 5.3, X0 - 0.01, 'liso', 0x70402c);
  caja(6.4, 7.6, 5.3, 5.9, 9, 10.4, 'metal', 0x8b8e90);

  // glazing: four rows on each side of the entrance
  const filas = [1.55, 2.45, 3.4, 4.2, 4.98];
  const cols = [[5.24, 6.08], [6.08, 6.78], [9.52, 10.22], [10.22, 10.76]];
  for (const [a, b] of cols)
    for (let j = 0; j < 4; j++)
      ventana('frente', a, b, filas[j], filas[j + 1], Z, {vidrio: j > 1 ? 0x3d3f43 : VID, marco: NEGRO, grosor: 0.05, saliente: 0.07});
  ventana('frente', 6.92, 7.52, 1.55, 3.4, Z, {vidrio: VID, marco: NEGRO, grosor: 0.05, ny: 2});
  ventana('frente', 8.73, 9.38, 1.55, 3.4, Z, {vidrio: VID, marco: NEGRO, grosor: 0.05, ny: 2});
  ventana('frente', 6.78, 9.52, 3.5, 4.98, Z, {vidrio: 0x3d3f43, marco: NEGRO, grosor: 0.05, nx: 2});
  caja(X0, X0 + 0.14, 0, 4.98, -0.04, Z, 'metal', NEGRO);
  caja(X1 - 0.14, X1, 0, 4.98, 0, Z, 'metal', NEGRO);
  caja(X0, X1, 3.36, 3.5, 0, Z, 'metal', NEGRO);

  // riveted copper plinth
  const zocalo = (a, b) => {
    caja(a, b, 0.1, 1.5, -0.03, Z, 'metal', COBRE);
    caja(a, b, 0, 0.1, -0.05, Z, 'metal', NEGRO);
    caja(a, b, 1.5, 1.56, -0.05, Z, 'metal', NEGRO);
    const n = Math.max(2, Math.round((b - a) / 0.3));
    for (let i = 0; i <= n; i++) {
      const x = a + 0.06 + (b - a - 0.12) * i / n;
      for (const y of [0.17, 1.42]) pano('frente', x - 0.015, x + 0.015, y - 0.015, y + 0.015, -0.04, 'metal', 0xc79a78);
    }
    for (let j = 1; j < 4; j++) for (const x of [a + 0.06, b - 0.06])
      pano('frente', x - 0.015, x + 0.015, 0.17 + j * 0.31 - 0.015, 0.17 + j * 0.31 + 0.015, -0.04, 'metal', 0xc79a78);
  };
  zocalo(5.14, 6.78); zocalo(6.92, 7.52); zocalo(8.73, 9.38); zocalo(9.52, 10.86);

  // door
  ventana('frente', 7.6, 8.65, 0.08, 3.3, Z, {vidrio: 0x434b50, marco: ACERO, grosor: 0.13, saliente: 0.12, nx: 2, ny: 4});
  caja(7.52, 7.6, 0, 3.4, -0.06, Z, 'metal', NEGRO);
  caja(8.65, 8.73, 0, 3.4, -0.06, Z, 'metal', NEGRO);
  for (const [a, b] of [[7.6, 7.84], [8.41, 8.65]]) {
    caja(a, b, 0.08, 0.2, -0.05, Z, 'metal', ORO);
    caja(a, b, 3.18, 3.3, -0.05, Z, 'metal', ORO);
  }
  for (const [a, b] of [[7.6, 7.72], [8.53, 8.65]]) {
    caja(a, b, 0.2, 0.38, -0.05, Z, 'metal', ORO);
    caja(a, b, 3.0, 3.18, -0.05, Z, 'metal', ORO);
  }
  caja(7.74, 7.78, 0.65, 2.8, -0.14, -0.1, 'metal', 0xd09a3a);
  caja(7.74, 7.78, 0.68, 0.74, -0.12, Z, 'metal', 0xd09a3a);
  caja(7.74, 7.78, 2.7, 2.76, -0.12, Z, 'metal', 0xd09a3a);

  // projecting entrance portal
  const CX = 8.15, CY = 3.5, R1 = 1.44, R0 = 1.24, ZF = -0.7, ZB = -0.52;
  for (const x of [6.78, 9.38]) {
    caja(x, x + 0.14, 0, CY, ZF, ZB, 'metal', NEGRO);
    caja(x, x + 0.14, 0, CY, -0.08, Z, 'metal', NEGRO);
    caja(x, x + 0.14, 3.36, CY, ZB, Z, 'metal', NEGRO);
  }
  caja(CX - R1, CX + R1, 3.4, 3.52, ZF, ZB, 'metal', NEGRO);
  const pt = (r, a, z) => [CX + r * Math.cos(a), CY + r * Math.sin(a), z];
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    cuad(pt(R0, a, ZF), pt(R1, a, ZF), pt(R1, b, ZF), pt(R0, b, ZF), 'metal', ACERO);
    cuad(pt(R0, a, ZB), pt(R1, a, ZB), pt(R1, b, ZB), pt(R0, b, ZB), 'metal', NEGRO);
    cuad(pt(R1, a, ZF), pt(R1, a, Z), pt(R1, b, Z), pt(R1, b, ZF), 'metal', 0x65402f);
    cuad(pt(R0, a, ZF), pt(R0, a, ZB), pt(R0, b, ZB), pt(R0, b, ZF), 'metal', NEGRO);
    cuad(pt(R0 - 0.12, a, -0.06), pt(R1, a, -0.06), pt(R1, b, -0.06), pt(R0 - 0.12, b, -0.06), 'metal', NEGRO);
  }
  // radial beams and copper joint plates
  const radio = (ang, r0, r1, w, z, color) => {
    const c = Math.cos(ang), s = Math.sin(ang), dx = -s * w / 2, dy = c * w / 2;
    cuad([CX + r0 * c - dx, CY + r0 * s - dy, z], [CX + r1 * c - dx, CY + r1 * s - dy, z],
         [CX + r1 * c + dx, CY + r1 * s + dy, z], [CX + r0 * c + dx, CY + r0 * s + dy, z], 'metal', color);
  };
  for (const a of [Math.PI / 4, 3 * Math.PI / 4]) {
    radio(a, 0, R0 + 0.05, 0.16, ZB - 0.02, ACERO);
    radio(a, 0, 0.34, 0.2, ZB - 0.03, COBRE2);
    radio(a, 0.9, 1.2, 0.2, ZB - 0.03, COBRE2);
  }
  caja(CX - 0.24, CX + 0.24, 3.4, 3.54, ZF - 0.02, ZF, 'metal', COBRE2);
  caja(CX - 0.16, CX + 0.16, CY + R0 - 0.01, CY + R1 + 0.01, ZF - 0.02, ZF, 'metal', COBRE2);
  for (const s of [-1, 1]) {
    const x = CX + s * 1.34;
    caja(x - 0.11, x + 0.11, 3.42, 3.64, ZF - 0.02, ZF, 'metal', COBRE2);
  }
  // brass bell
  const perfil = [[0.05, 4.62], [0.13, 4.56], [0.17, 4.42], [0.2, 4.25], [0.31, 4.12], [0.31, 4.07]];
  const BZ = -0.36;
  for (let k = 0; k < perfil.length - 1; k++) {
    const [ra, ya] = perfil[k], [rb, yb] = perfil[k + 1];
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      cuad([CX + ra * Math.cos(a), ya, BZ + ra * Math.sin(a)], [CX + ra * Math.cos(b), ya, BZ + ra * Math.sin(b)],
           [CX + rb * Math.cos(b), yb, BZ + rb * Math.sin(b)], [CX + rb * Math.cos(a), yb, BZ + rb * Math.sin(a)], 'metal', 0xc39a3c);
    }
  }
  caja(CX - 0.03, CX + 0.03, 4.55, 4.82, BZ - 0.03, BZ + 0.03, 'metal', ORO);
  caja(CX - 0.05, CX + 0.05, 4.74, 4.82, ZF + 0.02, Z, 'metal', NEGRO);

  // stepped cloud-shaped roof sign
  const SF = -0.52, SB = -0.35;
  for (const [a, b, c, d] of [[7.08, 8.55, 5.12, 5.75], [7.16, 8.42, 5.7, 6.15], [7.35, 8.28, 6.1, 6.27],
    [7.85, 8.18, 6.2, 6.36], [8.5, 9.3, 5.3, 5.9], [8.38, 8.75, 5.5, 6.0], [8.95, 9.24, 5.85, 5.98], [7.2, 7.7, 5.04, 5.15]])
    caja(a, b, c, d, SF, SB, 'liso', 0x141518);
  aviso('frente', 7.24, 8.36, 5.74, 6.14, SF - 0.015, 'Toro', {fondo: 0x141518, tinta: 0xc4c8cc});
  aviso('frente', 7.5, 9.24, 5.34, 5.74, SF - 0.015, 'Mc Coy', {fondo: 0x141518, tinta: 0xc4c8cc});
  for (const x of [7.3, 9.1]) caja(x, x + 0.05, 5.0, 5.6, SB, SB + 0.05, 'metal', NEGRO);

  // cameras and brass ornaments
  for (const x of [5.3, 10.6]) caja(x, x + 0.1, 4.2, 4.29, -0.14, Z, 'liso', 0xe4e4e2);
  for (const x of [6.8, 9.4]) caja(x, x + 0.1, 3.02, 3.36, ZF - 0.06, ZF, 'metal', ORO);

  // side wall facing the passage
  const lados = [0.2, 1.5, 2.8, 4.1];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++)
      ventana('der', lados[i], lados[i + 1], filas[j], filas[j + 1], X1, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    pano('der', lados[i] + 0.03, lados[i + 1] - 0.03, 0.1, 1.5, X1 + 0.02, 'metal', COBRE);
  }

  // electric-fence posts
  const poste = (x, y, z) => {
    caja(x, x + 0.04, y, y + 0.8, z, z + 0.04, 'metal', 0x303236);
    for (let k = 1; k < 5; k++) caja(x - 0.05, x + 0.09, y + k * 0.17, y + k * 0.17 + 0.02, z, z + 0.03, 'metal', 0x55585c);
  };
  poste(5.4, 5.44, 0.1); poste(10.6, 5.44, 0.1); poste(0.4, 4.74, 2.6);
  for (let k = 1; k < 5; k++) caja(5.4, 10.64, 5.45 + k * 0.17, 5.458 + k * 0.17, 0.115, 0.123, 'metal', 0x6d7074);

  // ===================== 3. BBC: PASSAGE AND REAR VOLUME (x 10.9 - 20) =====================
  const ZP = 8.75;
  caja(10.9, 20, 0, 6.2, ZP, 17.9, 'liso', 0x4a4845);
  caja(10.9, 20, 6.2, 6.38, 8.45, 17.9, 'metal', 0x4b3428);
  caja(10.95, 20, 6.38, 6.5, 8.6, 17.9, 'liso', 0x36322f);
  techo(11.1, 19.8, 8.8, 17.7, 6.5, 'concreto', 0x6c6964);
  // dark recessed mouth of the passage
  pano('frente', 11.05, 14.95, 0, 2.75, ZP - 0.02, 'liso', 0x111312);
  ventana('frente', 12.1, 13.9, 0.05, 2.35, ZP - 0.03, {vidrio: 0x20262a, marco: NEGRO, nx: 2});
  caja(11.02, 15.1, 2.75, 2.95, 8.45, ZP, 'liso', MADERA);
  caja(11.02, 15.1, 2.95, 3.02, 8.42, ZP, 'metal', 0xaaa9a3);
  caja(11.02, 11.18, 0, 2.75, 8.5, ZP, 'liso', MADERA);
  const cd = [0xf2f2f4, 0xd8a868, 0xe47482, 0xd8cfb4, 0x3856a0, 0xe8c0b4, 0xf0efec, 0xc9d4cd];
  for (let i = 0; i < 8; i++) {
    disco(11.42 + i * 0.46, 2.6, 0.21, 8.43, 8.6, cd[i]);
    caja(11.3 + i * 0.46, 11.54 + i * 0.46, 2.59, 2.62, 8.415, 8.43, 'liso', i === 4 ? 0xffffff : 0x384a70);
  }
  // BBC sign on its steel frame
  caja(11.05, 15.1, 3.1, 3.18, 8.5, ZP, 'metal', NEGRO);
  caja(11.05, 15.1, 4.36, 4.44, 8.5, ZP, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const x = 11.05 + i * 0.98;
    caja(x, x + 0.07, 3.1, 4.44, 8.5, ZP, 'metal', NEGRO);
  }
  caja(11.75, 14.45, 3.28, 4.28, 8.46, ZP, 'liso', 0x28292a);
  aviso('frente', 11.85, 14.35, 3.35, 4.22, 8.44, 'BBC', {fondo: 0x28292a, tinta: 0xf3eedc});
  // glazed upper level
  rejilla(11.1, 19.8, 4.55, 6.15, 7, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZP, {vidrio: 0x66757c, marco: 0x292a2c, grosor: 0.06, nx: 2}), {margenX: 0.04, margenY: 0.03});

  // ===================== 4. BBC FRONT TERRACE (x 15.1 - 20) =====================
  const T0 = 15.1, T1 = 20, TZ = 0.25;
  caja(T0, T1, 0, 3.0, TZ, ZP, 'liso', 0x353431);
  techo(T0, T1, TZ, ZP, 3.02, 'liso', 0x75583f);
  caja(T0, T1, 2.9, 3.12, 0.13, 0.4, 'metal', NEGRO);
  // green wall along the passage
  pano('izq', 0.4, ZP, 0, 2.75, T0 - 0.03, 'liso', 0x2c4a27);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) {
    const z = 0.45 + i * 0.51 + (j % 2) * 0.1, y = 0.06 + j * 0.53;
    pano('izq', z, z + 0.33, y, y + 0.36, T0 - 0.045, 'liso', (i + j) % 3 ? 0x3b6030 : 0x223d20);
  }
  caja(T0, T0 + 0.16, 0, 4.2, 0.13, 0.3, 'liso', 0x7d5038);
  // ground-floor glazing
  rejilla(T0 + 0.18, 19.55, 0.5, 2.88, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, TZ, {vidrio: 0x3b4545, marco: NEGRO, grosor: 0.06, ny: 2}), {margenX: 0.03, margenY: 0.02});
  caja(T0 + 0.16, 19.6, 0, 0.5, 0.15, TZ, 'liso', 0x5b4030);
  caja(15.45, 16.05, 2.45, 2.78, 0.13, TZ, 'liso', 0x2a211b);
  aviso('frente', 15.47, 16.03, 2.48, 2.75, 0.115, 'BBC', {fondo: 0x2a211b, tinta: 0xe5c984});
  // slatted black screen enclosing the upper terrace
  const YT = 4.85;
  for (let i = 0; i < 5; i++) {
    const x = T0 + i * 1.11;
    caja(x, x + 0.08, 3.1, YT, 0.16, 0.26, 'metal', NEGRO);
  }
  for (let k = 0; k < 10; k++) {
    const y = 3.2 + k * 0.165;
    caja(T0, 19.6, y, y + 0.07, 0.17, 0.23, 'metal', ACERO);
    caja(T0, T0 + 0.05, y, y + 0.07, 0.23, ZP, 'metal', ACERO);
  }
  for (const z of [2.3, 4.4, 6.5]) caja(T0, T0 + 0.08, 3.0, YT, z, z + 0.08, 'metal', NEGRO);
  caja(T0, T1, YT - 0.08, YT + 0.04, 0.15, 0.29, 'metal', NEGRO);
  caja(T0, T0 + 0.1, YT - 0.08, YT + 0.04, 0.29, ZP, 'metal', NEGRO);
  // open pergola
  for (let i = 1; i < 14; i++) {
    const z = 0.29 + i * 0.6;
    caja(T0 + 0.1, 19.65, YT - 0.06, YT + 0.02, z, z + 0.08, 'metal', ACERO);
  }
  // planting visible behind the screen
  caja(T0 + 0.2, 19.5, 3.0, 3.4, 0.32, 0.6, 'liso', 0x3f6a2d);
  // white end wall
  caja(19.6, T1, 0, YT, 0.13, ZP, 'liso', BLANCO);
  caja(19.55, T1, YT, YT + 0.08, 0.13, ZP, 'metal', 0x46474a);
  for (let k = 0; k < 9; k++) caja(19.5, 19.6, 0.7 + k * 0.45, 0.76 + k * 0.45, 0.14, 0.3, 'liso', 0x4a2f25);
  // terrace back wall
  rejilla(T0 + 0.1, 19.55, 3.05, 4.5, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZP, {vidrio: 0x46545a, marco: NEGRO}), {margenX: 0.05, margenY: 0.03});

  // ===================== 5. REAR AND PARTY WALLS =====================
  for (const x of [0.8, 3.0]) ventana('fondo', x, x + 1.3, 1.2, 2.5, 17.9, {vidrio: VID, marco: ACERO, nx: 2});
  for (const x of [5.8, 8.4]) ventana('fondo', x, x + 1.6, 3.2, 4.5, 17.9, {vidrio: VID, marco: ACERO, nx: 2});
  caja(7.5, 8.5, 0, 2.2, 17.88, 17.94, 'metal', 0x55585a);
  for (let i = 0; i < 4; i++) for (const y of [1.0, 4.1])
    ventana('fondo', 11.6 + i * 2.1, 13.0 + i * 2.1, y, y + 1.4, 17.9, {vidrio: VID, marco: ACERO, nx: 2});
  pano('der', ZP + 0.05, 17.85, 0, 3.0, 19.99 + 0.008, 'concreto', 0x918d86);
}
