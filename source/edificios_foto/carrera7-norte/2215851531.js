export const medidas = { ancho: 16.6, fondo: 12.4, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694b, CON = 0x8d9192, CON2 = 0x9da1a1, AZUL = 0x3d85b8, AZUL2 = 0x2f6c9a;
  const VID = 0x2c3a44, LAM = 0xa9adab, LAM2 = 0x969b9a, CREMA = 0xcfcabb;

  // ---- Main volumes ----
  caja(0.2, 12.05, 0, 5.0, 3.3, 12.25, 'ladrillo', LAD);
  caja(12.05, 12.9, 0, 5.0, 3.3, 8.1, 'ladrillo', LAD);
  caja(12.95, 16.05, 0, 2.6, 0.35, 8.1, 'ladrillo', LAD);
  caja(12.88, 12.97, 0, 2.6, 3.3, 8.1, 'concreto', CON);

  // ---- Main facade: plinth, concrete frame, beams ----
  caja(0.2, 12.9, 0, 1.45, 3.2, 3.32, 'concreto', CON2);
  caja(0.2, 12.9, 1.45, 1.53, 3.17, 3.32, 'concreto', CON);
  caja(0.2, 12.9, 3.62, 3.8, 3.22, 3.32, 'concreto', CON);
  caja(0.2, 12.9, 4.72, 5.0, 3.22, 3.32, 'concreto', CON);
  for (const [a, b] of [[0.2, 0.6], [6.05, 6.7], [12.45, 12.9]])
    caja(a, b, 0, 5.0, 3.17, 3.32, 'concreto', CON);
  for (const [a, b] of [[3.2, 3.42], [9.5, 9.7]])
    caja(a, b, 1.5, 5.0, 3.21, 3.32, 'concreto', CON);

  // high ribbon windows
  for (const [a, b] of [[0.7, 3.12], [3.5, 5.97], [6.78, 9.42], [9.78, 12.37]])
    ventana('frente', a, b, 3.84, 4.68, 3.29, {vidrio: VID, marco: AZUL2, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  // small low window beside the central column
  ventana('frente', 5.2, 5.95, 1.65, 2.35, 3.29, {vidrio: VID, marco: AZUL, nx: 2, ny: 1});
  // blue downpipes
  caja(5.95, 6.04, 0, 4.9, 3.16, 3.3, 'metal', AZUL);
  caja(12.36, 12.44, 0, 4.9, 3.16, 3.3, 'metal', AZUL);

  // ---- Left side: concrete frame, brick panels, blue doors ----
  for (const [a, b] of [[3.3, 3.8], [6.75, 7.1], [8.3, 8.6], [11.85, 12.25]])
    caja(0.1, 0.22, 0, 5.0, a, b, 'concreto', CON);
  caja(0.12, 0.22, 0, 0.35, 3.3, 12.25, 'concreto', CON);
  caja(0.12, 0.22, 3.0, 3.25, 3.3, 12.25, 'concreto', CON);
  caja(0.12, 0.22, 4.65, 5.0, 3.3, 12.25, 'concreto', CON);
  caja(0.14, 0.22, 0, 5.0, 8.6, 11.85, 'concreto', CON2);
  caja(0.13, 0.22, 1.65, 1.8, 7.1, 8.3, 'concreto', CON);
  // large metal gate
  caja(0.09, 0.22, 0, 2.95, 4.1, 6.5, 'metal', AZUL);
  for (let i = 0; i <= 4; i++) {
    const z = 4.1 + i * 0.58;
    caja(0.05, 0.1, 0, 2.95, z, z + 0.08, 'metal', AZUL2);
  }
  for (const y of [0.05, 1.45, 2.85])
    caja(0.05, 0.1, y, y + 0.08, 4.1, 6.5, 'metal', AZUL2);
  // narrow door near the back
  caja(0.09, 0.22, 0, 2.5, 10.55, 11.65, 'metal', AZUL);
  caja(0.05, 0.1, 0, 2.5, 11.07, 11.13, 'metal', AZUL2);
  // small upper windows
  for (const z of [8.8, 9.8, 10.8])
    ventana('izq', z, z + 0.75, 3.6, 4.35, 0.14, {vidrio: VID, marco: AZUL2, nx: 2, ny: 1});

  // ---- Right side, above and behind the annex ----
  caja(12.88, 12.97, 2.6, 5.0, 3.3, 8.1, 'concreto', CON2);
  for (const [a, b] of [[3.8, 5.6], [6.0, 7.8]])
    ventana('der', a, b, 3.75, 4.6, 12.97, {vidrio: VID, marco: AZUL2, nx: 3, ny: 1});
  caja(12.03, 12.1, 0, 5.0, 8.1, 12.25, 'concreto', CON2);
  ventana('der', 8.8, 11.6, 3.75, 4.6, 12.1, {vidrio: VID, marco: AZUL2, nx: 4, ny: 1});

  // ---- Back ----
  caja(0.2, 12.05, 0, 0.5, 12.23, 12.31, 'concreto', CON);
  caja(0.2, 12.05, 3.4, 3.62, 12.23, 12.31, 'concreto', CON);
  caja(0.2, 12.05, 4.65, 5.0, 12.23, 12.31, 'concreto', CON);
  for (const x of [0.2, 4.0, 7.9, 11.65])
    caja(x, x + 0.4, 0, 5.0, 12.23, 12.33, 'concreto', CON);
  for (const x of [1.2, 5.1, 8.8])
    ventana('fondo', x, x + 2.1, 3.7, 4.55, 12.25, {vidrio: VID, marco: AZUL2, nx: 3, ny: 1});

  // ---- Main roof: corrugated sheets with a gentle slope ----
  const ry = z => 5.08 + (z - 3.2) * 0.04;
  const hoja = (x0, x1, z1, n) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const y0 = ry(3.2), y1 = ry(z1);
      cuad([a, y0, 3.2], [m, y0 + 0.06, 3.2], [m, y1 + 0.06, z1], [a, y1, z1], 'metal', LAM);
      cuad([m, y0 + 0.06, 3.2], [b, y0, 3.2], [b, y1, z1], [m, y1 + 0.06, z1], 'metal', LAM2);
    }
  };
  hoja(0.1, 12.1, 12.35, 40);
  hoja(12.1, 13.0, 8.15, 3);
  // fascias and gable closures
  caja(0.12, 12.97, 4.93, 5.09, 3.2, 3.34, 'metal', LAM2);
  caja(0.2, 12.05, 4.98, 5.42, 12.15, 12.3, 'concreto', CON);
  caja(12.05, 12.95, 4.98, 5.26, 7.98, 8.1, 'concreto', CON);
  cuad([0.15, 4.95, 3.25], [0.15, 4.95, 12.3], [0.15, ry(12.3), 12.3], [0.15, ry(3.25), 3.25], 'concreto', CON);
  cuad([12.94, 4.95, 3.25], [12.94, 4.95, 8.1], [12.94, ry(8.1), 8.1], [12.94, ry(3.25), 3.25], 'concreto', CON);
  cuad([12.07, 4.95, 8.0], [12.07, 4.95, 12.3], [12.07, ry(12.3), 12.3], [12.07, ry(8.0), 8.0], 'concreto', CON);

  // ---- Low annex on the right: blue double door and sheet roof ----
  caja(12.95, 13.2, 0, 2.6, 0.29, 0.37, 'concreto', CON);
  caja(14.05, 14.25, 0, 2.6, 0.29, 0.37, 'concreto', CON);
  caja(12.95, 16.05, 0, 0.25, 0.3, 0.37, 'concreto', CON);
  caja(14.25, 16.05, 0, 2.4, 0.29, 0.37, 'metal', AZUL);
  for (const x of [14.25, 15.11, 15.97])
    caja(x, x + 0.08, 0, 2.4, 0.26, 0.31, 'metal', AZUL2);
  for (const y of [0.04, 1.2, 2.32])
    caja(14.25, 16.05, y, y + 0.08, 0.26, 0.31, 'metal', AZUL2);
  for (const x of [14.45, 15.31])
    for (let k = 0; k < 5; k++)
      caja(x, x + 0.54, 1.5 + k * 0.14, 1.56 + k * 0.14, 0.265, 0.31, 'metal', AZUL2);
  for (const z of [0.35, 4.0, 7.8])
    caja(16.03, 16.09, 0, 2.6, z, z + 0.3, 'concreto', CON);
  ventana('der', 5.0, 6.6, 1.6, 2.25, 16.05, {vidrio: VID, marco: AZUL2, nx: 3, ny: 1});
  for (let i = 0; i < 8; i++) {
    const a = 12.93 + i * 0.395;
    const c = i % 3 === 1 ? CREMA : (i % 2 ? LAM : LAM2);
    caja(a, a + 0.395, 2.58, i % 2 ? 2.7 : 2.66, 0.27, 8.12, 'metal', c);
  }
}
