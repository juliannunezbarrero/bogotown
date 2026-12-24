export const medidas = { ancho: 14.5, fondo: 18, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06a48, BR2 = 0xa86243, GR = 0x85857d, GR2 = 0x74746d;
  const DK = 0x343b42, NG = 0x24272a, VERDE = 0x25332f;
  const VC = 0xb4bcb9, VO = 0x3c454a;
  const P = 0.65;        // main facade plane
  const R = P + 0.35;    // recessed plane of the window strips
  const B = 17.7;        // back plane
  const W = 9.0;         // tower width
  const H = 20.6;
  const top = i => 3.4 + 2.75 * i;
  const sill = i => top(i) - (i === 0 ? 2.0 : (i === 4 || i === 5) ? 1.7 : 1.5);
  const under = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- MASSING ----------
  caja(0, W, 0, H, R, B, 'ladrillo', BR);
  caja(5.1, W, H, 21.6, R, 6.5, 'ladrillo', BR);
  caja(W, 14.4, 0, H, 8, B, 'ladrillo', BR2);

  // brick skin in front of the recessed strips
  caja(0, 1.1, 0, H, P, R, 'ladrillo', BR);
  caja(1.1, 2.6, 0, sill(0), P, R, 'ladrillo', BR);
  caja(1.1, 2.6, top(6), H, P, R, 'ladrillo', BR);
  caja(2.6, 4.0, 0, H, P, R, 'ladrillo', BR);
  caja(4.0, 5.1, 0, sill(1), P, R, 'ladrillo', BR);
  caja(4.0, 5.1, 20.2, H, P, R, 'ladrillo', BR);
  caja(5.1, 6.2, 0, 21.6, P, R, 'ladrillo', BR);
  caja(7.9, W, 0, 21.6, P, R, 'ladrillo', BR);
  caja(6.2, 7.9, 0, sill(0), P, R, 'ladrillo', BR);
  caja(6.2, 7.9, top(1), 21.6, P, R, 'ladrillo', BR);

  // projecting brick pillar, hanging from the second storey up
  caja(2.65, 4.0, 3.75, 21.2, P - 0.6, R + 0.3, 'ladrillo', BR);
  under(2.65, 4.0, P - 0.6, P, 3.75, 'ladrillo', 0x8e5238);

  // grey plinth
  caja(0, W, 0, 0.45, P - 0.06, P, 'concreto', GR2);

  // ---------- LEFT WINDOW STRIP ----------
  for (let i = 0; i < 7; i++) {
    const y0 = sill(i), y1 = top(i);
    if (i > 0) caja(1.1, 2.6, top(i - 1), y0, P + 0.1, R, 'concreto', GR);
    caja(1.1, 1.24, y0, y1, P + 0.14, R, 'metal', NG);
    caja(2.38, 2.6, y0, y1, P + 0.14, R, 'metal', NG);
    ventana('frente', 1.24, 2.38, y0, y1, R - 0.08,
      {vidrio: i === 0 ? 0x4a4a46 : VC, marco: NG, grosor: 0.06});
    caja(1.24, 2.38, y0, y1, R - 0.07, R, 'liso', NG);
  }
  // blinds on the ground floor window
  for (let k = 0; k < 9; k++)
    caja(1.3, 2.32, 1.5 + k * 0.1, 1.53 + k * 0.1, R - 0.12, R - 0.07, 'metal', 0x5d5d58);

  // ---------- CENTRAL STRIP: window, grey panel, louvres ----------
  caja(4.0, 5.1, sill(1) - 0.07, sill(1), P - 0.06, R, 'concreto', GR);
  ventana('frente', 4.02, 5.08, sill(1), top(1), R - 0.06, {vidrio: VC, marco: NG, grosor: 0.06});
  caja(4.02, 5.08, sill(1), top(1), R - 0.05, R, 'liso', NG);
  caja(4.0, 5.1, top(1), 7.4, P + 0.1, R, 'concreto', GR);
  const louvre = (y0, y1) => {
    pano('frente', 4.0, 5.1, y0, y1, R - 0.02, 'vidrio', 0x2a3033);
    caja(4.0, 4.06, y0, y1, P + 0.08, R, 'metal', NG);
    caja(5.04, 5.1, y0, y1, P + 0.08, R, 'metal', NG);
    const n = Math.floor((y1 - y0) / 0.17);
    for (let k = 0; k < n; k++) {
      const y = y0 + 0.06 + k * 0.17;
      caja(4.06, 5.04, y, y + 0.06, P + 0.12, P + 0.24, 'metal', 0x4a4b49);
    }
    caja(4.06, 5.04, y0, y0 + 0.05, P + 0.12, R, 'metal', NG);
  };
  louvre(7.4, 9.75);
  louvre(9.75, sill(4) - 0.6);
  louvre(sill(4), sill(5) - 0.6);
  louvre(sill(5), 17.6);
  louvre(17.6, 20.2);

  // ---------- DARK STONE BALCONY BANDS ----------
  for (const i of [4, 5]) {
    const y = sill(i), zf = P - 0.78;
    caja(0.55, 5.75, y - 0.6, y, zf, R, 'concreto', DK);
    under(0.55, 5.75, zf, P, y - 0.6, 'concreto', 0x24292e);
    for (const [a, b] of [[0.6, 2.62], [4.03, 5.7]]) {
      for (const h of [0.28, 0.55])
        caja(a, b, y + h, y + h + 0.045, zf + 0.05, zf + 0.095, 'metal', NG);
      for (let k = 0; k < 3; k++) {
        const x = a + (b - a - 0.05) * k / 2;
        caja(x, x + 0.05, y, y + 0.58, zf + 0.05, zf + 0.1, 'metal', NG);
      }
    }
    for (const h of [0.28, 0.55])
      caja(0.6, 0.645, y + h, y + h + 0.045, zf + 0.05, P, 'metal', NG);
  }

  // ---------- RIGHT STRIP, TWO LOWER STOREYS ----------
  caja(6.2, 7.9, top(0), sill(1), P + 0.1, R, 'concreto', GR);
  for (let i = 0; i < 2; i++) {
    caja(7.68, 7.9, sill(i), top(i), P + 0.12, R, 'metal', NG);
    caja(6.2, 7.68, sill(i), top(i), R - 0.07, R, 'liso', NG);
    ventana('frente', 6.2, 7.68, sill(i), top(i), R - 0.08,
      {vidrio: i === 0 ? 0x85857f : 0x98a39c, marco: NG, grosor: 0.06});
  }
  // curtain folds
  for (let k = 0; k < 12; k++)
    caja(6.31 + k * 0.11, 6.34 + k * 0.11, sill(0) + 0.06, top(0) - 0.06, R - 0.11, R - 0.07, 'liso', 0x9b9a93);
  caja(6.15, 7.95, sill(0) - 0.06, sill(0), P - 0.05, R, 'concreto', GR);
  caja(1.05, 2.65, sill(0) - 0.06, sill(0), P - 0.05, R, 'concreto', GR);

  // ---------- PROJECTING BAY (storeys 3 to 7) ----------
  const bx0 = 5.8, bx1 = 8.4, zf = P - 1.0;
  const wx0 = 6.4, wx1 = 7.95;
  const yB = 6.3, yD0 = 9.35, yD1 = 17.65, yT = 20.95;
  caja(bx0, bx1, yB, yT, zf + 0.12, P, 'concreto', GR);
  under(bx0, bx1, zf, P, yB, 'concreto', 0x6a6a64);
  // front relief: jambs and spandrels, grey below and above, dark in the middle
  const relief = (y0, y1, floors, x0, x1, z, m) => {
    caja(x0, wx0, y0, y1, z, zf + 0.12, 'concreto', m);
    caja(wx1, x1, y0, y1, z, zf + 0.12, 'concreto', m);
    let y = y0;
    for (const i of floors) {
      caja(wx0, wx1, y, sill(i), z, zf + 0.12, 'concreto', m);
      y = top(i);
    }
    caja(wx0, wx1, y, y1, z, zf + 0.12, 'concreto', m);
  };
  relief(yB, yD0, [2], bx0, bx1, zf, GR);
  relief(yD1, yT, [6], bx0, bx1, zf, GR);
  // dark stone casing
  const dx0 = bx0 - 0.1, dx1 = bx1 + 0.1, dz = zf - 0.12;
  caja(dx0, bx0, yD0, yD1, zf + 0.12, P, 'concreto', DK);
  caja(bx1, dx1, yD0, yD1, zf + 0.12, P, 'concreto', DK);
  relief(yD0, yD1, [3, 4, 5], dx0, dx1, dz, DK);
  under(dx0, dx1, dz, P, yD0, 'concreto', 0x24292e);
  techo(dx0, dx1, dz, P, yD1, 'concreto', DK);
  for (let i = 2; i < 7; i++) {
    const dark = i > 2 && i < 6;
    ventana('frente', wx0, wx1 - 0.14, sill(i), top(i), zf + 0.11, {vidrio: VC, marco: NG, grosor: 0.06});
    caja(wx1 - 0.14, wx1, sill(i), top(i), zf + 0.03, zf + 0.12, 'metal', NG);
    if (dark)
      caja(wx0, wx1, sill(i) + 0.28, sill(i) + 0.32, zf - 0.03, zf + 0.01, 'metal', NG);
    // narrow side lights
    ventana('izq', zf + 0.25, P - 0.12, sill(i) - 0.1, top(i), dark ? dx0 : bx0, {vidrio: 0xa9b2b0, marco: NG, grosor: 0.05});
    if (dark)
      caja(dx0 - 0.12, dx0, sill(i) - 0.55, sill(i) - 0.12, zf + 0.1, P, 'concreto', DK);
  }

  // ---------- GROUND FLOOR DETAILS ----------
  // ventilation grille
  caja(1.1, 2.6, 0, 0.14, P - 0.35, P, 'concreto', GR2);
  caja(1.2, 2.5, 0.14, 0.75, P - 0.12, P, 'metal', 0x55544f);
  for (let k = 0; k < 6; k++)
    caja(1.2, 2.5, 0.18 + k * 0.095, 0.22 + k * 0.095, P - 0.2, P - 0.12, 'metal', 0x8a8880);
  // floodlight and camera
  caja(3.1, 3.4, 0, 0.22, P - 0.3, P - 0.06, 'metal', NG);
  caja(3.55, 3.7, 3.58, 3.75, P - 0.25, P - 0.1, 'metal', 0xd5d5d0);
  // restaurant poster
  caja(8.05, 8.9, 0.95, 3.1, P - 0.05, P, 'liso', 0x17171a);
  aviso('frente', 8.12, 8.83, 1.95, 2.65, P - 0.06, 'Sabor', {fondo: 0x17171a, tinta: 0xd9b45a});
  pano('frente', 8.2, 8.75, 1.62, 1.72, P - 0.06, 'liso', 0xc99a45);
  pano('frente', 8.3, 8.65, 1.25, 1.31, P - 0.06, 'liso', 0xb8b4a8);

  // ---------- HOTEL ENTRANCE ----------
  caja(W, 14.4, 0, 4.5, 2.4, 8, 'concreto', VERDE);
  caja(W, 14.4, 3.5, 4.6, 1.0, 2.4, 'concreto', VERDE);
  under(W, 14.4, 1.0, 2.4, 3.5, 'liso', 0x3a3d3b);
  caja(W, 9.5, 0, 3.5, 1.0, 2.4, 'concreto', VERDE);
  caja(13.9, 14.4, 0, 3.5, 1.0, 2.4, 'concreto', VERDE);
  for (let k = 1; k < 5; k++)
    caja(W + k * 1.08, W + k * 1.08 + 0.02, 3.5, 4.6, 0.985, 1.0, 'liso', 0x17211e);
  caja(9.5, 13.9, 0, 0.15, 1.0, 2.4, 'concreto', 0xa29e94);
  caja(9.5, 13.9, 0.15, 0.3, 1.5, 2.4, 'concreto', 0xa29e94);
  ventana('frente', 9.5, 11.0, 0.3, 3.4, 2.38, {vidrio: VO, marco: NG, nx: 1, ny: 1});
  ventana('frente', 11.0, 12.6, 0.3, 2.6, 2.38, {vidrio: 0x2d3538, marco: 0x8b8d8c, nx: 2, ny: 1});
  ventana('frente', 11.0, 12.6, 2.6, 3.4, 2.38, {vidrio: VO, marco: NG, nx: 2, ny: 1});
  ventana('frente', 12.6, 13.9, 0.3, 3.4, 2.38, {vidrio: VO, marco: NG, nx: 1, ny: 1});
  caja(11.7, 11.74, 1.0, 1.8, 2.24, 2.38, 'metal', 0xc0c0bc);
  caja(11.86, 11.9, 1.0, 1.8, 2.24, 2.38, 'metal', 0xc0c0bc);

  // barrel canopy over the entrance
  const cx = 12.1, cr = 2.0, cy = 2.95, rise = 0.85, z0 = -1.3, z1 = 1.05, N = 12;
  const pt = k => {
    const a = Math.PI * k / N;
    return [cx - cr * Math.cos(a), cy + rise * Math.sin(a)];
  };
  for (let k = 0; k < N; k++) {
    const [xa, ya] = pt(k), [xb, yb] = pt(k + 1);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', 0xb3b2aa);
    cuad([xa, ya - 0.12, z0], [xb, yb - 0.12, z0], [xb, yb, z0], [xa, ya, z0], 'metal', 0x6f706c);
  }
  caja(cx - cr - 0.05, cx - cr + 0.05, cy - 0.12, cy + 0.04, z0, 2.4, 'metal', 0x5c5d5a);
  caja(cx + cr - 0.05, cx + cr + 0.05, cy - 0.12, cy + 0.04, z0, 1.05, 'metal', 0x5c5d5a);
  caja(cx - cr, cx + cr, cy - 0.1, cy, z0, z0 + 0.08, 'metal', 0x5c5d5a);
  caja(cx - cr, cx + cr, cy - 0.1, cy, 0.95, 1.05, 'metal', 0x5c5d5a);

  // flagpoles and draped flags
  const flag = (x, cols) => {
    caja(x, x + 0.06, 4.55, 8.3, 1.25, 1.31, 'metal', 0x3a3a3a);
    const n = cols.length, w = 0.75;
    let t = 0;
    for (let k = 0; k < n; k++) {
      const u = t + cols[k][1];
      cuad([x + 0.03, 8.2 - t * 1.3, 1.28], [x + w, 7.6 - t * 1.3, 1.12],
           [x + w, 7.6 - u * 1.3, 1.12], [x + 0.03, 8.2 - u * 1.3, 1.28], 'liso', cols[k][0]);
      t = u;
    }
  };
  flag(9.5, [[0x6d7a35, 0.5], [0xa8872e, 0.5]]);
  flag(10.6, [[0xe3bd2c, 0.5], [0x27418f, 0.25], [0xb92c33, 0.25]]);
  flag(12.4, [[0xe6c52f, 0.5], [0xc22f3a, 0.5]]);

  // ---------- SET-BACK WING BEHIND THE ENTRANCE ----------
  caja(11.2, 12.7, 4.5, 20.1, 7.9, 8, 'concreto', GR);
  for (let i = 1; i < 7; i++) {
    const y1 = top(i), y0 = i === 1 ? 4.75 : y1 - 1.5;
    ventana('frente', 11.4, 12.5, y0, y1, 7.9, {vidrio: 0x7d8a90, marco: NG, nx: 2, ny: 1});
    ventana('frente', 9.3, 10.1, y0, y1, 8, {vidrio: VC, marco: NG});
    if (i === 4 || i === 5) {
      caja(11.1, 12.8, y0 - 0.45, y0, 7.45, 8, 'concreto', DK);
      under(11.1, 12.8, 7.45, 7.9, y0 - 0.45, 'concreto', 0x24292e);
      baranda('frente', 11.15, 12.75, y0, 7.5, {alto: 0.6, color: NG, cada: 0.2});
    }
  }
  // small windows on the tower side, facing the entrance court
  for (let i = 2; i < 7; i++)
    ventana('der', 5.6, 6.6, sill(i), top(i), W, {vidrio: 0x87928f, marco: NG});

  // ---------- BACK FACADE ----------
  for (let i = 0; i < 7; i++) {
    for (const x of [1.2, 4.0, 6.8, 10.0, 12.4]) {
      ventana('fondo', x, x + 1.4, top(i) - 1.5, top(i), B, {vidrio: 0x86929a, marco: NG, nx: 2, ny: 1});
      pano('fondo', x, x + 1.4, top(i) - 2.4, top(i) - 1.56, B + 0.02, 'concreto', GR);
    }
  }
  pano('fondo', 0, 14.4, 0, 0.45, B + 0.02, 'concreto', GR2);

  // ---------- ROOF ----------
  const RF = 0x77746d;
  techo(0.2, 5.1, R + 0.3, B - 0.2, H + 0.02, 'concreto', RF);
  techo(5.1, 14.2, 8.2, B - 0.2, H + 0.02, 'concreto', RF);
  techo(5.3, W - 0.2, R + 0.2, 6.3, 21.62, 'concreto', RF);
  // parapets
  caja(0, 0.2, H, H + 0.4, 3.5, B, 'ladrillo', BR);
  caja(0.2, 14.4, H, H + 0.4, B - 0.2, B, 'ladrillo', BR);
  caja(14.2, 14.4, H, H + 0.4, 8, B - 0.2, 'ladrillo', BR);
  caja(W, 14.2, H, H + 0.4, 8, 8.2, 'ladrillo', BR);
  caja(W - 0.2, W, H, H + 0.4, 6.5, 8.2, 'ladrillo', BR);
  // stair and lift housing, equipment
  caja(4.6, 8.4, H, 22.7, 10, 14.2, 'ladrillo', BR2);
  caja(4.5, 8.5, 22.7, 22.8, 9.9, 14.3, 'concreto', GR);
  caja(5.2, 6.1, H, 22.5, 9.97, 10, 'metal', 0x55585a);
  caja(10.6, 12.0, H, 21.6, 11, 12.3, 'metal', 0x9a9c9a);
  caja(1.6, 2.6, H, 21.4, 9, 10, 'metal', 0x9a9c9a);
}
