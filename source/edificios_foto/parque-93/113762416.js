export const medidas = { ancho: 20.0, fondo: 39.4, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa5654a, L2 = 0x965a42, L3 = 0xb06e52, LD = 0x7d4835;
  const NEG = 0x17181a, MARCO = 0x1f1d1c, BL = 0xdcdad4, GRIS = 0x8b8780;
  const ZG = 0.95, ZF = 0.1, ZV = 0.25, ZB = 34;
  const PB = 3.05, TOP = 14.8, TT = 14.6;
  // symmetric box about x = 10
  const par = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    caja(20 - x1, 20 - x0, y0, y1, z0, z1, m, c);
  };
  // thin diagonal bar in a z plane
  const barra = (xa, ya, xb, yb, z, g, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'metal', c);
  };
  const rombo = (cx, cy, w, h, z, g, c) => {
    barra(cx - w, cy, cx, cy + h, z, g, c);
    barra(cx, cy + h, cx + w, cy, z, g, c);
    barra(cx + w, cy, cx, cy - h, z, g, c);
    barra(cx, cy - h, cx - w, cy, z, g, c);
  };

  // ---------- GROUND FLOOR ----------
  caja(0, 20, 0, 3.3, 1.3, 39.4, 'ladrillo', L);
  techo(0.2, 19.8, 1.3, 39.2, 3.32, 'concreto', GRIS);
  // front layer, leaving entrance and garage recessed
  caja(0, 2.3, 0, PB, ZG, 1.3, 'ladrillo', L);
  caja(2.3, 3.9, 2.4, PB, ZG, 1.3, 'ladrillo', L);
  caja(3.9, 15.8, 0, PB, ZG, 1.3, 'ladrillo', L2);
  caja(15.8, 19.35, 2.85, PB, ZG, 1.3, 'ladrillo', L);
  caja(19.35, 20, 0, PB, ZG, 1.3, 'ladrillo', L);
  cuad([15.8, 2.85, ZG], [19.35, 2.85, ZG], [19.35, 2.85, 1.3], [15.8, 2.85, 1.3], 'liso', LD);
  cuad([2.3, 2.4, ZG], [3.9, 2.4, ZG], [3.9, 2.4, 1.3], [2.3, 2.4, 1.3], 'liso', LD);
  // terrace parapets
  par(0, 2.6, PB, 4.0, ZG, 1.2, 'ladrillo', L);
  par(0, 0.22, 3.3, 4.0, 1.2, 39.4, 'ladrillo', L);
  caja(0.22, 19.78, 3.3, 4.0, 39.18, 39.4, 'ladrillo', L);
  par(0, 2.6, 4.0, 4.06, ZG - 0.02, 1.22, 'ladrillo', L3);
  // soldier course over side ground floors
  par(0, 3.7, PB - 0.12, PB + 0.13, 0.91, ZG, 'ladrillo', L3);
  // terrace fences
  for (const a of [0.05, 17.4]) {
    baranda('frente', a, a + 2.55, 4.06, 1.08, { alto: 1.75, color: NEG, cada: 0.15 });
  }
  baranda('izq', 1.1, 18, 4.0, 0.1, { alto: 1.75, color: NEG, cada: 0.25 });
  baranda('der', 1.1, 18, 4.0, 19.9, { alto: 1.75, color: NEG, cada: 0.25 });

  // garage gate
  caja(15.8, 19.35, 0, 2.85, 1.2, 1.3, 'metal', 0x101113);
  for (const x of [15.8, 19.23]) caja(x, x + 0.12, 0, 2.85, 1.12, 1.2, 'metal', NEG);
  for (const y of [0, 0.3, 1.5, 2.4, 2.73]) caja(15.92, 19.23, y, y + (y === 0 ? 0.12 : 0.05), 1.14, 1.2, 'metal', 0x25272a);
  for (let i = 1; i < 14; i++) {
    const x = 15.92 + i * 3.31 / 14;
    pano('frente', x - 0.012, x + 0.012, 0.12, 2.73, 1.17, 'metal', 0x303236);
  }
  for (let i = 0; i < 7; i++) {
    const x = 15.92 + (i + 0.5) * 3.31 / 7;
    rombo(x, 0.92, 0.16, 0.4, 1.15, 0.025, 0x3a3c40);
    rombo(x, 1.98, 0.16, 0.3, 1.15, 0.025, 0x3a3c40);
    rombo(x, 2.59, 0.17, 0.09, 1.15, 0.022, 0x3a3c40);
  }
  // lamp, camera, plate
  caja(17.35, 17.55, 3.2, 3.33, 0.83, ZG, 'metal', NEG);
  caja(14.8, 15.0, 2.8, 2.9, 0.75, ZG, 'metal', 0xd0d0d0);
  aviso('frente', 18.8, 19.08, 3.2, 3.5, 0.9, '93', { fondo: 0xe3c04a, tinta: 0x1a1a1a });

  // pedestrian entrance
  caja(2.3, 3.9, 0, 2.4, 1.22, 1.3, 'metal', 0x2a211c);
  ventana('frente', 2.38, 3.08, 0.1, 2.32, 1.22, { vidrio: 0x5a4030, marco: 0x2a1c14, nx: 2, ny: 4 });
  ventana('frente', 3.12, 3.82, 0.1, 2.32, 1.22, { vidrio: 0x5a4030, marco: 0x2a1c14, nx: 2, ny: 4 });
  ventana('frente', 0.9, 1.65, 0.75, 2.35, ZG, { vidrio: 0x39434a, marco: MARCO, nx: 3, ny: 1 });

  // ---------- UPPER VOLUME ----------
  caja(2.6, 17.4, PB, 14.05, ZG, ZB, 'ladrillo', L);
  techo(2.85, 17.15, 1.2, ZB - 0.25, 14.07, 'concreto', GRIS);
  par(2.6, 4.8, 14.05, TT, ZG, 1.2, 'ladrillo', L);
  par(2.6, 2.85, 14.05, TT, 1.2, ZB, 'ladrillo', L);
  caja(2.85, 17.15, 14.05, TT, ZB - 0.25, ZB, 'ladrillo', L);
  par(2.57, 3.9, TT - 0.25, TT + 0.03, 0.91, 1.22, 'ladrillo', L3);

  // projecting central body: recessed window bays between piers
  caja(4.8, 15.2, PB, TOP, ZV, 1.2, 'ladrillo', L2);
  par(4.8, 7.0, PB, TOP, ZF, ZV, 'ladrillo', L);
  caja(9.75, 10.25, PB, TOP, ZF, ZV, 'ladrillo', L);
  par(7.0, 9.75, 13.85, TOP, ZF, ZV, 'ladrillo', L);
  par(7.0, 9.75, PB, 3.3, ZF, ZV, 'ladrillo', L);
  caja(4.8, 15.2, PB, PB + 0.25, 0.05, ZF, 'ladrillo', L3);
  caja(4.8, 15.2, TOP - 0.25, TOP + 0.04, 0.05, ZF, 'ladrillo', L3);
  caja(9.2, 10.8, TOP, TOP + 0.12, ZF, 1.2, 'ladrillo', L);
  // soffit of the overhang
  cuad([4.8, PB, 0.05], [15.2, PB, 0.05], [15.2, PB, ZG], [4.8, PB, ZG], 'ladrillo', LD);

  // serrated oblique corners, full height
  const N = 7, W = 0.98;
  for (let i = 0; i < N; i++) {
    const x0 = 15.2 + i * W / N, x1 = 15.2 + (i + 1) * W / N;
    const z = ZF + (i + 0.6) * 0.85 / N;
    par(x0, x1, PB, TOP - i * 0.025, z, 1.2, 'ladrillo', i % 2 ? L2 : L);
    par(x0, x1, PB, PB + 0.25, z - 0.03, z, 'ladrillo', L3);
    for (const s of [0, 1]) {
      const a = s ? 20 - x1 : x0, b = s ? 20 - x0 : x1;
      cuad([a, PB, z - 0.03], [b, PB, z - 0.03], [b, PB, ZG], [a, PB, ZG], 'ladrillo', LD);
    }
  }

  // corbelled brick brackets under the overhang
  const M = 12;
  for (let i = 0; i < M; i++) {
    const y0 = 1.5 + i * (PB - 1.5) / M, y1 = 1.5 + (i + 1) * (PB - 1.5) / M;
    const z = ZG - (i + 1) * 0.78 / M, xa = 12.9 - i * 0.018, xb = 15.05;
    par(xa, xb, y0, y1, z, ZG, 'ladrillo', i % 2 ? L2 : L);
    cuad([xa, y0, z], [xb, y0, z], [xb, y0, ZG], [xa, y0, ZG], 'ladrillo', LD);
    cuad([20 - xb, y0, z], [20 - xa, y0, z], [20 - xa, y0, ZG], [20 - xb, y0, ZG], 'ladrillo', LD);
  }

  // ---------- MAIN WINDOWS + WROUGHT IRON BALCONETS ----------
  const sills = [3.6, 6.3, 9.0, 11.7];
  const vid = [[0x9aa3a6, 0x4b5759], [0x8b9498, 0x55677a], [0x98a4ac, 0x9aa1a4], [0x5d6a74, 0x5a6670]];
  for (let n = 0; n < 4; n++) {
    const s = sills[n];
    for (let k = 0; k < 2; k++) {
      const a = k ? 10.3 : 7.05, b = a + 2.65;
      ventana('frente', a, b, s, s + 2.0, ZV, { vidrio: vid[n][k], marco: MARCO, grosor: 0.08, nx: 2, ny: 1 });
      // brick lintel and sill courses
      caja(a - 0.05, b + 0.05, s + 2.0, s + 2.22, ZV - 0.04, ZV, 'ladrillo', L3);
      caja(a - 0.05, b + 0.05, s - 0.12, s, ZV - 0.06, ZV, 'ladrillo', L3);
      const ra = a - 0.16, rb = b + 0.16, zr = -0.2;
      baranda('frente', ra, rb, s, zr, { alto: 0.95, color: NEG, cada: 0.13 });
      baranda('izq', zr, ZF, s, ra, { alto: 0.95, color: NEG, cada: 0.14 });
      baranda('der', zr, ZF, s, rb, { alto: 0.95, color: NEG, cada: 0.14 });
      caja(ra, rb, s - 0.02, s + 0.03, zr - 0.02, zr + 0.02, 'metal', NEG);
      caja(ra, rb, s + 0.7, s + 0.73, zr - 0.02, zr + 0.02, 'metal', NEG);
      for (const x of [ra, (ra + rb) / 2 - 0.02, rb - 0.04]) {
        caja(x, x + 0.04, s - 0.03, s + 0.02, zr, ZV, 'metal', NEG);
      }
      for (let q = 0; q < 8; q++) {
        const cx = ra + (q + 0.5) * (rb - ra) / 8;
        rombo(cx, s + 0.82, 0.13, 0.07, zr - 0.025, 0.02, NEG);
        if (q % 2) rombo(cx, s + 0.38, 0.1, 0.2, zr - 0.025, 0.02, NEG);
      }
    }
    // small windows of the set-back wings (upper three storeys)
    if (n > 0) {
      for (const a of [16.4, 2.85]) {
        ventana('frente', a, a + 0.75, s + 0.6, s + 1.5, ZG, { vidrio: 0x6a757c, marco: MARCO, grosor: 0.07 });
        caja(a - 0.04, a + 0.79, s + 1.5, s + 1.68, ZG - 0.03, ZG, 'ladrillo', L3);
      }
    }
  }
  aviso('frente', 12.05, 12.85, 5.0, 5.52, 0.17, 'SE VENDE', { fondo: 0xf2f2f2, tinta: 0xd0263a });

  // ---------- TOP: OBLIQUE CHIMNEYS ----------
  const H = 16.8, HB = 14.05;
  for (const s of [0, 1]) {
    const X = x => (s ? 20 - x : x);
    const P = [[14.75, 0.1], [15.3, 0.1], [16.18, 0.95], [16.18, 1.7], [14.75, 1.7]];
    for (let i = 0; i < 5; i++) {
      const p = P[i], q = P[(i + 1) % 5];
      const yb = i === 0 || i === 1 ? TOP - 0.2 : HB;
      cuad([X(p[0]), yb, p[1]], [X(q[0]), yb, q[1]], [X(q[0]), H, q[1]], [X(p[0]), H, p[1]], 'ladrillo', i === 1 ? L2 : L);
    }
    cuad([X(14.75), H, 0.1], [X(15.3), H, 0.1], [X(15.3), H, 1.7], [X(14.75), H, 1.7], 'ladrillo', L3);
    cuad([X(15.3), H, 0.1], [X(16.18), H, 0.95], [X(16.18), H, 1.7], [X(15.3), H, 1.7], 'ladrillo', L3);
  }

  // ---------- SIDES ----------
  // left: pale rendered bay with large windows, closed by a brick stack
  caja(2.5, 2.6, 3.3, 14.05, 2.4, 9.2, 'liso', BL);
  caja(2.1, 2.6, 3.3, 15.4, 9.2, 10.4, 'ladrillo', L);
  caja(2.5, 2.6, 3.3, 14.05, 19, 26, 'liso', BL);
  // right: slightly projecting lower brick bay
  caja(17.4, 17.6, 3.3, 12.6, 2.4, 9.2, 'ladrillo', L);
  caja(17.4, 17.9, 3.3, 15.4, 9.2, 10.4, 'ladrillo', L);
  caja(17.4, 17.6, 3.3, 12.6, 19, 26, 'ladrillo', L);
  const tramos = [[3.0, 5.6, 1], [6.2, 8.6, 1], [12, 13.4, 0], [15.4, 16.8, 0], [19.6, 22.2, 1], [22.9, 25.4, 1], [28, 29.4, 0], [31, 32.4, 0]];
  for (let n = 0; n < 4; n++) {
    const s = sills[n];
    for (const [a, b, g] of tramos) {
      const y0 = g ? s : s + 0.6, y1 = g && n === 3 ? 12.45 + 1.1 : s + 1.9;
      ventana('izq', a, b, y0, y1, g ? 2.5 : 2.6, { vidrio: 0x66737a, marco: MARCO, nx: g ? 2 : 1 });
      if (g) baranda('izq', a, b, s, 2.4, { alto: 0.9, color: NEG, cada: 0.2 });
      if (g) caja(2.38, 2.5, s - 0.06, s, a, b, 'metal', NEG);
      if (g && n === 3) continue;
      ventana('der', a, b, y0, y1, g ? 17.6 : 17.4, { vidrio: 0x66737a, marco: MARCO, nx: g ? 2 : 1 });
    }
  }

  // ---------- BACK ----------
  for (let n = 0; n < 4; n++) {
    const s = sills[n];
    for (const a of [3.5, 7.05, 10.3, 13.85]) {
      ventana('fondo', a, a + 2.65, s, s + 2.0, ZB, { vidrio: 0x66737a, marco: MARCO, nx: 2 });
      caja(a - 0.05, a + 2.7, s + 2.0, s + 2.2, ZB, ZB + 0.04, 'ladrillo', L3);
      caja(a - 0.05, a + 2.7, s - 0.1, s, ZB, ZB + 0.12, 'ladrillo', L3);
      baranda('fondo', a, a + 2.65, s, ZB + 0.1, { alto: 0.95, color: NEG, cada: 0.2 });
    }
    pano('fondo', 2.6, 17.4, s - 0.55, s - 0.35, ZB + 0.02, 'ladrillo', L3);
  }
  for (const a of [2.5, 7, 11.5, 16]) {
    ventana('fondo', a, a + 1.6, 1.0, 2.4, 39.33, { vidrio: 0x4d585e, marco: MARCO, nx: 2 });
  }

  // ---------- ROOF ----------
  caja(8, 12, 14.05, 16.3, 14, 19.5, 'ladrillo', L2);
  caja(7.85, 12.15, 16.3, 16.45, 13.85, 19.65, 'concreto', 0x9a958c);
  ventana('frente', 9.4, 10.6, 14.9, 15.8, 14, { vidrio: 0x5a6670, marco: MARCO, nx: 2 });
  caja(8.6, 9.5, 14.05, 16.1, 19.5, 19.55, 'metal', 0x55585a);
  for (const z of [6.5, 24.5]) {
    par(5.2, 7.0, 14.05, 14.4, z, z + 1.8, 'concreto', 0x9a958c);
    for (const x of [5.3, 13.1]) techo(x, x + 1.6, z + 0.1, z + 1.7, 14.42, 'vidrio', 0x8fa3ad);
  }
  par(4.2, 5.0, 14.05, 15.6, 28.5, 29.7, 'ladrillo', L);
}
