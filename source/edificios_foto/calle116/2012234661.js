export const medidas = { ancho: 40, fondo: 19.9, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x9a5d42, BR3 = 0xb57555;
  const OSC = 0x1d2023, VID = 0x46525a, CLARO = 0x9aa5a8, AZUL = 0x34434f;
  const CONC = 0xa9a49a, VERDE = 0x3f5a2c;
  const X0 = 0.1, X1 = 39.9, ZB = 19.2;
  const F = 0.72;   // upper facade plane
  const R = 1.1;    // bottom of the recesses (curtain walls)
  const G = 1.4;    // recessed ground floor plane
  const TOP = 20;

  // ---------- main volumes ----------
  caja(X0, X1, 6, 19.3, R, ZB, 'ladrillo', BR);
  caja(X0, 17.3, 0, 6, G, ZB, 'ladrillo', BR);
  caja(22.9, X1, 0, 6, G, ZB, 'ladrillo', BR);
  caja(17.3, 22.9, 0, 6, 6, ZB, 'ladrillo', BR2);
  // soffit of the overhang and of the entrance
  cuad([X0, 5.99, F], [X1, 5.99, F], [X1, 5.99, G], [X0, 5.99, G], 'liso', 0x7d5440);
  cuad([17.3, 5.98, G], [22.9, 5.98, G], [22.9, 5.98, 6], [17.3, 5.98, 6], 'liso', 0x5e4537);

  // ---------- front brick skin ----------
  const Y0 = 7.2, Y1 = 18.3;
  caja(X0, X1, 6, Y0, F, R, 'ladrillo', BR);
  caja(X0, X1, Y1, TOP, F, R, 'ladrillo', BR);
  caja(X0, 9.2, Y0, Y1, F, R, 'ladrillo', BR);
  caja(29.6, X1, Y0, Y1, F, R, 'ladrillo', BR);

  // slanted brick piers of the central section
  const pilar = (b0, b1, t0, t1, col) => {
    cuad([b0, Y0, F], [b1, Y0, F], [t1, Y1, F], [t0, Y1, F], 'ladrillo', col);
    cuad([b0, Y0, F], [b0, Y0, R], [t0, Y1, R], [t0, Y1, F], 'ladrillo', BR2);
    cuad([b1, Y0, F], [b1, Y0, R], [t1, Y1, R], [t1, Y1, F], 'ladrillo', BR2);
  };
  pilar(15.4, 17.4, 17.0, 18.5, BR3);
  pilar(18.0, 18.4, 19.2, 20.0, BR);
  pilar(19.8, 20.5, 21.4, 21.9, BR);
  pilar(21.1, 23.2, 22.4, 24.4, BR3);

  // glass behind the slanted openings
  pano('frente', 17.3, 22.5, Y0, Y1, 1.06, 'vidrio', AZUL);
  for (let k = 1; k < 8; k++) {
    const y = Y0 + (Y1 - Y0) * k / 8;
    caja(17.4, 22.4, y - 0.04, y + 0.04, 1.0, R, 'metal', OSC);
  }
  // dark slatted central strip
  cuad([18.4, Y0, 0.96], [19.8, Y0, 0.96], [21.4, Y1, 0.96], [20.0, Y1, 0.96], 'metal', 0x15181b);
  for (let k = 0; k < 9; k++) {
    const b = 18.42 + k * 0.165, t = 20.02 + k * 0.165;
    cuad([b, Y0, 0.88], [b + 0.05, Y0, 0.88], [t + 0.05, Y1, 0.88], [t, Y1, 0.88], 'metal', 0x3c4247);
  }

  // big curtain walls
  const muro = (a0, a1, n) => {
    pano('frente', a0, a1, Y0, Y1, 1.05, 'vidrio', VID);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
      caja(x - 0.04, x + 0.04, Y0, Y1, 0.95, R, 'metal', OSC);
    }
    [7.24, 9.0, 10.5, 12.3, 13.6, 15.3, 16.5, 18.26].forEach(y =>
      caja(a0, a1, y - 0.04, y + 0.04, 0.95, R, 'metal', OSC));
    [9.0, 12.3, 15.3].forEach((y, i) =>
      pano('frente', a0, a1, y, [10.5, 13.6, 16.5][i], 1.03, 'vidrio', 0x2b343b));
  };
  muro(9.2, 17.0, 6);
  muro(23.2, 29.6, 5);

  // ---------- windows with narrow side panes ----------
  const vent = (cara, a0, a1, y0, y1, p, col) => {
    const s = 0.5;
    ventana(cara, a0, a0 + s, y0, y1, p, { vidrio: VID, marco: OSC, grosor: 0.06 });
    ventana(cara, a0 + s, a1 - s, y0, y1, p, { vidrio: col, marco: OSC, grosor: 0.06 });
    ventana(cara, a1 - s, a1, y0, y1, p, { vidrio: VID, marco: OSC, grosor: 0.06 });
  };
  const filas = [[7.3, 9.05], [10.6, 12.25], [13.7, 15.3], [16.6, 18.2]];
  const bahias = [[0.6, 3.75], [4.7, 7.4], [32.2, 35.1], [36.2, 39.4]];
  filas.forEach((f, j) => bahias.forEach((b, i) => {
    const claro = (i < 2 && j !== 1) || (i === 3 && j === 2);
    vent('frente', b[0], b[1], f[0], f[1], F, claro ? CLARO : VID);
    caja(b[0] - 0.05, b[1] + 0.05, f[0] - 0.12, f[0], F - 0.05, F, 'ladrillo', BR2);
  }));

  // ---------- ground floor ----------
  bahias.forEach((b, i) => vent('frente', b[0], b[1], 3.75, 5.45, G, i < 2 ? CLARO : VID));
  ventana('frente', 9.2, 16.2, 3.75, 5.45, G, { vidrio: VID, marco: OSC, nx: 6 });
  ventana('frente', 23.4, 29.6, 3.75, 5.45, G, { vidrio: VID, marco: OSC, nx: 6 });

  // raised entrance and stairs
  const H = 2.66, N = 14, ZS = 0.35, ZE = 4.4;
  caja(17.3, 22.9, 0, H, ZE, 6, 'concreto', CONC);
  for (let i = 0; i < N; i++) {
    const z = ZS + (ZE - ZS) * i / N;
    caja(19.2, 22.6, 0, H * (i + 1) / N, z, ZE, 'concreto', i % 2 ? 0xb4afa5 : CONC);
  }
  caja(17.3, 19.2, 0, H, F, ZE, 'ladrillo', BR);
  caja(22.6, 22.9, 0, H, F, ZE, 'ladrillo', BR);
  caja(17.5, 19.0, H, H + 0.35, 1.0, 3.6, 'liso', VERDE);
  ventana('frente', 17.5, 22.7, H, 5.6, 6, { vidrio: 0x20272c, marco: OSC, nx: 5, ny: 1 });
  // sloping handrails
  [19.3, 22.5].forEach(x => {
    cuad([x, 1.05, ZS + 0.1], [x, 1.13, ZS + 0.1], [x, H + 0.98, ZE], [x, H + 0.9, ZE], 'metal', 0x9a9d9f);
    for (let k = 0; k < 4; k++) {
      const t = k / 3, z = ZS + 0.1 + (ZE - ZS - 0.15) * t;
      caja(x - 0.025, x + 0.025, H * t * 0.9, 1.08 + (H - 0.15) * t, z, z + 0.05, 'metal', 0x9a9d9f);
    }
  });

  // brick planters at the base
  const jardin = (a0, a1, h) => {
    caja(a0, a1, 0, h, F, G, 'ladrillo', BR3);
    caja(a0, a1, h, h + 0.08, F - 0.04, G, 'concreto', 0xb59a86);
    caja(a0 + 0.2, a1 - 0.2, h + 0.08, h + 0.32, F + 0.15, G, 'liso', VERDE);
  };
  jardin(X0, 8.6, 1.3);
  jardin(8.6, 17.3, 1.75);
  jardin(22.9, 32.4, 1.6);
  jardin(38.2, X1, 1.3);
  // meter cabinets
  [[0.8, 3.4], [29.9, 32.0]].forEach(m => {
    caja(m[0], m[1], 1.75, 2.75, G - 0.12, G, 'metal', 0x4b4b48);
    rejilla(m[0], m[1], 1.75, 2.75, 6, 2, (a, b, c, d) =>
      pano('frente', a, b, c, d, G - 0.14, 'metal', 0x24272a), { margenX: 0.06, margenY: 0.06 });
  });

  // garage door
  pano('frente', 33.0, 37.6, 0, 2.4, G - 0.02, 'metal', 0x17191b);
  for (let k = 0; k <= 22; k++) {
    const x = 33.0 + 4.54 * k / 22;
    caja(x, x + 0.06, 0, 2.4, G - 0.09, G, 'metal', 0x34383b);
  }
  [0.05, 1.2, 2.35].forEach(y => caja(33.0, 37.6, y - 0.05, y + 0.05, G - 0.11, G, 'metal', 0x2a2d30));
  caja(32.7, 33.0, 0, 2.6, F, G, 'ladrillo', BR);
  caja(37.6, 37.9, 0, 2.6, F, G, 'ladrillo', BR);
  caja(32.7, 37.9, 2.5, 2.8, F + 0.2, G, 'ladrillo', BR2);

  // ---------- back facade ----------
  const filasB = [[3.75, 5.45]].concat(filas);
  filasB.forEach((f, j) => {
    for (let i = 0; i < 9; i++) {
      const a = 1.4 + i * 4.3;
      ventana('fondo', a, a + 2.7, f[0], f[1], ZB,
        { vidrio: (i + j) % 3 ? VID : CLARO, marco: OSC, nx: 3 });
    }
  });
  ventana('fondo', 18.6, 21.4, 0, 2.5, ZB, { vidrio: 0x2a3136, marco: OSC, nx: 2 });

  // ---------- side facades: mostly blank, small service windows to the rear ----------
  filas.forEach(f => {
    ventana('izq', 13.2, 14.6, f[0] + 0.4, f[1], X0, { vidrio: VID, marco: OSC });
    ventana('der', 13.2, 14.6, f[0] + 0.4, f[1], X1, { vidrio: VID, marco: OSC });
  });

  // ---------- roof ----------
  techo(X0, X1, R, ZB, 19.32, 'concreto', 0x8b8780);
  caja(X0, X0 + 0.3, 19.3, TOP, R, ZB, 'ladrillo', BR);
  caja(X1 - 0.3, X1, 19.3, TOP, R, ZB, 'ladrillo', BR);
  caja(X0, X1, 19.3, TOP, ZB - 0.3, ZB, 'ladrillo', BR);
  // small raised posts on the parapet
  [0.1, 4.0, 8.0, 31.0, 35.4, 39.4].forEach(x =>
    caja(x, x + 0.5, TOP, TOP + 0.28, F, R, 'ladrillo', BR2));
  baranda('frente', 0.6, 8.0, TOP, 0.95, { alto: 0.6, color: 0x4a5054, cada: 0.6 });
  baranda('frente', 34.0, 39.4, TOP, 0.95, { alto: 0.6, color: 0x4a5054, cada: 0.6 });

  // set-back rooftop level
  caja(11.5, 30.5, 19.3, 21.1, 4.2, 14.5, 'ladrillo', BR2);
  techo(11.5, 30.5, 4.2, 14.5, 21.12, 'concreto', 0x7f7b74);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 12.8 + i * 4.5, 15.6 + i * 4.5, 19.6, 20.8, 14.5, { vidrio: VID, marco: OSC, nx: 2 });
  }
  // sloped glass conservatories in front of it
  const pergola = (a0, a1, n) => {
    inclinado(a0, a1, 20.05, 1.3, 21.05, 4.2, 'vidrio', 0x3d5260);
    pano('frente', a0, a1, 19.3, 20.05, 1.3, 'vidrio', AZUL);
    [a0, a1].forEach(x =>
      cuad([x, 19.3, 1.3], [x, 19.3, 4.2], [x, 21.05, 4.2], [x, 20.05, 1.3], 'vidrio', AZUL));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.08) * i / n;
      cuad([x, 20.1, 1.28], [x + 0.08, 20.1, 1.28], [x + 0.08, 21.1, 4.2], [x, 21.1, 4.2], 'metal', 0x35444f);
    }
    caja(a0, a1, 20.0, 20.12, 1.22, 1.32, 'metal', 0x35444f);
  };
  pergola(12.4, 20.0, 7);
  pergola(23.0, 30.2, 7);

  // sloping tiled wedge above the slatted strip
  inclinado(20.3, 22.7, TOP, R, 21.1, 4.2, 'ladrillo', BR3);
  [20.3, 22.7].forEach(x =>
    cuad([x, 19.3, R], [x, 19.3, 4.2], [x, 21.1, 4.2], [x, TOP, R], 'ladrillo', BR2));
  caja(20.75, 20.9, TOP - 0.1, 21.6, 0.85, 1.05, 'metal', 0x2b2e31);

  // octagonal brick turrets
  const torre = (cx, cz, r, h) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++) {
      const a = p[i], b = p[(i + 1) % 8];
      cuad([a[0], 19.3, a[1]], [b[0], 19.3, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], 'ladrillo', BR);
    }
    const q = i => [p[i][0], h, p[i][1]];
    cuad(q(0), q(1), q(2), q(3), 'concreto', 0x8d6a58);
    cuad(q(0), q(3), q(4), q(7), 'concreto', 0x8d6a58);
    cuad(q(4), q(5), q(6), q(7), 'concreto', 0x8d6a58);
  };
  torre(10.8, 2.2, 1.0, 22.4);
  torre(32.2, 2.2, 1.0, 22.3);

  // steel frames beside the turrets
  const marcoAcero = (a0, a1) => {
    [a0, a1 - 0.08].forEach(x => {
      caja(x, x + 0.08, 19.3, 21.3, 1.4, 1.48, 'metal', 0x3d5566);
      caja(x, x + 0.08, 19.3, 21.3, 3.2, 3.28, 'metal', 0x3d5566);
      caja(x, x + 0.08, 21.2, 21.3, 1.4, 3.28, 'metal', 0x3d5566);
    });
    caja(a0, a1, 21.2, 21.3, 1.4, 1.48, 'metal', 0x3d5566);
    caja(a0, a1, 21.2, 21.3, 3.2, 3.28, 'metal', 0x3d5566);
    inclinado(a0, a1, 21.28, 1.4, 21.32, 3.28, 'vidrio', 0x5b7180);
  };
  marcoAcero(7.8, 9.9);
  marcoAcero(33.1, 34.7);
}
