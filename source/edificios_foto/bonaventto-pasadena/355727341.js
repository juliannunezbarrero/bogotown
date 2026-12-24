export const medidas = { ancho: 9.0, fondo: 24.0, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e2, BL2 = 0xd6d7d6, LAD = 0x8a4a38, LAD2 = 0x713a2d;
  const MB = 0xf0f0ee, VID = 0x8f9899, OSC = 0x2a2b2d, GRIS = 0x8d8c88;

  // ---------- Volumes ----------
  // Ground floor, left part (recessed under the upper floor)
  caja(0.1, 6.4, 0, 2.6, 0.95, 13.2, 'liso', BL2);
  // Ground floor, right part (brick front)
  caja(6.4, 9.0, 0, 2.6, 0.62, 17.5, 'ladrillo', LAD);
  // Projecting upper floor, left
  caja(0.1, 6.4, 2.6, 5.55, 0.02, 13.2, 'liso', BL);
  // Set back upper floor, right
  caja(6.4, 9.0, 2.6, 5.55, 0.62, 17.5, 'liso', BL);
  // Rear wing, two storeys
  caja(3.7, 6.4, 0, 5.55, 13.2, 17.5, 'liso', BL2);
  // Rear service wing, one storey
  caja(6.0, 9.0, 0, 2.75, 17.5, 23.9, 'liso', BL2);

  // ---------- Roof slabs with projecting eaves ----------
  caja(0.1, 6.65, 5.55, 5.85, -0.45, 13.2, 'liso', MB);
  caja(6.65, 9.0, 5.55, 5.85, 0.1, 17.5, 'liso', MB);
  caja(3.7, 6.65, 5.55, 5.85, 13.2, 17.5, 'liso', MB);
  techo(0.3, 6.5, -0.25, 13.0, 5.87, 'concreto', GRIS);
  techo(6.5, 8.8, 0.3, 17.3, 5.87, 'concreto', GRIS);
  techo(3.9, 6.5, 13.0, 17.3, 5.87, 'concreto', GRIS);
  // Metal flashing on the eave edges
  caja(0.1, 6.65, 5.85, 5.9, -0.45, -0.38, 'metal', 0xa9abab);
  caja(6.65, 9.0, 5.85, 5.9, 0.1, 0.17, 'metal', 0xa9abab);
  // Low party walls above the roof
  caja(0.1, 0.25, 5.85, 5.95, 0.6, 13.2, 'concreto', BL2);
  caja(8.85, 9.0, 5.85, 5.95, 0.6, 17.5, 'concreto', BL2);
  // Service wing roof
  caja(6.0, 9.0, 2.75, 2.9, 17.5, 23.9, 'concreto', GRIS);

  // ---------- Upper floor, main facade ----------
  const ventanaAlta = (a0, a1, p) => {
    ventana('frente', a0, a1, 3.42, 5.12, p, {vidrio: VID, marco: MB, grosor: 0.08, saliente: 0.07, nx: 4, ny: 1});
    caja(a0 - 0.12, a1 + 0.12, 3.3, 3.41, p - 0.14, p, 'liso', MB);
  };
  ventanaAlta(0.75, 2.55, 0.02);
  ventanaAlta(3.1, 4.95, 0.02);
  ventanaAlta(6.8, 8.65, 0.62);
  // Bottom edge of the overhang
  caja(0.1, 6.4, 2.54, 2.66, 0.0, 0.95, 'liso', BL2);
  // White band above the brick
  caja(6.4, 9.0, 2.56, 2.66, 0.57, 0.62, 'liso', MB);

  // ---------- Ground floor, left: brick piers ----------
  caja(0.1, 0.55, 0, 2.54, 0.3, 0.95, 'ladrillo', LAD);
  caja(4.85, 5.45, 0, 2.54, 0.3, 0.95, 'ladrillo', LAD);

  // Garage gate: white bars over a dark background
  pano('frente', 0.55, 4.85, 0, 2.54, 0.93, 'liso', OSC);
  const zg0 = 0.82, zg1 = 0.94;
  for (const y of [0.05, 1.2, 2.36]) {
    caja(0.55, 4.85, y, y + 0.09, zg0, zg1, 'metal', MB);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 0.55 + i * (4.3 - 0.09) / 4;
    caja(x, x + 0.09, 0, 2.5, zg0 - 0.02, zg1, 'metal', MB);
  }
  for (let i = 1; i < 32; i++) {
    if (i % 8 === 0) continue;
    const x = 0.575 + i * 4.25 / 32;
    caja(x - 0.025, x + 0.025, 0.08, 2.42, zg0 + 0.02, zg1, 'metal', MB);
  }

  // Entrance door, white metal with slim glass strips
  caja(5.45, 6.4, 0, 0.12, 0.6, 0.95, 'concreto', 0x9a8f86);
  caja(5.5, 6.36, 0.12, 2.42, 0.87, 0.95, 'metal', MB);
  for (let i = 0; i < 3; i++) {
    const x = 5.61 + i * 0.24;
    pano('frente', x, x + 0.15, 0.32, 2.25, 0.86, 'vidrio', 0x39444a);
  }
  caja(6.27, 6.31, 1.1, 1.3, 0.81, 0.87, 'metal', 0x77797a);

  // ---------- Ground floor, right: brick wall ----------
  caja(6.4, 9.0, 0, 0.25, 0.56, 0.62, 'ladrillo', LAD2);
  ventana('frente', 7.0, 7.75, 0.75, 2.25, 0.62, {vidrio: 0x5d686c, marco: MB, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
  caja(6.92, 7.83, 0.66, 0.75, 0.5, 0.62, 'ladrillo', LAD2);
  // House number plate
  caja(6.5, 6.84, 2.1, 2.3, 0.59, 0.62, 'liso', 0xf5f5f0);
  // Doorbell
  caja(6.58, 6.68, 1.3, 1.46, 0.58, 0.62, 'liso', 0xdedfdb);
  // Wall lamp below the upper right corner
  caja(5.72, 5.84, 3.12, 3.26, -0.14, 0.02, 'metal', OSC);
  caja(5.68, 5.88, 3.02, 3.13, -0.2, -0.04, 'metal', OSC);

  // ---------- Back facades ----------
  ventana('fondo', 0.8, 2.9, 3.5, 5.0, 13.2, {vidrio: VID, marco: MB, nx: 3, ny: 1});
  ventana('fondo', 0.7, 3.0, 0.1, 2.2, 13.2, {vidrio: VID, marco: MB, nx: 3, ny: 1});
  ventana('fondo', 4.1, 5.7, 3.5, 5.0, 17.5, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  ventana('fondo', 4.1, 5.6, 0.9, 2.2, 17.5, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  ventana('fondo', 6.8, 8.4, 3.5, 5.0, 17.5, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  ventana('fondo', 6.8, 8.2, 1.0, 2.2, 23.9, {vidrio: VID, marco: MB, nx: 2, ny: 1});

  // ---------- Patio sides ----------
  ventana('izq', 14.4, 16.2, 3.5, 5.0, 3.7, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  ventana('izq', 14.4, 16.2, 0.9, 2.2, 3.7, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  ventana('izq', 20.6, 22.4, 1.0, 2.2, 6.0, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  caja(5.95, 6.0, 0, 2.15, 18.6, 19.5, 'metal', BL2);
}
