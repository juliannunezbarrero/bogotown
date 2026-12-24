export const medidas = { ancho: 9.8, fondo: 62.6, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65c42, BRICK2 = 0x8f4c37, WHITE = 0xecebe7, SLAB = 0xc9c2b6;
  const GLASS = 0x3d4a55, FRAME = 0x2f3134, GREY = 0x8b8d8e, ROOF = 0x8a857d;
  const N = 5, H = 2.65, TOP = 13.4;
  const X0 = 0.4, X1 = 9.4, Z0 = 0.3, Z1 = 62.3;

  // Main brick volume
  caja(X0, X1, 0, TOP, Z0, Z1, 'ladrillo', BRICK);
  techo(X0, X1, Z0, Z1, TOP + 0.02, 'concreto', ROOF);

  // Parapet and coping
  caja(X0, X1, TOP, 14.0, Z0, Z0 + 0.2, 'ladrillo', BRICK);
  caja(X0, X1, TOP, 14.0, Z1 - 0.2, Z1, 'ladrillo', BRICK);
  caja(X0, X0 + 0.2, TOP, 14.0, Z0 + 0.2, Z1 - 0.2, 'ladrillo', BRICK);
  caja(X1 - 0.2, X1, TOP, 14.0, Z0 + 0.2, Z1 - 0.2, 'ladrillo', BRICK);
  caja(X0 - 0.05, X1 + 0.05, 14.0, 14.1, Z0 - 0.05, Z0 + 0.25, 'concreto', SLAB);
  caja(X0 - 0.05, X1 + 0.05, 14.0, 14.1, Z1 - 0.25, Z1 + 0.05, 'concreto', SLAB);
  caja(X0 - 0.05, X0 + 0.25, 14.0, 14.1, Z0 + 0.25, Z1 - 0.25, 'concreto', SLAB);
  caja(X1 - 0.25, X1 + 0.05, 14.0, 14.1, Z0 + 0.25, Z1 - 0.25, 'concreto', SLAB);

  // Plinth
  caja(X0 - 0.06, X1 + 0.06, 0, 0.3, Z0 - 0.06, Z1 + 0.06, 'concreto', GREY);

  // White blind gable walls, front and back
  caja(2.6, 6.9, 0, 14.25, 0, Z0 + 0.2, 'liso', WHITE);
  caja(2.6, 6.9, 0, 14.25, Z1 - 0.2, 62.6, 'liso', WHITE);

  // End windows: narrow column on the left, wide corner column on the right
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('frente', 1.0, 2.1, y + 0.95, y + 2.25, Z0, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 2});
    ventana('frente', 7.3, 9.25, y + 0.75, y + 2.3, Z0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', 1.0, 2.1, y + 0.95, y + 2.25, Z1, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 2});
    ventana('fondo', 7.3, 9.25, y + 0.75, y + 2.3, Z1, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    // darker brick spandrels under the corner windows
    pano('frente', 7.3, 9.25, y + 0.32, y + 0.72, Z0 - 0.02, 'ladrillo', BRICK2);
    pano('fondo', 7.3, 9.25, y + 0.32, y + 0.72, Z1 + 0.02, 'ladrillo', BRICK2);
  }

  // Long side facades: four repeated stairwell modules
  const M = 4, L = (Z1 - Z0) / M;
  const sides = [
    {c: 'der', p: X1, band: 9.7},
    {c: 'izq', p: X0, band: 0.1}
  ];
  for (const s of sides) {
    const right = s.c === 'der';
    for (let m = 0; m < M; m++) {
      const z = Z0 + m * L;
      // white projecting stair bay
      if (right) caja(X1 - 0.1, s.band, 0, 14.4, z + 7.0, z + 9.0, 'liso', WHITE);
      else caja(s.band, X0 + 0.1, 0, 14.4, z + 7.0, z + 9.0, 'liso', WHITE);

      for (let f = 0; f < N; f++) {
        const y = f * H;
        ventana(s.c, z + 0.2, z + 2.7, y + 0.75, y + 2.3, s.p, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
        ventana(s.c, z + 3.8, z + 6.4, y + 0.95, y + 2.25, s.p, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
        ventana(s.c, z + 9.6, z + 12.2, y + 0.95, y + 2.25, s.p, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
        ventana(s.c, z + 13.3, z + 14.5, y + 0.95, y + 2.25, s.p, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
        if (f > 0 || !right) {
          ventana(s.c, z + 7.45, z + 8.55, y + 0.6, y + 2.3, s.band, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 2});
        }
        // concrete sills
        const a = right ? X1 - 0.05 : X0 - 0.1;
        const b = right ? X1 + 0.1 : X0 + 0.05;
        caja(a, b, y + 0.85, y + 0.93, z + 3.7, z + 6.5, 'concreto', SLAB);
        caja(a, b, y + 0.85, y + 0.93, z + 9.5, z + 12.3, 'concreto', SLAB);
      }

      // Entrances with grey canopies on the right side
      if (right) {
        ventana('der', z + 7.3, z + 8.7, 0.05, 2.2, s.band, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
        caja(X1 - 0.05, 9.8, 2.35, 2.5, z + 6.6, z + 9.4, 'metal', GREY);
      }
    }
    // Thin floor lines, interrupted by the stair bays
    for (let f = 1; f <= N; f++) {
      const y = f * H;
      const q = right ? s.p + 0.02 : s.p - 0.02;
      for (let m = 0; m < M; m++) {
        const z = Z0 + m * L;
        pano(s.c, z, z + 7.0, y - 0.06, y + 0.06, q, 'concreto', SLAB);
        pano(s.c, z + 9.0, z + L, y - 0.06, y + 0.06, q, 'concreto', SLAB);
      }
    }
  }

  // Brick stair heads with small pitched roofs
  for (let m = 0; m < M; m++) {
    const z0 = Z0 + m * L + 6.2, z1 = z0 + 3.6, zm = (z0 + z1) / 2;
    const a = 2.8, b = 7.0, y0 = 14.8, y1 = 15.58;
    caja(a, b, TOP, y0, z0, z1, 'ladrillo', BRICK);
    inclinado(a, b, y0, z0, y1, zm, 'liso', 0x9a5a45);
    inclinado(a, b, y1, zm, y0, z1, 'liso', 0x9a5a45);
    cuad([a, y0, z0], [a, y0, zm], [a, y0, z1], [a, y1, zm], 'ladrillo', BRICK);
    cuad([b, y0, z0], [b, y0, zm], [b, y0, z1], [b, y1, zm], 'ladrillo', BRICK);
    ventana('der', zm - 0.6, zm + 0.6, 13.85, 14.55, b, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
}
