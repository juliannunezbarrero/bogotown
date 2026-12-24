export const medidas = { ancho: 11.1, fondo: 19.7, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.1, D = 19.7, H = 6.1;
  const V = 0.6;    // depth of the ground floor recess under the upper floor
  const Y1 = 2.75;  // underside of the upper floor
  const TILE = 0xb89c8c, TILE2 = 0xa88b7c, RAW = 0xa2654c;
  const DARK = 0x3a3a42, WHITE = 0xe9eaea, GLASS = 0x33414c;
  const GREY = 0x9a978f, ROOF = 0x8d8f8c, RED = 0xb3262b;

  // ---------- Ground floor ----------
  const s0 = 7.75, s1 = 10.65, zs = 1.7; // recessed shop
  caja(0, W, 0, Y1, zs, D, 'ladrillo', RAW);
  caja(0, s0, 0, Y1, V, zs, 'ladrillo', TILE2);
  caja(s1, W, 0, Y1, V, zs, 'ladrillo', TILE2);
  caja(s0, s1, 2.42, Y1, V, zs, 'ladrillo', TILE2);
  cuad([s0, 2.42, V], [s1, 2.42, V], [s1, 2.42, zs], [s0, 2.42, zs], 'liso', 0xc9c4ba);
  caja(s0, s1, 0, 0.1, V, zs, 'concreto', GREY);
  // Plinth
  caja(0, 1.5, 0, 0.25, V - 0.04, V, 'concreto', 0x77736d);
  caja(2.75, 6.1, 0, 0.25, V - 0.04, V, 'concreto', 0x77736d);

  // ---------- Upper floor, projecting over the street ----------
  caja(0, W, Y1, 5.5, 0.15, D, 'ladrillo', RAW);
  caja(0, W, Y1, H - 0.08, 0, 0.15, 'ladrillo', TILE);
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, V], [0, Y1, V], 'liso', 0xc4beb4);

  // Dark trims around the facade
  caja(0, W, H - 0.1, H, -0.05, 0.2, 'liso', DARK);
  caja(0, W, Y1, Y1 + 0.09, -0.04, 0, 'liso', DARK);
  caja(0, 0.08, Y1 + 0.09, H - 0.1, -0.04, 0, 'liso', DARK);
  caja(W - 0.08, W, Y1 + 0.09, H - 0.1, -0.04, 0, 'liso', DARK);

  // ---------- Upper windows: dark surround, white frame ----------
  const wins = [[0.78, 2.98], [4.72, 6.96], [8.45, 10.62]];
  for (const [a, b] of wins) {
    const y0 = 3.92, y1 = 5.12, t = 0.09;
    caja(a - t, b + t, y1, y1 + t, -0.05, 0, 'liso', DARK);
    caja(a - t, b + t, y0 - t, y0, -0.05, 0, 'liso', DARK);
    caja(a - t, a, y0, y1, -0.05, 0, 'liso', DARK);
    caja(b, b + t, y0, y1, -0.05, 0, 'liso', DARK);
    ventana('frente', a, b, y0, y1, 0, {vidrio: GLASS, marco: WHITE, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
    // Upper transom bar
    caja(a + 0.05, b - 0.05, y1 - 0.34, y1 - 0.29, -0.05, 0, 'metal', WHITE);
  }

  // ---------- White metal doors ----------
  function puerta(a, b) {
    const t = 0.08, top = 2.45;
    caja(a - t, a, 0, top + t, V - 0.05, V, 'liso', DARK);
    caja(b, b + t, 0, top + t, V - 0.05, V, 'liso', DARK);
    caja(a, b, top, top + t, V - 0.05, V, 'liso', DARK);
    caja(a, b, 0, 1.0, V - 0.05, V, 'metal', WHITE);
    const m = (a + b) / 2;
    pano('frente', m - 0.012, m + 0.012, 0.04, 1.0, V - 0.056, 'liso', 0x8b8e90);
    pano('frente', a + 0.1, m - 0.08, 0.15, 0.88, V - 0.056, 'metal', 0xd5d8d9);
    pano('frente', m + 0.08, b - 0.1, 0.15, 0.88, V - 0.056, 'metal', 0xd5d8d9);
    ventana('frente', a, b, 1.0, top, V, {vidrio: 0x7c8b92, marco: WHITE, grosor: 0.08, saliente: 0.05, nx: 4, ny: 4});
    caja(m + 0.05, m + 0.09, 0.98, 1.16, V - 0.1, V - 0.04, 'metal', 0x55585a);
  }
  puerta(1.5, 2.67);
  puerta(6.18, 7.58);

  // ---------- Wide barred window beside the left door ----------
  {
    const a = 2.75, b = 5.4, y0 = 1.0, y1 = 2.45;
    ventana('frente', a, b, y0, y1, V, {vidrio: 0x6f7d84, marco: WHITE, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1});
    const n = 20;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, V - 0.09, V - 0.05, 'metal', WHITE);
    }
    for (const y of [y0 + 0.02, y0 + 0.95, y1 - 0.06]) {
      caja(a, b, y, y + 0.04, V - 0.1, V - 0.04, 'metal', WHITE);
    }
    caja(a, b + 0.08, y1, y1 + 0.08, V - 0.05, V, 'liso', DARK);
    caja(b, b + 0.08, y0, y1, V - 0.05, V, 'liso', DARK);
    caja(a, b + 0.08, y0 - 0.08, y0, V - 0.08, V, 'liso', DARK);
  }
  // Dark vertical trim between house and second door
  caja(5.92, 6.0, 0, Y1, V - 0.04, V, 'liso', DARK);

  // ---------- Small shop ----------
  caja(s0 + 0.5, s1, 2.4, 2.7, V - 0.12, V, 'liso', RED);
  pano('frente', s0 + 0.6, s1 - 0.1, 2.5, 2.56, V - 0.126, 'liso', 0xe8d9c8);
  // Open white door leaf on the left jamb
  caja(s0, s0 + 0.06, 0.1, 2.3, V - 0.3, V + 0.6, 'metal', WHITE);
  // Red display fridges
  for (const x of [s0 + 0.15, s0 + 0.85]) {
    caja(x, x + 0.62, 0.1, 2.05, 1.05, zs, 'liso', RED);
    ventana('frente', x + 0.06, x + 0.56, 0.4, 1.75, 1.05, {vidrio: 0x5d6b72, marco: 0xd9dcdd, grosor: 0.04, saliente: 0.03, nx: 1, ny: 4});
  }
  // Glass front and counter
  ventana('frente', s0 + 1.55, s1 - 0.05, 0.1, 2.4, zs, {vidrio: 0x2f3437, marco: 0x8f6a4a, grosor: 0.08, saliente: 0.05, nx: 2, ny: 2});
  caja(s0 + 1.75, s1 - 0.1, 0.1, 1.0, 1.15, 1.6, 'liso', 0xc79a4b);
  caja(s0 + 1.72, s1 - 0.07, 1.0, 1.05, 1.1, zs, 'liso', 0xe3ddd0);

  // ---------- Roof behind the parapet ----------
  caja(0, 0.15, 5.5, H - 0.08, 0.15, D, 'ladrillo', RAW);
  caja(W - 0.15, W, 5.5, H - 0.08, 0.15, D, 'ladrillo', RAW);
  caja(0.15, W - 0.15, 5.5, H - 0.08, D - 0.15, D, 'ladrillo', RAW);
  caja(0, 0.17, H - 0.08, H - 0.02, 0.2, D, 'concreto', GREY);
  caja(W - 0.17, W, H - 0.08, H - 0.02, 0.2, D, 'concreto', GREY);
  caja(0.17, W - 0.17, H - 0.08, H - 0.02, D - 0.17, D, 'concreto', GREY);
  const zm = D / 2;
  inclinado(0.15, W - 0.15, 5.52, 0.15, 5.95, zm, 'metal', ROOF);
  cuad([0.15, 5.95, zm], [W - 0.15, 5.95, zm], [W - 0.15, 5.52, D - 0.15], [0.15, 5.52, D - 0.15], 'metal', ROOF);
  caja(0.15, W - 0.15, 5.9, 5.99, zm - 0.12, zm + 0.12, 'metal', 0x7c7e7b);
  // Corrugated sheet ribs
  for (let i = 1; i < 18; i++) {
    const x = 0.15 + (W - 0.3) * i / 18;
    inclinado(x - 0.04, x + 0.04, 5.535, 0.15, 5.965, zm, 'metal', 0x7f817e);
    cuad([x - 0.04, 5.965, zm], [x + 0.04, 5.965, zm], [x + 0.04, 5.535, D - 0.15], [x - 0.04, 5.535, D - 0.15], 'metal', 0x7f817e);
  }

  // ---------- Party walls: exposed concrete frame, no openings ----------
  for (const z of [0.75, 5.3, 10, 14.7, D - 0.35]) {
    pano('izq', z, z + 0.3, 0, 5.5, -0.006, 'concreto', GREY);
    pano('der', z, z + 0.3, 0, 5.5, W + 0.006, 'concreto', GREY);
  }
  pano('izq', V, D, Y1 - 0.1, Y1 + 0.15, -0.01, 'concreto', GREY);
  pano('der', V, D, Y1 - 0.1, Y1 + 0.15, W + 0.01, 'concreto', GREY);

  // ---------- Back ----------
  pano('fondo', 0, W, Y1 - 0.1, Y1 + 0.15, D + 0.006, 'concreto', GREY);
  for (const [a, b] of [[1.2, 3.0], [4.7, 6.5], [8.1, 9.9]]) {
    ventana('fondo', a, b, 3.85, 5.05, D, {vidrio: GLASS, marco: WHITE, saliente: 0.04, nx: 3, ny: 1});
  }
  ventana('fondo', 1.2, 3.0, 1.0, 2.2, D, {vidrio: GLASS, marco: WHITE, saliente: 0.04, nx: 3, ny: 1});
  ventana('fondo', 8.1, 9.9, 1.0, 2.2, D, {vidrio: GLASS, marco: WHITE, saliente: 0.04, nx: 3, ny: 1});
  pano('fondo', 5.1, 6.05, 0, 2.15, D + 0.012, 'metal', 0xd5d8d9);
}
