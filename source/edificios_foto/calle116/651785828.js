export const medidas = { ancho: 17.1, fondo: 22.9, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORADO = 0x7e3a88, MORADO_OSC = 0x6c2f76, TEAL = 0x1f8c9b, TEAL_BANDA = 0x2596a5;
  const BLANCO = 0xcfd0d6, GRIS = 0xb4b4b8, NEGRO = 0x1d1d20, ROJIZO = 0x8a4f42;
  const MAGENTA = 0xa8328c, TECHO = 0x8b8a86;

  // box that also has an underside, for projecting parts
  const vuelo = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- MASSING ----------
  // brick entrance steps
  caja(3.4, 13.7, 0, 0.17, -0.9, 0.95, 'ladrillo', ROJIZO);
  caja(3.4, 13.7, 0.17, 0.34, -0.5, 0.95, 'ladrillo', ROJIZO);

  // recessed ground floor and upper body
  caja(3.4, 4.6, 0, 3.0, 0.9, 5.0, 'liso', GRIS);
  caja(4.6, 13.7, 0, 3.0, 0.9, 18, 'liso', BLANCO);
  caja(4.6, 13.7, 3.0, 7.2, 0.35, 18, 'liso', BLANCO);
  caja(0, 4.6, 0, 7.2, 5.0, 18, 'liso', GRIS);

  // projecting purple front
  caja(4.6, 13.7, 3.0, 7.6, 0, 0.35, 'liso', MORADO);
  cuad([4.6, 2.99, 0], [13.7, 2.99, 0], [13.7, 2.99, 0.9], [4.6, 2.99, 0.9], 'liso', 0xb9b2bd);

  // oblique grey wall, from the purple corner back to the left boundary
  const oz = x => 0.12 + (4.6 - x) / 4.6 * 4.88;
  cuad([4.6, 3.0, 0.12], [0, 3.0, 5.0], [0, 7.5, 5.0], [4.6, 7.5, 0.12], 'liso', GRIS);
  cuad([2.3, 7.2, oz(2.3)], [0, 7.2, 5.0], [4.6, 7.2, 5.0], [4.6, 7.2, 0.12], 'concreto', TECHO);
  cuad([4.6, 2.98, 0.12], [3.86, 2.98, 0.9], [4.2, 2.98, 0.9], [4.6, 2.98, 0.9], 'liso', GRIS);

  // main roof and parapets
  techo(4.6, 13.5, 0.35, 17.8, 7.22, 'concreto', TECHO);
  techo(0.2, 4.6, 5.0, 17.8, 7.22, 'concreto', TECHO);
  caja(13.5, 13.7, 7.2, 7.5, 0.35, 18, 'liso', BLANCO);
  caja(0, 0.2, 7.2, 7.5, 5.0, 18, 'liso', GRIS);
  caja(0.2, 13.5, 7.2, 7.5, 17.8, 18, 'liso', BLANCO);
  caja(7.6, 9.4, 7.2, 7.45, 8, 10.5, 'metal', 0x9a9da0);
  techo(7.7, 9.3, 8.1, 10.4, 7.47, 'vidrio', 0x6d7f88);

  // one-storey right wing with terrace, and rear one-storey wing
  caja(13.7, 17.1, 0, 4.1, 0.9, 18, 'liso', BLANCO);
  techo(13.7, 17.0, 1.0, 18, 4.12, 'concreto', TECHO);
  caja(0, 17.1, 0, 3.6, 18, 22.9, 'liso', BLANCO);
  techo(0.1, 17.0, 18, 22.8, 3.62, 'concreto', TECHO);

  // ---------- LEFT TEAL VOLUME WITH GLAZED ROOF ----------
  caja(0, 3.4, 0, 3.4, 0.5, 5.0, 'liso', TEAL);
  vuelo(0, 3.95, 3.4, 3.95, 0.25, 5.0, 'liso', TEAL_BANDA);
  pano('frente', 3.02, 3.2, 1.45, 1.72, 0.48, 'metal', 0xc5c8ca);
  pano('frente', 0, 3.4, 0, 0.3, 0.485, 'liso', 0x18707c);

  const FL = [0.45, 3.97, 0.45], FR = [3.9, 3.97, 0.45], AP = [0.6, 5.5, 4.34];
  const enPlano = (u, v, dy) => [
    FL[0] + u * (FR[0] - FL[0]) + v * (AP[0] - FL[0]),
    FL[1] + v * (AP[1] - FL[1]) + dy,
    FL[2] + v * (AP[2] - FL[2])
  ];
  cuad(enPlano(0.5, 0, 0), FR, AP, FL, 'vidrio', 0x6a655b);
  for (let i = 0; i < 5; i++) {
    const u = i * 0.2, w = 0.022;
    cuad(enPlano(u, 0, 0.03), enPlano(u + w, 0, 0.03),
         enPlano(u + w, 1 - u - w, 0.03), enPlano(u, 1 - u - w, 0.03), 'metal', 0x2c2b2a);
  }
  // dark rim along the base and against the oblique wall
  caja(0.45, 3.93, 3.95, 4.03, 0.36, 0.46, 'metal', 0x2c2b2a);
  cuad(enPlano(0.95, 0, 0.04), enPlano(1, 0, 0.04), enPlano(0, 1, 0.04), enPlano(0, 0.95, 0.04), 'metal', 0x3a3937);
  // metal flashing on the left
  cuad([0, 3.97, 0.45], FL, AP, [0, 5.5, 4.34], 'metal', 0xc3c7ca);
  cuad([0, 3.95, 2.4], [0, 3.95, 4.34], [0, 5.5, 4.34], [0, 3.95, 0.45], 'metal', 0xaab0b3);
  cuad([0, 5.5, 4.34], AP, [0.6, 5.5, 5.0], [0, 5.5, 5.0], 'metal', 0xaab0b3);
  cuad([0, 3.95, 4.34], [0, 5.5, 4.34], [0, 5.5, 5.0], [0, 3.95, 5.0], 'metal', 0xaab0b3);

  // ---------- UPPER FLOOR: FOUR WINDOWS IN A PURPLE FRAME ----------
  const X0 = 5.65, PASO = 1.6;
  const vidrios = [0x9fa8ac, 0x4a5459, 0x566065, 0x929b9f];
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * PASO + 0.09, b = X0 + (i + 1) * PASO - 0.09;
    ventana('frente', a, b, 4.47, 6.05, 0, {vidrio: vidrios[i], marco: NEGRO, grosor: 0.06, saliente: 0.05});
    // lower horizontal bar of the sash
    caja(a, b, 4.68, 4.72, -0.05, 0, 'metal', NEGRO);
  }
  vuelo(X0, X0 + 4 * PASO, 6.05, 6.3, -0.3, 0, 'liso', MORADO);
  vuelo(X0, X0 + 4 * PASO, 4.05, 4.47, -0.22, 0, 'liso', MORADO);
  for (let i = 0; i < 5; i++) {
    const x = X0 + i * PASO;
    vuelo(x - 0.08, x + 0.08, 3.88, 6.58, -0.4, 0, 'liso', i % 4 === 0 ? MORADO : MORADO_OSC);
  }

  // main sign
  aviso('frente', 7.25, 10.75, 3.08, 3.86, -0.03, 'Quálitas', {fondo: MORADO, tinta: 0xe6e3e8});

  // ---------- GROUND FLOOR ----------
  const P = 0.9;
  // left door with the Q logo
  ventana('frente', 3.55, 4.55, 0.34, 2.6, P, {vidrio: 0x7d868b, marco: NEGRO, grosor: 0.1, saliente: 0.07});
  aviso('frente', 3.85, 4.33, 1.2, 1.95, P - 0.05, 'Q', {fondo: 0xc3c7ca, tinta: 0x1b1b1e});
  caja(3.9, 4.25, 2.72, 2.84, P - 0.03, P, 'liso', 0x2a2a2c);

  // frosted pane, glazed entrance, window on the right
  ventana('frente', 6.9, 7.9, 0.34, 2.75, P, {vidrio: 0xaeb5ba, marco: 0x55585c, grosor: 0.05, saliente: 0.05});
  ventana('frente', 7.9, 8.35, 0.34, 2.75, P, {vidrio: 0x30363a, marco: NEGRO, grosor: 0.06, saliente: 0.06});
  ventana('frente', 8.35, 10.15, 0.34, 2.75, P, {vidrio: 0x3a4246, marco: NEGRO, grosor: 0.07, saliente: 0.07, nx: 2});
  ventana('frente', 10.15, 11.15, 1.0, 2.75, P, {vidrio: 0x3f474b, marco: NEGRO, grosor: 0.07, saliente: 0.06});
  aviso('frente', 8.55, 9.05, 1.6, 2.2, P - 0.05, 'Q', {fondo: 0x3a4246, tinta: 0xe8e8ea});
  caja(9.12, 9.16, 1.0, 1.7, P - 0.12, P, 'metal', 0xc9ccce);
  caja(9.34, 9.38, 1.0, 1.7, P - 0.12, P, 'metal', 0xc9ccce);
  pano('frente', 10.25, 10.65, 1.1, 1.32, P - 0.045, 'liso', 0xe4e4e6);
  pano('frente', 7.98, 8.26, 1.75, 2.05, P - 0.045, 'liso', 0xd9dadd);

  // large free-standing magenta Q
  const cx = 5.98, cy = 1.93, zf = 0.62, zb = 0.9, N = 28;
  const borde = (k, ext) => {
    const t = k / N * Math.PI * 2;
    const rx = ext ? 0.87 : 0.53, ry = ext ? 0.9 : 0.72;
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
  };
  for (let k = 0; k < N; k++) {
    const a = borde(k, true), b = borde(k + 1, true), c = borde(k + 1, false), d = borde(k, false);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [d[0], d[1], zf], 'liso', MAGENTA);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x86266f);
    cuad([d[0], d[1], zf], [c[0], c[1], zf], [c[0], c[1], zb], [d[0], d[1], zb], 'liso', 0x86266f);
  }
  // Q tail, resting on the top step
  const cola = [[5.3, 0.62, 0.82], [5.65, 0.78, 1.08], [6.0, 0.6, 1.1], [6.4, 0.38, 0.84], [6.8, 0.36, 0.66], [7.0, 0.52, 0.72]];
  for (let k = 0; k < cola.length - 1; k++) {
    const a = cola[k], b = cola[k + 1];
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[2], zf], [a[0], a[2], zf], 'liso', MAGENTA);
    cuad([a[0], a[2], zf], [b[0], b[2], zf], [b[0], b[2], zb], [a[0], a[2], zb], 'liso', 0x86266f);
  }
  caja(5.75, 6.15, 0.34, 0.75, 0.66, 0.9, 'liso', MAGENTA);

  // ---------- RIGHT WING: TERRACE RAILING AND RAZOR WIRE ----------
  caja(13.7, 17.1, 4.1, 4.2, 0.9, 1.05, 'liso', 0xdcdde0);
  baranda('frente', 13.72, 17.05, 4.2, 0.98, {alto: 1.3, color: 0xe6e4de, cada: 0.2});
  baranda('der', 1.0, 17.9, 4.1, 17.03, {alto: 1.3, color: 0xe6e4de, cada: 0.4});
  for (let i = 0; i < 9; i++) {
    const x = 14.0 + i * 0.34, M = 10, r = 0.24, g = 0.02;
    for (let k = 0; k < M; k++) {
      const t0 = k / M * Math.PI * 2, t1 = (k + 1) / M * Math.PI * 2;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad([x + r * c0, 5.68 + r * s0, 0.98], [x + r * c1, 5.68 + r * s1, 0.98],
           [x + (r - g) * c1, 5.68 + (r - g) * s1, 0.98], [x + (r - g) * c0, 5.68 + (r - g) * s0, 0.98], 'metal', 0xa5a8aa);
    }
  }
  // small lamp on the right wall
  caja(16.1, 16.3, 3.35, 3.5, 0.78, 0.9, 'metal', 0x3a3a3c);

  // ---------- SIDES AND BACK (inferred) ----------
  ventana('der', 12.2, 13.1, 4.12, 6.25, 13.7, {vidrio: 0x4a5459, marco: NEGRO});
  ventana('der', 14.0, 15.8, 4.9, 6.25, 13.7, {vidrio: 0x5a656a, marco: NEGRO, nx: 2});
  rejilla(1.0, 13.0, 4.6, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18, {vidrio: 0x566065, marco: NEGRO, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(1.0, 12.5, 1.1, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.84, {vidrio: 0x566065, marco: NEGRO, nx: 2, saliente: 0.04});
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 14.0, 15.1, 0, 2.3, 22.9, 'metal', 0x55585c);
}
