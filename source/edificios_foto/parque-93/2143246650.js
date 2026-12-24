// The marked lot is mostly an open, fenced car park. The photos show the grey, metal-clad
// office block with its exposed brick party wall beside it, so both are modelled:
// office block at the left end, walled and fenced yard on the rest of the lot.
export const medidas = { ancho: 36.1, fondo: 19.0, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3abb5, GRIS2 = 0x8b949f, CLARO = 0xc3c8ce, JUNTA = 0x79828d;
  const LAD = 0xa5614a, CREMA = 0xcfc8b4, VID = 0x55708a, VOSC = 0x2c3d4e;
  const NEGRO = 0x17181b, MURO = 0x9aa5b2, ASF = 0x4b4d51, MARCO = 0xb4bbc3;
  const L = 0.15, F = 4.35, R = 13, RW = 12.2, B = 18.9, ZB = 11.6, H = 14;

  // ---------- OFFICE BLOCK: MASSING ----------
  caja(L, R, 0, 11.7, F, ZB, 'liso', GRIS);
  caja(L, 11.2, 11.7, H, F, ZB, 'liso', GRIS);
  caja(11.2, R, 11.7, H, F, 5.6, 'liso', CLARO);
  caja(L, RW, 0, H, ZB, B, 'liso', GRIS);

  // Roof and parapets
  techo(L + 0.2, 11.0, F + 0.2, B - 0.2, H + 0.02, 'concreto', 0x85868a);
  caja(L, R, H, H + 0.35, F, F + 0.2, 'metal', CLARO);
  caja(L, RW, H, H + 0.35, B - 0.2, B, 'metal', CLARO);
  caja(L, L + 0.2, H, H + 0.35, F + 0.2, B - 0.2, 'metal', CLARO);
  caja(RW - 0.2, RW, H, H + 0.35, ZB, B - 0.2, 'metal', CLARO);

  // ---------- MAIN FACADE ----------
  // Glass curtain wall between silver end piers
  const niveles = [[0.35, 3.0], [3.95, 6.3], [7.25, 9.6], [10.5, 13.7]];
  const n = 6, x0 = 1.0, x1 = 11.7, paso = (x1 - x0) / n;
  for (let k = 0; k < 4; k++) {
    const y0 = niveles[k][0], y1 = niveles[k][1];
    for (let i = 0; i < n; i++) {
      if (k === 0 && (i === 2 || i === 3)) continue;
      ventana('frente', x0 + i * paso + 0.03, x0 + (i + 1) * paso - 0.03, y0, y1, F,
        {vidrio: (i + k) % 3 === 0 ? VOSC : VID, marco: MARCO, grosor: 0.06, nx: 2, ny: k === 3 ? 2 : 1});
    }
    if (k < 3) {
      const s1 = niveles[k + 1][0];
      pano('frente', x0, x1, y1 + 0.12, s1 - 0.12, F - 0.02, 'vidrio', 0x6f8496);
      caja(x0, x1, y1, y1 + 0.1, F - 0.08, F, 'metal', CLARO);
      caja(x0, x1, s1 - 0.1, s1, F - 0.08, F, 'metal', CLARO);
    }
  }
  // Entrance
  ventana('frente', x0 + 2 * paso + 0.1, x0 + 4 * paso - 0.1, 0.05, 2.9, F,
    {vidrio: VOSC, marco: 0x3b4148, grosor: 0.09, nx: 4});
  caja(x0 + 2 * paso, x0 + 4 * paso, 3.02, 3.16, F - 0.1, F, 'metal', 0x4a525b);
  // Silver piers and their panel joints
  caja(L, 0.95, 0, H, F - 0.09, F, 'metal', CLARO);
  caja(11.75, R, 0, H, F - 0.09, F, 'metal', CLARO);
  for (let y = 1.65; y < H; y += 1.65) {
    pano('frente', L, 0.95, y, y + 0.03, F - 0.105, 'liso', JUNTA);
    pano('frente', 11.75, R, y, y + 0.03, F - 0.105, 'liso', JUNTA);
    pano('der', F, 5.6, y, y + 0.03, R + 0.015, 'liso', JUNTA);
  }

  // ---------- RIGHT SIDE: EXPOSED PARTY WALL ----------
  for (let k = 0; k < 4; k++) {
    ventana('der', 4.75, 5.4, 0.9 + k * 3.3, 3.1 + k * 3.3, R, {vidrio: VOSC, marco: MARCO, grosor: 0.05, ny: 2});
  }
  caja(R, R + 0.06, 0, 11.7, 5.7, ZB, 'ladrillo', LAD);
  const vigas = [0, 2.75, 5.65, 8.5, 11.35];
  for (const y of vigas) caja(R + 0.06, R + 0.15, y, y + 0.35, 5.7, ZB, 'concreto', CREMA);
  const cols = [5.7, 6.45, 9.1, 10.55];
  for (const z of cols) caja(R + 0.06, R + 0.14, 0, 11.7, z, z + 0.28, 'concreto', CREMA);
  // Rendered patch at the top rear and broken plaster remains
  caja(R + 0.06, R + 0.13, 8.6, 11.7, 10.6, ZB, 'concreto', 0xc5c1b2);
  caja(R + 0.06, R + 0.12, 7.0, 7.25, 10.8, ZB, 'concreto', CREMA);
  caja(R + 0.06, R + 0.12, 4.2, 4.4, 10.8, 11.4, 'concreto', CREMA);
  // Irregular mortar stains
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 3; j++) {
      const z = 6.9 + j * 0.72, y = vigas[k] + 0.6 + ((j * 7 + k * 5) % 4) * 0.4;
      pano('der', z, z + 0.45, y, y + 0.22, R + 0.075, 'ladrillo', j % 2 ? 0x8b4c3a : 0xb87a62);
    }
  }
  pano('fondo', RW, R, 0, 11.7, ZB + 0.015, 'concreto', 0xbdb9ab);

  // Roof terrace over the party wall, with pergola
  pano('der', 5.6, ZB, 11.7, H, 11.22, 'liso', 0x3a3d42);
  techo(11.2, R, 5.6, ZB, 11.72, 'concreto', 0x77746c);
  caja(R - 0.2, R, 11.7, 12.15, 5.6, ZB, 'metal', 0x4a4e54);
  caja(R - 0.4, R - 0.22, 11.7, 12.4, 5.8, 9.6, 'liso', 0x667045);
  for (let i = 0; i < 5; i++) {
    const z = 5.65 + i * 1.05;
    caja(R - 0.12, R - 0.02, 12.15, 13.7, z, z + 0.09, 'metal', 0x62686f);
    caja(11.2, R, 13.68, 13.82, z, z + 0.09, 'metal', 0x8a9097);
  }
  caja(11.2, R + 0.1, 13.8, 13.92, 5.6, 9.95, 'metal', 0xa9adb0);
  // Sloping skylight at the rear of the terrace
  cuad([11.2, 13.8, 10], [11.2, 13.8, ZB], [R, 12.15, ZB], [R, 12.15, 10], 'vidrio', 0x6d8ba5);
  cuad([11.2, 11.7, 10], [11.2, 13.8, 10], [R, 12.15, 10], [R, 11.7, 10], 'vidrio', VOSC);

  // ---------- RIGHT SIDE: REAR WING ----------
  for (let y = 1.4; y < H; y += 1.4) pano('der', ZB, B, y, y + 0.03, RW + 0.015, 'liso', JUNTA);
  for (let z = 12.6; z < B; z += 1.25) pano('der', z, z + 0.03, 3.5, H, RW + 0.015, 'liso', JUNTA);
  ventana('der', 11.75, 13.2, 3.7, 9.4, RW, {vidrio: VOSC, marco: 0x5e6872, nx: 2, ny: 4});
  ventana('der', 13.6, 18.5, 4.5, 5.75, RW, {vidrio: VOSC, marco: MARCO, nx: 6});
  ventana('der', 13.6, 18.5, 7.9, 9.15, RW, {vidrio: VOSC, marco: MARCO, nx: 6});
  ventana('der', 12.3, 14.2, 11.6, 12.2, RW, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('der', 15.3, 18.5, 11.6, 12.2, RW, {vidrio: VOSC, marco: MARCO, nx: 4});

  // ---------- BACK AND LEFT SIDES (inferred) ----------
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 3; i++) {
      ventana('fondo', 1.1 + i * 3.7, 3.9 + i * 3.7, 1.1 + k * 3.35, 2.5 + k * 3.35, B,
        {vidrio: VOSC, marco: MARCO, nx: 3});
    }
    pano('izq', F, B, 3.2 + k * 3.3, 3.24 + k * 3.3, L - 0.015, 'liso', JUNTA);
  }

  // ---------- ROOFTOP TOWER AND ANTENNAS ----------
  caja(6.2, 10.2, H, 16.7, 12.2, 16.2, 'liso', 0xdfe1e2);
  caja(6.1, 10.3, 16.7, 16.85, 12.1, 16.3, 'concreto', 0xc7c9ca);
  ventana('der', 14.6, 15.6, 14.9, 16.2, 10.2, {vidrio: VOSC, marco: 0x8d949b});
  ventana('frente', 7.0, 8.0, 15.0, 16.1, 12.2, {vidrio: VOSC, marco: 0x8d949b});
  for (let i = 0; i < 3; i++) {
    const x = 7.5 + i * 0.6;
    caja(x, x + 0.07, 16.85, 19.1, 14, 14.07, 'metal', 0x9a9da0);
    caja(x - 0.06, x + 0.13, 17.8, 19.0, 13.9, 14, 'liso', 0xd7d9da);
  }
  caja(7.5, 8.77, 17.5, 17.57, 14, 14.07, 'metal', 0x9a9da0);
  caja(6.6, 6.64, 16.85, 19.3, 15, 15.04, 'metal', 0x77797c);
  caja(2.5, 4.3, H, 15.1, 13.5, 15, 'metal', 0xb3b7ba);

  // ---------- FENCED YARD ----------
  const YF = 5.0, XG = 17.6, XR = 35.85;
  caja(R, XR, 0, 0.12, YF, B, 'concreto', ASF);
  caja(RW, R, 0, 0.12, ZB, B, 'concreto', ASF);
  for (let x = 19.5; x < 35; x += 2.6) techo(x, x + 0.1, 13.6, 18.2, 0.135, 'liso', 0xd5d5cf);
  // Rear boundary wall
  caja(RW, XR, 0, 3.5, 18.65, B, 'liso', MURO);
  caja(RW, XR, 3.5, 3.6, 18.6, B, 'concreto', 0xb7bec6);
  pano('frente', R, XR, 0.12, 1.1, 18.635, 'liso', 0xc3cad1);
  // Low plinth walls
  caja(XG, XR, 0, 0.85, YF, YF + 0.25, 'liso', MURO);
  caja(XG + 1.5, 29, 0, 0.38, YF - 0.06, YF, 'liso', GRIS2);
  caja(XR - 0.25, XR, 0, 0.85, YF + 0.25, 18.65, 'liso', MURO);

  // Black steel fence, front
  const fz = YF + 0.1;
  for (const y of [1.0, 1.95, 2.6]) caja(XG, XR, y, y + 0.06, fz, fz + 0.05, 'metal', NEGRO);
  for (let x = XG + 0.17; x < XR - 0.1; x += 0.18) caja(x, x + 0.03, 0.85, 2.85, fz, fz + 0.03, 'metal', NEGRO);
  for (let i = 0; i <= 7; i++) {
    const x = XG + i * (XR - XG - 0.12) / 7;
    caja(x, x + 0.12, 0.85, 2.9, fz - 0.03, fz + 0.09, 'metal', NEGRO);
  }
  // Fence, right side
  const fx = XR - 0.14;
  for (const y of [1.0, 1.95, 2.6]) caja(fx, fx + 0.05, y, y + 0.06, YF + 0.1, 18.65, 'metal', NEGRO);
  for (let z = YF + 0.3; z < 18.6; z += 0.18) caja(fx, fx + 0.03, 0.85, 2.85, z, z + 0.03, 'metal', NEGRO);
  for (let i = 1; i <= 5; i++) {
    const z = YF + 0.1 + i * 2.65;
    caja(fx - 0.03, fx + 0.09, 0.85, 2.9, z, z + 0.12, 'metal', NEGRO);
  }
  // Open gate leaf beside the entrance drive
  caja(XG, XG + 0.12, 0.12, 2.9, YF + 0.25, YF + 0.37, 'metal', NEGRO);
  for (const y of [0.3, 1.5, 2.6]) caja(XG + 0.03, XG + 0.08, y, y + 0.06, YF + 0.3, 8.6, 'metal', NEGRO);
  for (let z = YF + 0.5; z < 8.6; z += 0.18) caja(XG + 0.04, XG + 0.07, 0.12, 2.85, z, z + 0.03, 'metal', NEGRO);
  // Car park tariff board fixed to the fence
  caja(XG + 0.15, XG + 1.35, 1.1, 2.7, YF + 0.03, YF + 0.1, 'liso', 0xdfe6d8);
  aviso('frente', XG + 0.18, XG + 1.32, 2.0, 2.65, YF + 0.015, 'PARQUEADERO', {fondo: 0xe3eadb, tinta: 0x1f3a33});
  aviso('frente', XG + 0.18, XG + 1.32, 1.2, 1.9, YF + 0.015, 'PUBLICO', {fondo: 0xe3eadb, tinta: 0x24528a});
}
