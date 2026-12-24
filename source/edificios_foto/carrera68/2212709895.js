export const medidas = { ancho: 9.1, fondo: 17.8, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, CREMA = 0xcfcbc0, VERDE = 0x566b43, VERDE2 = 0x465a38;
  const LAD = 0x5e342b, VID = 0x27313a, MARCO = 0x3a322d, GRIS = 0x8d8c86;

  // ---------- Ground floor (set back under the upper storey) ----------
  caja(0.8, 9.1, 0, 2.75, 0.6, 17.8, 'liso', CREMA);
  caja(0.76, 9.1, 0, 0.35, 0.56, 17.8, 'concreto', GRIS);

  // ---------- First slab, green band ----------
  caja(0.4, 9.1, 2.7, 3.05, -0.1, 17.8, 'liso', VERDE);

  // ---------- Second storey, with recessed balcony on the left side ----------
  caja(0.5, 9.1, 3.05, 5.6, 0, 3.2, 'liso', BLANCO);
  caja(2.0, 9.1, 3.05, 5.6, 3.2, 8.9, 'liso', CREMA);
  caja(0.5, 9.1, 3.05, 5.6, 8.9, 17.8, 'liso', CREMA);

  // Green eave around the second storey, and terrace floor
  caja(0, 9.1, 5.6, 6.1, -0.6, 17.8, 'liso', VERDE);
  caja(0.05, 9.1, 6.1, 6.16, -0.55, 17.75, 'concreto', 0x9b9a92);

  // ---------- Third storey, set back ----------
  caja(1.5, 7.4, 6.1, 8.55, 1.8, 13, 'liso', BLANCO);
  caja(1.0, 7.8, 8.55, 8.95, 1.2, 13.4, 'liso', VERDE);
  caja(1.1, 7.7, 8.95, 9.0, 1.3, 13.3, 'concreto', 0x8f8d86);
  // Stair / tank box on the roof
  caja(3.0, 5.2, 8.95, 9.7, 5, 7.6, 'ladrillo', 0x8a5243);
  caja(2.85, 5.35, 9.7, 9.9, 4.85, 7.75, 'liso', VERDE);

  // ---------- MAIN FACADE, second storey ----------
  caja(0.45, 4.1, 3.05, 3.95, -0.08, 0.02, 'ladrillo', LAD);
  ventana('frente', 0.6, 2.2, 3.98, 5.5, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 2.45, 4.0, 3.98, 5.5, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(2.22, 2.43, 3.05, 5.6, -0.1, 0.02, 'liso', BLANCO);
  caja(4.1, 5.3, 2.75, 5.6, -0.3, 0.02, 'liso', 0xf0efeb);
  caja(5.3, 6.6, 3.05, 5.6, -0.08, 0.02, 'ladrillo', LAD);
  caja(6.6, 7.7, 2.75, 5.6, -0.3, 0.02, 'liso', 0xf0efeb);
  caja(7.7, 9.1, 3.05, 3.95, -0.08, 0.02, 'ladrillo', LAD);
  ventana('frente', 7.8, 9.0, 3.98, 5.5, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});

  // ---------- MAIN FACADE, ground floor ----------
  ventana('frente', 1.0, 2.2, 0.36, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 2.5, 3.9, 0.95, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(2.4, 4.0, 0.35, 0.9, 0.52, 0.62, 'ladrillo', LAD);
  // Entrance door
  caja(4.35, 5.3, 0, 2.25, 0.54, 0.62, 'metal', 0x4a3a32);
  ventana('frente', 4.45, 5.2, 1.3, 2.15, 0.54, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
  // White garage door with ribs
  caja(5.75, 8.85, 0, 2.3, 0.52, 0.62, 'metal', 0xdedcd6);
  for (let i = 0; i <= 10; i++) {
    const x = 5.75 + i * 0.304;
    caja(x, x + 0.05, 0.05, 2.28, 0.48, 0.53, 'metal', 0xb9b7b0);
  }
  // Light canopy over the garage
  caja(5.5, 9.1, 2.42, 2.52, -0.9, 0.62, 'metal', 0xd9dad8);

  // ---------- LEFT FACADE (long street side), second storey ----------
  // White projecting volume beside the corner
  caja(0.2, 0.52, 2.75, 5.6, 0.45, 3.2, 'liso', 0xf0efeb);
  // Recessed balcony
  caja(0.35, 0.5, 2.95, 3.95, 3.2, 8.9, 'liso', VERDE);
  caja(0.3, 0.55, 3.95, 4.03, 3.2, 8.9, 'liso', VERDE2);
  ventana('izq', 3.5, 5.6, 3.1, 5.4, 2.0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 6.3, 8.6, 3.1, 5.4, 2.0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // Logo sign
  caja(0.24, 0.36, 2.75, 3.85, 6.4, 8.8, 'liso', 0xe9edf2);
  aviso('izq', 6.4, 8.8, 2.75, 3.85, 0.23, 'YRM', {fondo: 0xe9edf2, tinta: 0x1d50a8});
  // Narrow window
  ventana('izq', 9.1, 10.6, 3.5, 5.5, 0.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  // Tall white louvred panel
  caja(0.32, 0.52, 2.3, 5.5, 10.8, 13.2, 'liso', 0x77756f);
  caja(0.2, 0.52, 2.2, 5.55, 10.75, 10.9, 'liso', BLANCO);
  caja(0.2, 0.52, 2.2, 5.55, 13.1, 13.25, 'liso', BLANCO);
  for (let i = 0; i < 14; i++) {
    const y = 2.32 + i * 0.235;
    caja(0.22, 0.34, y, y + 0.12, 10.9, 13.1, 'liso', 0xe2e0d9);
  }
  // Rear pair of wide windows
  ventana('izq', 13.5, 15.4, 3.5, 5.5, 0.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 15.6, 17.5, 3.5, 5.5, 0.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(0.42, 0.52, 3.05, 3.42, 13.4, 17.8, 'liso', VERDE);

  // ---------- LEFT FACADE, ground floor ----------
  ventana('izq', 0.9, 2.7, 0.8, 2.5, 0.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 3.5, 5.7, 0.4, 2.5, 0.8, {vidrio: VID, marco: 0xd8d8d4, nx: 4, ny: 2});
  caja(0.74, 0.82, 0, 2.3, 6.2, 7.3, 'metal', 0x4a3a32);
  ventana('izq', 7.8, 10.3, 0.8, 2.5, 0.8, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  ventana('izq', 11.0, 13.0, 0.9, 2.15, 0.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 13.6, 15.4, 0.9, 2.5, 0.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 15.7, 17.5, 0.9, 2.5, 0.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});

  // ---------- Third storey openings ----------
  ventana('izq', 2.0, 3.8, 6.4, 8.35, 1.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 6.0, 7.0, 7.3, 8.3, 1.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 9.6, 11.4, 6.4, 8.35, 1.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 4.6, 6.4, 6.4, 8.35, 1.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  baranda('izq', 1.7, 4.2, 6.1, 0.9, {alto: 0.9, color: 0x3b3b3b, cada: 0.2});
  baranda('izq', 9.2, 11.8, 6.1, 0.9, {alto: 0.9, color: 0x3b3b3b, cada: 0.2});
  baranda('frente', 4.2, 6.8, 6.1, 0.9, {alto: 0.9, color: 0x3b3b3b, cada: 0.2});

  // ---------- Party side: low parapet on the terrace ----------
  caja(8.95, 9.1, 6.1, 6.9, 0, 17.8, 'liso', CREMA);
  // ---------- Rear parapet and back facade ----------
  caja(0.5, 9.1, 6.1, 6.9, 17.6, 17.8, 'liso', CREMA);
  // Back windows sit in a wall plane just inside the lot
  rejilla(1.0, 8.8, 3.3, 5.5, 3, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0 + 0.5, y1 - 0.1, 17.8, 'vidrio', VID);
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 2.4, 3.8, 6.95, 8.2, 13, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.0, 6.4, 6.95, 8.2, 13, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 4.5, 5.7, 7.2, 8.2, 7.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 9.0, 10.2, 7.2, 8.2, 7.4, {vidrio: VID, marco: MARCO, nx: 2});
}
