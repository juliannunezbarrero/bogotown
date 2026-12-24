export const medidas = { ancho: 14.3, fondo: 5.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, GRIS = 0xa3a6a6, GRISOSC = 0x5b5f62, TEJA = 0x9a4a3d, TEJAOSC = 0x7d392f;
  const NEGRO = 0x24262a, VID = 0x5d7078, VIDOSC = 0x2f3a40, AZUL = 0x4fa3d8, ROJO = 0xb5342f;
  const X0 = 0.15, X1 = 14.15, ZB = 4.85;

  // ---------- main volume ----------
  caja(X0, X1, 0, 5.5, 0, ZB, 'liso', 0xc9cac7);
  caja(X0, X1, 5.5, 6.3, 0, 0.15, 'liso', BLANCO);

  // shed roof, falling toward the back
  inclinado(0.02, 14.28, 6.24, 0.15, 5.64, 4.98, 'metal', 0x8d9294);
  cuad([X0, 5.5, 0.15], [X0, 6.24, 0.15], [X0, 5.65, ZB], [X0, 5.5, ZB], 'metal', GRIS);
  cuad([X1, 5.5, 0.15], [X1, 6.24, 0.15], [X1, 5.65, ZB], [X1, 5.5, ZB], 'metal', GRIS);
  pano('fondo', X0, X1, 5.5, 5.65, ZB, 'metal', GRIS);
  for (let i = 0; i <= 20; i++) {
    const x = 0.1 + i * 0.7;
    cuad([x, 6.27, 0.15], [x + 0.06, 6.27, 0.15], [x + 0.06, 5.67, 4.97], [x, 5.67, 4.97], 'metal', 0x757a7c);
  }
  // roof edge trims
  cuad([0.03, 6.1, 0.15], [0.03, 6.27, 0.15], [0.03, 5.67, 4.98], [0.03, 5.5, 4.98], 'metal', GRISOSC);
  cuad([14.27, 6.1, 0.15], [14.27, 6.27, 0.15], [14.27, 5.67, 4.98], [14.27, 5.5, 4.98], 'metal', GRISOSC);
  caja(X0, X1, 5.45, 5.62, ZB, 4.98, 'metal', GRISOSC);

  // ---------- white pier on the left ----------
  caja(X0, 1.55, 0, 6.3, -0.2, 0, 'liso', 0xeeeeea);
  caja(X0, 1.55, 0, 0.3, -0.24, -0.2, 'concreto', 0x85878a);

  // ---------- ground floor ----------
  caja(1.55, X1, 0, 0.18, -0.08, 0, 'concreto', 0x77797a);
  const bajos = [[1.65, 4.0], [4.2, 6.55], [9.15, 11.5], [11.7, 14.0]];
  for (const b of bajos) {
    ventana('frente', b[0], b[1], 0.2, 2.6, 0, {vidrio: VIDOSC, marco: 0x3a3d40, nx: 2, ny: 1});
  }
  // entrance
  ventana('frente', 6.75, 7.85, 0.18, 2.6, 0, {vidrio: VIDOSC, marco: 0xc4c7c8, nx: 1, ny: 1});
  ventana('frente', 7.85, 8.95, 0.18, 2.6, 0, {vidrio: VIDOSC, marco: 0xc4c7c8, nx: 1, ny: 1});
  caja(7.68, 7.73, 0.9, 1.5, -0.12, 0, 'metal', 0xd0d2d3);
  caja(7.97, 8.02, 0.9, 1.5, -0.12, 0, 'metal', 0xd0d2d3);
  // sign strip over the shop windows
  caja(1.65, 6.55, 2.1, 2.55, -0.1, 0, 'liso', 0x34557a);
  aviso('frente', 1.75, 6.45, 2.13, 2.52, -0.11, 'Estrena tu usado', {fondo: 0x34557a, tinta: 0xf0f0f0});
  caja(9.15, 14.0, 2.4, 2.55, -0.1, 0, 'liso', ROJO);
  // ground floor columns
  for (const x of [4.0, 6.55, 8.95, 11.5]) {
    caja(x, x + 0.2, 0, 2.75, -0.1, 0, 'liso', 0xd9dad7);
  }

  // ---------- red tiled canopy ----------
  cuad([X0, 2.78, -1.25], [X1, 2.78, -1.25], [X1, 3.25, 0], [X0, 3.25, 0], 'liso', TEJA);
  for (let i = 0; i < 47; i++) {
    const x = 0.2 + i * 0.297;
    cuad([x, 2.82, -1.25], [x + 0.1, 2.82, -1.25], [x + 0.1, 3.29, 0], [x, 3.29, 0], 'liso', TEJAOSC);
  }
  caja(X0, X1, 2.66, 2.82, -1.29, -1.22, 'liso', TEJAOSC);
  caja(X0, X1, 2.64, 2.7, -1.25, 0, 'liso', 0xbfc0bc);
  for (const x of [0.3, 4.05, 9.0, 13.95]) {
    caja(x, x + 0.1, 0, 2.66, -1.2, -1.1, 'metal', GRISOSC);
  }

  // ---------- upper floor glazing ----------
  const altos = [[1.65, 4.05, VIDOSC], [4.2, 6.6, VID], [6.75, 9.15, VID], [9.3, 11.55, VID], [11.7, 14.0, VID]];
  for (const b of altos) {
    ventana('frente', b[0], b[1], 3.35, 4.9, 0, {vidrio: b[2], marco: 0xb9bcbc, nx: 2, ny: 1});
  }
  // yellow and green mural graphics behind the right-hand panes
  cuad([9.45, 3.45, -0.03], [10.3, 3.45, -0.03], [10.3, 4.3, -0.03], [9.45, 3.9, -0.03], 'liso', 0x6f7f45);
  cuad([10.55, 4.35, -0.03], [11.4, 4.0, -0.03], [11.4, 4.8, -0.03], [10.55, 4.8, -0.03], 'liso', 0xb9a548);

  // ---------- main sign ----------
  const S0 = 1.6, S1 = 14.15, SY0 = 4.95, SY1 = 6.95, SZ = -0.45, P = -0.462;
  caja(S0, S1, SY0, SY1, SZ, 0, 'liso', 0xeceeed);
  caja(S0, S1, SY0 - 0.05, SY0, SZ, 0, 'metal', GRISOSC);
  caja(S0, S1, SY1, SY1 + 0.04, SZ, 0, 'metal', 0xb0b3b4);
  // bracing behind the sign
  for (const x of [3, 6, 9, 12]) {
    caja(x, x + 0.08, 6.0, 6.85, 0, 0.2, 'metal', GRISOSC);
  }
  const F = 0xeceeed;
  aviso('frente', 3.7, 8.7, 5.65, 6.8, P, 'CasaToro', {fondo: F, tinta: NEGRO});
  const letras = [['U', AZUL], ['s', 0x73b9dc], ['a', 0xd9c23f], ['d', AZUL], ['o', 0xe39a45], ['s', 0x73b9dc]];
  letras.forEach((l, i) => {
    const a = 8.95 + i * 0.75;
    aviso('frente', a, a + 0.75, 5.65, 6.8, P, l[0], {fondo: F, tinta: l[1]});
  });
  aviso('frente', 3.7, 13.45, 5.1, 5.6, P, 'Compre con confianza', {fondo: F, tinta: 0x55585b});

  // line-drawn bull logo
  const trazos = [
    [[0.30, 0.98], [0.36, 0.86], [0.55, 0.86], [0.66, 0.97]],
    [[0.36, 0.86], [0.33, 0.70], [0.42, 0.64], [0.52, 0.72], [0.55, 0.86]],
    [[0.33, 0.74], [0.18, 0.62], [0.12, 0.42], [0.22, 0.30], [0.15, 0.03], [0.28, 0.03], [0.36, 0.30]],
    [[0.55, 0.80], [0.74, 0.66], [0.82, 0.46], [0.74, 0.28], [0.80, 0.03], [0.66, 0.03], [0.58, 0.28], [0.36, 0.30]],
    [[0.80, 0.52], [0.95, 0.48], [0.99, 0.60]],
    [[0.24, 0.52], [0.40, 0.46], [0.56, 0.54]]
  ];
  function toro(x, y, w, h, z, g) {
    for (const t of trazos) {
      for (let i = 0; i < t.length - 1; i++) {
        const ax = x + t[i][0] * w, ay = y + t[i][1] * h;
        const bx = x + t[i + 1][0] * w, by = y + t[i + 1][1] * h;
        const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const nx = -(by - ay) / L * g, ny = (bx - ax) / L * g;
        cuad([ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z], [ax + nx, ay + ny, z], 'liso', NEGRO);
      }
    }
  }
  toro(1.95, 5.1, 1.5, 1.7, P, 0.022);

  // small bull sign on the pier
  caja(0.2, 1.5, 4.6, 6.0, -0.32, -0.2, 'liso', 0xe2e4e3);
  toro(0.4, 4.7, 0.9, 1.2, -0.332, 0.016);

  // floodlights on top of the sign
  for (const x of [3.6, 7.7, 11.8]) {
    caja(x, x + 0.06, 6.95, 7.5, -0.25, -0.19, 'metal', NEGRO);
    caja(x, x + 0.06, 7.44, 7.5, -1.15, -0.19, 'metal', NEGRO);
    caja(x - 0.14, x + 0.2, 7.42, 7.6, -1.35, -1.1, 'metal', NEGRO);
  }

  // ---------- side facades ----------
  for (const s of [['izq', X0, -1], ['der', X1, 1]]) {
    const c = s[0], p = s[1], d = s[2];
    pano(c, 0, ZB, 2.75, 5.5, p + d * 0.01, 'metal', GRIS);
    for (let i = 0; i < 9; i++) {
      const y = 2.85 + i * 0.3;
      pano(c, 0, ZB, y, y + 0.04, p + d * 0.018, 'metal', 0x7f8486);
    }
    pano(c, 0, ZB, 0, 0.3, p + d * 0.01, 'concreto', 0x85878a);
    ventana(c, 0.4, 2.3, 3.35, 4.9, p + d * 0.02, {vidrio: VID, marco: 0xb9bcbc, nx: 2, ny: 1});
    ventana(c, 2.6, 4.5, 3.35, 4.9, p + d * 0.02, {vidrio: VID, marco: 0xb9bcbc, nx: 2, ny: 1});
  }
  ventana('der', 0.4, 2.3, 0.4, 2.5, X1, {vidrio: VIDOSC, marco: 0xd5d7d7, nx: 2, ny: 2});
  ventana('der', 2.6, 4.5, 0.4, 2.5, X1, {vidrio: VIDOSC, marco: 0xd5d7d7, nx: 2, ny: 2});

  // ---------- back ----------
  pano('fondo', X0, X1, 0, 0.3, ZB + 0.01, 'concreto', 0x85878a);
  pano('fondo', X0, X1, 2.8, 2.95, ZB + 0.01, 'liso', 0x9b9d9b);
  rejilla(0.8, 13.5, 3.6, 4.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xb9bcbc, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 6.4, 7.5, 0, 2.2, ZB + 0.02, 'metal', GRISOSC);
}
