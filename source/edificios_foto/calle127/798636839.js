export const medidas = { ancho: 29.6, fondo: 47.5, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674c, CON = 0xa39d8b, BANDA = 0xaaa492, CLARO = 0xb3ad9c;
  const JUNTA = 0x5f5b50, GRAVA = 0x7d7a72, VID = 0x23282c, MARCO = 0x4a4a46, TINTA = 0x1c1c1e;

  // volume with a perimeter parapet and recessed roof
  function volumen(x0, x1, z0, z1, yb, h, mat, col, alturaBanda, colBanda, s) {
    const yr = h - 0.35, t = 0.22, y0 = h - alturaBanda;
    caja(x0, x1, yb, yr, z0, z1, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, yr + 0.02, 'concreto', GRAVA);
    caja(x0 - s, x1 + s, y0, h, z0 - s, z0 + t, 'concreto', colBanda);
    caja(x0 - s, x1 + s, y0, h, z1 - t, z1 + s, 'concreto', colBanda);
    caja(x0 - s, x0 + t, y0, h, z0 + t, z1 - t, 'concreto', colBanda);
    caja(x1 - t, x1 + s, y0, h, z0 + t, z1 - t, 'concreto', colBanda);
  }

  // painted / relief strokes on a front plane
  function trazo(pts, w, p, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad([a[0] - ex + nx, a[1] - ey + ny, p], [b[0] + ex + nx, b[1] + ey + ny, p],
           [b[0] + ex - nx, b[1] + ey - ny, p], [a[0] - ex - nx, a[1] - ey - ny, p], 'liso', color);
    }
  }
  function arco(cx, cy, rx, ry, g0, g1, n) {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const g = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(g), cy + ry * Math.sin(g)]);
    }
    return r;
  }

  // ---------- MASSING ----------
  // brick tower on the left of the front
  volumen(12.25, 15.2, 0.15, 4, 0, 8.4, 'ladrillo', LAD, 0.55, BANDA, 0.05);
  // blank concrete front block
  volumen(15.2, 23.45, 0, 4, 0, 8.75, 'concreto', CON, 0.36, CON, 0);
  // brick body behind, slightly wider on the right
  volumen(12.25, 23.9, 4, 16.4, 0, 8.4, 'ladrillo', LAD, 0.55, BANDA, 0.05);
  // stepped left side: low volume and set-back upper floor
  volumen(6.7, 12.25, 6.6, 16.4, 0, 4.5, 'ladrillo', LAD, 0.6, BANDA, 0.04);
  volumen(8.7, 12.25, 7.2, 16.4, 4.1, 7.9, 'ladrillo', LAD, 0.5, BANDA, 0.04);
  // rear body, right wing, low rear-left annex
  volumen(6.7, 23.7, 16.4, 46.7, 0, 8.0, 'ladrillo', LAD, 0.45, BANDA, 0.04);
  volumen(23.7, 29.25, 20.75, 44.7, 0, 7.6, 'ladrillo', LAD, 0.3, BANDA, 0.04);
  volumen(0.1, 6.7, 16.45, 46.6, 0, 2.9, 'ladrillo', LAD, 0.35, BANDA, 0.03);

  // ---------- BRICK TOWER ----------
  ventana('frente', 12.6, 14.45, 5.35, 7.5, 0.15, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3, ny: 1});
  caja(12.5, 14.55, 7.5, 7.85, 0.05, 0.2, 'concreto', BANDA);
  caja(12.5, 14.55, 5.22, 5.35, 0.02, 0.2, 'concreto', BANDA);
  pano('frente', 12.45, 12.95, 3.1, 3.35, 0.12, 'liso', 0x2f7566);

  // ---------- CONCRETE FRONT ----------
  pano('frente', 15.2, 23.45, 0, 1.75, -0.012, 'concreto', CLARO);
  pano('frente', 15.2, 23.45, 7.13, 7.19, -0.015, 'liso', JUNTA);
  pano('frente', 15.2, 23.45, 4.77, 4.83, -0.015, 'liso', JUNTA);
  pano('der', 0, 4, 7.13, 7.19, 23.465, 'liso', JUNTA);
  pano('der', 0, 4, 4.77, 4.83, 23.465, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const x = 15.2 + i * 1.375;
    pano('frente', x - 0.01, x + 0.01, 4.83, 8.7, -0.014, 'liso', 0x918b7b);
  }
  // barred low window with its concrete surround
  ventana('frente', 18.25, 20.45, 1.85, 2.95, 0, {vidrio: VID, marco: 0x77766f, grosor: 0.07, nx: 7, ny: 3});
  caja(18.1, 20.6, 2.95, 3.07, -0.1, 0.05, 'concreto', JUNTA);
  caja(18.1, 20.6, 1.72, 1.85, -0.1, 0.05, 'concreto', CLARO);
  // ventilation grille at lower right
  pano('frente', 21.7, 23.1, 0.15, 1.3, -0.025, 'metal', 0x55554f);
  for (let i = 0; i < 6; i++) {
    caja(21.7, 23.1, 0.2 + i * 0.19, 0.27 + i * 0.19, -0.07, 0.02, 'metal', 0x858379);
  }
  // floodlight below the logo
  caja(19.7, 19.76, 4.86, 4.92, -0.3, 0.02, 'metal', 0x2d2d2d);
  caja(19.6, 19.86, 4.83, 4.98, -0.42, -0.25, 'metal', 0x2d2d2d);

  // worn "etb" relief logo
  const letras = [
    [[18.72, 5.95], [19.28, 6.05]].concat(arco(19.0, 5.98, 0.3, 0.38, 15, 315, 10)),
    [[19.72, 6.85], [19.55, 5.75], [19.62, 5.52], [19.82, 5.5]],
    [[19.2, 6.52], [19.55, 6.68], [20.3, 6.74]],
    [[20.12, 6.85], [19.98, 5.6]],
    arco(20.2, 5.93, 0.27, 0.38, 170, -170, 11)
  ];
  for (const l of letras) trazo(l, 0.24, -0.02, 0x858071);
  for (const l of letras) trazo(l, 0.14, -0.04, 0xb0aa99);

  // cracks and rain streaks
  const grietas = [
    [[18.55, 7.1], [18.7, 6.6], [18.6, 6.2], [18.75, 5.7]],
    [[21.6, 7.1], [21.5, 6.6], [21.7, 6.1], [21.6, 5.5], [21.75, 4.85]],
    [[15.6, 4.3], [16.5, 4.45], [17.2, 4.2], [18.1, 4.4], [19.2, 4.25], [20.3, 4.4], [21.4, 4.15], [22.4, 4.35], [23.3, 4.2]],
    [[19.72, 4.7], [19.6, 4.1], [19.78, 3.6], [19.7, 3.1]],
    [[17.0, 4.2], [17.15, 3.7], [17.6, 3.4]],
    [[22.5, 8.4], [22.6, 7.8], [22.9, 7.4], [22.85, 6.6]],
    [[22.4, 4.35], [22.6, 3.8], [22.5, 3.3]]
  ];
  for (const g of grietas) trazo(g, 0.025, -0.017, 0x69645a);
  for (let i = 0; i < 14; i++) {
    const x = 15.5 + i * 0.58, l = 0.35 + ((i * 7) % 5) * 0.14;
    pano('frente', x, x + 0.09, 8.72 - l, 8.72, -0.011, 'concreto', 0x8d8777);
  }

  // graffiti at both sides of the window
  function graffiti(x0, y0, n, paso, alto) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * paso, d = ((i * 5) % 4) * 0.07;
      const forma = i % 3 === 0
        ? arco(x + paso * 0.45, y0 + alto * 0.5, paso * 0.5, alto * 0.5, 40, 330, 8)
        : i % 3 === 1
          ? [[x, y0 + d], [x + paso * 0.25, y0 + alto], [x + paso * 0.55, y0 + alto * 0.35], [x + paso * 0.9, y0 + alto - d]]
          : [[x + paso * 0.8, y0 + alto], [x + paso * 0.1, y0 + alto * 0.65], [x + paso * 0.85, y0 + alto * 0.4], [x, y0 + d]];
      trazo(forma, 0.21, -0.022, 0xc9c8c3);
      trazo(forma, 0.075, -0.032, TINTA);
    }
  }
  graffiti(15.45, 1.75, 5, 0.5, 1.1);
  graffiti(20.85, 1.7, 5, 0.46, 1.25);

  // ---------- LEFT STEPPED VOLUMES ----------
  ventana('frente', 7.5, 11.7, 2.85, 3.6, 6.6, {vidrio: VID, marco: 0xa39d8b, grosor: 0.09, nx: 8, ny: 1});
  ventana('frente', 9.2, 11.05, 5.2, 7.1, 7.2, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3, ny: 1});
  caja(9.1, 11.15, 7.1, 7.42, 7.1, 7.25, 'concreto', BANDA);
  caja(9.1, 11.15, 5.08, 5.2, 7.08, 7.25, 'concreto', BANDA);
  for (let i = 0; i < 2; i++) {
    const z = 8.5 + i * 3.8;
    ventana('izq', z, z + 1.8, 5.2, 7.1, 8.7, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', z, z + 2.4, 2.85, 3.6, 6.7, {vidrio: VID, marco: CON, nx: 4});
  }

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 3; i++) {
    const z = 5.8 + i * 3.6;
    ventana('der', z, z + 1.8, 5.4, 7.4, 23.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(23.85, 24.0, 7.4, 7.6, z - 0.1, z + 1.9, 'concreto', BANDA);
    caja(23.85, 24.0, 5.27, 5.4, z - 0.1, z + 1.9, 'concreto', BANDA);
  }
  pano('der', 9.2, 11, 0, 2.5, 23.93, 'metal', 0x8b8b85);
  caja(23.85, 24.0, 2.5, 2.65, 9.1, 11.1, 'concreto', BANDA);

  // right wing: row of narrow vertical slits
  for (let i = 0; i < 6; i++) {
    const x = 24.35 + i * 0.77;
    ventana('frente', x, x + 0.42, 5.3, 6.4, 20.75, {vidrio: VID, marco: 0x6d4636, grosor: 0.05});
  }
  pano('frente', 24.8, 27.8, 0, 3.0, 20.72, 'metal', 0x9a9b98);
  for (let i = 1; i < 6; i++) {
    pano('frente', 24.8 + i * 0.5 - 0.02, 24.8 + i * 0.5 + 0.02, 0, 3.0, 20.7, 'metal', 0x6f706d);
  }
  for (let i = 0; i < 6; i++) {
    const z = 23 + i * 3.6;
    ventana('der', z, z + 1.8, 5.0, 6.4, 29.25, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- LEFT REAR AND BACK ----------
  for (let i = 0; i < 7; i++) {
    const z = 18.5 + i * 4;
    ventana('izq', z, z + 1.8, 5.0, 6.8, 6.7, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 4; i++) {
    const x = 8 + i * 4;
    ventana('fondo', x, x + 1.8, 5.0, 6.8, 46.7, {vidrio: VID, marco: MARCO, nx: 3});
    if (i !== 1) ventana('fondo', x, x + 1.8, 1.6, 2.8, 46.7, {vidrio: VID, marco: MARCO, nx: 3});
  }
  pano('fondo', 12, 14, 0, 2.6, 46.73, 'metal', 0x7d7e7b);

  // ---------- ROOF ----------
  caja(13.38, 13.44, 8.0, 11.3, 2.0, 2.06, 'metal', 0x70736f);
  caja(13.25, 13.57, 8.0, 8.2, 1.87, 2.19, 'concreto', CON);
  caja(16, 19, 7.6, 9.0, 30, 33.5, 'concreto', CON);
  caja(11, 12.6, 7.6, 8.5, 26, 27.6, 'metal', 0x9b9d99);
  caja(20, 21.6, 7.6, 8.5, 38, 39.6, 'metal', 0x9b9d99);
}
