export const medidas = { ancho: 20.1, fondo: 16.9, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3262d, ROJO_OSC = 0x8f2027, BLANCO = 0xe6e6e2, MURO = 0xb9b4a9;
  const VID = 0x5f6a68, MARCO = 0x9a9f9e, OSC = 0x2c2a29, GRIS = 0x8d9092;
  const W = 20.1, B = 16.8, F = 0.35;

  // ---------- main volumes ----------
  caja(4.7, W, 0, 6.4, F, B, 'concreto', MURO);
  caja(0, 4.7, 0, 6.4, 2.5, B, 'concreto', MURO);
  caja(0, 4.7, 2.8, 6.4, F, 2.5, 'liso', BLANCO);

  // ---------- parapets ----------
  caja(0, 0.25, 6.4, 7.15, 0.3, B, 'concreto', MURO);
  caja(W - 0.25, W, 6.4, 7.15, 0.3, B, 'concreto', MURO);
  caja(0.25, W - 0.25, 6.4, 7.15, B - 0.25, B, 'concreto', MURO);

  // ---------- low metal roof behind the parapet ----------
  inclinado(0.25, W - 0.25, 6.42, 0.35, 6.95, 8.5, 'metal', 0x9a9d9c);
  inclinado(0.25, W - 0.25, 6.95, 8.5, 6.42, B - 0.25, 'metal', 0x9a9d9c);
  caja(0.25, W - 0.25, 6.85, 7.0, 8.35, 8.65, 'metal', 0x85898a);
  for (let i = 0; i < 4; i++) {
    const x = 2.6 + i * 4.6;
    inclinado(x, x + 1.1, 6.56, 2.0, 6.93, 7.6, 'liso', 0xd3dad8);
    inclinado(x, x + 1.1, 6.94, 9.2, 6.57, 14.8, 'liso', 0xd3dad8);
  }
  caja(15.6, 17.0, 6.4, 7.2, 12.2, 13.3, 'metal', 0xbfc2c0);
  caja(17.5, 18.6, 6.4, 7.15, 12.2, 13.3, 'metal', 0xb3b6b4);

  // ---------- continuous red fascia ----------
  caja(0, W, 6.4, 7.2, -1.4, F, 'liso', ROJO);
  caja(0, W, 7.17, 7.25, -1.44, F, 'metal', ROJO_OSC);
  caja(0, W, 6.36, 6.44, -1.43, -1.33, 'liso', ROJO_OSC);

  // ---------- projecting billboard box ----------
  caja(0.06, 4.7, 2.8, 6.4, -1.3, F, 'liso', BLANCO);
  caja(0.3, 4.62, 3.5, 6.33, -1.35, -1.3, 'liso', 0xbfd3da);
  // soft background bands of the print
  pano('frente', 0.34, 4.58, 3.54, 4.1, -1.36, 'liso', 0xaec6cf);
  pano('frente', 0.34, 4.58, 5.75, 6.29, -1.36, 'liso', 0xcddde2);
  // printed figures: two shoppers and a trolley
  const q = (a, b, c, d, col, z) => cuad(
    [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const disco = (cx, cy, r, col, z) => {
    const k = r * 0.42;
    q([cx - r, cy - k], [cx + r, cy - k], [cx + r, cy + k], [cx - r, cy + k], col, z);
    q([cx - r, cy + k], [cx + r, cy + k], [cx + k, cy + r], [cx - k, cy + r], col, z);
    q([cx - k, cy - r], [cx + k, cy - r], [cx + r, cy - k], [cx - r, cy - k], col, z);
  };
  const Z1 = -1.37, Z2 = -1.38;
  q([0.72, 5.1], [1.15, 5.05], [1.3, 5.75], [0.92, 5.8], 0xc2303a, Z1);
  q([0.5, 4.3], [0.7, 4.25], [1.12, 5.08], [0.75, 5.1], 0x39547c, Z1);
  q([0.88, 4.2], [1.08, 4.2], [1.15, 5.06], [0.88, 5.08], 0x2f486e, Z1);
  disco(1.16, 5.94, 0.15, 0x6b4634, Z1);
  q([1.32, 5.1], [1.78, 5.1], [1.82, 5.88], [1.4, 5.88], 0x4a7fae, Z1);
  q([1.3, 4.35], [1.5, 4.35], [1.6, 5.12], [1.34, 5.12], 0x2e4468, Z1);
  q([1.6, 4.35], [1.78, 4.35], [1.78, 5.12], [1.56, 5.12], 0x2e4468, Z1);
  disco(1.62, 6.04, 0.15, 0x5b3b2c, Z1);
  q([1.45, 4.5], [2.3, 4.55], [2.5, 5.12], [1.35, 5.1], 0x6f93ad, Z2);
  q([1.4, 4.28], [2.3, 4.28], [2.3, 4.34], [1.4, 4.34], 0x4d6b83, Z2);
  disco(1.55, 4.17, 0.09, 0x33424e, Z2);
  disco(2.18, 4.17, 0.09, 0x33424e, Z2);
  // printed lettering
  aviso('frente', 3.1, 3.95, 5.45, 6.22, -1.38, 'D1', {fondo: 0xd3222c, tinta: 0xffffff});
  aviso('frente', 2.62, 4.45, 4.55, 5.38, -1.37, 'lovers', {fondo: 0xbfd3da, tinta: 0xcf2430});
  for (let i = 0; i < 5; i++) disco(2.98 + i * 0.29, 4.3, 0.1, 0x2b3338, -1.37);
  aviso('frente', 2.7, 4.4, 3.72, 4.05, -1.37, 'www.d1.com.co', {fondo: 0xaec6cf, tinta: 0x20282c});
  // red shields on both sides of the box
  aviso('der', -1.2, -0.38, 4.7, 5.9, 4.73, 'D1', {fondo: 0xc9252e, tinta: 0xffffff});
  cuad([4.73, 4.7, -1.2], [4.73, 4.7, -0.38], [4.73, 4.45, -0.79], [4.73, 4.45, -0.79], 'liso', 0xc9252e);
  aviso('izq', -1.2, 0.2, 4.7, 5.9, 0.03, 'PRECIOS BAJOS', {fondo: 0xc9252e, tinta: 0xffffff});
  cuad([0.03, 4.7, -1.2], [0.03, 4.7, 0.2], [0.03, 4.4, -0.5], [0.03, 4.4, -0.5], 'liso', 0xc9252e);

  // ---------- recessed entrance under the box ----------
  caja(0.06, 0.36, 0, 2.8, -1.25, 2.5, 'liso', BLANCO);
  caja(3.25, 4.7, 0, 2.8, -1.2, 2.5, 'liso', BLANCO);
  ventana('frente', 3.5, 4.6, 0.15, 2.7, -1.2, {vidrio: 0xa9bab5, marco: 0xd9dcd8, nx: 1, ny: 2});
  pano('frente', 0.36, 3.25, 0, 2.8, 2.47, 'liso', OSC);
  ventana('frente', 0.5, 1.75, 1.0, 2.4, 2.45, {vidrio: 0x4b5351, marco: 0x77736c, nx: 2, ny: 1});
  ventana('frente', 1.95, 3.1, 0.05, 2.4, 2.45, {vidrio: 0x414947, marco: 0x77736c, nx: 2, ny: 1});
  caja(0.36, 3.25, 2.55, 2.8, -1.2, -1.05, 'metal', 0x4a4745);
  for (let i = 0; i < 3; i++) caja(0.7 + i * 0.85, 1.2 + i * 0.85, 2.74, 2.8, 0.4, 0.55, 'liso', 0xf3f0df);

  // ---------- red portal around the shopfront ----------
  caja(4.7, 5.5, 0, 6.4, -0.3, F, 'liso', ROJO);
  caja(19.3, W, 0, 6.4, -0.3, F, 'liso', ROJO);
  caja(5.5, 19.3, 5.45, 6.4, -0.05, F, 'liso', ROJO);
  caja(5.5, 19.3, 5.39, 5.47, -0.08, F, 'metal', ROJO_OSC);

  // ---------- white plinth, interrupted by the doors ----------
  caja(5.5, 10.4, 0, 0.7, 0.05, F, 'liso', BLANCO);
  caja(12.7, 19.3, 0, 0.7, 0.05, F, 'liso', BLANCO);
  caja(5.5, 10.4, 0.68, 0.75, 0.0, F, 'metal', 0xc8cac8);
  caja(12.7, 19.3, 0.68, 0.75, 0.0, F, 'metal', 0xc8cac8);

  // ---------- tall glazing ----------
  const vidriera = (a, b, n) => {
    rejilla(a, b, 0.75, 5.4, n, 1, (x0, x1) => {
      ventana('frente', x0, x1, 0.75, 2.75, F - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
      ventana('frente', x0, x1, 2.75, 5.4, F - 0.02, {vidrio: 0x6b7371, marco: MARCO, grosor: 0.04, saliente: 0.05});
    }, {margenX: 0, margenY: 0});
  };
  vidriera(5.5, 10.4, 3);
  vidriera(12.7, 19.3, 4);
  // slim structural posts
  for (const x of [7.13, 8.77, 14.35, 16.0, 17.65])
    caja(x - 0.05, x + 0.05, 0.7, 5.45, 0.18, F, 'metal', 0x7f8584);
  // pale vinyl strips low on the glass
  pano('frente', 8.9, 10.3, 0.85, 2.65, 0.3, 'vidrio', 0x7f9c8d);

  // ---------- glazed entrance ----------
  ventana('frente', 10.4, 12.7, 2.75, 5.4, F - 0.02, {vidrio: 0x6b7371, marco: MARCO, nx: 2, ny: 1});
  caja(10.4, 10.55, 0, 2.75, 0.05, F, 'metal', BLANCO);
  caja(12.55, 12.7, 0, 2.75, 0.05, F, 'metal', BLANCO);
  caja(10.4, 12.7, 2.55, 2.78, 0.0, F, 'metal', BLANCO);
  ventana('frente', 10.55, 11.55, 0.03, 2.55, F - 0.04, {vidrio: 0x7d8b88, marco: 0xeeeeea, grosor: 0.09});
  ventana('frente', 11.55, 12.55, 0.03, 2.55, F - 0.04, {vidrio: 0x7d8b88, marco: 0xeeeeea, grosor: 0.09});
  disco(11.05, 1.55, 0.25, 0x79b843, 0.27);
  disco(12.05, 1.55, 0.25, 0x79b843, 0.27);

  // ---------- D1 sign on its red panel above the door ----------
  caja(10.5, 12.5, 4.6, 6.4, -0.15, F, 'liso', ROJO);
  caja(10.75, 12.15, 4.8, 6.25, -0.27, -0.15, 'liso', 0xf0eeea);
  aviso('frente', 10.83, 12.07, 4.88, 6.17, -0.29, 'D1', {fondo: 0xd3222c, tinta: 0xffffff});

  // small fittings on the portal
  caja(4.95, 5.2, 2.3, 2.6, -0.36, -0.3, 'metal', 0xd8d8d4);
  caja(7.9, 8.15, 5.55, 5.75, -0.25, -0.05, 'metal', 0xdededa);
  caja(16.3, 16.55, 5.55, 5.75, -0.25, -0.05, 'metal', 0xdededa);

  // ---------- back facade: service door and high windows ----------
  rejilla(1.0, 15.0, 4.2, 5.4, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: 0x59625f, marco: GRIS, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  caja(16.2, 18.6, 0, 2.9, B, B + 0.05, 'metal', 0x74787a);
  for (let i = 1; i < 7; i++) caja(16.2, 18.6, i * 0.42, i * 0.42 + 0.04, B + 0.04, B + 0.08, 'metal', 0x5d6163);
  caja(0, W, 0, 0.35, B, B + 0.04, 'concreto', 0x8f8b83);
}
