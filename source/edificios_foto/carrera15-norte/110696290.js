export const medidas = { ancho: 18.4, fondo: 35.7, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdde0, PANEL = 0xd3d4d9, GRIS = 0xa2a5ab, JUNTA = 0x6d7076;
  const ZOCALO = 0x9b9c9e, VID = 0x2b3634, MARCO = 0x70767a, PLATA = 0xd9dde2, AZUL = 0x10203f;
  const W = 18.4;

  // ---------- main volume ----------
  caja(0, 18.15, 0, 6.7, 1.3, 35.6, 'liso', BLANCO);

  // ---------- white portal frame ----------
  caja(0, 0.75, 0, 7.3, 0, 1.3, 'liso', BLANCO);
  caja(17.55, W, 0, 7.3, 0, 1.3, 'liso', BLANCO);
  caja(0.75, 17.55, 6.65, 7.3, 0, 0.6, 'liso', BLANCO);
  for (const y of [1.6, 3.2, 4.75, 6.3]) {
    pano('frente', 0, 0.75, y, y + 0.02, -0.012, 'liso', 0xaeb0b4);
    pano('frente', 17.55, W, y, y + 0.02, -0.012, 'liso', 0xaeb0b4);
  }
  for (let i = 1; i < 7; i++) {
    const x = 0.75 + i * 2.4;
    pano('frente', x - 0.01, x + 0.01, 6.65, 7.3, -0.012, 'liso', 0xaeb0b4);
  }

  // ---------- grey panelled band ----------
  caja(0.75, 17.55, 4.75, 6.65, 0.3, 1.3, 'liso', GRIS);
  for (let i = 1; i < 7; i++) {
    const x = 0.75 + i * 2.4;
    pano('frente', x - 0.015, x + 0.015, 4.75, 6.65, 0.285, 'liso', JUNTA);
  }
  pano('frente', 0.75, 17.55, 5.72, 5.75, 0.285, 'liso', JUNTA);

  // ---------- left shop window ----------
  caja(0.75, 6.0, 0, 0.45, 0.3, 1.3, 'concreto', ZOCALO);
  caja(0.75, 6.0, 0.45, 4.75, 0.65, 1.3, 'liso', 0x3a4142);
  ventana('frente', 0.75, 6.0, 0.45, 4.75, 0.65, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04, nx: 3, ny: 1});
  caja(1.75, 5.15, 3.4, 4.12, 0.36, 0.65, 'liso', 0xf2f3f4);
  aviso('frente', 1.75, 5.15, 3.4, 4.12, 0.345, 'Colwagen', {fondo: 0xf4f5f6, tinta: 0x15181c});
  for (let i = 0; i < 4; i++) {
    const x = 1.45 + i * 1.15;
    pano('frente', x, x + 0.12, 3.05, 3.23, 0.59, 'liso', 0xe8eaea);
  }

  // ---------- white entrance portal ----------
  caja(6.0, 6.8, 0, 4.75, 0.22, 1.3, 'liso', PANEL);
  caja(6.8, 10.4, 3.3, 4.75, 0.22, 1.3, 'liso', PANEL);
  caja(10.4, 12.3, 0, 4.75, 0.22, 1.3, 'liso', PANEL);
  pano('frente', 6.0, 6.8, 3.29, 3.31, 0.205, 'liso', 0x8d9096);
  pano('frente', 10.4, 12.3, 3.29, 3.31, 0.205, 'liso', 0x8d9096);
  pano('frente', 10.39, 10.41, 3.3, 4.75, 0.205, 'liso', 0x8d9096);

  // recessed glazed entrance
  caja(6.8, 10.4, 0, 0.45, 0.22, 1.3, 'concreto', ZOCALO);
  ventana('frente', 6.8, 7.75, 0.45, 3.3, 1.3, {vidrio: 0x35423f, marco: MARCO, grosor: 0.05});
  ventana('frente', 7.75, 9.5, 0.45, 3.3, 1.3, {vidrio: 0x141819, marco: 0xa9adb0, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 9.5, 10.4, 0.45, 3.3, 1.3, {vidrio: 0x2b3634, marco: MARCO, grosor: 0.05});
  pano('frente', 9.72, 10.18, 1.55, 1.95, 1.22, 'liso', 0xb9bebf);

  // three entrance steps
  caja(6.8, 12.2, 0, 0.45, -0.3, 0.22, 'concreto', 0xa3a4a6);
  caja(6.8, 12.2, 0, 0.3, -0.62, -0.3, 'concreto', 0xa3a4a6);
  caja(6.8, 12.2, 0, 0.15, -0.94, -0.62, 'concreto', 0xa3a4a6);

  // ---------- round VW logo ----------
  const cx = 11.35, cy = 4.05, N = 32;
  caja(cx - 0.36, cx + 0.36, cy - 0.36, cy + 0.36, 0.17, 0.22, 'liso', AZUL);
  const pt = (r, i, z) => {
    const a = i / N * Math.PI * 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
  };
  const disco = (r, z, mat, col) => {
    for (let i = 0; i < N; i += 2) cuad([cx, cy, z], pt(r, i, z), pt(r, i + 1, z), pt(r, i + 2, z), mat, col);
  };
  for (let i = 0; i < N; i++) cuad(pt(0.55, i, 0.22), pt(0.55, i + 1, 0.22), pt(0.55, i + 1, 0.16), pt(0.55, i, 0.16), 'metal', PLATA);
  disco(0.55, 0.16, 'liso', PLATA);
  disco(0.485, 0.148, 'liso', AZUL);
  const trazo = (ax, ay, bx, by) => {
    const h = 0.045, z = 0.135;
    cuad([cx + ax - h, cy + ay, z], [cx + ax + h, cy + ay, z], [cx + bx + h, cy + by, z], [cx + bx - h, cy + by, z], 'liso', 0xf0f2f5);
  };
  trazo(-0.19, 0.44, 0, 0.06);
  trazo(0.19, 0.44, 0, 0.06);
  trazo(-0.41, 0.23, -0.18, -0.44);
  trazo(-0.18, -0.44, 0, -0.03);
  trazo(0, -0.03, 0.18, -0.44);
  trazo(0.18, -0.44, 0.41, 0.23);

  // ---------- right shop window ----------
  caja(12.3, 17.55, 0, 0.45, 0.3, 1.3, 'concreto', ZOCALO);
  caja(12.3, 17.55, 0.45, 4.75, 0.65, 1.3, 'liso', 0x3a4142);
  ventana('frente', 12.3, 17.55, 0.45, 3.12, 0.65, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04, nx: 3, ny: 1});
  for (let i = 0; i < 4; i++) {
    const x = 12.95 + i * 1.2;
    pano('frente', x, x + 0.12, 2.9, 3.08, 0.59, 'liso', 0xe8eaea);
  }
  // blue promotional cubes seen at the right end of the window
  aviso('frente', 16.55, 17.35, 0.5, 1.05, 0.59, 'BLUE DAYS', {fondo: 0x2c5f86, tinta: 0xffffff});
  pano('frente', 16.55, 17.35, 1.08, 1.6, 0.59, 'liso', 0x4d9cc4);

  // T-Cross billboard
  caja(12.3, 17.55, 3.12, 4.75, 0.42, 0.65, 'liso', 0x17212b);
  pano('frente', 14.7, 17.55, 3.75, 4.75, 0.405, 'liso', 0x35442f);
  pano('frente', 14.7, 17.55, 3.12, 3.8, 0.4, 'liso', 0x6f8f35);
  for (let i = 0; i < 6; i++) {
    const x = 14.75 + i * 0.47;
    cuad([x, 3.8, 0.396], [x + 0.44, 3.8, 0.396], [x + 0.34, 4.35 + (i % 3) * 0.13, 0.396], [x + 0.1, 4.42 + (i % 2) * 0.15, 0.396], 'liso', i % 2 ? 0x24331f : 0x2c3b25);
  }
  cuad([14.7, 3.12, 0.392], [14.98, 3.12, 0.392], [14.7, 4.75, 0.392], [14.68, 4.75, 0.392], 'liso', 0x17212b);
  aviso('frente', 12.45, 13.6, 4.45, 4.64, 0.4, 'Volkswagen', {fondo: 0x17212b, tinta: 0xe4e8ec});
  aviso('frente', 12.45, 14.3, 4.08, 4.45, 0.4, 'T-Cross', {fondo: 0x17212b, tinta: 0xffffff});
  aviso('frente', 12.45, 14.6, 3.87, 4.06, 0.4, '¡El SUVW que lo tiene todo!', {fondo: 0x17212b, tinta: 0xffffff});
  aviso('frente', 12.45, 14.6, 3.38, 3.8, 0.4, 'Estrena hoy y empieza a pagar en 2026*', {fondo: 0x7cc6e2, tinta: 0x14283a});
  // car printed on the billboard
  const auto = (p, col, z) => cuad([p[0], p[1], z], [p[2], p[3], z], [p[4], p[5], z], [p[6], p[7], z], 'liso', col);
  auto([15.0, 3.68, 16.95, 3.68, 16.9, 4.12, 15.05, 4.15], 0x24365c, 0.384);
  auto([15.08, 4.13, 16.6, 4.12, 16.2, 4.48, 15.25, 4.48], 0x1c2a48, 0.384);
  auto([15.2, 4.16, 15.65, 4.16, 15.65, 4.42, 15.32, 4.42], 0x5b6c7c, 0.378);
  auto([15.72, 4.16, 16.42, 4.16, 16.14, 4.42, 15.72, 4.42], 0x6d7f8f, 0.378);
  auto([16.0, 3.93, 16.88, 3.93, 16.86, 4.01, 16.0, 4.01], 0xdfe6ea, 0.378);
  auto([16.05, 3.7, 16.88, 3.7, 16.85, 3.83, 16.05, 3.83], 0x11161d, 0.378);
  for (const x of [15.27, 15.88]) {
    auto([x - 0.09, 3.56, x + 0.09, 3.56, x + 0.15, 3.72, x - 0.15, 3.72], 0x0d0f12, 0.374);
    auto([x - 0.15, 3.72, x + 0.15, 3.72, x + 0.09, 3.88, x - 0.09, 3.88], 0x0d0f12, 0.374);
    auto([x - 0.06, 3.66, x + 0.06, 3.66, x + 0.06, 3.78, x - 0.06, 3.78], 0xa9b0b6, 0.37);
  }
  for (let i = 0; i < 4; i++) pano('frente', 16.2 + i * 0.22, 16.33 + i * 0.22, 3.22, 3.34, 0.39, 'liso', 0xf0f3ee);

  // ---------- right side: glazed return, then plain wall ----------
  pano('der', 1.3, 5.5, 4.75, 6.65, 18.165, 'liso', GRIS);
  pano('der', 1.3, 5.5, 5.72, 5.75, 18.18, 'liso', JUNTA);
  pano('der', 3.38, 3.41, 4.75, 6.65, 18.18, 'liso', JUNTA);
  caja(18.15, 18.3, 0, 0.45, 1.3, 5.5, 'concreto', ZOCALO);
  ventana('der', 1.35, 5.45, 0.45, 4.75, 18.15, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  for (const z of [5.5, 12.8, 20.1, 27.4, 34.9]) caja(18.15, W, 0, 6.65, z, z + 0.7, 'liso', BLANCO);
  for (const z of [6.2, 13.5, 20.8, 28.1]) {
    const f = z < 28 ? z + 6.6 : 34.9;
    pano('der', z, f, 0, 0.45, 18.17, 'concreto', ZOCALO);
    pano('der', z, f, 4.74, 4.77, 18.17, 'liso', 0xaeb0b4);
    ventana('der', z + 0.8, f - 0.8, 5.1, 6.1, 18.15, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }

  // ---------- parapets ----------
  caja(17.9, W, 6.65, 7.3, 1.3, 35.7, 'liso', BLANCO);
  caja(0, 0.3, 6.65, 7.3, 1.3, 35.7, 'liso', BLANCO);
  caja(0.3, 17.9, 6.65, 7.3, 35.4, 35.7, 'liso', BLANCO);

  // ---------- back ----------
  pano('fondo', 0, 18.15, 0, 0.45, 35.615, 'concreto', ZOCALO);
  for (const x of [1.2, 4.8, 12.0, 15.0]) {
    ventana('fondo', x, x + 2.2, 3.4, 4.9, 35.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', 7.6, 11.2, 0, 3.4, 35.63, 'metal', 0x858a8f);
  for (let i = 1; i < 9; i++) pano('fondo', 7.6, 11.2, i * 0.38, i * 0.38 + 0.025, 35.645, 'liso', 0x5f6469);

  // ---------- roof ----------
  techo(0.3, 17.9, 0.6, 35.4, 6.72, 'concreto', 0x8e8f8e);
  for (let i = 0; i < 4; i++) {
    const z = 9 + i * 6;
    for (const x of [3.2, 11.2]) {
      caja(x, x + 3.6, 6.7, 6.95, z, z + 1.4, 'metal', 0xa7abad);
      techo(x + 0.12, x + 3.48, z + 0.12, z + 1.28, 6.97, 'vidrio', 0x6f868d);
    }
  }
  caja(8.0, 9.8, 6.7, 7.9, 18, 19.6, 'metal', 0xb0b3b4);
  caja(8.1, 9.7, 6.7, 7.7, 23.5, 25, 'metal', 0xa6aaac);
  techo(8.25, 9.55, 18.25, 19.35, 7.92, 'liso', 0x4c5052);
  caja(12.0, 12.05, 6.7, 7.75, 0.75, 0.8, 'metal', 0x35383b);
  caja(14.6, 16.8, 6.7, 8.1, 31, 33.6, 'liso', 0xc4c5c7);
}
