export const medidas = { ancho: 13.1, fondo: 38.3, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e2, AMARILLO = 0xf2b51d, ROJO = 0xc9271e, GRIS = 0x8b8d8c, OSCURO = 0x2c3033, VIDRIO = 0x56707d;
  const yBajo = 4.75, yTecho = 5.72, yAlto = 6.0;

  // Curved canopy: cross sections [left, right], from front to back
  const crudo = [
    [[4.2, 0.0], [11.6, 3.1]],
    [[0.0, 14.2], [8.2, 13.2]],
    [[0.0, 20.8], [8.1, 20.6]],
    [[1.0, 27.1], [9.7, 27.4]],
    [[6.0, 38.3], [13.1, 34.5]]
  ];
  const mover = (a, b, d) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l];
  };
  const m = 0.16;
  const sec = crudo.map(s => [mover(s[0], s[1], m), mover(s[1], s[0], m)]);
  const f0 = [mover(sec[0][0], sec[1][0], m), mover(sec[0][1], sec[1][1], m)];
  const f4 = [mover(sec[4][0], sec[3][0], m), mover(sec[4][1], sec[3][1], m)];
  sec[0] = f0;
  sec[4] = f4;

  // Soffit and roof deck
  for (let i = 0; i < 4; i++) {
    const [a, b] = sec[i], [d, c] = sec[i + 1];
    for (const [y, col] of [[yBajo, 0xdedfdc], [yTecho, 0xa9aba8]]) {
      cuad([a[0], y, a[1]], [d[0], y, d[1]], [c[0], y, c[1]], [b[0], y, b[1]], 'liso', col);
    }
  }

  // Fascia in coloured bands
  const bandas = [
    [yBajo, 4.93, BLANCO],
    [4.93, 5.08, ROJO],
    [5.08, 5.62, AMARILLO],
    [5.62, yAlto, BLANCO]
  ];
  const bordes = [[sec[0][0], sec[0][1]], [sec[4][1], sec[4][0]]];
  for (let i = 0; i < 4; i++) {
    bordes.push([sec[i][0], sec[i + 1][0]]);
    bordes.push([sec[i][1], sec[i + 1][1]]);
  }
  for (const [a, b] of bordes) {
    for (const [y0, y1, col] of bandas) {
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', col);
    }
  }

  // Shell emblem on a fascia segment
  const concha = (a, b, t, r, cx, cz) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
    const ox = a[0] + (b[0] - a[0]) * t, oz = a[1] + (b[1] - a[1]) * t;
    let nx = -uz, nz = ux;
    if (nx * (ox - cx) + nz * (oz - cz) < 0) { nx = -nx; nz = -nz; }
    const yc = 5.28;
    const P = (u, v, d) => [ox + ux * u + nx * d, yc + v, oz + uz * u + nz * d];
    const abanico = (rad, d, col) => {
      const q = k => {
        const g = (-20 + 220 * k / 8) * Math.PI / 180;
        return P(Math.cos(g) * rad, Math.sin(g) * rad, d);
      };
      for (let k = 0; k < 8; k += 2) cuad(P(0, -0.1, d), q(k), q(k + 1), q(k + 2), 'liso', col);
      const w = rad * 0.5;
      cuad(P(-w, -rad * 0.7, d), P(w, -rad * 0.7, d), P(w, 0, d), P(-w, 0, d), 'liso', col);
    };
    abanico(r, 0.04, ROJO);
    abanico(r * 0.84, 0.06, 0xffcf24);
    for (const g0 of [35, 62, 90, 118, 145]) {
      const g = g0 * Math.PI / 180, c = Math.cos(g), s = Math.sin(g), e = 0.016;
      const r0 = r * 0.1, r1 = r * 0.78;
      cuad(P(c * r0 - s * e, s * r0 + c * e, 0.075), P(c * r1 - s * e, s * r1 + c * e, 0.075),
           P(c * r1 + s * e, s * r1 - c * e, 0.075), P(c * r0 + s * e, s * r0 - c * e, 0.075), 'liso', ROJO);
    }
  };
  concha(sec[0][0], sec[0][1], 0.22, 0.58, 6, 10);
  concha(sec[0][0], sec[1][0], 0.15, 0.58, 6, 8);
  concha(sec[0][1], sec[1][1], 0.2, 0.58, 5, 8);
  concha(sec[3][0], sec[4][0], 0.8, 0.58, 8, 31);
  concha(sec[3][1], sec[4][1], 0.75, 0.58, 7, 31);

  // Thick white columns
  const columnas = [[6.6, 5.0], [4.2, 12.0], [4.1, 18.6], [5.6, 28.6], [7.6, 33.6]];
  for (const [x, z] of columnas) {
    caja(x - 0.42, x + 0.42, 0, 4.85, z - 0.42, z + 0.42, 'liso', BLANCO);
    caja(x - 0.47, x + 0.47, 0, 0.75, z - 0.47, z + 0.47, 'liso', GRIS);
    caja(x - 0.52, x + 0.52, 4.55, 4.8, z - 0.52, z + 0.52, 'liso', 0xd5d6d3);
  }

  // Recessed-looking soffit lights
  for (const [x, z] of [[4.9, 4.2], [8.7, 4.6], [3.6, 8.6], [7.5, 8.6], [2.0, 13.5], [6.4, 13.5],
                        [2.0, 18.0], [6.3, 18.0], [3.3, 28.8], [8.0, 28.8], [5.4, 32.4], [9.9, 32.4]]) {
    caja(x - 0.32, x + 0.32, 4.67, 4.78, z - 0.32, z + 0.32, 'liso', 0xfafaf2);
  }

  // Pump islands and dispensers
  const surtidor = (x, z) => {
    caja(x - 0.32, x + 0.32, 0.15, 1.45, z - 0.55, z + 0.55, 'liso', BLANCO);
    caja(x - 0.34, x + 0.34, 0.15, 0.45, z - 0.57, z + 0.57, 'metal', GRIS);
    caja(x - 0.26, x + 0.26, 1.4, 1.95, z - 0.5, z + 0.5, 'liso', AMARILLO);
    caja(x - 0.34, x + 0.34, 1.92, 2.2, z - 0.58, z + 0.58, 'liso', ROJO);
    pano('izq', z - 0.35, z + 0.35, 1.02, 1.36, x - 0.335, 'vidrio', OSCURO);
    pano('der', z - 0.35, z + 0.35, 1.02, 1.36, x + 0.335, 'vidrio', OSCURO);
    aviso('izq', z - 0.45, z + 0.45, 1.95, 2.17, x - 0.355, 'Shell', {fondo: ROJO, tinta: 0xffffff});
    aviso('der', z - 0.45, z + 0.45, 1.95, 2.17, x + 0.355, 'Shell', {fondo: ROJO, tinta: 0xffffff});
    for (const dz of [-0.3, 0, 0.3]) {
      caja(x - 0.4, x - 0.3, 0.6, 0.95, z + dz - 0.05, z + dz + 0.05, 'liso', OSCURO);
      caja(x + 0.3, x + 0.4, 0.6, 0.95, z + dz - 0.05, z + dz + 0.05, 'liso', OSCURO);
    }
  };
  for (const [x, z0, z1, zs] of [[6.6, 3.9, 8.9, 7.4], [4.2, 10.9, 16.2, 14.6], [7.6, 30.0, 34.6, 31.4]]) {
    caja(x - 0.65, x + 0.65, 0, 0.18, z0, z1, 'concreto', 0xb9b7ae);
    caja(x - 0.67, x + 0.67, 0, 0.1, z0 - 0.02, z1 + 0.02, 'liso', AMARILLO);
    surtidor(x, zs);
    for (const z of [z0 + 0.15, z1 - 0.15]) {
      caja(x - 0.5, x - 0.4, 0.1, 0.95, z - 0.05, z + 0.05, 'metal', AMARILLO);
      caja(x + 0.4, x + 0.5, 0.1, 0.95, z - 0.05, z + 0.05, 'metal', AMARILLO);
      caja(x - 0.5, x + 0.5, 0.87, 0.97, z - 0.05, z + 0.05, 'metal', AMARILLO);
    }
  }

  // White service kiosk under the canopy
  const kx0 = 1.6, kx1 = 7.4, kz0 = 21.5, kz1 = 26.7;
  caja(kx0, kx1, 0, 3.3, kz0, kz1, 'liso', BLANCO);
  caja(kx0 - 0.1, kx1 + 0.1, 3.2, 3.42, kz0 - 0.1, kz1 + 0.1, 'liso', 0xd0d2d0);
  caja(kx0 - 0.03, kx1 + 0.03, 0, 0.18, kz0 - 0.03, kz1 + 0.03, 'concreto', GRIS);

  // Columns rising through the kiosk roof to carry the canopy (tie both volumes together)
  for (const x of [3.0, 6.0]) {
    caja(x - 0.42, x + 0.42, 0, 4.85, 23.68, 24.52, 'liso', BLANCO);
    caja(x - 0.52, x + 0.52, 4.55, 4.8, 23.58, 24.62, 'liso', 0xd5d6d3);
  }

  ventana('frente', 1.8, 3.6, 0.25, 2.5, kz0, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 2, ny: 1});
  ventana('frente', 3.65, 5.35, 0.18, 2.5, kz0, {vidrio: VIDRIO, marco: 0xb8bcbd, nx: 2, ny: 1});
  ventana('frente', 5.4, 7.2, 0.25, 2.5, kz0, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 2, ny: 1});
  caja(4.36, 4.4, 0.95, 1.45, kz0 - 0.1, kz0, 'metal', 0xc8cacb);
  caja(4.6, 4.64, 0.95, 1.45, kz0 - 0.1, kz0, 'metal', 0xc8cacb);
  caja(kx0, kx1, 2.6, 3.2, kz0 - 0.09, kz0, 'liso', AMARILLO);
  caja(kx0, kx1, 2.56, 2.66, kz0 - 0.11, kz0, 'liso', ROJO);
  aviso('frente', 3.5, 5.5, 2.7, 3.15, kz0 - 0.11, 'Shell', {fondo: AMARILLO, tinta: ROJO});
  for (const [a, b] of [[21.8, 23.9], [24.2, 26.4]]) {
    ventana('izq', a, b, 0.9, 2.5, kx0, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 2});
    ventana('der', a, b, 0.9, 2.5, kx1, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 2});
  }
  caja(2.2, 3.2, 0.1, 2.25, kz1, kz1 + 0.05, 'metal', GRIS);
  ventana('fondo', 4.2, 6.6, 1.5, 2.4, kz1, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 3});
}
