// NOTE: no building is visible between the red marks in any of the five photos. They show only a
// perimeter: dark mesh fence, posts with angled arms, wires and a tall cypress hedge.
// That perimeter is modelled from the photos. The low single-storey building behind it
// (volume, windows, door, roof, colours) is INFERRED, not observed. All heights are estimates.
export const medidas = { ancho: 13.1, fondo: 9.0, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, D = 9.0;
  const MALLA = 0x34343a, POSTE = 0x77736b, ALAMBRE = 0xa4a7a8;
  const VERDES = [0x26361f, 0x2e4025, 0x35492a, 0x223020];
  const SECOS = [0x80583a, 0x6b4a32, 0x94683f];

  // Ground slab joining the perimeter and the building
  caja(0, W, 0, 0.1, 0, D, 'concreto', 0x77736a);

  // ---------- Front fence (observed) ----------
  caja(0, W, 0.1, 0.3, 0.3, 0.46, 'concreto', 0x5b5851);
  caja(0, W, 0.3, 2.5, 0.36, 0.42, 'liso', MALLA);
  // Subtle diamond mesh over the dark screen
  const paso = 0.5;
  for (let i = 0; i < 26; i++) {
    const a = 0.05 + i * paso;
    for (let j = 0; j < 4; j++) {
      const y = 0.35 + j * 0.53;
      const b = Math.min(a + paso, W);
      cuad([a, y, 0.352], [a + 0.025, y, 0.352], [b, y + 0.53, 0.352], [b - 0.025, y + 0.53, 0.352], 'liso', 0x4b4b50);
      cuad([b - 0.025, y, 0.352], [b, y, 0.352], [a + 0.025, y + 0.53, 0.352], [a, y + 0.53, 0.352], 'liso', 0x4b4b50);
    }
  }
  caja(0, W, 2.46, 2.52, 0.34, 0.42, 'metal', POSTE);

  // Posts, angled arms and slim uprights carrying the wires
  const nP = 6;
  for (let i = 0; i < nP; i++) {
    const x = 0.05 + i * (W - 0.16) / (nP - 1);
    caja(x, x + 0.07, 0.1, 2.6, 0.29, 0.37, 'concreto', POSTE);
    cuad([x, 2.5, 0.29], [x, 2.6, 0.37], [x, 2.98, 0.04], [x, 2.9, 0.0], 'concreto', POSTE);
    cuad([x + 0.07, 2.5, 0.29], [x + 0.07, 2.6, 0.37], [x + 0.07, 2.98, 0.04], [x + 0.07, 2.9, 0.0], 'concreto', POSTE);
    cuad([x, 2.5, 0.29], [x + 0.07, 2.5, 0.29], [x + 0.07, 2.9, 0.0], [x, 2.9, 0.0], 'concreto', POSTE);
    cuad([x, 2.6, 0.37], [x + 0.07, 2.6, 0.37], [x + 0.07, 2.98, 0.04], [x, 2.98, 0.04], 'concreto', POSTE);
    caja(x + 0.02, x + 0.05, 2.55, 4.05, 0.3, 0.33, 'metal', 0x5d605f);
  }
  for (let k = 0; k < 6; k++) {
    const y = 2.75 + k * 0.25;
    caja(0.05, W - 0.05, y, y + 0.014, 0.295, 0.309, 'metal', ALAMBRE);
  }
  caja(0.05, W - 0.05, 2.9, 2.915, 0.03, 0.045, 'metal', ALAMBRE);

  // ---------- Cypress hedge (observed) ----------
  caja(0, W, 0.1, 3.65, 0.5, 1.5, 'liso', 0x202d1c);
  const nH = 34, pH = W / nH;
  for (let i = 0; i < nH; i++) {
    const a = i * pH, b = Math.min(W, a + pH);
    const s = Math.sin(i * 2.17), c = Math.cos(i * 1.31);
    const top = 3.98 + 0.2 * s + 0.12 * c;
    caja(a, b, 3.3, top, 0.55 + 0.08 * c, 1.42 + 0.06 * s, 'liso', VERDES[i % 4]);
    // Pointed foliage tips
    const m = (a + b) / 2;
    cuad([a, top - 0.02, 0.85], [b, top - 0.02, 0.85], [m + 0.03, top + 0.17, 0.95], [m - 0.03, top + 0.17, 0.95], 'liso', VERDES[(i + 2) % 4]);
    // Layered foliage above the fence
    for (let j = 0; j < 3; j++) {
      const y = 2.62 + j * 0.36 + 0.06 * Math.sin(i * 1.7 + j * 2.3);
      const z = 0.41 + 0.05 * Math.sin(i * 2.9 + j * 1.9);
      caja(a, b, y, y + 0.36, z, 0.62, 'liso', VERDES[(i * 3 + j) % 4]);
    }
    // Dry brown growth along the top of the fence
    if (i % 5 !== 3) {
      const y = 2.4 + 0.07 * s;
      caja(a, b, y, y + 0.27, 0.34 + 0.02 * c, 0.6, 'liso', SECOS[i % 3]);
    }
  }

  // ---------- Side and rear enclosure (inferred) ----------
  caja(0, 0.1, 0.1, 2.4, 0.42, D, 'liso', 0x45454a);
  caja(W - 0.1, W, 0.1, 2.4, 0.42, D, 'liso', 0x45454a);
  caja(0.1, W - 0.1, 0.1, 2.4, D - 0.1, D, 'liso', 0x45454a);

  // ---------- Low building behind the hedge (inferred) ----------
  const x0 = 0.7, x1 = 12.4, z0 = 2.7, z1 = 8.2, H = 3.2;
  const MURO = 0xc4beb0, ZOC = 0x7b766c, MARCO = 0x55585a, VID = 0x53646c;
  caja(x0, x1, 0.1, H, z0, z1, 'concreto', MURO);
  caja(x0 - 0.04, x1 + 0.04, 0.1, 0.5, z0 - 0.04, z1 + 0.04, 'concreto', ZOC);

  // Front: four windows and an entrance
  const vf = [[1.2, 3.2], [3.7, 5.7], [7.7, 9.7], [10.1, 12.0]];
  for (const v of vf) {
    ventana('frente', v[0], v[1], 0.95, 2.6, z0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    caja(v[0] - 0.08, v[1] + 0.08, 0.86, 0.94, z0 - 0.1, z0 + 0.02, 'concreto', 0xa49e91);
  }
  ventana('frente', 6.1, 7.3, 0.15, 2.6, z0 - 0.045, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(5.95, 7.45, 2.68, 2.8, z0 - 0.7, z0 + 0.02, 'concreto', 0x9c968a);

  // Back and sides
  rejilla(x0 + 0.3, x1 - 0.3, 1.1, 2.6, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, z1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.45, margenY: 0.05 });
  ventana('izq', 4.6, 6.2, 1.2, 2.5, x0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 4.6, 6.2, 1.2, 2.5, x1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });

  // Flat roof with low parapet, kept below the hedge line
  const P = 3.5;
  techo(x0, x1, z0, z1, H + 0.01, 'concreto', 0x77766f);
  caja(x0, x1, H, P, z0, z0 + 0.15, 'concreto', MURO);
  caja(x0, x1, H, P, z1 - 0.15, z1, 'concreto', MURO);
  caja(x0, x0 + 0.15, H, P, z0 + 0.15, z1 - 0.15, 'concreto', MURO);
  caja(x1 - 0.15, x1, H, P, z0 + 0.15, z1 - 0.15, 'concreto', MURO);
  caja(x0 - 0.04, x1 + 0.04, P, P + 0.06, z0 - 0.04, z0 + 0.19, 'concreto', 0x99938a);
  caja(x0 - 0.04, x1 + 0.04, P, P + 0.06, z1 - 0.19, z1 + 0.04, 'concreto', 0x99938a);
  caja(x0 - 0.04, x0 + 0.19, P, P + 0.06, z0 + 0.19, z1 - 0.19, 'concreto', 0x99938a);
  caja(x1 - 0.19, x1 + 0.04, P, P + 0.06, z0 + 0.19, z1 - 0.19, 'concreto', 0x99938a);
}
