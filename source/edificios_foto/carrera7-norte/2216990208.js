export const medidas = { ancho: 7.1, fondo: 10.3, alto: 2.65 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos show a graffiti-covered brick enclosure, open to the sky, with no roofed volume behind it.
  // The glazed gate is inferred: the photos show no glass on this wall.
  const K = 0.5 / 5.9, H = 2.5, HC = 2.63, LOW = 1.5, T = 0.24, X0 = 0.07;
  const BR = 0x9a5f48, BR2 = 0x84503e, CAP = 0x6f5549, NEG = 0x23242a, BLA = 0xd5d6d2;

  // Oblique wall: the outer face runs a->b, thickness goes toward the interior
  function muro(ax, az, bx, bz, y0, y1, col, out, mat){
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    const nx = dz, nz = -dx, s = 0.25;
    const A = [ax - nx * out, az - nz * out], B = [bx - nx * out, bz - nz * out];
    const C = [bx + nx * T - dx * s, bz + nz * T - dz * s];
    const D = [ax + nx * T + dx * s, az + nz * T + dz * s];
    const q = (p, r) => cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], mat || 'ladrillo', col);
    q(A, B); q(B, C); q(C, D); q(D, A);
    cuad([A[0], y1, A[1]], [B[0], y1, B[1]], [C[0], y1, C[1]], [D[0], y1, D[1]], mat || 'ladrillo', col);
  }
  function tramo(ax, az, bx, bz, h, out){
    muro(ax, az, bx, bz, 0, h, BR, 0);
    muro(ax, az, bx, bz, h, h + 0.13, CAP, out);
  }

  // Perimeter following the lot
  tramo(5.9, 0.5, X0, X0 * K, H, 0.05);      // main street
  tramo(X0, X0 * K, X0, 5.5, H, 0);          // left, tall part
  tramo(X0, 5.5, X0, 10.007, LOW, 0);        // left, low part
  tramo(X0, 10.007, 3, 10.3, LOW, 0);
  tramo(3, 10.3, 2, 9.2, LOW, 0);
  tramo(2, 9.2, 7.1, 9.7, LOW, 0);
  tramo(7.1, 9.7, 6.4, 5.6, LOW, 0);
  tramo(6.4, 5.6, 5.4, 5.6, LOW, 0);
  tramo(5.4, 5.6, 5.9, 0.5, H, 0);

  // Grass inside the enclosure
  const G = 0x66733f;
  cuad([0.1, 0.04, 0.1], [5.8, 0.04, 0.6], [5.35, 0.04, 5.6], [0.1, 0.04, 5.6], 'liso', G);
  cuad([0.1, 0.04, 5.6], [6.3, 0.04, 5.65], [6.9, 0.04, 9.6], [0.1, 0.04, 9.0], 'liso', G);
  cuad([0.1, 0.04, 9.0], [1.8, 0.04, 9.17], [2.6, 0.04, 9.95], [0.1, 0.04, 9.95], 'liso', G);

  // Drawing planes: front, and left side (s runs from back to front)
  const F = (u, v, o) => [u, v, K * u - o];
  const I = (s, v, o) => [X0 - o, v, 5.5 - s];
  const B = (s, v, o) => [X0 - o, v, 10 - s];
  function rect(M, a, b, y0, y1, o, mat, col){
    cuad(M(a, y0, o), M(b, y0, o), M(b, y1, o), M(a, y1, o), mat, col);
  }
  function linea(M, u0, v0, u1, v1, w, o, col){
    const l = Math.hypot(u1 - u0, v1 - v0), px = -(v1 - v0) / l * w / 2, py = (u1 - u0) / l * w / 2;
    cuad(M(u0 + px, v0 + py, o), M(u1 + px, v1 + py, o), M(u1 - px, v1 - py, o), M(u0 - px, v0 - py, o), 'liso', col);
  }
  function poli(M, pts, w, o, col){
    for (let i = 0; i < pts.length - 1; i++) linea(M, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, o, col);
  }
  function disco(M, cu, cv, ru, rv, o, col){
    const n = 7, e = 0.12;
    for (let i = 0; i < n; i++){
      const a = e + (Math.PI - 2 * e) * i / n, b = e + (Math.PI - 2 * e) * (i + 1) / n;
      const ua = cu - ru * Math.cos(a), ub = cu - ru * Math.cos(b), va = rv * Math.sin(a), vb = rv * Math.sin(b);
      cuad(M(ua, cv - va, o), M(ub, cv - vb, o), M(ub, cv + vb, o), M(ua, cv + va, o), 'liso', col);
    }
  }
  function anillo(M, cu, cv, ru, rv, w, o, col){
    const n = 12, pts = [];
    for (let i = 0; i <= n; i++) pts.push([cu + ru * Math.cos(i * 2 * Math.PI / n), cv + rv * Math.sin(i * 2 * Math.PI / n)]);
    poli(M, pts, w, o, col);
  }

  // Front coping: header bricks in alternating tones
  for (let i = 0; i < 40; i++){
    const a = 0.09 + i * 0.145;
    rect(F, a, a + 0.125, H + 0.01, HC - 0.01, 0.058, 'ladrillo', i % 3 === 0 ? 0x5b4039 : (i % 3 === 1 ? 0xa7614a : 0x8c5442));
  }
  rect(F, X0, 5.9, 0, 0.16, 0.012, 'ladrillo', 0x5e463d);

  // Front piers with toothed brick edges
  function pilar(a, b, dl, dr){
    const n = 14, h = H / n;
    for (let j = 0; j < n; j++){
      const t = j % 2 ? 0.09 : 0, x0 = a - t * dl, x1 = b + t * dr, o = 0.055, y0 = j * h, y1 = y0 + h;
      rect(F, x0, x1, y0, y1, o, 'ladrillo', j % 2 ? BR : BR2);
      cuad(F(x0, y0, 0), F(x0, y0, o), F(x0, y1, o), F(x0, y1, 0), 'ladrillo', BR2);
      cuad(F(x1, y0, 0), F(x1, y0, o), F(x1, y1, o), F(x1, y1, 0), 'ladrillo', BR2);
    }
  }
  pilar(0.08, 0.55, 0, 1);
  pilar(2.42, 2.78, 1, 1);
  pilar(5.5, 5.88, 1, 0);

  // Tag on the corner pier
  rect(F, 0.14, 0.5, 1.25, 1.9, 0.064, 'liso', 0xb9b5aa);
  poli(F, [[0.17, 1.78], [0.24, 1.5], [0.31, 1.72], [0.38, 1.5], [0.46, 1.8]], 0.03, 0.072, NEG);
  poli(F, [[0.2, 1.36], [0.44, 1.41]], 0.025, 0.072, NEG);

  // Bay 1: pale green mural with black chained figures
  rect(F, 0.65, 2.32, 0.3, 2.2, 0.014, 'liso', 0x93a37b);
  for (let j = 1; j < 9; j++) rect(F, 0.65, 2.32, 0.3 + j * 0.21, 0.312 + j * 0.21, 0.018, 'liso', 0x75845f);
  for (let i = 0; i < 4; i++){
    const c = 0.87 + i * 0.41;
    poli(F, [[c, 2.12], [c - 0.16, 1.78], [c - 0.11, 1.4], [c, 1.22], [c + 0.11, 1.4], [c + 0.16, 1.78], [c, 2.12]], 0.045, 0.026, NEG);
    poli(F, [[c, 1.22], [c - 0.15, 0.92], [c - 0.08, 0.58], [c + 0.08, 0.58], [c + 0.15, 0.92], [c, 1.22]], 0.045, 0.026, NEG);
    disco(F, c, 1.22, 0.06, 0.07, 0.03, NEG);
    linea(F, c - 0.05, 1.62, c + 0.06, 1.86, 0.03, 0.026, BLA);
  }

  // Bay 2: purple cat with white outline
  const MOR = 0x352d49;
  rect(F, 2.88, 4.38, 0.35, 2.3, 0.012, 'ladrillo', 0xa88d78);
  disco(F, 3.22, 1.38, 0.33, 0.48, 0.018, BLA);
  disco(F, 4.0, 1.38, 0.35, 0.48, 0.018, BLA);
  disco(F, 3.6, 1.2, 0.42, 0.58, 0.018, BLA);
  disco(F, 3.22, 1.38, 0.29, 0.44, 0.024, MOR);
  disco(F, 4.0, 1.38, 0.31, 0.44, 0.024, MOR);
  disco(F, 3.6, 1.2, 0.38, 0.54, 0.024, MOR);
  cuad(F(3.12, 1.72, 0.026), F(3.42, 1.68, 0.026), F(3.19, 2.2, 0.026), F(3.15, 2.2, 0.026), 'liso', MOR);
  cuad(F(3.68, 1.68, 0.026), F(3.98, 1.72, 0.026), F(3.97, 2.24, 0.026), F(3.93, 2.24, 0.026), 'liso', MOR);
  poli(F, [[3.1, 1.75], [3.16, 2.23], [3.45, 1.7]], 0.035, 0.032, BLA);
  poli(F, [[3.65, 1.7], [3.95, 2.27], [4.0, 1.75]], 0.035, 0.032, BLA);
  anillo(F, 3.4, 1.38, 0.11, 0.14, 0.03, 0.032, BLA);
  anillo(F, 3.8, 1.38, 0.11, 0.14, 0.03, 0.032, BLA);
  poli(F, [[3.53, 1.02], [3.6, 0.95], [3.67, 1.02], [3.53, 1.02]], 0.03, 0.032, BLA);
  poli(F, [[3.6, 0.95], [3.6, 0.84], [3.48, 0.78]], 0.025, 0.032, BLA);
  poli(F, [[3.6, 0.84], [3.72, 0.78]], 0.025, 0.032, BLA);
  linea(F, 3.02, 1.35, 3.13, 1.52, 0.04, 0.032, BLA);
  linea(F, 4.1, 1.35, 4.2, 1.52, 0.04, 0.032, BLA);

  // Dark green steel gate with glazed leaf (inferred)
  caja(4.5, 5.38, 0, 2.12, 0.36, 0.62, 'metal', 0x26382f);
  ventana('frente', 4.58, 5.3, 0.35, 2.02, 0.355, {vidrio: 0x3c4a48, marco: 0x1f2d27, grosor: 0.06, saliente: 0.04, nx: 2, ny: 3});

  // Left side, tall part: large silver bubble letters
  rect(I, 0.1, 5.3, 0.25, 2.35, 0.008, 'ladrillo', 0x86604f);
  const GR = 0x8d8c88;
  for (let i = 0; i < 4; i++){
    const c = 0.95 + i * 1.13;
    disco(I, c, 1.65, 0.62, 0.58, 0.014, NEG);
    disco(I, c, 0.95, 0.64, 0.58, 0.014, NEG);
    disco(I, c, 1.65, 0.55, 0.51, 0.02, GR);
    disco(I, c, 0.95, 0.57, 0.51, 0.02, GR);
  }
  const letraE = c => {
    poli(I, [[c + 0.3, 1.9], [c - 0.25, 1.85], [c - 0.28, 0.75], [c + 0.32, 0.7]], 0.09, 0.03, NEG);
    linea(I, c - 0.25, 1.32, c + 0.2, 1.34, 0.09, 0.03, NEG);
  };
  letraE(0.95);
  poli(I, [[1.76, 0.7], [1.82, 1.9], [2.08, 1.3], [2.34, 1.9], [2.4, 0.7]], 0.09, 0.03, NEG);
  poli(I, [[2.88, 1.88], [3.55, 1.88]], 0.09, 0.03, NEG);
  poli(I, [[3.21, 1.88], [3.21, 0.65]], 0.09, 0.03, NEG);
  letraE(4.34);
  // Toothed corner on the left side
  for (let j = 0; j < 14; j++){
    rect(I, j % 2 ? 5.02 : 5.12, 5.48, j * H / 14, (j + 1) * H / 14, 0.04, 'ladrillo', j % 2 ? BR : BR2);
  }

  // Left side, low part: teal mural and black tag
  rect(B, 0.25, 2.7, 0.2, 1.35, 0.01, 'liso', 0x52665f);
  for (let i = 0; i < 4; i++){
    disco(B, 0.75 + i * 0.45, 0.75, 0.29, 0.36, 0.016, NEG);
    disco(B, 0.75 + i * 0.45, 0.75, 0.24, 0.3, 0.022, 0x7f9f98);
    anillo(B, 0.75 + i * 0.45, 0.75, 0.1, 0.13, 0.035, 0.03, NEG);
  }
  rect(B, 2.85, 4.4, 0.2, 1.3, 0.01, 'liso', 0x77695f);
  poli(B, [[3.0, 0.35], [3.05, 1.15], [3.35, 0.4], [3.4, 1.15]], 0.11, 0.02, NEG);
  poli(B, [[3.55, 1.12], [3.85, 1.12], [3.55, 0.42], [3.88, 0.42]], 0.11, 0.02, NEG);
  poli(B, [[4.02, 0.35], [4.04, 1.12], [4.28, 0.95], [4.06, 0.72]], 0.11, 0.02, NEG);
}
