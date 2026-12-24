export const medidas = { ancho: 90.2, fondo: 64.4, alto: 22.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0623f, LAD2 = 0xa05637, CON = 0xa39c8a, COP = 0xb9b3a4, GRIS = 0xb4b3a8;
  const OSC = 0x45423f, AMA = 0xd9ab2e, VID = 0x35424a, MAR = 0x2c2e30, LOGO = 0x5d5f62;
  const ROJO = 0xb5402f, BLA = 0xe2e0da, TEJ = 0x8d8a83, VERDE = 0x2f4238;

  // ---------- helpers ----------
  // extruded stroke on a front-facing wall at z = p
  const trazo = (pts, w, p, d, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const l = Math.hypot(xb - xa, yb - ya);
      const nx = -(yb - ya) / l * w / 2, ny = (xb - xa) / l * w / 2;
      const ex = (xb - xa) / l * w * 0.2, ey = (yb - ya) / l * w * 0.2;
      const A = [xa - ex + nx, ya - ey + ny], B = [xb + ex + nx, yb + ey + ny];
      const C = [xb + ex - nx, yb + ey - ny], D = [xa - ex - nx, ya - ey - ny];
      const f = p - d;
      cuad([A[0], A[1], f], [B[0], B[1], f], [C[0], C[1], f], [D[0], D[1], f], 'metal', color);
      cuad([A[0], A[1], f], [B[0], B[1], f], [B[0], B[1], p], [A[0], A[1], p], 'metal', color);
      cuad([D[0], D[1], f], [C[0], C[1], f], [C[0], C[1], p], [D[0], D[1], p], 'metal', color);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return r;
  };
  const mastil = (cx, cz, y0, y1, s) => {
    const n = Math.max(2, Math.round((y1 - y0) / 1.1)), h = (y1 - y0) / n, g = 0.045;
    for (let i = 0; i < n; i++) {
      const c = i % 2 ? BLA : ROJO, a = y0 + i * h, b = a + h;
      for (const sx of [-s, s]) for (const sz of [-s, s])
        caja(cx + sx - g, cx + sx + g, a, b, cz + sz - g, cz + sz + g, 'metal', c);
      for (const q of [-s, s]) {
        caja(cx - s, cx + s, b - 0.07, b, cz + q - 0.03, cz + q + 0.03, 'metal', c);
        caja(cx + q - 0.03, cx + q + 0.03, b - 0.07, b, cz - s, cz + s, 'metal', c);
        const u = i % 2 ? -s : s;
        cuad([cx + u, a, cz + q], [cx + u, a + 0.08, cz + q], [cx - u, b, cz + q], [cx - u, b - 0.08, cz + q], 'metal', c);
      }
    }
  };
  const foco = (x, y, z) => {
    caja(x - 0.05, x + 0.05, y, y + 0.45, z, z + 0.1, 'metal', OSC);
    caja(x - 0.3, x + 0.3, y + 0.35, y + 0.65, z - 0.15, z + 0.15, 'metal', 0x26282a);
  };

  // ---------- 1. LEFT BLIND BLOCK ----------
  const HL = 9.6;
  caja(0.85, 16.8, 0, HL, 5.5, 21.2, 'ladrillo', LAD);
  caja(0.85, 16.8, HL, HL + 0.1, 5.45, 21.2, 'concreto', COP);
  techo(1.1, 16.6, 5.8, 21, HL + 0.12, 'concreto', TEJ);
  for (const x of [1.05, 6.2, 11.45]) caja(x - 0.15, x + 0.15, 0, HL - 0.1, 5.43, 5.5, 'concreto', CON);
  for (const z of [10.7, 16]) pano('izq', z - 0.15, z + 0.15, 0, HL - 0.1, 0.83, 'concreto', CON);
  for (const x of [6.2, 11.45]) pano('fondo', x - 0.15, x + 0.15, 0, HL - 0.1, 21.22, 'concreto', CON);
  // stepped return with small window and air conditioner
  caja(16.8, 17.8, 0, 8.5, 6.9, 20.6, 'ladrillo', LAD2);
  caja(16.8, 17.85, 8.5, 8.6, 6.85, 20.6, 'concreto', COP);
  ventana('der', 7.2, 8.2, 4.9, 6.1, 17.8, {vidrio: VID, marco: MAR, nx: 2});
  caja(17.8, 18.2, 4.1, 4.75, 7.2, 8.1, 'metal', 0xd5d3cc);

  // ---------- 2. LOW CONNECTING WING ----------
  const HB = 8;
  caja(17.8, 27.3, 0, HB, 8.5, 20.1, 'ladrillo', LAD);
  caja(17.8, 27.3, HB, HB + 0.12, 8.44, 8.8, 'concreto', 0x9c6a50);
  techo(17.8, 27.3, 8.8, 13, HB + 0.02, 'concreto', TEJ);
  pano('frente', 18.1, 20.6, 0, 2.9, 8.46, 'metal', 0x4b4d4e);
  for (let i = 0; i < 5; i++) caja(18.1 + i * 0.6, 18.17 + i * 0.6, 0, 2.9, 8.4, 8.5, 'metal', MAR);
  ventana('frente', 21.1, 23.5, 2.0, 2.75, 8.5, {vidrio: VID, marco: MAR, nx: 4});
  ventana('frente', 24.1, 26.6, 2.0, 2.75, 8.5, {vidrio: VID, marco: MAR, nx: 4});
  // set-back brick attic
  caja(17.8, 27.3, HB, 10.4, 13, 17, 'ladrillo', LAD2);
  techo(17.8, 27.3, 13, 17, 10.42, 'concreto', TEJ);
  pano('frente', 22.2, 27.3, 8.4, 9.5, 12.97, 'liso', GRIS);
  ventana('frente', 19.6, 21.2, 8.6, 9.4, 13, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 24.2, 25.8, 8.6, 9.4, 12.97, {vidrio: VID, marco: MAR, nx: 2});
  // pale technical volume
  const HG = 13.2;
  caja(18.6, 27.3, HB, HG, 17, 20.1, 'liso', GRIS);
  caja(25.25, 36, 0, HG, 20.1, 50.2, 'liso', GRIS);
  caja(18.55, 27.3, HG, HG + 0.12, 16.95, 20.1, 'metal', BLA);
  techo(25.25, 36, 20.1, 50.2, HG + 0.03, 'concreto', TEJ);
  for (const x of [20.8, 23, 25.2]) caja(x - 0.04, x + 0.04, 10.4, HG, 16.95, 17, 'metal', 0x9a9a92);
  baranda('frente', 18.7, 27.3, HG + 0.12, 17.1, {alto: 0.7, color: AMA, cada: 1.7});
  baranda('izq', 17.1, 20, HG + 0.12, 18.7, {alto: 0.7, color: AMA, cada: 1.5});
  baranda('izq', 20.2, 50, HG, 25.4, {alto: 0.7, color: AMA, cada: 2.5});
  // white pitched roof
  caja(28.5, 35, HG, 14, 20.5, 26, 'ladrillo', LAD2);
  inclinado(28, 35.5, 14, 20, 14.9, 26.2, 'metal', BLA);
  cuad([28.5, 14, 20.5], [28.5, 14, 26], [28.5, 14.87, 26], [28.5, 14.07, 20.5], 'liso', BLA);
  cuad([35, 14, 20.5], [35, 14, 26], [35, 14.87, 26], [35, 14.07, 20.5], 'liso', BLA);
  pano('fondo', 28.5, 35, 14, 14.87, 26, 'liso', BLA);
  // ventilation ducts and water tank
  const DU = 0xa9adae;
  caja(16.1, 16.8, HL, 11.2, 9.2, 9.9, 'metal', DU);
  caja(16.1, 18.9, 10.5, 11.2, 9.2, 9.9, 'metal', DU);
  caja(18.2, 18.9, HB, 10.5, 9.2, 9.9, 'metal', DU);
  caja(17.0, 17.7, 8.6, 13.6, 14.5, 15.2, 'metal', DU);
  for (let i = 0; i < 4; i++) caja(16.92, 17.78, 11 + i * 0.7, 11.1 + i * 0.7, 14.42, 15.28, 'metal', 0x8e9293);
  caja(24.3, 24.9, HB, 10.6, 11.4, 12, 'metal', DU);
  caja(25.3, 26.5, 10.4, 11.5, 13.6, 14.8, 'liso', 0x1d1e20);
  caja(25.5, 26.3, 11.5, 11.7, 13.8, 14.6, 'liso', 0x1d1e20);

  // ---------- 3. MAIN RTVC BLOCK ----------
  const F = 3.4, H = 12.3, X0 = 27.3, X1 = 61.2, B = (X1 - X0) / 6;
  caja(X0, X1, 0, H, F, 30, 'ladrillo', LAD);
  caja(X0, X1, 11.05, H, F - 0.05, F, 'ladrillo', LAD2);
  caja(X0, X1, H, H + 0.14, F - 0.08, F + 0.35, 'concreto', COP);
  caja(X0, X0 + 0.35, H, H + 0.14, F + 0.35, 30, 'concreto', COP);
  caja(X1 - 0.35, X1, H, H + 0.14, F + 0.35, 30, 'concreto', COP);
  techo(X0 + 0.35, X1 - 0.35, F + 0.35, 30, H + 0.03, 'concreto', TEJ);
  for (let i = 1; i < 6; i++) {
    const x = X0 + i * B;
    caja(x - 0.19, x + 0.19, 0, H, F - 0.1, F, 'concreto', CON);
  }
  for (const z of [5.6, 8.4]) caja(X1, X1 + 0.07, 0, H, z - 0.15, z + 0.15, 'concreto', CON);
  caja(X0 - 0.07, X0, 0, H, 8.1, 8.4, 'concreto', CON);
  caja(X0 - 0.07, X0, HB, H, 12.6, 12.9, 'concreto', CON);
  baranda('frente', X0 + 0.2, X1 - 0.2, H + 0.14, F + 0.2, {alto: 0.5, color: AMA, cada: 1.9});
  baranda('izq', F + 0.2, 29.8, H + 0.14, X0 + 0.2, {alto: 0.5, color: AMA, cada: 1.9});
  baranda('der', F + 0.2, 29.8, H + 0.14, X1 - 0.2, {alto: 0.5, color: AMA, cada: 1.9});
  for (const x of [28.1, 33.6, 42.8, 59.6]) foco(x, H + 0.1, F + 0.15);

  // RTVC lettering
  const G = 0.3, P = 0.16;
  trazo([[39.45, 8.9], [39.45, 11.1]], G, F, P, LOGO);
  trazo([[39.45, 10.97], [40.15, 10.97], [40.5, 10.75], [40.55, 10.4], [40.4, 10.05], [40.1, 9.88], [39.45, 9.88]], 0.27, F, P, LOGO);
  trazo([[40.0, 9.88], [40.65, 8.95]], G, F, P, LOGO);
  trazo([[40.75, 10.97], [42.15, 10.97]], 0.27, F, P, LOGO);
  trazo([[41.45, 8.9], [41.45, 10.95]], G, F, P, LOGO);
  trazo([[42.2, 11.05], [42.88, 9.0], [43.56, 11.05]], G, F, P, LOGO);
  trazo(arco(44.75, 10, 0.95, 1.0, 62, 298, 10), G, F, P, LOGO);
  // circular emblem
  const emblema = (cx, cy, r, w, d, n, c) => {
    trazo(arco(cx, cy, r, r, 20, 165, n), w, F, d, c);
    trazo(arco(cx, cy, r, r, 195, 345, n), w, F, d, c);
    for (const k of [-0.55, -0.18, 0.18, 0.55]) {
      const m = Math.sqrt(1 - k * k) * r * 0.93, pts = [];
      for (let i = 0; i <= n; i++) {
        const t = -1 + 2 * i / n;
        pts.push([cx + t * m, cy + k * r + Math.sin(t * Math.PI) * r * 0.2]);
      }
      trazo(pts, w, F, d, c);
    }
  };
  emblema(47.0, 9.8, 1.38, 0.2, 0.17, 10, LOGO);
  trazo(arco(46.5, 10.25, 0.32, 0.32, 0, 300, 7), 0.14, F, 0.19, LOGO);
  trazo(arco(47.5, 9.35, 0.32, 0.32, 180, 480, 7), 0.14, F, 0.19, LOGO);
  aviso('frente', 39.3, 45.0, 8.3, 8.72, F - 0.11, 'Sistema de Medios Públicos', {fondo: LAD, tinta: 0x55504d});
  // row of channel logos
  const fila = [
    [33.6, 35.3, 'Señal Colombia', 35.75],
    [37.7, 39.2, 'Canal Institucional', 37.25],
    [40.2, 41.8, 'Radio Nacional', 42.25],
    [43.3, 46.0, 'radiónica', 0],
    [46.6, 48.7, 'Señal Memoria', 49.15],
    [50.4, 53.4, 'RTVCPlay', 53.95]
  ];
  for (const [a, b, t, e] of fila) {
    aviso('frente', a, b, 6.95, 7.65, F - 0.11, t, {fondo: LAD, tinta: 0x4c4a49});
    if (e) emblema(e, 7.35, 0.4, 0.08, 0.12, 6, LOGO);
  }

  // covered walkway along the block
  const marquesina = (a, b, z0, z1, n) => {
    caja(a, b, 3.2, 3.36, z0, z1, 'metal', OSC);
    caja(a, b, 3.05, 3.2, z0 + 0.05, z0 + 0.15, 'metal', MAR);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.25 + (b - a - 0.5) * i / n;
      for (const s of [-0.18, 0.18]) caja(x + s - 0.045, x + s + 0.045, 0, 3.2, z0 + 0.08, z0 + 0.17, 'metal', VERDE);
      caja(x - 0.05, x + 0.05, 3.05, 3.2, z0 + 0.1, z1, 'metal', MAR);
    }
  };
  marquesina(27.35, 61.1, 1.2, F, 8);
  marquesina(17.8, 27.3, 5.6, 8.5, 3);

  // watch cabin on the right corner of the roof
  caja(57.2, 59.8, H, H + 0.7, 4.6, 7, 'concreto', CON);
  caja(57.4, 59.6, H + 0.7, H + 1.7, 4.8, 6.8, 'vidrio', 0x65757a);
  for (const x of [57.3, 58.5, 59.7]) for (const z of [4.7, 6.9])
    caja(x - 0.06, x + 0.06, H + 0.7, H + 1.7, z - 0.06, z + 0.06, 'metal', OSC);
  caja(56.8, 60.2, H + 1.7, H + 1.88, 4.2, 7.4, 'metal', 0x77766f);

  // antennas
  mastil(20.2, 18.6, HG, 18.6, 0.4);
  caja(20.16, 20.24, 18.5, 22.2, 18.96, 19.04, 'metal', BLA);
  for (let i = 0; i < 4; i++) {
    caja(19.2, 21.2, 15 + i, 15.06 + i, 18.17, 18.23, 'metal', 0xc9c9c4);
    caja(19.77, 19.83, 15.4 + i, 15.46 + i, 17.6, 19.8, 'metal', 0xc9c9c4);
  }
  mastil(40, 13, H, 20.6, 0.2);
  caja(39.76, 39.84, 20.5, 22.5, 12.76, 12.84, 'metal', BLA);
  mastil(40, 16.5, H, 19.8, 0.16);
  for (const y of [14.2, 17.2, 19.6]) caja(39.95, 40.05, y, y + 0.1, 13, 16.5, 'metal', OSC);
  mastil(48.5, 20, H, 18, 0.25);
  for (const [dx, y] of [[-0.65, 17], [0.3, 17.3], [-0.6, 16.1], [0.3, 16]])
    caja(48.5 + dx, 48.85 + dx, y, y + 0.6, 19.65, 19.9, 'metal', 0xc4c4c0);

  // ---------- 4. RECESSED ENTRANCE COURT ----------
  const HC = 10.9;
  caja(61.2, 74.4, 0, HC, 10.6, 32, 'ladrillo', LAD);
  for (const [a, b] of [[61.2, 62.1], [64.5, 65.5], [67.9, 68.9], [71.1, 71.6]])
    caja(a, b, 0, 9.7, 10.05, 10.6, 'ladrillo', LAD);
  caja(61.2, 71.6, 9.7, HC, 10.05, 10.6, 'ladrillo', LAD);
  caja(61.2, 71.6, HC, HC + 0.12, 10.02, 10.6, 'concreto', COP);
  techo(61.2, 74.4, 10.6, 32, HC + 0.03, 'concreto', TEJ);
  for (const [a, b] of [[62.1, 64.5], [65.5, 67.9], [68.9, 71.1]]) {
    ventana('frente', a, b, 3.3, 9.7, 10.6, {vidrio: 0x62727a, marco: MAR, nx: 2, ny: 5});
    ventana('frente', a, b, 0.05, 2.9, 10.6, {vidrio: VID, marco: MAR, nx: 2});
    caja(a, b, 2.9, 3.3, 10.45, 10.6, 'metal', OSC);
  }
  baranda('frente', 61.3, 71.5, HC + 0.12, 10.3, {alto: 0.6, color: AMA, cada: 1.7});

  // ---------- 5. THREE-STOREY OFFICE BLOCK ----------
  const HO = 10.6, OX = 74.35, OR = 90.05;
  const pisos = [[0.7, 2.9], [3.7, 6.2], [7.0, 9.5]];
  caja(OX, OR, 0, HO, 0.5, 32, 'ladrillo', LAD);
  const paso = (OR - OX - 0.7) / 6, va = 1.2;
  // brick piers with recessed vertical window strips
  let px = OX;
  for (let i = 0; i < 6; i++) {
    const c = OX + 0.35 + paso * (i + 0.5), a = c - va / 2, b = c + va / 2;
    caja(px, a, 0, HO, 0.12, 0.5, 'ladrillo', LAD);
    caja(a, b, 9.5, HO, 0.12, 0.5, 'ladrillo', LAD);
    caja(a, b, 2.9, 3.7, 0.12, 0.5, 'ladrillo', LAD);
    caja(a, b, 0, 0.7, 0.12, 0.5, 'ladrillo', LAD);
    pano('frente', a, b, 6.2, 7.0, 0.46, 'metal', 0x54524f);
    for (let k = 0; k < 3; k++) {
      ventana('frente', a, b, pisos[k][0], pisos[k][1], 0.5, {vidrio: VID, marco: MAR, ny: k ? 3 : 2});
      if (k) pano('frente', a + 0.1, b - 0.1, pisos[k][0] + 0.1, pisos[k][0] + 0.75, 0.42, 'liso', 0xb9bdb9);
    }
    px = b;
  }
  caja(px, OR, 0, HO, 0.12, 0.5, 'ladrillo', LAD);
  caja(OX, OR, HO, HO + 0.12, 0.1, 0.5, 'concreto', COP);
  techo(OX, OR, 0.5, 32, HO + 0.03, 'concreto', TEJ);

  // oblique side facing the court
  const Q0 = [OX, 0.12], Q1 = [71.6, 10.05];
  const LQ = Math.hypot(Q1[0] - Q0[0], Q1[1] - Q0[1]);
  const ux = (Q1[0] - Q0[0]) / LQ, uz = (Q1[1] - Q0[1]) / LQ;
  const obl = (s0, s1, y0, y1, o, mat, col) => {
    const f = (s, y) => [Q0[0] + ux * s - uz * o, y, Q0[1] + uz * s + ux * o];
    cuad(f(s0, y0), f(s1, y0), f(s1, y1), f(s0, y1), mat, col);
  };
  obl(0, LQ, 0, HO, 0, 'ladrillo', LAD);
  cuad([OX, HO, 5], [OX, HO, 10.6], [71.6, HO, 10.05], [OX, HO, 0.12], 'concreto', TEJ);
  obl(0, LQ, HO - 0.12, HO, 0.03, 'concreto', COP);
  for (let i = 0; i < 4; i++) {
    const s = 1.35 + i * 2.35, e = s + 1.2;
    obl(s, e, 3.7, 9.5, 0.02, 'metal', 0x4a4845);
    obl(s, e, 0.3, 2.9, 0.02, 'metal', MAR);
    for (let k = 0; k < 3; k++) {
      const [y0, y1] = pisos[k];
      obl(s + 0.08, e - 0.08, k ? y0 + 0.8 : 0.4, y1 - 0.08, 0.04, 'vidrio', VID);
      if (k) obl(s + 0.08, e - 0.08, y0 + 0.08, y0 + 0.72, 0.04, 'liso', 0xb9bdb9);
      obl(s + 0.08, e - 0.08, y1 - 0.85, y1 - 0.78, 0.05, 'metal', MAR);
    }
  }
  baranda('frente', OX + 0.1, OR - 0.1, HO + 0.12, 0.35, {alto: 0.5, color: AMA, cada: 1.7});
  baranda('der', 0.4, 58.9, HO, OR - 0.15, {alto: 0.5, color: AMA, cada: 2.6});
  baranda('izq', 0.6, 10.4, HO, OX + 0.1, {alto: 0.5, color: AMA, cada: 1.7});
  foco(74.9, HO + 0.1, 0.3);
  foco(75.8, HO + 0.1, 0.3);

  // ---------- 6. REAR VOLUMES ----------
  const ZB = 59.2;
  caja(OX, OR, 0, HO, 32, ZB, 'ladrillo', LAD);
  techo(OX, OR, 32, ZB, HO + 0.03, 'concreto', TEJ);
  caja(32.2, OX, 0, 9.6, 30, ZB, 'ladrillo', LAD2);
  techo(36, OX, 32, ZB, 9.63, 'concreto', TEJ);
  caja(32.2, OX, 9.6, 9.75, ZB - 0.35, ZB + 0.03, 'concreto', COP);
  // right side windows, same rhythm
  for (let i = 0; i < 22; i++) {
    const z = 1.6 + i * 2.6;
    for (let k = 0; k < 3; k++)
      ventana('der', z, z + 1.2, pisos[k][0], pisos[k][1], OR, {vidrio: VID, marco: MAR, ny: 2});
    pano('der', z, z + 1.2, 6.2, 7.0, OR + 0.02, 'metal', 0x54524f);
  }
  // rear: office windows and blind studio wall with concrete strips
  for (let i = 0; i < 6; i++) {
    const c = OX + 0.35 + paso * (i + 0.5);
    for (let k = 0; k < 3; k++)
      ventana('fondo', c - 0.6, c + 0.6, pisos[k][0], pisos[k][1], ZB, {vidrio: VID, marco: MAR, ny: 2});
    pano('fondo', c - 0.6, c + 0.6, 6.2, 7.0, ZB + 0.02, 'metal', 0x54524f);
  }
  for (let i = 1; i < 8; i++) {
    const x = 32.2 + i * (OX - 32.2) / 8;
    caja(x - 0.18, x + 0.18, 0, 9.6, ZB, ZB + 0.07, 'concreto', CON);
  }
  pano('fondo', 50.2, 53.8, 0, 3.6, ZB + 0.03, 'metal', 0x6d7070);
  rejilla(34, 48, 7.2, 8.2, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.6, margenY: 0.05});
  // rooftop equipment
  for (const [x, z] of [[45, 38], [53, 38], [61, 46], [45, 48]]) {
    caja(x, x + 2.6, 9.6, 11, z, z + 2, 'metal', 0xb4b7b6);
    pano('frente', x + 0.2, x + 2.4, 9.9, 10.8, z - 0.02, 'metal', 0x6a6e70);
  }
  caja(80, 84, HO, 12.6, 18, 22, 'ladrillo', LAD2);
  techo(80, 84, 18, 22, 12.63, 'concreto', TEJ);
}
