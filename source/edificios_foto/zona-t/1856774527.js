export const medidas = { ancho: 33.3, fondo: 50, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad8566, BR2 = 0x9d7356, CR = 0xcdbf9f, ST = 0xb9a57f, DK = 0x24231f, GL = 0x6f8291, GS = 0x39434a, FR = 0x9b8a6d, EA = 0xb8b1a0, SO = 0x8d8273;
  const H = 2.75, B0 = 6.7, TOP = 23.2;
  const Y = i => B0 + i * H;

  // box standing out d metres from a wall plane
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.1, m, col);
    else if (c === 'izq') caja(p - d, p + 0.1, y0, y1, a0, a1, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.1, p + d, m, col);
    else caja(p - 0.1, p + d, y0, y1, a0, a1, m, col);
  };
  // box with its front-left corner cut at 45 degrees
  const cham = (x0, x1, z0, z1, L, y0, y1, m, col) => {
    caja(x0 + L, x1, y0, y1, z0, z1, m, col);
    caja(x0, x0 + L, y0, y1, z0 + L, z1, m, col);
    cuad([x0, y0, z0 + L], [x0 + L, y0, z0], [x0 + L, y1, z0], [x0, y1, z0 + L], m, col);
    for (const y of [y0, y1])
      cuad([x0, y, z0 + L], [x0 + L / 2, y, z0 + L / 2], [x0 + L, y, z0], [x0 + L, y, z0 + L], m, col);
  };
  // panel on an oblique wall a -> b
  const strip = (a, b, t0, t1, y0, y1, off, m, col) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * off, nz = -dx / l * off;
    const P = (t, y) => [a[0] + dx * t + nx, y, a[1] + dz * t + nz];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), m, col);
  };
  const ov = (a, b, t0, t1, y0, y1, n, fr, gl) => {
    const l = Math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2), g = 0.07 / l;
    strip(a, b, t0, t1, y0, y1, 0.04, 'metal', fr);
    const w = (t1 - t0 - g) / n;
    for (let i = 0; i < n; i++)
      strip(a, b, t0 + g + i * w, t0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, 0.07, 'vidrio', gl);
  };
  // oblique right end of the street wing
  const xr = z => 33.2 - (z - 0.3) * 0.2045;
  const wedge = (y0, y1, zf, m, col) => {
    const x = xr(zf), xb = 31.41, zb = 9.05;
    cuad([31.4, y0, zf], [x, y0, zf], [x, y1, zf], [31.4, y1, zf], m, col);
    cuad([x, y0, zf], [xb, y0, zb], [xb, y1, zb], [x, y1, zf], m, col);
    for (const y of [y0, y1]) cuad([31.4, y, zf], [x, y, zf], [xb, y, zb], [31.4, y, zb], m, col);
  };
  // oblique inner side of the rear wing
  const Q0 = [26.3, 9.05], Q1 = [19.05, 48.1];
  const rear = (y0, y1, m, col) => {
    cuad([Q0[0], y0, Q0[1]], [Q1[0], y0, Q1[1]], [Q1[0], y1, Q1[1]], [Q0[0], y1, Q0[1]], m, col);
    cuad([19, y1, 9.05], [Q0[0], y1, Q0[1]], [Q1[0], y1, Q1[1]], [19, y1, 48.1], m, col);
  };

  // ---------- MASSING ----------
  cham(1.9, 19, 1.9, 48.1, 1.6, 0, 6.4, 'ladrillo', BR);
  caja(19, 31.4, 0, 6.4, 1.9, 9.05, 'ladrillo', BR);
  wedge(0, 6.4, 1.9, 'ladrillo', BR);
  rear(0, TOP, 'ladrillo', BR);
  caja(1.8, 19, 6.4, TOP, 1.7, 48.1, 'ladrillo', BR);
  cham(0.6, 10.1, 0, 16, 1.6, 6.5, TOP, 'ladrillo', BR);
  caja(0.6, 1.8, 6.5, TOP, 21, 37, 'ladrillo', BR);
  caja(0.6, 1.8, 6.5, TOP, 41, 48.1, 'ladrillo', BR);
  caja(17.3, 31.4, 6.5, TOP, 0.9, 9.05, 'ladrillo', BR);
  wedge(6.5, TOP, 0.9, 'ladrillo', BR);

  // pale slab under the projecting volumes
  cham(0.4, 10.3, -0.2, 16.15, 1.72, 6.38, 6.74, 'concreto', CR);
  caja(0.4, 2, 6.38, 6.74, 20.85, 37.15, 'concreto', CR);
  caja(0.4, 2, 6.38, 6.74, 40.85, 48.1, 'concreto', CR);
  caja(17.1, 31.4, 6.38, 6.74, 0.65, 9.05, 'concreto', CR);
  wedge(6.38, 6.74, 0.65, 'concreto', CR);

  // horizontal courses: dark joint and pale band
  const curso = (y0, y1, d, m, col) => {
    cham(0.6 - d, 10.1 + d, -d, 16 + d, 1.6 + d * 0.59, y0, y1, m, col);
    bx('frente', 10.1, 17.3, y0, y1, 1.7, d, m, col);
    bx('frente', 17.3 - d, 31.4, y0, y1, 0.9, d, m, col);
    wedge(y0, y1, 0.9 - d, m, col);
    bx('izq', 21 - d, 37 + d, y0, y1, 0.6, d, m, col);
    bx('izq', 41 - d, 48.1, y0, y1, 0.6, d, m, col);
    bx('izq', 16, 21, y0, y1, 1.8, d, m, col);
    bx('izq', 37, 41, y0, y1, 1.8, d, m, col);
  };
  curso(Y(2) + 0.02, Y(2) + 0.07, 0.02, 'liso', 0x6d503d);
  curso(Y(4) + 0.05, Y(4) + 0.3, 0.04, 'concreto', CR);

  // vertical expansion joints
  for (const x of [18.3, 25.7, 30.1]) bx('frente', x, x + 0.04, 6.9, TOP, 0.9, 0.02, 'liso', 0x6d503d);
  bx('frente', 4.1, 4.14, 6.9, TOP, 0, 0.02, 'liso', 0x6d503d);
  for (const z of [4.6, 15, 29]) bx('izq', z, z + 0.04, 6.9, TOP, 0.6, 0.02, 'liso', 0x6d503d);

  // ---------- UPPER WINDOWS ----------
  const win = (c, a0, a1, y0, y1, p, n) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: GL, marco: FR, grosor: 0.08, saliente: 0.07, nx: n, ny: 1 });
    // soldier-course brick sill
    bx(c, a0 - 0.1, a1 + 0.1, y0 - 0.2, y0, p, 0.05, 'ladrillo', BR2);
  };
  const balcon = (c, a0, a1, y, p, d) => {
    bx(c, a0, a1, y - 0.12, y + 0.14, p, d, 'concreto', CR);
    const s = p - d + 0.06;
    baranda(c, a0 + 0.05, a1 - 0.05, y + 0.14, s, { alto: 0.95, color: DK, cada: 0.16 });
    const lat = c === 'frente' ? ['izq', 'der'] : ['frente', 'fondo'];
    baranda(lat[0], s, p, y + 0.14, a0 + 0.06, { alto: 0.95, color: DK, cada: 0.2 });
    baranda(lat[1], s, p, y + 0.14, a1 - 0.06, { alto: 0.95, color: DK, cada: 0.2 });
  };
  const C0 = [0.6, 1.6], C1 = [2.2, 0];
  const R0 = [xr(0.9), 0.9], R1 = [31.41, 9.05];
  for (let i = 0; i < 6; i++) {
    const y = Y(i), a = y + 0.72, b = y + 2.27;
    // corner bay: brick apron and wraparound window
    cham(0.48, 3.25, -0.12, 2.65, 1.67, i === 0 ? y + 0.04 : y - 0.12, a - 0.04, 'ladrillo', BR2);
    ov(C0, C1, 0, 1, a, b, 2, FR, GL);
    ventana('frente', 2.22, 3.15, a, b, 0, { vidrio: GL, marco: FR, grosor: 0.08, saliente: 0.07 });
    ventana('izq', 1.62, 2.55, a, b, 0.6, { vidrio: GL, marco: FR, grosor: 0.08, saliente: 0.07 });
    // main facade, corner volume
    win('frente', 5.7, 7.6, a, b, 0, 2);
    // recessed bay, balconies on storeys 2, 4, 5 and 6
    const bal = i === 1 || i >= 3;
    const ya = bal ? y + 0.2 : a;
    win('frente', 11.2, 13.35, ya, b, 1.7, 2);
    win('frente', 13.95, 16.1, ya, b, 1.7, 2);
    if (bal) balcon('frente', 10.9, 16.4, y + 0.02, 1.7, 0.85);
    // right-hand volume
    win('frente', 19.2, 21.35, a, b, 0.9, 2);
    win('frente', 21.9, 24.05, a, b, 0.9, 2);
    win('frente', 26.5, 29.0, a, b, 0.9, 3);
    win('frente', 30.7, 32.2, a, b, 0.9, 2);
    // left street facade
    const top = i === 5;
    win('izq', 6.2, 8.9, top ? y + 0.2 : a, b, 0.6, 3);
    win('izq', 11, 13.7, a, b, 0.6, 3);
    if (top) balcon('izq', 5.8, 9.3, y + 0.02, 0.6, 0.38);
    win('izq', 17.2, 19.8, bal ? y + 0.2 : a, b, 1.8, 3);
    if (bal) balcon('izq', 16.4, 20.6, y + 0.02, 1.8, 0.8);
    win('izq', 23.3, 26, a, b, 0.6, 3);
    win('izq', 31.5, 34.2, a, b, 0.6, 3);
    win('izq', 37.9, 40.1, a, b, 1.8, 2);
    win('izq', 43.2, 45.9, a, b, 0.6, 3);
    // right end, inner side and back
    ov(R0, R1, 0.3, 0.5, a, b, 2, FR, GL);
    ov(R0, R1, 0.68, 0.88, a, b, 2, FR, GL);
    for (let k = 0; k < 6; k++) ov(Q0, Q1, 0.08 + k * 0.15, 0.135 + k * 0.15, a, b, 2, FR, GL);
    win('fondo', 27.8, 29.9, a, b, 9.05, 2);
    for (const x of [3.2, 8.8, 14.4]) win('fondo', x, x + 2.2, a, b, 48.1, 2);
  }

  // ---------- GROUND FLOORS ----------
  const G = 1.9;
  const pilar = (c, a0, a1, lamp) => {
    bx(c, a0, a1, 0, 6.4, G, 0.3, 'ladrillo', BR);
    bx(c, a0 - 0.04, a1 + 0.04, 0, 0.9, G, 0.36, 'concreto', ST);
    bx(c, a0 - 0.02, a1 + 0.02, 1.3, 1.52, G, 0.33, 'concreto', CR);
    bx(c, a0 - 0.02, a1 + 0.02, 2.9, 3.3, G, 0.33, 'concreto', CR);
    if (lamp) {
      const m = (a0 + a1) / 2;
      bx(c, m - 0.09, m + 0.09, 3.1, 4.25, G, 0.5, 'metal', DK);
      bx(c, m - 0.13, m + 0.13, 4.25, 4.6, G, 0.36, 'concreto', CR);
    }
  };
  const shop = (c, a0, a1, n, txt, nx, tinta) => {
    bx(c, a0, a1, 0, 6.4, G, 0.06, 'metal', DK);
    const w = (a1 - a0) / n;
    for (let k = 0; k < n; k++) {
      const p0 = a0 + k * w + (k ? 0.22 : 0.06), p1 = a0 + (k + 1) * w - (k < n - 1 ? 0.22 : 0.06);
      ventana(c, p0, p1, 0.12, 3.12, G - 0.06, { vidrio: GS, marco: DK, grosor: 0.07, saliente: 0.05, nx: nx, ny: 1 });
      ventana(c, p0, p1, 4.08, 6.3, G - 0.06, { vidrio: GS, marco: DK, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1 });
      if (k) bx(c, a0 + k * w - 0.22, a0 + k * w + 0.22, 0, 0.3, G, 0.2, 'concreto', ST);
    }
    bx(c, a0, a1, 3.15, 4.05, G, 0.22, 'metal', DK);
    if (txt) {
      const m = (a0 + a1) / 2, h = Math.min(2, (a1 - a0) / 2 - 0.2);
      aviso(c, m - h, m + h, 3.3, 3.9, G - 0.235, txt, { fondo: DK, tinta: tinta || 0xf2f2ee });
    }
  };
  // main street
  pilar('frente', 3.5, 4.4, true);
  shop('frente', 4.4, 9.1, 1, 'SILVIA TCHERASSI', 3);
  pilar('frente', 9.1, 10.3, true);
  shop('frente', 10.3, 17, 2, 'SILVIA TCHERASSI', 1);
  pilar('frente', 17, 18.2, true);
  shop('frente', 18.2, 25, 2, 'estefanía', 2);
  pilar('frente', 25, 26, true);
  shop('frente', 26, 29.4, 1, 'VICKY TCHERASSI', 2);
  pilar('frente', 29.4, 30.2, true);
  shop('frente', 30.2, 32.1, 1, '', 1);
  // roller shutter in the last bay
  for (let k = 0; k < 10; k++) bx('frente', 30.28, 32.02, 0.12 + k * 0.3, 0.39 + k * 0.3, G, 0.15, 'metal', 0x55575a);
  pilar('frente', 32.1, 32.75, false);

  // cut corner with the poster window
  const E0 = [1.9, 3.5], E1 = [3.5, 1.9];
  strip(E0, E1, 0, 1, 0, 0.9, 0.05, 'concreto', ST);
  strip(E0, E1, 0, 1, 1.3, 1.52, 0.03, 'concreto', CR);
  strip(E0, E1, 0, 1, 2.9, 3.3, 0.03, 'concreto', CR);
  strip(E0, E1, 0.22, 0.78, 0.05, 6.35, 0.07, 'metal', DK);
  ov(E0, E1, 0.25, 0.75, 0.1, 3.1, 1, DK, GS);
  strip(E0, E1, 0.27, 0.73, 0.18, 3.02, 0.1, 'vidrio', GS);
  strip(E0, E1, 0.27, 0.73, 4.12, 6.28, 0.1, 'liso', 0x9fb6c4);
  strip(E0, E1, 0.4, 0.64, 4.12, 5.35, 0.12, 'liso', 0x4d9a62);
  strip(E0, E1, 0.46, 0.58, 5.35, 5.8, 0.12, 'liso', 0x8a5a42);

  // left street
  pilar('izq', 3.5, 5.3, true);
  shop('izq', 5.3, 10, 2, 'SILVIA TCHERASSI', 1);
  pilar('izq', 10, 11, true);
  shop('izq', 11, 15.2, 2, '', 1);
  pilar('izq', 15.2, 16.2, true);
  shop('izq', 16.2, 20.8, 1, '', 4);
  pilar('izq', 20.8, 21.9, true);
  shop('izq', 21.9, 28.6, 2, '', 2);
  pilar('izq', 28.6, 29.7, true);
  shop('izq', 29.7, 36, 2, '', 2);
  pilar('izq', 36, 37.2, true);
  shop('izq', 37.2, 40.9, 1, '', 2);
  pilar('izq', 40.9, 42, true);
  shop('izq', 42, 46.9, 2, '', 1);
  pilar('izq', 46.9, 48, false);
  // dark entrance canopy
  caja(0.25, 1.9, 3.15, 3.4, 16.3, 20.7, 'metal', DK);
  baranda('izq', 16.35, 20.65, 3.4, 0.32, { alto: 0.7, color: DK, cada: 0.25 });

  // right end, inner side and back at street level
  strip(R0, R1, 0.15, 1, 0, 0.9, 0.03, 'concreto', ST);
  for (let k = 0; k < 6; k++) ov(Q0, Q1, 0.08 + k * 0.15, 0.135 + k * 0.15, 4.2, 5.7, 2, FR, GL);
  bx('fondo', 3, 6.2, 0, 3, 48.1, 0.05, 'metal', 0x4a4c4e);
  bx('fondo', 13, 14.1, 0, 2.3, 48.1, 0.05, 'metal', 0x4a4c4e);
  for (const x of [3.2, 8.8, 14.4]) win('fondo', x, x + 2.2, 4.2, 5.7, 48.1, 2);

  // ---------- EAVES AND ROOF ----------
  const alero = (y0, y1, d, m, col) => {
    cham(0.2 + d, 10.6 - d, -0.45 + d, 48.1, 1.86 - d * 0.59, y0, y1, m, col);
    caja(10.6 - d, 19, y0, y1, 0.35 + d, 48.1, m, col);
    caja(19, 31.4, y0, y1, 0.35 + d, 9.05, m, col);
    wedge(y0, y1, 0.35 + d, m, col);
    rear(y0, y1, m, col);
  };
  alero(TOP - 0.12, TOP + 0.12, 0.14, 'liso', SO);
  alero(TOP + 0.12, TOP + 0.42, 0, 'concreto', EA);
  const YR = TOP + 0.45, RC = 0x85817a;
  techo(2.3, 19, 2, 47.7, YR, 'concreto', RC);
  techo(19, 31.2, 2, 8.7, YR, 'concreto', RC);
  cuad([19, YR, 8.7], [26, YR, 8.7], [19.05, YR, 47.5], [19, YR, 47.5], 'concreto', RC);

  // brick chimneys and machine room
  const chim = (x, z) => {
    caja(x, x + 1.5, TOP + 0.3, 25.45, z, z + 1.5, 'ladrillo', BR2);
    caja(x - 0.06, x + 1.56, 25.45, 25.6, z - 0.06, z + 1.56, 'concreto', EA);
  };
  chim(8.6, 2);
  chim(20.8, 2.4);
  chim(3, 26);
  chim(14, 38);
  caja(9, 14, TOP + 0.3, 25.4, 16, 21, 'ladrillo', BR);
  caja(8.9, 14.1, 25.4, 25.58, 15.9, 21.1, 'concreto', EA);
  bx('fondo', 11, 12, TOP + 0.45, 25.3, 21, 0.04, 'metal', 0x4a4c4e);
}
