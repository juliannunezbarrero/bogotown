export const medidas = { ancho: 21.3, fondo: 14.9, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb56b4e, BR2 = 0x9c5840, W = 0xe6e3da, CR = 0xd9d3c4, TILE = 0xb07a5c, TILE2 = 0x925f47;
  const GL = 0x3a464c, FR = 0xf0efea, GREY = 0xb9b7b0;
  const H = 5.95;

  // ---- Main volumes ----
  caja(3.8, 8.9, 0, 3.0, 0, 1.5, 'ladrillo', BR);
  caja(13.1, 16, 0, 3.0, 0, 1.5, 'ladrillo', BR);
  caja(3.8, 16, 0, 3.0, 1.5, 9.7, 'ladrillo', BR);
  caja(3.8, 16, 3.0, H, 0, 9.7, 'ladrillo', BR);
  caja(0.5, 3.8, 0, H, 1.7, 9.7, 'ladrillo', BR);
  caja(16, 19.4, 0, H, 1.8, 6.7, 'ladrillo', BR);
  caja(16, 16.35, 0, H, 6.7, 9.7, 'ladrillo', BR);
  caja(0.55, 20.5, 0, H, 9.7, 14.6, 'ladrillo', BR);

  // ---- Eaves, white fascias and flat roofs ----
  caja(3.4, 16.4, H, 6.15, -0.45, 9.7, 'liso', W);
  caja(0.2, 3.4, H, 6.15, 1.42, 9.7, 'liso', W);
  caja(16.4, 19.68, H, 6.15, 1.52, 6.78, 'liso', W);
  caja(0.52, 20.58, H, 6.15, 9.65, 14.78, 'liso', W);
  techo(0.3, 3.4, 1.5, 9.7, 6.17, 'concreto', GREY);
  techo(16.4, 19.6, 1.6, 6.7, 6.17, 'concreto', GREY);
  techo(0.6, 20.5, 9.7, 14.7, 6.17, 'concreto', GREY);
  // gutters
  caja(3.4, 16.4, 6.05, 6.19, -0.55, -0.45, 'metal', CR);

  // ---- Hipped clay tile roof ----
  const xa = 3.4, xb = 16.4, ze = -0.45, zr = 3.6, zb = 7.65, ye = 6.17, yr = 7.6, hip = 3;
  cuad([xa, ye, ze], [xb, ye, ze], [xb - hip, yr, zr], [xa + hip, yr, zr], 'ladrillo', TILE);
  cuad([xa, ye, zb], [xb, ye, zb], [xb - hip, yr, zr], [xa + hip, yr, zr], 'ladrillo', TILE);
  cuad([xa, ye, ze], [xa, ye, zr], [xa, ye, zb], [xa + hip, yr, zr], 'ladrillo', TILE);
  cuad([xb, ye, ze], [xb, ye, zr], [xb, ye, zb], [xb - hip, yr, zr], 'ladrillo', TILE);
  for (let i = 1; i < 40; i++) {
    const x = xa + i * (xb - xa) / 40;
    const t = Math.min(1, (x - xa) / hip, (xb - x) / hip);
    const y1 = ye + (yr - ye) * t + 0.025, z1 = ze + (zr - ze) * t;
    cuad([x - 0.05, ye + 0.025, ze], [x + 0.05, ye + 0.025, ze], [x + 0.05, y1, z1], [x - 0.05, y1, z1], 'ladrillo', TILE2);
  }
  for (let i = 1; i < 24; i++) {
    const z = ze + i * (zb - ze) / 24;
    const t = Math.min((z - ze) / (zr - ze), (zb - z) / (zb - zr));
    const y1 = ye + (yr - ye) * t + 0.025;
    cuad([xa, ye + 0.025, z - 0.05], [xa, ye + 0.025, z + 0.05], [xa + hip * t, y1, z + 0.05], [xa + hip * t, y1, z - 0.05], 'ladrillo', TILE2);
    cuad([xb, ye + 0.025, z - 0.05], [xb, ye + 0.025, z + 0.05], [xb - hip * t, y1, z + 0.05], [xb - hip * t, y1, z - 0.05], 'ladrillo', TILE2);
  }
  caja(xa + hip, xb - hip, yr - 0.05, yr + 0.07, zr - 0.1, zr + 0.1, 'ladrillo', TILE2);

  // ---- Set-back white attic ----
  caja(4.6, 11.2, 6.1, 7.95, 4.3, 12.4, 'liso', CR);
  caja(4.2, 11.2, 7.95, 8.15, 3.9, 12.8, 'liso', W);
  techo(4.3, 11.1, 4.0, 12.7, 8.17, 'concreto', GREY);
  caja(11.2, 16, 6.1, 8.2, 4.8, 12.4, 'liso', CR);
  caja(11, 16.4, 8.2, 8.4, 4.4, 12.8, 'liso', W);
  techo(11.1, 16.3, 4.5, 12.7, 8.42, 'concreto', GREY);
  ventana('frente', 13.3, 15.5, 7.2, 8.05, 4.8, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  ventana('der', 6.5, 8.5, 6.9, 7.9, 16, {vidrio: GL, marco: FR, nx: 3, ny: 2});
  ventana('izq', 6.5, 8.5, 6.8, 7.7, 4.6, {vidrio: GL, marco: FR, nx: 3, ny: 2});
  for (let i = 0; i < 3; i++)
    ventana('fondo', 5.6 + i * 3.5, 7.6 + i * 3.5, 6.8, 7.7, 12.4, {vidrio: GL, marco: FR, nx: 4, ny: 2});

  // ---- Front windows with brick sills and lintels ----
  const vf = (a, b, y0, y1, p, nx, ny) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: GL, marco: FR, grosor: 0.08, nx, ny});
    caja(a - 0.12, b + 0.12, y0 - 0.14, y0, p - 0.1, p, 'ladrillo', BR2);
    pano('frente', a - 0.1, b + 0.1, y1, y1 + 0.2, p - 0.015, 'ladrillo', BR2);
  };
  vf(5.4, 7.5, 3.75, 5.6, 0, 4, 4);
  vf(5.4, 7.8, 0.95, 2.45, 0, 4, 3);
  vf(13.95, 15.55, 3.75, 5.6, 0, 4, 4);
  vf(13.9, 15.6, 0.95, 2.45, 0, 4, 3);
  vf(17.0, 18.7, 3.75, 5.6, 1.8, 4, 4);
  vf(17.0, 18.8, 0.95, 2.45, 1.8, 4, 3);
  vf(1.1, 3.1, 3.75, 5.6, 1.7, 4, 4);

  // Left wing: ledge and garage door
  caja(0.5, 3.8, 2.75, 2.92, 1.45, 1.7, 'liso', W);
  caja(0.85, 3.45, 0, 2.4, 1.63, 1.7, 'liso', W);
  for (let i = 1; i < 5; i++) pano('frente', 0.9, 3.4, i * 0.48 - 0.012, i * 0.48 + 0.012, 1.62, 'liso', GREY);
  rejilla(0.95, 3.35, 2.0, 2.3, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.615, 'vidrio', GL);
  }, {margenX: 0.08, margenY: 0.02});

  // ---- French doors on the balcony ----
  const fo = (a, b, nx) => ventana('frente', a, b, 3.12, 5.6, 0, {vidrio: GL, marco: FR, grosor: 0.09, nx, ny: 5});
  fo(9.0, 10.25, 4);
  fo(10.25, 11.0, 2);
  fo(11.0, 11.75, 2);
  fo(11.75, 13.0, 4);
  caja(10.2, 10.3, 3.1, 5.65, -0.1, 0, 'liso', FR);
  caja(11.7, 11.8, 3.1, 5.65, -0.1, 0, 'liso', FR);
  pano('frente', 8.95, 13.05, 5.62, 5.82, -0.015, 'ladrillo', BR2);

  // ---- Curved balcony ----
  const cx = 11, rx = 2.25, rz = 1.35, N = 16, pt = [];
  for (let i = 0; i <= N; i++) {
    const a = Math.PI * i / N;
    pt.push([cx - rx * Math.cos(a), -rz * Math.sin(a)]);
  }
  for (let i = 0; i < N; i++) {
    const [x0, z0] = pt[i], [x1, z1] = pt[i + 1];
    cuad([x0, 3.1, 0], [x1, 3.1, 0], [x1, 3.1, z1], [x0, 3.1, z0], 'concreto', CR);
    cuad([x0, 2.8, 0], [x1, 2.8, 0], [x1, 2.8, z1], [x0, 2.8, z0], 'liso', W);
    cuad([x0, 2.8, z0], [x1, 2.8, z1], [x1, 3.1, z1], [x0, 3.1, z0], 'liso', W);
    // rails, inset slightly from the edge
    const q = (x) => cx + (x - cx) * 0.96;
    const a0 = q(x0), a1 = q(x1), b0 = z0 * 0.95, b1 = z1 * 0.95;
    for (const y of [3.18, 3.82, 4.02])
      cuad([a0, y, b0], [a1, y, b1], [a1, y + 0.05, b1], [a0, y + 0.05, b0], 'metal', W);
    cuad([a0, 4.07, b0], [a1, 4.07, b1], [a1, 4.07, b1 * 0.94], [a0, 4.07, b0 * 0.94], 'metal', W);
    for (let k = 0; k < 3; k++) {
      const t = k / 3, x = a0 + (a1 - a0) * t, z = b0 + (b1 - b0) * t;
      const zz = Math.min(z, -0.02);
      caja(x - 0.013, x + 0.013, 3.08, 4.05, zz - 0.013, zz + 0.013, 'metal', W);
    }
    // scroll-like diagonals of the ironwork
    cuad([a0, 3.3, b0], [a0, 3.34, b0], [a1, 3.76, b1], [a1, 3.72, b1], 'metal', W);
    cuad([a0, 3.72, b0], [a0, 3.76, b0], [a1, 3.34, b1], [a1, 3.3, b1], 'metal', W);
  }

  // ---- Round porch columns ----
  const columna = (x, z) => {
    const r = 0.17, n = 10;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa1 = x + r * Math.cos(a), za1 = z + r * Math.sin(a), xb1 = x + r * Math.cos(b), zb1 = z + r * Math.sin(b);
      cuad([xa1, 0, za1], [xb1, 0, zb1], [xb1, 2.8, zb1], [xa1, 2.8, za1], 'liso', CR);
    }
    caja(x - 0.22, x + 0.22, 0, 0.18, z - 0.22, z + 0.22, 'liso', CR);
    caja(x - 0.22, x + 0.22, 2.66, 2.82, z - 0.22, z + 0.22, 'liso', CR);
  };
  columna(9.65, -0.65);
  columna(12.35, -0.65);

  // ---- Recessed entrance ----
  caja(8.9, 13.1, 0, 0.12, -0.9, 1.5, 'concreto', GREY);
  caja(10.4, 11.6, 0.12, 2.4, 1.42, 1.5, 'liso', W);
  caja(10.5, 11.5, 0.12, 2.3, 1.38, 1.42, 'liso', 0xcfc8b8);
  caja(11.36, 11.42, 1.1, 1.25, 1.33, 1.38, 'metal', 0x77736a);
  ventana('frente', 9.25, 10.05, 1.0, 2.4, 1.5, {vidrio: GL, marco: FR, nx: 2, ny: 3});
  ventana('frente', 11.95, 12.75, 1.0, 2.4, 1.5, {vidrio: GL, marco: FR, nx: 2, ny: 3});

  // ---- White downpipes ----
  const bajante = (x, p) => {
    caja(x - 0.055, x + 0.055, 0, 5.7, p - 0.12, p, 'metal', W);
    caja(x - 0.08, x + 0.08, 5.6, H, p - 0.28, p, 'metal', W);
  };
  bajante(4.15, 0);
  bajante(8.4, 0);
  bajante(13.5, 0);
  bajante(15.85, 0);
  bajante(19.2, 1.8);

  // ---- Left side: mostly blank, small windows ----
  for (const z of [4.0, 7.4]) {
    ventana('izq', z, z + 1.3, 3.9, 5.4, 0.5, {vidrio: GL, marco: FR, nx: 3, ny: 3});
  }

  // ---- Right side and patio ----
  ventana('der', 3.4, 5.1, 3.75, 5.6, 19.4, {vidrio: GL, marco: FR, nx: 4, ny: 4});
  ventana('der', 3.4, 5.1, 0.95, 2.45, 19.4, {vidrio: GL, marco: FR, nx: 4, ny: 3});
  ventana('der', 7.4, 9.0, 3.75, 5.6, 16.35, {vidrio: GL, marco: FR, nx: 4, ny: 4});
  ventana('der', 7.4, 9.0, 0.15, 2.45, 16.35, {vidrio: GL, marco: FR, nx: 3, ny: 4});
  ventana('der', 11.3, 13.0, 3.75, 5.6, 20.5, {vidrio: GL, marco: FR, nx: 4, ny: 4});
  ventana('frente', 17.4, 19.2, 3.75, 5.6, 9.7, {vidrio: GL, marco: FR, nx: 4, ny: 4});

  // ---- Back facade ----
  for (let i = 0; i < 5; i++) {
    const a = 1.7 + i * 3.9;
    ventana('fondo', a, a + 2, 3.75, 5.6, 14.6, {vidrio: GL, marco: FR, nx: 4, ny: 4});
    if (i === 2) ventana('fondo', a, a + 2, 0.1, 2.45, 14.6, {vidrio: GL, marco: FR, nx: 4, ny: 5});
    else ventana('fondo', a, a + 2, 0.95, 2.45, 14.6, {vidrio: GL, marco: FR, nx: 4, ny: 3});
    caja(a - 0.1, a + 2.1, 3.61, 3.75, 14.6, 14.7, 'ladrillo', BR2);
  }
}
