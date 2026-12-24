export const medidas = { ancho: 16.7, fondo: 45.5, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a5f4d, PANEL = 0x80594a, BAND = 0x85594a, GREY = 0x9ba3aa, ORANGE = 0xa4583a;
  const COPING = 0x91543f, GOLD = 0xa38c48, GOLD2 = 0x7d6a35, STEEL = 0x7c8185, DARK = 0x23262a;
  const RED = 0xa82f35, BLUE = 0x253a70, SIDE = 0x8d6a5a, ROOF = 0x8b8f90;

  // Oblique facade frame: s along the facade, y up, d outwards
  const Z0 = 6.07, W = 16.65, D = 5.8;
  const L = Math.sqrt(W * W + D * D), ux = W / L, uz = D / L;
  const P = (s, y, d) => [Math.min(16.65, Math.max(0, s * ux - d * uz)), y, Z0 - s * uz - d * ux];

  function ob(s0, s1, y0, y1, d0, d1, mat, col){
    cuad(P(s0, y0, d1), P(s1, y0, d1), P(s1, y1, d1), P(s0, y1, d1), mat, col);
    cuad(P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), mat, col);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), mat, col);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), mat, col);
    cuad(P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), mat, col);
  }
  // Raised stroke on the facade
  function seg(sa, ya, sb, yb, w, d0, d1, col, mat){
    const m = mat || 'liso';
    const dx = sb - sa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
    const a = [sa - ex + nx, ya - ey + ny], b = [sb + ex + nx, yb + ey + ny];
    const c = [sb + ex - nx, yb + ey - ny], e = [sa - ex - nx, ya - ey - ny];
    cuad(P(e[0], e[1], d1), P(c[0], c[1], d1), P(b[0], b[1], d1), P(a[0], a[1], d1), m, col);
    cuad(P(a[0], a[1], d0), P(a[0], a[1], d1), P(b[0], b[1], d1), P(b[0], b[1], d0), m, col);
    cuad(P(e[0], e[1], d0), P(c[0], c[1], d0), P(c[0], c[1], d1), P(e[0], e[1], d1), m, col);
  }

  // ---------- MASSING ----------
  caja(0, 16.1, 0, 6.6, 6.3, 44.28, 'liso', SIDE);
  // right boundary wall (bent)
  cuad([16.65, 0, 0.3], [16.17, 0, 17.5], [16.17, 6.9, 17.5], [16.65, 6.9, 0.3], 'ladrillo', SIDE);
  cuad([16.17, 0, 17.5], [16.55, 0, 45.4], [16.55, 6.9, 45.4], [16.17, 6.9, 17.5], 'ladrillo', SIDE);
  // back wall
  cuad([0, 0, 44.3], [16.55, 0, 45.4], [16.55, 6.9, 45.4], [0, 6.9, 44.3], 'ladrillo', SIDE);
  const zb = x => 44.3 + x * 1.1 / 16.55;
  for (let i = 0; i < 4; i++){
    const a = 1.8 + i * 3.7, b = a + 1.5;
    cuad([a - 0.08, 3.92, zb(a - 0.08) + 0.02], [b + 0.08, 3.92, zb(b + 0.08) + 0.02], [b + 0.08, 5.08, zb(b + 0.08) + 0.02], [a - 0.08, 5.08, zb(a - 0.08) + 0.02], 'metal', STEEL);
    cuad([a, 4, zb(a) + 0.04], [b, 4, zb(b) + 0.04], [b, 5, zb(b) + 0.04], [a, 5, zb(a) + 0.04], 'vidrio', 0x3a4650);
  }
  // left parapet
  caja(0, 0.2, 6.6, 6.9, 6.3, 44.28, 'liso', SIDE);

  // ---------- ROOF ----------
  cuad([0, 6.65, 6.07], [16.65, 6.65, 0.3], [16.17, 6.65, 17.5], [0, 6.65, 17.5], 'concreto', 0x85827c);
  cuad([0, 6.65, 17.5], [16.17, 6.65, 17.5], [16.55, 6.65, 45.4], [0, 6.65, 44.3], 'concreto', 0x85827c);
  const xl = 0.3, xr = 16.0, xm = 8.15, ye = 6.7, yr = 7.4, za = 8, zc = 44;
  cuad([xl, ye, za], [xm, yr, za], [xm, yr, zc], [xl, ye, zc], 'metal', ROOF);
  cuad([xm, yr, za], [xr, ye, za], [xr, ye, zc], [xm, yr, zc], 'metal', ROOF);
  for (const z of [za, zc]){
    cuad([xm, yr, z], [xl, 6.65, z], [xm, 6.65, z], [xr, 6.65, z], 'metal', ROOF);
  }
  caja(xm - 0.15, xm + 0.15, 7.3, 7.46, za, zc, 'metal', 0x74787a);
  for (let i = 0; i < 5; i++){
    const z = 12 + i * 6.6;
    for (const k of [-1, 1]){
      const x1 = xm + k * 1.5, x2 = xm + k * 6;
      const h = x => yr - Math.abs(x - xm) / 7.85 * 0.7 + 0.03;
      cuad([x1, h(x1), z], [x2, h(x2), z], [x2, h(x2), z + 1], [x1, h(x1), z + 1], 'liso', 0xc3cccb);
    }
  }

  // ---------- MAIN FACADE WALL ----------
  const A = 2.9, B = 7.9, M = 5.45, HT = 3.4;
  ob(0, A, 0, 7.35, -0.25, 0, 'ladrillo', BRICK);
  ob(B, L, 0, 7.35, -0.25, 0, 'ladrillo', BRICK);
  ob(A, B, HT, 7.35, -0.25, 0, 'ladrillo', BRICK);
  cuad(P(0, 6.6, -0.25), P(L, 6.6, -0.25), P(L, 7.35, -0.25), P(0, 7.35, -0.25), 'liso', SIDE);
  // orange plinth
  ob(B, 16.45, 0, 0.45, 0, 0.03, 'ladrillo', ORANGE);
  // band and projecting upper panel
  ob(1.75, 16.95, 3.42, 4.0, 0, 0.1, 'liso', BAND);
  ob(1.75, 16.75, 3.96, 4.05, 0, 0.25, 'liso', 0x6b483b);
  ob(1.75, 16.6, 4.05, 7.2, 0, 0.2, 'liso', PANEL);
  ob(5.3, 13.2, 4.07, 7.16, 0.2, 0.23, 'liso', GREY);
  for (let i = 1; i < 6; i++){
    const s = 5.3 + i * 7.9 / 6;
    ob(s - 0.008, s + 0.008, 4.07, 7.16, 0.23, 0.235, 'liso', 0x8f979e);
  }
  // brick coping
  ob(0, L, 7.2, 7.34, -0.25, 0.23, 'liso', ORANGE);
  ob(0, L, 7.34, 7.56, -0.3, 0.27, 'ladrillo', COPING);
  for (let s = 0.2; s < L - 0.2; s += 0.3){
    ob(s, s + 0.2, 7.36, 7.54, 0.27, 0.31, 'liso', 0x9b5c45);
  }
  ob(11.4, 11.65, 7.56, 7.74, -0.2, 0.05, 'liso', 0x45403d);

  // ---------- GOLD PILASTERS ----------
  for (const c of [2.05, 16.7]){
    ob(c - 0.34, c + 0.34, 0, 0.14, 0, 0.36, 'liso', GOLD);
    ob(c - 0.3, c + 0.3, 0.14, 0.28, 0, 0.32, 'liso', GOLD);
    ob(c - 0.24, c + 0.24, 0.28, 3.6, 0, 0.24, 'liso', GOLD);
    for (let i = 0; i < 5; i++){
      const q = c - 0.18 + i * 0.09;
      ob(q - 0.016, q + 0.016, 0.4, 3.45, 0.24, 0.247, 'liso', GOLD2);
    }
    ob(c - 0.27, c + 0.27, 3.52, 3.6, 0, 0.27, 'liso', GOLD);
    ob(c - 0.25, c + 0.25, 3.6, 3.8, 0, 0.26, 'liso', GOLD);
    ob(c - 0.3, c + 0.3, 3.8, 3.9, 0, 0.32, 'liso', GOLD);
    ob(c - 0.36, c + 0.36, 3.9, 4.04, 0, 0.38, 'liso', GOLD);
  }

  // ---------- ENTRANCE ----------
  const R = -0.9;
  cuad(P(A, 0, R), P(B, 0, R), P(B, HT, R), P(A, HT, R), 'vidrio', DARK);
  cuad(P(A, 0, -0.25), P(A, 0, R), P(A, HT, R), P(A, HT, -0.25), 'liso', 0x5f463c);
  cuad(P(B, 0, -0.25), P(B, 0, R), P(B, HT, R), P(B, HT, -0.25), 'liso', 0x5f463c);
  cuad(P(A, HT, -0.25), P(B, HT, -0.25), P(B, HT, R), P(A, HT, R), 'liso', 0x4a3a34);
  ob(A, B, 0, 0.06, R, 0.02, 'concreto', 0x8c8178);
  // steel frame and barred transom
  for (const s of [A + 0.05, M, B - 0.05]) ob(s - 0.05, s + 0.05, 0.06, HT, -0.14, -0.04, 'metal', STEEL);
  ob(A, B, 2.8, 2.89, -0.14, -0.03, 'metal', STEEL);
  ob(A, B, HT - 0.07, HT, -0.14, -0.03, 'metal', STEEL);
  cuad(P(A, 2.85, -0.12), P(B, 2.85, -0.12), P(B, HT, -0.12), P(A, HT, -0.12), 'vidrio', 0x2e353b);
  for (let s = A + 0.2; s < B - 0.1; s += 0.17){
    ob(s - 0.012, s + 0.012, 2.87, HT - 0.04, -0.1, -0.07, 'metal', 0x8d9295);
  }
  // half-open metal leaves with raised mouldings
  function hoja(sa, da, sb, db){
    const Q = (u, y, o) => P(sa + (sb - sa) * u, y, da + (db - da) * u + o);
    cuad(Q(0, 0.06, 0), Q(1, 0.06, 0), Q(1, 2.8, 0), Q(0, 2.8, 0), 'liso', 0x666b70);
    const linea = (u0, y0, u1, y1) => {
      const du = (u1 - u0) * 1.8, dy = y1 - y0, l = Math.sqrt(du * du + dy * dy);
      const nu = -dy / l * 0.018 / 1.8, ny = du / l * 0.018;
      cuad(Q(u0 - nu, y0 - ny, 0.025), Q(u1 - nu, y1 - ny, 0.025), Q(u1 + nu, y1 + ny, 0.025), Q(u0 + nu, y0 + ny, 0.025), 'liso', 0x92979b);
    };
    const marco = pts => {
      for (let i = 0; i < pts.length; i++){
        const p = pts[i], q = pts[(i + 1) % pts.length];
        linea(p[0], p[1], q[0], q[1]);
      }
    };
    for (const u of [0.16, 0.54]){
      const v = u + 0.3, m = u + 0.15;
      marco([[u, 0.3], [v, 0.3], [v, 0.65], [u, 0.65]]);
      marco([[u, 0.78], [v, 0.78], [v, 1.12], [u, 1.12]]);
      marco([[u, 1.3], [v, 1.3], [v, 2.05], [m, 2.4], [u, 2.05]]);
      marco([[u + 0.08, 1.45], [v - 0.08, 1.45], [v - 0.08, 1.95], [m, 2.15], [u + 0.08, 1.95]]);
    }
    linea(0.03, 0.1, 0.03, 2.76);
    linea(0.97, 0.1, 0.97, 2.76);
  }
  hoja(A + 0.1, -0.15, 4.95, -0.65);
  hoja(M + 0.05, -0.15, 7.3, -0.55);

  // ---------- WALL VENTS ----------
  for (const v of [[14.12, 2.86, 0.3, 0x3a2b25], [14.2, 2.28, 0.3, 0x3a2b25], [14.98, 2.88, 0.22, 0x6a4537]]){
    const s = v[0], y = v[1], w = v[2];
    ob(s - w / 2 - 0.03, s + w / 2 + 0.03, y - 0.03, y + 0.28, 0, 0.025, 'liso', 0x76503f);
    ob(s - w / 2, s + w / 2, y, y + 0.25, 0.025, 0.03, 'liso', v[3]);
    for (let i = 1; i < 4; i++) ob(s - w / 2, s + w / 2, y + i * 0.0625 - 0.006, y + i * 0.0625 + 0.006, 0.03, 0.04, 'liso', 0x8a6656);
    ob(s - 0.007, s + 0.007, y, y + 0.25, 0.03, 0.04, 'liso', 0x8a6656);
  }

  // ---------- RAISED LETTERING ----------
  const N = [[[0.1, 0], [0.1, 1], [0.9, 0], [0.9, 1]]];
  const F = {
    J: [[[0.75, 1], [0.75, 0.15], [0.45, -0.08], [0.05, 0]]],
    E: [[[0.9, 1], [0.1, 1], [0.1, 0], [0.9, 0]], [[0.1, 0.5], [0.75, 0.5]]],
    S: [[[0.9, 0.86], [0.5, 1], [0.12, 0.8], [0.22, 0.58], [0.8, 0.42], [0.88, 0.18], [0.5, 0], [0.08, 0.14]]],
    U: [[[0.1, 1], [0.1, 0.22], [0.35, 0], [0.65, 0], [0.9, 0.22], [0.9, 1]]],
    C: [[[0.9, 0.84], [0.6, 1], [0.3, 0.95], [0.08, 0.65], [0.08, 0.35], [0.3, 0.05], [0.6, 0], [0.9, 0.16]]],
    R: [[[0.1, 0], [0.1, 1], [0.65, 1], [0.88, 0.76], [0.65, 0.5], [0.1, 0.5]], [[0.5, 0.5], [0.95, 0]]],
    I: [[[0.5, 0], [0.5, 1]]],
    T: [[[0.02, 1], [0.98, 1]], [[0.5, 1], [0.5, 0]]],
    O: [[[0.35, 0], [0.08, 0.3], [0.08, 0.7], [0.35, 1], [0.65, 1], [0.92, 0.7], [0.92, 0.3], [0.65, 0], [0.35, 0]]],
    L: [[[0.1, 1], [0.1, 0], [0.88, 0]]],
    N: N,
    'Ñ': N.concat([[[0.15, 1.2], [0.4, 1.32], [0.65, 1.2], [0.9, 1.32]]]),
    V: [[[0.03, 1], [0.5, 0], [0.97, 1]]],
    A: [[[0.03, 0], [0.5, 1], [0.97, 0]], [[0.22, 0.35], [0.78, 0.35]]]
  };
  function texto(t, s, y, w, h, av, esp, grosor, col, big){
    for (let i = 0; i < t.length; i++){
      const c = t[i];
      if (c === ' '){ s += esp; continue; }
      const hh = big.indexOf(i) >= 0 ? h * 1.28 : h;
      const ww = c === 'I' ? w * 0.4 : w;
      for (const pl of F[c]) for (let k = 0; k + 1 < pl.length; k++){
        seg(s + pl[k][0] * ww, y + pl[k][1] * hh, s + pl[k + 1][0] * ww, y + pl[k + 1][1] * hh, grosor, 0.23, 0.36, col);
      }
      s += c === 'I' ? av * 0.55 : av;
    }
  }
  // supporting rails behind the letters
  ob(5.65, 12.65, 5.76, 5.83, 0.23, 0.27, 'metal', 0x4b4f54);
  ob(5.75, 12.65, 6.12, 6.18, 0.23, 0.27, 'metal', 0x6b7076);
  ob(7.75, 10.6, 5.0, 5.06, 0.23, 0.27, 'metal', 0x4b4f54);
  ob(7.75, 10.6, 5.3, 5.35, 0.23, 0.27, 'metal', 0x6b7076);
  texto('JESUCRISTO ES EL SEÑOR', 5.62, 5.75, 0.27, 0.48, 0.333, 0.28, 0.075, RED, [0, 17]);
  texto('UNIVERSAL', 8.2, 5.0, 0.215, 0.36, 0.268, 0.2, 0.06, BLUE, [0]);
  // heart logo
  const heart = [[0, -0.2], [-0.2, 0.03], [-0.19, 0.15], [-0.09, 0.19], [0, 0.1], [0.09, 0.19], [0.19, 0.15], [0.2, 0.03], [0, -0.2]];
  for (let i = 0; i < 8; i++){
    seg(7.95 + heart[i][0], 5.2 + heart[i][1], 7.95 + heart[i + 1][0], 5.2 + heart[i + 1][1], 0.075, 0.23, 0.36, RED);
  }
  seg(7.86, 5.17, 7.95, 5.1, 0.05, 0.23, 0.34, 0xe2e2e4);
  seg(7.95, 5.1, 8.05, 5.19, 0.05, 0.23, 0.34, 0xe2e2e4);

  // ---------- MENORAH ----------
  const ms = 1.1, my = 5.65, SIL = 0xc3c1ba;
  seg(ms, 5.12, ms, 5.95, 0.045, 0, 0.07, SIL, 'metal');
  seg(ms - 0.16, 5.1, ms + 0.16, 5.1, 0.06, 0, 0.07, SIL, 'metal');
  for (const r of [0.12, 0.24, 0.36]){
    for (let i = 0; i < 6; i++){
      const a = Math.PI + i * Math.PI / 6, b = a + Math.PI / 6;
      seg(ms + r * Math.cos(a), my + r * Math.sin(a), ms + r * Math.cos(b), my + r * Math.sin(b), 0.04, 0, 0.07, SIL, 'metal');
    }
    seg(ms - r, my, ms - r, my + 0.24, 0.04, 0, 0.07, SIL, 'metal');
    seg(ms + r, my, ms + r, my + 0.24, 0.04, 0, 0.07, SIL, 'metal');
  }

  // ---------- HANGING BLADE SIGN ----------
  caja(0.38, 0.46, 3.6, 4.5, 4.92, 5.8, 'liso', 0xd9d8dc);
  caja(0.39, 0.45, 4.5, 4.55, 4.92, 6.05, 'metal', 0x4a4a4a);
  caja(0.39, 0.45, 3.66, 3.71, 5.75, 6.05, 'metal', 0x4a4a4a);
  aviso('der', 4.96, 5.76, 3.68, 3.96, 0.47, 'UNIVERSAL', {fondo: 0xd9d8dc, tinta: BLUE});
  aviso('izq', 4.96, 5.76, 3.68, 3.96, 0.37, 'UNIVERSAL', {fondo: 0xd9d8dc, tinta: BLUE});
  for (const x of [0.365, 0.475]){
    const zc2 = 5.36, yc = 4.2;
    cuad([x, yc - 0.18, zc2], [x, yc + 0.03, zc2 - 0.21], [x, yc + 0.17, zc2 - 0.11], [x, yc + 0.08, zc2], 'liso', RED);
    cuad([x, yc - 0.18, zc2], [x, yc + 0.03, zc2 + 0.21], [x, yc + 0.17, zc2 + 0.11], [x, yc + 0.08, zc2], 'liso', RED);
  }
}
