export const medidas = { ancho: 20.6, fondo: 16.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa06a4e, BRICK2 = 0x8f5b43, COPING = 0xa98570, CREAM = 0xd2c6ae;
  const TILE = 0x8a4b38, TILE2 = 0x74402f, FRAME = 0x4a3a30, GLASS = 0x5d6f78;
  const WH = 2.6;      // height of the street wall
  const EAVE = 5.3, RIDGE = 7.1;

  // three stepped houses behind the painted brick wall
  const casas = [
    { x0: 0.0,  x1: 6.9,  z0: 0.0, z1: 12.7, hx0: 0.1,  hx1: 6.8 },
    { x0: 6.9,  x1: 13.8, z0: 1.2, z1: 13.8, hx0: 6.8,  hx1: 13.7 },
    { x0: 13.8, x1: 20.6, z0: 4.2, z1: 16.9, hx0: 13.7, hx1: 20.5 }
  ];

  casas.forEach((c, i) => {
    const zf = c.z0 + 1.9, zb = c.z1 - 0.35, zm = (zf + zb) / 2;
    const a = c.hx0, b = c.hx1;
    const s = (RIDGE - EAVE) / (zm - zf);

    // front patio paving
    caja(c.x0, c.x1, 0, 0.08, c.z0 + 0.1, zf + 0.05, 'concreto', 0x8c877e);

    // main volume
    caja(a, b, 0, EAVE, zf, zb, 'ladrillo', BRICK);
    // slab bands
    caja(a + 0.12, b - 0.02, 2.62, 2.84, zf - 0.06, zf + 0.05, 'concreto', CREAM);
    caja(a + 0.12, b - 0.02, 2.62, 2.84, zb - 0.05, zb + 0.06, 'concreto', CREAM);

    // gables
    const yq = (EAVE + RIDGE) / 2, zq = (zf + zm) / 2;
    [a + 0.01, b - 0.01].forEach(x => {
      cuad([x, EAVE, zf], [x, EAVE, zb], [x, RIDGE, zm], [x, yq, zq], 'ladrillo', BRICK);
    });

    // pitched clay tile roof with small eaves
    const of = 0.4, ob = 0.28;
    const yf = EAVE - of * s + 0.04, yb = EAVE - ob * s + 0.04, yr = RIDGE + 0.04;
    const rx0 = c.x0 + 0.02, rx1 = c.x1 - 0.02;
    cuad([rx0, yf, zf - of], [rx1, yf, zf - of], [rx1, yr, zm], [rx0, yr, zm], 'liso', TILE);
    cuad([rx0, yr, zm], [rx1, yr, zm], [rx1, yb, zb + ob], [rx0, yb, zb + ob], 'liso', TILE);
    caja(rx0, rx1, yf - 0.14, yf + 0.01, zf - of, zf - of + 0.07, 'liso', TILE2);
    caja(rx0, rx1, yb - 0.14, yb + 0.01, zb + ob - 0.07, zb + ob, 'liso', TILE2);
    caja(rx0, rx1, yr - 0.08, yr + 0.07, zm - 0.12, zm + 0.12, 'liso', TILE2);

    // chimney
    const cx = b - 1.5;
    caja(cx, cx + 0.7, 5.9, 7.58, zm + 0.5, zm + 1.1, 'ladrillo', BRICK2);
    caja(cx - 0.06, cx + 0.76, 7.58, 7.7, zm + 0.44, zm + 1.16, 'concreto', COPING);

    // front openings
    const w = [[a + 0.7, a + 2.9], [a + 3.8, a + 6.0]];
    w.forEach(q => {
      ventana('frente', q[0], q[1], 3.45, 4.8, zf, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
      caja(q[0] - 0.1, q[1] + 0.1, 3.33, 3.45, zf - 0.12, zf + 0.04, 'concreto', CREAM);
    });
    ventana('frente', a + 0.7, a + 3.5, 0.8, 2.3, zf, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
    caja(a + 4.5, a + 5.5, 0.05, 2.25, zf - 0.06, zf + 0.04, 'liso', 0x5a3a28);
    caja(a + 4.2, a + 5.8, 2.38, 2.5, zf - 0.7, zf + 0.04, 'concreto', CREAM);

    // rear openings
    w.forEach(q => {
      ventana('fondo', q[0], q[1], 3.45, 4.8, zb, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    });
    ventana('fondo', a + 0.7, a + 3.5, 0.1, 2.3, zb, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
    ventana('fondo', a + 4.3, a + 5.9, 1.0, 2.3, zb, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });

    // small windows on the free end walls
    if (i === 0) {
      [zf + 2.2, zf + 7.0].forEach(z => {
        ventana('izq', z, z + 1.0, 3.6, 4.7, a, { vidrio: GLASS, marco: FRAME });
      });
    }
    if (i === 2) {
      [zf + 2.2, zf + 7.0].forEach(z => {
        ventana('der', z, z + 1.0, 3.6, 4.7, b, { vidrio: GLASS, marco: FRAME });
      });
    }

    // street wall, following the stepped outline
    const p = c.z0 + 0.08;
    caja(c.x0, c.x1, 0, WH, p, p + 0.22, 'ladrillo', BRICK);
    caja(c.x0, c.x1, WH, WH + 0.12, p - 0.05, p + 0.27, 'ladrillo', COPING);
    caja(c.x0, c.x1, 0, 0.16, p - 0.02, p + 0.02, 'concreto', 0x746a60);
  });

  // side returns of the wall
  const retorno = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, WH, z0, z1, 'ladrillo', BRICK);
    caja(x0, x1, WH, WH + 0.12, z0, z1, 'ladrillo', COPING);
  };
  retorno(0, 0.2, 0.3, 2.0);
  retorno(6.68, 6.9, 0.3, 2.0);
  retorno(13.58, 13.8, 1.5, 3.2);
  retorno(20.4, 20.6, 4.5, 6.2);

  // ---- graffiti helpers ----
  const blob = (cx, cy, rx, ry, z, col) => {
    const n = 16, P = k => {
      const t = k * Math.PI * 2 / n;
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
    };
    for (let k = 0; k < n; k += 2) {
      cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', col);
    }
  };
  const trazo = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const DARK = 0x3a3032, WHITE = 0xb9b5ad, BLUE = 0x7fa3bd, GREEN = 0x73805a, TEAL = 0x6f9f9c;

  // left section: green disc, blue edging and pale bubble letters
  const g0 = 0.08;
  blob(1.15, 1.2, 1.08, 1.02, g0 - 0.012, BLUE);
  blob(1.1, 1.18, 0.96, 0.92, g0 - 0.022, GREEN);
  trazo(2.3, 2.2, 2.65, 0.45, 0.24, g0 - 0.012, BLUE);
  [[3.35, 1.75, 0.75, 0.7], [4.75, 1.72, 0.72, 0.72], [6.0, 1.75, 0.66, 0.66],
   [3.6, 0.75, 0.62, 0.56], [4.95, 0.75, 0.68, 0.56]].forEach(q => {
    blob(q[0], q[1], q[2], q[3], g0 - 0.02, DARK);
    blob(q[0] + 0.03, q[1], q[2] - 0.09, q[3] - 0.09, g0 - 0.03, WHITE);
  });
  [[3.35, 1.75], [4.75, 1.72], [6.0, 1.75]].forEach(q => {
    blob(q[0] + 0.03, q[1] - 0.03, 0.22, 0.35, g0 - 0.04, DARK);
    blob(q[0] + 0.05, q[1] - 0.03, 0.15, 0.27, g0 - 0.05, 0x98694f);
  });
  trazo(2.62, 2.2, 2.95, 0.2, 0.13, g0 - 0.04, DARK);

  // middle section: angular white lettering with teal fill
  const g1 = 1.28;
  blob(7.85, 1.65, 0.75, 0.72, g1 - 0.012, DARK);
  blob(7.88, 1.65, 0.65, 0.62, g1 - 0.022, WHITE);
  blob(7.9, 1.62, 0.2, 0.32, g1 - 0.032, DARK);
  blob(8.75, 0.95, 0.6, 0.6, g1 - 0.03, TEAL);
  const poli = (pts, col, borde) => {
    cuad([pts[0][0], pts[0][1], g1 - 0.02], [pts[1][0], pts[1][1], g1 - 0.02],
         [pts[2][0], pts[2][1], g1 - 0.02], [pts[3][0], pts[3][1], g1 - 0.02], 'liso', col);
    for (let k = 0; k < 4; k++) {
      const u = pts[k], v = pts[(k + 1) % 4];
      trazo(u[0], u[1], v[0], v[1], 0.09, g1 - 0.042, borde);
    }
  };
  poli([[9.0, 1.45], [10.2, 2.35], [11.5, 2.05], [10.2, 1.35]], WHITE, DARK);
  poli([[9.3, 0.3], [10.1, 1.25], [11.5, 1.15], [11.1, 0.3]], WHITE, DARK);
  poli([[11.7, 0.35], [11.8, 2.2], [13.2, 2.3], [13.4, 0.5]], WHITE, DARK);
  trazo(11.9, 0.7, 13.1, 1.9, 0.18, g1 - 0.05, DARK);
  trazo(10.0, 1.75, 11.0, 1.95, 0.12, g1 - 0.05, TEAL);

  // right section: pasted rows of magenta radio posters
  const g2 = 4.28;
  pano('frente', 14.0, 20.4, 0.28, 2.5, g2 - 0.012, 'liso', 0xb59aa5);
  rejilla(14.0, 20.4, 0.28, 2.5, 9, 3, (a0, a1, y0, y1, i, j) => {
    const col = (i + j) % 2 ? 0x96436c : 0x8b3b63;
    const m = (a0 + a1) / 2, h = y1 - y0;
    pano('frente', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, g2 - 0.022, 'liso', col);
    aviso('frente', a0 + 0.08, a1 - 0.08, y1 - h * 0.31, y1 - h * 0.08, g2 - 0.032, 'VIBRA', { fondo: col, tinta: 0xe8d5df });
    blob(m, y0 + h * 0.48, 0.15, 0.15, g2 - 0.032, 0xd39a68);
    blob(m, y0 + h * 0.48, 0.12, 0.12, g2 - 0.042, 0x29305c);
    aviso('frente', a0 + 0.06, a1 - 0.06, y0 + h * 0.07, y0 + h * 0.25, g2 - 0.032, '104.9 FM', { fondo: col, tinta: 0xf0e4ea });
  });
}
