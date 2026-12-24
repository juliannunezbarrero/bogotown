export const medidas = { ancho: 12.6, fondo: 16.3, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9ea, VERDE = 0x1d2f2a, MADERA = 0x35261f, LADR = 0x8c5140;
  const TEJA = 0x80604e, TEJA2 = 0x96705a, PIEDRA = 0xa8987c, VID = 0x656b76;
  const XL = 2.6, XS = 12.2, ZB = 13.3;

  // roof profile along the facade (ridge runs front to back)
  const P = [[2.6, 5.9], [6.6, 7.2], [10.0, 7.95], [12.2, 7.5]];
  const alturaEn = (x) => {
    let k = 0;
    while (k < P.length - 2 && x > P[k + 1][0]) k++;
    const a = P[k], b = P[k + 1];
    return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  };

  // ---------- main volume ----------
  caja(XL, XS, 0, 5.9, 0, ZB, 'liso', BLANCO);
  for (let k = 0; k < P.length - 1; k++) {
    const a = P[k], b = P[k + 1];
    for (const z of [0, ZB]) {
      cuad([a[0], 5.9, z], [b[0], 5.9, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', BLANCO);
    }
  }
  caja(XL, XS, 0, 0.3, -0.03, 0, 'liso', 0xcfcfcd);

  // ---------- right side: stone wall, then white party wall ----------
  caja(XS, 12.56, 0, 7.95, -0.08, 5.2, 'concreto', PIEDRA);
  caja(XS, 12.56, 0, 7.5, 5.2, ZB, 'liso', BLANCO);
  const tonos = [0xb9a886, 0x9a8b72, 0xc4b594, 0x8d8371, 0xad9468, 0xbdb3a0];
  for (let j = 0; j < 16; j++) {
    const y0 = 0.05 + j * 0.49;
    // front edge stones
    const c = 12.33 + 0.1 * ((j * 7) % 3) / 2;
    const s = 0.05 * ((j * 5) % 3);
    cuad([12.22, y0, -0.095], [c - 0.015, y0 + s, -0.095], [c - 0.015, y0 + 0.44, -0.095], [12.22, y0 + 0.4, -0.095], 'concreto', tonos[(j * 5) % 6]);
    cuad([c + 0.015, y0, -0.095], [12.55, y0 + 0.03, -0.095], [12.55, y0 + 0.43, -0.095], [c + 0.015, y0 + 0.4 - s / 2, -0.095], 'concreto', tonos[(j * 5 + 2) % 6]);
    // side stones
    for (let i = 0; i < 8; i++) {
      const d = (j % 2) * 0.2;
      const z0 = -0.05 + i * 0.63 + d;
      const z1 = Math.min(5.17, z0 + 0.58);
      const e = 0.04 * ((i * 3 + j * 5) % 4);
      cuad([12.575, y0 + e / 2, z0], [12.575, y0, z1 - e], [12.575, y0 + 0.43, z1], [12.575, y0 + 0.45 - e, z0 + e], 'concreto', tonos[(i * 5 + j * 7 + i * j) % 6]);
    }
  }

  // ---------- tiled roof ----------
  const G = 0.15;
  const tramo = (xi, z0, z1) => {
    const Q = [[xi, alturaEn(xi)], P[1], P[2], P[3]];
    for (let k = 0; k < 3; k++) {
      const a = Q[k], b = Q[k + 1];
      const A = a[1] + G, B = b[1] + G;
      cuad([a[0], A, z0], [b[0], B, z0], [b[0], B, z1], [a[0], A, z1], 'liso', TEJA);
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', 0x6a5444);
      for (const z of [z0, z1]) {
        cuad([a[0], a[1], z], [b[0], b[1], z], [b[0], B, z], [a[0], A, z], 'liso', 0x6b4c3d);
      }
      const n = Math.floor((z1 - z0) / 0.36);
      const w = (z1 - z0) / n;
      for (let i = 0; i < n; i++) {
        const c = z0 + (i + 0.5) * w;
        const col = (i + k) % 3 === 0 ? TEJA2 : TEJA;
        cuad([a[0], A, c - 0.13], [b[0], B, c - 0.13], [b[0], B + 0.07, c], [a[0], A + 0.07, c], 'liso', col);
        cuad([a[0], A + 0.07, c], [b[0], B + 0.07, c], [b[0], B, c + 0.13], [a[0], A, c + 0.13], 'liso', col);
      }
    }
    const y = Q[0][1];
    cuad([xi, y, z0], [xi, y, z1], [xi, y + G, z1], [xi, y + G, z0], 'liso', 0x6b4c3d);
  };
  tramo(2.1, -0.42, 6.6);
  tramo(2.6, 6.6, ZB + 0.25);
  cuad([12.2, 7.5, 5.2], [12.2, 7.65, 5.2], [12.2, 7.65, ZB], [12.2, 7.5, ZB], 'liso', 0x6b4c3d);

  // rafter tails under the front verge
  for (let i = 0; i < 20; i++) {
    const x = 2.7 + i * 0.49;
    const y = Math.min(alturaEn(x), alturaEn(x + 0.1));
    caja(x, x + 0.1, y - 0.13, y + 0.03, -0.34, 0, 'liso', MADERA);
  }
  // rafter tails under the left eave
  for (let i = 0; i < 12; i++) {
    const z = 0.1 + i * 0.55;
    caja(2.2, 2.62, 5.68, 5.82, z, z + 0.1, 'liso', MADERA);
  }
  // three little wooden pegs near the ridge
  for (let i = 0; i < 3; i++) {
    const x = 9.65 + i * 0.36;
    caja(x, x + 0.07, 6.95, 7.2, -0.14, 0, 'liso', MADERA);
  }

  // gutter and downpipe
  caja(2.02, 2.14, 5.68, 5.82, -0.42, 6.55, 'metal', VERDE);
  caja(2.04, 2.14, 5.38, 5.75, -0.14, -0.03, 'metal', VERDE);
  caja(2.04, 2.82, 5.33, 5.44, -0.14, -0.03, 'metal', VERDE);
  caja(2.7, 2.82, 0, 5.4, -0.14, 0, 'metal', VERDE);

  // ---------- front windows ----------
  const V = (x0, x1, y0, y1, nx, ny) =>
    ventana('frente', x0, x1, y0, y1, 0, {vidrio: VID, marco: VERDE, grosor: 0.07, saliente: 0.06, nx, ny});
  // upper floor
  V(4.65, 5.97, 4.22, 5.7, 3, 4);
  V(5.97, 7.3, 4.22, 5.7, 3, 4);
  caja(4.3, 7.6, 5.7, 5.85, -0.2, 0, 'liso', MADERA);
  caja(4.5, 7.5, 4.05, 4.22, -0.15, 0, 'ladrillo', LADR);
  V(10.6, 12.1, 4.22, 5.7, 3, 4);
  caja(10.2, 12.2, 5.7, 5.85, -0.2, 0, 'liso', MADERA);
  caja(10.5, 12.2, 4.05, 4.22, -0.15, 0, 'ladrillo', LADR);
  // yellow flower pot on the sill
  caja(6.85, 7.05, 4.22, 4.38, -0.14, -0.06, 'liso', 0xd9b92e);
  // ground floor
  for (let i = 0; i < 3; i++) V(4.55 + i * 1.4, 5.95 + i * 1.4, 0.88, 2.76, 3, 4);
  for (let i = 0; i < 2; i++) V(9.15 + i * 1.475, 10.625 + i * 1.475, 0.88, 2.76, 3, 4);
  caja(4.15, 12.2, 2.76, 2.93, -0.22, 0, 'liso', MADERA);
  caja(4.45, 8.85, 0.7, 0.88, -0.16, 0, 'ladrillo', LADR);
  caja(9.05, 12.2, 0.7, 0.88, -0.16, 0, 'ladrillo', LADR);

  // ---------- low left annex with wooden door and railed terrace ----------
  caja(1.42, XL, 0, 2.95, 0.3, 6.55, 'liso', BLANCO);
  caja(1.4, XL, 2.95, 3.08, 0.22, 0.52, 'liso', 0xdcdcda);
  caja(1.4, 1.6, 2.95, 3.08, 0.52, 6.55, 'liso', 0xdcdcda);
  techo(1.6, XL, 0.52, 6.55, 2.97, 'concreto', 0x9b8f84);
  caja(1.5, 2.5, 0, 2.2, 0.25, 0.3, 'liso', 0x2e211b);
  for (let i = 0; i < 5; i++) {
    const x = 1.56 + i * 0.178;
    caja(x, x + 0.165, 0.04, 2.13, 0.21, 0.25, 'liso', i % 2 ? 0x643426 : 0x6f3b2b);
  }
  caja(2.33, 2.38, 1.0, 1.12, 0.17, 0.21, 'metal', 0x2a2a2a);
  baranda('frente', 1.45, 2.58, 3.08, 0.4, {alto: 1.5, color: 0x1b2220, cada: 0.14});
  baranda('izq', 0.4, 6.5, 3.08, 1.5, {alto: 1.5, color: 0x1b2220, cada: 0.18});

  // ---------- left side windows ----------
  const lado = (z0, z1, y0, y1) => {
    ventana('izq', z0, z1, y0, y1, XL, {vidrio: VID, marco: VERDE, nx: 3, ny: 3});
    caja(XL - 0.12, XL, y1, y1 + 0.13, z0 - 0.2, z1 + 0.2, 'liso', MADERA);
    caja(XL - 0.1, XL, y0 - 0.14, y0, z0 - 0.1, z1 + 0.1, 'ladrillo', LADR);
  };
  lado(8.0, 9.5, 4.1, 5.35);
  lado(10.7, 12.2, 4.1, 5.35);
  lado(8.0, 9.5, 1.0, 2.5);

  // ---------- low rear volume ----------
  caja(0.05, 12.55, 0, 2.9, ZB, 16.05, 'liso', BLANCO);
  inclinado(0.02, 12.58, 3.55, ZB, 2.95, 16.15, 'liso', TEJA);
  for (const x of [0.05, 12.55]) {
    cuad([x, 2.9, ZB], [x, 2.9, 16.05], [x, 2.97, 16.05], [x, 3.55, ZB], 'liso', BLANCO);
  }
  cuad([0.05, 2.9, ZB], [XL, 2.9, ZB], [XL, 3.55, ZB], [0.05, 3.55, ZB], 'liso', BLANCO);
  caja(0.02, 12.58, 2.85, 2.97, 16.02, 16.15, 'liso', 0x6b4c3d);
  for (let i = 0; i < 34; i++) {
    const x = 0.12 + i * 0.365;
    cuad([x, 3.55, ZB], [x + 0.12, 3.61, ZB], [x + 0.12, 3.01, 16.15], [x, 2.95, 16.15], 'liso', TEJA2);
    cuad([x + 0.12, 3.61, ZB], [x + 0.24, 3.55, ZB], [x + 0.24, 2.95, 16.15], [x + 0.12, 3.01, 16.15], 'liso', TEJA);
  }
  // back openings
  for (const x of [1.0, 7.0, 9.8]) {
    ventana('fondo', x, x + 1.7, 0.95, 2.35, 16.05, {vidrio: VID, marco: VERDE, nx: 3, ny: 3});
    caja(x - 0.1, x + 1.8, 0.82, 0.95, 16.05, 16.15, 'ladrillo', LADR);
  }
  caja(4.4, 5.4, 0, 2.2, 16.05, 16.1, 'liso', 0x643426);
  for (const x of [4.2, 7.0, 9.8]) {
    ventana('fondo', x, x + 1.6, 4.2, 5.6, ZB, {vidrio: VID, marco: VERDE, nx: 3, ny: 3});
    caja(x - 0.2, x + 1.8, 5.6, 5.73, ZB, ZB + 0.13, 'liso', MADERA);
    caja(x - 0.1, x + 1.7, 4.06, 4.2, ZB, ZB + 0.12, 'ladrillo', LADR);
  }

  // brick chimney near the left eave
  caja(3.1, 3.7, 5.8, 7.3, 10.6, 11.2, 'ladrillo', 0x9a5038);
  caja(3.03, 3.77, 7.3, 7.42, 10.53, 11.27, 'concreto', 0x8a7f76);
}
