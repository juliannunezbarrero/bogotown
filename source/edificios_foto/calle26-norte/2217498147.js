export const medidas = { ancho: 7.0, fondo: 21.3, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a19b, GRISOSC = 0x77756f, ROJO = 0xb51f2b, ROJOOSC = 0x8f1822;
  const AMARILLO = 0xd9a832, NEGRO = 0x1d1c20, BLANCO = 0xf0ebe4, LADRILLO = 0x94604a;
  const VIDRIO = 0x2a2e33, MARCO = 0x35363a, ROSA = 0xb673b4, MURO = 0xaaa396;
  const R = 6.2;      // main roof
  const RB = 3.3;     // rear low wing roof
  const F = 1.05;     // facade plane
  const W = 1.5;      // recessed wall plane

  // ---------- drawing helpers for the painted artwork ----------
  const linea = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const traza = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, col);
  };
  const arco = (cx, cy, rx, ry, a0, a1, n, w, z, col) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    traza(pts, w, z, col);
  };
  const disco = (cx, cy, rx, ry, z, col, n = 6) => {
    const p = (k) => {
      const a = k * Math.PI / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let i = 0; i < n; i++) cuad([cx, cy, z], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', col);
  };

  // ---------- main volume, following the oblique lot ----------
  const xi = (z) => z <= 14.7 ? 3.5 * (z - 1) / 13.7 : 3.5 + 2.4 * (z - 14.7) / 6.6;
  const xw = xi(W) + 0.01, xm = 3.52, zb = 21.1, xb = xi(zb) + 0.01;
  pano('frente', xw, 7, 0, R, W, 'concreto', GRIS);
  cuad([xw, 0, W], [xm, 0, 14.7], [xm, R, 14.7], [xw, R, W], 'ladrillo', LADRILLO);
  pano('der', W, 14.7, 0, R, 7, 'concreto', MURO);
  pano('fondo', xm, 7, 0, R, 14.7, 'concreto', MURO);
  cuad([xw, R, W], [7, R, W], [7, R, 14.7], [xm, R, 14.7], 'concreto', 0x85827b);
  // rear low wing
  cuad([xm, 0, 14.7], [xb, 0, zb], [xb, RB, zb], [xm, RB, 14.7], 'ladrillo', LADRILLO);
  pano('der', 14.7, zb, 0, RB, 7, 'concreto', MURO);
  pano('fondo', xb, 7, 0, RB, zb, 'concreto', MURO);
  cuad([xm, RB, 14.7], [7, RB, 14.7], [7, RB, zb], [xb, RB, zb], 'metal', 0x8b8d8c);
  ventana('fondo', 4.0, 5.2, 4.1, 5.5, 14.7, {vidrio: VIDRIO, marco: 0xd0cdc5, nx: 2});
  ventana('fondo', 5.6, 6.7, 4.1, 5.5, 14.7, {vidrio: VIDRIO, marco: 0xd0cdc5, nx: 2});
  ventana('fondo', 6.1, 6.8, 1.2, 2.4, zb, {vidrio: VIDRIO, marco: 0xd0cdc5});
  // rear and right parapets
  caja(xm + 0.02, 7, R - 0.05, R + 0.45, 14.5, 14.7, 'concreto', MURO);
  caja(6.85, 7, R - 0.05, R + 0.45, 1.1, 14.6, 'concreto', MURO);
  cuad([xw, R, W], [xm, R, 14.7], [xm, R + 0.45, 14.7], [xw, R + 0.45, W], 'ladrillo', LADRILLO);

  // ---------- light top storey hidden behind the sign ----------
  caja(2.4, 6.8, R - 0.03, 8.5, 2.6, 9.0, 'liso', 0x8c8a84);
  caja(2.25, 6.88, 8.48, 8.62, 2.4, 9.2, 'metal', 0x4b4d50);
  for (let i = 0; i < 3; i++) {
    ventana('der', 2.9 + i * 2, 4.6 + i * 2, 7.0, 8.3, 6.8, {vidrio: VIDRIO, marco: 0xc9c7c0, nx: 2});
  }
  ventana('fondo', 3.0, 6.2, 6.9, 8.1, 9.0, {vidrio: VIDRIO, marco: 0xc9c7c0, nx: 3});
  // flue seen above the sign, on the left
  caja(0.95, 1.4, R - 0.03, 9.6, 2.2, 2.65, 'concreto', 0xa7a39b);
  caja(0.88, 1.47, 9.58, 9.75, 2.13, 2.72, 'concreto', 0xc0bcb2);

  // ---------- facade frame: pillars, slab, lintel ----------
  caja(xw, 0.42, 0, R, F, W + 0.02, 'concreto', GRIS);
  caja(3.7, 4.12, 0, R, F, W + 0.02, 'concreto', 0xb1afa8);
  caja(6.84, 7, 0, R, F, W + 0.02, 'concreto', GRIS);
  caja(xw, 7, 5.95, R, F, W + 0.02, 'concreto', GRISOSC);
  caja(xw, 7, 2.85, 3.72, F, W + 0.02, 'concreto', GRISOSC);

  // ---------- second floor: large dark recessed windows ----------
  ventana('frente', 0.44, 3.68, 3.74, 5.93, W, {vidrio: VIDRIO, marco: MARCO, nx: 3, grosor: 0.05});
  ventana('frente', 4.14, 6.82, 3.74, 5.93, W, {vidrio: VIDRIO, marco: MARCO, nx: 2, grosor: 0.05});

  // ---------- red fascia ----------
  caja(0, 7, 3.0, 3.62, 0.88, F + 0.03, 'liso', ROJO);
  aviso('frente', 0.05, 6.95, 3.06, 3.56, 0.87, 'POLLO - EMPANADAS - CAFÉ - HAMBURGUESAS - HELADOS', {fondo: ROJO, tinta: 0xf4e3d6});

  // ---------- ground floor: black shutters ----------
  const S = 1.3, G = S - 0.012;
  caja(0.42, 3.7, 0.08, 2.86, S, W + 0.01, 'liso', NEGRO);
  caja(0.42, 3.7, 0, 0.1, F + 0.05, W + 0.01, 'concreto', GRISOSC);
  caja(4.12, 6.84, 0.38, 2.86, S, W + 0.01, 'liso', NEGRO);
  caja(4.12, 6.84, 0, 0.4, F + 0.05, W + 0.01, 'concreto', 0xb5b2aa);
  for (let i = 1; i < 3; i++) {
    pano('frente', 0.42 + i * 1.093 - 0.015, 0.42 + i * 1.093 + 0.015, 0.1, 2.85, S - 0.006, 'liso', 0x3a393d);
  }
  pano('frente', 5.465, 5.495, 0.4, 2.85, S - 0.006, 'liso', 0x3a393d);
  // small house number plate on the pillar
  pano('frente', 3.78, 4.04, 2.6, 2.8, F - 0.008, 'liso', 0x3b3b3d);

  // left mural: white line burger character
  const B = 0xdedce0;
  arco(1.95, 1.75, 1.15, 0.85, 0, 180, 14, 0.055, G, B);
  arco(1.95, 1.75, 1.0, 0.68, 10, 170, 12, 0.03, G, B);
  traza([[0.75, 1.75], [1.05, 1.62], [1.35, 1.76], [1.65, 1.6], [1.95, 1.75], [2.25, 1.6], [2.55, 1.76], [2.85, 1.62], [3.15, 1.75]], 0.05, G, B);
  arco(1.45, 1.38, 0.36, 0.24, 0, 360, 12, 0.05, G, B);
  arco(2.4, 1.38, 0.36, 0.24, 0, 360, 12, 0.05, G, B);
  linea(1.81, 1.4, 2.04, 1.4, 0.05, G, B);
  disco(1.5, 1.36, 0.1, 0.1, G, B, 4);
  disco(2.45, 1.36, 0.1, 0.1, G, B, 4);
  arco(1.95, 1.05, 1.1, 0.7, 180, 360, 14, 0.055, G, B);
  arco(1.95, 1.0, 0.6, 0.35, 180, 360, 9, 0.05, G, B);
  linea(1.35, 1.0, 2.55, 1.0, 0.045, G, B);
  for (let i = 1; i < 5; i++) linea(1.35 + i * 0.24, 1.0, 1.35 + i * 0.24, 0.74, 0.03, G, B);
  traza([[0.85, 1.1], [0.55, 1.3], [0.52, 1.75], [0.72, 2.0]], 0.05, G, B);
  traza([[3.05, 1.1], [3.38, 1.35], [3.42, 1.8], [3.2, 2.05]], 0.05, G, B);
  traza([[1.3, 0.48], [1.1, 0.2], [0.75, 0.2]], 0.05, G, B);
  traza([[2.6, 0.48], [2.8, 0.2], [3.2, 0.2]], 0.05, G, B);
  for (let i = 0; i < 5; i++) linea(1.35 + i * 0.3, 2.2, 1.42 + i * 0.3, 2.28, 0.05, G, B);

  // right mural: purple cloud-like character
  const nube = [[4.85, 1.35, 0.42, 0.42], [5.3, 1.75, 0.5, 0.5], [5.85, 1.75, 0.5, 0.45], [6.2, 1.35, 0.42, 0.42], [5.5, 1.15, 0.7, 0.45]];
  for (const n of nube) disco(n[0], n[1], n[2] + 0.05, n[3] + 0.05, G, ROSA);
  for (const n of nube) disco(n[0], n[1], n[2], n[3], G - 0.008, 0x3a2340);
  const G2 = G - 0.016;
  disco(5.15, 1.5, 0.14, 0.17, G2, BLANCO, 4);
  disco(5.8, 1.5, 0.14, 0.17, G2, BLANCO, 4);
  disco(5.17, 1.47, 0.06, 0.09, G2 - 0.007, NEGRO, 4);
  disco(5.78, 1.47, 0.06, 0.09, G2 - 0.007, NEGRO, 4);
  disco(4.8, 1.22, 0.14, 0.1, G2, 0xd879b5, 4);
  disco(6.2, 1.22, 0.14, 0.1, G2, 0xd879b5, 4);
  arco(5.48, 1.2, 0.35, 0.22, 180, 360, 8, 0.05, G2, ROSA);
  traza([[5.1, 0.78], [5.0, 0.5], [4.75, 0.5]], 0.05, G, ROSA);
  traza([[5.9, 0.78], [6.0, 0.5], [6.25, 0.5]], 0.05, G, ROSA);
  const estrella = (x, y, r) => {
    linea(x - r, y, x + r, y, 0.035, G, B);
    linea(x, y - r, x, y + r, 0.035, G, B);
  };
  estrella(4.45, 2.35, 0.14);
  estrella(6.5, 2.2, 0.14);
  estrella(6.6, 0.75, 0.1);
  estrella(4.4, 0.7, 0.1);

  // ---------- large billboard sign ----------
  const Z = 0.6, y0 = 6.15, y1 = 9.3;
  caja(0, 7, y0, y1, Z, 1.1, 'liso', AMARILLO);
  const P = Z - 0.01;
  pano('frente', 0.16, 6.84, y0 + 0.15, y1 - 0.14, P, 'liso', ROJO);
  // raised yellow frame
  caja(0, 7, y1 - 0.13, y1, Z - 0.07, Z + 0.02, 'liso', AMARILLO);
  caja(0, 7, y0, y0 + 0.13, Z - 0.07, Z + 0.02, 'liso', AMARILLO);
  caja(0, 0.14, y0 + 0.12, y1 - 0.12, Z - 0.07, Z + 0.02, 'liso', AMARILLO);
  caja(6.86, 7, y0 + 0.12, y1 - 0.12, Z - 0.07, Z + 0.02, 'liso', AMARILLO);
  // vertical ribs of the red cladding
  for (let x = 1.15; x < 6.05; x += 0.2) {
    pano('frente', x, x + 0.025, y0 + 0.16, y1 - 0.15, P - 0.006, 'liso', ROJOOSC);
  }
  // checkerboard strips
  for (const xs of [0.4, 6.12]) {
    rejilla(xs, xs + 0.5, y0 + 0.17, y1 - 0.16, 2, 12, (a0, a1, b0, b1, i, j) => {
      if ((i + j) % 2 === 0) pano('frente', a0, a1, b0, b1, P - 0.012, 'liso', BLANCO);
    }, {margenX: 0, margenY: 0});
  }
  // logo lettering with underline swash
  aviso('frente', 1.3, 5.75, 7.62, 9.05, P - 0.016, "Rolon's", {fondo: ROJO, tinta: 0xf5d9d2});
  traza([[1.6, 7.62], [2.6, 7.56], [3.8, 7.56], [5.4, 7.66]], 0.06, P - 0.024, 0xf0c4bd);
  // three smiling chef faces
  for (const cx of [2.42, 3.58, 4.75]) {
    const cy = 6.86, q = P - 0.014;
    disco(cx, cy, 0.46, 0.36, q, BLANCO);
    disco(cx - 0.2, cy + 0.36, 0.19, 0.16, q - 0.005, BLANCO, 4);
    disco(cx + 0.2, cy + 0.36, 0.19, 0.16, q - 0.005, BLANCO, 4);
    disco(cx, cy + 0.42, 0.21, 0.18, q - 0.005, BLANCO, 4);
    disco(cx, cy - 0.02, 0.38, 0.29, q - 0.01, 0xf0a030);
    pano('frente', cx - 0.3, cx + 0.3, cy + 0.2, cy + 0.29, q - 0.015, 'liso', BLANCO);
    disco(cx - 0.14, cy + 0.08, 0.055, 0.075, q - 0.018, NEGRO, 4);
    disco(cx + 0.14, cy + 0.08, 0.055, 0.075, q - 0.018, NEGRO, 4);
    disco(cx, cy - 0.02, 0.07, 0.05, q - 0.018, 0xd8682a, 4);
    arco(cx, cy - 0.06, 0.2, 0.14, 180, 360, 6, 0.05, q - 0.018, 0x8a1c1c);
  }
}
