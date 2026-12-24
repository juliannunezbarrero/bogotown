export const medidas = { ancho: 11.4, fondo: 18.9, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d32, ROJO = 0xc23a2c, CREMA = 0xcfc6b0, VIDRIO = 0x3a4a50;
  const PERFIL = 0xa9aeb0, BLANCO = 0xeeeeea, ZOCALO = 0x85766a, OSCURO = 0x1d2023;

  // Lot outline: 0 front-left, 1 front-right, 2 back-right, 3 back-left
  const lote = [[0.3, 5.4], [11.4, 0], [11.4, 18.8], [0, 18.9]];

  // Vertical prism over a convex quadrilateral
  function prisma(q, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, col);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  }

  // Inset polygon, one distance per edge (front, right, back, left)
  function meter(q, ds){
    const L = [];
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
      const nx = -dz / l, nz = dx / l;
      L.push([nx, nz, nx * a[0] + nz * a[1] + ds[i]]);
    }
    const r = [];
    for (let i = 0; i < 4; i++){
      const m = L[(i + 3) % 4], n = L[i];
      const det = m[0] * n[1] - m[1] * n[0];
      r.push([(m[2] * n[1] - m[1] * n[2]) / det, (m[0] * n[2] - m[2] * n[0]) / det]);
    }
    return r;
  }

  // Local frames: s along the wall, d inwards
  const LF = Math.sqrt(11.1 * 11.1 + 5.4 * 5.4);
  const ux = 11.1 / LF, uz = -5.4 / LF;
  function F(s, d){
    const m = LF - d * (-uz) / ux;
    const t = Math.min(s, m);
    return [Math.min(11.4, 0.3 + ux * t - uz * d), 5.4 + uz * t + ux * d];
  }
  const LI = Math.sqrt(0.3 * 0.3 + 13.5 * 13.5);
  const vx = -0.3 / LI, vz = 13.5 / LI;
  function I(s, d){ return [0.3 + vx * s + vz * d, 5.4 + vz * s - vx * d]; }

  function barra(P, s0, s1, d0, d1, y0, y1, mat, col){
    prisma([P(s0, d0), P(s1, d0), P(s1, d1), P(s0, d1)], y0, y1, mat, col);
  }
  function plano(P, s0, s1, d, y0, y1, mat, col){
    const a = P(s0, d), b = P(s1, d);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }

  const Y0 = 0.45, Y1 = 5.3, YT = 6.5;

  // ---------- Plinth ----------
  prisma(lote, 0, Y0, 'concreto', ZOCALO);

  // ---------- Main volumes ----------
  const c = meter(lote, [0.4, 0, 0, 0.4]);
  prisma([c[0], c[1], [11.4, 12], [I(6.6, 0.4)[0], 12]], Y0, Y1, 'liso', CREMA);
  caja(1.9, 11.38, Y0, Y1, 12, 18.72, 'liso', CREMA);

  // ---------- Dark fascia, roof slab and parapet ----------
  const f = meter(lote, [0.06, 0, 0, 0.06]);
  const g = meter(lote, [0.32, 0.25, 0.25, 0.32]);
  prisma(f, Y1, 6.05, 'liso', NEGRO);
  for (let i = 0; i < 4; i++){
    const j = (i + 1) % 4;
    prisma([f[i], f[j], g[j], g[i]], 6.05, YT, 'liso', NEGRO);
  }
  cuad([g[0][0], 6.08, g[0][1]], [g[1][0], 6.08, g[1][1]], [g[2][0], 6.08, g[2][1]], [g[3][0], 6.08, g[3][1]], 'concreto', 0x8f908c);
  // Cream party wall rising behind the fascia
  caja(11.15, 11.4, 6.0, 7.1, 2.2, 18.7, 'liso', CREMA);
  // Rooftop equipment and skylights
  caja(7.6, 9.0, 6.05, 6.95, 14.6, 15.8, 'metal', 0xb4b7b6);
  caja(5.2, 6.1, 6.05, 6.75, 14.8, 15.6, 'metal', 0xa6aaa9);
  for (let k = 0; k < 3; k++){
    caja(4.2, 7.8, 6.05, 6.25, 6.6 + k * 2.4, 7.6 + k * 2.4, 'metal', 0x9aa0a2);
    techo(4.3, 7.7, 6.7 + k * 2.4, 7.5 + k * 2.4, 6.27, 'vidrio', 0x8fa3aa);
  }

  // ---------- Main (oblique) glass facade ----------
  plano(F, 0, LF, 0.36, Y0, Y1, 'vidrio', VIDRIO);
  barra(F, 0.3, LF, 0.26, 0.4, Y0, Y0 + 0.12, 'metal', PERFIL);
  barra(F, 0.3, LF, 0.26, 0.4, Y1 - 0.1, Y1, 'metal', PERFIL);
  const nF = 9;
  for (let k = 1; k < nF; k++){
    const s = 0.5 + k * (11.2 / nF);
    barra(F, s - 0.03, s + 0.03, 0.25, 0.4, Y0, Y1, 'metal', PERFIL);
  }
  // Red intermediate beam and red columns
  barra(F, 0.4, 11.9, 0.2, 0.4, 2.85, 3.08, 'liso', ROJO);
  barra(F, 0, 0.55, 0.05, 0.55, Y0, Y1, 'liso', ROJO);
  barra(F, 11.65, 12.1, 0.05, 0.45, Y0, Y1, 'liso', ROJO);
  // White-framed door beside the corner, inside a red portal
  barra(F, 0.85, 0.97, 0.18, 0.4, Y0, 2.6, 'liso', BLANCO);
  barra(F, 2.65, 2.77, 0.18, 0.4, Y0, 2.6, 'liso', BLANCO);
  barra(F, 0.85, 2.77, 0.18, 0.4, 2.46, 2.6, 'liso', BLANCO);
  barra(F, 1.78, 1.84, 0.2, 0.4, Y0, 2.46, 'liso', BLANCO);
  barra(F, 2.85, 3.05, 0.17, 0.4, Y0, 2.85, 'liso', ROJO);
  barra(F, 1.66, 1.7, 0.14, 0.38, 1.2, 1.8, 'metal', 0xd0d0d0);
  barra(F, 1.92, 1.96, 0.14, 0.38, 1.2, 1.8, 'metal', 0xd0d0d0);
  // Handrail on the plinth
  for (let k = 0; k <= 6; k++){
    const s = 3.4 + k * 1.3;
    barra(F, s - 0.02, s + 0.02, 0.07, 0.11, Y0, 1.35, 'metal', 0x9a9fa1);
  }
  barra(F, 3.38, 11.22, 0.07, 0.11, 1.33, 1.38, 'metal', 0x9a9fa1);
  barra(F, 3.38, 11.22, 0.075, 0.105, 0.88, 0.91, 'metal', 0x9a9fa1);

  // ---------- RAPIDISIMO lettering, on the oblique fascia ----------
  const letras = {
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[1,0.5,0,0.5],[0.45,0.5,1,0]],
    A: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,0.45,1,0.45]],
    P: [[0,0,0,1],[0,1,1,1],[1,1,1,0.45],[1,0.45,0,0.45]],
    I: [[0.5,0,0.5,1]],
    D: [[0,0,0,1],[0,1,0.7,1],[0.7,1,1,0.7],[1,0.7,1,0.3],[1,0.3,0.7,0],[0.7,0,0,0]],
    S: [[1,1,0,1],[0,1,0,0.5],[0,0.5,1,0.5],[1,0.5,1,0],[1,0,0,0]],
    M: [[0,0,0,1],[0,1,0.5,0.4],[0.5,0.4,1,1],[1,1,1,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]]
  };
  const PD = 0.04;
  function punto(s, y){ const p = F(s, PD); return [p[0], y, p[1]]; }
  let cur = 8.35;
  const texto = 'RAPIDISIMO', yb = 5.68, hl = 0.44, gr = 0.033;
  for (let n = 0; n < texto.length; n++){
    const ch = texto[n];
    const w = ch === 'I' ? 0.08 : (ch === 'M' ? 0.29 : 0.23);
    const segs = letras[ch];
    for (let k = 0; k < segs.length; k++){
      const q = segs[k];
      const ax = cur + q[0] * w + q[1] * 0.1, ay = yb + q[1] * hl;
      const bx = cur + q[2] * w + q[3] * 0.1, by = yb + q[3] * hl;
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const ex = dx / l * gr, ey = dy / l * gr;
      cuad(punto(ax - ex - ey, ay - ey + ex), punto(bx + ex - ey, by + ey + ex),
           punto(bx + ex + ey, by + ey - ex), punto(ax - ex + ey, ay - ey - ex), 'liso', BLANCO);
    }
    cur += w + 0.11;
  }
  // Slanted emblem after the name
  function trazo(s0, s1, y0, y1, inc, col){
    cuad(punto(s0, y0), punto(s1, y0), punto(s1 + inc, y1), punto(s0 + inc, y1), 'liso', col);
  }
  trazo(11.42, 11.56, 5.6, 5.88, 0.1, BLANCO);
  trazo(11.52, 11.92, 5.9, 6.0, 0.04, BLANCO);
  trazo(11.62, 12.04, 6.1, 6.22, 0.05, BLANCO);
  trazo(11.72, 11.88, 5.6, 5.84, 0.09, BLANCO);

  // ---------- Left side: glazed showroom bays ----------
  plano(I, 0, 6.6, 0.36, Y0, Y1, 'vidrio', VIDRIO);
  barra(I, 0.3, 6.6, 0.26, 0.4, Y0, Y0 + 0.12, 'metal', PERFIL);
  barra(I, 0.3, 6.6, 0.26, 0.4, Y1 - 0.1, Y1, 'metal', PERFIL);
  barra(I, 0.3, 6.6, 0.28, 0.4, 2.9, 2.98, 'metal', PERFIL);
  for (let k = 1; k < 6; k++){
    const s = 0.3 + k * 1.02;
    barra(I, s - 0.03, s + 0.03, 0.25, 0.4, Y0, Y1, 'metal', PERFIL);
  }
  barra(I, 6.25, 6.65, 0.06, 0.45, Y0, Y1, 'liso', ROJO);
  // Posters on the glass
  plano(I, 3.5, 4.2, 0.33, 1.1, 2.6, 'liso', BLANCO);
  plano(I, 3.6, 4.1, 0.31, 1.7, 2.4, 'liso', 0x4b5a66);

  // ---------- Left side: recessed BIENVENIDOS entrance ----------
  caja(0.2, 0.5, 4.0, Y1, 12.06, 18.7, 'liso', NEGRO);
  aviso('izq', 13.0, 17.4, 4.3, 5.05, 0.18, 'BIENVENIDOS', {fondo: NEGRO, tinta: 0xffffff});
  pano('izq', 12, 18.7, Y0, Y1, 1.88, 'liso', OSCURO);
  techo(0.45, 1.9, 12.05, 18.7, Y0 + 0.01, 'concreto', 0x8c8881);
  rejilla(12.25, 18.35, Y0 + 0.05, 3.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.87, {vidrio: 0x2a3438, marco: 0x55595c, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.03});
  caja(0.2, 1.95, Y0, Y1, 18.45, 18.72, 'liso', BLANCO);
  caja(0.22, 0.48, Y0, 4.05, 15.2, 15.46, 'liso', 0x3a3c40);

  // ---------- Back: plain wall with high windows and service door ----------
  for (let k = 0; k < 3; k++){
    ventana('fondo', 2.6 + k * 2.2, 4.2 + k * 2.2, 3.5, 4.6, 18.72, {vidrio: 0x46545a, marco: 0x6b6f70, saliente: 0.04, nx: 2});
  }
  pano('fondo', 9.4, 10.5, Y0, 2.6, 18.74, 'metal', 0x6d7173);
}
