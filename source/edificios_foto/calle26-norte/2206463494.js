export const medidas = { ancho: 24.5, fondo: 29.5, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe2e3, BLANCO2 = 0xcdd2d4, GRIS = 0x8b9294, ZOCALO = 0x92959;
  const MARCO = 0x6f7779, VID = 0x87969b, VIDOSC = 0x4b585e, CUB = 0x9a9d9d;
  const X0 = 0.15, X1 = 21.15, Z0 = 0.15, Z1 = 21.15, H = 14.3;

  // main volume
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  techo(X0, X1, Z0, Z1, H + 0.02, 'concreto', CUB);

  // parapet / eave band
  caja(0, 21.3, H - 0.1, 15, -0.15, 0.4, 'liso', BLANCO);
  caja(0, 21.3, H - 0.1, 15, 20.9, 21.3, 'liso', BLANCO);
  caja(0, 0.4, H - 0.1, 15, 0.4, 20.9, 'liso', BLANCO);
  caja(20.9, 21.3, H - 0.1, 15, 0.4, 20.9, 'liso', BLANCO);
  // shadow line under the eave
  pano('frente', X0, X1, 13.95, 14.2, Z0 - 0.02, 'metal', GRIS);

  // base course
  caja(X0, X1, 0, 0.5, 0.05, Z0, 'concreto', 0x929599);

  // MAIN FACADE: long upper glazing in three bays
  caja(X0, X1, 9.2, 9.5, -0.15, Z0, 'liso', BLANCO2);
  caja(X0, X1, 13.5, 13.75, -0.15, Z0, 'liso', BLANCO2);
  for (let i = 0; i < 3; i++) {
    const a = 0.6 + i * 6.8;
    ventana('frente', a, a + 6.5, 9.5, 13.5, Z0, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 4, ny: 2});
  }
  for (let i = 0; i < 4; i++) {
    const c = i === 0 ? 0.375 : i === 3 ? 20.93 : 0.45 + i * 6.8;
    const w = i === 0 || i === 3 ? 0.2 : 0.14;
    caja(c - w, c + w, 9.5, 13.5, -0.1, Z0, 'liso', BLANCO);
  }
  // panel joints on the white wall
  pano('frente', X0, X1, 7.6, 7.66, Z0 - 0.02, 'liso', GRIS);
  for (let i = 1; i < 6; i++) {
    const x = X0 + i * 3.5;
    pano('frente', x - 0.025, x + 0.025, 6.6, 9.2, Z0 - 0.02, 'liso', 0xb5babc);
  }

  // lower windows and entrance
  rejilla(X0, X1, 3.4, 6.2, 6, 1, (a, b, c, d, i) => {
    if (i === 3) return;
    ventana('frente', a, b, c, d, Z0, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
    caja(a - 0.1, b + 0.1, c - 0.15, c, -0.02, Z0, 'liso', BLANCO2);
  }, {margenX: 0.5, margenY: 0});
  ventana('frente', 11.0, 13.8, 0.5, 3.0, Z0, {vidrio: VIDOSC, marco: 0x41484b, grosor: 0.1, nx: 4, ny: 1});
  ventana('frente', 11.0, 13.8, 3.4, 6.2, Z0, {vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 2});
  caja(10.6, 14.2, 3.05, 3.3, -1.1, Z0, 'liso', BLANCO);
  caja(10.7, 14.1, 0, 0.45, -0.8, Z0, 'concreto', 0x9b9d9c);
  caja(10.7, 14.1, 0, 0.22, -1.15, -0.8, 'concreto', 0x9b9d9c);

  // SIDES
  for (const lado of ['izq', 'der']) {
    const p = lado === 'izq' ? X0 : X1;
    for (let i = 0; i < 6; i++) {
      const a = Z0 + i * 3.5 + 0.45, b = a + 2.6;
      if (lado === 'der' && b > 10.9 && a < 16.8) continue;
      ventana(lado, a, b, 9.5, 13.4, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
      ventana(lado, a, b, 3.4, 6.2, p, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
    }
  }

  // BACK
  for (let i = 0; i < 6; i++) {
    const a = X0 + i * 3.5 + 0.45, b = a + 2.6;
    ventana('fondo', a, b, 9.8, 13.2, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    if (b < 10.8 || a > 17) {
      ventana('fondo', a, b, 3.4, 6.2, Z1, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
    }
  }

  // Oblique volumes: walls with glazing following their direction
  const muro = (p, q, h, n, filas) => {
    const dx = q[0] - p[0], dz = q[1] - p[1];
    const L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const pt = (t, y, o) => [p[0] + dx * t + nx * o, y, p[1] + dz * t + nz * o];
    const placa = (t0, t1, y0, y1, o, mat, col) =>
      cuad(pt(t0, y0, o), pt(t1, y0, o), pt(t1, y1, o), pt(t0, y1, o), mat, col);
    placa(0, 1, 0, h, 0, 'liso', BLANCO);
    placa(0.01, 0.99, h - 0.35, h - 0.05, 0.02, 'liso', BLANCO2);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.18) / n, t1 = (i + 0.82) / n, m = 0.08 / L;
      for (const f of filas) {
        placa(t0 - m, t1 + m, f[0] - 0.08, f[1] + 0.08, 0.025, 'metal', MARCO);
        placa(t0, t1, f[0], f[1], 0.05, 'vidrio', VIDOSC);
        const c = (t0 + t1) / 2;
        placa(c - m / 2, c + m / 2, f[0], f[1], 0.07, 'metal', MARCO);
      }
    }
  };

  // right-hand angular projection
  const A = [21.15, 11.0], B = [24.2, 13.85], C = [21.15, 16.7];
  const HA = 9;
  muro(A, B, HA, 1, [[3.4, 6.2]]);
  muro(B, C, HA, 1, [[3.4, 6.2]]);
  cuad([A[0], HA, A[1]], [B[0], HA, B[1]], [C[0], HA, C[1]], [21.15, HA, 13.85], 'concreto', CUB);

  // diagonal rear wing
  const P = [[16.7, 21.15], [8.5, 29.2], [5.9, 29.3], [4.45, 27.9], [11.1, 21.15]];
  const HW = 8;
  muro(P[0], P[1], HW, 4, [[3.4, 6.2]]);
  muro(P[1], P[2], HW, 1, [[3.4, 6.2]]);
  muro(P[2], P[3], HW, 0, []);
  muro(P[3], P[4], HW, 3, [[3.4, 6.2]]);
  const r = (q) => [q[0], HW, q[1]];
  cuad(r(P[0]), r(P[1]), r(P[2]), r(P[4]), 'concreto', CUB);
  cuad(r(P[4]), r(P[2]), r(P[3]), [(P[3][0] + P[4][0]) / 2, HW, (P[3][1] + P[4][1]) / 2], 'concreto', CUB);

  // low roof equipment, hidden behind the parapet
  caja(8, 11, H, 14.9, 12, 15, 'liso', BLANCO2);
  caja(14, 15.6, H, 14.85, 9, 10.4, 'metal', GRIS);
}
