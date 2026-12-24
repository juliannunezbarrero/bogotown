export const medidas = { ancho: 11.3, fondo: 8.0, alto: 12.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xd9dce0, GR = 0x8b9196, DK = 0x1b1c1f;
  const BLUE = 0x1f5f96, STEEL = 0x74797e, GREEN = 0x4f8f35;

  // ---------- main body: ground floor with recessed openings + upper band ----------
  caja(0.12, 8.15, 0, 3.85, 0.5, 7.9, 'liso', W);
  caja(0.12, 8.15, 3.85, 6.2, 0, 7.9, 'liso', W);
  caja(0.12, 2.2, 0, 3.85, 0, 0.5, 'liso', W);
  caja(5.05, 5.75, 0, 3.85, 0, 0.5, 'liso', W);
  caja(7.85, 8.15, 0, 3.85, 0, 0.5, 'liso', W);
  techo(1.1, 7.9, 0.2, 4.2, 6.215, 'concreto', 0x9a9c9c);

  // ---------- tall side walls and front piers framing the terrace ----------
  caja(0.12, 0.45, 6.2, 12, 0, 7.2, 'liso', W);
  caja(0.45, 1.1, 6.2, 12, 0, 0.5, 'liso', W);
  caja(0.08, 0.5, 12, 12.07, 0, 7.24, 'metal', GR);
  caja(0.5, 1.14, 12, 12.07, -0.04, 0.54, 'metal', GR);
  caja(7.9, 8.15, 6.2, 10.9, 0.5, 7.9, 'liso', W2);
  caja(7.2, 8.15, 6.2, 11.3, 0, 0.5, 'liso', W);
  caja(7.16, 8.18, 11.3, 11.37, -0.04, 0.54, 'metal', GR);
  caja(7.88, 8.17, 10.9, 10.95, 0.54, 7.9, 'metal', GR);

  // lower, slightly recessed rear part and back party wall
  caja(0.3, 0.6, 6.2, 10.2, 7.2, 7.9, 'liso', W2);
  caja(0.6, 7.9, 6.2, 10.2, 7.6, 7.9, 'liso', W2);
  caja(0.28, 7.9, 10.2, 10.26, 7.56, 7.92, 'metal', GR);

  // ---------- folded roof with black face behind the terrace ----------
  const R = [[0.45, 11.2], [5.0, 10.1], [6.4, 10.9], [7.9, 10.2]];
  for (let i = 0; i < 3; i++) {
    const a = R[i], b = R[i + 1];
    cuad([a[0], 6.2, 4.26], [b[0], 6.2, 4.26], [b[0], b[1], 4.26], [a[0], a[1], 4.26], 'liso', i === 2 ? W2 : DK);
    // roof planes
    cuad([a[0], a[1], 3.7], [b[0], b[1], 3.7], [b[0], b[1] - 1.1, 7.6], [a[0], a[1] - 1.1, 7.6], 'metal', 0x7d8584);
    // black soffit
    cuad([a[0], a[1] - 0.05, 3.72], [b[0], b[1] - 0.05, 3.72], [b[0], b[1] - 0.2, 4.26], [a[0], a[1] - 0.2, 4.26], 'liso', DK);
    // metal edge
    cuad([a[0], a[1] - 0.12, 3.69], [b[0], b[1] - 0.12, 3.69], [b[0], b[1] + 0.05, 3.69], [a[0], a[1] + 0.05, 3.69], 'metal', 0x4d5855);
  }
  // slanted black panel ending in a point
  cuad([6.38, 7.9, 4.2], [7.35, 8.15, 4.2], [6.42, 10.82, 4.2], [6.38, 10.82, 4.2], 'liso', DK);
  cuad([6.38, 6.2, 4.22], [6.9, 6.2, 4.22], [6.9, 8.05, 4.22], [6.38, 7.92, 4.22], 'liso', W2);

  // ---------- terrace equipment: GALILEO compressor ----------
  caja(2.15, 5.1, 6.2, 8.8, 1.5, 4.1, 'liso', 0xe3e6e8);
  caja(1.2, 2.15, 6.2, 8.7, 1.4, 3.8, 'metal', 0xaeb4b9);
  caja(1.12, 2.6, 8.7, 8.8, 1.0, 3.8, 'metal', 0x2c3a4c);
  // blue edges
  caja(2.15, 5.14, 8.72, 8.84, 1.44, 4.1, 'liso', BLUE);
  caja(5.02, 5.14, 6.2, 8.72, 1.45, 1.6, 'liso', BLUE);
  caja(2.78, 2.96, 6.2, 8.72, 1.46, 1.5, 'liso', BLUE);
  // cabinet details
  caja(1.35, 1.95, 7.95, 8.5, 1.34, 1.4, 'liso', 0x3a4046);
  pano('frente', 1.48, 1.82, 8.1, 8.38, 1.33, 'vidrio', 0x5d6f78);
  caja(1.35, 1.95, 7.2, 7.8, 1.36, 1.4, 'liso', 0xc6cacd);
  pano('frente', 1.42, 1.56, 7.5, 7.65, 1.35, 'liso', 0xc93a34);
  caja(1.35, 2.0, 6.45, 6.7, 1.2, 1.4, 'metal', 0xc3c8cc);
  caja(2.22, 2.7, 8.15, 8.45, 1.25, 1.5, 'metal', 0xbfc4c8);

  // vertical lettering, reading upwards
  const F = {
    G: ['111', '100', '101', '101', '111'],
    A: ['111', '101', '111', '101', '101'],
    L: ['100', '100', '100', '100', '111'],
    I: ['111', '010', '010', '010', '111'],
    E: ['111', '100', '110', '100', '111'],
    O: ['111', '101', '101', '101', '111']
  };
  const word = 'GALILEO', s = 0.08;
  for (let k = 0; k < word.length; k++) {
    const g = F[word[k]];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
      if (g[r][c] === '1') {
        const y = 6.38 + (k * 4 + c) * s, x = 3.05 + r * s;
        pano('frente', x, x + s, y, y + s, 1.485, 'liso', BLUE);
      }
    }
  }

  // big white duct above the compressor, with chamfered left end
  caja(2.9, 5.0, 8.8, 9.65, 2.0, 3.6, 'liso', 0xdfe1e0);
  cuad([2.5, 8.82, 2.5], [2.9, 8.82, 2.0], [2.9, 9.65, 2.0], [2.5, 9.65, 2.5], 'liso', 0xcfd2d2);
  cuad([2.5, 8.82, 2.5], [2.5, 8.82, 3.1], [2.5, 9.65, 3.1], [2.5, 9.65, 2.5], 'liso', 0xc6c9ca);
  cuad([2.5, 8.82, 3.1], [2.9, 8.82, 3.6], [2.9, 9.65, 3.6], [2.5, 9.65, 3.1], 'liso', 0xc6c9ca);
  cuad([2.5, 9.65, 2.5], [2.9, 9.65, 2.0], [2.9, 9.65, 3.6], [2.5, 9.65, 3.1], 'liso', 0xdfe1e0);

  // yellow vent pipes
  for (const x of [1.4, 2.72]) {
    caja(x, x + 0.08, 6.2, 11.2, 0.9, 0.98, 'metal', 0xc29a35);
    caja(x - 0.03, x + 0.11, 11.2, 11.28, 0.87, 1.01, 'metal', 0x6b5a30);
  }
  // goose-neck lamp
  caja(4.8, 4.85, 6.2, 9.0, 1.0, 1.05, 'metal', GR);
  caja(4.4, 4.85, 9.0, 9.05, 1.0, 1.05, 'metal', GR);
  caja(4.4, 4.45, 8.65, 9.0, 1.0, 1.05, 'metal', GR);
  caja(4.32, 4.53, 8.5, 8.65, 0.92, 1.13, 'metal', 0xb9bec2);

  // ---------- terrace railing: four horizontal rails ----------
  for (let i = 0; i < 4; i++) {
    const y = 6.45 + i * 0.27;
    caja(1.1, 7.2, y, y + 0.045, 0.16, 0.205, 'metal', STEEL);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 1.12 + i * 1.505;
    caja(x, x + 0.05, 6.2, 7.3, 0.15, 0.21, 'metal', STEEL);
  }

  // ---------- cornice under the terrace ----------
  caja(0.12, 8.18, 5.62, 5.72, -0.1, 0, 'liso', 0xb4b8bc);
  caja(0.12, 8.18, 5.72, 5.76, -0.13, 0, 'metal', GR);
  // thin joint
  pano('frente', 0.12, 8.15, 5.15, 5.17, -0.006, 'liso', 0xb9bdc1);

  // security camera
  caja(1.2, 1.3, 5.25, 5.4, -0.15, 0, 'metal', 0xc8ccd0);
  caja(1.12, 1.45, 5.2, 5.32, -0.32, -0.15, 'metal', 0xdde0e2);

  // ---------- signs ----------
  caja(2.1, 5.05, 3.85, 4.9, -0.1, 0, 'liso', BLUE);
  aviso('frente', 2.15, 5.0, 4.38, 4.86, -0.11, 'LUBRICACIÓN', { fondo: 0x2a69a6, tinta: 0xffffff });
  cuad([2.1, 3.86, -0.112], [5.05, 3.86, -0.112], [5.05, 4.36, -0.112], [2.1, 4.12, -0.112], 'liso', 0xd9562f);
  aviso('frente', 4.1, 4.85, 3.94, 4.18, -0.12, 'INCAR', { fondo: 0xd9562f, tinta: 0xffffff });
  caja(5.08, 8.15, 3.85, 4.9, -0.12, 0, 'liso', BLUE);
  aviso('frente', 5.15, 8.1, 4.08, 4.8, -0.13, 'EDS NQS 104', { fondo: 0x1d5c8e, tinta: 0xffffff });
  pano('frente', 5.08, 8.15, 3.9, 3.98, -0.13, 'liso', 0x6fb0d0);

  // ---------- ground floor: dark service bay with metal gate ----------
  pano('frente', 2.2, 5.05, 0, 3.85, 0.485, 'liso', 0x23262a);
  for (let i = 0; i <= 18; i++) {
    const x = 2.2 + i * 0.156;
    caja(x, x + 0.035, 0, 3.85, 0.3, 0.335, 'metal', 0x555b60);
  }
  for (const y of [0.08, 1.3, 2.6, 3.72]) caja(2.2, 5.05, y, y + 0.06, 0.28, 0.35, 'metal', 0x555b60);

  // glazed entrance
  caja(5.75, 7.85, 0, 3.85, 0.14, 0.5, 'liso', 0xcfd6d4);
  ventana('frente', 5.8, 7.8, 2.72, 3.78, 0.14, { vidrio: 0x4d7a70, marco: 0xc9d2cf, nx: 2, ny: 1 });
  ventana('frente', 5.8, 6.72, 0.08, 2.68, 0.14, { vidrio: 0x4f8074, marco: 0xc9d2cf, nx: 1, ny: 2 });
  ventana('frente', 6.76, 7.8, 0.08, 2.68, 0.14, { vidrio: 0x4f8074, marco: 0xc9d2cf, nx: 1, ny: 1 });
  caja(6.86, 6.9, 0.95, 1.6, 0.02, 0.14, 'metal', 0xe0e3e4);
  pano('frente', 6.1, 6.3, 1.6, 1.8, 0.07, 'liso', 0xd9b832);
  pano('frente', 7.35, 7.55, 1.6, 1.8, 0.07, 'liso', 0xd9b832);

  // ---------- BIOMAX logo on the left wall ----------
  // u: left to right as seen from the street, centred on the logo
  const ZC = 4.1;
  const leaf = (u0, u1, y0, y1) => {
    const du = (u1 - u0), dy = (y1 - y0);
    const shape = (g, x, m, c) => {
      const a = u0 - g, b = u1 + g, d = y0 - g, e = y1 + g;
      const P = [[a, d], [b - du * 0.35, d], [b - du * 0.08, d + dy * 0.12], [b, d + dy * 0.4],
        [b, e], [a + du * 0.35, e], [a + du * 0.08, e - dy * 0.12], [a, e - dy * 0.4]]
        .map(q => [x, q[1], ZC - q[0]]);
      cuad(P[0], P[1], P[2], P[3], m, c);
      cuad(P[0], P[3], P[4], P[7], m, c);
      cuad(P[4], P[5], P[6], P[7], m, c);
    };
    caja(0.075, 0.12, y0 + dy * 0.25, y1 - dy * 0.25, ZC - u1 + du * 0.2, ZC - u0 - du * 0.2, 'metal', 0xb9bfc2);
    shape(0.07, 0.07, 'liso', 0xc3c9c8);
    shape(0, 0.05, 'liso', GREEN);
    // darker lower half gives the leaf its fold
    cuad([0.042, y0 + dy * 0.1, ZC - u0 - du * 0.1], [0.042, y0 + dy * 0.12, ZC - u1 + du * 0.4],
      [0.042, y0 + dy * 0.45, ZC - u1 + du * 0.12], [0.042, y1 - dy * 0.12, ZC - u1 + du * 0.1], 'liso', 0x35702b);
  };
  leaf(0.06, 1.25, 10.4, 11.35);
  leaf(-0.85, -0.08, 10.4, 11.0);
  leaf(-1.15, -0.08, 9.5, 10.25);
  leaf(0.06, 0.95, 9.65, 10.25);
  caja(0.05, 0.12, 8.78, 9.36, ZC - 1.55, ZC + 1.55, 'metal', 0xbcc3c2);
  aviso('izq', ZC - 1.5, ZC + 1.5, 8.82, 9.32, 0.04, 'BIOMAX', { fondo: 0xdfe4e1, tinta: 0x2f6a35 });

  // ---------- low set-back annex on the right ----------
  caja(8.15, 11.1, 0, 4.2, 3.65, 7.8, 'liso', W);
  caja(8.15, 11.15, 4.2, 4.3, 3.58, 7.84, 'metal', GR);
  ventana('frente', 9.7, 10.8, 1.1, 2.9, 3.65, { vidrio: 0x55757a, marco: 0xd5dadc, nx: 2, ny: 2 });
  ventana('frente', 8.45, 9.35, 0.05, 2.5, 3.65, { vidrio: 0x4f8074, marco: 0xc9d2cf, nx: 1, ny: 2 });
  caja(8.15, 11.1, 3.2, 3.5, 3.6, 3.65, 'liso', GREEN);
  ventana('der', 4.4, 5.6, 1.1, 2.7, 11.1, { vidrio: 0x55757a, marco: 0xd5dadc, nx: 2, ny: 1 });
  ventana('der', 6.1, 7.3, 1.1, 2.7, 11.1, { vidrio: 0x55757a, marco: 0xd5dadc, nx: 2, ny: 1 });
  caja(9.2, 10.1, 4.3, 4.85, 5.2, 6.1, 'metal', 0xb5babd);

  // blank party walls: subtle base course on the visible left side
  caja(0.09, 0.12, 0, 0.35, 0, 7.9, 'concreto', 0xa3a5a6);
}
