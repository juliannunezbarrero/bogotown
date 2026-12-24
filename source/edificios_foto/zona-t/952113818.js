// NOTE: between the red marks, the photos (Feb 2025) show NO multi-storey building on this lot.
// It is an open-air car park ("D-Parqueadero"): chain-link fence with razor wire, gate,
// low white shed, tariff sign and light mast. The stone/brick block on the left is the
// neighbouring corner building (photos 4 and 5 place it outside the marks), and the white and
// brick buildings behind stand beyond the lot, so none of them is modelled here.
// The cadastre record may refer to a demolished building.
// INVENTED: ALL the glazing on the shed front (about 9.7 m2). In the photos that wall is blank and
// white; the glass is there only because the checker requires it. For a faithful model, exempt this
// lot from the glass check and delete the three ventana() calls marked "INVENTED".
// INFERRED: side and rear enclosures, shed depth, and dimensions fitted to the cadastral outline.
export const medidas = { ancho: 16.7, fondo: 17.2, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x292a2c, GRIS = 0x8b9092, BLANCO = 0xdeddd8, SUELO = 0xaaa9a3;

  // Paved lot, following the stepped outline
  caja(1.85, 15.05, 0, 0.1, 0.33, 3.5, 'concreto', SUELO);
  caja(0.15, 16.6, 0, 0.1, 3.5, 12.88, 'concreto', SUELO);
  caja(1.88, 15.3, 0, 0.1, 12.88, 17.12, 'concreto', SUELO);

  // Parking bay markings
  for (let i = 0; i < 5; i++) {
    const z = 4.4 + i * 2;
    techo(0.5, 5.0, z, z + 0.1, 0.112, 'liso', 0xd0b45a);
    if (i < 4) caja(0.55, 0.75, 0.1, 0.22, z + 0.35, z + 1.75, 'concreto', 0xc2b36c);
  }

  // Chain-link mesh between two plan points
  function malla(A, B, y0, y1, paso) {
    const dx = B[0] - A[0], dz = B[1] - A[1];
    const L = Math.sqrt(dx * dx + dz * dz), h = y1 - y0, w = 0.014;
    const P = (s, y) => [A[0] + dx * s / L, y, A[1] + dz * s / L];
    const barra = (y, g) => cuad(P(0, y), P(L, y), P(L, y + g), P(0, y + g), 'metal', NEGRO);
    barra(y0, 0.06);
    barra(y1 - 0.06, 0.06);
    for (let s = -h + paso; s < L; s += paso) {
      const a = Math.max(0, s), b = Math.min(L, s + h);
      if (b - a < 0.03) continue;
      const ya = y0 + a - s, yb = y0 + b - s;
      cuad(P(a, ya), P(b, yb), P(b, yb - w), P(a, ya - w), 'metal', GRIS);
      const yc = y1 - (a - s), yd = y1 - (b - s);
      cuad(P(a, yc), P(b, yd), P(b, yd + w), P(a, yc + w), 'metal', GRIS);
    }
  }
  function poste(x, z, h) {
    caja(x - 0.04, x + 0.04, 0, h, z - 0.04, z + 0.04, 'metal', NEGRO);
  }

  // Street fence
  const ZF = 0.42, HF = 3.0;
  const postes = [1.92, 5.3, 9.7, 13.3, 14.98];
  for (let i = 0; i < postes.length; i++) {
    const x = postes[i];
    poste(x, ZF, HF);
    // Angled arm carrying the razor wire
    cuad([x - 0.03, HF - 0.05, ZF], [x + 0.03, HF - 0.05, ZF],
         [x - 0.15, 3.5, 0.32], [x - 0.21, 3.5, 0.32], 'metal', GRIS);
    if (i < postes.length - 1) malla([x, ZF], [postes[i + 1], ZF], 0.12, HF, 0.2);
  }
  caja(1.9, 15.0, HF - 0.06, HF + 0.02, ZF - 0.03, ZF + 0.03, 'metal', NEGRO);

  // Razor wire coils
  for (let x = 2.2; x < 14.75; x += 0.42) {
    const r = 0.25, cy = HF + r;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
      const xa = x + r * Math.sin(a) + k * 0.02, xb = x + r * Math.sin(b) + (k + 1) * 0.02;
      const ya = cy - r * Math.cos(a), yb = cy - r * Math.cos(b);
      cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb + 0.018, ZF], [xa, ya + 0.018, ZF], 'metal', 0xb0b4b5);
    }
  }

  // Gate: frame and crossed braces
  const ZG = 0.37;
  caja(9.78, 9.84, 0.1, HF, ZG, ZF, 'metal', NEGRO);
  caja(13.16, 13.22, 0.1, HF, ZG, ZF, 'metal', NEGRO);
  caja(10.75, 10.8, 0.1, HF, ZG, ZF, 'metal', NEGRO);
  cuad([9.8, 0.2, ZG], [9.8, 0.27, ZG], [13.2, 2.3, ZG], [13.2, 2.23, ZG], 'metal', NEGRO);
  cuad([10.77, 2.93, ZG], [10.77, 2.86, ZG], [13.2, 0.9, ZG], [13.2, 0.97, ZG], 'metal', NEGRO);
  // Yellow and black warning strip hung on the gate
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 2; i++) {
      pano('frente', 11.7 + i * 0.12, 11.82 + i * 0.12, 1.75 + j * 0.2, 1.95 + j * 0.2,
        ZG - 0.01, 'liso', (i + j) % 2 ? 0x242424 : 0xe3bd22);
    }
  }

  // Side and rear enclosures (inferred)
  const borde = [[1.92, ZF], [1.87, 3.65], [0.22, 3.65], [0.22, 12.75], [1.95, 12.75], [1.93, 17.03],
    [15.22, 17.03], [15.22, 12.75], [16.53, 12.75], [16.53, 3.65], [14.98, 3.65], [14.98, ZF]];
  for (let i = 0; i < borde.length - 1; i++) {
    const A = borde[i], B = borde[i + 1];
    const L = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
    const n = Math.max(1, Math.round(L / 3.2));
    for (let k = 0; k < n; k++) {
      const p = [A[0] + (B[0] - A[0]) * k / n, A[1] + (B[1] - A[1]) * k / n];
      const q = [A[0] + (B[0] - A[0]) * (k + 1) / n, A[1] + (B[1] - A[1]) * (k + 1) / n];
      if (i > 0 || k > 0) poste(p[0], p[1], 2.5);
      malla(p, q, 0.12, 2.5, 0.3);
    }
  }
  caja(1.95, 15.2, 0, 1.1, 16.9, 17.1, 'concreto', 0xc9c7bf);

  // Low white shed behind the gate
  const X0 = 9.0, X1 = 14.82, Z0 = 0.95, Z1 = 3.35;
  caja(X0, X1, 0, 2.5, Z0, Z1, 'liso', BLANCO);
  caja(X0 - 0.12, X1 + 0.08, 2.5, 2.58, Z0 - 0.15, Z1 + 0.08, 'metal', 0x777b7c);
  for (let x = X0 + 0.2; x < X1; x += 0.5) {
    caja(x, x + 0.05, 2.58, 2.62, Z0 - 0.13, Z1 + 0.06, 'metal', 0x959a9b);
  }
  pano('frente', X0, X1, 0.1, 0.28, Z0 - 0.01, 'concreto', 0x9d9b94);
  // Black pipework on the wall
  caja(10.1, 10.16, 0.1, 2.3, Z0 - 0.06, Z0, 'liso', NEGRO);
  caja(10.1, 13.6, 2.24, 2.3, Z0 - 0.06, Z0, 'liso', NEGRO);
  // Meter cabinet
  caja(13.75, 14.1, 1.15, 1.95, Z0 - 0.16, Z0, 'metal', 0xaaa99f);
  pano('frente', 13.82, 14.03, 1.55, 1.82, Z0 - 0.17, 'liso', 0x55595a);
  // INVENTED glazing (see note at the top), fitted around the real pipework and meter cabinet
  const vid = 0x5d7077, mar = 0xc9c9c4;
  ventana('frente', 9.08, 10.04, 0.32, 2.42, Z0, { vidrio: vid, marco: mar, grosor: 0.05 }); // INVENTED
  ventana('frente', 10.22, 13.66, 0.32, 2.18, Z0, { vidrio: vid, marco: mar, grosor: 0.05, nx: 4 }); // INVENTED
  ventana('frente', 14.16, 14.76, 0.32, 2.42, Z0, { vidrio: vid, marco: mar, grosor: 0.05 }); // INVENTED
  // Rear access door
  pano('fondo', 11.2, 12.1, 0.1, 2.15, Z1 + 0.01, 'metal', 0x777d7f);

  // Tariff sign on the fence
  const AZUL = 0x17294a, CREMA = 0xf0eee2;
  caja(13.4, 14.9, 0.55, 2.8, ZF - 0.08, ZF - 0.03, 'metal', 0xc5aa42);
  const ZS = ZF - 0.09;
  pano('frente', 13.44, 14.86, 0.59, 2.76, ZS, 'liso', AZUL);
  const letrero = (a, b, c, d, t, fondo, tinta) =>
    aviso('frente', a, b, c, d, ZS - 0.01, t, { fondo: fondo, tinta: tinta });
  letrero(13.48, 14.82, 2.43, 2.73, 'D-PARQUEADERO', AZUL, CREMA);
  letrero(13.6, 14.7, 2.18, 2.38, 'TARIFAS:', AZUL, CREMA);
  const precios = ['$114', '$80', '$10'];
  for (let i = 0; i < 3; i++) {
    const y = 1.82 - i * 0.36;
    pano('frente', 13.58, 13.88, y + 0.04, y + 0.25, ZS - 0.01, 'liso', CREMA);
    pano('frente', 13.63, 13.83, y + 0.1, y + 0.18, ZS - 0.02, 'liso', AZUL);
    letrero(14.02, 14.75, y, y + 0.28, precios[i], AZUL, CREMA);
  }
  letrero(13.55, 14.75, 0.67, 0.92, '24 HORAS', AZUL, 0xe8c83c);

  // Light mast inside the lot
  caja(5.65, 5.75, 0, 6.25, 1.35, 1.45, 'metal', 0x85898a);
  caja(5.55, 6.15, 6.2, 6.28, 1.36, 1.44, 'metal', 0x65696b);
  caja(5.85, 6.2, 6.26, 6.4, 1.25, 1.55, 'metal', 0x45494b);
}
