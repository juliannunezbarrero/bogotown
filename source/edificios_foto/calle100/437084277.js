export const medidas = { ancho: 7.1, fondo: 22.6, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd4, BLANCO2 = 0xcfccc2, MADERA = 0x35251f, MADERA2 = 0x4a332a;
  const NEGRO = 0x1f1e20, TEJA = 0xa9674c, TEJA2 = 0xbd7b5c, TEJA3 = 0x965640;
  const ROJA = 0xa4483b, ROJA2 = 0xb85a49, ZINC = 0x737c76, ZINC2 = 0x858e87;
  const VID = 0x39444a;

  // Barrel-tile roof: sloped plane plus raised ribs running down the slope
  function tejas(x0, x1, z0, y0, z1, y1, paso, alto, base, c1, c2){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', base);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12, m = (a + b) / 2;
      const c = i % 3 === 1 ? c2 : c1;
      cuad([a, y0, z0], [m, y0 + alto, z0], [m, y1 + alto, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + alto, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alto, z1], 'liso', c);
      cuad([a, y0, z0], [b, y0, z0], [m, y0 + alto, z0], [m, y0 + alto, z0 + 0.01], 'liso', TEJA3);
    }
  }

  // ---------- FRONT SINGLE-STOREY BODY (garage + entrance) ----------
  caja(0.1, 7.1, 0, 2.6, 0.5, 5.2, 'concreto', BLANCO);
  caja(0.1, 0.32, 0, 2.6, 0.1, 0.5, 'concreto', BLANCO);
  caja(3.45, 3.95, 0, 2.6, 0.02, 0.5, 'concreto', BLANCO);
  caja(6.75, 7.1, 0, 2.6, 0.02, 0.5, 'concreto', BLANCO);
  caja(3.43, 3.97, 0, 0.22, 0, 0.5, 'concreto', 0x7d4b3f);
  caja(6.73, 7.1, 0, 0.22, 0, 0.5, 'concreto', 0x7d4b3f);

  // Garage door: dark metal, vertical slats
  caja(0.32, 3.45, 2.36, 2.62, 0.08, 0.5, 'liso', MADERA);
  caja(0.32, 3.45, 0.04, 2.36, 0.34, 0.5, 'metal', NEGRO);
  for (let i = 0; i <= 20; i++){
    const x = 0.34 + i * 0.152;
    caja(x, x + 0.05, 0.06, 2.36, 0.29, 0.35, 'metal', 0x2c2b2d);
  }
  for (const y of [0.06, 0.85, 1.6, 2.26]) caja(0.32, 3.45, y, y + 0.09, 0.27, 0.35, 'metal', 0x262527);
  for (const x of [0.32, 1.3, 2.35, 3.36]) caja(x, x + 0.09, 0.04, 2.36, 0.26, 0.35, 'metal', 0x19191b);
  caja(2.22, 2.3, 1.05, 1.2, 0.23, 0.3, 'metal', 0x8b8880);

  // Entrance gate: timber lattice with turned bars, two leaves
  caja(3.95, 6.75, 0, 0.14, 0.05, 0.5, 'concreto', 0x7d4b3f);
  caja(3.95, 6.75, 2.36, 2.66, 0.06, 0.5, 'liso', MADERA);
  pano('frente', 3.95, 6.75, 0.14, 2.36, 0.47, 'vidrio', 0x4d4a45);
  for (let h = 0; h < 2; h++){
    const a = 3.95 + h * 1.4, b = a + 1.4;
    caja(a, a + 0.11, 0.14, 2.36, 0.2, 0.5, 'liso', MADERA2);
    caja(b - 0.11, b, 0.14, 2.36, 0.2, 0.5, 'liso', MADERA2);
    for (const y of [0.14, 0.62, 1.15, 1.28, 1.8, 2.25]) caja(a + 0.11, b - 0.11, y, y + 0.1, 0.22, 0.5, 'liso', MADERA2);
    for (let i = 0; i < 8; i++){
      const x = a + 0.18 + i * 0.14;
      caja(x, x + 0.05, 0.2, 2.3, 0.27, 0.5, 'liso', MADERA);
      for (const y of [0.42, 0.92, 1.56, 2.05]) caja(x - 0.02, x + 0.07, y, y + 0.07, 0.25, 0.33, 'liso', MADERA2);
    }
  }

  // Roof over the garage: reddish tiles in front, grey corrugated sheet behind
  caja(0.1, 3.5, 2.6, 2.72, 0.05, 5.2, 'liso', BLANCO2);
  tejas(0.02, 3.5, -0.35, 2.64, 1.3, 3.02, 0.22, 0.05, ROJA, ROJA, ROJA2);
  tejas(0.1, 3.5, 1.3, 3.02, 5.2, 3.3, 0.2, 0.03, ZINC, ZINC, ZINC2);
  cuad([0.1, 2.6, 0.1], [0.1, 2.6, 5.2], [0.1, 3.3, 5.2], [0.1, 3.02, 1.3], 'concreto', BLANCO);
  pano('fondo', 0.1, 3.5, 2.6, 3.3, 5.2, 'concreto', BLANCO);

  // Entrance roof: slightly higher clay tiles
  caja(3.5, 7.1, 2.6, 2.78, 0.05, 5.2, 'liso', BLANCO2);
  tejas(3.42, 7.1, -0.45, 2.74, 1.4, 3.26, 0.23, 0.07, TEJA3, TEJA, TEJA2);
  tejas(3.5, 7.1, 1.4, 3.26, 5.2, 3.36, 0.2, 0.03, ZINC, ZINC, ZINC2);
  for (const x of [3.5, 7.1])
    cuad([x, 2.6, 0.05], [x, 2.6, 5.2], [x, 3.36, 5.2], [x, 3.26, 1.4], 'concreto', BLANCO);
  pano('fondo', 3.5, 7.1, 2.6, 3.36, 5.2, 'concreto', BLANCO);
  // Rafter ends under the eaves
  for (let i = 0; i < 7; i++){
    const x = 3.65 + i * 0.55;
    caja(x, x + 0.07, 2.64, 2.75, -0.3, 0.1, 'liso', MADERA);
  }
  for (let i = 0; i < 6; i++){
    const x = 0.25 + i * 0.58;
    caja(x, x + 0.07, 2.57, 2.66, -0.25, 0.12, 'liso', MADERA);
  }

  // ---------- MAIN TWO-STOREY HOUSE ----------
  const yT = z => 6.6 - 0.32 * Math.abs(z - 12.4);
  caja(0, 7.1, 0, 5.0, 7.9, 17.4, 'concreto', BLANCO);
  caja(3.8, 7.1, 0, 2.7, 5.2, 7.9, 'concreto', BLANCO);
  techo(3.8, 7.1, 5.2, 7.9, 2.72, 'concreto', 0x8d8a83);

  // Gable ends (party walls)
  for (const x of [0, 7.1])
    cuad([x, 5.0, 7.9], [x, 5.0, 12.4], [x, 5.0, 17.4], [x, 6.6, 12.4], 'concreto', BLANCO2);
  pano('frente', 0, 7.1, 5.0, yT(7.9), 7.9, 'concreto', BLANCO);

  // Upper left window
  ventana('frente', 1.35, 2.85, 3.5, 4.6, 7.9, {vidrio: VID, marco: MADERA, grosor: 0.11, saliente: 0.08, nx: 3, ny: 2});
  caja(1.25, 2.95, 3.4, 3.49, 7.76, 7.9, 'liso', MADERA);
  // Patio glazing on the ground floor
  ventana('frente', 0.5, 3.3, 0.1, 2.3, 7.9, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 4, ny: 1});

  // Projecting dark timber bay on the upper right
  caja(3.8, 7.1, 2.7, 4.76, 6.8, 7.9, 'liso', MADERA);
  caja(3.8, 7.1, 3.5, 3.6, 6.7, 6.82, 'liso', MADERA2);
  caja(3.8, 7.1, 2.7, 2.84, 6.7, 6.82, 'liso', MADERA2);
  for (let i = 0; i <= 18; i++){
    const x = 3.82 + i * 0.178;
    caja(x, x + 0.05, 2.84, 3.5, 6.75, 6.82, 'liso', MADERA2);
  }
  ventana('frente', 3.92, 4.72, 3.62, 4.6, 6.8, {vidrio: VID, marco: MADERA2, grosor: 0.07, nx: 2, ny: 2});
  ventana('frente', 4.8, 6.1, 3.62, 4.6, 6.8, {vidrio: 0x56636a, marco: MADERA2, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 6.18, 6.98, 3.62, 4.6, 6.8, {vidrio: VID, marco: MADERA2, grosor: 0.07, nx: 2, ny: 2});
  ventana('izq', 6.92, 7.78, 3.62, 4.6, 3.8, {vidrio: VID, marco: MADERA2, grosor: 0.07, nx: 2, ny: 2});

  // Main clay-tile gable roof; the eave comes lower over the bay
  tejas(0, 3.7, 7.4, yT(7.4), 12.4, 6.6, 0.24, 0.07, TEJA3, TEJA, TEJA2);
  tejas(3.7, 7.1, 6.4, yT(6.4), 12.4, 6.6, 0.24, 0.07, TEJA3, TEJA, TEJA2);
  tejas(0, 7.1, 17.4, 5.0, 12.4, 6.6, 0.24, 0.07, TEJA3, TEJA, TEJA2);
  caja(0, 7.1, 6.56, 6.7, 12.28, 12.52, 'liso', TEJA2);
  // Dark eave boards
  caja(0, 3.7, 4.88, 5.0, 7.4, 7.9, 'liso', MADERA);
  caja(3.7, 7.1, 4.57, 4.69, 6.4, 6.85, 'liso', MADERA);
  cuad([3.8, 4.7, 6.8], [3.8, 4.7, 7.9], [3.8, yT(7.9), 7.9], [3.8, yT(6.8), 6.8], 'liso', MADERA);
  cuad([7.1, 4.7, 6.8], [7.1, 4.7, 7.9], [7.1, yT(7.9), 7.9], [7.1, yT(6.8), 6.8], 'liso', MADERA);

  // White chimney with vents and small tiled cap
  caja(5.35, 6.05, 5.7, 7.05, 10.5, 11.15, 'concreto', BLANCO);
  caja(5.27, 6.13, 7.05, 7.13, 10.42, 11.23, 'concreto', BLANCO2);
  caja(5.42, 5.98, 7.13, 7.3, 10.57, 11.08, 'liso', 0x3a3532);
  for (const x of [5.35, 5.93]) for (const z of [10.5, 11.03])
    caja(x, x + 0.12, 7.13, 7.3, z, z + 0.12, 'concreto', BLANCO);
  caja(5.27, 6.13, 7.3, 7.38, 10.42, 11.23, 'liso', TEJA);
  caja(5.42, 5.98, 7.38, 7.47, 10.57, 11.08, 'liso', TEJA2);

  // ---------- REAR: single-storey wing around the back patio ----------
  caja(0, 3.8, 0, 2.75, 17.4, 20.3, 'concreto', BLANCO2);
  caja(0, 7.1, 0, 2.75, 20.3, 22.45, 'concreto', BLANCO2);
  techo(0, 3.8, 17.4, 20.3, 2.77, 'concreto', 0x8d8a83);
  tejas(0, 7.1, 22.45, 2.77, 20.3, 3.2, 0.24, 0.06, TEJA3, TEJA, TEJA2);
  pano('frente', 0, 7.1, 2.75, 3.2, 20.3, 'concreto', BLANCO2);
  for (const x of [0, 7.1])
    cuad([x, 2.75, 20.3], [x, 2.75, 21.4], [x, 2.75, 22.45], [x, 3.2, 20.3], 'concreto', BLANCO2);

  // Rear and patio windows
  ventana('fondo', 0.8, 2.6, 3.45, 4.6, 17.4, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 4.4, 6.4, 3.45, 4.6, 17.4, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 4.3, 6.6, 0.1, 2.3, 17.4, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('der', 18.0, 19.7, 0.9, 2.2, 3.8, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  ventana('frente', 4.6, 6.3, 0.9, 2.2, 20.3, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
}
