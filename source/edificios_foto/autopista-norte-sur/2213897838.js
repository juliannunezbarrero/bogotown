export const medidas = { ancho: 6.1, fondo: 19.1, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1, D = 19.1;
  const NAVY = 0x2b3545, GRIS = 0x505b69, AMAR = 0xe39a27, BLANCO = 0xf2f2ee;
  const BEIGE = 0xc9c8c0, ACERO = 0x8b9095, OSC = 0x33373c;
  const X0 = 0.04, X1 = W - 0.04, Z0 = 0.04, Z1 = D - 0.04;
  const YB = 5.0, YT = 6.1, YR = 5.88;

  // ---------- Canopy slab and fascia ----------
  caja(X0 + 0.05, X1 - 0.05, 5.06, YR, Z0 + 0.05, Z1 - 0.05, 'metal', 0xa9acac);
  techo(X0 + 0.08, X1 - 0.08, Z0 + 0.08, Z1 - 0.08, YR + 0.01, 'concreto', 0x9a9a96);
  caja(X0, X1, YB, YT, Z0, Z0 + 0.1, 'liso', NAVY);
  caja(X0, X1, YB, YT, Z1 - 0.1, Z1, 'liso', GRIS);
  caja(X0, X0 + 0.1, YB, YT, Z0, Z1, 'liso', GRIS);
  caja(X1 - 0.1, X1, YB, YT, Z0, Z1, 'liso', GRIS);

  // Yellow fascia sections with slanted joints
  const zf = Z0 - 0.012, xd = X1 + 0.012, xi = X0 - 0.012, zb = Z1 + 0.012;
  cuad([3.8, YB, zf], [X1, YB, zf], [X1, YT, zf], [4.1, YT, zf], 'liso', AMAR);
  cuad([xd, YB, 15.7], [xd, YB, Z1], [xd, YT, Z1], [xd, YT, 16.0], 'liso', AMAR);
  cuad([xi, YB, Z0], [xi, YB, 6.3], [xi, YT, 6.0], [xi, YT, Z0], 'liso', AMAR);
  cuad([X0, YB, zb], [2.1, YB, zb], [1.8, YT, zb], [X0, YT, zb], 'liso', AMAR);

  // Fascia panel joints
  for (let z = 3.2; z < 15.5; z += 3.1) {
    pano('der', z, z + 0.025, YB, YT, X1 + 0.008, 'liso', 0x3b444f);
  }
  for (let z = 9.2; z < 18.5; z += 3.1) {
    pano('izq', z, z + 0.025, YB, YT, X0 - 0.008, 'liso', 0x3b444f);
  }

  // Underside: metal sheet, ribs and light fittings
  cuad([X0, 5.05, Z0], [X1, 5.05, Z0], [X1, 5.05, Z1], [X0, 5.05, Z1], 'metal', 0xc4c5c1);
  for (let i = 1; i < 20; i++) {
    const x = X0 + i * (X1 - X0) / 20;
    cuad([x, 5.04, 0.15], [x + 0.03, 5.04, 0.15], [x + 0.03, 5.04, D - 0.15], [x, 5.04, D - 0.15], 'liso', 0x94979a);
  }
  for (let j = 0; j < 5; j++) {
    const z = 1.8 + j * 3.7;
    for (const x of [1.2, 4.4]) {
      cuad([x, 5.03, z], [x + 0.5, 5.03, z], [x + 0.5, 5.03, z + 0.5], [x, 5.03, z + 0.5], 'liso', 0xf4f3e6);
    }
  }

  // ---------- Logos: "vanti" plus yellow tick ----------
  function tick(P) {
    cuad(P(0, 0.38), P(0.17, 0.38), P(0.34, 0.13), P(0.22, 0), 'liso', 0xf0a51f);
    cuad(P(0.22, 0), P(0.35, 0), P(0.7, 0.64), P(0.48, 0.57), 'liso', 0xf0a51f);
  }
  aviso('frente', 0.5, 2.4, 5.22, 5.88, Z0 - 0.015, 'vanti', { fondo: NAVY, tinta: BLANCO });
  tick((u, v) => [2.42 + u, 5.25 + v, Z0 - 0.025]);
  aviso('der', 0.4, 2.3, 5.22, 5.88, X1 + 0.015, 'vanti', { fondo: GRIS, tinta: BLANCO });
  tick((u, v) => [X1 + 0.025, 5.25 + v, 2.32 + u]);

  // ---------- Islands and columns ----------
  function isla(z0, z1, zc, color) {
    caja(2.35, 3.75, 0, 0.16, z0, z1, 'concreto', 0xa5a49e);
    caja(2.33, 3.77, 0, 0.1, z0 - 0.02, z1 + 0.02, 'liso', 0x3d5f8c);
    caja(2.8, 3.3, 0, 5.1, zc, zc + 0.5, 'liso', color);
    caja(2.74, 3.36, 0.1, 0.45, zc - 0.06, zc + 0.56, 'concreto', 0x85858a);
    // Protective bollards
    for (const x of [2.5, 3.44]) {
      for (const z of [z0 + 0.12, z1 - 0.3]) {
        caja(x, x + 0.17, 0, 1.25, z, z + 0.17, 'liso', AMAR);
        caja(x - 0.005, x + 0.175, 0.95, 1.07, z - 0.005, z + 0.175, 'liso', OSC);
      }
    }
  }
  isla(2.4, 6.8, 3.6, 0x202b45);
  isla(11.8, 16.2, 14.0, 0xdf9226);

  // Signs on the columns
  pano('frente', 2.88, 3.22, 1.75, 2.15, 3.585, 'liso', 0xc4392f);
  pano('frente', 2.88, 3.22, 1.3, 1.7, 3.585, 'liso', BLANCO);
  pano('der', 3.68, 4.02, 1.75, 2.15, 3.315, 'liso', 0xc4392f);
  pano('der', 3.68, 4.02, 1.3, 1.7, 3.315, 'liso', BLANCO);
  pano('der', 14.08, 14.42, 1.6, 2.1, 3.315, 'liso', BLANCO);

  // Natural gas dispensers with glazed panels
  function surtidor(z) {
    const x0 = 2.55, x1 = 3.55, z1 = z + 0.9;
    caja(x0, x1, 0.1, 2.25, z, z1, 'metal', 0x4b535d);
    caja(x0 - 0.03, x1 + 0.03, 2.2, 2.45, z - 0.03, z1 + 0.03, 'liso', NAVY);
    ventana('frente', x0 + 0.06, x1 - 0.06, 0.65, 2.12, z, { vidrio: 0x3c4d5c, marco: 0xb9bcbd, grosor: 0.05, saliente: 0.03, ny: 2 });
    ventana('fondo', x0 + 0.06, x1 - 0.06, 0.65, 2.12, z1, { vidrio: 0x3c4d5c, marco: 0xb9bcbd, grosor: 0.05, saliente: 0.03, ny: 2 });
    ventana('izq', z + 0.12, z1 - 0.12, 1.45, 2.1, x0, { vidrio: 0x3c4d5c, marco: 0xb9bcbd, grosor: 0.05, saliente: 0.03 });
    ventana('der', z + 0.12, z1 - 0.12, 1.45, 2.1, x1, { vidrio: 0x3c4d5c, marco: 0xb9bcbd, grosor: 0.05, saliente: 0.03 });
    pano('izq', z + 0.12, z1 - 0.12, 0.6, 1.3, x0 - 0.01, 'liso', AMAR);
    pano('der', z + 0.12, z1 - 0.12, 0.6, 1.3, x1 + 0.01, 'liso', AMAR);
    // Hoses
    caja(x0 - 0.06, x0 + 0.01, 0.5, 1.9, z + 0.03, z + 0.08, 'liso', 0x191b1e);
    caja(x1 - 0.01, x1 + 0.06, 0.5, 1.9, z + 0.03, z + 0.08, 'liso', 0x191b1e);
  }
  surtidor(2.62);
  surtidor(4.9);
  surtidor(12.4);
  surtidor(14.9);

  // ---------- Rooftop equipment ----------
  function equipo(x0, x1, z0, z1, y1, n, color) {
    caja(x0 + 0.05, x1 - 0.05, YR - 0.02, YR + 0.17, z0 + 0.05, z1 - 0.05, 'metal', OSC);
    caja(x0, x1, YR + 0.15, y1, z0, z1, 'liso', color);
    caja(x0 - 0.03, x1 + 0.03, y1 - 0.02, y1 + 0.05, z0 - 0.03, z1 + 0.03, 'metal', 0xdad9d2);
    // Cabinet panels on front and back
    const ym = YR + 0.15 + (y1 - YR - 0.15) * 0.5;
    for (let i = 1; i < n; i++) {
      const x = x0 + i * (x1 - x0) / n;
      pano('frente', x - 0.02, x + 0.02, YR + 0.2, y1 - 0.05, z0 - 0.01, 'liso', 0x777a7a);
      pano('fondo', x - 0.02, x + 0.02, YR + 0.2, y1 - 0.05, z1 + 0.01, 'liso', 0x777a7a);
    }
    pano('frente', x0, x1, ym - 0.02, ym + 0.02, z0 - 0.01, 'liso', 0x777a7a);
    pano('fondo', x0, x1, ym - 0.02, ym + 0.02, z1 + 0.01, 'liso', 0x777a7a);
    // Ventilation louvres on the sides
    const m = 2, dz = (z1 - z0) / m;
    for (let k = 0; k < m; k++) {
      const a = z0 + k * dz + 0.15, b = z0 + (k + 1) * dz - 0.15;
      pano('izq', a, b, YR + 0.45, y1 - 0.25, x0 - 0.01, 'metal', 0x565b5e);
      pano('der', a, b, YR + 0.45, y1 - 0.25, x1 + 0.01, 'metal', 0x565b5e);
      for (let q = 0; q < 6; q++) {
        const y = YR + 0.55 + q * (y1 - YR - 0.85) / 6;
        pano('izq', a, b, y, y + 0.08, x0 - 0.02, 'metal', 0xa6a9a8);
        pano('der', a, b, y, y + 0.08, x1 + 0.02, 'metal', 0xa6a9a8);
      }
    }
  }
  equipo(1.1, 4.6, 6.6, 8.9, 8.2, 2, BEIGE);
  equipo(1.5, 5.0, 9.5, 12.3, 8.4, 3, 0xd3d2ca);
  // Equipment labels and connecting pipework
  pano('frente', 1.35, 1.95, 7.65, 7.83, 6.58, 'liso', 0x4b5560);
  pano('frente', 3.1, 3.7, 7.65, 7.83, 6.58, 'liso', 0x4b5560);
  pano('der', 10.7, 11.1, 7.98, 8.2, 5.025, 'liso', 0x3c78a8);
  caja(2.2, 2.35, 7.2, 7.35, 8.85, 9.55, 'metal', ACERO);
  caja(3.4, 3.55, 6.7, 6.85, 8.85, 9.55, 'metal', ACERO);
  caja(1.7, 3.6, YR - 0.02, 6.75, 13.2, 14.3, 'metal', 0x9da09f);
  caja(2.5, 2.62, 6.3, 6.42, 12.25, 13.25, 'metal', ACERO);

  // Perimeter safety railing
  const rail = { alto: 0.95, color: 0x8e9498, cada: 1.1 };
  baranda('der', 6.6, 18.9, YT, X1 - 0.05, rail);
  baranda('izq', 6.6, 18.9, YT, X0 + 0.05, rail);
  baranda('fondo', 0.12, W - 0.12, YT, Z1 - 0.06, rail);

  // Tilted solar panel on its support
  caja(5.2, 5.28, YR - 0.02, 7.3, 13.6, 13.68, 'metal', OSC);
  cuad([4.7, 7.12, 13.0], [5.8, 7.12, 13.0], [5.8, 7.45, 14.2], [4.7, 7.45, 14.2], 'metal', 0x252b33);
  caja(5.16, 5.32, 7.18, 7.31, 13.52, 13.76, 'metal', OSC);

  // ---------- Curved lamp posts ----------
  function farol(x, z, dx, dz, yTop) {
    const g = 0.035, r = 0.42, n = 8;
    caja(x - 0.12, x + 0.12, YR - 0.02, YR + 0.65, z - 0.12, z + 0.12, 'metal', 0x6d7276);
    caja(x - g, x + g, YR, yTop + 0.02, z - g, z + g, 'metal', 0x6d7276);
    const pt = i => {
      const t = Math.PI * i / n, o = r - r * Math.cos(t);
      return [x + dx * o, yTop + r * Math.sin(t), z + dz * o];
    };
    for (let i = 0; i < n; i++) {
      const a = pt(i), b = pt(i + 1);
      // Ribbon across the arm
      cuad([a[0] - dz * g, a[1], a[2] - dx * g], [a[0] + dz * g, a[1], a[2] + dx * g],
           [b[0] + dz * g, b[1], b[2] + dx * g], [b[0] - dz * g, b[1], b[2] - dx * g], 'metal', 0x6d7276);
      // Ribbon in the plane of the arc
      const ta = Math.PI * i / n, tb = Math.PI * (i + 1) / n;
      const q = (t, s) => {
        const o = r - (r + s) * Math.cos(t);
        return [x + dx * o, yTop + (r + s) * Math.sin(t), z + dz * o];
      };
      cuad(q(ta, -g), q(ta, g), q(tb, g), q(tb, -g), 'metal', 0x6d7276);
    }
    const hx = x + dx * 2 * r, hz = z + dz * 2 * r;
    caja(hx - 0.07, hx + 0.07, yTop - 0.08, yTop + 0.04, hz - 0.07, hz + 0.07, 'metal', 0x7d8286);
    const s = 0.2, u = 0.07, yh = yTop - 0.06, yl = yTop - 0.24;
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      cuad([hx + a[0] * s, yl, hz + a[1] * s], [hx + b[0] * s, yl, hz + b[1] * s],
           [hx + b[0] * u, yh, hz + b[1] * u], [hx + a[0] * u, yh, hz + a[1] * u], 'metal', 0x9ba0a3);
    }
    cuad([hx - s, yl, hz - s], [hx + s, yl, hz - s], [hx + s, yl, hz + s], [hx - s, yl, hz + s], 'liso', 0xf0eee0);
  }
  farol(0.6, 5.0, 0, 1, 8.35);
  farol(5.5, 9.0, -1, 0, 8.75);

  // Antenna masts
  caja(0.75, 0.8, YR - 0.02, 9.7, 8.0, 8.05, 'metal', 0x5d6265);
  caja(5.3, 5.35, YR - 0.02, 9.0, 12.7, 12.75, 'metal', 0x5d6265);
}
