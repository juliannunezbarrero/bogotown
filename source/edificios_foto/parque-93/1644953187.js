export const medidas = { ancho: 27.8, fondo: 33.7, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb08c69, CLARO = 0xbda58c, OSC = 0x93704f, SOF = 0x8a6a50;
  const VID = 0x8fa3b3, VOSC = 0x3d4850, MAR = 0x5b5a50, REJ = 0x2f3b38, ALERO = 0x626861, TERR = 0x94775f;
  const S = 3.0, H = 2.8, N = 4, TOP = 14.7;
  const base = i => S + i * H;

  // convex four-point prism (plan points [x, z])
  function prisma(q, y0, y1, mat, col, tapas = true){
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    if (tapas){
      for (const y of [y0, y1])
        cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], mat, col);
    }
  }
  function sofito(x0, x1, z0, z1, y, col){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }
  // faceted bay: brick bands with continuous angled glass between them
  function mirador(q, col){
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
    const cz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    const g = q.map(p => [p[0] + (cx - p[0]) * 0.05, p[1] + (cz - p[1]) * 0.05]);
    for (let i = 0; i <= N; i++){
      const y0 = i === 0 ? S : base(i) - 0.45;
      const y1 = i === N ? TOP : base(i) + 0.8;
      prisma(q, y0, y1, 'ladrillo', col);
      if (i === N) continue;
      const a = base(i) + 0.8, b = base(i + 1) - 0.45;
      for (let k = 0; k < 3; k++){
        const p = g[k], r = g[k + 1];
        cuad([p[0], a, p[1]], [r[0], a, r[1]], [r[0], b, r[1]], [p[0], b, p[1]], 'vidrio', VID);
      }
      for (const k of [1, 2])
        caja(g[k][0] - 0.045, g[k][0] + 0.045, a, b, g[k][1] - 0.045, g[k][1] + 0.045, 'metal', MAR);
      const mx = g[1][0] * 0.35 + g[2][0] * 0.65, mz = g[1][1] * 0.35 + g[2][1] * 0.65;
      caja(mx - 0.035, mx + 0.035, a, b, mz - 0.035, mz + 0.035, 'metal', MAR);
    }
  }

  // ---------- main masses, raised over the open ground floor ----------
  caja(0.3, 19.4, S, TOP, 0.7, 32.9, 'ladrillo', LAD);
  sofito(0.3, 19.4, 0.7, 32.9, S, SOF);
  caja(19.4, 26.9, S, TOP, 0.7, 11.4, 'ladrillo', LAD);
  sofito(19.4, 26.9, 0.7, 11.4, S, SOF);
  caja(19.4, 25.9, S, TOP, 11.4, 15.3, 'ladrillo', LAD);
  sofito(19.4, 25.9, 11.4, 15.3, S, SOF);
  caja(26.9, 27.3, S, TOP, 0.7, 6.6, 'ladrillo', LAD);
  sofito(26.9, 27.3, 0.7, 6.6, S, SOF);
  // large blank wall towards the side courtyard
  prisma([[19.4, 15.3], [27.6, 15.3], [27.6, 15.9], [19.4, 16.4]], S, 16.2, 'ladrillo', LAD);
  // rear block
  caja(19.4, 22.3, S, TOP, 20.1, 32.9, 'ladrillo', CLARO);
  sofito(19.4, 22.3, 20.1, 32.9, S, SOF);
  prisma([[22.3, 20.1], [26.3, 20.1], [26.3, 30.9], [22.3, 32.9]], S, TOP, 'ladrillo', CLARO);

  // ---------- main facade relief ----------
  prisma([[21.3, 0.7], [21.8, 0], [27.0, 0], [27.3, 0.7]], S, TOP, 'ladrillo', LAD);
  prisma([[17.4, 0.7], [17.7, 0.15], [18.0, 0.15], [18.3, 0.7]], S, TOP, 'ladrillo', LAD);
  prisma([[0.3, 0.7], [0.9, 0], [6.4, 0], [6.4, 0.7]], S, TOP, 'ladrillo', LAD);
  caja(10.6, 14.8, S, TOP, 0.35, 0.7, 'ladrillo', LAD);
  sofito(10.6, 14.8, 0.35, 0.7, S, SOF);
  mirador([[6.4, 0.7], [6.4, 0], [9.4, 0], [10.6, 0.7]], LAD);

  const cols = [
    [1.2, 3.3, 0, 2], [3.9, 6.1, 0, 2], [11.0, 14.2, 0.35, 1],
    [15.2, 17.2, 0.7, 2], [18.5, 21.1, 0.7, 1]
  ];
  for (let i = 0; i < N; i++){
    const y0 = base(i) + 0.8, y1 = base(i) + 2.35;
    cols.forEach(([a, b, p, nx], k) => {
      ventana('frente', a, b, y0, y1, p, { vidrio: k === 4 ? VOSC : VID, marco: MAR, nx });
      caja(a - 0.12, b + 0.12, y1, y1 + 0.14, p - 0.1, p, 'ladrillo', OSC);
      caja(a - 0.05, b + 0.05, y0 - 0.14, y0, p - 0.08, p, 'ladrillo', OSC);
      if (k === 4) caja(b - 0.62, b - 0.54, y0, y1, p - 0.07, p, 'metal', MAR);
    });
  }

  // ---------- right side, front block ----------
  mirador([[26.9, 6.6], [27.6, 7.0], [27.6, 10.2], [26.9, 11.4]], LAD);
  const balcon = [[25.9, 11.4], [27.62, 11.95], [27.62, 15.3], [25.9, 15.3]];
  for (let i = 0; i <= N; i++){
    prisma(balcon, i === 0 ? S : base(i) - 0.4, i === N ? TOP : base(i) + 0.45, 'ladrillo', LAD);
    if (i === N) continue;
    baranda('der', 12.0, 15.25, base(i) + 0.45, 27.52, { alto: 0.6, color: REJ, cada: 0.16 });
    ventana('der', 11.7, 15.1, base(i) + 0.45, base(i) + 2.35, 25.9, { vidrio: VOSC, marco: MAR, nx: 3 });
    for (const [a, b] of [[1.3, 3.4], [4.1, 6.2]]){
      const y0 = base(i) + 0.8, y1 = base(i) + 2.35;
      ventana('der', a, b, y0, y1, 27.3, { vidrio: VID, marco: MAR, nx: 2 });
      caja(27.3, 27.4, y1, y1 + 0.14, a - 0.1, b + 0.1, 'ladrillo', OSC);
      caja(27.3, 27.38, y0 - 0.14, y0, a - 0.05, b + 0.05, 'ladrillo', OSC);
    }
  }
  aviso('der', 12.3, 14.1, 3.12, 3.42, 27.65, '93B 31', { fondo: LAD, tinta: 0x2a211b });

  // ---------- side courtyard windows ----------
  for (let i = 0; i < N; i++){
    const y0 = base(i) + 0.8, y1 = base(i) + 2.2;
    ventana('der', 17.2, 19.2, y0, y1, 19.4, { vidrio: VOSC, marco: MAR, nx: 2 });
    ventana('fondo', 19.7, 21.0, y0, y1, 16.38, { vidrio: VOSC, marco: MAR, nx: 2 });
  }

  // ---------- right side, rear block with two faceted bays ----------
  mirador([[26.3, 20.1], [27.6, 21.1], [27.6, 23.2], [26.3, 24.0]], CLARO);
  mirador([[26.3, 26.0], [27.05, 26.8], [27.3, 29.3], [26.3, 30.6]], CLARO);
  caja(26.3, 26.85, 0, TOP, 24.0, 26.0, 'ladrillo', CLARO);

  // ---------- recessed ground floor ----------
  caja(1.5, 18.5, 0, S, 2.8, 32.4, 'ladrillo', OSC);
  caja(18.5, 20.6, 0, S, 7.0, 16.0, 'ladrillo', OSC);
  caja(18.5, 25.4, 0, S, 20.3, 30.2, 'ladrillo', CLARO);
  caja(20.6, 27.3, 0, S, 15.35, 15.85, 'ladrillo', LAD);
  caja(16.6, 18.1, 0, S, 1.1, 2.8, 'ladrillo', LAD);
  caja(23.8, 26.4, 0, S, 1.1, 3.6, 'ladrillo', LAD);
  caja(25.2, 26.4, 0, S, 8.2, 10.2, 'ladrillo', LAD);
  caja(0.9, 1.9, 0, S, 1.1, 2.8, 'ladrillo', LAD);
  caja(8.4, 9.6, 0, S, 1.1, 2.8, 'ladrillo', LAD);
  // glazed lobby entrance beside the drive-through
  ventana('frente', 18.7, 20.5, 0.05, 2.6, 7.0, { vidrio: VOSC, marco: 0x2b2622, nx: 3 });
  ventana('der', 7.3, 11.5, 0.05, 2.6, 20.6, { vidrio: VOSC, marco: 0x2b2622, nx: 5 });
  ventana('der', 3.4, 6.4, 0.3, 2.5, 18.5, { vidrio: VOSC, marco: 0x2b2622, nx: 3 });
  // garage door and service windows
  pano('frente', 3.0, 7.6, 0, 2.5, 2.77, 'metal', 0x4b4038);
  for (let k = 1; k < 5; k++) caja(3.0, 7.6, k * 0.5, k * 0.5 + 0.04, 2.73, 2.8, 'metal', 0x342c27);
  ventana('frente', 10.4, 12.6, 0.9, 2.4, 2.8, { vidrio: VOSC, marco: MAR, nx: 2 });
  ventana('frente', 13.4, 15.8, 0.9, 2.4, 2.8, { vidrio: VOSC, marco: MAR, nx: 2 });
  ventana('der', 20.9, 23.3, 0.5, 2.5, 25.4, { vidrio: VOSC, marco: MAR, nx: 3 });
  ventana('der', 26.6, 29.6, 0.5, 2.5, 25.4, { vidrio: VOSC, marco: MAR, nx: 3 });

  // ---------- penthouse and terraces ----------
  const P = 17.0;
  techo(0.4, 19.4, 0.8, 32.8, TOP + 0.02, 'concreto', TERR);
  techo(19.4, 25.8, 0.8, 15.2, TOP + 0.02, 'concreto', TERR);
  caja(2.0, 25.4, TOP, P, 3.5, 15.3, 'ladrillo', LAD);
  caja(2.0, 19.4, TOP, P, 15.3, 31.0, 'ladrillo', LAD);
  caja(19.4, 25.0, TOP, P, 20.3, 30.0, 'ladrillo', CLARO);
  techo(2.2, 19.2, 3.7, 30.8, P + 0.02, 'concreto', 0x8b8780);
  techo(19.2, 25.2, 3.7, 15.1, P + 0.02, 'concreto', 0x8b8780);
  techo(19.4, 24.8, 20.5, 29.8, P + 0.02, 'concreto', 0x8b8780);

  // glazed boxes with oversailing metal eaves on the main facade
  for (const [a, b] of [[2.8, 7.4], [10.4, 15.6]]){
    caja(a, b, TOP, 16.7, 1.1, 3.5, 'vidrio', VID);
    ventana('frente', a, b, TOP, 16.7, 1.1, { vidrio: VID, marco: MAR, nx: 4 });
    ventana('der', 1.1, 3.5, TOP, 16.7, b, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 1.1, 3.5, TOP, 16.7, a, { vidrio: VID, marco: MAR, nx: 2 });
    caja(a - 0.5, b + 0.5, 16.7, 17.0, 0.5, 3.9, 'metal', ALERO);
    sofito(a - 0.5, b + 0.5, 0.5, 3.9, 16.7, ALERO);
    inclinado(a - 0.5, b + 0.5, 17.0, 0.5, 17.4, 3.9, 'metal', ALERO);
    for (const x of [a - 0.5, b + 0.5])
      cuad([x, 17.0, 0.5], [x, 17.0, 3.9], [x, 17.4, 3.9], [x, 17.2, 2.2], 'metal', ALERO);
    cuad([a - 0.5, 17, 3.9], [b + 0.5, 17, 3.9], [b + 0.5, 17.4, 3.9], [a - 0.5, 17.4, 3.9], 'metal', ALERO);
  }
  // sloping brick parapet wall near the corner
  cuad([18.6, TOP, 2.6], [25.4, TOP, 2.6], [25.4, 15.3, 2.6], [18.6, 17.5, 2.6], 'ladrillo', LAD);
  cuad([18.6, TOP, 3.5], [25.4, TOP, 3.5], [25.4, 15.3, 3.5], [18.6, 17.5, 3.5], 'ladrillo', LAD);
  cuad([18.6, 17.5, 2.6], [25.4, 15.3, 2.6], [25.4, 15.3, 3.5], [18.6, 17.5, 3.5], 'ladrillo', OSC);
  cuad([18.6, TOP, 2.6], [18.6, TOP, 3.5], [18.6, 17.5, 3.5], [18.6, 17.5, 2.6], 'ladrillo', LAD);
  cuad([25.4, TOP, 2.6], [25.4, TOP, 3.5], [25.4, 15.3, 3.5], [25.4, 15.3, 2.6], 'ladrillo', LAD);

  // penthouse on the right side
  ventana('der', 4.0, 7.6, TOP, 16.6, 25.4, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('der', 8.2, 10.2, TOP, 16.6, 25.4, { vidrio: VOSC, marco: MAR, nx: 2 });
  ventana('der', 11.6, 15.0, TOP, 16.6, 25.4, { vidrio: VOSC, marco: MAR, nx: 3 });
  caja(25.0, 26.7, 16.7, 17.05, 3.3, 8.1, 'metal', ALERO);
  sofito(25.0, 26.7, 3.3, 8.1, 16.7, ALERO);

  // terrace railings
  const rb = { alto: 0.65, color: REJ, cada: 0.2 };
  baranda('frente', 1.0, 2.7, TOP, 0.25, rb);
  baranda('frente', 7.5, 10.2, TOP, 0.4, rb);
  baranda('frente', 15.8, 21.4, TOP, 0.85, rb);
  baranda('frente', 21.9, 26.8, TOP, 0.2, rb);
  baranda('der', 0.8, 6.6, TOP, 27.15, rb);
  baranda('der', 7.0, 10.2, TOP, 27.42, rb);
  baranda('der', 12.0, 15.25, TOP, 27.45, rb);
  baranda('izq', 0.9, 32.7, TOP, 0.45, { alto: 0.65, color: REJ, cada: 0.3 });
  baranda('der', 11.6, 15.2, P, 25.25, rb);

  // rear block: set-back faceted top with crown terrace
  const atico = [[25.0, 20.4], [26.5, 21.3], [26.5, 23.2], [25.0, 23.9]];
  prisma(atico, TOP, 16.6, 'vidrio', VID, false);
  for (const k of [1, 2])
    caja(atico[k][0] - 0.05, atico[k][0] + 0.05, TOP, 16.6, atico[k][1] - 0.05, atico[k][1] + 0.05, 'metal', MAR);
  prisma([[24.9, 20.3], [26.8, 21.1], [26.8, 23.4], [24.9, 24.0]], 16.6, 17.4, 'ladrillo', CLARO);
  baranda('der', 21.15, 23.4, 17.4, 26.7, rb);
  baranda('der', 21.1, 23.2, TOP, 27.45, rb);
  baranda('der', 26.8, 29.3, TOP, 26.95, rb);
  ventana('der', 26.4, 29.6, TOP, 16.6, 25.0, { vidrio: VID, marco: MAR, nx: 3 });
  // tall chimney tower with sloping top
  caja(24.6, 26.85, TOP, 19.0, 24.0, 25.9, 'ladrillo', CLARO);
  caja(24.6, 26.1, 19.0, 19.6, 24.0, 25.9, 'ladrillo', CLARO);
  cuad([26.1, 19.6, 24.0], [26.85, 19.0, 24.0], [26.85, 19.0, 25.9], [26.1, 19.6, 25.9], 'ladrillo', OSC);

  // brick chimneys
  for (const [x, z, y] of [[4.4, 4.2, 18.6], [12.2, 4.2, 18.6], [23.6, 8.6, 18.9], [23.8, 13.0, 18.9], [9.0, 20.0, 18.5], [15.0, 27.0, 18.5]]){
    caja(x, x + 1.5, P, y, z, z + 1.1, 'ladrillo', LAD);
    caja(x + 0.3, x + 1.2, y, y + 0.12, z + 0.25, z + 0.85, 'concreto', 0x6d625a);
  }
  // stair and lift housing
  caja(15.6, 19.2, P, 18.8, 16.6, 20.6, 'ladrillo', LAD);

  // ---------- inferred left side and back ----------
  for (let i = 0; i < N; i++){
    const y0 = base(i) + 0.8, y1 = base(i) + 2.35;
    for (const [a, b] of [[4.0, 6.2], [11.0, 13.2], [20.0, 22.2], [27.0, 29.2]])
      ventana('izq', a, b, y0, y1, 0.3, { vidrio: VID, marco: MAR, nx: 2 });
    for (const [a, b] of [[1.6, 4.0], [5.4, 8.6], [10.2, 12.6], [14.0, 17.2], [18.6, 21.0]]){
      ventana('fondo', a, b, y0, y1, 32.9, { vidrio: VID, marco: MAR, nx: 2 });
      caja(a - 0.1, b + 0.1, y1, y1 + 0.14, 32.9, 32.98, 'ladrillo', OSC);
    }
  }
  for (const [a, b] of [[3.4, 7.4], [9.4, 13.4]])
    ventana('fondo', a, b, TOP, 16.6, 31.0, { vidrio: VID, marco: MAR, nx: 3 });
  for (const [a, b] of [[3.0, 6.0], [8.0, 11.0], [13.0, 16.0]])
    ventana('fondo', a, b, 0.8, 2.5, 32.4, { vidrio: VOSC, marco: MAR, nx: 3 });
  baranda('fondo', 0.6, 22.0, TOP, 32.7, { alto: 0.65, color: REJ, cada: 0.3 });
}
