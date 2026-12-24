export const medidas = { ancho: 18.1, fondo: 23.7, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5623f, LAD2 = 0x935436, CRE = 0xd9d1ba, CRE2 = 0xc9c1aa;
  const GRIS = 0x8f8b84, BLANCO = 0xeeeeea, OSC = 0x24272a, ALU = 0xc3c4c0;
  const CORT = 0x9ba4a6, VID = 0x5d6b73, VOSC = 0x323c42;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(1.7, 13.5, 0, 4.2, 0.5, 16.5, 'ladrillo', LAD);
  caja(13.5, 17.1, 0, 4.2, 1.0, 16.5, 'ladrillo', LAD);
  caja(17.1, 18.1, 0, 4.2, 0.5, 16.5, 'ladrillo', LAD);
  caja(1.7, 13.3, 4.2, 13.2, 0, 16.5, 'ladrillo', LAD);
  caja(13.3, 18.1, 4.2, 13.2, 1.0, 16.5, 'ladrillo', LAD);
  // left wing, set back
  caja(0, 1.7, 0, 13.2, 2.8, 16.5, 'ladrillo', LAD);
  // lower rear volume
  caja(1.7, 13.1, 0, 10.3, 16.5, 23.7, 'ladrillo', LAD);
  techo(1.8, 13.0, 16.6, 23.6, 10.32, 'concreto', GRIS);
  soffit(1.7, 13.3, -0.15, 0.5, 4.2, CRE2);
  soffit(13.3, 18.1, -0.7, 1.0, 4.2, CRE2);

  // ---------- left cream panel with its brick slot ----------
  caja(1.7, 2.85, 4.2, 13.95, -0.15, 0, 'liso', CRE);
  caja(3.5, 4.9, 4.2, 13.95, -0.15, 0, 'liso', CRE);
  caja(2.85, 3.5, 4.2, 4.75, -0.15, 0, 'liso', CRE);
  caja(2.85, 3.5, 12.6, 13.95, -0.15, 0, 'liso', CRE);
  for (const y of [6.4, 9.1, 12.0])
    ventana('frente', 2.9, 3.45, y, y + 0.57, 0, {vidrio: VOSC, marco: 0x55585a, grosor: 0.05, saliente: 0.04});

  // ---------- three rows of long windows on brick ----------
  const filas = [5.45, 8.2, 10.95];
  const tramos = [[4.95, 7.35], [7.35, 9.8], [9.8, 12.1]];
  filas.forEach((y, j) => {
    tramos.forEach((t, i) => {
      const abierto = j === 2 && i > 0;
      ventana('frente', t[0], t[1], y, y + 1.6, 0,
        {vidrio: abierto ? VID : CORT, marco: ALU, grosor: 0.07, saliente: 0.06});
      const m = i === 2 ? t[0] + 0.45 : t[1] - 0.45;
      caja(m - 0.03, m + 0.03, y, y + 1.6, -0.05, 0, 'metal', ALU);
    });
    caja(4.9, 12.15, y - 0.08, y, -0.08, 0, 'concreto', LAD2);
  });

  // ---------- right cream bay ----------
  caja(13.3, 18.1, 7.2, 13.2, -0.3, 1.0, 'liso', CRE);
  soffit(13.3, 18.1, -0.7, 1.0, 7.2, CRE2);
  caja(13.3, 18.1, 7.2, 8.5, -0.7, -0.3, 'liso', CRE);
  caja(13.3, 18.1, 9.95, 11.25, -0.7, -0.3, 'liso', CRE);
  caja(13.3, 18.1, 12.7, 13.95, -0.7, -0.3, 'liso', CRE);
  soffit(13.3, 18.1, -0.7, -0.3, 9.95, CRE2);
  soffit(13.3, 18.1, -0.7, -0.3, 12.7, CRE2);
  for (const y of [8.5, 11.25]) {
    const v = y > 10 ? VID : CORT;
    ventana('frente', 13.4, 14.0, y, y + 1.45, -0.3, {vidrio: v, marco: ALU, grosor: 0.06});
    ventana('frente', 14.0, 17.2, y, y + 1.45, -0.3, {vidrio: v, marco: ALU, grosor: 0.06});
    ventana('frente', 17.2, 17.85, y, y + 1.45, -0.3, {vidrio: v, marco: ALU, grosor: 0.06});
    caja(17.9, 18.1, y, y + 1.45, -0.6, -0.3, 'liso', CRE);
  }
  // open balcony on the second storey
  caja(13.3, 18.1, 4.2, 4.45, -0.7, 1.0, 'liso', CRE);
  caja(13.3, 18.1, 4.45, 5.75, -0.7, -0.52, 'liso', CRE);
  caja(13.3, 13.48, 4.45, 5.75, -0.52, 0, 'liso', CRE);
  caja(17.9, 18.1, 4.45, 7.2, -0.52, 1.0, 'liso', CRE);
  pano('frente', 13.3, 17.9, 4.45, 7.2, 0.98, 'liso', CRE);
  pano('der', 0, 1.0, 4.45, 7.2, 13.32, 'liso', CRE);
  ventana('frente', 13.6, 16.8, 4.5, 6.95, 0.97, {vidrio: CORT, marco: ALU, nx: 4});

  // ---------- ground floor ----------
  // left shop window with its circle graphic
  ventana('frente', 2.0, 4.5, 1.75, 4.1, 0.5, {vidrio: 0x7e8a8f, marco: 0x5a5d5f, nx: 2});
  rejilla(2.1, 4.4, 1.85, 4.0, 5, 5, (a0, a1, y0, y1, i, j) => {
    const cx = (a0 + a1) / 2 + (j % 2 ? 0.05 : -0.05), cy = (y0 + y1) / 2;
    const r = 0.12 + 0.03 * ((i * 2 + j * 3) % 4);
    cuad([cx - r, cy, 0.42], [cx, cy - r, 0.42], [cx + r, cy, 0.42], [cx, cy + r, 0.42],
      'liso', (i + j) % 2 ? 0x4a555b : 0xb4bcbe);
  }, {margenX: 0, margenY: 0});
  // large shop window
  ventana('frente', 4.95, 11.5, 1.75, 4.1, 0.5, {vidrio: VID, marco: 0x8b8e8e, nx: 3});
  // signs
  pano('frente', 11.65, 13.4, 3.0, 4.1, 0.46, 'liso', BLANCO);
  aviso('frente', 11.7, 12.65, 3.25, 4.05, 0.43, 'LABORATORIO', {fondo: 0xf2f2ee, tinta: 0x2a3f86});
  aviso('frente', 12.65, 13.38, 3.3, 4.05, 0.43, 'LDU', {fondo: 0x2546a0, tinta: 0xffffff});
  pano('frente', 11.65, 13.4, 2.98, 3.14, 0.43, 'liso', 0x2a3f86);
  pano('frente', 11.8, 13.3, 2.45, 2.85, 0.46, 'liso', BLANCO);
  pano('frente', 12.95, 13.2, 2.53, 2.77, 0.43, 'liso', 0xb8322c);
  // garage gate, partly below street level
  pano('frente', 5.0, 11.0, 0, 1.2, 0.47, 'liso', OSC);
  for (let i = 0; i <= 26; i++) {
    const x = 5.0 + i * (5.9 / 26);
    caja(x, x + 0.1, 0, 1.2, 0.38, 0.5, 'metal', BLANCO);
  }
  caja(5.0, 11.0, 1.12, 1.22, 0.36, 0.5, 'metal', BLANCO);
  // basement vents
  for (const [a, b] of [[2.0, 4.6], [11.4, 13.1]]) {
    pano('frente', a, b, 0.72, 1.2, 0.47, 'liso', OSC);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.25) * (b - a) / n;
      caja(x, x + 0.08, 0.72, 1.2, 0.42, 0.5, 'metal', BLANCO);
    }
  }
  // white fence on a low curb
  caja(1.75, 4.9, 0, 0.12, -1.0, 0.5, 'concreto', GRIS);
  baranda('frente', 1.8, 4.85, 0.12, -0.92, {alto: 0.85, color: BLANCO, cada: 0.2});

  // main entrance: recessed glazing and white folding gate
  ventana('frente', 13.6, 16.1, 1.5, 4.0, 1.0, {vidrio: VOSC, marco: 0x77797a, nx: 3});
  pano('frente', 16.1, 17.05, 1.5, 4.0, 0.96, 'liso', 0x4b5052);
  for (let i = 0; i < 6; i++) {
    const x = 16.13 + i * 0.16;
    caja(x, x + 0.05, 1.5, 4.0, 0.88, 1.0, 'metal', BLANCO);
  }
  aviso('frente', 14.7, 15.9, 4.0, 4.18, 0.95, '116-60', {fondo: 0x6e4a38, tinta: 0xf0ece0});

  // entrance stairs
  const N = 8;
  for (let i = 0; i < N; i++) {
    const z = -1.5 + i * 0.24;
    caja(13.5, 17.1, i * 1.5 / N, (i + 1) * 1.5 / N, z, 1.0, 'ladrillo', i % 2 ? 0x8c5743 : 0x96604a);
  }
  // sloping side walls with cream coping
  const murete = (x0, x1, z0, z1, h0, h1) => {
    for (const x of [x0, x1])
      cuad([x, 0, z0], [x, 0, z1], [x, h1, z1], [x, h0, z0], 'ladrillo', LAD);
    for (const x of [x0 - 0.02, x1 + 0.02])
      cuad([x, h0 - 0.25, z0], [x, h1 - 0.25, z1], [x, h1, z1], [x, h0, z0], 'liso', CRE);
    cuad([x0 - 0.02, h0, z0], [x1 + 0.02, h0, z0], [x1 + 0.02, h1, z1], [x0 - 0.02, h1, z1], 'liso', CRE);
    pano('frente', x0, x1, 0, h0, z0, 'liso', CRE);
  };
  murete(13.2, 13.5, -1.5, 0.5, 0.55, 2.2);
  murete(17.1, 17.4, -1.5, 0.5, 0.55, 2.2);

  // left wing entrance
  for (let i = 0; i < N; i++)
    caja(0, 1.7, i * 1.5 / N, (i + 1) * 1.5 / N, -0.4 + i * 0.28, 2.8, 'ladrillo', i % 2 ? 0x7d5344 : 0x885c4b);
  ventana('frente', 0.12, 1.58, 1.5, 3.7, 2.8, {vidrio: VOSC, marco: 0x3a3633, nx: 2});
  caja(0, 1.7, 3.75, 4.2, 2.3, 2.8, 'liso', CRE);
  soffit(0, 1.7, 2.3, 2.8, 3.75, CRE2);
  aviso('frente', 0.35, 1.35, 3.82, 4.12, 2.27, '116-62', {fondo: 0xd9d1ba, tinta: 0x2c2a28});

  // ---------- terrace, parapets ----------
  techo(0.1, 18.0, 2.9, 16.4, 13.22, 'concreto', 0x9c8f80);
  techo(1.8, 18.0, 0.1, 2.9, 13.22, 'concreto', 0x9c8f80);
  caja(4.9, 13.3, 13.2, 13.87, 0, 0.2, 'ladrillo', LAD);
  caja(4.9, 13.3, 13.87, 13.95, -0.05, 0.25, 'liso', CRE);
  caja(1.7, 4.9, 13.2, 13.95, 0, 0.2, 'liso', CRE);
  caja(1.7, 1.9, 13.2, 13.95, 0.2, 3.0, 'ladrillo', LAD);
  caja(0, 1.7, 13.2, 13.95, 2.8, 3.0, 'ladrillo', LAD);
  caja(0, 0.2, 13.2, 13.95, 3.0, 16.5, 'ladrillo', LAD);
  caja(17.9, 18.1, 13.2, 13.95, -0.3, 16.5, 'liso', CRE);
  caja(0.2, 17.9, 13.2, 13.95, 16.3, 16.5, 'ladrillo', LAD);
  baranda('frente', 1.9, 13.3, 13.95, 0.1, {alto: 0.4, color: ALU, vidrio: 0xb9c8cc});
  baranda('frente', 13.4, 18.0, 13.95, -0.5, {alto: 0.4, color: ALU, vidrio: 0xb9c8cc});

  // ---------- set-back penthouse with gable ----------
  caja(2.5, 17.0, 13.2, 15.3, 4.5, 15.0, 'liso', CRE);
  caja(2.35, 17.15, 15.3, 15.45, 4.3, 15.15, 'liso', 0xe4ddca);
  techo(2.45, 17.05, 4.4, 15.05, 15.47, 'concreto', 0xa8a196);
  caja(7.3, 12.9, 13.2, 15.3, 4.0, 4.5, 'liso', CRE);
  const gx0 = 7.0, gx1 = 13.2, gm = 10.1, ge = 15.3, gp = 16.9;
  for (const z of [4.0, 15.0])
    cuad([gx0 + 0.2, ge, z], [gx1 - 0.2, ge, z], [gm, gp - 0.05, z], [gm, gp - 0.05, z], 'liso', CRE);
  cuad([gx0, ge, 3.75], [gm, gp, 3.75], [gm, gp, 15.15], [gx0, ge, 15.15], 'concreto', 0xb0a695);
  cuad([gm, gp, 3.75], [gx1, ge, 3.75], [gx1, ge, 15.15], [gm, gp, 15.15], 'concreto', 0xb0a695);
  // gable fascia
  cuad([gx0, ge - 0.22, 3.75], [gm, gp - 0.22, 3.75], [gm, gp, 3.75], [gx0, ge, 3.75], 'liso', 0xe9e3d2);
  cuad([gm, gp - 0.22, 3.75], [gx1, ge - 0.22, 3.75], [gx1, ge, 3.75], [gm, gp, 3.75], 'liso', 0xe9e3d2);
  // penthouse windows
  ventana('frente', 7.7, 12.5, 13.4, 15.0, 4.0, {vidrio: VID, marco: BLANCO, nx: 4});
  ventana('frente', 3.1, 5.6, 13.5, 14.95, 4.5, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 13.6, 16.4, 13.5, 14.95, 4.5, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 4.0, 8.0, 13.6, 14.95, 15.0, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 11.0, 15.0, 13.6, 14.95, 15.0, {vidrio: VID, marco: BLANCO, nx: 3});

  // brick chimney and small cream flue
  caja(5.9, 6.95, 13.2, 17.25, 3.0, 3.9, 'ladrillo', LAD);
  caja(5.82, 7.03, 17.25, 17.5, 2.92, 3.98, 'ladrillo', LAD2);
  caja(13.5, 14.3, 15.3, 16.8, 8.0, 8.8, 'liso', CRE);
  caja(13.4, 14.4, 16.8, 16.95, 7.9, 8.9, 'concreto', CRE2);

  // ---------- sides and rear ----------
  for (const y of [5.7, 8.45, 11.2]) {
    ventana('izq', 6.0, 7.0, y, y + 1.1, 0, {vidrio: VID, marco: ALU});
    ventana('izq', 11.0, 12.0, y, y + 1.1, 0, {vidrio: VID, marco: ALU});
    ventana('fondo', 13.8, 17.4, y - 0.2, y + 1.3, 16.5, {vidrio: CORT, marco: ALU, nx: 3});
  }
  for (const y of [1.9, 5.45, 8.2]) {
    ventana('fondo', 2.5, 6.6, y, y + 1.5, 23.7, {vidrio: CORT, marco: ALU, nx: 3});
    ventana('fondo', 8.2, 12.3, y, y + 1.5, 23.7, {vidrio: CORT, marco: ALU, nx: 3});
    ventana('der', 18.6, 21.2, y, y + 1.5, 13.1, {vidrio: VID, marco: ALU, nx: 2});
  }
  ventana('fondo', 3.0, 11.8, 11.2, 12.6, 16.5, {vidrio: CORT, marco: ALU, nx: 6});
  ventana('fondo', 14.2, 16.8, 0.3, 2.6, 16.5, {vidrio: VOSC, marco: ALU, nx: 2});
  caja(1.7, 13.1, 10.3, 10.8, 23.5, 23.7, 'ladrillo', LAD);
  caja(1.7, 1.9, 10.3, 10.8, 16.5, 23.5, 'ladrillo', LAD);
  caja(12.9, 13.1, 10.3, 10.8, 16.5, 23.5, 'ladrillo', LAD);
}
