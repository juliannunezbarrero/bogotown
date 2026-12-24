export const medidas = { ancho: 10, fondo: 14.5, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9ad94, CREMA2 = 0xc6bba3, GRIS = 0x8f8b8d, BLANCO = 0xe6e3dd;
  const NEGRO = 0x1c1d20, VID = 0x2e3338, ALERO = 0x5c6064, ALERO2 = 0x74787b;
  const F = 3; // upper facade plane, set back behind the covered terrace

  // ---------- main volume ----------
  caja(0, 10, 0, 5.4, F, 14.5, 'liso', CREMA);

  // roof, falling gently to the back, with closed sides
  inclinado(0, 10, 5.75, F, 5.45, 14.5, 'metal', 0x85878a);
  for (const x of [0, 10]) {
    cuad([x, 5.4, F], [x, 5.4, 14.5], [x, 5.45, 14.5], [x, 5.75, F], 'liso', CREMA);
  }
  pano('fondo', 0, 10, 5.4, 5.45, 14.5, 'liso', CREMA);
  for (let i = 1; i < 10; i++) {
    cuad([i - 0.03, 5.765, F], [i + 0.03, 5.765, F], [i + 0.03, 5.465, 14.5], [i - 0.03, 5.465, 14.5], 'metal', 0x6f7174);
  }

  // projecting eave and metal fascia
  caja(0, 10, 5.36, 5.74, 2.5, F + 0.1, 'metal', ALERO);
  caja(0, 10, 5.74, 5.85, 2.42, F + 0.15, 'metal', ALERO2);
  caja(0, 10, 5.32, 5.38, 2.62, F, 'liso', 0x3f4245);

  // translucent cover and antennas on the roof
  caja(0.2, 1.5, 5.6, 5.93, 3.6, 5.2, 'metal', 0xb9bec0);
  caja(1.88, 1.92, 5.6, 6.95, 4.5, 4.54, 'metal', 0x6a6c6e);
  for (let i = 0; i < 4; i++) {
    const y = 6.45 + i * 0.13;
    caja(1.72, 2.08, y, y + 0.025, 4.5, 4.53, 'metal', 0x6a6c6e);
  }
  caja(2.88, 2.91, 5.6, 6.7, 4.8, 4.83, 'metal', 0x808284);
  caja(2.5, 3.3, 6.6, 6.63, 4.8, 4.83, 'metal', 0x808284);
  for (let i = 0; i < 5; i++) {
    const x = 2.52 + i * 0.18;
    caja(x, x + 0.02, 6.61, 6.63, 4.62, 5.0, 'metal', 0x808284);
  }

  // ---------- upper floor windows ----------
  const Y0 = 4.08, Y1 = 5.28, YT = 4.92;
  // each strip: pane edges and whether the pane has a transom
  const tiras = [
    { e: [0.4, 1.28, 2.6, 3.35], t: [1, 0, 1] },
    { e: [3.6, 4.32, 5.2, 5.8], t: [1, 0, 1] },
    { e: [6.1, 6.88, 7.55, 8.25, 8.95, 9.65], t: [1, 0, 1, 0, 1] }
  ];
  for (const s of tiras) {
    const n = s.t.length;
    for (let i = 0; i < n; i++) {
      ventana('frente', s.e[i], s.e[i + 1], Y0, Y1, F, { vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.06 });
      if (s.t[i]) caja(s.e[i], s.e[i + 1], YT, YT + 0.05, F - 0.06, F, 'metal', NEGRO);
    }
    caja(s.e[0] - 0.08, s.e[n] + 0.08, Y0 - 0.07, Y0, F - 0.1, F, 'liso', CREMA2);
  }

  // casements standing open
  const hoja = (xa, za, xb, zb, y0, y1) => {
    const P = (t, y) => [xa + (xb - xa) * t, y, za + (zb - za) * t];
    const q = (t0, t1, a, b, m, c) => cuad(P(t0, a), P(t1, a), P(t1, b), P(t0, b), m, c);
    q(0, 0.1, y0, y1, 'metal', NEGRO);
    q(0.9, 1, y0, y1, 'metal', NEGRO);
    q(0.1, 0.9, y0, y0 + 0.05, 'metal', NEGRO);
    q(0.1, 0.9, y1 - 0.05, y1, 'metal', NEGRO);
    q(0.1, 0.9, y0 + 0.05, y1 - 0.05, 'vidrio', 0x4a5258);
  };
  hoja(3.62, F - 0.03, 3.4, 2.5, Y0 + 0.02, YT);
  hoja(7.57, F - 0.03, 7.38, 2.5, Y0 + 0.02, YT);

  // ---------- round signs ----------
  const N = 16;
  const disco = (eje, a, y, p, r, color) => {
    const pt = k => {
      const g = k * 2 * Math.PI / N;
      const u = a + r * Math.cos(g), v = y + r * Math.sin(g);
      return eje === 'x' ? [p, v, u] : [u, v, p];
    };
    const c = eje === 'x' ? [p, y, a] : [a, y, p];
    for (let k = 0; k < N; k += 2) cuad(c, pt(k), pt(k + 1), pt(k + 2), 'liso', color);
  };
  // projecting blade sign on the upper wall
  {
    const zc = 2.58, yc = 3.68, r = 0.28;
    for (let k = 0; k < N; k++) {
      const g = k * 2 * Math.PI / N, h = (k + 1) * 2 * Math.PI / N;
      const a = [yc + r * Math.sin(g), zc + r * Math.cos(g)];
      const b = [yc + r * Math.sin(h), zc + r * Math.cos(h)];
      cuad([5.6, a[0], a[1]], [5.72, a[0], a[1]], [5.72, b[0], b[1]], [5.6, b[0], b[1]], 'metal', NEGRO);
    }
    disco('x', zc, yc, 5.6, r, 0x2a2b2d);
    disco('x', zc, yc, 5.72, r, 0x2a2b2d);
    disco('x', zc, yc, 5.59, r * 0.82, 0xd5d2c8);
    disco('x', zc, yc, 5.73, r * 0.82, 0xd5d2c8);
    caja(5.63, 5.69, 3.65, 3.71, 2.8, F, 'metal', NEGRO);
  }

  // ---------- covered front terrace ----------
  caja(0.04, 9.96, 0, 0.06, 0, F, 'concreto', 0x9a8f86);

  // side walls: grey base, light upper part
  const YF = 2.64;
  for (const [xa, xb] of [[0.05, 0.17], [9.83, 9.95]]) {
    caja(xa, xb, 0, 0.8, 0, F, 'liso', GRIS);
    caja(xa, xb, 0.8, YF, 0, F, 'liso', 0xcfcbc4);
    const x = xa < 5 ? xa : xb;
    cuad([x, YF, 0], [x, YF, F], [x, 3.03, F], [x, 2.67, 0], 'liso', 0xcfcbc4);
  }
  // printed banner on the left side wall
  pano('izq', 0.35, 2.75, 1.0, 2.35, 0.035, 'liso', 0xa58bbd);
  pano('izq', 0.35, 2.75, 1.0, 1.35, 0.03, 'liso', 0xd9a3b8);
  pano('izq', 0.6, 2.5, 1.98, 2.18, 0.03, 'liso', 0x6c3f86);
  for (let i = 0; i < 3; i++) {
    disco('x', 0.8 + i * 0.75, 1.5, 0.025, 0.28, 0xf0e6dc);
    disco('x', 0.8 + i * 0.75, 1.5, 0.02, 0.19, [0xb5703c, 0xc98f4e, 0x8e4a35][i]);
  }

  // low front walls
  caja(0.05, 2.8, 0, 0.78, 0, 0.16, 'liso', GRIS);
  caja(4.0, 9.95, 0, 0.78, 0, 0.16, 'liso', GRIS);
  caja(3.98, 9.95, 0.78, 0.83, -0.03, 0.18, 'liso', 0xa09c9d);
  caja(0.05, 2.82, 0.78, 0.83, -0.03, 0.18, 'liso', 0xa09c9d);

  // header beam and posts
  caja(0.05, 9.95, 2.54, 2.67, 0.02, 0.14, 'metal', BLANCO);
  caja(0.05, 0.15, 0.8, 2.58, -0.02, 0.1, 'metal', BLANCO);
  caja(2.7, 2.82, 0, 2.58, -0.02, 0.1, 'metal', BLANCO);
  caja(3.98, 4.1, 0, 2.58, -0.02, 0.12, 'metal', 0xb9cdd2);
  caja(9.83, 9.95, 0.8, 2.58, -0.02, 0.1, 'metal', BLANCO);

  // white bar fences
  const reja = (x0, x1, n) => {
    caja(x0, x1, 1.12, 1.19, -0.01, 0.05, 'metal', BLANCO);
    caja(x0, x1, 2.3, 2.37, -0.01, 0.05, 'metal', BLANCO);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.025, x + 0.025, 0.83, 2.56, 0, 0.04, 'metal', BLANCO);
    }
  };
  reja(0.1, 2.76, 11);
  reja(4.04, 9.89, 23);

  // dark glazing behind the right fence
  for (let i = 0; i < 4; i++) {
    const a = 4.1 + i * 1.4325;
    pano('frente', a, a + 1.4325, 0.83, 2.54, 0.12, 'vidrio', 0x252c30);
    if (i) caja(a - 0.025, a + 0.025, 0.83, 2.54, 0.1, 0.15, 'metal', 0x3a3d40);
  }
  // partition closing the glazed room towards the entrance
  caja(4.0, 4.1, 0, 2.66, 0.1, F, 'liso', 0xa88f6c);
  for (let i = 0; i < 12; i++) {
    const y = 0.25 + i * 0.19;
    caja(3.97, 4.0, y, y + 0.05, 0.3, F, 'liso', 0x8c7452);
  }

  // recessed ground floor wall seen through the entrance and left fence
  ventana('frente', 0.4, 2.0, 0.9, 2.4, F, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('frente', 3.05, 3.9, 0.06, 2.35, F, { vidrio: 0x23272a, marco: 0x2b2624, ny: 2 });
  caja(2.15, 2.95, 0.95, 2.4, F - 0.05, F, 'liso', 0x27232a);
  disco('z', 2.55, 1.75, F - 0.06, 0.24, 0x6d6670);
  disco('z', 2.55, 1.75, F - 0.07, 0.19, 0x27232a);

  // scalloped white sign on the entrance post
  disco('z', 4.04, 2.08, -0.03, 0.2, 0xf1f1ee);
  disco('z', 4.04, 2.08, -0.04, 0.15, 0xbfd3da);
  disco('z', 4.04, 2.08, -0.05, 0.13, 0xf1f1ee);

  // bunting under the header
  const banderas = [0xc23b3b, 0xe0b93a, 0x3f7f56, 0x3c62a8, 0xe8e4da];
  for (let i = 0; i < 12; i++) {
    const x = 2.84 + i * 0.095;
    pano('frente', x, x + 0.075, 2.42, 2.56, 0.015, 'liso', banderas[i % 5]);
  }

  // corrugated terrace roof
  const nr = 56, dx = 10 / nr, za = -0.15, ya = 2.66, yb = 3.04;
  for (let i = 0; i < nr; i++) {
    const x = i * dx, m = x + dx / 2, h = 0.045;
    cuad([x, ya, za], [m, ya + h, za], [m, yb + h, F], [x, yb, F], 'metal', 0xb8afa4);
    cuad([m, ya + h, za], [x + dx, ya, za], [x + dx, yb, F], [m, yb + h, F], 'metal', 0xa0978d);
  }
  // white flashing where it meets the wall
  caja(0, 10, 3.03, 3.13, F - 0.1, F, 'liso', 0xdedcd6);

  // small pitched canopy above the entrance
  {
    const x0 = 2.45, x1 = 4.55, zf = -0.3, zm = 0.35, zb = 0.9;
    caja(2.75, 2.85, 2.6, 2.94, 0.02, 0.12, 'metal', NEGRO);
    caja(4.05, 4.15, 2.6, 2.94, 0.02, 0.12, 'metal', NEGRO);
    caja(x0, x1, 2.88, 2.94, zf, zb, 'metal', 0x36383b);
    cuad([x0, 2.94, zf], [x1, 2.94, zf], [x1, 3.24, zm], [x0, 3.24, zm], 'metal', 0x96989b);
    cuad([x0, 3.24, zm], [x1, 3.24, zm], [x1, 2.94, zb], [x0, 2.94, zb], 'metal', 0x7d7f82);
    for (const x of [x0, x1]) {
      cuad([x, 2.94, zf], [x, 2.94, zm], [x, 2.94, zb], [x, 3.24, zm], 'metal', 0x3a3c3f);
    }
  }

  // ---------- back facade (inferred) ----------
  for (const [a, b] of [[0.8, 2.8], [4.0, 6.0], [7.2, 9.2]]) {
    ventana('fondo', a, b, 3.95, 5.1, 14.5, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
  }
  ventana('fondo', 0.8, 2.8, 1.0, 2.3, 14.5, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
  ventana('fondo', 4.5, 5.5, 0.05, 2.3, 14.5, { vidrio: VID, marco: NEGRO, ny: 2, saliente: 0 });
  ventana('fondo', 7.2, 9.2, 1.0, 2.3, 14.5, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
}
