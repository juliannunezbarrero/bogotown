export const medidas = { ancho: 37.9, fondo: 13.5, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, SALMON = 0xc27a55, BASE = 0x8d8780, BAND = 0x8a4c32;
  const COPING = 0x6b5a50, GLASS = 0x3d4a52, FRAME = 0x4a4541, ROOF = 0x7d7770;
  const X0 = 0.6, X1 = 37.9, ZB = 10.4, ZW = 13.5, XW = 4.6;
  const G = 2.7, F = 2.5, N = 5, H = 12.7, T = 13.3;

  // Main volumes: painted ground floor, brick above
  caja(X0, X1, 0, G, 0, ZB, 'liso', SALMON);
  caja(X0, X1, G, H, 0, ZB, 'ladrillo', BRICK);
  caja(X0, XW, 0, G, ZB, ZW, 'liso', SALMON);
  caja(X0, XW, G, H, ZB, ZW, 'ladrillo', BRICK);

  // Oblique party wall on the left edge of the lot
  const wedge = (y0, y1, mat, col) => {
    cuad([0, y0, 3.5], [X0, y0, ZW], [X0, y1, ZW], [0, y1, 3.5], mat, col);
    cuad([0, y0, 3.5], [X0, y0, 3.5], [X0, y1, 3.5], [0, y1, 3.5], mat, col);
  };
  wedge(0, G, 'liso', SALMON);
  wedge(G, T, 'ladrillo', BRICK);
  cuad([0, T, 3.5], [X0, T, 3.5], [X0, T, ZW], [X0, T, ZW], 'concreto', COPING);

  // Roof surface and parapets
  techo(X0, X1, 0, ZB, H + 0.03, 'concreto', ROOF);
  techo(X0, XW, ZB, ZW, H + 0.03, 'concreto', ROOF);
  const parapet = (a, b, c, d) => {
    caja(a, b, H, T - 0.12, c, d, 'ladrillo', BRICK);
    caja(a, b, T - 0.12, T, c, d, 'concreto', COPING);
  };
  parapet(X0, X1, 0, 0.2);
  parapet(X1 - 0.2, X1, 0.2, ZB);
  parapet(XW, X1 - 0.2, ZB - 0.2, ZB);
  parapet(X0, X0 + 0.2, 0.2, ZW);
  parapet(X0 + 0.2, XW, ZW - 0.2, ZW);
  parapet(XW - 0.2, XW, ZB - 0.2, ZW - 0.2);

  // Projecting coping and stair bulkhead
  caja(X0, X1, T - 0.14, T + 0.02, -0.12, 0.02, 'concreto', COPING);
  caja(17.6, 21.2, H, 14.5, 5.6, 9.2, 'ladrillo', BRICK);
  caja(17.5, 21.3, 14.5, 14.6, 5.5, 9.3, 'concreto', COPING);
  pano('frente', 18.9, 19.8, H + 0.03, 14.3, 5.58, 'metal', 0x55524e);

  // Grey plinth and floor bands
  caja(X0, X1, 0, 0.6, -0.08, 0.02, 'concreto', BASE);
  caja(XW, X1, 0, 0.6, ZB - 0.02, ZB + 0.0, 'concreto', BASE);
  pano('der', 0, ZB, 0, 0.6, X1, 'concreto', BASE);
  for (let i = 0; i < N; i++) {
    const y = G + i * F;
    caja(X0, X1, y - 0.1, y + 0.1, -0.07, 0.02, 'ladrillo', BAND);
  }

  // Main facade: twelve regular bays separated by shallow brick piers
  const bays = 12, bw = (X1 - X0) / bays, door = 6;
  for (let b = 0; b <= bays; b++) {
    const c = X0 + b * bw;
    const a = Math.max(X0, c - 0.18), d = Math.min(X1, c + 0.18);
    caja(a, d, G, H, -0.1, 0.02, 'ladrillo', BRICK);
  }
  for (let b = 0; b < bays; b++) {
    const c = X0 + (b + 0.5) * bw;
    if (b !== door) {
      ventana('frente', c - 0.75, c + 0.75, 1.0, 2.2, 0, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    for (let f = 0; f < N - 1; f++) {
      const y = G + f * F;
      ventana('frente', c - 0.8, c + 0.8, y + 0.85, y + 2.1, 0, {vidrio: GLASS, marco: FRAME, nx: 2});
      caja(c - 0.9, c + 0.9, y + 0.75, y + 0.85, -0.12, 0.02, 'concreto', 0x9a8f84);
    }
  }

  // Entrance
  const e = X0 + (door + 0.5) * bw;
  caja(e - 1.15, e + 1.15, 0, 2.4, -0.12, 0.02, 'concreto', BASE);
  ventana('frente', e - 0.9, e + 0.9, 0.05, 2.2, -0.12, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(e - 1.4, e + 1.4, 2.4, 2.55, -0.9, 0.02, 'concreto', COPING);

  // Back facade
  const bb = 11, w = (X1 - XW) / bb;
  for (let b = 0; b < bb; b++) {
    const c = XW + (b + 0.5) * w;
    for (let f = 0; f < N; f++) {
      const y = f === 0 ? 0.15 : G + (f - 1) * F;
      ventana('fondo', c - 0.65, c + 0.65, y + 0.9, y + 2.05, ZB, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
  }

  // Right side and small rear wing: sparse openings in mostly blank brick
  for (let f = 0; f < N - 1; f++) {
    const y = G + f * F;
    ventana('der', 2.4, 3.6, y + 0.85, y + 2.1, X1, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.0});
    ventana('der', 6.8, 8.0, y + 0.85, y + 2.1, X1, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.0});
    ventana('der', 11.4, 12.5, y + 0.95, y + 2.0, XW, {vidrio: GLASS, marco: FRAME});
  }
}
