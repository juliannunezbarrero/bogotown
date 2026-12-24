export const medidas = { ancho: 3.0, fondo: 13.1, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2f2f32, GRIS = 0x48484b, ALU = 0xb9bcbd, MARCO = 0x3a3c3e;
  const ROJO = 0xc4262e, AMAR = 0xf4b21b, BLANCO = 0xf2f2f0;
  const VID = [0x35504c, 0x2f4240, 0x3d5a50, 0x34403f];
  const W = 2.8, Z0 = 0.12, Z1 = 13.0;   // glazed wall planes
  const yBase = 0.3, yTop = 3.45, H = 4.6;

  // --- Massing ---
  caja(0, W, 0, 4.2, Z0, Z1, 'liso', GRIS);
  // low plinth
  caja(0, W + 0.08, 0, yBase, Z0 - 0.08, Z1 + 0.05, 'concreto', 0x55565a);

  // --- Dark fascia / parapet ring around the flat roof ---
  caja(0, 2.95, yTop, H, -0.08, 0.2, 'liso', GRIS);
  caja(2.7, 2.95, yTop, H, 0.2, 12.85, 'liso', NEGRO);
  caja(0, 2.95, yTop, H, 12.85, 13.1, 'liso', NEGRO);
  caja(0, 0.18, 4.1, H, 0.2, 12.85, 'liso', NEGRO);
  techo(0.18, 2.7, 0.2, 12.85, 4.22, 'concreto', 0x8d8d8a);
  // thin metal trim under the fascia
  caja(0, 2.98, yTop - 0.07, yTop, -0.1, 0.2, 'metal', ALU);
  caja(2.7, 2.98, yTop - 0.07, yTop, 0.2, 13.0, 'metal', ALU);

  // fascia panel joints
  for (const x of [0.75]) pano('frente', x - 0.012, x + 0.012, yTop + 0.02, H - 0.02, -0.09, 'liso', 0x252527);
  for (let z = 6; z < 12.8; z += 1.6) pano('der', z - 0.012, z + 0.012, yTop + 0.02, H - 0.02, 2.96, 'liso', 0x1f1f21);

  // --- Front glazing (24 Horas face) ---
  const frenteN = 2;
  for (let i = 0; i < frenteN; i++) {
    const a = 0.1 + i * 1.33;
    ventana('frente', a, a + 1.29, yBase, yTop - 0.08, Z0,
      { vidrio: VID[i], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1 });
  }

  // --- Right side glazing (McDonald's face) ---
  const n = 8, z0 = 0.2, paso = 1.25;
  for (let i = 0; i < n; i++) {
    const a = z0 + i * paso;
    if (i === 6) {
      // customer entrance: glazed double door with transom
      ventana('der', a, a + paso - 0.04, 2.45, yTop - 0.08, W,
        { vidrio: VID[1], marco: MARCO, grosor: 0.05, saliente: 0.05 });
      ventana('der', a, a + paso - 0.04, 0.08, 2.4, W + 0.085,
        { vidrio: 0x405552, marco: ALU, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1 });
      caja(W, W + 0.085, 0.3, 2.42, a, a + paso - 0.04, 'metal', MARCO);
      continue;
    }
    ventana('der', a, a + paso - 0.04, yBase, yTop - 0.08, W,
      { vidrio: VID[i % 4], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1 });
  }

  // --- Continuous horizontal aluminium bands wrapping the corner ---
  const bandas = [0.72, 1.36, 2.0, 2.66];
  const puerta0 = z0 + 6 * paso, puerta1 = puerta0 + paso - 0.04;
  for (const y of bandas) {
    caja(0, W + 0.14, y, y + 0.09, Z0 - 0.14, Z0, 'metal', ALU);
    if (y > 2.42) {
      caja(W, W + 0.14, y, y + 0.09, Z0, 10.2, 'metal', ALU);
    } else {
      caja(W, W + 0.14, y, y + 0.09, Z0, puerta0 - 0.03, 'metal', ALU);
      caja(W, W + 0.14, y, y + 0.09, puerta1 + 0.03, 10.2, 'metal', ALU);
    }
  }
  // corner post
  caja(W - 0.08, W + 0.06, yBase, yTop, Z0 - 0.06, Z0 + 0.08, 'metal', MARCO);

  // --- Rear service section on the right side ---
  caja(W, W + 0.06, 0, yTop - 0.07, 10.2, 13.0, 'liso', 0x59595b);
  caja(W + 0.06, W + 0.1, 0, 2.2, 11.2, 12.15, 'metal', 0x77797a);
  pano('der', 10.35, 10.95, 0.9, 2.3, W + 0.07, 'liso', ROJO);
  aviso('der', 10.4, 10.9, 1.5, 2.1, W + 0.08, 'M', { fondo: ROJO, tinta: AMAR });

  // --- Signs ---
  aviso('frente', 1.22, 2.75, 3.76, 4.28, -0.1, '24 Horas', { fondo: GRIS, tinta: BLANCO });
  // round yellow badge
  const cx = 0.99, cy = 4.02, r = 0.17, zp = -0.1, m = 6;
  for (let i = 0; i < m; i++) {
    const a = i * Math.PI / m - Math.PI / 2, b = (i + 1) * Math.PI / m - Math.PI / 2;
    cuad([cx - r * Math.cos(a), cy + r * Math.sin(a), zp],
         [cx + r * Math.cos(a), cy + r * Math.sin(a), zp],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), zp],
         [cx - r * Math.cos(b), cy + r * Math.sin(b), zp], 'liso', AMAR);
  }
  aviso('frente', cx - 0.09, cx + 0.09, cy - 0.09, cy + 0.09, -0.115, 'M', { fondo: AMAR, tinta: NEGRO });
  aviso('der', 0.25, 5.4, 3.56, 4.5, 2.97, "McDonald's", { fondo: NEGRO, tinta: 0xffffff });

  // --- Back: service wall ---
  ventana('fondo', 1.7, 2.5, 2.1, 2.8, Z1,
    { vidrio: 0x3b4747, marco: ALU, nx: 2, ny: 1 });
  caja(0.45, 1.4, 0, 2.2, Z1, Z1 + 0.06, 'metal', 0x77797a);

  // --- Low rooftop equipment, hidden behind the parapet ---
  caja(0.7, 1.9, 4.2, 4.55, 8.2, 9.6, 'metal', 0xa9acad);
  caja(0.8, 1.6, 4.2, 4.5, 10.6, 11.5, 'metal', 0x9b9e9f);
}
