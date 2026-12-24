export const medidas = { ancho: 23.5, fondo: 9.1, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdddb, GR = 0x73787c, CAP = 0x5c6063;
  const BR = 0x70412f, DOOR = 0x8a5540, GL = 0x47535c, DK = 0x2b2725;

  // ---------- helpers ----------
  // window with an upper transom band and brown timber frame
  function win(cara, a0, a1, y0, y1, p, nx, tr) {
    if (tr > 0) {
      ventana(cara, a0, a1, y0, y1 - tr, p, { vidrio: GL, marco: BR, nx: nx, ny: 1, grosor: 0.08 });
      ventana(cara, a0, a1, y1 - tr, y1, p, { vidrio: GL, marco: BR, nx: Math.max(1, Math.round(nx / 2)), ny: 1, grosor: 0.07 });
    } else {
      ventana(cara, a0, a1, y0, y1, p, { vidrio: GL, marco: BR, nx: nx, ny: 1, grosor: 0.08 });
    }
  }
  function sillF(a0, a1, y) { caja(a0 - 0.12, a1 + 0.12, y - 0.1, y, -0.16, 0.05, 'concreto', GR); }

  // ---------- ground floor of the house ----------
  caja(1.1, 5.7, 0, 3.1, 0, 5.1, 'liso', W);
  caja(2.3, 5.7, 0, 3.1, 5.1, 8.0, 'liso', W2);
  caja(1.1, 5.7, 0, 3.1, 8.0, 9.0, 'liso', W);
  caja(5.7, 8.4, 0, 3.1, 1.2, 9.0, 'liso', W);
  caja(5.7, 8.4, 2.7, 3.1, 0, 1.2, 'liso', W);
  caja(8.4, 14.9, 0, 3.1, 0, 9.0, 'liso', W);

  // ---------- upper floor ----------
  caja(0.5, 14.4, 3.1, 5.7, 0, 9.0, 'liso', W);
  caja(0.5, 6.6, 5.7, 5.8, 0, 9.0, 'liso', W);
  caja(14.4, 14.9, 3.1, 5.7, 0, 0.35, 'liso', W);
  caja(14.4, 14.9, 3.1, 5.7, 8.7, 9.0, 'liso', W);
  caja(14.35, 15.0, 3.7, 3.79, -0.1, 0.42, 'concreto', GR);

  // ---------- eaves, ribbed fascia and roof ----------
  caja(0.06, 6.6, 5.8, 6.28, -0.42, 8.98, 'liso', W);
  caja(0, 6.65, 6.28, 6.42, -0.5, 9.0, 'concreto', CAP);
  caja(6.6, 14.84, 5.65, 6.1, -0.36, 8.98, 'liso', W);
  caja(6.6, 14.9, 6.1, 6.23, -0.44, 9.0, 'concreto', CAP);
  for (let i = 0; i < 36; i++) {
    const x = 0.12 + i * 0.18;
    pano('frente', x, x + 0.035, 5.84, 6.27, -0.43, 'liso', 0xb9bcbc);
  }
  for (let i = 0; i < 45; i++) {
    const x = 6.7 + i * 0.18;
    pano('frente', x, x + 0.035, 5.69, 6.09, -0.37, 'liso', 0xb9bcbc);
  }
  for (let i = 0; i < 51; i++) {
    const z = -0.32 + i * 0.18;
    pano('izq', z, z + 0.035, 5.84, 6.27, 0.05, 'liso', 0xb9bcbc);
    pano('der', z, z + 0.035, 5.69, 6.09, 14.85, 'liso', 0xb9bcbc);
  }
  techo(0.15, 6.5, -0.35, 8.85, 6.43, 'concreto', 0x85888a);
  techo(6.75, 14.75, -0.3, 8.85, 6.24, 'concreto', 0x85888a);
  for (let i = 0; i < 10; i++) caja(0.4 + i * 0.62, 0.48 + i * 0.62, 6.4, 6.47, -0.3, 8.8, 'concreto', 0x777b7d);
  for (let i = 0; i < 13; i++) caja(6.95 + i * 0.62, 7.03 + i * 0.62, 6.2, 6.28, -0.25, 8.8, 'concreto', 0x777b7d);

  // black water tank on its slab
  caja(8.0, 9.4, 6.2, 6.6, 7.0, 8.4, 'concreto', 0xa9aaa6);
  {
    const cx = 8.7, cz = 7.7, n = 12, lo = [], hi = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, c = Math.cos(a), s = Math.sin(a);
      lo.push([cx + c * 0.48, 6.6, cz + s * 0.48]);
      hi.push([cx + c * 0.62, 7.8, cz + s * 0.62]);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      cuad(lo[i], lo[j], hi[j], hi[i], 'liso', 0x292b2d);
    }
    for (let i = 0; i < 5; i++) cuad(hi[i], hi[i + 1], hi[10 - i], hi[(11 - i) % n], 'liso', 0x35383a);
  }

  // ---------- main facade: ground floor ----------
  win('frente', 1.9, 4.8, 0.65, 2.95, 0, 4, 0.5);
  pano('frente', 1.98, 4.72, 1.22, 1.32, -0.065, 'liso', BR);
  for (let i = 0; i < 13; i++) pano('frente', 2.1 + i * 0.2, 2.12 + i * 0.2, 0.73, 1.22, -0.065, 'metal', 0xc9c9c4);
  sillF(1.9, 4.8, 0.65);
  // street plaque
  caja(1.28, 1.7, 2.45, 2.7, -0.03, 0.02, 'metal', 0x2c6a5c);
  pano('frente', 1.33, 1.65, 2.6, 2.63, -0.035, 'liso', 0xdfe8e2);
  pano('frente', 1.36, 1.62, 2.52, 2.55, -0.035, 'liso', 0xdfe8e2);

  // recessed entrance
  caja(5.7, 8.4, 0, 0.15, 0.05, 1.2, 'concreto', 0x9c9890);
  caja(5.85, 6.85, 0.15, 2.45, 1.12, 1.2, 'liso', BR);
  pano('frente', 5.97, 6.73, 0.3, 1.2, 1.11, 'liso', 0x5b3324);
  pano('frente', 5.97, 6.73, 1.32, 2.33, 1.11, 'liso', 0x5b3324);
  caja(6.66, 6.71, 1.15, 1.35, 1.06, 1.12, 'metal', 0xc0b070);
  ventana('frente', 6.95, 7.45, 0.9, 2.45, 1.2, { vidrio: GL, marco: BR });
  // planter with yellow shrub
  caja(7.0, 8.55, 0, 0.5, -0.22, 0.6, 'liso', W2);
  caja(6.95, 8.6, 0.5, 0.57, -0.27, 0.65, 'concreto', GR);
  caja(7.12, 8.4, 0.57, 0.92, -0.14, 0.5, 'liso', 0x8a9a2c);
  caja(7.3, 8.2, 0.92, 1.15, -0.06, 0.42, 'liso', 0xc7b92e);
  // house number characters
  for (let i = 0; i < 5; i++) caja(8.62 + i * 0.14, 8.71 + i * 0.14, 2.35, 2.5, -0.03, 0.02, 'metal', 0x3a3634);

  win('frente', 10.0, 13.1, 1.15, 2.95, 0, 3, 0.45);
  for (let i = 0; i < 9; i++) pano('frente', 11.2 + i * 0.2, 11.215 + i * 0.2, 1.23, 2.43, -0.065, 'metal', 0xa9aaa4);
  for (let i = 0; i < 5; i++) pano('frente', 11.1, 13.02, 1.4 + i * 0.2, 1.415 + i * 0.2, -0.065, 'metal', 0xa9aaa4);
  sillF(10.0, 13.1, 1.15);

  // gas meter grille
  caja(14.0, 14.5, 0.25, 0.9, -0.03, 0.02, 'metal', 0xd4d4d0);
  for (let i = 0; i < 6; i++) pano('frente', 14.05, 14.45, 0.32 + i * 0.09, 0.36 + i * 0.09, -0.035, 'liso', 0x55585a);
  caja(1.1, 5.7, 0, 0.12, -0.03, 0.02, 'concreto', 0x8f6a5c);
  caja(8.6, 14.9, 0, 0.12, -0.03, 0.02, 'concreto', 0x8f6a5c);

  // ---------- main facade: upper floor ----------
  win('frente', 0.5, 1.55, 3.95, 5.4, 0, 2, 0.42);
  win('frente', 6.9, 9.7, 3.95, 5.25, 0, 3, 0.4);
  sillF(6.9, 9.7, 3.95);
  win('frente', 10.6, 11.8, 3.95, 5.25, 0, 1, 0.4);
  sillF(10.6, 11.8, 3.95);

  // ---------- corner window, garden side ----------
  win('izq', 0, 3.7, 3.95, 5.4, 0.5, 5, 0.42);
  caja(0.44, 0.56, 3.95, 5.4, -0.06, 0.06, 'liso', BR);
  caja(0.28, 0.55, 3.84, 3.95, -0.2, 3.9, 'concreto', GR);
  caja(0.28, 1.85, 3.84, 3.95, -0.2, 0.05, 'concreto', GR);
  caja(0.36, 0.41, 3.55, 3.84, 0.3, 0.35, 'metal', W2);
  caja(0.36, 0.5, 3.55, 3.6, 0.3, 0.35, 'metal', W2);
  win('izq', 5.8, 8.5, 3.95, 5.25, 0.5, 3, 0.4);
  caja(0.32, 0.55, 3.84, 3.95, 5.65, 8.65, 'concreto', GR);

  // ---------- garden side: ground floor ----------
  ventana('izq', 0.5, 4.3, 0.3, 1.0, 1.1, { vidrio: 0x2c3236, marco: BR, nx: 2 });
  ventana('izq', 0.5, 1.6, 1.0, 2.5, 1.1, { vidrio: GL, marco: BR, nx: 2 });
  ventana('izq', 1.6, 3.5, 1.0, 2.5, 1.1, { vidrio: 0x7b8080, marco: BR });
  ventana('izq', 3.5, 4.3, 1.0, 2.5, 1.1, { vidrio: GL, marco: BR });
  ventana('izq', 0.5, 4.3, 2.5, 3.05, 1.1, { vidrio: GL, marco: BR, nx: 3 });
  for (let i = 0; i < 24; i++) pano('izq', 0.62 + i * 0.155, 0.64 + i * 0.155, 0.36, 0.94, 1.035, 'metal', 0xd2d2cc);
  for (let i = 0; i < 6; i++) {
    pano('izq', 0.58, 1.52, 1.2 + i * 0.21, 1.215 + i * 0.21, 1.035, 'metal', 0xd2d2cc);
    pano('izq', 3.58, 4.22, 1.2 + i * 0.21, 1.215 + i * 0.21, 1.035, 'metal', 0xd2d2cc);
  }
  caja(0.95, 1.15, 0.18, 0.3, 0.4, 4.4, 'concreto', 0xb5b5b0);
  // recessed bay: window, concrete planter, basement grille
  win('izq', 5.3, 7.8, 1.6, 2.95, 2.3, 3, 0.4);
  caja(1.1, 2.3, 1.0, 1.15, 5.1, 8.0, 'liso', W2);
  caja(1.0, 1.6, 1.1, 1.75, 5.1, 8.0, 'concreto', 0xa39a89);
  caja(1.12, 1.5, 1.75, 2.0, 5.3, 7.8, 'liso', 0x54703a);
  caja(1.3, 2.3, 0, 1.0, 5.1, 8.0, 'liso', DK);
  for (let i = 0; i < 20; i++) pano('izq', 5.2 + i * 0.14, 5.23 + i * 0.14, 0.05, 1.0, 1.28, 'metal', 0x8b8278);

  // ---------- right side of upper floor, over the garage terrace ----------
  win('der', 0.5, 4.2, 3.95, 5.4, 14.4, 4, 0.45);
  caja(14.35, 14.52, 3.86, 3.95, 0.35, 4.35, 'concreto', GR);
  win('der', 5.2, 8.0, 3.95, 5.25, 14.4, 3, 0.4);
  caja(14.35, 14.52, 3.86, 3.95, 5.1, 8.1, 'concreto', GR);
  caja(14.38, 14.48, 3.1, 5.7, 4.6, 4.7, 'metal', W2);

  // ---------- garage ----------
  caja(14.9, 23.5, 0, 3.25, 0.35, 5.0, 'liso', W);
  caja(19.9, 23.5, 0, 3.25, 5.0, 9.0, 'liso', W);
  caja(14.9, 15.5, 0, 3.25, 0, 0.35, 'liso', W);
  caja(22.5, 23.5, 0, 3.25, 0, 0.35, 'liso', W);
  caja(15.5, 22.5, 2.85, 3.25, 0, 0.35, 'liso', W);
  caja(14.9, 23.5, 3.25, 3.35, -0.12, 0.4, 'concreto', GR);
  techo(14.95, 23.45, 0.4, 4.95, 3.26, 'concreto', 0x9a8f86);
  techo(19.95, 23.45, 4.95, 8.95, 3.26, 'concreto', 0x9a8f86);

  // timber gate: dark backing, frames, transoms, chevron slats
  caja(15.5, 22.5, 0, 2.85, 0.2, 0.35, 'liso', DK);
  caja(15.5, 22.5, 2.72, 2.85, 0.02, 0.2, 'liso', 0x5b3528);
  caja(15.5, 15.6, 0, 2.72, 0.02, 0.2, 'liso', 0x5b3528);
  caja(22.4, 22.5, 0, 2.72, 0.02, 0.2, 'liso', 0x5b3528);
  function leaf(a, b, dir) {
    caja(a, a + 0.14, 0.04, 2.72, 0.07, 0.2, 'liso', DOOR);
    caja(b - 0.14, b, 0.04, 2.72, 0.07, 0.2, 'liso', DOOR);
    const xa = a + 0.14, xb = b - 0.14, ya = 0.18, yb = 2.12;
    caja(xa, xb, 0.04, ya, 0.07, 0.2, 'liso', DOOR);
    caja(xa, xb, yb, 2.28, 0.07, 0.2, 'liso', DOOR);
    caja(xa, xb, 2.6, 2.72, 0.07, 0.2, 'liso', DOOR);
    const w = (xb - xa) / 3;
    for (let i = 0; i < 3; i++) {
      pano('frente', xa + i * w, xa + (i + 1) * w, 2.28, 2.6, 0.18, 'vidrio', 0x3d4244);
      if (i > 0) caja(xa + i * w - 0.07, xa + i * w + 0.07, 2.28, 2.6, 0.07, 0.2, 'liso', DOOR);
    }
    // 45 degree slats, ends tucked behind the frame
    const L = xb - xa, H = yb - ya, h = 0.12;
    for (let c = -L + 0.25; c < H - 0.1; c += 0.42) {
      const u0 = Math.max(0, -c), u1 = Math.min(L, H - c);
      if (u1 - u0 < 0.12) continue;
      const X = u => dir > 0 ? xa + u : xb - u;
      const s = c >= 0
        ? [[0, c - h], [0, c + h]]
        : [[u0 + h, 0], [u0 - h, 0]];
      const e = (L + c <= H)
        ? [[L, L + c + h], [L, L + c - h]]
        : [[u1 - h, H], [u1 + h, H]];
      const q = [s[0], s[1], e[0], e[1]].map(v => [X(v[0]), ya + v[1], 0.13]);
      cuad(q[0], q[1], q[2], q[3], 'liso', DOOR);
    }
  }
  leaf(15.6, 19.0, -1);
  leaf(19.0, 22.4, 1);
  caja(22.2, 22.25, 1.1, 1.3, 0.03, 0.08, 'metal', 0x3a3028);

  // spiked iron railing above the garage wall
  const IR = 0x6a4a40;
  caja(14.95, 23.45, 3.43, 3.46, 0.08, 0.12, 'metal', IR);
  caja(14.95, 23.45, 4.27, 4.31, 0.08, 0.12, 'metal', IR);
  for (let i = 0; i < 45; i++) {
    const x = 15.0 + i * 0.191;
    caja(x, x + 0.025, 3.35, 4.42, 0.085, 0.11, 'metal', IR);
    cuad([x, 4.42, 0.1], [x + 0.025, 4.42, 0.1], [x + 0.018, 4.62, -0.03], [x + 0.007, 4.62, -0.03], 'metal', IR);
  }
  // pipe lying on the coping
  caja(17.0, 18.6, 3.35, 3.45, 0.2, 0.3, 'metal', 0x9b9384);

  // ---------- back and courtyard (inferred) ----------
  win('fondo', 2.2, 3.8, 4.1, 5.2, 9.0, 2, 0);
  win('fondo', 7.0, 8.0, 4.3, 5.2, 9.0, 1, 0);
  win('fondo', 11.0, 12.8, 4.1, 5.2, 9.0, 2, 0);
  win('der', 6.6, 8.4, 1.0, 2.5, 14.9, 2, 0);
  caja(14.88, 14.96, 0, 2.2, 5.4, 6.3, 'liso', BR);
  win('fondo', 16.2, 18.6, 1.0, 2.4, 5.0, 3, 0);
}
