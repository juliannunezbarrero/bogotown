export const medidas = { ancho: 4.5, fondo: 6.6, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H0 = 8.2, H1 = 8.6, YP = 4.55;
  const zf = x => x * 0.5 / 4.4;                 // oblique front line
  const zb = x => 5.8 + x * 0.8 / 4.5;           // oblique back line
  const top = x => H0 + (H1 - H0) * x / 4.5;
  const GRIS = 0xa9abad, GRIS2 = 0x93969a, LAD = 0x8b7a68, LADN = 0xa8785a;
  const CONC = 0x8d877d, OSC = 0x4a4a4b;

  // Quad lying on the oblique facade, d metres in front of it
  const f = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, zf(x0) - d], [x1, y0, zf(x1) - d], [x1, y1, zf(x1) - d], [x0, y1, zf(x0) - d], mat, col);
  // Free stroke on the facade
  const trazo = (x0, y0, x1, y1, g, d, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    const P = (x, y) => [x, y, zf(x) - d];
    cuad(P(x0 + nx, y0 + ny), P(x1 + nx, y1 + ny), P(x1 - nx, y1 - ny), P(x0 - nx, y0 - ny), 'liso', col);
  };

  // Solid core
  caja(0.02, 4.38, 0, 8.15, 0.52, 5.78, 'concreto', CONC);

  // Main facade: exposed masonry below, grey sheet cladding above
  f(0, 4.4, 0, YP, 0, 'ladrillo', LAD);
  cuad([0, YP, 0], [4.4, YP, 0.5], [4.4, top(4.4), 0.5], [0, top(0), 0], 'liso', GRIS);
  f(0, 4.4, 0, 0.28, 0.02, 'concreto', 0x9a958b);
  f(0, 4.4, 3.28, 3.42, 0.012, 'concreto', 0x77716a);
  f(0, 4.4, YP - 0.1, YP + 0.04, 0.03, 'metal', 0x6d6e70);

  // Sheet joints
  for (let i = 1; i < 15; i++) {
    const x = i * 4.4 / 15;
    f(x - 0.012, x + 0.012, YP + 0.04, 6.45, 0.015, 'metal', GRIS2);
  }
  for (let i = 1; i < 4; i++) {
    const x = i * 1.1;
    f(x - 0.012, x + 0.012, 6.5, top(x) - 0.1, 0.012, 'metal', 0x9c9fa2);
  }

  // Row of anti-climb spikes
  f(0, 4.4, 6.44, 6.51, 0.05, 'metal', 0x77797b);
  cuad([0, 6.51, -0.05], [4.4, 6.51, 0.45], [4.4, 6.51, 0.5], [0, 6.51, 0], 'metal', 0x77797b);
  for (let i = 0; i < 24; i++) {
    const x = 0.08 + i * 0.184;
    f(x - 0.012, x + 0.012, 6.46, 6.86, 0.05, 'metal', 0x5c5e60);
  }

  // Facade windows, on small jamb boxes that take up the oblique angle.
  // Same three openings as in the photos, drawn larger than real to meet the minimum glass area.
  const vent = (x0, x1, y0, y1, nx, ny) => {
    const p = zf(x0) - 0.02;
    caja(x0, x1, y0, y1, p, p + 0.3, 'concreto', 0x85868a);
    ventana('frente', x0, x1, y0, y1, p, { vidrio: 0x39434b, marco: 0xc9cbcc, grosor: 0.05, saliente: 0.05, nx, ny });
  };
  vent(0.08, 1.65, 6.93, 8.05, 3, 2);
  vent(0.9, 2.5, 5.55, 6.38, 3, 1);
  vent(1.15, 2.75, 4.68, 5.38, 3, 1);

  // Graffiti: strokes with a dark outline
  const letra = (segs, x, y, w, h, g, col) => {
    for (const s of segs)
      trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, g + 0.09, 0.024, 0x25242a);
    for (const s of segs)
      trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, g, 0.034, col);
  };
  const N = [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]];
  const L = [[0, 1, 0, 0], [0, 0, 1, 0]];
  const E = [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]];
  const T = [[0, 1, 1, 1], [0.5, 1, 0.5, 0]];
  const U = [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]];
  const O = [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]];
  const PLATA = 0xb9b9ba, LILA = 0xa79fb0;
  [N, L, E, T].forEach((s, i) => letra(s, 0.3 + i * 0.98, 3.6, 0.62, 0.62, 0.15, PLATA));
  [U, O, U, O].forEach((s, i) => letra(s, 0.3 + i * 0.98, 2.35, 0.64, 0.65, 0.17, 0xc4c4c6));
  f(0.15, 4.3, 0.4, 1.95, 0.014, 'liso', 0x6f6a6c);
  letra(T, 0.35, 0.6, 0.95, 1.1, 0.26, LILA);
  letra(U, 2.05, 0.6, 0.75, 1.1, 0.26, LILA);
  letra(N, 3.25, 0.6, 0.75, 1.1, 0.24, LILA);
  const rombo = (x, y, r, d, col) => cuad(
    [x - r, y, zf(x - r) - d], [x, y - r * 1.25, zf(x) - d],
    [x + r, y, zf(x + r) - d], [x, y + r * 1.25, zf(x) - d], 'liso', col);
  rombo(1.65, 1.2, 0.38, 0.04, 0x2b2829);
  rombo(1.65, 1.2, 0.32, 0.048, 0xc9a548);
  rombo(1.65, 1.2, 0.1, 0.056, 0x3a3432);

  // Left party wall
  cuad([0, 0, 0], [0, 0, 5.8], [0, H0, 5.8], [0, H0, 0], 'ladrillo', LADN);
  // Right party wall
  cuad([4.4, 0, 0.5], [4.5, 0, 6.6], [4.5, H1, 6.6], [4.4, top(4.4), 0.5], 'ladrillo', LADN);
  // Concrete floor bands on both sides
  for (const y of [2.75, 5.5]) {
    cuad([0, y, 0], [0, y, 5.8], [0, y + 0.2, 5.8], [0, y + 0.2, 0], 'concreto', CONC);
    cuad([4.402, y, 0.5], [4.5, y, 6.5], [4.5, y + 0.2, 6.5], [4.402, y + 0.2, 0.5], 'concreto', CONC);
  }

  // Back wall
  cuad([0, 0, 5.8], [4.5, 0, 6.6], [4.5, H1, 6.6], [0, H0, 5.8], 'ladrillo', 0x9c745b);
  for (const y of [3.7, 6.4]) {
    for (const x of [0.7, 2.7]) {
      const p = zb(x + 1) - 0.02;
      caja(x, x + 1, y, y + 1, p - 0.25, p, 'concreto', CONC);
      ventana('fondo', x, x + 1, y, y + 1, p, { vidrio: 0x3b464e, marco: 0xb8babb, nx: 2, saliente: 0.04 });
    }
  }

  // Gently sloping sheet roof with corrugation lines
  cuad([0, H0, 0], [4.4, top(4.4), 0.5], [4.5, H1, 6.6], [0, H0, 5.8], 'metal', 0x85888a);
  for (let i = 1; i < 12; i++) {
    const x = i * 0.37, y = top(x) + 0.015;
    cuad([x - 0.025, y, zf(x)], [x + 0.025, y, zf(x)], [x + 0.025, y, zb(x)], [x - 0.025, y, zb(x)], 'metal', 0x707375);
  }
  // Dark metal trim along the top of the facade
  cuad([0, H0 - 0.1, -0.05], [4.4, top(4.4) - 0.1, 0.45], [4.4, top(4.4) + 0.03, 0.45], [0, H0 + 0.03, -0.05], 'metal', OSC);
  cuad([0, H0 + 0.03, -0.05], [4.4, top(4.4) + 0.03, 0.45], [4.4, top(4.4) + 0.03, 0.6], [0, H0 + 0.03, 0.1], 'metal', OSC);

  // TV antenna at the right-hand end of the roof
  caja(4.08, 4.14, 8.1, 9.68, 0.75, 0.81, 'metal', 0x55504a);
  caja(3.6, 4.4, 9.2, 9.23, 0.765, 0.795, 'metal', 0x6a6a6a);
  for (let i = 0; i < 5; i++) {
    const x = 3.64 + i * 0.17;
    caja(x, x + 0.02, 9.2, 9.225, 0.58, 0.98, 'metal', 0x6a6a6a);
  }
}
