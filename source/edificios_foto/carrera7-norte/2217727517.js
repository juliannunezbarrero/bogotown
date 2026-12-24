export const medidas = { ancho: 8.7, fondo: 9.3, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RAW = 0xb0714f, VEN = 0x8a6c60, CON = 0x9c9389, BLA = 0xe4e4e0, MAR = 0xe9e9e4, VID = 0x59656b;
  const L = 0.1, R = 8.6, B = 9.2;

  // ---- main volumes ----
  caja(L, R, 0, 2.6, 0.5, B, 'ladrillo', RAW);
  caja(L, R, 2.6, 5.3, 0.12, B, 'ladrillo', RAW);
  // veneer brick on the main facade
  caja(L, R, 0, 2.6, 0.42, 0.5, 'ladrillo', VEN);
  caja(L, R, 2.6, 5.85, 0, 0.14, 'ladrillo', VEN);
  // white plinth and slab bands
  caja(L, R, 0, 0.35, 0.38, 0.44, 'liso', BLA);
  caja(L, R, 2.58, 2.82, -0.18, 0.5, 'liso', BLA);
  caja(L, R, 4.98, 5.16, -0.18, 0.05, 'liso', BLA);
  // parapet coping
  caja(L, R, 5.85, 5.9, -0.03, 0.18, 'concreto', 0x8b827a);

  // ---- terrace and parapets ----
  techo(L, R, 0.14, B, 5.32, 'concreto', 0x8f8a83);
  caja(L, L + 0.15, 5.3, 5.85, 0.14, 3.7, 'ladrillo', RAW);
  caja(R - 0.15, R, 5.3, 5.85, 0.14, B, 'ladrillo', RAW);
  caja(3.7, R - 0.15, 5.3, 5.85, B - 0.15, B, 'ladrillo', RAW);
  // unfinished raised brickwork at the rear right
  caja(5.6, 7.3, 5.3, 6.5, 7.4, 7.55, 'ladrillo', RAW);
  caja(7.3, R, 5.3, 6.95, 7.4, 7.55, 'ladrillo', RAW);
  caja(R - 0.15, R, 5.85, 6.8, 7.55, B, 'ladrillo', RAW);
  caja(6.5, 6.75, 5.3, 6.9, 7.36, 7.6, 'concreto', CON);

  // ---- third-storey block, rear left ----
  const TX = 3.7, TZ = 3.7;
  caja(L, TX, 5.3, 7.6, TZ, B, 'ladrillo', RAW);
  cuad([L, 7.6, TZ], [L, 7.6, B], [L, 7.95, B], [L, 7.68, TZ], 'ladrillo', RAW);
  cuad([TX, 7.6, TZ], [TX, 7.6, B], [TX, 7.95, B], [TX, 7.68, TZ], 'ladrillo', RAW);
  cuad([L, 7.6, B], [TX, 7.6, B], [TX, 7.95, B], [L, 7.95, B], 'ladrillo', RAW);
  cuad([L, 7.6, TZ], [TX, 7.6, TZ], [TX, 7.68, TZ], [L, 7.68, TZ], 'ladrillo', RAW);
  // thin sloping roof with front and side eaves
  const rx0 = 0.02, rx1 = 3.95, rz0 = 3.4, rz1 = 9.28, ya = 7.67, yb = 7.96, g = 0.09;
  cuad([rx0, ya + g, rz0], [rx1, ya + g, rz0], [rx1, yb + g, rz1], [rx0, yb + g, rz1], 'concreto', 0x77706a);
  cuad([rx0, ya, rz0], [rx1, ya, rz0], [rx1, yb, rz1], [rx0, yb, rz1], 'concreto', 0x665f59);
  cuad([rx0, ya, rz0], [rx1, ya, rz0], [rx1, ya + g, rz0], [rx0, ya + g, rz0], 'concreto', 0x6a625b);
  cuad([rx0, yb, rz1], [rx1, yb, rz1], [rx1, yb + g, rz1], [rx0, yb + g, rz1], 'concreto', 0x6a625b);
  for (const x of [rx0, rx1])
    cuad([x, ya, rz0], [x, yb, rz1], [x, yb + g, rz1], [x, ya + g, rz0], 'concreto', 0x6a625b);
  // door and window to the terrace
  pano('der', 4.5, 5.35, 5.32, 7.3, TX + 0.02, 'metal', 0x8d9290);
  ventana('der', 6.2, 7.6, 6.2, 7.3, TX, {vidrio: VID, marco: MAR, nx: 2});

  // round water tank on the roof
  const tx = 2.3, tz = 5, tr = 0.55, N = 12, t0 = 7.7, t1 = 8.4;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = tx + tr * Math.cos(a), az = tz + tr * Math.sin(a);
    const bx = tx + tr * Math.cos(b), bz = tz + tr * Math.sin(b);
    cuad([ax, t0, az], [bx, t0, bz], [bx, t1, bz], [ax, t1, az], 'concreto', 0xa58b70);
    cuad([ax, t1, az], [bx, t1, bz], [tx, t1 + 0.12, tz], [tx, t1 + 0.12, tz], 'concreto', 0x95806a);
  }
  // TV antenna on the terrace, fixed to the block
  caja(1.98, 2.02, 5.3, 10.2, 3.34, 3.38, 'metal', 0x77777a);
  caja(1.98, 2.02, 7.3, 7.35, 3.34, 3.72, 'metal', 0x77777a);
  caja(1.35, 2.65, 9.1, 9.13, 3.34, 3.37, 'metal', 0x77777a);
  for (let i = 0; i < 5; i++)
    caja(1.4 + i * 0.29, 1.43 + i * 0.29, 9.1, 9.13, 3.02, 3.7, 'metal', 0x77777a);

  // ---- main facade: upper floor ----
  ventana('frente', 1.33, 3.65, 3.4, 4.8, 0, {vidrio: VID, marco: MAR, nx: 4});
  ventana('frente', 4.7, 5.2, 3.5, 4.65, 0, {vidrio: 0x9aa09e, marco: MAR});
  ventana('frente', 5.2, 7.2, 3.4, 4.8, 0, {vidrio: 0x7c8b9b, marco: MAR, nx: 4});
  ventana('frente', 7.2, 7.75, 3.5, 4.65, 0, {vidrio: VID, marco: MAR});
  caja(1.25, 3.73, 3.32, 3.4, -0.09, 0.02, 'concreto', 0xb9b2a8);
  caja(4.62, 7.83, 3.32, 3.4, -0.09, 0.02, 'concreto', 0xb9b2a8);
  // security bars on the first window
  for (let i = 1; i < 12; i++) {
    const x = 1.33 + i * 2.32 / 12;
    caja(x - 0.01, x + 0.01, 3.4, 4.8, -0.08, -0.05, 'metal', MAR);
  }

  // ---- main facade: ground floor (recessed) ----
  const P = 0.42;
  const reja = (a, b, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const x = a + i * (b - a) / n;
      caja(x - 0.012, x + 0.012, y0, y1, P - 0.1, P - 0.06, 'metal', MAR);
    }
    for (const y of [y0, (y0 + y1) / 2, y1])
      caja(a, b, y - 0.015, y + 0.015, P - 0.1, P - 0.03, 'metal', MAR);
  };
  ventana('frente', 0.35, 2.3, 0.95, 2.3, P, {vidrio: VID, marco: MAR, nx: 4});
  reja(0.35, 2.3, 0.95, 2.3, 13);
  ventana('frente', 5.55, 7.65, 0.95, 2.3, P, {vidrio: VID, marco: MAR, nx: 4});
  reja(5.55, 7.65, 0.95, 2.3, 13);
  // two white metal doors with glazed, barred upper panels
  for (const [a, b] of [[2.9, 3.78], [4.05, 4.93]]) {
    caja(a, b, 0, 2.25, P - 0.07, P + 0.02, 'metal', MAR);
    ventana('frente', a + 0.12, b - 0.12, 0.95, 2.1, P - 0.07, {vidrio: 0x4b5458, marco: 0xd9dad6, grosor: 0.05, saliente: 0.03, nx: 3, ny: 3});
    pano('frente', a + 0.14, b - 0.14, 0.18, 0.82, P - 0.08, 'liso', 0xcfd1ce);
    caja(a - 0.05, b + 0.05, 0, 0.1, P - 0.22, P, 'concreto', 0xa9a39a);
  }
  // utility meter box
  caja(2.48, 2.76, 0.55, 0.95, P - 0.09, P, 'liso', 0xdedbd2);

  // ---- left side: raw brick with concrete frame ----
  for (const [z, w, h] of [[0.75, 0.22, 5.85], [3.0, 0.25, 5.95], [5.5, 0.28, 7.75], [8.9, 0.3, 7.85]])
    caja(0.05, L + 0.02, 2.75, h, z - w / 2, z + w / 2, 'concreto', CON);
  caja(0.06, L + 0.02, 5.1, 5.32, 0.14, B, 'concreto', 0xa48b79);
  caja(0.06, L + 0.02, 2.62, 2.8, 0.5, B, 'concreto', CON);
  // faded render patch, small opening
  pano('izq', 1.15, 2.7, 3.3, 5.0, 0.085, 'concreto', 0xad8c7c);
  pano('izq', 5.75, 6.05, 4.65, 4.95, 0.085, 'liso', 0x3b302b);
  // white painted base
  caja(0.06, L + 0.02, 0, 1.4, 0.42, B, 'liso', 0xd3d7da);
  // dark mural strip
  caja(0.05, L + 0.02, 1.4, 2.66, 0.5, 8.1, 'liso', 0x34383b);
  aviso('izq', 5.7, 8.05, 1.44, 2.62, 0.035, 'WSK', {fondo: 0x8c86a8, tinta: 0x29263a});
  aviso('izq', 3.35, 5.65, 1.44, 2.62, 0.035, 'OETE', {fondo: 0x9db8a4, tinta: 0x1f2b27});
  aviso('izq', 1.6, 3.3, 1.75, 2.62, 0.035, 'HERA', {fondo: 0xd5b5b3, tinta: 0xb03a43});
  aviso('izq', 0.65, 1.55, 1.95, 2.6, 0.035, 'SKR', {fondo: 0x8b98a6, tinta: 0x2c343d});
  // lower graffiti
  aviso('izq', 4.6, 7.0, 0.25, 1.25, 0.045, 'BUTER', {fondo: 0xd3d7da, tinta: 0x24272f});
  aviso('izq', 1.9, 4.1, 0.3, 1.2, 0.045, 'NEZK', {fondo: 0xd3d7da, tinta: 0x2d3450});
  aviso('izq', 7.4, 8.9, 0.2, 1.3, 0.045, 'RA', {fondo: 0xc3c5c6, tinta: 0x77777c});

  // ---- right side: plain party wall with concrete frame ----
  for (const z of [0.75, 3.2, 6.1, 8.95])
    caja(R - 0.02, R + 0.04, 0, 5.85, z - 0.13, z + 0.13, 'concreto', CON);
  caja(R - 0.02, R + 0.03, 2.6, 2.82, 0.5, B, 'concreto', CON);
  caja(R - 0.02, R + 0.03, 5.1, 5.32, 0.14, B, 'concreto', CON);

  // ---- back: green upper floor with white windows ----
  caja(0.35, R - 0.1, 2.85, 5.6, B - 0.02, B + 0.05, 'liso', 0x5f8055);
  caja(L, R, 2.62, 2.85, B - 0.02, B + 0.07, 'concreto', CON);
  for (const [a, b] of [[0.9, 3.3], [4.9, 7.5]])
    ventana('fondo', a, b, 3.5, 4.8, B + 0.03, {vidrio: 0x7d8a90, marco: MAR, nx: 4});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, B, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 5.6, 7.4, 1.0, 2.2, B, {vidrio: VID, marco: MAR, nx: 3});
  pano('fondo', 3.8, 4.75, 0, 2.15, B + 0.03, 'metal', 0xb9bcb8);
  ventana('fondo', 1.2, 2.7, 6.1, 7.2, B, {vidrio: VID, marco: MAR, nx: 2});
}
