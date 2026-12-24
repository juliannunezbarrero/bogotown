export const medidas = { ancho: 34.4, fondo: 20.4, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644c, BR2 = 0xb87359, BRD = 0x8a4f3d, CAP = 0x9a4a3c;
  const GRIS = 0xc4c0b6, BEIGE = 0xc9b496, LOSA = 0x77736c;
  const MARCO = 0x4a2a24, VID = 0x35434a, VID2 = 0x8d979a, NEG = 0x24262a, VERDE = 0x4d6b35;
  const W = 1.3;   // wall plane of floors 1-3
  const F = 0.3;   // plane of the projecting top floor
  const H = 15.7;

  // ---------- main volumes ----------
  caja(3.7, 26.8, 0, H, W, 18.8, 'ladrillo', BR);
  caja(26.8, 29.5, 0, H - 0.9, 3.2, 18.8, 'ladrillo', BR);
  caja(29.5, 34.3, 0, 11.6, 12.7, 18.7, 'ladrillo', BR);
  caja(27.8, 29.3, 0, 13.5, 18.8, 19.6, 'ladrillo', BR2);
  // low left wing and the stepped volumes behind it
  caja(0.15, 3.7, 0, 6, 1.05, 8, 'ladrillo', BR);
  caja(0.15, 3.7, 0, 9.2, 8, 12, 'ladrillo', BR2);
  caja(0.15, 3.7, 0, 12.4, 12, 18.8, 'ladrillo', BR);

  // ---------- facade floors 1-3 ----------
  const vanos = [[4.7, 8.2], [9.0, 12.2], [13.5, 16.7], [17.7, 21.2], [22.6, 26.3]];
  const pisos = [[2.8, 4.8], [6.0, 7.75], [8.95, 10.65]];
  pisos.forEach(([y0, y1], j) => {
    vanos.forEach(([a0, a1], i) => {
      ventana('frente', a0, a1, y0, y1, W, {
        vidrio: (i * 2 + j) % 3 === 0 ? VID2 : VID, marco: MARCO, nx: i === 4 ? 4 : 3, ny: 1, grosor: 0.08
      });
      // projecting brick sill box and lintel
      caja(a0 - 0.2, a1 + 0.2, y0 - 0.95, y0 - 0.08, 0.8, W, 'ladrillo', BR2);
      caja(a0 - 0.2, a1 + 0.2, y0 - 0.08, y0, 0.75, W, 'liso', CAP);
      caja(a0 - 0.15, a1 + 0.15, y1 + 0.02, y1 + 0.16, 1.05, W, 'liso', CAP);
    });
    // course lines
    caja(3.7, 26.8, y1 + 0.22, y1 + 0.32, 1.22, W, 'ladrillo', BRD);
  });

  // tall projecting piers carrying the top floor
  [[12.5, 13.15], [21.55, 22.2]].forEach(([a, b]) => caja(a, b, 0, 11.9, F, W, 'ladrillo', BR2));

  // ---------- projecting top floor ----------
  inclinado(3.7, 26.8, 11.9, F, 11.0, W, 'ladrillo', BRD);
  [3.7, 26.8].forEach(x =>
    cuad([x, 11.0, W], [x, 11.9, F], [x, 11.9, 0.8], [x, 11.9, W], 'ladrillo', BR));
  caja(3.7, 26.8, 11.9, 12.55, F, W, 'ladrillo', BR2);
  caja(3.7, 26.8, 12.55, 12.63, F - 0.05, W, 'liso', CAP);
  caja(3.7, 26.8, 14.75, H, F, W, 'ladrillo', BR);
  caja(3.7, 26.8, 14.67, 14.75, F - 0.05, W, 'liso', CAP);
  [[3.7, 4.5], [12.4, 13.25], [21.45, 22.3], [26.35, 26.8]].forEach(([a, b]) =>
    caja(a, b, 12.63, 14.67, F, W, 'ladrillo', BR2));
  ventana('frente', 4.6, 12.3, 12.65, 14.65, W, {vidrio: VID, marco: MARCO, nx: 7, ny: 1});
  ventana('frente', 13.35, 21.35, 12.65, 14.65, W, {vidrio: VID, marco: MARCO, nx: 7, ny: 1});
  ventana('frente', 22.4, 26.25, 12.65, 14.65, W, {vidrio: VID2, marco: MARCO, nx: 4, ny: 1});
  // planters on the top floor
  [[5, 8], [9, 12], [14, 17.5], [23, 25.8]].forEach(([a, b]) =>
    caja(a, b, 12.63, 12.88, 0.4, 0.8, 'liso', VERDE));

  // ---------- garden wall and planter ----------
  caja(3.7, 26.8, 0, 2.05, 0.02, 0.27, 'ladrillo', BR);
  caja(3.7, 26.8, 2.05, 2.15, 0, 0.32, 'ladrillo', BRD);
  caja(3.7, 26.8, 0, 1.7, 0.27, W, 'concreto', 0x6b5a48);
  for (let i = 0; i < 12; i++) {
    const x = 4 + i * 1.9;
    caja(x, x + 0.9 + (i % 3) * 0.2, 1.7, 2.3 + (i % 4) * 0.1, 0.35, 0.75, 'liso', i % 2 ? VERDE : 0x5f7a3e);
  }

  // ---------- recessed right corner: steps and entrance ----------
  for (let i = 0; i < 10; i++) {
    caja(26.8, 28.4, 0, 0.21 * (i + 1), 0.1 + i * 0.22, 0.1 + (i + 1) * 0.22, 'ladrillo', i % 2 ? BR2 : BR);
  }
  caja(26.8, 28.4, 0, 2.1, 2.3, 3.2, 'ladrillo', BR2);
  caja(28.4, 28.6, 0, 2.95, 0.1, 3.2, 'ladrillo', BR);
  caja(28.6, 29.45, 0, 2.5, 0.1, 0.32, 'ladrillo', BR);
  pano('frente', 28.72, 29.35, 0, 2.1, 0.08, 'metal', NEG);
  baranda('izq', 2.3, 3.15, 2.1, 28.38, {alto: 0.9, color: NEG, cada: 0.2});
  ventana('frente', 27.0, 28.3, 2.1, 4.4, 3.2, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  caja(26.8, 29.5, 4.65, 4.9, 1.9, 3.2, 'concreto', 0xa58c78);
  [[6.0, 7.6], [8.95, 10.55], [12.4, 14.0]].forEach(([y0, y1]) => {
    ventana('frente', 27.3, 29.0, y0, y1, 3.2, {vidrio: VID2, marco: MARCO, nx: 2, ny: 1});
    caja(27.0, 29.3, y0 - 0.8, y0, 2.8, 3.2, 'ladrillo', BR2);
  });

  // ---------- low left wing ----------
  ventana('frente', 0.7, 3.2, 2.9, 4.9, 1.05, {vidrio: 0xb9bbb6, marco: 0xe0ddd4, nx: 4, ny: 1});
  pano('frente', 2.3, 3.3, 0, 2.1, 1.03, 'metal', NEG);
  for (let i = 0; i < 6; i++) caja(2.35 + i * 0.17, 2.39 + i * 0.17, 0.05, 2.05, 1.0, 1.05, 'metal', 0x3b3d40);
  caja(0.15, 3.7, 5.35, 5.5, 1.0, 1.05, 'ladrillo', BRD);
  techo(0.15, 3.7, 1.05, 8, 6.02, 'concreto', 0x9a8070);
  baranda('frente', 0.2, 3.65, 6, 1.12, {alto: 1.2, color: NEG, cada: 0.2});
  baranda('izq', 1.12, 7.9, 6, 0.2, {alto: 1.2, color: NEG, cada: 0.3});
  ventana('frente', 0.8, 3.1, 6.1, 8.3, 8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 0.8, 3.1, 9.4, 11.5, 12, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  baranda('frente', 0.2, 3.65, 9.2, 8.08, {alto: 1.0, color: NEG, cada: 0.2});
  techo(0.15, 3.7, 8, 12, 9.22, 'concreto', 0x9a8070);
  techo(0.15, 3.7, 12, 18.8, 12.42, 'concreto', LOSA);

  // light rendered left side wall above the low wing
  pano('izq', W, 8, 6, H, 3.68, 'liso', GRIS);
  pano('izq', 8, 12, 9.2, H, 3.68, 'liso', GRIS);
  pano('izq', 12, 18.8, 12.4, H, 3.68, 'liso', GRIS);
  [[6.6, 7.8], [9.5, 10.7], [12.7, 14.1]].forEach(([y0, y1]) =>
    ventana('izq', 4.6, 6.6, y0, y1, 3.68, {vidrio: VID, marco: MARCO, nx: 2, ny: 1}));
  [2.9, 6.6, 9.9].forEach(y =>
    ventana('izq', 14.3, 16.3, y, y + 1.4, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1}));

  // ---------- right side and rear wing ----------
  [2.8, 6.0, 8.95, 12.3].forEach(y => {
    ventana('der', 4.4, 6.4, y, y + 1.6, 29.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 8.4, 11.2, y, y + 1.6, 29.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  });
  [2.8, 6.0, 8.95].forEach(y => {
    ventana('frente', 30.4, 33.4, y, y + 1.7, 12.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 30.6, 33.2, y, y + 1.6, 18.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  caja(29.5, 34.3, 11.6, 11.95, 12.7, 12.9, 'ladrillo', BR2);
  caja(34.1, 34.3, 11.6, 11.95, 12.9, 18.7, 'ladrillo', BR2);
  caja(29.5, 34.3, 11.6, 11.95, 18.5, 18.7, 'ladrillo', BR2);
  techo(29.5, 34.1, 12.9, 18.5, 11.62, 'concreto', LOSA);

  // ---------- back ----------
  [2.8, 6.0, 8.95, 12.4].forEach((y, j) => {
    for (let i = 0; i < 6; i++) {
      const a = 4.7 + i * 3.7;
      ventana('fondo', a, a + 2.5, y, y + 1.7, 18.8, {vidrio: (i + j) % 3 ? VID : VID2, marco: MARCO, nx: 2, ny: 1});
    }
    pano('fondo', 3.7, 27.7, y - 0.65, y - 0.5, 18.82, 'ladrillo', BRD);
  });

  // ---------- roof, parapets, penthouse ----------
  techo(3.7, 26.8, F, 18.8, H + 0.02, 'concreto', LOSA);
  caja(3.7, 26.8, H, H + 0.3, F, F + 0.25, 'ladrillo', BR2);
  caja(3.7, 26.8, H, H + 0.3, 18.55, 18.8, 'ladrillo', BR2);
  caja(3.7, 3.95, H, H + 0.3, F + 0.25, 18.55, 'liso', GRIS);
  caja(26.55, 26.8, H, H + 0.3, F + 0.25, 18.55, 'ladrillo', BR2);
  techo(26.8, 29.5, 3.2, 18.8, H - 0.88, 'concreto', LOSA);
  caja(26.8, 29.5, H - 0.9, H - 0.6, 3.2, 3.4, 'ladrillo', BR2);
  caja(29.3, 29.5, H - 0.9, H - 0.6, 3.4, 18.8, 'ladrillo', BR2);

  caja(17.6, 26.5, H, 18.0, 4.2, 14.5, 'liso', BEIGE);
  caja(17.4, 26.55, 18.0, 18.2, 4.0, 14.7, 'concreto', 0xb5a084);
  ventana('frente', 21.8, 25.8, 16.4, 17.5, 4.2, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 18.4, 20.6, 16.4, 17.5, 4.2, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('der', 6, 10, 16.4, 17.5, 26.5, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  ventana('fondo', 19.5, 24.5, 16.4, 17.5, 14.5, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  // brick stair and chimney blocks
  caja(8, 11.5, H, 17.7, 7.5, 12, 'ladrillo', BR);
  caja(7.9, 11.6, 17.7, 17.85, 7.4, 12.1, 'concreto', 0xa58c78);
  caja(14.2, 15.4, H, 17.3, 5, 6, 'ladrillo', BR2);
  caja(14.1, 15.5, 17.3, 17.42, 4.9, 6.1, 'concreto', 0xa58c78);
}
