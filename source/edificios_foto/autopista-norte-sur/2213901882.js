export const medidas = { ancho: 19, fondo: 17, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85857a, GRIS2 = 0x75766d, PILAR = 0x6d6f68, LAD = 0xa8593c;
  const VID = 0x39444a, MARCO = 0x4a4c4a, CLARO = 0xd2d5d2, CUB = 0x62645f;
  const N = 6, H = 2.65, TOP = 16.1;
  const sill = i => 0.2 + i * H + 0.9;
  const head = i => 0.2 + i * H + 2.45;

  // Main volumes: front body and rear-left body (irregular footprint)
  caja(5.4, 18.9, 0, TOP, 0.6, 10.5, 'concreto', GRIS);
  caja(0.1, 13, 0, TOP, 6, 16.9, 'concreto', GRIS);

  // ---------- MAIN FACADE ----------
  // Projecting central bay: brick with grey piers
  caja(8.9, 15.5, 0, TOP, 0.25, 0.65, 'ladrillo', LAD);
  caja(8.9, 9.8, 0, TOP, 0, 0.65, 'concreto', PILAR);
  caja(14.6, 15.5, 0, TOP, 0, 0.65, 'concreto', PILAR);
  caja(12.03, 12.37, 0, TOP, 0.1, 0.65, 'concreto', PILAR);
  caja(8.9, 15.5, TOP - 0.15, 17.05, 0, 0.8, 'ladrillo', LAD);
  caja(8.85, 15.55, 17.05, 17.13, 0, 0.85, 'concreto', GRIS2);

  // Side bays, slightly set back
  caja(5.9, 8.9, 0, TOP, 0.45, 0.65, 'ladrillo', LAD);
  caja(15.5, 18.4, 0, TOP, 0.45, 0.65, 'ladrillo', LAD);
  caja(5.4, 5.95, 0, TOP, 0.2, 0.65, 'concreto', PILAR);
  caja(18.35, 18.9, 0, TOP, 0.2, 0.65, 'concreto', PILAR);
  caja(5.4, 8.9, TOP - 0.15, 17.05, 0.2, 0.8, 'concreto', GRIS2);
  caja(15.5, 18.9, TOP - 0.15, 17.05, 0.2, 0.8, 'concreto', GRIS2);

  for (let i = 0; i < N; i++) {
    const y0 = sill(i), y1 = head(i);
    const marco = i === 5 ? CLARO : MARCO;
    ventana('frente', 9.84, 11.99, y0, y1, 0.25, {vidrio: VID, marco: marco, nx: 3, ny: 1});
    ventana('frente', 12.41, 14.56, y0, y1, 0.25, {vidrio: VID, marco: marco, nx: 3, ny: 1});
    ventana('frente', 7.05, 8.6, y0, y1, 0.45, {vidrio: VID, marco: CLARO, nx: 2, ny: 1});
    ventana('frente', 15.8, 17.35, y0, y1, 0.45, {vidrio: VID, marco: CLARO, nx: 2, ny: 1});
    // Projecting sills
    caja(9.8, 12.03, y0 - 0.09, y0, 0.14, 0.27, 'concreto', GRIS);
    caja(12.37, 14.6, y0 - 0.09, y0, 0.14, 0.27, 'concreto', GRIS);
    caja(7.0, 8.65, y0 - 0.09, y0, 0.36, 0.47, 'concreto', GRIS);
    caja(15.75, 17.4, y0 - 0.09, y0, 0.36, 0.47, 'concreto', GRIS);
  }
  // Security bars on the lowest floor
  baranda('frente', 9.84, 11.99, sill(0), 0.16, {alto: 1.5, color: 0xb9bcb8, cada: 0.2});
  baranda('frente', 12.41, 14.56, sill(0), 0.16, {alto: 1.5, color: 0xb9bcb8, cada: 0.2});

  // ---------- RECESSED LEFT FRONT, with entrance ----------
  for (let i = 0; i < N; i++) {
    if (i > 0) ventana('frente', 0.9, 2.3, sill(i), head(i), 6, {vidrio: VID, marco: CLARO, nx: 2});
    if (i > 0) ventana('frente', 3.1, 4.5, sill(i), head(i), 6, {vidrio: VID, marco: CLARO, nx: 2});
  }
  ventana('frente', 1.6, 3.8, 0.05, 2.4, 6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.1});
  caja(1.2, 4.2, 2.5, 2.68, 4.9, 6.05, 'concreto', GRIS2);

  // ---------- SIDES AND BACK ----------
  // Brick strips on the grey walls
  pano('der', 4.1, 6.5, 0, TOP, 18.93, 'ladrillo', LAD);
  pano('izq', 10.2, 12.6, 0, TOP, 0.07, 'ladrillo', LAD);
  pano('fondo', 0.7, 5.9, 0, TOP, 16.93, 'ladrillo', LAD);
  pano('fondo', 7.1, 12.4, 0, TOP, 16.93, 'ladrillo', LAD);
  pano('fondo', 13.6, 18.3, 0, TOP, 10.53, 'ladrillo', LAD);

  for (let i = 0; i < N; i++) {
    const y0 = sill(i), y1 = head(i);
    const o = {vidrio: VID, marco: CLARO, nx: 2};
    ventana('der', 1.9, 3.5, y0, y1, 18.9, o);
    ventana('der', 7.3, 8.9, y0, y1, 18.9, o);
    ventana('izq', 2.4, 4.1, y0, y1, 5.4, o);
    ventana('izq', 7.4, 9.0, y0, y1, 0.1, o);
    ventana('izq', 13.7, 15.3, y0, y1, 0.1, o);
    ventana('der', 12.7, 14.4, y0, y1, 13, o);
    ventana('fondo', 1.1, 3.1, y0, y1, 16.93, o);
    ventana('fondo', 3.6, 5.6, y0, y1, 16.93, o);
    ventana('fondo', 7.4, 9.4, y0, y1, 16.93, o);
    ventana('fondo', 9.9, 11.9, y0, y1, 16.93, o);
    ventana('fondo', 13.9, 15.7, y0, y1, 10.53, o);
    ventana('fondo', 16.2, 18.0, y0, y1, 10.53, o);
  }

  // ---------- GLAZED TOP STOREY ----------
  caja(5.6, 18.7, TOP - 0.05, 18.65, 0.75, 10.3, 'liso', 0x92948d);
  caja(0.3, 12.8, TOP - 0.05, 18.55, 6.2, 16.7, 'liso', 0x92948d);

  // Parapets of the remaining walls
  caja(18.7, 18.9, TOP - 0.05, 17.05, 0.8, 10.5, 'concreto', GRIS2);
  caja(5.4, 5.6, TOP - 0.05, 17.05, 0.8, 6, 'concreto', GRIS2);
  caja(12.8, 18.9, TOP - 0.05, 17.05, 10.3, 10.5, 'concreto', GRIS2);
  caja(0.1, 0.3, TOP - 0.05, 17.05, 6, 16.9, 'concreto', GRIS2);
  caja(0.1, 5.6, TOP - 0.05, 17.05, 6, 6.2, 'concreto', GRIS2);
  caja(0.1, 13, TOP - 0.05, 17.05, 16.7, 16.9, 'concreto', GRIS2);
  caja(12.8, 13, TOP - 0.05, 17.05, 10.5, 16.9, 'concreto', GRIS2);

  // Continuous white-framed glazing, broken by slim posts
  const at = {vidrio: 0x87949a, marco: CLARO, nx: 3, ny: 1, grosor: 0.08};
  const bandas = [[5.75, 8.75], [9.0, 12.05], [12.35, 15.4], [15.65, 18.55]];
  for (const b of bandas) ventana('frente', b[0], b[1], 17.16, 18.5, 0.75, at);
  ventana('der', 1.1, 5.2, 17.1, 18.5, 18.7, at);
  ventana('der', 5.7, 9.9, 17.1, 18.5, 18.7, at);
  ventana('izq', 1.1, 5.6, 17.1, 18.5, 5.6, at);
  ventana('frente', 0.6, 5.2, 17.1, 18.4, 6.2, at);
  ventana('izq', 6.8, 11.2, 17.1, 18.4, 0.3, at);
  ventana('izq', 11.7, 16.2, 17.1, 18.4, 0.3, at);
  ventana('fondo', 0.8, 6.3, 17.1, 18.4, 16.7, at);
  ventana('fondo', 6.8, 12.3, 17.1, 18.4, 16.7, at);
  ventana('fondo', 13.3, 18.2, 17.1, 18.5, 10.3, at);
  ventana('der', 11, 16.2, 17.1, 18.4, 12.8, at);

  // ---------- ROOF ----------
  caja(5.35, 18.95, 18.63, 18.87, 0.4, 10.55, 'metal', CUB);
  caja(0.05, 13.05, 18.53, 18.75, 5.95, 16.95, 'metal', CUB);
  // Stair head and water tank enclosure, hidden from the street
  caja(7.6, 11.2, 18.6, 19.5, 8.2, 11.6, 'concreto', GRIS);
  caja(7.5, 11.3, 19.5, 19.6, 8.1, 11.7, 'concreto', GRIS2);
  // Roof seams
  for (let i = 1; i < 9; i++) {
    const x = 5.35 + i * 1.5;
    caja(x - 0.03, x + 0.03, 18.85, 18.92, 0.45, 8.1, 'metal', 0x73756f);
  }
}
