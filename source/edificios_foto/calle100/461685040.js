export const medidas = { ancho: 29.2, fondo: 57.2, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5654a, TEJA = 0xa87455, CREMA = 0xc9b48c, REMATE = 0x5e4a3e;
  const MARCO = 0xe4e0d6, VID = 0x5f6e78, CORTINA = 0xaab0ae;
  const HE = 13, HR = 16.2, PISO = 2.62;

  // Brick volume with a gable roof, ridge parallel to z
  function bloque(x0, x1, z0, z1, xr, remate) {
    caja(x0, x1, 0, HE, z0, z1, 'ladrillo', BR);
    for (const z of [z0, z1]) {
      cuad([xr, HE, z], [x1, HE, z], [xr, HR, z], [x0, HE, z], 'ladrillo', BR);
    }
    cuad([x0, HE, z0], [x0, HE, z1], [xr, HR, z1], [xr, HR, z0], 'ladrillo', TEJA);
    cuad([x1, HE, z0], [x1, HE, z1], [xr, HR, z1], [xr, HR, z0], 'ladrillo', TEJA);
    if (remate) {
      const z = z0 - 0.03, t = 0.13;
      cuad([x0, HE - t, z], [xr, HR - t, z], [xr, HR, z], [x0, HE, z], 'liso', REMATE);
      cuad([x1, HE - t, z], [xr, HR - t, z], [xr, HR, z], [x1, HE, z], 'liso', REMATE);
    }
  }

  // Vertical column of identical windows, one per storey
  function columna(cara, c, w, p, h0, h1, desde, nx, vidrio) {
    for (let i = desde; i < 5; i++) {
      const y0 = i * PISO + h0, y1 = i * PISO + h1;
      ventana(cara, c - w / 2, c + w / 2, y0, y1, p, {vidrio: vidrio, marco: MARCO, nx: nx, ny: 1});
      const a0 = c - w / 2 - 0.08, a1 = c + w / 2 + 0.08;
      const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
      const q0 = s < 0 ? p - 0.09 : p, q1 = s < 0 ? p : p + 0.09;
      if (cara === 'frente' || cara === 'fondo') {
        caja(a0, a1, y1, y1 + 0.12, q0, q1, 'concreto', CREMA);
        caja(a0, a1, y0 - 0.09, y0, q0, q1, 'ladrillo', 0x7d4a38);
      } else {
        caja(q0, q1, y1, y1 + 0.12, a0, a1, 'concreto', CREMA);
        caja(q0, q1, y0 - 0.09, y0, a0, a1, 'ladrillo', 0x7d4a38);
      }
    }
  }

  // ---------- MASSING: staggered gabled blocks ----------
  bloque(5.4, 14.0, 2.65, 11.9, 9.7, true);      // front gable
  bloque(1.2, 13.0, 5.0, 10.9, 7.2, false);      // recessed left body
  bloque(3.3, 13.8, 10.9, 12.9, 8.2, false);     // left step 2
  bloque(6.5, 14.2, 12.9, 15.9, 10.2, false);    // left step 3
  bloque(9.7, 20.6, 12.0, 18.9, 15.1, true);     // second block
  bloque(12.9, 20.5, 18.9, 22.0, 16.5, false);
  bloque(13.9, 28.0, 22.0, 30.5, 21.9, true);    // third block
  bloque(13.95, 26.9, 30.5, 39.0, 20.6, false);
  bloque(12.7, 25.7, 39.0, 48.3, 19.2, false);
  bloque(7.0, 16.0, 48.3, 53.6, 11.5, false);    // rear tail

  // ---------- TALL PIER at the left end of the recessed wall ----------
  caja(0.7, 1.2, 0, HE, 5.0, 6.5, 'ladrillo', BR);
  for (const z of [5.0, 6.5]) {
    cuad([0.7, HE, z], [2.9, HE, z], [2.9, 13.95, z], [0.7, 14.9, z], 'ladrillo', BR);
  }
  cuad([0.7, HE, 5.0], [0.7, HE, 6.5], [0.7, 14.9, 6.5], [0.7, 14.9, 5.0], 'ladrillo', BR);
  cuad([0.7, 14.9, 5.0], [0.7, 14.9, 6.5], [2.9, 13.95, 6.5], [2.9, 13.95, 5.0], 'ladrillo', TEJA);
  cuad([0.7, 14.78, 4.97], [2.9, 13.83, 4.97], [2.9, 13.95, 4.97], [0.7, 14.9, 4.97], 'liso', REMATE);
  cuad([2.9, 13.79, 4.97], [5.4, 15.12, 4.97], [5.4, 15.24, 4.97], [2.9, 13.91, 4.97], 'liso', REMATE);

  // ---------- CREAM CONCRETE EAVES ----------
  caja(4.95, 5.4, 12.7, 13.1, 2.65, 5.0, 'concreto', CREMA);
  caja(0.78, 1.2, 12.7, 13.1, 6.5, 10.9, 'concreto', CREMA);
  caja(3.05, 3.3, 12.75, 13.05, 10.9, 12.9, 'concreto', CREMA);
  caja(13.8, 14.15, 12.65, 13.0, 2.65, 3.0, 'concreto', CREMA);
  caja(20.6, 20.78, 12.8, 13.0, 12.1, 18.9, 'concreto', CREMA);
  caja(28.0, 28.15, 12.8, 13.0, 22.1, 29.5, 'concreto', CREMA);

  // ---------- FRONT FACADES ----------
  columna('frente', 7.0, 1.2, 2.65, 0.95, 2.2, 1, 2, VID);
  columna('frente', 10.8, 1.1, 2.65, 0.35, 2.2, 0, 2, CORTINA);
  columna('frente', 16.4, 1.1, 12.0, 0.35, 2.2, 0, 2, CORTINA);
  columna('frente', 22.3, 1.1, 22.0, 0.35, 2.2, 0, 2, CORTINA);
  // Slit window, top storey of the recessed wall
  ventana('frente', 2.45, 2.95, 10.75, 12.65, 5.0, {vidrio: CORTINA, marco: MARCO, nx: 1, ny: 1});

  // Entrance at the corner of the front gable
  ventana('frente', 5.65, 6.7, 0.1, 2.15, 2.65, {vidrio: 0x8d999c, marco: 0xf0eee8, nx: 4, ny: 1});
  caja(6.7, 7.55, 0, 2.15, 2.59, 2.65, 'metal', 0xeeece6);
  pano('frente', 6.95, 7.3, 1.2, 1.9, 2.58, 'vidrio', VID);
  caja(5.55, 7.65, 2.15, 2.32, 2.55, 2.65, 'concreto', CREMA);

  // ---------- LEFT SIDE: wide living-room windows between the pier and the step ----------
  for (let i = 0; i < 5; i++) {
    const y0 = i * PISO + 0.6, y1 = i * PISO + 2.15;
    ventana('izq', 6.7, 8.35, y0, y1, 1.2, {vidrio: CORTINA, marco: MARCO, nx: 1, ny: 1});
    ventana('izq', 8.35, 9.05, y0, y1, 1.2, {vidrio: CORTINA, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 9.05, 10.7, y0, y1, 1.2, {vidrio: CORTINA, marco: MARCO, nx: 1, ny: 1});
    caja(1.08, 1.2, y1, y1 + 0.16, 6.6, 10.8, 'concreto', CREMA);
    caja(1.1, 1.2, y0 - 0.1, y0, 6.6, 10.8, 'concreto', CREMA);
  }
  columna('izq', 11.9, 1.4, 3.3, 0.85, 2.15, 0, 2, VID);
  columna('izq', 14.4, 1.6, 6.5, 0.7, 2.15, 0, 2, CORTINA);
  columna('izq', 17.4, 1.6, 9.7, 0.7, 2.15, 0, 2, VID);
  columna('izq', 20.4, 1.4, 12.9, 0.7, 2.15, 0, 2, CORTINA);
  for (const z of [24.5, 28.0]) columna('izq', z, 2.0, 13.9, 0.6, 2.15, 0, 3, CORTINA);
  for (const z of [32.8, 36.6]) columna('izq', z, 2.0, 13.95, 0.6, 2.15, 0, 3, CORTINA);
  for (const z of [41.5, 45.5]) columna('izq', z, 2.0, 12.7, 0.6, 2.15, 0, 3, CORTINA);
  columna('izq', 51.0, 2.0, 7.0, 0.6, 2.15, 0, 3, CORTINA);

  // ---------- RIGHT SIDE ----------
  columna('der', 8.2, 1.2, 14.0, 0.8, 2.15, 0, 2, VID);
  for (const z of [14.5, 17.4]) columna('der', z, 1.6, 20.6, 0.7, 2.15, 0, 2, CORTINA);
  for (const z of [24.4, 28.0]) columna('der', z, 1.8, 28.0, 0.6, 2.15, 0, 3, CORTINA);
  for (const z of [32.8, 36.6]) columna('der', z, 1.8, 26.9, 0.6, 2.15, 0, 3, CORTINA);
  for (const z of [41.4, 45.6]) columna('der', z, 1.8, 25.7, 0.6, 2.15, 0, 3, CORTINA);
  columna('der', 51.0, 1.4, 16.0, 0.7, 2.15, 0, 2, VID);

  // ---------- BACK ----------
  columna('fondo', 18.4, 1.1, 48.3, 0.35, 2.2, 0, 2, CORTINA);
  columna('fondo', 22.6, 1.1, 48.3, 0.35, 2.2, 0, 2, CORTINA);
  columna('fondo', 9.3, 1.2, 53.6, 0.95, 2.2, 0, 2, VID);
  columna('fondo', 13.2, 1.1, 53.6, 0.35, 2.2, 0, 2, CORTINA);
}
