export const medidas = { ancho: 46.4, fondo: 21.7, alto: 43.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc27a59, BR2 = 0xb56e4f, CON = 0x9aa1a6, BAL = 0xb4b8ba, MAR = 0xd5d9d9,
        DARK = 0x1f2225, MET = 0x8d959b, LED = 0xd6d2c8;
  const NF = 13, H = 2.8, G = 3, TOP = G + NF * H;
  const Y = i => G + i * H;
  const tonos = [0x59666f, 0xb9c0bf, 0x46525b, 0x8e999d, 0xc9cbc5, 0x55626c, 0x3d4850];
  const tono = (i, c) => tonos[(i * 3 + c * 5 + ((i * c) % 4)) % 7];

  // ---------- main volumes (stepping forward from left to right) ----------
  // glazed stair tower, far left
  caja(0, 2.2, 0, TOP, 6, 17, 'ladrillo', BR);
  // left body, with the curved balcony recess
  caja(2.2, 4.4, G, TOP, 4.6, 7, 'ladrillo', BR);
  caja(7.6, 11.6, G, TOP, 4.6, 7, 'ladrillo', BR);
  caja(4.4, 7.6, G, TOP, 6.1, 7, 'ladrillo', BR2);
  caja(4.4, 7.6, TOP - 0.4, TOP, 4.6, 6.1, 'ladrillo', BR);
  caja(11.6, 14.6, G, TOP, 5.2, 7, 'ladrillo', BR);
  caja(2.2, 14.6, 0, TOP, 7, 19, 'ladrillo', BR);
  // central body
  caja(14.6, 18.9, G, TOP, 2.2, 5, 'ladrillo', BR);
  caja(18.9, 23.8, G, TOP, 3.7, 5, 'ladrillo', BR2);
  caja(18.9, 23.8, TOP - 0.4, TOP, 2.2, 3.7, 'ladrillo', BR);
  caja(23.8, 24.5, G, TOP + 1.7, 1.95, 5, 'ladrillo', 0xcf8c6c);
  caja(24.5, 28.8, G, Y(12), 2.2, 5, 'ladrillo', BR);
  caja(24.5, 28.8, Y(12), TOP, 3.9, 5, 'ladrillo', BR);
  caja(14.6, 28.8, 0, TOP, 5, 21.7, 'ladrillo', BR);
  // right body in three steps
  caja(28.8, 32.7, 0, TOP, 1.4, 17.5, 'ladrillo', BR);
  caja(32.7, 36, 0, TOP, 0.8, 17.5, 'ladrillo', BR);
  caja(36, 40.8, 0, TOP, 0.15, 17.5, 'ladrillo', BR);
  // grey concrete end wall
  caja(40.8, 46.4, 0, TOP + 1.2, 0.45, 15, 'concreto', CON);

  // ---------- front windows ----------
  const win = (a0, a1, y0, y1, p, v, k) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: v, marco: MAR, nx: 2, ny: 1});
    pano('frente', a0, a1, y0 + k, y0 + k + 0.06, p - 0.07, 'metal', MAR);
  };
  for (let i = 0; i < NF; i++) {
    const y = Y(i), s = y + 0.9, t = y + 2.4;
    // stair glazing
    pano('frente', 0.45, 1.85, y + 0.3, y + 2.62, 5.97, 'vidrio', 0x7d898d);
    pano('frente', 0.45, 1.85, y - 0.18, y + 0.3, 5.96, 'liso', 0xa9aca9);
    pano('frente', 1.12, 1.18, y - 0.18, y + 2.62, 5.94, 'metal', MAR);
    win(2.65, 4.05, s, t, 4.6, tono(i, 1), 0.42);
    win(8.1, 10.6, s, t, 4.6, tono(i, 2), 0.42);
    win(12.1, 13.0, s + 0.15, t, 5.2, tono(i, 3), 0.35);
    win(15.5, 18.3, s, t, 2.2, tono(i, 4), 0.42);
    win(25.3, 28.0, s, t, i === 12 ? 3.9 : 2.2, tono(i, 5), 0.42);
    win(29.8, 31.0, s + 0.1, t, 1.4, tono(i, 6), 0.35);
    win(33.1, 35.5, s, t, 0.8, tono(i, 8), 0.42);
    win(36.4, 40.4, s - 0.05, t, 0.15, tono(i, 9), 0.42);
    // small vents beneath the windows
    pano('frente', 30.25, 30.55, y + 0.4, y + 0.62, 1.385, 'liso', 0x6b4636);
    pano('frente', 34.1, 34.4, y + 0.4, y + 0.62, 0.785, 'liso', 0x6b4636);
    // concrete joints
    pano('frente', 40.8, 46.4, y - 0.02, y + 0.02, 0.435, 'liso', 0x747b80);
    pano('der', 0.45, 15, y - 0.02, y + 0.02, 46.395, 'liso', 0x747b80);
  }

  // ---------- curved balconies ----------
  const balcon = (a0, a1, y, p, zb, bulge, v) => {
    const N = 5, pts = [];
    for (let k = 0; k <= N; k++) {
      const u = 2 * k / N - 1;
      pts.push([a0 + (a1 - a0) * k / N, p - 0.2 - bulge * (1 - u * u)]);
    }
    const yb = y - 0.35, yt = y + 0.42, yr = y + 1.1;
    caja(a0, a1, y - 0.3, y, p, zb, 'concreto', BAL);
    ventana('frente', a0 + (a1 - a0) * 0.3, a1 - 0.35, y + 0.03, y + 2.25, zb,
      {vidrio: v, marco: MAR, nx: 2, ny: 1});
    for (let k = 0; k < N; k++) {
      const [xa, za] = pts[k], [xb, zc] = pts[k + 1];
      cuad([xa, yb, za], [xb, yb, zc], [xb, yt, zc], [xa, yt, za], 'concreto', BAL);
      cuad([xa, y, za], [xb, y, zc], [xb, y, p], [xa, y, p], 'concreto', BAL);
      cuad([xa, yb, za], [xb, yb, zc], [xb, yb, p], [xa, yb, p], 'concreto', 0x9c9f9f);
      cuad([xa, yr - 0.06, za], [xb, yr - 0.06, zc], [xb, yr, zc], [xa, yr, za], 'metal', MET);
      for (let m = 0; m < 4; m++) {
        const f = m / 4, x = xa + (xb - xa) * f, z = za + (zc - za) * f;
        const g = 0.035 / (xb - xa);
        cuad([x, yt, z], [x + 0.035, yt, z + (zc - za) * g],
          [x + 0.035, yr, z + (zc - za) * g], [x, yr, z], 'metal', MET);
      }
    }
    for (const q of [pts[0], pts[N]]) {
      cuad([q[0], yb, q[1]], [q[0], yb, p], [q[0], yt, p], [q[0], yt, q[1]], 'concreto', BAL);
      cuad([q[0], yr - 0.06, q[1]], [q[0], yr - 0.06, p], [q[0], yr, p], [q[0], yr, q[1]], 'metal', MET);
    }
  };
  for (let i = 0; i < NF; i++) {
    balcon(4.4, 7.6, Y(i), 4.6, 6.1, 0.9, tono(i, 10));
    balcon(18.9, 23.8, Y(i), 2.2, 3.7, 0.75, tono(i, 11));
  }

  // ---------- downpipes and louvred strip ----------
  caja(13.75, 13.93, 0, TOP, 5.02, 5.2, 'metal', 0x73777a);
  caja(14.15, 14.4, G, TOP, 4.98, 5.2, 'metal', 0x9a9fa2);
  caja(32.15, 32.6, G + 0.5, TOP + 0.6, 1.28, 1.4, 'metal', 0x8b949c);
  for (let i = 0; i < NF * 4; i++)
    pano('frente', 32.2, 32.55, G + 0.8 + i * 0.69, G + 0.95 + i * 0.69, 1.27, 'liso', 0x5d666e);

  // ---------- ground floor ----------
  // underside of the overhangs
  cuad([2.2, 2.99, 4.6], [14.6, 2.99, 4.6], [14.6, 2.99, 7], [2.2, 2.99, 7], 'concreto', 0x77736d);
  cuad([14.6, 2.99, 2.2], [28.8, 2.99, 2.2], [28.8, 2.99, 5], [14.6, 2.99, 5], 'concreto', 0x77736d);
  // pale ledge following the steps
  caja(2.2, 14.6, 2.8, 3.02, 4.45, 5.3, 'concreto', LED);
  caja(14.6, 28.8, 2.8, 3.02, 2.05, 2.6, 'concreto', LED);
  caja(28.8, 32.7, 2.85, 3.02, 1.25, 1.4, 'concreto', LED);
  caja(32.7, 36, 2.85, 3.02, 0.65, 0.8, 'concreto', LED);
  caja(36, 40.8, 2.85, 3.02, 0, 0.15, 'concreto', LED);
  // garage access on the left
  pano('frente', 2.7, 7.3, 0, 2.7, 6.97, 'liso', DARK);
  pano('frente', 8.2, 13.6, 0, 2.7, 6.97, 'liso', DARK);
  for (const x of [2.2, 7.5, 13.95]) caja(x, x + 0.65, 0, 2.85, 4.65, 7, 'ladrillo', BR);
  baranda('frente', 8.15, 13.95, 0, 5.3, {alto: 2.3, color: DARK, cada: 0.3});
  // open parking level under the centre
  pano('frente', 15.2, 21, 0.9, 2.7, 4.97, 'liso', DARK);
  pano('frente', 21.6, 28.4, 0.9, 2.7, 4.97, 'liso', DARK);
  for (const x of [14.6, 21, 28.15]) caja(x, x + 0.65, 0, 2.85, 2.3, 5, 'ladrillo', BR2);
  // low wall and fence
  caja(14.6, 28.8, 0, 0.55, 1.45, 1.75, 'ladrillo', BR);
  caja(14.6, 15.2, 0, 2.6, 1.3, 2.3, 'ladrillo', BR);
  caja(28.2, 28.8, 0, 2.6, 1.3, 2.3, 'ladrillo', BR);
  baranda('frente', 15.2, 28.2, 0.55, 1.6, {alto: 1.65, color: DARK, cada: 0.3});
  // service openings on the right
  pano('frente', 30.2, 31.7, 2.1, 2.65, 1.38, 'liso', DARK);
  pano('frente', 33.6, 35, 0, 2.4, 0.78, 'liso', DARK);
  baranda('frente', 33.6, 35, 0, 0.74, {alto: 2.1, color: 0x34383b, cada: 0.2});
  pano('frente', 37, 39.6, 2.15, 2.65, 0.13, 'liso', 0x33302e);
  // brick vent box at the base of the concrete wall
  caja(41.8, 44.8, 0, 1.15, 0.05, 0.45, 'ladrillo', BR2);
  pano('frente', 42.2, 44.4, 0.15, 0.95, 0.03, 'metal', 0x2b2e30);

  // ---------- top floor terrace, centre right ----------
  caja(24.5, 28.8, Y(12) - 0.25, Y(12) + 0.35, 1.95, 3.9, 'concreto', BAL);
  baranda('frente', 24.5, 28.8, Y(12) + 0.35, 2.05, {alto: 0.75, color: MET, cada: 0.25});

  // ---------- roof and parapets ----------
  const pret = (x0, x1, z0, z1, h) => {
    const e = 0.2, y = TOP;
    caja(x0, x1, y, y + h, z0, z0 + e, 'ladrillo', BR);
    caja(x0, x1, y, y + h, z1 - e, z1, 'ladrillo', BR);
    caja(x0, x0 + e, y, y + h, z0 + e, z1 - e, 'ladrillo', BR);
    caja(x1 - e, x1, y, y + h, z0 + e, z1 - e, 'ladrillo', BR);
    techo(x0 + e, x1 - e, z0 + e, z1 - e, y + 0.03, 'concreto', 0x8b8780);
  };
  pret(0, 2.2, 6, 17, 1.5);
  pret(2.2, 11.6, 4.6, 19, 0.8);
  pret(11.6, 14.6, 5.2, 19, 0.8);
  pret(14.6, 24.5, 2.2, 21.7, 1.1);
  pret(24.5, 28.8, 3.9, 21.7, 1.1);
  pret(28.8, 32.7, 1.4, 17.5, 1.1);
  pret(32.7, 36, 0.8, 17.5, 1.2);
  pret(36, 40.8, 0.15, 17.5, 1.2);
  baranda('frente', 14.8, 23.8, TOP + 1.1, 2.3, {alto: 0.6, color: MET, cada: 0.6});
  // machine rooms, tank and chimneys
  caja(17, 24, TOP, 43.2, 10, 16, 'ladrillo', BR2);
  techo(17, 24, 10, 16, 43.22, 'concreto', 0x8b8780);
  pano('frente', 18, 23, TOP + 1.6, TOP + 2.8, 9.98, 'metal', 0x6f777b);
  caja(5, 9.5, TOP, TOP + 2.8, 10, 15, 'ladrillo', BR2);
  caja(33.5, 38.5, TOP, TOP + 2.6, 8, 13, 'ladrillo', BR2);
  caja(31.6, 32.5, TOP, 43.4, 2, 2.9, 'ladrillo', BR);
  caja(12.4, 13.2, TOP, TOP + 2.2, 7, 7.8, 'ladrillo', BR);

  // ---------- rear and left elevations (inferred) ----------
  const atras = [[4, 6.4, 19], [9.6, 12, 19], [16.2, 18.8, 21.7], [24.6, 27.2, 21.7],
                 [30.6, 33, 17.5], [36.4, 39, 17.5]];
  for (let i = 0; i < NF; i++) {
    const y = Y(i);
    atras.forEach((c, k) =>
      ventana('fondo', c[0], c[1], y + 0.9, y + 2.4, c[2], {vidrio: tono(i, k + 2), marco: MAR}));
    ventana('izq', 10.4, 12.2, y + 0.9, y + 2.4, 0, {vidrio: tono(i, 7), marco: MAR});
  }
  pano('fondo', 20, 23, 0, 2.5, 21.695, 'metal', 0x4a4f52);
  pano('fondo', 6.8, 9, 0, 2.4, 18.99 + 0.02, 'metal', 0x4a4f52);
}
