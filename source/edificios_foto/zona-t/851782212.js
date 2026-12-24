export const medidas = { ancho: 10.1, fondo: 20.4, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, MARCO = 0x222428, MALLA = 0x2a2d33, BLANCO = 0xdedcd5;
  const MURO = 0x27272a, ROJO = 0xb23a45, VID = 0x4c5a60;

  // stroke drawn on a facade plane
  const seg = (cara, a0, y0, a1, y1, w, p, col) => {
    const dx = a1 - a0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const P = (a, y) => cara === 'der' ? [p, y, a] : [a, y, p];
    cuad(P(a0 + nx, y0 + ny), P(a1 + nx, y1 + ny), P(a1 - nx, y1 - ny), P(a0 - nx, y0 - ny), 'liso', col);
  };
  const L = {
    S: [[1, 1, 0, 1, 0, .5, 1, .5, 1, 0, 0, 0]],
    A: [[0, 0, .5, 1, 1, 0], [.2, .35, .8, .35]],
    C: [[1, 1, 0, 1, 0, 0, 1, 0]],
    R: [[0, 0, 0, 1, 1, 1, 1, .5, 0, .5], [.4, .5, 1, 0]],
    M: [[0, 0, 0, 1, .5, .4, 1, 1, 1, 0]],
    E: [[1, 1, 0, 1, 0, 0, 1, 0], [0, .5, .8, .5]],
    N: [[0, 0, 0, 1, 1, 0, 1, 1]],
    T: [[0, 1, 1, 1], [.5, 1, .5, 0]],
    O: [[0, .35, 0, 1, 1, 1, 1, .35, 0, .35], [0, 0, 1, 0]],
    D: [[0, 0, 0, 1, .7, 1, 1, .7, 1, .3, .7, 0, 0, 0]],
    I: [[.5, 0, .5, 1], [.2, 0, .8, 0], [.2, 1, .8, 1]],
    L: [[0, 1, 0, 0, 1, 0, 1, .2]]
  };
  const letra = (cara, c, a, y, w, h, g, p, col) => {
    for (const t of L[c]) for (let i = 0; i + 3 < t.length; i += 2) {
      let u0 = t[i], v0 = t[i + 1], u1 = t[i + 2], v1 = t[i + 3];
      const horiz = Math.abs(v0 - v1) < 0.01;
      const e = horiz ? g / 2 / w : 0, s = u1 > u0 ? 1 : -1;
      seg(cara, a + (u0 - e * s) * w, y + v0 * h, a + (u1 + e * s) * w, y + v1 * h, g, p, col);
    }
  };
  const logo = (cara, a, y, w, h, p, col) => {
    const s = (u0, v0, u1, v1, g) => seg(cara, a + u0 * w, y + v0 * h, a + u1 * w, y + v1 * h, g * w, p, col);
    s(.10, .03, .40, .97, .045);
    s(.36, .98, .64, .02, .12);
    s(.51, .98, .79, .02, .12);
    s(.75, .03, .92, .97, .045);
    s(0, .02, .22, .02, .045);
    s(.52, .02, .87, .02, .045);
    s(.28, .98, .57, .98, .045);
    s(.80, .98, 1.03, .98, .045);
  };

  // ---------- main body ----------
  caja(0, 9.7, 0, 10.2, 3.8, 20.2, 'concreto', MURO);
  for (const x of [0, 9.7]) {
    cuad([x, 10.2, 3.8], [x, 10.2, 12], [x, 12.1, 12], [x, 11.3, 3.8], 'concreto', MURO);
    cuad([x, 10.2, 12], [x, 10.2, 20.2], [x, 10.4, 20.2], [x, 12.1, 12], 'concreto', MURO);
  }
  pano('fondo', 0, 9.7, 10.2, 10.4, 20.2, 'concreto', MURO);
  inclinado(0, 9.7, 11.3, 3.8, 12.1, 12, 'metal', 0x4a4b4d);
  inclinado(0, 9.7, 12.1, 12, 10.4, 20.2, 'metal', 0x444547);
  // metal edge flashing along the gable
  cuad([9.72, 11.2, 3.8], [9.72, 12.0, 12], [9.72, 12.1, 12], [9.72, 11.3, 3.8], 'metal', 0x55575a);
  cuad([9.72, 12.0, 12], [9.72, 10.3, 20.2], [9.72, 10.4, 20.2], [9.72, 12.1, 12], 'metal', 0x55575a);

  // low side strip along the parking lot
  caja(9.7, 9.95, 0, 5.4, 3.8, 14.5, 'concreto', 0x222225);
  caja(9.7, 9.95, 0, 4.5, 14.5, 20.2, 'concreto', 0x222225);
  caja(9.7, 9.98, 5.4, 5.48, 3.8, 14.5, 'metal', 0x3a3b3e);
  pano('der', 3.8, 20.2, 0.55, 1.0, 9.965, 'liso', 0xd99a2b);
  aviso('der', 9.5, 12, 1.5, 2.2, 9.97, 'PARKING COUNTRY', {fondo: 0xd8c22e, tinta: 0x1a1a1a});
  // exhaust duct near the back
  caja(9.7, 10.0, 4.5, 10.9, 19.1, 19.5, 'metal', 0xb9bbbb);
  caja(9.66, 10.0, 10.9, 11.3, 19.0, 19.6, 'metal', 0xc6c8c8);
  for (let y = 5.4; y < 10.8; y += 1.1) caja(9.7, 10.02, y, y + 0.06, 19.07, 19.53, 'metal', 0x8e9192);

  // DIAVLA lettering on the right wall
  const ps = 9.77, yl = 8.7;
  caja(9.7, 9.75, 9.05, 9.1, 5.2, 10.6, 'metal', 0x303033);
  letra('der', 'D', 5.2, yl, .65, .85, .13, ps, 0xe8e6e0);
  letra('der', 'I', 6.2, yl, .4, .85, .13, ps, 0xe8e6e0);
  logo('der', 6.8, yl - .35, 2.0, 1.5, ps, 0xe8e6e0);
  letra('der', 'L', 8.95, yl, .5, .85, .13, ps, 0xe8e6e0);
  letra('der', 'A', 9.85, yl, .7, .85, .12, ps, 0xe8e6e0);
  for (const z of [6.05, 6.75, 8.72, 9.68]) pano('der', z - .06, z + .06, yl + .36, yl + .48, ps, 'liso', 0xe8e6e0);

  // back facade, inferred
  for (let f = 0; f < 3; f++) for (let i = 0; i < 3; i++) {
    const a = 1.0 + i * 2.9, y = 1.2 + f * 3.1;
    if (f === 0 && i === 1) {
      pano('fondo', a, a + 1.3, 0, 2.3, 20.22, 'metal', 0x3a3b3e);
    } else ventana('fondo', a, a + 1.8, y, y + 1.4, 20.2, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- perforated black screen ----------
  const zm = 3.4;
  caja(0, 10, 5.6, 11.5, zm, 3.8, 'metal', MALLA);
  caja(7.5, 10, 3.9, 5.6, zm, 3.8, 'metal', MALLA);
  caja(0, 10, 11.44, 11.54, zm - .03, 3.84, 'metal', 0x3a3d43);
  rejilla(0.05, 9.95, 5.65, 11.42, 12, 7, (a0, a1, y0, y1, i, j) => {
    const claro = j % 3 !== 2;
    pano('frente', a0, a1, y0, y1, zm - .012, 'metal', claro ? ((i + j) % 2 ? 0x34383f : 0x30343a) : 0x25282d);
    // shadow of the openings and frames behind the mesh
    if (claro) pano('frente', a0 + .1, a1 - .1, y0 + .1, y1 - .08, zm - .02, 'metal', i % 3 === 1 ? 0x3b4048 : 0x2c3036);
  }, {margenX: .03, margenY: .03});
  rejilla(7.55, 9.95, 4.15, 5.6, 3, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, zm - .012, 'metal', 0x33373e);
  }, {margenX: .03, margenY: .03});
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(9.96, i * 10 / 6);
    caja(x, x + .035, 5.6, 11.45, zm - .035, zm, 'metal', 0x202227);
  }
  // red monogram, on standoffs
  caja(4.45, 5.75, 9.3, 9.36, zm - .11, zm, 'metal', 0x3a2024);
  caja(4.8, 5.6, 10.0, 10.06, zm - .11, zm, 'metal', 0x3a2024);
  logo('frente', 4.03, 8.77, 2.05, 1.72, zm - .115, 0x74202a);
  logo('frente', 4.0, 8.8, 2.05, 1.72, zm - .16, ROJO);

  // ---------- white slab and the recessed floor below it ----------
  caja(0, 7.5, 4.95, 5.6, 2.82, 3.8, 'liso', BLANCO);
  caja(0, 7.5, 5.56, 5.63, 2.8, 3.4, 'liso', 0xc9c7c0);
  for (const x of [0, 2.4, 4.9, 7.15]) caja(x, x + .35, 3.8, 4.95, 3.35, 3.8, 'liso', 0xd2d0c9);
  for (const x of [.35, 2.75, 5.25]) ventana('frente', x + .05, x + 1.9, 4.0, 4.9, 3.8, {vidrio: 0x30383d, marco: NEGRO, nx: 2});

  // ---------- Sacramento glazed pavilion ----------
  caja(0, 5.2, 0, 3.95, 0.08, 3.8, 'liso', NEGRO);
  caja(5.2, 10, 0, 3.95, 3.15, 3.8, 'liso', NEGRO);
  techo(0.05, 5.15, 0.1, 3.3, 3.965, 'metal', 0x303236);

  const arco = (cx, rx, ry, y, p) => {
    const n = 14;
    for (const k of [1, .27]) for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      seg('frente', cx + rx * k * Math.cos(a), y + ry * k * Math.sin(a),
        cx + rx * k * Math.cos(b), y + ry * k * Math.sin(b), .065, p, MARCO);
    }
    for (let i = 1; i < 6; i++) {
      const a = Math.PI * i / 6;
      seg('frente', cx + rx * .27 * Math.cos(a), y + ry * .27 * Math.sin(a),
        cx + rx * Math.cos(a), y + ry * Math.sin(a), .05, p, MARCO);
    }
  };
  const vitrina = (x0, x1, nx, z) => {
    caja(x0, x1, 0, .45, z, z + .1, 'liso', NEGRO);
    pano('frente', x0, x1, .45, 2.65, z + .05, 'vidrio', VID);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - .05) * i / nx;
      caja(x, x + .05, .45, 2.65, z, z + .1, 'metal', MARCO);
    }
    for (let j = 1; j < 4; j++) {
      const y = .45 + 2.2 * j / 4;
      caja(x0, x1, y - .022, y + .022, z + .005, z + .1, 'metal', MARCO);
    }
  };
  const dintel = (x0, x1, z) => {
    caja(x0, x1, 2.65, 2.8, z - .02, z + .1, 'metal', NEGRO);
    pano('frente', x0, x1, 2.8, 3.75, z + .05, 'vidrio', 0x46504f);
    caja(x0, x1, 3.75, 3.95, z - .02, z + .1, 'metal', NEGRO);
  };

  // left bay, on the street line
  vitrina(.14, 5.06, 4, 0);
  dintel(0, 5.2, 0);
  for (const x of [0, 5.06]) caja(x, x + .14, 0, 3.95, -.03, .12, 'metal', NEGRO);
  arco(2.6, 2.4, .88, 2.82, .02);
  // coloured reflections/hangings behind the panes
  // glazed return of the pavilion
  ventana('der', .3, 2.9, .45, 2.65, 5.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 4, saliente: .04});
  ventana('der', .3, 2.9, 2.8, 3.7, 5.2, {vidrio: 0x46504f, marco: MARCO, nx: 3, saliente: .04});

  // right bays, set back: entrance and second shop window
  const zr = 3.05;
  dintel(5.2, 10, zr);
  for (const x of [5.25, 6.95, 9.86]) caja(x, x + .14, 0, 3.95, zr - .03, 3.2, 'metal', NEGRO);
  vitrina(7.09, 9.86, 3, zr);
  pano('frente', 5.39, 6.95, 0, 2.65, zr + .09, 'liso', 0x2b211b);
  caja(5.39, 6.95, 0, .05, zr - .02, 3.2, 'liso', 0x7a6a5b);
  caja(5.39, 6.2, .05, 1.0, zr + .03, 3.2, 'liso', 0x131315);
  ventana('frente', 6.25, 6.93, .06, 2.6, zr + .07, {vidrio: 0x3b4346, marco: MARCO, ny: 5});
  for (let i = 0; i < 3; i++) caja(5.5 + i * .25, 5.7 + i * .25, 2.15 + (i % 2) * .12, 2.65, zr + .02, 3.2, 'liso', 0xa8794b);
  arco(6.17, .75, .85, 2.82, zr + .02);
  arco(8.48, 1.33, .85, 2.82, zr + .02);

  // sloping glass canopies with steel ribs
  const alero = (x0, x1, z, d, n) => {
    inclinado(x0, x1, 3.78, z - d, 4.02, z + .08, 'vidrio', 0x3a4446);
    caja(x0, x1, 3.72, 3.79, z - d, z - d + .05, 'metal', NEGRO);
    caja(x0, x1, 3.93, 4.04, z + .03, z + .14, 'metal', NEGRO);
    for (let i = 0; i <= n; i++) {
      const x = x0 + .03 + (x1 - x0 - .06) * i / n;
      for (const e of [-.025, .025])
        cuad([x + e, 3.6, z], [x + e, 3.72, z - d], [x + e, 3.8, z - d], [x + e, 4.05, z + .05], 'metal', NEGRO);
      cuad([x - .025, 3.8, z - d], [x + .025, 3.8, z - d], [x + .025, 4.05, z + .05], [x - .025, 4.05, z + .05], 'metal', NEGRO);
    }
  };
  alero(0, 5.2, 0, .65, 4);
  alero(5.2, 10, zr, .23, 4);

  // SACRAMENTO cut-out letters, red fading to stone and dark green
  const txt = 'SACRAMENTO';
  const cols = [0xc0584f, 0xb9524b, 0xc4867c, 0xcfcac2, 0xd6d3cc, 0xc9c6bf, 0xd0cdc5, 0xa8564c, 0x6f7a6c, 0xb9b8a6];
  caja(1.2, 5.12, 2.98, 3.02, -.12, .02, 'metal', NEGRO);
  caja(1.2, 5.12, 3.36, 3.40, -.12, .02, 'metal', NEGRO);
  for (let i = 0; i < 10; i++) {
    const x = 1.27 + i * .387;
    letra('frente', txt[i], x + .02, 2.88, .26, .6, .115, -.125, 0x3b1d1b);
    letra('frente', txt[i], x, 2.9, .26, .6, .095, -.16, cols[i]);
  }

  // round bracket sign at the left corner
  caja(.03, .08, 2.75, 2.8, -.55, 0, 'metal', NEGRO);
  caja(.03, .09, 2.15, 2.75, -.5, -.1, 'liso', 0x2f6f70);
  caja(.02, .1, 2.25, 2.65, -.55, -.05, 'liso', 0x3a2c26);
}
