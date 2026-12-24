export const medidas = { ancho: 38.4, fondo: 22.9, alto: 37.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TR = 0xb9a88c, TR2 = 0xb3a184, TR3 = 0xbfaf94, PIL = 0xac9c82, BASE = 0xa8967a;
  const OSC = 0x3a3028, SOF = 0x6e5d4b, MAD = 0x8a5228, MAD2 = 0x74431f;
  const VID = [0x2c3a4a, 0x334458, 0x28333f, 0x3b4c60], VOS = 0x232b32;
  const VERDE = 0x14603c, ROJO = 0xc8282c, GRIS = 0x6f7370;

  // ---------- tower ----------
  const Y0 = 5.9, S0 = 7.5, HV = 2.0, PISO = 3.05, N = 9, YT = 35.8, YR = 35.2;
  const ZB = 18.2, D = 0.45;
  const F = [[0.5, 2.4], [6.5, 0.8], [12.7, 0.1], [18.9, 0.1], [25, 0.8], [31, 2.4]];

  function linea(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    // o > 0 goes outwards
    const P = (s, y, o) => [ax + dx * s + dz * o, y, az + dz * s - dx * o];
    return { L, P };
  }

  function fachada(ax, az, bx, bz, n, esqA, esqB, frontal){
    const { L, P } = linea(ax, az, bx, bz);
    const paso = L / n;
    // horizontal travertine bands
    for (let j = 0; j <= N; j++){
      const y0 = j === 0 ? Y0 : S0 + (j - 1) * PISO + HV;
      const y1 = j === N ? YT : S0 + j * PISO;
      cuad(P(0, y0, 0), P(L, y0, 0), P(L, y1, 0), P(0, y1, 0), 'concreto', [TR, TR2, TR3][j % 3]);
      cuad(P(0, y1, 0), P(L, y1, 0), P(L, y1, -D), P(0, y1, -D), 'concreto', TR);
      if (j > 0) cuad(P(0, y0, 0), P(L, y0, 0), P(L, y0, -D), P(0, y0, -D), 'concreto', 0x85765f);
      if (j === N) cuad(P(0, YR, -D), P(L, YR, -D), P(L, YT, -D), P(0, YT, -D), 'concreto', TR2);
    }
    const gA = esqA ? 0.32 : 0, gB = esqB ? L - 0.32 : L;
    for (let j = 0; j < N; j++){
      const y0 = S0 + j * PISO, y1 = y0 + HV;
      if (!frontal){
        cuad(P(gA, y0, -D), P(gB, y0, -D), P(gB, y1, -D), P(gA, y1, -D), 'vidrio', VID[j % 3]);
      }
      for (let i = 0; i <= n; i++){
        const c = i * paso;
        const s0 = i === 0 ? 0 : (i === n && esqB ? L - 0.34 : c - 0.16);
        const s1 = i === n ? L : (i === 0 && esqA ? 0.34 : c + 0.16);
        if (frontal){
          if (i < n){
            const g0 = i === 0 ? gA : c, g1 = i === n - 1 ? gB : c + paso;
            cuad(P(g0, y0, -D), P(g1, y0, -D), P(g1, y1, -D), P(g0, y1, -D), 'vidrio', VID[(i * 3 + j * 5 + ((i * j) % 3)) % 4]);
          }
          cuad(P(s0, y0, -0.06), P(s1, y0, -0.06), P(s1, y1, -0.06), P(s0, y1, -0.06), 'concreto', PIL);
          if (i > 0) cuad(P(s0, y0, -0.06), P(s0, y0, -D), P(s0, y1, -D), P(s0, y1, -0.06), 'concreto', 0x978870);
          if (i < n) cuad(P(s1, y0, -0.06), P(s1, y0, -D), P(s1, y1, -D), P(s1, y1, -0.06), 'concreto', 0x978870);
        } else {
          const a = P(s0, y0, -0.06), b = P(s1, y0, -D - 0.03);
          caja(Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[2], b[2]), Math.max(a[2], b[2]), 'concreto', PIL);
        }
      }
    }
  }

  caja(1.1, 30.4, Y0 + 0.02, YR - 0.05, 3.1, 17.6, 'liso', 0x3a3a3a);
  for (let k = 0; k < 5; k++){
    const a = F[k], b = F[k + 1];
    fachada(a[0], a[1], b[0], b[1], 5, k === 0, k === 4, true);
    cuad([a[0], Y0, a[1]], [b[0], Y0, b[1]], [b[0], Y0, ZB], [a[0], Y0, ZB], 'concreto', SOF);
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [b[0], YR, ZB], [a[0], YR, ZB], 'concreto', 0x8c8880);
    // soffit panel joints
    for (let i = 0; i < 5; i++){
      const t = i / 5, x = a[0] + (b[0] - a[0]) * t + 0.03, z = a[1] + (b[1] - a[1]) * t + 0.1;
      cuad([x, Y0 - 0.015, z], [x + 0.06, Y0 - 0.015, z], [x + 0.06, Y0 - 0.015, 4.2], [x, Y0 - 0.015, 4.2], 'liso', OSC);
    }
  }
  fachada(31, 2.4, 31, ZB, 12, true, true, false);
  fachada(31, ZB, 0.5, ZB, 24, true, true, false);
  fachada(0.5, ZB, 0.5, 2.4, 12, true, true, false);

  // roof plant, set back behind the parapet
  caja(11, 20, YR - 0.05, 37.2, 8.5, 14.5, 'concreto', 0xa39780);
  caja(23, 26, YR - 0.05, 36.4, 9, 12, 'metal', 0x9a9c9c);
  caja(5, 7.5, YR - 0.05, 36.2, 10, 13, 'metal', 0x8f9292);
  ventana('frente', 14.5, 15.5, YR, 37, 8.5, { vidrio: VOS, marco: 0x55585a });

  // ---------- HDI SEGUROS lettering ----------
  function logo(ax, az, bx, bz, s, y, h, y2, h2, s2){
    const { P } = linea(ax, az, bx, bz), o = 0.04;
    const r = (a0, a1, b0, b1, c) => cuad(P(a0, b0, o), P(a1, b0, o), P(a1, b1, o), P(a0, b1, o), 'liso', c);
    const g = h * 0.25;
    r(s, s + g, y, y + h, VERDE);
    r(s + g, s + h * 0.6, y + h * 0.38, y + h * 0.62, ROJO);
    r(s + h * 0.6, s + h * 0.85, y, y + h, VERDE);
    const d = s + h;
    r(d, d + g, y, y + h, VERDE);
    r(d + g, d + h * 0.62, y, y + h * 0.22, VERDE);
    r(d + g, d + h * 0.62, y + h * 0.78, y + h, VERDE);
    r(d + h * 0.65, d + h * 0.9, y + h * 0.25, y + h * 0.75, VERDE);
    cuad(P(d + h * 0.62, y, o), P(d + h * 0.9, y + h * 0.25, o), P(d + h * 0.65, y + h * 0.25, o), P(d + h * 0.62, y + h * 0.22, o), 'liso', VERDE);
    cuad(P(d + h * 0.62, y + h, o), P(d + h * 0.9, y + h * 0.75, o), P(d + h * 0.65, y + h * 0.75, o), P(d + h * 0.62, y + h * 0.78, o), 'liso', VERDE);
    r(s + h * 2.05, s + h * 2.3, y, y + h, VERDE);
    const L = ['afgcd', 'afged', 'afedc', 'fedcb', 'abfgex', 'abcdef', 'afgcd'];
    const w = h2 * 0.66, t = h2 * 0.17;
    L.forEach((q, i) => {
      const x = s2 + i * h2 * 0.92, m = y2 + h2 / 2, T = y2 + h2;
      for (const e of q){
        if (e === 'a') r(x, x + w, T - t, T, GRIS);
        if (e === 'd') r(x, x + w, y2, y2 + t, GRIS);
        if (e === 'g') r(x, x + w, m - t / 2, m + t / 2, GRIS);
        if (e === 'f') r(x, x + t, m, T, GRIS);
        if (e === 'e') r(x, x + t, y2, m, GRIS);
        if (e === 'b') r(x + w - t, x + w, m, T, GRIS);
        if (e === 'c') r(x + w - t, x + w, y2, m, GRIS);
        if (e === 'x') cuad(P(x + w - t, y2, o), P(x + w, y2, o), P(x + w * 0.6, m, o), P(x + w * 0.6 - t, m, o), 'liso', GRIS);
      }
    });
  }
  logo(0.5, 2.4, 6.5, 0.8, 0.4, 34.25, 1.15, 34.4, 0.45, 3.2);
  logo(0.5, ZB, 0.5, 2.4, 0.5, 34.2, 1.25, 34.3, 0.8, 3.7);

  // ---------- recessed ground floor ----------
  caja(8.7, 28, 0, Y0, 3.7, 17.6, 'concreto', BASE);
  caja(3.8, 8.7, 0, Y0, 8.2, 17.6, 'concreto', BASE);
  // open passage at the left corner
  caja(3.8, 6, 0, 4.3, 3.2, 5.4, 'concreto', BASE);
  caja(3.8, 8.7, 4.3, Y0, 3.2, 8.2, 'concreto', BASE);
  // front skin with the big window recessed
  caja(8.7, 22.4, 0, Y0, 3.2, 3.7, 'concreto', BASE);
  caja(22.4, 26.2, 0, 1.2, 3.2, 3.7, 'concreto', BASE);
  caja(22.4, 26.2, 4.4, Y0, 3.2, 3.7, 'concreto', BASE);
  caja(26.2, 28, 0, Y0, 3.2, 3.7, 'concreto', BASE);
  ventana('frente', 22.4, 26.2, 1.2, 4.4, 3.7, { vidrio: VOS, marco: 0x1e1e1e, nx: 3, ny: 2 });
  // dark shadow joint between wall and soffit, dark plinth
  caja(3.75, 28.05, 5.62, 5.88, 3.14, 3.3, 'liso', OSC);
  caja(3.74, 3.9, 5.62, 5.88, 3.14, 17.6, 'liso', OSC);
  caja(3.76, 6.02, 0, 0.35, 3.16, 5.42, 'concreto', 0x6b6052);
  caja(8.68, 10.7, 0, 0.35, 3.16, 3.4, 'concreto', 0x6b6052);
  // stone panel joints
  for (const y of [1.5, 2.9, 4.4]){
    pano('frente', 8.75, 10.6, y, y + 0.025, 3.185, 'liso', 0x7f705a);
    pano('frente', 20.2, 22.3, y, y + 0.025, 3.185, 'liso', 0x7f705a);
  }
  pano('frente', 9.5, 10.3, 3.35, 4.15, 3.18, 'liso', 0x6e5136);
  // left side openings
  ventana('izq', 9.3, 10.5, 0, 3.6, 3.8, { vidrio: VOS, marco: 0x2a2521, ny: 2 });
  ventana('izq', 12.2, 14.8, 0.9, 3.9, 3.8, { vidrio: VOS, marco: 0x2a2521, nx: 3 });
  // recessed bay beside the annex
  caja(28, 31, 0, Y0, 4.3, 17.6, 'concreto', 0x8d7d66);
  ventana('frente', 28.05, 30.15, 1.1, 4.7, 4.3, { vidrio: VOS, marco: 0x1e1e1e, nx: 2, ny: 2 });
  // planter and hedge
  caja(20.4, 30.2, 0, 0.6, 2.5, 3.2, 'concreto', TR2);
  caja(28, 30.2, 0, 0.6, 3.2, 4.3, 'concreto', TR2);
  caja(20.5, 30.1, 0.6, 1.2, 2.6, 3.15, 'liso', 0x2f4424);

  // ---------- timber entrance ----------
  const E = [[10.8, 3.1], [11.6, 1.7], [13.5, 0.95], [17.3, 0.95], [19.2, 1.7], [20, 3.1]];
  const cx = 15.4, sup = (x, z) => [cx + (x - cx) * 0.86, 4.35, Math.min(3.2, z + 1.15)];
  caja(10.6, 20.2, 0, 0.18, 2.3, 3.2, 'concreto', 0xcfcac0);
  caja(11.3, 19.5, 0, 0.18, 1.4, 2.3, 'concreto', 0xcfcac0);
  caja(12.8, 18, 0, 0.18, 0.7, 1.4, 'concreto', 0xcfcac0);
  const costillas = [4, 6, 11, 6, 4];
  for (let k = 0; k < 5; k++){
    const a = E[k], b = E[k + 1], za = a[1] + 0.12, zb = b[1] + 0.12;
    const ta = sup(a[0], za), tb = sup(b[0], zb);
    cuad([a[0], 0.1, za], [b[0], 0.1, zb], [b[0], 3.3, zb], [a[0], 3.3, za], 'vidrio', 0x38424a);
    cuad([a[0], 3.3, za], [b[0], 3.3, zb], tb, ta, 'vidrio', 0x3d3a36);
    cuad(ta, tb, [tb[0], 4.35, 3.2], [ta[0], 4.35, 3.2], 'liso', MAD2);
    const n = costillas[k];
    for (let i = 0; i < n + (k === 4 ? 1 : 0); i++){
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      const puerta = x > 13.95 && x < 17.2;
      caja(x - 0.06, x + 0.06, puerta ? 2.75 : 0.1, 3.32, z - 0.14, Math.min(3.2, z + 0.16), 'liso', i % 2 ? MAD : 0x935a2e);
      const s = sup(x, z), z1 = Math.min(3.2, s[2]);
      cuad([x - 0.06, 3.32, z - 0.14], [x + 0.06, 3.32, z - 0.14], [s[0] + 0.06, 4.45, z1 - 0.05], [s[0] - 0.06, 4.45, z1 - 0.05], 'liso', MAD);
      for (const q of [-0.06, 0.06])
        cuad([x + q, 3.32, z - 0.14], [x + q, 3.3, Math.min(3.2, z + 0.16)], [s[0] + q, 4.3, z1], [s[0] + q, 4.45, z1 - 0.05], 'liso', MAD2);
    }
  }
  caja(13.85, 17.3, 2.65, 2.85, 0.78, 1.12, 'liso', MAD);
  caja(13.85, 13.99, 0.1, 2.7, 0.78, 1.12, 'liso', MAD);
  caja(17.17, 17.31, 0.1, 2.7, 0.78, 1.12, 'liso', MAD);
  ventana('frente', 13.99, 17.17, 0.18, 2.65, 1.05, { vidrio: 0x2b3338, marco: 0x4a4a48, nx: 4, grosor: 0.05 });

  // ---------- right annex ----------
  caja(30.2, 33, 0, 5.5, 2.2, 17.6, 'concreto', BASE);
  for (let i = 0; i < 3; i++)
    ventana('frente', 30.45 + i * 0.85, 31.05 + i * 0.85, 0.5, 4.5, 2.2, { vidrio: VOS, marco: 0x2a2521 });
  caja(33, 37.2, 0, 6.4, 0.5, 12, 'concreto', TR);
  // slightly raked top of the sign wall
  cuad([33, 6.4, 0.5], [37.2, 6.4, 0.5], [37.2, 6.85, 0.5], [33, 6.42, 0.5], 'concreto', TR);
  cuad([33, 6.42, 0.5], [37.2, 6.85, 0.5], [37.2, 6.85, 0.9], [33, 6.42, 0.9], 'concreto', TR3);
  cuad([33, 6.4, 0.9], [37.2, 6.4, 0.9], [37.2, 6.85, 0.9], [33, 6.42, 0.9], 'concreto', TR2);
  cuad([37.2, 6.4, 0.5], [37.2, 6.4, 0.9], [37.2, 6.85, 0.9], [37.2, 6.85, 0.5], 'concreto', TR2);
  caja(37.2, 38.3, 0, 2.7, 0.7, 6, 'concreto', TR2);
  caja(37.2, 38.3, 0, 5.5, 6, 22.5, 'concreto', BASE);
  caja(33, 37.2, 0, 5.5, 12, 22.5, 'concreto', BASE);
  ventana('frente', 34.45, 35.35, 0.65, 2.65, 0.5, { vidrio: VOS, marco: 0x2a2521 });
  ventana('frente', 35.75, 36.65, 0.65, 2.65, 0.5, { vidrio: VOS, marco: 0x2a2521 });
  for (const y of [1.6, 3.2, 4.0])
    pano('frente', 33.02, 34.3, y, y + 0.025, 0.485, 'liso', 0x8d7d66);
  logo(33, 0.5, 37.2, 0.5, 0.75, 4.75, 1.2, 4.1, 0.45, 0.8);
  for (let i = 0; i < 4; i++)
    ventana('der', 8 + i * 3.5, 10 + i * 3.5, 1.2, 3.8, 38.3, { vidrio: VOS, marco: 0x2a2521, nx: 2 });

  // ---------- low rear volume ----------
  caja(6.2, 33, 0, 5.5, 17.6, 22.5, 'concreto', BASE);
  techo(6.2, 38.3, 18.25, 22.5, 5.52, 'concreto', 0x8c8880);
  rejilla(7, 37.6, 1, 4, 10, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.5, { vidrio: VOS, marco: 0x2a2521, nx: 2 });
  }, { margenX: 0.5, margenY: 0.1 });
  logo(6.2, 22.5, 6.2, 18.6, 0.5, 4.1, 0.9, 3.5, 0.4, 0.5);
  ventana('izq', 19.6, 21.6, 0, 2.7, 6.2, { vidrio: VOS, marco: 0x2a2521, nx: 2 });
}
