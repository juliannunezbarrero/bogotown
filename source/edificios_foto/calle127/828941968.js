// NOTE: in the photos the area between the red marks is essentially a vacant, fenced
// lot (grass, trees, distant houses); no building is clearly identifiable on it.
// This model is therefore an INFERRED reconstruction, based on the only nearby low
// building partly inside the marks (photo 2): a white house with a clay-tile gable
// roof, a chimney and graffiti on its side wall. The front openings, the back, the
// left side and the exact heights are assumptions, not observations.
export const medidas = { ancho: 7.0, fondo: 6.8, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad3, ZOCALO = 0x8d8a84, TEJA = 0x9a5f45, TEJA2 = 0x84503b;
  const MARCO = 0x5a4a3e, VIDRIO = 0x4b5860;
  const X0 = 0.08, X1 = 6.92, Z0 = 0.35, Z1 = 6.45, ZM = 3.4;
  const YA = 2.95, YC = 4.7, YM = 3.1;

  // Main volume
  caja(X0, X1, 0, YM, Z0, Z1, 'liso', BLANCO);

  // Base course
  caja(X0 - 0.03, X1 + 0.03, 0, 0.35, Z0 - 0.03, Z1 + 0.03, 'concreto', ZOCALO);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, YM, Z0], [x, 3.12, Z0], [x, YC - 0.02, ZM], [x, YM, ZM], 'liso', BLANCO);
    cuad([x, YM, ZM], [x, YC - 0.02, ZM], [x, 3.12, Z1], [x, YM, Z1], 'liso', BLANCO);
  }

  // Two-pitch clay roof
  cuad([0, YA, 0], [7, YA, 0], [7, YC, ZM], [0, YC, ZM], 'liso', TEJA);
  cuad([0, YA, 6.8], [7, YA, 6.8], [7, YC, ZM], [0, YC, ZM], 'liso', TEJA);

  // Tile courses
  const n = 28, paso = 7 / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.06, b = a + 0.13;
    const c = i % 3 === 0 ? TEJA2 : 0xa96a4d;
    cuad([a, YA + 0.04, 0.01], [b, YA + 0.04, 0.01], [b, YC + 0.04, ZM], [a, YC + 0.04, ZM], 'liso', c);
    cuad([a, YA + 0.04, 6.79], [b, YA + 0.04, 6.79], [b, YC + 0.04, ZM], [a, YC + 0.04, ZM], 'liso', c);
  }

  // Ridge and eaves
  caja(0, 7, YC - 0.05, YC + 0.1, ZM - 0.12, ZM + 0.12, 'liso', TEJA2);
  caja(0, 7, YA - 0.1, YA + 0.03, 0, 0.09, 'liso', MARCO);
  caja(0, 7, YA - 0.1, YA + 0.03, 6.71, 6.8, 'liso', MARCO);
  // Soffits tying the eaves to the walls
  caja(X0, X1, YA - 0.06, YA, 0.05, Z0 + 0.02, 'liso', 0xc9c5bb);
  caja(X0, X1, YA - 0.06, YA, Z1 - 0.02, 6.75, 'liso', 0xc9c5bb);

  // Chimney
  caja(5.35, 5.9, 4.0, 5.08, 3.5, 4.05, 'liso', 0xcfcabf);
  caja(5.29, 5.96, 5.08, 5.2, 3.44, 4.11, 'liso', TEJA2);

  // Main facade: window, door, window
  const vf = { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2 };
  ventana('frente', 0.75, 2.45, 1.0, 2.3, Z0, vf);
  ventana('frente', 4.55, 6.25, 1.0, 2.3, Z0, vf);
  caja(0.65, 2.55, 0.88, 0.98, Z0 - 0.12, Z0 + 0.02, 'concreto', 0xb5b1a7);
  caja(4.45, 6.35, 0.88, 0.98, Z0 - 0.12, Z0 + 0.02, 'concreto', 0xb5b1a7);
  caja(2.95, 4.05, 0, 2.35, Z0 - 0.06, Z0 + 0.02, 'liso', MARCO);
  caja(3.04, 3.96, 0.08, 2.26, Z0 - 0.09, Z0 - 0.04, 'liso', 0x70503a);
  ventana('frente', 3.25, 3.75, 1.45, 2.05, Z0 - 0.09,
    { vidrio: VIDRIO, marco: MARCO, grosor: 0.04, saliente: 0.03 });
  caja(2.85, 4.15, 0, 0.12, Z0 - 0.33, Z0, 'concreto', 0xa09c93);

  // Back: two windows and a service door
  ventana('fondo', 0.9, 2.2, 1.1, 2.2, Z1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 4.8, 6.1, 1.1, 2.2, Z1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  caja(3.05, 3.95, 0, 2.2, Z1 - 0.02, Z1 + 0.06, 'liso', 0x6b665f);

  // Left side: one small window, otherwise blank
  ventana('izq', 2.9, 3.9, 1.3, 2.2, X0, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05 });

  // Right side: blank wall with graffiti patches
  const g = X1 + 0.012;
  pano('der', 0.8, 2.7, 0.45, 1.6, g, 'liso', 0xb9a9b8);
  pano('der', 2.9, 4.5, 0.45, 1.75, g, 'liso', 0x8b98a3);
  pano('der', 4.7, 6.1, 0.45, 1.5, g, 'liso', 0xc3a3ae);
  const tonos = [0x3b3942, 0x6d4a78, 0x40566b, 0x8a4660];
  for (let i = 0; i < 12; i++) {
    const a = 0.95 + i * 0.43;
    const h = 0.55 + (i % 3) * 0.12;
    const c = tonos[i % 4];
    pano('der', a, a + 0.09, 0.6, 0.6 + h, g + 0.012, 'liso', c);
    pano('der', a, a + 0.29, 0.6 + h - 0.09, 0.6 + h, g + 0.016, 'liso', c);
    pano('der', a + (i % 2) * 0.1, a + 0.29, 0.6, 0.69, g + 0.016, 'liso', c);
  }
}
