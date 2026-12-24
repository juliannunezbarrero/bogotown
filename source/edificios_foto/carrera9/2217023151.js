export const medidas = { ancho: 6.2, fondo: 10.4, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const K = 1.3 / 6.2;
  const BLANCO = 0xe4e4de, GRIS = 0x92969a, LADRILLO = 0xad6844, CLARO = 0xc9a67c;
  const OSCURO = 0x2b2927, ZINC = 0x9a9a94, ZINC2 = 0x7d7d78;
  const q = (x, y, d) => [x, y, K * x + d];
  // box that follows the oblique facade line; d = depth behind that line
  const obox = (a, b, y0, y1, d0, d1, m, c) => {
    cuad(q(a, y0, d0), q(b, y0, d0), q(b, y1, d0), q(a, y1, d0), m, c);
    cuad(q(a, y0, d1), q(b, y0, d1), q(b, y1, d1), q(a, y1, d1), m, c);
    cuad(q(a, y0, d0), q(a, y0, d1), q(a, y1, d1), q(a, y1, d0), m, c);
    cuad(q(b, y0, d0), q(b, y0, d1), q(b, y1, d1), q(b, y1, d0), m, c);
    cuad(q(a, y1, d0), q(b, y1, d0), q(b, y1, d1), q(a, y1, d1), m, c);
  };

  // ---------- rear two-storey brick volume ----------
  caja(0, 2.6, 0, 3.2, 4.6, 10.4, 'liso', BLANCO);
  caja(0, 2.6, 3.2, 6.0, 4.6, 10.4, 'ladrillo', LADRILLO);
  // paler lower courses and mortar band
  pano('frente', 0, 2.6, 3.2, 4.25, 4.585, 'ladrillo', CLARO);
  pano('frente', 0, 2.6, 5.3, 5.36, 4.585, 'concreto', 0xa08a76);
  // upper window
  ventana('frente', 1.0, 1.7, 4.45, 5.3, 4.58, {vidrio: 0x39424a, marco: 0x3c3a38, grosor: 0.05, nx: 2, ny: 4});
  caja(0.92, 1.78, 4.36, 4.45, 4.52, 4.6, 'concreto', 0xa59b8d);
  // perforated bricks beside the window and at the corner
  for (const x of [0.62, 1.95, 2.42]) {
    for (let r = 0; r < 5; r++) {
      const y = 3.95 + r * 0.38;
      for (let k = 0; k < 2; k++) {
        pano('frente', x + k * 0.08, x + k * 0.08 + 0.05, y, y + 0.12, 4.575, 'liso', 0x49301f);
      }
    }
  }
  // back windows
  ventana('fondo', 0.8, 1.8, 4.3, 5.3, 10.4 - 0.07, {vidrio: 0x39424a, marco: 0x3c3a38, saliente: 0.06, nx: 2});
  // plinth on the party wall
  pano('izq', 4.6, 10.4, 0, 1.0, 0.0, 'liso', GRIS);

  // corrugated roof of the rear volume
  pano('frente', 0, 2.6, 6.0, 6.16, 4.6, 'ladrillo', LADRILLO);
  cuad([0, 6, 4.6], [0, 6, 10.4], [0, 6.03, 10.4], [0, 6.16, 4.6], 'ladrillo', LADRILLO);
  cuad([2.6, 6, 4.6], [2.6, 6, 10.4], [2.6, 6.03, 10.4], [2.6, 6.16, 4.6], 'ladrillo', LADRILLO);
  const n1 = 26;
  for (let i = 0; i < n1; i++) {
    const a = 2.6 * i / n1, b = 2.6 * (i + 1) / n1;
    const ha = i % 2 ? 0.08 : 0, hb = i % 2 ? 0 : 0.08;
    cuad([a, 6.16 + ha, 4.45], [b, 6.16 + hb, 4.45], [b, 6.02 + hb, 10.4], [a, 6.02 + ha, 10.4],
      'metal', i % 2 ? 0x6f706c : 0x858681);
  }

  // ---------- front single-storey shed ----------
  const E = 2.75, S = 0.15;
  const yBI = E + S * 4.6, yBD = E + S * 3.4;
  // left party wall: white over grey
  cuad([0, 0, 0], [0, 0, 4.6], [0, 1, 4.6], [0, 1, 0], 'liso', GRIS);
  cuad([0, 1, 0], [0, 1, 4.6], [0, yBI, 4.6], [0, E, 0], 'liso', BLANCO);
  // right wall and back wall
  cuad([6.2, 0, 1.3], [6.2, 0, 4.7], [6.2, yBD, 4.7], [6.2, E, 1.3], 'ladrillo', 0xb0674a);
  cuad([2.6, 0, 4.6], [6.2, 0, 4.7], [6.2, yBD, 4.7], [2.6, E + S * (4.6 - K * 2.6), 4.6], 'ladrillo', LADRILLO);

  // corrugated sheet roof sloping toward the street
  const n2 = 62;
  for (let i = 0; i < n2; i++) {
    const a = 6.2 * i / n2, b = 6.2 * (i + 1) / n2;
    const ha = i % 2 ? 0.05 : 0, hb = i % 2 ? 0 : 0.05;
    const za = 4.6 + 0.1 * a / 6.2, zb = 4.6 + 0.1 * b / 6.2;
    const da = za - K * a, db = zb - K * b;
    const col = i % 14 > 11 ? 0x6b5f55 : (i % 2 ? ZINC2 : ZINC);
    cuad([a, E - 0.02 + ha, K * a - 0.12], [b, E - 0.02 + hb, K * b - 0.12],
      [b, E + S * db + hb, zb], [a, E + S * da + ha, za], 'metal', col);
  }
  // loose clay tiles and patches on the roof
  for (const t of [[0.3, 2.2], [0.65, 2.5], [2.3, 2.6], [3.2, 2.0]]) {
    const x = t[0], d = t[1], y = E + S * d;
    caja(x, x + 0.35, y - 0.05, y + 0.1, K * x + d, K * x + d + 0.3, 'liso', 0x5d4a3f);
  }

  // recessed shop interior: floor, back wall
  cuad([0, 0.03, 0], [6.2, 0.03, 1.3], [6.2, 0.03, 2.1], [0, 0.03, 2.1], 'concreto', 0x8d857b);
  pano('frente', 0, 2.38, 0, 2.95, 2.1, 'liso', OSCURO);
  pano('frente', 2.38, 6.2, 0, 2.85, 2.1, 'liso', 0xa3a29c);
  // dividing wall between both premises
  caja(2.3, 2.42, 0, 2.7, 0.62, 2.1, 'liso', 0xc9c6bd);
  // left shop: glazed inner door and shelf
  ventana('frente', 1.35, 2.1, 0.1, 2.2, 2.08, {vidrio: 0x2f373b, marco: 0x77736b, nx: 1, ny: 2});
  caja(0.2, 1.15, 0.03, 1.0, 1.65, 2.1, 'liso', 0x55504a);
  // glass shop: aluminium windows and roller shutter
  ventana('frente', 2.6, 3.75, 0.5, 2.4, 2.08, {vidrio: 0x55656d, marco: 0xdcdcd8, nx: 2, ny: 2});
  ventana('frente', 5.15, 6.05, 0.1, 2.4, 2.08, {vidrio: 0x55656d, marco: 0xdcdcd8, nx: 2, ny: 2});
  for (let i = 0; i < 16; i++) {
    const y = 0.05 + i * 0.15;
    pano('frente', 3.9, 5.0, y, y + 0.15, 2.07, 'metal', i % 2 ? 0x85888a : 0x9da0a1);
  }

  // facade: brick pier, posts and lintel
  obox(0, 0.3, 0, 2.55, 0, 0.2, 'ladrillo', 0xa86b4b);
  for (let r = 0; r < 11; r++) {
    for (let k = 0; k < 2; k++) {
      const a = 0.05 + k * 0.12, y = 0.15 + r * 0.21;
      cuad(q(a, y, -0.01), q(a + 0.07, y, -0.01), q(a + 0.07, y + 0.1, -0.01), q(a, y + 0.1, -0.01), 'liso', 0x4a3024);
    }
  }
  obox(0, 6.2, 2.55, 2.75, 0, 0.12, 'liso', 0x77736c);
  obox(2.25, 2.42, 0, 2.6, 0, 0.14, 'metal', BLANCO);
  obox(6.04, 6.2, 0, 2.6, 0, 0.2, 'liso', 0xd6d3ca);

  // white barred gates
  obox(3.86, 3.95, 0, 2.6, 0.01, 0.1, 'metal', BLANCO);
  obox(4.97, 5.03, 0.05, 2.32, 0.02, 0.08, 'metal', BLANCO);
  for (const r of [[0.06, 0.16], [1.2, 1.27], [2.26, 2.34]]) {
    obox(2.42, 6.04, r[0], r[1], 0.02, 0.08, 'metal', BLANCO);
  }
  for (let i = 0; i < 10; i++) {
    const a = 2.53 + i * 0.137;
    obox(a, a + 0.045, 0.06, 2.58, 0.03, 0.07, 'metal', 0xdcdcd6);
  }
  for (let i = 0; i < 15; i++) {
    const a = 4.05 + i * 0.132;
    obox(a, a + 0.04, 0.06, 2.58, 0.03, 0.07, 'metal', 0xdcdcd6);
  }
  // lettered strip on the gate
  obox(4.25, 5.75, 1.27, 1.36, 0.0, 0.03, 'liso', 0xf0f0ea);
  // lock plate
  obox(4.9, 5.1, 1.0, 1.2, 0.0, 0.08, 'metal', 0xc8c8c2);

  // ---------- sign 1: Centro de Servicios y Soluciones Chinchilla ----------
  caja(0.1, 2.62, 2.45, 3.4, -0.08, 0.03, 'liso', 0x2c4f96);
  caja(2.35, 2.4, 2.58, 2.64, 0, 0.55, 'metal', 0x555555);
  caja(1.2, 1.25, 2.58, 2.64, 0, 0.32, 'metal', 0x555555);
  aviso('frente', 0.62, 2.6, 3.18, 3.38, -0.09, 'CENTRO DE SERVICIOS Y SOLUCIONES', {fondo: 0x2c4f96, tinta: 0xf2dc4a});
  aviso('frente', 0.95, 2.2, 2.98, 3.18, -0.09, 'CHINCHILLA', {fondo: 0x2c4f96, tinta: 0xf2dc4a});
  aviso('frente', 0.85, 1.75, 2.82, 2.96, -0.09, 'REPARACION DE NEVERAS', {fondo: 0x2c4f96, tinta: 0xffffff});
  aviso('frente', 0.85, 1.75, 2.67, 2.81, -0.09, 'REPARACION DE LAVADORAS', {fondo: 0x2c4f96, tinta: 0xffffff});
  aviso('frente', 0.85, 1.75, 2.5, 2.65, -0.09, 'COMPRA Y VENTA', {fondo: 0x2c4f96, tinta: 0xffffff});
  aviso('frente', 1.8, 2.58, 2.76, 2.96, -0.09, 'LOCAL 102', {fondo: 0xc3d3e6, tinta: 0xc93a2c});
  aviso('frente', 1.8, 2.58, 2.5, 2.73, -0.09, '312 331 7276', {fondo: 0xe4e8ea, tinta: 0xb52a25});
  // fridge and washing machine artwork
  pano('frente', 0.14, 0.38, 2.52, 3.3, -0.09, 'liso', 0xc9ced2);
  pano('frente', 0.14, 0.38, 2.98, 3.0, -0.095, 'liso', 0x59616a);
  pano('frente', 0.42, 0.78, 2.52, 3.02, -0.09, 'liso', 0xe6e8e9);
  pano('frente', 0.49, 0.71, 2.6, 2.84, -0.095, 'liso', 0x2c3036);

  // ---------- sign 2: Vidrios y Aluminios Cedritos ----------
  caja(2.75, 6.12, 2.62, 3.75, 0.46, 0.62, 'liso', 0x25305f);
  caja(5.9, 5.95, 2.64, 2.7, 0.6, 1.3, 'metal', 0x555555);
  caja(4.3, 4.35, 2.64, 2.7, 0.6, 0.98, 'metal', 0x555555);
  aviso('frente', 2.8, 6.07, 3.49, 3.72, 0.45, 'VIDRIOS Y ALUMINIOS CEDRITOS', {fondo: 0x25305f, tinta: 0xe8574a});
  aviso('frente', 2.9, 5.97, 3.32, 3.48, 0.45, 'PUERTAS - MARQUESINAS - MARQUETERIA - TECHOS EN PVC', {fondo: 0x25305f, tinta: 0xffffff});
  aviso('frente', 3.45, 5.5, 3.16, 3.3, 0.45, 'VIDRIO TEMPLADO - DIVISIONES PARA BAÑO', {fondo: 0x25305f, tinta: 0xffffff});
  aviso('frente', 3.45, 5.5, 3.0, 3.14, 0.45, 'VENTANERIA EN ALUMINIO - ESPEJOS BISELADOS', {fondo: 0x25305f, tinta: 0xffffff});
  aviso('frente', 3.3, 5.6, 2.81, 2.98, 0.45, 'PELICULAS DE SEGURIDAD Y DECORATIVAS', {fondo: 0x25305f, tinta: 0xf3e27a});
  pano('frente', 2.75, 6.12, 2.62, 2.78, 0.45, 'liso', 0xd9772f);
  pano('frente', 4.15, 5.95, 2.635, 2.765, 0.445, 'liso', 0xc23a30);
  pano('frente', 2.85, 3.25, 2.84, 3.28, 0.45, 'liso', 0xcfd6d8);
  pano('frente', 5.65, 6.05, 2.84, 3.28, 0.45, 'liso', 0xaebbc0);
  pano('frente', 5.7, 6.0, 2.95, 3.1, 0.445, 'liso', 0x4b565c);
}
