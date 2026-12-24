export const medidas = { ancho: 20.2, fondo: 30.8, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, BLANCO2 = 0xd6d8da, GRIS = 0x9a9c9e, OSC = 0x2c3034;
  const ALU = 0xb9bdc2, PORTON = 0x7f8a99, PORTON2 = 0x8c97a6, CUB = 0x8d8d8a;

  // vertical prism from 4 plan points
  const prisma = (p, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', colTecho);
  };

  // ---------- MASSING ----------
  const ZP = 1.3; // recessed ground floor wall
  prisma([[1.13, ZP], [11.12, ZP], [11.41, 13], [1.37, 13]], 0, 5.75, 'liso', BLANCO, CUB);
  prisma([[1.37, 13], [11.41, 13], [11.58, 20.28], [1.5, 20.28]], 0, 3.2, 'liso', BLANCO2, CUB);
  prisma([[0.03, 20.25], [11.6, 20.32], [12.58, 27.2], [0.21, 27.2]], 0, 3.4, 'liso', BLANCO2, CUB);
  prisma([[11.62, 20.35], [18.58, 20.52], [20.12, 30.6], [12.98, 30.6]], 0, 3.2, 'liso', BLANCO2, CUB);

  // ---------- UPPER FLOOR FRAME ----------
  caja(1.13, 11.1, 2.85, 5.75, 0.5, ZP, 'liso', GRIS);
  caja(1.1, 11.1, 2.83, 3.22, 0, 0.5, 'liso', BLANCO);
  caja(1.1, 11.1, 5.47, 6.0, 0, 0.5, 'liso', BLANCO);
  caja(1.1, 1.35, 3.22, 5.47, 0, 0.5, 'liso', BLANCO);
  caja(10.65, 11.1, 0, 5.47, 0, 0.5, 'liso', BLANCO);
  caja(10.65, 11.1, 0, 2.85, 0.5, ZP, 'liso', BLANCO);
  // fine panel joints of the right pier
  pano('frente', 10.65, 11.1, 5.455, 5.475, -0.006, 'liso', 0xa9acaf);
  pano('frente', 10.65, 11.1, 2.83, 2.85, -0.006, 'liso', 0xa9acaf);
  pano('frente', 10.64, 10.655, 2.83, 6.0, -0.006, 'liso', 0xb4b7ba);

  // glazing behind the louvres
  rejilla(1.4, 10.6, 3.27, 5.42, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {
      vidrio: [0x4b555c, 0x59636a, 0x757d83, 0x3c454c, 0x414a51, 0x4a5259][i],
      marco: 0x74797d, nx: 2, ny: 1
    });
  }, {margenX: 0.06, margenY: 0.03});

  // supports and horizontal aluminium louvres
  for (const x of [2.3, 4.15, 6.0, 7.8, 9.65]) caja(x - 0.03, x + 0.03, 3.22, 5.47, 0.2, 0.28, 'metal', 0x6f7479);
  const NL = 15, paso = 2.25 / NL;
  for (let i = 0; i < NL; i++) {
    const y = 3.22 + (i + 0.5) * paso;
    caja(1.35, 5.99, y - 0.043, y + 0.043, 0.06, 0.2, 'metal', ALU);
    caja(6.01, 10.65, y - 0.043, y + 0.043, 0.06, 0.2, 'metal', ALU);
  }

  // ---------- GROUND FLOOR ----------
  // left wall
  caja(1.13, 2.0, 0, 2.85, 0.95, ZP, 'liso', BLANCO);
  // glazed entrance: two leaves with white post
  caja(2.0, 3.45, 0, 0.08, 1.1, ZP, 'concreto', 0x9d9a92);
  ventana('frente', 2.05, 2.65, 0.08, 2.65, ZP, {vidrio: 0x6f8580, marco: 0x9ba19f, nx: 1, ny: 1});
  caja(2.65, 2.88, 0.08, 2.85, 1.15, ZP, 'liso', BLANCO);
  ventana('frente', 2.88, 3.42, 0.08, 2.65, ZP, {vidrio: 0x5f7672, marco: 0x8d9492, nx: 1, ny: 1});
  caja(2.95, 2.98, 0.8, 1.6, 1.18, 1.25, 'metal', 0xc9ccce);
  caja(2.95, 2.98, 1.15, 1.22, 1.24, ZP, 'metal', 0xc9ccce);
  // white flush service door
  caja(3.48, 4.18, 0, 2.75, 1.22, ZP, 'liso', 0xeceded);
  pano('frente', 4.12, 4.135, 0, 2.75, 1.214, 'liso', 0x9fa3a6);
  caja(3.92, 4.04, 1.2, 1.42, 1.17, 1.22, 'liso', 0xc4c7c9);
  // window with security lattice
  ventana('frente', 4.35, 5.88, 1.55, 2.62, ZP, {vidrio: 0x8a9b9d, marco: 0xaeb3b5, nx: 7, ny: 4});
  ventana('frente', 5.88, 6.28, 1.55, 2.62, ZP, {vidrio: 0x74868a, marco: 0xaeb3b5});
  caja(4.3, 6.33, 1.48, 1.55, 1.2, ZP, 'liso', BLANCO2);
  aviso('frente', 4.48, 4.68, 2.38, 2.58, 1.19, '!', {fondo: 0xd9b64a, tinta: 0x5a3a14});
  caja(4.48, 4.68, 2.38, 2.58, 1.195, ZP, 'liso', 0xd9b64a);

  // rubble stone pier
  caja(6.6, 7.4, 0, 2.85, 1.2, ZP, 'concreto', 0x6f624e);
  const piedra = [0xb79d72, 0xa58c66, 0xc4ad82, 0x94805f, 0xb0a084, 0xa89472, 0x7d7466];
  let y = 0.02;
  for (let r = 0; r < 11; r++) {
    const h = 0.215 + 0.05 * ((r * 3) % 4) / 3;
    const c1 = 6.6 + 0.2 + 0.05 * ((r * 5) % 4);
    const c2 = c1 + 0.2 + 0.05 * ((r * 7) % 3);
    const xs = [6.61, c1, c2, 7.39];
    for (let k = 0; k < 3; k++) {
      const s = 0.025 * ((r + k * 2) % 3);
      const top = Math.min(y + h - 0.02 + s * 0.3, 2.83);
      caja(xs[k] + 0.01, xs[k + 1] - 0.01, y, top, 1.15 - s * 0.6, 1.2, 'concreto', piedra[(r * 3 + k * 5) % 7]);
    }
    y += h + 0.012;
  }

  // garage door
  caja(7.4, 7.5, 0, 2.85, 1.12, ZP, 'liso', BLANCO);
  caja(7.5, 7.6, 0, 2.7, 1.15, ZP, 'metal', PORTON);
  caja(10.55, 10.65, 0, 2.7, 1.15, ZP, 'metal', PORTON);
  caja(7.6, 10.55, 2.62, 2.7, 1.15, ZP, 'metal', PORTON);
  caja(7.6, 10.55, 0, 2.4, 1.22, ZP, 'metal', PORTON);
  pano('frente', 7.6, 10.55, 2.4, 2.62, 1.28, 'vidrio', 0x20252a);
  for (let i = 1; i < 12; i++) {
    const x = 7.6 + i * 2.95 / 12;
    caja(x - 0.015, x + 0.015, 2.4, 2.62, 1.2, ZP, 'metal', PORTON);
  }
  caja(7.6, 10.55, 2.5, 2.52, 1.21, ZP, 'metal', PORTON);
  rejilla(7.62, 10.53, 0.04, 2.38, 4, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.215, 'liso', 0x616c7b);
    caja(a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, 1.19, 1.22, 'metal', PORTON2);
  }, {margenX: 0.07, margenY: 0.07});
  for (let j = 1; j < 4; j++) pano('frente', 7.6, 10.55, 0.04 + j * 0.585 - 0.008, 0.04 + j * 0.585 + 0.008, 1.214, 'liso', 0x5a6472);

  // no-parking sign
  caja(8.86, 9.28, 2.3, 2.72, 1.1, 1.22, 'liso', 0xe9e4d8);
  aviso('frente', 8.93, 9.21, 2.45, 2.71, 1.094, 'P', {fondo: 0xe9e4d8, tinta: 0xb3262b});
  aviso('frente', 8.88, 9.26, 2.31, 2.44, 1.094, 'PROHIBIDO PARQUEAR', {fondo: 0xe9e4d8, tinta: 0x7a2023});

  // soffit lamps
  caja(8.95, 9.15, 2.74, 2.85, 0.75, 0.95, 'metal', 0x55585b);
  caja(5.0, 5.2, 2.74, 2.85, 0.75, 0.95, 'metal', 0x55585b);

  // ---------- ROOF ----------
  caja(10.98, 11.1, 5.7, 6.0, 0.5, 12.9, 'liso', BLANCO);
  caja(1.38, 1.5, 5.7, 6.0, 0.5, 12.9, 'liso', BLANCO);
  caja(1.38, 11.1, 5.7, 6.0, 12.8, 12.98, 'liso', BLANCO);
  // red brick roof shaft
  caja(6.2, 7.2, 5.7, 7.4, 4, 5.4, 'ladrillo', 0x92484a);
  caja(6.14, 7.26, 7.4, 7.52, 3.94, 5.46, 'concreto', 0x6b4340);
  caja(6.3, 6.33, 7.5, 8.8, 4.3, 4.33, 'metal', 0x6a6d70);
  caja(6.18, 6.45, 8.45, 8.47, 4.305, 4.325, 'metal', 0x6a6d70);
  // skylights
  caja(3, 4.6, 5.7, 5.92, 7, 8.6, 'metal', GRIS);
  techo(3.08, 4.52, 7.08, 8.52, 5.93, 'vidrio', 0x7d8f98);
  caja(5, 7, 3.15, 3.4, 15.5, 17.5, 'metal', GRIS);
  techo(5.08, 6.92, 15.58, 17.42, 3.41, 'vidrio', 0x7d8f98);

  // ---------- BACK (inferred) ----------
  rejilla(1.8, 11.0, 3.8, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13, {vidrio: 0x56636b, marco: 0xc4c7c9, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(1.0, 12.0, 1.0, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.2, {vidrio: 0x56636b, marco: 0xc4c7c9, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  rejilla(13.4, 19.7, 1.0, 2.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.6, {vidrio: 0x56636b, marco: 0xc4c7c9, nx: 2});
  }, {margenX: 0.6, margenY: 0});
}
