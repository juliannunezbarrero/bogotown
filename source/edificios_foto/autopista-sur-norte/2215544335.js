export const medidas = { ancho: 13.7, fondo: 8.5, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.7, D = 8.5;
  const BLANCO = 0xe4e4df, MURO = 0xd3cfc4, PIEDRA = 0xb59c76, TEJA = 0x98503c, TEJA2 = 0x7d4033;
  const VIEJA = 0x8b8073, VIEJA2 = 0x70675d, VID = 0x39434a, AZUL = 0x2b2f58, ROJO = 0xb5323c, PANEL = 0xdfe1e6;

  // ---------- volumes ----------
  caja(0, W, 0, 2.9, 0.3, D, 'concreto', MURO);
  caja(2.2, W, 2.9, 5.15, 0.9, D, 'concreto', 0xcfccc3);
  caja(0, W, 2.5, 2.9, 0, 0.3, 'liso', 0xc9c2b4);

  // ---------- ground floor piers ----------
  caja(0, 0.2, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(6.0, 6.5, 0, 2.5, 0, 0.3, 'ladrillo', PIEDRA);
  for (let i = 0; i < 8; i++) {
    caja(6.0 + (i % 2) * 0.2, 6.3 + (i % 2) * 0.2, 0.06 + i * 0.3, 0.3 + i * 0.3, -0.03, 0, 'concreto', i % 2 ? 0xc4ac84 : 0xa68c66);
  }
  caja(9.8, 10.2, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(W - 0.25, W, 0, 2.5, 0, 0.3, 'liso', BLANCO);

  // diamond security lattice, clipped to its panel
  function celosia(a0, a1, y0, y1, z, paso, w) {
    const m = 1.45, run = (y1 - y0) / m;
    for (let c = a0 - run + paso * 0.5; c < a1; c += paso) {
      const xa = Math.max(a0, c), xb = Math.min(a1 - w, c + run);
      if (xb - xa < 0.04) continue;
      const ya = y0 + (xa - c) * m, yb = y0 + (xb - c) * m;
      cuad([xa, ya, z], [xa + w, ya, z], [xb + w, yb, z], [xb, yb, z], 'metal', BLANCO);
      const yc = y0 + y1 - ya, yd = y0 + y1 - yb;
      cuad([xa, yc, z - 0.01], [xa + w, yc, z - 0.01], [xb + w, yd, z - 0.01], [xb, yd, z - 0.01], 'metal', BLANCO);
    }
  }
  function hoja(a0, a1, y0, y1, paso) {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05});
    caja(a0, a0 + 0.06, y0, y1, 0.14, 0.3, 'metal', BLANCO);
    caja(a1 - 0.06, a1, y0, y1, 0.14, 0.3, 'metal', BLANCO);
    caja(a0, a1, y0, y0 + 0.07, 0.14, 0.3, 'metal', BLANCO);
    caja(a0, a1, y1 - 0.07, y1, 0.14, 0.3, 'metal', BLANCO);
    celosia(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.17, paso, 0.03);
  }

  // left garage: folding lattice gates
  const g = [0.2, 1.3, 2.85, 4.4, 6.0];
  for (let i = 0; i < 4; i++) hoja(g[i], g[i + 1], 0.03, 2.5, 0.26);
  caja(0.2, 6.0, 2.12, 2.18, 0.12, 0.3, 'metal', BLANCO);

  // main entrance: white double door with lattice glazing
  const d = [6.5, 7.3, 8.15, 9.0, 9.8];
  for (let i = 0; i < 4; i++) {
    const puerta = i === 1 || i === 2;
    caja(d[i], d[i + 1], 0, puerta ? 0.25 : 0.55, 0.16, 0.3, 'liso', BLANCO);
    hoja(d[i], d[i + 1], puerta ? 0.25 : 0.55, 2.5, 0.3);
    caja(d[i], d[i] + 0.1, 0, 2.5, 0.1, 0.3, 'liso', 0xeeeeea);
  }
  caja(8.0, 8.04, 0.95, 1.3, 0.08, 0.16, 'metal', 0x77777a);
  caja(8.26, 8.3, 0.95, 1.3, 0.08, 0.16, 'metal', 0x77777a);
  caja(6.5, 9.8, 0, 0.06, 0, 0.3, 'ladrillo', 0x8a4636);

  // right bay
  hoja(10.2, 11.8, 0.03, 2.5, 0.28);
  hoja(11.8, W - 0.25, 0.03, 2.5, 0.28);

  // ---------- front tiled canopy roof ----------
  function tejas(x0, x1, y0, z0, y1, z1, c1, c2, paso) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', c2);
    const n = Math.round((x1 - x0) / paso), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s + s * 0.12, b = a + s * 0.76, m = (a + b) / 2, h = 0.06;
      const c = i % 5 === 2 ? c2 + 0x0c0a08 : (i % 3 === 1 ? c1 + 0x080604 : c1);
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  }
  tejas(0, W, 2.7, -0.5, 3.4, 0.9, TEJA, TEJA2, 0.27);
  caja(0, W, 2.6, 2.7, -0.5, 0.02, 'liso', 0x5d463a);
  for (const x of [0, W]) {
    cuad([x, 2.7, -0.5], [x, 2.7, 0.9], [x, 3.4, 0.9], [x, 3.4, 0.9], 'liso', MURO);
  }
  // low roof behind, on the left strip
  tejas(0, 2.2, 3.4, 0.9, 2.95, D, VIEJA, VIEJA2, 0.27);
  cuad([0, 2.9, 0.9], [0, 3.4, 0.9], [0, 2.95, D], [0, 2.9, D], 'concreto', MURO);
  pano('fondo', 0, 2.2, 2.88, 2.95, D, 'concreto', MURO);

  // ---------- upper roof ----------
  const zc = 4.7, yc = 5.75;
  tejas(2.05, W, 5.13, 0.5, yc, zc, VIEJA, VIEJA2, 0.27);
  tejas(2.05, W, 5.13, D, yc, zc, VIEJA, VIEJA2, 0.27);
  caja(2.05, W, 5.03, 5.13, 0.5, 0.95, 'liso', 0x6d6259);
  caja(2.05, W, yc - 0.05, yc + 0.09, zc - 0.1, zc + 0.1, 'liso', VIEJA);
  for (const x of [2.2, W]) {
    cuad([x, 5.1, 0.6], [x, 5.1, D], [x, yc, zc], [x, yc, zc], 'concreto', 0xc4c0b6);
  }

  // chimney with tiled cap
  caja(7.1, 7.6, 5.1, 6.4, 2.4, 2.9, 'concreto', 0x8f8577);
  caja(7.02, 7.68, 6.2, 6.28, 2.32, 2.98, 'concreto', 0x7c7266);
  caja(6.92, 7.78, 6.4, 6.5, 2.22, 3.08, 'concreto', 0x74695e);
  caja(7.05, 7.65, 6.5, 6.65, 2.35, 2.95, 'liso', VIEJA2);
  caja(7.24, 7.46, 6.65, 6.9, 2.54, 2.76, 'liso', VIEJA2);

  // ---------- big billboard ----------
  caja(2.4, 10.0, 3.5, 5.0, 0.74, 0.9, 'metal', 0xa9abb0);
  pano('frente', 2.45, 9.95, 3.55, 4.95, 0.73, 'liso', PANEL);
  const zt = 0.72;
  const op = {fondo: PANEL, tinta: AZUL};
  // Eiffel tower logo
  function torre(x, y, h, z) {
    const w = h * 0.26;
    cuad([x - w, y, z], [x - w * 0.5, y, z], [x, y + h, z], [x - 0.02, y + h, z], 'liso', ROJO);
    cuad([x + w * 0.5, y, z], [x + w, y, z], [x + 0.02, y + h, z], [x, y + h, z], 'liso', AZUL);
    pano('frente', x - w * 0.8, x + w * 0.8, y + h * 0.24, y + h * 0.31, z - 0.005, 'liso', AZUL);
    pano('frente', x - w * 0.5, x + w * 0.5, y + h * 0.5, y + h * 0.56, z - 0.005, 'liso', AZUL);
  }
  torre(2.85, 4.2, 0.68, zt);
  aviso('frente', 3.2, 6.1, 4.5, 4.88, zt, 'AUTO FRANCIA', op);
  aviso('frente', 2.75, 5.5, 4.0, 4.16, zt, 'CURSOS DE CONDUCCION', op);
  aviso('frente', 2.75, 5.5, 3.84, 3.99, zt, 'CAPACITACION EMPRESARIAL', op);
  aviso('frente', 2.75, 5.5, 3.7, 3.83, zt, 'INSTRUCTORES EXPERTOS', op);
  aviso('frente', 8.3, 9.85, 3.8, 3.97, zt, 'TELEFONOS:', op);
  aviso('frente', 6.6, 9.85, 3.58, 3.79, zt, '6 15 54 54 - 312 478 45 18', op);

  // car picture, facing left
  const q = (a, b, c, e, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [e[0], e[1], z], 'liso', col);
  q([5.75, 4.02], [9.5, 4.1], [9.6, 4.5], [5.7, 4.3], 0.715, 0xf7f7f7);
  q([5.7, 4.3], [9.6, 4.5], [9.3, 4.62], [6.7, 4.5], 0.715, 0xc3c6cc);
  q([6.7, 4.47], [9.35, 4.55], [8.6, 4.88], [7.5, 4.88], 0.714, 0xf2f2f2);
  q([6.95, 4.5], [7.85, 4.52], [7.95, 4.83], [7.55, 4.83], 0.709, 0x34383f);
  q([7.95, 4.52], [9.05, 4.55], [8.55, 4.83], [8.05, 4.83], 0.709, 0x34383f);
  q([5.78, 4.2], [6.2, 4.18], [6.35, 4.31], [5.8, 4.3], 0.709, 0x8d949e);
  q([5.75, 4.02], [9.5, 4.1], [9.5, 4.14], [5.75, 4.07], 0.708, 0x555960);
  function rueda(x, y, r, z, col) {
    for (let i = 0; i < 4; i++) {
      const p = k => [x + r * Math.cos(k * Math.PI / 4), y + r * Math.sin(k * Math.PI / 4)];
      q([x, y], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), z, col);
    }
  }
  for (const x of [6.85, 8.9]) {
    rueda(x, 4.1, 0.2, 0.704, 0x25272b);
    rueda(x, 4.1, 0.13, 0.7, 0xb9bdc3);
  }

  // ---------- sign above the entrance ----------
  caja(6.35, 9.95, 2.55, 3.45, -0.62, -0.4, 'metal', 0x9c9aa8);
  caja(6.4, 6.5, 2.7, 3.4, -0.4, 0.9, 'metal', 0x77777a);
  caja(9.8, 9.9, 2.7, 3.4, -0.4, 0.9, 'metal', 0x77777a);
  pano('frente', 6.4, 9.9, 2.6, 3.4, -0.63, 'liso', 0xc9c6d4);
  torre(6.72, 2.9, 0.46, -0.64);
  aviso('frente', 7.0, 9.8, 3.02, 3.36, -0.64, 'AUTO FRANCIA', {fondo: 0xc9c6d4, tinta: AZUL});
  aviso('frente', 6.45, 9.85, 2.62, 2.87, -0.64, '6 15 54 54 - 312 478 45 18', {fondo: AZUL, tinta: 0xffffff});

  // ---------- upper floor, right of the billboard ----------
  caja(10.05, 10.25, 3.35, 5.05, 0.8, 0.9, 'liso', BLANCO);
  ventana('frente', 10.6, 13.2, 3.75, 4.8, 0.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(10.5, 13.3, 3.65, 3.75, 0.8, 0.9, 'concreto', 0xb8b4aa);

  // ---------- back ----------
  rejilla(2.6, 13.3, 3.5, 4.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0, y1, D, {vidrio: VID, marco: BLANCO, nx: 2});
  });
  ventana('fondo', 2.0, 3.6, 1.1, 2.2, D, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 9.5, 11.1, 1.1, 2.2, D, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(6.2, 7.15, 0, 2.15, D - 0.04, D, 'metal', 0x85888a);
  pano('fondo', 6.2, 7.15, 0, 2.15, D, 'metal', 0x85888a);

  // ---------- sides: party walls, small window over the low roof ----------
  ventana('izq', 3.6, 4.8, 3.7, 4.6, 2.2, {vidrio: VID, marco: BLANCO, nx: 2});
}
