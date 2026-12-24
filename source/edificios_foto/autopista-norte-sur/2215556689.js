export const medidas = { ancho: 10.1, fondo: 30.5, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 30.5;
  const CREMA = 0xd8c792, LADR = 0xa4573f, CONC = 0xb3aea4, CONC2 = 0x958f84;
  const MARCO = 0x37362d, VID = 0x34474e, VIDCL = 0x86a5a8, NEGRO = 0x1c1c1e;
  const AMAR = 0xe3c51f, VERDE = 0x45b648, BLANCO = 0xe2e2dd, ACERO = 0x55655a;

  // ---------- Main volumes ----------
  caja(0.05, W - 0.05, 3.2, 12.6, 0.3, D, 'liso', CREMA);
  caja(0.05, W - 0.05, 0, 3.2, 3, D, 'liso', CREMA);
  caja(0.05, 3.9, 0, 3.2, 0.8, 3, 'liso', 0x3a3a3c);
  caja(7.2, W - 0.05, 0, 3.2, 0.2, 3, 'concreto', CONC);
  techo(0.1, W - 0.1, 0.35, D - 0.1, 12.62, 'concreto', 0x8b877f);

  // ---------- Main facade: columns, brick bands, windows ----------
  const cols = [[0, 0.3], [3.65, 3.95], [7.1, 7.4], [9.8, 10.1]];
  for (const c of cols) caja(c[0], c[1], 3.2, 13.45, 0, 0.35, 'concreto', CONC);
  const bays = [[0.3, 3.65], [3.95, 7.1], [7.4, 9.8]];
  const wins = [[4.95, 6.5], [7.8, 9.35], [10.65, 12.2]];
  const bands = [[6.5, 7.8], [9.35, 10.65], [12.2, 13.4]];
  for (let b = 0; b < 3; b++) {
    const x0 = bays[b][0], x1 = bays[b][1];
    for (const f of bands) {
      caja(x0, x1, f[0], f[1], 0.1, 0.32, 'ladrillo', LADR);
      caja(x0, x1, f[0] - 0.06, f[0], 0.07, 0.32, 'concreto', 0x6f5a48);
    }
    for (let k = 0; k < 3; k++) {
      const y0 = wins[k][0], y1 = wins[k][1] - 0.06;
      const claro = k === 2 && b < 2;
      ventana('frente', x0 + 0.03, x1 - 0.03, y0 + 0.05, y1, 0.3,
        { vidrio: claro ? VIDCL : VID, marco: MARCO, grosor: 0.08, saliente: 0.07 });
      caja(x0, x1, y0 - 0.02, y0 + 0.05, 0.06, 0.32, 'metal', MARCO);
      // lower transom of the frame
      caja(x0 + 0.1, x1 - 0.1, y0 + 0.24, y0 + 0.28, 0.24, 0.31, 'metal', MARCO);
    }
  }

  // ---------- Fascia signs ----------
  caja(0.1, 5.0, 3.2, 4.9, -0.18, 0.32, 'liso', AMAR);
  caja(5.0, 8.1, 3.2, 4.9, -0.18, 0.32, 'liso', VERDE);
  caja(8.1, 9.8, 3.2, 4.93, 0.1, 0.32, 'ladrillo', LADR);
  aviso('frente', 0.4, 1.55, 3.45, 4.65, -0.2, 'NE', { fondo: NEGRO, tinta: AMAR });
  aviso('frente', 1.75, 4.8, 4.08, 4.7, -0.2, 'NACIONAL DE', { fondo: AMAR, tinta: NEGRO });
  aviso('frente', 1.75, 4.8, 3.42, 4.04, -0.2, 'ELÉCTRICOS', { fondo: AMAR, tinta: NEGRO });
  aviso('frente', 5.2, 7.95, 4.0, 4.75, -0.2, 'Schneider', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 6.1, 7.95, 3.45, 3.95, -0.2, 'Electric', { fondo: VERDE, tinta: 0xffffff });
  // security camera and arm on the brick panel
  caja(8.9, 8.96, 4.55, 4.61, -0.4, 0.1, 'metal', 0xd8d8d8);
  caja(8.8, 9.06, 4.42, 4.56, -0.55, -0.25, 'metal', 0xe5e5e5);

  // ---------- Ground floor ----------
  caja(0, 0.35, 0, 3.2, 0, 0.82, 'concreto', CONC);
  // centre pillar painted yellow and black
  caja(3.45, 4.05, 0, 3.2, 0, 0.85, 'liso', AMAR);
  pano('frente', 3.45, 4.05, 0, 0.5, -0.01, 'liso', NEGRO);
  pano('frente', 3.55, 3.95, 1.0, 1.75, -0.01, 'liso', NEGRO);
  aviso('frente', 3.52, 3.98, 2.2, 2.6, -0.01, 'NE', { fondo: NEGRO, tinta: AMAR });
  caja(7.1, 7.45, 0, 3.2, 0, 0.35, 'liso', 0x4a4a4a);
  caja(9.55, 10.1, 0, 3.2, 0, 0.35, 'concreto', CONC);

  // Left bay: dark shopfront
  caja(0.35, 3.45, 2.5, 3.2, 0.45, 0.82, 'liso', NEGRO);
  aviso('frente', 0.6, 3.2, 2.6, 3.1, 0.44, 'ENERLIT', { fondo: NEGRO, tinta: 0xf0f0f0 });
  ventana('frente', 1.25, 3.4, 0.45, 2.45, 0.8, { vidrio: 0x2b3438, marco: 0x222222, nx: 3 });
  caja(1.2, 3.45, 0, 0.42, 0.65, 0.82, 'liso', 0x4c4c4c);
  caja(0.4, 1.12, 0.15, 2.35, 0.66, 0.82, 'liso', BLANCO);
  aviso('frente', 0.45, 1.07, 1.85, 2.2, 0.65, 'NE', { fondo: 0x26407c, tinta: 0xffffff });
  for (let i = 0; i < 4; i++)
    pano('frente', 0.5, 1.02, 0.4 + i * 0.34, 0.62 + i * 0.34, 0.65, 'liso', i % 2 ? 0x7c93b8 : 0x35568f);

  // Centre bay: deep recessed entrance
  pano('frente', 3.9, 7.2, 0, 3.2, 2.98, 'liso', 0x2a2928);
  pano('der', 0.85, 3, 0, 3.2, 3.92, 'liso', 0x4a4742);
  pano('izq', 0.35, 3, 0, 3.2, 7.18, 'liso', 0x4a4742);
  ventana('frente', 4.05, 5.6, 0.1, 2.5, 2.97, { vidrio: 0x2a3336, marco: 0x55504a, nx: 2 });
  ventana('frente', 5.7, 7.1, 0.1, 2.5, 2.97, { vidrio: 0x2a3336, marco: 0x55504a, nx: 2 });
  aviso('frente', 4.5, 6.7, 2.6, 3.05, 2.96, 'NACIONAL DE ELÉCTRICOS', { fondo: 0xb3282d, tinta: 0xffffff });
  // rolled-up shutter housing
  caja(4.05, 7.1, 2.95, 3.2, 0.1, 0.4, 'metal', 0x4d4f50);

  // Right bay: pale metal door with a glazed grille above
  caja(7.45, 8.1, 0, 3.2, 0.08, 0.25, 'concreto', CONC);
  caja(8.1, 9.55, 0, 1.9, 0.1, 0.22, 'metal', 0xbcbdb9);
  rejilla(8.14, 9.51, 0.08, 1.86, 4, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.085, 'metal', 0xd0d1cc);
  }, { margenX: 0.04, margenY: 0.05 });
  caja(8.8, 8.85, 0.85, 1.1, 0.04, 0.12, 'metal', 0x444444);
  ventana('frente', 8.1, 9.55, 1.92, 3.12, 0.18,
    { vidrio: 0x3c474a, marco: 0xd0d0ca, grosor: 0.06, nx: 5, ny: 4 });
  aviso('frente', 9.65, 9.95, 2.6, 2.8, -0.01, '26', { fondo: 0xf0f0f0, tinta: 0x222222 });

  // ---------- Terrace parapets ----------
  caja(0.05, 0.25, 12.6, 13.4, 0.3, D, 'liso', CREMA);
  caja(0.05, W - 0.05, 12.6, 13.4, D - 0.2, D, 'liso', CREMA);
  caja(0, 0.3, 13.4, 13.47, 0.35, D, 'concreto', CONC2);
  caja(9.85, 10.05, 12.6, 14.65, 0.3, 18, 'liso', CREMA);
  caja(9.85, 10.05, 12.6, 13.4, 18, D, 'liso', CREMA);

  // ---------- Terrace roof: sloping corrugated metal sheets ----------
  const ZF = -1.2, ZB = 18, YF = 15.6, YB = 14.75;
  const ry = z => YF + (YB - YF) * (z - ZF) / (ZB - ZF);
  const N = 60;
  for (let i = 0; i < N; i++) {
    const xa = W * i / N, xb = W * (i + 1) / N;
    const ha = i % 2 ? 0.05 : -0.03, hb = i % 2 ? -0.03 : 0.05;
    cuad([xa, YF + ha, ZF], [xb, YF + hb, ZF], [xb, YB + hb, ZB], [xa, YB + ha, ZB],
      'metal', i % 2 ? 0x929b90 : 0xa3aaa0);
  }
  // purlins
  for (let i = 0; i <= 10; i++) {
    const z = ZF + 0.02 + i * 1.9;
    const y = ry(z);
    caja(0, W, y - 0.14, y - 0.02, z, z + 0.08, 'metal', ACERO);
  }
  // sloping rafters
  for (const x of [0.12, 3.8, 7.25, 9.95]) {
    for (const dx of [-0.05, 0.05])
      cuad([x + dx, YF - 0.28, ZF], [x + dx, YF - 0.02, ZF], [x + dx, YB - 0.02, ZB], [x + dx, YB - 0.28, ZB], 'metal', ACERO);
    cuad([x - 0.05, YF - 0.28, ZF], [x + 0.05, YF - 0.28, ZF], [x + 0.05, YB - 0.28, ZB], [x - 0.05, YB - 0.28, ZB], 'metal', ACERO);
  }
  // right party wall rising to the underside of the roof
  cuad([10.04, 14.6, 0.3], [10.04, ry(0.3) - 0.03, 0.3], [10.04, YB - 0.03, ZB], [10.04, 14.6, ZB], 'liso', CREMA);
  // concrete posts
  for (const z of [0.35, 5.8, 11.6, 17.3]) {
    const yt = ry(z + 0.45) - 0.05;
    caja(0.05, 0.5, 12.6, yt, z, z + 0.45, 'concreto', CONC2);
    caja(9.6, 10.05, 12.6, yt, z, z + 0.45, 'concreto', CONC2);
    caja(3.6, 4.0, 12.6, yt, z, z + 0.45, 'concreto', CONC2);
    caja(7.05, 7.45, 12.6, yt, z, z + 0.45, 'concreto', CONC2);
  }
  // diagonal braces carrying the front overhang
  for (const x of [0.25, 3.8, 7.25, 9.83])
    cuad([x - 0.04, 14.5, 0.35], [x + 0.04, 14.5, 0.35], [x + 0.04, YF - 0.2, -0.95], [x - 0.04, YF - 0.2, -0.95], 'metal', ACERO);

  // Set-back rooftop room
  caja(4.0, 7.05, 12.6, 15.15, 1.6, 6.5, 'ladrillo', LADR);
  ventana('frente', 4.45, 6.95, 13.3, 14.85, 1.6, { vidrio: 0x2b363b, marco: MARCO, nx: 3 });
  ventana('izq', 2.4, 5.2, 13.4, 14.8, 4.0, { vidrio: 0x2b363b, marco: MARCO, nx: 2 });
  caja(7.05, 7.25, 12.6, 15.0, 1.6, 7, 'liso', BLANCO);
  caja(7.25, 9.85, 12.6, 14.9, 6.8, 7, 'liso', 0xc9c9c4);
  // small tank and equipment on the left
  caja(0.7, 1.8, 12.6, 14.1, 8, 9.2, 'liso', 0x8c9296);

  // ---------- Side walls ----------
  // left: moulding / conduit visible on the plaster
  caja(0, 0.06, 12.75, 12.85, 1.2, 20, 'liso', 0xb7a66f);
  caja(0, 0.06, 5.6, 12.85, 1.2, 1.3, 'liso', 0xb7a66f);
  caja(0, 0.06, 5.6, 5.7, 0.35, 1.3, 'liso', 0xb7a66f);
  for (const z of [13, 19, 25])
    for (const y of [7.9, 10.75])
      ventana('izq', z, z + 1.4, y, y + 1.2, 0.05, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2 });
  // right: blank party wall with slab lines
  for (const y of [6.95, 9.8, 12.55])
    caja(10.04, 10.08, y, y + 0.1, 0.35, D, 'liso', 0xc4b27c);

  // ---------- Rear facade ----------
  for (const w of wins)
    rejilla(0.4, 9.7, w[0], w[1], 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: VID, marco: MARCO, nx: 2 });
      pano('fondo', a0, a1, y0, y1, D + 0, 'vidrio', VID);
    }, { margenX: 0.35, margenY: 0.05 });
  pano('fondo', 1.0, 2.0, 0, 2.2, D, 'metal', 0x6f7476);
}
