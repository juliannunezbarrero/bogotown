export const medidas = { ancho: 19.6, fondo: 9.5, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // NOTES
  // - The lattice mast is left out: in photo 4 it runs down behind the building, outside the lot.
  // - The real street wall is a blank party wall with one small window. The glazed terrace room and
  //   rear gallery (both set back) are inferred, to meet the minimum-glass rule.
  // - The shop sign texts are not legible in the photos and are generic.

  const linea = z => 1.7 * z / 9.5;             // oblique left edge of the lot
  const xw = z => linea(z) + 0.35;              // left wall (leaves room for awnings and signs)
  const xr = z => 18.62 + 0.9 * (z - 2.2) / 7.3; // oblique right wall
  const F1 = 0.15, F2 = 2.27, B = 9.4;

  // ---------- helpers ----------
  // prism over 4 plan points, with bottom and top height per corner
  function prisma(p, b, t, mat, col, colTop, matTop){
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad([p[i][0], b[i], p[i][1]], [p[j][0], b[j], p[j][1]],
           [p[j][0], t[j], p[j][1]], [p[i][0], t[i], p[i][1]], mat, col);
    }
    cuad([p[0][0], t[0], p[0][1]], [p[1][0], t[1], p[1][1]],
         [p[2][0], t[2], p[2][1]], [p[3][0], t[3], p[3][1]],
         matTop || mat, colTop === undefined ? col : colTop);
  }
  function losa(x0, x1, z0, z1, ya, yb, g, mat, col){
    prisma([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], [ya, yb, yb, ya],
           [ya + g, yb + g, yb + g, ya + g], mat, col);
  }
  // panel and box on the oblique left wall
  function L(z0, z1, y0, y1, d, mat, col){
    cuad([xw(z0) - d, y0, z0], [xw(z1) - d, y0, z1],
         [xw(z1) - d, y1, z1], [xw(z0) - d, y1, z0], mat, col);
  }
  function LB(z0, z1, y0, y1, d, mat, col){
    prisma([[xw(z0) - d, z0], [xw(z1) - d, z1], [xw(z1) + 0.03, z1], [xw(z0) + 0.03, z0]],
           [y0, y0, y0, y0], [y1, y1, y1, y1], mat, col);
  }
  // irregular masonry: individual blocks in varied tones
  function bloques(x0, x1, y0, y1, nx, ny, p, pal, mat){
    const w = (x1 - x0) / nx, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const k = (i * 7 + j * 13 + i * j * 5 + ((i * i) % 11)) % pal.length;
      const s = j % 2 ? w * 0.5 : 0;
      const a = x0 + i * w + s + 0.012;
      const b = Math.min(x1, x0 + (i + 1) * w + s - 0.012);
      if (b - a > 0.04) pano('frente', a, b, y0 + j * h + 0.012, y0 + (j + 1) * h - 0.012, p, mat || 'liso', pal[k]);
    }
  }
  function trazo(x0, y0, x1, y1, w, p, col){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    cuad([x0 - ux + uy, y0 - uy - ux, p], [x1 + ux + uy, y1 + uy - ux, p],
         [x1 + ux - uy, y1 + uy + ux, p], [x0 - ux - uy, y0 - uy + ux, p], 'liso', col);
  }
  const G = {
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
    K: [[0, 0, 0, 1], [0, 0.45, 1, 1], [0.2, 0.55, 1, 0]],
    O: [[0, 0.2, 0, 0.8], [0, 0.8, 0.3, 1], [0.3, 1, 0.8, 1], [0.8, 1, 1, 0.8], [1, 0.8, 1, 0.2], [1, 0.2, 0.7, 0], [0.7, 0, 0.2, 0], [0.2, 0, 0, 0.2]],
    S: [[1, 1, 0, 0.9], [0, 0.9, 0, 0.55], [0, 0.55, 1, 0.45], [1, 0.45, 1, 0.1], [1, 0.1, 0, 0]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    C: [[1, 1, 0.2, 1], [0.2, 1, 0, 0.7], [0, 0.7, 0, 0.2], [0, 0.2, 0.3, 0], [0.3, 0, 1, 0.05]],
    Y: [[0, 1, 0.5, 0.5], [1, 1, 0.5, 0.5], [0.5, 0.5, 0.4, 0]],
    T: [[0, 1, 1, 0.95], [0.5, 1, 0.5, 0]],
    R: [[0, 0, 0, 1], [0, 1, 0.9, 0.8], [0.9, 0.8, 0.1, 0.5], [0.1, 0.5, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.4, 0.8, 0.4]]
  };
  function grafiti(txt, x0, x1, y0, y1, p, w, borde, relleno, extra){
    const n = txt.length, cw = (x1 - x0) / n;
    for (let pasada = 0; pasada < 2; pasada++){
      for (let i = 0; i < n; i++){
        const g = G[txt[i]] || [];
        const lw = cw * 0.72, ox = x0 + i * cw + cw * 0.14, oy = (i % 2) * 0.06;
        for (const s of g){
          trazo(ox + s[0] * lw, y0 + oy + s[1] * (y1 - y0), ox + s[2] * lw, y0 + oy + s[3] * (y1 - y0),
                pasada ? w : w + extra, p - pasada * 0.015, pasada ? relleno : borde);
        }
      }
    }
  }

  // ---------- 1. left block: two storeys and terrace ----------
  const four = v => [v, v, v, v];
  prisma([[xw(F1), F1], [10.8, F1], [10.8, B], [xw(B), B]], four(0), four(4.3), 'ladrillo', 0xa7805f, 0x8c857a, 'concreto');
  // terrace parapets
  caja(xw(F1) + 0.02, 5.2, 4.3, 5.3, F1, F1 + 0.2, 'ladrillo', 0xa8987c);
  prisma([[xw(F1), F1], [xw(F1) + 0.22, F1], [xw(B) + 0.22, B], [xw(B), B]], four(4.3), four(5.3), 'ladrillo', 0x96583e, 0x9a9184, 'concreto');
  caja(xw(F1) + 0.02, 5.2, 5.3, 5.36, F1 - 0.03, F1 + 0.23, 'concreto', 0x918875);

  // upper room, flush with the street wall
  caja(5.2, 7.3, 4.3, 6.5, F1, B, 'ladrillo', 0xa86345);
  prisma([[7.3, F1], [10.8, F1], [10.8, B], [7.3, B]], four(4.3), [6.55, 6.98, 6.98, 6.55], 'ladrillo', 0xb3a68b);
  losa(5.12, 7.35, 0.08, 9.45, 6.5, 6.5, 0.07, 'metal', 0x51483f);
  losa(7.25, 10.8, 0.08, 9.45, 6.55, 6.98, 0.08, 'metal', 0x453d37);

  // ---------- 2. masonry of the left wall ----------
  const naranja = [0xc58f60, 0xbd8252, 0xcc9b6d, 0xb77a50, 0xc79566, 0xb98a64, 0xd0a377];
  const crema = [0xb9ab8f, 0xaea084, 0xc1b498, 0xa89a80, 0xb5a68a];
  const sucio = [0xa99d88, 0xb3a792, 0x9e927e, 0xaa9a82, 0xb9ad99];
  const rojo = [0xb5623f, 0xa95a3b, 0xc0714b, 0xb86c4a, 0x9d543a];
  const gris = [0x86847f, 0x7b7974, 0x908d86, 0x817e77];
  const P1 = F1 - 0.015;
  bloques(0.62, 10.76, 0.1, 2.15, 27, 9, P1, sucio);
  bloques(0.62, 10.76, 2.38, 4.45, 29, 9, P1, naranja);
  bloques(0.42, 10.76, 4.5, 5.28, 27, 4, P1, crema);
  bloques(5.24, 7.28, 5.3, 6.46, 6, 5, P1, rojo);
  bloques(7.3, 9.0, 5.3, 6.5, 6, 6, P1, crema);
  bloques(9.0, 10.76, 5.3, 6.7, 5, 7, P1, gris);
  // toothed joint between cream brick and grey block
  for (let j = 0; j < 4; j++) pano('frente', 8.78, 9.02, 5.35 + j * 0.34, 5.52 + j * 0.34, P1 - 0.006, 'liso', gris[j]);
  // concrete frame
  caja(0.4, 10.8, 2.15, 2.36, F1 - 0.05, F1 + 0.02, 'concreto', 0x9c8f7b);
  caja(0.4, 0.62, 0, 4.5, F1 - 0.04, F1 + 0.02, 'concreto', 0xa39783);
  caja(0.4, 10.8, 4.42, 4.51, F1 - 0.03, F1 + 0.02, 'concreto', 0x9b8e78);
  // plinth
  caja(1.0, 7.1, 0, 0.72, F1 - 0.09, F1 + 0.02, 'concreto', 0xb0a48a);
  // toothed vertical gap
  for (let j = 0; j < 9; j++) pano('frente', 7.22 + (j % 2) * 0.1, 7.38 + (j % 2) * 0.1, 0.15 + j * 0.22, 0.26 + j * 0.22, P1 - 0.006, 'liso', 0x3d352d);
  // plaster patches
  const PM = P1 - 0.008;
  cuad([1.0, 3.2, PM], [2.0, 3.0, PM], [2.1, 4.25, PM], [1.2, 4.2, PM], 'liso', 0xcbc3b8);
  cuad([2.9, 2.4, PM], [3.9, 2.4, PM], [3.6, 4.1, PM], [2.8, 4.0, PM], 'liso', 0xb7ada0);
  cuad([3.9, 2.4, PM], [5.0, 2.4, PM], [5.3, 3.3, PM], [4.3, 2.9, PM], 'liso', 0xd2c5b5);
  cuad([7.7, 0.2, PM], [9.1, 0.2, PM], [9.0, 1.9, PM], [7.9, 1.95, PM], 'liso', 0xb59aa0);

  // ---------- 3. graffiti on the left wall ----------
  const PG = F1 - 0.06;
  trazo(4.95, 2.5, 6.0, 3.8, 0.4, PG, 0x3d4b5c);
  trazo(5.0, 2.55, 6.0, 3.75, 0.26, PG - 0.015, 0x6b8092);
  grafiti('NEKO', 5.75, 10.65, 2.55, 3.85, PG, 0.3, 0x2f3b49, 0x71889b, 0.12);
  grafiti('NYCS', 6.95, 9.95, 4.3, 4.98, PG, 0.2, 0xe4e1da, 0x1b1b1d, 0.12);
  grafiti('TRMCA', 1.7, 7.1, 1.0, 1.9, PG, 0.06, 0x8f887c, 0x2b2a2a, 0.05);
  grafiti('OO', 7.6, 9.1, 0.35, 0.9, PG, 0.09, 0xb77f93, 0x5f7ba8, 0.07);
  grafiti('RA', 9.35, 10.6, 0.5, 1.8, PG, 0.1, 0x8a8078, 0x3a3533, 0.06);
  grafiti('SA', 0.7, 1.45, 2.55, 3.0, PG, 0.05, 0x8a6a4c, 0x3a2d25, 0.03);

  // ---------- 4. terrace: glazed room and pergola ----------
  prisma([[xw(4.5) + 0.23, 4.5], [5.2, 4.5], [5.2, B], [xw(B) + 0.23, B]], four(4.3), four(6.27), 'ladrillo', 0xa88a6c);
  ventana('frente', xw(4.5) + 0.28, 5.15, 4.35, 6.22, 4.49, {vidrio: 0x7f949c, marco: 0x6b5a45, grosor: 0.05, nx: 5, ny: 2});
  // translucent roofing and timber frame
  cuad([1.55, 6.36, 0.25], [5.2, 6.44, 0.25], [5.2, 6.38, 6.6], [1.7, 6.3, 6.6], 'liso', 0xd6cba8);
  caja(1.55, 5.22, 6.25, 6.35, 0.22, 0.32, 'metal', 0x65533f);
  caja(1.62, 5.22, 6.25, 6.33, 4.4, 4.5, 'metal', 0x65533f);
  for (let i = 0; i < 6; i++) caja(1.56 + i * 0.7, 1.63 + i * 0.7, 6.25, 6.36, 0.25, 6.5, 'metal', 0x6f5c46);
  for (let i = 1; i < 4; i++) caja(1.56, 5.2, 6.27, 6.33, 0.25 + i * 1.05, 0.31 + i * 1.05, 'metal', 0x6f5c46);
  caja(1.56, 1.64, 4.3, 6.27, 0.24, 0.32, 'metal', 0x5b4c3c);
  caja(5.12, 5.2, 4.3, 6.4, 0.24, 0.32, 'metal', 0x5b4c3c);
  caja(1.62, 1.7, 4.3, 6.27, 4.36, 4.44, 'metal', 0x5b4c3c);

  // ---------- 5. set-back tower ----------
  prisma([[10.8, F2], [14.4, F2], [14.4, B], [10.8, B]], four(0), [7.0, 7.4, 7.4, 7.0], 'ladrillo', 0xbcae90);
  losa(10.8, 14.46, 2.2, 9.45, 7.0, 7.4, 0.09, 'metal', 0x453b34);
  const P2 = F2 - 0.015;
  bloques(10.84, 14.38, 4.62, 6.98, 11, 13, P2, [0xc6b897, 0xbcae8e, 0xcfc2a3, 0xb6a786, 0xc2b392]);
  caja(10.82, 14.4, 4.4, 4.6, F2 - 0.04, F2 + 0.02, 'concreto', 0x9c917d);
  ventana('frente', 12.0, 12.95, 5.68, 6.55, F2 - 0.03, {vidrio: 0x8b979b, marco: 0x8a7f6d, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});

  // ---------- 6. low right wing ----------
  prisma([[14.4, F2], [xr(F2), F2], [xr(B), B], [14.4, B]], four(0), four(3.5), 'ladrillo', 0xa58468, 0x8d877c, 'concreto');
  caja(14.4, xr(F2), 3.5, 4.4, F2, F2 + 0.2, 'ladrillo', 0xb0704e);
  prisma([[xr(F2) - 0.2, F2], [xr(F2), F2], [xr(B), B], [xr(B) - 0.2, B]], four(3.5), four(4.4), 'ladrillo', 0xa58a6c);
  // zinc sheet over the wall
  losa(14.42, 18.45, 2.17, 2.95, 4.46, 4.4, 0.05, 'metal', 0x6a625a);
  // set-back rear gallery with pale roof
  prisma([[14.4, 6.5], [xr(6.5) - 0.22, 6.5], [xr(B) - 0.22, B], [14.4, B]], four(3.5), four(5.55), 'concreto', 0xa79c86);
  ventana('frente', 14.5, xr(6.5) - 0.3, 3.56, 5.5, 6.49, {vidrio: 0x7f949c, marco: 0x77736b, grosor: 0.05, nx: 6, ny: 2});
  inclinado(14.4, xr(6.5) - 0.2, 5.58, 6.4, 5.8, 9.4, 'metal', 0xd3d6d6);
  caja(14.4, xr(6.5) - 0.2, 5.52, 5.6, 6.38, 6.5, 'metal', 0xc6c9c9);
  caja(14.4, xr(6.5) - 0.2, 5.5, 5.8, 9.3, 9.4, 'concreto', 0xa79c86);
  // vent pipe
  caja(15.95, 16.03, 3.5, 5.75, 3.4, 3.48, 'metal', 0x3a3a3a);

  // ---------- 7. masonry and graffiti of the right wall ----------
  bloques(10.84, 18.58, 0.08, 2.0, 21, 8, P2, [0xa79f93, 0xb3aba0, 0x9b9185, 0xada293, 0xbcb3a6]);
  bloques(10.84, 18.58, 2.12, 4.38, 21, 10, P2, [0xb4714c, 0xc08762, 0xa9785a, 0xb98f70, 0xa86a49]);
  caja(10.82, 18.6, 1.99, 2.12, F2 - 0.03, F2 + 0.02, 'concreto', 0x95897a);
  // grey pieces with yellow outline
  const PA = F2 - 0.03;
  const piezas = [[11.4, 14.95], [15.08, 18.2]];
  for (let q = 0; q < 2; q++){
    const a = piezas[q][0], b = piezas[q][1];
    pano('frente', a, b, 2.75, 4.12, PA, 'liso', 0xa58c35);
    pano('frente', a + 0.07, b - 0.07, 2.82, 4.05, PA - 0.01, 'liso', 0x7f8083);
    grafiti(q ? 'RAMS' : 'AMTO', a + 0.15, b - 0.15, 3.03, 3.8, PA - 0.02, 0.13, 0x9a8536, 0x8f9092, 0.07);
  }
  grafiti('SMC', 11.3, 15.35, 0.4, 1.6, PA - 0.01, 0.3, 0x35404a, 0xdcdcd8, 0.12);
  grafiti('TOAS', 15.6, 18.45, 0.45, 1.2, PA - 0.01, 0.15, 0x2d2d3d, 0xa3a4bf, 0.1);
  cuad([16.9, 1.35, PA], [18.0, 1.35, PA], [17.6, 1.95, PA], [17.3, 1.95, PA], 'liso', 0xb0605a);
  // unfinished toothed end
  for (let j = 0; j < 9; j++) pano('frente', 18.42, 18.55, 2.2 + j * 0.24, 2.31 + j * 0.24, PA, 'liso', 0x4a3a30);

  // ---------- 8. left facade: brick with ground-floor shops ----------
  L(F1, B, 2.55, 4.42, 0.012, 'ladrillo', 0x9b5b40);
  LB(F1, B, 2.32, 2.56, 0.1, 'concreto', 0xa1937f);
  LB(F1, B, 4.36, 4.5, 0.08, 'concreto', 0x93806a);
  LB(F1, B, 5.24, 5.34, 0.08, 'concreto', 0x93806a);
  // openwork brick parapet
  for (let i = 0; i < 26; i++){
    const z = 0.35 + i * 0.345;
    L(z, z + 0.17, 4.62, 4.84, 0.02, 'liso', 0x4d2e23);
    L(z + 0.1, z + 0.27, 4.92, 5.14, 0.02, 'liso', 0x55332a);
  }
  // upper windows
  const vz = [[1.9, 3.4], [6.3, 7.8]];
  for (const v of vz){
    LB(v[0] - 0.08, v[1] + 0.08, 2.84, 4.13, 0.05, 'concreto', 0xb5a692);
    L(v[0], v[1], 2.92, 4.05, 0.065, 'vidrio', 0x5f7078);
    for (let k = 0; k <= 3; k++){
      const z = v[0] + (v[1] - v[0]) * k / 3;
      LB(z - 0.025, z + 0.025, 2.92, 4.05, 0.09, 'metal', 0x4a4038);
    }
    LB(v[0], v[1], 3.68, 3.73, 0.09, 'metal', 0x4a4038);
  }
  // shopfronts
  L(F1, B, 0, 2.32, 0.012, 'ladrillo', 0x8c5a43);
  const loc = [[0.7, 2.6, 0x4a3b33], [3.0, 4.6, 0x2f3a45], [5.0, 6.7, 0x3a3230], [7.1, 8.9, 0x42506a]];
  for (let i = 0; i < loc.length; i++){
    const a = loc[i][0], b = loc[i][1], m = (a + b) / 2;
    LB(a, b, 0, 2.1, 0.03, 'metal', loc[i][2]);
    L(a + 0.08, m - 0.04, 0.5, 1.98, 0.045, 'vidrio', 0x3f4a50);
    L(m + 0.04, b - 0.08, 0.05, 1.98, 0.045, 'vidrio', 0x353d42);
    LB(m - 0.03, m + 0.03, 0, 2.1, 0.07, 'metal', 0x8b8680);
  }
  // posters
  for (let i = 0; i < 6; i++) L(7.2 + i * 0.13, 7.3 + i * 0.13, 0.7 + (i % 2) * 0.45, 1.05 + (i % 2) * 0.45, 0.055, 'liso', [0xc9507a, 0xe0d7c4, 0x4f7fb5][i % 3]);
  // dark awning
  prisma([[xw(0.5) - 0.32, 0.5], [xw(3.9) - 0.32, 3.9], [xw(3.9) + 0.02, 3.9], [xw(0.5) + 0.02, 0.5]],
         [2.0, 2.0, 2.12, 2.12], [2.1, 2.1, 2.36, 2.36], 'liso', 0x27282b);
  // signs
  function letrero(z0, z1, y0, y1, txt, fondo, tinta){
    const p = linea(z1) + 0.02;
    caja(p + 0.01, p + 0.36, y0, y1, z0, z1, 'liso', fondo);
    aviso('izq', z0, z1, y0, y1, p, txt, {fondo: fondo, tinta: tinta});
  }
  letrero(1.5, 3.1, 2.4, 2.78, 'CAFETERIA', 0xe6e2da, 0x7a2f2a);
  letrero(4.3, 5.9, 2.15, 2.95, 'MISCELANEA', 0xa9cbd8, 0x23466e);
  letrero(6.5, 8.1, 2.1, 2.8, 'PAPELERIA', 0xdcd8c8, 0x2d5c86);

  // ---------- 9. back ----------
  caja(xw(B) + 0.02, 10.8, 2.25, 2.45, 9.38, 9.44, 'concreto', 0x9a8f7e);
  ventana('fondo', 3.4, 4.7, 2.95, 4.0, 9.41, {vidrio: 0x66757c, marco: 0x5a5148, nx: 2});
  ventana('fondo', 7.6, 8.9, 2.95, 4.0, 9.41, {vidrio: 0x66757c, marco: 0x5a5148, nx: 2});
  ventana('fondo', 12.0, 13.1, 5.4, 6.4, 9.41, {vidrio: 0x66757c, marco: 0x5a5148, nx: 2});
}
