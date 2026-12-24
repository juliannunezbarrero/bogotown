export const medidas = { ancho: 11, fondo: 19.8, alto: 3.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e2, FAS = 0xf0f0ec, LAD = 0xa9694a, GRIS = 0x9b9a95,
        OSC = 0x2b2c2e, VID = 0x7d8c98, MET = 0xe9e9e6;
  const H = 2.7, T = 3.12;

  // Single-storey massing, following the lot outline and its side patio
  caja(0, 6.6, 0, H, 0, 1.3, 'liso', BL);
  caja(7.7, 9.5, 0, H, 0, 1.3, 'liso', BL);
  caja(0, 9.5, 0, H, 1.3, 8.5, 'liso', BL);
  caja(3.2, 9.5, 0, H, 8.5, 11.5, 'liso', BL);
  caja(0, 9.5, 0, H, 11.5, 19.6, 'liso', BL);
  caja(9.5, 11, 0, H, 0.8, 19.6, 'liso', BL);

  // Flat roof slab
  caja(0, 9.6, H, T, -0.45, 8.5, 'liso', FAS);
  caja(3.2, 9.6, H, T, 8.5, 11.5, 'liso', FAS);
  caja(0, 9.6, H, T, 11.5, 19.6, 'liso', FAS);
  caja(9.6, 11, H, T, 0.3, 19.6, 'liso', FAS);

  // Weathered roof surface
  techo(0.15, 9.6, -0.3, 8.35, T + 0.015, 'concreto', GRIS);
  techo(3.35, 9.6, 8.35, 11.65, T + 0.015, 'concreto', GRIS);
  techo(0.15, 9.6, 11.65, 19.45, T + 0.015, 'concreto', GRIS);
  techo(9.6, 10.85, 0.45, 19.45, T + 0.015, 'concreto', GRIS);

  // Low roof kerbs
  caja(0, 0.15, T, T + 0.12, -0.45, 8.5, 'liso', FAS);
  caja(0, 0.15, T, T + 0.12, 11.5, 19.6, 'liso', FAS);
  caja(10.85, 11, T, T + 0.12, 0.3, 19.6, 'liso', FAS);
  caja(0.15, 10.85, T, T + 0.12, 19.45, 19.6, 'liso', FAS);
  caja(0.15, 3.35, T, T + 0.12, 8.35, 8.5, 'liso', FAS);
  caja(0.15, 3.35, T, T + 0.12, 11.5, 11.65, 'liso', FAS);
  caja(3.2, 3.35, T, T + 0.12, 8.5, 11.5, 'liso', FAS);

  // Deeper entrance canopy on the left part, with its thin top flashing
  caja(0, 6.7, H - 0.06, T + 0.04, -1.35, -0.45, 'liso', FAS);
  caja(0, 6.7, T + 0.04, T + 0.1, -1.4, -0.3, 'concreto', 0xb9b8b2);
  caja(6.7, 9.6, T, T + 0.06, -0.5, -0.3, 'concreto', 0xb9b8b2);
  caja(9.6, 10.85, T, T + 0.06, 0.25, 0.45, 'concreto', 0xb9b8b2);

  // Brick pier / chimney passing through the canopy
  caja(3.9, 5.1, 0, 3.7, -0.6, 0.5, 'ladrillo', LAD);
  caja(3.84, 5.16, 3.7, 3.8, -0.66, 0.56, 'ladrillo', 0x95593d);
  caja(4.1, 4.9, 3.8, 3.85, -0.4, 0.3, 'concreto', 0x77736c);

  // Brick pier at the left end
  caja(0, 0.4, 0, H, -0.35, 0, 'ladrillo', LAD);

  // Glazing under the canopy
  ventana('frente', 0.65, 1.95, 0.75, 2.45, 0, {vidrio: VID, marco: MET, nx: 2});
  ventana('frente', 2.25, 3.65, 0.1, 2.45, 0, {vidrio: VID, marco: MET, nx: 2, ny: 2});
  ventana('frente', 5.3, 6.4, 0.1, 2.45, 0, {vidrio: 0x56616a, marco: MET, nx: 2});
  caja(0.5, 2.1, 0, 0.7, -0.12, 0, 'ladrillo', LAD);

  // Recessed dark entrance
  pano('frente', 6.6, 7.7, 0, H, 1.28, 'liso', 0x55534f);
  caja(6.75, 7.55, 0.06, 2.2, 1.2, 1.3, 'metal', OSC);
  ventana('frente', 6.75, 7.55, 2.26, 2.62, 1.27, {vidrio: 0x4b555d, marco: OSC, nx: 2});
  caja(7.4, 7.46, 0.95, 1.2, 1.14, 1.2, 'metal', 0xb8b8b4);
  caja(6.6, 7.7, 0, 0.06, -0.1, 1.3, 'ladrillo', 0x94604a);

  // White right wall: blinds window over a brick base
  ventana('frente', 7.95, 9.35, 1.1, 2.4, 0, {vidrio: 0x8796a0, marco: MET, nx: 3});
  caja(7.7, 9.5, 0, 0.95, -0.15, 0, 'ladrillo', LAD);
  caja(7.7, 9.5, 0.95, 1.01, -0.19, 0, 'concreto', 0xc9c6be);

  // White lattice gate on the set-back right strip
  pano('frente', 9.6, 10.95, 0.05, 2.6, 0.785, 'liso', 0x4a4b4b);
  caja(9.6, 10.95, 0.05, 0.6, 0.72, 0.8, 'metal', MET);
  for (let i = 0; i <= 9; i++) {
    const x = 9.6 + i * 0.145;
    caja(x, x + 0.04, 0.6, 2.6, 0.73, 0.8, 'metal', MET);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 0.65 + j * 0.315;
    caja(9.6, 10.95, y, y + 0.04, 0.72, 0.8, 'metal', MET);
  }

  // Dark skylight and roof equipment behind the chimney
  caja(5.7, 7.5, T, T + 0.22, 1.2, 2.5, 'metal', 0x73777a);
  inclinado(5.75, 7.45, T + 0.24, 1.25, T + 0.24, 2.45, 'vidrio', 0x3b444b);
  caja(5.5, 5.62, T, T + 0.4, 2.1, 2.22, 'metal', 0x8b8d8e);
  caja(4.6, 6.2, T, T + 0.25, 12.8, 14.4, 'metal', 0x85898b);
  inclinado(4.65, 6.15, T + 0.27, 12.85, T + 0.27, 14.35, 'vidrio', 0x4b565e);

  // Side patio openings
  ventana('fondo', 0.6, 2.4, 0.9, 2.3, 8.5, {vidrio: VID, marco: MET, nx: 2});
  ventana('izq', 9.2, 10.8, 0.1, 2.35, 3.2, {vidrio: VID, marco: MET, nx: 2});
  ventana('frente', 0.6, 2.4, 0.9, 2.3, 11.5, {vidrio: VID, marco: MET, nx: 2});

  // Rear elevation (inferred)
  ventana('fondo', 0.9, 2.9, 0.9, 2.3, 19.6, {vidrio: VID, marco: MET, nx: 2});
  ventana('fondo', 4.1, 6.5, 0.1, 2.35, 19.6, {vidrio: VID, marco: MET, nx: 3});
  ventana('fondo', 7.8, 9.9, 0.9, 2.3, 19.6, {vidrio: VID, marco: MET, nx: 2});
}
