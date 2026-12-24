export const medidas = { ancho: 12.4, fondo: 18.9, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, FASCIA = 0xd2d3d3, CREMA = 0xc9c3b3, OSCURO = 0x2f2825;
  const VID = 0x8f9596, NEGRO = 0x2b2b2d, TEJA = 0x77736c, LADR = 0x9a5a40;
  const X0 = 0.1, X1 = 12.3, ZB = 11.8;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.95, 1.0, ZB, 'liso', BLANCO);          // recessed ground floor
  caja(8.0, X1, 0, 2.95, 0.45, 1.0, 'liso', BLANCO);       // ground floor room, right
  caja(X0, 5.1, 2.95, 5.55, 0.6, ZB, 'liso', BLANCO);      // upper left, recessed bay
  caja(5.1, X1, 2.95, 5.55, 0, ZB, 'liso', BLANCO);        // upper right, projecting
  caja(X0, 0.4, 0, 5.55, 0, 1.0, 'liso', BLANCO);          // left side pier
  caja(0.4, 5.1, 2.85, 3.0, 0.1, 1.0, 'liso', BLANCO);     // soffit slab
  caja(5.1, 8.0, 2.83, 2.95, 0.05, 1.0, 'liso', 0x77746c); // lintel over entrance
  caja(5.65, 6.1, 0, 2.95, 0.1, 1.0, 'liso', BLANCO);      // white pillar
  // splayed jamb of the bay
  cuad([4.75, 2.95, 0.6], [5.1, 2.95, 0], [5.1, 5.55, 0], [4.75, 5.55, 0.6], 'liso', 0xcfcfcc);

  // rear wing following the lot
  caja(X0, 2.8, 0, 5.55, ZB, 14.25, 'liso', CREMA);
  caja(X0, 4.0, 0, 5.55, 14.25, 18.8, 'liso', CREMA);

  // ---------- deep fascia and roof ----------
  caja(X0, X1, 5.5, 6.1, -0.35, ZB, 'liso', FASCIA);
  caja(X0, X1, 6.1, 6.24, -0.4, 0.0, 'liso', NEGRO);
  caja(X0, 0.25, 6.1, 6.24, 0, ZB, 'liso', NEGRO);
  caja(X1 - 0.15, X1, 6.1, 6.24, 0, ZB, 'liso', NEGRO);
  caja(X0, X1, 6.1, 6.24, ZB - 0.15, ZB, 'liso', NEGRO);
  techo(0.25, X1 - 0.15, 0, ZB - 0.15, 6.12, 'concreto', TEJA);
  caja(X0, 2.8, 5.55, 5.7, ZB, 14.25, 'concreto', TEJA);
  caja(X0, 4.0, 5.55, 5.7, 14.25, 18.8, 'concreto', TEJA);

  // low fibre-cement roof at the rear right
  caja(7.0, 12.0, 6.1, 6.6, 5.5, 10.5, 'liso', 0xb5b2a8);
  inclinado(6.9, 12.1, 6.6, 5.3, 6.85, 8.0, 'concreto', 0x99978f);
  inclinado(6.9, 12.1, 6.85, 8.0, 6.6, 10.7, 'concreto', 0x99978f);
  for (const x of [7.0, 12.0])
    cuad([x, 6.58, 5.5], [x, 6.58, 10.5], [x, 6.84, 8.0], [x, 6.84, 8.0], 'liso', 0xb5b2a8);

  // brick chimneys
  caja(3.5, 4.5, 6.1, 6.7, 3.4, 4.1, 'ladrillo', LADR);
  caja(3.42, 4.58, 6.7, 6.78, 3.32, 4.18, 'ladrillo', 0x84503b);
  caja(11.45, 12.1, 6.1, 6.68, 1.0, 1.7, 'ladrillo', LADR);
  caja(11.4, 12.15, 6.68, 6.76, 0.95, 1.75, 'ladrillo', 0x84503b);

  // ---------- upper floor windows ----------
  const W = (a, b, y0, y1, p, ny) =>
    ventana('frente', a, b, y0, y1, p, {vidrio: VID, marco: OSCURO, grosor: 0.06, saliente: 0.06, nx: 1, ny});

  // left bay
  W(0.65, 1.15, 4.0, 5.3, 0.6, 2);
  W(1.15, 2.55, 4.0, 5.3, 0.6, 1);
  W(2.55, 4.05, 4.0, 5.3, 0.6, 1);
  W(4.05, 4.65, 4.0, 5.3, 0.6, 2);
  // small window
  ventana('frente', 5.8, 6.65, 4.7, 5.3, 0, {vidrio: 0x54585a, marco: OSCURO, grosor: 0.08, nx: 2, ny: 1});
  // right window
  W(7.6, 8.15, 4.0, 5.3, 0, 2);
  W(8.15, 9.2, 4.0, 5.3, 0, 1);
  W(9.2, 10.25, 4.0, 5.3, 0, 1);
  W(10.25, 11.35, 4.0, 5.3, 0, 2);
  for (let i = 1; i < 6; i++) {                             // bars on the opening leaf
    const x = 10.25 + i * 1.1 / 6;
    caja(x - 0.012, x + 0.012, 4.05, 5.25, -0.05, 0, 'metal', OSCURO);
  }
  caja(7.5, 11.45, 3.9, 4.0, -0.1, 0, 'liso', 0x4a423c);

  // open casements
  const hoja = (x, z) => {
    const dx = 0.38, dz = -0.42, y0 = 4.05, y1 = 5.25;
    const P = (t, y) => [x + dx * t, y, z + dz * t];
    const q = (t0, t1, a, b, m, c) => cuad(P(t0, a), P(t1, a), P(t1, b), P(t0, b), m, c);
    q(0.1, 0.9, y0 + 0.06, y1 - 0.06, 'vidrio', 0xa9b0b2);
    q(0, 0.1, y0, y1, 'metal', OSCURO);
    q(0.9, 1, y0, y1, 'metal', OSCURO);
    q(0.1, 0.9, y0, y0 + 0.06, 'metal', OSCURO);
    q(0.1, 0.9, y1 - 0.06, y1, 'metal', OSCURO);
  };
  hoja(4.65, 0.58);
  hoja(11.35, -0.01);

  // ---------- flower box ----------
  caja(0.4, 4.85, 3.0, 3.62, 0.25, 0.6, 'liso', 0xb9b2a4);
  caja(0.4, 4.85, 3.62, 3.78, 0.08, 0.6, 'liso', 0x4b443e);
  for (let i = 0; i < 24; i++) {
    const x = 0.75 + i * 0.16;
    const h = 0.12 + ((i * 7) % 5) * 0.03;
    const z = 0.16 + ((i * 3) % 4) * 0.04;
    caja(x, x + 0.16, 3.78, 3.78 + h, z, z + 0.16, 'liso', i % 2 ? 0x3f5a30 : 0x4d6a38);
    if (i > 5 && i % 5 !== 4)
      caja(x + 0.03, x + 0.12, 3.76 + h, 3.85 + h, z - 0.02, z + 0.08, 'liso', i % 3 ? 0xb3303a : 0xc9505a);
  }

  // ---------- ground floor ----------
  // garage doors: dark timber with white vertical slats
  caja(0.6, 5.55, 0, 2.7, 0.94, 1.0, 'liso', 0x3d2923);
  for (let i = 0; i < 17; i++) {
    const x = 0.68 + i * 0.29;
    caja(x, x + 0.13, 0.08, 2.66, 0.88, 0.94, 'liso', 0xdededb);
  }
  caja(3.03, 3.09, 0, 2.7, 0.86, 0.94, 'liso', 0x241a17);
  caja(0.5, 5.65, 2.7, 2.85, 0.88, 1.0, 'liso', BLANCO);

  // main entrance: dark slatted double door
  caja(6.2, 7.9, 0, 2.6, 0.93, 1.0, 'liso', 0x30211d);
  for (let i = 0; i < 8; i++) {
    const x = 6.27 + i * 0.2;
    caja(x, x + 0.08, 0.08, 2.52, 0.88, 0.93, 'liso', i % 2 ? 0x4b342b : 0xbdb9b2);
  }
  caja(7.0, 7.05, 0.95, 1.25, 0.83, 0.93, 'metal', 0xb0a070);
  caja(6.1, 8.0, 0, 0.1, 0.4, 1.0, 'concreto', 0x8f6a5a);

  // barred living-room window
  ventana('frente', 8.9, 11.75, 0.75, 2.45, 0.45, {vidrio: VID, marco: OSCURO, nx: 4, ny: 1});
  for (let i = 0; i <= 18; i++) {
    const x = 8.95 + i * 2.75 / 18;
    caja(x - 0.012, x + 0.012, 0.75, 2.45, 0.36, 0.45, 'metal', 0x3a302c);
  }
  for (const y of [0.78, 1.6, 2.4]) caja(8.9, 11.75, y, y + 0.03, 0.35, 0.45, 'metal', 0x3a302c);
  caja(8.8, 11.85, 0.63, 0.75, 0.33, 0.45, 'liso', 0xb9b2a4);
  caja(8.0, X1, 0, 0.3, 0.41, 0.45, 'concreto', 0x9b958a);

  // ---------- back (inferred) ----------
  const B = {vidrio: 0x7d878b, marco: OSCURO, nx: 3, ny: 1};
  ventana('fondo', 5.0, 7.4, 3.95, 5.2, ZB, B);
  ventana('fondo', 8.8, 11.2, 3.95, 5.2, ZB, B);
  ventana('fondo', 4.8, 7.6, 0.1, 2.4, ZB, B);
  ventana('fondo', 9.0, 11.2, 0.95, 2.3, ZB, B);
  ventana('fondo', 1.0, 3.1, 3.95, 5.2, 18.8, B);
  ventana('fondo', 1.0, 3.1, 0.95, 2.3, 18.8, B);
  ventana('der', 15.3, 17.6, 3.95, 5.2, 4.0, B);
  ventana('der', 15.3, 17.6, 0.95, 2.3, 4.0, B);
}
