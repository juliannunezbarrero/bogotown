export const medidas = { ancho: 12.1, fondo: 19.7, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9aa91, BEIGE2 = 0xa99b84, BLANCO = 0xd9d9d6, GRIS = 0x85878a;
  const OSCURO = 0x2c2b2b, VID = 0x36424a, LAD = 0x80503f, ROOF = 0x77756f;
  const F = 0.14;   // upper facade plane
  const G = 0.75;   // recessed ground floor plane
  const T = 5.85;   // roof deck level

  // ---------- Main volumes, following the stepped lot ----------
  caja(0.12, 1.15, 0, 2.95, F, G, 'liso', BEIGE);
  caja(11.65, 11.98, 0, 2.95, F, G, 'liso', BEIGE);
  caja(0.12, 11.98, 0, 2.95, G, 13.1, 'liso', BEIGE);
  caja(0.12, 11.98, 2.95, T, F, 13.1, 'liso', BEIGE);
  caja(5.02, 11.98, 0, T, 13.1, 14.9, 'liso', BEIGE2);
  caja(8.12, 11.98, 0, T, 14.9, 19.5, 'liso', BEIGE2);

  // Roof deck finishes
  techo(0.3, 11.8, 0.4, 13.0, T + 0.02, 'concreto', ROOF);
  techo(5.2, 11.8, 13.0, 14.8, T + 0.02, 'concreto', ROOF);
  techo(8.3, 11.8, 14.8, 19.3, T + 0.02, 'concreto', ROOF);

  // ---------- Stepped white cornice and parapet ----------
  caja(0.02, 12.0, 5.5, 5.98, -0.4, 0.35, 'liso', BLANCO);
  caja(0, 12.0, 5.98, 6.1, -0.5, 0.4, 'liso', 0xc3c4c3);
  caja(0.02, 12.0, 6.1, 6.28, -0.36, 0.38, 'metal', GRIS);
  caja(0.1, 12.0, 5.4, 5.5, -0.22, F, 'liso', 0xb5b4af);
  // left return of the cornice
  caja(0.02, 0.32, 5.5, 5.98, 0.35, 13.12, 'liso', BLANCO);
  caja(0.0, 0.34, 5.98, 6.24, 0.38, 13.14, 'metal', GRIS);
  // plain parapets on the other edges
  caja(11.78, 12.0, 5.75, 6.24, 0.38, 19.52, 'liso', BEIGE2);
  caja(0.32, 5.02, 5.75, 6.2, 12.9, 13.12, 'liso', BEIGE2);
  caja(5.0, 5.22, 5.75, 6.2, 12.9, 14.92, 'liso', BEIGE2);
  caja(5.22, 8.12, 5.75, 6.2, 14.7, 14.92, 'liso', BEIGE2);
  caja(8.1, 8.32, 5.75, 6.2, 14.7, 19.52, 'liso', BEIGE2);
  caja(8.32, 11.78, 5.75, 6.2, 19.3, 19.52, 'liso', BEIGE2);

  // ---------- Projecting white band under the upper windows ----------
  caja(1.15, 12.0, 3.32, 3.98, -0.35, F, 'liso', BLANCO);
  caja(1.1, 12.0, 3.98, 4.1, -0.45, F, 'liso', 0xe6e6e2);
  caja(1.15, 12.0, 3.24, 3.32, -0.26, F, 'liso', 0xa5a49f);

  // ---------- Upper floor: three wide dark windows ----------
  const altas = [[1.05, 4.0], [5.05, 8.2], [9.1, 11.75]];
  for (const [a, b] of altas) {
    const m = b - 0.62;
    ventana('frente', a, m, 4.12, 5.38, F, {vidrio: VID, marco: OSCURO, grosor: 0.08, nx: 2, ny: 1});
    ventana('frente', m, b, 4.12, 5.38, F, {vidrio: VID, marco: OSCURO, grosor: 0.08, nx: 1, ny: 2});
  }

  // ---------- Recessed ground floor ----------
  caja(1.15, 11.65, 0, 0.12, 0.35, G, 'concreto', 0x8c8176);
  // left window over a brick sill
  caja(1.4, 3.7, 0.12, 0.8, G - 0.08, G, 'ladrillo', LAD);
  ventana('frente', 1.4, 3.7, 0.8, 2.7, G, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  // entrance door with glazed side light
  caja(4.35, 5.35, 0.12, 2.4, G - 0.07, G, 'metal', 0x342a25);
  for (let i = 0; i < 4; i++) {
    caja(4.45, 5.25, 0.3 + i * 0.52, 0.7 + i * 0.52, G - 0.1, G - 0.07, 'liso', 0x483830);
  }
  caja(5.18, 5.23, 1.05, 1.4, G - 0.15, G - 0.07, 'metal', 0xb8b8b4);
  ventana('frente', 4.35, 5.35, 2.4, 2.75, G, {vidrio: VID, marco: OSCURO});
  ventana('frente', 5.35, 5.8, 0.14, 2.75, G, {vidrio: VID, marco: OSCURO, ny: 2});
  // large floor-to-ceiling glazing
  ventana('frente', 6.35, 8.75, 0.14, 2.75, G, {vidrio: 0x2d373c, marco: OSCURO, nx: 4, ny: 1});
  ventana('frente', 9.35, 11.45, 0.14, 2.75, G, {vidrio: 0x2d373c, marco: OSCURO, nx: 3, ny: 1});
  // pillars flush with the upper facade
  caja(5.92, 6.2, 0, 2.95, F + 0.04, G, 'liso', BEIGE);
  caja(8.9, 9.2, 0, 2.95, F + 0.04, G, 'liso', BEIGE);
  // wall lamps
  caja(4.02, 4.14, 1.95, 2.2, G - 0.14, G, 'metal', OSCURO);
  caja(9.0, 9.1, 1.95, 2.2, F - 0.08, F + 0.04, 'metal', OSCURO);

  // ---------- White downpipe at the front left corner ----------
  caja(0.2, 0.31, 0, 5.1, F - 0.11, F, 'liso', 0xe2e2df);
  caja(0.2, 0.5, 5.0, 5.11, F - 0.11, F, 'liso', 0xe2e2df);
  caja(0.39, 0.5, 5.11, 5.5, F - 0.11, F, 'liso', 0xe2e2df);
  for (let i = 0; i < 4; i++) {
    caja(0.17, 0.34, 0.6 + i * 1.3, 0.65 + i * 1.3, F - 0.13, F, 'metal', 0xb0b0ad);
  }

  // ---------- Rear facades (inferred) ----------
  const op = {vidrio: VID, marco: OSCURO, nx: 2, ny: 1};
  ventana('fondo', 0.9, 2.3, 3.95, 5.2, 13.1, op);
  ventana('fondo', 2.9, 4.3, 3.95, 5.2, 13.1, op);
  ventana('fondo', 0.9, 2.3, 0.95, 2.4, 13.1, op);
  ventana('fondo', 2.8, 4.4, 0.1, 2.4, 13.1, op);
  ventana('fondo', 5.7, 7.4, 3.95, 5.2, 14.9, op);
  ventana('fondo', 5.7, 7.4, 0.95, 2.4, 14.9, op);
  ventana('izq', 15.8, 17.1, 3.95, 5.2, 8.12, op);
  ventana('izq', 17.7, 19.0, 3.95, 5.2, 8.12, op);
  ventana('izq', 15.8, 17.1, 0.95, 2.4, 8.12, op);
  caja(8.06, 8.12, 0, 2.2, 17.8, 18.7, 'metal', 0x4a4038);
  rejilla(8.5, 11.6, 0.9, 5.3, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, op);
  }, {margenX: 0.25, margenY: 0.4});

  // ---------- Roof equipment ----------
  // water tank on a plinth
  caja(8.6, 10.0, T, 6.15, 8.6, 10.0, 'concreto', 0x9a978f);
  caja(8.8, 9.8, 6.15, 7.1, 8.8, 9.8, 'liso', 0x39434a);
  caja(9.0, 9.6, 7.1, 7.2, 9.0, 9.6, 'liso', 0x2d363c);
  // skylight
  caja(4.6, 6.4, T, 6.12, 6.0, 8.0, 'liso', BLANCO);
  techo(4.7, 6.3, 6.1, 7.9, 6.14, 'vidrio', 0x6d8088);
  // TV antenna
  caja(2.6, 2.64, T, 7.2, 2.0, 2.04, 'metal', 0x55575a);
  caja(2.2, 3.05, 7.1, 7.13, 2.0, 2.03, 'metal', 0x55575a);
  for (let i = 0; i < 4; i++) {
    caja(2.25 + i * 0.24, 2.27 + i * 0.24, 7.1, 7.13, 1.8, 2.23, 'metal', 0x55575a);
  }
  // thin mast
  caja(7.4, 7.44, T, 7.7, 2.0, 2.04, 'metal', 0x4b4d50);
}
