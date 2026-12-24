export const medidas = { ancho: 30.2, fondo: 4.7, alto: 26.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d32, NEGRO2 = 0x34373d, MARCO = 0x1d1f22, GRIS = 0x55565a, BLANCO = 0xc9cbcc;
  const ROJO = 0xc8272b, VID = 0x8d9797, VIDOSC = 0x4a5457, ACERO = 0xd3d5d3;

  // ---------- helpers for oblique planes (u along the wall, y up, d outward) ----------
  function plano(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    const P = (u, y, d) => [ax + dx * u + dz * d, y, az + dz * u - dx * d];
    const q = (u0, u1, y0, y1, d, m, c) => cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
    const barra = (u0, u1, y0, y1, d0, d1, m, c) => {
      q(u0, u1, y0, y1, d1, m, c);
      cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
      cuad(P(u1, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u1, y1, d0), m, c);
      cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), m, c);
      cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
    };
    const trazo = (u0, y0, u1, y1, w, d, c) => {
      const l = Math.hypot(u1 - u0, y1 - y0), ex = (u1 - u0) / l * w / 2, ey = (y1 - y0) / l * w / 2;
      cuad(P(u0 - ex - ey, y0 - ey + ex, d), P(u1 + ex - ey, y1 + ey + ex, d),
           P(u1 + ex + ey, y1 + ey - ex, d), P(u0 - ex + ey, y0 - ey - ex, d), 'liso', c);
    };
    const disco = (u, y, ru, ry, d, c) => {
      const n = 6;
      for (let i = 0; i < n; i++){
        const t0 = -1.45 + 2.9 * i / n, t1 = -1.45 + 2.9 * (i + 1) / n;
        const a = Math.cos(t0) * ru, b = Math.cos(t1) * ru, ya = y + Math.sin(t0) * ry, yb = y + Math.sin(t1) * ry;
        cuad(P(u - a, ya, d), P(u + a, ya, d), P(u + b, yb, d), P(u - b, yb, d), 'liso', c);
      }
    };
    const texto = (s, u0, y0, w, h, gap, g, d, c) => {
      let u = u0;
      for (const ch of s){
        const t = LETRAS[ch];
        if (t) for (const k of t) trazo(u + k[0] * w, y0 + k[1] * h, u + k[2] * w, y0 + k[3] * h, g, d, c);
        u += w + gap;
      }
    };
    return { L, P, q, barra, trazo, disco, texto };
  }
  const T = [0, 1, 1, 1], M = [0, .5, 1, .5], B = [0, 0, 1, 0];
  const TL = [0, .5, 0, 1], TR = [1, .5, 1, 1], BL = [0, 0, 0, .5], BR = [1, 0, 1, .5];
  const LETRAS = {
    Y: [[0, 1, .5, .5], [1, 1, .5, .5], [.5, .5, .5, 0]],
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.22, .35, .78, .35]],
    M: [[0, 0, 0, 1], [0, 1, .5, .35], [.5, .35, 1, 1], [1, 1, 1, 0]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], M],
    O: [[0, 0, 0, 1], [1, 0, 1, 1], T, B],
    T: [T, [.5, 0, .5, 1]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    V: [[0, 1, .5, 0], [.5, 0, 1, 1]],
    P: [[0, 0, 0, 1], T, M, TR],
    E: [[0, 0, 0, 1], T, M, B],
    S: [T, TL, M, BR, B],
    '?': [T, TR, [.5, .5, 1, .5], [.5, .25, .5, .5], [.5, 0, .5, .06]],
    '0': [[0, 0, 0, 1], [1, 0, 1, 1], T, B],
    '1': [[.5, 0, .5, 1]],
    '2': [T, TR, M, BL, B],
    '3': [T, M, B, [1, 0, 1, 1]],
    '4': [TL, M, [1, 0, 1, 1]],
    '5': [T, TL, M, BR, B],
    '6': [T, [0, 0, 0, 1], M, BR, B],
    '8': [T, M, B, [0, 0, 0, 1], [1, 0, 1, 1]],
    '9': [T, TL, M, [1, 0, 1, 1], B]
  };

  // ================= BLACK SHOWROOM (right, main volume) =================
  const S = 5.75, H = 9.1, R = 8.8;
  caja(5.4, 27.7, 0, S + 0.05, 0.8, 4.7, 'liso', NEGRO2);

  // fascia prism following the lot outline
  const poli = [[5.4, .1], [9.1, 0], [27.7, .5], [30.1, 2.1], [30.2, 4.7], [5.4, 4.7]];
  for (let i = 0; i < poli.length; i++){
    const a = poli[i], b = poli[(i + 1) % poli.length];
    cuad([a[0], S, a[1]], [b[0], S, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'liso', NEGRO);
  }
  const celdas = [
    [[5.4, .1], [9.1, 0], [9.1, 4.7], [5.4, 4.7]],
    [[9.1, 0], [27.7, .5], [27.7, 4.7], [9.1, 4.7]],
    [[27.7, .5], [30.1, 2.1], [30.2, 4.7], [27.7, 4.7]]
  ];
  for (const c of celdas){
    cuad(...c.map(p => [p[0], S, p[1]]), 'liso', 0x3a3c40);
    cuad(...c.map(p => [p[0], R, p[1]]), 'concreto', 0x6d6e6e);
  }
  // fascia panel joints and edge trims
  const f1 = plano(5.4, .1, 9.1, 0), f2 = plano(9.1, 0, 27.7, .5), f3 = plano(27.7, .5, 30.1, 2.1), f4 = plano(30.1, 2.1, 30.2, 4.7);
  for (const [f, n] of [[f1, 2], [f2, 9], [f3, 1], [f4, 1]]){
    f.q(0, f.L, 7.72, 7.76, .012, 'liso', 0x1b1c20);
    f.q(0, f.L, H - .1, H, .015, 'metal', 0x44474d);
    f.q(0, f.L, S, S + .08, .015, 'metal', 0x1a1b1e);
    for (let i = 1; i < n; i++) f.q(f.L * i / n - .015, f.L * i / n + .015, S + .08, H - .1, .012, 'liso', 0x202126);
  }

  // glazing bays, recessed below the fascia
  const pg = 0.8;
  const bahias = [
    [5.65, 8.12, 4.2], [8.18, 11.0, 4.2],
    [11.32, 13.62, 3.45], [13.68, 16.27, 3.45], [16.33, 18.85, 3.45],
    [19.4, 22.02, 3.75], [22.08, 24.65, 3.75],
    [25.35, 26.52, 3.4], [26.58, 27.55, 3.4]
  ];
  for (const [a, b, t] of bahias){
    ventana('frente', a, b, .15, t, pg, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', a, b, t, S - .02, pg, { vidrio: 0x9aa39f, marco: MARCO });
  }
  // structural black columns
  for (const [a, b] of [[5.42, 5.65], [11.0, 11.32], [18.85, 19.4], [24.65, 25.35], [27.5, 27.7]])
    caja(a, b, 0, S, .58, .85, 'liso', NEGRO);
  caja(5.42, 27.7, 0, .15, .66, .85, 'concreto', 0x77787a);

  // security grilles in front of the glass
  baranda('frente', 5.65, 11.0, 0, .66, { alto: 3.3, color: 0x242628, cada: .3 });
  baranda('frente', 11.32, 18.85, 0, .66, { alto: 3.4, color: 0x242628, cada: .3 });
  baranda('frente', 25.35, 27.5, 0, .66, { alto: 3.35, color: 0x242628, cada: .3 });
  // framed double door
  caja(19.4, 24.65, 3.68, 3.82, .6, .82, 'metal', MARCO);
  for (const x of [19.4, 21.98, 24.53]) caja(x, x + .12, 0, 3.7, .6, .82, 'metal', MARCO);
  for (const x of [21.75, 22.3]) caja(x, x + .05, 1.1, 1.7, .66, .82, 'metal', 0xaaaaaa);

  // chamfered right corner and right side, recessed
  cuad([27.7, 0, .85], [29.6, 0, 2.3], [29.6, S, 2.3], [27.7, S, .85], 'liso', NEGRO2);
  cuad([29.6, 0, 2.3], [29.7, 0, 4.7], [29.7, S, 4.7], [29.6, S, 2.3], 'liso', NEGRO2);
  cuad([27.7, 0, 4.7], [29.7, 0, 4.7], [29.7, S, 4.7], [27.7, S, 4.7], 'liso', NEGRO2);
  const r1 = plano(27.7, .85, 29.6, 2.3), r2 = plano(29.6, 2.3, 29.7, 4.7);
  for (const r of [r1, r2]){
    r.q(.15, r.L - .15, .15, S - .05, .03, 'vidrio', VID);
    r.barra(0, .15, 0, S, 0, .1, 'liso', NEGRO);
    r.barra(r.L - .15, r.L, 0, S, 0, .1, 'liso', NEGRO);
    r.barra(r.L / 2 - .04, r.L / 2 + .04, .15, S, 0, .08, 'metal', MARCO);
    r.barra(.15, r.L - .15, 3.4, 3.5, 0, .08, 'metal', MARCO);
    r.barra(.15, r.L - .15, 0, .15, 0, .08, 'concreto', 0x77787a);
  }

  // corrugated light roof emerging behind the parapet
  const cx0 = 7.2, cx1 = 22.2, nr = 50, wr = (cx1 - cx0) / nr;
  inclinado(cx0, cx1, 8.8, 2.2, 9.85, 4.6, 'metal', 0xa9aaa6);
  for (let i = 0; i < nr; i++)
    inclinado(cx0 + i * wr, cx0 + (i + .5) * wr, 8.87, 2.2, 9.93, 4.6, 'metal', 0xd2d2cc);
  pano('fondo', cx0, cx1, 8.8, 9.9, 4.6, 'liso', NEGRO2);
  for (const x of [cx0, cx1])
    cuad([x, 8.75, 2.2], [x, 8.75, 4.6], [x, 9.88, 4.6], [x, 8.83, 2.2], 'liso', NEGRO2);
  // low dark gable at the right end
  for (const z of [3.1, 4.6]){
    cuad([23.1, 8.8, z], [25, 8.8, z], [25, 9.85, z], [23.1, 9.1, z], 'liso', NEGRO2);
    cuad([25, 8.8, z], [28.6, 8.8, z], [28.6, 9.15, z], [25, 9.85, z], 'liso', NEGRO2);
  }
  cuad([23.1, 9.1, 3.1], [25, 9.85, 3.1], [25, 9.85, 4.6], [23.1, 9.1, 4.6], 'metal', 0x4b4d50);
  cuad([25, 9.85, 3.1], [28.6, 9.15, 3.1], [28.6, 9.15, 4.6], [25, 9.85, 4.6], 'metal', 0x4b4d50);
  pano('izq', 3.1, 4.6, 8.8, 9.1, 23.1, 'liso', NEGRO2);
  pano('der', 3.1, 4.6, 8.8, 9.15, 28.6, 'liso', NEGRO2);
  caja(22.35, 22.95, 8.8, 10, 3, 3.6, 'liso', 0x1c1d1f);
  caja(23.6, 23.72, 8.8, 10, 2.8, 2.92, 'metal', 0x999b9b);

  // ================= YAMAHA MOTONOVA (left, oblique volume) =================
  const YH = 8.4, YR = 8.15, YB = 4.3, YW = 5.55;
  const e0 = [.15, 4.7], e1 = [1.5, 1.52], e2 = [5.4, .24], e3 = [5.4, 4.7];
  const i0 = [.5, 4.7], i1 = [1.8, 1.85], i2 = [5.4, .65];
  const muro = (a, b, y0, y1, m, c) => cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  muro(e0, e1, YW, YH, 'liso', GRIS); muro(e1, e2, YW, YH, 'liso', GRIS);
  muro(e0, e1, YB, YW, 'liso', BLANCO); muro(e1, e2, YB, YW, 'liso', BLANCO);
  muro(e0, e3, YB, YH, 'liso', GRIS); muro(e2, e3, YB, YH, 'liso', GRIS);
  muro(i0, i1, 0, YB, 'liso', 0x6a6c6e); muro(i1, i2, 0, YB, 'liso', 0x6a6c6e);
  muro(i0, e3, 0, YB, 'concreto', 0x8a8b8a); muro(i2, e3, 0, YB, 'liso', NEGRO2);
  const tapa = (y, m, c) => cuad([e0[0], y, e0[1]], [e1[0], y, e1[1]], [e2[0], y, e2[1]], [e3[0], y, e3[1]], m, c);
  tapa(YB, 'liso', 0xb4b6b6); tapa(YR, 'concreto', 0x77787a);

  const yl = plano(e0[0], e0[1], e1[0], e1[1]), yf = plano(e1[0], e1[1], e2[0], e2[1]);
  // horizontal slatted cladding
  for (const f of [yl, yf]){
    for (let k = 0; k < 15; k++){
      const y = YW + .06 + k * .185;
      f.q(0, f.L, y, y + .055, .02, 'liso', 0x34353a);
      f.q(0, f.L, y + .055, y + .085, .025, 'liso', 0x707176);
    }
    f.q(0, f.L, YH - .08, YH, .03, 'metal', 0x7b7c80);
    f.q(0, f.L, YW - .04, YW + .03, .03, 'liso', 0xe2e4e4);
  }
  // YAMAHA sign with emblem, MOTONOVA lettering
  yl.disco(.4, 7.0, .33, .4, .05, ROJO);
  yl.disco(.4, 7.0, .27, .33, .06, 0xe9e4e2);
  for (let k = 0; k < 3; k++){
    const t = Math.PI / 2 + k * Math.PI / 3;
    yl.trazo(.4 - Math.cos(t) * .18, 7 - Math.sin(t) * .23, .4 + Math.cos(t) * .18, 7 + Math.sin(t) * .23, .06, .07, ROJO);
  }
  yl.texto('YAMAHA', .92, 6.65, .28, .72, .13, .1, .07, ROJO);
  yl.texto('MOTONOVA', .55, 4.74, .2, .38, .1, .055, .04, 0x18191b);

  // left face ground floor: red canopy band and glazed entrance
  const gl = plano(i0[0], i0[1], i1[0], i1[1]), gf = plano(i1[0], i1[1], i2[0], i2[1]);
  gl.q(.25, gl.L - .2, .08, 3.75, .03, 'vidrio', VIDOSC);
  gl.barra(.2, gl.L - .15, 3.72, YB, 0, .22, 'liso', 0xb8242a);
  gl.barra(0, .22, 0, YB, 0, .16, 'liso', BLANCO);
  gl.barra(gl.L - .2, gl.L, 0, YB, 0, .16, 'liso', BLANCO);
  for (const u of [.95, gl.L / 2, 2.2]) gl.barra(u - .035, u + .035, .08, 3.72, 0, .08, 'metal', 0x2a2b2d);
  gl.barra(.22, gl.L - .2, 2.6, 2.68, 0, .08, 'metal', 0x2a2b2d);
  // front face shop windows
  gf.q(.25, gf.L - .28, .7, YB - .05, .03, 'vidrio', VIDOSC);
  gf.barra(0, gf.L, 0, .7, 0, .12, 'concreto', 0xaeb0af);
  gf.barra(0, .25, 0, YB, 0, .18, 'liso', BLANCO);
  gf.barra(gf.L - .28, gf.L, 0, YB, 0, .18, 'liso', BLANCO);
  gf.barra(1.68, 1.82, .7, YB, 0, .12, 'liso', 0xa8abad);
  gf.disco(1.98, 3.7, .1, .13, .06, 0xe8eeea);
  gf.texto('3156958119', 2.14, 3.55, .075, .3, .055, .035, .06, 0xf0f2f0);

  // ---------- small motorcycle billboard on the Yamaha roof ----------
  const zb = 3.9;
  for (const x of [1.5, 3.1, 4.8]) caja(x, x + .12, YR - .05, 11.3, zb + .06, zb + .18, 'metal', 0x3a3b3d);
  caja(6.4, 6.52, R - .05, 11.3, zb + .06, zb + .18, 'metal', 0x3a3b3d);
  caja(1.2, 6.9, 9.2, 11.5, zb, zb + .08, 'liso', 0xd9d6cf);
  aviso('frente', 4.5, 6.8, 10.8, 11.42, zb - .02, 'YAMAHA', { fondo: 0xd9d6cf, tinta: 0xc8472f });
  for (let k = 0; k < 5; k++) pano('frente', 4.75, 6.1 - (k % 2) * .25, 10.55 - k * .2, 10.62 - k * .2, zb - .02, 'liso', 0x55534f);
  aviso('frente', 4.6, 6.8, 9.25, 9.58, zb - .02, '317 4416363', { fondo: 0xd9d6cf, tinta: 0xc8472f });
  const mo = plano(1.2, zb, 6.9, zb);
  mo.trazo(.15, 10.25, 3, 10.55, .13, .02, 0xd07a4a);
  for (const u of [1.0, 2.3]){
    mo.disco(u, 9.82, .36, .4, .03, 0x26272a);
    mo.disco(u, 9.82, .2, .23, .04, 0x8b8b88);
  }
  mo.trazo(1.05, 9.9, 1.75, 10.35, .24, .05, 0x2c2e31);
  mo.trazo(1.4, 10.0, 2.0, 10.0, .38, .05, 0x3a3c3f);
  mo.trazo(1.6, 10.45, 2.1, 10.5, .25, .05, 0x2c2e31);
  mo.trazo(2.05, 10.6, 2.3, 9.85, .09, .06, 0x1c1d1f);
  mo.trazo(.75, 10.55, 1.4, 10.4, .12, .05, 0x2c2e31);
  mo.trazo(.2, 11.25, .7, 11.25, .22, .02, 0xd9603a);

  // ================= LARGE POLE BILLBOARD =================
  const px = 9.9, pz = 2.6, NL = 10;
  function tubo(r, y0, y1, c){
    for (let i = 0; i < NL; i++){
      const a = 2 * Math.PI * i / NL, b = 2 * Math.PI * (i + 1) / NL;
      const xa = px + r * Math.cos(a), za = pz + r * Math.sin(a), xb = px + r * Math.cos(b), zb2 = pz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb2], [xb, y1, zb2], [xa, y1, za], 'metal', c);
    }
  }
  tubo(.42, R - .05, 20.7, ACERO);
  tubo(.49, 14.2, 14.4, 0xb9bbba);
  // ladder
  for (const z of [2.4, 2.78]) caja(10.5, 10.55, 9.2, 20.7, z, z + .04, 'metal', 0xb0b2b1);
  for (let y = 9.4; y < 20.5; y += .45) pano('der', 2.4, 2.82, y, y + .05, 10.53, 'metal', 0xb0b2b1);
  for (const y of [9.6, 12.2, 14.8, 17.4, 20]) caja(10.25, 10.55, y, y + .07, 2.55, 2.65, 'metal', 0xb0b2b1);

  // supporting beams and lattice platform
  const Y0 = 21.1, Y1 = 26.1;
  caja(9.55, 10.25, 20.4, 20.9, .5, 4.5, 'metal', 0xc4c6c4);
  caja(5.2, 14.7, 20.5, 20.9, 3.9, 4.3, 'metal', 0xc4c6c4);
  caja(7.8, 12.0, 20.55, 20.9, 2.2, 2.5, 'metal', 0xc4c6c4);
  const dog = plano(10, .25, 15, 4.5), oso = plano(4.8, 4.5, 9.8, .25);
  for (const b of [dog, oso]){
    b.barra(0, b.L, Y0, Y1, -.14, 0, 'liso', 0xd5d8d4);
    b.q(0, b.L, Y0, Y1, -.14, 'metal', 0x55585a);
    b.barra(0, b.L, 20.85, 20.97, -.12, 0, 'metal', 0x3b3d40);
    b.barra(.7, b.L, 20.85, 20.93, .55, .63, 'metal', 0xaeb0b0);
    for (let k = 0; k <= 10; k++){
      const u = .75 + (b.L - .85) * k / 10;
      b.barra(u, u + .06, 20.85, 20.93, -.1, .6, 'metal', 0x3b3d40);
      b.barra(u, u + .05, 20.85, Y0 + .1, -.12, -.04, 'metal', 0x3b3d40);
    }
    // floodlight arms
    for (const u of [1.8, 3.6, 5.6]){
      b.barra(u, u + .05, 20.88, 20.94, .55, 1.25, 'metal', 0x77797a);
      b.barra(u - .1, u + .15, 20.88, 21.1, 1.1, 1.3, 'metal', 0x2a2b2d);
    }
  }
  // struts tying both faces together
  for (const y of [21.3, 23.5, 25.8]){
    caja(5.2, 14.6, y, y + .1, 4.3, 4.4, 'metal', 0x4d5054);
    caja(7.6, 12.2, y, y + .1, 2.2, 2.3, 'metal', 0x4d5054);
  }
  for (const x of [5.4, 7.6, 9.85, 12.1, 14.3]) caja(x, x + .1, 20.6, 25.9, 4.28, 4.38, 'metal', 0x4d5054);
  for (let k = 0; k < 4; k++){
    const x = 5.45 + k * 2.23;
    cuad([x, 21.3, 4.34], [x + .1, 21.3, 4.34], [x + 2.3, 25.8, 4.34], [x + 2.2, 25.8, 4.34], 'metal', 0x4d5054);
  }

  // face towards the right: OPE + golden dog
  const VERDE = 0x79ab7d;
  dog.q(.4, 2.35, 24.05, 25.55, .015, 'liso', VERDE);
  dog.q(.48, 2.27, 24.13, 25.47, .025, 'liso', 0xd5d8d4);
  dog.texto('OPE', .68, 24.4, .36, .8, .16, .14, .035, VERDE);
  dog.texto('300 592 8654', .4, 23.2, .13, .45, .08, .05, .02, 0x4f8259);
  dog.disco(3.65, 23.15, .72, 1.75, .02, 0xc39a68);
  dog.disco(3.1, 23.5, .24, .85, .03, 0xa87848);
  dog.disco(4.2, 23.5, .24, .85, .03, 0xa87848);
  dog.disco(3.65, 23.0, .42, .7, .035, 0xe0c8a2);
  dog.disco(3.65, 23.4, .17, .2, .045, 0x2b2422);
  dog.disco(3.65, 22.4, .19, .42, .045, 0xc87880);
  dog.disco(3.38, 23.95, .07, .09, .045, 0x2b2422);
  dog.disco(3.92, 23.95, .07, .09, .045, 0x2b2422);
  dog.texto('ME VES?', 4.62, 24.0, .16, .6, .085, .055, .02, 0x8aae90);

  // face towards the left: bear + QR code
  oso.q(0, oso.L, Y0, Y0 + .4, .015, 'liso', 0x232527);
  oso.texto('ME VES?', .3, 24.0, .2, .65, .1, .06, .02, VERDE);
  oso.texto('300 5928654', .3, 23.1, .12, .42, .07, .05, .02, 0x2d3130);
  oso.q(2.5, 4.3, Y0 + .4, 22.6, .02, 'liso', 0x25211f);
  oso.disco(3.4, 23.4, .82, 1.5, .025, 0x2a2523);
  oso.disco(2.82, 24.65, .24, .33, .03, 0x211d1b);
  oso.disco(3.98, 24.65, .24, .33, .03, 0x211d1b);
  oso.disco(3.4, 23.0, .37, .65, .035, 0xb7a68f);
  oso.disco(3.4, 23.25, .17, .2, .045, 0x151312);
  oso.disco(3.08, 23.9, .07, .09, .045, 0xc2ab88);
  oso.disco(3.72, 23.9, .07, .09, .045, 0xc2ab88);
  const qn = 13, qu = 4.6, qy = 22.35, qw = 1.7 / qn, qh = 3.1 / qn;
  for (let i = 0; i < qn; i++) for (let j = 0; j < qn; j++){
    const esquina = (i < 4 && j < 4) || (i < 4 && j > 8) || (i > 8 && j > 8);
    if (!esquina && (i * 7 + j * 5 + i * j * 3) % 5 < 2)
      oso.q(qu + i * qw, qu + (i + 1) * qw, qy + j * qh, qy + (j + 1) * qh, .02, 'liso', 0x5fa565);
  }
  for (const [i, j] of [[0, 0], [0, 9], [9, 9]]){
    const u = qu + i * qw, y = qy + j * qh;
    oso.q(u, u + 4 * qw, y, y + 4 * qh, .02, 'liso', 0x5fa565);
    oso.q(u + .6 * qw, u + 3.4 * qw, y + .6 * qh, y + 3.4 * qh, .03, 'liso', 0xd5d8d4);
    oso.q(u + 1.3 * qw, u + 2.7 * qw, y + 1.3 * qh, y + 2.7 * qh, .04, 'liso', 0x5fa565);
  }
}
