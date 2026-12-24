export const medidas = { ancho: 8.4, fondo: 3.3, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5a45, LAD_OSC = 0x7a4838, BLOQUE = 0xa87c66;
  const GRIS = 0x78766a, BANDA = 0x8d8d84, TEJA = 0x77756b, CREMA = 0xd8cfb8;
  const VID = 0x6f7d84, MARCO = 0xb9bab5;
  const XB = 4.4;            // left corner of the brick gable volume
  const XG = 1.0, ZG = 1.08; // left edge and setback of the grey volume

  // Corrugated sheet sloping along x, with waves repeating along z
  function tejaX(x0, y0, x1, y1, z0, z1, n, color){
    const d = (z1 - z0) / (2 * n);
    for (let i = 0; i < 2 * n; i++){
      const a = z0 + i * d, b = a + d;
      const ha = i % 2 ? 0.05 : 0, hb = i % 2 ? 0 : 0.05;
      cuad([x0, y0 + ha, a], [x1, y1 + ha, a], [x1, y1 + hb, b], [x0, y0 + hb, b], 'metal', color);
    }
  }
  // Corrugated sheet sloping along z, with waves repeating along x
  function tejaZ(x0, x1, y0, z0, y1, z1, n, color){
    const d = (x1 - x0) / (2 * n);
    for (let i = 0; i < 2 * n; i++){
      const a = x0 + i * d, b = a + d;
      const ha = i % 2 ? 0.07 : 0, hb = i % 2 ? 0 : 0.07;
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], 'liso', color);
    }
  }

  // ---------- Brick gable volume, on the street line ----------
  caja(XB, 8.4, 0, 6.95, 0, 3.3, 'ladrillo', LAD);
  cuad([XB, 6.95, 0], [8.4, 6.95, 0], [8.4, 7.42, 0], [7.9, 7.5, 0], 'ladrillo', LAD);
  cuad([XB, 6.95, 3.3], [8.4, 6.95, 3.3], [8.4, 7.42, 3.3], [7.9, 7.5, 3.3], 'ladrillo', LAD);
  pano('der', 0, 3.3, 6.95, 7.42, 8.4, 'ladrillo', LAD);

  // Concrete ring beams at each floor
  for (const y of [2.0, 4.2, 6.27]) caja(XB, 8.4, y, y + 0.19, -0.025, 0.02, 'concreto', BANDA);
  // Concrete coping following the gable
  cuad([XB, 6.81, -0.025], [7.9, 7.36, -0.025], [7.9, 7.5, -0.025], [XB, 6.95, -0.025], 'concreto', BANDA);
  cuad([7.9, 7.36, -0.025], [8.4, 7.28, -0.025], [8.4, 7.42, -0.025], [7.9, 7.5, -0.025], 'concreto', BANDA);

  // Gable roof with its eave overhanging the left return
  tejaX(4.12, 6.906, 7.9, 7.5, -0.05, 3.3, 18, TEJA);
  tejaX(7.9, 7.5, 8.4, 7.42, -0.05, 3.3, 18, TEJA);

  // Rendered left return with the two small windows
  caja(XB - 0.03, XB + 0.01, 0, 6.9, 0.04, ZG, 'concreto', GRIS);
  ventana('izq', 0.42, 0.82, 3.65, 4.2, XB - 0.03, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
  ventana('izq', 0.42, 0.82, 5.65, 6.2, XB - 0.03, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});

  // ---------- Set-back volume: blank grey wall, windows facing left ----------
  caja(XG, XB, 0, 6.5, ZG + 0.06, 3.3, 'ladrillo', BLOQUE);
  caja(XG + 0.12, XB, 0, 6.5, ZG, ZG + 0.08, 'concreto', GRIS);
  cuad([XG, 6.5, ZG], [XB, 6.5, ZG], [XB, 6.9, ZG], [XG, 6.5, ZG], 'concreto', GRIS);
  cuad([XG, 6.5, 3.3], [XB, 6.5, 3.3], [XB, 6.9, 3.3], [XG, 6.5, 3.3], 'concreto', GRIS);
  // Faint slab joints in the render
  caja(XG + 0.12, XB - 0.03, 4.26, 4.32, ZG - 0.012, ZG + 0.02, 'concreto', 0x6c6a5f);
  caja(XG + 0.12, XB - 0.03, 3.4, 3.43, ZG - 0.008, ZG + 0.02, 'concreto', 0x706e63);
  tejaX(0.72, 6.467, XB, 6.9, ZG - 0.05, 3.3, 14, TEJA);

  // Left facade: two windows per floor
  caja(XG - 0.02, XG + 0.02, 4.28, 4.45, ZG + 0.06, 3.3, 'concreto', 0x9a9184);
  for (const y of [2.95, 5.0]){
    for (const z of [1.42, 2.42]){
      ventana('izq', z, z + 0.62, y, y + 1.2, XG, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
      caja(XG - 0.07, XG + 0.01, y - 0.05, y, z - 0.04, z + 0.66, 'concreto', 0xa8a294);
    }
  }

  // Ground-floor glazing to the patio (inferred; hidden from the street by the wall)
  ventana('frente', 1.4, 2.75, 0.1, 2.25, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 2.95, 4.2, 0.1, 2.25, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Perimeter wall ----------
  caja(0, XB, 0, 2.36, 0, 0.15, 'ladrillo', LAD);
  caja(0, XB, 2.36, 2.7, -0.008, 0.15, 'ladrillo', LAD_OSC);
  // Vertical joints of the soldier course
  for (let i = 1; i < 44; i++){
    const x = i * 0.1;
    pano('frente', x - 0.006, x + 0.006, 2.38, 2.7, -0.012, 'liso', 0x94796a);
  }
  caja(0, XB, 2.0, 2.19, -0.025, 0.02, 'concreto', BANDA);
  caja(0, 0.18, 0, 2.0, -0.025, 0.02, 'concreto', 0xb0afa7);
  caja(1.95, 2.17, 0, 2.0, -0.025, 0.02, 'concreto', BANDA);
  // Patio side and back walls
  caja(0, 0.12, 0, 2.7, 0.15, 3.3, 'ladrillo', LAD);
  caja(0.12, XG, 0, 2.7, 3.18, 3.3, 'ladrillo', LAD);

  // Corrugated patio covers showing above the wall
  tejaZ(0, XG, 2.69, 0.06, 2.78, 3.3, 5, CREMA);
  tejaZ(XG, 2.4, 2.69, 0.06, 2.84, ZG, 7, CREMA);
  tejaZ(3.6, XB - 0.03, 2.67, 0.08, 2.85, ZG, 4, 0x8e9294);

  // ---------- Back: rendered party wall with slab lines ----------
  for (const y of [2.0, 4.2]) pano('fondo', XG, 8.4, y, y + 0.19, 3.3, 'concreto', BANDA);

  // ---------- TV antenna ----------
  const AL = 0xa9aaa6;
  caja(3.18, 3.22, 6.6, 7.98, 1.58, 1.62, 'metal', AL);
  caja(2.72, 3.68, 7.93, 7.96, 1.585, 1.615, 'metal', AL);
  for (let i = 0; i < 5; i++){
    const x = 2.74 + i * 0.225, l = 0.28 + i * 0.045;
    caja(x, x + 0.018, 7.95, 7.97, 1.6 - l, 1.6 + l, 'metal', AL);
  }
}
