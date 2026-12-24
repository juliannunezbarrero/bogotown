export const medidas = { ancho: 28.1, fondo: 20.1, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x8f8b80, BANDA = 0xb4afa3, LOSA = 0x9d988c, BLANCO = 0xe4e4df;
  const VID = 0x8fa3a8, VIDOSC = 0x3b464b, MARCO = 0x55544f, OSC = 0x3a3b3b;
  const H = 3.0, T = 21.2, XR = 27.85, ZB = 16.1, ZB2 = 20.0;

  // ---------- Main volumes ----------
  caja(4.2, XR, 0, T, 0, ZB, 'concreto', MURO);
  caja(20.85, XR, 0, T, ZB, ZB2, 'concreto', MURO);
  // Blank front wall runs on to the corner and closes the terraces
  caja(2.15, 4.2, 0, T, 0, 0.5, 'concreto', MURO);
  // Glazed bay facing the avenue, over a recessed ground floor
  caja(0.4, 4.2, 2.65, T, 9, ZB, 'concreto', MURO);
  caja(1.5, 4.2, 0, 2.65, 9, ZB, 'concreto', MURO);

  // ---------- Avenue side: bands, glazing and terraces ----------
  for (let k = 1; k <= 6; k++) {
    const y = k * H, b = y - 0.35, t = y + 0.75;
    // glazed bay
    caja(0.2, 0.4, b, t, 9, ZB, 'liso', BANDA);
    ventana('izq', 9.15, 15.95, t, y + 2.6, 0.4, {vidrio: VID, marco: MARCO, nx: 6, ny: 1});
    // terrace slabs following the stepped lot
    caja(0.2, 4.2, b, y, 4.5, 9, 'liso', LOSA);
    caja(2.15, 4.2, b, y, 0.5, 4.5, 'liso', LOSA);
    // solid parapets
    caja(0.2, 0.36, y, t, 4.5, 9, 'liso', BANDA);
    caja(0.36, 2.15, y, t, 4.5, 4.66, 'liso', BANDA);
    caja(2.15, 2.31, y, t, 0.5, 4.66, 'liso', BANDA);
    // light fascia over slab edges
    pano('izq', 4.5, 9, b, y, 0.19, 'liso', BANDA);
    pano('frente', 0.2, 2.15, b, y, 4.49, 'liso', BANDA);
    pano('izq', 0.5, 4.5, b, y, 2.14, 'liso', BANDA);
    // white metal rails
    baranda('izq', 4.55, 8.95, t, 0.28, {alto: 0.32, color: BLANCO, cada: 0.9});
    baranda('frente', 0.3, 2.15, t, 4.58, {alto: 0.32, color: BLANCO, cada: 0.9});
    baranda('izq', 0.55, 4.5, t, 2.23, {alto: 0.32, color: BLANCO, cada: 0.9});
    // recessed sliding doors
    ventana('izq', 0.8, 4.3, y + 0.05, y + 2.45, 4.2, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', 4.8, 8.7, y + 0.05, y + 2.45, 4.2, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  }

  // Roof slab over the terraces and top fascia
  caja(0.2, 4.2, 20.65, T, 4.5, 9, 'liso', BANDA);
  caja(2.15, 4.2, 20.65, T, 0.5, 4.5, 'liso', BANDA);
  caja(0.2, 0.4, 20.65, T, 9, ZB, 'liso', BANDA);

  // ---------- Ground floor, avenue side ----------
  // white grille entrance under the terraces
  pano('izq', 5.2, 7.6, 0, 2.45, 4.17, 'vidrio', VIDOSC);
  for (let i = 0; i <= 8; i++) {
    const z = 5.2 + i * 0.29;
    caja(4.08, 4.2, 0, 2.45, z, z + 0.07, 'metal', BLANCO);
  }
  for (const y of [0.05, 0.85, 1.65, 2.4])
    caja(4.07, 4.2, y, y + 0.08, 5.2, 7.6, 'metal', BLANCO);
  ventana('izq', 1.2, 4.2, 0.8, 2.3, 4.2, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 9.6, 12.4, 0.7, 2.35, 1.5, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 12.9, 15.7, 0.7, 2.35, 1.5, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  // supports at the outer edge of the terraces
  caja(0.45, 0.8, 0, 2.65, 8.6, 9, 'concreto', MURO);
  caja(0.45, 0.8, 0, 2.65, 4.7, 5.05, 'concreto', MURO);

  // ---------- Front: blank near the avenue, windows farther along ----------
  for (let k = 1; k <= 6; k++) {
    rejilla(14.5, 27.3, k * H + 0.85, k * H + 2.45, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.55, margenY: 0});
  }
  ventana('frente', 15.05, 17.15, 0.85, 2.4, 0, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 18.25, 20.35, 0.85, 2.4, 0, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  // garage door
  caja(21.8, 26.6, 0, 2.55, -0.06, 0, 'metal', OSC);
  for (let i = 1; i < 8; i++)
    caja(21.8, 26.6, i * 0.31, i * 0.31 + 0.04, -0.1, -0.06, 'metal', 0x5a5a57);

  // ---------- Back ----------
  for (let k = 0; k <= 6; k++) {
    const y0 = k * H + 0.9, y1 = k * H + 2.4;
    rejilla(4.6, 20.4, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
    rejilla(21.1, 27.6, y0, y1, 2, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }

  // ---------- Right side: party wall with small service windows ----------
  for (let k = 1; k <= 6; k++) {
    ventana('der', 8.2, 9.4, k * H + 1.2, k * H + 2.3, XR, {vidrio: VIDOSC, marco: MARCO});
    ventana('der', 11.2, 12.4, k * H + 1.2, k * H + 2.3, XR, {vidrio: VIDOSC, marco: MARCO});
  }

  // ---------- Roof ----------
  techo(4.2, XR, 0.2, ZB, T + 0.02, 'concreto', 0x77756e);
  const P = T + 0.4;
  caja(2.15, XR, T, P, 0, 0.2, 'concreto', MURO);
  caja(XR - 0.2, XR, T, P, 0.2, ZB2, 'concreto', MURO);
  caja(20.85, XR - 0.2, T, P, ZB2 - 0.2, ZB2, 'concreto', MURO);
  caja(20.85, 21.05, T, P, ZB, ZB2 - 0.2, 'concreto', MURO);
  caja(0.2, 21.05, T, P, ZB - 0.2, ZB, 'concreto', MURO);
  caja(0.2, 0.4, T, P, 4.5, ZB - 0.2, 'liso', BANDA);
  caja(0.4, 2.15, T, P, 4.5, 4.7, 'liso', BANDA);
  caja(2.15, 2.35, T, P, 0.2, 4.7, 'liso', BANDA);
  baranda('izq', 4.6, 16, P, 0.3, {alto: 0.65, color: 0x777a7a, cada: 0.6});
  baranda('frente', 0.3, 2.2, P, 4.6, {alto: 0.65, color: 0x777a7a, cada: 0.6});
  baranda('izq', 0.1, 4.6, P, 2.25, {alto: 0.65, color: 0x777a7a, cada: 0.6});
  baranda('frente', 2.25, 6, P, 0.1, {alto: 0.65, color: 0x777a7a, cada: 0.6});

  // Glazed rooftop room
  caja(6, 17, T, 23.6, 1.2, 9.5, 'liso', 0x6e706d);
  ventana('frente', 6.15, 16.85, T + 0.4, 23.4, 1.2, {vidrio: VIDOSC, marco: OSC, nx: 9, ny: 2});
  ventana('izq', 1.35, 9.35, T + 0.4, 23.4, 6, {vidrio: VIDOSC, marco: OSC, nx: 7, ny: 2});
  caja(5.7, 17.3, 23.6, 23.78, 0.9, 9.8, 'metal', 0x5d605f);
  // Metal pergola in front of the room
  for (const z of [1.2, 4.6, 8])
    caja(3.4, 3.52, T, 23.3, z, z + 0.12, 'metal', OSC);
  caja(3.4, 3.52, 23.3, 23.42, 1.2, 8.12, 'metal', OSC);
  for (let i = 0; i < 9; i++) {
    const z = 1.2 + i * 0.85;
    caja(3.4, 6, 23.3, 23.42, z, z + 0.1, 'metal', OSC);
  }
  // Lift and stair core
  caja(11, 16, T, 24.6, 9.8, 14, 'concreto', MURO);
  pano('fondo', 12.8, 13.8, T + 0.05, 23.3, 14.02, 'metal', 0x666965);
  // Roof equipment
  caja(20, 22.2, T, 22.6, 6, 8, 'metal', 0x9a9d9b);
  caja(23.5, 25, T, 22.3, 10, 12, 'metal', 0x9a9d9b);
}
