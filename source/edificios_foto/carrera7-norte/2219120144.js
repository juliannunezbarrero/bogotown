export const medidas = { ancho: 11.3, fondo: 15.8, alto: 8.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The house is almost fully hidden by trees in the photos: the massing follows the
  // cadastre outline; storeys, openings and roof are inferred.
  const MURO = 0xb98f78, PIEDRA = 0xa89772, JUNTA = 0x6f6550, TEJA = 0x8a4f3a;
  const BLANCO = 0xd8d0c0, MARCO = 0x3a322b, VID = 0x55666b, MADERA = 0x4d3526;
  const H = 6;

  // Massing: [x0, x1, z0, z1]
  const vol = [
    [0.15, 11.05, 2.4, 7.6],
    [0.15, 8.9, 7.6, 11.2],
    [4.55, 8.8, 0.15, 2.4],
    [4.7, 8.9, 11.2, 15.6]
  ];
  for (const [x0, x1, z0, z1] of vol) {
    caja(x0, x1, 0, H, z0, z1, 'ladrillo', MURO);
    caja(x0 - 0.05, x1 + 0.05, 0, 0.8, z0 - 0.05, z1 + 0.05, 'concreto', PIEDRA);
    caja(x0 - 0.04, x1 + 0.04, 2.95, 3.13, z0 - 0.04, z1 + 0.04, 'concreto', BLANCO);
    caja(x0 - 0.08, x1 + 0.08, H - 0.2, H, z0 - 0.08, z1 + 0.08, 'liso', MARCO);
  }

  // Stone joints on the street-facing plinth
  const juntas = (a0, a1, p) => {
    pano('frente', a0, a1, 0.39, 0.42, p, 'liso', JUNTA);
    const n = Math.max(2, Math.round((a1 - a0) / 0.55));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      const y = i % 2 ? 0 : 0.42;
      pano('frente', x - 0.015, x + 0.015, y, y + 0.38, p, 'liso', JUNTA);
    }
  };
  juntas(0.15, 4.5, 2.34);
  juntas(8.85, 11.05, 2.34);
  juntas(4.55, 8.8, 0.09);

  // Main roof, ridge parallel to the street
  inclinado(0.15, 8.9, H, 2.4, 8, 6.8, 'ladrillo', TEJA);
  inclinado(0.15, 8.9, H, 11.2, 8, 6.8, 'ladrillo', TEJA);
  for (const x of [0.15, 8.9]) {
    cuad([x, 8, 6.8], [x, H, 2.4], [x, H, 6.8], [x, H, 11.2], 'ladrillo', MURO);
  }
  caja(0.15, 8.9, 7.93, 8.07, 6.7, 6.9, 'ladrillo', TEJA);

  // Right wing roof
  inclinado(8.9, 11.05, H, 2.4, 7.1, 5, 'ladrillo', TEJA);
  inclinado(8.9, 11.05, H, 7.6, 7.1, 5, 'ladrillo', TEJA);
  cuad([11.05, 7.1, 5], [11.05, H, 2.4], [11.05, H, 5], [11.05, H, 7.6], 'ladrillo', MURO);

  // Front and back cross gables, running into the main roof
  const hastial = (x0, x1, zf, ze, zr) => {
    const m = (x0 + x1) / 2;
    for (const x of [x0, x1]) {
      cuad([x, H, zf], [x, H, ze], [m, 7.1, zr], [m, 7.1, zf], 'ladrillo', TEJA);
    }
    cuad([m, 7.1, zf], [x0, H, zf], [m, H, zf], [x1, H, zf], 'ladrillo', MURO);
  };
  hastial(4.55, 8.8, 0.15, 2.4, 4.82);
  hastial(4.7, 8.9, 15.6, 11.2, 8.78);

  // Chimney
  caja(1.7, 2.5, 6, 8.6, 7.2, 7.9, 'ladrillo', MURO);
  caja(1.62, 2.58, 8.6, 8.75, 7.12, 7.98, 'concreto', BLANCO);

  const v = (cara, a0, a1, y0, y1, p, nx, ny) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: ny });
  };

  // Main facade: central projecting bay with entrance
  caja(4.85, 6.15, 0, 2.45, 0.06, 0.2, 'liso', MARCO);
  pano('frente', 4.95, 6.05, 0.08, 2.35, 0.05, 'liso', MADERA);
  pano('frente', 5.85, 5.93, 1.0, 1.35, 0.04, 'metal', 0xb0a58c);
  caja(4.7, 6.3, 2.5, 2.65, 0, 0.2, 'concreto', BLANCO);
  v('frente', 6.6, 8.45, 0.95, 2.5, 0.15, 3, 1);
  v('frente', 5.0, 8.35, 3.75, 5.3, 0.15, 4, 1);

  // Main facade: set-back sides
  for (const y of [0.95, 3.75]) {
    rejilla(0.5, 4.3, y, y + 1.5, 2, 1, (a0, a1, y0, y1) => {
      v('frente', a0, a1, y0, y1, 2.4, 2, 1);
    }, { margenX: 0.2, margenY: 0 });
    v('frente', 9.2, 10.7, y, y + 1.5, 2.4, 2, 1);
  }

  // Sides
  for (const y of [0.95, 3.75]) {
    for (const z of [3.3, 6.1, 8.9]) v('izq', z, z + 1.4, y, y + 1.4, 0.15, 2, 1);
    for (const z of [3.1, 5.5]) v('der', z, z + 1.4, y, y + 1.4, 11.05, 2, 1);
    v('der', 8.7, 10.1, y, y + 1.4, 8.9, 2, 1);
    v('izq', 12.7, 14.1, y, y + 1.4, 4.7, 2, 1);
    v('der', 12.7, 14.1, y, y + 1.4, 8.9, 2, 1);
  }

  // Back
  for (const y of [0.95, 3.75]) {
    v('fondo', 1.4, 3.4, y, y + 1.4, 11.2, 2, 1);
    v('fondo', 5.6, 8.0, y, y + 1.4, 15.6, 3, 1);
    v('fondo', 9.4, 10.6, y, y + 1.4, 7.6, 2, 1);
  }
}
