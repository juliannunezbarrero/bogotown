export const medidas = { ancho: 11.1, fondo: 21.6, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x3b3e45, OSCURO = 0x24262b, NEGRO = 0x17181b, MURO = 0x77767a;
  const VID = 0x33424c, VID2 = 0x4b5f6c, LAM = 0x8b9094, AMAR = 0xe9d23c, ROJO = 0xc3262c;
  const X0 = 0.1, X1 = 11.1, F = 0.1, G = 0.6, B = 16.7;

  // ---- Massing: main hall and narrower rear volume (following the lot notch)
  caja(X0, X1, 0, 6.7, G, B, 'concreto', MURO);
  caja(3.45, X1, 0, 6.1, B, 21.4, 'concreto', MURO);

  // ---- Side and rear parapets of the main hall
  caja(X0, X0 + 0.2, 6.7, 7.5, G, B, 'concreto', MURO);
  caja(X1 - 0.2, X1, 6.7, 7.5, G, B, 'concreto', MURO);
  caja(X0 + 0.2, X1 - 0.2, 6.7, 7.0, B - 0.2, B, 'concreto', MURO);

  // ---- Low-pitched metal roof with ribs and skylights
  const xa = X0 + 0.2, xb = X1 - 0.2;
  const yr = z => z < 8.5 ? 6.9 + (z - G) * 0.4 / 7.9 : 7.3 - (z - 8.5) * 0.4 / 8.0;
  inclinado(xa, xb, yr(G), G, yr(8.5), 8.5, 'metal', LAM);
  inclinado(xa, xb, yr(8.5), 8.5, yr(16.5), 16.5, 'metal', LAM);
  for (let i = 1; i < 12; i++) {
    const x = xa + (xb - xa) * i / 12;
    inclinado(x - 0.04, x + 0.04, yr(G) + 0.02, G, yr(8.5) + 0.02, 8.5, 'metal', 0x6f7478);
    inclinado(x - 0.04, x + 0.04, yr(8.5) + 0.02, 8.5, yr(16.5) + 0.02, 16.5, 'metal', 0x6f7478);
  }
  for (const x of [2.2, 5.1, 8.0]) {
    inclinado(x, x + 0.8, yr(3) + 0.03, 3, yr(6.5) + 0.03, 6.5, 'vidrio', 0xa9b9bf);
    inclinado(x, x + 0.8, yr(10.5) + 0.03, 10.5, yr(14) + 0.03, 14, 'vidrio', 0xa9b9bf);
  }

  // ---- Rear volume roof: parapet, slab and equipment
  techo(3.45, X1, B, 21.4, 6.12, 'concreto', 0x807f7c);
  caja(3.45, X1, 6.1, 6.5, 21.2, 21.4, 'concreto', MURO);
  caja(3.45, 3.65, 6.1, 6.5, B, 21.2, 'concreto', MURO);
  caja(X1 - 0.2, X1, 6.1, 6.5, B, 21.2, 'concreto', MURO);
  caja(5.0, 6.2, 6.1, 6.95, 18.2, 19.2, 'metal', 0xa5a8a9);
  caja(8.2, 9.0, 6.1, 6.8, 18.6, 19.3, 'metal', 0x92969a);

  // ---- Main facade frame: fascia, floor band, pillars
  caja(X0, X1, 5.75, 7.5, F, G, 'liso', GRIS);
  caja(X0, X1, 7.5, 7.6, F - 0.04, G + 0.1, 'metal', 0x55585e);
  caja(X0, X1, 5.68, 5.78, F - 0.05, G, 'metal', NEGRO);
  caja(X0, X1, 3.0, 3.75, F + 0.1, G, 'liso', OSCURO);
  caja(X0, X1, 3.68, 3.78, F + 0.04, G, 'metal', 0x4a4d53);
  caja(X0, 0.5, 0, 5.75, F, G, 'liso', GRIS);
  caja(5.35, 5.85, 0, 5.75, F, G, 'liso', GRIS);
  caja(10.65, X1, 0, 5.75, F, G, 'liso', GRIS);
  // Panel joints on the fascia
  for (const x of [2.85, 5.6, 8.35]) caja(x - 0.015, x + 0.015, 5.8, 7.5, F - 0.012, F, 'liso', OSCURO);

  // ---- Upper showroom glazing: two bays of four tall panes
  for (const [a, b] of [[0.5, 5.35], [5.85, 10.65]]) {
    rejilla(a, b, 3.78, 5.68, 4, 1, (c0, c1, y0, y1) => {
      ventana('frente', c0, c1, y0, y1, G, { vidrio: VID2, marco: NEGRO, grosor: 0.06, saliente: 0.08 });
    }, { margenX: 0.02, margenY: 0.02 });
    // Dark transom across the glass
    caja(a, b, 5.12, 5.18, G - 0.1, G, 'metal', NEGRO);
  }

  // Motocross display graphics on the upper panes
  const figura = (x, y, c1, c2) => {
    const p = G - 0.025;
    pano('frente', x - 0.2, x + 0.2, y + 0.62, y + 1.08, p, 'liso', c1);
    pano('frente', x - 0.32, x - 0.21, y + 0.55, y + 1.02, p, 'liso', c2);
    pano('frente', x + 0.21, x + 0.32, y + 0.55, y + 1.02, p, 'liso', c2);
    pano('frente', x - 0.18, x - 0.02, y, y + 0.61, p, 'liso', c2);
    pano('frente', x + 0.02, x + 0.18, y, y + 0.61, p, 'liso', c1);
    pano('frente', x - 0.12, x + 0.12, y + 1.09, y + 1.29, p, 'liso', 0xe4e4e0);
  };
  figura(1.1, 3.88, ROJO, 0xdddddd);
  figura(3.55, 3.88, 0x2f5fa8, 0xdddddd);
  figura(6.45, 3.88, 0xd8c12e, 0x26282c);
  figura(8.85, 3.88, ROJO, 0xd8c12e);
  figura(10.05, 3.88, ROJO, 0xe4e4e0);

  // ---- Ground floor, left bay (Beta): shop windows and glazed double door
  caja(0.5, 3.4, 0, 0.35, G - 0.2, G, 'liso', NEGRO);
  ventana('frente', 0.52, 3.38, 0.35, 2.98, G, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1, saliente: 0.08 });
  ventana('frente', 3.42, 5.33, 0.03, 2.35, G, { vidrio: VID, marco: 0x0f1012, nx: 2, ny: 1, saliente: 0.1 });
  ventana('frente', 3.42, 5.33, 2.38, 2.98, G, { vidrio: VID, marco: NEGRO, saliente: 0.08 });
  caja(4.24, 4.28, 0.9, 1.5, G - 0.16, G, 'metal', 0xb8bbbd);
  caja(4.47, 4.51, 0.9, 1.5, G - 0.16, G, 'metal', 0xb8bbbd);

  // ---- Ground floor, right bay (Acerbis): door, shop windows, red MR sign
  ventana('frente', 5.87, 7.55, 0.03, 2.35, G, { vidrio: VID, marco: 0x0f1012, nx: 2, ny: 1, saliente: 0.1 });
  ventana('frente', 5.87, 7.55, 2.38, 2.98, G, { vidrio: VID, marco: NEGRO, saliente: 0.08 });
  caja(6.57, 6.61, 0.9, 1.5, G - 0.16, G, 'metal', 0xb8bbbd);
  caja(6.81, 6.85, 0.9, 1.5, G - 0.16, G, 'metal', 0xb8bbbd);
  caja(7.57, 10.65, 0, 0.35, G - 0.2, G, 'liso', NEGRO);
  ventana('frente', 7.59, 10.63, 0.35, 2.98, G, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1, saliente: 0.08 });
  caja(9.1, 10.2, 0.95, 2.05, G - 0.16, G, 'liso', ROJO);
  aviso('frente', 9.13, 10.17, 0.98, 2.02, G - 0.175, 'MR', { fondo: ROJO, tinta: 0xffffff });

  // ---- Fascia signs
  caja(0.95, 4.65, 6.02, 7.2, F - 0.12, F, 'liso', 0xd9dadb);
  aviso('frente', 0.98, 4.62, 6.42, 7.17, F - 0.135, 'Beta', { fondo: 0xeeeeec, tinta: 0x15171a });
  aviso('frente', 0.98, 4.62, 6.05, 6.42, F - 0.135, 'motorcycles', { fondo: 0xeeeeec, tinta: 0x15171a });
  pano('frente', 1.1, 1.42, 6.62, 6.98, F - 0.15, 'liso', ROJO);
  caja(6.2, 10.1, 6.02, 7.2, F - 0.12, F, 'liso', 0x8d8128);
  aviso('frente', 6.23, 10.07, 6.05, 7.17, F - 0.135, 'ACERBIS', { fondo: AMAR, tinta: 0x111214 });
  // Small floodlights above the signs
  for (const x of [1.7, 3.9, 7.0, 9.3]) {
    caja(x - 0.025, x + 0.025, 7.32, 7.37, F - 0.4, F, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, 7.25, 7.37, F - 0.5, F - 0.38, 'metal', NEGRO);
  }

  // ---- Party walls: blank, with a structural band and slim pilasters flush to the lot
  for (const z of [4.6, 8.6, 12.6]) {
    pano('izq', z, z + 0.35, 0, 7.5, X0 - 0.005 + 0.001, 'concreto', 0x6a696d);
  }
  pano('izq', G, B, 3.1, 3.4, X0 - 0.006, 'concreto', 0x6a696d);

  // ---- Rear facades
  rejilla(3.9, 10.7, 3.7, 5.3, 3, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 21.4, { vidrio: VID2, marco: 0x55585c, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0.05 });
  ventana('fondo', 7.4, 10.3, 1.1, 2.5, 21.4, { vidrio: VID, marco: 0x55585c, nx: 3, ny: 1 });
  caja(4.5, 5.6, 0, 2.2, 21.4, 21.45, 'metal', 0x55585c);
  pano('fondo', 3.45, X1, 3.05, 3.25, 21.41, 'concreto', 0x6a696d);
  ventana('fondo', 0.8, 2.8, 3.8, 5.2, B, { vidrio: VID2, marco: 0x55585c, nx: 2, ny: 1 });
}
