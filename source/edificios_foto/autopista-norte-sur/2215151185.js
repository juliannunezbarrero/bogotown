export const medidas = { ancho: 12, fondo: 38.7, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc9c6c2, BLANCO = 0xe9eaec, NEGRO = 0x2b2c30, PANEL = 0x35363b;
  const OSC = 0x1c1d20, LETRA = 0xf2f2f0, W = 11.95, D = 38.7;

  // ---------- main volume ----------
  caja(0, W, 0, 5.7, 1.0, D, 'liso', BLANCO);
  // parapets
  caja(0, 0.2, 5.7, 6.25, 0.2, D, 'liso', BLANCO);
  caja(W - 0.2, W, 5.7, 6.25, 0.2, D, 'liso', BLANCO);
  caja(0.2, W - 0.2, 5.7, 6.25, D - 0.2, D, 'liso', BLANCO);
  // metal coping on the parapets
  caja(0, 0.24, 6.25, 6.29, 0.2, D, 'metal', 0x8d9092);
  caja(W - 0.24, W, 6.25, 6.29, 0.2, D, 'metal', 0x8d9092);
  caja(0.24, W - 0.24, 6.25, 6.29, D - 0.24, D, 'metal', 0x8d9092);

  // low gabled sheet roof with translucent strips
  const xm = 6, ye = 5.76, yr = 6.12, z0r = 0.2, z1r = D - 0.2, n = 14;
  for (let i = 0; i < n; i++) {
    const a = z0r + (z1r - z0r) * i / n, b = z0r + (z1r - z0r) * (i + 1) / n;
    const c = i % 4 === 2 ? 0xc3ccce : (i % 2 ? 0x8e9190 : 0x979a99);
    cuad([0.2, ye, a], [xm, yr, a], [xm, yr, b], [0.2, ye, b], 'metal', c);
    cuad([xm, yr, a], [W - 0.2, ye, a], [W - 0.2, ye, b], [xm, yr, b], 'metal', c);
  }
  caja(xm - 0.15, xm + 0.15, 6.05, 6.16, z0r, z1r, 'metal', 0x7d8080);

  // ---------- front zone: piers, lintel and recessed openings ----------
  const H = 3.05;
  const vanos = [[0.4, 3.4], [3.67, 6.1], [6.84, 8.3], [8.86, 10.9]];
  const alturas = [H, 2.75, 2.75, 2.75];
  let prev = 0;
  for (let i = 0; i < 4; i++) {
    caja(prev, vanos[i][0], 0, H, 0, 1.0, 'liso', GRIS);
    prev = vanos[i][1];
    if (alturas[i] < H) caja(vanos[i][0], vanos[i][1], alturas[i], H, 0, 1.0, 'liso', GRIS);
  }
  caja(prev, W, 0, H, 0, 1.0, 'liso', GRIS);
  caja(0, W, H, 5.7, 0, 1.0, 'liso', GRIS);
  // grey sheet edge showing behind the sign
  caja(0.2, W - 0.2, 5.7, 6.2, 0, 0.2, 'metal', 0x9a9b98);
  // plinth line on the piers
  caja(3.4, 3.67, 0, 0.12, -0.02, 0, 'liso', 0x9a9894);
  caja(6.1, 6.84, 0, 0.12, -0.02, 0, 'liso', 0x9a9894);
  caja(8.3, 8.86, 0, 0.12, -0.02, 0, 'liso', 0x9a9894);
  caja(10.9, W, 0, 0.12, -0.02, 0, 'liso', 0x9a9894);

  // 1: open garage bay with rolled shutter and marble display
  pano('frente', 0.4, 3.4, 0, H, 0.98, 'liso', 0x25221f);
  techo(0.4, 3.4, 0, 1.0, 0.02, 'liso', 0xb9b6b0);
  caja(0.4, 3.4, 2.6, H, 0.05, 0.4, 'metal', 0x55585c);
  for (let i = 0; i < 5; i++)
    caja(0.4, 3.4, 2.63 + i * 0.085, 2.66 + i * 0.085, 0.025, 0.05, 'metal', 0x6a6d71);
  caja(0.4, 0.48, 0, 2.6, 0.04, 0.16, 'metal', 0x3a3c40);
  caja(3.32, 3.4, 0, 2.6, 0.04, 0.16, 'metal', 0x3a3c40);
  // display shelves at the rear
  for (let i = 0; i < 3; i++)
    caja(2.2, 3.3, 1.55 + i * 0.32, 1.75 + i * 0.32, 0.88, 0.98, 'liso', i % 2 ? 0xa79c8e : 0xc4beb3);
  caja(0.6, 1.5, 1.5, 2.4, 0.92, 0.98, 'ladrillo', 0x4a4644);
  // marble slab
  caja(0.75, 3.2, 0, 1.38, 0.45, 0.8, 'liso', 0xcfcbc3);
  caja(0.5, 0.75, 0, 1.35, 0.5, 0.98, 'liso', 0x9a7a55);
  const mz = 0.44;
  const manchas = [
    [[0.8, 1.05], [1.25, 1.3], [1.45, 1.0], [0.95, 0.8]],
    [[1.4, 1.3], [2.0, 1.34], [1.85, 1.0], [1.55, 0.95]],
    [[1.9, 0.85], [2.5, 1.1], [2.75, 0.7], [2.1, 0.5]],
    [[2.5, 1.32], [3.15, 1.3], [3.1, 0.95], [2.75, 1.05]],
    [[1.05, 0.6], [1.6, 0.7], [1.45, 0.25], [1.1, 0.2]],
    [[2.3, 0.4], [3.0, 0.55], [3.1, 0.2], [2.5, 0.12]]
  ];
  manchas.forEach((m, i) => cuad(
    [m[0][0], m[0][1], mz], [m[1][0], m[1][1], mz],
    [m[2][0], m[2][1], mz], [m[3][0], m[3][1], mz],
    'liso', i % 3 === 1 ? 0x8a7a68 : 0x3f3c3a));

  // 2, 3, 4: recessed glazed shopfronts
  caja(3.67, 6.1, 0, 2.75, 0.35, 1.0, 'liso', OSC);
  ventana('frente', 3.67, 6.1, 0.03, 2.75, 0.35, {vidrio: 0x4d5558, marco: OSC, grosor: 0.08, nx: 2, ny: 1});
  caja(6.84, 8.3, 0, 2.75, 0.3, 1.0, 'liso', OSC);
  ventana('frente', 6.84, 8.3, 0.03, 2.75, 0.3, {vidrio: 0x59666a, marco: OSC, grosor: 0.08});
  caja(8.86, 10.9, 0, 2.75, 0.3, 1.0, 'liso', OSC);
  ventana('frente', 8.86, 10.9, 0.03, 2.75, 0.3, {vidrio: 0x8fa39d, marco: OSC, grosor: 0.09, nx: 2, ny: 1});
  // door handles
  caja(9.72, 9.76, 0.9, 1.5, 0.2, 0.3, 'metal', 0xb8bbbd);
  caja(10.0, 10.04, 0.9, 1.5, 0.2, 0.3, 'metal', 0xb8bbbd);
  // red promotional poster
  caja(6.95, 8.05, 0.55, 2.4, 0.2, 0.3, 'liso', 0xc92536);
  aviso('frente', 6.98, 8.02, 1.55, 1.95, 0.185, 'PRIMATÓN', {fondo: 0xc92536, tinta: 0xffffff});
  aviso('frente', 6.98, 8.02, 1.15, 1.5, 0.185, '% al 60%', {fondo: 0xc92536, tinta: 0xf5d33c});
  aviso('frente', 6.98, 8.02, 0.82, 1.1, 0.185, 'de descuento', {fondo: 0xc92536, tinta: 0xffffff});

  // small facade fittings
  caja(1.95, 2.25, 3.2, 3.32, -0.02, 0, 'liso', 0x7f9a90);
  caja(0.08, 0.16, 0, 3.6, -0.08, 0, 'metal', 0xb5b4b1);
  caja(0.22, 0.42, 3.42, 3.56, -0.25, 0, 'liso', 0xf0f0f0);
  caja(0.27, 0.37, 3.45, 3.53, -0.28, -0.25, 'liso', 0x222222);
  caja(11.55, 11.62, 0, 3.6, -0.07, 0, 'metal', 0xbdbbb7);
  caja(11.1, 11.4, 1.35, 1.95, -0.06, 0, 'metal', 0xa9aaa8);
  caja(11.88, W, 0, 3.65, -0.04, 0, 'liso', NEGRO);

  // ---------- big black sign ----------
  const B = 3.65, T = 5.85, zf = -0.5, zp = -0.3;
  caja(0, 12, B, T, zp, 0, 'liso', PANEL);
  caja(0, 0.55, B, T, zf, zp, 'liso', NEGRO);
  caja(11.6, 12, B, T, zf, zp, 'liso', NEGRO);
  // horizontal panel joints
  for (let i = 1; i < 4; i++)
    pano('frente', 0.55, 11.6, B + i * 0.55, B + i * 0.55 + 0.012, zp - 0.006, 'liso', 0x292a2e);
  // irregular top fascia, dipping through the middle
  const perfil = [[0, 6.38], [2.3, 6.32], [4.6, 6.06], [10.8, 6.1], [12, 6.36]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    cuad([xa, T, zf], [xb, T, zf], [xb, yb, zf], [xa, ya, zf], 'liso', NEGRO);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 0], [xa, ya, 0], 'liso', 0x3b3c41);
    cuad([xa, T, 0], [xb, T, 0], [xb, yb, 0], [xa, ya, 0], 'liso', NEGRO);
  }
  cuad([0, T, zf], [12, T, zf], [12, T, zp], [0, T, zp], 'liso', 0x232428);
  cuad([0, T, zf], [0, T, 0], [0, 6.38, 0], [0, 6.38, zf], 'liso', NEGRO);
  cuad([12, T, zf], [12, T, 0], [12, 6.36, 0], [12, 6.36, zf], 'liso', NEGRO);

  // "fv" logo in relief
  const zl = -0.4;
  caja(2.02, 2.37, 4.35, 5.27, zl, zp, 'liso', LETRA);
  caja(1.75, 2.5, 4.95, 5.22, zl, zp, 'liso', LETRA);
  const cx = 2.47, cy = 5.22, R = 0.45, r = 0.17, seg = 12;
  for (let i = 0; i < seg; i++) {
    const a = Math.PI * i / seg, b = Math.PI * (i + 1) / seg;
    const p = (rad, t, z) => [cx + rad * Math.cos(t), cy + rad * Math.sin(t), z];
    cuad(p(r, a, zl), p(R, a, zl), p(R, b, zl), p(r, b, zl), 'liso', LETRA);
    cuad(p(R, a, zl), p(R, b, zl), p(R, b, zp), p(R, a, zp), 'liso', 0xd5d5d3);
    cuad(p(r, a, zl), p(r, b, zl), p(r, b, zp), p(r, a, zp), 'liso', 0xc5c5c3);
  }
  caja(2.64, 2.9, 4.35, 4.5, zl, zp, 'liso', LETRA);
  const pata = (q) => {
    cuad([q[0], 5.13, zl], [q[1], 5.13, zl], [q[2], 4.35, zl], [q[3], 4.35, zl], 'liso', LETRA);
    cuad([q[0], 5.13, zl], [q[3], 4.35, zl], [q[3], 4.35, zp], [q[0], 5.13, zp], 'liso', 0xd0d0ce);
    cuad([q[1], 5.13, zl], [q[2], 4.35, zl], [q[2], 4.35, zp], [q[1], 5.13, zp], 'liso', 0xd0d0ce);
  };
  pata([2.42, 2.7, 2.9, 2.62]);
  pata([2.87, 3.15, 2.92, 2.64]);

  // lettering
  const zt = zp - 0.02, op = {fondo: PANEL, tinta: LETRA};
  aviso('frente', 4.25, 7.0, 5.08, 5.72, zt, 'DISENO', op);
  aviso('frente', 4.45, 6.8, 4.52, 5.08, zt, '· GRES ·', op);
  aviso('frente', 4.4, 6.85, 4.26, 4.5, zt, 'CALIDAD Y CONFIANZA', op);
  aviso('frente', 1.55, 7.4, 3.82, 4.12, zt, 'PISOS | PAREDES | GRIFERIAS | BAÑOS', op);

  // picture panel: bathroom photograph and brands
  const zq = -0.34;
  caja(8.45, 11.4, 3.75, 5.8, zq, zp, 'liso', 0x75695f);
  pano('frente', 8.45, 11.4, 4.95, 5.8, zq - 0.008, 'liso', 0x9b8f83);
  pano('frente', 8.45, 11.4, 4.25, 4.5, zq - 0.008, 'liso', 0x4b4038);
  cuad([8.45, 5.0, zq - 0.014], [8.49, 5.0, zq - 0.014], [9.4, 5.8, zq - 0.014], [9.34, 5.8, zq - 0.014], 'liso', 0xe6e1da);
  cuad([9.15, 4.68, zq - 0.014], [9.8, 4.68, zq - 0.014], [9.65, 4.48, zq - 0.014], [9.3, 4.48, zq - 0.014], 'liso', 0x2c2724);
  cuad([10.1, 4.68, zq - 0.014], [10.75, 4.68, zq - 0.014], [10.6, 4.48, zq - 0.014], [10.25, 4.48, zq - 0.014], 'liso', 0x2c2724);
  pano('frente', 10.0, 10.03, 4.9, 5.8, zq - 0.014, 'liso', 0x3a332e);
  pano('frente', 10.9, 11.1, 4.5, 4.9, zq - 0.014, 'liso', 0xc0a98c);
  aviso('frente', 8.47, 9.0, 3.78, 4.25, zq - 0.02, 'α', {fondo: 0xd8322f, tinta: 0xffffff});
  aviso('frente', 9.45, 11.35, 3.78, 4.25, zq - 0.02, 'PORCELANITE', {fondo: 0xf3f4f6, tinta: 0x24416e});

  // ---------- right side: white wall with framed relief and signs ----------
  for (let i = 0; i < 5; i++) {
    const a = 0.6 + i * 7.6, b = a + 7.0;
    caja(W, 12, 5.35, 5.45, a, b, 'liso', 0xdfe0e2);
    caja(W, 12, 0, 5.35, a, a + 0.12, 'liso', 0xdfe0e2);
    caja(W, 12, 0, 5.35, b - 0.12, b, 'liso', 0xdfe0e2);
  }
  aviso('der', 2.6, 5.0, 3.85, 4.5, W + 0.02, 'BODEGA Y OFICINAS', {fondo: 0xf4f4f2, tinta: 0x2a2a2c});
  aviso('der', 2.6, 5.0, 3.5, 3.83, W + 0.02, 'ARRIENDO', {fondo: 0xd9473f, tinta: 0xffffff});
  aviso('der', 2.6, 5.0, 3.15, 3.48, W + 0.02, '311 567 3846', {fondo: 0xf4f4f2, tinta: 0x2a2a2c});

  // ---------- back (inferred): service door and high windows ----------
  pano('fondo', 1.2, 4.2, 0, 3.0, D - 0.001 + 0.001, 'metal', 0x7f8587);
  rejilla(5.2, 11.2, 3.4, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07 + 0.01, {vidrio: 0x5f6d72, marco: 0xd8d9da, saliente: 0.06, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
}
