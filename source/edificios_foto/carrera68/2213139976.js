export const medidas = { ancho: 147.3, fondo: 105.1, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5f45, BRICK2 = 0x8a523c, WHITE = 0xe4e6e5, ROOF = 0xd5d9db;
  const GREY = 0xa9a9a4, CONC = 0xb9b5aa, GLASS = 0x4a5a62, FRAME = 0xe8e8e4;

  // ---------- helpers for oblique walls ----------
  // Footprints run: front left->right, right side, back right->left, left side
  function wall(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1];
    const L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L: L, pt: function(s, y, o){
      return [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o];
    } };
  }
  function rect(w, s0, s1, y0, y1, o, mat, col){
    cuad(w.pt(s0, y0, o), w.pt(s1, y0, o), w.pt(s1, y1, o), w.pt(s0, y1, o), mat, col);
  }
  function vent(w, s0, s1, y0, y1, nx, ny, o){
    const g = 0.09, f = o + 0.05;
    rect(w, s0, s1, y0, y1, o, 'vidrio', GLASS);
    rect(w, s0, s1, y0, y0 + g, f, 'liso', FRAME);
    rect(w, s0, s1, y1 - g, y1, f, 'liso', FRAME);
    rect(w, s0, s0 + g, y0, y1, f, 'liso', FRAME);
    rect(w, s1 - g, s1, y0, y1, f, 'liso', FRAME);
    for (let i = 1; i < nx; i++){
      const s = s0 + (s1 - s0) * i / nx;
      rect(w, s - 0.035, s + 0.035, y0, y1, f, 'liso', FRAME);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      rect(w, s0, s1, y - 0.035, y + 0.035, f, 'liso', FRAME);
    }
  }
  function fila(w, n, y0, y1, nx, ny, gap){
    const m = 1.0, c = (w.L - 2 * m) / n;
    for (let i = 0; i < n; i++){
      vent(w, m + i * c + gap / 2, m + (i + 1) * c - gap / 2, y0, y1, nx, ny, 0.05);
    }
  }
  function volumen(pts, h, op){
    const n = pts.length, drop = op.drop || 0, out = op.out, fh = op.fh;
    const walls = [];
    for (let i = 0; i < n; i++){
      const P = pts[i], Q = pts[(i + 1) % n];
      const w = wall(P, Q);
      walls.push(w);
      const hp = h(P[0], P[1]), hq = h(Q[0], Q[1]);
      cuad([P[0], 0, P[1]], [Q[0], 0, Q[1]], [Q[0], hq, Q[1]], [P[0], hp, P[1]], 'ladrillo', BRICK);
      if (op.skip && op.skip.indexOf(i) >= 0) continue;
      // plinth
      rect(w, 0, w.L, 0, 0.35, 0.03, 'concreto', CONC);
      // eave / coping
      const a = -out, b = w.L + out;
      cuad(w.pt(a, hp - fh, out), w.pt(b, hq - fh, out), w.pt(b, hq + 0.05, out), w.pt(a, hp + 0.05, out), 'liso', op.fc);
      cuad(w.pt(a, hp - fh, out), w.pt(b, hq - fh, out), w.pt(b, hq - fh, 0), w.pt(a, hp - fh, 0), 'liso', op.fc);
      cuad(w.pt(a, hp + 0.05, out), w.pt(b, hq + 0.05, out), w.pt(b, hq + 0.05, -0.2), w.pt(a, hp + 0.05, -0.2), 'liso', op.fc);
    }
    const V = function(p){ return [p[0], h(p[0], p[1]) - drop, p[1]]; };
    for (let i = 1; i < n - 1; i++){
      const p = pts[i], q = pts[i + 1];
      cuad(V(pts[0]), V(p), V([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]), V(q), op.rm, op.rc);
    }
    return walls;
  }
  const blanco = { out: 0.35, fh: 0.5, fc: WHITE, rm: 'metal', rc: ROOF };

  // ---------- solid cores ----------
  caja(73.8, 103.6, 0, 6.8, 42.1, 62.6, 'ladrillo', BRICK);
  caja(3, 42, 0, 6.2, 59, 73, 'ladrillo', BRICK);
  caja(76.4, 86.9, 0, 6.4, 63.4, 103.5, 'ladrillo', BRICK);
  caja(104.4, 118, 0, 8.2, 41.6, 55, 'ladrillo', BRICK);
  caja(130, 145, 0, 9.5, 34, 59, 'ladrillo', BRICK);

  // ---------- A: left wing, two storeys, fan-shaped sloped white roof ----------
  const A = volumen([[0.8, 58.5], [43, 58.5], [73.8, 63.4], [1.3, 90.6]],
    function(x, z){ return 6.6 + 0.03 * x + 0.06 * (z - 58); },
    Object.assign({ skip: [1] }, blanco));
  const zA = 58.5;
  pano('frente', 0.9, 9.4, 3.5, 6.15, zA - 0.04, 'liso', WHITE);
  ventana('frente', 1.9, 3.7, 4.2, 5.8, zA - 0.05, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('frente', 5.6, 8.6, 4.2, 5.8, zA - 0.05, { vidrio: 0xb8c0c2, marco: FRAME, nx: 3 });
  pano('frente', 9.4, 42.9, 6.0, 6.4, zA - 0.04, 'liso', GREY);
  rejilla(9.8, 42.6, 5.0, 6.0, 6, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, zA, { vidrio: GLASS, marco: FRAME, nx: 5 });
  }, { margenX: 0.25, margenY: 0 });
  rejilla(12, 42.6, 1.2, 2.8, 6, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, zA, { vidrio: GLASS, marco: FRAME, nx: 4 });
  }, { margenX: 0.2, margenY: 0 });
  ventana('frente', 6, 8.4, 0.1, 2.7, zA, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 2 });
  fila(A[2], 14, 1.1, 2.7, 3, 1, 1.0);
  fila(A[2], 14, 4.7, 6.0, 3, 1, 1.0);
  rect(A[3], 0.2, A[3].L - 0.2, 3.5, 6.1, 0.03, 'liso', WHITE);
  fila(A[3], 7, 4.3, 5.8, 3, 1, 0.9);
  fila(A[3], 7, 1.1, 2.7, 3, 1, 1.2);

  // ---------- B: central hall with low sloped white roof ----------
  const zB = 41.7;
  const hB = function(x, z){ return 7.2 + 0.09 * (z - 41.7); };
  const B = volumen([[43.2, 58.4], [73.2, zB], [104, zB], [104, 63], [74, 63.2]], hB,
    Object.assign({ skip: [4] }, blanco));
  // oblique front stretch
  fila(B[0], 7, 5.3, 6.4, 5, 1, 0.4);
  fila(B[0], 7, 1.0, 2.8, 4, 1, 1.0);
  rect(B[0], 0, B[0].L, 3.3, 3.6, 0.05, 'concreto', CONC);
  // large white gridded glazing with stepped stair sill
  ventana('frente', 74, 79.4, 2.9, 6.6, zB, { vidrio: GLASS, marco: FRAME, nx: 7, ny: 4 });
  ventana('frente', 79.8, 85.2, 2.9, 6.6, zB, { vidrio: GLASS, marco: FRAME, nx: 7, ny: 4 });
  ventana('frente', 79.8, 85.2, 0.9, 2.6, zB, { vidrio: GLASS, marco: FRAME, nx: 6, ny: 2 });
  cuad([73.9, 2.7, zB - 0.12], [79.3, 2.7, zB - 0.12], [79.3, 2.95, zB - 0.12], [73.9, 5.0, zB - 0.12], 'ladrillo', BRICK2);
  cuad([73.9, 5.0, zB - 0.14], [79.3, 2.95, zB - 0.14], [79.3, 3.15, zB - 0.14], [73.9, 5.2, zB - 0.14], 'liso', WHITE);
  caja(79.4, 79.8, 0, 6.7, zB - 0.25, zB + 0.1, 'concreto', GREY);
  caja(85.2, 85.7, 0, 6.7, zB - 0.25, zB + 0.1, 'concreto', GREY);
  // right part: clerestory ribbon, brick band, white doors and windows
  rejilla(85.9, 103.8, 5.6, 6.6, 4, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, zB, { vidrio: GLASS, marco: FRAME, nx: 5 });
  }, { margenX: 0.1, margenY: 0 });
  caja(85.7, 103.9, 5.35, 5.55, zB - 0.12, zB + 0.1, 'concreto', CONC);
  caja(85.7, 103.9, 3.1, 3.35, zB - 0.12, zB + 0.1, 'concreto', CONC);
  ventana('frente', 86.3, 88.3, 0.9, 2.8, zB, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 2 });
  ventana('frente', 88.7, 91.1, 0.05, 2.8, zB, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 3, grosor: 0.12 });
  ventana('frente', 91.5, 93.9, 0.05, 2.8, zB, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 3, grosor: 0.12 });
  pano('frente', 94.4, 96, 0, 2.7, zB - 0.05, 'liso', 0x2c2e30);
  ventana('frente', 97, 103, 1.0, 2.8, zB, { vidrio: GLASS, marco: FRAME, nx: 6, ny: 2 });
  caja(88.4, 96.4, 2.88, 3.06, zB - 1.2, zB + 0.1, 'liso', WHITE);
  fila(B[2], 4, 5.4, 6.6, 3, 1, 1);

  // rooftop clerestory monitor
  caja(64, 99, 7.4, 11.9, 51, 59, 'metal', 0xcdd2d3);
  caja(63.75, 99.25, 11.9, 12.1, 50.7, 59.3, 'metal', WHITE);
  caja(98.95, 99.2, 8.0, 11.95, 50.8, 59.2, 'ladrillo', BRICK2);
  rejilla(64.2, 98.8, 8.4, 10.7, 12, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, 51, { vidrio: 0xb9c4c6, marco: WHITE, nx: 4 });
    ventana('fondo', a0, a1, y0 + 0.6, y1, 59, { vidrio: 0xb9c4c6, marco: WHITE, nx: 4 });
  }, { margenX: 0.08, margenY: 0 });
  for (let i = 0; i <= 34; i++){
    pano('frente', 64.3 + i, 64.4 + i, 10.8, 11.85, 50.95, 'metal', 0xaeb5b7);
  }
  rejilla(51.3, 58.7, 9.2, 10.7, 3, 1, function(a0, a1, y0, y1){
    ventana('izq', a0, a1, y0, y1, 64, { vidrio: 0xb9c4c6, marco: WHITE, nx: 3 });
  }, { margenX: 0.1, margenY: 0 });
  // roof ventilator
  caja(101.2, 101.8, 7.8, 10.2, 54, 54.6, 'metal', 0x9ea3a4);
  caja(100.9, 102.1, 10.2, 10.7, 53.7, 54.9, 'metal', 0x9ea3a4);

  // ---------- C: brick volume with raking parapet ----------
  const C = volumen([[104, 41.2], [118.4, 41.2], [118.9, 55.5], [105.5, 62.8], [104, 62.8]],
    function(x){ return 8.6 + 0.13 * (x - 104); },
    { drop: 0.3, out: 0.12, fh: 0.22, fc: CONC, rm: 'metal', rc: ROOF });
  rejilla(105, 117.6, 1.0, 2.7, 4, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, 41.2, { vidrio: GLASS, marco: FRAME, nx: 3 });
  }, { margenX: 0.4, margenY: 0 });
  rejilla(105, 117.6, 5.0, 6.2, 4, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, 41.2, { vidrio: GLASS, marco: FRAME, nx: 3 });
  }, { margenX: 0.4, margenY: 0 });
  caja(104.1, 118.3, 3.3, 3.55, 41.1, 41.3, 'concreto', CONC);

  // ---------- D: rear classroom wing ----------
  const D = volumen([[75.2, 63], [87.4, 63], [91.7, 104], [75.9, 104]],
    function(){ return 7; }, Object.assign({ skip: [0] }, blanco));
  [[1, 8], [2, 3], [3, 8]].forEach(function(e){
    fila(D[e[0]], e[1], 1.0, 2.7, 4, 1, 0.8);
    fila(D[e[0]], e[1], 4.4, 6.1, 4, 1, 0.8);
    rect(D[e[0]], 0, D[e[0]].L, 3.35, 3.6, 0.04, 'concreto', CONC);
  });

  // ---------- W: tapering rear right wing ----------
  const W = volumen([[105.9, 62.5], [119.2, 55.5], [120.1, 99.5], [119.6, 99.5]],
    function(){ return 7; }, Object.assign({ skip: [0] }, blanco));
  [1, 3].forEach(function(k){
    fila(W[k], 8, 1.0, 2.7, 4, 1, 1.0);
    fila(W[k], 8, 4.4, 6.1, 4, 1, 1.0);
    rect(W[k], 0, W[k].L, 3.35, 3.6, 0.04, 'concreto', CONC);
  });

  // ---------- E: three-storey brick block with oblique street front ----------
  const E = volumen([[119.3, 42], [145.7, 17.6], [146.4, 68.3], [119.6, 55]],
    function(){ return 10.4; },
    { drop: 0.5, out: 0.12, fh: 0.22, fc: CONC, rm: 'concreto', rc: 0x8f8d88 });
  // vertical grey strips with stacked windows
  function tiras(w, n, ancho){
    const c = w.L / n;
    for (let i = 0; i < n; i++){
      const s0 = (i + 0.5) * c - ancho / 2, s1 = s0 + ancho;
      rect(w, s0, s1, 0.35, 9.7, 0.05, 'concreto', GREY);
      for (let k = 0; k < 3; k++){
        const y = 1.1 + k * 3.2;
        vent(w, s0 + 0.08, s1 - 0.08, y, y + 1.55, 3, 1, 0.09);
      }
    }
  }
  tiras(E[0], 6, 2.8);
  tiras(E[1], 8, 2.8);
  tiras(E[2], 4, 2.8);
  // stair glazing with white grid between two strips
  const m = E[0].L / 6;
  vent(E[0], 2 * m - 1.3, 2 * m + 1.3, 3.4, 9.3, 4, 6, 0.06);
  rect(E[0], 2 * m - 1.3, 2 * m + 1.3, 9.35, 10.1, 0.08, 'liso', WHITE);
  vent(E[0], 2 * m - 1.1, 2 * m + 1.1, 0.1, 2.6, 2, 2, 0.06);
  // rooftop stair head
  caja(133, 138, 9.6, 12.2, 44, 49, 'ladrillo', BRICK2);
  caja(132.8, 138.2, 12.2, 12.4, 43.8, 49.2, 'concreto', CONC);
}
