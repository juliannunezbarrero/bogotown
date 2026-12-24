export const medidas = { ancho: 27.0, fondo: 26.1, alto: 34.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694c, BR2 = 0x96583f, BL = 0xe2ddd2, PI = 0xb8a781, NE = 0x25272a;
  const VI = 0x8fa3ad, VC = 0xb9c4c0, VERDE = 0x4f6b35, VERDE2 = 0x64803f;
  const G = 3.8, H = 2.85, N = 10;
  const Y = k => G + H * k;
  const win = (cara, a0, a1, y, p, nx) =>
    ventana(cara, a0, a1, y + 0.8, y + 2.4, p, {vidrio: VI, marco: NE, nx: nx || 1, ny: 1});
  const puerta = (cara, a0, a1, y, p, nx) =>
    ventana(cara, a0, a1, y + 0.22, y + 2.4, p, {vidrio: VI, marco: NE, nx: nx || 2, ny: 1});

  // ---------- Stone plinth and planted terrace, left ----------
  caja(0.2, 10.6, 0, 1.9, 0.3, 14.9, 'concreto', PI);
  for (const y of [0.5, 0.95, 1.4]) {
    caja(0.17, 10.63, y, y + 0.06, 0.26, 14.9, 'liso', 0x8a5a42);
  }
  caja(0.15, 10.65, 1.85, 1.97, 0.25, 0.6, 'concreto', 0xa39577);
  pano('izq', 9.5, 12.5, 0.5, 1.6, 0.15, 'liso', 0x2c2b2a);
  baranda('frente', 0.3, 10.5, 1.95, 0.4, {alto: 1.1, color: NE, cada: 0.25});
  baranda('izq', 0.4, 14.8, 1.88, 0.3, {alto: 1.1, color: NE, cada: 0.3});
  caja(0.7, 4.8, 1.88, 2.7, 0.6, 1.15, 'liso', VERDE);
  caja(6.0, 10.3, 1.88, 2.6, 0.6, 1.3, 'liso', VERDE2);

  // ---------- Main volumes ----------
  caja(0.6, 5.0, 1.9, 32.8, 1.4, 15.0, 'ladrillo', BR);
  caja(5.0, 10.6, 1.9, 32.8, 3.0, 15.0, 'ladrillo', BR);
  caja(3.6, 10.6, 0, 32.8, 15.0, 25.6, 'ladrillo', BR);
  caja(10.6, 15.9, G, 32.8, 7.2, 25.6, 'ladrillo', BR);
  caja(15.9, 21.6, G, 29.45, 5.6, 25.6, 'ladrillo', BR);
  caja(10.6, 21.6, 0, G, 6.6, 25.6, 'ladrillo', BR2);
  // Setback penthouse, right
  caja(15.9, 20.5, 29.45, 32.4, 7.0, 24.6, 'ladrillo', BR);
  caja(15.9, 20.9, 32.4, 32.75, 6.6, 24.9, 'liso', BL);

  // Copings and roof
  caja(0.5, 5.0, 32.8, 32.95, 1.3, 15.0, 'liso', BL);
  caja(5.0, 10.7, 32.8, 32.95, 2.9, 15.0, 'liso', BL);
  caja(3.5, 10.7, 32.8, 32.95, 15.0, 25.7, 'liso', BL);
  caja(10.7, 15.9, 32.8, 32.95, 7.1, 25.7, 'liso', BL);
  techo(0.9, 4.8, 1.7, 14.8, 32.97, 'concreto', 0x8d8881);
  techo(5.2, 10.4, 3.3, 14.8, 32.97, 'concreto', 0x8d8881);
  techo(3.9, 10.4, 15.0, 25.3, 32.97, 'concreto', 0x8d8881);
  techo(10.9, 15.6, 7.5, 25.3, 32.97, 'concreto', 0x8d8881);
  techo(16.2, 20.6, 6.9, 24.6, 32.77, 'concreto', 0x8d8881);
  caja(9.0, 14.0, 32.9, 34.3, 12.5, 18.0, 'ladrillo', BR2);
  caja(8.9, 14.1, 34.3, 34.42, 12.4, 18.1, 'liso', BL);

  // ---------- Tall white fins ----------
  caja(5.0, 5.8, 1.9, 34.4, 1.0, 4.2, 'liso', BL);
  caja(15.0, 15.9, 0, 34.7, 5.1, 8.2, 'liso', BL);
  // White strips on the left side
  caja(0.42, 0.62, 1.9, 32.9, 9.6, 10.4, 'liso', BL);
  caja(0.42, 0.62, 1.9, 32.9, 1.45, 2.0, 'liso', BL);

  // ---------- Typical storeys ----------
  for (let k = 0; k < N; k++) {
    const y = Y(k);
    // Left block
    win('frente', 1.3, 4.3, y, 1.4, 2);
    win('izq', 2.7, 5.8, y, 0.6, 2);
    win('izq', 6.9, 8.7, y, 0.6, 2);
    win('izq', 11.6, 12.9, y, 0.6, 1);
    win('izq', 16.8, 18.4, y, 3.6, 1);
    win('izq', 20.6, 23.0, y, 3.6, 2);
    // Projecting left balconies
    caja(5.8, 10.7, y - 0.17, y + 0.2, 0.4, 3.0, 'liso', BL);
    baranda('frente', 5.85, 10.65, y + 0.2, 0.48, {alto: 0.9, color: NE, vidrio: VC});
    baranda('der', 0.48, 2.95, y + 0.2, 10.62, {alto: 0.9, color: NE, vidrio: VC});
    puerta('frente', 6.2, 10.2, y, 3.0, 3);
    win('der', 3.5, 4.6, y, 10.6, 1);
    // Recessed centre balconies
    caja(10.6, 15.0, y - 0.17, y + 0.2, 5.2, 7.2, 'liso', BL);
    baranda('frente', 10.65, 15.0, y + 0.2, 5.28, {alto: 0.9, color: NE, vidrio: VC});
    puerta('frente', 11.0, 14.6, y, 7.2, 3);
    // Rear
    win('fondo', 4.6, 6.4, y, 25.6, 2);
    win('fondo', 8.0, 9.8, y, 25.6, 2);
    win('fondo', 11.6, 14.4, y, 25.6, 2);
    // Right block
    if (k < N - 1) {
      win('frente', 17.0, 20.6, y, 5.6, 2);
      win('fondo', 16.8, 20.0, y, 25.6, 2);
      for (const z of [7.0, 15.4]) {
        caja(21.6, 22.8, y - 0.17, y + 0.2, z, z + 3.2, 'liso', BL);
        baranda('der', z + 0.05, z + 3.15, y + 0.2, 22.72, {alto: 0.9, color: NE, vidrio: VC});
        baranda('frente', 21.6, 22.75, y + 0.2, z + 0.08, {alto: 0.9, color: NE, vidrio: VC});
        baranda('fondo', 21.6, 22.75, y + 0.2, z + 3.12, {alto: 0.9, color: NE, vidrio: VC});
        puerta('der', z + 0.35, z + 2.85, y, 21.6, 2);
      }
      win('der', 12.0, 13.5, y, 21.6, 1);
      win('der', 20.4, 22.0, y, 21.6, 1);
    }
  }

  // ---------- Penthouse terrace, right ----------
  const yt = Y(N - 1);
  caja(15.9, 22.6, yt - 0.25, yt + 0.25, 5.0, 25.65, 'liso', BL);
  baranda('frente', 15.95, 22.5, yt + 0.25, 5.1, {alto: 0.95, color: NE, vidrio: VC});
  baranda('der', 5.1, 25.5, yt + 0.25, 22.5, {alto: 0.95, color: NE, vidrio: VC});
  baranda('fondo', 15.95, 22.5, yt + 0.25, 25.55, {alto: 0.95, color: NE, vidrio: VC});
  puerta('frente', 16.4, 20.1, yt + 0.1, 7.0, 3);
  puerta('der', 7.6, 11.4, yt + 0.1, 20.5, 3);
  puerta('der', 13.2, 16.4, yt + 0.1, 20.5, 2);
  puerta('der', 18.4, 22.0, yt + 0.1, 20.5, 3);
  puerta('fondo', 16.6, 19.8, yt + 0.1, 24.6, 2);

  // ---------- Rooftop pergolas ----------
  const pergola = (x0, x1, z0, z1, y, n) => {
    caja(x0, x1, y, y + 0.28, z0, z0 + 0.18, 'liso', BL);
    for (let i = 0; i < n; i++) {
      const x = x0 + 0.05 + (x1 - x0 - 0.22) * i / (n - 1);
      caja(x, x + 0.12, y + 0.2, y + 0.42, z0, z1, 'liso', 0x5a4438);
    }
  };
  pergola(5.8, 10.6, 0.55, 3.1, 32.2, 11);
  caja(10.4, 10.6, Y(9) + 0.2, 32.3, 0.55, 0.75, 'liso', BL);
  pergola(10.6, 15.0, 5.3, 7.3, 32.2, 10);
  pergola(15.9, 21.9, 5.3, 7.1, 32.2, 13);
  caja(21.7, 21.9, yt + 0.2, 32.45, 5.3, 5.5, 'liso', BL);

  // ---------- Ground floor, right: glazing and planter ----------
  caja(15.9, 21.6, 3.55, 3.95, 5.55, 6.7, 'liso', BL);
  ventana('frente', 16.1, 18.2, 1.0, 3.4, 6.6, {vidrio: VC, marco: NE, nx: 2, ny: 1});
  ventana('frente', 18.5, 20.8, 1.0, 3.4, 6.6, {vidrio: VC, marco: NE, nx: 2, ny: 1});
  caja(20.9, 21.6, 0, 3.6, 5.6, 6.6, 'ladrillo', BR2);
  caja(13.8, 21.6, 0, 1.15, 4.2, 6.6, 'concreto', PI);
  caja(13.75, 21.65, 1.1, 1.22, 4.15, 4.5, 'concreto', 0xa39577);
  for (const y of [0.38, 0.76]) {
    caja(13.77, 21.63, y, y + 0.04, 4.17, 4.4, 'liso', 0x8f8061);
  }
  caja(14.0, 20.8, 1.1, 1.5, 4.55, 5.05, 'liso', VERDE2);
  caja(14.1, 16.6, 1.1, 1.8, 5.2, 5.95, 'liso', VERDE);
  caja(17.6, 20.6, 1.1, 1.75, 5.2, 5.95, 'liso', VERDE);

  // ---------- Entrance: steps, door, canopy ----------
  for (let i = 0; i < 6; i++) {
    caja(10.65, 13.8, 0, 0.17 * (i + 1), 4.2 + i * 0.3, 6.6, 'concreto', i % 2 ? 0x77736d : 0x68645f);
  }
  ventana('frente', 11.0, 13.6, 1.02, 3.3, 6.6, {vidrio: 0x55636a, marco: NE, nx: 3, ny: 1});
  caja(10.6, 15.0, 3.4, 3.65, 4.6, 6.7, 'liso', BL);
  // Sloping handrail
  for (const x of [10.8, 13.6]) {
    cuad([x, 1.0, 4.3], [x, 1.07, 4.3], [x, 1.97, 6.0], [x, 1.9, 6.0], 'metal', 0xb5b8ba);
    caja(x - 0.03, x + 0.03, 0.1, 1.05, 4.27, 4.33, 'metal', 0xb5b8ba);
    caja(x - 0.03, x + 0.03, 0.9, 1.95, 5.94, 6.0, 'metal', 0xb5b8ba);
  }

  // ---------- Garage podium, right ----------
  caja(21.6, 26.8, 0, 4.2, 9.0, 25.4, 'ladrillo', BR);
  caja(21.6, 26.85, 4.2, 4.32, 8.92, 25.45, 'concreto', 0xb7a48f);
  caja(22.2, 26.4, 0, 2.95, 8.93, 9.05, 'liso', 0x1d1f22);
  for (let i = 0; i < 13; i++) {
    const y = 0.15 + i * 0.21;
    caja(22.3, 24.2, y, y + 0.12, 8.87, 8.95, 'metal', 0x34373b);
    caja(24.4, 26.3, y, y + 0.12, 8.87, 8.95, 'metal', 0x34373b);
  }
  caja(24.15, 24.45, 0, 2.95, 8.85, 8.95, 'metal', 0x202225);
  caja(24.2, 24.4, 3.1, 3.3, 8.8, 9.02, 'metal', NE);
  baranda('frente', 21.7, 26.75, 4.3, 9.05, {alto: 1.2, color: 0x5b4a40, cada: 0.2});
  baranda('der', 9.05, 25.3, 4.3, 26.75, {alto: 1.2, color: 0x5b4a40, cada: 0.3});
  baranda('fondo', 21.7, 26.75, 4.3, 25.3, {alto: 1.2, color: 0x5b4a40, cada: 0.3});
  caja(23.2, 26.4, 4.3, 4.95, 9.4, 10.0, 'liso', VERDE);

  // ---------- Rear ground floor ----------
  ventana('fondo', 5.0, 9.4, 0.9, 2.9, 25.6, {vidrio: VI, marco: NE, nx: 3});
  ventana('fondo', 12.0, 15.0, 0.9, 2.9, 25.6, {vidrio: VI, marco: NE, nx: 2});
  ventana('fondo', 17.0, 20.0, 0.9, 2.9, 25.6, {vidrio: VI, marco: NE, nx: 2});
}
