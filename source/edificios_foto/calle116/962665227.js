// The cadastral lot (32.6 x 17.9 m) is much wider than the cream building seen
// between the marks (about 10 m). The street building keeps its real proportions;
// the rest of the lot is filled by low rear wings set far back from the street.
// These wings are inferred (not visible in the photos) and sized so that the
// footprint is close to the 57 % given by the cadastre.
export const medidas = { ancho: 32.6, fondo: 17.9, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 11.3, W = 10, X1 = X0 + W, ZB = 17.8;
  const CREMA = 0xd8d0b0, CREMA2 = 0xc9c1a2, MARRON = 0xa36d50, LAD = 0xa65f43;
  const NEGRO = 0x2b2a29, BLANCO = 0xe4e4df, GRIS = 0x8d8b85;
  const PB = 3.4, ALTO = 15.1, REC = 2.0;
  const claros = [0xb9bdba, 0x7f8a8e, 0xcfd0ca, 0x59646a];

  // ---- Massing ----
  caja(X0, X1, 0, PB, REC, ZB, 'liso', 0xcfcbbd);
  caja(X0, X1, PB, 14.3, 0.25, ZB, 'liso', CREMA2);
  caja(X0, X1, 0, 0.15, 0, REC, 'concreto', GRIS);

  // ---- Low rear wings completing the lot (inferred) ----
  const ZA = 11.1, HA = 3.0;
  [[0, X0], [X1, 32.6]].forEach(([a, b]) => {
    caja(a, b, 0, HA, ZA, ZB, 'liso', CREMA2);
    techo(a + 0.2, b - 0.2, ZA + 0.2, ZB - 0.2, HA + 0.02, 'concreto', 0x85827b);
    // Parapet
    caja(a, b, HA, HA + 0.35, ZA, ZA + 0.2, 'liso', CREMA);
    caja(a, b, HA, HA + 0.35, ZB - 0.2, ZB, 'liso', CREMA);
    caja(a, a + 0.2, HA, HA + 0.35, ZA + 0.2, ZB - 0.2, 'liso', CREMA);
    caja(b - 0.2, b, HA, HA + 0.35, ZA + 0.2, ZB - 0.2, 'liso', CREMA);
    // Windows front and back
    const m = (b - a) / 3;
    for (let i = 0; i < 3; i++) {
      const c = a + m * (i + 0.5);
      ventana('frente', c - 1.2, c + 1.2, 0.95, 2.4, ZA, {vidrio: 0x7f8a8e, marco: NEGRO, nx: 3});
      ventana('fondo', c - 1.2, c + 1.2, 0.95, 2.4, ZB, {vidrio: 0x7f8a8e, marco: NEGRO, nx: 3});
    }
  });

  // ---- Cream facade skin framing the two window bays ----
  const b1 = [X0 + 0.95, X0 + 4.5], b2 = [X0 + 6.2, X0 + 9.75];
  const yBase = 4.6, yTop = 13.8, paso = 2.52, hv = 1.55;
  caja(X0, b1[0], PB, yTop, 0, 0.25, 'liso', CREMA);
  caja(b1[1], b2[0], PB, yTop, 0, 0.25, 'liso', CREMA);
  caja(b2[1], X1, PB, yTop, 0, 0.25, 'liso', CREMA);
  caja(b1[0], b1[1], PB, yBase, 0, 0.25, 'liso', CREMA);
  caja(b2[0], b2[1], PB, yBase, 0, 0.25, 'liso', CREMA);

  // Projecting top fascia
  caja(X0, X1, yTop, ALTO, -0.5, 0.25, 'liso', CREMA);
  caja(X0, X1, ALTO, ALTO + 0.08, -0.55, 0.3, 'concreto', 0x99958a);

  // ---- Windows: two wide panes and one narrow one, mirrored per bay ----
  [b1, b2].forEach((b, k) => {
    const w = b[1] - b[0];
    const cortes = k === 0 ? [0, 0.41, 0.82, 1] : [0, 0.18, 0.59, 1];
    for (let f = 0; f < 4; f++) {
      const y0 = yBase + f * paso, y1 = y0 + hv;
      for (let i = 0; i < 3; i++) {
        const a0 = b[0] + w * cortes[i], a1 = b[0] + w * cortes[i + 1];
        const estrecha = (k === 0 && i === 2) || (k === 1 && i === 0);
        const vid = estrecha ? 0x566066 : claros[(f * 3 + i + k * 2) % 4];
        ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: vid, marco: NEGRO, grosor: 0.06, saliente: 0.07});
        if (f < 3) {
          caja(a0 + 0.02, a1 - 0.02, y1, y0 + paso, 0.15, 0.25, 'liso', MARRON);
        }
      }
      if (f < 3) {
        caja(b[0], b[1], y1, y1 + 0.05, 0.1, 0.25, 'metal', NEGRO);
        caja(b[0], b[1], y0 + paso - 0.05, y0 + paso, 0.1, 0.25, 'metal', NEGRO);
      }
    }
  });

  // ---- Recessed ground floor with brick columns ----
  caja(X0, X0 + 0.55, 0, PB, 0.05, 0.75, 'ladrillo', LAD);
  caja(X0 + 5.05, X0 + 5.65, 0, PB, 0.05, 0.75, 'ladrillo', LAD);
  caja(X1 - 0.5, X1, 0, PB, 0.05, REC, 'ladrillo', LAD);

  // Left half: glazing behind white security bars, and a door
  ventana('frente', X0 + 0.5, X0 + 3.4, 0.7, 2.9, REC, {vidrio: 0x59656a, marco: BLANCO, nx: 3, ny: 2});
  baranda('frente', X0 + 0.5, X0 + 3.4, 0.15, REC - 0.12, {alto: 2.75, color: BLANCO, cada: 0.2});
  ventana('frente', X0 + 3.75, X0 + 4.85, 0.15, 2.7, REC, {vidrio: 0x39434a, marco: NEGRO, nx: 2});

  // Right half: windows and a short stair with white rail
  ventana('frente', X0 + 5.7, X0 + 7.9, 1.2, 2.9, REC, {vidrio: 0x7d898c, marco: BLANCO, nx: 3});
  ventana('frente', X0 + 8.2, X0 + 9.3, 0.95, 3.05, REC, {vidrio: 0x39434a, marco: BLANCO, nx: 2});
  for (let i = 0; i < 5; i++) {
    const a = X0 + 6.5 + i * 0.32;
    caja(a, X1 - 0.5, 0.15 + i * 0.16, 0.31 + i * 0.16, 1.05, REC, 'concreto', 0xa5a198);
  }
  const sx0 = X0 + 6.5, sx1 = X0 + 7.9;
  cuad([sx0, 1.15, 1.08], [sx1, 1.85, 1.08], [sx1, 1.92, 1.08], [sx0, 1.22, 1.08], 'metal', BLANCO);
  for (let i = 0; i < 5; i++) {
    const a = sx0 + 0.02 + i * 0.32;
    caja(a, a + 0.04, 0.3 + i * 0.16, 1.19 + i * 0.16, 1.06, 1.1, 'metal', BLANCO);
  }
  baranda('frente', sx1, X1 - 0.5, 0.95, 1.08, {alto: 0.95, color: BLANCO, cada: 0.18});

  // ---- Blank party walls ----
  pano('izq', 0.3, ZB, PB, 14.3, X0 - 0.01, 'concreto', 0xb5ad96);
  pano('der', 0.3, ZB, PB, 14.3, X1 + 0.01, 'concreto', 0xb5ad96);
  pano('izq', REC, ZA, 0, PB, X0 - 0.01, 'ladrillo', LAD);
  pano('der', REC, ZA, 0, PB, X1 + 0.01, 'ladrillo', LAD);

  // ---- Back facade (inferred, same rhythm) ----
  for (let f = 0; f < 4; f++) {
    const y0 = yBase + f * paso;
    ventana('fondo', b1[0], b1[1], y0, y0 + 1.45, ZB, {vidrio: 0x7f8a8e, marco: NEGRO, nx: 3});
    ventana('fondo', X0 + 4.95, X0 + 5.75, y0 + 0.6, y0 + 1.45, ZB, {vidrio: 0x9aa3a4, marco: NEGRO});
    ventana('fondo', b2[0], b2[1], y0, y0 + 1.45, ZB, {vidrio: 0x7f8a8e, marco: NEGRO, nx: 3});
    caja(X0, X1, y0 - 0.45, y0 - 0.3, ZB, ZB + 0.06, 'concreto', 0xaaa390);
  }
  ventana('fondo', X0 + 1, X0 + 4.3, 1, 2.7, ZB, {vidrio: 0x6d787c, marco: NEGRO, nx: 3});
  ventana('fondo', X0 + 6.8, X0 + 7.9, 0.05, 2.4, ZB, {vidrio: 0x39434a, marco: NEGRO});

  // ---- Roof ----
  techo(X0 + 0.2, X1 - 0.2, 0.3, ZB - 0.2, 14.32, 'concreto', 0x85827b);
  caja(X0, X0 + 0.2, 14.3, 14.85, 0.25, ZB, 'liso', CREMA2);
  caja(X1 - 0.2, X1, 14.3, 14.85, 0.25, ZB, 'liso', CREMA2);
  caja(X0 + 0.2, X1 - 0.2, 14.3, 14.85, ZB - 0.2, ZB, 'liso', CREMA2);
  // Stair head and water tank, set well back from the street
  caja(X0 + 3.6, X0 + 6.6, 14.3, 16.3, 8.5, 12, 'liso', CREMA2);
  caja(X0 + 3.5, X0 + 6.7, 16.3, 16.42, 8.4, 12.1, 'concreto', GRIS);
  pano('fondo', X0 + 4.6, X0 + 5.5, 14.32, 16.2, 12.02, 'metal', 0x5b5e60);
  caja(X0 + 7.3, X0 + 8.6, 14.3, 15.5, 9, 10.3, 'liso', 0x6f7478);
  // Antenna
  caja(X0 + 4.4, X0 + 4.45, 16.42, 17.15, 9, 9.05, 'metal', 0x77797a);
  caja(X0 + 4.0, X0 + 4.85, 16.98, 17.02, 9, 9.05, 'metal', 0x77797a);
  caja(X0 + 4.15, X0 + 4.7, 16.78, 16.82, 9, 9.05, 'metal', 0x77797a);
}
