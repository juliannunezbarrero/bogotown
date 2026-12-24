export const medidas = { ancho: 11, fondo: 26.2, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0xa39d92, G2 = 0x8f8a80, CAP = 0x77736b, J = 0x6f6b64;
  const BEIGE = 0x8f8675, BLANCO = 0xd9dadb, VID = 0x5f86a6, MAR = 0xc9ced0;
  const OSC = 0x2c3338, TORRE = 0x8d8777;
  const B = 6.9, F = -0.8;

  // ---------- main massing ----------
  caja(0, 11, 0, 3.35, 0.5, 22, 'concreto', G);
  caja(0, 11, 3.35, 10.9, 0, 22, 'concreto', G);
  caja(1.2, 9.8, 0, 3.4, 22, 26.2, 'concreto', G2);
  techo(0.2, 10.8, 0.2, 21.8, 10.93, 'concreto', 0x85827b);
  // ground floor front: stone piers either side of the recessed garage
  caja(0, 0.5, 0, 3.35, 0, 0.5, 'concreto', G);
  caja(6.4, 11, 0, 3.35, 0, 0.5, 'concreto', G);

  // parapet
  caja(0, 11, 10.9, 11.2, 0, 0.2, 'concreto', G2);
  caja(0, 11, 10.9, 11.2, 21.8, 22, 'concreto', G2);
  caja(0, 0.2, 10.9, 11.2, 0.2, 21.8, 'concreto', G2);
  caja(10.8, 11, 10.9, 11.2, 0.2, 21.8, 'concreto', G2);
  baranda('frente', 0.1, 10.9, 11.2, 0.1, {alto: 1, vidrio: 0xc3d2d6, color: MAR, cada: 1.1});
  baranda('izq', 0.1, 12, 11.2, 0.1, {alto: 1, vidrio: 0xc3d2d6, color: MAR, cada: 1.2});
  baranda('der', 0.1, 12, 11.2, 10.9, {alto: 1, vidrio: 0xc3d2d6, color: MAR, cada: 1.2});

  // ---------- projecting left bay ----------
  const bandas = [[3.35, 5.0], [6.55, 8.0], [9.55, 10.9]];
  bandas.forEach(([y0, y1], k) => {
    caja(0, B, y0, y1, F, 0, 'concreto', G);
    // dark ledges at the edges of each stone band
    caja(0, B, y1 - 0.09, y1 + 0.02, F - 0.06, F, 'concreto', CAP);
    caja(0, B, y0, y0 + 0.13, F - 0.05, F, 'concreto', k === 0 ? G2 : CAP);
    for (let i = 1; i < 9; i++) {
      const x = i * B / 9;
      pano('frente', x - 0.008, x + 0.008, y0 + 0.13, y1 - 0.09, F - 0.012, 'liso', J);
    }
  });
  [[5.0, 6.55], [8.0, 9.55]].forEach(([y0, y1]) => {
    caja(0.12, B - 0.12, y0, y1, F + 0.15, 0, 'liso', 0x55616a);
    ventana('frente', 0.12, B - 0.12, y0 + 0.02, y1 - 0.02, F + 0.15,
      {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.04});
    [0.33, 0.67].forEach(t => {
      const x = 0.12 + t * (B - 0.24);
      pano('frente', x - 0.015, x + 0.015, y0 + 0.07, y1 - 0.07, F + 0.12, 'metal', 0x46586a);
    });
    ventana('izq', F + 0.2, -0.03, y0 + 0.02, y1 - 0.02, 0.12,
      {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.03});
    ventana('der', F + 0.2, -0.03, y0 + 0.02, y1 - 0.02, B - 0.12,
      {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.03});
    // low white rail in front of the glass
    caja(0.05, B - 0.05, y0 + 0.2, y0 + 0.25, F + 0.03, F + 0.08, 'metal', 0xd8dcdc);
    for (let i = 0; i <= 5; i++) {
      const x = 0.05 + i * (B - 0.15) / 5;
      caja(x, x + 0.05, y0, y0 + 0.2, F + 0.03, F + 0.08, 'metal', 0xd8dcdc);
    }
  });

  // ---------- right bay: tall glazing ----------
  ventana('frente', 7.3, 10.05, 4.8, 9.15, 0, {vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06, nx: 3});
  [6.3, 7.9].forEach(y =>
    pano('frente', 7.37, 9.98, y - 0.01, y + 0.01, -0.035, 'metal', 0x456078));
  // stone joints around it
  for (let i = 1; i < 7; i++) {
    const x = B + i * 4.1 / 7;
    pano('frente', x - 0.008, x + 0.008, 9.3, 10.9, -0.012, 'liso', J);
    pano('frente', x - 0.008, x + 0.008, 4.05, 4.7, -0.012, 'liso', J);
  }
  [5.3, 6.3, 7.3, 8.3, 9.3].forEach(y => {
    pano('frente', 10.15, 11, y - 0.008, y + 0.008, -0.012, 'liso', J);
    pano('frente', B, 7.25, y - 0.008, y + 0.008, -0.012, 'liso', J);
  });
  caja(B, 11, 10.82, 10.92, -0.05, 0, 'concreto', CAP);
  // concrete canopy over the entrance
  caja(7.15, 11, 3.72, 4.0, -0.9, 0, 'concreto', 0x8b8375);
  caja(7.15, 11, 3.98, 4.04, -0.94, 0, 'concreto', 0x6b665c);
  // small security lights
  caja(9.75, 9.9, 4.15, 4.28, -0.15, 0, 'metal', 0x25282a);
  caja(10.75, 10.9, 4.15, 4.28, -0.15, 0, 'metal', 0x25282a);

  // ---------- entrance and shop window ----------
  caja(7.05, 8.15, 0, 0.14, -0.15, 0, 'concreto', G2);
  ventana('frente', 7.12, 8.12, 0.14, 2.62, 0, {vidrio: OSC, marco: MAR, grosor: 0.08});
  ventana('frente', 7.12, 8.12, 2.62, 3.2, 0, {vidrio: OSC, marco: MAR, grosor: 0.06});
  caja(7.95, 7.99, 0.6, 2.3, -0.13, 0, 'metal', 0xdadddd);
  ventana('frente', 8.12, 10.25, 1.0, 2.62, 0, {vidrio: OSC, marco: MAR, grosor: 0.06});
  ventana('frente', 8.12, 10.25, 2.62, 3.2, 0, {vidrio: OSC, marco: MAR, grosor: 0.05});
  pano('frente', 8.2, 8.45, 2.75, 2.98, -0.075, 'liso', 0xe4e4dc);
  pano('frente', 9.85, 10.12, 2.9, 3.08, -0.075, 'liso', 0xd9b52c);
  caja(6.62, 6.9, 1.42, 1.62, -0.06, 0, 'metal', 0xa9abab);
  pano('frente', 6.62, 6.95, 2.55, 2.72, -0.02, 'metal', 0x4a4a48);
  [0.8, 1.7, 2.6].forEach(y =>
    pano('frente', 10.3, 11, y - 0.008, y + 0.008, -0.012, 'liso', J));

  // ---------- recessed garage front ----------
  pano('frente', 0.5, 4.3, 0, 3.35, 0.48, 'liso', BEIGE);
  pano('frente', 6.1, 6.4, 0, 3.35, 0.48, 'liso', BEIGE);
  // white panelled wall with door
  caja(4.3, 6.1, 0, 3.35, 0.4, 0.5, 'liso', BLANCO);
  [[4.3, 6.1, 2.5, 2.52], [5.15, 5.17, 0, 2.5], [6.02, 6.04, 0, 2.5], [5.15, 5.17, 2.52, 3.35]]
    .forEach(([a, b, c, d]) => pano('frente', a, b, c, d, 0.385, 'liso', 0x9fa2a4));
  caja(5.86, 5.93, 1.0, 1.18, 0.34, 0.4, 'metal', 0x777b7d);
  pano('frente', 6.15, 6.35, 0.9, 1.15, 0.46, 'liso', 0xe8e8e4);
  // white barred gate
  pano('frente', 0.55, 1.4, 0.05, 2.25, 0.46, 'liso', 0x4b4943);
  for (let i = 0; i <= 6; i++) {
    const x = 0.55 + i * 0.135;
    caja(x, x + 0.04, 0.05, 2.25, 0.4, 0.46, 'metal', 0xd0d0ca);
  }
  [0.05, 0.75, 1.45, 2.2].forEach(y =>
    caja(0.55, 1.4, y, y + 0.06, 0.38, 0.46, 'metal', 0xd0d0ca));
  pano('frente', 0.72, 1.23, 1.6, 2.1, 0.375, 'metal', 0x34383a);
  // vent
  pano('frente', 0.85, 1.6, 2.95, 3.25, 0.465, 'metal', 0x55534d);
  for (let i = 0; i < 4; i++)
    pano('frente', 0.87, 1.58, 2.98 + i * 0.07, 3.01 + i * 0.07, 0.45, 'metal', 0xb0ada3);
  // bike hanging rail and low rack
  caja(1.5, 4.25, 2.38, 2.43, 0.36, 0.41, 'metal', 0x3a3835);
  for (let i = 0; i < 6; i++) {
    const x = 1.55 + i * 0.52;
    caja(x, x + 0.04, 2.2, 2.43, 0.36, 0.49, 'metal', 0x3a3835);
  }
  caja(1.45, 3.0, 0.58, 0.62, 0.4, 0.49, 'metal', 0x2f2e2c);
  caja(1.45, 3.0, 0.2, 0.24, 0.4, 0.49, 'metal', 0x2f2e2c);
  for (let i = 0; i < 4; i++) {
    const x = 1.45 + i * 0.503;
    caja(x, x + 0.04, 0.2, 0.62, 0.4, 0.49, 'metal', 0x2f2e2c);
  }

  // ---------- rooftop tower, raised over a smaller core ----------
  caja(0.8, 3.8, 10.9, 12.3, 4.4, 7.8, 'concreto', 0xb5b5ae);
  caja(0.4, 4.2, 12.3, 16.05, 3, 8.2, 'concreto', TORRE);
  caja(0.4, 4.2, 12.2, 12.36, 2.95, 8.2, 'liso', 0xc3c6c4);
  caja(0.34, 4.26, 16.05, 16.2, 2.94, 8.26, 'concreto', 0x6d685d);
  [[0.45, 0.65], [3.95, 4.15]].forEach(([a, b]) =>
    caja(a, b, 10.9, 12.2, 3.1, 3.3, 'concreto', 0xb5b5ae));
  [13.3, 14.25, 15.2].forEach(y => {
    pano('frente', 0.4, 4.2, y - 0.01, y + 0.01, 2.985, 'liso', 0x6b6659);
    pano('izq', 3, 8.2, y - 0.01, y + 0.01, 0.385, 'liso', 0x6b6659);
  });
  ventana('frente', 2.85, 3.3, 12.6, 13.05, 3, {vidrio: 0x7d8b92, marco: 0xe0e2e0, grosor: 0.05});
  ventana('frente', 2.85, 3.3, 14.4, 14.85, 3, {vidrio: 0x7d8b92, marco: 0xe0e2e0, grosor: 0.05});
  ventana('der', 3.7, 4.5, 12.7, 15.4, 4.2, {vidrio: 0x5d6d78, marco: MAR, grosor: 0.05, ny: 3});
  ventana('der', 5.4, 6.2, 12.7, 15.4, 4.2, {vidrio: 0x5d6d78, marco: MAR, grosor: 0.05, ny: 3});
  ventana('izq', 5.2, 5.8, 14.4, 14.95, 0.4, {vidrio: 0x7d8b92, marco: 0xe0e2e0, grosor: 0.05});

  // curved-top vent pipe on the terrace
  caja(6.6, 6.7, 10.9, 13.35, 0.45, 0.55, 'metal', 0x3d4144);
  caja(6.42, 6.7, 13.35, 13.45, 0.45, 0.55, 'metal', 0x3d4144);

  // ---------- blank party walls: slab lines ----------
  [3.35, 6.5, 9.5].forEach(y => {
    pano('izq', 0, 22, y - 0.04, y + 0.04, -0.0, 'concreto', G2);
    pano('der', 0, 22, y - 0.04, y + 0.04, 11, 'concreto', G2);
  });

  // ---------- back facade ----------
  [4.6, 7.8].forEach(y =>
    rejilla(0.8, 10.2, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22, {vidrio: 0x5a7486, marco: MAR, nx: 2});
    }, {margenX: 0.25, margenY: 0}));
  ventana('fondo', 2.2, 5.0, 1.0, 2.5, 26.12, {vidrio: 0x4d5f6b, marco: MAR, nx: 3, saliente: 0.05});
  pano('fondo', 7, 8, 0, 2.2, 26.2, 'metal', 0x5b5e60);
}
