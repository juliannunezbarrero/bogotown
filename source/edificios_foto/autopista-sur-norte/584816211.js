export const medidas = { ancho: 26.5, fondo: 18.0, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x8d543e, FASCIA = 0x74403a, SOFFIT = 0x6b4a3e;
  const FRAME = 0x2b2826, DARK = 0x35322f, RAIL = 0x3c4650, ROOF = 0x8b857c;
  const W = 22.2;          // main block is symmetric about W / 2
  const ZW = 2.2;          // recessed wall plane
  const Y0 = 2.7, H = 2.7; // underside of first floor, storey height
  const mir = (pts) => pts.map(p => [W - p[0], p[1]]).reverse();

  // Extrudes a plan polyline between y0 and y1, closed back to the wall plane
  function extr(pts, y0, y1, mat, col, cap, zb = ZW) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
      if (cap) {
        cuad([ax, y1, az], [bx, y1, bz], [bx, y1, zb], [ax, y1, zb], mat, col);
        cuad([ax, y0, az], [bx, y0, bz], [bx, y0, zb], [ax, y0, zb], 'liso', SOFFIT);
      }
    }
    const a = pts[0], b = pts[pts.length - 1];
    if (a[1] < zb) cuad([a[0], y0, a[1]], [a[0], y0, zb], [a[0], y1, zb], [a[0], y1, a[1]], mat, col);
    if (b[1] < zb) cuad([b[0], y0, b[1]], [b[0], y0, zb], [b[0], y1, zb], [b[0], y1, b[1]], mat, col);
  }

  // Oblique window pane with frame; points run left to right
  function oblicua(p, q, y0, y1, glass, n, transom) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L * 0.04, oz = -dx / L * 0.04;
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'vidrio', glass);
    const bar = (t0, t1, h0, h1) => {
      const ax = p[0] + dx * t0 + ox, az = p[1] + dz * t0 + oz;
      const bx = p[0] + dx * t1 + ox, bz = p[1] + dz * t1 + oz;
      cuad([ax, h0, az], [bx, h0, bz], [bx, h1, bz], [ax, h1, az], 'metal', FRAME);
    };
    const g = 0.07 / L;
    bar(0, 1, y0, y0 + 0.07);
    bar(0, 1, y1 - 0.07, y1);
    if (transom) bar(0, 1, y0 + transom, y0 + transom + 0.06);
    for (let i = 0; i <= n; i++) {
      const t = (1 - g) * i / n;
      bar(t, t + g, y0, y1);
    }
  }

  // Complete chamfered bay window: pts = back left, front left, front right, back right
  function mirador(pts, y0, y1, glass, nx, transom) {
    oblicua(pts[0], pts[1], y0, y1, glass, 1, transom);
    ventana('frente', pts[1][0], pts[2][0], y0, y1, pts[1][1], { vidrio: glass, marco: FRAME, nx: nx, ny: 1 });
    if (transom) caja(pts[1][0], pts[2][0], y0 + transom, y0 + transom + 0.06, pts[1][1] - 0.05, pts[1][1] + 0.01, 'metal', FRAME);
    oblicua(pts[2], pts[3], y0, y1, glass, 1, transom);
  }

  // ---------- Massing ----------
  // semi-basement, set back under the brick volume
  caja(0.4, 7.7, 0, Y0, 2.35, 14.1, 'concreto', 0x5b554e);
  caja(7.7, 21.9, 0, Y0, 2.35, 17.6, 'concreto', 0x5b554e);
  caja(21.9, 26.1, 0, Y0, 2.35, 11.7, 'concreto', 0x5b554e);
  // main block, following the notch at the back left
  caja(0.1, 7.65, Y0, 11.5, ZW, 14.4, 'ladrillo', BR);
  caja(7.65, 22.1, Y0, 11.5, ZW, 17.9, 'ladrillo', BR);
  techo(0.1, 7.65, ZW, 14.4, 11.52, 'concreto', ROOF);
  techo(7.65, 22.1, ZW, 17.9, 11.52, 'concreto', ROOF);
  // corner piers
  caja(0.1, 1.0, Y0, 10.8, 1.7, ZW, 'ladrillo', BR);
  caja(21.2, 22.1, Y0, 10.8, 1.7, ZW, 'ladrillo', BR);
  // supports down to the ground
  for (const x of [0.25, 4.75, 8.4, 13.4, 17.05, 21.45]) {
    caja(x, x + 0.4, 0, Y0, 1.85, 2.4, 'ladrillo', BR2);
  }
  // garage gates and entrance, behind the fence
  pano('frente', 1.4, 4.2, 0.05, 2.3, 2.32, 'metal', 0x3a3a3a);
  pano('frente', 14.4, 16.6, 0.05, 2.3, 2.32, 'metal', 0x3a3a3a);
  ventana('frente', 10.0, 12.2, 0.05, 2.4, 2.33, { vidrio: 0x2a2f33, marco: FRAME, nx: 3 });

  // ---------- Undulating front bands ----------
  const bandL = [[1.0, 1.7], [1.5, 1.05], [4.6, 1.05], [5.7, 0.65], [7.8, 0.65], [8.4, 1.6], [8.9, 1.6], [9.5, 1.1]];
  const band = bandL.concat(mir(bandL));
  const roofL = [[0.1, 1.7], [1.0, 1.7], [1.5, 1.05], [4.6, 1.05], [5.7, 0.65], [7.8, 0.65], [8.3, 1.0]];
  const roofR = mir(roofL);
  roofR[roofR.length - 1] = [22.1, 1.7];
  const roof = roofL.concat(roofR);
  const centro = [[8.95, ZW], [9.5, 1.12], [12.7, 1.12], [13.25, ZW]];

  const bayA = [[1.02, 1.74], [1.45, 1.25], [4.1, 1.25], [4.5, ZW]];
  const bayB = [[5.3, ZW], [5.95, 0.85], [7.6, 0.85], [8.1, ZW]];
  const bayC = [[9.05, ZW], [9.6, 1.25], [12.6, 1.25], [13.15, ZW]];
  const bayD = mir(bayB), bayE = mir(bayA);

  for (let f = 0; f < 3; f++) {
    const b = Y0 + f * H, s = b + 0.8, t = b + H;
    extr(band, b, s - 0.2, 'ladrillo', BR, true);
    extr(band, s - 0.2, s, 'ladrillo', BR2, true);
    const g = f === 0 ? 0x33363b : 0x77727a;
    const g2 = f === 0 ? 0x2c3035 : 0x625f69;
    mirador(bayA, s, t, g, 2, 0.5);
    mirador(bayB, s, t, g2, 1, 0.5);
    mirador(bayD, s, t, g2, 1, 0.5);
    mirador(bayE, s, t, g, 2, 0.5);
    // centre bay: high brick sill and a shorter strip window
    extr(centro, s, s + 0.45, 'ladrillo', BR, false);
    extr(centro, s + 0.45, s + 0.62, 'ladrillo', BR2, true);
    mirador(bayC, s + 0.62, t, 0x4b5359, 4, 0);
  }

  // security grilles in the first-floor recesses
  for (const r of [[8.15, 9.0], [13.2, 14.05], [4.55, 5.25], [16.95, 17.65]]) {
    baranda('frente', r[0], r[1], 3.5, 1.72, { alto: 1.8, color: DARK, cada: 0.14 });
  }

  // ---------- Top of the building ----------
  extr(roof, 10.8, 11.2, 'ladrillo', FASCIA, true);
  extr(roof, 11.2, 11.95, 'ladrillo', BR, true);
  extr(roof, 11.95, 12.1, 'ladrillo', BR2, true);
  // front parapet inner face
  caja(0.1, 22.1, 11.5, 12.1, ZW - 0.05, ZW + 0.1, 'ladrillo', BR);
  // side and back parapets
  caja(0.1, 0.3, 11.5, 12.1, ZW, 14.4, 'ladrillo', BR);
  caja(21.9, 22.1, 11.5, 12.1, ZW, 17.9, 'ladrillo', BR);
  caja(0.1, 7.85, 11.5, 12.1, 14.2, 14.4, 'ladrillo', BR);
  caja(7.65, 7.85, 11.5, 12.1, 14.4, 17.9, 'ladrillo', BR);
  caja(7.65, 22.1, 11.5, 12.1, 17.7, 17.9, 'ladrillo', BR);
  // double tube handrail following the parapet
  for (let i = 0; i < roof.length - 1; i++) {
    const [ax, az0] = roof[i], [bx, bz0] = roof[i + 1];
    const az = az0 + 0.15, bz = bz0 + 0.15;
    for (const y of [12.24, 12.4]) {
      cuad([ax, y, az], [bx, y, bz], [bx, y + 0.05, bz], [ax, y + 0.05, az], 'metal', RAIL);
      cuad([ax, y + 0.05, az], [bx, y + 0.05, bz], [bx, y + 0.05, bz + 0.05], [ax, y + 0.05, az + 0.05], 'metal', RAIL);
    }
    const n = Math.max(1, Math.round(Math.abs(bx - ax) / 1.4));
    for (let k = 0; k < n; k++) {
      const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
      caja(x, x + 0.04, 12.08, 12.44, z, z + 0.04, 'metal', RAIL);
    }
  }
  baranda('izq', 1.9, 14.3, 12.1, 0.2, { alto: 0.35, color: RAIL, cada: 1.4 });
  baranda('der', 1.9, 17.8, 12.1, 22.0, { alto: 0.35, color: RAIL, cada: 1.4 });
  // spiked divider between the two roof terraces
  caja(10.0, 10.08, 11.5, 13.5, 1.75, 1.83, 'metal', DARK);
  caja(10.0, 10.08, 11.5, 13.5, 4.6, 4.68, 'metal', DARK);
  caja(10.01, 10.07, 12.25, 12.31, 1.75, 4.68, 'metal', DARK);
  caja(10.01, 10.07, 13.1, 13.16, 1.75, 4.68, 'metal', DARK);
  for (let i = 0; i < 16; i++) {
    const z = 1.92 + i * 0.17;
    caja(10.025, 10.055, 12.25, 13.5, z, z + 0.03, 'metal', DARK);
  }
  // stair and lift housing, set back and not visible from the street
  caja(9.2, 13.0, 11.5, 13.5, 8.5, 12.5, 'ladrillo', BR);
  caja(9.1, 13.1, 13.45, 13.6, 8.4, 12.6, 'concreto', ROOF);
  pano('frente', 10.6, 11.5, 11.55, 13.2, 8.48, 'metal', 0x4a4a48);

  // ---------- Low annex on the right ----------
  caja(22.1, 26.4, Y0, 6.1, 1.78, 12.0, 'ladrillo', BR);
  caja(22.1, 26.42, 6.1, 6.3, 1.74, 12.02, 'ladrillo', BR2);
  techo(22.3, 26.2, 2.0, 11.8, 6.32, 'concreto', ROOF);
  caja(22.1, 26.41, Y0, 2.9, 1.75, 1.8, 'ladrillo', BR2);
  ventana('frente', 22.35, 25.0, 3.95, 5.4, 1.78, { vidrio: 0x77807d, marco: FRAME, nx: 2 });
  ventana('frente', 25.0, 25.95, 3.95, 5.4, 1.78, { vidrio: 0x77807d, marco: FRAME });
  caja(22.3, 26.0, 3.8, 3.95, 1.74, 1.8, 'ladrillo', BR2);
  baranda('frente', 22.15, 26.35, 6.3, 1.9, { alto: 0.55, color: DARK, cada: 0.2 });
  baranda('der', 1.9, 11.9, 6.3, 26.3, { alto: 0.55, color: DARK, cada: 0.3 });
  ventana('fondo', 23.0, 25.5, 3.9, 5.4, 12.0, { vidrio: 0x4b5359, marco: FRAME, nx: 3 });

  // ---------- Sides and back ----------
  for (let f = 0; f < 3; f++) {
    const s = Y0 + f * H + 0.8, t = s + 1.9;
    const g = f === 0 ? 0x33363b : 0x6d6a72;
    for (const z of [2.5, 6.4, 10.3]) {
      ventana('izq', z, z + 2.6, s, t, 0.1, { vidrio: g, marco: FRAME, nx: 2 });
    }
    pano('izq', 1.7, 14.4, s - 0.2, s, 0.08, 'ladrillo', BR2);
    for (const x of [1.0, 4.4]) {
      ventana('fondo', x, x + 2.2, s + 0.2, t, 14.4, { vidrio: g, marco: FRAME, nx: 2 });
    }
    for (const x of [8.6, 12.0, 15.4, 18.8]) {
      ventana('fondo', x, x + 2.3, s + 0.2, t, 17.9, { vidrio: g, marco: FRAME, nx: 2 });
    }
    // mostly blank party wall, small service windows towards the rear
    if (f > 0) {
      for (const z of [8.0, 13.5]) {
        ventana('der', z, z + 1.1, s + 0.6, t - 0.1, 22.1, { vidrio: 0x4b5359, marco: FRAME });
      }
    }
  }

  // ---------- Signs ----------
  aviso('frente', 18.35, 19.35, 4.35, 5.05, 1.18, 'VENDE 300 4296595', { fondo: 0xe3bd45, tinta: 0x8a2a20 });
  aviso('frente', 19.85, 20.6, 4.5, 5.05, 1.18, 'PADS VENDE', { fondo: 0xb5302c, tinta: 0xffffff });
  pano('frente', 0.25, 0.85, 3.55, 3.8, 1.68, 'liso', 0x2f6b4c);

  // ---------- Street enclosure: brick plinth and iron fence ----------
  caja(0.1, 26.4, 0, 0.8, 0.14, 0.36, 'ladrillo', BR);
  caja(0.1, 26.4, 0.8, 0.92, 0.12, 0.38, 'ladrillo', BR2);
  baranda('frente', 0.12, 26.38, 0.92, 0.25, { alto: 1.7, color: DARK, cada: 0.17 });
  caja(0.1, 26.4, 1.08, 1.13, 0.22, 0.28, 'metal', DARK);
  for (let i = 0; i <= 10; i++) {
    const x = 0.12 + i * 2.62;
    caja(x, x + 0.07, 0.9, 2.7, 0.21, 0.28, 'metal', DARK);
  }
  caja(26.2, 26.4, 0, 0.92, 0.36, 2.4, 'ladrillo', BR);
  baranda('der', 0.3, 1.74, 0.92, 26.3, { alto: 1.7, color: DARK, cada: 0.17 });
  caja(0.1, 0.3, 0, 0.92, 0.36, 2.4, 'ladrillo', BR);
  baranda('izq', 0.3, 1.8, 0.92, 0.2, { alto: 1.7, color: DARK, cada: 0.17 });
}
