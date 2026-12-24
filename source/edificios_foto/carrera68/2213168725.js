export const medidas = { ancho: 10.2, fondo: 21.7, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x282a2e, BANDA = 0x1e2023, PANEL = 0x2d3034, VID = 0x46525a, CLARO = 0xb4beba, BLANCO = 0xe8eaea;
  const W = 10.2, X0 = 0.2, R = 2, CX = 2.2, CZ = 2, ZB = 16, N = 8, TOP = 17.4;

  // ---------- main volumes ----------
  caja(CX, W, 0, TOP, 0, ZB, 'liso', NEGRO);
  caja(X0, CX, 0, TOP, CZ, ZB, 'liso', NEGRO);
  caja(0.85, CX, 0, TOP, 0.65, CZ, 'liso', NEGRO);
  caja(X0, W, 0, 7, ZB, 21.6, 'liso', NEGRO);
  caja(X0, W, 7, 7.2, ZB, 21.6, 'concreto', 0x55575a);

  // ---------- rounded corner (t=0 on the side, t=PI/2 on the front) ----------
  const pt = (t, off, y) => [CX - (R + off) * Math.cos(t), y, CZ - (R + off) * Math.sin(t)];
  const paso = Math.PI / 2 / N;
  function curva(y0, y1, off, mat, col, tapas, i0 = 0, i1 = N){
    for (let i = i0; i < i1; i++){
      const a = i * paso, b = a + paso;
      cuad(pt(a, off, y0), pt(b, off, y0), pt(b, off, y1), pt(a, off, y1), mat, col);
      if (tapas){
        cuad(pt(a, 0, y0), pt(b, 0, y0), pt(b, off, y0), pt(a, off, y0), mat, col);
        cuad(pt(a, 0, y1), pt(b, 0, y1), pt(b, off, y1), pt(a, off, y1), mat, col);
      }
    }
  }
  function parteluz(t, y0, y1, col){
    const d = 0.012;
    cuad(pt(t - d, 0.05, y0), pt(t + d, 0.05, y0), pt(t + d, 0.05, y1), pt(t - d, 0.05, y1), 'metal', col);
  }
  curva(0, 3.1, 0, 'liso', NEGRO, false);

  // horizontal bands wrapping front, corner and side
  const bandas = [[3.1, 3.8, 0.15], [7.05, 7.6, 0.1], [10.75, 11.3, 0.1], [14.2, 15.9, 0.1], [17.15, TOP, 0.1]];
  for (const [y0, y1, s] of bandas){
    caja(CX, W, y0, y1, -s, 0, 'liso', BANDA);
    curva(y0, y1, s, 'liso', BANDA, true);
    caja(X0 - s, X0, y0, y1, CZ, ZB, 'liso', BANDA);
  }

  // ---------- glazed storeys ----------
  const pisos = [[3.8, 7.05, 9.95, 6], [7.6, 10.75, 9.95, 6], [11.3, 14.2, 6.35, 3]];
  pisos.forEach(([y0, y1, x1, nx], k) => {
    ventana('frente', CX, x1, y0, y1, 0, {vidrio: VID, marco: 0x24282b, grosor: 0.05, saliente: 0.06, nx: nx, ny: 1});
    curva(y0, y1, 0.02, 'vidrio', VID, false, k ? 1 : 0, N);
    if (k) curva(y0, y1, 0.02, 'vidrio', 0xa9b0ab, false, 0, 1);
    for (let i = 0; i <= N; i += 2) parteluz(Math.max(0.015, i * paso), y0, y1, 0x24282b);
  });
  // fourth storey: blind panel on the right and pale window trim
  caja(6.42, W, 11.3, 14.2, -0.06, 0, 'liso', PANEL);
  caja(6.34, 6.42, 11.3, 14.2, -0.12, 0, 'metal', 0xb9bab4);
  caja(CX, 6.42, 14.14, 14.2, -0.13, 0, 'metal', 0xa9aba7);
  curva(14.14, 14.2, 0.13, 'metal', 0xa9aba7, true);

  // top ribbon window
  ventana('frente', CX, 9.95, 15.9, 17.15, 0, {vidrio: CLARO, marco: 0x3a3d40, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1});
  curva(15.9, 17.15, 0.02, 'vidrio', CLARO, false);
  for (let i = 0; i <= N; i += 2) parteluz(Math.max(0.015, i * paso), 15.9, 17.15, 0x3a3d40);
  ventana('izq', CZ, 15.7, 15.9, 17.15, X0, {vidrio: CLARO, marco: 0x3a3d40, grosor: 0.05, saliente: 0.05, nx: 11, ny: 1});

  // right edge pier and downpipe
  caja(9.95, W, 0, TOP, -0.1, 0, 'liso', BANDA);
  caja(10.08, W, 0, 17.6, -0.2, -0.1, 'metal', 0xb0b4b4);

  // ---------- left side: pilasters and recessed panels ----------
  const bahia = (ZB - CZ) / 3;
  for (let i = 0; i <= 3; i++){
    const z = Math.min(ZB - 0.35, CZ + i * bahia);
    caja(0.1, X0, 3.8, 14.2, z, z + 0.35, 'liso', BANDA);
  }
  for (const [y0, y1] of pisos){
    for (let i = 0; i < 3; i++){
      const a = CZ + i * bahia + 0.35, b = i === 2 ? ZB - 0.35 : CZ + (i + 1) * bahia;
      pano('izq', a, b, y0, y1, X0 - 0.01, 'liso', PANEL);
      caja(0.13, X0, y1 - 0.62, y1 - 0.5, a, b, 'liso', BANDA);
    }
  }
  caja(0.12, X0, 0, 0.4, CZ, ZB, 'ladrillo', 0x7b4a3a);
  for (let i = 0; i < 3; i++)
    ventana('izq', 8.2 + i * 2.3, 9.9 + i * 2.3, 2.3, 2.95, X0, {vidrio: 0x7f8a8c, marco: 0x1b1d1f, nx: 2, ny: 1});
  ventana('izq', 17.2, 18.8, 4.4, 5.6, X0, {vidrio: VID, marco: 0x1b1d1f, nx: 2, ny: 1});

  // ---------- ground floor: roller shutters ----------
  function persiana(x0, x1){
    pano('frente', x0, x1, 0.05, 2.85, -0.015, 'metal', 0x303236);
    for (let y = 0.15; y < 2.8; y += 0.2) caja(x0, x1, y, y + 0.05, -0.045, 0, 'metal', 0x222427);
    caja(x0, x1, 2.85, 3.1, -0.1, 0, 'liso', BANDA);
  }
  persiana(2.45, 6.3);
  persiana(6.5, 9.1);
  for (const [a, b] of [[2.2, 2.45], [6.3, 6.5], [9.1, 9.22]]) caja(a, b, 0, 3.1, -0.1, 0, 'liso', BANDA);
  // service door
  caja(9.22, 9.95, 0, 2.3, -0.04, 0, 'metal', 0x34373a);
  caja(9.22, 9.95, 2.3, 3.1, -0.07, 0, 'liso', BANDA);
  caja(9.3, 9.36, 1, 1.2, -0.09, -0.04, 'metal', 0x9a9c9c);
  caja(9.5, 9.72, 1.45, 1.8, -0.055, -0.04, 'liso', 0xb8bab8);

  // ---------- signs ----------
  aviso('frente', 2.65, 5.45, 3.2, 3.7, -0.165, 'BONTRAGER', {fondo: BANDA, tinta: 0xf2f2f2});
  aviso('frente', 6.5, 9.2, 3.2, 3.7, -0.165, 'Continental', {fondo: BANDA, tinta: 0xf2f2f2});

  const F = {
    T: [0.7, [0, 1, 0.7, 1], [0.35, 1, 0.35, 0]],
    R: [0.65, [0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0.5], [0.6, 0.5, 0, 0.5], [0.3, 0.5, 0.65, 0]],
    E: [0.6, [0, 0, 0, 1], [0, 1, 0.6, 1], [0, 0.5, 0.5, 0.5], [0, 0, 0.6, 0]],
    K: [0.65, [0, 0, 0, 1], [0, 0.45, 0.6, 1], [0.15, 0.55, 0.65, 0]],
    b: [0.5, [0, 0, 0, 1], [0, 0.65, 0.5, 0.65], [0.5, 0.65, 0.5, 0], [0.5, 0, 0, 0]],
    i: [0.02, [0, 0, 0, 0.65], [0, 0.88, 0, 0.98]],
    k: [0.48, [0, 0, 0, 1], [0, 0.28, 0.42, 0.65], [0.12, 0.38, 0.48, 0]],
    e: [0.5, [0, 0, 0, 0.65], [0, 0.65, 0.5, 0.65], [0.5, 0.65, 0.5, 0.33], [0.5, 0.33, 0, 0.33], [0, 0, 0.5, 0]],
    h: [0.5, [0, 0, 0, 1], [0, 0.65, 0.5, 0.65], [0.5, 0.65, 0.5, 0]],
    o: [0.5, [0, 0, 0, 0.65], [0, 0.65, 0.5, 0.65], [0.5, 0.65, 0.5, 0], [0.5, 0, 0, 0]],
    u: [0.5, [0, 0.65, 0, 0], [0, 0, 0.5, 0], [0.5, 0, 0.5, 0.65]],
    s: [0.5, [0.5, 0.65, 0, 0.65], [0, 0.65, 0, 0.33], [0, 0.33, 0.5, 0.33], [0.5, 0.33, 0.5, 0], [0.5, 0, 0, 0]]
  };
  // map(u, v) places a flat drawing on the wall
  function trazo(map, u0, v0, u1, v1, g){
    const L = Math.hypot(u1 - u0, v1 - v0), dx = (u1 - u0) / L * g / 2, dy = (v1 - v0) / L * g / 2;
    cuad(map(u0 - dx - dy, v0 - dy + dx), map(u0 - dx + dy, v0 - dy - dx),
         map(u1 + dx + dy, v1 + dy - dx), map(u1 + dx - dy, v1 + dy + dx), 'liso', BLANCO);
  }
  function anchoTexto(txt, sep){
    let w = -sep;
    for (const c of txt) w += F[c][0] + sep;
    return w;
  }
  function texto(map, txt, ancho, alto, g, sep){
    const e = ancho / anchoTexto(txt, sep);
    let u = 0;
    for (const c of txt){
      const [w, ...tr] = F[c];
      for (const [a, b, d, f] of tr)
        trazo(map, (u + a) * e + b * alto * 0.18, b * alto, (u + d) * e + f * alto * 0.18, f * alto, g);
      u += w + sep;
    }
  }
  function logo(map, w){
    texto(map, 'bikehouse', w, w * 0.16, w * 0.021, 0.25);
    // sweeping line above the lettering
    let pu = 0.02 * w, pv = 0.19 * w;
    for (let i = 1; i <= 8; i++){
      const s = i / 8, u = (0.02 + 0.96 * s) * w, v = (0.19 + 0.09 * Math.sin(Math.PI * s)) * w;
      trazo(map, pu, pv, u, v, w * 0.012);
      pu = u; pv = v;
    }
    // feather-like emblem
    const pluma = (a, b, c, d, e, f, g, h) =>
      cuad(map(a * w, b * w), map(c * w, d * w), map(e * w, f * w), map(g * w, h * w), 'liso', BLANCO);
    pluma(0.43, 0.29, 0.47, 0.29, 0.50, 0.46, 0.43, 0.42);
    pluma(0.48, 0.29, 0.52, 0.29, 0.61, 0.50, 0.53, 0.49);
    pluma(0.53, 0.29, 0.56, 0.29, 0.66, 0.42, 0.62, 0.44);
  }
  logo((u, v) => [3.65 + u, 8.2 + v, -0.075], 3.9);
  logo((u, v) => [0.16, 8.0 + v, 10.65 - u], 2.9);
  texto((u, v) => pt(0.62 + u / 2.17, 0.17, 3.28 + v), 'TREK', 1.75, 0.36, 0.085, 0.25);

  // ---------- vaulted roof ----------
  const h = x => x < 5.6 ? 18.4 - 0.95 * Math.pow((5.6 - x) / 5.6, 2) : 18.4 - 0.55 * Math.pow((x - 5.6) / 4.6, 2);
  const borde = [], muro = [];
  for (let i = 0; i <= N; i++){
    const a = pt(i * paso, 0.2, 0), b = pt(i * paso, 0.1, 0);
    borde.push([Math.max(0, a[0]), a[2]]);
    muro.push([b[0], b[2]]);
  }
  for (let i = 1; i <= 12; i++){
    const x = i === 12 ? W : CX + i * (W - CX) / 12;
    borde.push([x, -0.2]);
    muro.push([x, -0.1]);
  }
  const ZR = ZB + 0.1, G = 0.16, TECHO = 0x34373b;
  for (let i = 0; i < borde.length - 1; i++){
    const [xa, za] = borde[i], [xb, zb] = borde[i + 1], ha = h(xa), hb = h(xb);
    const [ma, na] = muro[i], [mb, nb] = muro[i + 1];
    cuad([xa, ha, za], [xb, hb, zb], [xb, hb, ZR], [xa, ha, ZR], 'metal', TECHO);
    cuad([xa, ha - G, za], [xb, hb - G, zb], [xb, hb, zb], [xa, ha, za], 'liso', 0x17191b);
    cuad([xa, ha - G, za], [xb, hb - G, zb], [mb, hb - G, nb], [ma, ha - G, na], 'liso', 0x17191b);
    cuad([ma, 17.2, na], [mb, 17.2, nb], [mb, h(mb), nb], [ma, h(ma), na], 'liso', NEGRO);
    cuad([xa, 17.25, ZB], [xb, 17.25, ZB], [xb, hb, ZB], [xa, ha, ZB], 'liso', NEGRO);
    cuad([xa, ha - G, ZR], [xb, hb - G, ZR], [xb, hb, ZR], [xa, ha, ZR], 'liso', 0x17191b);
  }
  // side eave
  cuad([0, h(0) - G, CZ], [0, h(0) - G, ZR], [0, h(0), ZR], [0, h(0), CZ], 'liso', 0x17191b);
  cuad([0, h(0) - G, CZ], [0, h(0) - G, ZR], [X0, h(0) - G, ZR], [X0, h(0) - G, CZ], 'liso', 0x17191b);
  // right end of the vault
  cuad([W, 17.3, -0.2], [W, 17.3, ZR], [W, h(W), ZR], [W, h(W), -0.2], 'liso', NEGRO);

  // mast and small roof vent
  caja(6.97, 7.03, 18.1, 21.2, 2.5, 2.56, 'metal', 0x4a4d50);
  caja(6.88, 7.12, 18.1, 18.45, 2.41, 2.65, 'metal', 0x34373a);
  caja(7.9, 8.6, 17.9, 18.45, 3, 3.7, 'metal', 0x2b2d30);

  // ---------- inferred back ----------
  for (const [y0, y1] of [[8.4, 10], [12, 13.6], [15.5, 16.8]])
    rejilla(1, 9.4, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: 0x1b1d1f, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  rejilla(1, 9.4, 4.4, 5.8, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 21.6, {vidrio: VID, marco: 0x1b1d1f, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  caja(4.4, 5.4, 0, 2.2, 21.6, 21.65, 'metal', 0x3a3d40);
}
