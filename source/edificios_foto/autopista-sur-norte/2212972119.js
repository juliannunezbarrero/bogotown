export const medidas = { ancho: 6.0, fondo: 14.2, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a604a, BR2 = 0x87523f, BEIGE = 0xa39c87, BLANCO = 0xd9d8d0;
  const CON = 0x9b948a, VID = 0x56636a, PERS = 0xb9beba, OSC = 0x4a3428;
  const ZF = 0.12, ZR = 3.82, ZB = 14.08, H = 7.95, T = 8.42;

  // Main volumes: front body and the set-back right bay
  caja(0, 3.6, 0, H, ZF, ZB, 'ladrillo', BR);
  caja(3.6, 6, 0, H, ZR, ZB, 'ladrillo', BR);

  // Roof surface
  techo(0.18, 3.6, ZF + 0.18, ZB - 0.18, H + 0.02, 'concreto', 0x77736c);
  techo(3.6, 5.82, ZR + 0.18, ZB - 0.18, H + 0.02, 'concreto', 0x77736c);

  // Parapets following the L-shaped outline
  const parapetos = [
    [0, 3.6, ZF, ZF + 0.18],
    [3.42, 3.6, ZF + 0.18, ZR + 0.18],
    [3.6, 6, ZR, ZR + 0.18],
    [0, 0.18, ZF + 0.18, ZB - 0.18],
    [5.82, 6, ZR + 0.18, ZB - 0.18],
    [0, 6, ZB - 0.18, ZB]
  ];
  for (const [x0, x1, z0, z1] of parapetos) {
    caja(x0, x1, H, T, z0, z1, 'ladrillo', BR);
    caja(x0, x1, T, 8.5, z0, z1, 'concreto', CON);
  }

  // Projecting brick pier on the left and slim pier at the corner
  caja(0, 0.5, 0, T, -0.14, ZF, 'ladrillo', BR2);
  caja(0, 0.5, T, 8.5, -0.14, ZF, 'concreto', CON);
  caja(3.38, 3.6, 0, H, 0.02, ZF, 'ladrillo', BR2);

  // Front body: stacked wide windows with pale spandrel panels
  caja(0.5, 3.38, 2.62, 2.8, 0.0, ZF, 'concreto', CON);
  caja(0.5, 3.38, 5.22, 5.4, 0.0, ZF, 'concreto', CON);
  ventana('frente', 0.8, 3.12, 0.9, 2.35, ZF, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(0.75, 3.17, 0.8, 0.9, 0.0, ZF, 'concreto', CON);
  for (const y of [2.8, 5.4]) {
    caja(0.7, 3.22, y, y + 0.72, 0.05, ZF, 'liso', BEIGE);
    caja(0.65, 3.27, y + 0.72, y + 0.8, -0.02, ZF, 'concreto', CON);
    ventana('frente', 0.75, 3.17, y + 0.8, y + 2.12, ZF, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }

  // Set-back bay: entrance below, windows with light blinds above
  caja(3.75, 4.9, 0, 2.25, ZR - 0.05, ZR, 'liso', BLANCO);
  caja(3.83, 4.82, 0.04, 2.17, ZR - 0.09, ZR - 0.05, 'liso', OSC);
  caja(4.68, 4.73, 0.95, 1.2, ZR - 0.14, ZR - 0.09, 'metal', 0xb8b8b4);
  ventana('frente', 5.08, 5.72, 0.9, 2.2, ZR, {vidrio: VID, marco: BLANCO, ny: 2});
  caja(3.6, 6, 2.5, 2.66, ZR - 0.9, ZR, 'concreto', CON);
  caja(3.6, 6, 0, 0.1, ZR - 0.6, ZR, 'concreto', CON);
  for (const y of [2.8, 5.4]) {
    caja(3.85, 5.75, y, y + 0.72, ZR - 0.07, ZR, 'liso', BEIGE);
    caja(3.8, 5.8, y + 0.72, y + 0.8, ZR - 0.14, ZR, 'concreto', CON);
    ventana('frente', 3.9, 5.7, y + 0.8, y + 2.12, ZR, {vidrio: PERS, marco: BLANCO, nx: 2, ny: 1});
    // Blind slats across the upper part of the panes
    for (let k = 0; k < 6; k++) {
      const s = y + 1.12 + k * 0.15;
      pano('frente', 3.98, 5.62, s, s + 0.035, ZR - 0.045, 'liso', 0xd2d5d0);
    }
  }
  caja(3.6, 6, 5.22, 5.36, ZR - 0.08, ZR, 'concreto', CON);

  // Exposed return wall facing the set-back
  caja(3.6, 3.66, 2.62, 2.8, ZF, ZR, 'concreto', CON);
  caja(3.6, 3.66, 5.22, 5.4, ZF, ZR, 'concreto', CON);
  for (const y of [3.6, 6.2]) {
    ventana('der', 1.45, 2.45, y, y + 1.32, 3.6, {vidrio: VID, marco: BLANCO, ny: 1});
  }

  // Rear facade
  for (let f = 0; f < 3; f++) {
    const y = f * 2.6 + 0.2;
    if (f > 0) {
      caja(0, 6, y - 0.18, y, ZB, 14.14, 'concreto', CON);
      ventana('fondo', 0.6, 2.6, y + 0.8, y + 2.1, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
      ventana('fondo', 3.5, 5.4, y + 0.8, y + 2.1, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
    } else {
      ventana('fondo', 0.6, 2.9, 0.1, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
      ventana('fondo', 3.7, 5.3, 1.0, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
    }
  }

  // Low rooftop skylight over the stair, hidden behind the parapet
  caja(2.4, 3.9, H, 8.25, 7.4, 9.0, 'concreto', CON);
  techo(2.5, 3.8, 7.5, 8.9, 8.27, 'vidrio', 0x7d8f96);
}
