export const medidas = { ancho: 10.4, fondo: 17.5, alto: 9.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, BLANCO2 = 0xd4d5d2, AZUL = 0x33456b, AZUL2 = 0x3f5f92;
  const TEJA = 0x9c5148, TEJA2 = 0xa9674f, VID = 0x38424c, NEGRO = 0x1d1d21, GRIS = 0x8d8d8a;

  // ---------- helpers ----------
  // tiled slope from (ya,za) to (yb,zb) with raised ribs
  function teja(x0, x1, ya, za, yb, zb, col, rib){
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', col);
    const n = Math.round((x1 - x0) / 0.27), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.18, b = a + w * 0.64, m = (a + b) / 2;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', rib);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', col);
    }
  }
  // closes the side of a slope down to height yb0
  function costado(x, yBase, ya, za, yb, zb, col){
    cuad([x, yBase, za], [x, yBase, zb], [x, yb, zb], [x, ya, za], 'liso', col);
  }
  // arched opening in a wall of front plane p, glass at plane q, wall top H
  function arco(x0, x1, yb, yt, H, p, q, colReja){
    const r = (x1 - x0) / 2, c = (x0 + x1) / 2, ys = yt - r, n = 12;
    const f = x => ys + Math.sqrt(Math.max(0, r * r - (x - c) * (x - c)));
    caja(x0, x1, 0, yb, p, q, 'liso', BLANCO);
    pano('frente', x0, x1, yb, yt, q - 0.02, 'vidrio', VID);
    for (let i = 0; i < n; i++){
      const a = c - r * Math.cos(Math.PI * i / n), b = c - r * Math.cos(Math.PI * (i + 1) / n);
      const ha = f(a), hb = f(b);
      cuad([a, ha, p], [b, hb, p], [b, H, p], [a, H, p], 'liso', BLANCO);
      cuad([a, ha, p], [b, hb, p], [b, hb, q], [a, ha, q], 'liso', BLANCO2);
    }
    const nv = Math.max(4, Math.round((x1 - x0) / 0.24));
    for (let i = 1; i < nv; i++){
      const x = x0 + (x1 - x0) * i / nv;
      caja(x - 0.015, x + 0.015, yb, f(x), q - 0.09, q - 0.03, 'metal', colReja);
    }
    for (let y = yb + 0.24; y < yt - 0.08; y += 0.26){
      const w = y <= ys ? r : Math.sqrt(Math.max(0, r * r - (y - ys) * (y - ys)));
      caja(c - w, c + w, y - 0.015, y + 0.015, q - 0.09, q - 0.03, 'metal', colReja);
    }
  }

  // ---------- main volumes ----------
  const H = 2.8, PL = 0.7, QL = 1.0, PU = 1.6;
  caja(0, 6.4, 0, H, QL, 12.1, 'liso', BLANCO);             // left ground floor
  caja(0, 1.2, H, 3.35, PU, 12.1, 'liso', BLANCO);          // low side strip
  caja(1.2, 6.4, H, 5.3, PU, 12.1, 'liso', BLANCO);         // left upper floor, set back
  caja(6.4, 10.4, 0, H, 0.35, 17.3, 'liso', BLANCO);        // right ground floor
  caja(6.4, 10.4, H, 7.5, 0, 12.1, 'liso', BLANCO);         // right tower, 3 storeys
  caja(6.4, 10.4, H, 5.3, 12.1, 17.3, 'liso', BLANCO);      // rear, 2 storeys
  techo(6.4, 10.4, 12.1, 17.3, 5.32, 'concreto', GRIS);
  caja(6.4, 10.4, 5.3, 5.6, 17.15, 17.3, 'liso', BLANCO2);
  caja(6.4, 6.55, 5.3, 5.6, 12.1, 17.15, 'liso', BLANCO2);
  caja(10.25, 10.4, 5.3, 5.6, 12.1, 17.15, 'liso', BLANCO2);

  // ---------- left ground floor front ----------
  caja(0, 0.4, 0, H, PL, QL, 'liso', BLANCO);
  arco(0.4, 1.65, 0.25, 2.15, H, PL, QL, 0xc9d0d8);
  caja(1.65, 2.15, 0, H, PL, QL, 'liso', BLANCO);
  arco(2.15, 3.6, 0.25, 2.2, H, PL, QL, 0xc9d0d8);
  caja(3.6, 4.1, 0, H, PL, QL, 'liso', BLANCO);
  // recessed door between white pillars
  caja(4.1, 5.1, 2.35, H, PL, QL, 'liso', BLANCO);
  caja(4.1, 5.1, 0, 0.1, PL, QL, 'concreto', GRIS);
  pano('frente', 4.1, 5.1, 0.1, 2.35, QL - 0.01, 'liso', NEGRO);
  ventana('frente', 4.18, 5.02, 0.12, 2.3, QL - 0.02, {vidrio: 0x272d36, marco: AZUL, nx: 2, ny: 1});
  caja(5.1, 5.4, 0, H, PL, QL, 'liso', BLANCO);
  // blue grilled shop window
  caja(5.4, 6.3, 2.4, H, PL, QL, 'liso', BLANCO);
  caja(5.4, 6.3, 0, 0.2, PL, QL, 'liso', AZUL2);
  ventana('frente', 5.4, 6.3, 0.2, 2.4, QL - 0.01, {vidrio: 0x5b7391, marco: AZUL2, nx: 2, ny: 2});
  for (let i = 1; i < 7; i++){
    const x = 5.4 + 0.9 * i / 7;
    caja(x - 0.012, x + 0.012, 0.2, 2.4, PL + 0.08, PL + 0.11, 'metal', AZUL2);
  }
  for (let j = 1; j < 8; j++){
    const y = 0.2 + 2.2 * j / 8;
    caja(5.4, 6.3, y - 0.012, y + 0.012, PL + 0.08, PL + 0.11, 'metal', AZUL2);
  }
  caja(6.3, 6.4, 0, H, PL, QL, 'liso', BLANCO);

  // ---------- right ground floor front ----------
  caja(6.4, 6.65, 0, H, 0, 0.35, 'liso', BLANCO);
  caja(6.65, 8.5, 2.3, H, 0, 0.35, 'liso', NEGRO);
  caja(6.65, 8.5, 0, 0.08, 0, 0.35, 'concreto', GRIS);
  pano('frente', 6.65, 8.5, 0.08, 2.3, 0.34, 'liso', NEGRO);
  ventana('frente', 6.7, 7.55, 0.1, 2.26, 0.33, {vidrio: 0x20262d, marco: 0x26262b, nx: 1, ny: 2});
  ventana('frente', 7.6, 8.45, 0.1, 2.26, 0.33, {vidrio: 0x20262d, marco: 0x26262b, nx: 2, ny: 1});
  caja(8.5, 8.95, 0, H, 0, 0.35, 'liso', BLANCO);
  arco(8.95, 9.95, 0.2, 2.3, H, 0, 0.35, 0x4d5560);
  caja(9.95, 10.4, 0, H, 0, 0.35, 'liso', BLANCO);
  // black shop sign
  caja(6.42, 8.65, 2.2, 2.72, -0.16, 0.02, 'liso', NEGRO);
  aviso('frente', 6.48, 8.6, 2.24, 2.68, -0.175, 'Animalismo', {fondo: NEGRO, tinta: 0xf0f0f0});

  // ---------- tiled awnings over the ground floor ----------
  teja(0, 6.4, 2.86, 0.2, 3.35, PU, TEJA2, 0xb87a60);
  caja(0, 6.4, 2.72, 2.86, 0.2, PU, 'liso', BLANCO2);
  costado(0, 2.86, 2.86, 0.2, 3.35, PU, BLANCO);
  teja(6.4, 10.4, 2.86, -0.6, 3.25, 0, TEJA2, 0xb87a60);
  caja(6.4, 10.4, 2.74, 2.86, -0.6, 0.05, 'liso', BLANCO2);
  costado(6.4, 2.86, 2.86, -0.6, 3.25, 0, BLANCO);
  costado(10.4, 2.86, 2.86, -0.6, 3.25, 0, BLANCO);

  // ---------- left upper floor ----------
  // yellow sign with blue paw
  caja(1.45, 4.45, 3.45, 4.4, PU - 0.12, PU + 0.02, 'liso', 0xe6d98a);
  aviso('frente', 2.3, 4.4, 3.5, 4.35, PU - 0.135, 'ANIMALISMO', {fondo: 0xe6d98a, tinta: 0x2f43a0});
  const PAW = 0x2f43a0;
  caja(1.72, 2.08, 3.62, 3.88, PU - 0.15, PU - 0.1, 'liso', PAW);
  caja(1.79, 2.01, 3.86, 3.96, PU - 0.15, PU - 0.1, 'liso', PAW);
  caja(1.58, 1.69, 3.85, 4.02, PU - 0.15, PU - 0.1, 'liso', PAW);
  caja(1.74, 1.86, 4.02, 4.2, PU - 0.15, PU - 0.1, 'liso', PAW);
  caja(1.94, 2.06, 4.02, 4.2, PU - 0.15, PU - 0.1, 'liso', PAW);
  caja(2.11, 2.22, 3.85, 4.02, PU - 0.15, PU - 0.1, 'liso', PAW);
  // window with posters
  ventana('frente', 4.7, 6.25, 3.45, 5.0, PU, {vidrio: 0x59636c, marco: AZUL, nx: 2, ny: 1});
  for (let i = 0; i < 2; i++){
    const a = 4.82 + i * 0.75;
    caja(a, a + 0.57, 3.62, 4.82, PU - 0.05, PU, 'liso', 0xc3c6c6);
    caja(a + 0.12, a + 0.43, 3.75, 4.3, PU - 0.06, PU - 0.04, 'liso', 0x6c6a68);
    caja(a + 0.07, a + 0.5, 4.5, 4.66, PU - 0.06, PU - 0.04, 'liso', 0x4b5560);
  }
  // blue fascia and roof
  caja(1.0, 6.4, 5.2, 5.4, 1.15, 12.1, 'liso', AZUL);
  teja(1.0, 6.4, 5.4, 1.15, 6.75, 5.4, TEJA, 0xb0655a);
  teja(1.0, 6.4, 5.4, 12.1, 6.75, 5.4, TEJA, 0xb0655a);
  costado(1.0, 5.4, 5.4, 1.15, 6.75, 5.4, BLANCO);
  costado(1.0, 5.4, 5.4, 12.1, 6.75, 5.4, BLANCO);
  caja(1.0, 6.4, 6.7, 6.84, 5.3, 5.5, 'liso', TEJA);

  // ---------- right tower front ----------
  ventana('frente', 6.95, 9.6, 3.45, 4.75, 0, {vidrio: 0x66727c, marco: AZUL, nx: 3, ny: 1});
  // pet posters in the outer panes
  for (const a of [7.12, 7.98, 8.86]){
    caja(a, a + 0.56, 3.6, 4.6, -0.045, 0, 'liso', 0xd2d4d3);
    caja(a + 0.14, a + 0.42, 3.62, 4.12, -0.055, -0.03, 'liso', 0x77706a);
    caja(a + 0.18, a + 0.38, 4.12, 4.35, -0.055, -0.03, 'liso', 0x5d5854);
  }
  caja(6.85, 9.7, 3.35, 3.44, -0.1, 0, 'liso', BLANCO2);
  // projecting ledge between floors
  caja(6.8, 9.75, 5.0, 5.14, -0.3, 0, 'liso', BLANCO2);
  caja(6.9, 9.65, 5.14, 5.55, -0.18, 0, 'liso', BLANCO);
  ventana('frente', 6.95, 9.6, 5.7, 7.05, 0, {vidrio: VID, marco: AZUL, grosor: 0.09, nx: 4, ny: 1});
  // blue fascia and roof
  caja(6.4, 10.4, 7.4, 7.6, -0.45, 12.1, 'liso', AZUL);
  teja(6.4, 10.4, 7.6, -0.45, 8.95, 4.6, TEJA, 0xb0655a);
  teja(6.4, 10.4, 7.6, 12.1, 8.95, 4.6, TEJA, 0xb0655a);
  for (const x of [6.4, 10.4]){
    costado(x, 7.6, 7.6, -0.45, 8.95, 4.6, BLANCO);
    costado(x, 7.6, 7.6, 12.1, 8.95, 4.6, BLANCO);
  }
  caja(6.4, 10.4, 8.9, 9.08, 4.5, 4.7, 'liso', TEJA);

  // ---------- inferred side and back openings ----------
  ventana('izq', 4.0, 5.4, 3.8, 4.8, 1.2, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  ventana('izq', 8.0, 9.4, 3.8, 4.8, 1.2, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  ventana('fondo', 2.0, 3.4, 3.6, 4.8, 12.1, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  ventana('fondo', 4.3, 5.7, 3.6, 4.8, 12.1, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 12.1, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  ventana('fondo', 4.4, 5.4, 0.05, 2.2, 12.1, {vidrio: VID, marco: AZUL, nx: 1, ny: 2});
  ventana('fondo', 7.2, 9.6, 5.95, 7.05, 12.1, {vidrio: VID, marco: AZUL, nx: 3, ny: 1});
  ventana('fondo', 7.2, 9.6, 3.5, 4.7, 17.3, {vidrio: VID, marco: AZUL, nx: 3, ny: 1});
  ventana('fondo', 7.2, 9.6, 0.9, 2.2, 17.3, {vidrio: VID, marco: AZUL, nx: 3, ny: 1});
}
