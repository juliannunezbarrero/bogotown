export const medidas = { ancho: 21.0, fondo: 28.1, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8702a, BLA = 0xeeeeea, GRI = 0x8d9094, AZU = 0x26305c, MOR = 0x43358c, LILA = 0xa9a3dc;
  const LAD = 0x9a5a42, OSC = 0x25272b, PISO = 0x9c9c98, AMA = 0xe2a92c;

  // ---------- rotated frame of the canopy (s = along its front, t = depth) ----------
  const CO = 0.978, SE = 0.208;
  const P = (s, y, t) => [2.2 + CO * s + SE * t, y, 5.6 - SE * s + CO * t];
  function rbox(s0, s1, y0, y1, t0, t1, m, c) {
    cuad(P(s0, y0, t0), P(s1, y0, t0), P(s1, y1, t0), P(s0, y1, t0), m, c);
    cuad(P(s1, y0, t1), P(s0, y0, t1), P(s0, y1, t1), P(s1, y1, t1), m, c);
    cuad(P(s0, y0, t1), P(s0, y0, t0), P(s0, y1, t0), P(s0, y1, t1), m, c);
    cuad(P(s1, y0, t0), P(s1, y0, t1), P(s1, y1, t1), P(s1, y1, t0), m, c);
    cuad(P(s0, y1, t0), P(s1, y1, t0), P(s1, y1, t1), P(s0, y1, t1), m, c);
    cuad(P(s0, y0, t1), P(s1, y0, t1), P(s1, y0, t0), P(s0, y0, t0), m, c);
  }
  // front-facing quad on the canopy front, points given as [s, y]
  const fq = (a, b, c, d, t, m, col) => cuad(P(a[0], a[1], t), P(b[0], b[1], t), P(c[0], c[1], t), P(d[0], d[1], t), m, col);

  // ---------- stroke lettering for oblique signs ----------
  const F = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    B: [[0,0,0,1],[0,1,.8,1],[.8,1,.8,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.7],[1,.7,1,.3],[1,.3,.7,0],[.7,0,0,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    I: [[.5,0,.5,1]],
    L: [[0,1,0,0],[0,0,1,0]],
    M: [[0,0,0,1],[0,1,.5,.3],[.5,.3,1,1],[1,1,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    P: [[0,0,0,1],[0,1,1,1],[1,1,1,.45],[1,.45,0,.45]],
    Q: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0],[.6,.35,1.1,-.12]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.45],[1,.45,0,.45],[.45,.45,1,0]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    T: [[.5,0,.5,1],[0,1,1,1]],
    U: [[0,1,0,0],[0,0,1,0],[1,0,1,1]],
    X: [[0,0,1,1],[0,1,1,0]],
    Y: [[.5,0,.5,.5],[.5,.5,0,1],[.5,.5,1,1]],
    ',': [[.3,.1,.1,-.2]]
  };
  function texto(str, s0, s1, y0, h, g, t, col) {
    const paso = (s1 - s0) / str.length, w = paso * 0.7;
    for (let i = 0; i < str.length; i++) {
      const L = F[str[i]];
      if (!L) continue;
      const o = s0 + i * paso + paso * 0.12;
      for (const q of L) {
        const ax = o + q[0] * w, ay = y0 + q[1] * h, bx = o + q[2] * w, by = y0 + q[3] * h;
        const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
        const ex = dx / l * g / 2, ey = dy / l * g / 2, nx = -ey, ny = ex;
        fq([ax - ex - nx, ay - ey - ny], [bx + ex - nx, by + ey - ny], [bx + ex + nx, by + ey + ny], [ax - ex + nx, ay - ey + ny], t, 'liso', col);
      }
    }
  }

  // ---------- forecourt slab ----------
  caja(3.05, 16.3, 0, 0.05, 0.12, 3.8, 'concreto', PISO);
  caja(0.05, 16.3, 0, 0.05, 3.8, 18.2, 'concreto', PISO);
  caja(16.3, 20.95, 0, 0.05, 7.3, 18.2, 'concreto', PISO);

  // ---------- canopy ----------
  const W = 8, D = 12.5, Y0 = 4.6, Y1 = 5.6;
  rbox(0, W, Y0, Y1, 0, D, 'liso', BLA);
  // orange front with curved left edge
  const N = 8;
  const borde = k => 1.35 + 1.9 * Math.pow(k, 1.8);
  for (let i = 0; i < N; i++) {
    const a = i / N, b = (i + 1) / N, ya = 4.7 + 0.9 * a, yb = 4.7 + 0.9 * b;
    fq([borde(a), ya], [W + 0.02, ya], [W + 0.02, yb], [borde(b), yb], -0.025, 'liso', NAR);
  }
  // orange sides and back, white strip left at the bottom
  cuad(P(W + 0.025, 4.7, -0.02), P(W + 0.025, 4.7, D), P(W + 0.025, 5.6, D), P(W + 0.025, 5.6, -0.02), 'liso', NAR);
  for (let i = 0; i < N; i++) {
    const a = i / N, b = (i + 1) / N, ya = 4.7 + 0.9 * a, yb = 4.7 + 0.9 * b;
    cuad(P(-0.025, ya, 0.6 + 1.5 * a * a), P(-0.025, ya, D), P(-0.025, yb, D), P(-0.025, yb, 0.6 + 1.5 * b * b), 'liso', NAR);
  }
  cuad(P(0, 4.7, D + 0.025), P(W, 4.7, D + 0.025), P(W, 5.6, D + 0.025), P(0, 5.6, D + 0.025), 'liso', NAR);
  // roof deck and ribs
  cuad(P(0.15, 5.62, 0.15), P(W - 0.15, 5.62, 0.15), P(W - 0.15, 5.62, D - 0.15), P(0.15, 5.62, D - 0.15), 'metal', 0xb9bcbc);
  for (let i = 1; i < 8; i++) rbox(i - 0.04, i + 0.04, 5.6, 5.67, 0.2, D - 0.2, 'metal', 0xa8abab);
  // soffit lights
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
    const s = 2.3 + i * 3.4, t = 1.6 + j * 3;
    rbox(s - 0.3, s + 0.3, 4.55, 4.61, t - 0.3, t + 0.3, 'liso', 0xfafaf2);
  }
  // Primax emblem
  fq([0.35, 4.85], [0.62, 4.85], [1.3, 5.45], [0.95, 5.45], -0.04, 'liso', NAR);
  fq([0.35, 5.12], [0.5, 5.02], [0.95, 5.45], [0.75, 5.42], -0.045, 'liso', 0xc9501c);
  fq([0.85, 4.85], [1.15, 4.8], [1.05, 5.08], [0.9, 5.05], -0.04, 'liso', NAR);
  // raised letters: shadow layer and white face
  texto('PRIMAX', 3.2, 6.95, 4.88, 0.52, 0.17, -0.05, 0xb9b4ae);
  texto('PRIMAX', 3.17, 6.92, 4.9, 0.52, 0.14, -0.1, 0xffffff);

  // ---------- hanging banner ----------
  rbox(0.9, 4.95, 3.68, 4.66, -0.08, -0.04, 'liso', LILA);
  rbox(4.95, 6.95, 3.68, 4.66, -0.08, -0.04, 'liso', MOR);
  texto('TANQUEA, AHORRA Y PUNTO', 1.0, 4.85, 4.27, 0.21, 0.04, -0.1, MOR);
  texto('ACUMULA Y REDIME AQUI', 1.0, 4.4, 3.88, 0.18, 0.035, -0.1, MOR);
  texto('P', 5.12, 5.62, 3.97, 0.42, 0.09, -0.1, 0xffffff);
  texto('PUNTOS', 5.65, 6.85, 4.18, 0.24, 0.05, -0.1, 0xffffff);
  texto('COLOMBIA', 5.65, 6.65, 3.95, 0.12, 0.025, -0.1, 0xffffff);

  // ---------- columns, islands and pumps ----------
  for (const s of [1.9, 5.9]) {
    rbox(s - 0.6, s + 0.6, 0, 0.2, 3.2, 9.6, 'concreto', 0xb5b3ab);
    rbox(s - 0.62, s + 0.62, 0, 0.22, 3.1, 3.3, 'liso', AMA);
    rbox(s - 0.62, s + 0.62, 0, 0.22, 9.5, 9.7, 'liso', AMA);
    rbox(s - 0.23, s + 0.23, 0.2, 4.6, 5.5, 6.0, 'liso', 0xd9822b);
    // dark blue product signs around the column head
    rbox(s - 0.95, s + 0.95, 3.35, 4.0, 5.35, 5.45, 'liso', AZU);
    fq([s - 0.95, 3.35], [s - 0.95, 4.0], [s - 1.25, 3.67], [s - 1.25, 3.67], 5.4, 'liso', AZU);
    fq([s + 0.95, 3.35], [s + 0.95, 4.0], [s + 1.25, 3.67], [s + 1.25, 3.67], 5.4, 'liso', NAR);
    rbox(s - 0.24, s + 0.24, 3.4, 3.95, 5.44, 5.52, 'liso', AZU);
    // info panel at the island head
    rbox(s - 0.3, s + 0.3, 0.2, 2.5, 3.45, 3.55, 'liso', 0xe0643a);
    fq([s - 0.24, 1.5], [s + 0.24, 1.5], [s + 0.24, 2.3], [s - 0.24, 2.3], 3.43, 'liso', 0xf0e6dc);
    for (const t of [4.1, 7.4]) {
      rbox(s - 0.5, s + 0.5, 0.2, 1.1, t, t + 0.75, 'liso', NAR);
      rbox(s - 0.5, s + 0.5, 1.1, 1.85, t, t + 0.75, 'liso', OSC);
      rbox(s - 0.55, s + 0.55, 1.85, 2.2, t - 0.04, t + 0.79, 'liso', BLA);
      fq([s - 0.35, 1.25], [s + 0.35, 1.25], [s + 0.35, 1.7], [s - 0.35, 1.7], t - 0.02, 'vidrio', 0x8fa6b2);
      for (const d of [-1, 1]) {
        const x = s + d * 0.52;
        cuad(P(x, 1.2, t + 0.1), P(x, 1.2, t + 0.65), P(x, 1.75, t + 0.65), P(x, 1.75, t + 0.1), 'vidrio', 0x9fb2bc);
        for (let k = 0; k < 3; k++)
          rbox(s + d * 0.54 - 0.04, s + d * 0.54 + 0.04, 0.55, 1.05, t + 0.12 + k * 0.2, t + 0.2 + k * 0.2, 'liso', 0x17181a);
      }
    }
  }

  // ---------- rear service building ----------
  caja(7.3, 17.25, 0, 3.8, 16.6, 18.25, 'liso', BLA);
  caja(7.3, 13.2, 0, 3.8, 18.25, 28.0, 'liso', 0xe2e2dd);
  caja(7.3, 17.25, 3.8, 3.95, 16.5, 16.7, 'liso', 0xcfd0ce);
  techo(7.4, 17.2, 16.7, 18.2, 3.82, 'concreto', 0x8f8f8b);
  techo(7.4, 13.1, 18.3, 27.9, 3.82, 'concreto', 0x8f8f8b);
  caja(7.3, 7.45, 3.8, 4.0, 18.25, 28.0, 'liso', 0xcfd0ce);
  caja(13.05, 13.2, 3.8, 4.0, 18.25, 28.0, 'liso', 0xcfd0ce);
  caja(7.3, 13.2, 3.8, 4.0, 27.85, 28.0, 'liso', 0xcfd0ce);
  pano('frente', 7.3, 17.25, 0, 0.9, 16.57, 'liso', GRI);
  // shop glazing, windows and doors
  ventana('frente', 7.7, 9.6, 0.25, 2.6, 16.56, { vidrio: 0x4d5f68, marco: 0xd8d8d4, nx: 2, ny: 1 });
  ventana('frente', 9.8, 11.4, 0.25, 2.6, 16.56, { vidrio: 0x5a6d75, marco: 0xd8d8d4, nx: 2, ny: 1 });
  aviso('frente', 7.7, 11.4, 2.75, 3.25, 16.55, 'PRIMAX', { fondo: NAR, tinta: 0xffffff });
  ventana('frente', 11.8, 12.6, 1.1, 2.3, 16.57, { vidrio: 0x6d808a, marco: 0xf4f4f0 });
  ventana('frente', 13.0, 14.3, 1.1, 2.2, 16.57, { vidrio: 0x5c6c74, marco: 0xf4f4f0, nx: 2 });
  aviso('frente', 12.95, 14.35, 2.35, 2.65, 16.55, 'SERVICIOS', { fondo: 0xc9622c, tinta: 0xffffff });
  for (const x of [14.75, 15.75]) {
    caja(x - 0.05, x + 0.85, 0.05, 2.35, 16.53, 16.6, 'liso', 0xc3c6c8);
    pano('frente', x + 0.03, x + 0.77, 0.08, 2.27, 16.51, 'metal', 0x93999e);
    pano('frente', x + 0.2, x + 0.6, 1.5, 2.0, 16.5, 'vidrio', 0x70828b);
  }
  rejilla(7.5, 13.0, 1.5, 2.8, 3, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 28.0, { vidrio: 0x65767e, marco: 0xd0d0cc, nx: 2 }), { margenX: 0.45, margenY: 0.05 });
  for (const z of [20.5, 23.5]) ventana('der', z, z + 1.4, 1.6, 2.7, 13.2, { vidrio: 0x65767e, marco: 0xd0d0cc, nx: 2 });

  // ---------- left and rear-left boundary walls with murals ----------
  caja(0.03, 0.23, 0, 3.8, 7.5, 18.4, 'liso', BLA);
  caja(0.03, 7.3, 0, 3.8, 18.2, 18.4, 'liso', BLA);
  caja(0.02, 0.28, 3.8, 3.9, 7.5, 18.42, 'concreto', 0xa9aaa7);
  caja(0.02, 7.3, 3.8, 3.9, 18.15, 18.42, 'concreto', 0xa9aaa7);
  pano('der', 7.5, 18.2, 0, 0.9, 0.25, 'liso', GRI);
  pano('frente', 0.23, 7.3, 0, 0.9, 18.18, 'liso', GRI);
  pano('der', 8.2, 12.6, 1.2, 3.3, 0.26, 'liso', 0x27625a);
  cuad([0.27, 1.3, 8.3], [0.27, 1.8, 12.5], [0.27, 2.3, 12.5], [0.27, 1.6, 8.3], 'liso', 0xa8cf72);
  aviso('der', 12.9, 16.4, 1.2, 3.3, 0.26, 'EXTRA G-PRIX', { fondo: 0xe88a2c, tinta: 0xffffff });
  pano('frente', 0.6, 3.5, 1.2, 3.3, 18.17, 'liso', 0x27625a);
  cuad([0.7, 1.4, 18.15], [3.4, 2.3, 18.15], [3.4, 2.9, 18.15], [0.7, 1.7, 18.15], 'liso', 0xa8cf72);
  aviso('frente', 3.7, 7.0, 1.2, 3.3, 18.16, 'EXTRA G-PRIX', { fondo: 0xe88a2c, tinta: 0xffffff });
  // red vending kiosk
  caja(0.4, 1.9, 0, 2.4, 16.8, 18.1, 'liso', 0x8e2623);
  ventana('frente', 0.55, 1.75, 0.5, 1.9, 16.8, { vidrio: 0x3c4a50, marco: 0xb33a32, nx: 2 });

  // ---------- oblique right boundary wall ----------
  function muro(xa, za, xb, zb, y0, y1, g, m, c) {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], m, c);
    cuad([xa + g, y0, za], [xb + g, y0, zb], [xb + g, y1, zb], [xa + g, y1, za], m, c);
    cuad([xa, y0, za], [xa + g, y0, za], [xa + g, y1, za], [xa, y1, za], m, c);
    cuad([xa, y0, zb], [xb + g, y0, zb], [xb + g, y1, zb], [xa, y1, zb].map((v, i) => i === 0 ? xb : v), m, c);
    cuad([xa, y1, za], [xa + g, y1, za], [xb + g, y1, zb], [xb, y1, zb], m, c);
  }
  const mx = z => 13.7 + (z - 1) * 0.208;
  muro(mx(1), 1, mx(4.2), 4.2, 0, 1.2, 0.3, 'ladrillo', LAD);
  muro(mx(4.2), 4.2, mx(16.6), 16.6, 0, 4.1, 0.25, 'liso', BLA);
  muro(mx(4.2) - 0.03, 4.2, mx(16.6) - 0.03, 16.6, 0, 1.0, 0.05, 'liso', GRI);
  muro(mx(4.2) - 0.03, 4.17, mx(16.6) - 0.03, 16.6, 4.1, 4.2, 0.31, 'concreto', 0xb0b1ae);

  // ---------- brick annex over the garage entrance, far right ----------
  caja(17.25, 20.95, 0, 3.9, 12.0, 18.25, 'ladrillo', LAD);
  caja(17.25, 20.95, 3.9, 4.02, 11.95, 12.2, 'concreto', 0x8c7a6e);
  techo(17.3, 20.9, 12.2, 18.2, 3.92, 'concreto', 0x85807a);
  pano('frente', 17.6, 20.6, 0.05, 1.95, 11.97, 'liso', 0x15161a);
  for (let i = 0; i < 9; i++) caja(17.75 + i * 0.33, 17.79 + i * 0.33, 0.05, 1.95, 11.93, 11.98, 'metal', 0x2b2c30);
  ventana('frente', 18.2, 20.5, 2.35, 3.45, 12.0, { vidrio: 0x6b7678, marco: 0x4a4541, nx: 3 });
  baranda('frente', 17.3, 20.9, 4.02, 12.08, { alto: 0.9, color: 0x33363a, cada: 0.25 });

  // ---------- price totem ----------
  caja(0.1, 1.7, 0, 7.8, 4.2, 4.6, 'liso', BLA);
  for (const z of [4.17, 4.63]) {
    const NT = 8;
    for (let i = 0; i < NT; i++) {
      const a = i / NT, b = (i + 1) / NT;
      const x0 = 0.1 + 1.6 * a, x1 = 0.1 + 1.6 * b;
      cuad([x0, 1.7, z], [x1, 1.7, z], [x1, 4.7 + 1.1 * b * b, z], [x0, 4.7 + 1.1 * a * a, z], 'liso', NAR);
    }
    cuad([0.35, 6.55, z], [0.65, 6.55, z], [1.5, 7.5, z], [1.1, 7.5, z], 'liso', NAR);
    cuad([0.3, 6.95, z], [0.5, 6.75, z], [1.1, 7.5, z], [0.8, 7.4, z], 'liso', 0xc9501c);
    cuad([0.95, 6.55, z], [1.3, 6.5, z], [1.2, 6.9, z], [1.0, 6.85, z], 'liso', NAR);
  }
  aviso('frente', 0.25, 1.55, 6.0, 6.4, 4.15, 'PRIMAX', { fondo: BLA, tinta: AZU });
  const precios = ['15.990', '20.640', '10.320', '12.120'];
  for (let i = 0; i < 4; i++)
    aviso('frente', 0.65, 1.6, 4.1 - i * 0.55, 4.5 - i * 0.55, 4.14, precios[i], { fondo: 0x16171b, tinta: 0xffffff });
  aviso('frente', 0.3, 1.5, 1.0, 1.5, 4.15, 'Puntos', { fondo: MOR, tinta: 0xffffff });
  aviso('frente', 0.3, 1.5, 0.45, 0.85, 4.15, 'Mobil Super', { fondo: 0xf4f4f4, tinta: 0x24418f });

  // ---------- yellow-kerbed island with the price board and triple mast ----------
  caja(3.2, 7.4, 0, 0.25, 1.0, 1.2, 'liso', AMA);
  caja(3.2, 7.4, 0, 0.25, 2.9, 3.1, 'liso', AMA);
  caja(3.2, 3.4, 0, 0.25, 1.2, 2.9, 'liso', AMA);
  caja(7.2, 7.4, 0, 0.25, 1.2, 2.9, 'liso', AMA);
  caja(3.4, 7.2, 0, 0.18, 1.2, 2.9, 'liso', 0x4f4a34);
  caja(3.45, 3.52, 0, 3.0, 2.0, 2.08, 'metal', OSC);
  caja(5.48, 5.55, 0, 3.0, 2.0, 2.08, 'metal', OSC);
  caja(3.45, 5.55, 1.1, 3.0, 2.0, 2.08, 'liso', 0x3a3835);
  aviso('frente', 3.55, 5.45, 2.3, 2.9, 1.97, '$10.320', { fondo: 0x16171b, tinta: 0xffffff });
  aviso('frente', 3.55, 5.45, 1.2, 2.25, 1.97, 'Diesel', { fondo: 0xd97a2a, tinta: 0xffffff });
  for (let i = 0; i < 3; i++) caja(5.85 + i * 0.2, 5.91 + i * 0.2, 0, 5.2, 2.3, 2.36, 'metal', 0xa9adae);
  for (const y of [1.5, 3.0, 4.5, 5.14]) caja(5.85, 6.31, y, y + 0.06, 2.3, 2.36, 'metal', 0xa9adae);
}
