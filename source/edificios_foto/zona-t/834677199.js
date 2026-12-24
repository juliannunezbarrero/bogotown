export const medidas = { ancho: 10.5, fondo: 24.4, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ACERO = 0x24262a, ACERO2 = 0x30333a, OXIDO = 0x4a332b, NEGRO = 0x1b1c1f;
  const H = 8.8;

  // lot floor: ties every part together at ground level
  caja(0, 10.5, 0, 0.06, 0, 24.4, 'concreto', 0x77736b);

  // ---------- Steel frame ----------
  const zs = [0.6, 3.6, 8.4, 12.9, 18.7, 23.5];
  const columna = (xc, zc, c) => {
    const a = 0.19, b = 0.16, t = 0.035;
    caja(xc - a, xc - a + t, 0, H, zc - b, zc + b, 'metal', c);
    caja(xc + a - t, xc + a, 0, H, zc - b, zc + b, 'metal', c);
    caja(xc - a + t, xc + a - t, 0, H, zc - 0.02, zc + 0.02, 'metal', c);
    caja(xc - 0.27, xc + 0.27, 0.06, 0.11, zc - 0.25, zc + 0.25, 'metal', c);
  };
  const vigaZ = (xc, y, z0, z1, c) => {
    caja(xc - 0.1, xc + 0.1, y - 0.17, y - 0.14, z0, z1, 'metal', c);
    caja(xc - 0.1, xc + 0.1, y + 0.14, y + 0.17, z0, z1, 'metal', c);
    caja(xc - 0.015, xc + 0.015, y - 0.14, y + 0.14, z0, z1, 'metal', c);
    const n = Math.max(2, Math.round((z1 - z0) / 1.2));
    for (let i = 1; i < n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(xc - 0.09, xc + 0.09, y - 0.14, y + 0.14, z - 0.012, z + 0.012, 'metal', c);
    }
  };
  const vigaX = (zc, y, x0, x1, c) => {
    caja(x0, x1, y - 0.17, y - 0.14, zc - 0.1, zc + 0.1, 'metal', c);
    caja(x0, x1, y + 0.14, y + 0.17, zc - 0.1, zc + 0.1, 'metal', c);
    caja(x0, x1, y - 0.14, y + 0.14, zc - 0.015, zc + 0.015, 'metal', c);
  };
  const xI = 0.3, xD = 7.85;
  for (const x of [xI, xD]) {
    zs.forEach((z, i) => columna(x, z, i === 4 ? OXIDO : (i % 2 ? ACERO2 : ACERO)));
    for (let i = 0; i < zs.length - 1; i++) {
      vigaZ(x, 6.3, zs[i] + 0.02, zs[i + 1] - 0.02, i > 2 ? OXIDO : ACERO);
      vigaZ(x, 4.5, zs[i] + 0.02, zs[i + 1] - 0.02, i > 0 ? OXIDO : ACERO2);
    }
  }
  vigaX(23.5, 6.3, xI + 0.18, xD - 0.18, ACERO);
  vigaX(23.5, 4.5, xI + 0.18, xD - 0.18, ACERO2);

  // ---------- Rear party wall, stepped ----------
  caja(0, 8.15, 0, 4.2, 24.1, 24.4, 'concreto', 0xaaa392);
  caja(0, 4.6, 4.2, 5.9, 24.1, 24.4, 'concreto', 0xb9b29f);
  caja(0, 4.6, 5.9, 6.0, 24.05, 24.4, 'concreto', 0x8a8579);
  caja(4.6, 8.15, 4.2, 4.3, 24.05, 24.4, 'concreto', 0x8a8579);
  // ladder at the back
  caja(6.3, 6.35, 0, 4.7, 24.0, 24.1, 'metal', 0x77736b);
  caja(6.85, 6.9, 0, 4.7, 24.0, 24.1, 'metal', 0x77736b);
  for (let i = 0; i < 11; i++) caja(6.35, 6.85, 0.4 + i * 0.4, 0.44 + i * 0.4, 24.02, 24.1, 'metal', 0x77736b);

  // ---------- Black volume along the right side ----------
  const bx = 8.15, bz = 2.4, e = 5.7, r = 6.5;
  caja(bx, 10.5, 0, e, bz, 24.4, 'liso', NEGRO);
  cuad([bx, e, bz], [10.5, e, bz], [10.5, r, bz], [bx, e + 0.03, bz], 'liso', 0x26282c);
  cuad([bx, e, 24.4], [10.5, e, 24.4], [10.5, r, 24.4], [bx, e + 0.03, 24.4], 'liso', NEGRO);
  cuad([10.5, e, bz], [10.5, e, 24.4], [10.5, r, 24.4], [10.5, r, bz], 'liso', NEGRO);
  cuad([bx, e + 0.03, bz], [10.5, r, bz], [10.5, r, 24.4], [bx, e + 0.03, 24.4], 'metal', 0x3b3e43);
  // pale flashing on the eave and joints in the long wall
  caja(bx - 0.06, bx + 0.08, e - 0.06, e + 0.07, bz, 24.4, 'metal', 0xb9bcbd);
  for (let i = 1; i < 9; i++) {
    const z = bz + i * 2.44;
    caja(bx - 0.03, bx, 0, e - 0.06, z - 0.04, z + 0.04, 'liso', 0x292b2f);
  }
  caja(bx - 0.04, bx, 3.0, 3.1, bz, 24.4, 'liso', 0x292b2f);
  // industrial window on the upper floor
  ventana('frente', bx + 0.12, 10.38, 3.25, 5.4, bz, {vidrio: 0x75604c, marco: 0x17181a, grosor: 0.08, saliente: 0.08, nx: 6, ny: 4});
  caja(bx, 10.5, 3.08, 3.2, bz - 0.14, bz, 'metal', 0x4a4d52);
  caja(bx, 10.5, 2.75, 2.9, bz - 0.08, bz, 'liso', 0x26282c);
  // ground floor roller shutter
  caja(8.75, 8.85, 0, 2.75, bz - 0.08, bz, 'metal', 0x2d3034);
  caja(10.35, 10.45, 0, 2.75, bz - 0.08, bz, 'metal', 0x2d3034);
  for (let i = 0; i < 16; i++) caja(8.85, 10.35, 0.1 + i * 0.165, 0.2 + i * 0.165, bz - 0.04, bz, 'metal', 0x2a2c30);
  // white sign at the top
  caja(8.75, 10.4, 5.47, 6.2, bz - 0.12, bz + 0.02, 'liso', 0xd9d9d5);
  aviso('frente', 8.8, 10.35, 5.72, 6.16, bz - 0.135, 'GRIZZLIE', {fondo: 0xdededa, tinta: 0x202124});
  aviso('frente', 9.2, 10.35, 5.5, 5.7, bz - 0.135, 'SOCIAL CLUB', {fondo: 0x202124, tinta: 0xe8e8e4});

  // ---------- Street hoarding ----------
  const P = -0.015;
  caja(0, 0.16, 0, 2.6, -0.04, 0.16, 'concreto', 0x8b857a);
  caja(0.16, 1.5, 0, 2.35, 0, 0.1, 'liso', 0x3c3a38);
  caja(0.16, 1.5, 2.35, 2.55, 0, 0.1, 'concreto', 0x8b857a);
  caja(1.5, 1.62, 0, 2.5, -0.03, 0.14, 'concreto', 0x7d776d);
  caja(1.62, 4.65, 0, 2.45, 0, 0.1, 'concreto', 0xa39d91);
  // clipped corner of the concrete panel
  caja(4.65, 5.15, 0, 1.95, 0, 0.1, 'concreto', 0xa39d91);
  cuad([4.65, 1.95, 0], [5.15, 1.95, 0], [4.85, 2.45, 0], [4.65, 2.45, 0], 'concreto', 0xa39d91);
  caja(1.62, 4.65, 2.45, 2.52, -0.02, 0.12, 'liso', 0x79534a);
  caja(5.15, 5.35, 0, 2.6, -0.05, 0.16, 'metal', 0x292a2c);
  caja(5.35, 7.05, 0, 2.5, 0, 0.1, 'concreto', 0x9b958a);
  caja(7.05, 8.75, 0, 2.4, -0.02, 0.1, 'liso', 0xa79c88);
  // timber frame of the graffiti panel
  caja(7.05, 7.12, 0, 2.45, -0.05, 0.12, 'liso', 0x5e4937);
  caja(8.68, 8.75, 0, 2.45, -0.05, 0.12, 'liso', 0x5e4937);
  caja(7.12, 8.68, 2.38, 2.45, -0.05, 0.12, 'liso', 0x5e4937);
  // return closing the hoarding against the black volume
  caja(8.67, 8.75, 0, 2.4, 0.1, bz, 'liso', 0x2a2b2d);
  // dark timber along the base
  caja(1.5, 5.4, 0, 0.16, -0.18, 0, 'liso', 0x352c27);

  // red and yellow poster on the dark panel
  pano('frente', 0.45, 1.2, 0.75, 1.95, P, 'liso', 0xc93a2c);
  cuad([0.45, 0.75, -0.025], [1.2, 0.75, -0.025], [1.2, 1.25, -0.025], [0.45, 1.0, -0.025], 'liso', 0xe0ad35);
  pano('frente', 0.6, 1.05, 1.35, 1.6, -0.025, 'liso', 0xe9dfcf);

  // blue SOL posters
  rejilla(1.68, 2.5, 0.35, 2.35, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, P, 'liso', 0x8fc0d6);
    aviso('frente', a0 + 0.03, a1 - 0.03, y1 - 0.17, y1 - 0.03, -0.025, 'SOL', {fondo: 0xa9d0e0, tinta: 0x26333d});
    const m = (a0 + a1) / 2;
    cuad([m - 0.12, y0 + 0.08, -0.025], [m + 0.13, y0 + 0.08, -0.025], [m + 0.05, y0 + 0.34, -0.025], [m - 0.04, y0 + 0.34, -0.025], 'liso', 0x9a6b55);
    pano('frente', m - 0.05, m + 0.06, y0 + 0.34, y0 + 0.45, -0.025, 'liso', 0x2b2527);
  }, {margenX: 0.012, margenY: 0.012});

  // dark concert posters: pale figure, title, code
  const cartel = (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2, w = a1 - a0, h = y1 - y0, q = -0.025;
    pano('frente', a0, a1, y0, y1, P, 'liso', 0x2c2a36);
    pano('frente', a0 + w * 0.06, a1 - w * 0.06, y0 + h * 0.62, y0 + h * 0.8, -0.02, 'liso', 0x514b5c);
    cuad([m - w * 0.2, y0 + h * 0.36, q], [m + w * 0.2, y0 + h * 0.36, q], [m + w * 0.25, y0 + h * 0.7, q], [m - w * 0.25, y0 + h * 0.7, q], 'liso', 0xc9c6cc);
    pano('frente', m - w * 0.08, m + w * 0.08, y0 + h * 0.7, y0 + h * 0.86, q, 'liso', 0x8a6a5c);
    pano('frente', a0 + w * 0.15, a1 - w * 0.15, y0 + h * 0.24, y0 + h * 0.33, q, 'liso', 0xa9a5b3);
    pano('frente', m - w * 0.12, m + w * 0.12, y0 + h * 0.05, y0 + h * 0.19, q, 'liso', 0xd6d4d6);
  };
  const C = {margenX: 0.01, margenY: 0.01};
  rejilla(2.52, 3.5, 0.3, 2.38, 2, 3, cartel, C);
  rejilla(3.56, 4.54, 1.1, 2.4, 2, 2, cartel, C);
  rejilla(5.4, 7.0, 1.72, 2.4, 4, 1, cartel, C);
  rejilla(5.42, 6.2, 0.3, 1.66, 2, 2, cartel, C);
  // torn posters
  pano('frente', 6.24, 7.0, 1.25, 1.66, P, 'liso', 0x52809f);
  cuad([6.3, 1.3, -0.025], [6.75, 1.25, -0.025], [6.95, 1.55, -0.025], [6.4, 1.62, -0.025], 'liso', 0xb65043);
  cuad([6.24, 0.45, P], [6.8, 0.35, P], [6.9, 1.1, P], [6.3, 1.18, P], 'liso', 0x3a3842);
  cuad([4.6, 1.5, P], [4.95, 1.4, P], [4.9, 1.85, P], [4.62, 1.9, P], 'liso', 0xd0ccc4);

  // graffiti strokes
  const trazo = (x0, y0, x1, y1, g, c, p) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', c);
  };
  const linea = (pts, g, c, p) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g, c, p);
  };
  linea([[3.6, 0.95], [3.8, 1.02], [4.0, 0.9], [4.3, 0.98], [4.6, 0.86], [4.95, 1.05]], 0.05, 0x242326, P);
  linea([[3.65, 0.4], [3.8, 0.78], [3.9, 0.42], [4.05, 0.8], [4.15, 0.4], [4.35, 0.75], [4.45, 0.45], [4.65, 0.7]], 0.03, 0x6f9a68, P);
  linea([[4.88, 0.45], [4.88, 0.8], [5.03, 0.72], [4.9, 0.62], [5.05, 0.45]], 0.035, 0x7a5aa5, P);
  // large orange and red piece on the right panel
  const G = -0.032, G2 = -0.042;
  linea([[7.22, 0.4], [7.22, 2.05], [8.55, 2.15], [8.55, 0.4]], 0.07, 0xd98236, G);
  linea([[7.32, 0.55], [7.62, 1.85], [7.85, 1.85], [7.92, 0.55]], 0.17, 0xb9473a, G2);
  linea([[7.45, 1.05], [7.9, 1.05]], 0.13, 0xb9473a, G2);
  linea([[8.46, 1.85], [8.08, 1.85], [8.08, 1.3], [8.42, 1.25], [8.42, 0.65], [8.05, 0.6]], 0.15, 0xb9473a, G2);
  linea([[8.0, 2.24], [8.15, 2.32], [8.25, 2.22], [8.4, 2.32], [8.58, 2.24]], 0.03, 0xb03030, G);
}
