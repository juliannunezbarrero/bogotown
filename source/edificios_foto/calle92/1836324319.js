export const medidas = { ancho: 18.3, fondo: 36.4, alto: 28.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7d5f50, BR2 = 0x6b4d40, CO = 0xcfc8b8, CO2 = 0xbdb29d, ST = 0xc2a887;
  const GL = 0x7f97a3, GD = 0x3b464b, GV = 0x5f8f80, FR = 0x4a4744, SL = 0xd3d8d6, RG = 0xa9c4c4;
  const F = f => 3.6 + 2.9 * f;
  const R = F(8); // roof level

  // ---------- main masses ----------
  caja(5.3, 16.5, 3.1, R, 0.6, 35.7, 'ladrillo', BR);
  caja(3.4, 5.3, 3.1, R, 7, 35.7, 'ladrillo', BR);
  caja(16.5, 17.6, 3.1, R, 12.9, 31.4, 'ladrillo', BR);
  caja(16.5, 17.35, 0, R, 31.4, 35.7, 'ladrillo', BR);

  // ---------- ground floor ----------
  caja(5.3, 16.5, 0, 3.1, 3, 35.7, 'ladrillo', BR2);
  caja(16.5, 17.6, 0, 3.1, 12.9, 31.4, 'ladrillo', BR2);
  caja(5.1, 16.4, 3.0, 3.18, 0.02, 3.1, 'concreto', CO);
  caja(16.4, 18.15, 3.0, 3.18, 0.95, 31.4, 'concreto', CO);
  // stone columns
  caja(5.2, 6.3, 0, 3.05, 0.3, 1.5, 'concreto', ST);
  caja(10.2, 11.5, 0, 3.05, 0.3, 1.7, 'concreto', ST);
  // orange notice on the left column
  pano('frente', 5.4, 5.95, 1.75, 2.6, 0.28, 'liso', 0xe39a35);
  for (let i = 0; i < 6; i++) pano('frente', 5.46, 5.89, 1.85 + i * 0.12, 1.88 + i * 0.12, 0.265, 'liso', 0x6b4a20);
  // recessed brick wall with narrow windows
  for (let i = 0; i < 4; i++) ventana('frente', 6.55 + i * 0.9, 7.1 + i * 0.9, 0.95, 2.85, 3.0, {vidrio: GD, marco: FR});
  caja(6.3, 10.2, 0, 0.75, 2.4, 3, 'ladrillo', BR2);
  // glazed lobby
  ventana('frente', 11.6, 16.4, 0.1, 2.95, 3.0, {vidrio: 0x55686a, marco: 0x3a302b, nx: 4});
  caja(13.0, 13.4, 0, 3.05, 1.6, 2.0, 'ladrillo', BR2);
  caja(11.5, 16.4, 0, 0.15, 1.2, 3, 'concreto', CO2);
  // corner sign wall
  caja(16.45, 16.95, 0, 3.05, 1.5, 3.6, 'ladrillo', BR2);
  aviso('der', 1.75, 3.35, 1.5, 2.4, 16.98, 'Way', {fondo: 0x6b4d40, tinta: 0xd8d0c4});
  ventana('der', 3.75, 11.2, 0.1, 2.95, 16.5, {vidrio: GD, marco: 0x3a302b, nx: 5});
  // planter along the side street
  caja(16.5, 18.1, 0, 0.55, 4.2, 12.9, 'ladrillo', BR);
  caja(17.6, 18.1, 0, 0.55, 12.9, 31.0, 'ladrillo', BR);
  techo(16.55, 18.05, 4.25, 12.85, 0.57, 'liso', 0x4d6b35);
  techo(17.62, 18.05, 12.9, 30.95, 0.57, 'liso', 0x4d6b35);
  // side street ground windows behind bars
  for (const [a, b] of [[15.4, 18.6], [20, 23.4], [27.2, 30.6]]) {
    ventana('der', a, b, 0.9, 2.7, 17.6, {vidrio: GD, marco: FR});
    for (let z = a + 0.3; z < b - 0.1; z += 0.4) caja(17.6, 17.75, 0.9, 2.7, z, z + 0.1, 'liso', CO);
  }

  // ---------- low garage wing at the left ----------
  caja(0.1, 5.3, 0, 4.3, 4, 35.5, 'ladrillo', BR2);
  caja(0.05, 0.7, 0, 5.5, 1.9, 4, 'ladrillo', BR);
  caja(0.7, 5.3, 3.1, 4.35, 1.9, 4, 'ladrillo', BR);
  caja(0.7, 5.3, 3.0, 3.12, 1.85, 4, 'concreto', CO);
  caja(0.7, 5.3, 0, 1.25, 2.2, 2.5, 'ladrillo', BR2);
  baranda('frente', 0.7, 5.2, 1.25, 2.35, {alto: 1.75, color: 0x8b8272, cada: 0.2});
  baranda('frente', 0.7, 5.2, 4.35, 2.0, {alto: 1.25, color: 0x9a927f, cada: 0.17});
  baranda('izq', 4, 35.3, 4.3, 0.2, {alto: 1.1, color: 0x9a927f, cada: 0.5});
  // terrace glass canopy, leaning on the tower
  caja(2.0, 2.12, 4.3, 5.75, 6.0, 6.12, 'metal', FR);
  cuad([2.0, 5.75, 4.2], [5.32, 6.5, 4.2], [5.32, 6.5, 7.0], [2.0, 5.75, 7.0], 'metal', 0x8e9698);

  // ---------- main facade ----------
  const topPier = F(7) - 0.45;
  caja(10.3, 11.5, 3.1, topPier, 0.3, 0.7, 'ladrillo', BR);
  for (let f = 0; f < 8; f++) {
    const y = F(f), b0 = y - 0.45, b1 = y + 0.9, w1 = y + 2.45;
    if (f < 7) {
      const beige = f === 5;
      caja(5.1, 10.3, b0, b1, 0.03, 1.9, beige ? 'concreto' : 'ladrillo', beige ? CO2 : BR);
      caja(5.1, 10.3, b1 - 0.07, b1, 0.01, 1.9, 'concreto', CO2);
      ventana('frente', 5.2, 10.25, b1, w1, 0.2, {vidrio: f === 0 ? GV : GL, marco: FR, nx: 2});
      caja(5.2, 10.25, b1, w1, 0.21, 1.8, 'vidrio', f === 0 ? GV : GL);
      ventana('izq', 0.22, 1.8, b1, w1, 5.2, {vidrio: f === 0 ? GV : GL, marco: FR});
      caja(5.1, 10.3, w1 - 0.03, w1 + 0.06, 0.02, 1.9, 'concreto', CO2);
      caja(11.5, 16.4, b0, b1, 0.02, 0.85, 'concreto', CO);
      caja(11.6, 16.36, b1, w1, 0.21, 0.85, 'vidrio', f < 2 ? GD : GL);
      ventana('frente', 11.6, 16.36, b1, w1, 0.2, {vidrio: f < 2 ? GD : GL, marco: FR, nx: 3});
      if (f < 2) baranda('frente', 11.6, 16.3, b1, 0.1, {alto: 0.25, color: FR, cada: 1.2});
      // little vents on the brick pier
      pano('frente', 10.75, 11.05, y + 0.25, y + 0.4, 0.28, 'liso', 0x2b2624);
    } else {
      caja(5.1, 16.4, b0, b1, 0.02, 1.9, 'concreto', CO);
      caja(5.2, 16.36, b1, w1, 0.21, 0.85, 'vidrio', GL);
      ventana('frente', 5.2, 16.36, b1, w1, 0.2, {vidrio: GL, marco: FR, nx: 7});
      ventana('izq', 0.62, 3.2, b1, w1, 5.3, {vidrio: GL, marco: FR});
    }
  }

  // ---------- corner brick fin ----------
  caja(16.4, 17.0, 0, 27.95, 0.87, 1.5, 'ladrillo', BR2);

  // ---------- side street facade ----------
  // brick strips
  caja(17.6, 18.0, 3.1, topPier, 12.9, 15, 'ladrillo', BR);
  caja(17.6, 18.0, 3.1, topPier, 24, 27, 'ladrillo', BR);
  for (let f = 0; f < 8; f++) {
    const y = F(f), b0 = y - 0.45, w1 = y + 2.45;
    const open = f === 7 || f === 1;
    const s = y + 0.45;
    // balcony / slab band
    caja(16.45, 18.15, b0, s, 0.97, 12.9, 'concreto', CO);
    // corner balcony
    ventana('der', 1.6, 3.6, s, w1, 16.5, {vidrio: GD, marco: FR, nx: 2});
    baranda('frente', 17.02, 18.08, s, 1.05, {alto: 0.65, color: 0x9aa3a3, vidrio: RG});
    if (open) {
      ventana('der', 3.7, 12.8, s, w1, 16.5, {vidrio: f === 7 ? GL : GD, marco: FR, nx: 6});
      baranda('der', 1.05, 12.85, s, 18.08, {alto: 0.65, color: 0x9aa3a3, vidrio: RG});
      if (f === 1) {
        caja(16.5, 17.6, s, w1, 8.4, 8.6, 'ladrillo', BR2);
      }
    } else {
      baranda('der', 1.05, 3.7, s, 18.08, {alto: 0.65, color: 0x9aa3a3, vidrio: RG});
      caja(16.5, 17.6, s, w1, 3.7, 12.9, 'liso', 0x8d928f);
      ventana('der', 3.75, 12.85, s, w1, 17.6, {vidrio: 0x6f8287, marco: FR, nx: 6});
      ventana('frente', 16.6, 17.58, s, w1, 3.7, {vidrio: GL, marco: FR});
      for (let k = 0; k < 6; k++) {
        const ys = s + 0.16 + k * 0.32;
        caja(17.6, 17.86, ys, ys + 0.12, 3.75, 12.88, 'liso', SL);
      }
    }
    // rear window groups
    if (f < 7) {
      const br = f < 2;
      for (const [a, b, n] of [[15, 24, 5], [27, 31.4, 3]]) {
        caja(17.6, 17.98, b0, y + 0.9, a, b, br ? 'ladrillo' : 'concreto', br ? BR : CO);
        ventana('der', a + 0.05, b - 0.05, y + 0.9, w1, 17.6, {vidrio: f % 2 ? 0x93a5aa : GL, marco: 0x8a8a86, nx: n});
        if (!br) for (let k = 0; k < n; k += 2) {
          const d = (b - a) / n; // drawn blinds
          pano('der', a + k * d + 0.15, a + (k + 1) * d - 0.1, y + 1.55, w1 - 0.1, 17.67, 'liso', 0xd5d6d0);
        }
      }
      ventana('der', 13.2, 13.95, y + 0.95, y + 2.0, 18.0, {vidrio: GD, marco: 0xb8b2a6});
      ventana('der', 25.2, 26.2, y + 0.75, y + 2.15, 18.0, {vidrio: GD, marco: 0xb8b2a6});
    } else {
      caja(17.6, 18.1, b0, y + 0.9, 12.9, 31.4, 'concreto', CO);
      caja(17.6, 18.1, y + 0.9, w1, 12.9, 15, 'concreto', CO);
      ventana('der', 15.05, 31.35, y + 0.9, w1, 17.6, {vidrio: GL, marco: 0x8a8a86, nx: 9});
    }
    // set-back rear end
    ventana('der', 32.6, 34.6, y + 0.9, y + 2.3, 17.35, {vidrio: GL, marco: FR, nx: 2});
  }

  // ---------- left side ----------
  for (let f = 0; f < 8; f++) {
    const y = F(f);
    if (f > 0) {
      caja(4.1, 5.3, y - 0.3, y + 0.3, 3.4, 6.2, 'concreto', CO);
      baranda('izq', 3.45, 6.15, y + 0.3, 4.17, {alto: 0.75, color: 0x9aa3a3, vidrio: RG});
      baranda('frente', 4.17, 5.25, y + 0.3, 3.47, {alto: 0.75, color: 0x9aa3a3, vidrio: RG});
      ventana('izq', 3.6, 6.0, y + 0.3, y + 2.4, 5.3, {vidrio: GD, marco: FR, nx: 2});
    }
    for (const [a, b] of [[8.5, 11.5], [14, 15.2], [17.5, 21], [23.5, 24.7], [27.5, 31.5]])
      ventana('izq', a, b, y + 0.9, y + 2.4, 3.4, {vidrio: GL, marco: FR, nx: b - a > 2 ? 2 : 1});
  }

  // ---------- back ----------
  for (let f = 0; f < 8; f++) {
    const y = F(f);
    for (const [a, b, n] of [[4.4, 7.6, 2], [9.2, 10.4, 1], [12, 16, 3]])
      ventana('fondo', a, b, y + 0.9, y + 2.4, 35.7, {vidrio: GL, marco: FR, nx: n});
    caja(3.4, 17.35, y - 0.3, y, 35.7, 35.78, 'concreto', CO2);
  }

  // ---------- crown and roof ----------
  const c0 = R - 0.45, c1 = 27.7;
  caja(5.1, 16.4, c0, c1, 0.02, 0.6, 'concreto', CO);
  caja(16.45, 18.15, c0, R, 0.97, 31.4, 'concreto', CO);
  caja(17.0, 18.15, R, c1, 0.97, 1.4, 'concreto', CO);
  caja(17.75, 18.15, R, c1, 1.4, 31.4, 'concreto', CO);
  caja(17.05, 18.15, R, c1, 31.0, 31.4, 'concreto', CO);
  caja(17.05, 17.35, R, c1, 31.4, 35.7, 'ladrillo', BR);
  caja(5.1, 5.4, c0, c1, 0.6, 7.3, 'concreto', CO);
  caja(3.4, 5.4, R, c1, 7, 7.3, 'ladrillo', BR);
  caja(3.4, 3.7, R, c1, 7.3, 35.7, 'ladrillo', BR);
  caja(3.7, 17.05, R, c1, 35.4, 35.7, 'ladrillo', BR);
  techo(5.4, 17.0, 0.6, 7.3, R + 0.03, 'concreto', 0x8f8b83);
  techo(3.7, 17.05, 7.3, 35.4, R + 0.03, 'concreto', 0x8f8b83);
  // thin roof-edge rail and service core
  baranda('der', 1.5, 31.2, c1, 17.95, {alto: 0.25, color: 0xa8aaa8, cada: 2.5});
  caja(8, 12.6, R, 28.7, 15, 21, 'ladrillo', BR);
  caja(7.9, 12.7, 28.65, 28.8, 14.9, 21.1, 'concreto', CO2);
  ventana('der', 16, 18, R + 0.6, R + 1.5, 12.6, {vidrio: GD, marco: FR, nx: 2});
  caja(9, 11, R, R + 0.9, 25, 27, 'metal', 0x9a9d9c);
}
