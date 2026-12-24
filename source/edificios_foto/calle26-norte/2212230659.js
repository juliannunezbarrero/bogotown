export const medidas = { ancho: 153.7, fondo: 121.8, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x55544f, GRISO = 0x45443f, NEGRO = 0x1b1c1e, BLANCO = 0xd2d3d0, LAD = 0x80554a, LADO = 0x694439;
  const OLIVA = 0x77735f, OLIVO = 0x625f50, CUB = 0x77756f, CONC = 0xa19d93, ROJO = 0xd8383a, VID = 0x2c363c, MET = 0x8d9193;

  // parapet ring on an axis-aligned roof
  function pretil(x0, x1, z0, z1, y, h, mat, col){
    const t = 0.3;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
  }
  function volumen(x0, x1, z0, z1, h, mat, col, cap){
    caja(x0, x1, 0, h - 0.5, z0, z1, mat, col);
    techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, h - 0.48, 'concreto', CUB);
    pretil(x0, x1, z0, z1, h - 0.5, 0.5, mat, cap);
  }

  // ===== 1. GREY PAVILION (oblique main front) =====
  const A = [9.4, 10.7], B = [33.8, 1.5], C = [33.8, 26.5], D = [4.6, 26.5];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
  const nx = uz, nz = -ux; // outward, towards the street
  const H = 6.2;
  const P = (s, y, d) => [A[0] + ux * s + nx * d, y, A[1] + uz * s + nz * d];
  const Q = (s0, s1, y0, y1, d, mat, col) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), mat, col);
  function bloque(s0, s1, y0, y1, d0, d1, mat, col){
    Q(s0, s1, y0, y1, d1, mat, col);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), mat, col);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), mat, col);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), mat, col);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), mat, col);
  }
  caja(11.5, 33, 0, 5.7, 13, 26.5, 'liso', GRISO);
  // side and rear walls, roof
  cuad([A[0], 0, A[1]], [D[0], 0, D[1]], [D[0], H, D[1]], [A[0], H, A[1]], 'liso', GRIS);
  cuad([B[0], 0, B[1]], [C[0], 0, C[1]], [C[0], H, C[1]], [B[0], H, B[1]], 'liso', GRIS);
  cuad([D[0], 0, D[1]], [C[0], 0, C[1]], [C[0], H, C[1]], [D[0], H, D[1]], 'liso', GRIS);
  cuad([A[0], H - 0.3, A[1]], [B[0], H - 0.3, B[1]], [C[0], H - 0.3, C[1]], [D[0], H - 0.3, D[1]], 'concreto', CUB);
  // front wall around the recessed shopfront
  const S0 = 0.9, S1 = 21.3, YD = 4.4, R = -0.7;
  Q(0, L, YD, H, 0, 'liso', GRIS);
  Q(0, S0, 0, YD, 0, 'liso', GRIS);
  Q(S1, L, 0, YD, 0, 'liso', GRIS);
  bloque(0, L, H - 0.08, H + 0.04, -0.3, 0.06, 'metal', 0x6b6a66);
  Q(0, L, 4.36, 4.4, 0.012, 'liso', GRISO);
  Q(S1, L, 0, 0.2, 0.02, 'liso', GRISO);
  [S0, S1].forEach(s => cuad(P(s, 0, R), P(s, 0, 0), P(s, YD, 0), P(s, YD, R), 'liso', NEGRO));
  cuad(P(S0, YD, R), P(S1, YD, R), P(S1, YD, 0), P(S0, YD, 0), 'liso', NEGRO);
  Q(S0, S1, 0, YD, R - 0.06, 'liso', NEGRO);
  bloque(S0, S1, 0, 0.18, R, 0, 'concreto', 0x77756e);
  bloque(5.2, 5.85, 0, YD, R, 0, 'liso', GRIS);
  // white projecting canopy
  bloque(1.7, 22.2, 4.4, 4.66, 0, 0.85, 'metal', BLANCO);
  // LED screen
  bloque(S0 + 0.05, 5.15, 0.25, 3.6, R, R + 0.25, 'liso', NEGRO);
  Q(S0 + 0.25, 4.95, 0.45, 3.42, R + 0.27, 'vidrio', 0x3c3436);
  Q(S0 + 0.25, 4.95, 0.75, 0.95, R + 0.29, 'liso', 0x9b6140);
  Q(2.0, 2.2, 0.5, 0.7, R + 0.29, 'liso', ROJO);
  Q(3.2, 3.4, 0.5, 0.7, R + 0.29, 'liso', ROJO);
  // glazing
  function vidriera(s0, s1, n, y0, y1){
    Q(s0, s1, y0, y1, R, 'vidrio', VID);
    for (let i = 0; i <= n; i++){
      const s = s0 + (s1 - s0) * i / n;
      const a = Math.max(s0, s - 0.05), b = Math.min(s1, s + 0.05);
      bloque(a, b, y0, y1, R, R + 0.12, 'metal', NEGRO);
    }
    bloque(s0, s1, y1 - 0.1, y1, R, R + 0.12, 'metal', NEGRO);
    bloque(s0, s1, y0, y0 + 0.1, R, R + 0.12, 'metal', NEGRO);
  }
  vidriera(5.85, 8.6, 3, 0.18, 3.75);
  Q(5.9, 8.55, 2.62, 2.72, R + 0.1, 'metal', NEGRO);
  Q(7.05, 7.1, 1.0, 1.9, R + 0.16, 'metal', MET);
  Q(7.55, 7.6, 1.0, 1.9, R + 0.16, 'metal', MET);
  vidriera(8.6, 15.1, 4, 0.18, 3.75);
  vidriera(15.1, S1, 4, 0.18, 3.75);
  // information panel between the panes
  bloque(15.1, 15.9, 0.25, 3.1, R, R + 0.2, 'liso', 0xc9cdd0);
  for (let i = 0; i < 3; i++) Q(15.18, 15.82, 0.5 + i * 0.85, 1.1 + i * 0.85, R + 0.22, 'liso', 0x59656d);
  // small plate on the pillar
  Q(5.4, 5.65, 1.75, 1.95, 0.02, 'liso', BLANCO);

  // block lettering for the oblique wall
  const F = {
    C: ['111','100','100','100','111'], O: ['111','101','101','101','111'],
    N: ['1001','1101','1011','1001','1001'], S: ['111','100','111','001','111'],
    T: ['111','010','010','010','010'], R: ['111','101','110','101','101'],
    U: ['101','101','101','101','111'], I: ['1','1','1','1','1'],
    E: ['111','100','110','100','111'], P: ['111','101','111','100','100'],
    L: ['100','100','100','100','111'], A: ['111','101','111','101','101'],
    F: ['111','100','110','100','100'], D: ['110','101','101','101','110'],
    B: ['110','101','110','101','110']
  };
  function letras(txt, s0, s1, y0, y1, d, col){
    let n = -1;
    for (const c of txt) n += F[c][0].length + 1;
    const w = (s1 - s0) / n, h = (y1 - y0) / 5;
    let k = 0;
    for (const c of txt){
      const g = F[c];
      for (let r = 0; r < 5; r++){
        let i = 0;
        while (i < g[r].length){
          if (g[r][i] === '1'){
            let j = i;
            while (j < g[r].length && g[r][j] === '1') j++;
            Q(s0 + (k + i) * w, s0 + (k + j) * w, y1 - (r + 1) * h, y1 - r * h, d, 'liso', col);
            i = j;
          } else i++;
        }
      }
      k += g[0].length + 1;
    }
  }
  letras('BOATERRA', 2.4, 3.7, 1.85, 2.1, R + 0.29, 0xe8e8e8);
  letras('CONSTRUCCIONES', 22.1, 25.1, 2.42, 2.69, 0.03, 0x111111);
  letras('PLANIFICADAS', 22.1, 25.1, 2.02, 2.34, 0.03, 0x111111);
  // red logo: open ring with stem
  bloque(22.9, 24.2, 2.85, 4.12, 0, 0.08, 'liso', ROJO);
  for (let i = 0; i < 14; i++){
    const a0 = -Math.PI / 2 + 0.35 + i * (2 * Math.PI - 0.7) / 14;
    const a1 = a0 + (2 * Math.PI - 0.7) / 14;
    const p = (a, r) => P(23.55 + Math.cos(a) * r, 3.55 + Math.sin(a) * r, 0.1);
    cuad(p(a0, 0.3), p(a0, 0.4), p(a1, 0.4), p(a1, 0.3), 'liso', 0x3a3634);
  }
  Q(23.38, 23.46, 2.97, 3.27, 0.1, 'liso', 0x3a3634);
  Q(23.64, 23.72, 2.97, 3.27, 0.1, 'liso', 0x3a3634);

  // pavilion roof vents (black goosenecks)
  [[19, 21], [21, 21.5], [25.5, 21]].forEach(v => {
    caja(v[0], v[0] + 0.35, 5.7, 7.3, v[1], v[1] + 0.35, 'metal', NEGRO);
    caja(v[0] - 0.35, v[0] + 0.35, 7.3, 7.6, v[1], v[1] + 0.35, 'metal', NEGRO);
  });

  // ===== 2. BRICK VOLUME BEHIND THE PAVILION =====
  volumen(6, 22, 26.4, 39.4, 10.5, 'ladrillo', LAD, LADO);
  volumen(22, 34.7, 26.4, 39.4, 8, 'ladrillo', LAD, LADO);
  aviso('frente', 7, 15, 7.3, 8.9, 26.35, 'EL TIEMPO', {fondo: LAD, tinta: 0x33353a});
  // oblique rear-left body
  const T = [[6, 39.4], [34.7, 39.4], [34.7, 54], [32.5, 54]];
  for (let i = 0; i < 4; i++){
    const a = T[i], b = T[(i + 1) % 4];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 8, b[1]], [a[0], 8, a[1]], 'ladrillo', LAD);
  }
  cuad([6, 8, 39.4], [34.7, 8, 39.4], [34.7, 8, 54], [32.5, 8, 54], 'concreto', CUB);
  rejilla(27.5, 38.5, 1.2, 7.2, 3, 2, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 6, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.5, margenY: 0.7});

  // ===== 3. CENTRAL BRICK BUILDING =====
  volumen(34.6, 78, 20.4, 72, 10, 'ladrillo', LAD, LADO);
  caja(34.6, 78, 3.7, 4.1, 20.15, 20.4, 'concreto', CONC);
  rejilla(35.2, 77.4, 0.4, 3.5, 11, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 20.4, {vidrio: VID, marco: NEGRO, nx: 3}), {margenX: 0.35, margenY: 0.05});
  rejilla(53, 77.4, 5, 6.8, 6, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 20.4, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.5, margenY: 0.05});
  for (let x = 38; x < 78; x += 4) pano('frente', x, x + 0.07, 4.1, 9.5, 20.37, 'liso', LADO);
  aviso('frente', 38, 50, 7.0, 8.9, 20.33, 'EL TIEMPO', {fondo: LAD, tinta: 0x33353a});
  // raised brick block on the roof
  caja(46, 66, 9.5, 11.6, 34, 52, 'ladrillo', LAD);
  caja(45.9, 66.1, 11.6, 11.75, 33.9, 52.1, 'concreto', 0x8a857b);

  // ===== 4. RIBBED METAL HALL =====
  volumen(78, 103.2, 21, 72, 7.2, 'metal', OLIVA, OLIVO);
  for (let x = 78.6; x < 103; x += 0.8) caja(x, x + 0.18, 3.6, 7.2, 20.88, 21, 'metal', OLIVO);
  rejilla(78.6, 102.8, 0.3, 3.3, 6, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 21, {vidrio: VID, marco: NEGRO, nx: 3}), {margenX: 0.4, margenY: 0.05});
  // long skylights
  for (let i = 0; i < 5; i++){
    const z = 28 + i * 8;
    inclinado(81, 100, 6.72, z, 7.9, z + 2.2, 'vidrio', 0x71838b);
    inclinado(81, 100, 7.9, z + 2.2, 6.72, z + 3.2, 'metal', MET);
    [81, 100].forEach(x => cuad([x, 6.7, z], [x, 6.7, z + 3.2], [x, 7.9, z + 2.2], [x, 7.9, z + 2.2], 'metal', MET));
  }
  volumen(103.2, 107, 42.8, 70, 7.2, 'metal', OLIVA, OLIVO);

  // ===== 5. RIGHT WING: brick upper floor over a recessed ground floor =====
  volumen(103.2, 116, 22, 42.8, 8, 'ladrillo', LAD, LADO);
  rejilla(103.8, 114.6, 0.5, 7, 3, 2, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 22, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.4, margenY: 0.6});
  caja(115.2, 153, 0, 3.6, 13.2, 35, 'concreto', 0x8c877d);
  caja(115.2, 153, 3.6, 8.5, 11.5, 35, 'ladrillo', LAD);
  techo(115.5, 152.7, 11.8, 34.7, 8.52, 'concreto', CUB);
  pretil(115.2, 153, 11.5, 35, 8.5, 0.5, 'ladrillo', LADO);
  caja(115.2, 153, 3.4, 3.75, 11.4, 13.2, 'concreto', CONC);
  for (let i = 0; i <= 7; i++){
    const x = 115.2 + i * 5.32;
    caja(x, x + 0.5, 0, 3.4, 11.6, 12.1, 'concreto', 0xbcb8ae);
  }
  rejilla(115.6, 152.8, 0.3, 3.2, 7, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 13.2, {vidrio: VID, marco: NEGRO, nx: 3}), {margenX: 0.4, margenY: 0.05});
  rejilla(115.6, 152.8, 5, 6.7, 7, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 11.5, {vidrio: VID, marco: NEGRO, nx: 3}), {margenX: 0.8, margenY: 0.05});
  rejilla(14, 34.5, 5, 6.7, 4, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 153, {vidrio: VID, marco: NEGRO, nx: 3}), {margenX: 0.7, margenY: 0.05});
  rejilla(117, 152, 1, 7.4, 7, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 35, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.9, margenY: 0.8});
  rejilla(12, 21.5, 5, 6.7, 2, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 115.2, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.7, margenY: 0.05});

  // ===== 6. REAR WING AND BACK FACADES =====
  volumen(33.8, 56, 71.9, 120, 9, 'ladrillo', LAD, LADO);
  rejilla(73, 119, 0.8, 8, 9, 2, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 33.8, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('der', a, b, c, d, 56, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.9, margenY: 0.9});
  rejilla(35, 55, 0.8, 8, 4, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 120, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.9, margenY: 0.9});
  rejilla(57.5, 77, 0.8, 8.8, 4, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 72, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.9, margenY: 1});
  // loading doors of the hall
  for (let i = 0; i < 4; i++){
    const x = 80 + i * 5.7;
    caja(x, x + 4, 0, 4, 72, 72.12, 'metal', MET);
    for (let k = 1; k < 5; k++) pano('fondo', x, x + 4, k * 0.8, k * 0.8 + 0.05, 72.14, 'metal', 0x62666a);
  }
  rejilla(44, 69, 4.4, 6.2, 5, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 107, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.8, margenY: 0.05});

  // ===== 7. ROOF EQUIPMENT =====
  function equipo(x, z, y, w, f, h){
    caja(x, x + w, y, y + h, z, z + f, 'metal', MET);
    techo(x + 0.3, x + w - 0.3, z + 0.3, z + f - 0.3, y + h + 0.02, 'metal', 0x4c5053);
  }
  equipo(9, 31, 10, 2.2, 1.8, 1.1);
  equipo(38, 28, 9.5, 3, 2, 1.4);
  equipo(70, 30, 9.5, 3, 2.4, 1.4);
  equipo(70, 58, 9.5, 3, 2.4, 1.4);
  equipo(124, 22, 8.5, 3, 2, 1.2);
  equipo(140, 24, 8.5, 3, 2, 1.2);
  equipo(43, 88, 8.5, 3, 2.4, 1.3);
  equipo(43, 106, 8.5, 3, 2.4, 1.3);
  // mobile-phone antennas
  function antena(x, z, y, h){
    caja(x, x + 0.12, y, y + h, z, z + 0.12, 'metal', MET);
    caja(x - 0.5, x + 0.62, y + h * 0.55, y + h * 0.55 + 0.08, z, z + 0.12, 'metal', MET);
    caja(x - 0.5, x - 0.24, y + h * 0.4, y + h, z - 0.08, z + 0.12, 'liso', 0xb9bcbc);
    caja(x + 0.36, x + 0.62, y + h * 0.4, y + h, z - 0.08, z + 0.12, 'liso', 0xb9bcbc);
  }
  antena(23.5, 29, 7.5, 3.6);
  antena(25.3, 29, 7.5, 4);
  antena(130, 20, 8.5, 3);
  antena(134, 20, 8.5, 3.4);
  // slender mast
  caja(29.5, 29.6, 7.5, 15, 29, 29.1, 'metal', 0x777b7d);
}
