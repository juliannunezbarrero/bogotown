export const medidas = { ancho: 44.3, fondo: 25.5, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1a1f27, MARCO = 0x252b34, CONC = 0x9a9482, BLANCO = 0xe4e5e3;
  const VID = [0x64788e, 0x5b6e84, 0x6c8095, 0x73869a, 0x607389];
  const Y0 = 7.2, YB = 7.9, H = 1.75, YT = 25.4, ROOF = 25.2, ZB = 18;
  const fuera = { frente: -1, izq: -1, fondo: 1, der: 1 };

  // Box attached to wall plane p, projecting d outwards
  function relieve(cara, a0, a1, y0, y1, p, d, mat, col){
    const q = p + fuera[cara] * d;
    const lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }

  // Curtain wall: two glass bands per storey, thin mullions, projecting ledges
  function cortina(cara, a0, a1, n, p, top, seed, llenos, tiras){
    const s = fuera[cara], w = (a1 - a0) / n;
    const ys = [Y0];
    for (let k = 0; k <= 10; k++) ys.push(YB + k * H);
    ys.push(top);
    for (let r = 0; r < ys.length - 1; r++){
      const banda = r - 1;
      for (let i = 0; i < n; i++){
        let c = VID[(i * 3 + r * 7 + seed + ((i * r) % 4)) % VID.length];
        if (r === 0) c = 0x78868f;
        if (r === ys.length - 2) c = 0x526070;
        for (const e of llenos) if (e[0] === banda && e[1] === i) c = e[2];
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[r], ys[r + 1], p + s * 0.03, 'vidrio', c);
      }
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.025, Math.max(a0 + 0.025, a0 + i * w));
      relieve(cara, c - 0.025, c + 0.025, Y0, top, p, 0.07, 'metal', MARCO);
    }
    for (let r = 0; r < ys.length; r++){
      const y = Math.min(ys[r], top - 0.1);
      relieve(cara, a0, a1, y, y + 0.1, p, 0.2, 'metal', NEGRO);
    }
    for (const t of tiras){
      const y1 = YB + (t[0] + 1) * H - 0.03;
      ventana(cara, a0 + t[1] * w + 0.04, a0 + (t[1] + 1) * w - 0.04, y1 - 0.42, y1, p + s * 0.05,
        { vidrio: t[2] ? 0x10141a : 0x4b5a69, marco: MARCO, grosor: 0.04, saliente: t[2] ? 0.12 : 0.04 });
    }
  }

  function pretil(x0, x1, z0, z1, top){
    const g = 0.2;
    caja(x0, x1, ROOF, top, z0, z0 + g, 'metal', 0x3a434e);
    caja(x0, x1, ROOF, top, z1 - g, z1, 'metal', 0x3a434e);
    caja(x0, x0 + g, ROOF, top, z0 + g, z1 - g, 'metal', 0x3a434e);
    caja(x1 - g, x1, ROOF, top, z0 + g, z1 - g, 'metal', 0x3a434e);
  }

  // ---------- Upper volumes: projecting left, recessed centre, projecting right ----------
  const bloques = [[0.3, 12.2, 0.2, 26.0], [12.2, 26.2, 1.2, 25.9], [26.2, 41.1, 0.2, 26.4]];
  for (const b of bloques){
    caja(b[0], b[1], Y0, ROOF, b[2], ZB, 'liso', 0x2a313a);
    techo(b[0], b[1], b[2], ZB, ROOF + 0.02, 'concreto', 0x85857f);
    cuad([b[0], Y0 - 0.01, b[2]], [b[1], Y0 - 0.01, b[2]], [b[1], Y0 - 0.01, ZB], [b[0], Y0 - 0.01, ZB], 'liso', 0x25262a);
    pretil(b[0], b[1], b[2], ZB, b[3]);
  }

  cortina('frente', 0.3, 12.2, 8, 0.2, 26.0, 0,
    [[8, 3, 0x353d49], [8, 0, 0x566274]],
    [[0, 2, 0], [0, 5, 0], [0, 7, 0], [2, 0, 0], [2, 2, 0], [2, 5, 0], [2, 7, 0],
     [4, 0, 1], [4, 2, 1], [4, 5, 0], [4, 7, 0], [6, 5, 0], [6, 2, 0], [8, 5, 0], [8, 7, 0]]);
  cortina('frente', 12.2, 26.2, 10, 1.2, 25.9, 2,
    [[8, 3, 0x2f3641], [8, 4, 0x454a55], [6, 7, 0x9a8a86]],
    [[8, 1, 0], [8, 7, 0], [6, 2, 0], [6, 4, 0], [4, 7, 1], [4, 3, 0], [2, 2, 0], [2, 7, 0], [0, 4, 0], [0, 7, 0], [0, 1, 0]]);
  cortina('frente', 26.2, 41.1, 9, 0.2, 26.4, 1,
    [[8, 0, 0x4a4d57], [8, 2, 0x3d414c], [2, 7, 0x59666a]],
    [[8, 5, 0], [8, 7, 0], [6, 0, 0], [6, 6, 0], [4, 2, 0], [4, 5, 0], [2, 1, 0], [2, 4, 0], [0, 0, 1], [0, 2, 1], [0, 6, 0]]);

  // Dark returns where the side blocks step forward
  cortina('der', 0.2, 1.2, 1, 12.2, 26.0, 3, [], []);
  cortina('izq', 0.2, 1.2, 1, 26.2, 26.4, 3, [], []);

  // Sides and rear
  cortina('der', 0.2, ZB, 11, 41.1, 26.4, 4,
    [[8, 1, 0x3d4654], [2, 3, 0x48535f], [2, 4, 0x48535f]],
    [[0, 2, 0], [0, 6, 0], [2, 1, 0], [4, 4, 0], [4, 8, 0], [6, 3, 0], [8, 6, 0]]);
  cortina('izq', 0.2, ZB, 11, 0.3, 26.0, 1, [], [[2, 2, 0], [4, 5, 0], [6, 3, 0], [8, 7, 0]]);
  cortina('fondo', 0.3, 12.2, 7, ZB, 26.0, 2, [], []);
  cortina('fondo', 12.2, 26.2, 8, ZB, 25.9, 0, [], []);
  cortina('fondo', 26.2, 41.1, 9, ZB, 26.4, 3, [], []);

  // Rooftop
  caja(15.5, 23, ROOF, 27.1, 8, 14, 'concreto', 0x8d8e8b);
  techo(15.3, 23.2, 7.8, 14.2, 27.12, 'concreto', 0x777873);
  pano('frente', 17, 18, ROOF + 0.05, 27, 7.97, 'metal', 0x4d545b);
  caja(28, 31.5, ROOF, 26.3, 9, 12, 'metal', 0x9ba0a3);
  caja(5, 8, ROOF, 26.2, 9, 12, 'metal', 0x9ba0a3);
  caja(28.6, 28.7, ROOF, 28, 3, 3.1, 'metal', 0xb5b9bb);
  caja(28.2, 29.1, 27.4, 27.48, 3, 3.1, 'metal', 0xb5b9bb);

  // Rooftop sign
  caja(32.6, 41.1, 25.35, 26.95, -0.12, 0.25, 'metal', 0x1d2a58);
  aviso('frente', 32.65, 41.05, 25.4, 26.9, -0.14, 'PAN AMERICAN LIFE', { fondo: 0x1f2d60, tinta: 0xe9e2cf });

  // ---------- Double-height base ----------
  caja(2.2, 14.2, 0, Y0, 1.3, ZB, 'liso', 0x33373b);
  caja(14.2, 24.9, 0, Y0, 4, ZB, 'liso', 0x2a2c30);
  caja(24.9, 41.1, 0, Y0, 1.3, ZB, 'liso', 0x33373b);

  // Garage entrance beneath the left overhang
  caja(0.3, 2.2, 0, Y0, 6, ZB, 'concreto', CONC);
  pano('frente', 0.35, 2.15, 0, 3, 5.96, 'metal', 0x17191c);
  for (let i = 1; i < 6; i++) relieve('frente', 0.35, 2.15, i * 0.5, i * 0.5 + 0.04, 5.96, 0.03, 'metal', 0x34383c);
  relieve('frente', 0.3, 2.2, 3.1, 4.1, 6, 0.5, 'concreto', 0x7d796b);
  ventana('frente', 0.35, 2.15, 4.2, 7.1, 6, { vidrio: 0x6b7a80, marco: NEGRO, nx: 2, ny: 2 });
  pano('izq', 1.3, 6, 0, Y0, 2.18, 'concreto', CONC);
  pano('izq', 6, ZB, 0, Y0, 0.28, 'concreto', CONC);
  caja(2.15, 2.6, 0, Y0, 1.1, 1.35, 'concreto', 0xa29b86);

  // Left shop
  const L0 = 2.65, L1 = 13.4;
  rejilla(L0, L1, 0.12, 3.35, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.3, { vidrio: i === 1 ? 0x8d9a9b : 0x3d4a52, marco: NEGRO, grosor: 0.06 });
  }, { margenX: 0.01, margenY: 0 });
  pano('frente', 2.85, 3.95, 0.4, 2.9, 1.2, 'liso', 0x86a878);
  pano('frente', 3.05, 3.4, 0.6, 2.0, 1.18, 'liso', 0x35598a);
  pano('frente', 5.95, 6.95, 0.4, 2.9, 1.2, 'liso', 0x9db78f);
  pano('frente', 6.25, 6.6, 0.5, 2.4, 1.18, 'liso', 0xdfe5df);
  rejilla(L0, L1, 4.65, 7.1, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.3, { vidrio: i % 3 === 1 ? 0x66757c : 0x87949a, marco: NEGRO, grosor: 0.06, ny: 2 });
  }, { margenX: 0.01, margenY: 0 });
  caja(L0, L1, 3.4, 4.62, 1.0, 1.3, 'liso', 0x18246e);
  aviso('frente', L0 + 0.02, 7.2, 3.42, 4.6, 0.98, 'Centro de Especialistas Médicos Santa Bárbara', { fondo: 0x18246e, tinta: 0xffffff });
  aviso('frente', 7.2, 10.8, 3.42, 4.6, 0.98, 'AXA COLPATRIA', { fondo: 0x18246e, tinta: 0xffffff });
  aviso('frente', 10.8, L1 - 0.02, 3.42, 4.6, 0.98, 'Salud • ARL • Seguros', { fondo: 0x18246e, tinta: 0xffffff });

  // Recessed main entrance
  caja(13.45, 14.25, 0, Y0, 1.1, 4, 'liso', BLANCO);
  pano('izq', 1.3, 4, 0, Y0, 24.88, 'liso', 0x3b3e42);
  cuad([14.25, 7.16, 1.2], [24.9, 7.16, 1.2], [24.9, 7.16, 4], [14.25, 7.16, 4], 'liso', 0x4a2822);
  rejilla(14.35, 24.8, 0.08, 3.65, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 4, { vidrio: 0x36414a, marco: NEGRO, grosor: 0.07, nx: i === 2 || i === 3 ? 2 : 1 });
    pano('frente', a0 + 0.08, a1 - 0.08, 1.45, 1.62, 3.91, 'liso', 0x8f989b);
  }, { margenX: 0.01, margenY: 0 });
  rejilla(14.35, 24.8, 4.5, 7.05, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4, { vidrio: 0x4a5257, marco: NEGRO, grosor: 0.07, ny: 2 });
  }, { margenX: 0.01, margenY: 0 });
  for (const x of [19.3, 19.85]) caja(x, x + 0.05, 0.9, 2.2, 3.85, 4, 'metal', 0xc2c6c8);
  aviso('frente', 21.4, 24.5, 2.6, 3.2, 3.88, 'AV. CALLE 116 # 23-06', { fondo: 0x252b30, tinta: 0xe5e5e0 });

  // Entrance canopy
  caja(13.4, 24.95, 3.7, 4.45, 0.1, 4, 'metal', 0x292b2e);
  cuad([13.4, 3.69, 0.1], [24.95, 3.69, 0.1], [24.95, 3.69, 4], [13.4, 3.69, 4], 'liso', 0x33312f);
  aviso('frente', 14.1, 24.3, 3.76, 4.39, 0.07, 'BUSINESS CENTER 116', { fondo: 0x292b2e, tinta: 0xd8d8d4 });

  // Right shops
  rejilla(25.05, 41.0, 0.12, 3.35, 9, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.3, { vidrio: i % 3 === 1 ? 0x4a565b : 0x39454d, marco: NEGRO, grosor: 0.06 });
  }, { margenX: 0.01, margenY: 0 });
  for (const x of [28.5, 35.6]) caja(x, x + 0.05, 0.9, 2.1, 1.14, 1.3, 'metal', 0xc2c6c8);
  rejilla(25.05, 41.0, 4.65, 7.1, 9, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.3, { vidrio: i % 4 === 2 ? 0x6f7e85 : 0x4d5a62, marco: NEGRO, grosor: 0.06, ny: 2 });
  }, { margenX: 0.01, margenY: 0 });
  caja(25.0, 41.1, 3.4, 4.62, 1.0, 1.3, 'liso', BLANCO);
  aviso('frente', 25.1, 32.8, 3.44, 4.58, 0.98, 'coopcentral', { fondo: 0xe9ebea, tinta: 0x24457f });
  aviso('frente', 32.9, 41.0, 3.44, 4.58, 0.98, 'Finanzauto', { fondo: 0xe9ebea, tinta: 0x1d6b50 });

  // Upper half of the base on the right side
  rejilla(1.4, 17.9, 4.75, 7.1, 9, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 41.1, { vidrio: 0x4d5a62, marco: NEGRO, grosor: 0.06 });
  }, { margenX: 0.01, margenY: 0 });

  // Low glazed wing at the right end
  caja(41.1, 44.15, 0, 4.4, 1.6, ZB, 'concreto', 0x8f897b);
  techo(41.1, 44.15, 1.6, ZB, 4.42, 'concreto', 0x7e7d76);
  rejilla(41.2, 44.1, 0.12, 3.35, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.6, { vidrio: 0x65757a, marco: 0x3a3d3f, grosor: 0.06 });
  }, { margenX: 0.01, margenY: 0 });
  relieve('frente', 41.1, 44.15, 3.4, 4.4, 1.6, 0.15, 'liso', 0x5a4a40);
  baranda('frente', 41.2, 44.1, 4.4, 1.75, { alto: 0.9, color: 0x2b2f33, cada: 0.3 });

  // Low rear podium
  caja(0.3, 44.15, 0, 4.4, ZB, 25, 'concreto', CONC);
  techo(0.3, 44.15, ZB, 25, 4.42, 'concreto', 0x7e7d76);
  caja(0.3, 44.15, 4.4, 5.1, 24.8, 25, 'concreto', CONC);
  caja(0.3, 0.5, 4.4, 5.1, ZB, 24.8, 'concreto', CONC);
  caja(43.95, 44.15, 4.4, 5.1, ZB, 24.8, 'concreto', CONC);
  rejilla(2, 42, 1.4, 3.2, 10, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25, { vidrio: 0x55636c, marco: MARCO, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  rejilla(1, 40.5, 5.0, 6.8, 10, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x55636c, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
}
