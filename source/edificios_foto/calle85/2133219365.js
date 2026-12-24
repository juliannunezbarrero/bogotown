export const medidas = { ancho: 16.4, fondo: 23.3, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.1, ZB = 18.15, F = 0.2, G = 0.7;
  const Y1 = 3.0, H = 2.65, N = 3, YT = Y1 + H * N; // 10.95
  const CREMA = 0xc9c1ab, CREMA2 = 0xbdb49d, FIN = 0x7d6d5b, LOSA = 0x6b5f52;
  const NEGRO = 0x1d1e21, BLANCO = 0xd9d9d4, MURO = 0xa89f8f, OSC = 0x3d3833;
  const MARCO = 0xb9b5a8;

  // ---------- Volumes ----------
  caja(0, W, 0, Y1 + 0.05, G, ZB, 'liso', NEGRO);
  caja(0, W, Y1, YT, F, ZB, 'concreto', MURO);
  caja(2.1, 14.3, 0, YT, ZB - 0.05, 23.1, 'concreto', MURO);
  // party walls enclosing the recessed ground floor
  caja(0, 0.2, 0, Y1, F, ZB, 'concreto', 0x8b8173);
  caja(W - 0.25, W, 0, Y1, F, ZB, 'concreto', 0x75695b);
  // soffit over the recessed ground floor
  cuad([0, 2.99, F], [W, 2.99, F], [W, 2.99, G + 0.02], [0, 2.99, G + 0.02], 'liso', 0x57504a);

  // ---------- Main facade: 7 bays x 3 upper storeys ----------
  const NB = 7, B = W / NB;
  const vidrios = [0x8f9a9c, 0xb4b9b6, 0x76838a, 0xa5adab, 0x5f6c73];
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H;
    caja(0, W, y - 0.06, y + 0.12, 0.02, F + 0.05, 'concreto', LOSA);
    for (let b = 0; b < NB; b++) {
      const a0 = b * B + 0.09, a1 = (b + 1) * B - 0.09;
      caja(a0, a1, y + 0.12, y + 0.98, 0.11, F + 0.02, 'concreto', (b + f) % 3 === 0 ? CREMA2 : CREMA);
      caja(a0, a1, y + 0.98, y + 1.04, 0.06, F + 0.02, 'concreto', 0x91877a);
      const m = a0 + (a1 - a0) * 0.36;
      let v1 = vidrios[(b * 2 + f * 3) % 5], v2 = vidrios[(b * 3 + f + 1) % 5];
      if (f === 1 && b === 6) { v1 = 0x15181b; v2 = 0xaab2b2; }
      if (f === 2 && b === 5) { v1 = 0x56636a; v2 = 0x46535a; }
      if (f === 2 && b === 6) { v1 = 0xb8bdba; v2 = 0xb8bdba; }
      const y0 = y + 1.04, y1 = y + H - 0.1;
      ventana('frente', a0, m, y0, y1, F, {vidrio: v1, marco: MARCO, grosor: 0.05, saliente: 0.05});
      ventana('frente', m, a1, y0, y1, F, {vidrio: v2, marco: MARCO, grosor: 0.05, saliente: 0.05,
        nx: (f === 2 && b === 5) ? 2 : 1, ny: (f === 2 && b === 5) ? 2 : 1});
      // white security grilles on the first upper floor
      if (f === 0 && b >= 4) {
        for (let k = 1; k < 10; k++) {
          const x = a0 + (a1 - a0) * k / 10;
          caja(x - 0.012, x + 0.012, y0, y1, 0.11, 0.135, 'metal', BLANCO);
        }
        for (let k = 0; k < 4; k++) {
          const yy = y0 + 0.02 + (y1 - y0 - 0.06) * k / 3;
          caja(a0, a1, yy, yy + 0.025, 0.11, F, 'metal', BLANCO);
        }
      }
    }
  }
  // continuous projecting vertical fins
  for (let b = 0; b <= NB; b++) {
    const x0 = Math.max(0, b * B - 0.09), x1 = Math.min(W, b * B + 0.09);
    caja(x0, x1, Y1 - 0.06, YT, -0.16, F + 0.03, 'concreto', FIN);
  }
  // wider right end pier and downpipe
  caja(W - 0.24, W, Y1 - 0.06, YT, -0.1, F + 0.03, 'concreto', 0x6f6252);
  caja(W - 0.34, W - 0.25, Y1, YT, -0.02, F + 0.02, 'metal', 0x5a5148);

  // ---------- Ground floor, left to right ----------
  // slab edge / dark fascia above the shops
  caja(0, W, 2.76, 2.97, 0.08, G + 0.02, 'liso', 0x35312e);
  caja(0.2, W - 0.25, 0, 0.12, G - 0.12, G + 0.02, 'concreto', 0x6d6a64);

  // shop 1: dark opening with two big speakers
  pano('frente', 0.35, 3.3, 0.12, 2.6, G - 0.02, 'liso', 0x2a2320);
  ventana('frente', 0.35, 3.3, 1.95, 2.65, G - 0.02, {vidrio: 0x2b3236, marco: 0x2a2826, nx: 3});
  const disco = (cx, cy, r, z, color) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };
  for (const cx of [1.1, 2.45]) {
    caja(cx - 0.6, cx + 0.6, 0.1, 1.8, 0.5, G + 0.02, 'liso', 0x33241b);
    disco(cx, 1.15, 0.48, 0.49, 0xa8653a);
    disco(cx, 1.15, 0.33, 0.48, 0x1b1716);
    disco(cx, 1.15, 0.12, 0.47, 0x8a5535);
  }

  // shop 2: dark glazed front
  ventana('frente', 3.65, 7.75, 0.45, 2.6, G, {vidrio: 0x2c3639, marco: 0x26282a, nx: 4});
  caja(3.65, 7.75, 0.1, 0.45, G - 0.06, G + 0.02, 'liso', 0x26282b);

  // white barred door
  const puertaReja = (a0, a1) => {
    ventana('frente', a0, a1, 0.12, 2.6, G, {vidrio: 0x59636a, marco: BLANCO, grosor: 0.09, ny: 3});
    for (let k = 1; k < 7; k++) {
      const x = a0 + (a1 - a0) * k / 7;
      caja(x - 0.014, x + 0.014, 0.12, 2.6, G - 0.07, G + 0.01, 'metal', BLANCO);
    }
  };
  puertaReja(8.0, 9.2);

  // shop 3: opening with reddish merchandise display
  ventana('frente', 9.55, 11.7, 0.12, 2.6, G, {vidrio: 0x3a3034, marco: 0x2a2a2c, nx: 2});
  caja(9.75, 11.5, 0.12, 0.75, 0.5, G + 0.01, 'liso', 0x7a3432);
  pano('frente', 9.7, 11.55, 2.1, 2.5, G - 0.08, 'liso', 0x8a3b39);
  caja(9.7, 11.55, 2.1, 2.5, G - 0.07, G + 0.01, 'liso', 0x8a3b39);

  // white panel door
  caja(12.15, 13.35, 0.1, 2.6, G - 0.07, G + 0.02, 'metal', BLANCO);
  ventana('frente', 12.35, 13.15, 1.2, 2.4, G - 0.07, {vidrio: 0xa9b3b4, marco: 0xc6c6c0, grosor: 0.05, saliente: 0.03});
  pano('frente', 12.35, 13.15, 0.25, 1.08, G - 0.08, 'liso', 0xc4c4be);
  caja(13.0, 13.08, 1.08, 1.18, G - 0.11, G - 0.05, 'metal', 0x55585a);

  // right-hand shop window with white lattice grille in a black surround
  ventana('frente', 13.6, 15.65, 0.55, 2.6, G, {vidrio: 0x69757a, marco: BLANCO, grosor: 0.08});
  for (let k = 1; k < 11; k++) {
    const x = 13.6 + 2.05 * k / 11;
    caja(x - 0.012, x + 0.012, 0.58, 2.57, G - 0.07, G + 0.01, 'metal', BLANCO);
  }
  for (let k = 1; k < 9; k++) {
    const y = 0.55 + 2.05 * k / 9;
    caja(13.62, 15.63, y - 0.012, y + 0.012, G - 0.07, G + 0.01, 'metal', BLANCO);
  }
  // black piers between shops
  for (const x of [3.35, 7.78, 9.24, 11.76]) {
    caja(x, x + 0.26, 0, 2.8, G - 0.14, G + 0.02, 'liso', NEGRO);
  }

  // ---------- Party walls: faint slab lines ----------
  for (let f = 0; f <= N; f++) {
    const y = Math.min(Y1 + f * H, YT - 0.15);
    pano('izq', F, ZB, y - 0.08, y + 0.1, -0.0, 'concreto', 0x8d8476);
    pano('der', F, ZB, y - 0.08, y + 0.1, W + 0.01, 'concreto', 0x8d8476);
  }

  // ---------- Rear facade and rear notches ----------
  rejilla(2.1, 14.3, 0, YT, 5, 4, (a0, a1, y0, y1, i, j) => {
    const yb = j === 0 ? 0 : Y1 + (j - 1) * H;
    if (j === 0 && i === 2) {
      caja(a0 + 0.6, a1 - 0.6, 0, 2.2, 23.05, 23.15, 'metal', 0x6c6a64);
    } else {
      ventana('fondo', a0 + 0.35, a1 - 0.35, yb + 1.0, yb + 2.4, 23.1, {vidrio: 0x7d898d, marco: MARCO, nx: 2});
    }
  }, {margenX: 0, margenY: 0});
  for (let f = 0; f < 4; f++) {
    const yb = f === 0 ? 0 : Y1 + (f - 1) * H;
    ventana('izq', 19.6, 21.6, yb + 1.0, yb + 2.4, 2.1, {vidrio: 0x7d898d, marco: MARCO, nx: 2});
    ventana('der', 19.6, 21.6, yb + 1.0, yb + 2.4, 14.3, {vidrio: 0x7d898d, marco: MARCO, nx: 2});
    if (f > 0) caja(2.1, 14.3, yb - 0.07, yb + 0.07, 23.05, 23.14, 'concreto', LOSA);
  }

  // ---------- Roof ----------
  // thin dark projecting eave
  caja(0, W, YT - 0.02, YT + 0.14, -0.4, ZB, 'concreto', OSC);
  cuad([0, YT - 0.03, -0.4], [W, YT - 0.03, -0.4], [W, YT - 0.03, F], [0, YT - 0.03, F], 'liso', 0x5a5148);
  caja(2.1, 14.3, YT - 0.02, YT + 0.14, ZB - 0.05, 23.1, 'concreto', OSC);
  const R = YT + 0.14;
  techo(0.15, W - 0.15, 0.1, ZB - 0.1, R + 0.01, 'concreto', 0x77736b);
  techo(2.25, 14.15, ZB - 0.1, 22.95, R + 0.01, 'concreto', 0x77736b);
  // low side and rear parapets
  caja(0, 0.15, R, R + 0.25, 0.3, ZB, 'concreto', 0x81786b);
  caja(W - 0.15, W, R, R + 0.25, 0.3, ZB, 'concreto', 0x81786b);
  caja(2.1, 14.3, R, R + 0.25, 22.95, 23.1, 'concreto', 0x81786b);
  // dark lattice line along the front edge
  baranda('frente', 0.2, 13.6, R, 0.15, {alto: 0.3, color: 0x35322f, cada: 0.25});
  // stair / tank housing, set back and out of sight from the street
  caja(6.6, 9.6, R, R + 1.05, 12.2, 15.6, 'concreto', 0x9a9183);
  // satellite dish near the right end
  caja(13.27, 13.33, R, R + 0.5, 0.57, 0.63, 'metal', 0x4a4a4a);
  const n = 10, cx = 13.3, cy = R + 0.52, cz = 0.56, r = 0.36;
  const q = k => {
    const t = k * 2 * Math.PI / n;
    return [cx + r * Math.cos(t), cy + r * 0.75 * Math.sin(t), cz + r * 0.6 * Math.sin(t)];
  };
  for (let i = 0; i < n; i += 2) cuad([cx, cy, cz], q(i), q(i + 1), q(i + 2), 'metal', 0x55585b);
}
