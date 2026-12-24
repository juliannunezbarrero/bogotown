export const medidas = { ancho: 4.0, fondo: 24.1, alto: 3.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8e8d, OSC = 0x4b5053, CLARO = 0xb4b1a6, ACERO = 0x70777a;
  const TEAL = 0x2f6f70, MALLA = 0x686b67, VID = 0x5d7f84;
  const X0 = 0.4, X1 = 3.6, Z0 = 0.5, Z1 = 23.6, H = 2.7;

  // Massing: plinth, long single-storey body, recessed clerestory
  caja(X0 - 0.06, X1 + 0.06, 0, 0.18, Z0 - 0.06, Z1 + 0.06, 'concreto', 0x74746f);
  caja(X0, X1, 0, H, Z0, Z1, 'liso', CLARO);
  caja(X0 + 0.15, X1 - 0.15, H, 2.98, Z0 + 0.15, Z1 - 0.15, 'metal', OSC);

  // Flat projecting steel canopy with edge beams
  caja(0.04, 3.96, 2.96, 3.12, 0.04, 24.06, 'metal', ACERO);
  caja(0, 4, 3.04, 3.24, 0, 0.1, 'metal', OSC);
  caja(0, 4, 3.04, 3.24, 24.0, 24.1, 'metal', OSC);
  caja(0, 0.1, 3.04, 3.24, 0.1, 24.0, 'metal', OSC);
  caja(3.9, 4, 3.04, 3.24, 0.1, 24.0, 'metal', OSC);
  techo(0.1, 3.9, 0.1, 24.0, 3.135, 'metal', 0x9a9f9f);
  for (let i = 1; i < 16; i++) {
    const z = i * 24.1 / 16;
    caja(0.1, 3.9, 3.11, 3.19, z - 0.03, z + 0.03, 'metal', GRIS);
  }
  // Raised roof spine
  caja(1.6, 2.4, 3.1, 3.4, 1.5, 22.6, 'metal', GRIS);

  // Box standing out from a side wall
  const relieve = (cara, a0, a1, y0, y1, d, mat, col) => {
    if (cara === 'izq') caja(X0 - d, X0 + 0.01, y0, y1, a0, a1, mat, col);
    else caja(X1 - 0.01, X1 + d, y0, y1, a0, a1, mat, col);
  };
  const plano = (cara, d) => cara === 'izq' ? X0 - d : X1 + d;

  // Long sides: 8 bays with posters, mesh, shutters and glazing
  const N = 8, L = (Z1 - Z0) / N;
  const carteles = [0x234f7d, 0xb52f68, 0x27395f, 0xd8d3bf, 0x8a5a3c, 0x3d7a5b];

  const malla = (cara, a, b) => {
    relieve(cara, a, b, 0.3, 2.5, 0.02, 'metal', 0x44494a);
    for (let k = 0; k < 13; k++) {
      const y = 0.36 + k * 0.17;
      relieve(cara, a, b, y, y + 0.05, 0.05, 'metal', MALLA);
    }
    for (let k = 0; k <= 4; k++) {
      const c = a + 0.03 + (b - a - 0.06) * k / 4;
      relieve(cara, c - 0.03, c + 0.03, 0.3, 2.5, 0.07, 'metal', GRIS);
    }
  };
  const posters = (cara, a, b, s) => {
    const w = (b - a) / 3;
    for (let k = 0; k < 3; k++) {
      const c0 = a + k * w + 0.07, c1 = a + (k + 1) * w - 0.07;
      relieve(cara, c0, c1, 0.4, 2.45, 0.05, 'metal', GRIS);
      const col = carteles[(s + k) % carteles.length];
      pano(cara, c0 + 0.06, c1 - 0.06, 0.48, 2.37, plano(cara, 0.06), 'liso', col);
      pano(cara, c0 + 0.12, c1 - 0.12, 0.6, 0.95, plano(cara, 0.07), 'liso', 0xe4e1d8);
      pano(cara, c0 + 0.12, c1 - 0.12, 1.75, 1.95, plano(cara, 0.07), 'liso', 0xd9b545);
    }
  };
  const persiana = (cara, a, b) => {
    relieve(cara, a, b, 0.18, 2.35, 0.02, 'metal', 0x8f9391);
    for (let k = 0; k < 12; k++) {
      const y = 0.25 + k * 0.17;
      relieve(cara, a + 0.04, b - 0.04, y, y + 0.09, 0.04, 'metal', 0xa3a7a4);
    }
    relieve(cara, a, b, 2.3, 2.55, 0.14, 'metal', OSC);
  };
  const vitrina = (cara, a, b) => {
    relieve(cara, a, b, 0.18, 0.75, 0.04, 'metal', GRIS);
    ventana(cara, a, b, 0.75, 2.45, plano(cara, 0), { vidrio: VID, marco: OSC, nx: 3, ny: 2 });
  };

  const orden = {
    izq: [0, 1, 1, 2, 0, 3, 2, 1],
    der: [1, 0, 2, 3, 0, 1, 2, 0]
  };
  for (const cara of ['izq', 'der']) {
    for (let i = 0; i < N; i++) {
      const a = Z0 + i * L + 0.16, b = Z0 + (i + 1) * L - 0.16;
      const t = orden[cara][i];
      if (t === 0) posters(cara, a, b, i);
      else if (t === 1) malla(cara, a, b);
      else if (t === 2) persiana(cara, a, b);
      else vitrina(cara, a, b);
    }
    // Posts up to the canopy, with brackets
    for (let i = 0; i <= N; i++) {
      const z = Math.min(Z1 - 0.08, Math.max(Z0 + 0.08, Z0 + i * L));
      relieve(cara, z - 0.07, z + 0.07, 0, 2.98, 0.12, 'metal', ACERO);
      relieve(cara, z - 0.04, z + 0.04, 2.84, 2.98, 0.34, 'metal', OSC);
    }
    relieve(cara, Z0, Z1, 2.58, 2.7, 0.08, 'metal', OSC);
  }

  // Main facade: pale frame with teal glazed IPES panel
  caja(X0, 0.8, 0, 2.7, 0.36, Z0 + 0.01, 'concreto', 0xb9b5a8);
  caja(3.2, X1, 0, 2.7, 0.36, Z0 + 0.01, 'concreto', 0xb9b5a8);
  caja(0.8, 3.2, 2.42, 2.7, 0.36, Z0 + 0.01, 'concreto', 0xb9b5a8);
  caja(0.8, 3.2, 0, 0.35, 0.36, Z0 + 0.01, 'concreto', 0xa5a196);
  ventana('frente', 0.8, 3.2, 0.35, 2.42, Z0, { vidrio: TEAL, marco: GRIS, nx: 2, ny: 2 });
  caja(1.1, 2.9, 1.5, 2.12, 0.41, Z0 + 0.01, 'liso', TEAL);
  aviso('frente', 1.12, 2.88, 1.52, 2.1, 0.4, 'IPES', { fondo: TEAL, tinta: 0xf1f3ee });
  // Slim front canopy columns
  caja(0.12, 0.24, 0, 2.98, 0.14, 0.26, 'metal', ACERO);
  caja(3.76, 3.88, 0, 2.98, 0.14, 0.26, 'metal', ACERO);

  // Back: service door, louvre and columns
  caja(1.35, 2.65, 0, 2.3, Z1 - 0.01, Z1 + 0.05, 'metal', OSC);
  pano('fondo', 1.43, 1.97, 0.12, 2.22, Z1 + 0.06, 'metal', GRIS);
  pano('fondo', 2.03, 2.57, 0.12, 2.22, Z1 + 0.06, 'metal', GRIS);
  caja(2.06, 2.1, 1.0, 1.25, Z1 + 0.04, Z1 + 0.1, 'metal', 0x2e3132);
  for (let k = 0; k < 4; k++) {
    caja(0.65, 3.35, 2.36 + k * 0.08, 2.4 + k * 0.08, Z1 - 0.01, Z1 + 0.05, 'metal', MALLA);
  }
  caja(0.12, 0.24, 0, 2.98, 23.84, 23.96, 'metal', ACERO);
  caja(3.76, 3.88, 0, 2.98, 23.84, 23.96, 'metal', ACERO);
}
