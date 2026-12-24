export const medidas = { ancho: 60.1, fondo: 72.7, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const V = [[60.1,59.2],[43.5,46.8],[37.2,34.0],[38.9,4.2],[37.0,0.0],[19.1,0.0],[17.4,33.0],
             [5.6,46.9],[9.6,50.9],[0.0,61.2],[11.3,72.3],[18.3,65.6],[32.6,63.1],[46.5,72.7]];
  const N = V.length;
  const PIEDRA = 0xc3c1b8, PIEDRA2 = 0xb4b2a9, JUNTA = 0x918f87, ZOCALO = 0x85837c;
  const VIDRIO = 0x3b4a52, MARCO = 0x4a4d4e, CUBIERTA = 0x8b8a84;
  const H = 10.2, YR = 9.6;

  // Edge directions, lengths and outward normals
  const E = [];
  for (let i = 0; i < N; i++) {
    const a = V[i], b = V[(i + 1) % N];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    E.push({ L: L, ux: dx / L, uz: dz / L, nx: -dz / L, nz: dx / L });
  }
  // Outline inset by d metres
  const contorno = (d) => V.map((v, i) => {
    const p = E[(i + N - 1) % N], q = E[i];
    const k = d / (1 + p.nx * q.nx + p.nz * q.nz);
    return [v[0] - k * (p.nx + q.nx), v[1] - k * (p.nz + q.nz)];
  });
  const OUT = contorno(0.1), INN = contorno(0.4);
  const punto = (i, t, d) => {
    const e = E[i];
    return [V[i][0] + e.ux * t - e.nx * d, V[i][1] + e.uz * t - e.nz * d];
  };
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const anillo = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);

  // Solid cores of the front wing and the central body
  caja(19.8, 36.5, 0, YR - 0.05, 1, 33, 'concreto', PIEDRA2);
  caja(19, 32, 0, YR - 0.05, 33, 62, 'concreto', PIEDRA2);

  const bandas = [[0, 1.0], [2.6, 4.2], [5.8, 7.4], [9.0, H]];
  const cintas = [[1.0, 2.6], [4.2, 5.8], [7.4, 9.0]];

  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, L = E[i].L;
    const a = OUT[i], b = OUT[j], c = INN[j], d = INN[i];

    // Stone-clad horizontal bands with real depth
    bandas.forEach((r, k) => {
      muro(a, b, r[0], r[1], 'concreto', PIEDRA);
      anillo(a, b, c, d, r[1], 'concreto', k === 3 ? PIEDRA2 : PIEDRA);
      if (k > 0) anillo(a, b, c, d, r[0], 'concreto', PIEDRA2);
      const nj = Math.max(1, Math.round(L / 1.9));
      for (let s = 1; s < nj; s++) {
        const t = L * s / nj;
        muro(punto(i, t - 0.015, 0.085), punto(i, t + 0.015, 0.085), r[0], r[1], 'liso', JUNTA);
      }
    });
    // Plinth and inner face of the parapet
    muro(punto(i, 0.1, 0.07), punto(i, L - 0.1, 0.07), 0, 0.35, 'concreto', ZOCALO);
    muro(d, c, YR, H, 'concreto', PIEDRA2);

    if (L < 7) {
      // Short chamfers are blank stone walls
      cintas.forEach(r => muro(a, b, r[0], r[1], 'concreto', PIEDRA));
      continue;
    }

    const m = 1.4, util = L - 2 * m;
    const tramos = Math.max(1, Math.round(util / 3.6)), paso = util / tramos;
    cintas.forEach(r => {
      // Recessed ribbon glazing
      muro(punto(i, m, 0.4), punto(i, L - m, 0.4), r[0], r[1], 'vidrio', VIDRIO);
      // Blank corners and their returns
      const p0 = punto(i, m, 0.1), p1 = punto(i, L - m, 0.1);
      muro(a, p0, r[0], r[1], 'concreto', PIEDRA);
      muro(p1, b, r[0], r[1], 'concreto', PIEDRA);
      muro(p0, punto(i, m, 0.4), r[0], r[1], 'concreto', PIEDRA2);
      muro(p1, punto(i, L - m, 0.4), r[0], r[1], 'concreto', PIEDRA2);
      // Lower and upper window frame
      muro(punto(i, m, 0.36), punto(i, L - m, 0.36), r[0], r[0] + 0.07, 'metal', MARCO);
      muro(punto(i, m, 0.36), punto(i, L - m, 0.36), r[1] - 0.07, r[1], 'metal', MARCO);
      for (let s = 0; s < tramos; s++) {
        const t0 = m + s * paso;
        if (s > 0) {
          const q0 = punto(i, t0 - 0.22, 0.16), q1 = punto(i, t0 + 0.22, 0.16);
          muro(q0, q1, r[0], r[1], 'concreto', PIEDRA2);
          muro(q0, punto(i, t0 - 0.22, 0.4), r[0], r[1], 'concreto', PIEDRA2);
          muro(q1, punto(i, t0 + 0.22, 0.4), r[0], r[1], 'concreto', PIEDRA2);
        }
        for (let k = 1; k < 3; k++) {
          const t = t0 + paso * k / 3;
          muro(punto(i, t - 0.035, 0.36), punto(i, t + 0.035, 0.36), r[0], r[1], 'metal', MARCO);
        }
      }
    });
  }

  // Flat roof following the irregular outline
  const R = INN;
  const losa4 = (a, b, c, d) => anillo(R[a], R[b], R[c], R[d], YR, 'concreto', CUBIERTA);
  const losa3 = (a, b, c) => {
    const h = [(R[c][0] + R[a][0]) / 2, (R[c][1] + R[a][1]) / 2];
    anillo(R[a], R[b], R[c], h, YR, 'concreto', CUBIERTA);
  };
  losa4(3, 4, 5, 6);
  losa3(2, 3, 6);
  losa3(6, 7, 8);
  losa3(6, 8, 11);
  losa4(8, 9, 10, 11);
  losa4(6, 11, 12, 2);
  losa3(2, 12, 1);
  losa4(1, 12, 13, 0);

  // Main entrance: stone portal, glass doors and canopy
  caja(24.8, 31.4, 0, 2.95, 0, 0.6, 'concreto', PIEDRA2);
  ventana('frente', 25.2, 31.0, 0.05, 2.7, 0, { vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1 });
  caja(24.3, 31.9, 2.95, 3.2, -1.2, 0.5, 'concreto', PIEDRA);
  pano('frente', 24.3, 31.9, 2.95, 3.03, -1.21, 'metal', MARCO);

  // Service door at the back of the central body
  const s0 = punto(11, 6.2, 0.06), s1 = punto(11, 8.4, 0.06);
  muro(s0, s1, 0, 2.6, 'metal', 0x5d6263);

  // Rooftop stair and lift housing
  caja(23, 31, YR, 12.0, 40, 48, 'concreto', PIEDRA);
  caja(22.8, 31.2, 12.0, 12.2, 39.8, 48.2, 'concreto', PIEDRA2);
  ventana('frente', 24, 30, 10.7, 11.6, 40, { vidrio: VIDRIO, marco: MARCO, nx: 4 });
  pano('fondo', 26, 27.1, YR, 11.7, 48.02, 'metal', 0x676b6b);

  // Low skylights along the front wing
  for (let k = 0; k < 3; k++) {
    const z = 8 + k * 8;
    caja(25.5, 30.5, YR, 9.95, z, z + 3.5, 'concreto', PIEDRA2);
    techo(25.7, 30.3, z + 0.2, z + 3.3, 9.97, 'vidrio', 0x566870);
  }
  // Mechanical units
  caja(22, 24, YR, 10.7, 53, 55, 'metal', 0x9a9d9c);
  caja(26, 28, YR, 10.7, 53, 55, 'metal', 0x9a9d9c);
}
