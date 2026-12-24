export const medidas = { ancho: 18.1, fondo: 8.1, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5f7d6c, VERDE_OSC = 0x486053, LADR = 0xa3654a, CONC = 0xa39c90;
  const BLANCO = 0xe9ebe6, VID = 0x33434a, CUB = 0x858580, ZB = 8.0;
  const H1 = 6.5, H2 = 9.4;

  // Walls run left to right as seen from outside
  const izqF = [[0, 3.7], [4.2, 0.7]];
  const punta = [[4.2, 0.7], [6.1, 0.0]];
  const centro = [[6.1, 0.0], [11.2, 2.9]];
  const verdeF = [[11.2, 2.9], [18.1, 3.9]];
  const verdeD = [[18.1, 3.9], [17.8, ZB]];
  const izq1 = [[1.0, 4.6], [0, 3.7]];
  const izq2 = [[0.8, ZB], [1.0, 4.6]];

  const largo = (w) => Math.hypot(w[1][0] - w[0][0], w[1][1] - w[0][1]);
  const pt = (w, s, y, o) => {
    const L = largo(w);
    const dx = (w[1][0] - w[0][0]) / L, dz = (w[1][1] - w[0][1]) / L;
    return [w[0][0] + dx * s + dz * o, y, w[0][1] + dz * s - dx * o];
  };
  const muro = (w, y0, y1, mat, col) =>
    cuad(pt(w, 0, y0, 0), pt(w, largo(w), y0, 0), pt(w, largo(w), y1, 0), pt(w, 0, y1, 0), mat, col);
  const plano = (w, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(w, s0, y0, o), pt(w, s1, y0, o), pt(w, s1, y1, o), pt(w, s0, y1, o), mat, col);
  // Oblique solid bar, between offsets oa (inner) and ob (outer)
  const barra = (w, s0, s1, y0, y1, oa, ob, mat, col) => {
    plano(w, s0, s1, y0, y1, ob, mat, col);
    plano(w, s0, s1, y0, y1, oa, mat, col);
    cuad(pt(w, s0, y1, oa), pt(w, s1, y1, oa), pt(w, s1, y1, ob), pt(w, s0, y1, ob), mat, col);
    cuad(pt(w, s0, y0, oa), pt(w, s1, y0, oa), pt(w, s1, y0, ob), pt(w, s0, y0, ob), mat, col);
    cuad(pt(w, s0, y0, oa), pt(w, s0, y0, ob), pt(w, s0, y1, ob), pt(w, s0, y1, oa), mat, col);
    cuad(pt(w, s1, y0, oa), pt(w, s1, y0, ob), pt(w, s1, y1, ob), pt(w, s1, y1, oa), mat, col);
  };
  const vent = (w, s0, s1, y0, y1, nx) => {
    const g = 0.1;
    plano(w, s0, s1, y0, y1, 0.025, 'vidrio', VID);
    barra(w, s0, s1, y0, y0 + g, 0, 0.07, 'liso', BLANCO);
    barra(w, s0, s1, y1 - g, y1, 0, 0.07, 'liso', BLANCO);
    barra(w, s0, s0 + g, y0 + g, y1 - g, 0, 0.07, 'liso', BLANCO);
    barra(w, s1 - g, s1, y0 + g, y1 - g, 0, 0.07, 'liso', BLANCO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      barra(w, s - 0.03, s + 0.03, y0 + g, y1 - g, 0, 0.06, 'liso', BLANCO);
    }
  };

  // ---- Three-storey brick volume, following the irregular lot ----
  for (const w of [izqF, punta, centro, izq1, izq2]) {
    muro(w, 0, H2, 'ladrillo', LADR);
    barra(w, 0, largo(w), 0, 0.45, 0, 0.03, 'concreto', CONC);
    barra(w, 0, largo(w), 3.05, 3.25, 0, 0.04, 'concreto', CONC);
    barra(w, 0, largo(w), 6.2, 6.4, 0, 0.04, 'concreto', CONC);
    barra(w, 0, largo(w), H2, H2 + 0.3, -0.14, 0.03, 'concreto', CONC);
  }
  pano('fondo', 0.8, 11.2, 0, H2, ZB, 'ladrillo', LADR);
  pano('der', 2.9, ZB, H1, H2, 11.2, 'ladrillo', LADR);
  caja(11.06, 11.2, H2, H2 + 0.3, 2.9, ZB, 'concreto', CONC);
  caja(0.85, 11.2, H2, H2 + 0.3, ZB - 0.14, ZB, 'concreto', CONC);
  const losa = (a, b, c, d, y) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', CUB);
  losa([4.2, 0.7], [6.1, 0], [6.1, ZB], [4.2, ZB], H2);
  losa([6.1, 0], [11.2, 2.9], [11.2, ZB], [6.1, ZB], H2);
  losa([0, 3.7], [4.2, 0.7], [4.2, ZB], [1.0, 4.6], H2);
  losa([1.0, 4.6], [4.2, ZB], [2.5, ZB], [0.8, ZB], H2);

  // ---- Two-storey green house on the right ----
  muro(verdeF, 0, H1, 'liso', VERDE);
  muro(verdeD, 0, H1, 'liso', VERDE);
  pano('fondo', 11.2, 17.8, 0, H1, ZB, 'liso', VERDE);
  losa([11.2, 2.9], [18.1, 3.9], [17.8, ZB], [11.2, ZB], H1);
  const LV = largo(verdeF);
  barra(verdeF, 0, LV, 0, 0.5, 0, 0.03, 'liso', VERDE_OSC);
  barra(verdeF, 0, LV, 3.05, 3.2, 0, 0.05, 'liso', VERDE_OSC);
  barra(verdeF, 0, LV, H1, H1 + 0.3, -0.14, 0.05, 'liso', VERDE_OSC);
  barra(verdeD, 0, largo(verdeD), H1, H1 + 0.3, -0.14, 0, 'liso', VERDE_OSC);

  // Terrace railing over the green facade
  for (let i = 0; i <= 12; i++) {
    const s = 0.1 + (LV - 0.3) * i / 12;
    barra(verdeF, s - 0.02, s + 0.02, H1 + 0.3, H1 + 1.0, -0.08, -0.04, 'metal', BLANCO);
  }
  barra(verdeF, 0.05, LV - 0.15, H1 + 0.96, H1 + 1.02, -0.09, -0.03, 'metal', BLANCO);

  // Set-back brick third storey behind the terrace
  caja(11.2, 17.7, H1, H2, 5.4, ZB, 'ladrillo', LADR);
  caja(11.2, 17.75, H2, H2 + 0.16, 5.2, ZB, 'concreto', CONC);
  ventana('frente', 11.9, 13.9, 7.3, 8.8, 5.4, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 14.5, 15.4, H1 + 0.02, 8.8, 5.4, {vidrio: VID, marco: BLANCO, ny: 2});
  ventana('frente', 15.9, 17.2, 7.3, 8.8, 5.4, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---- Green house openings ----
  vent(verdeF, 0.8, 2.9, 4.1, 5.7, 2);
  vent(verdeF, 3.9, 6.3, 4.0, 5.8, 3);
  vent(verdeF, 0.7, 2.4, 1.1, 2.5, 2);
  // Entrance door with canopy
  barra(verdeF, 2.95, 4.0, 0, 2.4, 0, 0.06, 'liso', BLANCO);
  barra(verdeF, 3.05, 3.9, 0.02, 2.3, 0.05, 0.08, 'metal', 0x4b3a30);
  barra(verdeF, 2.75, 4.2, 2.55, 2.67, 0, 0.6, 'concreto', CONC);
  vent(verdeF, 4.6, 6.4, 1.1, 2.5, 2);
  vent(verdeD, 1.5, 2.6, 4.2, 5.6, 2);

  // ---- Brick volume openings ----
  for (let f = 0; f < 3; f++) {
    const y = [1.05, 4.1, 7.25][f];
    vent(izqF, 0.6, 2.1, y, y + 1.45, 2);
    vent(izqF, 3.0, 4.5, y, y + 1.45, 2);
    vent(punta, 0.45, 1.55, y, y + 1.45, 1);
    if (f > 0) {
      vent(centro, 0.6, 2.4, y, y + 1.45, 2);
      vent(centro, 3.3, 5.1, y, y + 1.45, 2);
    }
  }
  // Metal garage door and window at ground level
  barra(centro, 0.5, 3.2, 0, 2.5, 0, 0.05, 'metal', 0x6c7270);
  for (let i = 1; i < 6; i++) {
    barra(centro, 0.55, 3.15, i * 0.42 - 0.02, i * 0.42 + 0.02, 0.05, 0.07, 'metal', 0x505553);
  }
  vent(centro, 3.8, 5.2, 1.05, 2.5, 2);

  // ---- Rear facade ----
  for (let f = 0; f < 3; f++) {
    const y = [1.2, 4.2, 7.35][f];
    for (const x of [2.0, 5.2, 8.4, 12.2, 15.2]) {
      ventana('fondo', x, x + 1.4, y, y + 1.2, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
    }
  }

  // ---- Roof: water tank and stair hatch ----
  caja(7.4, 9.0, H2, H2 + 0.3, 5.4, 7.0, 'concreto', CONC);
  caja(7.6, 8.8, H2 + 0.3, 10.9, 5.6, 6.8, 'liso', 0x35393b);
  caja(3.6, 5.2, H2, H2 + 0.7, 5.2, 7.0, 'concreto', CONC);
}
