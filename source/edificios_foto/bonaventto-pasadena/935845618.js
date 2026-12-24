export const medidas = { ancho: 27.7, fondo: 21.1, alto: 16.7 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5a28c, TAN = 0xc9a47e, GRIS = 0x5a5f69, PANEL = 0x7f8790, LOSA = 0xb9b8b5;
  const AMA = 0xd9a11e, ROJO = 0x70352f, NEG = 0x24272b, TECHO = 0x85827c;
  const CLARO = 0xa9b6bc, OSC = 0x3d4850, MEDIO = 0x6f7f88;
  const L = 0.08, R = 27.46, Z1 = 1.4, YR = 14.3, YT = 14.9;
  const v = (a0, a1, y0, y1, p, vidrio, nx, ny) =>
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco: NEG, nx: nx || 1, ny: ny || 1});

  // ---------- main volumes, following the lot with its two light wells ----------
  caja(L, R, 0, YR, Z1, 10.3, 'ladrillo', BR);
  caja(4.55, 22.95, 0, YR, 10.3, 14.3, 'ladrillo', BR);
  caja(0.18, 27.5, 0, YR, 14.3, 20.95, 'ladrillo', BR);

  // ---------- ground floor ----------
  caja(2.9, 22.9, 0, 2.5, 0.6, Z1, 'liso', PANEL);
  caja(22.9, R, 0, 2.5, 0, Z1, 'liso', TAN);
  caja(L, 2.9, 0, 2.5, 0, Z1, 'liso', TAN);
  caja(22.9, R, 0, 0.55, -0.06, 0.1, 'concreto', 0x777b84);
  // louvred service gate at the left end
  caja(0.6, 2.5, 0.05, 2.4, -0.04, 0.1, 'metal', 0x3c4249);
  for (let i = 0; i < 12; i++) {
    caja(0.68, 2.42, 0.2 + i * 0.18, 0.28 + i * 0.18, -0.08, 0, 'metal', 0x858d94);
  }
  v(3.2, 6.8, 0.35, 2.4, 0.6, OSC, 3);
  v(7.2, 10.6, 0.35, 2.4, 0.6, OSC, 3);
  v(11.0, 14.0, 0.35, 2.4, 0.6, OSC, 2);
  // glazed entrance and its steps
  v(14.7, 17.0, 0.2, 2.4, 0.6, 0x4b5a60, 3);
  caja(14.5, 17.2, 0, 0.2, -0.3, 0.7, 'concreto', 0xa3a19b);
  caja(14.7, 17.0, 0, 0.1, -0.65, -0.3, 'concreto', 0xa3a19b);
  pano('frente', 14.85, 16.85, 1.05, 1.13, 0.53, 'liso', 0xd6dadb);
  caja(15.8, 15.85, 0.8, 1.6, 0.48, 0.6, 'metal', 0xc2c6c8);
  v(17.3, 19.95, 0.35, 2.4, 0.6, MEDIO, 2);
  v(20.35, 22.7, 0.35, 2.4, 0.6, OSC, 3);
  // pillars
  for (const x of [6.85, 10.65, 14.1, 17.05, 20.0]) {
    caja(x, x + 0.3, 0, 2.5, 0.35, 0.65, 'liso', 0x9a9fa6);
  }
  // black name plinth
  caja(12.0, 14.0, 0, 1.3, 0.05, 0.62, 'liso', 0x17191c);
  aviso('frente', 12.2, 13.8, 0.55, 1.18, 0.03, 'Bethelos', {fondo: 0x77797a, tinta: 0x1a1b1d});

  // ---------- tan band ----------
  caja(L, R, 2.5, 3.9, 0, Z1, 'liso', TAN);
  pano('frente', L, R, 3.18, 3.21, -0.01, 'liso', 0xa88764);
  for (let i = 1; i < 11; i++) {
    pano('frente', i * 2.5, i * 2.5 + 0.03, 2.5, 3.9, -0.012, 'liso', 0xa88764);
  }

  // ---------- recessed ribbon windows (second storey) ----------
  caja(L, R, 3.9, 5.6, 0.35, Z1, 'liso', GRIS);
  const cinta = [
    [0.4, 3.4, CLARO, 3], [3.9, 6.9, CLARO, 3], [7.4, 10.3, CLARO, 3],
    [10.7, 13.3, OSC, 3], [13.7, 16.3, OSC, 3], [16.7, 19.3, OSC, 3],
    [20.1, 23.3, CLARO, 3], [24.0, 27.2, CLARO, 3]
  ];
  for (const c of cinta) v(c[0], c[1], 3.95, 5.52, 0.35, c[2], c[3]);

  // ---------- brick front layer ----------
  // continuous lower brick strip and top strip
  caja(L, 4.0, 5.6, YR, 0, Z1, 'ladrillo', BR);
  caja(4.0, 7.0, 5.6, 6.1, 0, Z1, 'ladrillo', BR);
  caja(7.0, 8.3, 5.6, YR, 0, Z1, 'ladrillo', BR);
  caja(8.3, 9.2, 5.6, 6.4, 0, Z1, 'ladrillo', BR);
  caja(9.2, 18.9, 5.6, 6.75, 0, Z1, 'ladrillo', BR);
  caja(8.3, 19.9, 14.05, YR, 0, Z1, 'ladrillo', BR);
  caja(18.9, 19.9, 5.6, 11.75, 0, Z1, 'ladrillo', BR);
  caja(18.9, 19.05, 11.75, 14.05, 0, Z1, 'ladrillo', BR);
  // right block, with the hollow loggia on the fourth storey
  caja(19.9, R, 5.6, 9.45, 0, Z1, 'ladrillo', BR);
  caja(19.9, R, 11.1, YR, 0, Z1, 'ladrillo', BR);
  caja(19.9, 20.1, 9.45, 11.1, 0, Z1, 'ladrillo', BR);
  caja(23.3, R, 9.45, 11.1, 0, Z1, 'ladrillo', BR);

  // right block windows
  for (const y of [6.9, 12.1]) {
    v(20.1, 23.3, y, y + 1.6, 0, CLARO, 4);
    caja(23.3, 24.1, y, y + 1.6, -0.04, 0.05, 'liso', PANEL);
    v(24.1, 26.2, y, y + 1.6, 0, 0xb9c4c8, 3);
  }
  v(20.3, 23.2, 9.5, 11.05, Z1, OSC, 3);
  baranda('frente', 20.1, 23.3, 9.45, 0.12, {alto: 0.75, color: 0x4a4f55, cada: 0.3});
  caja(23.3, 24.1, 9.45, 11.1, -0.04, 0.05, 'liso', PANEL);
  v(24.1, 26.2, 9.45, 11.1, 0, 0xb9c4c8, 3);

  // narrow slot beside the top floor window
  v(19.1, 19.85, 11.85, 14.0, 1.1, OSC, 1, 2);
  caja(19.05, 19.9, 11.75, 14.05, 1.1, Z1, 'liso', GRIS);
  baranda('frente', 19.05, 19.9, 11.75, 0.1, {alto: 0.95, color: 0x9aa0a5, cada: 0.15});

  // ---------- yellow stripe and slot over it ----------
  caja(8.3, 9.2, 6.4, 11.75, 0.12, Z1, 'liso', AMA);
  v(8.4, 9.1, 11.85, 14.0, 1.3, OSC, 1, 2);
  baranda('frente', 8.3, 9.2, 11.75, 0.2, {alto: 0.95, color: 0x9aa0a5, cada: 0.15});

  // ---------- central balcony bay ----------
  caja(9.2, 9.35, 6.75, 14.05, 0, Z1, 'ladrillo', BR);
  caja(9.2, 18.9, 8.55, 9.3, -0.05, Z1, 'concreto', LOSA);
  caja(9.2, 18.9, 11.2, 11.85, -0.05, Z1, 'concreto', LOSA);
  const pisos = [[6.75, 8.55], [9.3, 11.2], [11.85, 14.05]];
  for (let k = 0; k < 3; k++) {
    const y0 = pisos[k][0], y1 = pisos[k][1];
    v(9.45, 11.6, y0 + 0.05, y1 - 0.08, Z1, MEDIO, 2);
    v(11.75, 13.85, y0 + 0.05, y1 - 0.08, Z1, OSC, 2);
    caja(13.9, 14.7, y0, y1, 0.55, Z1, 'liso', AMA);
    v(14.8, 16.8, y0 + 0.05, y1 - 0.08, Z1, OSC, 2);
    v(16.95, 18.85, y0 + 0.05, y1 - 0.08, Z1, MEDIO, 2);
    // slim dark dividers
    caja(11.62, 11.72, y0, y1, 0.15, Z1, 'metal', 0x3a3e43);
    caja(16.84, 16.94, y0, y1, 0.15, Z1, 'metal', 0x3a3e43);
    if (k < 2) {
      // enclosed glazed box at the right end, flush with the facade
      caja(17.0, 18.9, y0, y1, 0.08, Z1, 'liso', GRIS);
      v(17.0, 18.88, y0 + 0.02, y1 - 0.02, 0.08, CLARO, 2, 2);
    }
    if (k === 0) {
      caja(9.35, 11.4, y0, y1, 0.08, Z1, 'liso', GRIS);
      v(9.37, 11.4, y0 + 0.02, y1 - 0.02, 0.08, CLARO, 2, 2);
    } else {
      baranda('frente', 9.2, k === 1 ? 17.0 : 18.9, y0, 0.02, {alto: 1.0, color: 0x9aa0a5, cada: 0.2});
    }
  }

  // ---------- left block: window column ----------
  for (const y of [6.8, 9.45, 12.1]) {
    v(0.8, 3.1, y, y + 1.75, 0, CLARO, 3);
  }
  // left balcony column with pale concrete bases
  caja(4.0, 7.0, 6.1, 14.05, 0.6, Z1, 'liso', LOSA);
  const bal = [6.1, 8.75, 11.4];
  for (let k = 0; k < 3; k++) {
    const y = bal[k];
    caja(4.0, 7.0, y, y + 0.6, -0.25, 0.65, 'concreto', 0xc6c4bf);
    v(4.1, 6.9, y + 0.65, y + 2.55, 0.6, k === 0 ? 0xb5b0a6 : MEDIO, 3);
    baranda('frente', 4.0, 7.0, y + 0.6, -0.18, {alto: 0.85, color: 0x8b9196, cada: 0.2});
  }
  caja(4.0, 7.0, 14.0, 14.6, 0, Z1, 'concreto', 0x9d9a93);
  // planting on the terrace over the balcony column
  for (let i = 0; i < 6; i++) {
    const x = 4.15 + i * 0.46;
    caja(x, x + 0.4, 14.55, 14.85 + (i % 3) * 0.14, 0.2, 0.7, 'liso', i % 2 ? 0x4f6338 : 0x61733f);
  }

  // ---------- parapets ----------
  const par = (x0, x1, z0, z1) => caja(x0, x1, YR, YT, z0, z1, 'ladrillo', BR);
  par(L, 4.0, 0, 0.25);
  par(7.0, R, 0, 0.25);
  par(L, L + 0.22, 0.25, 10.3);
  par(R - 0.22, R, 0.25, 10.3);
  par(L + 0.22, 4.55, 10.08, 10.3);
  par(22.95, R - 0.22, 10.08, 10.3);
  par(4.55, 4.77, 10.3, 14.3);
  par(22.73, 22.95, 10.3, 14.3);
  par(0.18, 4.77, 14.3, 14.52);
  par(22.73, 27.5, 14.3, 14.52);
  par(0.18, 0.4, 14.52, 20.95);
  par(27.28, 27.5, 14.52, 20.95);
  par(0.4, 27.28, 20.73, 20.95);
  // metal flashing on the street parapet
  caja(7.0, R, YT, YT + 0.04, 0, 0.27, 'metal', 0x8d877e);
  caja(L, 4.0, YT, YT + 0.04, 0, 0.27, 'metal', 0x8d877e);

  // ---------- roof ----------
  techo(L + 0.22, R - 0.22, 1.4, 10.08, YR + 0.02, 'concreto', TECHO);
  techo(4.77, 22.73, 10.08, 14.52, YR + 0.02, 'concreto', TECHO);
  techo(0.4, 27.28, 14.52, 20.73, YR + 0.02, 'concreto', TECHO);
  // stair and lift head
  caja(11.2, 16.2, YR, 16.5, 9.8, 13.8, 'ladrillo', BR);
  caja(11.1, 16.3, 16.5, 16.65, 9.7, 13.9, 'concreto', 0x9a968e);
  caja(12.2, 13.1, YR, 16.3, 9.74, 9.85, 'metal', 0x565b60);
  // chimney near the right party wall
  caja(25.7, 26.6, YR, 16.2, 6.2, 7.1, 'concreto', 0xa39c90);
  caja(25.6, 26.7, 16.2, 16.32, 6.1, 7.2, 'concreto', 0x8b867c);
  // skylights
  for (const x of [6.0, 18.5]) {
    caja(x, x + 2, YR, 14.65, 5, 6.5, 'metal', 0x70767b);
    techo(x + 0.1, x + 1.9, 5.1, 6.4, 14.67, 'vidrio', 0x7f929b);
  }
  // antenna at the right corner
  caja(26.95, 27.0, YR, 16.2, 0.6, 0.65, 'metal', 0x4a4d50);
  caja(26.6, 27.35, 15.9, 15.94, 0.6, 0.65, 'metal', 0x4a4d50);

  // ---------- side facades ----------
  // right: oxide-red blank party wall above the neighbour
  pano('der', 0.02, 10.28, 0, YT, 27.48, 'liso', ROJO);
  pano('der', 14.32, 20.93, 0, YT, 27.52, 'liso', ROJO);
  // left: brick wall with a few small windows
  const niveles = [1.0, 4.1, 6.9, 9.55, 12.2];
  for (const y of niveles) {
    ventana('izq', 3.2, 4.6, y, y + 1.3, L, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('izq', 6.8, 8.2, y, y + 1.3, L, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('izq', 16.8, 18.4, y, y + 1.3, 0.18, {vidrio: MEDIO, marco: NEG, nx: 2});
    // light wells
    ventana('izq', 11.2, 13.4, y, y + 1.3, 4.55, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('der', 11.2, 13.4, y, y + 1.3, 22.95, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('fondo', 1.2, 3.4, y, y + 1.3, 10.3, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('fondo', 24.2, 26.4, y, y + 1.3, 10.3, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('frente', 1.2, 3.4, y, y + 1.3, 14.3, {vidrio: MEDIO, marco: NEG, nx: 2});
    ventana('frente', 24.2, 26.4, y, y + 1.3, 14.3, {vidrio: MEDIO, marco: NEG, nx: 2});
    // back facade
    for (let i = 0; i < 6; i++) {
      const x = 1.3 + i * 4.5;
      ventana('fondo', x, x + 2.7, y, y + 1.55, 20.95, {vidrio: i % 2 ? MEDIO : CLARO, marco: NEG, nx: 3});
    }
  }
  // tan band carried round the left side and the back
  pano('izq', 0.02, 10.28, 2.5, 3.9, L - 0.02, 'liso', TAN);
  pano('fondo', 0.2, 27.48, 2.75, 3.9, 20.97, 'liso', TAN);
}
