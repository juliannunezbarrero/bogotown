export const medidas = { ancho: 8.8, fondo: 18.8, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, F = 18.8;
  const BLANCO = 0xd6d4cf, CREMA = 0xc9c6bd, NEGRO = 0x1d1e21, GRIS = 0x55595e, GRIS2 = 0x6a6e73;
  const GOSC = 0x3b3e42, LATERAL = 0xbfbdb7, ROJO = 0xb8383a, LADR = 0xa5613f, AZUL = 0x1f3f94;
  const R = 0.25; // ground floor recess

  // ---------- massing ----------
  caja(0, W, 0, 3.55, R, 11, 'liso', LATERAL);
  caja(0, W, 3.55, 8.05, 0, 11, 'liso', BLANCO);
  cuad([0, 3.55, 0], [W, 3.55, 0], [W, 3.55, R], [0, 3.55, R], 'liso', 0x9a9996);
  caja(0, W, 0, 6.3, 11, F, 'concreto', LATERAL);
  // front parapets
  caja(0, W, 8.05, 8.6, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.18, 8.05, 8.5, 0.2, 11, 'liso', LATERAL);
  caja(W - 0.18, W, 8.05, 8.5, 0.2, 11, 'liso', LATERAL);
  caja(0.18, W - 0.18, 8.05, 8.4, 10.82, 11, 'liso', LATERAL);
  techo(0.18, W - 0.18, 0.2, 10.82, 8.07, 'concreto', 0x85837e);
  // rear roof: metal sheet between low parapets
  caja(0, 0.18, 6.3, 7.1, 11, F, 'concreto', LATERAL);
  caja(W - 0.18, W, 6.3, 7.1, 11, F, 'concreto', LATERAL);
  caja(0.18, W - 0.18, 6.3, 7.1, F - 0.18, F, 'concreto', LATERAL);
  inclinado(0.18, W - 0.18, 6.95, 11, 6.4, F - 0.18, 'metal', 0x8b9093);
  for (let i = 1; i < 9; i++) {
    const x = 0.18 + i * 0.94;
    inclinado(x - 0.04, x + 0.04, 6.99, 11, 6.44, F - 0.18, 'metal', 0x6f7477);
  }

  // ---------- ground floor columns ----------
  caja(0, 0.32, 0, 3.55, 0, R, 'liso', BLANCO);
  caja(4.62, 5.08, 0, 3.55, 0, R, 'liso', BLANCO);
  caja(8.58, W, 0, 3.55, 0, R, 'liso', BLANCO);

  // ---------- shopfront ----------
  caja(0.32, 4.62, 3.02, 3.42, 0.03, R, 'liso', 0xc4c6c6);
  aviso('frente', 0.75, 4.1, 3.05, 3.39, 0.02, 'AV CRA 68 # 67D - 70', {fondo: 0xc4c6c6, tinta: 0x1b1b1d});
  cuad([0.32, 3.02, 0.03], [4.62, 3.02, 0.03], [4.62, 3.02, R], [0.32, 3.02, R], 'liso', 0x77797a);
  caja(0.32, 4.62, 2.72, 3.02, 0.14, R, 'metal', GRIS);
  caja(0.32, 4.62, 0, 0.18, 0.08, R, 'concreto', 0x8a8580);
  const op = {vidrio: 0x46575a, marco: 0x8d9294, grosor: 0.05, saliente: 0.05};
  ventana('frente', 0.34, 1.62, 0.18, 2.72, R - 0.01, op);
  ventana('frente', 1.62, 3.68, 0.18, 2.72, R - 0.01, {vidrio: 0x46575a, marco: 0x8d9294, grosor: 0.05, saliente: 0.05, nx: 2});
  ventana('frente', 3.68, 4.6, 0.18, 2.72, R - 0.01, op);
  // door handles
  caja(2.52, 2.56, 1.0, 1.5, 0.16, R, 'metal', 0xb9bcbe);
  caja(2.74, 2.78, 1.0, 1.5, 0.16, R, 'metal', 0xb9bcbe);
  // stickers on the glass
  pano('frente', 3.78, 4.15, 1.5, 1.85, 0.17, 'liso', 0xdfe6ee);
  pano('frente', 3.82, 4.11, 1.55, 1.68, 0.165, 'liso', 0x2c63ae);
  pano('frente', 4.2, 4.5, 1.5, 1.98, 0.17, 'liso', 0x9fc0dd);
  pano('frente', 4.24, 4.46, 1.75, 1.92, 0.165, 'liso', 0x2c63ae);

  // ---------- garage gate ----------
  caja(5.08, 8.58, 0, 3.5, 0.15, R, 'metal', GRIS);
  caja(5.08, 8.58, 3.06, 3.14, 0.09, 0.15, 'metal', GOSC);
  for (const x of [5.08, 5.66, 8.5]) caja(x, x + 0.08, 0, 3.06, 0.09, 0.15, 'metal', GOSC);
  // upper fixed grille
  for (let i = 0; i < 4; i++) pano('frente', 5.12, 8.54, 3.18 + i * 0.075, 3.21 + i * 0.075, 0.143, 'metal', GOSC);
  // horizontal embossed panels
  for (let j = 0; j < 8; j++) {
    const y = 0.12 + j * 0.365;
    caja(5.2, 5.62, y, y + 0.29, 0.125, 0.15, 'metal', GRIS2);
    if (j > 1 && j < 7) {
      caja(5.8, 6.35, y, y + 0.29, 0.125, 0.15, 'metal', GRIS2);
      caja(7.85, 8.44, y, y + 0.29, 0.125, 0.15, 'metal', GRIS2);
    } else {
      caja(5.8, 7.08, y, y + 0.29, 0.125, 0.15, 'metal', GRIS2);
      caja(7.16, 8.44, y, y + 0.29, 0.125, 0.15, 'metal', GRIS2);
    }
  }
  caja(5.58, 5.63, 1.15, 1.5, 0.07, 0.15, 'metal', 0x2a2c2f);
  // painted no-parking sign
  const cx = 7.1, cy = 1.78, r0 = 0.5, r1 = 0.63, zs = 0.118;
  caja(6.42, 7.78, 1.1, 2.46, 0.125, 0.15, 'metal', GRIS);
  const n = 24;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zs], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zs],
         [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zs], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zs], 'liso', ROJO);
  }
  pano('frente', 6.85, 6.98, 1.38, 2.18, zs, 'liso', 0x151517);
  pano('frente', 6.98, 7.3, 2.05, 2.18, zs, 'liso', 0x151517);
  pano('frente', 6.98, 7.3, 1.68, 1.81, zs, 'liso', 0x151517);
  pano('frente', 7.24, 7.38, 1.74, 2.12, zs, 'liso', 0x151517);
  cuad([cx - 0.41, cy + 0.33, 0.112], [cx - 0.33, cy + 0.41, 0.112],
       [cx + 0.41, cy - 0.33, 0.112], [cx + 0.33, cy - 0.41, 0.112], 'liso', ROJO);

  // ---------- ledge between floors ----------
  caja(0, W, 3.55, 3.68, -0.12, 0, 'liso', 0x4a4b4d);
  caja(0, W, 3.68, 3.78, -0.08, 0, 'liso', BLANCO);

  // ---------- second floor: alternating dark / light panels ----------
  const osc = [[0.03, 1.25], [2.46, 3.7], [4.95, 6.28], [7.5, 8.68]];
  for (const [a, b] of osc) {
    caja(a, b, 3.78, 5.86, -0.05, 0, 'liso', NEGRO);
  }
  for (const [a, b] of [[1.25, 2.46], [3.7, 4.95], [6.28, 7.5]]) {
    pano('frente', a, b, 3.78, 5.86, -0.01, 'liso', CREMA);
    pano('frente', a, b, 4.8, 4.82, -0.015, 'liso', 0xa9a69e);
  }
  pano('frente', 0, W, 5.9, 5.93, -0.01, 'liso', 0xaeaca6);

  // ---------- large billboard ----------
  caja(0, 7.68, 6.58, 8.24, -0.25, 0, 'liso', NEGRO);
  cuad([0, 6.58, -0.25], [7.68, 6.58, -0.25], [7.68, 6.58, 0], [0, 6.58, 0], 'liso', 0x141517);
  const zb = -0.262, C = {fondo: NEGRO, tinta: 0xf0f0f0};
  aviso('frente', 3.6, 7.2, 7.2, 7.72, zb, 'www.carpasmiami.com', C);
  aviso('frente', 0.08, 1.9, 6.7, 6.98, zb, 'MÁS QUE CARPAS', C);
  aviso('frente', 3.3, 3.95, 6.76, 6.96, zb, 'DOCRIL', C);
  pano('frente', 3.42, 3.82, 6.98, 7.03, zb, 'liso', 0xc23b35);
  aviso('frente', 4.08, 4.58, 6.76, 6.96, zb, 'LUMON', C);
  pano('frente', 4.2, 4.46, 6.98, 7.02, zb, 'liso', 0xd9862f);
  aviso('frente', 4.7, 5.58, 6.76, 6.98, zb, 'Serge Ferrari', C);
  aviso('frente', 5.72, 6.38, 6.76, 6.96, zb, 'somfy', {fondo: NEGRO, tinta: 0xd99a2b});
  aviso('frente', 6.55, 7.2, 6.78, 6.94, zb, 'BLACKOUT', {fondo: NEGRO, tinta: 0xa8a8a8});
  // social network icons (octagons)
  const iconos = [[5.85, 0xc65a6a], [6.2, 0x3c62ad], [6.55, 0xc9352f], [6.92, 0x4aa8d8]];
  for (const [x, col] of iconos) {
    const r = 0.13, k = 0.054, y = 7.96;
    pano('frente', x - r, x + r, y - k, y + k, zb, 'liso', col);
    cuad([x - r, y + k, zb], [x + r, y + k, zb], [x + k, y + r, zb], [x - k, y + r, zb], 'liso', col);
    cuad([x - r, y - k, zb], [x + r, y - k, zb], [x + k, y - r, zb], [x - k, y - r, zb], 'liso', col);
    pano('frente', x - 0.04, x + 0.04, y - 0.06, y + 0.06, zb - 0.006, 'liso', 0xf2f2f2);
  }
  // floodlight above the sign
  caja(4.5, 4.75, 8.22, 8.46, -0.2, 0, 'metal', 0x26272a);

  // parapet coping
  caja(0, W, 8.6, 8.65, -0.03, 0.23, 'liso', 0xb5b3ae);

  // ---------- flag and CCTV gooseneck ----------
  caja(0.08, 0.14, 8.6, 12.6, 0.08, 0.14, 'metal', 0x4a4a4c);
  cuad([0.12, 12.2, 0.11], [0.2, 12.1, 0.11], [0.46, 9.7, 0.2], [0.12, 9.5, 0.11], 'liso', 0xb99a2c);
  cuad([0.2, 12.1, 0.11], [0.26, 11.8, 0.13], [0.54, 9.6, 0.24], [0.46, 9.7, 0.2], 'liso', 0x2b3767);
  cuad([0.12, 9.5, 0.11], [0.46, 9.7, 0.2], [0.54, 9.6, 0.24], [0.2, 9.1, 0.12], 'liso', 0x9c2f38);
  const g = [[0.24, 8.6], [0.26, 9.05], [0.42, 9.42], [0.72, 9.66], [1.05, 9.68], [1.32, 9.52], [1.45, 9.28]];
  for (let i = 0; i < g.length - 1; i++) {
    const [xa, ya] = g[i], [xb, yb] = g[i + 1];
    const L = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / L * 0.025, ny = (xb - xa) / L * 0.025;
    cuad([xa - nx, ya - ny, 0.1], [xa + nx, ya + ny, 0.1], [xb + nx, yb + ny, 0.1], [xb - nx, yb - ny, 0.1], 'metal', 0x77797b);
    cuad([xa, ya, 0.075], [xa, ya, 0.125], [xb, yb, 0.125], [xb, yb, 0.075], 'metal', 0x77797b);
  }
  caja(1.35, 1.57, 9.04, 9.3, 0, 0.2, 'liso', 0xd8d8d8);
  caja(1.39, 1.53, 8.96, 9.04, 0.04, 0.16, 'liso', 0x222326);

  // ---------- brick tower with blue water tank ----------
  caja(6.6, 8.2, 8.05, 10.6, 8.6, 10.2, 'ladrillo', LADR);
  caja(6.52, 8.28, 10.6, 10.72, 8.52, 10.28, 'concreto', 0x8f8b84);
  const tx = 7.4, tz = 9.4, m = 12;
  const anillo = (ra, ya, rb, yb, col) => {
    for (let i = 0; i < m; i++) {
      const a = i * 2 * Math.PI / m, b = (i + 1) * 2 * Math.PI / m;
      cuad([tx + ra * Math.cos(a), ya, tz + ra * Math.sin(a)], [tx + ra * Math.cos(b), ya, tz + ra * Math.sin(b)],
           [tx + rb * Math.cos(b), yb, tz + rb * Math.sin(b)], [tx + rb * Math.cos(a), yb, tz + rb * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.58, 10.72, 0.62, 11.55, AZUL);
  anillo(0.66, 11.55, 0.66, 11.65, 0x18336f);
  anillo(0.66, 11.65, 0.25, 11.82, AZUL);
  caja(tx - 0.24, tx + 0.24, 11.7, 11.88, tz - 0.24, tz + 0.24, 'liso', 0x18336f);
  // water pipe beside the tank
  caja(6.54, 6.59, 8.05, 11.5, 8.7, 8.75, 'metal', 0xa9abab);
  caja(6.54, 6.9, 11.45, 11.5, 8.7, 9.2, 'metal', 0xa9abab);

  // ---------- side walls: blank party walls with slab lines ----------
  for (const [cara, p] of [['izq', -0.0], ['der', W]]) {
    pano(cara, 0.3, F, 3.5, 3.62, p, 'concreto', 0xa3a19b);
  }

  // ---------- rear facade ----------
  rejilla(0.7, W - 0.7, 3.9, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, {vidrio: 0x44525a, marco: 0x8d9294, nx: 2, saliente: 0});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 1.0, 2.0, 0, 2.2, F, 'metal', GRIS);
  ventana('fondo', 3.4, 5.2, 1.1, 2.4, F, {vidrio: 0x44525a, marco: 0x8d9294, nx: 2, saliente: 0});
  ventana('fondo', 6.0, 7.8, 1.1, 2.4, F, {vidrio: 0x44525a, marco: 0x8d9294, nx: 2, saliente: 0});
}
