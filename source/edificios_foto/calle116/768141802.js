export const medidas = { ancho: 13.5, fondo: 31.0, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc9c1ae, JUNTA = 0xa79f8d, NEGRO = 0x1b1c1f, JN = 0x36383c;
  const VID = 0x17191c, MARCO = 0x0d0e10, METAL = 0xb9bcbd, TECHO = 0x85837d;
  const BL = 0xf1f1ef;

  // ---------- main volumes ----------
  caja(0, 9.1, 0, 7.3, 0.5, 31, 'concreto', CREMA);
  caja(9.1, 12.2, 0, 9.3, 2.6, 14, 'concreto', CREMA);
  caja(4.0, 9.1, 7.3, 9.3, 2.6, 14, 'concreto', CREMA);
  caja(12.2, 12.85, 0, 9.3, 9.5, 14, 'concreto', CREMA);
  caja(9.1, 12.85, 0, 7.3, 14, 31, 'concreto', CREMA);
  // cream block on the right, with a dark shadow gap above the ground floor
  caja(12.2, 13.15, 0, 3.6, 3.15, 9.5, 'concreto', CREMA);
  caja(12.2, 13.0, 3.6, 3.9, 3.35, 9.5, 'liso', 0x2a2a2a);
  caja(12.2, 13.15, 3.9, 9.3, 3.15, 9.5, 'concreto', CREMA);
  cuad([12.2, 3.9, 3.15], [13.15, 3.9, 3.15], [13.15, 3.9, 9.5], [12.2, 3.9, 9.5], 'concreto', JUNTA);
  // projecting black box
  const zb = -0.7;
  caja(4.0, 9.1, 3.9, 9.7, zb, 2.6, 'liso', NEGRO);
  cuad([4.0, 3.9, zb], [9.1, 3.9, zb], [9.1, 3.9, 0.5], [4.0, 3.9, 0.5], 'liso', 0x101113);

  // ---------- stone courses on the cream walls ----------
  for (let y = 0.3; y < 7.2; y += 0.3) {
    pano('frente', 0, 1.5, y, y + 0.025, 0.488, 'liso', JUNTA);
    pano('izq', 0.5, 31, y, y + 0.025, -0.0 + 0.0, 'liso', JUNTA);
  }
  for (let y = 6.9; y < 7.2; y += 0.3) pano('frente', 1.5, 4.0, y, y + 0.025, 0.488, 'liso', JUNTA);
  for (let y = 0.3; y < 9.2; y += 0.3) {
    if (y > 3.55 && y < 3.95) continue;
    pano('frente', 12.2, 13.15, y, y + 0.025, 3.138, 'liso', JUNTA);
    pano('der', 3.15, 9.5, y, y + 0.025, 13.162, 'liso', JUNTA);
    pano('der', 9.5, 14, y, y + 0.025, 12.862, 'liso', JUNTA);
  }
  for (let r = 0; r < 24; r++) {
    const y = r * 0.3, o = (r % 2) * 0.35;
    pano('frente', 0.4 + o, 0.42 + o, y, y + 0.3, 0.487, 'liso', JUNTA);
  }

  // ---------- black tiles on the projecting box ----------
  const fil = 14, hf = 5.8 / fil;
  for (let r = 0; r < fil; r++) {
    const y = 3.9 + r * hf;
    if (r > 0) {
      pano('frente', 4.0, 9.1, y, y + 0.022, zb - 0.01, 'liso', JN);
      pano('der', zb, 0.5, y, y + 0.022, 9.11, 'liso', JN);
      pano('izq', zb, y > 7.3 ? 2.6 : 0.5, y, y + 0.022, 3.99, 'liso', JN);
    }
    for (let x = 4.0 + (r % 2 ? 0.42 : 0.85); x < 9.05; x += 0.85) {
      pano('frente', x, x + 0.022, y, y + hf, zb - 0.01, 'liso', JN);
    }
    const zj = r % 2 ? -0.3 : 0.1;
    pano('der', zj, zj + 0.022, y, y + hf, 9.11, 'liso', JN);
    pano('izq', zj, zj + 0.022, y, y + hf, 3.99, 'liso', JN);
  }

  // ---------- drawing helpers ----------
  const frente = z => (x, y, k) => [x, y, z - k * 0.012];
  const poly = (m, pts, k, col) => {
    for (let i = 1; i + 2 < pts.length; i += 2) {
      cuad(m(pts[0][0], pts[0][1], k), m(pts[i][0], pts[i][1], k),
        m(pts[i + 1][0], pts[i + 1][1], k), m(pts[i + 2][0], pts[i + 2][1], k), 'liso', col);
    }
  };
  const ovalo = (m, cx, cy, rx, ry, k, col) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    poly(m, p, k, col);
  };
  const trazo = (m, x0, y0, x1, y1, w, k, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ux = -dy / l * w / 2, uy = dx / l * w / 2;
    cuad(m(x0 + ux, y0 + uy, k), m(x1 + ux, y1 + uy, k),
      m(x1 - ux, y1 - uy, k), m(x0 - ux, y0 - uy, k), 'liso', col);
  };

  // ---------- box window with its poster ----------
  ventana('frente', 4.9, 8.1, 7.05, 9.05, zb, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 4.9, 8.1, 4.7, 7.05, zb, {vidrio: VID, marco: MARCO, grosor: 0.06});
  const m1 = frente(zb - 0.06);
  poly(m1, [[5.75, 7.12], [7.1, 7.12], [7.0, 7.85], [6.45, 8.0]], 1, 0x77787a);
  poly(m1, [[6.0, 6.55], [7.0, 6.55], [7.1, 7.0], [5.75, 7.0]], 1, 0x5d5e61);
  trazo(m1, 6.35, 7.8, 5.75, 7.25, 0.27, 2, 0x929395);
  trazo(m1, 6.75, 7.45, 7.6, 7.5, 0.2, 2, 0x929395);
  trazo(m1, 7.55, 7.45, 7.8, 7.85, 0.16, 3, 0x9d9ea0);
  trazo(m1, 6.68, 7.85, 6.72, 8.15, 0.2, 2, 0x858688);
  ovalo(m1, 6.75, 8.35, 0.22, 0.29, 3, 0xa0a1a3);
  ovalo(m1, 6.62, 8.46, 0.24, 0.24, 4, 0x2b2b2d);
  const pt = zb - 0.075;
  aviso('frente', 5.35, 7.65, 5.95, 6.25, pt, 'ENTRENAMIENTO', {fondo: VID, tinta: BL});
  aviso('frente', 5.15, 7.85, 5.62, 5.92, pt, 'RÁPIDO, DIFERENTE', {fondo: VID, tinta: BL});
  aviso('frente', 5.25, 7.75, 5.29, 5.59, pt, 'EFECTIVO Y FÁCIL', {fondo: VID, tinta: BL});
  pano('frente', 4.9, 8.1, 4.35, 4.6, zb - 0.02, 'liso', 0x0c0d0f);

  // ---------- left poster and ground floor glazing ----------
  ventana('frente', 1.5, 4.4, 4.85, 6.65, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 1.5, 4.4, 4.0, 4.85, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 1.5, 8.75, 0.65, 4.0, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.06});
  const m2 = frente(0.44);
  poly(m2, [[2.1, 4.92], [3.9, 4.92], [3.75, 5.5], [2.65, 5.7]], 1, 0x8b8c8d);
  poly(m2, [[2.35, 4.08], [3.7, 4.08], [3.85, 4.78], [2.2, 4.78]], 1, 0xa3a3a2);
  trazo(m2, 2.7, 4.2, 2.85, 4.7, 0.08, 2, 0x222326);
  trazo(m2, 2.85, 4.7, 3.1, 4.2, 0.08, 2, 0x222326);
  trazo(m2, 3.1, 4.2, 3.25, 4.7, 0.08, 2, 0x222326);
  trazo(m2, 2.35, 5.1, 1.9, 5.65, 0.26, 2, 0x9a9b9c);
  trazo(m2, 1.9, 5.65, 2.4, 5.85, 0.2, 3, 0xa5a6a7);
  ovalo(m2, 2.75, 5.95, 0.26, 0.36, 3, 0x9c9d9e);
  ovalo(m2, 2.75, 6.22, 0.27, 0.15, 4, 0x2a2a2c);
  ovalo(m2, 2.72, 5.72, 0.18, 0.13, 4, 0x454547);

  // QR code
  const q0 = 1.75, qy = 2.2, qn = 17, qc = 1.4 / qn;
  pano('frente', q0, q0 + 1.5, qy, qy + 1.5, 0.425, 'liso', BL);
  const ojo = (i, j) => {
    const a = Math.max(Math.abs(i - 2), Math.abs(j - 2));
    return a !== 1;
  };
  for (let i = 0; i < qn; i++) for (let j = 0; j < qn; j++) {
    let on;
    if (i < 6 && j < 6) on = i < 5 && j < 5 && ojo(i, j);
    else if (i < 6 && j > 10) on = i < 5 && j > 11 && ojo(i, j - 12);
    else if (i > 10 && j > 10) on = i > 11 && j > 11 && ojo(i - 12, j - 12);
    else on = ((i * 7 + j * 11 + i * j * 3 + (i * i) % 5) % 7) < 3;
    if (on) {
      const x = q0 + 0.05 + i * qc, y = qy + 0.05 + j * qc;
      pano('frente', x, x + qc, y, y + qc, 0.413, 'liso', 0x141416);
    }
  }
  aviso('frente', 1.65, 3.65, 1.8, 2.05, 0.425, '@ACTIONBLACK.CO', {fondo: VID, tinta: BL});
  aviso('frente', 1.65, 3.95, 1.48, 1.73, 0.425, 'WWW.ACTIONBLACK.CO', {fondo: VID, tinta: BL});
  aviso('frente', 5.1, 8.1, 3.3, 3.82, 0.425, "WE'RE NOT", {fondo: VID, tinta: BL});
  aviso('frente', 5.0, 8.2, 2.6, 3.26, 0.425, 'A F*CKING', {fondo: VID, tinta: BL});
  aviso('frente', 5.0, 8.2, 0.95, 2.52, 0.425, 'GYM', {fondo: VID, tinta: 0xd5d5d3});

  // ---------- oblique glazed tower: A(9.1,0.5) -> B(12.2,2.6) ----------
  const L = Math.sqrt(3.1 * 3.1 + 2.1 * 2.1), dx = 3.1 / L, dz = 2.1 / L;
  const P = (s, y, o) => [9.1 + dx * s + dz * o, y, 0.5 + dz * s - dx * o];
  const q = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const ob = (s0, s1, y0, y1, o0, o1, mat, col) => {
    q(s0, s1, y0, y1, o1, mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
  };
  const s0 = 0.72, s1 = 3.02, hp = 3.15;
  q(0, L, hp, 9.3, 0, 'liso', NEGRO);
  q(0, s0, 0, hp, 0, 'liso', NEGRO);
  q(s1, L, 0, hp, 0, 'liso', NEGRO);
  cuad([9.1, 9.3, 0.5], [12.2, 9.3, 2.6], [10.65, 9.3, 2.6], [9.1, 9.3, 2.6], 'concreto', TECHO);
  // recessed entrance
  q(s0, s1, 0, hp, -0.4, 'vidrio', 0x0e1012);
  cuad(P(s0, 0, 0), P(s0, 0, -0.4), P(s0, hp, -0.4), P(s0, hp, 0), 'liso', NEGRO);
  cuad(P(s1, 0, 0), P(s1, 0, -0.4), P(s1, hp, -0.4), P(s1, hp, 0), 'liso', NEGRO);
  cuad(P(s0, hp, 0), P(s1, hp, 0), P(s1, hp, -0.4), P(s0, hp, -0.4), 'liso', 0x101113);
  q(1.35, 2.15, 0, 2.95, -0.385, 'liso', 0x050506);
  ob(1.29, 1.35, 0, hp, -0.4, -0.32, 'metal', 0x2b2d30);
  ob(2.15, 2.21, 0, hp, -0.4, -0.32, 'metal', 0x2b2d30);
  // central glass panes
  const cortes = [hp, 4.05, 4.95, 7.0, 8.2];
  for (let i = 0; i < 4; i++) {
    q(s0, s1, cortes[i], cortes[i + 1], 0.02, 'vidrio', VID);
    ob(s0, s1, cortes[i] - 0.03, cortes[i] + 0.03, 0, 0.07, 'metal', MARCO);
  }
  ob(s0 - 0.05, s0 + 0.02, hp, 8.2, 0, 0.08, 'metal', MARCO);
  ob(s1 - 0.02, s1 + 0.05, hp, 8.2, 0, 0.08, 'metal', MARCO);
  // slim side glazing and tiled pilasters
  const tiras = [0.3, 2.2, 4.1, 5.3, 6.9, 8.15];
  for (let i = 0; i < 5; i++) {
    q(0.08, 0.36, tiras[i] + 0.03, tiras[i + 1] - 0.03, 0.02, 'vidrio', 0x7f8b94);
    q(3.42, 3.68, tiras[i] + 0.03, tiras[i + 1] - 0.03, 0.02, 'vidrio', 0x3c444a);
  }
  ob(0.4, 0.66, 0, 8.2, 0, 0.1, 'liso', 0x222326);
  ob(3.08, 3.38, 0, 8.2, 0, 0.1, 'liso', 0x222326);
  for (let y = 0.45; y < 8.1; y += 0.45) {
    q(0.4, 0.66, y, y + 0.02, 0.11, 'liso', JN);
    q(3.08, 3.38, y, y + 0.02, 0.11, 'liso', JN);
  }
  // metal crown band
  ob(0, L, 8.2, 9.42, 0, 0.25, 'metal', METAL);
  q(0, L, 8.2, 8.26, 0.262, 'metal', 0x77797a);
  q(0, L, 9.36, 9.42, 0.262, 'metal', 0x8f9293);
  q(1.85, 1.87, 8.26, 9.36, 0.262, 'metal', 0x9a9d9e);

  // ACTION Black logo drawn in strokes
  const mt = (s, y, k) => P(s, y, 0.03 + k * 0.012);
  const letras = {
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .38, .8, .38]],
    C: [[1, 1, .1, .9], [.1, .95, .1, .05], [.1, .08, 1, 0]],
    T: [[0, 1, 1, 1], [.5, 1, .5, 0]],
    I: [[.5, 0, .5, .72], [.5, .88, .5, 1.05]],
    O: [[.1, 0, .1, 1], [.1, 1, .9, 1], [.9, 1, .9, 0], [.9, 0, .1, 0]],
    N: [[.05, 0, .05, 1], [.05, 1, .95, 0], [.95, 0, .95, 1]],
    B: [[.1, 0, .1, 1], [.1, 1, .85, .78], [.85, .78, .1, .52], [.1, .52, .95, .25], [.95, .25, .1, 0]],
    L: [[.2, 1, .2, 0], [.2, 0, .8, 0]],
    K: [[.1, 0, .1, 1], [.1, .4, .9, .9], [.3, .5, .95, 0]]
  };
  const rotulo = (txt, x, y, w, h, paso, gr) => {
    for (let i = 0; i < txt.length; i++) {
      const g = letras[txt[i]], bx = x + i * paso, by = y + i * 0.025;
      for (const t of g) {
        trazo(mt, bx + t[0] * w + t[1] * h * 0.2, by + t[1] * h,
          bx + t[2] * w + t[3] * h * 0.2, by + t[3] * h, gr, 2, BL);
      }
    }
  };
  rotulo('ACTION', 0.95, 7.45, 0.22, 0.45, 0.29, 0.06);
  rotulo('BLACK', 1.8, 7.17, 0.11, 0.2, 0.16, 0.025);

  // athlete on the tower poster, with the script lettering behind her
  trazo(mt, 0.85, 6.35, 1.0, 6.65, 0.04, 1, 0xb9b9b8);
  trazo(mt, 1.0, 6.65, 1.12, 6.35, 0.04, 1, 0xb9b9b8);
  trazo(mt, 1.15, 6.4, 1.4, 6.55, 0.04, 1, 0xb9b9b8);
  trazo(mt, 2.15, 6.65, 2.6, 6.72, 0.04, 1, 0xb9b9b8);
  trazo(mt, 2.38, 6.68, 2.32, 6.3, 0.04, 1, 0xb9b9b8);
  trazo(mt, 2.55, 6.35, 2.85, 6.6, 0.04, 1, 0xb9b9b8);
  poly(mt, [[1.45, 5.02], [2.25, 5.02], [2.4, 5.85], [1.3, 5.85]], 1, 0x6c6d6f);
  poly(mt, [[1.5, 5.35], [2.2, 5.35], [2.25, 5.8], [1.45, 5.8]], 2, 0x2b2c2f);
  poly(mt, [[1.3, 5.85], [2.4, 5.85], [2.0, 6.05], [1.7, 6.05]], 2, 0x949597);
  trazo(mt, 1.35, 5.85, 1.05, 5.3, 0.2, 3, 0x8c8d8f);
  trazo(mt, 1.05, 5.3, 1.65, 5.08, 0.16, 3, 0x98999b);
  trazo(mt, 2.35, 5.85, 2.7, 5.35, 0.2, 3, 0x8c8d8f);
  trazo(mt, 2.7, 5.35, 2.05, 5.08, 0.16, 3, 0x98999b);
  trazo(mt, 1.85, 5.95, 1.85, 6.2, 0.17, 3, 0x858688);
  ovalo(mt, 1.85, 6.46, 0.22, 0.29, 3, 0x2a2a2c);
  ovalo(mt, 1.85, 6.38, 0.16, 0.23, 4, 0xa3a4a6);
  poly(mt, [[1.35, 4.1], [2.35, 4.1], [2.25, 4.9], [1.45, 4.9]], 1, 0x333438);

  // geometric lattice gates, folded open on both sides of the door
  const mg = (s, y, k) => P(s, y, 0.13 + k * 0.012);
  const reja = (a, b) => {
    const w = b - a, c = 0x3a3b3d, h = 3.0;
    const T = (u0, v0, u1, v1) => trazo(mg, a + u0 * w, 0.05 + v0 * h, a + u1 * w, 0.05 + v1 * h, 0.035, 1, c);
    T(0, 0, 0, 1); T(1, 0, 1, 1); T(0, 0, 1, 0); T(0, 1, 1, 1);
    T(0, .3, 1, .62); T(0, .75, 1, .4); T(.5, 0, 0, .3); T(.5, 0, 1, .22);
    T(.35, 1, 1, .62); T(.65, 1, 0, .75); T(.5, .46, .5, 1); T(0, .55, .5, 0); T(1, .4, .5, 0);
  };
  reja(0.1, 1.25);
  reja(2.25, 3.65);
  ob(0.1, 3.65, 3.04, 3.1, 0, 0.14, 'metal', 0x2f3032);

  // ---------- right cream block: number, louvre, side window ----------
  aviso('frente', 12.25, 13.1, 3.1, 3.5, 3.125, '15-80', {fondo: CREMA, tinta: 0x151515});
  ventana('frente', 12.45, 12.92, 1.45, 2.65, 3.15, {vidrio: 0x3b474c, marco: 0x202224, grosor: 0.05, ny: 6});
  ventana('der', 6.7, 8.1, 5.6, 6.8, 13.15, {vidrio: 0x1c2022, marco: 0x2a2b2c});
  for (let i = 0; i < 4; i++) {
    const z = 16 + i * 3.6;
    ventana('der', z, z + 1.6, 4.7, 6.0, 12.85, {vidrio: 0x30383d, marco: 0x2a2b2c, nx: 2});
  }

  // ---------- rear facade ----------
  rejilla(0.8, 12.1, 0.5, 6.9, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && j === 0) return;
    ventana('fondo', a0, a1, y0, y1, 31 - 0.07, {vidrio: 0x39434a, marco: 0x2a2b2c, nx: 2, saliente: 0.05});
  }, {margenX: 0.5, margenY: 0.75});
  pano('fondo', 4.3, 5.4, 0, 2.3, 30.99 + 0.005, 'metal', 0x45484b);

  // ---------- roofs, parapets and equipment ----------
  techo(0.15, 3.95, 0.75, 14, 7.312, 'concreto', TECHO);
  techo(0.15, 12.7, 14.1, 30.85, 7.312, 'concreto', TECHO);
  techo(4.15, 12.7, 2.75, 13.85, 9.312, 'concreto', TECHO);
  techo(4.1, 9.0, -0.6, 2.5, 9.712, 'concreto', 0x55565a);
  caja(0, 0.15, 7.3, 7.6, 0.8, 31, 'concreto', CREMA);
  caja(12.7, 12.85, 7.3, 7.6, 14, 31, 'concreto', CREMA);
  caja(0.15, 12.7, 7.3, 7.6, 30.85, 31, 'concreto', CREMA);
  caja(4.0, 12.85, 9.3, 9.5, 13.85, 14, 'concreto', CREMA);
  caja(4.0, 4.15, 9.3, 9.5, 2.6, 13.85, 'concreto', CREMA);
  for (let i = 0; i < 3; i++) {
    const z = 17 + i * 4.2;
    caja(4.8, 7.6, 7.3, 7.6, z, z + 1.7, 'metal', 0x8d9193);
    techo(4.92, 7.48, z + 0.12, z + 1.58, 7.615, 'vidrio', 0x7d8d96);
  }
  caja(9.2, 10.6, 9.3, 10.2 - 0.45, 9, 10.2, 'metal', 0x9b9ea0);
  caja(9.6, 11.2, 7.3, 8.4, 19, 20.4, 'metal', 0x9b9ea0);

  // ---------- open steel canopy over the left terrace ----------
  const FE = 0x2a2c2f;
  cuad([4.0, 8.95, 0.6], [4.0, 9.6, 0.6], [0.3, 8.85, 0.6], [0.3, 8.6, 0.6], 'metal', 0x232528);
  cuad([4.0, 9.6, 0.6], [0.3, 8.85, 0.6], [0.3, 8.85, 0.8], [4.0, 9.6, 0.8], 'metal', 0x232528);
  for (const z of [0.7, 2.6, 4.5]) {
    caja(0.3, 0.38, 7.3, 8.65, z, z + 0.08, 'metal', FE);
    caja(0.3, 4.02, 8.57, 8.65, z, z + 0.08, 'metal', FE);
    caja(2.1, 2.18, 7.3, 8.6, z, z + 0.08, 'metal', FE);
  }
  for (const x of [0.3, 2.1, 3.9]) caja(x, x + 0.08, 8.57, 8.65, 0.7, 4.58, 'metal', FE);
  caja(0.3, 4.02, 7.95, 8.0, 0.7, 0.75, 'metal', FE);
  cuad([0.3, 8.6, 0.72], [0.36, 8.6, 0.72], [2.16, 7.3, 0.72], [2.1, 7.3, 0.72], 'metal', FE);
}
