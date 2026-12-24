export const medidas = { ancho: 14.3, fondo: 25.8, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a3a6, CLARO = 0xc9cace, OSCURO = 0x3a3a40, ZOCALO = 0x55555a;
  const VID = 0x4a5563, MARCO = 0x77797d, LOSA = 0x85858a;
  const H0 = 4.1, HP = 3.2, N = 4, TOP = H0 + HP * N; // 16.9

  // ---------- Massing ----------
  // main body (full width, behind the setback)
  caja(0.1, 14.2, 0, TOP, 4.2, 25.7, 'concreto', GRIS);
  // front volume: recessed dark ground floor, overhanging upper floors
  caja(0.3, 10.1, 0, H0, 1.4, 4.3, 'liso', OSCURO);
  caja(0.1, 10.25, H0, TOP, 0.4, 4.3, 'concreto', GRIS);
  // slab edge above the ground floor
  caja(0.1, 10.25, H0 - 0.35, H0 + 0.05, 0.12, 4.25, 'concreto', LOSA);

  // ---------- Ground floor, front ----------
  const cols = [0.15, 3.4, 6.65, 9.8];
  for (const c of cols) caja(c, c + 0.4, 0, H0 - 0.3, 0.3, 0.7, 'concreto', 0x8b8b8e);
  caja(0.15, 10.2, 0, 0.35, 0.36, 0.6, 'concreto', ZOCALO);
  for (let i = 0; i < 3; i++) {
    const a = cols[i] + 0.4, b = cols[i + 1];
    if (i !== 1) {
      baranda('frente', a, b, 0.35, 0.48, {alto: 1.9, color: 0x242428, cada: 0.2});
      ventana('frente', a + 0.1, b - 0.1, 0.8, 3.3, 1.4, {vidrio: 0x2b323b, marco: 0x2a2a2e, nx: 3, ny: 2});
    } else {
      // entrance
      baranda('frente', a, a + 0.75, 0.35, 0.48, {alto: 1.9, color: 0x242428, cada: 0.2});
      baranda('frente', b - 0.75, b, 0.35, 0.48, {alto: 1.9, color: 0x242428, cada: 0.2});
      ventana('frente', a + 0.35, b - 0.35, 0.05, 2.6, 1.4, {vidrio: 0x323b45, marco: 0x8a8c90, nx: 2, ny: 1});
      ventana('frente', a + 0.35, b - 0.35, 2.7, 3.4, 1.4, {vidrio: 0x323b45, marco: 0x8a8c90, nx: 2, ny: 1});
    }
  }
  // garage in the set back part
  pano('frente', 10.25, 14.2, 0, 3.7, 4.17, 'liso', OSCURO);
  caja(10.7, 13.8, 0, 2.8, 4.11, 4.25, 'metal', 0x4b4c51);
  for (let k = 1; k < 7; k++) caja(10.7, 13.8, k * 0.4 - 0.02, k * 0.4 + 0.02, 4.1, 4.15, 'metal', 0x2c2c30);

  // ---------- Upper floors ----------
  // pale vertical panels running the full height of the facade
  caja(0.1, 1.7, H0, TOP + 0.6, 0.1, 0.5, 'liso', CLARO);
  caja(5.75, 6.2, H0, TOP + 0.6, 0.1, 0.5, 'liso', CLARO);
  caja(9.95, 10.25, H0, TOP + 0.6, 0.1, 0.5, 'liso', CLARO);

  for (let f = 0; f < N; f++) {
    const y = H0 + f * HP, s = y + 1.0, t = y + 2.65;
    // projecting spandrels and window bands
    for (const [a, b] of [[1.7, 5.75], [6.2, 9.95]]) {
      caja(a, b, y, s - 0.05, 0.2, 0.45, 'liso', 0xb2b3b7);
      caja(a, b, t + 0.05, y + HP, 0.28, 0.45, 'concreto', LOSA);
      ventana('frente', a + 0.03, b - 0.03, s, t, 0.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    }
    // set back part, front
    ventana('frente', 10.8, 13.7, s, t, 4.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(10.25, 14.2, y - 0.1, y + 0.1, 4.12, 4.25, 'concreto', LOSA);
    // right return of the front volume
    ventana('der', 1.2, 3.4, s, t, 10.25, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    // left side
    for (const z of [2.0, 6.4, 10.6, 14.8, 19.0, 22.6]) {
      ventana('izq', z, z + 1.9, s, t, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    // slab lines on the sides
    pano('izq', 0.4, 25.7, y - 0.12, y + 0.12, 0.07, 'concreto', LOSA);
    pano('der', 4.2, 25.7, y - 0.12, y + 0.12, 14.23, 'concreto', LOSA);
    // back
    rejilla(0.6, 13.7, y, y + HP, 4, 1, (a0, a1) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, s, t, 25.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    });
    pano('fondo', 0.1, 14.2, y - 0.12, y + 0.12, 25.73, 'concreto', LOSA);
  }

  // ground floor, back and base courses
  ventana('fondo', 1.0, 4.6, 0.9, 3.1, 25.7, {vidrio: 0x2b323b, marco: 0x4a4b50, nx: 3, ny: 1});
  ventana('fondo', 9.4, 13.0, 0.9, 3.1, 25.7, {vidrio: 0x2b323b, marco: 0x4a4b50, nx: 3, ny: 1});
  caja(6.4, 7.6, 0, 2.4, 25.6, 25.76, 'metal', 0x4b4c51);
  pano('izq', 4.2, 25.7, 0, 0.6, 0.07, 'concreto', ZOCALO);
  pano('der', 4.2, 25.7, 0, 0.6, 14.23, 'concreto', ZOCALO);

  // ---------- Roof ----------
  techo(0.1, 14.2, 4.2, 25.7, TOP + 0.03, 'concreto', 0x77777a);
  techo(0.1, 10.25, 0.4, 4.2, TOP + 0.03, 'concreto', 0x77777a);
  const P = TOP + 0.6;
  // parapets
  caja(0.1, 10.25, TOP - 0.05, P, 0.25, 0.45, 'concreto', CLARO);
  caja(0.1, 0.3, TOP - 0.05, P, 0.45, 25.7, 'concreto', GRIS);
  caja(10.05, 10.25, TOP - 0.05, P, 0.45, 4.4, 'concreto', GRIS);
  caja(10.25, 14.2, TOP - 0.05, P, 4.2, 4.4, 'concreto', CLARO);
  caja(14.0, 14.2, TOP - 0.05, P, 4.4, 25.7, 'concreto', GRIS);
  caja(0.3, 14.0, TOP - 0.05, P, 25.5, 25.7, 'concreto', GRIS);
  // stair / lift housing and roof equipment
  caja(5.2, 9.2, TOP, 19.1, 12.0, 16.5, 'concreto', 0x96969a);
  caja(5.1, 9.3, 19.0, 19.2, 11.9, 16.6, 'concreto', LOSA);
  caja(7.6, 8.5, TOP, TOP + 2.0, 11.95, 12.1, 'metal', 0x55565b);
  ventana('izq', 13.2, 15.2, TOP + 1.0, TOP + 1.7, 5.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(2.0, 3.6, TOP, TOP + 1.0, 18.5, 20.1, 'metal', 0x9b9da1);
  caja(10.6, 12.2, TOP, TOP + 1.0, 19.0, 20.4, 'metal', 0x9b9da1);
}
