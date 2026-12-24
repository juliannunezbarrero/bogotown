export const medidas = { ancho: 15.1, fondo: 25.2, alto: 6.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd6d6d2, OR = 0xc9482b, ORD = 0xa83a22;
  const BK = 0x2c2d30, BK2 = 0x1d1e20, GL = 0x2b3238, DK = 0x25272a;
  const GR = 0x8f8f8a, POST = 0xc3cbcf, RED = 0xc02a24;
  const E = 9.5, R = 15.1, ZB = 18.7, ZC = 25.1;

  // convex polygon with an even number of points, drawn on plane z
  function poligono(pts, z, mat, col){
    let cx = 0, cy = 0;
    const n = pts.length;
    for (const p of pts){ cx += p[0] / n; cy += p[1] / n; }
    for (let i = 0; i < n; i += 2){
      const a = pts[i], b = pts[(i + 1) % n], c = pts[(i + 2) % n];
      cuad([cx, cy, z], [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], mat, col);
    }
  }
  function canto(pts, z0, z1, mat, col){
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], mat, col);
    }
  }

  // ---------- WHITE BUILDING (EVANS) ----------
  caja(0, E, 0, 2.4, 0.3, ZB, 'liso', W);
  caja(0, E, 2.4, 5.2, 0, ZB, 'liso', W);
  // parapets
  caja(0, E, 5.2, 6.3, 0, 0.25, 'liso', W);
  caja(0, 0.2, 5.2, 6.0, 0.25, ZB, 'liso', W2);
  caja(E - 0.2, E, 5.2, 6.0, 0.25, ZB, 'liso', W2);
  caja(0.2, E - 0.2, 5.2, 5.6, ZB - 0.2, ZB, 'liso', W2);
  caja(0, E, 6.3, 6.35, -0.04, 0.29, 'metal', 0xb9b9b5);
  // low metal roof behind the parapet
  inclinado(0.2, E - 0.2, 5.25, 0.25, 5.85, 9.4, 'metal', 0x9a9c9b);
  inclinado(0.2, E - 0.2, 5.85, 9.4, 5.25, ZB - 0.2, 'metal', 0x8f9190);
  caja(0.2, E - 0.2, 5.8, 5.9, 9.25, 9.55, 'metal', 0x858786);

  // orange panels, three on each side of the logo
  for (const r of [[0.25, 3.2], [6.3, 9.42]]){
    rejilla(r[0], r[1], 4.95, 6.25, 3, 1, (a0, a1, y0, y1) => {
      caja(a0 + 0.02, a1 - 0.02, y0, y1, -0.07, 0, 'liso', OR);
      caja(a0 + 0.02, a1 - 0.02, y0, y0 + 0.03, -0.085, -0.07, 'liso', ORD);
    }, {margenX: 0, margenY: 0});
  }

  // EVANS emblem
  const hoja = [[3.6, 5.95], [4.1, 6.4], [4.8, 6.62], [5.4, 6.68], [6.0, 6.7],
    [6.0, 6.1], [5.5, 5.7], [4.9, 5.5], [4.3, 5.44], [3.65, 5.44]];
  poligono(hoja, -0.25, 'liso', OR);
  canto(hoja, -0.25, 0, 'liso', ORD);
  function lente(hw, hh){
    const p = [], N = 10;
    for (let i = 0; i < N; i++){
      const t = -1 + 2 * i / N;
      p.push([4.8 + hw * t, 6.05 + hh * (1 - t * t)]);
    }
    for (let i = 0; i < N; i++){
      const t = 1 - 2 * i / N;
      p.push([4.8 + hw * t, 6.05 - hh * (1 - t * t)]);
    }
    return p;
  }
  poligono(lente(1.1, 0.43), -0.265, 'liso', 0xf4f4f2);
  poligono(lente(1.02, 0.385), -0.275, 'liso', 0x2a2a2a);
  poligono(lente(0.98, 0.355), -0.285, 'liso', 0xf4f4f2);
  aviso('frente', 4.1, 5.5, 5.9, 6.2, -0.295, 'EVANS', {fondo: 0xf4f4f2, tinta: 0x1c1c1c});
  aviso('frente', 3.6, 6.0, 5.1, 5.41, -0.02, 'evans.com.co', {fondo: W, tinta: 0x1c1c1c});
  aviso('frente', 3.6, 6.0, 4.9, 5.07, -0.02, 'Sistemas de Presión-Generadores', {fondo: W, tinta: 0x333333});

  // three product billboards
  const carteles = [[0.4, 2.85, 'Generadores'], [3.38, 5.85, 'Sistemas de Presión'], [6.48, 8.95, 'Compresores']];
  for (const c of carteles){
    caja(c[0], c[1], 3.18, 4.45, -0.12, 0, 'metal', 0xaab2b6);
    pano('frente', c[0] + 0.03, c[1] - 0.03, 3.21, 4.42, -0.13, 'liso', POST);
    aviso('frente', c[0] + 0.65, c[1] - 0.65, 3.23, 3.38, -0.14, c[2], {fondo: POST, tinta: 0x4a5558});
  }
  const q = (a0, a1, y0, y1, col, z) => pano('frente', a0, a1, y0, y1, z || -0.145, 'liso', col);
  // generators
  q(0.7, 1.12, 3.8, 4.15, 0x3a3b36); q(0.76, 1.06, 4.02, 4.12, 0xd0aa35, -0.155);
  q(1.16, 1.55, 3.8, 4.18, 0x4a4a42); q(1.22, 1.5, 4.04, 4.15, 0xd0aa35, -0.155);
  q(0.75, 1.1, 3.45, 3.75, 0x33342f); q(0.8, 1.05, 3.62, 3.72, 0xc9a02f, -0.155);
  q(1.2, 1.55, 3.45, 3.73, 0x9d3a2c);
  q(1.65, 2.65, 3.5, 4.0, 0x55777a); q(1.75, 2.65, 4.0, 4.3, 0x7d9a9b);
  q(1.78, 2.1, 3.6, 3.92, 0x2f4a4d, -0.155);
  // pressure systems
  q(3.6, 4.05, 3.5, 4.38, 0xe3e8e6); q(3.68, 3.8, 3.6, 4.28, 0x68807f, -0.155);
  for (let i = 0; i < 4; i++){
    const a = 4.12 + i * 0.2;
    q(a, a + 0.15, 3.5, 4.15, i % 2 ? 0x4c5957 : 0x3b4a49);
    q(a, a + 0.15, 3.44, 3.52, RED, -0.155);
  }
  q(4.98, 5.25, 3.5, 4.15, RED); q(5.34, 5.56, 3.5, 4.02, 0xcf3d33);
  q(5.04, 5.19, 3.75, 3.92, 0xe8d8d0, -0.155);
  // compressors
  q(6.95, 7.4, 3.75, 4.38, 0x5d7f83); q(7.02, 7.33, 4.05, 4.3, 0x39575b, -0.155);
  q(7.5, 7.82, 3.6, 4.25, 0xb8322a); q(7.9, 8.6, 3.62, 3.9, RED);
  q(8.0, 8.3, 3.9, 4.1, 0x3a3a3a); q(7.05, 7.6, 3.45, 3.68, 0xcb3a30);

  // projecting white fascia over the shopfront
  caja(0, E, 2.4, 2.78, -0.6, 0, 'liso', 0xeeeeeb);
  caja(0, E, 2.78, 2.82, -0.63, 0, 'metal', 0xc4c4c0);
  aviso('frente', 1.6, 7.9, 2.46, 2.72, -0.615, 'Innovación en Soluciones para Agua, Aire y Energía.', {fondo: 0xeeeeeb, tinta: 0x202020});
  aviso('frente', 8.35, 9.4, 2.5, 2.64, -0.615, 'AK 45 N° 127B-61', {fondo: 0xeeeeeb, tinta: 0x444444});

  // pillars and plinth
  for (const p of [[0, 0.14], [2.95, 3.38], [6.3, 6.52], [9.25, E]]){
    caja(p[0], p[1], 0, 2.4, -0.02, 0.3, 'liso', W);
    caja(p[0], p[1], 0, 0.22, -0.035, -0.02, 'liso', 0x55565a);
  }
  caja(0.14, 2.95, 0, 0.24, 0.05, 0.3, 'liso', W2);
  caja(6.52, 9.25, 0, 0.24, 0.05, 0.3, 'liso', W2);
  caja(3.38, 6.3, 0, 0.08, 0.05, 0.3, 'liso', 0x77777a);

  // left bay: folded grille and shop window
  ventana('frente', 0.14, 0.85, 0.24, 2.38, 0.3, {vidrio: GL, marco: DK});
  ventana('frente', 0.85, 2.95, 0.24, 2.38, 0.3, {vidrio: GL, marco: DK, nx: 2});
  for (let i = 0; i < 12; i++){
    const y = 0.3 + i * 0.175;
    caja(0.14, 0.72, y, y + 0.045, 0.1, 0.14, 'metal', 0xe2e2de);
  }
  for (const x of [0.14, 0.41, 0.68]) caja(x, x + 0.04, 0.24, 2.4, 0.09, 0.15, 'metal', 0xe2e2de);

  // centre bay: window and double entrance door
  ventana('frente', 3.38, 4.7, 0.08, 2.38, 0.3, {vidrio: GL, marco: DK});
  ventana('frente', 4.7, 5.5, 0.08, 2.38, 0.3, {vidrio: 0x222a30, marco: DK});
  ventana('frente', 5.5, 6.3, 0.08, 2.38, 0.3, {vidrio: 0x222a30, marco: DK});
  caja(5.38, 5.42, 0.85, 1.45, 0.18, 0.3, 'metal', 0xc0c0c0);
  caja(5.58, 5.62, 0.85, 1.45, 0.18, 0.3, 'metal', 0xc0c0c0);
  pano('frente', 4.95, 5.22, 1.6, 1.85, 0.27, 'liso', 0xe8e4e0);

  // right bay: window behind horizontal security bars
  ventana('frente', 6.52, 9.25, 0.24, 2.38, 0.3, {vidrio: GL, marco: DK, nx: 2});
  for (let i = 0; i < 12; i++){
    const y = 0.3 + i * 0.175;
    caja(6.52, 9.25, y, y + 0.04, 0.1, 0.13, 'metal', 0xdededa);
  }
  for (let i = 0; i < 6; i++){
    const x = 6.52 + i * 0.538;
    caja(x, x + 0.04, 0.24, 2.4, 0.09, 0.14, 'metal', 0xdededa);
  }

  // ---------- BLACK BUILDING (AUTOS DEL CASTILLO) ----------
  caja(E, R, 2.25, 5.5, 0, ZC, 'liso', BK);
  caja(E, R, 0, 2.25, 6.6, ZC, 'liso', 0x77777a);
  caja(12.5, R, 0, 2.25, 4.2, 6.6, 'liso', 0x55565a);
  caja(E, 9.85, 0, 2.25, 0, 0.35, 'liso', BK);
  caja(12.2, 12.5, 0, 2.25, 0, 6.6, 'liso', BK2);
  caja(14.8, R, 0, 2.25, 0, 4.2, 'liso', BK);
  pano('der', 0.35, 6.6, 0, 2.25, E + 0.01, 'liso', 0xb5b5b0);
  // garage back walls and floors
  pano('frente', E + 0.1, 12.2, 0, 2.2, 6.58, 'liso', 0x34363a);
  ventana('frente', 10.1, 11.7, 0.9, 2.0, 6.57, {vidrio: 0x3b444a, marco: BK2, nx: 2});
  pano('frente', 12.5, 14.8, 0, 2.2, 4.18, 'liso', 0x44464a);
  ventana('frente', 13.5, 14.6, 0.1, 2.05, 4.17, {vidrio: 0x5b656a, marco: 0x8a8a88, nx: 2});
  techo(E, 12.2, 0.02, 6.6, 0.02, 'concreto', 0x7d7b76);
  techo(12.5, 14.8, 0.02, 4.2, 0.02, 'concreto', 0x7d7b76);

  // parapets and roof
  caja(E, R, 5.5, 6.38, 0, 0.25, 'liso', BK);
  caja(E, E + 0.2, 5.5, 6.1, 0.25, ZC, 'liso', GR);
  caja(R - 0.2, R, 5.5, 6.1, 0.25, ZC, 'liso', GR);
  caja(E + 0.2, R - 0.2, 5.5, 5.85, ZC - 0.2, ZC, 'liso', GR);
  caja(E, R, 6.38, 6.42, -0.03, 0.28, 'metal', 0x46474a);
  inclinado(E + 0.2, R - 0.2, 5.55, 0.25, 6.0, 12.5, 'metal', 0x8d8f8e);
  inclinado(E + 0.2, R - 0.2, 6.0, 12.5, 5.55, ZC - 0.2, 'metal', 0x858786);
  for (const z of [6, 17]) caja(11.3, 13.3, 5.5, 6.0, z, z + 1.2, 'vidrio', 0xa9b4b5);

  // grey rear and party walls
  pano('fondo', E, R, 0, 5.5, ZC + 0.02, 'concreto', GR);
  pano('der', 0.4, ZC, 2.25, 5.5, R - 0.001, 'concreto', GR);

  // lintels above the car entrances
  caja(12.3, R, 2.12, 2.72, -0.28, 0, 'liso', 0x27282b);
  caja(12.3, R, 2.72, 2.76, -0.31, 0, 'metal', 0x3b3c40);
  caja(E, 12.3, 2.18, 2.3, -0.06, 0.1, 'metal', 0x3a3b3e);
  caja(9.85, 12.2, 2.0, 2.25, 0.1, 0.3, 'metal', 0x4a4b4e);
  caja(12.5, 14.8, 1.95, 2.25, 0.1, 0.35, 'metal', 0x4a4b4e);
  aviso('frente', 14.05, 15.0, 2.77, 2.92, -0.02, 'AK 45 # 127B-63', {fondo: BK, tinta: 0xdddddd});
  aviso('frente', 12.62, 12.9, 2.17, 2.42, -0.295, 'S-', {fondo: 0xe8e8e4, tinta: 0x222222});

  // arched castle emblem
  function arco(rx, ry){
    const p = [], N = 13;
    for (let i = 0; i <= N; i++){
      const t = Math.PI * (1 - i / N);
      p.push([12.28 + rx * Math.cos(t), 4.68 + ry * Math.sin(t)]);
    }
    return p;
  }
  const ext = arco(0.78, 0.93);
  poligono(ext, -0.12, 'liso', 0xb3b144);
  canto(ext, -0.12, 0, 'liso', 0x77762f);
  poligono(arco(0.72, 0.86), -0.135, 'liso', 0x17181a);
  caja(11.38, 13.18, 4.6, 4.68, -0.15, 0, 'liso', 0x6d6c3c);
  // silver crown
  const PL = 0xb9bcbe;
  caja(11.98, 12.58, 4.95, 5.05, -0.17, -0.12, 'metal', PL);
  for (let i = 0; i < 5; i++){
    const x = 12.28 + (i - 2) * 0.15, h = 5.32 - Math.abs(i - 2) * 0.05;
    cuad([x - 0.055, 5.05, -0.16], [x + 0.055, 5.05, -0.16], [x + 0.075, h - 0.08, -0.16], [x - 0.075, h - 0.08, -0.16], 'metal', PL);
    caja(x - 0.03, x + 0.03, h - 0.08, h, -0.17, -0.12, 'metal', 0xd2d4d5);
  }
  caja(12.265, 12.295, 5.3, 5.42, -0.17, -0.12, 'metal', PL);
  aviso('frente', 11.68, 12.88, 4.7, 4.9, -0.16, 'AUTOS DEL', {fondo: 0x17181a, tinta: 0xf0f0f0});
  aviso('frente', 10.85, 13.75, 3.88, 4.54, -0.03, 'CASTILLO', {fondo: BK, tinta: 0xf2f2f2});
  aviso('frente', 11.4, 13.15, 3.46, 3.8, -0.03, 'Seminuevos', {fondo: BK, tinta: 0xe6e6e6});

  // ---------- REAR OF THE WHITE BUILDING ----------
  ventana('fondo', 1.2, 3.0, 3.2, 4.4, ZB, {vidrio: 0x46525a, marco: 0xb5b5b0, nx: 2});
  ventana('fondo', 5.6, 7.4, 3.2, 4.4, ZB, {vidrio: 0x46525a, marco: 0xb5b5b0, nx: 2});
  ventana('fondo', 5.6, 7.4, 1.0, 2.1, ZB, {vidrio: 0x46525a, marco: 0xb5b5b0, nx: 2});
  caja(1.5, 2.5, 0, 2.1, ZB, ZB + 0.05, 'metal', 0x6d7073);
}
