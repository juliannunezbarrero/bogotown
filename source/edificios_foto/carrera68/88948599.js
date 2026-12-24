export const medidas = { ancho: 15, fondo: 71.3, alto: 27.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2b796, BRICK = 0xa35f43, BRICK2 = 0x8f503a, ROOF = 0x8b8983;
  const FRAME = 0xc9c8c2, DARKF = 0x55565a;
  const N = 10, H = 2.5, T = N * H, PB = 25.7;
  const D0 = 0.25, D1 = 70.85, ZB = 71.1;
  const blocks = [[D0, 22.2], [25.2, 46.2], [49.2, D1]];
  const tones = [0x3b4247, 0xb4babb, 0x4a5257, 0x2f353a, 0x9da5a8, 0x434b50, 0xc6c8c4];
  const tone = (a, b) => tones[(a * 5 + b * 3 + a * b) % tones.length];
  const darkTone = (a, b) => [0x30363b, 0x444c51, 0x384046, 0x8f979a][(a * 3 + b) % 4];

  // cheap window: frame panel plus glass panes, for the faces seen from afar
  function simple(cara, a0, a1, y0, y1, p, col) {
    const s = (cara === 'izq' || cara === 'frente') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'liso', FRAME);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.045, 'vidrio', col);
  }

  // ---------- main volumes ----------
  for (const [b0, b1] of blocks) {
    caja(0.25, 14.75, 0, T, b0, b1, 'ladrillo', BRICK);
    techo(0.3, 14.7, b0 + 0.05, b1 - 0.05, T + 0.02, 'concreto', ROOF);
  }
  // recessed links between blocks (light wells on the right side)
  const links = [[22.2, 25.2], [46.2, 49.2]];
  links.forEach(([z0, z1], k) => {
    caja(0.9, 12, 0, T, z0, z1, 'concreto', BEIGE);
    techo(0.95, 11.95, z0, z1, T + 0.02, 'concreto', ROOF);
    caja(0.9, 1.1, T, T + 0.6, z0, z1, 'concreto', BEIGE);
    caja(11.8, 12, T, T + 0.6, z0, z1, 'concreto', BEIGE);
    pano('fondo', 12, 14.75, 0, T, z0 + 0.02, 'concreto', BEIGE);
    pano('frente', 12, 14.75, 0, T, z1 - 0.02, 'concreto', BEIGE);
    pano('fondo', 0.25, 0.9, 0, T, z0 + 0.02, 'concreto', BEIGE);
    pano('frente', 0.25, 0.9, 0, T, z1 - 0.02, 'concreto', BEIGE);
    for (let f = 0; f < N; f++) {
      simple('izq', z0 + 0.9, z1 - 0.9, f * H + 1, f * H + 2.25, 0.9, darkTone(f, k));
      simple('der', z0 + 0.9, z1 - 0.9, f * H + 1, f * H + 2.25, 12, darkTone(f, k + 1));
    }
  });

  // ---------- main facade and back: beige piers ----------
  const piers = [[0, 3.1], [4.05, 4.9], [10.2, 11.05], [12, 15]];
  for (const [a, b] of piers) {
    caja(a, b, 0, PB, 0, D0, 'concreto', BEIGE);
    caja(a, b, 0, PB, D1, ZB, 'concreto', BEIGE);
  }

  // ---------- main facade windows ----------
  for (let f = 0; f < N; f++) {
    const y = f * H;
    // narrow vertical strips
    ventana('frente', 3.13, 4.02, y + 0.72, y + 2.3, D0, { vidrio: darkTone(f, 0), marco: DARKF, grosor: 0.05, ny: 2 });
    ventana('frente', 11.08, 11.97, y + 0.72, y + 2.3, D0, { vidrio: darkTone(f, 2), marco: DARKF, grosor: 0.05, ny: 2 });
    // central bay: two wide windows separated by a brick mullion
    if (f > 0) {
      ventana('frente', 4.94, 7.38, y + 0.9, y + 2.32, D0, { vidrio: tone(f, 1), marco: FRAME, grosor: 0.06, nx: 3 });
      ventana('frente', 7.72, 10.16, y + 0.9, y + 2.32, D0, { vidrio: tone(f, 4), marco: FRAME, grosor: 0.06, nx: 3 });
      // thin shadow line at each slab
      caja(4.9, 10.2, y - 0.06, y + 0.06, 0.18, D0, 'ladrillo', BRICK2);
    }
    // back
    simple('fondo', 3.13, 4.02, y + 0.72, y + 2.3, D1, darkTone(f, 1));
    simple('fondo', 11.08, 11.97, y + 0.72, y + 2.3, D1, darkTone(f, 3));
    simple('fondo', 4.94, 7.38, y + 0.9, y + 2.32, D1, tone(f, 2));
    simple('fondo', 7.72, 10.16, y + 0.9, y + 2.32, D1, tone(f, 5));
  }
  // central brick mullion
  caja(7.42, 7.68, 0, T, 0.12, D0, 'ladrillo', BRICK);
  // additional windows by the right corner, lower floors only
  for (let f = 1; f <= 4; f++) {
    ventana('frente', 13.6, 14.6, f * H + 0.8, f * H + 2.25, 0, { vidrio: darkTone(f, 1), marco: DARKF, grosor: 0.05 });
  }
  // ground floor
  ventana('frente', 4.94, 7.38, 0.05, 2.3, D0, { vidrio: 0x353c40, marco: DARKF, nx: 2 });
  ventana('frente', 7.72, 10.16, 0.9, 2.3, D0, { vidrio: 0x4a5257, marco: FRAME, nx: 3 });
  caja(4.9, 7.42, 2.36, 2.5, -0.6, D0, 'concreto', 0xa8a294);

  // ---------- long side facades ----------
  const PW = 1.2;
  blocks.forEach(([b0, b1], k) => {
    const m = (b1 - b0 - PW) / 4;
    for (let i = 0; i <= 4; i++) {
      const z = b0 + i * m;
      caja(0, 0.25, 0, PB, z, z + PW, 'concreto', BEIGE);
      caja(14.75, 15, 0, PB, z, z + PW, 'concreto', BEIGE);
      if (i === 4) continue;
      const s0 = z + PW, s1 = z + m;
      // brick parapets between piers
      caja(0.1, 0.35, T - 0.1, T + 0.55, s0, s1, 'ladrillo', BRICK);
      caja(14.65, 14.9, T - 0.1, T + 0.55, s0, s1, 'ladrillo', BRICK);
      const mid = (s0 + s1) / 2;
      for (let f = 0; f < N; f++) {
        const y0 = f * H + 0.88, y1 = f * H + 2.28;
        const spans = [[s0 + 0.12, mid - 0.18], [mid + 0.18, s1 - 0.12]];
        spans.forEach(([a, b], j) => {
          const c1 = tone(f + k, i * 2 + j), c2 = tone(f + 2, i * 2 + j + k);
          if (k === 0) {
            ventana('izq', a, b, y0, y1, 0.25, { vidrio: c1, marco: FRAME, grosor: 0.06 });
            ventana('der', a, b, y0, y1, 14.75, { vidrio: c2, marco: FRAME, grosor: 0.06 });
          } else {
            simple('izq', a, b, y0, y1, 0.25, c1);
            simple('der', a, b, y0, y1, 14.75, c2);
          }
        });
      }
    }
    // parapets at the block ends facing the light wells
    if (k > 0) caja(0.25, 14.75, T, T + 0.55, b0, b0 + 0.2, 'concreto', BEIGE);
    if (k < 2) caja(0.25, 14.75, T, T + 0.55, b1 - 0.2, b1, 'concreto', BEIGE);
  });

  // ---------- roof ----------
  // raised brick parapet behind the beige front piers
  caja(2.7, 12.9, T, 26.15, D0, 0.6, 'ladrillo', BRICK);
  caja(1.6, 13.7, T, 25.9, 0.6, 0.85, 'ladrillo', BRICK2);
  caja(4.9, 10.2, T - 0.15, 26.15, 0.1, D0, 'ladrillo', BRICK);
  caja(0.25, 14.75, T, PB, D0, 0.45, 'concreto', BEIGE);
  // back parapet
  caja(0.25, 14.75, T, PB, D1 - 0.2, D1, 'ladrillo', BRICK);
  // stair and lift housings, one per block
  for (const z of [9, 33, 57]) {
    caja(10.6, 14.2, T, 27.2, z, z + 5, 'concreto', BEIGE);
    caja(10.5, 14.3, 27.2, 27.35, z - 0.1, z + 5.1, 'concreto', 0xa39b85);
    caja(11.6, 13.2, 27.35, 27.8, z + 1.2, z + 3.4, 'concreto', 0xaaa28c);
    simple('izq', z + 1.8, z + 2.8, T + 0.1, T + 2.05, 10.6, 0x3b4247);
    caja(3.5, 6.5, T, 26.4, z + 1, z + 4, 'concreto', 0xada58f);
  }
}
