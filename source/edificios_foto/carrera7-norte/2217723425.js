export const medidas = { ancho: 6.0, fondo: 20.6, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4644a, CREMA = 0xd6cdbb, BLANCO = 0xe4e1d8, CONC = 0xa39c90;
  const VID = 0x4a5a66, MARCO = 0xe2e2de, OSC = 0x3b3d40, LOSA = 0x8d8a84;
  const PB = 3.0, H = 2.7, N = 3, V = -0.5;
  const Y = PB + H * N;      // front roof slab
  const YR = PB + H * 2;     // lower rear wing

  // ---------- Main volumes ----------
  caja(0, 6, 0, PB, 0, 6.1, 'liso', BLANCO);
  caja(0, 6, PB, Y, 0, 6.1, 'ladrillo', LAD);
  caja(0, 6, PB, Y, V, 0, 'ladrillo', LAD);
  caja(0, 2.1, 0, YR, 6.1, 20.5, 'ladrillo', LAD);

  // ---------- Oblique rear walls following the lot ----------
  const borde = [[6, 6.1], [3.8, 6.7], [2.5, 8.3], [2.1, 10.2], [3.0, 20.6], [2.1, 20.5]];
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], YR, b[1]], [a[0], YR, a[1]], 'ladrillo', LAD);
  }
  const tapa = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', LOSA);
  tapa([2.1, 6.1], [6, 6.1], [3.8, 6.7], [2.1, 6.7]);
  tapa([2.1, 6.7], [3.8, 6.7], [2.5, 8.3], [2.1, 8.3]);
  tapa([2.1, 8.3], [2.5, 8.3], [2.1, 10.2], [2.1, 9.2]);
  tapa([2.1, 10.2], [3.0, 20.6], [2.1, 20.5], [2.1, 15]);
  techo(0.15, 2.1, 6.1, 20.35, YR + 0.01, 'concreto', LOSA);

  // ---------- Main facade: upper floors ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    caja(0, 6, y - 0.12, y + 0.14, V - 0.08, V, 'concreto', CREMA);
    // plastered central pier between the two window bays
    caja(2.8, 3.2, y + 0.14, y + H - 0.12, V - 0.05, V, 'liso', CREMA);
    for (const a of [0.55, 3.45]) {
      ventana('frente', a, a + 2.0, y + 0.95, y + 2.3, V, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      caja(a - 0.1, a + 2.1, y + 0.82, y + 0.92, V - 0.12, V, 'concreto', CREMA);
      caja(a - 0.1, a + 2.1, y + 2.34, y + 2.46, V - 0.07, V, 'concreto', CREMA);
    }
  }

  // ---------- Ground floor ----------
  caja(0, 6, 0, 0.3, -0.05, 0, 'concreto', CONC);
  // roller shutter
  caja(0.4, 3.2, 0.05, 2.35, -0.07, 0, 'metal', 0x8b9094);
  for (let i = 0; i < 9; i++) {
    const y = 0.25 + i * 0.23;
    caja(0.42, 3.18, y, y + 0.035, -0.1, -0.07, 'metal', 0x6e7377);
  }
  caja(0.3, 3.3, 2.35, 2.5, -0.12, 0, 'metal', OSC);
  // entrance door with glazed light
  caja(3.6, 4.5, 0.05, 2.15, -0.08, 0, 'metal', 0x5a3a2e);
  pano('frente', 3.72, 4.38, 1.15, 2.0, -0.09, 'vidrio', VID);
  ventana('frente', 3.6, 4.5, 2.2, 2.55, 0, {vidrio: VID, marco: OSC});
  ventana('frente', 4.75, 5.7, 0.95, 2.3, 0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  for (let i = 0; i < 6; i++) {
    const x = 4.82 + i * 0.155;
    caja(x, x + 0.025, 0.93, 2.32, -0.09, 0, 'metal', OSC);
  }
  // plain fascia over the shop
  caja(0.3, 5.7, 2.6, 2.86, -0.1, 0, 'liso', 0xa8322c);

  // ---------- Right side: exposed party wall with slab bands ----------
  for (let f = 0; f <= N; f++) {
    const y = PB + f * H;
    pano('der', V, 6.1, y - 0.12, y + 0.12, 5.995 + 0.005, 'concreto', CONC);
  }
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    ventana('der', 3.7, 4.7, y + 1.2, y + 2.2, 5.94, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2, ny: 1});
    pano('der', 3.77, 4.63, y + 1.27, y + 2.13, 6.0, 'vidrio', VID);
  }

  // ---------- Back of the front block, above the rear wing ----------
  ventana('fondo', 3.4, 5.0, YR + 0.95, YR + 2.2, 6.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.8, 1.65, YR, YR + 2.1, 6.1, 6.16, 'metal', OSC);
  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    const y = f === 0 ? 0 : PB + (f - 1) * H;
    ventana('fondo', 0.5, 1.7, y + 1.0, y + 2.2, 20.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- Roofs and parapets ----------
  techo(0.15, 5.85, V + 0.15, 5.95, Y + 0.01, 'concreto', LOSA);
  const P = Y + 0.85;
  caja(0, 6, Y, P, V, V + 0.15, 'ladrillo', LAD);
  caja(0, 0.15, Y, P, V + 0.15, 6.1, 'ladrillo', LAD);
  caja(5.85, 6, Y, P, V + 0.15, 6.1, 'ladrillo', LAD);
  caja(0.15, 5.85, Y, P, 5.95, 6.1, 'ladrillo', LAD);
  caja(0, 6, P, P + 0.1, V - 0.08, V + 0.18, 'concreto', CREMA);
  caja(0, 0.18, P, P + 0.1, V + 0.18, 6.1, 'concreto', CREMA);
  caja(5.82, 6, P, P + 0.1, V + 0.18, 6.1, 'concreto', CREMA);
  caja(0.18, 5.82, P, P + 0.1, 5.92, 6.1, 'concreto', CREMA);
  // rear wing parapet
  caja(0, 0.15, YR, YR + 0.6, 6.1, 20.5, 'ladrillo', LAD);
  caja(0.15, 2.1, YR, YR + 0.6, 20.35, 20.5, 'ladrillo', LAD);
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [b[0], YR + 0.6, b[1]], [a[0], YR + 0.6, a[1]], 'ladrillo', LAD);
  }

  // stair bulkhead and water tank
  caja(0.15, 2.5, Y, Y + 2.2, 3.4, 5.95, 'ladrillo', LAD);
  caja(0.15, 2.6, Y + 2.2, Y + 2.32, 3.3, 5.95, 'concreto', CONC);
  caja(1.0, 1.85, Y, Y + 2.0, 3.35, 3.4, 'metal', OSC);
  caja(0.7, 1.7, Y + 2.32, Y + 2.7, 4.2, 5.2, 'liso', 0x2f3236);
  caja(3.6, 4.8, Y, Y + 0.3, 4.2, 5.4, 'concreto', CONC);
  caja(3.7, 4.7, Y + 0.3, Y + 1.4, 4.3, 5.3, 'liso', 0x2f3236);
}
