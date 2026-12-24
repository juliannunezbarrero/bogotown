export const medidas = { ancho: 13.2, fondo: 32.5, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f918c, GRIS2 = 0x7d7f7b, VERDE = 0x1f6b35, VERDE2 = 0x2a8a45;
  const BLANCO = 0xe6e7e6, BLANCO2 = 0xd3d4d2, TEJA = 0x9a5f47, TEJA2 = 0x84503c;
  const ZINC = 0xa3a6a6, ZINC2 = 0x8b8f90, NEGRO = 0x24262a, VID = 0x55707a, MARCO = 0xb4babb;
  const D = 32.5, X = 9.3, W = 13.2, F = 0.3;

  // ---------- main volumes ----------
  caja(0, X, 0, 4.9, F, 20, 'liso', BLANCO2);
  caja(X, W, 0, 4.7, F, 20, 'liso', BLANCO);
  caja(0, W, 0, 4.2, 20, D, 'concreto', 0xc9c7c0);

  // ---------- pitched roofs ----------
  function gable(x0, x1, z0, zr, z1, yb, ye, yr, mat, col, colWall) {
    inclinado(x0, x1, ye, z0, yr, zr, mat, col);
    inclinado(x0, x1, ye, z1, yr, zr, mat, col);
    for (const x of [x0, x1]) {
      cuad([x, yb, z0], [x, yb, zr], [x, yr, zr], [x, ye, z0], 'liso', colWall);
      cuad([x, yb, zr], [x, yb, z1], [x, ye, z1], [x, yr, zr], 'liso', colWall);
    }
    pano('frente', x0, x1, yb, ye, z0, 'liso', colWall);
    pano('fondo', x0, x1, yb, ye, z1, 'liso', colWall);
  }
  function ribs(x0, x1, z0, zr, z1, ye, yr, paso, ancho, mat, col) {
    const n = Math.floor((x1 - x0) / paso);
    for (let i = 0; i < n; i++) {
      const a = x0 + (i + 0.5) * paso - ancho / 2;
      inclinado(a, a + ancho, ye + 0.03, z0, yr + 0.03, zr, mat, col);
      inclinado(a, a + ancho, ye + 0.03, z1, yr + 0.03, zr, mat, col);
    }
  }
  // clay tile roof behind the pharmacy parapet
  gable(0, X, 0.5, 7, 20, 4.88, 5.0, 6.2, 'liso', TEJA, BLANCO2);
  ribs(0, X, 0.5, 7, 20, 5.0, 6.2, 0.4, 0.17, 'liso', TEJA2);
  caja(0, X, 6.12, 6.3, 6.88, 7.12, 'liso', TEJA2);
  // corrugated metal roof over Apolo's Men
  gable(X, W, 0.5, 6, 20, 4.68, 4.95, 5.85, 'metal', ZINC, BLANCO);
  ribs(X, W, 0.5, 6, 20, 4.95, 5.85, 0.35, 0.14, 'metal', ZINC2);
  caja(X, W, 5.76, 5.93, 5.88, 6.12, 'metal', 0x54585a);
  // rear volume
  gable(0, W, 20, 26, D, 4.18, 4.3, 5.1, 'metal', ZINC, BLANCO2);
  ribs(0, W, 20, 26, D, 4.3, 5.1, 0.6, 0.12, 'metal', ZINC2);

  // ---------- CRUZ VERDE FACADE ----------
  // grey panelled fascia / parapet
  caja(0, 5.55, 4.05, 5.35, 0, 0.5, 'liso', GRIS);
  caja(6.0, X, 4.05, 5.35, 0, 0.5, 'liso', GRIS);
  caja(0, 5.55, 5.35, 5.41, -0.03, 0.53, 'metal', GRIS2);
  caja(6.0, X, 5.35, 5.41, -0.03, 0.53, 'metal', GRIS2);
  for (const x of [1.85, 3.7, 7.65]) caja(x - 0.01, x + 0.01, 4.07, 5.33, -0.01, 0.02, 'liso', GRIS2);
  // green band and pillar
  caja(0, 5.55, 3.72, 4.05, -0.08, F, 'liso', VERDE);
  caja(6.0, X, 3.72, 4.05, -0.08, F, 'liso', VERDE);
  caja(5.55, 6.0, 0, 5.5, -0.1, 0.5, 'liso', VERDE);
  // white edges and plinth
  caja(0, 0.2, 0, 3.72, 0, F, 'liso', BLANCO);
  caja(9.2, X, 0, 3.72, 0, F, 'liso', BLANCO);
  caja(0.2, 4.2, 0, 0.12, 0.1, F, 'concreto', 0x77797a);
  caja(6.0, 9.2, 0, 0.12, 0.1, F, 'concreto', 0x77797a);

  // left shop window
  ventana('frente', 0.2, 4.2, 0.12, 3.72, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
  // entrance: sliding glass doors and transom
  caja(4.2, 4.28, 0, 3.72, 0.12, F, 'metal', MARCO);
  ventana('frente', 4.28, 5.55, 0, 2.5, F, {vidrio: 0x33454b, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 4.28, 5.55, 2.5, 3.72, F, {vidrio: 0x3f555c, marco: MARCO, grosor: 0.06});
  // right shop window
  ventana('frente', 6.0, 7.9, 0.12, 3.72, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 7.9, 9.2, 0.12, 3.72, F, {vidrio: VID, marco: MARCO, grosor: 0.06});

  // promotional posters on the left window
  const promos = [
    [1.2, 1.95, 0x14603c, 'SUPER'],
    [2.12, 2.98, 0xa82038, 'SUPER'],
    [3.15, 3.95, 0x2f93a0, 'SUPER']
  ];
  const num = ['30', '30', '20'];
  promos.forEach((p, i) => {
    caja(p[0], p[1], 1.55, 2.7, 0.22, F, 'liso', p[2]);
    aviso('frente', p[0] + 0.05, p[1] - 0.05, 2.3, 2.62, 0.21, p[3], {fondo: p[2], tinta: 0xffffff});
    aviso('frente', p[0] + 0.05, p[1] - 0.05, 1.72, 2.28, 0.21, num[i], {fondo: p[2], tinta: 0xffffff});
  });
  // tall lilac poster
  caja(7.98, 9.12, 0.45, 3.62, 0.22, F, 'liso', 0xbcb4dc);
  pano('frente', 7.98, 9.12, 0.45, 0.8, 0.21, 'liso', 0x5a3f92);
  aviso('frente', 8.05, 9.05, 3.1, 3.5, 0.21, 'CRUZ VERDE', {fondo: 0xbcb4dc, tinta: 0x4d3a86});
  pano('frente', 8.12, 8.6, 1.5, 2.3, 0.21, 'liso', 0xe3b44d);
  for (let i = 0; i < 3; i++) pano('frente', 8.12, 8.85, 2.5 + i * 0.18, 2.58 + i * 0.18, 0.21, 'liso', 0xf2eff8);
  pano('frente', 8.7, 9.02, 0.8, 1.75, 0.21, 'liso', 0xa32c4c);
  pano('frente', 8.76, 8.96, 1.75, 2.05, 0.21, 'liso', 0x6b4030);
  // small green poster beside the pillar
  caja(6.12, 6.6, 0.4, 2.4, 0.22, F, 'liso', VERDE2);

  // main sign, yellow underline and cross
  aviso('frente', 1.0, 2.2, 4.97, 5.14, -0.02, 'DROGUERÍAS', {fondo: GRIS, tinta: 0xffffff});
  aviso('frente', 0.95, 3.5, 4.4, 4.97, -0.02, 'Cruz Verde', {fondo: GRIS, tinta: 0xffffff});
  caja(1.0, 3.45, 4.22, 4.35, -0.08, 0.02, 'liso', 0xe0a22c);
  caja(3.98, 4.3, 4.2, 5.2, -0.12, 0.02, 'liso', VERDE2);
  caja(3.66, 3.98, 4.54, 4.86, -0.12, 0.02, 'liso', VERDE2);
  caja(4.3, 4.62, 4.54, 4.86, -0.12, 0.02, 'liso', VERDE2);

  // ---------- APOLO'S MEN FACADE ----------
  caja(X, 9.5, 0, 2.78, 0, F, 'liso', BLANCO);
  caja(11.25, 11.5, 0, 2.78, 0, F, 'liso', BLANCO);
  caja(12.45, W, 0, 3.1, 0, F, 'liso', BLANCO);
  caja(X, 11.5, 2.78, 3.1, 0, F, 'liso', BLANCO);
  caja(X, W, 3.1, 4.95, 0, 0.5, 'liso', BLANCO);
  // stepped parapet: higher on the left
  caja(X, 11.5, 4.95, 5.45, 0, 0.5, 'liso', BLANCO);
  caja(X, 11.5, 5.45, 5.5, -0.03, 0.53, 'liso', BLANCO2);
  caja(11.5, W, 4.95, 5.0, -0.06, 0.53, 'liso', BLANCO2);
  caja(12.98, W, 4.95, 5.3, 0, 6, 'liso', BLANCO);

  // roller shutter
  caja(9.5, 11.25, 0, 2.78, 0.2, F, 'metal', NEGRO);
  for (let i = 0; i < 17; i++) {
    const y = 0.1 + i * 0.155;
    caja(9.54, 11.21, y, y + 0.09, 0.16, 0.21, 'metal', 0x373a3e);
  }
  caja(9.5, 11.25, 0, 0.08, 0.13, 0.22, 'metal', 0x55585b);
  // black metal door with frame, lock and number plate
  caja(11.5, 12.45, 0, 3.1, 0.2, F, 'metal', 0x1b1d20);
  caja(11.5, 11.56, 0, 3.1, 0.1, 0.21, 'metal', 0x303337);
  caja(12.39, 12.45, 0, 3.1, 0.1, 0.21, 'metal', 0x303337);
  caja(11.56, 12.39, 3.04, 3.1, 0.1, 0.21, 'metal', 0x303337);
  caja(11.62, 11.68, 1.05, 1.35, 0.14, 0.21, 'metal', 0x9a9a94);
  caja(11.85, 12.1, 2.62, 2.74, 0.17, 0.21, 'metal', 0xb9a760);
  caja(11.5, 12.45, 0, 0.06, 0.02, 0.22, 'concreto', 0x8a8a86);
  // number plate, emergency light
  caja(X + 0.02, 9.48, 2.62, 2.76, -0.02, 0.02, 'metal', 0x3a3c3e);
  caja(11.25, 11.62, 3.62, 3.82, -0.14, 0.02, 'metal', 0x4a4c4e);

  // sign
  caja(9.75, 12.6, 4.08, 4.82, -0.12, 0.02, 'liso', 0x2b2d31);
  aviso('frente', 9.85, 12.5, 4.14, 4.76, -0.13, "Apolo's Men", {fondo: 0x2b2d31, tinta: 0xf2f2f2});

  // ---------- back ----------
  rejilla(0.6, 12.6, 1.2, 2.9, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      caja(a0 + 0.7, a1 - 0.7, 0, 2.5, D - 0.04, D, 'metal', 0x4b5052);
      pano('fondo', a0 + 0.7, a1 - 0.7, 0, 2.5, D, 'metal', 0x4b5052);
    } else {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.06});
      pano('fondo', a0 + 0.56, a1 - 0.56, y0 + 0.06, y1 - 0.06, D, 'vidrio', VID);
    }
  });
}
