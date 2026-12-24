export const medidas = { ancho: 33.8, fondo: 15.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 33.8, ZF = 0.7, ZR = 0.95, ZB = 14.2, H = 15.0, FL = 2.5, N = 6;
  const BRICK = 0xa9593c, BRICK2 = 0x9c5138, CREAM = 0xcfbc8f, RED = 0x6f2a2d;
  const WHITE = 0xdedcd4, FRAME = 0xc9cac6, GREY = 0x8b8c88, ROOF = 0x9a9c98;
  const DARK = 0x2d3439, MID = 0x59636a, LIGHT = 0xb4b9b7, PINK = 0x7d4a58;

  // main volume; its front face is the recessed plane of the cream strips
  caja(0, W, 0, H, ZR, ZB, 'ladrillo', BRICK2);

  // projecting brick bays and recessed cream strips
  const bays = [[0.7, 2.4], [3.6, 9.0], [10.9, 16.3], [17.7, 19.6], [20.9, 26.6], [28.7, W]];
  const strips = [[0, 0.7], [2.4, 3.6], [9.0, 10.9], [16.3, 17.7], [19.6, 20.9], [26.6, 28.7]];
  for (const [a, b] of bays) {
    caja(a, b, 0, H, ZF, ZR, 'ladrillo', BRICK);
    caja(a, b, 0, 0.35, ZF - 0.05, ZF, 'concreto', GREY);
  }
  for (const [a, b] of strips) {
    pano('frente', a, b, 0, H, ZR - 0.02, 'liso', CREAM);
    pano('fondo', a, b, 0, H, ZB + 0.02, 'liso', CREAM);
  }

  // window columns: [x0, x1, type]; r = strip, s = small, L = large
  const cols = [
    [0.05, 0.62, 'r'], [2.55, 3.5, 'r'], [4.15, 5.25, 's'], [6.35, 7.95, 'L'],
    [9.1, 9.92, 'r'], [9.98, 10.8, 'r'], [11.5, 13.1, 'L'], [14.25, 15.4, 's'],
    [16.5, 17.55, 'r'], [19.75, 20.8, 'r'], [21.8, 22.95, 's'], [24.2, 25.8, 'L'],
    [26.72, 27.62, 'r'], [27.68, 28.58, 'r'], [29.55, 31.15, 'L'], [32.5, 33.5, 's']
  ];
  // glazing and curtains, top storey first
  const tones = [
    'mldldlllddmdlldd',
    'ddddddlldddlmmld',
    'dlddllmpdldllllm',
    'dddmdmdlldmmdldd',
    'mdlldmmldldlmdlm',
    'dmdldmldmdlmddml'
  ];
  const glass = { d: DARK, m: MID, l: LIGHT, p: PINK };
  // red projecting surrounds: column -> storey (0 = ground)
  const red = { 3: 3, 6: 1, 11: 4, 14: 2 };

  for (let f = 0; f < N; f++) {
    const y = f * FL, y0 = y + 0.82, y1 = y + 2.27;
    for (let c = 0; c < cols.length; c++) {
      const [a, b, t] = cols[c];
      const tone = glass[tones[N - 1 - f][c]];
      const p = t === 'r' ? ZR - 0.02 : ZF;
      const door = f === 0 && (c === 4 || c === 5 || c === 12 || c === 13);
      if (door) {
        ventana('frente', a, b, 0.05, 2.27, p, { vidrio: DARK, marco: 0x5d6264, ny: 2 });
      } else {
        ventana('frente', a, b, y0, y1, p, {
          vidrio: tone, marco: FRAME, grosor: 0.06,
          nx: t === 'L' ? 3 : (b - a > 0.7 ? 2 : 1), ny: 1
        });
        if (t !== 'r') caja(a - 0.05, b + 0.05, y0 - 0.09, y0, ZF - 0.08, ZF, 'concreto', 0xa58a78);
      }
      if (red[c] === f) {
        const m = (a + b) / 2, r0 = m - 1.35, r1 = m + 1.35, b0 = y + 0.2, b1 = y + 2.88;
        const zf = ZF - 0.24;
        caja(r0, a - 0.06, b0, b1, zf, ZF, 'liso', RED);
        caja(b + 0.06, r1, b0, b1, zf, ZF, 'liso', RED);
        caja(a - 0.06, b + 0.06, b0, y0 - 0.09, zf, ZF, 'liso', RED);
        caja(a - 0.06, b + 0.06, y1 + 0.05, b1, zf, ZF, 'liso', RED);
      }
      // rear facade, same rhythm
      ventana('fondo', a, b, y0, y1, t === 'r' ? ZB + 0.02 : ZB, {
        vidrio: tone, marco: FRAME, grosor: 0.06, nx: t === 'L' ? 2 : 1
      });
    }
  }

  // sale sign in the red-framed upper window
  aviso('frente', 24.55, 25.45, 11.45, 11.95, ZF - 0.09, 'SE VENDE', { fondo: 0xe8e4e6, tinta: 0xa02848 });

  // downpipes
  caja(1.1, 1.36, 0, H, ZF - 0.14, ZF, 'liso', WHITE);
  caja(16.12, 16.24, 0, H, ZF - 0.1, ZF, 'liso', 0xc9b99a);
  caja(20.95, 21.05, 0, H, ZF - 0.1, ZF, 'liso', 0xa87a62);

  // eaves and gutter
  caja(0, W, H, H + 0.17, 0.48, 14.35, 'liso', 0xb9bdb5);
  caja(0, W, H - 0.1, H, ZF - 0.08, ZF, 'metal', 0x7d8580);

  // low double-pitched fibre-cement roof
  const e = H + 0.17, top = 15.95, za = 7.3, zb = 7.5;
  inclinado(0, W, e, 0.48, top, za, 'concreto', ROOF);
  inclinado(0, W, top, zb, e, 14.35, 'concreto', ROOF);
  techo(0, W, za, zb, top, 'concreto', ROOF);
  for (const x of [0, W]) {
    cuad([x, e, 0.48], [x, e, 14.35], [x, top, zb], [x, top, za], 'ladrillo', BRICK2);
  }

  // satellite dishes on the front eave
  const dish = (x, col) => {
    const y = e, z = 0.75;
    caja(x - 0.03, x + 0.03, y - 0.05, y + 0.4, z, z + 0.06, 'metal', 0x777777);
    cuad([x - 0.28, y + 0.25, z - 0.02], [x + 0.2, y + 0.2, z - 0.02],
         [x + 0.28, y + 0.6, z + 0.12], [x - 0.2, y + 0.65, z + 0.12], 'metal', col);
  };
  dish(14.3, 0x8d9aa5);
  dish(25.5, 0x33363a);

  // concrete plinth on the sides and back
  pano('izq', ZR, ZB, 0, 0.35, 0, 'concreto', GREY);
  pano('der', ZR, ZB, 0, 0.35, W, 'concreto', GREY);
  caja(0, W, 0, 0.35, ZB, ZB + 0.05, 'concreto', GREY);
}
