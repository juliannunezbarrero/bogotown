export const medidas = { ancho: 5.5, fondo: 17.1, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b4fa3, AZUL_OSC = 0x20397a, AZUL_TECHO = 0x3563bd;
  const BLANCO = 0xd9dcdc, VIDRIO = 0x8fa6b2, GRIS = 0x9a9b98, ZOCALO = 0x77756f;
  const P = [[0,16.7],[5.5,17.1],[5.5,0.1],[4.4,0],[3.2,8.1],[2.6,9.3],[0,12.1]];
  const n = P.length;

  // Outline moved inwards by d, keeping the oblique walls parallel
  function inset(d){
    const L = [];
    for (let i = 0; i < n; i++){
      const a = P[i], b = P[(i + 1) % n];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
      L.push([a[0] + dz / l * d, a[1] - dx / l * d, dx / l, dz / l]);
    }
    const r = [];
    for (let i = 0; i < n; i++){
      const A = L[(i + n - 1) % n], B = L[i];
      const den = A[2] * B[3] - A[3] * B[2];
      const t = ((B[0] - A[0]) * B[3] - (B[1] - A[1]) * B[2]) / den;
      r.push([A[0] + A[2] * t, A[1] + A[3] * t]);
    }
    return r;
  }
  function muros(q, y0, y1, mat, col){
    for (let i = 0; i < n; i++){
      const a = q[i], b = q[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  }
  function tapa(q, y, mat, col){
    const xr = q[1][0];
    const v = (p) => [p[0], y, p[1]];
    const r = (p) => [xr, y, p[1]];
    cuad(v(q[2]), v(q[3]), v(q[4]), r(q[4]), mat, col);
    cuad(r(q[4]), v(q[4]), v(q[5]), r(q[5]), mat, col);
    cuad(r(q[5]), v(q[5]), v(q[6]), r(q[6]), mat, col);
    cuad(r(q[6]), v(q[6]), v(q[0]), v(q[1]), mat, col);
  }

  const W = inset(0.24);
  const Z = inset(0.2);
  const T = inset(0.02);
  const R = inset(0.16);

  // Single-storey blue gatehouse
  muros(W, 0, 3.08, 'liso', AZUL);
  caja(3.65, 5.2, 0, 3.05, 8.6, 16.7, 'liso', AZUL);

  // Concrete base
  muros(Z, 0, 0.22, 'concreto', ZOCALO);
  tapa(Z, 0.22, 'concreto', ZOCALO);

  // Overhanging flat roof with blue fascia and low rim
  tapa(T, 3.04, 'liso', BLANCO);
  muros(T, 3.04, 3.42, 'metal', AZUL_TECHO);
  tapa(T, 3.42, 'metal', AZUL_TECHO);
  muros(R, 3.41, 3.5, 'metal', AZUL_OSC);
  tapa(R, 3.45, 'concreto', GRIS);

  // Flat piece on wall i, from s0 to s1 metres along it
  function placa(i, s0, s1, y0, y1, off, mat, col){
    const a = W[i], b = W[(i + 1) % n];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    const ux = dx / l, uz = dz / l, ox = -uz * off, oz = ux * off;
    const A = [a[0] + ux * s0 + ox, a[1] + uz * s0 + oz];
    const B = [a[0] + ux * s1 + ox, a[1] + uz * s1 + oz];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  }
  function largo(i){
    const a = W[i], b = W[(i + 1) % n];
    return Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  function vent(i, s0, s1, y0, y1, nx){
    placa(i, s0, s1, y0, y1, 0.02, 'metal', BLANCO);
    const g = 0.06, w = (s1 - s0 - g) / nx;
    for (let k = 0; k < nx; k++){
      placa(i, s0 + g + k * w, s0 + (k + 1) * w, y0 + g, y1 - g, 0.04, 'vidrio', VIDRIO);
    }
    placa(i, s0 - 0.04, s1 + 0.04, y0 - 0.08, y0, 0.05, 'concreto', BLANCO);
  }
  function puerta(i, s0, s1){
    placa(i, s0, s1, 0.05, 2.3, 0.05, 'metal', AZUL_OSC);
    placa(i, s0 + 0.07, s1 - 0.07, 0.1, 2.23, 0.06, 'metal', 0x294789);
    placa(i, s0 + 0.2, s1 - 0.2, 1.35, 2.05, 0.07, 'vidrio', VIDRIO);
    placa(i, s1 - 0.17, s1 - 0.12, 1.0, 1.18, 0.08, 'metal', 0xc4c6c6);
  }

  // Narrow front end
  const zf = Math.min(W[2][1], W[3][1]) - 0.01;
  const xa = W[3][0], xb = W[2][0];
  ventana('frente', xa + 0.06, xb - 0.06, 1.15, 2.92, zf,
    {vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});

  // Long oblique side: glazed booth, door, then smaller windows
  const l3 = largo(3);
  vent(3, 0.1, 3.0, 1.15, 2.92, 4);
  puerta(3, 3.35, 4.25);
  vent(3, 4.65, l3 - 0.25, 1.15, 2.92, 4);

  // Short chamfer
  const l4 = largo(4);
  vent(4, 0.12, l4 - 0.12, 1.15, 2.92, 2);

  // Wide oblique front of the rear part
  const l5 = largo(5);
  vent(5, 0.15, l5 - 1.25, 1.15, 2.92, 3);
  puerta(5, l5 - 1.08, l5 - 0.18);
  placa(5, l5 - 0.85, l5 - 0.4, 2.45, 2.8, 0.03, 'liso', 0xd8b93a);

  // Right side: glazing near the front, plain wall with high windows behind
  const xd = W[1][0];
  ventana('der', 0.5, 3.4, 1.15, 2.92, xd,
    {vidrio: VIDRIO, marco: BLANCO, saliente: 0.05, nx: 4, ny: 1});
  for (let k = 0; k < 3; k++){
    const z0 = 5.6 + k * 3.7;
    ventana('der', z0, z0 + 1.5, 1.9, 2.8, xd,
      {vidrio: VIDRIO, marco: BLANCO, saliente: 0.05, nx: 2, ny: 1});
  }

  // Back: one service window and a door
  const l0 = largo(0);
  vent(0, 0.7, 2.1, 1.5, 2.7, 2);
  puerta(0, l0 - 1.7, l0 - 0.8);
}
