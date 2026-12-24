export const medidas = { ancho: 18.1, fondo: 35.1, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd2cab7, PIL = 0xc4baa2, CORN = 0xa39a87, ZOC = 0xc6c0b0, GRIS = 0xa5a194;
  const OSC = 0x77736a, BLANCO = 0xdadad4, VID = 0x2a3236, MAR = 0x1d2021, CUB = 0x8f8c84;
  const C = 'concreto', L = 'liso';

  // helper: ring of quads between two radii/heights around a vertical axis
  function anillo(cx, cz, r0, y0, r1, y1, a0, a1, n, mat, col){
    for (let i = 0; i < n; i++){
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r0 * ca, y0, cz + r0 * sa], [cx + r0 * cb, y0, cz + r0 * sb],
           [cx + r1 * cb, y1, cz + r1 * sb], [cx + r1 * ca, y1, cz + r1 * sa], mat, col);
    }
  }

  // ---------- FRONT VOLUME: three tall windows over a blank base ----------
  caja(6.2, 12.8, 0, 9.0, 0.35, 2.7, C, MURO);
  caja(6.2, 12.8, 0, 3.2, 0, 0.35, C, ZOC);
  caja(6.2, 12.8, 8.1, 9.0, 0, 0.35, C, MURO);
  const vw = 1.45, gap = 0.5, vx = 6.825;
  caja(6.2, vx, 3.2, 8.1, 0, 0.35, C, PIL);
  caja(vx + 3 * vw + 2 * gap, 12.8, 3.2, 8.1, 0, 0.35, C, PIL);
  for (let i = 0; i < 3; i++){
    const x = vx + i * (vw + gap);
    ventana('frente', x, x + vw, 3.35, 8.1, 0.35, {vidrio: VID, marco: MAR, nx: 3, ny: 6, grosor: 0.07});
    if (i < 2) caja(x + vw, x + vw + gap, 3.2, 8.1, 0, 0.35, C, PIL);
  }
  caja(6.1, 12.9, 3.12, 3.34, -0.28, 0.05, C, OSC);
  baranda('frente', 6.2, 12.8, 3.34, -0.18, {alto: 0.8, color: 0x3a3a38, cada: 0.22});
  caja(6.1, 12.9, 8.75, 8.95, -0.12, 2.7, C, PIL);
  caja(6.02, 12.98, 8.95, 9.3, -0.22, 2.75, C, CORN);
  techo(6.1, 12.9, -0.1, 2.7, 9.31, C, CUB);
  pano('frente', 11.3, 12.8, 0, 2.95, -0.012, C, GRIS);
  aviso('frente', 11.45, 12.15, 2.55, 2.88, -0.03, 'SALIDA', {fondo: 0x1f6b43, tinta: 0xffffff});
  // blank left return with its pilaster strips
  caja(6.1, 6.2, 0, 8.75, 0, 0.5, C, PIL);
  caja(6.1, 6.2, 0, 8.75, 2.1, 2.6, C, PIL);

  // ---------- MAIN BODY ----------
  caja(5.25, 13, 0, 9.0, 2.65, 3.6, C, MURO);
  caja(5.25, 16.8, 0, 9.0, 3.6, 17.5, C, MURO);
  caja(9.3, 16.8, 0, 9.0, 17.5, 34.8, C, MURO);
  // cornice and parapet slabs
  caja(5.1, 13.1, 9.0, 9.3, 2.62, 3.45, C, CORN);
  caja(5.1, 17.0, 9.0, 9.3, 3.45, 17.55, C, CORN);
  caja(9.1, 17.0, 9.0, 9.3, 17.55, 34.95, C, CORN);
  techo(5.4, 16.8, 3.6, 17.5, 9.31, C, CUB);
  techo(9.3, 16.8, 17.5, 34.8, 9.31, C, CUB);

  // ---------- RIGHT TERRACE on a tall retaining wall ----------
  caja(12.8, 18.0, 0, 3.4, 2.65, 34.8, C, GRIS);
  caja(12.8, 18.08, 3.4, 3.55, 2.62, 17.6, C, OSC);
  caja(16.7, 18.08, 3.4, 3.55, 17.6, 34.85, C, OSC);
  baranda('frente', 12.9, 18.0, 3.55, 2.75, {alto: 1.15, color: 0x33312e, cada: 0.2});
  baranda('der', 2.75, 34.7, 3.55, 17.95, {alto: 1.15, color: 0x33312e, cada: 0.25});
  // set-back front wall over the terrace
  caja(13.0, 13.4, 3.5, 9.0, 3.4, 3.6, C, PIL);
  caja(16.4, 16.8, 3.5, 9.0, 3.4, 3.6, C, PIL);
  ventana('frente', 14.1, 15.7, 3.6, 8.1, 3.6, {vidrio: VID, marco: MAR, nx: 3, ny: 6});
  // right side: blank end panels, paired pilasters and tall windows
  caja(16.8, 17.0, 3.5, 9.0, 3.6, 4.1, C, PIL);
  const nb = 7, zb = 6.6, paso = 3.65;
  for (let i = 0; i <= nb; i++){
    const z = zb + i * paso;
    caja(16.8, 17.0, 3.5, 9.0, z - 0.6, z - 0.15, C, PIL);
    caja(16.8, 17.0, 3.5, 9.0, z + 0.15, z + 0.6, C, PIL);
    if (i < nb)
      ventana('der', z + 0.95, z + paso - 0.95, 3.6, 8.1, 16.8, {vidrio: VID, marco: MAR, nx: 3, ny: 6});
  }
  caja(16.8, 17.0, 3.5, 9.0, 34.3, 34.8, C, PIL);

  // ---------- LEFT ENTRANCE PORTICO ----------
  const px = 3.0, P0 = 7.85, P1 = 17.35, piso = 2.6;
  caja(px, 5.4, 0, 8.7, P0, P1, C, MURO);
  caja(px - 0.12, 5.3, 0, piso, P0 - 0.08, P1 + 0.08, C, ZOC);
  caja(px - 0.2, 5.3, piso - 0.12, piso + 0.06, P0 - 0.14, P1 + 0.14, C, CORN);
  // cornice: stepped mouldings
  caja(px - 0.25, 5.3, 8.25, 8.7, P0 - 0.08, P1 + 0.08, C, PIL);
  caja(px - 0.4, 5.3, 8.7, 8.95, P0 - 0.15, P1 + 0.15, C, CORN);
  caja(px - 0.55, 5.3, 8.95, 9.3, P0 - 0.22, P1 + 0.22, C, CORN);
  techo(px - 0.4, 5.3, P0, P1, 9.31, C, CUB);
  // pilasters
  const b0 = 9.9, bw = 1.8;
  for (let i = 0; i <= 3; i++){
    const z = b0 + i * bw;
    caja(px - 0.22, px, piso, 8.25, z - 0.2, z + 0.2, C, PIL);
  }
  caja(px - 0.22, px, piso, 8.25, P0, P0 + 0.5, C, PIL);
  caja(px - 0.22, px, piso, 8.25, P1 - 0.5, P1, C, PIL);
  // side pilasters on the blank return
  caja(px, px + 0.5, piso, 8.25, P0 - 0.08, P0, C, PIL);
  caja(4.7, 5.2, piso, 8.25, P0 - 0.08, P0, C, PIL);
  // three bays: windows below and above, door in the centre
  for (let i = 0; i < 3; i++){
    const a = b0 + i * bw + 0.27, b = b0 + (i + 1) * bw - 0.27;
    ventana('izq', a, b, 6.25, 8.05, px, {vidrio: 0x46545a, marco: MAR, nx: 2, ny: 2});
    if (i === 1){
      ventana('izq', a, b, piso + 0.06, 5.55, px, {vidrio: 0x2b2420, marco: 0x4a3626, nx: 2, ny: 3, grosor: 0.1});
    } else {
      ventana('izq', a, b, piso + 0.35, 5.55, px, {vidrio: 0x3b474b, marco: MAR, nx: 2, ny: 4});
    }
    caja(px - 0.08, px, 5.7, 6.12, a - 0.05, b + 0.05, C, PIL);
  }

  // ---------- ENTRANCE STAIRS ----------
  const s0 = 9.9, s1 = 15.3, ns = 12, hu = 0.2, al = piso / ns;
  for (let i = 0; i < ns; i++){
    const x = 0.1 + i * hu;
    caja(x, x + hu + (i === ns - 1 ? 0.5 : 0), 0, (i + 1) * al, s0, s1, C, i % 2 ? 0xb5ab96 : 0xaaa08b);
    pano('izq', s0 + 0.3, s1 - 0.3, i * al, i * al + al * 0.55, x - 0.008, L, 0x6d675c);
  }
  // sloped balustrades
  for (let k = 0; k < 2; k++){
    const za = k ? s1 - 0.26 : s0, zc = za + 0.26;
    const xa = 0.12, xb = 2.5, ya = al + 0.75, yb = piso + 0.8, g = 0.16;
    cuad([xa, ya + g, za], [xb, yb + g, za], [xb, yb + g, zc], [xa, ya + g, zc], C, MURO);
    cuad([xa, ya, za], [xb, yb, za], [xb, yb, zc], [xa, ya, zc], C, PIL);
    cuad([xa, ya, za], [xb, yb, za], [xb, yb + g, za], [xa, ya + g, za], C, MURO);
    cuad([xa, ya, zc], [xb, yb, zc], [xb, yb + g, zc], [xa, ya + g, zc], C, MURO);
    caja(0.1, 0.32, 0, ya + g + 0.12, za, zc, C, MURO);
    for (let i = 1; i < ns; i++){
      const x = 0.1 + i * hu + 0.05;
      const yt = ya + (yb - ya) * (x - xa) / (xb - xa) + 0.06;
      caja(x, x + 0.1, (i + 1) * al - 0.02, yt, za + 0.07, zc - 0.07, C, PIL);
    }
    caja(2.42, 2.64, piso - 0.05, yb + g + 0.1, za, zc, C, MURO);
    caja(2.6, px, yb, yb + g, za, zc, C, MURO);
  }

  // ---------- WHITE ROOF BLOCK ----------
  caja(5.6, 9.6, 9.2, 12.15, 3.4, 7.8, C, BLANCO);
  caja(5.55, 9.65, 12.15, 12.3, 3.35, 7.85, C, 0xa9a8a1);
  techo(5.7, 9.5, 3.5, 7.7, 12.305 - 0.006, C, CUB);

  // ---------- MAIN SHALLOW DOME WITH LANTERN ----------
  const dx = 11.8, dz = 12.8, R = 4.8, T = Math.PI * 2;
  anillo(dx, dz, R, 9.25, R, 9.65, 0, T, 28, C, CORN);
  const rs = [4.8, 4.1, 3.2, 2.3, 1.4], ys = [9.65, 10.15, 10.6, 10.9, 11.05];
  for (let i = 0; i < 4; i++) anillo(dx, dz, rs[i], ys[i], rs[i + 1], ys[i + 1], 0, T, 28, L, i % 2 ? BLANCO : 0xd2d3cf);
  anillo(dx, dz, 1.4, 10.95, 1.4, 11.6, 0, T, 16, 'vidrio', 0x3a4245);
  for (let i = 0; i < 12; i++){
    const a = T * i / 12, x = dx + 1.42 * Math.cos(a), z = dz + 1.42 * Math.sin(a);
    caja(x - 0.09, x + 0.09, 10.9, 11.62, z - 0.09, z + 0.09, C, PIL);
  }
  anillo(dx, dz, 1.35, 11.58, 1.85, 11.58, 0, T, 20, C, OSC);
  anillo(dx, dz, 1.85, 11.58, 1.85, 11.8, 0, T, 20, C, CORN);
  anillo(dx, dz, 1.85, 11.8, 0.1, 11.95, 0, T, 20, C, BLANCO);
  techo(dx - 0.1, dx + 0.1, dz - 0.1, dz + 0.1, 11.95, C, BLANCO);

  // ---------- REAR-LEFT: base with the round chapel ----------
  caja(5.3, 9.3, 0, 3.1, 17.4, 34.8, C, ZOC);
  caja(5.26, 9.3, 3.1, 3.3, 17.4, 34.85, C, CORN);
  techo(5.3, 9.3, 17.5, 34.8, 3.31, C, CUB);
  ventana('izq', 20.0, 24.6, 1.5, 2.8, 5.3, {vidrio: 0x25211f, marco: 0x3a332d, nx: 6, ny: 1, saliente: 0.03});
  ventana('izq', 26.2, 27.8, 0.1, 2.5, 5.3, {vidrio: VID, marco: MAR, nx: 2, ny: 2, saliente: 0.03});
  ventana('izq', 29.6, 32.6, 1.5, 2.8, 5.3, {vidrio: VID, marco: MAR, nx: 4, ny: 1, saliente: 0.03});

  const cx = 9.35, cz = 22.4, A0 = Math.PI / 2, A1 = Math.PI * 1.5;
  anillo(cx, cz, 3.95, 3.2, 3.95, 7.0, A0, A1, 20, C, MURO);
  anillo(cx, cz, 4.02, 6.8, 4.02, 7.1, A0, A1, 20, C, CORN);
  anillo(cx, cz, 4.02, 7.1, 2.9, 7.12, A0, A1, 20, C, CUB);
  anillo(cx, cz, 3.1, 7.05, 3.1, 7.75, A0, A1, 16, 'vidrio', 0x2f383b);
  for (let i = 1; i < 10; i++){
    const a = A0 + (A1 - A0) * i / 10, x = cx + 3.12 * Math.cos(a), z = cz + 3.12 * Math.sin(a);
    caja(x - 0.11, x + 0.11, 7.05, 7.78, z - 0.11, z + 0.11, C, PIL);
  }
  anillo(cx, cz, 3.0, 7.75, 3.45, 7.75, A0, A1, 20, C, CORN);
  anillo(cx, cz, 3.45, 7.75, 3.45, 7.9, A0, A1, 20, C, BLANCO);
  anillo(cx, cz, 3.45, 7.9, 2.5, 8.35, A0, A1, 20, L, BLANCO);
  anillo(cx, cz, 2.5, 8.35, 1.3, 8.65, A0, A1, 20, L, 0xcfd2d0);
  anillo(cx, cz, 1.3, 8.65, 0.05, 8.75, A0, A1, 20, L, BLANCO);
  // narrow vertical slots in the curved wall
  for (let i = 0; i < 3; i++){
    const a = Math.PI * (0.72 + 0.28 * i), d = 0.045, r = 3.98;
    cuad([cx + r * Math.cos(a - d), 3.6, cz + r * Math.sin(a - d)], [cx + r * Math.cos(a + d), 3.6, cz + r * Math.sin(a + d)],
         [cx + r * Math.cos(a + d), 6.5, cz + r * Math.sin(a + d)], [cx + r * Math.cos(a - d), 6.5, cz + r * Math.sin(a - d)], 'vidrio', VID);
  }
  // nave wall behind the chapel
  for (let i = 0; i < 3; i++){
    const z = 27.4 + i * 2.5;
    caja(9.12, 9.3, 3.3, 9.0, z - 0.2, z + 0.2, C, PIL);
    ventana('izq', z + 0.5, z + 2.0, 4.2, 8.0, 9.3, {vidrio: VID, marco: MAR, nx: 2, ny: 4});
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++){
    const x = 9.5 + i * 2.28;
    caja(x, x + 0.4, 3.5, 9.0, 34.8, 34.93, C, PIL);
    if (i < 3) ventana('fondo', x + 0.7, x + 1.98, 4.4, 8.0, 34.8, {vidrio: VID, marco: MAR, nx: 2, ny: 4});
  }
  ventana('fondo', 6.4, 8.2, 1.2, 2.6, 34.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 11.0, 12.2, 0.05, 2.4, 34.8, {vidrio: 0x3a332d, marco: 0x4a3626, nx: 2, ny: 1});
}
