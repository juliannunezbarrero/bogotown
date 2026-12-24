// NOTE: in all five photos the hedge completely hides the building. Only its footprint comes from data (cadastre).
// The height, roof, openings and colours are inferred: a low single-storey house that stays below the hedge line.
export const medidas = { ancho: 15.4, fondo: 24.6, alto: 4.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe4dccb, ZOCALO = 0x8a7f73, TEJA = 0x9c5a40, CABALLETE = 0x87492f;
  const MADERA = 0x5b4030, MARCO = 0xf0ece2, VIDRIO = 0x5d7078, LOSA = 0x9b978e;
  const H = 2.9;

  // Solid volumes, following the L-shaped outline and its rear courtyard
  const volumen = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, H, z0, z1, 'liso', MURO);
    caja(x0 - 0.03, x1 + 0.03, 0, 0.35, z0 - 0.03, z1 + 0.03, 'concreto', ZOCALO);
  };
  volumen(0.3, 7.9, 0.3, 19.6);
  volumen(7.8, 15.1, 2.8, 10.8);
  volumen(7.8, 11.0, 10.7, 18.7);
  volumen(2.9, 15.0, 18.7, 24.1);

  // Gable roof with its ridge along z
  const techoZ = (x0, x1, z0, z1, w0, w1, g0, g1, yr) => {
    const xm = (x0 + x1) / 2;
    cuad([x0, H, z0], [x0, H, z1], [xm, yr, z1], [xm, yr, z0], 'ladrillo', TEJA);
    cuad([x1, H, z0], [x1, H, z1], [xm, yr, z1], [xm, yr, z0], 'ladrillo', TEJA);
    const ya = H + (yr - H) * (w0 - x0) / (xm - x0);
    for (const z of [g0, g1]) {
      cuad([w0, H, z], [xm, H, z], [xm, yr, z], [w0, ya, z], 'liso', MURO);
      cuad([w1, H, z], [xm, H, z], [xm, yr, z], [w1, ya, z], 'liso', MURO);
    }
    for (const z of [z0, z1]) {
      cuad([x0, H - 0.14, z], [x0, H, z], [xm, yr, z], [xm, yr - 0.14, z], 'liso', MADERA);
      cuad([x1, H - 0.14, z], [x1, H, z], [xm, yr, z], [xm, yr - 0.14, z], 'liso', MADERA);
    }
    caja(x0, x0 + 0.06, H - 0.14, H + 0.02, z0, z1, 'liso', MADERA);
    caja(x1 - 0.06, x1, H - 0.14, H + 0.02, z0, z1, 'liso', MADERA);
    caja(xm - 0.12, xm + 0.12, yr - 0.1, yr + 0.06, z0, z1, 'ladrillo', CABALLETE);
  };

  // Gable roof with its ridge along x
  const techoX = (x0, x1, z0, z1, w0, w1, gables, yr) => {
    const zm = (z0 + z1) / 2;
    cuad([x0, H, z0], [x1, H, z0], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TEJA);
    cuad([x0, H, z1], [x1, H, z1], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TEJA);
    const ya = H + (yr - H) * (w0 - z0) / (zm - z0);
    for (const x of gables) {
      cuad([x, H, w0], [x, H, zm], [x, yr, zm], [x, ya, w0], 'liso', MURO);
      cuad([x, H, w1], [x, H, zm], [x, yr, zm], [x, ya, w1], 'liso', MURO);
    }
    for (const x of [x0, x1]) {
      cuad([x, H - 0.14, z0], [x, H, z0], [x, yr, zm], [x, yr - 0.14, zm], 'liso', MADERA);
      cuad([x, H - 0.14, z1], [x, H, z1], [x, yr, zm], [x, yr - 0.14, zm], 'liso', MADERA);
    }
    caja(x0, x1, yr - 0.1, yr + 0.06, zm - 0.12, zm + 0.12, 'ladrillo', CABALLETE);
  };

  techoZ(0.02, 8.08, 0.1, 19.8, 0.3, 7.9, 0.3, 19.6, 4.5);
  techoX(4.05, 15.36, 2.52, 11.08, 2.8, 10.8, [15.1], 4.5);
  techoX(2.62, 15.26, 18.42, 24.38, 18.7, 24.1, [2.9, 15.0], 4.1);

  // Eave boards of the two cross roofs
  caja(8.08, 15.36, H - 0.14, H + 0.02, 2.52, 2.58, 'liso', MADERA);
  caja(11.2, 15.36, H - 0.14, H + 0.02, 11.02, 11.08, 'liso', MADERA);
  caja(2.62, 15.26, H - 0.14, H + 0.02, 24.32, 24.38, 'liso', MADERA);
  caja(11.2, 15.26, H - 0.14, H + 0.02, 18.42, 18.48, 'liso', MADERA);

  // Flat slab over the rear connecting wing
  caja(7.85, 11.2, H - 0.12, H + 0.06, 10.9, 18.6, 'concreto', LOSA);

  const vent = (cara, a0, a1, p, y0 = 0.95, y1 = 2.3, nx = 2) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, nx, ny: 1 });
    const b0 = a0 - 0.08, b1 = a1 + 0.08, s0 = y0 - 0.1, s1 = y0 - 0.02;
    if (cara === 'frente') caja(b0, b1, s0, s1, p - 0.12, p + 0.02, 'concreto', LOSA);
    if (cara === 'fondo') caja(b0, b1, s0, s1, p - 0.02, p + 0.12, 'concreto', LOSA);
    if (cara === 'izq') caja(p - 0.12, p + 0.02, s0, s1, b0, b1, 'concreto', LOSA);
    if (cara === 'der') caja(p - 0.02, p + 0.12, s0, s1, b0, b1, 'concreto', LOSA);
  };

  // Main facade
  vent('frente', 1.1, 3.3, 0.3, 0.95, 2.3, 3);
  vent('frente', 4.9, 7.1, 0.3, 0.95, 2.3, 3);
  vent('frente', 10.6, 12.3, 2.8);
  vent('frente', 13.0, 14.6, 2.8);

  // Entrance set back beside the front wing
  caja(8.45, 9.65, 0, 2.3, 2.72, 2.82, 'liso', MARCO);
  caja(8.55, 9.55, 0.12, 2.2, 2.68, 2.74, 'liso', MADERA);
  caja(9.38, 9.44, 1.0, 1.2, 2.63, 2.69, 'metal', 0xb5b0a4);
  caja(8.3, 9.8, 0, 0.12, 2.35, 2.82, 'concreto', LOSA);

  // Left side
  for (let i = 0; i < 5; i++) {
    const z = 1.8 + i * 3.6;
    vent('izq', z, z + 1.5, 0.3);
  }

  // Right side
  vent('der', 4.0, 5.6, 15.1);
  vent('der', 7.8, 9.4, 15.1);
  vent('der', 20.5, 22.1, 15.0);

  // Courtyard
  vent('der', 12.0, 13.5, 11.0);
  vent('der', 15.6, 17.1, 11.0);
  vent('fondo', 12.4, 14.0, 10.8);
  vent('frente', 12.3, 13.9, 18.7);

  // Back
  vent('fondo', 3.9, 5.5, 24.1);
  vent('fondo', 6.8, 8.4, 24.1);
  vent('fondo', 12.2, 13.8, 24.1);
  caja(9.7, 10.8, 0, 2.25, 24.08, 24.18, 'liso', MARCO);
  caja(9.8, 10.7, 0.08, 2.15, 24.16, 24.22, 'liso', MADERA);
}
