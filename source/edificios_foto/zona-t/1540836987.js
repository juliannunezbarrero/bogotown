export const medidas = { ancho: 10, fondo: 14.3, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e3e6, W2 = 0xd2d2d5, NEGRO = 0x17181b, ROJO = 0xa52f30;
  const CREMA = 0xd3cdb8, GRIS = 0x96938c, VID = 0x35404a, MARCO = 0xd9dadb, TEJA = 0x5c2529;
  const F = 0.2, G = 1.1, T = 5.75, P = 6.3;

  // ---------- main volumes ----------
  caja(0, 10, 0, 3.0, G, 10.8, 'liso', W);
  caja(0, 10, 3.0, T, F, 10.8, 'liso', W);
  caja(7.6, 10, 0, T, 10.8, 14.1, 'liso', W2);
  // recessed ground floor: end walls and floor
  caja(0, 0.15, 0, 3.0, F, G, 'liso', W);
  caja(9.85, 10, 0, 3.0, F, G, 'liso', W);
  caja(0.15, 9.85, 0, 0.12, F, G, 'concreto', 0x9b9790);
  caja(0, 10, 2.94, 3.02, F - 0.02, F + 0.1, 'liso', 0x77777a);

  // ---------- roof terrace and parapets ----------
  techo(0.15, 9.85, F + 0.15, 10.65, T + 0.02, 'concreto', 0x8d8982);
  techo(7.75, 9.85, 10.65, 13.95, T + 0.02, 'concreto', 0x8d8982);
  caja(0, 10, T, P, F, F + 0.15, 'liso', W);
  caja(0, 0.15, T, P, F + 0.15, 10.8, 'liso', W2);
  caja(9.85, 10, T, P, F + 0.15, 14.1, 'liso', W2);
  caja(0.15, 7.75, T, P, 10.65, 10.8, 'liso', W2);
  caja(7.6, 7.75, T, P, 10.8, 14.1, 'liso', W2);
  caja(7.75, 9.85, T, P, 13.95, 14.1, 'liso', W2);
  caja(0, 10, P, P + 0.06, F - 0.03, F + 0.18, 'concreto', 0xaaa8a3);

  // ---------- second floor barred windows ----------
  function reja(a0, a1, y0, y1, n) {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 3, ny: 1});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, F - 0.13, F, 'concreto', 0xb7b5b1);
    const s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * s;
      caja(x - 0.012, x + 0.012, y0, y1, F - 0.11, F - 0.07, 'metal', 0xe6e6e6);
      const y = y0 + (y1 - y0) * (i % 2 ? 0.35 : 0.68);
      caja(x - 0.04, x + 0.04, y - 0.045, y + 0.045, F - 0.12, F - 0.07, 'metal', 0xe6e6e6);
    }
    for (const t of [0.12, 0.88]) {
      const y = y0 + (y1 - y0) * t;
      caja(a0, a1, y - 0.012, y + 0.012, F - 0.11, F - 0.07, 'metal', 0xe6e6e6);
    }
  }
  reja(0.7, 3.3, 3.95, 5.35, 17);
  reja(3.9, 6.2, 3.95, 5.35, 15);

  // ---------- red panel with three narrow windows ----------
  caja(6.6, 8.95, 3.02, 5.4, F - 0.03, F, 'liso', ROJO);
  for (const x of [6.85, 7.62, 8.39]) {
    ventana('frente', x, x + 0.44, 4.4, 5.32, F - 0.03, {vidrio: 0x56616a, marco: 0xdcdcdc, grosor: 0.05, saliente: 0.05});
    caja(x - 0.03, x + 0.47, 4.34, 4.4, F - 0.1, F - 0.03, 'liso', 0xd8d8d8);
  }
  caja(6.5, 6.56, 3.0, P, F - 0.06, F, 'metal', 0x8b8b8e);
  caja(0.03, 0.1, 3.0, P, F - 0.05, F, 'metal', 0xa5a7a9);

  // ---------- ground floor openings behind the fence ----------
  function huecoNegro(a0, a1, y0, y1, nx, ny, vid, n) {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: vid, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: nx, ny: ny});
    const s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * s;
      caja(x - 0.014, x + 0.014, y0, y1, G - 0.11, G - 0.07, 'metal', NEGRO);
    }
  }
  huecoNegro(0.6, 3.2, 0.95, 2.8, 3, 2, 0x2b3137, 17);
  // black entrance door
  caja(4.0, 5.3, 0.12, 2.85, G - 0.05, G, 'metal', NEGRO);
  ventana('frente', 4.12, 4.62, 0.95, 2.7, G - 0.05, {vidrio: 0x30373d, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 3});
  ventana('frente', 4.7, 5.2, 0.95, 2.7, G - 0.05, {vidrio: 0x30373d, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 3});
  // utility meter
  caja(3.48, 3.75, 1.35, 1.75, G - 0.06, G, 'metal', 0xb8bbbd);
  // wide folding garage doors with diamond lattice
  caja(5.7, 9.4, 0.12, 2.88, G - 0.04, G, 'metal', NEGRO);
  for (let k = 0; k < 4; k++) {
    const a = 5.76 + k * 0.91, b = a + 0.85;
    ventana('frente', a, b, 0.75, 2.8, G - 0.04, {vidrio: 0x77715d, marco: NEGRO, grosor: 0.06, saliente: 0.05});
    const z = G - 0.075, h = 0.5, t = 0.035;
    for (let j = 0; j < 4; j++) {
      const y = 0.78 + j * h, m = (a + b) / 2;
      for (const c of [[a, m, 0], [m, b, 0], [a, m, 1], [m, b, 1]]) {
        const ya = c[2] ? y + h - t : y, yb = c[2] ? y : y + h - t;
        cuad([c[0], ya, z], [c[1], yb, z], [c[1], yb + t, z], [c[0], ya + t, z], 'metal', NEGRO);
      }
    }
  }
  // small green address plate
  caja(4.45, 4.85, 3.06, 3.2, F - 0.03, F, 'liso', 0x2c4a34);

  // ---------- black street fence ----------
  caja(0.15, 9.85, 0.12, 0.28, F + 0.01, F + 0.13, 'concreto', 0xc3c1bc);
  for (const y of [0.38, 1.25, 2.3]) {
    caja(0.15, 9.85, y, y + 0.05, F + 0.04, F + 0.09, 'metal', NEGRO);
  }
  for (let i = 0; i <= 68; i++) {
    const x = 0.2 + i * 0.141;
    caja(x - 0.014, x + 0.014, 0.28, 2.55, F + 0.05, F + 0.08, 'metal', NEGRO);
  }
  for (const x of [0.2, 2.2, 4.05, 5.25, 7.5, 9.8]) {
    caja(x - 0.045, x + 0.045, 0.12, 2.62, F + 0.02, F + 0.11, 'metal', NEGRO);
  }
  caja(5.0, 5.2, 1.12, 1.42, F, F + 0.09, 'metal', 0x25262a);

  // ---------- set-back rooftop rooms ----------
  caja(0, 4.4, T, 8.05, 3.0, 10.8, 'liso', CREMA);
  caja(0, 4.5, 8.05, 8.15, 2.95, 10.8, 'concreto', GRIS);
  ventana('frente', 0.6, 2.2, 6.5, 7.6, 3.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 2.8, 3.7, T + 0.05, 7.7, 3.0, {vidrio: VID, marco: 0x77797a, ny: 2});
  // cream sloping side wall of the terrace
  cuad([0.03, P, 0.6], [0.03, P, 3.0], [0.03, 8.05, 3.0], [0.03, 6.75, 0.6], 'liso', CREMA);
  cuad([0.12, P, 0.6], [0.12, P, 3.0], [0.12, 8.05, 3.0], [0.12, 6.75, 0.6], 'liso', CREMA);
  cuad([0.03, 6.75, 0.6], [0.12, 6.75, 0.6], [0.12, 8.05, 3.0], [0.03, 8.05, 3.0], 'concreto', GRIS);
  // right volume with greenish glazing
  caja(5.7, 9.5, T, 7.2, 2.0, 8.0, 'concreto', 0xb5b1a8);
  caja(5.6, 9.6, 7.2, 7.32, 1.85, 8.1, 'concreto', GRIS);
  ventana('frente', 6.5, 9.2, 6.35, 7.05, 2.0, {vidrio: 0x3c5a50, marco: 0x55605b, nx: 5});
  ventana('fondo', 6.3, 7.8, 6.3, 7.0, 8.0, {vidrio: VID, marco: MARCO, nx: 2});

  // terrace railing
  baranda('frente', 0.15, 5.6, P + 0.06, F + 0.08, {alto: 0.42, color: 0x77797a, cada: 0.2});

  // ---------- maroon corrugated canopy ----------
  const y0 = 7.65, z0 = 0.3, y1 = 8.12, z1 = 3.05;
  const n = 22, cw = 4.3 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.1 + i * cw, m = a + cw / 2, b = a + cw;
    cuad([a, y0, z0], [m, y0 + 0.05, z0], [m, y1 + 0.05, z1], [a, y1, z1], 'metal', TEJA);
    cuad([m, y0 + 0.05, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.05, z1], 'metal', 0x6b2c30);
  }
  caja(0.1, 4.4, y0 - 0.07, y0 + 0.01, z0, z0 + 0.06, 'metal', 0x6d6a68);
  for (const x of [0.2, 1.55, 2.9, 4.3]) {
    caja(x - 0.03, x + 0.03, P, y0, z0, z0 + 0.06, 'metal', 0xb9babb);
    cuad([x - 0.025, y0 - 0.04, z0], [x + 0.025, y0 - 0.04, z0], [x + 0.025, y1 - 0.04, z1], [x - 0.025, y1 - 0.04, z1], 'metal', 0x8a8886);
  }

  // ---------- black water tank ----------
  caja(4.6, 5.6, T, 6.6, 1.2, 2.2, 'concreto', 0xa39f96);
  const cx = 5.1, cz = 1.7, N = 14;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const q = (r, y, c, s) => [cx + r * c, y, cz + r * s];
    cuad(q(0.4, 6.6, ca, sa), q(0.4, 6.6, cb, sb), q(0.48, 7.3, cb, sb), q(0.48, 7.3, ca, sa), 'liso', 0x202225);
    cuad(q(0.51, 7.3, ca, sa), q(0.51, 7.3, cb, sb), q(0.12, 7.46, cb, sb), q(0.12, 7.46, ca, sa), 'liso', 0x2a2c30);
  }
  techo(cx - 0.12, cx + 0.12, cz - 0.12, cz + 0.12, 7.46, 'liso', 0x2a2c30);

  // ---------- floodlight mast and thin roof frame ----------
  caja(4.5, 4.55, P, 9.0, F + 0.05, F + 0.1, 'metal', 0xc4c5c6);
  caja(4.4, 4.72, 8.96, 9.15, F - 0.1, F + 0.14, 'metal', 0xd6d3c8);
  caja(5.9, 5.94, 7.32, 8.5, 2.3, 2.34, 'metal', 0xa9abad);
  caja(7.3, 7.34, 7.32, 8.5, 2.3, 2.34, 'metal', 0xa9abad);
  caja(5.9, 7.34, 8.46, 8.5, 2.3, 2.34, 'metal', 0xa9abad);

  // ---------- inferred rear facade ----------
  for (const y of [1.0, 3.95]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.35, 10.8, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 4.4, 6.2, y, y + 1.35, 10.8, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 8.2, 9.4, y, y + 1.35, 14.1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 1.2, 3.0, 6.55, 7.65, 10.8, {vidrio: VID, marco: MARCO, nx: 3});
}
