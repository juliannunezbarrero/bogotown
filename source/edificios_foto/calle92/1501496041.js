export const medidas = { ancho: 18.7, fondo: 28.8, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdfe1e4, GROOVE = 0x62685f, COPE = 0x7d8279, RED = 0x8c2629;
  const GL = 0x4b5a60, SHUT = 0x9b9d95, FR = 0xc9ccca, DARK = 0x2b2c30, TILE = 0x5b4841;
  const M = 'liso';

  // ---------- main massing ----------
  caja(1.3, 17.6, 0, 14.05, 1.7, 24.15, M, W);
  caja(17.5, 17.9, 0, 14.05, 3.7, 24.15, M, W);
  caja(1.3, 11.0, 0, 14.05, 24.15, 28.4, M, W);
  // central front bay with splayed cheeks
  caja(6.9, 13.7, 0, 14.0, 0.8, 1.7, M, W);
  cuad([6.4, 0, 1.7], [6.9, 0, 0.8], [6.9, 13.9, 0.8], [6.4, 13.9, 1.7], M, W2);
  cuad([14.1, 0, 1.7], [13.7, 0, 0.8], [13.7, 13.9, 0.8], [14.1, 13.9, 1.7], M, W2);
  // bays on the left side
  caja(0.9, 1.3, 0, 14.0, 8.8, 15.4, M, W);
  caja(0.9, 1.3, 0, 14.0, 20.8, 28.4, M, W);

  // ---------- faceted horizontal bands ----------
  function contorno(d){
    const L = 0.8 - 0.35 * d, B = 0.42 - 0.32 * d, S = 0.9 - 0.5 * d, C = 0.1 - 0.5 * d, R = 18.05 + 0.25 * d;
    return [
      [1.4, 28.4, 1.4, 28.4], [B, 28.4, 1.4, 28.4], [B, 20.6, 1.4, 20.6], [L, 20.0, 1.4, 20.0],
      [L, 16.2, 1.4, 16.2], [B, 15.6, 1.4, 15.6], [B, 8.6, 1.4, 8.6], [L, 8.0, 1.4, 8.0],
      [L, S, 1.4, 1.8], [6.0, S, 6.0, 1.8], [6.7, C, 6.7, 1.8], [13.9, C, 13.9, 1.8],
      [14.3, S, 14.3, 1.8], [R, S, 17.5, 1.8], [R, 3.7, 17.5, 3.7], [17.5, 3.7, 17.5, 3.7]
    ];
  }
  function banda(y0, y1, d, sof, salta){
    const p = contorno(d), h = y1 - y0;
    const g0 = y0 + h * 0.56, g1 = g0 + 0.06, c = y1 - 0.09;
    const tramos = [[y0, g0, W], [g0, g1, GROOVE], [g1, c, W], [c, y1, COPE]];
    for (let i = 0; i < p.length - 1; i++){
      if (i === salta) continue;
      const a = p[i], b = p[i + 1];
      for (const t of tramos)
        cuad([a[0], t[0], a[1]], [b[0], t[0], b[1]], [b[0], t[1], b[1]], [a[0], t[1], a[1]], M, t[2]);
      if (i === 0 || i === p.length - 2) continue;
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [b[2], y1, b[3]], [a[2], y1, a[3]], M, COPE);
      if (y0 > 0)
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[2], y0, b[3]], [a[2], y0, a[3]], M, sof);
    }
  }
  banda(0, 1.8, 0, W2, 3);
  banda(3.5, 4.85, 0, 0xb9b6b4, -1);
  banda(6.55, 7.9, 0, RED, -1);
  banda(9.6, 10.95, 0, RED, -1);
  banda(12.65, 14.1, 1, RED, -1);

  // ---------- windows, four storeys ----------
  const pisos = [[1.8, 3.5], [4.85, 6.55], [7.9, 9.6], [10.95, 12.65]];
  pisos.forEach(function(q, f){
    const y0 = q[0] + 0.05, y1 = q[1] - 0.05;
    const v = f === 0 ? SHUT : GL;
    const o = function(nx){ return {vidrio: v, marco: FR, grosor: 0.06, nx: nx, ny: 1}; };
    // front
    ventana('frente', 1.75, 4.3, y0, y1, 1.7, o(2));
    ventana('frente', 7.05, 13.1, y0, y1, 0.8, o(2));
    caja(7.0, 13.15, q[0], q[0] + 0.07, 0.6, 0.8, M, DARK);
    ventana('frente', 14.25, 17.15, y0, y1, 1.7, o(2));
    // left side
    ventana('izq', 2.05, 3.9, y0, y1, 1.3, o(2));
    ventana('izq', 9.0, 10.9, y0, y1, 0.9, o(1));
    ventana('izq', 11.1, 13.0, y0, y1, 0.9, o(1));
    ventana('izq', 13.2, 15.2, y0, y1, 0.9, o(1));
    if (f > 0) ventana('izq', 16.6, 19.6, y0, y1, 1.3, o(2));
    ventana('izq', 21.1, 24.3, y0, y1, 0.9, o(2));
    ventana('izq', 24.8, 28.0, y0, y1, 0.9, o(2));
    // right side: corner window, then a mostly blank wall
    ventana('der', 2.0, 3.45, y0, y1, 17.6, o(1));
    if (f > 0){
      ventana('der', 8.2, 10.4, y0 + 0.3, y1, 17.9, o(f === 3 ? 4 : 2));
      ventana('der', 13.2, 14.8, y0 + 0.1, y1, 17.9, o(2));
      ventana('der', 18.4, 20.6, y0 + 0.3, y1, 17.9, o(2));
    }
    // back
    ventana('fondo', 2.2, 5.6, y0, y1, 28.4, o(2));
    ventana('fondo', 6.8, 10.2, y0, y1, 28.4, o(2));
    ventana('fondo', 12.0, 14.2, y0, y1, 24.15, o(2));
    ventana('fondo', 15.0, 17.0, y0, y1, 24.15, o(2));
  });
  // slab lines on the back
  for (const y of [3.5, 6.55, 9.6, 12.65]){
    caja(1.4, 11.0, y + 0.7, y + 0.78, 28.4, 28.44, M, GROOVE);
    caja(11.0, 17.9, y + 0.7, y + 0.78, 24.15, 24.19, M, GROOVE);
  }

  // ---------- entrance on the left side street ----------
  for (let i = 0; i < 5; i++)
    caja(0.1 + i * 0.24, 1.32, i * 0.26, (i + 1) * 0.26, 16.3, 19.9, 'concreto', 0xa39d94);
  caja(0.1, 1.35, 0, 1.8, 15.9, 16.3, M, W);
  caja(0.1, 1.35, 0, 1.8, 19.9, 20.3, M, W);
  pano('izq', 16.3, 19.9, 1.3, 3.5, 1.28, M, 0x4b4542);
  ventana('izq', 17.0, 19.2, 1.3, 3.35, 1.27, {vidrio: 0x25292c, marco: 0x1f1f21, nx: 3});

  // ---------- attic storey ----------
  const zA = 4.4, zB = 24.15;
  caja(2.2, 17.9, 14.0, 15.7, zA, zB, M, W);
  for (const z of [zA, zB]){
    cuad([2.2, 15.7, z], [8, 15.7, z], [8, 18, z], [5.1, 16.85, z], M, W);
    cuad([8, 15.7, z], [13.2, 15.7, z], [13.2, 18, z], [8, 18, z], M, W);
    cuad([13.2, 15.7, z], [17.9, 15.7, z], [17.9, 16.7, z], [13.2, 18, z], M, W);
  }
  pano('der', zA, zB, 15.7, 16.7, 17.9, M, W);
  // roof planes
  const r0 = zA - 0.08, r1 = zB + 0.04;
  cuad([1.7, 15.52, r0], [8, 18.02, r0], [8, 18.02, r1], [1.7, 15.52, r1], M, TILE);
  techo(8, 13.2, r0, r1, 18.02, 'concreto', 0x8d8a85);
  cuad([13.2, 18.02, r0], [18.3, 16.61, r0], [18.3, 16.61, r1], [13.2, 18.02, r1], M, TILE);
  // tile ribs
  for (let z = r0 + 0.5; z < r1; z += 0.8){
    cuad([1.7, 15.56, z], [8, 18.06, z], [8, 18.06, z + 0.12], [1.7, 15.56, z + 0.12], M, 0x46362f);
    cuad([13.2, 18.06, z], [18.3, 16.65, z], [18.3, 16.65, z + 0.12], [13.2, 18.06, z + 0.12], M, 0x46362f);
  }
  // red eaves and fascias
  cuad([17.9, 16.48, r0], [18.3, 16.48, r0], [18.3, 16.48, r1], [17.9, 16.48, r1], M, RED);
  pano('der', r0, r1, 16.48, 16.63, 18.3, M, RED);
  cuad([1.7, 15.4, r0], [2.2, 15.4, r0], [2.2, 15.4, r1], [1.7, 15.4, r1], M, RED);
  pano('izq', r0, r1, 15.4, 15.54, 1.7, M, 0x40332f);

  // attic openings
  const oa = function(nx){ return {vidrio: GL, marco: FR, nx: nx}; };
  ventana('frente', 3.0, 4.7, 14.1, 15.7, zA, oa(2));
  ventana('frente', 5.3, 6.5, 14.7, 16.4, zA, oa(2));
  ventana('frente', 7.2, 9.2, 14.1, 16.1, zA, oa(2));
  ventana('frente', 12.9, 13.8, 14.1, 16.3, zA, oa(1));
  for (let i = 0; i < 6; i++)
    ventana('izq', 5.2 + i * 3.1, 7.5 + i * 3.1, 14.1, 15.35, 2.2, oa(2));
  ventana('der', 4.9, 7.3, 14.6, 16.3, 17.9, oa(2));
  ventana('der', 9.0, 11.6, 14.8, 16.3, 17.9, oa(2));
  ventana('der', 13.2, 14.8, 14.8, 16.3, 17.9, oa(2));
  ventana('der', 16.0, 17.6, 14.8, 16.3, 17.9, oa(2));
  ventana('der', 19.4, 21.8, 14.8, 16.3, 17.9, oa(2));
  ventana('fondo', 4.0, 7.0, 14.1, 15.6, zB, oa(3));
  ventana('fondo', 12.0, 15.0, 14.5, 16.1, zB, oa(3));

  // ---------- chimneys ----------
  caja(9.6, 12.6, 14.0, 19.7, 3.3, 4.6, M, W);
  caja(10.55, 10.77, 19.7, 20.15, 3.8, 4.02, 'metal', 0x4a4a4c);
  caja(10.46, 10.86, 20.15, 20.35, 3.71, 4.11, 'metal', 0x3a3a3c);
  caja(2.7, 3.7, 14.0, 18.5, 12.6, 14.0, M, W);
  caja(2.7, 3.7, 14.0, 18.2, 20.6, 21.8, M, W);

  // ---------- dark slatted terrace screen ----------
  function celosia(x0, x1, z, alto, n){
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0 - 0.09) * i / n;
      caja(x, x + 0.09, 14.08, 14.1 + alto, z, z + 0.09, 'metal', DARK);
    }
    caja(x0, x1, 14.1 + alto - 0.08, 14.1 + alto, z - 0.01, z + 0.1, 'metal', DARK);
    for (let y = 14.2; y < 14.0 + alto; y += 0.16)
      caja(x0, x1, y, y + 0.07, z + 0.03, z + 0.06, 'metal', 0x3b3a3d);
  }
  celosia(1.5, 6.2, 0.75, 1.25, 4);
  celosia(6.75, 10.2, 0.0, 1.45, 3);
  // side return of the screen
  for (let y = 14.2; y < 15.25; y += 0.16)
    caja(1.5, 1.54, y, y + 0.07, 0.8, 3.0, 'metal', 0x3b3a3d);
  caja(1.5, 1.59, 14.05, 15.35, 2.95, 3.04, 'metal', DARK);
  caja(1.5, 1.59, 15.27, 15.35, 0.8, 3.0, 'metal', DARK);

  // ---------- glass balustrades ----------
  const gb = {alto: 0.95, color: 0xb9c0c2, vidrio: 0xb4c8cc};
  baranda('frente', 0.6, 5.9, 14.1, 0.55, gb);
  baranda('frente', 10.3, 13.8, 14.1, -0.2, gb);
  baranda('frente', 14.4, 18.1, 14.1, 0.55, gb);
  baranda('izq', 0.55, 28.2, 14.1, 0.6, gb);
  baranda('der', 0.55, 3.65, 14.1, 18.1, gb);
  baranda('fondo', 1.4, 10.9, 14.05, 28.3, gb);
  baranda('der', 24.2, 28.3, 14.05, 10.9, gb);
}
