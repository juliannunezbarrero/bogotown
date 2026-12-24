export const medidas = { ancho: 16.5, fondo: 33.1, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, D = 33.1, R = 0.18;
  const BRICK = 0xb8976c, WHITE = 0xe6e8e6, GREY = 0x7b848c, SILL = 0x8b8f90, COPING = 0x6f6458;
  const DARK = 0x2b3336, MID = 0x66727a, LIGHT = 0xb4bec2;
  const H = 1.4, PASO = 2.75, Y0 = 2.35, N = 5;
  const ROOF = 14.95, TOP = 15.38;

  // ---------- massing ----------
  // inner core, seen as the white window surround inside the ribbons
  caja(R, W - R, 0, ROOF - 0.05, R, D - R, 'liso', WHITE);

  // base band, with the side entrance recessed on the left
  caja(R, W, 0, Y0, 0, D, 'ladrillo', BRICK);
  caja(0, R, 0, Y0, 0, 7, 'ladrillo', BRICK);
  caja(0, R, 0, Y0, 8.6, D, 'ladrillo', BRICK);
  ventana('izq', 7.05, 8.55, 0.05, 2.25, R, {vidrio: DARK, marco: GREY, nx: 2, ny: 1});

  // brick spandrels
  for (let f = 0; f < N; f++) {
    const y1 = Y0 + f * PASO + H;
    const y2 = f < N - 1 ? Y0 + (f + 1) * PASO : ROOF;
    caja(0, W, y1, y2, 0, D, 'ladrillo', BRICK);
  }

  // ---------- helpers for the recessed ribbons ----------
  // box on a face: from depth d0 to d1 measured inward from the outer brick plane
  function bloque(cara, a0, a1, y0, y1, d0, d1, mat, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, D - d1, D - d0, mat, col);
    else if (cara === 'izq') caja(d0, d1, y0, y1, a0, a1, mat, col);
    else caja(W - d1, W - d0, y0, y1, a0, a1, mat, col);
  }
  const plano = { frente: R, fondo: D - R, izq: R, der: W - R };

  // wide window: narrow sash, large fixed pane, narrow sash
  function ancha(cara, a0, a1, y0, y1, col) {
    ventana(cara, a0, a1, y0, y1, plano[cara], {vidrio: col, marco: WHITE, grosor: 0.07, saliente: 0.06});
    const w = a1 - a0, s = w * 0.19;
    bloque(cara, a0 + s - 0.03, a0 + s + 0.03, y0 + 0.05, y1 - 0.05, 0.125, R, 'liso', WHITE);
    bloque(cara, a1 - s - 0.03, a1 - s + 0.03, y0 + 0.05, y1 - 0.05, 0.125, R, 'liso', WHITE);
  }
  function angosta(cara, a0, a1, y0, y1, col) {
    ventana(cara, a0, a1, y0, y1, plano[cara], {vidrio: col, marco: WHITE, grosor: 0.07, saliente: 0.06});
  }

  // curtain / glass tones of the main facade, floor by floor
  const tonos = [
    [DARK, DARK, DARK, MID, MID, MID],
    [DARK, DARK, DARK, LIGHT, LIGHT, LIGHT],
    [LIGHT, LIGHT, LIGHT, DARK, DARK, DARK],
    [MID, MID, LIGHT, MID, MID, MID],
    [LIGHT, LIGHT, LIGHT, MID, LIGHT, LIGHT]
  ];

  for (let f = 0; f < N; f++) {
    const y0 = Y0 + f * PASO, y1 = y0 + H;
    const v0 = y0 + 0.07, v1 = y1 - 0.05;

    // solid brick at the corners of every ribbon
    caja(0, 1.5, y0, y1, 0, 5.2, 'ladrillo', BRICK);
    caja(0, 1.5, y0, y1, 5.95, 9.5, 'ladrillo', BRICK);
    caja(15.2, W, y0, y1, 0, 1.5, 'ladrillo', BRICK);
    caja(0, 1.5, y0, y1, 31.6, D, 'ladrillo', BRICK);
    caja(15.2, W, y0, y1, 31.6, D, 'ladrillo', BRICK);

    // front and back: three bays between grey piers
    const caras = ['frente', 'fondo'];
    for (let c = 0; c < 2; c++) {
      const cara = caras[c];
      const t = c === 0 ? tonos[f] : tonos[(f + 2) % N];
      angosta(cara, 1.56, 2.5, v0, v1, t[0]);
      ancha(cara, 2.66, 5.5, v0, v1, t[1]);
      bloque(cara, 5.53, 6.0, y0, y1, 0.03, R, 'liso', GREY);
      ancha(cara, 6.04, 8.36, v0, v1, t[2]);
      ancha(cara, 8.6, 10.9, v0, v1, t[3]);
      bloque(cara, 10.93, 11.4, y0, y1, 0.03, R, 'liso', GREY);
      ancha(cara, 11.44, 14.1, v0, v1, t[4]);
      angosta(cara, 14.26, 15.14, v0, v1, t[5]);
    }
    // sills
    caja(1.45, 15.25, y0 - 0.09, y0 + 0.05, -0.06, R, 'liso', SILL);
    bloque('fondo', 1.5, 15.2, y0, y0 + 0.05, 0.01, R, 'liso', SILL);
    bloque('der', 1.5, 31.6, y0, y0 + 0.05, 0.01, R, 'liso', SILL);
    bloque('izq', 9.5, 31.6, y0, y0 + 0.05, 0.01, R, 'liso', SILL);

    // right side: long ribbon with six bays
    const br = 30.1 / 6;
    for (let i = 0; i < 6; i++) {
      const a = 1.5 + i * br, b = a + br;
      const m = (a + b - 0.42) / 2;
      const e = b - 0.42;
      const k = (i * 3 + f * 2) % 5;
      ancha('der', a + 0.05, m - 0.09, v0, v1, k === 1 ? DARK : LIGHT);
      ancha('der', m + 0.09, e - 0.04, v0, v1, k === 3 ? MID : LIGHT);
      if (i < 5) bloque('der', e, b, y0, y1, 0.03, R, 'liso', GREY);
      else bloque('der', e, b, y0, y1, 0, R, 'ladrillo', BRICK);
    }

    // left side: narrow window near the street, ribbon further back
    angosta('izq', 5.22, 5.93, v0, v1, MID);
    const bl = 22.1 / 4;
    for (let i = 0; i < 4; i++) {
      const a = 9.5 + i * bl, b = a + bl;
      const e = b - 0.42;
      const m = (a + e) / 2;
      const k = (i * 2 + f * 3) % 5;
      ancha('izq', a + 0.05, m - 0.09, v0, v1, k === 2 ? DARK : LIGHT);
      ancha('izq', m + 0.09, e - 0.04, v0, v1, k === 4 ? DARK : MID);
      if (i < 3) bloque('izq', e, b, y0, y1, 0.03, R, 'liso', GREY);
      else bloque('izq', e, b, y0, y1, 0, R, 'ladrillo', BRICK);
    }
  }

  // ---------- diagonal security grilles, first floor left ----------
  function celosia(a0, a1, y0, y1) {
    const h = y1 - y0, z = 0.122, g = 0.028;
    for (let c = a0 - h + 0.2; c < a1 - 0.05; c += 0.27) {
      const s0 = Math.max(0, a0 - c), s1 = Math.min(h, a1 - g - c);
      if (s1 - s0 < 0.06) continue;
      cuad([c + s0, y0 + s0, z], [c + s0 + g, y0 + s0, z],
           [c + s1 + g, y0 + s1, z], [c + s1, y0 + s1, z], 'liso', 0xc9cccb);
      cuad([c + s0, y1 - s0, z], [c + s0 + g, y1 - s0, z],
           [c + s1 + g, y1 - s1, z], [c + s1, y1 - s1, z], 'liso', 0xc9cccb);
    }
  }
  const g0 = Y0 + 0.1, g1 = Y0 + H - 0.08;
  celosia(1.6, 2.46, g0, g1);
  celosia(2.7, 5.46, g0, g1);
  celosia(6.08, 8.32, g0, g1);

  // ---------- planted stone plinth along the facade ----------
  caja(0, W, 0, 0.95, -0.7, 0, 'concreto', 0x8e8b81);
  caja(0, W, 0.95, 1.01, -0.74, 0, 'concreto', 0xa3a096);
  for (let i = 0; i < 22; i++) {
    const a = 0.1 + i * 0.741;
    const h = 1.3 + ((i * 7) % 5) * 0.045;
    caja(a, a + 0.74, 1.01, h, -0.58 + ((i * 3) % 4) * 0.03, 0, 'liso', i % 2 ? 0x3f5a2c : 0x4a6733);
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, D - 0.2, ROOF + 0.02, 'concreto', 0x85827b);
  caja(0, W, ROOF, TOP - 0.08, 0, 0.2, 'ladrillo', BRICK);
  caja(0, W, ROOF, TOP - 0.08, D - 0.2, D, 'ladrillo', BRICK);
  caja(0, 0.2, ROOF, TOP - 0.08, 0.2, D - 0.2, 'ladrillo', BRICK);
  caja(W - 0.2, W, ROOF, TOP - 0.08, 0.2, D - 0.2, 'ladrillo', BRICK);
  // thin dark coping
  caja(0, W, TOP - 0.08, TOP, -0.06, 0.24, 'liso', COPING);
  caja(0, W, TOP - 0.08, TOP, D - 0.24, D, 'liso', COPING);
  caja(0, 0.24, TOP - 0.08, TOP, 0.24, D - 0.24, 'liso', COPING);
  caja(W - 0.24, W, TOP - 0.08, TOP, 0.24, D - 0.24, 'liso', COPING);

  // stair head and water tank, set well back from the street
  caja(6.2, 10.2, ROOF, 16.9, 15, 20, 'ladrillo', BRICK);
  caja(6.1, 10.3, 16.9, 17.02, 14.9, 20.1, 'concreto', 0x8c8880);
  pano('frente', 7.6, 8.5, ROOF + 0.05, 16.75, 14.98, 'metal', 0x6c7276);
  caja(11.2, 13, ROOF, 16.1, 16, 18.2, 'concreto', 0x9a978f);

  // antenna near the front
  caja(11.0, 11.06, ROOF, 17.9, 3, 3.06, 'metal', 0x777b7d);
  caja(10.5, 11.56, 17.6, 17.64, 3.01, 3.05, 'metal', 0x777b7d);
  caja(10.65, 11.41, 17.2, 17.24, 3.01, 3.05, 'metal', 0x777b7d);
}
