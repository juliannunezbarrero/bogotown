export const medidas = { ancho: 11.4, fondo: 34.0, alto: 29.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x9a5a42, GR = 0x5f5f61, GR2 = 0x47474a, MARCO = 0xc9cdce;
  const OSC = 0x2b2d31, VID = 0x3f5a70, VOSC = 0x2c3a45, CLARO = 0x9cc3cc, LOSA = 0x85827c;
  const Y0 = 3.4, H = 3.1, SP = 1.15, N = 7, YT = Y0 + N * H; // YT = 25.1
  const vidrios = [VOSC, 0x33444f, 0x3a4c57, 0x4b6673, CLARO, 0x5b86a6, 0x446f9c];

  // ---------- main volumes ----------
  caja(0.4, 10.8, Y0, 25.3, 0.2, 12.9, 'ladrillo', BR);
  caja(0.4, 9.4, 0, Y0, 2.0, 12.9, 'ladrillo', BR2);
  caja(0.4, 10.3, 0, 26.3, 12.9, 17.0, 'ladrillo', BR);
  caja(0.4, 10.95, 0, 25.3, 17.0, 33.5, 'ladrillo', BR);
  // soffit over the recessed ground floor
  cuad([0.4, 3.39, 0], [11, 3.39, 0], [11, 3.39, 12.9], [0.4, 3.39, 12.9], 'liso', 0x8b8780);

  // ---------- front brick corner pier ----------
  caja(0, 2.4, 0, 29.1, 0, 2.8, 'ladrillo', BR);
  caja(0, 2.4, 29.1, 29.2, 0, 2.8, 'concreto', 0x8a5844);

  // ---------- front and right glazed corner ----------
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H, top = k === N ? y + 1.0 : y + SP;
    caja(2.4, 11.0, y, top, 0, 0.2, 'concreto', GR);
    caja(10.8, 11.0, y, top, 0.2, 10.5, 'concreto', GR);
    for (let i = 1; i < 10; i++) {
      const x = 2.4 + i * 0.86;
      pano('frente', x - 0.015, x + 0.015, y, top, -0.01, 'liso', GR2);
    }
    for (let i = 1; i < 10; i++) {
      const z = i * 1.05;
      pano('der', z - 0.015, z + 0.015, y, top, 11.01, 'liso', GR2);
    }
    if (k < N) {
      const a = y + SP, b = y + H, t = a + 0.72, c = vidrios[k];
      ventana('frente', 2.4, 10.8, a, b, 0.2, {vidrio: c, marco: MARCO, nx: 9, ny: 1, grosor: 0.06});
      caja(2.4, 10.8, t, t + 0.06, 0.12, 0.2, 'metal', MARCO);
      ventana('der', 0.2, 10.5, a, b, 10.8, {vidrio: c, marco: MARCO, nx: 10, ny: 1, grosor: 0.06});
      caja(10.8, 10.88, t, t + 0.06, 0.2, 10.5, 'metal', MARCO);
    }
  }

  // ---------- recessed ground floor ----------
  ventana('frente', 2.6, 6.2, 0.5, 3.1, 2.0, {vidrio: VOSC, marco: OSC, nx: 4, ny: 2});
  ventana('frente', 6.9, 8.9, 0.05, 2.6, 2.0, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 7.0, 8.8, 2.72, 3.2, 1.94, 'ROGRI', {fondo: 0x3a3532, tinta: 0xe9e4d8});
  ventana('der', 3.0, 9.8, 0.5, 3.0, 9.4, {vidrio: VOSC, marco: OSC, nx: 6, ny: 2});
  // cross-shaped columns, nearly round when seen from the street
  for (const z of [1.1, 6.0]) {
    caja(9.75, 10.45, 0, Y0, z - 0.2, z + 0.2, 'concreto', GR);
    caja(9.9, 10.3, 0, Y0, z - 0.35, z + 0.35, 'concreto', GR);
  }
  // basement-level slit window in the brick pier
  ventana('frente', 0.4, 2.1, 2.55, 3.1, 0, {vidrio: VOSC, marco: OSC, nx: 3, ny: 1, saliente: 0.04});

  // ---------- terrace floor and brick roof frame ----------
  caja(1.3, 9.3, 25.3, 27.6, 1.9, 12.9, 'ladrillo', BR2);
  ventana('frente', 2.6, 5.8, 25.5, 27.4, 1.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 6.7, 9.1, 25.5, 27.4, 1.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 2.3, 10.2, 25.5, 27.4, 9.3, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});
  ventana('izq', 3.1, 9.6, 26.3, 27.4, 1.3, {vidrio: VOSC, marco: OSC, nx: 6, ny: 1});
  caja(6.0, 6.55, 25.3, 27.6, 0.5, 1.9, 'ladrillo', BR);
  caja(2.4, 10.7, 27.6, 28.8, 0.05, 12.9, 'ladrillo', BR);
  cuad([2.4, 27.59, 0.05], [10.7, 27.59, 0.05], [10.7, 27.59, 12.9], [2.4, 27.59, 12.9], 'liso', 0xcfc6b8);
  techo(2.6, 10.5, 0.3, 12.7, 28.82, 'concreto', LOSA);
  baranda('frente', 2.4, 10.95, 26.1, 0.1, {alto: 0.45, color: MARCO, cada: 1.0});
  baranda('der', 0.1, 10.5, 26.1, 10.9, {alto: 0.45, color: MARCO, cada: 1.0});
  // dark canopy along the left edge
  caja(0.45, 2.4, 27.6, 27.85, 2.8, 9.9, 'metal', OSC);
  cuad([0.45, 27.59, 2.8], [2.4, 27.59, 2.8], [2.4, 27.59, 9.9], [0.45, 27.59, 9.9], 'metal', OSC);
  for (const z of [4.6, 6.4, 8.2]) caja(0.5, 0.6, 25.3, 27.6, z, z + 0.1, 'metal', OSC);

  // ---------- left side ----------
  // brick podium with railing
  caja(0, 0.4, 0, Y0, 2.8, 33.5, 'ladrillo', BR2);
  baranda('izq', 2.8, 13.4, Y0, 0.05, {alto: 1.1, color: 0x77726c, cada: 0.3});
  baranda('izq', 17.8, 33.4, Y0, 0.05, {alto: 1.1, color: 0x77726c, cada: 0.3});
  const tramos = [[2.8, 7.2, 4], [7.7, 9.9, 2], [20.8, 23.0, 2], [23.5, 27.6, 4], [28.1, 31.5, 3]];
  for (const [a, b, n] of tramos) {
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H, v0 = y + SP;
      caja(0.3, 0.4, y, v0, a, b, 'concreto', 0x77746f);
      ventana('izq', a, b, v0, y + H, 0.4, {vidrio: VOSC, marco: MARCO, nx: n, ny: 1, grosor: 0.06});
      caja(0.33, 0.4, v0 + 0.65, v0 + 0.71, a, b, 'metal', MARCO);
    }
    caja(0.2, 0.6, YT, 26.3, a, b, 'ladrillo', BR);
  }
  // slender fins and rear corner
  for (const [a, b] of [[7.2, 7.7], [23.0, 23.5], [27.6, 28.1]])
    caja(0.1, 0.6, Y0, 26.3, a, b, 'ladrillo', BR);
  caja(0, 0.6, Y0, 26.6, 31.5, 33.5, 'ladrillo', BR);
  // service core: stepped brick planes with small windows
  caja(0.05, 1.3, Y0, 27.9, 9.9, 10.5, 'ladrillo', BR);
  caja(0.05, 1.3, Y0, 27.9, 20.2, 20.8, 'ladrillo', BR);
  caja(0.22, 1.3, Y0, 27.9, 10.5, 13.4, 'ladrillo', BR);
  caja(0.22, 1.3, Y0, 27.9, 17.8, 20.2, 'ladrillo', BR);
  caja(0, 1.6, Y0, 28.6, 13.4, 14.6, 'ladrillo', BR);
  caja(0, 1.6, Y0, 28.6, 16.6, 17.8, 'ladrillo', BR);
  caja(0.35, 1.6, Y0, 28.2, 14.6, 16.6, 'ladrillo', BR);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H + 1.35;
    for (const z of [11.5, 18.6]) {
      ventana('izq', z, z + 0.95, y, y + 1.1, 0.22, {vidrio: 0x8fa6b0, marco: 0xe2e2de, grosor: 0.08});
      // tilted open sash
      cuad([0.2, y + 1.05, z + 0.07], [0.2, y + 1.05, z + 0.88], [0.02, y + 0.15, z + 0.88], [0.02, y + 0.15, z + 0.07], 'vidrio', 0xa9bcc4);
    }
  }
  // continuous vertical glass strip
  ventana('izq', 14.6, 16.6, Y0, 27.6, 0.35, {vidrio: 0x557289, marco: 0x9aa3a8, nx: 2, ny: 16, grosor: 0.05});

  // ---------- right side, behind the glazed corner ----------
  caja(9.4, 11.0, 0, Y0, 10.5, 12.9, 'ladrillo', BR);
  caja(10.6, 11.0, Y0, 28.2, 10.5, 12.9, 'ladrillo', BR);
  caja(10.3, 10.95, 0, 27.4, 14.4, 15.0, 'ladrillo', BR);
  caja(10.0, 10.3, 26.3, 27.4, 14.4, 15.0, 'ladrillo', BR);
  caja(10.6, 11.15, 0, 27.0, 17.0, 18.4, 'ladrillo', BR);
  caja(10.6, 11.15, 0, 26.6, 24.6, 25.4, 'ladrillo', BR);
  caja(10.6, 11.15, 0, 26.6, 31.6, 33.5, 'ladrillo', BR);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, v0 = y + SP;
    ventana('der', 13.1, 14.3, v0, y + H - 0.2, 10.3, {vidrio: VOSC, marco: MARCO, nx: 1, ny: 2});
    ventana('der', 15.2, 16.8, v0, y + H - 0.2, 10.3, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
    for (const [a, b] of [[18.4, 24.6], [25.4, 31.6]]) {
      caja(10.95, 11.08, y, v0, a, b, 'concreto', GR);
      ventana('der', a, b, v0, y + H, 10.95, {vidrio: 0x3b5261, marco: MARCO, nx: 6, ny: 1, grosor: 0.06});
      caja(10.95, 11.02, v0 + 0.7, v0 + 0.76, a, b, 'metal', MARCO);
    }
  }
  caja(10.6, 11.08, YT, 26.3, 18.4, 24.6, 'ladrillo', BR);
  caja(10.6, 11.08, YT, 26.3, 25.4, 31.6, 'ladrillo', BR);
  for (const [a, b] of [[18.8, 24.2], [25.8, 31.2]])
    ventana('der', a, b, 0.7, 2.9, 10.95, {vidrio: VOSC, marco: OSC, nx: 5, ny: 1});

  // ---------- back ----------
  caja(0.6, 10.6, 25.3, 26.3, 33.2, 33.5, 'ladrillo', BR);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, v0 = y + SP;
    caja(2.2, 9.0, y, v0, 33.5, 33.6, 'concreto', GR);
    ventana('fondo', 2.2, 5.4, v0, y + H, 33.5, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 5.8, 9.0, v0, y + H, 33.5, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 2.4, 5.0, 0.8, 2.8, 33.5, {vidrio: VOSC, marco: OSC, nx: 3, ny: 1});
  pano('fondo', 6.4, 8.4, 0, 2.6, 33.52, 'metal', 0x55585b);

  // ---------- roof ----------
  techo(0.6, 10.6, 17.0, 33.2, 25.32, 'concreto', LOSA);
  techo(1.6, 10.0, 12.9, 17.0, 26.32, 'concreto', LOSA);
  caja(1.6, 7.6, 26.3, 28.6, 12.9, 17.0, 'ladrillo', BR2);
  techo(1.7, 7.5, 13.0, 16.9, 28.62, 'concreto', LOSA);
  caja(1.3, 8.6, 25.3, 27.4, 20.2, 29.5, 'ladrillo', BR2);
  caja(0.6, 9.0, 27.4, 27.65, 20.8, 30.0, 'metal', OSC);
  cuad([0.6, 27.39, 20.8], [9.0, 27.39, 20.8], [9.0, 27.39, 30.0], [0.6, 27.39, 30.0], 'metal', OSC);
  ventana('izq', 21.2, 29.0, 25.8, 27.2, 1.3, {vidrio: VOSC, marco: OSC, nx: 6, ny: 1});
  ventana('der', 20.8, 29.0, 25.6, 27.2, 8.6, {vidrio: VOSC, marco: MARCO, nx: 6, ny: 1});
  caja(4.2, 5.6, 28.8, 29.15, 7.5, 9.0, 'metal', 0x8f9294);
}
