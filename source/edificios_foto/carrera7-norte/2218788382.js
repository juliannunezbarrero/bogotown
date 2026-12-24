export const medidas = { ancho: 6.5, fondo: 5.9, alto: 4.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xddd5bd, blanco = 0xd6d1c8, carbon = 0x34363d, rosa = 0xb8748a;
  const losa = 0x89929a, borde = 0x2b2a2b, zocalo = 0x77736b, marco = 0xe9e6dc, vidrio = 0x3d4a52;

  // ---------- Main single-storey volume ----------
  caja(0.15, 4.88, 0, 3.6, 0.8, 4.18, 'liso', crema);
  caja(0.12, 4.91, 0, 0.25, 0.77, 4.21, 'concreto', zocalo);
  // flat roof slab with overhang
  caja(0, 5, 3.6, 3.8, 0.4, 4.3, 'concreto', losa);
  techo(0.12, 4.88, 0.52, 4.18, 3.81, 'concreto', 0x9b9c98);
  // low raised roof section
  caja(1.3, 3.5, 3.8, 3.98, 1.7, 3.7, 'concreto', 0xb9b4a6);
  caja(1.2, 3.6, 3.98, 4.05, 1.6, 3.8, 'concreto', losa);

  // ---------- Oblique rear wing ----------
  const A = [2.12, 4.3], B = [3.5, 5.77], C = [6.37, 2.9], D = [5.1, 1.63];
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  muro(A, B, 0, 3.4, 'liso', crema);
  muro(B, C, 0, 3.4, 'liso', crema);
  muro(C, D, 0, 3.4, 'liso', crema);
  muro(D, [4.88, 1.63], 0, 3.4, 'liso', crema);
  muro(A, [2.12, 4.18], 0, 3.4, 'liso', crema);
  const R = [[2, 4.3], [3.5, 5.9], [6.5, 2.9], [5.1, 1.5]];
  for (let i = 0; i < 4; i++) muro(R[i], R[(i + 1) % 4], 3.4, 3.58, 'concreto', losa);
  for (const y of [3.4, 3.58])
    cuad([R[0][0], y, R[0][1]], [R[1][0], y, R[1][1]], [R[2][0], y, R[2][1]], [R[3][0], y, R[3][1]], 'concreto', 0x9b9c98);

  // panels on oblique walls: t0..t1 along p->q, offset d along outward normal n
  const panel = (p, q, n, t0, t1, y0, y1, d, mat, col) => {
    const f = t => [p[0] + (q[0] - p[0]) * t + n[0] * d, p[1] + (q[1] - p[1]) * t + n[1] * d];
    muro(f(t0), f(t1), y0, y1, mat, col);
  };
  const ventObl = (p, q, n, t0, t1, y0, y1) => {
    const m = (t1 - t0) * 0.07, c = (t0 + t1) / 2;
    panel(p, q, n, t0, t1, y0, y1, 0.02, 'liso', marco);
    panel(p, q, n, t0 + m, c - m / 2, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vidrio);
    panel(p, q, n, c + m / 2, t1 - m, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', vidrio);
  };
  ventObl(D, C, [0.707, -0.707], 0.22, 0.78, 1.5, 2.9);
  ventObl(C, B, [0.707, 0.707], 0.12, 0.38, 1.3, 2.7);
  ventObl(C, B, [0.707, 0.707], 0.6, 0.86, 1.3, 2.7);
  panel(D, C, [0.707, -0.707], 0, 1, 0, 0.25, 0.015, 'concreto', zocalo);
  panel(C, B, [0.707, 0.707], 0, 1, 0, 0.25, 0.015, 'concreto', zocalo);
  panel(A, B, [-0.73, 0.68], 0, 1, 0, 0.25, 0.015, 'concreto', zocalo);

  // ---------- Windows visible above the street wall ----------
  ventana('frente', 0.5, 1.5, 2.1, 3.42, 0.8, {vidrio, marco, nx: 2, ny: 1});
  // white louvres over the right-hand leaf
  for (let i = 0; i < 9; i++) {
    const y = 2.22 + i * 0.125;
    caja(1.02, 1.43, y, y + 0.06, 0.73, 0.8, 'liso', 0xe4e0d4);
  }
  ventana('frente', 3.1, 4.2, 2.1, 3.42, 0.8, {vidrio, marco, nx: 3, ny: 1});

  // ---------- Left side: vehicle entrance ----------
  caja(0.1, 0.15, 0, 2.15, 1.05, 1.95, 'metal', 0xe0ded8);
  caja(0.07, 0.1, 0.08, 2.05, 1.13, 1.87, 'metal', 0x9da3a6);
  caja(0.03, 0.07, 1, 1.12, 1.72, 1.8, 'metal', 0x2d2d2d);
  ventana('izq', 2.45, 3.75, 1.1, 2.2, 0.15, {vidrio, marco, nx: 2, ny: 1});
  caja(0.05, 0.15, 1, 1.07, 2.35, 3.85, 'concreto', losa);
  caja(0.1, 0.15, 2.48, 3.2, 1.35, 3.75, 'liso', 0xf0f0ed);
  aviso('izq', 1.38, 3.72, 2.51, 3.17, 0.09, 'INGRESO VEHICULAR', {fondo: 0xf0f0ed, tinta: 0x34435c});

  // ---------- Back ----------
  ventana('fondo', 0.55, 1.5, 1.4, 2.6, 4.18, {vidrio, marco, nx: 2, ny: 1});

  // ---------- Street wall with painted mural ----------
  caja(0, 5, 0, 2.52, 0.06, 0.26, 'ladrillo', carbon);
  caja(0, 1.85, 2.52, 2.84, 0.06, 0.26, 'ladrillo', rosa);
  // returns that join the wall to the building
  caja(0, 0.2, 0, 2.52, 0.26, 0.85, 'ladrillo', 0x94614c);
  caja(4.8, 5, 0, 2.52, 0.26, 0.85, 'ladrillo', blanco);
  // dark coping, stepped at the left
  caja(0, 1.88, 2.84, 2.93, 0.02, 0.3, 'concreto', borde);
  caja(1.88, 5, 2.52, 2.62, 0.02, 0.3, 'concreto', borde);

  const m1 = 0.045, m2 = 0.03, m3 = 0.015;
  // white letters
  pano('frente', 0.13, 1.85, 0.12, 2.52, m1, 'ladrillo', blanco);
  pano('frente', 1.85, 4.24, 0.12, 2.52, m1, 'ladrillo', 0xcfcac2);
  cuad([4.6, 0.12, m1], [5, 0.12, m1], [5, 2.52, m1], [4.43, 2.52, m1], 'ladrillo', blanco);
  // charcoal strokes forming the E
  pano('frente', 3.23, 4.26, 0.72, 1.7, m2, 'ladrillo', carbon);
  pano('frente', 1.85, 3.24, 1.54, 1.7, m2, 'ladrillo', carbon);
  pano('frente', 1.85, 2.46, 1.7, 1.8, m2, 'ladrillo', carbon);
  pano('frente', 1.85, 3.24, 0.72, 0.92, m2, 'ladrillo', carbon);
  pano('frente', 1.85, 2.55, 0.65, 0.72, m2, 'ladrillo', carbon);
  // slanted stroke between letters
  cuad([4.3, 0, m2], [4.62, 0, m2], [4.44, 2.52, m2], [4.2, 2.52, m2], 'ladrillo', carbon);
  // fine joint between the first letter and the E
  pano('frente', 1.835, 1.86, 0.12, 2.52, m2, 'liso', 0xa8a39b);
  // pink corner of the mural border
  cuad([0, 2.1, m3], [0.1, 2.52, m3], [0.1, 2.52, m3], [0, 2.52, m3], 'liso', rosa);
  // damp, mossy base and weather stains
  pano('frente', 0, 5, 0, 0.13, m3, 'concreto', 0x55534a);
  pano('frente', 0.2, 1.75, 0.13, 0.27, m2, 'concreto', 0xa39d91);
  pano('frente', 1.95, 4.2, 0.13, 0.3, m2, 'concreto', 0x9d978b);
  for (let i = 0; i < 4; i++) {
    const x = 1.2 + i * 0.09;
    pano('frente', x, x + 0.035, 2.12 - (i % 2) * 0.2, 2.5, m2, 'liso', 0xa58f80);
  }
}
