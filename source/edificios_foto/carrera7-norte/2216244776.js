export const medidas = { ancho: 9.7, fondo: 14.9, alto: 10.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 4.6 / 9.7;
  const LAD = 0xb36a4b, LAD2 = 0xa86044, CON = 0x9b9389, BLANCO = 0xd6d2ca, MAD = 0x6d5a48;
  const VID = 0x4d5b66, LAMINA = 0x80766a, LAMINA2 = 0x6c6359;
  const DG = 0.5, D2 = 0.3, D3 = 0.75;
  const f = (x, d) => M * x + d;

  // footprint with its oblique front moved back by d
  function planta(d){
    const xr = 9.7 - 0.147 * d;
    return [[0, d], [xr, f(xr, d)], [9.4, 6.5], [4.9, 5.2], [4.0, 8.8], [1.9, 8.7], [1.3, 14.9], [0, 14.9]];
  }
  function muros(d, y0, y1, matF, colF, mat, col){
    const p = planta(d);
    for (let i = 0; i < p.length; i++){
      const a = p[i], b = p[(i + 1) % p.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], i === 0 ? matF : mat, i === 0 ? colF : col);
    }
  }
  function losa(d, y, mat, col){
    const p = planta(d), r = p[1];
    const q = (a, b, c, e) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [e[0], y, e[1]], mat, col);
    q([4.9, f(4.9, d)], r, [9.4, 6.5], [4.9, 5.2]);
    q([1.9, f(1.9, d)], [4.9, f(4.9, d)], [4.9, 5.2], [1.9, 5.2]);
    q([1.9, 5.2], [4.9, 5.2], [4.0, 8.8], [1.9, 8.7]);
    q([0, d], [1.9, f(1.9, d)], [1.9, 8.7], [0, 8.7]);
    q([0, 8.7], [1.9, 8.7], [1.3, 14.9], [0, 14.9]);
  }
  // box parallel to the oblique facade, d = depth behind the lot line
  function obox(x0, x1, y0, y1, d0, d1, mat, col){
    const P = (x, y, d) => [x, y, f(x, d)];
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y1, d0), P(x0, y1, d0), mat, col);
    cuad(P(x1, y0, d1), P(x0, y0, d1), P(x0, y1, d1), P(x1, y1, d1), mat, col);
    cuad(P(x0, y0, d1), P(x0, y0, d0), P(x0, y1, d0), P(x0, y1, d1), mat, col);
    cuad(P(x1, y0, d0), P(x1, y0, d1), P(x1, y1, d1), P(x1, y1, d0), mat, col);
    cuad(P(x0, y1, d0), P(x1, y1, d0), P(x1, y1, d1), P(x0, y1, d1), mat, col);
    cuad(P(x0, y0, d1), P(x1, y0, d1), P(x1, y0, d0), P(x0, y0, d0), mat, col);
  }
  function plano(x0, x1, y0, y1, d, mat, col){
    cuad([x0, y0, f(x0, d)], [x1, y0, f(x1, d)], [x1, y1, f(x1, d)], [x0, y1, f(x0, d)], mat, col);
  }
  function vent(x0, x1, y0, y1, d, nx, marco){
    const g = 0.07, a = d - 0.06, b = d + 0.02;
    plano(x0 + g, x1 - g, y0 + g, y1 - g, d - 0.025, 'vidrio', VID);
    obox(x0, x1, y0, y0 + g, a, b, 'metal', marco);
    obox(x0, x1, y1 - g, y1, a, b, 'metal', marco);
    obox(x0, x0 + g, y0 + g, y1 - g, a, b, 'metal', marco);
    obox(x1 - g, x1, y0 + g, y1 - g, a, b, 'metal', marco);
    for (let i = 1; i < nx; i++){
      const m = x0 + (x1 - x0) * i / nx;
      obox(m - 0.025, m + 0.025, y0 + g, y1 - g, a + 0.015, b, 'metal', marco);
    }
  }
  // flat patch on edge i of the footprint, t0..t1 along it, off metres outwards
  function parche(d, i, t0, t1, y0, y1, off, mat, col){
    const p = planta(d), a = p[i], b = p[(i + 1) % p.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L * off, oz = -dx / L * off;
    const A = [a[0] + dx * t0 + ox, a[1] + dz * t0 + oz], B = [a[0] + dx * t1 + ox, a[1] + dz * t1 + oz];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  }

  // ---------- volumes ----------
  muros(DG, 0, 2.85, 'liso', BLANCO, 'ladrillo', LAD2);
  muros(D2, 2.8, 5.35, 'ladrillo', LAD, 'ladrillo', LAD2);
  losa(D2, 5.35, 'concreto', CON);
  muros(D3, 5.3, 9.2, 'ladrillo', LAD, 'ladrillo', LAD2);
  losa(D3, 8.15, 'concreto', CON);

  // ---------- ground floor: painted wall with graffiti ----------
  obox(0, 9.6, 2.68, 2.86, D2 - 0.03, DG + 0.05, 'concreto', CON);
  plano(0.02, 9.6, 0, 0.55, DG - 0.015, 'liso', 0x8c4038);
  const tintas = [0xb9b6b4, 0xe9e6e2, 0xa9a5a8, 0xdcd6d0];
  for (let i = 0; i < 13; i++){
    const x = 0.35 + i * 0.7, s = (i % 3 - 1) * 0.13, h = 1.85 + ((i * 7) % 5) * 0.12, b = 0.5 + ((i * 3) % 4) * 0.08;
    const F = (px, py, d) => [px, py, f(px, d)];
    let d = DG - 0.03;
    cuad(F(x - 0.08, b, d), F(x + 0.6, b + 0.1, d), F(x + 0.6 + s, h, d), F(x - 0.08 + s, h - 0.12, d), 'liso', 0x37343a);
    d = DG - 0.042;
    cuad(F(x, b + 0.09, d), F(x + 0.5, b + 0.18, d), F(x + 0.5 + s, h - 0.1, d), F(x + s, h - 0.22, d), 'liso', tintas[i % 4]);
    d = DG - 0.054;
    const u = i % 2 ? 0.1 : 0.32, v = i % 2 ? 0.36 : 0.06;
    cuad(F(x + u, b + 0.35, d), F(x + u + 0.09, b + 0.35, d), F(x + v + 0.09, h - 0.4, d), F(x + v, h - 0.4, d), 'liso', 0x37343a);
  }

  // ---------- second floor ----------
  vent(0.25, 1.35, 3.65, 4.9, D2, 2, 0xc9c7c1);
  vent(2.6, 4.4, 3.55, 4.9, D2, 3, 0xd9d7d1);
  obox(2.5, 4.5, 3.46, 3.56, D2 - 0.09, D2 + 0.02, 'concreto', CON);
  obox(0.15, 1.45, 3.56, 3.66, D2 - 0.09, D2 + 0.02, 'concreto', CON);
  obox(9.4, 9.62, 2.86, 5.3, D2 - 0.025, D2 + 0.05, 'concreto', CON);

  // corrugated eave over the second floor
  for (let i = 0; i < 48; i++){
    const x0 = i * 0.2, xm = x0 + 0.1, x1 = x0 + 0.2;
    const E = (x, k) => [x, 5.4 + k, f(x, 0.03)], W = (x, k) => [x, 5.72 + k, f(x, D3)];
    cuad(E(x0, 0), E(xm, 0.05), W(xm, 0.05), W(x0, 0), 'metal', LAMINA);
    cuad(E(xm, 0.05), E(x1, 0), W(x1, 0), W(xm, 0.05), 'metal', LAMINA2);
  }
  obox(0, 9.6, 5.31, 5.41, 0.1, D2 + 0.05, 'liso', MAD);

  // ---------- upper body: exposed concrete frame ----------
  obox(0, 9.55, 7.92, 8.18, D3 - 0.04, D3 + 0.05, 'concreto', CON);
  obox(0, 9.55, 9.12, 9.24, D3 - 0.03, D3 + 0.12, 'concreto', CON);
  const cols = [0.02, 3.55, 6.5, 9.28];
  for (const c of cols) obox(c, c + 0.26, 5.7, 9.2, D3 - 0.03, D3 + 0.05, 'concreto', CON);
  vent(4.2, 5.35, 6.65, 7.4, D3, 2, 0x5a5651);
  obox(4.1, 5.45, 6.56, 6.66, D3 - 0.07, D3 + 0.02, 'concreto', CON);

  // side and rear walls: slab bands, corner columns, modest windows
  for (let i = 1; i <= 5; i++){
    parche(D3, i, 0, 1, 7.92, 8.18, 0.02, 'concreto', CON);
    parche(D3, i, 0, 1, 5.25, 5.45, 0.02, 'concreto', CON);
    parche(D2, i, 0, 1, 2.68, 2.88, 0.02, 'concreto', CON);
  }
  const traseras = [[2, 0.2, 0.42], [2, 0.6, 0.82], [5, 0.18, 0.36], [5, 0.6, 0.78]];
  for (const t of traseras) for (const y of [3.75, 6.35]){
    parche(D3, t[0], t[1], t[2], y, y + 1.05, 0.03, 'metal', 0x77736c);
    parche(D3, t[0], t[1] + 0.015, (t[1] + t[2]) / 2 - 0.006, y + 0.07, y + 0.98, 0.045, 'vidrio', VID);
    parche(D3, t[0], (t[1] + t[2]) / 2 + 0.006, t[2] - 0.015, y + 0.07, y + 0.98, 0.045, 'vidrio', VID);
  }
  parche(D3, 4, 0.3, 0.7, 0, 2.1, 0.03, 'metal', 0x59605f);

  // ---------- roof terrace under a corrugated canopy ----------
  const techoY = (x, z) => 10.8 - 0.06 * (z - f(x, 0));
  function atras(x){
    const p = [[0, 14.9], [1.3, 14.9], [1.9, 8.7], [4.0, 8.8], [4.9, 5.2], [9.4, 6.5], [9.7, 4.6]];
    for (let i = 0; i < p.length - 1; i++){
      if (x <= p[i + 1][0]) return p[i][1] + (p[i + 1][1] - p[i][1]) * (x - p[i][0]) / (p[i + 1][0] - p[i][0]) - 0.05;
    }
    return 4.6;
  }
  // brick room at the left end
  obox(0.02, 1.8, 8.15, 10.5, D3 + 0.01, 5.0, 'ladrillo', LAD);
  vent(0.45, 1.4, 9.4, 10.2, D3 + 0.01, 2, 0x6a665f);

  // front posts and timber beam
  for (const x of [1.85, 3.6, 5.1, 6.55, 8.0]) obox(x, x + 0.13, 9.2, 10.73, D3 + 0.02, D3 + 0.15, 'liso', MAD);
  obox(0.02, 9.5, 10.5, 10.68, D3, D3 + 0.12, 'liso', MAD);
  // pale masonry pier at the right corner
  obox(8.95, 9.5, 9.2, 10.65, D3 + 0.02, D3 + 0.4, 'liso', 0xcfcac0);
  // rear posts standing on the terrace slab
  for (const c of [[9.12, 6.12], [4.98, 4.95], [3.75, 8.5], [1.7, 8.3], [1.05, 14.6], [0.12, 14.6]]){
    caja(c[0] - 0.07, c[0] + 0.07, 8.1, techoY(c[0], c[1]) + 0.01, c[1] - 0.07, c[1] + 0.07, 'liso', MAD);
  }
  // glazed stretch and metal railing over the parapet
  vent(6.7, 7.98, 9.22, 10.15, D3 + 0.08, 2, 0x9aa3a8);
  vent(8.14, 8.95, 9.22, 10.15, D3 + 0.08, 1, 0x9aa3a8);
  for (const y of [9.55, 9.9]) obox(1.85, 6.6, y, y + 0.05, D3 + 0.05, D3 + 0.1, 'metal', 0x5f6f80);
  for (let x = 2.15; x < 6.5; x += 0.3) obox(x, x + 0.03, 9.2, 9.92, D3 + 0.06, D3 + 0.09, 'metal', 0x5f6f80);

  // rafters
  for (const x of [0.15, 1.2, 2.4, 3.6, 4.8, 6.0, 7.2, 8.4, 9.3]){
    const z0 = f(x, 0.12), z1 = atras(x) - 0.05;
    cuad([x, techoY(x, z0) - 0.14, z0], [x, techoY(x, z1) - 0.14, z1], [x, techoY(x, z1) + 0.01, z1], [x, techoY(x, z0) + 0.01, z0], 'liso', MAD);
  }
  // corrugated sheets
  for (let i = 0; i < 48; i++){
    const x0 = i * 0.2, xm = x0 + 0.1, x1 = x0 + 0.2;
    const A = (x, k) => { const z = f(x, 0.03); return [x, techoY(x, z) + k, z]; };
    const B = (x, k) => { const z = atras(x); return [x, techoY(x, z) + k, z]; };
    cuad(A(x0, 0), A(xm, 0.05), B(xm, 0.05), B(x0, 0), 'metal', LAMINA);
    cuad(A(xm, 0.05), A(x1, 0), B(x1, 0), B(xm, 0.05), 'metal', LAMINA2);
  }
}
