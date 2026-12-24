export const medidas = { ancho: 13.5, fondo: 25.2, alto: 20.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0673f, LAD2 = 0xa35c38, BLANCO = 0xe9e6df, VID = 0x64727a;
  const OSC = 0x3b3a3d, GRIS = 0xbdb7ac, LOSA = 0x9a958c, ESC = 0x8a4a38;
  const S = 3.8, T = 13.2, P = 13.8;

  // ---------- Ground floor, set back under the upper storeys ----------
  caja(0.02, 1.3, 0, S, 2.0, 9.05, 'ladrillo', LAD2);
  caja(3.2, 8.85, 0, S, 2.0, 9.05, 'ladrillo', LAD2);
  caja(1.3, 3.2, 0, S, 3.0, 9.05, 'ladrillo', LAD2);
  caja(8.85, 9.98, 0, S, 0.9, 9.05, 'ladrillo', LAD);

  // ---------- Upper storeys ----------
  caja(0.02, 5.2, S, T, 0.6, 9.05, 'ladrillo', LAD);
  caja(5.2, 8.85, S, T, 0, 9.05, 'ladrillo', LAD);
  caja(8.85, 9.98, S, T, 0.9, 9.05, 'ladrillo', LAD);
  // soffits
  const sof = (x0, x1, z0, z1) => cuad([x0, S, z0], [x1, S, z0], [x1, S, z1], [x0, S, z1], 'liso', 0xcfc8bc);
  sof(0.02, 5.2, 0.6, 3.0);
  sof(5.2, 8.85, 0, 2.0);

  // parapets
  caja(0.02, 5.2, T, P, 0.6, 0.8, 'ladrillo', LAD);
  caja(5.2, 8.85, T, P, 0, 0.2, 'ladrillo', LAD);
  caja(5.2, 5.4, T, P, 0.2, 0.8, 'ladrillo', LAD);
  caja(8.65, 8.85, T, P, 0.2, 1.1, 'ladrillo', LAD);
  caja(8.85, 9.98, T, P, 0.9, 1.1, 'ladrillo', LAD);
  caja(9.78, 9.98, T, P, 1.1, 9.05, 'ladrillo', LAD);
  caja(0.02, 0.22, T, P, 0.8, 9.05, 'ladrillo', LAD);
  // coping
  caja(0.02, 5.2, P, P + 0.06, 0.56, 0.82, 'concreto', 0xb9a593);
  caja(5.2, 8.88, P, P + 0.06, -0.04, 0.22, 'concreto', 0xb9a593);
  caja(8.88, 9.98, P, P + 0.06, 0.86, 1.12, 'concreto', 0xb9a593);
  techo(0.02, 9.98, 0.6, 9.05, T + 0.02, 'concreto', LOSA);

  // terrace balustrades
  baranda('frente', 0.1, 5.2, P + 0.06, 0.7, {alto: 0.75, color: BLANCO, cada: 0.25});
  baranda('frente', 5.25, 8.8, P + 0.06, 0.1, {alto: 0.85, color: 0x8d9496, vidrio: 0x8fa3a8});
  baranda('frente', 8.85, 9.9, P + 0.06, 1.0, {alto: 0.85, color: 0x8d9496, vidrio: 0x8fa3a8});
  baranda('der', 1.0, 9.0, P + 0.06, 9.88, {alto: 0.85, color: 0x8d9496, vidrio: 0x8fa3a8});

  // ---------- Main facade windows ----------
  const filas = [[5.2, 6.8], [8.1, 9.65], [10.9, 12.4]];
  for (const [y0, y1] of filas) {
    // wide window: large central pane and narrow side casements
    ventana('frente', 0.5, 3.6, y0, y1, 0.6, {vidrio: VID, marco: BLANCO, grosor: 0.08});
    for (const x of [1.08, 2.98])
      caja(x - 0.035, x + 0.035, y0, y1, 0.53, 0.62, 'metal', BLANCO);
    caja(0.42, 3.68, y0 - 0.09, y0, 0.5, 0.62, 'ladrillo', LAD2);
    // narrow window beside the projecting brick bay
    ventana('frente', 3.98, 5.1, y0, y1, 0.6, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 2});
    caja(3.92, 5.16, y0 - 0.09, y0, 0.5, 0.62, 'ladrillo', LAD2);
    // recessed right-hand strip
    ventana('frente', 8.92, 9.9, y0, y1, 0.9, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 2});
    // right side facade
    ventana('der', 4.2, 5.6, y0, y1, 9.98, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
    ventana('der', 7.2, 8.2, y0 + 0.4, y1, 9.98, {vidrio: VID, marco: BLANCO});
  }

  // ---------- Entrance ----------
  const n = 7;
  for (let i = 0; i < n; i++)
    caja(1.3, 3.2, i * 0.2, (i + 1) * 0.2, 0.1 + i * 0.27, 3.0, 'ladrillo', i % 2 ? ESC : 0x96523d);
  pano('frente', 1.3, 3.2, 1.4, S, 2.98, 'liso', 0x2c2624);
  ventana('frente', 1.42, 3.08, 1.42, 3.6, 2.97, {vidrio: 0x2b3336, marco: 0x1f1d1c, nx: 3});
  caja(2.2, 2.24, 2.2, 2.8, 2.86, 2.97, 'metal', 0xc0b28a);
  // dark planters flanking the steps
  const mata = (x0, x1, y, z0, z1) => {
    caja(x0, x1, 0, y, z0, z1, 'liso', OSC);
    caja(x0 + 0.1, x1 - 0.1, y, y + 0.35, z0 + 0.1, z1 - 0.1, 'liso', 0x4a5f35);
  };
  mata(0.05, 1.28, 1.0, 0.5, 2.0);
  mata(3.22, 4.4, 1.0, 0.5, 2.0);
  mata(4.4, 8.84, 0.75, 0.9, 2.0);
  // building name on the brick over the entrance
  aviso('frente', 1.4, 2.9, 4.1, 4.8, 0.57, 'Edificio Moreno', {fondo: LAD, tinta: 0x2a1c16});
  // ground-floor windows under the projecting bay
  ventana('frente', 5.0, 8.4, 1.9, 3.6, 2.0, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 4});
  ventana('frente', 3.6, 4.5, 2.1, 3.6, 2.0, {vidrio: VID, marco: BLANCO});
  ventana('der', 3.6, 5.8, 1.6, 3.2, 9.98, {vidrio: VID, marco: BLANCO, nx: 3});

  // ---------- Penthouse ----------
  const E = 15.6;
  caja(1.0, 8.6, T, E, 2.3, 9.0, 'liso', 0xd8d2c6);
  ventana('frente', 1.2, 4.6, T + 0.15, E - 0.15, 2.3, {vidrio: 0x6d7c83, marco: BLANCO, nx: 4});
  ventana('frente', 4.8, 8.45, T + 0.15, E - 0.15, 2.3, {vidrio: 0x6d7c83, marco: 0x7d8587, nx: 5});
  ventana('der', 2.6, 5.6, T + 0.3, E - 0.2, 8.6, {vidrio: 0x6d7c83, marco: BLANCO, nx: 3});
  ventana('der', 6.4, 8.2, T + 0.8, E - 0.2, 8.6, {vidrio: 0x6d7c83, marco: BLANCO, nx: 2});

  // corrugated pitched roof in two stepped sections
  const tejado = (x0, x1, yr, zr, tiras) => {
    const w = (x1 - x0) / tiras, z0 = 1.95, z1 = 9.05, ye = 15.55;
    for (let i = 0; i < tiras; i++) {
      const a = x0 + i * w, b = a + w, c = i % 2 ? 0x8f7a72 : 0xb09c92;
      cuad([a, ye, z0], [b, ye, z0], [b, yr, zr], [a, yr, zr], 'liso', c);
      cuad([a, yr, zr], [b, yr, zr], [b, ye, z1], [a, ye, z1], 'liso', c);
    }
    for (const x of [x0 + 0.02, x1 - 0.02])
      cuad([x, ye, z0], [x, yr, zr], [x, ye, z1], [x, ye, zr], 'liso', 0xc9bfb2);
    caja(x0, x1, ye - 0.12, ye + 0.03, z0 - 0.05, z0 + 0.4, 'metal', 0x6f6863);
    caja(x0, x1, yr - 0.06, yr + 0.06, zr - 0.12, zr + 0.12, 'liso', 0x857069);
  };
  tejado(0.9, 7.1, 17.9, 6.5, 30);
  tejado(7.1, 8.8, 17.0, 5.0, 8);
  // two roof vents
  for (const x of [4.0, 5.0]) {
    caja(x, x + 0.6, 16.6, 17.6, 4.8, 5.4, 'concreto', 0xa08c7e);
    caja(x - 0.06, x + 0.66, 17.6, 17.7, 4.74, 5.46, 'concreto', 0x7d6c62);
  }
  // antenna
  caja(3.48, 3.53, 17.7, 20.6, 6.48, 6.53, 'metal', 0x6a6a6a);
  caja(2.8, 4.2, 19.0, 19.04, 6.48, 6.53, 'metal', 0x6a6a6a);
  caja(3.05, 3.95, 19.8, 19.84, 6.48, 6.53, 'metal', 0x6a6a6a);
  caja(3.2, 3.8, 20.3, 20.34, 6.48, 6.53, 'metal', 0x6a6a6a);

  // ---------- Connecting core between the light wells ----------
  caja(2.48, 8.55, 0, T, 9.05, 14.2, 'ladrillo', LAD2);
  techo(2.48, 8.55, 9.05, 14.2, T + 0.02, 'concreto', LOSA);

  // ---------- Rear volume ----------
  caja(0.15, 8.7, 0, T, 14.2, 24.9, 'liso', GRIS);
  caja(8.7, 13.38, 0, T, 12.85, 24.9, 'liso', GRIS);
  techo(0.15, 8.7, 14.2, 24.9, T + 0.02, 'concreto', LOSA);
  techo(8.7, 13.38, 12.85, 24.9, T + 0.02, 'concreto', LOSA);
  // rear parapets
  caja(0.15, 13.38, T, P, 24.7, 24.9, 'liso', GRIS);
  caja(0.15, 0.35, T, P, 14.2, 24.7, 'liso', GRIS);
  caja(13.18, 13.38, T, P, 12.85, 24.7, 'liso', GRIS);
  caja(8.7, 13.18, T, P, 12.85, 13.05, 'liso', GRIS);
  // stair / lift housing
  caja(4.2, 7.4, T, 15.4, 14.6, 18.2, 'liso', 0xc8c2b6);
  techo(4.1, 7.5, 14.5, 18.3, 15.42, 'concreto', LOSA);

  const pisos = [[1.4, 3.0], ...filas];
  for (const [y0, y1] of pisos) {
    // light wells
    ventana('der', 10.2, 11.6, y0, y1, 8.55, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', 10.9, 12.6, y0, y1, 2.48, {vidrio: VID, marco: BLANCO, nx: 2});
    // street-facing part of the rear volume
    ventana('frente', 10.5, 12.6, y0, y1, 12.85, {vidrio: VID, marco: BLANCO, nx: 3});
    // right side
    for (const z of [14.6, 18.0, 21.4])
      ventana('der', z, z + 1.9, y0, y1, 13.38, {vidrio: VID, marco: BLANCO, nx: 2});
    // back facade
    for (const [a, b, m] of [[0.8, 3.6, 3], [4.4, 5.6, 2], [7.4, 8.6, 2], [9.6, 12.6, 3]])
      ventana('fondo', a, b, y0, y1, 24.9, {vidrio: VID, marco: BLANCO, nx: m});
  }
}
