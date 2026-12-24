export const medidas = { ancho: 13.6, fondo: 26.4, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa86c50, WHITE = 0xdedbd2, STONE = 0xd3d0c7, JOINT = 0xb4b1a8;
  const BLACK = 0x1b1c1f, GLASS = 0x27303a, GOLD = 0xb99a55, GREY = 0x6d6f70;
  const ZL = 1.2, ZC = 0.1, ZR = 0.25;

  // ---------- Massing ----------
  caja(0.3, 4.2, 0, 6.0, ZL, 8, 'ladrillo', BRICK);
  caja(8.2, 13.55, 0, 6.0, ZR, 8, 'ladrillo', BRICK);
  caja(4.2, 8.2, 0, 6.0, 1.2, 8, 'liso', STONE);
  caja(0.3, 13.55, 0, 6.0, 8, 26.05, 'ladrillo', BRICK);

  // central stone bay, with a real recessed entrance
  const ex0 = 5.35, ex1 = 7.25, eys = 1.95, eyt = 2.65;
  caja(4.2, ex0, 0, 2.9, ZC, 1.2, 'liso', STONE);
  caja(ex1, 8.2, 0, 2.9, ZC, 1.2, 'liso', STONE);
  caja(4.2, 8.2, 2.9, 6.6, ZC, 1.2, 'liso', STONE);
  caja(4.12, 8.28, 6.6, 6.75, 0.0, 1.3, 'liso', WHITE);

  // ---------- Roof and parapets ----------
  techo(0.35, 13.5, 1.3, 26, 6.03, 'concreto', 0x77756f);
  caja(0.3, 4.2, 6.0, 6.22, ZL, 1.45, 'ladrillo', BRICK);
  caja(8.2, 13.55, 6.0, 6.22, ZR, 0.5, 'ladrillo', BRICK);
  caja(0.3, 4.2, 6.22, 6.4, ZL - 0.12, 1.5, 'liso', WHITE);
  caja(8.2, 13.6, 6.22, 6.4, ZR - 0.12, 0.55, 'liso', WHITE);
  caja(0.3, 0.5, 6.0, 6.35, 1.45, 26.05, 'concreto', 0x9a968d);
  caja(13.35, 13.55, 6.0, 6.35, 0.5, 26.05, 'concreto', 0x9a968d);
  caja(0.5, 13.35, 6.0, 6.35, 25.85, 26.05, 'concreto', 0x9a968d);
  // black gutters below the cornice
  caja(0.5, 3.75, 5.96, 6.1, ZL - 0.15, ZL, 'metal', BLACK);
  caja(9.8, 13.55, 5.96, 6.1, ZR - 0.15, ZR, 'metal', BLACK);

  // rooftop service block and water tanks
  caja(4.4, 9.8, 6.0, 7.9, 11, 16, 'liso', GREY);
  caja(4.3, 9.9, 7.9, 8.0, 10.9, 16.1, 'concreto', 0x8a8780);
  function tanque(cx, cz, r, y0, y1){
    const n = 14;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', 0xa5a596);
      const k = 0.15;
      cuad([xa, y1, za], [xb, y1, zb],
           [cx + (xb - cx) * k, y1 + 0.12, cz + (zb - cz) * k],
           [cx + (xa - cx) * k, y1 + 0.12, cz + (za - cz) * k], 'liso', 0xb4b4a6);
    }
  }
  tanque(6.2, 12.2, 0.72, 8.0, 9.25);
  tanque(7.95, 12.2, 0.72, 8.0, 9.25);
  for (const z of [4, 18.5, 22]){
    caja(2.2, 3.8, 6.0, 6.25, z, z + 1.6, 'metal', 0x8b8e90);
    techo(2.3, 3.7, z + 0.1, z + 1.5, 6.27, 'vidrio', 0x7c8b94);
  }

  // ---------- Arched openings ----------
  const arcY = (t, ys, yt) => ys + (yt - ys) * (1 - (2 * t - 1) * (2 * t - 1));
  function aro(x0, x1, y0, ys, yt, p, g, d, col){
    const n = 10, q = p - d, w = x1 - x0;
    caja(x0 - g, x0, y0, ys, q, p, 'liso', col);
    caja(x1, x1 + g, y0, ys, q, p, 'liso', col);
    for (let i = 0; i < n; i++){
      const t = i / n, u = (i + 1) / n;
      const ia = x0 + w * t, ib = x0 + w * u;
      const oa = x0 - g + (w + 2 * g) * t, ob = x0 - g + (w + 2 * g) * u;
      const ya = arcY(t, ys, yt), yb = arcY(u, ys, yt);
      const Ya = arcY(t, ys, yt + g), Yb = arcY(u, ys, yt + g);
      cuad([ia, ya, q], [ib, yb, q], [ob, Yb, q], [oa, Ya, q], 'liso', col);
      cuad([oa, Ya, q], [ob, Yb, q], [ob, Yb, p], [oa, Ya, p], 'liso', col);
      cuad([ia, ya, q], [ib, yb, q], [ib, yb, p], [ia, ya, p], 'liso', col);
    }
  }
  function vidrioArco(x0, x1, ys, yt, z){
    const n = 10, w = x1 - x0;
    for (let i = 0; i < n; i++){
      const t = i / n, u = (i + 1) / n;
      const a = x0 + w * t, b = x0 + w * u;
      const ya = arcY(t, ys, yt), yb = arcY(u, ys, yt);
      cuad([a, ys - 0.02, z], [b, ys - 0.02, z], [b, yb, z], [a, ya, z], 'vidrio', GLASS);
      cuad([a, Math.max(ys - 0.02, ya - 0.06), z - 0.02], [b, Math.max(ys - 0.02, yb - 0.06), z - 0.02],
           [b, yb, z - 0.02], [a, ya, z - 0.02], 'metal', BLACK);
    }
  }
  function ventanaArco(c, w, p){
    const x0 = c - w / 2, x1 = c + w / 2, y0 = 3.42, ys = 5.15, yt = 5.42, g = 0.17;
    aro(x0, x1, y0, ys, yt, p, g, 0.12, WHITE);
    ventana('frente', x0, x1, y0, ys, p, {vidrio: GLASS, marco: BLACK, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
    vidrioArco(x0, x1, ys, yt, p - 0.03);
    caja(c - 0.09, c + 0.09, yt - 0.02, yt + 0.27, p - 0.17, p, 'liso', WHITE);
    caja(x0 - g - 0.04, x1 + g + 0.04, 3.34, 3.43, p - 0.2, p, 'liso', WHITE);
    baranda('frente', x0 - 0.05, x1 + 0.05, 3.43, p - 0.15, {alto: 0.8, color: BLACK, cada: 0.12});
  }
  ventanaArco(1.4, 0.95, ZL);
  ventanaArco(3.05, 0.95, ZL);
  ventanaArco(10.6, 1.0, ZR);
  ventanaArco(12.5, 1.0, ZR);

  // ---------- Left wing, ground floor ----------
  caja(0.3, 4.2, 3.0, 3.34, ZL - 0.14, ZL, 'liso', WHITE);
  caja(0.3, 4.2, 0, 0.26, ZL - 0.08, ZL, 'liso', WHITE);
  caja(0.55, 0.7, 0.26, 3.0, ZL - 0.09, ZL, 'liso', WHITE);
  caja(3.25, 3.4, 0.26, 3.0, ZL - 0.09, ZL, 'liso', WHITE);
  caja(0.7, 3.25, 2.75, 3.0, ZL - 0.09, ZL, 'liso', WHITE);
  ventana('frente', 0.7, 3.25, 0.3, 2.75, ZL, {vidrio: 0x3a4248, marco: BLACK, grosor: 0.08, saliente: 0.06, nx: 3, ny: 1});
  caja(0.37, 0.47, 0, 6.0, ZL - 0.18, ZL, 'metal', BLACK);

  // ---------- Central bay ----------
  const du0 = 5.62, du1 = 6.98;
  // ashlar joints
  for (let i = 0; i < 7; i++){
    const y = 3.62 + i * 0.44;
    if (y < 5.75){
      pano('frente', 4.2, du0 - 0.18, y, y + 0.018, ZC - 0.006, 'liso', JOINT);
      pano('frente', du1 + 0.18, 8.2, y, y + 0.018, ZC - 0.006, 'liso', JOINT);
    } else pano('frente', 4.2, 8.2, y, y + 0.018, ZC - 0.006, 'liso', JOINT);
    if (y < 5.6){
      const s = i % 2 ? 0.45 : 0.9;
      pano('frente', 4.2 + s, 4.218 + s, y, y + 0.44, ZC - 0.006, 'liso', JOINT);
      pano('frente', 8.182 - s, 8.2 - s, y, y + 0.44, ZC - 0.006, 'liso', JOINT);
    }
  }
  for (let i = 1; i < 6; i++){
    const y = i * 0.46;
    pano('frente', 4.2, ex0 - 0.15, y, y + 0.018, ZC - 0.006, 'liso', JOINT);
    pano('frente', ex1 + 0.15, 8.2, y, y + 0.018, ZC - 0.006, 'liso', JOINT);
  }
  // balcony door
  aro(du0, du1, 3.3, 5.2, 5.62, ZC, 0.14, 0.09, WHITE);
  ventana('frente', du0, du1, 3.3, 5.2, ZC, {vidrio: GLASS, marco: BLACK, grosor: 0.08, saliente: 0.05, nx: 4, ny: 5});
  vidrioArco(du0, du1, 5.2, 5.62, ZC - 0.03);

  // arched entrance: masonry above the arch, soffit and recessed doors
  const m = 12;
  for (let i = 0; i < m; i++){
    const t = i / m, u = (i + 1) / m;
    const a = ex0 + (ex1 - ex0) * t, b = ex0 + (ex1 - ex0) * u;
    const ya = arcY(t, eys, eyt), yb = arcY(u, eys, eyt);
    cuad([a, ya, ZC], [b, yb, ZC], [b, 2.9, ZC], [a, 2.9, ZC], 'liso', STONE);
    cuad([a, ya, ZC], [b, yb, ZC], [b, yb, 1.2], [a, ya, 1.2], 'liso', 0xa9a69e);
  }
  aro(ex0, ex1, 0, eys, eyt, ZC, 0.13, 0.06, WHITE);
  pano('frente', ex0, ex1, 0, 2.9, 1.17, 'liso', BLACK);
  ventana('frente', ex0 + 0.05, 6.3, 0.05, 2.0, 1.16, {vidrio: 0x1d2226, marco: 0x24201e, grosor: 0.1, nx: 2, ny: 4});
  ventana('frente', 6.3, ex1 - 0.05, 0.05, 2.0, 1.16, {vidrio: 0x1d2226, marco: 0x24201e, grosor: 0.1, nx: 2, ny: 4});
  caja(ex0, ex1, 0, 0.05, ZC, 1.2, 'concreto', 0x8c8880);
  // plaque beside the entrance
  caja(4.5, 5.1, 1.45, 2.05, ZC - 0.05, ZC, 'metal', 0x2b2320);

  // ---------- Balcony ----------
  const bx0 = 4.1, bx1 = 8.4, bz = -1.1;
  caja(bx0, bx1, 2.95, 3.25, bz, ZC, 'metal', BLACK);
  caja(bx0 - 0.06, bx1 + 0.06, 3.2, 3.3, bz - 0.06, ZC, 'metal', 0x25262a);
  baranda('frente', bx0 + 0.1, bx1 - 0.1, 3.3, bz + 0.08, {alto: 0.92, color: BLACK, cada: 0.2});
  baranda('izq', bz + 0.08, ZC, 3.3, bx0 + 0.08, {alto: 0.92, color: BLACK, cada: 0.2});
  baranda('der', bz + 0.08, ZC, 3.3, bx1 - 0.08, {alto: 0.92, color: BLACK, cada: 0.2});

  function trazo(x1, y1, x2, y2, g, z, mat, col){
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x1 + nx, y1 + ny, z], [x2 + nx, y2 + ny, z], [x2 - nx, y2 - ny, z], [x1 - nx, y1 - ny, z], mat, col);
  }
  // crossed ornaments in the railing
  for (let i = 0; i < 4; i++){
    const a = 4.55 + i * 0.95, b = a + 0.55;
    trazo(a, 3.4, b, 4.12, 0.035, bz + 0.05, 'metal', BLACK);
    trazo(b, 3.4, a, 4.12, 0.035, bz + 0.05, 'metal', BLACK);
  }
  // columns with heavy bases, continuing as newel posts
  for (const x of [bx0 + 0.15, bx1 - 0.15]){
    const z = bz + 0.15;
    caja(x - 0.18, x + 0.18, 0, 0.95, z - 0.18, z + 0.18, 'metal', BLACK);
    caja(x - 0.13, x + 0.13, 0.95, 1.08, z - 0.13, z + 0.13, 'metal', BLACK);
    caja(x - 0.08, x + 0.08, 1.08, 2.7, z - 0.08, z + 0.08, 'metal', BLACK);
    caja(x - 0.15, x + 0.15, 2.7, 2.95, z - 0.15, z + 0.15, 'metal', BLACK);
    caja(x - 0.15, x + 0.15, 3.3, 4.28, z - 0.15, z + 0.15, 'metal', BLACK);
    caja(x - 0.19, x + 0.19, 4.28, 4.35, z - 0.19, z + 0.19, 'metal', BLACK);
    caja(x - 0.09, x + 0.09, 4.35, 4.53, z - 0.09, z + 0.09, 'metal', BLACK);
  }

  // ---------- Right wing, ground floor ----------
  caja(8.2, 13.6, 2.9, 3.34, ZR - 0.14, ZR, 'liso', WHITE);
  aviso('frente', 10.0, 12.0, 2.97, 3.27, ZR - 0.15, 'CALLE 81 12-80', {fondo: WHITE, tinta: 0x4a4840});
  caja(8.2, 9.0, 0, 2.9, ZR - 0.06, ZR, 'liso', STONE);
  caja(9.65, 9.85, 0, 2.9, ZR - 0.09, ZR, 'liso', WHITE);
  caja(13.05, 13.2, 0, 2.9, ZR - 0.09, ZR, 'liso', WHITE);
  ventana('frente', 9.85, 13.05, 0.08, 2.88, ZR, {vidrio: 0x15181c, marco: BLACK, grosor: 0.08, saliente: 0.05});
  // golden round emblem: globe held by a hand
  const cx = 11.45, cy = 1.48, zl = ZR - 0.045;
  function arco(ox, oy, rx, ry, a0, a1, n, g){
    for (let i = 0; i < n; i++){
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      trazo(ox + rx * Math.cos(a), oy + ry * Math.sin(a), ox + rx * Math.cos(b), oy + ry * Math.sin(b), g, zl, 'liso', GOLD);
    }
  }
  const PI = Math.PI;
  arco(cx, cy, 1.2, 1.2, 0, 2 * PI, 32, 0.06);
  arco(cx, cy, 1.08, 1.08, 0, 2 * PI, 32, 0.025);
  arco(cx, cy + 0.25, 0.62, 0.62, 0, 2 * PI, 24, 0.045);
  arco(cx, cy + 0.25, 0.28, 0.62, 0, 2 * PI, 18, 0.03);
  trazo(cx - 0.62, cy + 0.25, cx + 0.62, cy + 0.25, 0.03, zl, 'liso', GOLD);
  trazo(cx - 0.52, cy + 0.56, cx + 0.52, cy + 0.56, 0.03, zl, 'liso', GOLD);
  trazo(cx - 0.52, cy - 0.06, cx + 0.52, cy - 0.06, 0.03, zl, 'liso', GOLD);
  arco(cx, cy + 0.2, 0.82, 0.8, PI * 1.05, PI * 1.85, 14, 0.07);
  trazo(cx - 0.3, cy - 0.55, cx - 0.42, cy - 0.95, 0.05, zl, 'liso', GOLD);
  trazo(cx + 0.2, cy - 0.58, cx + 0.12, cy - 1.02, 0.05, zl, 'liso', GOLD);
  // downpipe at the right end
  caja(13.36, 13.48, 0, 6.0, ZR - 0.2, ZR, 'metal', BLACK);

  // ---------- Back (inferred) ----------
  const zb = 26.05;
  rejilla(0.9, 13.0, 3.7, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, {vidrio: GLASS, marco: BLACK, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  ventana('fondo', 1.6, 3.9, 1.0, 2.5, zb, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 1});
  ventana('fondo', 9.6, 11.9, 1.0, 2.5, zb, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 1});
  pano('fondo', 6.2, 7.3, 0, 2.3, zb + 0.02, 'metal', 0x34363a);
}
