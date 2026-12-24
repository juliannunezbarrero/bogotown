export const medidas = { ancho: 22.1, fondo: 22.5, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0694a, LAD2 = 0x9c5a40, CON = 0xc2b5a4, MARCO = 0xdcdcd6, VID = 0x8b9fac, NEGRO = 0x1d1e20, GRIS = 0xb4b8ba;
  const T = 13.3, S = 4.95, PAR = 14.0;

  // Vertical prism over 4 plan points
  function bloque(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  const largo = (w) => Math.hypot(w[1][0] - w[0][0], w[1][1] - w[0][1]);
  // Point at distance s along an oblique wall, d metres outward
  function P(w, s, d){
    const L = largo(w), ux = (w[1][0] - w[0][0]) / L, uz = (w[1][1] - w[0][1]) / L;
    return [w[0][0] + ux * s + uz * d, w[0][1] + uz * s - ux * d];
  }
  function barra(w, s0, s1, y0, y1, d0, d1, mat, col){
    bloque([P(w, s0, d1), P(w, s1, d1), P(w, s1, d0), P(w, s0, d0)], y0, y1, mat, col);
  }
  function placa(w, s0, s1, y0, y1, d, mat, col){
    const a = P(w, s0, d), b = P(w, s1, d);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  function ven(w, s0, s1, y0, y1, divs){
    const g = 0.07;
    placa(w, s0, s1, y0, y1, 0.025, 'vidrio', VID);
    barra(w, s0, s1, y0, y0 + g, -0.01, 0.07, 'metal', MARCO);
    barra(w, s0, s1, y1 - g, y1, -0.01, 0.07, 'metal', MARCO);
    barra(w, s0, s0 + g, y0 + g, y1 - g, -0.01, 0.07, 'metal', MARCO);
    barra(w, s1 - g, s1, y0 + g, y1 - g, -0.01, 0.07, 'metal', MARCO);
    for (const f of divs) {
      const m = s0 + (s1 - s0) * f;
      barra(w, m - 0.03, m + 0.03, y0 + g, y1 - g, -0.01, 0.06, 'metal', MARCO);
    }
    barra(w, s0 - 0.05, s1 + 0.05, y0 - 0.09, y0, -0.01, 0.05, 'ladrillo', LAD2);
  }
  function reja(w, s0, s1, y0, y1, paso){
    placa(w, s0, s1, y0, y1, 0.02, 'liso', 0x292a2c);
    const n = Math.round((s1 - s0) / paso);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.04) * i / n;
      barra(w, s, s + 0.04, y0, y1, 0.0, 0.07, 'metal', NEGRO);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + (y1 - y0 - 0.06) * k / 3;
      barra(w, s0, s1, y, y + 0.06, 0.0, 0.08, 'metal', NEGRO);
    }
  }

  // Facade lines: upper floors overhang the lower ones by 0.5 m
  const izqA = [[0, 0], [4.5, 1.1]], cenA = [[4.5, 1.1], [13.6, 2.0]], derA = [[17.6, 2.9], [22.1, 3.2]];
  const izqB = [[0, 0.5], [4.5, 1.6]], cenB = [[4.5, 1.6], [13.6, 2.5]], derB = [[17.6, 3.4], [22.1, 3.7]];
  const rec = [[13.4, 4.6], [17.6, 2.9]];

  // ---------- Massing ----------
  caja(4.5, 17.5, 0, T, 4.6, 22.4, 'ladrillo', LAD);
  caja(0, 4.5, 0, T, 2.0, 8.4, 'ladrillo', LAD);
  caja(0, 4.5, 0, T, 13.2, 22.4, 'ladrillo', LAD);
  caja(17.5, 22.1, 0, T, 4.2, 15.7, 'ladrillo', LAD);
  bloque([izqA[0], izqA[1], [4.5, 2.0], [0, 2.0]], S, T, 'ladrillo', LAD);
  bloque([izqB[0], izqB[1], [4.5, 2.0], [0, 2.0]], 0, S, 'ladrillo', LAD);
  bloque([cenA[0], cenA[1], [13.4, 4.7], [4.5, 4.7]], S, T, 'ladrillo', LAD);
  bloque([cenB[0], cenB[1], [13.4, 4.7], [4.5, 4.7]], 0, S, 'ladrillo', LAD);
  bloque([derA[0], derA[1], [22.1, 4.2], [17.6, 4.2]], S, T, 'ladrillo', LAD);
  bloque([derB[0], derB[1], [22.1, 4.2], [17.6, 4.2]], 0, S, 'ladrillo', LAD);
  bloque([rec[0], rec[1], [17.6, 4.7], [13.4, 4.7]], 0, T, 'ladrillo', LAD);

  // Pale slab edge under the overhang
  for (const w of [izqA, cenA, derA]) {
    barra(w, 0.02, largo(w) - 0.05, S - 0.1, S + 0.04, -0.02, 0.04, 'concreto', CON);
  }

  // ---------- Front windows ----------
  const pisos = [[6.1, 7.5], [8.7, 10.1], [11.3, 12.7]];
  for (const [y0, y1] of pisos) {
    ven(izqA, 1.0, 3.5, y0, y1, [0.33, 0.67]);
    ven(cenA, 0.9, 3.3, y0, y1, [0.33, 0.67]);
    ven(cenA, 4.3, 5.1, y0, y1, []);
    ven(cenA, 6.0, 8.4, y0, y1, [0.33, 0.67]);
    ven(rec, 0.7, 1.5, y0, y1, []);
    ven(rec, 2.5, 4.0, y0, y1, [0.35]);
    ven(derA, 1.1, 2.9, y0, y1, [0.28]);
  }
  ven(izqB, 1.0, 3.5, 3.45, 4.75, [0.33, 0.67]);
  ven(cenB, 0.9, 3.3, 3.45, 4.75, [0.33, 0.67]);
  ven(cenB, 4.3, 5.1, 3.45, 4.75, []);
  ven(cenB, 6.0, 8.4, 3.45, 4.75, [0.33, 0.67]);
  ven(rec, 2.5, 4.0, 3.45, 4.75, [0.35]);
  ven(derB, 1.1, 2.9, 3.45, 4.75, [0.28]);

  // ---------- Garages in the semi-basement ----------
  reja(derB, 0.45, 4.2, 0.05, 2.25, 0.25);
  barra(derB, 0.27, 0.45, 0, 2.25, -0.01, 0.09, 'concreto', 0xd6d2ca);
  barra(derB, 0.02, 4.45, 2.25, 2.42, -0.01, 0.09, 'concreto', CON);
  reja(cenB, 0.8, 4.0, 0.05, 2.25, 0.25);
  reja(cenB, 5.2, 8.4, 0.05, 2.25, 0.25);
  barra(cenB, 0.02, 9.0, 2.25, 2.42, -0.01, 0.09, 'concreto', CON);
  ven(izqB, 1.2, 3.3, 1.2, 2.1, [0.5]);

  // ---------- Entrance: door, stair, planter ----------
  reja(rec, 0.45, 1.95, 2.4, 4.6, 0.15);
  barra(rec, 0.35, 2.05, 4.6, 4.72, -0.01, 0.1, 'concreto', CON);
  const N = 12, z0 = -0.5, z1 = 2.9, X0 = 13.6, X1 = 16.2;
  const dz = (z1 - z0) / N, dy = 2.4 / (N + 1);
  for (let i = 0; i < N; i++) {
    const a = z0 + i * dz;
    caja(X0, X1, 0, dy * (i + 1), a, a + dz, 'ladrillo', 0x96604c);
    caja(X0, X1, dy * (i + 1) - 0.04, dy * (i + 1) + 0.005, a - 0.03, a + 0.04, 'ladrillo', 0xb58670);
  }
  caja(13.45, 16.4, 0, 2.4, z1, 4.65, 'ladrillo', 0x96604c);
  // Sloping cheek wall on the right of the stair
  bloque([[X1, z0], [16.4, z0], [16.4, z0 + 0.05], [X1, z0 + 0.05]], 0, 0.45, 'ladrillo', LAD);
  for (const x of [X1, 16.4]) {
    cuad([x, 0, z0], [x, 0, z1], [x, 2.8, z1], [x, 0.45, z0], 'ladrillo', LAD);
  }
  inclinado(X1, 16.4, 0.45, z0, 2.8, z1, 'ladrillo', LAD2);
  caja(X1, 16.4, 2.4, 2.8, z1, 3.5, 'ladrillo', LAD);
  // Black handrail on the left
  for (const h of [0.95, 0.55]) {
    cuad([13.75, h, z0], [13.75, h + 2.4, z1], [13.75, h + 2.46, z1], [13.75, h + 0.06, z0], 'metal', NEGRO);
    inclinado(13.72, 13.78, h + 0.06, z0, h + 2.46, z1, 'metal', NEGRO);
  }
  for (let i = 0; i <= 4; i++) {
    const z = z0 + 0.03 + (z1 - z0 - 0.06) * i / 4;
    const y = 2.4 * (z - z0) / (z1 - z0);
    caja(13.73, 13.77, Math.max(0, y - 0.15), y + 0.98, z - 0.02, z + 0.02, 'metal', NEGRO);
  }
  // Low brick planter between stair and garage
  caja(16.4, 17.7, 0, 0.9, 0.3, 3.5, 'ladrillo', LAD);
  caja(16.4, 17.7, 0.9, 0.98, 0.3, 0.5, 'ladrillo', LAD2);
  caja(17.5, 17.7, 0.9, 0.98, 0.5, 3.4, 'ladrillo', LAD2);
  techo(16.4, 17.5, 0.5, 3.3, 0.93, 'liso', 0x55703a);

  // ---------- Light well, back and rear notch ----------
  for (const [y0, y1] of [[3.45, 4.8], ...pisos]) {
    ventana('izq', 9.2, 10.4, y0, y1, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 11.2, 12.4, y0, y1, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
    for (const x of [1.2, 5.4, 9.6, 13.8]) {
      ventana('fondo', x, x + 2.2, y0, y1, 22.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('fondo', 18.7, 20.9, y0, y1, 15.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 17.6, 19.6, y0, y1, 17.5, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 7.4, 8.4, 0, 2.1, 22.42, 'metal', 0x4a4a4a);

  // ---------- Roof and parapet ----------
  const G = 0x8d8982;
  techo(4.5, 17.5, 4.6, 22.4, T + 0.02, 'concreto', G);
  techo(0, 4.5, 2.0, 8.4, T + 0.02, 'concreto', G);
  techo(0, 4.5, 13.2, 22.4, T + 0.02, 'concreto', G);
  techo(17.5, 22.1, 4.2, 15.7, T + 0.02, 'concreto', G);
  const e = 0.2;
  const pretil = [
    [[0, 0], [4.5, 1.1], 0, e], [[4.5, 1.1], [13.6, 2.0], 0, e],
    [[13.6, 2.0], [13.4, 4.6], -e, 0], [[13.4, 4.6], [17.6, 2.9], 0, e],
    [[17.6, 2.9], [22.1, 3.2], 0, e], [[22.1, 3.2], [22.1, 15.7], -e, 0],
    [[22.1, 15.7], [17.5, 15.7], 0, -e], [[17.5, 15.7], [17.5, 22.4], -e, 0],
    [[17.5, 22.4], [0, 22.4], 0, -e], [[0, 22.4], [0, 13.2], e, 0],
    [[0, 13.2], [4.5, 13.2], 0, e], [[4.5, 13.2], [4.5, 8.4], e, 0],
    [[4.5, 8.4], [0, 8.4], 0, -e], [[0, 8.4], [0, 0], e, 0]
  ];
  for (const [a, b, sx, sz] of pretil) {
    const q = [a, b, [b[0] + sx, b[1] + sz], [a[0] + sx, a[1] + sz]];
    bloque(q, T, PAR, 'ladrillo', LAD);
    bloque(q, PAR, PAR + 0.08, 'ladrillo', LAD2);
  }

  // Stair tower and tank room
  caja(9.6, 13.0, T, 15.7, 6.5, 10.5, 'ladrillo', LAD);
  caja(9.5, 13.1, 15.7, 15.82, 6.4, 10.6, 'concreto', CON);
  ventana('frente', 10.4, 12.0, 14.3, 15.3, 6.5, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 7.6, 8.5, T, 15.3, 13.02, 'metal', 0x6a6c6e);
  caja(5.6, 7.6, T, 14.7, 11, 13, 'concreto', 0xa9a49b);

  // Rail on top of the right-wing parapet
  for (let i = 0; i <= 4; i++) {
    const s = 0.9 + i * 0.85;
    barra(derA, s, s + 0.05, PAR + 0.05, PAR + 0.8, -0.13, -0.08, 'metal', GRIS);
  }
  barra(derA, 0.9, 4.35, PAR + 0.75, PAR + 0.8, -0.13, -0.08, 'metal', GRIS);
  barra(derA, 0.9, 4.35, PAR + 0.42, PAR + 0.46, -0.13, -0.08, 'metal', GRIS);

  // Telecom equipment on the roof
  caja(17.9, 18.7, T, 14.7, 4.6, 5.2, 'metal', 0xc9ccce);
  caja(19.0, 19.6, T, 14.5, 4.6, 5.2, 'metal', 0xb9bdc0);
  const mastiles = [[16.6, 5.0, 16.6], [17.4, 5.0, 16.0], [18.2, 5.6, 15.8], [19.3, 5.6, 16.2], [20.2, 5.4, 16.8]];
  for (const [x, z, h] of mastiles) {
    caja(x - 0.04, x + 0.04, T, h, z - 0.04, z + 0.04, 'metal', GRIS);
  }
  caja(16.45, 16.75, 14.9, 16.5, 4.84, 4.97, 'metal', 0xdfe2e3);
  caja(17.27, 17.53, 14.6, 15.8, 4.84, 4.97, 'metal', 0xdfe2e3);
  caja(20.08, 20.32, 15.0, 16.75, 5.24, 5.37, 'metal', 0xe6e8e9);
  caja(16.6, 17.4, 14.8, 14.86, 4.97, 5.03, 'metal', GRIS);
  caja(16.6, 17.4, 15.6, 15.66, 4.97, 5.03, 'metal', GRIS);
  caja(18.2, 19.3, 15.2, 15.26, 5.57, 5.63, 'metal', GRIS);
}
