export const medidas = { ancho: 36.6, fondo: 33.1, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8e7e3, BL2 = 0xdcdbd6, GR = 0x8d8c88, NEG = 0x1d1f22, VID = 0x2f3336, VAT = 0x3b3634, BEI = 0x75675b;
  const H = 18.3, P = 3.5;
  const wOpt = (nx) => ({ vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });

  // square beam between two points
  function barra(p, q, w, color) {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
    const u = d.map(v => v / L);
    const hl = Math.sqrt(u[0] * u[0] + u[2] * u[2]);
    const s = hl < 0.01 ? [1, 0, 0] : [-u[2] / hl, 0, u[0] / hl];
    const n = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]];
    const c = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    const pt = (o, k) => [0, 1, 2].map(i => o[i] + (s[i] * c[k][0] + n[i] * c[k][1]) * w / 2);
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4;
      cuad(pt(p, k), pt(q, k), pt(q, m), pt(p, m), 'metal', color);
    }
  }

  // ---------- RIGHT BLOCK (main street) ----------
  caja(13, 36.4, 0, H - 0.5, 2.1, 32.8, 'concreto', BL);
  caja(13, 18.5, 0, H, 1.2, 2.1, 'concreto', BL);
  caja(33.8, 36.4, 0, H, 1.5, 2.1, 'concreto', BL);
  // continuous white bands, windows recessed between them
  let yb = 0;
  for (let k = 0; k < 5; k++) {
    const y0 = k * P + 1.0, y1 = k * P + 2.4;
    caja(18.5, 33.8, yb, y0, 1.5, 2.1, 'concreto', BL);
    yb = y1;
    if (k === 0) {
      caja(18.5, 21.5, y0, y1, 1.5, 2.1, 'concreto', BL);
      caja(27.5, 33.8, y0, y1, 1.5, 2.1, 'concreto', BL);
      ventana('frente', 21.5, 27.5, y0, y1, 2.1, wOpt(4));
    } else {
      caja(19.9, 20.7, y0, y1, 1.75, 2.1, 'concreto', BL);
      caja(28.5, 29.3, y0, y1, 1.75, 2.1, 'concreto', BL);
      ventana('frente', 18.5, 19.9, y0, y1, 2.1, wOpt(1));
      ventana('frente', 20.7, 28.5, y0, y1, 2.1, wOpt(5));
      ventana('frente', 29.3, 33.8, y0, y1, 2.1, wOpt(3));
    }
  }
  caja(18.5, 33.8, yb, H, 1.5, 2.1, 'concreto', BL);
  // garage door
  pano('frente', 29.8, 33, 0, 2.5, 1.46, 'metal', 0x3a3c3e);
  for (let i = 1; i < 6; i++) pano('frente', 29.8, 33, i * 0.42, i * 0.42 + 0.04, 1.43, 'metal', NEG);
  // planter
  caja(14.5, 29, 0, 0.9, 0.2, 0.4, 'concreto', BL);
  caja(14.5, 29, 0, 0.75, 0.4, 1.5, 'liso', 0x46543a);
  caja(28.8, 29, 0, 0.9, 0.4, 1.5, 'concreto', BL);

  // parapets, right block
  caja(13, 13.3, H - 0.5, H, 2.1, 32.8, 'concreto', BL);
  caja(36.1, 36.4, H - 0.5, H, 2.1, 32.8, 'concreto', BL);
  caja(13.3, 36.1, H - 0.5, H, 32.5, 32.8, 'concreto', BL);
  techo(13.3, 36.1, 2.1, 32.5, H - 0.47, 'concreto', GR);

  // ---------- LEFT TOWER ----------
  const HL = 17.9;
  caja(0.4, 13, 0, HL - 0.4, 13, 32.8, 'concreto', BL);
  caja(0.4, 13, HL - 0.4, HL, 13, 13.3, 'concreto', BL);
  caja(0.4, 0.7, HL - 0.4, HL, 13.3, 32.8, 'concreto', BL);
  caja(0.7, 13, HL - 0.4, HL, 32.5, 32.8, 'concreto', BL);
  techo(0.7, 13, 13.3, 32.5, HL - 0.37, 'concreto', GR);

  // small square windows flanking the atrium
  for (let k = 1; k < 5; k++) {
    const y = k * P + 1.25;
    ventana('frente', 2.3, 2.95, y, y + 0.7, 13, wOpt(1));
    ventana('izq', 2.7, 3.4, y, y + 0.75, 13, wOpt(1));
  }

  // rooftop plant rooms
  caja(24, 32, H - 0.5, 20, 13, 21, 'concreto', BL2);
  pano('frente', 26, 27, H - 0.4, 19.6, 12.97, 'metal', 0x6d7072);
  caja(5, 10, HL - 0.4, 19.2, 20, 25, 'concreto', BL2);
  for (let i = 0; i < 3; i++) caja(16 + i * 2.2, 17.5 + i * 2.2, H - 0.5, H + 0.5, 24, 25.5, 'metal', 0x9a9d9f);

  // ---------- SIDES AND BACK (inferred) ----------
  for (let k = 0; k < 5; k++) {
    const y0 = k * P + 1.0, y1 = y0 + 1.4;
    ventana('izq', 16, 17.4, y0, y1, 0.4, wOpt(1));
    ventana('izq', 18.2, 25.4, y0, y1, 0.4, wOpt(5));
    ventana('izq', 26.2, 30.4, y0, y1, 0.4, wOpt(3));
    ventana('fondo', 2.5, 9.5, y0, y1, 32.8, wOpt(5));
    ventana('fondo', 12, 19, y0, y1, 32.8, wOpt(5));
    if (k > 0) ventana('fondo', 21.5, 33.5, y0, y1, 32.8, wOpt(8));
    if (k > 0) {
      ventana('der', 15.5, 16.2, y0 + 0.3, y1, 36.4, wOpt(1));
      ventana('der', 24, 24.7, y0 + 0.3, y1, 36.4, wOpt(1));
    }
  }
  pano('fondo', 25, 28, 0, 2.6, 32.83, 'metal', 0x55585a);

  // ---------- GLASS ATRIUM ----------
  const A = [13, 5], B = [8.6, 6], C = [4.2, 13];
  const A2 = [13, 9.5], B2 = [10.9, 10.97], C2 = [8, 13];
  const Y0 = 4.3, YE = 13.8, YR = 17.2;
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const low = [], up = [];
  for (let i = 0; i <= 5; i++) { low.push(mix(A, B, i / 5)); up.push(mix(A2, B2, i / 5)); }
  for (let i = 1; i <= 8; i++) { low.push(mix(B, C, i / 8)); up.push(mix(B2, C2, i / 8)); }
  const ys = [Y0, 7.0, 8.1, 10.5, 11.6, YE];
  const v3 = (p, y) => [p[0], y, p[1]];
  for (let i = 0; i < low.length; i++) {
    barra(v3(low[i], Y0), v3(low[i], YE), 0.17, NEG);
    barra(v3(low[i], YE), v3(up[i], YR), 0.17, 0x3a3e42);
    if (i === low.length - 1) break;
    const p = low[i], q = low[i + 1];
    for (let j = 0; j < 5; j++) {
      cuad(v3(p, ys[j]), v3(q, ys[j]), v3(q, ys[j + 1]), v3(p, ys[j + 1]), 'vidrio', j % 2 ? BEI : VAT);
    }
    cuad(v3(p, YE), v3(q, YE), v3(up[i + 1], YR), v3(up[i], YR), 'vidrio', 0x4a4f54);
  }
  const tramos = [[A, B], [B, C]];
  for (const s of tramos) {
    for (const y of [4.4, 6.0, 8.1, 9.8, 11.6]) barra(v3(s[0], y), v3(s[1], y), 0.07, NEG);
    barra(v3(s[0], YE), v3(s[1], YE), 0.18, NEG);
  }
  for (const f of [0.33, 0.67]) {
    const a = mix(A, A2, f), b = mix(B, B2, f), c = mix(C, C2, f), y = YE + (YR - YE) * f;
    barra(v3(a, y), v3(b, y), 0.07, 0x3a3e42);
    barra(v3(b, y), v3(c, y), 0.07, 0x3a3e42);
  }
  barra(v3(A2, YR), v3(C2, YR), 0.2, NEG);
  cuad(v3(A2, YR), v3(C2, YR), [13, YR, 13], [13, YR, 13], 'concreto', GR);
  // exposed space frame above the ridge
  for (let i = 0; i < 6; i++) {
    const p = mix(A2, C2, i / 6), q = mix(A2, C2, (i + 1) / 6), m = mix(p, q, 0.5);
    barra(v3(p, YR), v3(m, YR + 0.7), 0.07, NEG);
    barra(v3(m, YR + 0.7), v3(q, YR), 0.07, NEG);
  }
  barra(v3(mix(A2, C2, 1 / 12), YR + 0.7), v3(mix(A2, C2, 11 / 12), YR + 0.7), 0.08, NEG);

  // ---------- LOW ENTRANCE BLOCK, oblique front ----------
  const D = [0.4, 13], E = [10, 0.6], dx = E[0] - D[0], dz = E[1] - D[1];
  const LW = Math.sqrt(dx * dx + dz * dz), ux = dx / LW, uz = dz / LW;
  // t along the wall, o outwards
  const W = (t, y, o) => [D[0] + ux * t + uz * o, y, D[1] + uz * t - ux * o];
  const muro = (t0, t1, y0, y1, o, mat, col) => cuad(W(t0, y0, o), W(t1, y0, o), W(t1, y1, o), W(t0, y1, o), mat, col);
  const T0 = 5.6, T1 = 13, YD = 2.8, R = -1.5;
  muro(0, T0, 0, YD, 0, 'concreto', BL);
  muro(T1, LW, 0, YD, 0, 'concreto', BL);
  muro(0, LW, YD, 4.3, 0, 'concreto', BL);
  cuad(W(T0, 0, 0), W(T0, 0, R), W(T0, YD, R), W(T0, YD, 0), 'concreto', BL);
  cuad(W(T1, 0, 0), W(T1 - 0.6, 0, R), W(T1 - 0.6, YD, R), W(T1, YD, 0), 'concreto', BL);
  cuad(W(T0, YD, 0), W(T1, YD, 0), W(T1, YD, R), W(T0, YD, R), 'liso', BL2);
  cuad(W(T0, 0.03, 0), W(T1, 0.03, 0), W(T1, 0.03, R), W(T0, 0.03, R), 'ladrillo', 0x8f6a5a);
  // entrance glazing with dark grilles at both ends
  const TE = T1 - 0.6;
  muro(T0, TE, 0, YD, R, 'vidrio', 0x4a5054);
  muro(T0, TE, YD - 0.22, YD, R + 0.04, 'metal', NEG);
  for (let i = 0; i <= 7; i++) {
    muro(T0 + i * 0.19, T0 + i * 0.19 + 0.09, 0, YD, R + 0.05, 'metal', NEG);
    muro(TE - i * 0.19 - 0.09, TE - i * 0.19, 0, YD, R + 0.05, 'metal', NEG);
  }
  for (const t of [7.9, 9.0, 10.1]) muro(t, t + 0.08, 0, YD, R + 0.05, 'metal', NEG);
  muro(T0, TE, 0, 0.1, R + 0.05, 'metal', NEG);
  // roof and street-side wall
  cuad([0.4, 4.3, 13], [10, 4.3, 0.6], [13, 4.3, 0.6], [13, 4.3, 13], 'concreto', 0xb9b8b3);
  pano('frente', 10, 13, 0, 4.3, 0.6, 'concreto', BL);
  caja(13, 14.5, 0, 4.3, 0.6, 1.2, 'concreto', BL);
  aviso('frente', 10.5, 11.2, 3.2, 3.5, 0.56, '94A', { fondo: 0x1f6b4a, tinta: 0xffffff });

  // ---------- LETTERING on the oblique wall ----------
  const F = {
    c: [[1, 1, 0, 1, 0, 0, 1, 0]],
    e: [[1, 0, 0, 0, 0, 1, 1, 1, 1, .5, 0, .5]],
    n: [[0, 0, 0, 1, 1, 1, 1, 0]],
    t: [[.3, 1.5, .3, 0, 1, 0], [0, 1, .9, 1]],
    r: [[0, 0, 0, 1, .8, 1]],
    o: [[0, 0, 0, 1, 1, 1, 1, 0, 0, 0]],
    d: [[1, 1.5, 1, 0, 0, 0, 0, 1, 1, 1]],
    g: [[1, 0, 0, 0, 0, 1, 1, 1, 1, -.5, 0, -.5]],
    i: [[.5, 0, .5, 1]],
    s: [[1, 1, 0, 1, 0, .5, 1, .5, 1, 0, 0, 0]],
    m: [[0, 0, 0, 1, 1, 1, 1, 0], [.5, 1, .5, 0]],
    a: [[0, 1, 1, 1, 1, 0, 0, 0, 0, .5, 1, .5]],
    h: [[0, 1.5, 0, 0], [0, 1, 1, 1, 1, 0]],
    '9': [[1, .7, 0, .7, 0, 1.5, 1, 1.5, 1, 0, 0, 0]],
    '4': [[0, 1.5, 0, .6, 1, .6], [1, 1.5, 1, 0]],
    '-': [[.3, .75, .7, .75]],
    '0': [[0, 0, 0, 1.5, 1, 1.5, 1, 0, 0, 0]],
    '2': [[0, 1.5, 1, 1.5, 1, .75, 0, .75, 0, 0, 1, 0]]
  };
  function trazo(t0, y0, t1, y1, w, col) {
    const a = t1 - t0, b = y1 - y0, l = Math.sqrt(a * a + b * b);
    const ex = a / l * w / 2, ey = b / l * w / 2;
    cuad(W(t0 - ex - ey, y0 - ey + ex, 0.04), W(t0 - ex + ey, y0 - ey - ex, 0.04),
      W(t1 + ex + ey, y1 + ey - ex, 0.04), W(t1 + ex - ey, y1 + ey + ex, 0.04), 'liso', col);
  }
  function texto(str, t, y, sx, sy, adv, w, girado) {
    for (let k = 0; k < str.length; k++) {
      const g = F[str[k]];
      if (!g) continue;
      for (const l of g) {
        for (let i = 0; i + 3 < l.length; i += 2) {
          const x0 = l[i] * sx + k * adv, v0 = l[i + 1] * sy, x1 = l[i + 2] * sx + k * adv, v1 = l[i + 3] * sy;
          if (girado) trazo(t + v0, y - x0, t + v1, y - x1, w, col0);
          else trazo(t + x0, y + v0, t + x1, y + v1, w, col0);
        }
      }
    }
  }
  const col0 = 0x25262a;
  texto('centro de negocios manhattan', 1.7, 3.4, 0.21, 0.27, 0.3, 0.055, false);
  texto('94-02', 3.3, 2.65, 0.32, 0.3, 0.46, 0.08, true);
  // chevron logo in relief
  for (let i = 0; i < 3; i++) {
    const t = 11.1 + i * 0.38;
    trazo(t, 3.4, t + 0.65, 4.1 - i * 0.12, 0.08, 0xb4b3af);
    trazo(t, 3.4, t + 0.55, 3.0, 0.08, 0xb4b3af);
  }
  // same logo beside the garage
  for (let i = 0; i < 3; i++) {
    const x = 34.3 + i * 0.35, z = 1.46;
    cuad([x, 2.2, z], [x + 0.1, 2.2, z], [x + 0.7, 2.85, z], [x + 0.6, 2.85, z], 'liso', 0xa9a8a4);
    cuad([x, 2.2, z], [x + 0.1, 2.2, z], [x + 0.6, 1.75, z], [x + 0.5, 1.75, z], 'liso', 0xa9a8a4);
  }
}
