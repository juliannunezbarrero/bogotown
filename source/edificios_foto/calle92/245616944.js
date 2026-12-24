export const medidas = { ancho: 18, fondo: 31.8, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a42, BR2 = 0x8a4d39, CON = 0x77766d, CON2 = 0x67665f;
  const VID = 0x8fa3ad, MAR = 0xd2d2cc, OSC = 0x35363a, LOSA = 0x8b8780;
  const PB = 2.9, HP = 2.7, N = 5, H = PB + HP * N; // 16.4

  // ---- Main volumes ----
  caja(0, 18, 0, H, 1.8, 28.85, 'ladrillo', BR);
  caja(0, 3.5, 0, H, 28.85, 31.75, 'ladrillo', BR);
  caja(14.05, 18, 0, H, 28.85, 31.75, 'ladrillo', BR);

  // ---- Brick fins, full height ----
  caja(0, 0.6, 0, H + 0.35, 1.05, 1.8, 'ladrillo', BR);
  caja(5.4, 6.3, 0, H + 0.6, 0.25, 1.8, 'ladrillo', BR);
  caja(11.7, 12.6, 0, H + 0.6, 0.25, 1.8, 'ladrillo', BR);
  caja(17.4, 18, 0, H + 0.6, 0.25, 1.8, 'ladrillo', BR);

  // Fins flaring out towards the entrance at the base
  const flare = (xa, xb) => {
    cuad([xa, 0, 0.27], [xb, 0, 0.27], [xb, 2.5, 0.27], [xa, 5.0, 0.27], 'ladrillo', BR);
    cuad([xa, 5.0, 0.27], [xb, 2.5, 0.27], [xb, 2.5, 1.8], [xa, 5.0, 1.8], 'ladrillo', BR2);
    cuad([xb, 0, 0.27], [xb, 2.5, 0.27], [xb, 2.5, 1.8], [xb, 0, 1.8], 'ladrillo', BR2);
  };
  flare(6.3, 7.5);
  flare(11.7, 10.5);

  // ---- Lateral bays: ribbed concrete sills and window bands ----
  const bays = [[0.6, 5.4], [12.6, 17.4]];
  for (const [a, b] of bays) {
    caja(a, b, 0, H, 1.35, 1.8, 'ladrillo', BR2);
    for (let f = 0; f < N; f++) {
      const y = PB + f * HP;
      caja(a, b, y - 0.3, y + 0.95, 1.14, 1.35, 'concreto', CON);
      const n = 16, w = (b - a) / n;
      for (let i = 0; i < n; i++) {
        caja(a + i * w + 0.07, a + (i + 1) * w - 0.07, y - 0.27, y + 0.92, 1.05, 1.14, 'concreto', CON2);
      }
      ventana('frente', a + 0.1, b - 0.1, y + 0.98, y + 2.32, 1.35,
        {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    }
    // ground floor
    ventana('frente', a + 0.4, b - 0.4, 0.9, 2.3, 1.35, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    // dark eave above the bay
    caja(a, b, H - 0.05, H + 0.2, 1.05, 2.2, 'metal', OSC);
  }

  // ---- Central brick panel: two windows per floor ----
  for (let f = 0; f < N; f++) {
    const y = PB + f * HP;
    const top = f === N - 1;
    const y0 = y + (top ? 1.25 : 0.8), y1 = y + (top ? 2.05 : 2.25);
    for (const [a, b] of [[6.65, 8.75], [9.25, 11.35]]) {
      ventana('frente', a, b, y0, y1, 1.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      caja(a - 0.08, b + 0.08, y0 - 0.12, y0, 1.68, 1.8, 'ladrillo', BR2);
    }
  }
  caja(6.3, 11.7, H - 0.05, H + 0.2, 1.3, 2.2, 'metal', OSC);

  // ---- Entrance ----
  caja(7.5, 10.5, 2.5, 2.75, 0.45, 1.8, 'concreto', LOSA);
  caja(7.5, 10.5, 0, 0.15, 0.6, 1.8, 'concreto', LOSA);
  ventana('frente', 7.7, 10.3, 0.15, 2.45, 1.8, {vidrio: 0x46545a, marco: OSC, nx: 4, ny: 1});
  caja(8.97, 9.03, 0.9, 1.5, 1.68, 1.75, 'metal', 0xb9b9b4);

  // ---- Side facades: mostly brick, small windows ----
  for (let f = 0; f < N; f++) {
    const y = PB + f * HP;
    for (const z of [6, 11.5, 18.5, 24]) {
      ventana('izq', z, z + 1.6, y + 0.95, y + 2.2, 0.07, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
      ventana('der', z, z + 1.6, y + 0.95, y + 2.2, 17.93, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
      // surrounds connecting each window to the wall
      pano('izq', z, z + 1.6, y + 0.95, y + 2.2, 0, 'vidrio', VID);
      pano('der', z, z + 1.6, y + 0.95, y + 2.2, 18, 'vidrio', VID);
    }
  }

  // ---- Back ----
  for (let f = 0; f <= N; f++) {
    const y = f === 0 ? 0.1 : PB + (f - 1) * HP;
    rejilla(3.9, 13.8, y + 0.85, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 28.85, {vidrio: VID, marco: MAR, nx: 2});
    });
    ventana('fondo', 0.8, 2.7, y + 0.85, y + 2.25, 31.73, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
    ventana('fondo', 15.0, 17.0, y + 0.85, y + 2.25, 31.73, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
    pano('fondo', 0.8, 2.7, y + 0.85, y + 2.25, 31.76, 'vidrio', VID);
    pano('fondo', 15.0, 17.0, y + 0.85, y + 2.25, 31.76, 'vidrio', VID);
  }

  // ---- Roof ----
  techo(0.2, 17.8, 2.2, 28.65, H + 0.03, 'concreto', 0x77736c);
  const P = H + 0.55;
  caja(0, 0.2, H, P, 1.8, 31.75, 'ladrillo', BR2);
  caja(17.8, 18, H, P, 1.8, 31.75, 'ladrillo', BR2);
  caja(0.2, 17.8, H, P, 2.2, 2.4, 'ladrillo', BR2);
  caja(3.5, 14.05, H, P, 28.65, 28.85, 'ladrillo', BR2);
  caja(3.3, 3.5, H, P, 28.85, 31.75, 'ladrillo', BR2);
  caja(14.05, 14.25, H, P, 28.85, 31.75, 'ladrillo', BR2);
  caja(0.2, 3.3, H, P, 31.55, 31.75, 'ladrillo', BR2);
  caja(14.25, 17.8, H, P, 31.55, 31.75, 'ladrillo', BR2);

  // stair and lift core
  caja(7, 11, H, 18.7, 12, 17.5, 'ladrillo', BR);
  caja(6.85, 11.15, 18.7, 18.9, 11.85, 17.65, 'concreto', LOSA);
  ventana('frente', 8.2, 9.8, H + 0.9, H + 1.8, 12, {vidrio: VID, marco: MAR, nx: 2});
  pano('fondo', 8.5, 9.5, H + 0.05, H + 2.05, 17.52, 'metal', OSC);
  // skylight and roof vents
  caja(7.5, 10.5, H, H + 0.35, 20.5, 23.5, 'concreto', LOSA);
  techo(7.65, 10.35, 20.65, 23.35, H + 0.38, 'vidrio', VID);
  for (const x of [3, 14.5]) {
    caja(x, x + 0.7, H, H + 1.1, 9, 9.7, 'ladrillo', BR2);
    caja(x, x + 0.7, H, H + 1.1, 22, 22.7, 'ladrillo', BR2);
  }
}
