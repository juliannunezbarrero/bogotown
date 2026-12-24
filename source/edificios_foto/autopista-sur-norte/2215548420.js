export const medidas = { ancho: 16.5, fondo: 23.2, alto: 9.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x3f9a38, AMAR = 0xd8a417, BLANCO = 0xe6e6e0, AZUL = 0x1f3560;
  const NARANJA = 0xe9a83a, OSCURO = 0x33373a, BEIGE = 0xb09a7c, GRIS = 0xa8a69e;
  const L = 0.02, R = 16.48;
  const YB = 3.1, YT = 9.2;            // projecting painted box
  const RX0 = 2.5, RX1 = 14.4, RY0 = 4.5, RY1 = 7.05, RZ = 0.25; // sign recess
  const GZ = 1.4;                      // ground floor setback
  const ZF = 7;                        // depth of the tall front volume

  // ---------- Massing ----------
  caja(L, R, 0, YB, GZ, 23.2, 'concreto', 0xc9c7bf);
  caja(L, R, YB, 8.8, RZ, ZF, 'liso', BEIGE);
  caja(L, R, YB, 7.6, ZF, 23.2, 'concreto', BEIGE);

  // front skin, built around the recess
  caja(L, R, RY1, YT, 0, RZ, 'liso', VERDE);
  caja(L, R, YB, RY0, 0, RZ, 'liso', VERDE);
  caja(L, RX0, RY0, RY1, 0, RZ, 'liso', VERDE);
  caja(RX1, R, RY0, RY1, 0, RZ, 'liso', AMAR);
  pano('frente', RX0, RX1, RY0, RY1, RZ - 0.01, 'liso', VERDE);
  // undersides
  cuad([L, YB, 0], [R, YB, 0], [R, YB, GZ], [L, YB, GZ], 'liso', 0xd5d3cb);
  cuad([RX0, RY1, 0], [RX1, RY1, 0], [RX1, RY1, RZ], [RX0, RY1, RZ], 'liso', 0x2d6f2a);

  // yellow right side
  pano('der', 0, ZF, YB, YT, 16.49, 'liso', AMAR);
  pano('der', ZF, 23.2, YB, 7.6, 16.49, 'liso', 0xb9b3a4);

  // ---------- Yellow field and diagonal stripes ----------
  const xs = (y) => 7.8 + (YT - y) / (YT - YB) * 3.2;
  const franja = (y0, y1, p, d0, d1, color) => cuad(
    [xs(y0) + d0, y0, p], [xs(y0) + d1, y0, p],
    [xs(y1) + d1, y1, p], [xs(y1) + d0, y1, p], 'liso', color);
  const bandas = [[YB, RY0, -0.012, R], [RY0, RY1, RZ - 0.025, RX1], [RY1, YT, -0.012, R]];
  for (const [y0, y1, p, xr] of bandas) {
    cuad([xs(y0) + 0.42, y0, p], [xr, y0, p], [xr, y1, p], [xs(y1) + 0.42, y1, p], 'liso', AMAR);
    franja(y0, y1, p, -0.45, -0.25, NARANJA);
    franja(y0, y1, p, -0.25, -0.08, BLANCO);
    franja(y0, y1, p, -0.08, 0.2, AZUL);
    franja(y0, y1, p, 0.2, 0.42, BLANCO);
  }

  // dark trim outlining the yellow part
  caja(16.36, 16.45, YB, YT, -0.06, 0, 'metal', OSCURO);
  caja(11.45, 16.45, YB, YB + 0.09, -0.06, 0, 'metal', OSCURO);

  // ---------- Signs ----------
  const SP = RZ - 0.045;
  aviso('frente', 2.85, 8.5, 6.38, 6.82, SP, 'COLCHONES', {fondo: VERDE, tinta: 0xf2f4ee});
  aviso('frente', 2.85, 8.65, 5.3, 6.34, SP, 'UNIVERSAL', {fondo: VERDE, tinta: 0xf2f4ee});
  aviso('frente', 11.65, 14.1, 6.05, 6.65, SP, 'NUEVO®', {fondo: AMAR, tinta: 0x2b2c3c});
  aviso('frente', 11.65, 14.3, 5.42, 6.03, SP, 'RENACER', {fondo: AMAR, tinta: 0x2b2c3c});
  aviso('frente', 10.65, 14.3, 4.82, 5.24, SP, 'Distribuidora de Colchones', {fondo: AMAR, tinta: 0x2b2c3c});

  // round blue logo with a crescent moon
  const cx = 11.08, cy = 5.98, N = 20;
  const disco = (r, p, color) => {
    for (let i = 0; i < N; i += 2) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2, c = (i + 2) / N * Math.PI * 2;
      cuad([cx, cy, p], [cx + r * Math.cos(a), cy + r * Math.sin(a), p],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), p],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), p], 'liso', color);
    }
  };
  disco(0.52, SP, 0x24408a);
  const luna = (t) => {
    const a = Math.PI * (0.75 + t);
    const s = Math.sin(Math.PI * t);
    const ro = 0.36, ri = 0.36 - 0.2 * s;
    return [[cx + ro * Math.cos(a), cy + ro * Math.sin(a), SP - 0.012],
            [cx + ri * Math.cos(a), cy + ri * Math.sin(a), SP - 0.012]];
  };
  for (let i = 0; i < 8; i++) {
    const p = luna(i / 8), q = luna((i + 1) / 8);
    cuad(p[0], q[0], q[1], p[1], 'liso', 0xf0f0ea);
  }

  // ---------- Ground floor: columns, glazing and grilles ----------
  const columnas = [[0.02, 0.5], [4.25, 4.8], [12.5, 13.05], [15.75, 16.48]];
  for (const [a, b] of columnas) caja(a, b, 0, YB, 1.0, GZ, 'liso', BLANCO);
  caja(L, R, 2.88, YB, 1.12, GZ, 'liso', 0xd9d8d1);
  caja(L, R, 0, 0.1, 1.12, GZ, 'concreto', 0x8f8c84);

  const vanos = [[0.5, 4.25, 3], [4.8, 12.5, 6], [13.05, 15.75, 2]];
  for (const [a, b, n] of vanos) {
    rejilla(a, b, 0.1, 2.88, n, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, GZ, {vidrio: 0x2f3a3e, marco: 0xc8cac6, grosor: 0.06, saliente: 0.05});
    }, {margenX: 0, margenY: 0});
    // heavier gate posts between leaves
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.04, x + 0.04, 0.1, 2.88, 1.2, 1.3, 'metal', BLANCO);
    }
    // white security grille with staggered links
    const m = Math.round((b - a) / 0.17), d = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const x = a + i * d;
      if (i > 0) caja(x - 0.014, x + 0.014, 0.1, 2.88, 1.24, 1.27, 'metal', 0xe2e3df);
      for (let k = 0; k < 5; k++) {
        const y = 0.35 + k * 0.52 + (i % 2) * 0.26;
        pano('frente', x, x + d, y, y + 0.03, 1.255, 'metal', 0xe2e3df);
      }
    }
    caja(a, b, 2.1, 2.16, 1.22, 1.29, 'metal', 0xe2e3df);
  }
  // utility meter cabinet on the right pier
  caja(15.88, 16.34, 1.1, 1.85, 0.9, 1.0, 'metal', 0xc4c5c0);
  pano('frente', 15.94, 16.28, 1.5, 1.77, 0.89, 'vidrio', 0x3c4447);

  // ---------- Parapets, caps and roofs ----------
  caja(L, 0.24, 8.8, YT, RZ, ZF, 'liso', BEIGE);
  caja(16.26, R, 8.8, YT, RZ, ZF, 'liso', AMAR);
  caja(0.24, 16.26, 8.8, YT, ZF - 0.22, ZF, 'liso', BEIGE);
  techo(0.24, 16.26, RZ, ZF - 0.22, 8.815, 'concreto', 0x77756f);
  caja(0, 7.4, YT, YT + 0.07, -0.05, 0.3, 'metal', 0x347d30);
  caja(7.4, 16.5, YT, YT + 0.07, -0.07, 0.3, 'metal', OSCURO);
  caja(0, 0.28, YT, YT + 0.07, 0.3, ZF, 'metal', 0x6d675d);
  caja(16.22, 16.5, YT, YT + 0.07, 0.3, ZF, 'metal', OSCURO);
  caja(0.28, 16.22, YT, YT + 0.07, ZF - 0.25, ZF, 'metal', 0x6d675d);

  // rear shed: low gabled metal roof
  const mx = 8.25, ye = 7.6, yr = 8.65;
  cuad([L, ye, ZF], [mx, yr, ZF], [mx, yr, 23.2], [L, ye, 23.2], 'metal', 0x9a9d9c);
  cuad([mx, yr, ZF], [R, ye, ZF], [R, ye, 23.2], [mx, yr, 23.2], 'metal', 0x9a9d9c);
  cuad([L, ye, 23.19], [mx, ye, 23.19], [R, ye, 23.19], [mx, yr, 23.19], 'liso', BEIGE);
  caja(mx - 0.15, mx + 0.15, yr - 0.06, yr + 0.05, ZF, 23.2, 'metal', 0x858887);
  // translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const z0 = 9 + i * 3.5, z1 = z0 + 0.9;
    const h = (x) => ye + (yr - ye) * (1 - Math.abs(x - mx) / (mx - L)) + 0.025;
    cuad([2, h(2), z0], [6.5, h(6.5), z0], [6.5, h(6.5), z1], [2, h(2), z1], 'liso', 0xc9d2d0);
    cuad([10, h(10), z0], [14.5, h(14.5), z0], [14.5, h(14.5), z1], [10, h(10), z1], 'liso', 0xc9d2d0);
  }

  // floodlights on the front parapet
  for (const x of [5.3, 11.6]) {
    caja(x - 0.03, x + 0.03, YT, 9.7, 0.06, 0.12, 'metal', OSCURO);
    caja(x - 0.03, x + 0.03, 9.64, 9.7, -0.6, 0.12, 'metal', OSCURO);
    caja(x - 0.2, x + 0.2, 9.6, 9.82, -0.78, -0.55, 'metal', 0x2b2e31);
  }

  // ---------- Back wall (inferred) ----------
  rejilla(1.5, 15, 5.2, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.12, {vidrio: 0x4a5960, marco: 0x8b8e8d, nx: 3, saliente: 0.07});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 23.2, 'vidrio', 0x4a5960);
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 7.4, 9.1, 0, 2.4, 23.2, 'metal', GRIS);
}
