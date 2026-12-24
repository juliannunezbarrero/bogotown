export const medidas = { ancho: 13.9, fondo: 8.2, alto: 6.66 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c8c2, BLANCO2 = 0xbdbdb9, LADRILLO = 0x8f7565, LADRILLO_D = 0xa8785f;
  const GRIS = 0x8b8c89, CHAPA = 0x858b8f, CHAPA_O = 0x6c7276, TEJA = 0x8a6a56, TEJA_O = 0x6f5546;
  const OXIDO = 0x9a5530, AZUL = 0x27406f, NEGRO = 0x24242a, VIDRIO = 0x56646c;

  // oblique side boundaries of the lot and the roof slope
  const xi = z => 1.1 * (1 - z / 8.2);
  const xd = z => 13.9 - 0.7 * Math.max(0, z - 0.1) / 8.1;
  const yt = z => 5.6 + (z - 2.6) / 5.6;

  // vertical wall between two plan points, with a different top at each end
  const muro = (a, b, y0, ya, yb, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]], mat, col);

  // ---------- MAIN SHED (tall, set back behind the front walls) ----------
  const F = 2.8, B = 8.2;
  caja(0.8, 13.1, 0, 5.5, F + 0.05, B - 0.05, 'concreto', BLANCO2);
  muro([xi(F), F], [xd(F), F], 0, yt(F), yt(F), 'concreto', BLANCO);
  muro([xi(F), F], [0, B], 0, yt(F), yt(B), 'concreto', BLANCO2);
  muro([xd(F), F], [13.2, B], 0, yt(F), yt(B), 'ladrillo', LADRILLO_D);
  muro([0, B], [13.2, B], 0, yt(B), yt(B), 'concreto', GRIS);

  // sloped roof with corrugations and front eave
  const E = 2.6;
  cuad([xi(F), yt(E), E], [xd(F), yt(E), E], [13.2, yt(B), B], [0, yt(B), B], 'liso', TEJA);
  caja(xi(F), xd(F), 5.5, 5.6, E, F + 0.02, 'liso', TEJA_O);
  const N = 40;
  for (let i = 0; i < N; i++) {
    const t0 = (i + 0.2) / N, t1 = (i + 0.5) / N, t2 = (i + 0.8) / N;
    const f = t => xi(F) + (xd(F) - xi(F)) * t, g = t => 13.2 * t;
    const y0 = yt(E), y1 = yt(B);
    cuad([f(t0), y0, E], [f(t1), y0 + 0.05, E], [g(t1), y1 + 0.05, B], [g(t0), y1, B], 'liso', TEJA);
    cuad([f(t1), y0 + 0.05, E], [f(t2), y0, E], [g(t2), y1, B], [g(t1), y1 + 0.05, B], 'liso', TEJA_O);
  }

  // rusty downpipes and stains on the white wall
  for (const x of [3.3, 9.0, 12.9]) {
    caja(x, x + 0.13, 3.2, 5.52, F - 0.1, F + 0.02, 'metal', OXIDO);
    pano('frente', x - 0.12, x + 0.25, 4.7, 5.45, F - 0.012, 'liso', 0xa98f7b);
  }

  // high industrial windows (inferred: the wall is largely hidden in the photos)
  for (const x of [1.35, 4.2, 6.6, 10.2])
    ventana('frente', x, x + 1.8, 4.15, 5.05, F, { vidrio: VIDRIO, marco: 0x77797a, nx: 4, ny: 2, grosor: 0.05, saliente: 0.05 });

  // ---------- LEFT FRONT VOLUME: old brick wall with graffiti ----------
  const HL = 3.6;
  caja(1.15, 5.05, 0, HL - 0.15, 0.05, F, 'ladrillo', LADRILLO);
  muro([1.1, 0], [5.4, 0], 0, HL, HL, 'ladrillo', LADRILLO);
  muro([1.1, 0], [xi(F), F], 0, HL, HL, 'ladrillo', LADRILLO);
  muro([5.4, 0], [5.1, F], 0, HL, HL, 'ladrillo', LADRILLO);
  cuad([1.1, HL, 0], [5.4, HL, 0], [5.1, HL, F], [xi(F), HL, F], 'concreto', 0x77736c);
  // worn coping
  for (let i = 0; i < 10; i++) {
    const a = 1.1 + i * 0.43;
    caja(a, a + 0.43, HL - 0.05, HL + 0.04 + 0.035 * ((i * 3) % 4), 0, 0.2, 'ladrillo', i % 2 ? 0x7d675a : 0x8a7263);
  }
  // patches of old plaster and paint
  pano('frente', 1.2, 2.5, 2.3, 3.1, -0.008, 'concreto', 0x9c9086);
  pano('frente', 3.5, 5.2, 2.15, 2.75, -0.008, 'concreto', 0x94857b);
  pano('frente', 1.1, 5.4, 0, 0.35, -0.008, 'concreto', 0x6b6660);

  // graffiti strokes
  const trazo = (pts, w, col, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', col);
    }
  };
  const letras = [
    [[0, 0.1], [0.05, 1.1], [0.35, 1.3], [0.55, 1.0], [0.3, 0.65], [0.6, 0.3], [0.35, 0], [0, 0.1]],
    [[0.05, 1.2], [0, 0.3], [0.25, 0], [0.5, 0.25], [0.55, 1.25]],
    [[0.55, 1.1], [0.25, 1.3], [0, 1.0], [0.5, 0.45], [0.35, 0.05], [0, 0.15]],
    [[0, 0], [0.1, 1.2], [0.3, 0.6], [0.5, 1.25], [0.6, 0.05]],
    [[0.3, 0], [0, 0.4], [0.05, 1.0], [0.35, 1.25], [0.6, 0.9], [0.55, 0.3], [0.3, 0]]
  ];
  letras.forEach((L, i) => {
    const ox = 1.35 + i * 0.78, oy = 0.6 + (i % 2) * 0.12;
    trazo(L.map(p => [ox + p[0], oy + p[1]]), 0.17, NEGRO, -0.018);
    trazo(L.map(p => [ox + p[0] + 0.02, oy + p[1] + 0.02]), 0.045, 0xb9b7b8, -0.026);
  });

  // ---------- RECESS: grey corrugated sheet gate ----------
  const G0 = 5.12, G1 = 9.38, HG = 2.9;
  caja(G0, G1, 0, HG, F - 0.06, F + 0.02, 'metal', CHAPA);
  for (let i = 0; i < 21; i++) {
    const a = G0 + 0.05 + i * 0.2;
    caja(a, a + 0.09, 0.08, HG - 0.08, F - 0.1, F - 0.05, 'metal', i % 5 === 2 ? CHAPA_O : 0x92989b);
  }
  caja(G0, G1, HG - 0.08, HG, F - 0.12, F - 0.05, 'metal', CHAPA_O);
  caja(G0, G1, 0, 0.08, F - 0.12, F - 0.05, 'metal', CHAPA_O);
  caja(7.2, 7.28, 0, HG, F - 0.13, F - 0.05, 'metal', 0x4c5154);
  // house number
  caja(6.2, 8.3, 1.75, 2.3, F - 0.17, F - 0.09, 'liso', 0xc3c7ca);
  aviso('frente', 6.2, 8.3, 1.75, 2.3, F - 0.18, '98-90', { fondo: 0xc3c7ca, tinta: 0x70767b });

  // ---------- RIGHT FRONT VOLUME: white wall, blue base, door ----------
  const HR = 3.4;
  caja(9.75, 13.6, 0, HR - 0.1, 0.15, F, 'concreto', BLANCO2);
  muro([9.7, 0], [13.9, 0.1], 0, HR, HR, 'concreto', BLANCO);
  muro([9.7, 0], [9.4, F], 0, HR, HR, 'concreto', BLANCO2);
  muro([13.9, 0.1], [xd(F), F], 0, HR, HR, 'ladrillo', LADRILLO_D);
  cuad([9.7, HR, 0], [13.9, HR, 0.1], [xd(F), HR, F], [9.4, HR, F], 'concreto', 0x85837d);
  caja(9.7, 13.85, HR - 0.06, HR + 0.06, 0, 0.2, 'concreto', 0x96958f);
  // blue painted base, following the slightly oblique wall
  const zr = x => (x - 9.7) / 42 - 0.012;
  const zoc = (a, b) => cuad([a, 0, zr(a)], [b, 0, zr(b)], [b, 0.95, zr(b)], [a, 0.95, zr(a)], 'liso', AZUL);
  zoc(9.7, 11.3);
  zoc(12.5, 13.9);
  // white panelled metal door
  caja(11.3, 12.5, 0, 2.35, -0.02, 0.16, 'metal', 0xa9adb0);
  caja(11.37, 12.43, 0.04, 2.28, -0.04, 0.1, 'metal', 0xd2d4d3);
  rejilla(11.42, 12.38, 0.1, 2.22, 4, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.048, 'metal', 0xbfc3c4);
  }, { margenX: 0.035, margenY: 0.04 });

  // ---------- SIDE AND BACK DETAILS ----------
  // concrete bond beam on the brick gable and pilasters on the back
  cuad([xd(F), 3.3, F], [13.2, 3.3, B], [13.2, 3.5, B], [xd(F), 3.5, F], 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    const a = 0.15 + i * 3.15;
    caja(a, a + 0.25, 0, 6.4, B - 0.1, B, 'concreto', 0x7d7e7b);
  }
}
