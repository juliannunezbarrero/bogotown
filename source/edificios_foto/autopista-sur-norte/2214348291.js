export const medidas = { ancho: 34.2, fondo: 8.0, alto: 5.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 34.2, D = 8.0;
  const Y0 = 4.75, Y1 = 5.85;
  const VERDE = 0x12503c, AMAR = 0xe0a02a, BLANCO = 0xdfe2e0, GRIS = 0xb4b8ba;
  const COL = 0x8f9394, SOF = 0xd2d0c6, AZUL = 0x2b4a86, MURO = 0xe6e6e2;
  const VID = 0x26333a, OSC = 0x3a3f42;

  // ---------- canopy body, sunken roof deck and parapets ----------
  caja(0.15, 33.9, Y0, 5.6, 0.42, 7.9, 'metal', SOF);
  techo(0.15, 33.9, 0.42, 7.9, 5.61, 'metal', 0x9da1a1);
  caja(0.15, 33.9, 5.55, Y1, 0.05, 0.42, 'liso', BLANCO);
  caja(0.15, 33.9, 5.55, Y1, 7.7, 7.94, 'liso', GRIS);
  // plain metal end faces, seen as a grey strip at the corners
  caja(0, 0.15, Y0, Y1, 0, D, 'metal', GRIS);
  caja(33.9, W, Y0, Y1, 0, D, 'metal', 0xc3c7c9);
  for (let i = 1; i < 6; i++) {
    const z = i * D / 6;
    pano('der', z - 0.012, z + 0.012, Y0, Y1, W + 0.0, 'liso', 0x8d9193);
  }
  // roof sheet ribs
  for (let i = 1; i < 28; i++) {
    const x = 0.15 + i * 33.75 / 28;
    caja(x - 0.03, x + 0.03, 5.6, 5.66, 0.42, 7.7, 'metal', 0x8b9090);
  }

  // ---------- front fascia with rounded lower edge ----------
  const Z = (y) => {
    if (y >= 5.2) return 0.02;
    const t = Math.min(1, (5.2 - y) / 0.45);
    return 0.02 + 0.4 * (1 - Math.sqrt(Math.max(0, 1 - t * t)));
  };
  const franja = (xa, xb, loA, hiA, loB, hiB, n, color) => {
    for (let k = 0; k < n; k++) {
      const a0 = loA + (hiA - loA) * k / n, a1 = loA + (hiA - loA) * (k + 1) / n;
      const b0 = loB + (hiB - loB) * k / n, b1 = loB + (hiB - loB) * (k + 1) / n;
      if (a1 - a0 < 0.0005 && b1 - b0 < 0.0005) continue;
      cuad([xa, a0, Z(a0)], [xb, b0, Z(b0)], [xb, b1, Z(b1)], [xa, a1, Z(a1)], 'liso', color);
    }
  };
  const XG = 24.6, XV = 27.0, XB = 27.7;
  // long straight run: green, white, yellow
  const tramos = 6;
  for (let i = 0; i < tramos; i++) {
    const a = 0.15 + (XG - 0.15) * i / tramos, b = 0.15 + (XG - 0.15) * (i + 1) / tramos;
    franja(a, b, Y0, 5.42, Y0, 5.42, 8, VERDE);
    franja(a, b, 5.42, 5.62, 5.42, 5.62, 1, BLANCO);
    franja(a, b, 5.62, Y1, 5.62, Y1, 1, AMAR);
  }
  // curved sweep where green and white drop into the yellow panel
  const curva = (x, xf, h) => {
    if (x >= xf) return Y0;
    const t = (x - XG) / (xf - XG);
    return Y0 + (h - Y0) * Math.sqrt(Math.max(0, 1 - t * t));
  };
  const NS = 20;
  for (let i = 0; i < NS; i++) {
    const a = XG + (XB - XG) * i / NS, b = XG + (XB - XG) * (i + 1) / NS;
    const ga = curva(a, XV, 5.42), gb = curva(b, XV, 5.42);
    const wa = curva(a, XB, 5.62), wb = curva(b, XB, 5.62);
    franja(a, b, Y0, ga, Y0, gb, 6, VERDE);
    franja(a, b, ga, wa, gb, wb, 4, BLANCO);
    franja(a, b, wa, Y1, wb, Y1, 6, AMAR);
  }
  franja(XB, 33.9, Y0, Y1, Y0, Y1, 10, AMAR);
  aviso('frente', 28.7, 33.4, 5.17, 5.75, 0.0, 'PETROBRAS', {fondo: AMAR, tinta: 0x27366f});
  // small clearance sign under the edge
  caja(22.6, 23.5, 4.52, 4.78, 0.46, 0.52, 'liso', VERDE);
  aviso('frente', 22.62, 23.48, 4.54, 4.74, 0.45, 'ALTURA 4.50 m', {fondo: VERDE, tinta: 0xffffff});

  // back fascia, same livery
  pano('fondo', 0.15, 33.9, Y0, 5.42, 7.96, 'liso', VERDE);
  pano('fondo', 0.15, 33.9, 5.42, 5.62, 7.96, 'liso', BLANCO);
  pano('fondo', 0.15, 33.9, 5.62, Y1, 7.96, 'liso', AMAR);

  // ---------- slatted soffit and lights ----------
  for (let i = 1; i < 56; i++) {
    const x = 0.15 + i * 33.75 / 56;
    caja(x - 0.015, x + 0.015, Y0 - 0.02, Y0 + 0.01, 0.45, 7.88, 'liso', 0xa5a49c);
  }
  for (const x of [2.0, 6.6, 10.4, 14.8, 19.0, 23.4, 27.6, 32.0]) {
    for (const z of [2.2, 5.6]) {
      caja(x - 0.32, x + 0.32, Y0 - 0.07, Y0 + 0.01, z - 0.32, z + 0.32, 'liso', 0xf4f4ec);
    }
  }

  // ---------- column pairs, islands and dispensers ----------
  const cols = [4.2, 12.6, 21.2, 29.8];
  cols.forEach((c, n) => {
    caja(c - 0.65, c + 0.65, 0, 0.18, 1.0, 6.7, 'concreto', 0xa3a29c);
    caja(c - 0.66, c + 0.66, 0.02, 0.14, 0.96, 1.06, 'liso', AMAR);
    for (const z of [2.0, 6.0]) {
      caja(c - 0.35, c + 0.35, 0, Y0 + 0.02, z - 0.35, z + 0.35, 'metal', COL);
      caja(c - 0.39, c + 0.39, 0.15, 0.55, z - 0.39, z + 0.39, 'liso', 0x6d7172);
      caja(c - 0.42, c + 0.42, 4.6, Y0 + 0.01, z - 0.42, z + 0.42, 'metal', 0xa7abab);
      // panel joints
      for (const y of [1.7, 3.0]) {
        caja(c - 0.356, c + 0.356, y, y + 0.025, z - 0.356, z + 0.356, 'liso', 0x6f7374);
      }
    }
    // green signs attached to the columns
    caja(c + 0.34, c + 1.25, 3.15, 3.8, 1.9, 2.1, 'liso', VERDE);
    aviso('frente', c + 0.4, c + 1.2, 3.22, 3.73, 1.88, n % 2 ? 'DIESEL' : 'CORRIENTE', {fondo: VERDE, tinta: 0xffffff});
    aviso('fondo', c + 0.4, c + 1.2, 3.22, 3.73, 2.12, 'PETROBRAS', {fondo: VERDE, tinta: 0xffffff});
    caja(c - 1.25, c - 0.34, 3.15, 3.8, 1.9, 2.1, 'liso', 0x9ba09f);
    aviso('frente', c - 1.2, c - 0.4, 3.22, 3.73, 1.88, 'ISLA ' + (n + 1), {fondo: 0x1c4639, tinta: 0xffffff});
    // dispenser
    caja(c - 0.36, c + 0.36, 0.18, 1.15, 3.1, 4.9, 'metal', 0xd5d8d8);
    caja(c - 0.31, c + 0.31, 1.15, 2.05, 3.2, 4.8, 'liso', 0xe9ebea);
    caja(c - 0.38, c + 0.38, 2.05, 2.4, 3.05, 4.95, 'liso', VERDE);
    caja(c - 0.385, c + 0.385, 2.05, 2.11, 3.04, 4.96, 'liso', AMAR);
    ventana('izq', 3.55, 4.45, 1.35, 1.85, c - 0.31, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
    ventana('der', 3.55, 4.45, 1.35, 1.85, c + 0.31, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.03});
    for (const z of [3.2, 3.38, 4.62, 4.8]) {
      caja(c - 0.42, c - 0.3, 0.8, 1.2, z - 0.05, z + 0.05, 'liso', 0x232626);
      caja(c + 0.3, c + 0.42, 0.8, 1.2, z - 0.05, z + 0.05, 'liso', 0x232626);
    }
    // yellow hoop guard at the street end
    caja(c - 0.5, c - 0.42, 0.1, 0.95, 1.2, 1.28, 'liso', 0xe2b51f);
    caja(c + 0.42, c + 0.5, 0.1, 0.95, 1.2, 1.28, 'liso', 0xe2b51f);
    caja(c - 0.5, c + 0.5, 0.87, 0.95, 1.2, 1.28, 'liso', 0xe2b51f);
  });
  // price board on the right-hand column
  caja(29.42, 30.18, 0.9, 2.75, 1.58, 1.67, 'liso', VERDE);
  aviso('frente', 29.46, 30.14, 2.2, 2.65, 1.57, 'CORRIENTE', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 29.46, 30.14, 1.6, 2.1, 1.57, '$15.269', {fondo: 0xf1f2ee, tinta: 0x12503c});
  aviso('frente', 29.46, 30.14, 1.0, 1.5, 1.57, 'DIESEL', {fondo: VERDE, tinta: 0xffffff});

  // ---------- low white service building / shop at the back ----------
  const P = 6.95, X0 = 7.6, X1 = 25.6;
  caja(X0, X1, 0, 3.5, P, 7.9, 'liso', MURO);
  caja(X0 - 0.05, X1 + 0.05, 3.5, 4.1, P + 0.1, 7.92, 'metal', AZUL);
  caja(X0 - 0.06, X1 + 0.06, 3.44, 3.54, P - 0.06, 7.94, 'liso', 0xc9ccca);
  for (let i = 1; i < 60; i++) {
    const x = X0 + i * (X1 - X0) / 60;
    caja(x - 0.03, x + 0.03, 3.54, 4.1, P + 0.06, P + 0.12, 'metal', 0x3a5c9b);
  }
  caja(X0, X1, 0, 0.3, P - 0.03, P + 0.02, 'liso', 0x8b8f8e);

  // shop front, between the second and third column pairs
  const op = {vidrio: VID, marco: 0xc9cdcd, grosor: 0.07, saliente: 0.05};
  ventana('frente', 13.4, 15.2, 0.3, 2.45, P, {...op, nx: 2, ny: 2});
  ventana('frente', 15.35, 17.15, 0.05, 2.45, P, {...op, nx: 2});
  ventana('frente', 17.3, 19.1, 0.3, 2.45, P, {...op, nx: 2, ny: 2});
  caja(16.12, 16.17, 0.95, 1.4, P - 0.1, P, 'metal', 0xdddddd);
  caja(16.33, 16.38, 0.95, 1.4, P - 0.1, P, 'metal', 0xdddddd);
  caja(19.25, 20.3, 0.3, 2.45, P - 0.05, P + 0.01, 'liso', 0x5e9d37);
  aviso('frente', 19.3, 20.25, 1.3, 2.35, P - 0.06, 'LUBRICANTES', {fondo: 0x5e9d37, tinta: 0xffffff});
  // electronic invoice banner
  caja(13.4, 20.3, 2.55, 3.38, P - 0.1, P + 0.01, 'liso', 0xf3f4ef);
  caja(13.4, 13.65, 2.55, 3.38, P - 0.115, P, 'liso', 0x6fae36);
  caja(19.2, 20.3, 2.55, 3.38, P - 0.115, P, 'liso', 0x6fae36);
  aviso('frente', 13.7, 19.15, 2.96, 3.34, P - 0.11, 'Solicite su factura electrónica', {fondo: 0xf3f4ef, tinta: 0x25302b});
  aviso('frente', 13.7, 19.15, 2.59, 2.95, P - 0.11, 'antes de iniciar su servicio', {fondo: 0xf3f4ef, tinta: 0x25302b});
  pano('frente', 19.45, 20.05, 2.67, 3.27, P - 0.125, 'liso', 0xf6f6f0);
  rejilla(19.49, 20.01, 2.71, 3.23, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 4 !== 1) pano('frente', a0, a1, y0, y1, P - 0.13, 'liso', 0x1c211f);
  }, {margenX: 0.01, margenY: 0.01});

  // long dark windows of the white wall
  const lar = {vidrio: 0x1e272c, marco: 0x55595a, grosor: 0.06, saliente: 0.04, nx: 3};
  ventana('frente', 8.0, 10.2, 1.5, 2.75, P, lar);
  ventana('frente', 10.6, 12.9, 1.5, 2.75, P, lar);
  ventana('frente', 20.8, 23.0, 1.5, 2.75, P, lar);
  ventana('frente', 23.3, 25.3, 1.5, 2.75, P, lar);

  // rear and side faces of the service building
  rejilla(X0, X1, 1.7, 2.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 7.9, {vidrio: 0x1e272c, marco: 0x55595a, grosor: 0.06, saliente: 0.04, nx: 2});
  }, {margenX: 0.7, margenY: 0.05});
  pano('izq', 7.1, 7.8, 0.05, 2.2, X0 - 0.01, 'metal', 0x6c7274);
  pano('der', 7.1, 7.8, 0.05, 2.2, X1 + 0.01, 'metal', 0x6c7274);
}
