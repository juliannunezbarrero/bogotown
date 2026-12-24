export const medidas = { ancho: 25.8, fondo: 12.5, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5714a, LAD2 = 0x9a6248, TEJA = 0xa9785a, TEJA2 = 0x86593f;
  const BLANCO = 0xd3d0c6, NEGRO = 0x1d1c20, GRIS = 0x8b8d90, AZUL = 0x4d6f9c;
  const TURQ = 0x6f97a0, VERDE = 0x2f3d27, VIDRIO = 0x4a5760;

  // ---------- graffiti helpers (flat strokes on street-facing walls) ----------
  const trazo = (z, ax, ay, bx, by, w, col) => {
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
    cuad([ax - ex + nx, ay - ey + ny, z], [bx + ex + nx, by + ey + ny, z],
         [bx + ex - nx, by + ey - ny, z], [ax - ex - nx, ay - ey - ny, z], 'liso', col);
  };
  const L = {
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.22, .4, .78, .4]],
    T: [[0, 1, 1, .95], [.5, .95, .45, 0]],
    S: [[1, 1, .1, .85], [.1, .85, .15, .5], [.15, .5, .9, .45], [.9, .45, .85, .05], [.85, .05, 0, 0]],
    H: [[.1, 0, .1, 1], [.9, 0, .9, 1], [.1, .5, .9, .55]],
    D: [[.1, 0, .1, 1], [.1, 1, .9, .7], [.9, .7, .85, .2], [.85, .2, .1, 0]],
    K: [[.1, 0, .1, 1], [.1, .45, .9, 1], [.3, .55, 1, 0]],
    N: [[.05, 0, .1, 1], [.1, 1, .85, 0], [.85, 0, .95, 1]],
    E: [[.1, 0, .1, 1], [.1, 1, .9, .95], [.1, .5, .8, .5], [.1, 0, .95, .05]],
    W: [[0, 1, .25, 0], [.25, 0, .5, .75], [.5, .75, .75, 0], [.75, 0, 1, 1]],
    O: [[.1, .1, .1, .9], [.1, .9, .9, .95], [.9, .95, .9, .1], [.9, .1, .1, .1]]
  };
  const letras = (txt, x0, x1, y0, y1, z, w, borde, cols) => {
    const n = txt.length, paso = (x1 - x0) / n;
    for (let capa = 0; capa < 2; capa++) {
      for (let i = 0; i < n; i++) {
        const s = L[txt[i]], lx = x0 + i * paso + w * 0.4, lw = paso - w * 0.8;
        const dy = i % 2 ? 0.08 : -0.05;
        for (const q of s) {
          trazo(z - 0.015 * (capa + 1), lx + q[0] * lw, y0 + dy + q[1] * (y1 - y0),
            lx + q[2] * lw, y0 + dy + q[3] * (y1 - y0),
            capa ? w : w + 0.13, capa ? cols[i % cols.length] : borde);
        }
      }
    }
  };
  // Irregular painted band along the lower part of a wall
  const banda = (x0, x1, z, h, cols) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.6)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = h + 0.16 * Math.sin(i * 2.3), b = h + 0.16 * Math.sin((i + 1) * 2.3);
      cuad([x0 + i * d, 0.05, z], [x0 + (i + 1) * d, 0.05, z],
           [x0 + (i + 1) * d, b, z], [x0 + i * d, a, z], 'liso', cols[i % cols.length]);
    }
  };

  // ---------- left street wall, blue graffiti ----------
  caja(0.95, 6.3, 0, 3.9, 5.15, 5.37, 'ladrillo', LAD);
  caja(0.95, 6.3, 3.9, 3.98, 5.13, 5.39, 'ladrillo', LAD2);
  caja(0.95, 1.15, 0, 3.7, 5.37, 8.1, 'ladrillo', LAD2);
  caja(6.1, 6.3, 0, 3.7, 5.37, 7.0, 'ladrillo', LAD2);
  banda(1.0, 6.25, 5.135, 1.0, [0x8a9099, 0x9b9d9b, 0x788899]);
  pano('frente', 1.2, 6.0, 0.7, 3.1, 5.125, 'liso', 0x91a3b5);
  letras('ONEW', 1.3, 5.9, 0.8, 2.9, 5.115, 0.32, 0x1e2944, [AZUL, 0x6485ae]);

  // ---------- entrance gate with clay tile canopy ----------
  caja(6.3, 6.85, 0, 3.05, 6.55, 6.95, 'liso', 0xc3c1b8);
  caja(10.15, 10.8, 0, 3.05, 6.55, 6.95, 'liso', 0xc3c1b8);
  caja(6.3, 10.8, 3.05, 3.3, 6.55, 6.95, 'liso', 0x4a3b31);
  inclinado(6.1, 11.0, 3.25, 6.22, 3.68, 6.75, 'ladrillo', TEJA);
  inclinado(6.1, 11.0, 3.25, 7.28, 3.68, 6.75, 'ladrillo', TEJA);
  caja(6.1, 11.0, 3.18, 3.27, 6.22, 7.28, 'liso', 0x513a2d);
  caja(6.1, 11.0, 3.62, 3.74, 6.66, 6.84, 'ladrillo', TEJA2);
  for (let i = 0; i < 17; i++) {
    const x = 6.13 + i * 0.288, c = i % 3 === 1 ? 0xc09a78 : TEJA;
    caja(x, x + 0.17, 3.2, 3.37, 6.21, 6.42, 'ladrillo', c);
    inclinado(x, x + 0.17, 3.37, 6.22, 3.76, 6.72, 'ladrillo', c);
  }
  for (const [a, b] of [[6.85, 8.46], [8.54, 10.15]]) {
    caja(a, a + 0.09, 0, 3.05, 6.7, 6.78, 'metal', NEGRO);
    caja(b - 0.09, b, 0, 3.05, 6.7, 6.78, 'metal', NEGRO);
    for (const y of [0.08, 1.05, 2.0, 2.93]) caja(a, b, y, y + 0.08, 6.7, 6.78, 'metal', NEGRO);
    pano('frente', a, b, 0.1, 0.65, 6.72, 'metal', 0x252326);
    for (let i = 1; i < 12; i++) {
      const x = a + i * (b - a) / 12;
      caja(x - 0.016, x + 0.016, 0.1, 3.0, 6.72, 6.76, 'metal', NEGRO);
    }
  }
  caja(8.46, 8.54, 0, 3.05, 6.68, 6.8, 'metal', NEGRO);

  // Brick panel between the gate and the long wall
  caja(10.8, 14.05, 0, 4.3, 6.6, 6.82, 'ladrillo', LAD);
  banda(10.85, 13.3, 6.585, 1.8, [0xaaa79f, 0x9b9994]);
  letras('SK', 11.2, 12.7, 1.2, 2.0, 6.575, 0.07, 0x9b9994, [NEGRO]);

  // ---------- long right-hand graffiti wall ----------
  caja(13.85, 14.05, 0, 4.5, 1.4, 6.82, 'ladrillo', LAD);
  caja(14.05, 21.8, 0, 4.5, 1.4, 1.62, 'ladrillo', LAD);
  caja(21.6, 21.8, 0, 4.5, 0.1, 1.4, 'ladrillo', LAD);
  caja(21.8, 25.7, 0, 4.5, 0.1, 0.32, 'ladrillo', LAD);
  // Oblique right boundary wall
  cuad([25.7, 0, 0.3], [24.46, 0, 9.95], [24.46, 4.4, 9.95], [25.7, 4.5, 0.3], 'ladrillo', LAD2);
  cuad([25.5, 0, 0.3], [24.28, 0, 9.95], [24.28, 4.4, 9.95], [25.5, 4.5, 0.3], 'ladrillo', LAD2);
  cuad([25.7, 4.5, 0.3], [24.46, 4.4, 9.95], [24.28, 4.4, 9.95], [25.5, 4.5, 0.3], 'ladrillo', LAD2);

  // Pilasters and brick / tile coping
  for (const x of [13.87, 17.95, 21.25]) caja(x, x + 0.22, 0, 4.5, 1.35, 1.42, 'ladrillo', LAD2);
  caja(13.85, 18.6, 4.5, 4.58, 1.36, 1.66, 'ladrillo', LAD2);
  const tejas = (x0, x1, z) => {
    caja(x0, x1, 4.48, 4.56, z, z + 0.38, 'ladrillo', TEJA2);
    const n = Math.round((x1 - x0) / 0.3), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * d, x0 + i * d + d * 0.6, 4.55, 4.64, z, z + 0.38, 'ladrillo', TEJA);
  };
  tejas(18.6, 21.8, 1.32);
  tejas(21.6, 25.6, 0.03);

  // Painted mural along the base
  banda(14.1, 17.93, 1.385, 2.25, [TURQ, 0x64877f, 0x7b9ca6, 0x587c7c]);
  banda(18.2, 21.23, 1.385, 2.15, [0x7d9fa8, 0x6b8791, 0x8a9a98]);
  banda(21.65, 25.65, 0.085, 2.1, [0x6d96a8, 0x7c9184, 0x5f8799, 0x7a8d92]);
  for (let i = 0; i < 6; i++) {
    const x = 14.5 + i * 0.52;
    trazo(1.37, x, 0.75 + 0.3 * Math.sin(i * 1.7), x + 0.45, 1.35 + 0.3 * Math.sin(i * 2.1), 0.2, i % 2 ? 0x3f6f62 : 0x86b09f);
  }
  for (let i = 0; i < 9; i++) {
    const x = 21.8 + i * 0.41;
    trazo(0.07, x, 1.35, x + 0.16, 1.95 + 0.12 * Math.sin(i * 2), 0.17, i % 2 ? 0x46583e : 0x718060);
  }
  // Pale handwritten lettering on the mural
  letras('SONOS', 18.4, 20.9, 1.55, 1.9, 1.375, 0.045, 0x71909a, [0xd9dedb]);
  letras('TENED', 18.6, 20.7, 0.95, 1.3, 1.375, 0.045, 0x71909a, [0xd9dedb]);

  // Large pieces on the upper half
  pano('frente', 14.2, 17.8, 2.45, 4.2, 1.385, 'liso', 0xb9b5a2);
  letras('DEHO', 14.3, 17.7, 2.6, 4.0, 1.375, 0.27, 0x59605c, [BLANCO, 0xc6c7b6]);
  letras('TASH', 18.45, 21.15, 2.55, 3.95, 1.385, 0.25, 0x20202e, [0x4b4b78, 0xc887a4]);
  for (const x of [21.95, 22.85]) {
    pano('frente', x, x + 0.75, 2.3, 3.95, 0.08, 'liso', 0xa7a9aa);
    for (let k = 0; k < 4; k++) trazo(0.065, x + 0.12, 2.5 + k * 0.38, x + 0.63, 2.6 + k * 0.38, 0.05, 0x777e86);
  }
  pano('frente', 23.75, 25.6, 2.3, 4.15, 0.08, 'liso', 0x8eb0bd);
  letras('DATK', 23.85, 25.5, 2.5, 3.95, 0.07, 0.2, 0xdededa, [NEGRO]);

  // Small brick chimney behind the wall
  caja(16.3, 17.1, 0, 5.05, 1.62, 2.3, 'ladrillo', LAD2);
  caja(16.2, 17.2, 5.05, 5.15, 1.62, 2.4, 'ladrillo', TEJA2);
  caja(16.4, 17.0, 5.15, 5.35, 1.75, 2.2, 'ladrillo', TEJA);

  // ---------- low workshop behind the wall ----------
  caja(14.05, 24.25, 0, 4.3, 4.2, 9.9, 'ladrillo', LAD2);
  inclinado(14.0, 24.4, 4.4, 4.0, 5.6, 9.95, 'metal', 0x55565a);
  caja(14.0, 24.4, 4.28, 4.42, 4.0, 4.2, 'metal', 0x3d3e42);
  for (const x of [14.06, 24.24]) {
    cuad([x, 4.25, 4.1], [x, 4.25, 9.9], [x, 5.58, 9.9], [x, 4.4, 4.1], 'ladrillo', LAD2);
  }
  pano('fondo', 14.05, 24.25, 4.3, 5.58, 9.9, 'ladrillo', LAD2);
  for (let i = 0; i < 17; i++) {
    const x = 14.3 + i * 0.61;
    inclinado(x, x + 0.06, 4.43, 4.0, 5.63, 9.95, 'metal', 0x6c6d70);
  }
  rejilla(14.6, 23.8, 2.0, 3.2, 4, 1, (a, b, y0, y1) => {
    ventana('frente', a + 0.45, b - 0.45, y0, y1, 4.2, { vidrio: VIDRIO, marco: 0x55585a, nx: 3 });
    ventana('fondo', a + 0.6, b - 0.6, y0, y1, 9.9, { vidrio: VIDRIO, marco: 0x55585a, nx: 2 });
  });
  // Rear garden wall joining both volumes
  caja(11.8, 14.05, 0, 3.8, 9.7, 9.9, 'ladrillo', LAD2);

  // ---------- rear house, left tower ----------
  caja(0.95, 4.2, 0, 8.5, 8.0, 9.95, 'ladrillo', LAD2);
  caja(0.95, 8.1, 0, 8.5, 9.95, 12.35, 'ladrillo', LAD2);
  caja(0.93, 4.25, 5.75, 5.95, 7.93, 8.1, 'concreto', 0x817d77);
  caja(0.93, 4.25, 8.35, 8.6, 7.93, 9.95, 'concreto', 0x77777a);
  caja(0.93, 8.12, 8.35, 8.6, 9.95, 12.38, 'concreto', 0x77777a);
  pano('frente', 0.95, 4.2, 7.75, 8.35, 7.985, 'concreto', 0x85858a);
  ventana('frente', 1.35, 3.6, 6.25, 7.65, 8.0, { vidrio: 0xaab2b5, marco: 0xd0d0cc, nx: 3, ny: 2 });
  // Corrugated metal enclosure of the middle floor
  caja(1.05, 4.1, 4.1, 5.6, 7.88, 8.0, 'metal', 0x9298a0);
  for (let i = 0; i < 12; i++) {
    const x = 1.15 + i * 0.245;
    caja(x, x + 0.05, 4.1, 5.6, 7.85, 7.89, 'metal', 0x7e848c);
  }
  ventana('frente', 1.6, 3.4, 1.1, 2.5, 8.0, { vidrio: VIDRIO, marco: 0x45474a, nx: 2 });
  // Unfinished brick parapet / roof room
  caja(2.5, 7.4, 8.6, 9.05, 10.5, 12.1, 'ladrillo', 0xaa8562);
  caja(2.4, 7.5, 9.05, 9.18, 10.4, 12.2, 'concreto', 0x999187);

  // ---------- ivy-covered wing ----------
  caja(4.2, 11.8, 0, 7.3, 8.6, 9.9, 'ladrillo', 0x6d5143);
  caja(4.2, 11.85, 7.3, 7.48, 8.52, 9.93, 'concreto', 0x55574d);
  for (let i = 0; i < 19; i++) {
    const x = 4.22 + i * 0.398;
    const h = 1.65 + 0.4 * Math.sin(i * 1.9) + 0.2 * Math.sin(i * 0.8);
    caja(x, x + 0.4, 7.4 - h, 7.55 + 0.1 * Math.sin(i * 2.7), 8.42 - 0.05 * (i % 3), 8.62, 'liso', i % 3 ? VERDE : 0x3a492e);
  }
  // Lean-to roof and porch, visible over the front wall
  inclinado(4.1, 8.7, 4.75, 7.2, 5.2, 8.6, 'metal', 0x8b8783);
  caja(4.1, 8.7, 4.66, 4.76, 7.18, 7.28, 'metal', 0x625e5a);
  for (const x of [4.25, 6.3, 8.5]) caja(x, x + 0.1, 0, 4.7, 7.2, 7.3, 'metal', 0x4c4642);
  ventana('frente', 4.7, 6.4, 3.2, 4.5, 8.6, { vidrio: VIDRIO, marco: 0x6b6259, nx: 3 });
  ventana('frente', 6.9, 8.4, 3.2, 4.5, 8.6, { vidrio: VIDRIO, marco: 0x6b6259, nx: 2 });
  ventana('frente', 9.3, 11.1, 3.2, 4.5, 8.6, { vidrio: VIDRIO, marco: 0x6b6259, nx: 3 });
  ventana('frente', 5.0, 6.4, 0.9, 2.2, 8.6, { vidrio: VIDRIO, marco: 0x6b6259, nx: 2 });
  caja(7.2, 8.2, 0, 2.2, 8.52, 8.6, 'metal', 0x4b3a30);
  ventana('frente', 9.3, 11.1, 0.9, 2.2, 8.6, { vidrio: VIDRIO, marco: 0x6b6259, nx: 3 });

  // Rear facade: inferred regular openings; side walls remain blank
  for (const y of [1.0, 3.8, 6.4]) {
    for (const x of [1.7, 4.0, 6.2]) {
      ventana('fondo', x, x + 1.3, y, y + 1.3, 12.35, { vidrio: VIDRIO, marco: 0xb5b3ac, nx: 2 });
    }
  }
  for (const y of [2.8, 5.5]) {
    ventana('fondo', 9.3, 10.8, y, y + 1.2, 9.9, { vidrio: VIDRIO, marco: 0x77716a, nx: 2 });
  }
}
