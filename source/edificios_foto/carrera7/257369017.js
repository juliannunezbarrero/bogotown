export const medidas = { ancho: 34.2, fondo: 25.8, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd6d9e4, CREMA = 0xd8d2c0, MOLD = 0xe9e9ea, MARCO = 0xe8e2cc;
  const VID = 0x4f6b6a, CUB = 0xb9bbbd, ZOC = 0xb5b2aa, REJA = 0x2b2d30;

  // ---------- helpers ----------
  // box that projects from a wall plane
  function saliente(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + s, y0, y1, a0, a1, mat, col);
  }
  function vent(cara, c, y0, y1, p, ancho){
    const h = (ancho || 1.0) / 2;
    ventana(cara, c - h, c + h, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.12, saliente: 0.08, nx: 2, ny: 3});
    saliente(cara, c - h - 0.15, c + h + 0.15, y0 - 0.12, y0, p, 0.16, 'liso', MARCO);
    saliente(cara, c - h - 0.12, c + h + 0.12, y1, y1 + 0.12, p, 0.13, 'liso', MARCO);
  }
  function par(cara, c, p){
    vent(cara, c, 4.6, 6.4, p, 1.0);
    vent(cara, c, 1.1, 2.6, p, 1.0);
  }
  function volumen(x0, x1, z0, z1, h){
    caja(x0, x1, 0, h, z0, z1, 'liso', MURO);
    caja(x0 - 0.06, x1 + 0.06, 0, 0.5, z0 - 0.06, z1 + 0.06, 'concreto', ZOC);
    caja(x0 - 0.07, x1 + 0.07, 3.3, 3.5, z0 - 0.07, z1 + 0.07, 'liso', MOLD);
    caja(x0 - 0.1, x1 + 0.1, h - 0.3, h, z0 - 0.1, z1 + 0.1, 'liso', MOLD);
    caja(x0 - 0.28, x1 + 0.28, h, h + 0.24, z0 - 0.28, z1 + 0.28, 'liso', MOLD);
    techo(x0, x1, z0, z1, h + 0.26, 'concreto', CUB);
  }
  function pretil(x0, x1, z0, z1, y){
    caja(x0, x1, y, y + 0.38, z0, z1, 'liso', MOLD);
  }
  function marcoPretil(x0, x1, z0, z1, y){
    pretil(x0, x1, z0, z0 + 0.22, y);
    pretil(x0, x1, z1 - 0.22, z1, y);
    pretil(x0, x0 + 0.22, z0 + 0.22, z1 - 0.22, y);
    pretil(x1 - 0.22, x1, z0 + 0.22, z1 - 0.22, y);
  }
  // rusticated cream masonry strips
  function almohadillado(x0, x1, z0, z1){
    for (let i = 0; i < 6; i++) caja(x0, x1, 0.52 + i * 0.46, 0.52 + i * 0.46 + 0.4, z0, z1, 'liso', CREMA);
    for (let i = 0; i < 8; i++) caja(x0, x1, 3.52 + i * 0.45, 3.52 + i * 0.45 + 0.39, z0, z1, 'liso', CREMA);
  }

  // ---------- massing ----------
  const X0 = 8.4, X1 = 29, H = 7.4;
  volumen(X0, X1, 0, 17.5, H);              // main block
  volumen(0.3, 8.6, 6, 17, 7.1);            // left wing, set back
  volumen(28.8, 33.9, 7, 17.3, 7.2);        // right wing, set back
  volumen(24.5, 33.9, 17.1, 25.5, 7.0);     // rear block
  marcoPretil(0.3, 8.4, 6, 17, 7.34);
  marcoPretil(29, 33.9, 7, 17.3, 7.44);
  marcoPretil(24.5, 33.9, 17.5, 25.5, 7.24);

  // main block parapet (the gable takes the front left part)
  pretil(21.6, X1, 0, 0.22, 7.64);
  pretil(X1 - 0.22, X1, 0.22, 17.28, 7.64);
  pretil(X0, X1, 17.28, 17.5, 7.64);
  pretil(X0, X0 + 0.22, 9, 17.28, 7.64);

  // ---------- quoins ----------
  almohadillado(8.3, 11.0, -0.1, 0.05);
  almohadillado(18.6, 21.2, -0.1, 0.05);
  almohadillado(27.7, 29.1, -0.1, 0.05);
  almohadillado(8.3, 8.45, 0.05, 1.3);
  almohadillado(28.95, 29.1, 0.05, 1.4);
  almohadillado(28.95, 29.1, 5.8, 6.9);
  almohadillado(33.85, 34.0, 6.95, 7.9);
  almohadillado(33.0, 33.85, 6.9, 7.05);

  // ---------- pediment and gable roof ----------
  const gx0 = 8.0, gx1 = 21.6, gm = 14.8, yb = 7.64, ya = 10.3, e = 0.3;
  const zf = -0.5, zt = -0.06, zb = 9;
  const ym = (yb + ya) / 2;
  for (const z of [zt, zb - 0.1]) {
    cuad([gx0, yb, z], [gm, yb, z], [gm, ya, z], [(gx0 + gm) / 2, ym, z], 'liso', MURO);
    cuad([gx1, yb, z], [gm, yb, z], [gm, ya, z], [(gx1 + gm) / 2, ym, z], 'liso', MURO);
  }
  caja(gx0, gx1, 7.4, yb + 0.06, zf, 0.1, 'liso', MOLD);
  caja(8.25, 21.3, 7.05, 7.4, -0.16, 0.05, 'liso', MOLD);
  for (const gx of [gx0, gx1]) {
    // roof plane, raking cornice, soffit, rear edge, eave edge
    cuad([gx, yb + e, zf], [gm, ya + e, zf], [gm, ya + e, zb], [gx, yb + e, zb], 'concreto', CUB);
    cuad([gx, yb, zf], [gm, ya, zf], [gm, ya + e, zf], [gx, yb + e, zf], 'liso', MOLD);
    cuad([gx, yb, zf], [gm, ya, zf], [gm, ya, zb], [gx, yb, zb], 'liso', MOLD);
    cuad([gx, yb, zb], [gm, ya, zb], [gm, ya + e, zb], [gx, yb + e, zb], 'liso', MOLD);
    cuad([gx, yb, zf], [gx, yb, zb], [gx, yb + e, zb], [gx, yb + e, zf], 'liso', MOLD);
    // inner step of the raking moulding
    const s = gx < gm ? 1 : -1;
    cuad([gx + s * 0.6, yb + 0.04, -0.2], [gm, ya - 0.2, -0.2], [gm, ya, -0.2], [gx + s * 0.1, yb + 0.04, -0.2], 'liso', 0xdfe0e4);
  }
  // relief: medallion and garlands
  const cy = 8.75, N = 16;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    cuad([gm + 0.38 * Math.cos(a), cy + 0.48 * Math.sin(a), -0.12],
         [gm + 0.38 * Math.cos(b), cy + 0.48 * Math.sin(b), -0.12],
         [gm + 0.52 * Math.cos(b), cy + 0.63 * Math.sin(b), -0.12],
         [gm + 0.52 * Math.cos(a), cy + 0.63 * Math.sin(a), -0.12], 'liso', 0xc3c7d2);
  }
  caja(gm - 0.2, gm + 0.2, cy - 0.28, cy + 0.26, -0.13, -0.03, 'liso', 0xc3c7d2);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const u0 = 0.55 + i * 0.4, u1 = u0 + 0.4;
      const f = (u) => 8.5 - (u - 0.55) * 0.16 + 0.1 * Math.sin(u * 4.5);
      cuad([gm + s * u0, f(u0), -0.11], [gm + s * u1, f(u1), -0.11],
           [gm + s * u1, f(u1) + 0.15, -0.11], [gm + s * u0, f(u0) + 0.15, -0.11], 'liso', 0xc3c7d2);
    }
  }

  // ---------- three arched French windows ----------
  const r = 0.48, R = 0.66, ys = 6.15;
  for (const c of [13.15, 14.8, 16.45]) {
    ventana('frente', c - r, c + r, 3.6, ys, 0, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 2, ny: 4});
    caja(c - R, c - r, 3.5, ys, -0.12, 0.05, 'liso', MARCO);
    caja(c + r, c + R, 3.5, ys, -0.12, 0.05, 'liso', MARCO);
    const M = 10;
    for (let i = 0; i < M; i++) {
      const a = i * Math.PI / M, b = (i + 1) * Math.PI / M;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([c + r * ca, ys + r * sa, -0.12], [c + r * cb, ys + r * sb, -0.12],
           [c + R * cb, ys + R * sb, -0.12], [c + R * ca, ys + R * sa, -0.12], 'liso', MARCO);
      cuad([c + R * ca, ys + R * sa, -0.12], [c + R * cb, ys + R * sb, -0.12],
           [c + R * cb, ys + R * sb, 0], [c + R * ca, ys + R * sa, 0], 'liso', MARCO);
      cuad([c + r * ca, ys + r * sa, -0.12], [c + r * cb, ys + r * sb, -0.12],
           [c + r * cb, ys + r * sb, 0], [c + r * ca, ys + r * sa, 0], 'liso', MARCO);
    }
    for (let i = 0; i < M; i += 2) {
      const a = i * Math.PI / M, m = (i + 1) * Math.PI / M, b = (i + 2) * Math.PI / M;
      cuad([c, ys, -0.03], [c + r * Math.cos(a), ys + r * Math.sin(a), -0.03],
           [c + r * Math.cos(m), ys + r * Math.sin(m), -0.03],
           [c + r * Math.cos(b), ys + r * Math.sin(b), -0.03], 'vidrio', VID);
    }
    caja(c - 0.025, c + 0.025, ys, ys + r, -0.07, 0.02, 'liso', MARCO);
    caja(c - 0.08, c + 0.08, ys + r, ys + R + 0.08, -0.17, 0.02, 'liso', MARCO);
  }

  // ---------- terrace over the entrance ----------
  caja(12, 17.6, 0, 3.3, -1.1, 0.05, 'liso', CREMA);
  caja(11.85, 17.75, 3.3, 3.52, -1.25, 0.05, 'liso', MOLD);
  baranda('frente', 11.95, 17.65, 3.52, -1.15, {alto: 0.9, color: REJA, cada: 0.16});
  baranda('izq', -1.15, 0, 3.52, 11.95, {alto: 0.9, color: REJA, cada: 0.16});
  baranda('der', -1.15, 0, 3.52, 17.65, {alto: 0.9, color: REJA, cada: 0.16});
  for (const x of [12.25, 17.0]) {
    caja(x, x + 0.4, 3.52, 3.85, -0.75, -0.4, 'liso', 0xa8553c);
    caja(x - 0.03, x + 0.43, 3.85, 4.15, -0.78, -0.37, 'liso', 0xa63a35);
  }
  ventana('frente', 14.0, 15.6, 0.1, 2.6, -1.1, {vidrio: 0x3b4a4a, marco: MARCO, grosor: 0.12, saliente: 0.1, nx: 2, ny: 3});
  vent('frente', 12.9, 1.1, 2.5, -1.1, 0.8);
  vent('frente', 16.7, 1.1, 2.5, -1.1, 0.8);

  // ---------- rectangular windows ----------
  for (const c of [22.6, 24.6, 26.6]) par('frente', c, 0);
  for (const c of [4.1, 6.5]) par('frente', c, 6);
  par('izq', 3.4, X0);
  par('der', 3.6, X1);
  par('frente', 31.2, 7);
  for (const c of [8.5, 11.5, 14.5]) par('izq', c, 0.3);
  for (const c of [10, 13, 16, 19.2, 22.4]) par('der', c, 33.9);
  for (const c of [2.4, 5.8]) par('fondo', c, 17);
  for (const c of [10.6, 13.4, 16.2, 19, 21.8]) par('fondo', c, 17.5);
  for (const c of [26.4, 29.2, 32]) par('fondo', c, 25.5);
  par('izq', 21.5, 24.5);

  // ---------- rooftop ----------
  caja(24.6, 26, 7.6, 8.75, 9.5, 10.9, 'liso', 0xe4e5e6);
  caja(24.5, 26.1, 8.75, 8.87, 9.4, 11, 'liso', 0xcfd1d3);
  caja(10.5, 11.3, 7.6, 8.9, 13, 13.8, 'liso', MURO);
  caja(10.4, 11.4, 8.9, 9.02, 12.9, 13.9, 'liso', MOLD);
  caja(29.8, 31.2, 7.4, 8.2, 12, 13.2, 'metal', 0xc4c7c9);
}
