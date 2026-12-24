export const medidas = { ancho: 9.4, fondo: 16.5, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x55a82c, VERDE_OSC = 0x2c6b25, VERDE_CLARO = 0x86cc3a;
  const NEGRO = 0x1c1f1b, ORO = 0xb3a24a, BLANCO = 0xe9ebe6, GRIS = 0x9aa3a6;
  const A = 9.4, F = 16.5, ALTO = 7.75;
  const yS = 5.0, yB = 5.3, yT = 5.88;

  // ---------- Canopy ----------
  caja(0.03, A - 0.03, yB, yT, 0.03, F - 0.03, 'liso', VERDE);
  const s = 0.55;
  // chamfered lower edge
  cuad([0.03, yB, 0.03], [A - 0.03, yB, 0.03], [A - s, yS, s], [s, yS, s], 'liso', VERDE_OSC);
  cuad([0.03, yB, F - 0.03], [A - 0.03, yB, F - 0.03], [A - s, yS, F - s], [s, yS, F - s], 'liso', VERDE_OSC);
  cuad([0.03, yB, 0.03], [0.03, yB, F - 0.03], [s, yS, F - s], [s, yS, s], 'liso', VERDE_OSC);
  cuad([A - 0.03, yB, 0.03], [A - 0.03, yB, F - 0.03], [A - s, yS, F - s], [A - s, yS, s], 'liso', VERDE_OSC);
  // soffit
  cuad([s, yS, s], [A - s, yS, s], [A - s, yS, F - s], [s, yS, F - s], 'metal', 0xc9ccc8);
  for (let i = 1; i < 16; i++) {
    const z = s + i * (F - 2 * s) / 16;
    cuad([s, yS - 0.01, z - 0.02], [A - s, yS - 0.01, z - 0.02], [A - s, yS - 0.01, z + 0.02], [s, yS - 0.01, z + 0.02], 'liso', 0x9da19d);
  }
  // recessed lamps
  for (const x of [1.6, 4.7, 7.8]) for (const z of [1.7, 5.6, 8.3, 11.0, 14.8]) {
    cuad([x - 0.3, yS - 0.02, z - 0.3], [x + 0.3, yS - 0.02, z - 0.3], [x + 0.3, yS - 0.02, z + 0.3], [x - 0.3, yS - 0.02, z + 0.3], 'liso', 0xfafaf2);
  }
  // fascia bands on the four sides
  const caras = [['frente', 0.015, A], ['fondo', F - 0.015, A], ['izq', 0.015, F], ['der', A - 0.015, F]];
  for (const [c, p, L] of caras) {
    pano(c, 0.03, L - 0.03, yT - 0.09, yT, p, 'liso', VERDE_CLARO);
    pano(c, 0.03, L - 0.03, yB, yB + 0.07, p, 'liso', VERDE_OSC);
  }
  pano('frente', 4.75, A - 0.03, 5.5, 5.56, 0.012, 'liso', VERDE_CLARO);
  pano('frente', 4.75, A - 0.03, 5.64, 5.68, 0.012, 'liso', VERDE_OSC);
  for (const [c, p] of [['izq', 0.012], ['der', A - 0.012]]) {
    pano(c, 0.03, F - 0.03, 5.53, 5.58, p, 'liso', VERDE_CLARO);
  }
  // sign and cube logo
  aviso('frente', 1.5, 4.55, 5.36, 5.8, -0.01, 'BIOMAX', {fondo: 0x2c7a2b, tinta: 0xffffff});
  pano('frente', 0.95, 1.42, 5.36, 5.8, -0.01, 'liso', 0xdfeeda);
  pano('frente', 0.99, 1.17, 5.6, 5.76, -0.02, 'liso', VERDE_CLARO);
  pano('frente', 1.21, 1.38, 5.6, 5.76, -0.02, 'liso', VERDE_OSC);
  pano('frente', 0.99, 1.17, 5.4, 5.56, -0.02, 'liso', VERDE_OSC);
  pano('frente', 1.21, 1.38, 5.4, 5.56, -0.02, 'liso', VERDE_CLARO);

  // roof sheet, seams and edge flashing
  techo(0.15, A - 0.15, 0.15, F - 0.15, yT + 0.01, 'metal', 0xa9adaa);
  for (let i = 1; i < 14; i++) {
    const z = i * F / 14;
    caja(0.2, A - 0.2, yT, yT + 0.05, z - 0.025, z + 0.025, 'metal', 0x8f9491);
  }
  caja(0.03, A - 0.03, yT, yT + 0.08, 0.03, 0.15, 'liso', VERDE);
  caja(0.03, A - 0.03, yT, yT + 0.08, F - 0.15, F - 0.03, 'liso', VERDE);
  caja(0.03, 0.15, yT, yT + 0.08, 0.15, F - 0.15, 'liso', VERDE);
  caja(A - 0.15, A - 0.03, yT, yT + 0.08, 0.15, F - 0.15, 'liso', VERDE);

  // ---------- Columns with tree artwork ----------
  const W = 0.84, D = 0.66;
  const trazos = [ // u0, y0, u1, y1, width at bottom, width at top
    [0.50, 0.75, 0.42, 2.1, 0.46, 0.32],
    [0.42, 2.1, 0.55, 3.2, 0.32, 0.26],
    [0.55, 3.2, 0.30, 4.2, 0.18, 0.12],
    [0.55, 3.2, 0.74, 4.1, 0.18, 0.12],
    [0.30, 4.2, 0.14, 4.95, 0.12, 0.06],
    [0.30, 4.2, 0.46, 4.9, 0.09, 0.05],
    [0.74, 4.1, 0.62, 4.8, 0.09, 0.05],
    [0.74, 4.1, 0.90, 4.95, 0.11, 0.05],
    [0.42, 2.1, 0.12, 3.1, 0.14, 0.07],
    [0.12, 3.1, 0.10, 3.8, 0.07, 0.04],
    [0.48, 2.3, 0.88, 3.0, 0.13, 0.07],
    [0.15, 0.17, 0.42, 0.8, 0.18, 0.22],
    [0.50, 0.17, 0.50, 0.8, 0.18, 0.24],
    [0.85, 0.17, 0.60, 0.8, 0.18, 0.22]
  ];
  const columna = (x0, z0) => {
    caja(x0, x0 + W, 0, ALTO, z0, z0 + D, 'liso', NEGRO);
    const e = 0.012;
    const mapa = [
      (u, y) => [x0 + u * W, y, z0 - e],
      (u, y) => [x0 + (1 - u) * W, y, z0 + D + e],
      (u, y) => [x0 - e, y, z0 + (1 - u) * D],
      (u, y) => [x0 + W + e, y, z0 + u * D]
    ];
    mapa.forEach((P, k) => {
      for (const [u0, y0, u1, y1, w0, w1] of trazos) {
        cuad(P(u0 - w0 / 2, y0), P(u0 + w0 / 2, y0), P(u1 + w1 / 2, y1), P(u1 - w1 / 2, y1), 'liso', ORO);
      }
      // leaves above the canopy and among the branches
      for (let i = 0; i < 30; i++) {
        const alta = i < 21;
        const u = 0.14 + 0.72 * ((i * 0.618 + k * 0.23) % 1);
        const y = alta ? 6.08 + i * 0.074 : 3.35 + (i - 21) * 0.17;
        const r = 0.075 + 0.03 * (i % 3), h = 0.045 + 0.012 * (i % 2);
        const t = i % 2 ? 0.05 : -0.05;
        cuad(P(u - r, y - t), P(u, y - h), P(u + r, y + t), P(u, y + h), 'liso', i % 3 ? 0x7fae3c : 0xa9c85a);
      }
    });
    // notices stuck on the front
    pano('frente', x0 + 0.12, x0 + 0.40, 1.65, 2.0, z0 - 0.025, 'liso', 0xe6ecdf);
    pano('frente', x0 + 0.46, x0 + 0.72, 1.35, 1.75, z0 - 0.025, 'liso', 0x6fbf45);
  };
  const cx = [2.8, 6.1], cz = [3.1, 12.4];
  for (const z of cz) for (const x of cx) columna(x, z);

  // ---------- Pumps ----------
  const surtidor = (x0, z0, num, lado) => {
    const x1 = x0 + 1.25, z1 = z0 + 0.7;
    caja(x0, x1, 0.1, 2.25, z0, z1, 'liso', BLANCO);
    caja(x0 - 0.03, x1 + 0.03, 0.1, 0.32, z0 - 0.03, z1 + 0.03, 'liso', 0x4b5250);
    // posts and illuminated header
    caja(x0, x0 + 0.09, 2.25, 3.55, z0 + 0.28, z0 + 0.42, 'metal', 0xc8ccca);
    caja(x1 - 0.09, x1, 2.25, 3.55, z0 + 0.28, z0 + 0.42, 'metal', 0xc8ccca);
    caja(x0 - 0.06, x1 + 0.06, 2.95, 3.55, z0 + 0.2, z0 + 0.5, 'liso', VERDE);
    for (const [c, p, q] of [['frente', z0, -1], ['fondo', z1, 1]]) {
      ventana(c, x0 + 0.12, x1 - 0.12, 1.35, 2.12, p, {vidrio: 0x34464d, marco: 0x5d6663, grosor: 0.05, saliente: 0.04, nx: 2});
      pano(c, x0 + 0.1, x1 - 0.1, 0.4, 0.85, p + q * 0.012, 'liso', VERDE);
      pano(c, x0 + 0.42, x1 - 0.42, 0.48, 0.77, p + q * 0.022, 'liso', 0xf4f8ef);
      // nozzles
      for (let i = 0; i < 3; i++) {
        const xx = x0 + 0.24 + i * 0.3;
        const za = q < 0 ? p - 0.09 : p, zb = q < 0 ? p : p + 0.09;
        caja(xx, xx + 0.12, 0.93, 1.25, za, zb, 'liso', [0x222422, 0xc23a2a, 0x2f7f35][i]);
      }
      const ph = q < 0 ? z0 + 0.19 : z0 + 0.51;
      aviso(c, x0, x0 + 0.42, 3.0, 3.5, ph, num, {fondo: 0x3f9430, tinta: 0xffffff});
      pano(c, x0 + 0.48, x1, 3.03, 3.47, ph, 'liso', 0xe4efdc);
      pano(c, x0 + 0.6, x1 - 0.14, 3.13, 3.37, ph + q * 0.01, 'liso', 0x68b53a);
    }
    // hose on the outer side
    const xh = lado < 0 ? x0 - 0.015 : x1 + 0.015;
    const pts = [[2.1, 0.12], [1.2, 0.08], [0.6, 0.2], [0.42, 0.36], [0.6, 0.52], [1.25, 0.6]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ya, za] = pts[i], [yb, zb] = pts[i + 1];
      cuad([xh, ya, z0 + za], [xh, ya + 0.03, z0 + za + 0.05], [xh, yb + 0.03, z0 + zb + 0.05], [xh, yb, z0 + zb], 'liso', 0x151515);
    }
  };

  // ---------- Islands ----------
  cz.forEach((z, k) => {
    caja(0.75, 8.99, 0, 0.16, z - 0.45, z + D + 0.45, 'concreto', 0x8d9aa3);
    pano('frente', 0.75, 8.99, 0.02, 0.13, z - 0.462, 'liso', 0x6d8da5);
    pano('fondo', 0.75, 8.99, 0.02, 0.13, z + D + 0.462, 'liso', 0x6d8da5);
    surtidor(1.3, z, k ? '4' : '2', -1);
    surtidor(7.2, z, k ? '3' : '1', 1);

    // blue glazed display of lubricants beside the left column
    caja(3.8, 4.85, 0.1, 2.05, z + 0.08, z + 0.6, 'liso', 0x24549a);
    ventana('frente', 3.86, 4.79, 0.35, 1.72, z + 0.08, {vidrio: 0x4d7fa8, marco: 0x1d4582, grosor: 0.05, nx: 2, ny: 4});
    ventana('fondo', 3.86, 4.79, 0.35, 1.72, z + 0.6, {vidrio: 0x4d7fa8, marco: 0x1d4582, grosor: 0.05, nx: 2, ny: 4});
    pano('frente', 3.86, 4.79, 1.8, 2.0, z + 0.065, 'liso', 0xe8edf0);

    // service cabinet beside the right column
    caja(5.45, 5.95, 0.1, 1.25, z + 0.1, z + 0.55, 'liso', 0xd8dcd6);
    pano('frente', 5.51, 5.89, 0.75, 1.15, z + 0.088, 'liso', VERDE);

    // protective bollards at the island ends
    for (const x of [0.88, 8.72]) for (const dz of [-0.25, D + 0.11]) {
      caja(x, x + 0.14, 0.1, 1.05, z + dz, z + dz + 0.14, 'liso', 0xe0a321);
      caja(x - 0.005, x + 0.145, 0.7, 0.85, z + dz - 0.005, z + dz + 0.145, 'liso', 0x242424);
    }
  });

  // drainpipes against the inner side of the rear columns
  caja(3.64, 3.74, 0, yS, 12.65, 12.75, 'metal', GRIS);
  caja(6.0, 6.1, 0, yS, 12.65, 12.75, 'metal', GRIS);
}
