export const medidas = { ancho: 13.4, fondo: 34.3, alto: 8.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, B = 34.2;
  const DARK = 0x2b2f35, PILAR = 0x3f454d, AMAR = 0xe0a12c, CLARO = 0xc9cac6;
  const MURO = 0xbdbcb7, LADO = 0xa9a7a0, NEGRO = 0x1d2024, REJA = 0x33373d;
  const H1 = 4.2, H2 = 5.9, H3 = 7.8, HB = 6.5;
  const P1 = 4.47, P2 = 8.93; // pillar axes

  // ---------- massing ----------
  caja(0, W, 0, HB, 4.5, B, 'concreto', LADO);          // main shed
  caja(0, P1, 0, H1, 0.5, 4.5, 'liso', 0x4a4d51);       // behind bay 3
  caja(P2, W, 0, H1, 0.5, 4.5, 'liso', 0x4a4d51);       // behind bay 5
  caja(0, W, H1, HB, 0, 4.5, 'concreto', LADO);         // upper front volume
  // undersides of the recesses
  cuad([0, H1 - 0.01, 0], [W, H1 - 0.01, 0], [W, H1 - 0.01, 0.5], [0, H1 - 0.01, 0.5], 'liso', 0x34373b);
  cuad([P1, H1 - 0.01, 0.5], [P2, H1 - 0.01, 0.5], [P2, H1 - 0.01, 4.5], [P1, H1 - 0.01, 4.5], 'liso', 0x55585b);
  // floors
  techo(0, W, 0, 0.5, 0.02, 'concreto', 0x85868a);
  techo(P1, P2, 0.5, 4.5, 0.02, 'concreto', 0x77787b);

  // ---------- parapets ----------
  caja(0, W, HB, H3, 0, 0.25, 'liso', MURO);
  caja(0, 0.2, HB, 7.3, 0.25, B, 'concreto', LADO);
  caja(W - 0.2, W, HB, 7.3, 0.25, B, 'concreto', LADO);
  caja(0.2, W - 0.2, HB, 7.3, B - 0.2, B, 'concreto', LADO);
  // light panelled wall above the dark band
  pano('frente', 0, W, H2, H3, -0.02, 'liso', MURO);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, H2, H3 - 0.08, -0.03, 'liso', 0xa3a29e);
  }
  caja(0, W, H3 - 0.08, H3, -0.06, 0.3, 'metal', 0xd0d0cc);
  // small posts along the top
  for (let i = 0; i < 6; i++) {
    const x = 1.1 + i * 2.24;
    caja(x - 0.025, x + 0.025, H3 - 0.1, 8.2, 0.1, 0.15, 'metal', 0x777a7c);
  }

  // ---------- metal gable roof behind the parapets ----------
  const M = W / 2, z0 = 0.25, z1 = B - 0.2, yE = HB + 0.04, yR = 7.2;
  cuad([0.2, yE, z0], [M, yR, z0], [M, yR, z1], [0.2, yE, z1], 'metal', 0x8f9493);
  cuad([M, yR, z0], [W - 0.2, yE, z0], [W - 0.2, yE, z1], [M, yR, z1], 'metal', 0x878c8b);
  const yT = (x) => yE + (yR - yE) * (1 - Math.abs(x - M) / (M - 0.2));
  for (let k = 0; k < 5; k++) { // translucent roof strips
    const a = 3.5 + k * 6.2, b = a + 1;
    for (const [xa, xb] of [[1.4, 5.6], [W - 5.6, W - 1.4]]) {
      cuad([xa, yT(xa) + 0.02, a], [xb, yT(xb) + 0.02, a], [xb, yT(xb) + 0.02, b], [xa, yT(xa) + 0.02, b], 'liso', 0xcdd6d4);
    }
  }
  caja(M - 0.15, M + 0.15, yR - 0.08, yR + 0.05, z0, z1, 'metal', 0x9da2a1);

  // ---------- dark numbered band ----------
  caja(0, W, H1, H2, -0.14, 0, 'liso', DARK);
  pano('frente', 0, W, H2 - 0.05, H2, -0.15, 'metal', 0x454a51);
  cuad([0, H1, -0.14], [W, H1, -0.14], [W, H1, 0], [0, H1, 0], 'liso', NEGRO);
  const S = { fondo: DARK, tinta: 0xf1f1ee };
  aviso('frente', 0.35, 0.95, 4.65, 5.5, -0.16, '3', S);
  pano('frente', 1.5, 1.54, 4.65, 5.5, -0.16, 'liso', 0xf1f1ee);
  aviso('frente', 1.65, 3.0, 4.95, 5.4, -0.16, 'Renault', S);
  aviso('frente', 1.65, 3.0, 4.6, 4.95, -0.16, 'Minuto', S);
  aviso('frente', P1 + 0.3, P1 + 0.95, 4.65, 5.5, -0.16, '4', S);
  aviso('frente', P2 + 0.3, P2 + 0.9, 4.98, 5.75, -0.16, '5', S);

  // ---------- pillars: yellow, dark grey, light side ----------
  const pilar = (x) => {
    caja(x, x + 0.22, 0, H1, -0.08, 0.5, 'liso', AMAR);
    caja(x + 0.22, x + 0.38, 0, H1, -0.04, 0.5, 'liso', PILAR);
    caja(x + 0.38, x + 0.48, 0, H1, -0.02, 0.5, 'liso', CLARO);
  };
  caja(0, 0.12, 0, H1, -0.08, 0.5, 'liso', CLARO);
  caja(0.12, 0.45, 0, H1, -0.06, 0.5, 'liso', PILAR);
  pilar(P1 - 0.24);
  pilar(P2 - 0.24);
  caja(W - 0.4, W - 0.16, 0, H1, -0.08, 0.5, 'liso', AMAR);
  caja(W - 0.16, W, 0, H1, -0.04, 0.5, 'liso', PILAR);

  // ---------- bay 3: glazing behind a vertical-bar gate ----------
  const a3 = 0.45, b3 = P1 - 0.24;
  ventana('frente', a3, b3, 0.1, 3.5, 0.48, { vidrio: 0x2a3238, marco: REJA, nx: 4, ny: 2 });
  for (let i = 0; i <= 26; i++) {
    const x = a3 + 0.03 + i * (b3 - a3 - 0.06) / 26;
    caja(x - 0.014, x + 0.014, 0.02, 3.5, 0.18, 0.21, 'metal', REJA);
  }
  for (const y of [0.05, 1.15, 2.3, 3.44]) caja(a3, b3, y, y + 0.07, 0.16, 0.23, 'metal', REJA);
  caja(a3, b3, 3.5, H1, 0.14, 0.5, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const y = 3.58 + i * 0.12;
    pano('frente', a3, b3, y, y + 0.05, 0.13, 'metal', 0x454a50);
  }

  // ---------- bay 4: open workshop entrance, shutter partly rolled up ----------
  const a4 = P1 + 0.24, b4 = P2 - 0.24;
  caja(a4, b4, 3.3, H1, 0.22, 0.32, 'metal', 0x6d7276);
  for (let i = 0; i < 8; i++) {
    const y = 3.34 + i * 0.105;
    pano('frente', a4, b4, y, y + 0.03, 0.21, 'metal', 0x484d52);
  }
  cuad([a4, 3.3, 0.22], [b4, 3.3, 0.22], [b4, 3.3, 0.32], [a4, 3.3, 0.32], 'metal', NEGRO);
  pano('frente', P1, P2, 0, H1, 4.48, 'liso', 0x8b8d8c);
  ventana('frente', P1 + 0.35, P2 - 0.35, 0.1, 2.9, 4.46, { vidrio: 0x263037, marco: 0x4a4f55, nx: 3, ny: 2 });
  pano('der', 0.5, 4.5, 0, 1.1, P1 + 0.02, 'liso', 0x595d61);
  pano('izq', 0.5, 4.5, 0, 1.1, P2 - 0.02, 'liso', 0x595d61);

  // ---------- bay 5: see-through slatted shutter over glass ----------
  const a5 = P2 + 0.24, b5 = W - 0.4;
  ventana('frente', a5, b5, 0.1, 4.1, 0.48, { vidrio: 0x232a30, marco: REJA, nx: 3, ny: 1 });
  for (let i = 0; i < 32; i++) {
    const y = 0.06 + i * 0.128;
    caja(a5, b5, y, y + 0.045, 0.2, 0.23, 'metal', 0x41464c);
  }
  for (const f of [0, 1 / 3, 2 / 3, 1]) {
    const x = a5 + 0.03 + f * (b5 - a5 - 0.06);
    caja(x - 0.03, x + 0.03, 0, H1, 0.19, 0.25, 'metal', REJA);
  }
  caja(a5, b5, 0, 0.12, 0.17, 0.26, 'metal', NEGRO);

  // ---------- promotional banner hung on the band over bay 5 ----------
  const bx = P2 + 0.05, by0 = 3.72, by1 = 4.92;
  caja(bx, W, by0, by1, -0.2, -0.13, 'liso', 0xeeeeea);
  const T = { fondo: 0xeeeeea, tinta: 0x25282c };
  aviso('frente', bx + 0.08, bx + 0.95, 4.42, 4.72, -0.22, 'Renault', { fondo: 0xeeeeea, tinta: 0xd9a520 });
  const promo = [['Cambio de aceite', '30%'], ['Baterías', '15%'], ['Pastillas', '15%']];
  for (let i = 0; i < 3; i++) {
    const x = bx + 1.05 + i * 1.12;
    aviso('frente', x, x + 1.0, 4.58, 4.84, -0.22, promo[i][0], T);
    pano('frente', x + 0.36, x + 0.64, 4.24, 4.5, -0.22, 'liso', 0x33373b);
    aviso('frente', x + 0.15, x + 0.85, 3.8, 4.15, -0.22, promo[i][1], T);
  }

  // ---------- back facade ----------
  rejilla(0.8, W - 0.8, 4.3, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x3a464d, marco: 0x6a6e70, nx: 3 });
  }, { margenX: 0.4, margenY: 0.05 });
  pano('fondo', 5.2, 8.2, 0, 3.2, B + 0.03, 'metal', 0x6b7074);
  for (let i = 1; i < 12; i++) {
    pano('fondo', 5.2, 8.2, i * 0.26, i * 0.26 + 0.03, B + 0.045, 'metal', 0x4d5256);
  }
}
