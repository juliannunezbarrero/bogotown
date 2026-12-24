export const medidas = { ancho: 18.2, fondo: 23.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbc5b3, GRIS = 0x8b90a0, GRIS2 = 0x7d8293, OXIDO = 0x5f4b38, ROJO = 0x8e2f38;
  const NEGRO = 0x17161a, SUCIO = 0x8f897c, TECHO = 0x77746e;
  const XL = 2.0, XR = 18.1, ZB = 23.8;

  // ---------- MAIN SHED ----------
  caja(XL, XR, 0, 6.0, 0.3, ZB, 'liso', GRIS);
  // front wall skin, leaving the doorway recessed
  const D0 = 10.3, D1 = 12.7, DT = 3.75;
  caja(XL, D0, 0, 6.0, 0, 0.3, 'concreto', CREMA);
  caja(D1, XR, 0, 6.0, 0, 0.3, 'concreto', CREMA);
  caja(D0, D1, DT, 6.0, 0, 0.3, 'concreto', CREMA);
  pano('der', 0, ZB, 0, 6.0, XR + 0.01, 'liso', GRIS);

  // asymmetric gable profile and roof
  const perfil = [[0, 6.3], [10.7, 7.8], [15.7, 6.55], [ZB, 6.08]];
  for (let i = 0; i < 3; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    cuad([XR + 0.01, 6, za], [XR + 0.01, 6, zb], [XR + 0.01, yb, zb], [XR + 0.01, ya, za], 'liso', GRIS);
    cuad([XL, 6, za], [XL, 6, zb], [XL, yb, zb], [XL, ya, za], 'concreto', SUCIO);
    cuad([XL, ya, za], [XR + 0.01, ya, za], [XR + 0.01, yb, zb], [XL, yb, zb], 'metal', TECHO);
    // red metal edge trim
    cuad([18.17, ya - 0.07, za], [18.17, yb - 0.07, zb], [18.17, yb + 0.07, zb], [18.17, ya + 0.07, za], 'liso', ROJO);
    cuad([17.95, ya + 0.07, za], [18.17, ya + 0.07, za], [18.17, yb + 0.07, zb], [17.95, yb + 0.07, zb], 'liso', ROJO);
    // roof sheet ribs
    for (let x = XL + 0.8; x < 17.8; x += 0.8) {
      cuad([x, ya + 0.02, za], [x + 0.07, ya + 0.02, za], [x + 0.07, yb + 0.02, zb], [x, yb + 0.02, zb], 'metal', 0x5f5d59);
    }
  }
  pano('fondo', XL, XR, 6.0, 6.08, ZB, 'liso', GRIS);

  // rusty fascia
  caja(XL - 0.1, 18.2, 5.95, 6.45, -0.25, 0.3, 'concreto', OXIDO);
  caja(XL - 0.15, 18.2, 6.45, 6.52, -0.32, 0.35, 'metal', 0x46392e);
  for (let i = 0; i < 9; i++) {
    const x = 2.5 + i * 1.75;
    pano('frente', x, x + 0.5 + (i % 3) * 0.25, 5.98, 6.42, -0.26, 'concreto', i % 2 ? 0x6e5740 : 0x51402f);
  }
  caja(17.8, 18.2, 5.6, 6.6, -0.2, 0.4, 'concreto', 0x4a4039);

  // facade end piers and weather stains
  caja(XL, XL + 0.28, 0, 5.95, -0.08, 0, 'concreto', 0x9d978a);
  caja(XL - 0.12, XL + 0.35, 5.6, 5.95, -0.15, 0.1, 'concreto', 0x6d675d);
  caja(17.85, 18.12, 0, 5.95, -0.06, 0, 'concreto', 0xa39d8e);
  const manchas = [[3.6, 0.2, 0.7], [7.2, 0.25, 0.5], [9.5, 0.2, 0.9], [13.55, 0.18, 1.0], [14.2, 0.4, 1.3], [17.45, 0.25, 1.6]];
  for (const [x, w, h] of manchas) pano('frente', x, x + w, 5.95 - h, 5.95, -0.008, 'concreto', 0x8b8577);
  pano('frente', XL + 0.28, D0, 0, 0.25, -0.008, 'concreto', 0x8d8a79);
  pano('frente', D1, 17.85, 0, 0.12, -0.008, 'concreto', 0x8d8a79);

  // ---------- LEFT ANNEX: low wall with dark open shed above ----------
  caja(0, XL, 0, 4.0, 0.3, ZB, 'concreto', 0x99917f);
  caja(0, XL, 4.0, 5.85, 1.7, ZB, 'liso', 0x17171a);
  caja(0, XL, 5.85, 5.98, 0.4, ZB, 'metal', 0x35322f);
  caja(0, XL, 3.95, 4.06, 0.26, 0.55, 'concreto', 0x777064);
  caja(XL - 0.35, XL, 4.0, 4.3, 0.28, 0.7, 'concreto', 0x716a5f);
  caja(XL - 0.16, XL, 4.0, 5.85, 0.5, 0.7, 'concreto', 0x5a554d);
  for (let i = 0; i < 3; i++) caja(0.2 + i * 0.6, 0.28 + i * 0.6, 5.68, 5.85, 0.45, 1.7, 'metal', 0x2a2725);
  pano('frente', 0.2, 0.6, 2.5, 3.95, 0.29, 'concreto', 0x827a6b);
  pano('frente', 1.4, 1.75, 1.9, 3.95, 0.29, 'concreto', 0x857d6e);

  // ---------- DOORWAY ----------
  caja(9.85, 13.15, 4.2, 4.42, -0.5, 0, 'concreto', 0x5d564b);
  caja(9.95, 13.05, 4.02, 4.2, -0.3, 0, 'concreto', 0x81796a);
  caja(D0 - 0.22, D0, 0, 4.02, -0.08, 0, 'concreto', 0xb5ae9c);
  caja(D1, D1 + 0.22, 0, 4.02, -0.08, 0, 'concreto', 0xb5ae9c);
  ventana('frente', D0, D1, 1.65, DT, 0.28, {vidrio: 0x7d5140, marco: 0x5b4a3d, nx: 3, ny: 2});
  caja(D0, D1, 1.5, 1.65, 0.12, 0.3, 'concreto', 0x9b9382);
  ventana('frente', D0, D1, 0.12, 1.5, 0.28, {vidrio: 0xa7aaa6, marco: 0x7b7d79, nx: 10, ny: 1});
  caja(D0, D1, 0, 0.12, 0.05, 0.3, 'concreto', 0x88826f);

  // ---------- GRAFFITI HELPERS ----------
  const elipse = (cx, cy, rx, ry, color, p, n = 12) => {
    const q = k => [cx + rx * Math.cos(2 * Math.PI * k / n), cy + ry * Math.sin(2 * Math.PI * k / n), p];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, p], q(k), q(k + 1), q(k + 2), 'liso', color);
  };
  const linea = (x0, y0, x1, y1, w, color, p) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / L * w / 2, uy = dy / L * w / 2;
    cuad([x0 - ux - uy, y0 - uy + ux, p], [x1 + ux - uy, y1 + uy + ux, p],
         [x1 + ux + uy, y1 + uy - ux, p], [x0 - ux + uy, y0 - uy - ux, p], 'liso', color);
  };
  const F = {
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .38, .8, .38]],
    B: [[0, 0, 0, 1], [0, 1, .8, .8], [.8, .8, .2, .52], [.2, .52, 1, .25], [1, .25, 0, 0]],
    C: [[1, .9, .2, 1], [.2, 1, 0, .4], [0, .4, .3, 0], [.3, 0, 1, .1]],
    D: [[0, 0, 0, 1], [0, 1, .8, .8], [.8, .8, 1, .3], [1, .3, 0, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, .5, .8, .5], [0, 0, 1, 0]],
    G: [[1, .9, .2, 1], [.2, 1, 0, .3], [0, .3, .4, 0], [.4, 0, 1, .1], [1, .1, 1, .5], [1, .5, .6, .5]],
    I: [[.5, 0, .5, 1]],
    K: [[0, 0, 0, 1], [0, .45, 1, 1], [.3, .6, 1, 0]],
    L: [[0, 1, .1, 0], [.1, 0, 1, .1]],
    M: [[0, 0, .15, 1], [.15, 1, .5, .35], [.5, .35, .85, 1], [.85, 1, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    O: [[.2, 0, 0, .7], [0, .7, .5, 1], [.5, 1, 1, .7], [1, .7, .8, 0], [.8, 0, .2, 0]],
    P: [[0, 0, 0, 1], [0, 1, 1, .85], [1, .85, .9, .5], [.9, .5, 0, .45]],
    R: [[0, 0, 0, 1], [0, 1, 1, .8], [1, .8, 0, .5], [.2, .5, 1, 0]],
    S: [[1, .95, .1, .9], [.1, .9, .1, .55], [.1, .55, .95, .45], [.95, .45, .9, .05], [.9, .05, 0, 0]],
    U: [[0, 1, .1, .1], [.1, .1, .85, 0], [.85, 0, 1, 1]],
    V: [[0, 1, .45, 0], [.45, 0, 1, 1]],
    Z: [[0, 1, 1, 1], [1, 1, 0, 0], [0, 0, 1, 0]]
  };
  const letras = (txt, x0, x1, y0, y1, w, color, p, hueco = 0.25, salto = 0) => {
    const paso = (x1 - x0) / txt.length;
    for (let i = 0; i < txt.length; i++) {
      const a = x0 + i * paso, an = paso * (1 - hueco), dy = (i % 2) * salto;
      for (const s of F[txt[i]] || []) {
        linea(a + s[0] * an, y0 + dy + s[1] * (y1 - y0), a + s[2] * an, y0 + dy + s[3] * (y1 - y0), w, color, p);
      }
    }
  };

  // ---------- FACADE: old pink geometric lettering band ----------
  pano('frente', 2.5, 11.3, 4.78, 5.82, -0.012, 'concreto', 0xa39c9c);
  for (let i = 0; i < 7; i++) {
    const x = 2.6 + i * 1.24;
    pano('frente', x, x + 1.12, 4.84, 5.76, -0.018, 'liso', i === 6 ? 0x8f8b8e : 0xc3a3a2);
  }
  letras('ZUARDIE', 2.8, 11.3, 4.98, 5.62, 0.17, 0xd9cfc5, -0.024, 0.32);
  for (let i = 0; i < 6; i++) linea(2.75 + i * 1.24, 4.9, 3.5 + i * 1.24, 5.7, 0.05, 0xa87579, -0.029);

  // blue VPO and white notice
  pano('frente', 6.75, 7.95, 3.7, 4.72, -0.012, 'liso', 0x5a659c);
  letras('VPO', 5.1, 7.5, 3.95, 4.62, 0.15, 0x6d93b8, -0.02, 0.25);
  pano('frente', 4.3, 4.95, 4.2, 4.7, -0.015, 'liso', 0xe2e3e4);

  // ---------- LARGE LEFT MURAL ----------
  const MORADO = 0xa9809b;
  pano('frente', 2.75, 9.35, 0.6, 3.25, -0.012, 'liso', MORADO);
  const nubes = [[3.1, 3.0, .75, .7], [4.4, 3.2, .8, .5], [5.8, 3.3, .9, .5], [7.4, 3.3, 1, .5], [8.8, 3.0, .8, .65],
    [9.2, 2.0, .65, .8], [9.1, .95, .75, .6], [7.6, .65, .9, .4], [5.8, .6, 1, .4], [4.1, .7, .9, .45], [2.95, 1.3, .55, .8]];
  for (const [x, y, rx, ry] of nubes) elipse(x, y, rx, ry, MORADO, -0.014);
  // white/blue shards round the letters
  for (let i = 0; i < 16; i++) {
    const x = 2.5 + (i * 0.47) % 7.1, y = i % 2 ? 0.42 + (i % 3) * 0.13 : 1.95 + (i % 5) * 0.09;
    pano('frente', x, x + 0.36, y, y + 0.15, -0.019, 'liso', i % 3 ? 0xd9e6ec : 0x78aac6);
  }
  letras('AULSO', 4.45, 9.25, 2.25, 3.35, 0.56, 0xd5dce0, -0.023, 0.26, 0.1);
  letras('AULSO', 4.45, 9.25, 2.25, 3.35, 0.42, NEGRO, -0.028, 0.26, 0.1);
  letras('AULSO', 4.45, 9.25, 2.25, 3.35, 0.09, 0x5d352b, -0.033, 0.26, 0.1);
  letras('DEMS', 3.7, 8.2, 0.75, 1.7, 0.58, 0xcfe0e8, -0.023, 0.24, 0.08);
  letras('DEMS', 3.7, 8.2, 0.75, 1.7, 0.43, NEGRO, -0.028, 0.24, 0.08);
  // boy with orange cap and green shirt
  elipse(3.3, 2.15, 0.48, 0.32, 0x6c9a3a, -0.03);
  elipse(3.22, 2.7, 0.34, 0.45, 0xdfc4ac, -0.034);
  elipse(3.3, 3.2, 0.5, 0.25, 0xb46b34, -0.038);
  elipse(3.05, 3.08, 0.55, 0.1, 0xc98242, -0.041);
  elipse(3.12, 2.8, 0.07, 0.09, 0xf3f1ea, -0.041, 8);
  elipse(3.35, 2.8, 0.07, 0.09, 0xf3f1ea, -0.041, 8);
  linea(3.1, 2.48, 3.35, 2.5, 0.04, 0x4a2c24, -0.041);
  // brown dog
  elipse(8.95, 0.8, 0.32, 0.45, 0xa86b3a, -0.03);
  elipse(8.95, 1.4, 0.33, 0.33, 0xb87842, -0.034);
  elipse(8.95, 1.27, 0.2, 0.15, 0xe0c39c, -0.038, 8);
  elipse(8.95, 1.72, 0.3, 0.13, 0xa33c35, -0.038, 8);
  linea(8.62, 1.5, 8.55, 1.8, 0.13, 0x8b522b, -0.038);
  linea(9.28, 1.5, 9.35, 1.8, 0.13, 0x8b522b, -0.038);
  elipse(8.95, 1.34, 0.06, 0.05, NEGRO, -0.042, 8);

  // ---------- DOOR GRAFFITI ----------
  letras('DROGA', 10.45, 12.7, 2.85, 3.45, 0.24, 0xe4e1da, 0.2, 0.3);
  letras('DROGA', 10.45, 12.7, 2.85, 3.45, 0.05, 0x3a3432, 0.195, 0.3);
  letras('SOL', 10.55, 12.7, 1.95, 2.55, 0.27, 0xd9d7d0, 0.2, 0.3);
  letras('SOL', 10.55, 12.7, 1.95, 2.55, 0.05, 0x3a3432, 0.195, 0.3);
  elipse(11.5, 0.38, 0.95, 0.22, 0x6b4a86, 0.2);

  // ---------- RIGHT SIDE GRAFFITI ----------
  aviso('frente', 11.75, 13.5, 4.75, 5.2, -0.012, 'FIATA', {fondo: CREMA, tinta: 0x55544f});
  elipse(12.8, 5.42, 0.13, 0.25, 0x6d6b65, -0.012, 8);
  linea(12.75, 5.25, 12.5, 5.55, 0.1, 0x6d6b65, -0.012);
  linea(12.85, 5.25, 13.1, 5.55, 0.1, 0x6d6b65, -0.012);
  aviso('frente', 17.0, 17.8, 5.0, 5.4, -0.012, 'MC', {fondo: CREMA, tinta: 0x74777a});
  // teal creature with grey swoosh
  const TEAL = 0x7fa3a1, TEAL2 = 0x47686a;
  cuad([13.7, 3.55, -0.012], [15.2, 4.35, -0.012], [17.3, 4.35, -0.012], [15.2, 3.95, -0.012], 'liso', 0x9b9e9d);
  elipse(15.75, 4.75, 1.4, 0.68, TEAL2, -0.015, 16);
  elipse(15.75, 4.75, 1.33, 0.62, TEAL, -0.019, 16);
  elipse(14.3, 4.6, 0.6, 0.3, TEAL, -0.021);
  elipse(16.95, 4.65, 0.4, 0.45, TEAL, -0.021);
  linea(14.8, 5.2, 14.6, 5.65, 0.16, TEAL, -0.02);
  linea(16.6, 5.2, 16.85, 5.65, 0.16, TEAL, -0.02);
  for (const x of [15.35, 16.15]) {
    elipse(x, 4.88, 0.3, 0.17, 0x2f484b, -0.024, 8);
    elipse(x, 4.84, 0.17, 0.08, 0xc9d5d0, -0.028, 8);
    linea(x - 0.32, 5.1, x + 0.32, 5.04, 0.07, TEAL2, -0.029);
  }
  linea(15.2, 4.42, 16.4, 4.42, 0.06, TEAL2, -0.026);
  linea(14.0, 4.5, 14.7, 4.7, 0.05, TEAL2, -0.026);
  aviso('frente', 16.0, 17.25, 3.55, 3.85, -0.03, 'Todos', {fondo: CREMA, tinta: 0x2b2a2c});
  aviso('frente', 15.0, 17.35, 3.22, 3.54, -0.03, 'VAMOS A VOLAR', {fondo: CREMA, tinta: 0x2b2a2c});
  // BECKO silver letters
  letras('BECKO', 13.35, 17.4, 2.02, 2.95, 0.46, 0x2c2c30, -0.014, 0.28, 0.08);
  letras('BECKO', 13.35, 17.4, 2.02, 2.95, 0.36, 0xc6c7c8, -0.02, 0.28, 0.08);
  letras('BECKO', 13.35, 17.4, 2.02, 2.95, 0.05, 0x77787c, -0.026, 0.28, 0.08);
  // black and yellow piece near the ground
  pano('frente', 13.2, 16.7, 0.2, 1.45, -0.012, 'liso', 0x9b8d4c);
  elipse(16.8, 0.85, 0.8, 0.65, 0xd3ae88, -0.014);
  elipse(16.95, 0.85, 0.5, 0.42, 0xd8cfbd, -0.017);
  letras('SENS', 13.5, 16.9, 0.42, 1.2, 0.36, 0x222420, -0.022, 0.25, 0.06);
  letras('SENS', 13.5, 16.9, 0.42, 1.2, 0.06, 0xb39c45, -0.027, 0.25, 0.06);
  linea(16.6, 0.3, 17.5, 1.45, 0.07, 0xc56f4a, -0.024);
  pano('frente', 13.2, 13.65, 1.15, 1.5, -0.03, 'liso', 0x4f7aa8);

  // skull sketch on the low annex wall
  elipse(1.05, 1.15, 0.8, 0.68, 0x34322f, 0.285, 14);
  elipse(1.05, 1.15, 0.74, 0.62, 0xaaa392, 0.28, 14);
  elipse(0.85, 1.0, 0.24, 0.27, 0x34322f, 0.275);
  elipse(0.85, 1.0, 0.17, 0.2, 0xb9b3a4, 0.27);
  elipse(1.5, 1.2, 0.17, 0.15, 0x34322f, 0.275, 8);
  linea(0.45, 0.6, 1.5, 0.75, 0.05, 0x34322f, 0.27);
  linea(0.5, 1.4, 1.2, 1.6, 0.05, 0x34322f, 0.27);

  // ---------- RIGHT SIDE: blank blue-grey gable wall ----------
  pano('der', 0, 1.1, 0, 2.6, XR + 0.02, 'liso', 0x74798b);
  for (const z of [0.05, 5.2, 10.55, 15.55, 20.0]) caja(XR, 18.18, 0, 6.0, z, z + 0.3, 'liso', GRIS2);
  pano('der', 0.35, ZB, 0, 0.35, XR + 0.03, 'concreto', 0x6d717d);
  caja(XR, 18.19, 0, 4.2, 2.1, 2.2, 'metal', 0x9297a5);
  caja(XR, 18.19, 4.1, 4.2, 1.5, 2.2, 'metal', 0x9297a5);
  for (const z of [3.4, 7.6, 12.8, 18.0]) pano('der', z, z + 0.45, 2.5, 5.9, XR + 0.02, 'liso', 0x858a9a);

  // ---------- BACK (inferred) ----------
  pano('fondo', XL, XR, 0, 0.5, ZB + 0.01, 'concreto', 0x6d717d);
  for (let i = 0; i < 4; i++) {
    const x = 3.2 + i * 3.8;
    ventana('fondo', x, x + 2.2, 4.3, 5.2, ZB + 0.01, {vidrio: 0x4b555c, marco: 0x5b5e63, nx: 4});
  }
  pano('fondo', 8.4, 11.4, 0, 3.2, ZB + 0.03, 'metal', 0x74787c);
  for (let i = 1; i < 10; i++) pano('fondo', 8.4, 11.4, i * 0.32, i * 0.32 + 0.03, ZB + 0.04, 'metal', 0x54575b);
}
