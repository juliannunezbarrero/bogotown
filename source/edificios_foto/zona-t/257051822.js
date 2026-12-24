export const medidas = { ancho: 13.1, fondo: 18.2, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, D = 18.2;
  const BLANCO = 0xecebea, PANEL = 0xdedddc, NERVIO = 0xf0efee, GRIS = 0xc9c9c7;
  const NAVY = 0x1b2438, ROJO = 0xa3283b, MENTA = 0xe2ece8;
  const VID = 0x35434a, MARCO = 0xc4c7c8;
  const R = 0.8; // recess depth

  // ---------- Main massing ----------
  caja(0, W, 0, 9.0, R, D, 'liso', BLANCO);
  techo(0.2, W - 0.2, R, D - 0.2, 9.02, 'concreto', 0xa9a8a4);
  // roof parapets
  caja(0, 0.2, 9.0, 9.4, R, D, 'liso', BLANCO);
  caja(W - 0.2, W, 9.0, 9.4, R, D, 'liso', BLANCO);
  caja(0.2, W - 0.2, 9.0, 9.4, D - 0.2, D, 'liso', BLANCO);

  // ---------- Projecting white frame ----------
  caja(0, 1.0, 0, 9.6, 0, R, 'liso', BLANCO);
  caja(12.5, W, 0, 9.6, 0, R, 'liso', BLANCO);
  caja(1.0, 12.5, 8.85, 9.6, 0, R, 'liso', BLANCO);
  caja(1.0, 12.5, 3.0, 4.15, 0, R, 'liso', BLANCO);
  caja(0, W, 9.6, 9.65, 0, R, 'metal', 0xb9bbbc);
  // ground floor piers
  caja(5.3, 5.75, 0, 3.0, 0, R, 'liso', BLANCO);
  caja(7.9, 8.4, 0, 3.0, 0, R, 'liso', BLANCO);

  // ---------- Upper recess: ribbed white cladding ----------
  pano('frente', 1.0, 12.5, 4.15, 8.85, R - 0.01, 'liso', PANEL);
  const n = 56, paso = 11.5 / n;
  for (let i = 0; i < n; i++) {
    const x = 1.0 + (i + 0.25) * paso;
    caja(x, x + paso * 0.5, 4.15, 8.85, R - 0.07, R, 'liso', NERVIO);
  }
  // shadow gap below the top beam
  caja(1.0, 12.5, 8.74, 8.85, R - 0.12, R, 'metal', 0x8d9092);

  // ---------- Brand stripes: faceted vertical tubes ----------
  function tubo(x0, x1, y0, y1, zb, zf, color) {
    const w = x1 - x0;
    const p = [
      [x0, zb],
      [x0 + w * 0.08, zb + (zf - zb) * 0.6],
      [x0 + w * 0.3, zf],
      [x0 + w * 0.7, zf],
      [x0 + w * 0.92, zb + (zf - zb) * 0.6],
      [x1, zb]
    ];
    for (let i = 0; i < 5; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', color);
    }
  }
  const franjas = [
    [1.9, 2.27, NAVY], [2.29, 2.7, ROJO], [2.72, 3.1, MENTA], [3.12, 3.62, NAVY]
  ];
  for (const f of franjas) {
    tubo(f[0], f[1], 4.15, 8.85, R, 0.38, f[2]);
    tubo(f[0], f[1], 0.18, 3.0, 0.32, 0.08, f[2]);
  }

  // ---------- Metal lattice at the foot of the recess ----------
  caja(3.8, 7.6, 4.15, 4.2, 0.4, 0.46, 'metal', 0xb5b7b8);
  caja(3.8, 7.6, 4.45, 4.5, 0.4, 0.46, 'metal', 0xb5b7b8);
  for (let i = 0; i < 13; i++) {
    const x = 3.8 + i * 0.29;
    cuad([x, 4.17, 0.42], [x + 0.05, 4.17, 0.42], [x + 0.25, 4.48, 0.42], [x + 0.2, 4.48, 0.42], 'metal', 0xc6c8c9);
  }
  caja(3.8, 3.84, 4.15, 4.5, 0.4, R, 'metal', 0xb5b7b8);
  caja(7.56, 7.6, 4.15, 4.5, 0.4, R, 'metal', 0xb5b7b8);

  // ---------- Three-dimensional lettering ----------
  const zb = R - 0.05, zf = 0.55;
  function trazo(xa, ya, xb, yb, g) {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    const c = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([c[0][0], c[0][1], zf], [c[1][0], c[1][1], zf], [c[2][0], c[2][1], zf], [c[3][0], c[3][1], zf], 'liso', 0x20283a);
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x555c68);
    }
  }
  const O = [[0.3, 0], [0.7, 0], [1, 0.3], [1, 0.7], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3]];
  const oes = [];
  for (let i = 0; i < 8; i++) {
    const a = O[i], b = O[(i + 1) % 8];
    oes.push([a[0], a[1], b[0], b[1]]);
  }
  const letras = {
    T: [[0, 1, 1, 1], [0.5, 0, 0.5, 1]],
    O: oes,
    M: [[0, 0, 0.1, 1], [0.1, 1, 0.5, 0.15], [0.5, 0.15, 0.9, 1], [0.9, 1, 1, 0]],
    Y: [[0, 1, 0.5, 0.45], [1, 1, 0.5, 0.45], [0.5, 0, 0.5, 0.45]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    I: [[0.5, 0, 0.5, 1]],
    L: [[0, 0, 0, 1], [0, 0, 1, 0]],
    F: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.52, 0.85, 0.52]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.85, 0.5], [0, 0, 1, 0]],
    G: [[0.95, 0.85, 0.7, 1], [0.7, 1, 0.3, 1], [0.3, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.3, 0], [0.3, 0, 1, 0.05], [1, 0.05, 1, 0.45], [1, 0.45, 0.6, 0.45]],
    R: [[0, 0, 0, 1], [0, 1, 0.8, 1], [0.8, 1, 1, 0.75], [1, 0.75, 0.8, 0.48], [0.8, 0.48, 0, 0.48], [0.5, 0.48, 1, 0]]
  };
  function letra(ch, x, w, y, h) {
    for (const s of letras[ch]) trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, 0.095);
  }
  const ly = 6.5, lh = 0.42;
  const tommy = [['T', 4.25, 0.42], ['O', 4.88, 0.46], ['M', 5.57, 0.5], ['M', 6.31, 0.5], ['Y', 7.03, 0.46]];
  for (const l of tommy) letra(l[0], l[1], l[2], ly, lh);
  const hil = [['H', 8.75, 0.36], ['I', 9.17, 0.2], ['L', 9.48, 0.28], ['F', 9.89, 0.28], ['I', 10.22, 0.2], ['G', 10.53, 0.37], ['E', 11.06, 0.28], ['R', 11.5, 0.34]];
  for (const l of hil) letra(l[0], l[1], l[2], ly, lh);

  // flag logo
  caja(7.74, 8.46, 6.47, 6.95, 0.53, R, 'liso', NAVY);
  pano('frente', 7.77, 8.1, 6.56, 6.86, 0.52, 'liso', 0xf4f4f4);
  pano('frente', 8.1, 8.43, 6.56, 6.86, 0.52, 'liso', 0xc0242f);

  // ---------- Shop windows ----------
  caja(1.0, 5.3, 0, 3.0, 0.34, R, 'liso', 0x3a3d3f);
  caja(8.4, 12.5, 0, 3.0, 0.34, R, 'liso', 0x3a3d3f);
  caja(1.0, 5.3, 0, 0.18, 0.05, 0.34, 'liso', BLANCO);
  caja(8.4, 12.5, 0, 0.18, 0.05, 0.34, 'liso', BLANCO);
  ventana('frente', 1.0, 5.3, 0.18, 3.0, 0.32, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  ventana('frente', 8.4, 12.5, 0.18, 3.0, 0.32, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  // green marble display plinths
  pano('frente', 3.64, 5.25, 0.23, 0.46, 0.3, 'liso', 0x4c6a5c);
  pano('frente', 8.45, 12.45, 0.23, 0.46, 0.3, 'liso', 0x4c6a5c);

  // ---------- Recessed entrance ----------
  caja(5.75, 7.9, 0, 0.06, 0.02, R, 'concreto', 0xb9b3ab);
  ventana('frente', 5.75, 6.55, 0.06, 2.85, R - 0.02, {vidrio: 0x5d6b70, marco: 0xd5d7d8, grosor: 0.07, saliente: 0.05});
  ventana('frente', 6.55, 7.9, 0.06, 2.85, R - 0.02, {vidrio: 0x2f3538, marco: 0xd5d7d8, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  caja(6.4, 6.44, 0.7, 2.0, R - 0.12, R, 'metal', 0xd0d2d3);
  caja(5.75, 7.9, 2.85, 3.0, R - 0.12, R, 'liso', BLANCO);
  // slim red security post at the left jamb and intercom on the right pier
  caja(5.75, 5.8, 0.06, 2.85, 0.12, 0.2, 'liso', 0x8f2633);
  caja(8.08, 8.24, 1.25, 1.47, -0.03, 0, 'metal', 0x3b3e41);

  // ---------- Set-back rooftop volumes ----------
  caja(0.2, 4.8, 9.0, 11.3, 7.0, D - 0.4, 'liso', GRIS);
  caja(0.2, 4.8, 11.3, 11.4, 6.95, D - 0.4, 'liso', 0xdad9d6);
  caja(4.8, W - 0.5, 9.0, 10.6, 8.5, D - 0.4, 'liso', 0xd2d1ce);
  techo(4.8, W - 0.5, 8.5, D - 0.4, 10.62, 'concreto', 0xa5a4a0);
  ventana('frente', 6.0, 7.6, 9.4, 10.2, 8.5, {vidrio: VID, marco: 0x9a9d9e, nx: 2, ny: 1});
  // air conditioning units
  for (let i = 0; i < 2; i++) {
    const x = 6.4 + i * 2.2;
    caja(x, x + 1.3, 9.0, 9.7, 5.2, 6.2, 'metal', 0xb4b7b8);
    pano('frente', x + 0.15, x + 1.15, 9.1, 9.6, 5.19, 'metal', 0x6d7173);
  }
  // rooftop floodlight posts
  for (const x of [4.3, 11.3]) {
    caja(x, x + 0.07, 9.0, 11.1, 3.0, 3.07, 'metal', 0x4a4d50);
    caja(x, x + 0.45, 11.05, 11.15, 2.95, 3.12, 'metal', 0x4a4d50);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(1.0, 12.1, 4.9, 6.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x9a9d9e, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.2});
  ventana('fondo', 7.5, 10.5, 1.3, 2.6, D, {vidrio: VID, marco: 0x9a9d9e, nx: 3, ny: 1});
  caja(2.2, 4.4, 0, 2.6, D - 0.05, D, 'metal', 0x85898b);
  pano('fondo', 2.3, 4.3, 0.05, 2.5, D, 'metal', 0x74787a);
}
