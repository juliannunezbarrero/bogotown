export const medidas = { ancho: 21.6, fondo: 13.1, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb79c70, MARRON = 0x6e5143, GRIS = 0xa9adb0, GRISOSC = 0x6f757a;
  const BLANCO = 0xdedfdc, NEGRO = 0x25272a, VID = 0x51677a, MADERA = 0x76523a;
  const X0 = 0.1, X1 = 21.5, ZF = 13.0, PB = 3.0, H = 2.75, TOP = 14.1, PAR = 15.0;

  // ---- main volumes ----
  caja(1.5, X1, 0, PB, 1.3, ZF, 'concreto', 0x85827b);
  caja(1.5, X1, PB, TOP, 0, ZF, 'liso', GRIS);
  // left party wall, split by a light well
  caja(X0, 1.5, 0, PB, 1.3, 6.5, 'liso', GRIS);
  caja(X0, 1.5, PB, TOP, 0, 6.5, 'liso', GRIS);
  caja(X0, 1.5, 0, TOP, 8.1, ZF, 'liso', 0x959a9e);
  pano('izq', 6.5, 8.1, 0, TOP, 1.48, 'liso', GRISOSC);
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H;
    ventana('izq', 6.85, 7.75, y + 0.9, y + 2.2, 1.46, {vidrio: VID, marco: NEGRO});
  }

  // ---- facade cladding ----
  const muro = (a, b, c, z) => caja(a, b, PB, PAR - 0.75, z, 0.05, 'ladrillo', c);
  muro(X0, 1.0, BEIGE, -0.06);
  muro(1.0, 6.0, MARRON, -0.16);
  muro(6.0, 10.1, BEIGE, -0.06);
  muro(10.1, 11.5, MARRON, -0.16);
  muro(11.5, 15.6, BEIGE, -0.06);
  muro(15.6, 20.6, MARRON, -0.16);
  muro(20.6, X1, BEIGE, -0.06);
  // continuous beige crown and lower band
  caja(X0, X1, PAR - 0.75, PAR, -0.18, 0.25, 'ladrillo', BEIGE);
  caja(X0, X1, PAR, PAR + 0.08, -0.22, 0.3, 'concreto', 0xc4b592);
  caja(X0, X1, PB - 0.12, PB + 0.3, -0.18, 0.06, 'ladrillo', BEIGE);
  // white front edge of the party wall
  caja(0.04, 0.32, 0, PAR + 0.1, -0.2, 1.5, 'liso', BLANCO);

  // ---- facade windows: 4 floors x 4 columns ----
  const cols = [[1.8, 5.3, 1], [6.8, 9.1, 0], [12.5, 14.8, 0], [16.3, 19.8, 1]];
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H;
    for (const [a, b, grande] of cols) {
      if (grande) {
        ventana('frente', a, b, y + 0.45, y + 2.5, -0.17, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1, grosor: 0.08});
        // horizontal safety bars on the lower part
        for (let k = 0; k < 3; k++) {
          const yb = y + 0.65 + k * 0.2;
          caja(a, b, yb, yb + 0.045, -0.29, -0.16, 'metal', NEGRO);
        }
        caja(a - 0.1, b + 0.1, y + 0.34, y + 0.45, -0.26, -0.1, 'concreto', 0x9a8567);
      } else {
        ventana('frente', a, b, y + 0.75, y + 2.5, -0.07, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
        caja(a - 0.08, b + 0.08, y + 0.65, y + 0.75, -0.15, 0, 'concreto', 0xa58e69);
      }
    }
    // thin brick joint at each slab
    if (f > 0) {
      for (const [a, b] of [[6.0, 10.1], [11.5, 15.6]]) {
        caja(a, b, y - 0.04, y + 0.04, -0.09, 0, 'ladrillo', 0x9c825b);
      }
    }
  }
  aviso('frente', 14.2, 15.5, PB + 0.02, PB + 0.27, -0.2, 'EDIFICIO', {fondo: BEIGE, tinta: 0x2b2622});

  // ---- recessed ground floor ----
  for (const [a, b] of [[1.0, 1.5], [6.0, 6.5], [10.1, 10.6], [15.1, 15.6], [21.0, 21.5]]) {
    caja(a, b, 0, PB, 0.05, 1.35, 'ladrillo', MARRON);
  }
  // dark panels with horizontal timber slats
  for (const [a, b] of [[1.5, 6.0], [15.6, 21.0]]) {
    pano('frente', a, b, 0, PB, 1.27, 'liso', 0x211d1b);
    for (let k = 0; k < 13; k++) {
      const y = 0.12 + k * 0.215;
      caja(a, b, y, y + 0.12, 1.12, 1.31, 'liso', MADERA);
    }
    const m = (a + b) / 2;
    caja(m - 0.05, m + 0.05, 0, PB, 1.06, 1.31, 'metal', NEGRO);
  }
  // glazed lobby and entrance
  caja(6.5, 10.1, 0, 0.12, 0.3, 1.35, 'concreto', 0x9b978f);
  ventana('frente', 6.6, 8.2, 0.15, 2.65, 1.29, {vidrio: 0x3b4c58, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 8.3, 10.0, 0.15, 2.65, 1.29, {vidrio: 0x3b4c58, marco: NEGRO, nx: 2, ny: 1, grosor: 0.1});
  caja(9.2, 9.26, 0.9, 1.6, 1.15, 1.3, 'metal', 0xc0c3c5);
  // light wall with window
  pano('frente', 10.6, 15.1, 0, PB, 1.28, 'liso', 0xc9c6bd);
  ventana('frente', 11.2, 14.5, 0.8, 2.5, 1.27, {vidrio: 0x3b4c58, marco: NEGRO, nx: 4, ny: 1});

  // ---- right side: party wall with a few service windows ----
  caja(X1 - 0.3, X1 + 0.03, PB, PAR, -0.06, 0.9, 'ladrillo', BEIGE);
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H;
    ventana('der', 5.6, 6.8, y + 1.0, y + 2.3, X1 + 0.01, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('der', 8.4, 9.3, y + 1.3, y + 2.3, X1 + 0.01, {vidrio: VID, marco: NEGRO});
  }

  // ---- back ----
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H;
    for (const [a, b] of [[2.2, 5.0], [6.8, 8.6], [13.0, 14.8], [16.6, 19.4]]) {
      ventana('fondo', a, b, y + 0.8, y + 2.4, ZF + 0.01, {vidrio: VID, marco: NEGRO, nx: 2});
    }
    ventana('fondo', 10.2, 11.4, y + 1.2, y + 2.3, ZF + 0.01, {vidrio: VID, marco: NEGRO});
  }
  ventana('fondo', 3.0, 7.0, 0.7, 2.4, ZF + 0.01, {vidrio: VID, marco: NEGRO, nx: 4});
  caja(10.2, 11.3, 0, 2.2, ZF - 0.05, ZF + 0.05, 'metal', GRISOSC);

  // ---- roof and parapets ----
  techo(1.5, X1, 0.2, ZF, TOP + 0.02, 'concreto', 0x77756f);
  caja(X0, X0 + 0.2, TOP, PAR, 0, 6.5, 'liso', GRIS);
  caja(X0, 1.7, TOP, PAR, 6.3, 6.5, 'liso', GRIS);
  caja(1.5, 1.7, TOP, PAR - 0.3, 6.5, 8.1, 'liso', GRISOSC);
  caja(X0, X0 + 0.2, TOP, PAR - 0.3, 8.1, ZF, 'liso', 0x959a9e);
  caja(X0, 1.7, TOP, PAR - 0.3, 8.1, 8.3, 'liso', 0x959a9e);
  caja(X1 - 0.2, X1, TOP, PAR, 0.2, ZF, 'liso', GRIS);
  caja(X0, X1, TOP, PAR - 0.3, ZF - 0.2, ZF, 'liso', GRIS);

  // dark set-back roof volumes
  caja(3.0, 14.5, TOP, 16.1, 3.4, 10.2, 'liso', 0x555c64);
  caja(2.85, 14.65, 16.1, 16.25, 3.25, 10.35, 'concreto', 0x454b52);
  caja(8.6, 12.4, 16.2, 17.1, 4.2, 8.2, 'liso', 0x4a5159);
  caja(8.5, 12.5, 17.1, 17.2, 4.1, 8.3, 'concreto', 0x3d4349);
  for (const a of [3.7, 6.4, 11.6]) {
    ventana('frente', a, a + 1.9, 14.95, 15.85, 3.39, {vidrio: VID, marco: NEGRO, nx: 2});
  }

  // TV antenna
  caja(7.4, 7.45, 16.2, 18.5, 4.6, 4.65, 'metal', 0x8a8d90);
  caja(6.4, 8.4, 18.3, 18.34, 4.6, 4.65, 'metal', 0x8a8d90);
  for (let k = 0; k < 6; k++) {
    const x = 6.45 + k * 0.37;
    caja(x, x + 0.03, 18.3, 18.34, 4.3, 4.95, 'metal', 0x8a8d90);
  }
  // satellite dish
  caja(5.27, 5.33, 16.2, 16.8, 4.2, 4.26, 'metal', 0x6b6e72);
  for (let k = 0; k < 8; k++) {
    const t0 = k * Math.PI / 4, t1 = (k + 1) * Math.PI / 4, r = 0.42;
    const c = [5.3, 16.8, 4.23];
    cuad(c,
      [5.3 + r * Math.cos(t0), 16.85 + r * Math.sin(t0), 4.08],
      [5.3 + r * Math.cos((t0 + t1) / 2), 16.85 + r * Math.sin((t0 + t1) / 2), 4.08],
      [5.3 + r * Math.cos(t1), 16.85 + r * Math.sin(t1), 4.08],
      'metal', 0x7d8186);
  }
}
