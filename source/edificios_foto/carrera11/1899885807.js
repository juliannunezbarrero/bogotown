export const medidas = { ancho: 22.1, fondo: 54.3, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BASE = 3.0, H = 3.5, N = 6, LOSA = 0.28;
  const TOP = BASE + H * N;
  const X0 = 1.5, X1 = 20.9, Z0 = 0.7, Z1 = 53.6;
  const CONC = 0xb8b1a4, BLANCO = 0xdad8d2;
  const verdes = [0x2f7d3c, 0x4f9a36, 0x2c6b50, 0x74b83e, 0x3a8a3a, 0x86a596, 0x2a7347, 0x5fa83a, 0x9fb0a6, 0x34804f];
  const tono = (i, j, s) => verdes[(i * 7 + j * 3 + ((i * i + j * 5 + s) % 11)) % verdes.length];

  // ---------- main volume ----------
  caja(X0, X1, BASE, TOP, Z0, Z1, 'liso', 0x4c6654);
  for (let j = 0; j <= N; j++) {
    const y = BASE + H * j;
    caja(1.0, 21.3, y, y + LOSA, 0.05, 54.2, 'concreto', CONC);
  }

  // ---------- ground floor, with open undercroft on the right ----------
  caja(X0, 11.5, 0, BASE, Z0, Z1, 'concreto', 0xcfccc4);
  caja(11.5, 17.5, 0, BASE, 12, Z1, 'concreto', 0x8d8a84);
  caja(17.5, X1, 0, BASE, 40, Z1, 'concreto', 0xb0aca3);
  cuad([1.0, BASE - 0.01, 0.05], [21.3, BASE - 0.01, 0.05], [21.3, BASE - 0.01, 54.2], [1.0, BASE - 0.01, 54.2], 'concreto', 0x8f8b84);
  for (let k = 0; k < 5; k++) {
    const z = 0.9 + k * 8;
    caja(20.1, 20.8, 0, BASE, z, z + 0.7, 'concreto', 0xbdb5a6);
  }
  caja(14.6, 15.2, 0, BASE, 6, 6.6, 'concreto', 0xa9a295);
  // glazing at the back of the undercroft
  ventana('frente', 12.0, 14.4, 0.1, 2.7, 12, {vidrio: 0x26302f, marco: 0x55595a, nx: 2, saliente: 0.05});
  ventana('frente', 14.7, 17.1, 0.1, 2.7, 12, {vidrio: 0x26302f, marco: 0x55595a, nx: 2, saliente: 0.05});
  for (let k = 0; k < 5; k++) {
    const z = 13.5 + k * 5.2;
    ventana('der', z, z + 4, 0.1, 2.7, 17.5, {vidrio: 0x2a3634, marco: 0x6a6e6e, nx: 3});
  }
  // ribbon window under the first slab
  ventana('frente', 2.2, 11.1, 1.95, 2.85, Z0, {vidrio: 0x2d3a3b, marco: 0xe2e2de, nx: 10, saliente: 0.06});
  // slanted white wall beside the undercroft
  cuad([11.5, 0, 0.68], [12.5, 0, 0.68], [15.0, BASE, 0.68], [11.5, BASE, 0.68], 'liso', BLANCO);
  cuad([12.5, 0, 0.68], [15.0, BASE, 0.68], [15.0, BASE, 5], [12.5, 0, 5], 'liso', 0xc9c6bf);

  // planter wall, sign and steps
  caja(1.5, 9.0, 0, 1.25, -1.2, Z0, 'concreto', 0xc9c5bc);
  caja(1.6, 8.9, 1.25, 1.5, -0.7, 0.3, 'liso', 0x4c7434);
  caja(1.5, 5.6, 1.25, 2.4, -1.2, -0.8, 'liso', 0x54352b);
  caja(1.5, 5.6, 2.4, 2.58, -1.1, -0.8, 'liso', 0x55803a);
  aviso('frente', 1.7, 5.4, 1.35, 2.3, -1.23, 'ean', {fondo: 0x54352b, tinta: 0x1d1715});
  for (let k = 0; k < 5; k++) {
    caja(9.0, 11.4, 0, 0.25 * (k + 1), -1.2 + k * 0.36, Z0, 'ladrillo', 0x9a6a55);
  }
  baranda('frente', 9.0, 11.4, 1.25, 0.45, {alto: 0.95, color: 0x3c4042, cada: 0.4});

  // ---------- main facade ----------
  const VA = 3.0, VB = 10.0; // bay of open windows on the left
  for (let j = 0; j < N; j++) {
    const y0 = BASE + H * j + LOSA, y1 = BASE + H * (j + 1);
    const abierto = j < 5;
    // pale translucent panes behind the fins
    const desde = abierto ? VB : X0;
    const n = abierto ? 10 : 18;
    const w = (X1 - desde) / n;
    for (let i = 0; i < n; i++) {
      const c = [0x9db0a8, 0x8a9f98, 0xaebbb5, 0x7f968c][(i * 3 + j) % 4];
      pano('frente', desde + i * w + 0.04, desde + (i + 1) * w - 0.04, y0, y1, Z0 - 0.02, 'vidrio', c);
    }
    if (abierto) {
      pano('frente', X0, VA, y0, y1, Z0 - 0.02, 'vidrio', 0x4f7a62);
      ventana('frente', VA, VB, y0, y1 - 0.25, Z0, {vidrio: 0x1d2829, marco: 0x9a9c96, nx: 5, saliente: 0.05});
      if (j > 0) baranda('frente', VA, VB, y0, 0.52, {alto: 1.1, color: 0xaab5b1, vidrio: 0xa9c4c0});
    }
    // vertical fins, wider apart in front of the open bay
    let x = 1.08, i = 0;
    while (x < 20.95) {
      const enVano = abierto && x > VA - 0.3 && x < VB;
      const ancho = (i * 5 + j * 3) % 7 < 2 ? 0.34 : 0.15;
      caja(x, x + ancho, y0, y1, 0.1, 0.42, 'liso', tono(i, j, 1));
      x += enVano ? 0.68 : 0.46;
      i++;
    }
  }

  // ---------- projecting box windows ----------
  // [z0, z1, y0, y1]
  const cajasDer = [
    [9.5, 12.5, 14.2, 17.6],
    [18.5, 21.5, 14.0, 17.4],
    [12.0, 15.0, 7.2, 10.6],
    [17.0, 20.0, 9.0, 12.4],
    [27.5, 30.5, 10.6, 14.0],
    [35.0, 38.0, 12.2, 15.6]
  ];
  const cajasIzq = [
    [7.0, 10.5, 7.0, 10.0],
    [19.0, 22.0, 13.8, 17.2],
    [31.0, 34.0, 10.4, 13.8]
  ];
  for (const [a, b, c, d] of cajasDer) {
    caja(X1, 22.0, c, d, a, b, 'liso', 0xc6c8c4);
    cuad([X1, c, a], [22.0, c, a], [22.0, c, b], [X1, c, b], 'liso', 0xa5a8a4);
    ventana('der', a + 0.15, b - 0.15, c + 0.15, d - 0.15, 22.0, {vidrio: 0x46565a, marco: 0xdadcd8, saliente: 0.06, nx: 2});
  }
  for (const [a, b, c, d] of cajasIzq) {
    caja(0.1, X0, c, d, a, b, 'liso', 0xdededa);
    cuad([0.1, c, a], [X0, c, a], [X0, c, b], [0.1, c, b], 'liso', 0xb5b7b3);
    ventana('izq', a + 0.15, b - 0.15, c + 0.15, d - 0.15, 0.1, {vidrio: 0x46565a, marco: 0xe4e4e0, saliente: 0.06, nx: 2});
  }
  const tapado = (lista, z, y0, y1) => {
    for (const [a, b, c, d] of lista) {
      if (z > a && z + 0.3 < b && y0 >= c && y1 <= d) return true;
    }
    return false;
  };

  // ---------- side facades ----------
  const NS = 47, paso = 53.2 / NS;
  for (let j = 0; j < N; j++) {
    const y0 = BASE + H * j + LOSA, y1 = BASE + H * (j + 1);
    for (let k = 0; k < 8; k++) {
      const a = Z0 + k * (Z1 - Z0) / 8, b = Z0 + (k + 1) * (Z1 - Z0) / 8;
      const c = [0x3f5f4f, 0x567a66, 0x35524a][(k + j) % 3];
      pano('der', a + 0.05, b - 0.05, y0, y1, X1 + 0.02, 'vidrio', c);
      pano('izq', a + 0.05, b - 0.05, y0, y1, X0 - 0.02, 'vidrio', c);
    }
    for (let i = 0; i < NS; i++) {
      const z = 0.5 + i * paso;
      const g = (i * 5 + j * 3) % 7 < 3 ? 0.55 : 0.3;
      const esquina = j === 0 && z > 0.9 && z < 10;
      if (!esquina && !tapado(cajasDer, z, y0, y1)) {
        caja(X1 + 0.04, 21.24, y0, y1, z, z + g, 'liso', tono(i, j, 4));
      }
      if (!tapado(cajasIzq, z, y0, y1)) {
        caja(1.06, X0 - 0.04, y0, y1, z, z + g, 'liso', tono(i + 3, j, 7));
      }
    }
  }
  // concrete-framed glazed corner on the first level, right side
  {
    const y0 = BASE + LOSA, y1 = BASE + H;
    caja(X1, 21.25, y0, y1, 0.95, 1.5, 'concreto', CONC);
    caja(X1, 21.25, y0, y1, 9.6, 10.1, 'concreto', CONC);
    caja(X1, 21.25, y1 - 0.5, y1, 1.5, 9.6, 'concreto', CONC);
    ventana('der', 1.5, 9.6, y0, y1 - 0.5, X1 + 0.05, {vidrio: 0x2b3b3a, marco: 0x5c6462, nx: 5, ny: 2});
  }
  // left side ground-floor windows
  for (let k = 0; k < 7; k++) {
    const z = 4 + k * 7;
    ventana('izq', z, z + 4, 1.2, 2.7, X0, {vidrio: 0x2d3a3b, marco: 0xd5d5d0, nx: 3});
  }

  // ---------- back facade ----------
  for (let j = 0; j < N; j++) {
    const y0 = BASE + H * j + LOSA, y1 = BASE + H * (j + 1);
    for (let k = 0; k < 4; k++) {
      const a = X0 + k * 4.85;
      pano('fondo', a + 0.05, a + 4.8, y0, y1, Z1 + 0.02, 'vidrio', (k + j) % 2 ? 0x567a66 : 0x3f5f4f);
    }
    for (let i = 0; i < 18; i++) {
      const x = 1.1 + i * 1.14;
      const g = (i + j * 2) % 5 < 2 ? 0.5 : 0.28;
      caja(x, x + g, y0, y1, Z1 + 0.05, 54.1, 'liso', tono(i, j, 9));
    }
  }
  caja(9.5, 11.7, 0, 2.4, Z1, 53.7, 'metal', 0x5b6163);

  // ---------- roof ----------
  const R = TOP + LOSA;
  techo(1.3, 21.0, 0.35, 53.9, R + 0.02, 'concreto', 0x8f908b);
  // thin metal edge
  caja(1.0, 21.3, R, R + 0.14, 0.05, 0.25, 'metal', 0x6d7a70);
  caja(1.0, 21.3, R, R + 0.14, 54.0, 54.2, 'metal', 0x6d7a70);
  caja(1.0, 1.2, R, R + 0.14, 0.25, 54.0, 'metal', 0x6d7a70);
  caja(21.1, 21.3, R, R + 0.14, 0.25, 54.0, 'metal', 0x6d7a70);
  // plant rooms and skylights, set back from the street
  caja(8.0, 14.0, R, R + 1.5, 24, 31, 'concreto', 0xa7a59e);
  caja(12.6, 13.6, R, R + 0.6, 3.0, 4.0, 'metal', 0x8b8f8d);
  for (let k = 0; k < 3; k++) {
    caja(9, 13, R, R + 0.45, 9 + k * 4.5, 11.5 + k * 4.5, 'vidrio', 0x6f8a8c);
  }
  caja(6, 9, R, R + 1.1, 40, 43, 'metal', 0x9a9d9a);
  caja(12, 15, R, R + 1.1, 40, 43, 'metal', 0x9a9d9a);
  // lightning rods
  for (const [x, z] of [[1.4, 0.5], [20.8, 0.5], [20.8, 27], [1.4, 53.6], [20.8, 53.6]]) {
    caja(x, x + 0.07, R, 26.35, z, z + 0.07, 'metal', 0x6b6e6e);
  }
}
