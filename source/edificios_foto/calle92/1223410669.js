export const medidas = { ancho: 20.6, fondo: 49, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIZ = 0x625d59, CON = 0x8f8c88, CONL = 0xa19e99, BLA = 0xd3d0c8, LAD = 0xa9785a;
  const ROJO = 0xb3231f, NEG = 0x2b2523, VID = 0x7d8d98, VOS = 0x35434a, MAR = 0x4d4741, BRO = 0x6e6250;
  const N = 7, H = 2.9, B = 2.8, T = B + N * H; // T = underside of the penthouse slab
  const Y = T + 0.9;                            // terrace / penthouse floor

  // ---------- FRONT VOLUME ----------
  caja(0.3, 14.3, 0, B, 1.2, 12, 'ladrillo', PIZ);            // recessed ground floor
  caja(0.3, 10.4, B, Y, 1.9, 12, 'liso', BLA);                // core behind the balconies
  caja(10.4, 14.8, B, Y, 0, 12, 'ladrillo', PIZ);             // slate corner tower
  caja(0, 0.9, 2.2, 26.8, 0, 2.6, 'concreto', CONL);          // left concrete blade
  caja(10.34, 10.42, B, Y, -0.04, 0.1, 'metal', 0xb5b2ac);    // edge trim

  // Slate colour variation
  const tonos = [0x75604f, 0x4e5257, 0x806a55, 0x59504c, 0x6b6f72];
  for (let k = 0; k < 170; k++) {
    const x = 10.6 + ((k * 37) % 71) / 71 * 3.5;
    const y = 3 + ((k * 53) % 101) / 101 * 20.4;
    const libre = x + 0.6 < 11.6 || x > 13.9 || y + 0.2 < B + 3 * H + 0.9 || y > B + 5 * H + 0.1;
    if (libre) pano('frente', x, x + 0.55, y, y + 0.17, -0.012, 'ladrillo', tonos[k % 5]);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < 14; k++) {
    const z = 0.3 + ((k * 29 + i * 17) % 47) / 47 * 10.9;
    const y = B + i * H + 0.08 + ((k * 7 + i * 3) % 5) * 0.17;
    pano('der', z, z + 0.6, y, y + 0.17, 14.812, 'ladrillo', tonos[(k + i) % 5]);
  }

  // Balcony floors
  for (let i = 0; i < N; i++) {
    const b = B + i * H, f = b + 0.95, t = b + H;
    caja(0.9, 10.4, b, f, 0, 1.9, 'concreto', CON);
    pano('frente', 0.9, 10.4, f - 0.05, f, -0.01, 'metal', 0xbab7b0);
    // deep loggia at the left
    ventana('frente', 0.95, 3.6, f, t - 0.05, 1.9, {vidrio: VOS, marco: MAR, nx: 3, ny: 1});
    // glazed bay brought forward
    caja(3.7, 10.4, f, t, 0.6, 1.9, 'liso', MAR);
    ventana('frente', 3.72, 7.2, f, t - 0.04, 0.6, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    ventana('frente', 7.4, 10.3, f, t - 0.04, 0.6, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    pano('izq', 0.68, 1.82, f + 0.06, t - 0.08, 3.685, 'vidrio', VID);
    // horizontal-bar railing
    for (let r = 0; r < 5; r++) {
      const y = f + 0.12 + r * 0.14;
      caja(0.9, 10.4, y, y + 0.04, 0.06, 0.1, 'metal', NEG);
    }
    caja(0.9, 10.4, f + 0.82, f + 0.88, 0.03, 0.12, 'metal', 0x5a5552);
    for (let q = 0; q <= 8; q++) {
      const x = 0.92 + q * 1.177;
      caja(x, x + 0.05, f, f + 0.84, 0.08, 0.13, 'metal', NEG);
    }
    // side windows: three per floor
    for (const z of [1.45, 4.75, 8.15])
      ventana('der', z, z + 1.75, b + 1.1, b + 2.75, 14.8, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    // left side: small openings on a pale wall
    ventana('izq', 5.2, 6.5, b + 1.3, b + 2.5, 0.3, {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 9.3, 10.1, b + 1.5, b + 2.5, 0.3, {vidrio: VOS, marco: MAR});
  }
  // the only two windows on the slate front
  for (const i of [3, 4]) {
    const b = B + i * H;
    ventana('frente', 11.75, 13.8, b + 1.05, b + 2.75, 0, {vidrio: 0x9aa7ad, marco: 0x5b5650, grosor: 0.09});
    caja(12.2, 12.25, b + 1.1, b + 2.7, -0.07, 0, 'metal', 0x5b5650);
    caja(11.8, 13.75, b + 2.36, b + 2.41, -0.07, 0, 'metal', 0x5b5650);
  }

  // ---------- GROUND FLOOR ----------
  caja(1.1, 4.4, 0, 0.2, 1.08, 1.2, 'liso', BRO);
  ventana('frente', 1.1, 4.4, 0.2, 2.1, 1.2, {vidrio: 0x4b6764, marco: BRO, nx: 1, ny: 3, grosor: 0.1});
  ventana('frente', 1.1, 4.4, 2.1, 2.75, 1.2, {vidrio: 0x20272a, marco: BRO, nx: 3, ny: 1});
  caja(4.4, 5.25, 0, B, 1.0, 1.2, 'liso', ROJO);
  ventana('frente', 5.25, 6.45, 0, 2.7, 1.2, {vidrio: 0x4b6764, marco: BRO, nx: 1, ny: 4, grosor: 0.13});
  caja(7.05, 7.75, 0, B, 0.95, 1.2, 'ladrillo', 0x6e6052);
  aviso('frente', 7.1, 7.7, 1.85, 2.25, 0.93, 'TORRE LA GAZZETTA', {fondo: 0xa58f68, tinta: 0x3b3022});
  ventana('frente', 7.8, 9.9, 0.3, 2.1, 1.2, {vidrio: 0x3c5254, marco: BRO, nx: 1, ny: 2});
  ventana('frente', 7.8, 9.9, 2.1, 2.75, 1.2, {vidrio: 0x20272a, marco: BRO});
  ventana('frente', 9.9, 14.2, 2.1, 2.75, 1.2, {vidrio: 0x59666a, marco: BRO, nx: 3, ny: 1});
  for (let k = 0; k < 4; k++)
    ventana('der', 1.6 + k * 2.6, 3.8 + k * 2.6, 1.95, 2.7, 14.3, {vidrio: 0x46535a, marco: BRO, nx: 2, ny: 1});

  // Steel and red corner sculpture
  caja(13.75, 14.1, 0, 7.2, -0.5, 0.02, 'metal', 0x352522);
  caja(14.1, 14.45, 0, 7.6, -0.65, 0.02, 'metal', 0x41302c);
  caja(14.45, 14.6, 0, 7.0, -0.4, 0.02, 'metal', 0x6d6a69);
  caja(14.0, 14.3, 7.2, 8.6, -0.45, 0.02, 'liso', ROJO);
  caja(13.4, 14.75, 3.55, 3.8, -0.72, 0.02, 'liso', ROJO);
  caja(13.4, 14.2, 3.05, 3.3, -0.72, 0.02, 'liso', ROJO);
  caja(14.12, 14.38, 0.8, 1.1, -0.72, -0.6, 'liso', ROJO);
  // building continues to the ground behind the sculpture
  caja(13.75, 14.3, 0, 0.12, -0.5, 1.2, 'concreto', CON);

  // ---------- PENTHOUSE AND CROWN ----------
  caja(0.9, 10.4, T, Y, 0, 1.9, 'concreto', CON);
  techo(0.9, 14.8, 0, 12, Y + 0.01, 'concreto', 0x8a8580);
  caja(0.3, 14.3, Y, 26.6, 2.6, 12, 'liso', 0x77736e);
  ventana('frente', 1.1, 8.3, Y + 0.05, 26.3, 2.6, {vidrio: VOS, marco: MAR, nx: 5, ny: 1});
  ventana('frente', 10.3, 14.2, Y + 0.05, 26.3, 2.6, {vidrio: VOS, marco: MAR, nx: 3, ny: 1});
  ventana('der', 2.9, 7.2, Y + 0.3, 26.3, 14.3, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('der', 7.5, 11.8, Y + 0.3, 26.3, 14.3, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('izq', 5, 7, Y + 0.9, 26.1, 0.3, {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
  baranda('frente', 0.9, 14.75, Y, 0.08, {alto: 0.95, vidrio: 0x9fb9b8, color: 0x8d9290});
  baranda('der', 0.1, 11.9, Y, 14.72, {alto: 0.95, vidrio: 0x9fb9b8, color: 0x8d9290});
  caja(0.9, 14.7, 26.25, 26.8, 0, 0.45, 'concreto', CON);
  caja(14.35, 14.7, 26.25, 26.8, 0.45, 2.7, 'concreto', CON);
  caja(14.45, 14.65, Y, 26.25, 0.15, 0.35, 'metal', MAR);
  for (let k = 0; k < 9; k++) {
    const x = 1.8 + k * 1.45;
    caja(x, x + 0.16, 26.35, 26.7, 0.45, 2.6, 'concreto', 0xb0aca4);
  }
  caja(8.4, 10.2, Y, 28, 1.3, 3.6, 'liso', ROJO);
  caja(0.2, 14.4, 26.6, 26.8, 2.6, 12, 'concreto', CON);
  techo(0.4, 14.2, 2.8, 11.9, 26.81, 'concreto', 0x7d7974);
  caja(2, 4.4, 26.8, 27.9, 7, 10, 'ladrillo', LAD);

  // ---------- MIDDLE, RECESSED BALCONIES ----------
  caja(1.9, 13.2, 0, 25.4, 12, 17.5, 'liso', BLA);
  pano('der', 12, 17.5, 0, 25.4, 13.21, 'ladrillo', LAD);
  techo(1.9, 13.2, 12, 17.5, 25.41, 'concreto', 0x7d7974);
  for (let i = 0; i < N; i++) {
    const b = B + i * H;
    caja(13.2, 14.9, b, b + 0.5, 12, 17.5, 'concreto', CON);
    baranda('der', 12.05, 17.45, b + 0.5, 14.82, {alto: 0.95, color: NEG, cada: 0.35});
    ventana('der', 12.5, 17, b + 0.5, b + 2.75, 13.21, {vidrio: VOS, marco: MAR, nx: 4, ny: 1});
    ventana('izq', 14, 15.2, b + 1.3, b + 2.5, 1.9, {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
  }
  caja(13.2, 14.9, T, T + 0.5, 12, 17.5, 'concreto', CON);
  ventana('der', 13.4, 16, 0, 2.5, 13.21, {vidrio: VOS, marco: BRO, nx: 2, ny: 1});

  // ---------- REAR BRICK VOLUMES (stepped along the oblique lot) ----------
  const cuerpos = [[3.9, 16.6, 17.5, 32.5, 25], [5.7, 18.4, 32.5, 48.5, 24.4]];
  for (const [x0, x1, z0, z1, alto] of cuerpos) {
    caja(x0, x1 - 0.4, 0, B, z0, z1, 'ladrillo', PIZ);
    caja(x0, x1, B, alto, z0, z1, 'ladrillo', LAD);
    pano('izq', z0, z1, 0, alto, x0 - 0.01, 'liso', BLA);
    caja(x1 - 0.25, x1 + 0.06, alto, alto + 0.45, z0, z1, 'concreto', CON);
    caja(x0, x0 + 0.25, alto, alto + 0.45, z0, z1, 'concreto', CON);
    caja(x0 + 0.25, x1 - 0.25, alto, alto + 0.45, z0, z0 + 0.25, 'concreto', CON);
    caja(x0 + 0.25, x1 - 0.25, alto, alto + 0.45, z1 - 0.25, z1, 'concreto', CON);
    techo(x0, x1, z0, z1, alto + 0.01, 'concreto', 0x7d7974);
    for (let i = 0; i < N; i++) {
      const b = B + i * H;
      pano('der', z0, z1, b, b + 0.28, x1 + 0.012, 'concreto', CONL);
      ventana('der', z0 + 0.7, z0 + 5.1, b + 0.75, b + 2.75, x1, {vidrio: VID, marco: 0xc5c2ba, nx: 4, ny: 1});
      ventana('der', z0 + 5.8, z0 + 8.2, b + 0.95, b + 2.75, x1, {vidrio: VID, marco: 0xc5c2ba, nx: 2, ny: 1});
      ventana('der', z0 + 9.2, z0 + 13.8, b + 0.75, b + 2.75, x1, {vidrio: VID, marco: 0xc5c2ba, nx: 4, ny: 1});
      for (const dz of [2.5, 7, 11.5])
        ventana('izq', z0 + dz, z0 + dz + 1.3, b + 1.2, b + 2.5, x0 - 0.01, {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
    }
    for (let k = 0; k < 4; k++)
      ventana('der', z0 + 0.8 + k * 3.5, z0 + 3.5 + k * 3.5, 1.7, 2.6, x1 - 0.4, {vidrio: 0x46535a, marco: BRO, nx: 2, ny: 1});
  }

  // Back elevation
  for (let i = 0; i < N; i++) {
    const b = B + i * H;
    pano('fondo', 5.7, 18.4, b, b + 0.28, 48.512, 'concreto', CONL);
    rejilla(6.3, 17.8, b + 0.85, b + 2.7, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 48.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }
  ventana('fondo', 10.5, 13, 0, 2.4, 48.5, {vidrio: VOS, marco: BRO, nx: 2, ny: 1});

  // Rooftop machine room
  caja(8, 12, 25, 27.4, 20, 25, 'ladrillo', LAD);
  caja(7.9, 12.1, 27.4, 27.6, 19.9, 25.1, 'concreto', CON);
}
