export const medidas = { ancho: 26.9, fondo: 48.4, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.9, BR = 0xc2946a, BR2 = 0xb88a62, COP = 0xb57f56, SOF = 0xb3a898;
  const DARK = 0x24211f, GL = 0x59636a, GLD = 0x2c3135, ROOF = 0x8d8479;
  const Y0 = 2.5, PISO = 2.8, N = 6, TOP = 20.1, RT = 19.6, ZB = 48.3;
  const f = i => 2.75 + i * PISO;
  const soffit = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  const win = (cara, a0, a1, y0, y1, p, nx, v) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: v, marco: DARK, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });

  // ---------- Main volumes ----------
  caja(0, W, 0, RT, 1, 20, 'ladrillo', BR);
  caja(8, 19, 0, RT, 20, 27, 'ladrillo', BR2);
  caja(0, W, 0, RT, 27, ZB, 'ladrillo', BR2);
  techo(0.2, W - 0.2, 1, 19.8, RT + 0.02, 'concreto', ROOF);
  techo(8.2, 18.8, 19.8, 27.2, RT + 0.02, 'concreto', ROOF);
  techo(0.2, W - 0.2, 27.2, ZB - 0.2, RT + 0.02, 'concreto', ROOF);

  // Roof parapets
  caja(0, 0.2, RT, TOP, 1, 20, 'ladrillo', BR2);
  caja(W - 0.2, W, RT, TOP, 1, 20, 'ladrillo', BR2);
  caja(0.2, 8, RT, TOP, 19.8, 20, 'ladrillo', BR2);
  caja(19, W - 0.2, RT, TOP, 19.8, 20, 'ladrillo', BR2);
  caja(8, 8.2, RT, TOP, 20, 27, 'ladrillo', BR2);
  caja(18.8, 19, RT, TOP, 20, 27, 'ladrillo', BR2);
  caja(0, 8, RT, TOP, 27, 27.2, 'ladrillo', BR2);
  caja(19, W, RT, TOP, 27, 27.2, 'ladrillo', BR2);
  caja(0, 0.2, RT, TOP, 27.2, ZB, 'ladrillo', BR2);
  caja(W - 0.2, W, RT, TOP, 27.2, ZB, 'ladrillo', BR2);
  caja(0.2, W - 0.2, RT, TOP, ZB - 0.2, ZB, 'ladrillo', BR2);

  // ---------- Front layer, overhanging the ground floor ----------
  const muros = [[0, 4.6], [7.6, 10.3], [13.6, 18.2], [21.2, W]];
  for (const [a, b] of muros) {
    caja(a, b, Y0, TOP, 0, 1, 'ladrillo', BR);
    soffit(a, b, Y0, 0, 1, SOF);
    caja(a, b, TOP, TOP + 0.08, 0, 0.3, 'ladrillo', COP);
  }
  // Soldier course along the bottom edge
  pano('frente', 0, 4.1, Y0, Y0 + 0.24, -0.012, 'ladrillo', COP);
  pano('frente', 7.6, 18.2, Y0, Y0 + 0.24, -0.012, 'ladrillo', COP);
  pano('frente', 21.7, W, Y0, Y0 + 0.24, -0.012, 'ladrillo', COP);

  // ---------- Balcony stacks ----------
  const ZF = -0.9, ZI = -0.72;
  const balcones = [
    { r0: 4.6, r1: 7.6, p0: 4.1, p1: 7.6, desde: 0, g0: 4.7, g1: 7.0 },
    { r0: 10.3, r1: 13.6, p0: 10.3, p1: 14.0, desde: 1, g0: 11.2, g1: 13.5 },
    { r0: 18.2, r1: 21.2, p0: 18.2, p1: 21.7, desde: 0, g0: 18.8, g1: 21.1 }
  ];
  balcones.forEach((b, k) => {
    for (let i = b.desde; i < N; i++) {
      const y = f(i), yb = y - 0.25, yp = y + 1.05;
      caja(b.p0, b.p1, yb, y, ZI, 0, 'concreto', SOF);
      caja(b.r0, b.r1, yb, y, 0, 1, 'concreto', SOF);
      soffit(b.p0, b.p1, yb, ZF, 0, SOF);
      soffit(b.r0, b.r1, yb, 0, 1, SOF);
      caja(b.p0, b.p1, yb, yp, ZF, ZI, 'ladrillo', BR);
      caja(b.p0, b.p0 + 0.18, yb, yp, ZI, 0, 'ladrillo', BR);
      caja(b.p1 - 0.18, b.p1, yb, yp, ZI, 0, 'ladrillo', BR);
      pano('frente', b.p0, b.p1, yp - 0.22, yp, ZF - 0.012, 'ladrillo', COP);
      pano('frente', b.p0, b.p1, yb, yb + 0.22, ZF - 0.012, 'ladrillo', COP);
      // Small spotlights on the parapet
      for (const t of [0.2, 0.8]) {
        const x = b.p0 + (b.p1 - b.p0) * t;
        caja(x - 0.07, x + 0.07, y + 0.3, y + 0.43, ZF - 0.16, ZF, 'metal', 0x4a4038);
      }
      if (k === 2 && i === 0) {
        // Glazed bay on the first level
        const yt = y + 2.55;
        caja(b.p0 + 0.05, b.p1 - 0.05, yp, yt, ZF + 0.06, 0, 'vidrio', GLD);
        win('frente', b.p0 + 0.05, b.p1 - 0.05, yp, yt, ZF + 0.06, 4, GLD);
        win('der', ZF + 0.06, 0, yp, yt, b.p1 - 0.05, 1, GLD);
        win('izq', ZF + 0.06, 0, yp, yt, b.p0 + 0.05, 1, GLD);
      } else {
        win('frente', b.g0, b.g1, y + 0.04, y + 2.3, 1, 3, i % 2 ? GLD : 0x3b4246);
      }
      if ((k === 2 && (i === 3 || i === 5)) || (k === 0 && i === 4)) {
        baranda('frente', b.p0 + 0.05, b.p1 - 0.05, yp, ZF + 0.09, { alto: 0.2, color: DARK, cada: 0.9 });
      }
    }
    // Header and projecting roof over the top balcony
    const yh = f(5) + 2.55;
    caja(b.r0, b.r1, yh, TOP, 0, 1, 'ladrillo', BR);
    soffit(b.r0, b.r1, yh, 0, 1, SOF);
    caja(b.p0, b.p1, yh, yh + 0.38, ZF, 0, 'ladrillo', BR);
    soffit(b.p0, b.p1, yh, ZF, 0, SOF);
    caja(b.p0, b.p1, yh + 0.38, yh + 0.5, ZF, 0, 'metal', 0x4d6655);
  });

  // Middle bay, first level: flat wall with a wide window
  caja(10.3, 13.6, Y0, f(1) - 0.25, 0, 1, 'ladrillo', BR);
  soffit(10.3, 13.6, Y0, 0, 1, SOF);
  win('frente', 10.5, 13.5, f(0) + 0.95, f(0) + 2.4, 0, 4, GLD);

  // ---------- Windows on the facade plane ----------
  for (let i = 0; i < N; i++) {
    const a = f(i) + 0.92, b = f(i) + 2.4;
    const v = i % 3 === 0 ? GLD : (i % 3 === 1 ? 0x8b949a : GL);
    win('frente', 0.75, 2.2, a, b, 0, 2, v);
    win('frente', 3.25, 4.5, a, b, 0, 2, GL);
    win('frente', 9.3, 9.95, a + 0.25, b, 0, 1, GLD);
    win('frente', 14.9, 16.4, a, b, 0, 2, i === 0 ? GLD : 0x7f8a91);
    win('frente', 21.3, 22.5, a, b, 0, 2, i === 0 ? GLD : 0x8b949a);
    win('frente', 24.2, 25.7, a, b, 0, 2, i % 2 ? GL : 0x7f8a91);
  }

  // Sign with the building name, above the entrance
  aviso('frente', 10.9, 13.3, 2.8, 3.5, -0.03, 'BALCONES DE SEVILLA', { fondo: BR, tinta: 0x3a2a20 });

  // ---------- Recessed ground floor ----------
  const PL = 0x55524f;
  caja(0, 9.4, 0, 0.4, 0.88, 1, 'concreto', PL);
  caja(14.8, W, 0, 0.4, 0.88, 1, 'concreto', PL);
  // Entrance and dark gate
  pano('frente', 9.5, 14.7, 0, 2.45, 0.97, 'vidrio', 0x1b1a1c);
  baranda('frente', 9.5, 14.7, 0, 0.9, { alto: 2.45, color: 0x1a1718, cada: 0.17 });
  caja(9.5, 14.7, 1.2, 1.27, 0.86, 1, 'metal', 0x1a1718);
  caja(9.4, 9.5, 0, Y0, 0.84, 1, 'metal', 0x1a1718);
  caja(14.7, 14.8, 0, Y0, 0.84, 1, 'metal', 0x1a1718);
  caja(12.05, 12.15, 0, Y0, 0.84, 1, 'metal', 0x1a1718);
  // Corbelled brick pier, wider towards the top
  for (let s = 0; s < 6; s++) {
    const w = 0.55 + s * 0.06;
    caja(16.2 - w, 16.2 + w, s * Y0 / 6, (s + 1) * Y0 / 6, 0.72 - s * 0.04, 1, 'ladrillo', s % 2 ? BR : COP);
  }
  // Round window
  const disco = (cx, cy, r, z, mat, col) => {
    for (let s = 0; s < 10; s++) {
      const p = j => {
        const t = (s * 2 + j) * Math.PI / 10;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      };
      cuad([cx, cy, z], p(0), p(1), p(2), mat, col);
    }
  };
  disco(19.7, 1.4, 0.82, 0.975, 'metal', 0x201c1a);
  disco(19.7, 1.4, 0.72, 0.955, 'vidrio', 0x24282b);
  for (const d of [-0.36, 0, 0.36]) {
    const h = Math.sqrt(0.72 * 0.72 - d * d);
    caja(19.7 + d - 0.015, 19.7 + d + 0.015, 1.4 - h, 1.4 + h, 0.92, 1, 'metal', 0x201c1a);
  }
  // Other ground-floor openings
  win('frente', 1.0, 2.6, 0.95, 2.1, 1, 2, GLD);
  win('frente', 4.4, 7.4, 0.6, 2.2, 1, 4, GLD);
  win('frente', 23.4, 25.6, 0.95, 2.1, 1, 3, GLD);

  // Joint and downpipe against the left neighbour
  caja(0.02, 0.14, 0, TOP, -0.1, 0.02, 'metal', 0x70452f);
  caja(0.02, 0.14, 0, Y0, 0.02, 1, 'ladrillo', BR2);

  // ---------- Chimneys and rooftop ----------
  const chimenea = (x0, x1, z0, z1, y) => {
    caja(x0, x1, RT, y, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, y, y + 0.14, z0 - 0.06, z1 + 0.06, 'ladrillo', COP);
  };
  chimenea(7.8, 9.4, 0.08, 1.6, 21.5);
  chimenea(16.8, 18.2, 0.08, 1.6, 21.5);
  chimenea(10.3, 11.4, 2.6, 3.8, 21.3);
  caja(12, 16.2, RT, 21.1, 4, 10, 'ladrillo', BR2);
  techo(12, 16.2, 4, 10, 21.12, 'concreto', ROOF);
  win('fondo', 13, 14.2, 19.9, 20.8, 10, 2, GL);
  // Antenna
  caja(14.97, 15.03, 21.1, 22.6, 4.97, 5.03, 'metal', 0x8a8a8a);
  caja(14.2, 15.8, 22.4, 22.44, 4.98, 5.02, 'metal', 0x8a8a8a);
  caja(14.5, 15.5, 22.1, 22.14, 4.98, 5.02, 'metal', 0x8a8a8a);
  // Rear block stair and tank housing
  caja(10.5, 16.5, RT, 21.6, 34, 40, 'ladrillo', BR2);
  techo(10.5, 16.5, 34, 40, 21.62, 'concreto', ROOF);

  // ---------- Rear facade and light wells ----------
  for (let i = 0; i < N; i++) {
    const a = f(i) + 0.92, b = f(i) + 2.35;
    for (const [x0, x1, n] of [[1.2, 2.8, 2], [4.6, 7.6, 3], [9.6, 11.0, 2], [12.2, 14.7, 3], [15.9, 17.3, 2], [19.3, 22.3, 3], [24.1, 25.7, 2]]) {
      win('fondo', x0, x1, a, b, ZB, n, GL);
    }
    pano('fondo', 0, W, f(i) - 0.25, f(i), ZB + 0.015, 'ladrillo', COP);
    for (const [x0, x1] of [[2.4, 5.4], [21.5, 24.5]]) {
      win('fondo', x0, x1, a, b, 20, 2, GL);
      win('frente', x0, x1, a, b, 27, 2, GL);
    }
    win('izq', 22.5, 24.5, a, b, 8, 2, GL);
    win('der', 22.5, 24.5, a, b, 19, 2, GL);
  }
  win('fondo', 3, 6, 0.9, 2.2, ZB, 3, GLD);
  win('fondo', 20.9, 23.9, 0.9, 2.2, ZB, 3, GLD);
  pano('fondo', 12.5, 14.4, 0, 2.2, ZB + 0.03, 'metal', 0x3a3430);
}
