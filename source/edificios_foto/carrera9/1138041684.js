export const medidas = { ancho: 21.0, fondo: 16.2, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c5e, OSC = 0x353c48, OSC2 = 0x2a303a, JUN = 0x4d5663, VID = 0x74828e;
  const MAR = 0xd5d8da, GRIS = 0xc3c5c4, MET = 0xb9bdc0, PISO = 0x8b8a86;
  const L = 0.25, LB = 0.5, R = 20.6, ZR = 1.6, ZB = 15.2;
  const F = [0, 3.0, 5.7, 8.4, 11.1, 13.8, 16.5];

  // ---------- main volumes ----------
  caja(L, R, 0, F[5], ZR, 8, 'liso', OSC);
  caja(LB, R, 0, F[6], 8, ZB, 'liso', OSC);
  caja(LB, 13.5, 0, F[6], ZB, 16.1, 'liso', OSC);
  caja(16.05, R, 0, F[6], ZB, 16.0, 'liso', OSC);
  // sixth floor: left block, set-back terrace, right block
  caja(L, 9.4, F[5], F[6], ZR, 8, 'liso', OSC);
  caja(12.9, R, F[5], F[6], ZR, 8, 'liso', OSC);
  caja(9.4, 12.9, F[5], 16.1, 4.2, 8, 'liso', GRIS);
  caja(9.4, 10.7, F[5], 15.2, 3.0, 4.2, 'liso', 0xd6d7d5);
  techo(9.4, 12.9, 0, 4.2, F[5] + 0.02, 'concreto', PISO);

  // ---------- front layer, floors 2 to 4 (brick) ----------
  caja(L, 9.7, F[1], F[4], 0, ZR, 'ladrillo', LAD);
  caja(12.3, 17.5, F[1], F[4], 0, ZR, 'ladrillo', LAD);
  // fifth floor, dark on the left
  caja(L, 13.2, F[4], F[5], 0, ZR, 'liso', OSC);
  // sixth floor left: brick frame under a dark band
  caja(L, 9.4, F[5], 16.05, 0, ZR, 'ladrillo', LAD);
  caja(L, 9.4, 16.05, F[6], 0, ZR, 'liso', OSC);
  // dark pier and brick tower at the right
  caja(12.9, 13.2, F[5], F[6], 0, ZR, 'liso', OSC);
  caja(16.6, 20.5, F[4], 16.2, 0, ZR, 'ladrillo', LAD);
  caja(16.6, 20.5, 16.2, F[6], 0, ZR, 'liso', OSC);
  caja(20.5, R, F[4], F[6], 0, ZR, 'liso', OSC);

  // ---------- roofs ----------
  caja(L, 9.55, F[6], 16.8, -0.35, 8, 'liso', OSC);
  caja(12.8, R, F[6], 16.9, -0.45, 8, 'liso', OSC);
  techo(L + 0.3, 9.3, 0, 7.8, 16.82, 'concreto', PISO);
  techo(13.1, R - 0.3, 0, 7.8, 16.92, 'concreto', PISO);
  techo(LB, R, 8, ZB, F[6] + 0.02, 'concreto', PISO);
  caja(LB, LB + 0.2, F[6], 16.85, 8, 16.1, 'liso', OSC);
  caja(R - 0.2, R, F[6], 16.9, 8, 16.0, 'liso', OSC);
  caja(LB, 13.5, F[6], 16.85, 15.9, 16.1, 'liso', OSC);
  caja(13.3, 16.2, F[6], 16.85, ZB - 0.2, ZB, 'liso', OSC);
  caja(16.05, R, F[6], 16.85, 15.8, 16.0, 'liso', OSC);
  // glazed pergola on the left block
  for (const x of [3.8, 5.9, 8.0]) {
    caja(x, x + 0.08, 16.8, 17.45, 0.6, 0.68, 'metal', OSC2);
    caja(x, x + 0.08, 16.8, 17.95, 3.6, 3.68, 'metal', OSC2);
  }
  cuad([3.7, 17.45, 0.5], [8.2, 17.45, 0.5], [8.2, 17.97, 3.75], [3.7, 17.97, 3.75], 'vidrio', 0x59646f);
  for (let i = 0; i <= 6; i++) {
    const x = 3.7 + i * 0.735;
    cuad([x, 17.48, 0.5], [x + 0.08, 17.48, 0.5], [x + 0.08, 18.0, 3.75], [x, 18.0, 3.75], 'metal', OSC2);
  }
  caja(3.7, 8.2, 17.38, 17.48, 0.5, 0.6, 'metal', OSC2);
  caja(3.7, 8.2, 17.88, 17.98, 3.65, 3.75, 'metal', OSC2);
  // stair volume and chimneys
  caja(10.2, 13.2, F[6], 17.7, 8.6, 12, 'liso', GRIS);
  caja(14.3, 14.9, 16.9, 18.2, 5, 5.6, 'ladrillo', LAD);
  caja(12.3, 12.75, 16.1, 17.4, 5, 5.5, 'liso', GRIS);

  // ---------- windows of the front ----------
  const barra = (a0, a1, y) => caja(a0, a1, y, y + 0.05, -0.1, 0, 'metal', MAR);
  const vent = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MAR, nx: nx, ny: 1});
    barra(a0, a1, y0 + 0.3);
  };
  for (let k = 1; k <= 3; k++) {
    const y = F[k];
    ventana('frente', 2.2, 3.0, y + 0.9, y + 2.2, 0, {vidrio: VID, marco: MAR});
    vent(5.2, 7.7, y + 0.75, y + 2.3, 2);
    vent(13.1, 14.4, y + 0.65, y + 2.3, 2);
    vent(15.6, 16.7, y + 0.65, y + 2.3, 2);
  }
  // fifth floor
  ventana('frente', 2.2, 3.0, F[4] + 1.2, F[4] + 2.0, 0, {vidrio: VID, marco: MAR});
  vent(5.2, 7.9, F[4] + 0.6, F[4] + 2.25, 2);
  vent(8.7, 12.5, F[4] + 0.6, F[4] + 2.25, 2);
  pano('frente', L, 12.9, F[4] + 0.28, F[4] + 0.32, -0.01, 'liso', JUN);
  pano('frente', L, 12.9, F[5] - 0.2, F[5] - 0.16, -0.01, 'liso', JUN);
  // sixth floor left: dark slatted panel and large window
  pano('frente', 0.9, 5.2, F[5] + 0.3, 15.8, -0.02, 'liso', OSC);
  for (let i = 1; i < 6; i++) {
    const y = F[5] + 0.3 + i * 0.283;
    pano('frente', 0.9, 5.2, y, y + 0.03, -0.03, 'liso', JUN);
  }
  vent(5.2, 8.6, F[5] + 0.3, 15.8, 2);
  // right tower: big windows
  vent(17.5, 20.0, F[4] + 0.6, F[4] + 2.15, 1);
  vent(17.5, 20.0, F[5] + 0.6, F[5] + 2.15, 1);
  for (let i = 1; i < 6; i++) {
    const y = F[5] + 1.0 + i * 0.18;
    pano('frente', 17.6, 19.9, y, y + 0.03, -0.03, 'liso', 0x59616b);
  }

  // terrace railing on the sixth floor
  caja(9.4, 12.9, F[5], F[5] + 0.25, 0, 0.15, 'liso', OSC);
  baranda('frente', 9.45, 12.85, F[5] + 0.25, 0.08, {alto: 0.85, color: MAR, vidrio: 0x9aa7af});
  ventana('frente', 11.0, 12.6, F[5] + 0.1, F[5] + 2.0, 4.2, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- recessed balconies ----------
  const balcon = (a0, a1, y, zf, d0, d1, muro) => {
    caja(a0, a1, y - 0.15, y + 0.12, zf, ZR, 'liso', OSC);
    pano('frente', a0, a1, y + 0.12, y + 2.7, ZR - 0.02, muro, muro === 'liso' ? OSC : LAD);
    ventana('frente', d0, d1, y + 0.14, y + 2.3, ZR - 0.02, {vidrio: VID, marco: MAR, nx: 2});
    caja(a0, a1, y + 0.12, y + 0.42, zf, zf + 0.08, 'liso', OSC);
    baranda('frente', a0, a1, y + 0.42, zf + 0.05, {alto: 0.65, color: MAR, vidrio: 0x66727d});
  };
  for (let k = 1; k <= 3; k++) {
    balcon(9.7, 12.3, F[k], -0.3, 9.95, 12.05, 'ladrillo');
    balcon(17.5, R, F[k], -0.5, 17.9, 20.1, 'ladrillo');
    // returns of the projecting trays
    for (const x of [9.7, 12.22]) caja(x, x + 0.08, F[k] + 0.12, F[k] + 1.0, -0.3, 0, 'liso', OSC);
    for (const x of [17.5, R - 0.08]) caja(x, x + 0.08, F[k] + 0.12, F[k] + 1.0, -0.5, 0, 'liso', OSC);
  }
  balcon(13.2, 16.6, F[4], -0.15, 13.6, 16.2, 'ladrillo');
  balcon(13.2, 16.6, F[5], -0.15, 13.6, 16.2, 'liso');
  // right-hand corner: closed on floors 2 and 4, open on floor 3
  caja(R - 0.15, R, F[1], F[2], 0, ZR, 'liso', OSC);
  caja(R - 0.15, R, F[3], F[4], 0, ZR, 'liso', OSC);
  caja(R - 0.1, R, F[2] + 0.12, F[2] + 0.8, 0, ZR, 'liso', OSC);
  baranda('der', 0, ZR, F[2] + 0.8, R - 0.05, {alto: 0.3, color: MAR, vidrio: 0x66727d});

  // ---------- recessed ground floor ----------
  caja(17.1, R, 0, F[1], 0.45, ZR, 'liso', OSC);
  pano('frente', 17.5, 20.2, 0.05, 2.65, 0.43, 'metal', 0x8b9096);
  for (let i = 0; i < 17; i++) {
    const y = 0.12 + i * 0.15;
    pano('frente', 17.5, 20.2, y, y + 0.045, 0.415, 'metal', 0x50565e);
  }
  for (const x of [4.6, 8.8, 12.9]) caja(x, x + 0.4, 0, F[1], 0.7, ZR, 'liso', OSC2);
  ventana('frente', 0.9, 4.2, 0.5, 2.6, ZR, {vidrio: 0x46525c, marco: OSC2, nx: 3});
  ventana('frente', 5.4, 8.4, 0.5, 2.6, ZR, {vidrio: 0x46525c, marco: OSC2, nx: 3});
  // glazed entrance
  ventana('frente', 9.7, 12.3, 0.05, 2.6, ZR, {vidrio: 0x5d6b76, marco: MET, nx: 3});
  caja(9.5, 12.5, 2.65, 2.8, 0.6, ZR, 'metal', OSC2);
  ventana('frente', 13.7, 14.9, 1.9, 2.65, ZR, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 15.4, 16.7, 1.9, 2.65, ZR, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- left side ----------
  pano('izq', ZR, 8, F[1], F[4], L - 0.02, 'ladrillo', LAD);
  pano('izq', 8, 16.1, F[1], F[4], LB - 0.02, 'ladrillo', LAD);
  pano('izq', ZR, 8, F[5], 16.05, L - 0.02, 'ladrillo', LAD);
  pano('izq', 8, 16.1, F[5], 16.05, LB - 0.02, 'ladrillo', LAD);
  for (let k = 1; k <= 5; k++) {
    const y = F[k];
    ventana('izq', 2.2, 4.0, y + 0.7, y + 2.15, L - 0.02, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 5.4, 6.6, y + 0.7, y + 2.15, L - 0.02, {vidrio: VID, marco: MAR});
    ventana('izq', 9.4, 11.0, y + 0.7, y + 2.15, LB - 0.02, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 12.8, 14.2, y + 0.7, y + 2.15, LB - 0.02, {vidrio: VID, marco: MAR});
  }

  // ---------- right side: dark blind wall with joints ----------
  const xd = R + 0.01;
  for (let k = 1; k <= 5; k++) pano('der', k === 2 ? ZR : 0, 16.0, F[k] - 0.02, F[k] + 0.03, xd, 'liso', JUN);
  for (const z of [3.0, 5.6, 8.4, 11.2, 13.8]) pano('der', z, z + 0.05, 0, F[6], xd, 'liso', JUN);
  pano('der', 0.9, 2.5, F[5] + 0.25, 16.3, xd, 'liso', OSC2);
  pano('der', 0.8, 0.9, F[5] + 0.25, 16.3, xd, 'liso', JUN);
  caja(R, R + 0.05, 0.1, 3.4, 2.4, 2.46, 'metal', OSC2);

  // ---------- back ----------
  pano('fondo', LB, 13.5, F[1], F[6], 16.12, 'ladrillo', LAD);
  pano('fondo', 16.05, R, F[1], F[6], 16.02, 'ladrillo', LAD);
  for (let k = 0; k <= 5; k++) {
    const y = F[k];
    for (const a of [1.5, 4.6, 7.7, 10.8])
      ventana('fondo', a, a + 1.9, y + 0.8, y + 2.25, k === 0 ? 16.1 : 16.12, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 14.2, 15.3, y + 1.0, y + 2.1, ZB, {vidrio: VID, marco: MAR});
    ventana('fondo', 17.2, 19.4, y + 0.8, y + 2.25, k === 0 ? 16.0 : 16.02, {vidrio: VID, marco: MAR, nx: 2});
  }
}
