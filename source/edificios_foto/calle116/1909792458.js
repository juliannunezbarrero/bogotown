export const medidas = { ancho: 14.3, fondo: 3.0, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x213f94, AZUL2 = 0x1b3580, OSC = 0x14234f, CLARO = 0x2c55bd;
  const BEIGE = 0x857b69, MARCO = 0x4a443c, VID = 0x2b3640, GRIS = 0x8d8f90, CORT = 0x9a9d9f;

  // vertical prism with a 4-point plan
  const prisma = (p, y0, y1, mat, col, colTop) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, colTop);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };

  // ---------- Ground floor ----------
  const F = 0.7;
  caja(2.08, 14.2, 0, 3.7, F, 2.9, 'liso', AZUL2);
  prisma([[0.1, 1.96], [2.08, 0.72], [2.08, 2.9], [0.1, 2.88]], 0, 3.7, 'liso', AZUL2, GRIS);
  caja(2.1, 14.2, 0, 0.3, F - 0.05, F, 'concreto', 0x6d7072);

  // shopfronts
  ventana('frente', 2.4, 4.9, 0.35, 2.55, F, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 5.2, 7.7, 0.35, 2.55, F, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 8.0, 9.1, 0.05, 2.55, F, {vidrio: VID, marco: GRIS, nx: 2, ny: 1, saliente: 0.09});
  ventana('frente', 9.4, 11.2, 0.35, 2.55, F, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  // roller shutter
  caja(11.5, 13.9, 0, 2.55, F - 0.06, F, 'metal', CORT);
  for (let i = 1; i < 12; i++) caja(11.5, 13.9, i * 0.21, i * 0.21 + 0.03, F - 0.09, F - 0.06, 'metal', 0x73777a);

  // sign band under the canopy
  caja(2.3, 14.1, 2.68, 3.25, F - 0.1, F, 'liso', OSC);
  aviso('frente', 2.5, 7.7, 2.73, 3.2, F - 0.12, 'COMPRAVENTA DE CARROS', {fondo: OSC, tinta: 0xe3c53c});
  aviso('frente', 8.0, 13.9, 2.73, 3.2, F - 0.12, 'EL MEJOR PRECIO DEL MERCADO', {fondo: OSC, tinta: 0xe3c53c});

  // ---------- Long blue canopy ----------
  caja(3.2, 14.2, 3.3, 3.72, -0.9, F, 'liso', AZUL);
  prisma([[0.1, 1.98], [3.2, 0.03], [3.2, 2.0], [0.1, 2.4]], 3.3, 3.74, 'liso', AZUL, CLARO);
  inclinado(3.2, 14.2, 3.73, -0.9, 4.05, F, 'metal', CLARO);
  for (const x of [3.2, 14.2])
    cuad([x, 3.7, -0.9], [x, 3.7, F], [x, 4.05, F], [x, 3.73, -0.9], 'liso', AZUL);
  caja(3.2, 14.2, 3.64, 3.74, -0.96, -0.9, 'metal', CLARO);
  caja(3.2, 14.2, 3.28, 3.36, -0.94, -0.9, 'metal', OSC);
  // roof seams
  for (let i = 1; i < 11; i++) {
    const x = 3.2 + i;
    cuad([x, 3.75, -0.9], [x + 0.05, 3.75, -0.9], [x + 0.05, 4.07, F], [x, 4.07, F], 'metal', AZUL2);
  }
  // slim posts
  for (let i = 0; i < 5; i++) {
    const x = 3.3 + i * 2.68;
    caja(x, x + 0.11, 0, 3.32, -0.8, -0.69, 'metal', AZUL2);
    caja(x - 0.07, x + 0.18, 0, 0.06, -0.87, -0.62, 'metal', OSC);
  }

  // ---------- Upper storey: main box ----------
  caja(3.1, 10.2, 3.7, 7.2, F, 2.9, 'liso', AZUL);
  // parapet and roof
  caja(3.05, 10.25, 7.2, 7.35, F - 0.05, F + 0.13, 'liso', AZUL2);
  caja(3.05, 10.25, 7.2, 7.35, 2.75, 2.9, 'liso', AZUL2);
  caja(3.05, 3.22, 7.2, 7.35, F + 0.13, 2.75, 'liso', AZUL2);
  caja(10.08, 10.25, 7.2, 7.35, F + 0.13, 2.75, 'liso', AZUL2);
  techo(3.22, 10.08, F + 0.13, 2.75, 7.215, 'concreto', GRIS);

  // large shuttered beige window
  ventana('frente', 3.6, 7.4, 4.12, 6.02, F, {vidrio: BEIGE, marco: MARCO, grosor: 0.08, nx: 4, ny: 1});
  caja(3.5, 7.5, 4.02, 4.12, F - 0.1, F, 'liso', AZUL2);
  // small high window at the right
  ventana('frente', 7.75, 8.8, 5.85, 6.22, F, {vidrio: VID, marco: OSC, grosor: 0.05, nx: 3, ny: 1});

  // ---------- Upper storey: receding right wing ----------
  const X0 = 10.2, X1 = 13.8, Z1 = 2.6, m = (Z1 - F) / (X1 - X0);
  prisma([[X0, F], [X1, Z1], [X1, 2.9], [X0, 2.9]], 3.7, 6.9, 'liso', AZUL2, GRIS);
  const L = Math.sqrt(1 + m * m), nxx = m / L, nzz = -1 / L;
  const obl = (a, b, y0, y1, d, mat, col) => {
    const q = (x, y) => [x + nxx * d, y, F + (x - X0) * m + nzz * d];
    cuad(q(a, y0), q(b, y0), q(b, y1), q(a, y1), mat, col);
  };
  obl(X0 + 0.03, X1, 6.72, 6.9, 0.03, 'liso', CLARO);
  for (let i = 0; i < 4; i++) {
    const a = 10.5 + i * 0.8;
    obl(a, a + 0.64, 4.5, 6.15, 0.02, 'metal', OSC);
    obl(a + 0.06, a + 0.3, 4.57, 6.08, 0.035, 'vidrio', VID);
    obl(a + 0.34, a + 0.58, 4.57, 6.08, 0.035, 'vidrio', VID);
  }

  // ---------- Left side ----------
  ventana('izq', 1.2, 2.4, 4.7, 5.9, 3.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});

  // ---------- Back ----------
  rejilla(3.6, 9.8, 4.5, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 2.9, {vidrio: VID, marco: OSC, nx: 2, ny: 1, saliente: 0.02});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 11.5, 12.5, 0, 2.2, 2.92, 'metal', GRIS);

  // roof equipment on the main box
  caja(8.4, 9.2, 7.2, 7.34, 1.5, 2.2, 'metal', CORT);
}
