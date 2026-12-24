export const medidas = { ancho: 19, fondo: 26.8, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9694d, L2 = 0x9c5f45, N = 0x24272a, G = 0x4b525b, V = 0x53626b, M = 0x2b2724, R = 0x8a7f76;
  const W = 14.4;        // right wall of the main block, passage beyond it
  const F = 26.6;
  const niveles = [4.9, 7.6, 10.3, 13.0];
  const HV = 1.6;
  const vent = { vidrio: V, marco: M };

  // vertical oblique panel between two plan points
  const obl = (xa, za, xb, zb, y0, y1, mat, col) =>
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  // triangular cap closing a chamfer: a and b are its ends, c the inner corner
  const tapa = (a, b, c, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]],
      [(a[0] + c[0]) / 2, y, (a[1] + c[1]) / 2], 'ladrillo', col);

  // ---------- main volumes ----------
  caja(0, W, 0, 3.5, 1.0, F, 'ladrillo', L);
  caja(0, W, 3.5, 15.8, 1.2, F, 'ladrillo', L);
  techo(0.3, W - 0.3, 1.5, F - 0.3, 15.82, 'concreto', R);

  // ---------- front brick bands with chamfered corners ----------
  const bandas = [[3.5, 4.9], [6.5, 7.6], [9.2, 10.3], [11.9, 13.0], [14.6, 15.9]];
  bandas.forEach(([a, b]) => {
    caja(1.2, 13.2, a, b, 0, 1.25, 'ladrillo', L);
    obl(13.2, 0, 14.4, 1.2, a, b, 'ladrillo', L);
    obl(0, 1.2, 1.2, 0, a, b, 'ladrillo', L);
    [a, b].forEach(y => {
      tapa([13.2, 0], [14.4, 1.2], [13.2, 1.2], y, L2);
      tapa([1.2, 0], [0, 1.2], [1.2, 1.2], y, L2);
    });
  });

  // three projecting balcony-like bands in the centre
  bandas.slice(1, 4).forEach(([a, b]) => {
    const y0 = a - 0.05, y1 = b + 0.12;
    caja(3.6, 8.95, y0, y1, -0.5, 0.1, 'ladrillo', L);
    obl(8.95, -0.5, 9.4, 0, y0, y1, 'ladrillo', L);
    obl(3.15, 0, 3.6, -0.5, y0, y1, 'ladrillo', L);
    [y0, y1].forEach(y => {
      tapa([8.95, -0.5], [9.4, 0], [8.95, 0], y, L2);
      tapa([3.6, -0.5], [3.15, 0], [3.6, 0], y, L2);
    });
  });

  // ---------- front windows ----------
  niveles.forEach(y => {
    const t = y + HV;
    caja(2.7, 3.4, y, t, 0, 1.25, 'ladrillo', L);
    caja(9.2, 10.0, y, t, 0, 1.25, 'ladrillo', L);
    caja(6.1, 6.45, y, t, 0.45, 1.25, 'ladrillo', L2);
    // left corner bay
    ventana('frente', 1.4, 2.7, y, t, 0.3, vent);
    obl(0.5, 1.2, 1.4, 0.3, y, t, 'vidrio', V);
    caja(1.34, 1.46, y, t, 0.26, 0.38, 'metal', M);
    caja(0.46, 0.56, y, t, 1.1, 1.22, 'metal', M);
    // recessed centre strip: one wide pane and two narrow ones per group
    [[3.4, 6.1], [6.45, 9.2]].forEach(([a, b]) => {
      const m = a + (b - a) * 0.52;
      ventana('frente', a, m, y, t, 0.75, vent);
      ventana('frente', m, b, y, t, 0.75, { vidrio: V, marco: M, nx: 2 });
    });
    // right corner bay
    ventana('frente', 10.0, 13.0, y, t, 0.3, vent);
    obl(13.0, 0.3, 13.9, 1.2, y, t, 'vidrio', V);
    caja(12.94, 13.06, y, t, 0.26, 0.38, 'metal', M);
    caja(13.42, 13.5, y, t, 0.71, 0.8, 'metal', M);
    caja(13.84, 13.94, y, t, 1.1, 1.22, 'metal', M);
  });
  aviso('frente', 8.7, 10.0, 3.95, 4.25, -0.02, '82 - 40', { fondo: L, tinta: 0x2a211d });
  aviso('frente', 2.0, 3.1, 3.95, 4.25, -0.02, '82 - 44', { fondo: L, tinta: 0x2a211d });

  // ---------- shopfront ----------
  caja(0, 14, 0, 0.35, 0.35, 1.05, 'liso', 0x33363a);
  caja(0, 14, 0.35, 0.5, 0.3, 1.05, 'ladrillo', L);
  const puertas = [[1.7, 3.7], [8.6, 10.6]];
  [[0.1, 1.7, 1], [3.7, 6.15, 2], [6.15, 8.6, 2], [10.6, 13.7, 3]].forEach(([a, b, n]) => {
    ventana('frente', a, b, 0.5, 2.6, 0.8, { vidrio: 0x36434a, marco: N, nx: n, ny: 2 });
    ventana('frente', a, b, 2.6, 3.5, 0.8, { vidrio: 0x36434a, marco: N, nx: n });
  });
  puertas.forEach(([a, b]) => {
    ventana('frente', a, b, 0.5, 2.75, 0.8, { vidrio: 0x2f3b42, marco: N, nx: 2, grosor: 0.09 });
    caja(a, b, 2.75, 3.5, 0.6, 1.05, 'liso', N);
    aviso('frente', a + 0.05, b - 0.05, 2.8, 3.45, 0.58, 'ALTEK', { fondo: N, tinta: 0xf2f2f2 });
    const c = (a + b) / 2;
    caja(c - 0.15, c - 0.1, 1.1, 2.0, 0.66, 0.82, 'metal', 0xd0d3d5);
    caja(c + 0.1, c + 0.15, 1.1, 2.0, 0.66, 0.82, 'metal', 0xd0d3d5);
    // dark steps
    caja(a - 0.3, b + 0.3, 0, 0.16, -0.7, 0.4, 'liso', 0x2b2e31);
    caja(a - 0.2, b + 0.2, 0.16, 0.32, -0.35, 0.4, 'liso', 0x2b2e31);
    caja(a - 0.1, b + 0.1, 0.32, 0.48, 0, 0.4, 'liso', 0x2b2e31);
  });
  aviso('frente', 4.0, 5.1, 0.7, 1.2, 0.7, 'INFINITY', { fondo: 0x39444a, tinta: 0xf0e6d2 });
  aviso('frente', 7.5, 8.4, 1.15, 1.45, 0.7, 'DEDON', { fondo: 0x2c353a, tinta: 0xf0a030 });
  aviso('frente', 7.5, 8.4, 0.75, 1.05, 0.7, 'sunbrella', { fondo: 0x2c353a, tinta: 0xf07820 });

  // ---------- entrance portal over the side passage ----------
  caja(13.9, 14.9, 0, 3.4, 0.1, 1.2, 'ladrillo', L2);
  caja(18.1, 19, 0, 3.4, 0.1, 1.2, 'ladrillo', L2);
  caja(13.7, 19, 3.4, 4.8, -0.35, 1.6, 'liso', G);
  aviso('frente', 14.6, 18.1, 4.12, 4.62, -0.37, 'EDIFICIO ANDINO', { fondo: G, tinta: 0x15181b });
  aviso('frente', 15.0, 17.7, 3.68, 4.06, -0.37, 'CRA. 11 No. 82 - 38', { fondo: G, tinta: 0x15181b });
  // gate
  [14.9, 16.3, 16.45, 18.0].forEach(x => caja(x, x + 0.1, 0, 3.4, 0.6, 0.72, 'metal', N));
  caja(14.9, 18.1, 2.95, 3.4, 0.62, 0.7, 'metal', N);
  caja(14.9, 18.1, 0.05, 0.3, 0.62, 0.7, 'metal', N);
  for (let i = 0; i < 9; i++) {
    const y = 0.42 + i * 0.28;
    caja(14.9, 18.1, y, y + 0.15, 0.63, 0.69, 'metal', N);
  }
  // passage boundary walls
  caja(18.75, 19, 0, 3.2, 1.2, 22, 'ladrillo', L2);
  caja(W, 19, 0, 3.0, 21.8, 22, 'ladrillo', L2);
  ventana('der', 5, 7.2, 0.1, 2.5, W, { vidrio: 0x39444a, marco: N, nx: 2 });

  // ---------- right side: two chamfered bay towers ----------
  const torre = (z0, top) => {
    const x1 = 16.1, zc = z0 + 1.7, z1 = z0 + 4.6;
    const macizo = (a, b) => {
      caja(W - 0.05, x1, a, b, zc, z1, 'ladrillo', L);
      obl(W, z0, x1, zc, a, b, 'ladrillo', L);
      [a, b].forEach(y => tapa([W, z0], [x1, zc], [W, zc], y, L2));
    };
    let base = 4.0;
    niveles.forEach(y => {
      macizo(base, y);
      const t = y + HV - 0.1;
      // solid rear part, glazed oblique corner
      caja(W - 0.05, x1, y, t, zc + 0.9, z1, 'ladrillo', L);
      obl(W + 0.05, z0 + 0.3, x1 - 0.2, zc + 0.05, y, t, 'vidrio', V);
      pano('der', zc + 0.05, zc + 0.9, y, t, x1 - 0.2, 'vidrio', V);
      caja(x1 - 0.26, x1 - 0.14, y, t, zc, zc + 0.12, 'metal', M);
      caja(W + 0.4, W + 0.48, y, t, z0 + 0.62, z0 + 0.72, 'metal', M);
      base = t;
    });
    macizo(base, top);
    // dark coping
    caja(W, x1 + 0.08, top, top + 0.12, zc, z1 + 0.05, 'liso', 0x4a3a33);
    obl(W, z0 - 0.06, x1 + 0.08, zc, top, top + 0.12, 'liso', 0x4a3a33);
    tapa([W, z0 - 0.06], [x1 + 0.08, zc], [W, zc], top + 0.12, 0x4a3a33);
  };
  torre(5.2, 15.0);
  torre(14.2, 15.0);

  // narrow windows on the right wall
  niveles.forEach(y => {
    ventana('der', 3.7, 4.4, y, y + 1.4, W, vent);
    ventana('der', 10.7, 11.4, y, y + 1.4, W, vent);
    ventana('der', 12.6, 13.3, y, y + 1.4, W, vent);
    ventana('der', 20.2, 21.6, y, y + 1.4, W, { vidrio: V, marco: M, nx: 2 });
    ventana('der', 23.4, 24.4, y, y + 1.4, W, vent);
  });

  // ---------- upper floor: saw-tooth brick gables ----------
  const xi = 9.0;
  const diente = (z0, z1, ya, yb) => {
    const b = 15.75;
    [W, xi].forEach(x => cuad([x, b, z0], [x, b, z1], [x, yb, z1], [x, ya, z0], 'ladrillo', L));
    cuad([xi, ya, z0], [W, ya, z0], [W, yb, z1], [xi, yb, z1], 'ladrillo', L2);
    pano('frente', xi, W, b, ya, z0, 'ladrillo', L);
    pano('fondo', xi, W, b, yb, z1, 'ladrillo', L);
  };
  diente(3.0, 10, 19.9, 17.7);
  diente(10, 18, 19.0, 16.9);
  diente(18, 26.4, 17.9, 16.5);
  ventana('der', 7.4, 9.4, 16.0, 17.2, W, { vidrio: V, marco: M, nx: 2 });
  ventana('der', 11.0, 11.7, 16.7, 17.7, W, vent);
  ventana('der', 13.0, 13.7, 16.5, 17.5, W, vent);
  ventana('der', 15.0, 15.6, 16.1, 17.1, W, vent);
  ventana('der', 19.5, 20.6, 16.0, 17.0, W, vent);

  // glazed penthouse box behind the terrace
  caja(9.6, 14.1, 15.75, 18.7, 2.1, 3.1, 'ladrillo', L);
  caja(9.45, 14.2, 18.7, 18.9, 1.9, 3.1, 'liso', 0x6a5a50);
  ventana('frente', 9.9, 13.7, 16.2, 18.55, 2.1, { vidrio: 0x8fa3ab, marco: M, nx: 2 });
  ventana('der', 2.2, 2.95, 16.4, 18.5, 14.1, vent);
  caja(13.2, 14.4, 15.8, 16.5, 1.25, 1.45, 'ladrillo', L);
  caja(14.2, 14.4, 15.8, 16.5, 1.25, 3.0, 'ladrillo', L);

  // lower stepped volumes on the left of the roof
  caja(5.6, 9.05, 15.75, 17.9, 3.2, 22, 'ladrillo', L);
  techo(5.6, 9.0, 3.2, 22, 17.92, 'concreto', R);
  caja(2.6, 5.65, 15.75, 17.0, 3.8, 20, 'ladrillo', L);
  techo(2.6, 5.6, 3.8, 20, 17.02, 'concreto', R);
  ventana('frente', 6.0, 8.8, 16.0, 17.5, 3.2, { vidrio: V, marco: M, nx: 3 });
  ventana('frente', 3.0, 5.3, 16.0, 16.8, 3.8, { vidrio: V, marco: M, nx: 2 });
  caja(6.2, 8.4, 17.9, 19.1, 12, 15, 'concreto', 0x9a8f86);

  // roof parapets and front railing
  baranda('frente', 1.2, 8.8, 15.9, 0.35, { alto: 0.6, color: 0x3a3533, cada: 0.25 });
  caja(0, 0.2, 15.8, 16.3, 1.25, F, 'ladrillo', L);
  caja(0, W, 15.8, 16.3, F - 0.2, F, 'ladrillo', L);

  // ---------- back facade ----------
  niveles.forEach(y => {
    [[1.0, 3.6], [4.6, 7.0], [7.8, 10.2], [11.0, 13.4]].forEach(([a, b]) =>
      ventana('fondo', a, b, y, y + 1.5, F, { vidrio: V, marco: M, nx: 2 }));
  });
  ventana('fondo', 1.5, 4.5, 0.9, 2.8, F, { vidrio: V, marco: M, nx: 3 });
  ventana('fondo', 9.0, 12.0, 0.9, 2.8, F, { vidrio: V, marco: M, nx: 3 });

  // ---------- left side: mostly blank wall with small service windows ----------
  niveles.forEach(y => {
    [8.5, 13.5, 19].forEach(z =>
      ventana('izq', z, z + 0.9, y + 0.2, y + 1.4, 0, vent));
  });
}
