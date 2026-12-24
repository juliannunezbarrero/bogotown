export const medidas = { ancho: 22.3, fondo: 10.3, alto: 3.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc9a48c, LAD2 = 0xb98f78, BLANCO = 0xe9e9e4, GRIS = 0x9b9a94;
  const CREMA = 0xd8cfc0, TEJA = 0x8a6a5a, VID = 0x51636b;
  const X0 = 0.12, X1 = 22.15, H = 2.6, S = 0.85, G = 0.2;

  // Courtyard slab, following the stepped outline
  caja(X0, 5.98, 0, 0.08, 0.12, 5.2, 'concreto', GRIS);
  caja(5.98, X1, 0, 0.08, 2.65, 5.2, 'concreto', GRIS);

  // White picket grille over a low brick sill
  function reja(a0, a1, z) {
    caja(a0, a1, 0, S, z, z + G, 'ladrillo', LAD);
    const zc = z + G / 2;
    caja(a0, a1, S, S + 0.06, zc - 0.03, zc + 0.03, 'metal', BLANCO);
    caja(a0, a1, S + 0.3, S + 0.35, zc - 0.03, zc + 0.03, 'metal', BLANCO);
    caja(a0, a1, H - 0.3, H - 0.25, zc - 0.03, zc + 0.03, 'metal', BLANCO);
    const n = Math.round((a1 - a0) / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.035 + (a1 - a0 - 0.07) * i / n;
      caja(x - 0.03, x + 0.03, S, H + 0.1, zc - 0.025, zc + 0.025, 'metal', BLANCO);
    }
  }
  function muro(a0, a1, z) {
    caja(a0, a1, 0, H, z, z + G, 'ladrillo', LAD);
    // Slightly darker base course and end joints
    pano('frente', a0, a1, 0, 0.18, z - 0.01, 'concreto', 0xa8968a);
    pano('frente', a0, a0 + 0.06, 0.18, H, z - 0.01, 'ladrillo', LAD2);
    pano('frente', a1 - 0.06, a1, 0.18, H, z - 0.01, 'ladrillo', LAD2);
  }

  // Forward stretch of the perimeter wall, with a pedestrian gate
  const zA = 0.12;
  muro(X0, 1.1, zA);
  reja(1.1, 2.9, zA);
  muro(2.9, 4.0, zA);
  caja(4.0, 5.1, 0, 2.3, zA + 0.06, zA + 0.14, 'metal', BLANCO);
  for (let i = 1; i < 7; i++) {
    const x = 4.0 + 1.1 * i / 7;
    caja(x - 0.02, x + 0.02, 0.1, 2.25, zA + 0.03, zA + 0.07, 'metal', 0xcfcfca);
  }
  caja(4.0, 5.1, 2.3, H, zA, zA + G, 'ladrillo', LAD);
  muro(5.1, 5.98, zA);

  // Return wall at the step in the lot
  caja(5.78, 5.98, 0, H, zA + G, 2.85, 'ladrillo', LAD);

  // Set-back stretch: alternating solid brick and grilles
  const zB = 2.66;
  const mod = (X1 - 5.98 - 1.6) / 4;
  let x = 5.98;
  for (let k = 0; k < 4; k++) {
    const s = k === 0 ? 1.6 : mod - 1.9;
    muro(x, x + s, zB);
    reja(x + s, x + s + 1.9, zB);
    x += s + 1.9;
  }
  muro(x, X1, zB);

  // Side walls tying the enclosure to the low building
  caja(X0, X0 + G, 0, H, zA + G, 5.2, 'ladrillo', LAD);
  caja(X1 - G, X1, 0, H, zB + G, 5.2, 'ladrillo', LAD);

  // Low single-storey building behind the enclosure
  const F = 5.2, B = 10.15, Y = 3.0, R = 3.6, M = (F + B) / 2;
  caja(X0, X1, 0, Y, F, B, 'liso', CREMA);
  pano('frente', X0 + G, X1 - G, 0.08, 0.6, F - 0.01, 'ladrillo', LAD2);

  // Shallow pitched roof with gable ends
  inclinado(X0, X1, Y, F, R, M, 'concreto', TEJA);
  cuad([X0, Y, B], [X1, Y, B], [X1, R, M], [X0, R, M], 'concreto', TEJA);
  cuad([X0, Y, F], [X0, R, M], [X0, Y, B], [X0, Y, M], 'ladrillo', LAD2);
  cuad([X1, Y, F], [X1, R, M], [X1, Y, B], [X1, Y, M], 'ladrillo', LAD2);
  caja(X0, X1, R - 0.06, R + 0.04, M - 0.1, M + 0.1, 'concreto', 0x7a5d50);
  caja(X0, X1, Y - 0.12, Y + 0.03, F - 0.12, F + 0.02, 'metal', 0xb9b7b0);

  // Glazed front onto the courtyard
  rejilla(X0 + 0.4, X1 - 0.4, 0.9, 2.5, 7, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      ventana('frente', a0 + 0.2, a0 + 1.3, 0.1, y1, F, { vidrio: VID, marco: BLANCO, nx: 1, ny: 2 });
      ventana('frente', a0 + 1.45, a1 - 0.2, y0, y1, F, { vidrio: VID, marco: BLANCO, nx: 1, ny: 1 });
    } else {
      ventana('frente', a0 + 0.25, a1 - 0.25, y0, y1, F, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
    }
  });

  // Rear: small high windows; the sides remain blank party walls
  rejilla(X0 + 0.4, X1 - 0.4, 1.5, 2.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1.0, a1 - 1.0, y0, y1, B, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1, saliente: 0.05 });
  });
}
