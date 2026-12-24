export const medidas = { ancho: 15.3, fondo: 82.1, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xdcdbd6, LADRILLO = 0xa9604a, LADRILLO2 = 0x96523f;
  const LOSA = 0xc9c5bc, VIDRIO = 0x4d5c68, MARCO = 0x3b3d40, CUBIERTA = 0x8b8984;
  const N = 6, H = 2.75, ALTO = N * H;            // 16.5 m to the roof slab
  const X0 = 0.4, X1 = 14.9;                      // brick body, white panels project from it

  const V = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, nx: nx || 2, ny: 1 });

  const parapeto = (x0, x1, z0, z1, y, h, mat, col) => {
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
  };

  // Three residential blocks along the deep lot
  const bloques = [[0.5, 26], [30, 54], [58, 81.7]];

  bloques.forEach(([z0, z1], b) => {
    caja(X0, X1, 0, ALTO, z0, z1, 'ladrillo', LADRILLO);
    techo(X0, X1, z0, z1, ALTO + 0.02, 'concreto', CUBIERTA);
    parapeto(X0, X1, z0, z1, ALTO, 0.7, 'ladrillo', LADRILLO);

    // concrete base
    caja(X0 - 0.06, X1 + 0.06, 0, 0.35, z0 - 0.06, z1 + 0.06, 'concreto', 0x8f8b84);

    // thin sill lines between brick spandrels and windows
    for (let f = 0; f < N; f++) {
      const y = f * H + 1.02;
      caja(X0 - 0.05, X1 + 0.05, y - 0.08, y, z0 - 0.05, z1 + 0.05, 'concreto', LOSA);
    }

    // Side facades: white blank panels alternating with window columns
    const L = z1 - z0;
    const panel = L * 0.2, hueco = (L - 2 * panel) / 3;
    const huecos = [];
    for (let k = 0; k < 3; k++) {
      const h0 = z0 + k * (hueco + panel);
      huecos.push([h0, h0 + hueco]);
      if (k < 2) {
        const w0 = h0 + hueco, w1 = w0 + panel;
        caja(0.1, X0, 0, ALTO + 0.85, w0, w1, 'liso', BLANCO);
        caja(X1, 15.2, 0, ALTO + 0.85, w0, w1, 'liso', BLANCO);
      }
    }
    for (let f = 0; f < N; f++) {
      const y0 = f * H + 1.02, y1 = f * H + 2.42;
      huecos.forEach(([h0, h1]) => {
        const m = (h0 + h1) / 2;
        [['izq', X0], ['der', X1]].forEach(([cara, p]) => {
          V(cara, h0 + 0.2, m - 0.35, y0, y1, p, 2);
          V(cara, m + 0.35, h1 - 0.2, y0, y1, p, 2);
        });
      });
    }

    // Stair and lift housing, water tank room
    const c = (z0 + z1) / 2;
    caja(5.2, 10.2, ALTO, ALTO + 2.6, c - 2.6, c + 2.6, 'liso', BLANCO2);
    caja(5.05, 10.35, ALTO + 2.6, ALTO + 2.8, c - 2.75, c + 2.75, 'concreto', LOSA);
    V('frente', 6.6, 8.8, ALTO + 1.2, ALTO + 2.1, c - 2.6, 2);
    pano('der', c - 0.5, c + 0.5, ALTO, ALTO + 2.1, 10.23, 'metal', 0x6d7072);

    // Brick chimneys
    [[2.2, z0 + 4], [12.2, z1 - 5]].forEach(([x, z]) => {
      caja(x, x + 1, ALTO, ALTO + 1.9, z, z + 1.2, 'ladrillo', LADRILLO2);
      caja(x - 0.1, x + 1.1, ALTO + 1.9, ALTO + 2.05, z - 0.1, z + 1.3, 'concreto', LOSA);
    });
  });

  // MAIN FACADE: big blank white wall flanked by brick / window corner bays
  const W0 = 3.0, W1 = 12.1;
  caja(W0, W1, 0, ALTO + 0.95, 0.02, 0.5, 'liso', BLANCO);
  caja(W0 - 0.05, W1 + 0.05, ALTO + 0.95, ALTO + 1.05, 0, 0.55, 'concreto', LOSA);
  for (let f = 0; f < N; f++) {
    const y0 = f * H + 1.02, y1 = f * H + 2.42;
    V('frente', X0 + 0.15, W0 - 0.15, y0, y1, 0.5, 2);
    if (f > 0) V('frente', W1 + 0.15, X1 - 0.15, y0, y1, 0.5, 2);
    // brick spandrels standing slightly proud of the windows
    if (f > 0) {
      caja(X0, W0, f * H - 0.3, f * H + 0.92, 0.3, 0.5, 'ladrillo', LADRILLO);
      caja(W1, X1, f * H - 0.3, f * H + 0.92, 0.3, 0.5, 'ladrillo', LADRILLO);
    }
  }
  caja(X0, W0, ALTO - 0.3, ALTO + 0.7, 0.3, 0.5, 'ladrillo', LADRILLO);
  caja(W1, X1, ALTO - 0.3, ALTO + 0.7, 0.3, 0.5, 'ladrillo', LADRILLO);

  // Ground floor entrance in the right-hand bay
  caja(W1 + 0.25, X1 - 0.25, 0, 2.3, 0.4, 0.5, 'metal', MARCO);
  V('frente', W1 + 0.35, X1 - 0.35, 0.1, 2.2, 0.4, 2);
  caja(W1, X1, 2.3, 2.45, 0.05, 0.5, 'concreto', LOSA);

  // Recessed links between blocks (stairs), forming side courtyards
  [[26, 30], [54, 58]].forEach(([z0, z1]) => {
    caja(4, 11.3, 0, ALTO - 0.4, z0, z1, 'liso', BLANCO2);
    techo(4, 11.3, z0, z1, ALTO - 0.38, 'concreto', CUBIERTA);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      V('izq', z0 + 1, z1 - 1, y + 0.9, y + 2.2, 4, 2);
      V('der', z0 + 1, z1 - 1, y + 0.9, y + 2.2, 11.3, 2);
    }
  });

  // BACK FACADE: same composition as the front
  caja(W0, W1, 0, ALTO + 0.95, 81.7, 82.05, 'liso', BLANCO);
  for (let f = 0; f < N; f++) {
    const y0 = f * H + 1.02, y1 = f * H + 2.42;
    V('fondo', X0 + 0.15, W0 - 0.15, y0, y1, 81.7, 2);
    V('fondo', W1 + 0.15, X1 - 0.15, y0, y1, 81.7, 2);
  }
}
