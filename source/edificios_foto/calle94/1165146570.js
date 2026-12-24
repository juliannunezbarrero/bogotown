export const medidas = { ancho: 19.1, fondo: 33.0, alto: 19.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x7c4a40, NAR = 0xa9613f, PB = 0x9a5638, BLA = 0xd9dbdd, LOSA = 0xc8c6c1;
  const VID = 0x39434b, MAR = 0x4a4541, PIZ = 0x4b5057, CUB = 0x8b8781, VER = 0x56702f, VER2 = 0x86953a;
  const N = 1.9; // entrance level above the sidewalk

  // ---------- MAIN VOLUMES ----------
  caja(2.7, 16.9, 0, 4.5, 1.8, 30.4, 'ladrillo', PB);
  caja(2.7, 16.9, 4.5, 16.5, 0.5, 10, 'ladrillo', NAR);
  caja(2.7, 16.9, 4.5, 17.0, 10, 30.4, 'ladrillo', NAR);
  techo(2.9, 16.7, 0.6, 10, 16.52, 'concreto', CUB);
  // full-height brick pier on the right
  caja(16.9, 19.05, 0, 17.0, 2.0, 7.0, 'ladrillo', OSC);
  caja(16.9, 19.08, 17.0, 17.1, 2.0, 7.0, 'concreto', 0x8a6a5c);
  // low left wing with terrace, and low rear extension
  caja(0, 2.7, 0, 5.5, 2.05, 32.9, 'ladrillo', PB);
  caja(2.7, 5.15, 0, 5.5, 30.4, 32.9, 'ladrillo', PB);
  techo(0.2, 2.7, 2.25, 32.7, 5.52, 'concreto', CUB);
  techo(2.7, 4.95, 30.4, 32.7, 5.52, 'concreto', CUB);
  caja(0, 2.7, 5.5, 6.2, 2.05, 2.25, 'ladrillo', OSC);
  caja(0, 0.2, 5.5, 6.2, 2.25, 32.7, 'ladrillo', PB);
  caja(0, 5.15, 5.5, 6.2, 32.7, 32.9, 'ladrillo', PB);
  caja(4.95, 5.15, 5.5, 6.2, 30.4, 32.7, 'ladrillo', PB);
  caja(0, 2.7, 6.2, 6.28, 2.03, 2.28, 'concreto', 0x9b8a7d);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  // thin white slab over the ground floor
  caja(2.45, 17.1, 4.5, 4.7, -0.4, 2.0, 'liso', LOSA);
  caja(16.9, 19.05, 4.5, 4.7, 1.65, 2.0, 'liso', LOSA);
  // blind brick strip on the left
  caja(2.7, 5.3, 4.7, 17.2, 0, 0.5, 'ladrillo', OSC);
  pano('izq', 0, 0.5, 4.7, 17.2, 2.69, 'ladrillo', NAR);
  // second floor brick apron
  caja(5.3, 16.9, 4.7, 6.2, 0, 0.5, 'ladrillo', OSC);
  // between 2nd and 3rd floors: projecting brick box on the left, white panel on the right
  caja(5.3, 10.6, 7.8, 8.95, -0.3, 0.5, 'ladrillo', OSC);
  caja(5.3, 10.6, 7.7, 7.8, -0.34, 0.5, 'liso', BLA);
  caja(10.6, 16.9, 7.7, 8.95, 0.12, 0.5, 'liso', BLA);
  // between 3rd and 4th floors: brick
  caja(5.3, 16.9, 10.55, 11.7, 0, 0.5, 'ladrillo', OSC);
  caja(5.3, 16.9, 10.45, 10.55, -0.04, 0.5, 'liso', BLA);
  // between 4th and 5th floors: white
  caja(5.3, 16.9, 13.2, 14.45, 0.12, 0.5, 'liso', BLA);
  // top brick band
  caja(5.3, 16.9, 16.1, 17.2, 0, 0.6, 'ladrillo', OSC);
  caja(5.3, 16.95, 15.95, 16.1, -0.1, 0.5, 'liso', BLA);
  caja(2.68, 16.93, 17.2, 17.27, -0.03, 0.63, 'concreto', 0x8a6a5c);

  // ribbon windows
  for (let i = 0; i < 4; i++) {
    const y0 = 6.2 + 2.75 * i, y1 = y0 + 1.5;
    ventana('frente', 5.32, 6.5, y0, y1, 0.5, {vidrio: VID, marco: MAR});
    ventana('frente', 6.7, 10.3, y0, y1, 0.5, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 10.5, 16.85, y0, y1, 0.5, {vidrio: VID, marco: MAR, nx: 4});
    caja(6.5, 6.7, y0, y1, 0.3, 0.5, 'liso', BLA);
    caja(10.3, 10.5, y0, y1, 0.3, 0.5, 'liso', BLA);
    // glass turning the right corner
    ventana('der', 0.55, 1.95, y0, y1, 16.9, {vidrio: VID, marco: MAR});
    caja(5.3, 16.9, y0, y0 + 0.05, -0.03, 0.5, 'concreto', 0x7a5a4e);
  }
  // front roof parapets
  caja(2.7, 2.9, 16.5, 17.2, 0.5, 10, 'ladrillo', NAR);
  caja(16.7, 16.9, 16.5, 17.2, 0.6, 10, 'ladrillo', NAR);

  // ---------- GROUND FLOOR ----------
  // glazed entrance
  ventana('frente', 4.9, 6.2, N, 4.45, 1.8, {vidrio: 0x47524f, marco: 0x6e6a62, nx: 2});
  ventana('frente', 6.55, 8.75, N, 4.45, 1.8, {vidrio: 0x5a6a65, marco: 0x9a9c98, nx: 2});
  caja(6.2, 6.55, N, 4.5, 1.5, 1.8, 'liso', 0x5a3021);
  caja(6.55, 8.75, 3.3, 3.37, 1.71, 1.8, 'metal', 0xb9bdbb);
  caja(5.25, 6.1, 3.2, 3.27, 1.71, 1.8, 'metal', 0xb08a58);
  caja(7.5, 7.54, 2.4, 3.2, 1.68, 1.8, 'metal', 0xd0d2d2);
  caja(7.76, 7.8, 2.4, 3.2, 1.68, 1.8, 'metal', 0xd0d2d2);
  // lettering and intercom
  aviso('frente', 3.0, 4.55, 3.95, 4.25, 1.77, 'EDIFICIO', {fondo: PB, tinta: 0x2a1c18});
  aviso('frente', 2.85, 4.75, 3.5, 3.9, 1.77, 'CORONADO', {fondo: PB, tinta: 0x2a1c18});
  aviso('frente', 9.1, 10.4, 3.85, 4.2, 1.77, 'CALLE 94', {fondo: PB, tinta: 0x2a1c18});
  caja(4.5, 4.78, 3.0, 3.35, 1.74, 1.8, 'metal', 0x25282a);
  // street plate on the brick apron
  aviso('frente', 2.8, 3.5, 4.85, 5.15, -0.02, 'CL 94', {fondo: 0x1f6b4a, tinta: 0xffffff});
  // windows to the right of the entrance
  ventana('frente', 10.7, 13.2, 2.85, 4.4, 1.8, {vidrio: VID, marco: MAR, nx: 2});
  caja(13.2, 13.4, 2.85, 4.45, 1.7, 1.8, 'liso', BLA);
  ventana('frente', 13.4, 15.6, 2.85, 4.4, 1.8, {vidrio: VID, marco: MAR});
  for (let i = 0; i < 9; i++) {
    const x = 13.62 + i * 0.22;
    pano('frente', x, x + 0.03, 2.95, 4.1, 1.72, 'metal', 0xe4e4e0);
  }
  for (let j = 0; j < 4; j++) {
    pano('frente', 13.55, 15.5, 2.95 + j * 0.37, 2.98 + j * 0.37, 1.715, 'metal', 0xe4e4e0);
  }
  caja(10.6, 15.7, 2.75, 2.85, 1.7, 1.8, 'ladrillo', OSC);
  // basement garage gate
  pano('frente', 13.1, 15.8, 0, 1.75, 1.78, 'metal', 0x17191a);
  caja(12.95, 15.95, 1.75, 1.88, 1.6, 1.8, 'concreto', LOSA);
  for (let i = 0; i < 13; i++) {
    const x = 13.15 + i * 0.215;
    pano('frente', x, x + 0.04, 0, 1.75, 1.75, 'metal', 0x3a3d3f);
  }
  caja(15.95, 16.9, 0, 4.5, 1.5, 1.8, 'ladrillo', OSC);
  // left wing window
  ventana('frente', 0.5, 2.3, 2.9, 4.4, 2.05, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- STAIRS AND PLANTERS ----------
  const nP = 12, h = N / nP, d = 0.25;
  for (let i = 0; i < nP; i++) {
    const z0 = -1.5 + i * d, y1 = h * (i + 1);
    caja(4.4, 9.4, 0, y1, z0, 1.8, 'concreto', PIZ);
    pano('frente', 4.4, 9.4, y1 - 0.035, y1 - 0.005, z0 - 0.004, 'liso', 0x7d838a);
  }
  // central handrail
  for (let k = 0; k < 4; k++) {
    const r = 0.95 - k * 0.2;
    cuad([6.9, h + r, -1.4], [6.9, N + r, 1.35], [6.9, N + r + 0.05, 1.35], [6.9, h + r + 0.05, -1.4], 'metal', 0xb4b8ba);
    cuad([6.87, h + r + 0.05, -1.4], [6.93, h + r + 0.05, -1.4], [6.93, N + r + 0.05, 1.35], [6.87, N + r + 0.05, 1.35], 'metal', 0xc4c8ca);
  }
  for (let i = 0; i < nP; i += 2) {
    const z = -1.42 + i * d, y = h * (i + 1);
    caja(6.88, 6.92, y, y + 0.96, z, z + 0.04, 'metal', 0xb4b8ba);
  }
  caja(6.88, 6.92, N, N + 0.98, 1.32, 1.36, 'metal', 0xb4b8ba);
  // planters: vertical front, top sloping up to the building
  const jard = [[2.72, 4.4], [9.4, 12.3]];
  for (let k = 0; k < 2; k++) {
    const a = jard[k][0], b = jard[k][1];
    caja(a, b, 0, 1.2, -1.5, 1.8, 'ladrillo', 0x8d5040);
    cuad([a, 1.2, -1.0], [a, 1.2, 1.8], [a, 2.35, 1.8], [a, 1.25, -1.0], 'ladrillo', 0x8d5040);
    cuad([b, 1.2, -1.0], [b, 1.2, 1.8], [b, 2.35, 1.8], [b, 1.25, -1.0], 'ladrillo', 0x8d5040);
    inclinado(a, b, 1.22, -1.0, 2.33, 1.8, 'liso', VER);
    caja(a, b, 1.2, 1.27, -1.5, -1.3, 'ladrillo', OSC);
    caja(a + 0.25, b - 0.25, 1.2, 1.75, -1.2, -0.45, 'liso', VER2);
    caja(a + 0.35, b - 0.55, 1.5, 2.2, -0.2, 0.55, 'liso', VER);
  }

  // ---------- LEFT SIDE ----------
  const xi = 2.7;
  // white vertical strips
  caja(xi - 0.05, xi, 5.5, 17.0, 8.5, 9.5, 'liso', BLA);
  caja(xi - 0.05, xi, 5.5, 17.0, 17.6, 18.2, 'liso', BLA);
  caja(xi - 0.05, xi, 5.5, 17.0, 19.4, 20.0, 'liso', BLA);
  // vertical joint
  caja(xi - 0.04, xi, 5.5, 17.0, 12.1, 12.2, 'ladrillo', OSC);
  for (let i = 0; i < 3; i++) {
    const y = 9.15 + 2.75 * i;
    const m = i === 0 ? 0xc9ccce : MAR;
    ventana('izq', 7.5, 8.5, y, y + 0.95, xi, {vidrio: VID, marco: m});
    ventana('izq', 9.5, 11.6, y, y + 0.95, xi, {vidrio: VID, marco: m, nx: 2});
    ventana('izq', 13.0, 16.6, y, y + 0.95, xi, {vidrio: VID, marco: MAR, nx: 3});
    ventana('izq', 18.25, 18.85, y - 0.2, y + 0.55, xi, {vidrio: VID, marco: MAR});
    ventana('izq', 20.05, 20.65, y - 0.2, y + 0.55, xi, {vidrio: VID, marco: MAR});
    ventana('izq', 23.5, 25.2, y, y + 1.2, xi, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 27.0, 28.7, y, y + 1.2, xi, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 4; i++) {
    const y = 6.3 + 2.75 * i;
    ventana('der', 9.5, 11.3, y, y + 1.2, 16.9, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 14.0, 17.0, y, y + 1.2, 16.9, {vidrio: VID, marco: MAR, nx: 3});
    ventana('der', 20.0, 20.8, y + 0.3, y + 1.1, 16.9, {vidrio: VID, marco: MAR});
    ventana('der', 24.0, 27.0, y, y + 1.2, 16.9, {vidrio: VID, marco: MAR, nx: 3});
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    const y = 6.2 + 2.75 * i;
    ventana('fondo', 3.4, 6.6, y, y + 1.5, 30.4, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 8.0, 11.4, y, y + 1.5, 30.4, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 12.8, 16.2, y, y + 1.5, 30.4, {vidrio: VID, marco: MAR, nx: 3});
    caja(2.7, 16.9, y - 0.85, y - 0.7, 30.4, 30.44, 'concreto', LOSA);
  }
  ventana('fondo', 6.5, 10.5, 2.0, 4.2, 30.4, {vidrio: VID, marco: MAR, nx: 4});
  ventana('fondo', 12.0, 16.0, 2.0, 4.2, 30.4, {vidrio: VID, marco: MAR, nx: 4});

  // ---------- SLOPED REAR ROOFS (gabled silhouette) ----------
  const perfil = [[10, 17.2], [13.2, 19.2], [18.8, 17.7], [21.6, 19.2], [30.4, 17.3]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const za = perfil[i][0], ya = perfil[i][1], zb = perfil[i + 1][0], yb = perfil[i + 1][1];
    cuad([2.7, 16.95, za], [2.7, 16.95, zb], [2.7, yb, zb], [2.7, ya, za], 'ladrillo', NAR);
    cuad([16.9, 16.95, za], [16.9, 16.95, zb], [16.9, yb, zb], [16.9, ya, za], 'ladrillo', NAR);
    cuad([2.7, ya, za], [16.9, ya, za], [16.9, yb, zb], [2.7, yb, zb], 'concreto', 0x8a5a48);
    // coping following the slope on the left side
    cuad([2.66, ya - 0.12, za], [2.66, yb - 0.12, zb], [2.66, yb + 0.02, zb], [2.66, ya + 0.02, za], 'concreto', 0x7a5548);
    cuad([2.66, ya + 0.02, za], [2.66, yb + 0.02, zb], [2.9, yb + 0.02, zb], [2.9, ya + 0.02, za], 'concreto', 0x7a5548);
  }
  pano('frente', 2.7, 16.9, 16.5, 17.2, 10, 'ladrillo', NAR);
  pano('fondo', 2.7, 16.9, 16.95, 17.3, 30.4, 'ladrillo', NAR);
}
