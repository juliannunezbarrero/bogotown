export const medidas = { ancho: 14.4, fondo: 14.5, alto: 31.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8725c, BEI = 0xb5b19c, LAT = 0xa5a28a, CON = 0xa09d8c;
  const NEG = 0x26272a, MAR = 0x4b4a43, LOSA = 0x8a8674;
  const VID = [0x93a3ab, 0xb4bec2, 0x7c8b94, 0xa5b1b6, 0x6d7b84];
  const Y1 = 2.7, H = 2.45, N = 11;
  const YR = Y1 + H * N;        // roof slab, 29.65
  const YP = 30.1;              // side parapet
  const YC = 30.4;              // concrete crown
  const YT = 31.5;              // tall brick piers
  const D = 0.4;                // recess of the glazed bays
  const xa = 1.6 - D * 1.6 / 5.6;
  const xb = 1.6 - D * 1.6 / 2.3;

  // ---------- Massing: two flared wings joined by a narrow core ----------
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const W = 14.4;

  // Recessed front and back walls
  muro([xa, D], [W - xa, D], 0, YR, 'liso', BEI);
  muro([xb, 14.5 - D], [W - xb, 14.5 - D], 0, YR, 'liso', BEI);

  // Blank rendered side walls, wing returns and core
  for (const m of [0, 1]) {
    const q = (x, z) => [m ? W - x : x, z];
    muro(q(1.6, 0), q(1.486, 0.4), 0, YP, 'ladrillo', LAD);
    muro(q(1.486, 0.4), q(0, 5.6), 0, YP, 'concreto', LAT);
    muro(q(0, 5.6), q(4.2, 5.65), 0, YP, 'concreto', LAT);
    muro(q(4.2, 5.65), q(4.2, 8.85), 0, YP, 'concreto', LAT);
    muro(q(4.2, 8.85), q(0.1, 8.8), 0, YP, 'concreto', LAT);
    muro(q(0.1, 8.8), q(0, 12.2), 0, YP, 'concreto', LAT);
    muro(q(0, 12.2), q(xb, 14.1), 0, YP, 'concreto', LAT);
    muro(q(xb, 14.1), q(1.6, 14.5), 0, YP, 'ladrillo', LAD);
  }

  // Flat roofs
  const ROOF = 0x77756d;
  cuad([xa, YR, D], [W - xa, YR, D], [W, YR, 5.6], [0, YR, 5.6], 'concreto', ROOF);
  techo(4.2, 10.2, 5.6, 8.85, YR, 'concreto', ROOF);
  cuad([0.1, YR, 8.8], [14.3, YR, 8.8], [W, YR, 12.2], [0, YR, 12.2], 'concreto', ROOF);
  cuad([0, YR, 12.2], [W, YR, 12.2], [W - xb, YR, 14.1], [xb, YR, 14.1], 'concreto', ROOF);

  // Stair and lift housing
  caja(5.2, 9.2, YR - 0.05, 31.3, 5.7, 8.7, 'concreto', LAT);
  techo(5.1, 9.3, 5.6, 8.8, 31.35, 'concreto', ROOF);

  // ---------- Street facade and its simplified twin at the back ----------
  const fachada = (atras) => {
    const cara = atras ? 'fondo' : 'frente';
    const Z = d => atras ? 14.5 - d : d;
    const bx = (x0, x1, y0, y1, d0, d1, mat, col) =>
      caja(x0, x1, y0, y1, Math.min(Z(d0), Z(d1)), Math.max(Z(d0), Z(d1)), mat, col);

    // Outer brick fins
    bx(1.6, 2.65, 0, YP, 0, 0.5, 'ladrillo', LAD);
    bx(11.75, 12.8, 0, YP, 0, 0.5, 'ladrillo', LAD);

    // Tall brick piers with vent slots at the top
    for (const x of [3.85, 9.25]) {
      bx(x, x + 1.3, 0, YT, 0, 1.8, 'ladrillo', LAD);
      if (!atras) {
        pano('frente', x + 0.18, x + 1.12, 31.05, 31.25, -0.015, 'liso', 0x35302c);
      }
    }

    // Concrete crown: centre band and the heavier blocks above the side strips
    bx(5.15, 9.25, YR - 0.15, YC, 0.2, 0.6, 'concreto', CON);
    const db = atras ? 0.02 : -0.3;
    bx(2.5, 3.85, YR - 0.35, YC, db, 1.3, 'concreto', CON);
    bx(10.55, 11.9, YR - 0.35, YC, db, 1.3, 'concreto', CON);

    // Continuous centre post and edge posts of the glazed bay
    bx(7.1, 7.3, 0, YR, 0.22, 0.45, 'liso', LAT);
    bx(5.15, 5.25, 0, YR, 0.25, 0.45, 'liso', LAT);
    bx(9.15, 9.25, 0, YR, 0.25, 0.45, 'liso', LAT);

    for (let i = 0; i < N; i++) {
      const y = Y1 + H * i;

      // Central bay: slab edge, two wide windows, dark railings
      const dl = atras ? 0.03 : -0.2;
      const r0 = atras ? 5.15 : 5.0, r1 = atras ? 9.25 : 9.4;
      bx(r0, r1, y - 0.1, y, dl, 0.45, 'liso', LOSA);
      const v1 = VID[(i * 3 + 1) % 5], v2 = VID[(i * 2 + 3) % 5];
      const nx = atras ? 2 : 3;
      ventana(cara, 5.27, 7.08, y + 0.7, y + 2.27, Z(D), {vidrio: v1, marco: MAR, grosor: 0.05, nx: nx, ny: 1});
      ventana(cara, 7.32, 9.13, y + 0.7, y + 2.27, Z(D), {vidrio: v2, marco: MAR, grosor: 0.05, nx: nx, ny: 1});
      const pr = Z(atras ? 0.08 : -0.15);
      const cada = atras ? 0.8 : 0.22;
      baranda(cara, r0, 7.17, y, pr, {alto: 0.82, color: NEG, cada: cada});
      baranda(cara, 7.23, r1, y, pr, {alto: 0.82, color: NEG, cada: cada});

      // Side strips: a balcony on every other floor
      const balcon = i % 2 === 1;
      for (const m of [0, 1]) {
        const s0 = m ? 10.55 : 2.65, s1 = s0 + 1.2;
        const v = VID[(i * 2 + m * 3) % 5];
        if (balcon) {
          ventana(cara, s0 + 0.05, s1 - 0.05, y + 0.06, y + 2.1, Z(D), {vidrio: v, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
          if (atras) {
            bx(s0, s1, y - 0.16, y, 0.02, 0.45, 'concreto', LOSA);
            baranda(cara, s0, s1, y, Z(0.08), {alto: 0.95, color: NEG, cada: 0.6});
          } else {
            // Balconies run past the strip, over the outer fin
            const b0 = m ? 10.5 : 2.05, b1 = m ? 12.35 : 3.9;
            caja(b0, b1, y - 0.2, y, -0.8, 0.45, 'concreto', LOSA);
            baranda('frente', b0 + 0.04, b1 - 0.04, y, -0.75, {alto: 0.98, color: NEG, cada: 0.2});
            baranda('izq', -0.75, 0, y, b0 + 0.05, {alto: 0.98, color: NEG, cada: 0.2});
            baranda('der', -0.75, 0, y, b1 - 0.05, {alto: 0.98, color: NEG, cada: 0.2});
          }
        } else {
          ventana(cara, s0 + 0.05, s1 - 0.05, y + 0.8, y + 2.2, Z(D), {vidrio: v, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
        }
      }
    }

    // Ground floor: dark louvred screen, glazed entrance, side windows
    bx(5.25, 7.1, 0, 2.45, 0.32, 0.45, 'metal', 0x37352f);
    if (!atras) {
      for (let k = 0; k < 11; k++) {
        bx(5.25, 7.1, 0.12 + k * 0.21, 0.2 + k * 0.21, 0.27, 0.34, 'metal', 0x5b574c);
      }
    }
    ventana(cara, 7.32, 8.2, 0.05, 2.4, Z(D), {vidrio: 0x66757d, marco: MAR, grosor: 0.07, nx: 1, ny: 1});
    ventana(cara, 8.22, 9.13, 0.05, 2.4, Z(D), {vidrio: 0x7a8990, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    ventana(cara, 2.7, 3.8, 0.85, 2.25, Z(D), {vidrio: VID[1], marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    ventana(cara, 10.6, 11.7, 0.85, 2.25, Z(D), {vidrio: VID[2], marco: MAR, grosor: 0.05, nx: 2, ny: 1});
  };
  fachada(false);
  fachada(true);

  // ---------- Small service windows in the light wells of the core ----------
  for (let i = 0; i < N; i++) {
    const y = Y1 + H * i;
    ventana('izq', 6.6, 7.9, y + 0.9, y + 2.1, 4.2, {vidrio: VID[(i + 2) % 5], marco: MAR, grosor: 0.05});
    ventana('der', 6.6, 7.9, y + 0.9, y + 2.1, 10.2, {vidrio: VID[(i + 4) % 5], marco: MAR, grosor: 0.05});
  }
}
