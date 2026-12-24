export const medidas = { ancho: 25.6, fondo: 24, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb08a69, L2 = 0xa27b5c, BANDA = 0xba9675, OSC = 0x86644c;
  const VID = 0x46545e, VOSC = 0x2b3338, MARCO = 0x4a4038, GRIS = 0x9c968c;
  const pisos = [3.7, 6.7, 9.7];
  const T = 12.7; // roof level

  // ---------- Main volumes ----------
  caja(0.1, 23.9, 0, 3.4, 0.6, 23.9, 'ladrillo', OSC);          // recessed ground floor
  caja(0, 25.6, 3.3, 3.85, 0, 24, 'ladrillo', BANDA);           // slab over ground floor
  caja(0.1, 25.2, 3.85, T, 5, 23.9, 'ladrillo', L2);            // upper floors
  caja(15.5, 25.2, 3.85, T, 0, 5, 'ladrillo', L);               // blank corner block

  // ---------- Main facade: deep recess on the left ----------
  caja(0, 0.9, 3.85, T, 0, 5, 'ladrillo', L);                   // end wall
  caja(0.9, 15.5, 11.6, T, 0, 5, 'ladrillo', L);                // roof over the recess
  caja(0.9, 15.5, 3.85, 4.75, 0, 0.3, 'ladrillo', BANDA);       // terrace parapet
  techo(0.9, 15.5, 0.3, 5, 3.88, 'concreto', GRIS);
  for (const y of [6.7, 9.7]) {
    caja(0.9, 15.5, y - 0.3, y, 3.5, 5, 'concreto', BANDA);
    caja(0.9, 15.5, y, y + 0.75, 3.5, 3.7, 'ladrillo', L);
  }
  const vf = [[1.5, 4.5], [5.1, 8.1], [8.7, 11.7], [12.3, 15.0]];
  for (const y of pisos) {
    for (const [a, b] of vf) {
      ventana('frente', a, b, y + 0.55, Math.min(y + 2.45, 11.5), 5,
        {vidrio: VID, marco: MARCO, nx: 3});
    }
  }

  // Main facade ground floor
  caja(0, 0.9, 0, 3.3, 0, 0.7, 'ladrillo', L);
  caja(5.4, 6.1, 0, 3.3, 0, 0.7, 'ladrillo', L);
  caja(10.4, 11.1, 0, 3.3, 0, 0.7, 'ladrillo', L);
  ventana('frente', 1.2, 5.1, 0.35, 2.9, 0.6, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('frente', 6.4, 10.1, 0.05, 2.9, 0.6, {vidrio: VOSC, marco: MARCO, nx: 4});
  ventana('frente', 11.4, 15.2, 0.35, 2.9, 0.6, {vidrio: VOSC, marco: MARCO, nx: 3});
  caja(15.5, 25.6, 0, 3.3, 0, 2.2, 'ladrillo', L);
  ventana('frente', 17.2, 22.6, 0.3, 2.35, 0, {vidrio: VOSC, marco: MARCO, nx: 4});
  caja(17.2, 22.6, 2.45, 3.05, -0.1, 0, 'liso', 0x2c2826);      // shop sign fascia

  // Fine horizontal joints on the blank corner wall
  for (const y of [6.7, 9.7]) {
    caja(15.5, 25.6, y - 0.12, y + 0.05, -0.05, 0, 'ladrillo', BANDA);
  }

  // ---------- Side street facade: structural grid ----------
  const vanos = [[0.9, 3.1, 2], [4.0, 8.2, 3], [9.0, 12.8, 3],
                 [13.5, 15.7, 2], [16.4, 19.4, 2], [20.2, 23.2, 2]];
  const pilas = [[0, 0.9], [3.1, 4.0], [8.2, 9.0], [12.8, 13.5],
                 [15.7, 16.4], [19.4, 20.2], [23.2, 24]];
  for (const [a, b] of pilas) {
    caja(25.2, 25.6, 3.85, T, a, b, 'ladrillo', L);
    if (a > 0) caja(24.9, 25.6, 0, 3.3, a + 0.08, b - 0.08, 'ladrillo', L2);
  }
  for (const [a, b, n] of vanos) {
    for (const y of pisos) {
      const base = Math.max(y - 0.35, 3.85);
      caja(25.2, 25.48, base, y + 0.85, a, b, 'ladrillo', L);
      caja(25.2, 25.58, y + 0.85, y + 0.95, a, b, 'concreto', BANDA);
      ventana('der', a + 0.05, b - 0.05, y + 0.98, y + 2.6, 25.2,
        {vidrio: VID, marco: MARCO, nx: n});
    }
    caja(25.2, 25.52, 12.32, T, a, b, 'ladrillo', L);
    // recessed shopfronts
    if (a > 1) {
      ventana('der', a, b, 0.15, 2.65, 23.9, {vidrio: VOSC, marco: MARCO, nx: n});
      caja(23.9, 24.05, 2.7, 3.25, a, b, 'liso', 0x3a302a);
    }
  }

  // ---------- Left side and back ----------
  for (const y of pisos) {
    for (const z of [7.5, 13, 18.5]) {
      ventana('izq', z, z + 2.2, y + 0.98, y + 2.5, 0.1,
        {vidrio: VID, marco: MARCO, nx: 2});
    }
    caja(0, 0.1, y - 0.25, y, 5, 23.9, 'concreto', BANDA);
    for (const x of [4, 11.5, 19]) {
      ventana('fondo', x, x + 2.4, y + 1.05, y + 2.4, 23.9,
        {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- Roof and parapet ----------
  techo(0.2, 25.3, 0.2, 23.8, T + 0.03, 'concreto', 0x8f8a82);
  caja(0, 25.6, T, 13.3, 0, 0.3, 'ladrillo', L);
  caja(0, 25.6, T, 13.3, 23.7, 24, 'ladrillo', L);
  caja(0, 0.3, T, 13.3, 0.3, 23.7, 'ladrillo', L);
  caja(25.3, 25.6, T, 13.3, 0.3, 23.7, 'ladrillo', L);

  // Brick attic with a sloping roof near the corner
  const TEJA = 0x9a6650;
  caja(14.5, 19.5, T, 15.2, 3.5, 11.5, 'ladrillo', TEJA);
  caja(19.5, 22.8, T, 13.8, 3.5, 11.5, 'ladrillo', TEJA);
  cuad([22.8, 13.8, 3.5], [22.8, 13.8, 11.5], [19.5, 15.2, 11.5], [19.5, 15.2, 3.5], 'ladrillo', TEJA);
  for (const z of [3.5, 11.5]) {
    cuad([19.5, 13.7, z], [22.8, 13.7, z], [22.8, 13.8, z], [19.5, 15.2, z], 'ladrillo', TEJA);
  }

  // Set-back attic with windows
  caja(13.5, 22.5, T, 15.0, 11.5, 22, 'ladrillo', L2);
  caja(13.3, 22.8, 15.0, 15.2, 11.5, 22.2, 'concreto', GRIS);
  for (const z of [12.2, 15.5, 18.8]) {
    ventana('der', z, z + 2.6, 13.3, 14.7, 22.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Light glazed pergola over the front terrace
  for (const x of [3, 6.8, 10.6, 14.3]) {
    caja(x, x + 0.1, T, 13.9, 1.2, 1.3, 'metal', 0x6d6a65);
    caja(x, x + 0.1, T, 14.6, 5.4, 5.5, 'metal', 0x6d6a65);
  }
  caja(3, 14.4, 13.8, 13.92, 1.2, 1.3, 'metal', 0x6d6a65);
  caja(3, 14.4, 14.5, 14.62, 5.4, 5.5, 'metal', 0x6d6a65);
  inclinado(3, 14.4, 13.92, 1.2, 14.62, 5.5, 'vidrio', 0x8b9a9e);

  // Stair / machine room
  caja(4, 9, T, 15.1, 14, 19, 'ladrillo', L2);
  caja(3.8, 9.2, 15.1, 15.3, 13.8, 19.2, 'concreto', GRIS);
  ventana('frente', 5.2, 7.8, 13.4, 14.7, 14, {vidrio: VID, marco: MARCO, nx: 2});
}
