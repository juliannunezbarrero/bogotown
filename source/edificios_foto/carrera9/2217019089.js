export const medidas = { ancho: 9.6, fondo: 26.8, alto: 6.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 26.8, C = 4.8, Zf = -1.0, Zm = 11;
  const AMA = 0xc9982b, GRIS = 0x9c978c, ROJO = 0x4b2a26, NEGRO = 0x2b2c2e, BLANCO = 0xe9eaec;
  const LAD = 0xa9785a, LAMINA = 0x666b70, MADERA = 0x7d4c2b;
  const yr = x => 6.52 - Math.abs(x - C) * 1.4 / C;

  // beam in the xy plane, extruded between z0 and z1 (y = top edge)
  const viga = (x0, y0, x1, y1, h, z0, z1, mat, col) => {
    cuad([x0, y0 - h, z0], [x1, y1 - h, z0], [x1, y1, z0], [x0, y0, z0], mat, col);
    cuad([x0, y0 - h, z1], [x1, y1 - h, z1], [x1, y1, z1], [x0, y0, z1], mat, col);
    cuad([x0, y0 - h, z0], [x1, y1 - h, z0], [x1, y1 - h, z1], [x0, y0 - h, z1], mat, col);
    cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], mat, col);
  };
  // ellipse made of horizontal strips; f maps (u, y) to a 3D point
  const disco = (f, cu, cy, ru, ry, n, col) => {
    const e = 0.12;
    for (let i = 0; i < n; i++) {
      const a = e + (Math.PI - 2 * e) * i / n, b = e + (Math.PI - 2 * e) * (i + 1) / n;
      const ya = cy - ry * Math.cos(a), yb = cy - ry * Math.cos(b);
      const ua = ru * Math.sin(a), ub = ru * Math.sin(b);
      cuad(f(cu - ua, ya), f(cu + ua, ya), f(cu + ub, yb), f(cu - ub, yb), 'liso', col);
    }
  };

  // ---------- shell ----------
  caja(0, W, 0, 0.06, 0, D, 'concreto', 0x85807a);
  caja(0, 0.2, 0, 5.08, 0.4, D, 'ladrillo', LAD);
  caja(W - 0.2, W, 0, 5.08, 0.4, D, 'ladrillo', LAD);
  caja(0.2, W - 0.2, 0, 5.08, D - 0.2, D, 'ladrillo', LAD);
  for (const z of [D, D - 0.2]) {
    cuad([0, 5.05, z], [C, 5.05, z], [C, yr(C), z], [0, yr(0), z], 'ladrillo', LAD);
    cuad([C, 5.05, z], [W, 5.05, z], [W, yr(W), z], [C, yr(C), z], 'ladrillo', LAD);
  }
  // concrete frame of the party walls and rear windows
  for (let i = 1; i <= 5; i++) {
    const z = i * 5.2;
    caja(0, 0.26, 0, 5.1, z, z + 0.3, 'concreto', GRIS);
    caja(W - 0.26, W, 0, 5.1, z, z + 0.3, 'concreto', GRIS);
  }
  ventana('fondo', 1.2, 3.4, 2.6, 3.8, D, {vidrio: 0x5c6a70, marco: 0x4a4a4a, nx: 3, saliente: 0});
  ventana('fondo', 6.2, 8.4, 2.6, 3.8, D, {vidrio: 0x5c6a70, marco: 0x4a4a4a, nx: 3, saliente: 0});
  pano('fondo', 4.2, 5.4, 0, 2.2, D, 'metal', 0x5b5f61);

  // front columns with maroon painted base
  for (const x of [0, W - 0.4]) {
    caja(x, x + 0.4, 0, 5.1, 0, 0.4, 'concreto', GRIS);
    caja(x, x + 0.4, 0, 1.25, -0.02, 0.42, 'liso', ROJO);
  }

  // ---------- corrugated gable roof ----------
  const n = 116, dz = (D - Zf) / n;
  for (let i = 0; i < n; i++) {
    const za = Zf + i * dz, zb = za + dz;
    const ha = i % 2 ? 0.07 : 0.01, hb = i % 2 ? 0.01 : 0.07;
    const clara = za > 1.5 && (i % 20 === 8 || i % 20 === 9);
    const col = clara ? 0xb9c2c4 : (i % 2 ? LAMINA : 0x5b6065);
    cuad([0, yr(0) + ha, za], [C, yr(C) + ha, za], [C, yr(C) + hb, zb], [0, yr(0) + hb, zb], 'metal', col);
    cuad([C, yr(C) + ha, za], [W, yr(W) + ha, za], [W, yr(W) + hb, zb], [C, yr(C) + hb, zb], 'metal', col);
  }
  caja(C - 0.15, C + 0.15, 6.46, 6.62, Zf, D, 'metal', 0x4a4e52);
  viga(0, yr(0) + 0.03, C, yr(C) + 0.03, 0.07, Zf, Zf + 0.05, 'metal', 0x3c3d3e);
  viga(C, yr(C) + 0.03, W, yr(W) + 0.03, 0.07, Zf, Zf + 0.05, 'metal', 0x3c3d3e);

  // yellow rafters
  for (const z of [-0.12, 3.6, 7.3, Zm - 0.2]) {
    viga(0, yr(0), C, yr(C), 0.2, z, z + 0.14, 'metal', AMA);
    viga(C, yr(C), W, yr(W), 0.2, z, z + 0.14, 'metal', AMA);
  }
  // yellow purlins projecting under the eaves
  for (const x of [0.02, 1.25, 2.5, 3.75, 4.74, 5.75, 7.0, 8.25, W - 0.14]) {
    const t = Math.min(yr(x), yr(x + 0.12));
    caja(x, x + 0.12, t - 0.13, t, Zf + 0.05, Zm, 'metal', AMA);
  }
  caja(0, 0.16, 4.93, 5.1, Zf, 0.4, 'metal', AMA);
  caja(W - 0.16, W, 4.93, 5.1, Zf, 0.4, 'metal', AMA);

  // ---------- gable: translucent sheets and black truss ----------
  cuad([0.4, 4.8, 0.3], [C, 4.8, 0.3], [C, yr(C) - 0.02, 0.3], [0.4, yr(0.4) - 0.02, 0.3], 'vidrio', 0xb4bfc3);
  cuad([C, 4.8, 0.3], [W - 0.4, 4.8, 0.3], [W - 0.4, yr(0.4) - 0.02, 0.3], [C, yr(C) - 0.02, 0.3], 'vidrio', 0xb4bfc3);
  for (let i = 0; i < 6; i++) {
    const a = 1.2 + i * 1.2, b = a + 1.2;
    const top = Math.min(yr(a), yr(b)) - 0.12;
    ventana('frente', a, b, 4.82, top, 0.29, {vidrio: 0xb4bfc3, marco: 0x55585a, grosor: 0.035, saliente: 0.04, nx: 2});
  }
  caja(0.4, W - 0.4, 4.86, 4.92, 0, 0.08, 'metal', NEGRO);
  caja(0.4, W - 0.4, 5.12, 5.16, 0, 0.06, 'metal', NEGRO);
  for (let i = 0; i <= 8; i++) {
    const x = 0.8 + i * 1.0;
    caja(x - 0.02, x + 0.02, 4.8, yr(x) - 0.08, 0, 0.05, 'metal', NEGRO);
  }
  for (const s of [-1, 1]) {
    cuad([C, 4.9, 0.01], [C + s * 0.05, 4.9, 0.01], [C + s * 0.55, 5.14, 0.01], [C + s * 0.5, 5.14, 0.01], 'metal', NEGRO);
  }

  // ---------- main sign ----------
  caja(0.4, W - 0.4, 3.42, 3.52, 0, 0.1, 'metal', AMA);
  caja(0.4, W - 0.4, 4.6, 4.7, 0, 0.1, 'metal', 0x55585a);
  caja(0.9, 8.45, 3.3, 4.85, -0.25, 0, 'liso', BLANCO);
  aviso('frente', 3.8, 6.8, 4.31, 4.81, -0.26, 'VIVERO', {fondo: BLANCO, tinta: 0x1f7a43});
  aviso('frente', 3.2, 7.35, 3.7, 4.3, -0.26, 'Todo Ráquira', {fondo: BLANCO, tinta: 0xe0503a});
  caja(0.97, 8.3, 3.35, 3.62, -0.28, -0.25, 'liso', 0xf0a92c);
  aviso('frente', 1.0, 8.27, 3.36, 3.61, -0.29, 'TEL: 304 4755  CEL: 312 588 3844 - WWW.TODORAQUIRA.COM', {fondo: 0xf0a92c, tinta: 0x26221e});
  pano('frente', 8.05, 8.35, 3.76, 3.92, -0.26, 'liso', 0xe0a030);
  // red clay pot logo
  const L = z => (u, y) => [u, y, z];
  const RJ = 0xe2513d, OSC = 0x3a1a18;
  disco(L(-0.262), 2.02, 4.42, 0.14, 0.13, 6, OSC);
  disco(L(-0.262), 3.08, 4.42, 0.14, 0.13, 6, OSC);
  disco(L(-0.262), 2.55, 4.68, 0.16, 0.1, 6, OSC);
  disco(L(-0.268), 2.02, 4.42, 0.11, 0.1, 6, RJ);
  disco(L(-0.268), 3.08, 4.42, 0.11, 0.1, 6, RJ);
  disco(L(-0.268), 2.55, 4.68, 0.13, 0.07, 6, RJ);
  disco(L(-0.274), 2.55, 4.17, 0.63, 0.47, 14, 0xb53a2c);
  disco(L(-0.28), 2.55, 4.18, 0.61, 0.45, 14, RJ);
  disco(L(-0.286), 2.55, 4.5, 0.34, 0.11, 8, OSC);
  disco(L(-0.286), 2.55, 4.2, 0.15, 0.1, 8, OSC);
  disco(L(-0.292), 2.55, 4.16, 0.12, 0.09, 8, RJ);
  disco(L(-0.286), 2.45, 4.32, 0.03, 0.03, 4, OSC);
  disco(L(-0.286), 2.65, 4.32, 0.03, 0.03, 4, OSC);

  // ---------- left gate leaf, folded inwards, with banner ----------
  const g = o => (t, y) => [0.45 + 1.1 * t + o, y, 0.1 + 1.9 * t - o * 0.58];
  const tira = (f, t0, t1, y0, y1, mat, col) =>
    cuad(f(t0, y0), f(t1, y0), f(t1, y1), f(t0, y1), mat, col);
  for (const o of [0, 0.05]) {
    tira(g(o), 0, 0.045, 0, 3.0, 'metal', AMA);
    tira(g(o), 0.955, 1, 0, 3.0, 'metal', AMA);
    tira(g(o), 0, 1, 0.1, 0.2, 'metal', AMA);
    tira(g(o), 0, 1, 2.9, 3.0, 'metal', AMA);
    tira(g(o), 0, 1, 0.36, 0.42, 'metal', AMA);
  }
  tira(g(0.03), 0.04, 0.96, 0.4, 2.92, 'liso', 0xdfe2df);
  const gb = g(0.055), gc = g(0.062);
  disco(gb, 0.52, 1.68, 0.27, 0.36, 10, 0xa9b23a);
  disco(gc, 0.52, 1.92, 0.16, 0.08, 6, 0x4c5320);
  tira(gb, 0.3, 0.74, 2.25, 2.4, 'liso', 0xb7bd58);
  for (let i = 0; i < 6; i++) tira(gb, 0.12 + i * 0.13, 0.2 + i * 0.13, 2.62 - (i % 3) * 0.1, 2.9, 'liso', 0x4c7038);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
    if ((i * 3 + j * 2 + i * j) % 3 !== 1)
      tira(gb, 0.09 + i * 0.05, 0.14 + i * 0.05, 0.52 + j * 0.09, 0.61 + j * 0.09, 'liso', 0x222222);
  for (let j = 0; j < 3; j++) tira(gb, 0.48, 0.9, 0.7 + j * 0.16, 0.76 + j * 0.16, 'liso', 0x3b3b3b);
  caja(0.4, 0.47, 0, 3.42, 0.02, 0.12, 'metal', AMA);

  // ---------- right gate leaf against the wall, with notices ----------
  const xg = W - 0.4;
  for (const z of [0.42, 1.75, 3.1]) caja(xg, xg + 0.07, 0, 3.0, z, z + 0.07, 'metal', AMA);
  for (const y of [0.1, 1.45, 2.93]) caja(xg, xg + 0.07, y, y + 0.07, 0.42, 3.17, 'metal', AMA);
  caja(xg + 0.07, W - 0.2, 0, 3.0, 0.42, 3.17, 'metal', 0x6e5a3a);
  cuad([xg - 0.01, 0.17, 0.5], [xg - 0.01, 0.27, 0.5], [xg - 0.01, 2.93, 3.1], [xg - 0.01, 2.83, 3.1], 'metal', AMA);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++)
    pano('izq', 0.6 + i * 0.85, 1.15 + i * 0.85, 0.85 + j * 0.5, 1.17 + j * 0.5, xg - 0.02, 'liso', 0xe6e4dc);

  // ---------- left inner wall: clay pot mural and ivy ----------
  const m = o => (u, y) => [0.2 + o, y, u];
  pano('der', 2.2, 4.6, 0.06, 2.3, 0.22, 'liso', 0x6b4a35);
  disco(m(0.03), 3.4, 1.15, 0.95, 0.95, 12, 0x94694a);
  disco(m(0.04), 3.4, 1.15, 0.66, 0.68, 12, 0x4a3022);
  disco(m(0.05), 3.4, 1.15, 0.48, 0.5, 12, 0x9a8f80);
  disco(m(0.06), 3.4, 1.15, 0.36, 0.38, 10, 0x1e1815);
  caja(0.2, 0.4, 2.3, 3.7, 2.0, 5.0, 'liso', 0x33492a);
  for (let i = 0; i < 8; i++)
    caja(0.2, 0.36, 1.95 - (i % 3) * 0.17, 2.32, 2.05 + i * 0.37, 2.3 + i * 0.37, 'liso', i % 2 ? 0x3e5a30 : 0x2c4025);

  // ---------- inner partition closing the visible hall ----------
  caja(0.2, W - 0.2, 0, 4.95, Zm, Zm + 0.15, 'liso', 0x5e4230);
  cuad([0.2, 4.9, Zm], [C, 4.9, Zm], [C, yr(C), Zm], [0.2, yr(0.2), Zm], 'liso', 0x6a6058);
  cuad([C, 4.9, Zm], [W - 0.2, 4.9, Zm], [W - 0.2, yr(0.2), Zm], [C, yr(C), Zm], 'liso', 0x6a6058);
  rejilla(3.2, 9.0, 1.0, 3.2, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, Zm, {vidrio: 0x47545a, marco: MADERA, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0.05});

  // wooden shelves with clay pots, and CAJA sign
  const sx0 = 2.7, sx1 = 4.5, sz0 = 5.2, sz1 = 5.8;
  for (const x of [sx0, sx1 - 0.08]) for (const z of [sz0, sz1 - 0.08]) caja(x, x + 0.08, 0, 2.7, z, z + 0.08, 'liso', MADERA);
  for (let k = 0; k < 5; k++) {
    const y = 0.3 + k * 0.6;
    caja(sx0, sx1, y, y + 0.05, sz0, sz1, 'liso', MADERA);
    for (let i = 0; i < 5; i++) {
      const x = sx0 + 0.12 + i * 0.34, h = 0.17 + ((i + k) % 3) * 0.06;
      caja(x, x + 0.22, y + 0.05, y + 0.05 + h, sz0 + 0.12, sz0 + 0.36, 'liso', [0xa9552f, 0x8a4326, 0xb8693f][(i + 2 * k) % 3]);
    }
  }
  aviso('frente', 3.3, 4.0, 2.4, 2.66, sz0 - 0.01, 'CAJA', {fondo: 0x25282a, tinta: 0xffffff});

  // nursery stock displayed in the open front
  const cono = (x, z, h, r, col) => {
    caja(x - 0.13, x + 0.13, 0.05, 0.32, z - 0.13, z + 0.13, 'liso', 0x2a2523);
    const q = 0.03, y0 = 0.3, y1 = 0.3 + h, ym = 0.3 + h * 0.3, b = r * 0.6;
    const nivel = (ra, ya, rb, yb) => {
      const e = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let i = 0; i < 4; i++) {
        const a = e[i], c = e[(i + 1) % 4];
        cuad([x + a[0] * ra, ya, z + a[1] * ra], [x + c[0] * ra, ya, z + c[1] * ra],
             [x + c[0] * rb, yb, z + c[1] * rb], [x + a[0] * rb, yb, z + a[1] * rb], 'liso', col);
      }
    };
    nivel(b, y0, r, ym);
    nivel(r, ym, q, y1);
  };
  for (let i = 0; i < 5; i++) cono(0.85 + (i % 2) * 0.55, 5.1 + i * 0.75, 1.9 + (i % 3) * 0.2, 0.32, i % 2 ? 0x2f4d2a : 0x26411f);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    cono(6.9 + i * 0.6, 3.6 + j * 1.3, 1.1 + j * 0.55 + (i % 2) * 0.15, 0.28, (i + j) % 2 ? 0x3f6630 : 0x2d4c28);

  // low flower beds
  const cama = (x0, x1, z0, z1, cols) => {
    caja(x0, x1, 0.05, 0.2, z0, z1, 'liso', 0x35502a);
    const nx = Math.round((x1 - x0) / 0.3), nz = Math.round((z1 - z0) / 0.4);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = x0 + (i + 0.15) * (x1 - x0) / nx, z = z0 + (j + 0.15) * (z1 - z0) / nz;
      caja(x, x + 0.2, 0.19, 0.27 + ((i + j) % 2) * 0.05, z, z + 0.25, 'liso', cols[(i * 2 + j * 3) % cols.length]);
    }
  };
  cama(1.75, 3.3, 2.2, 3.0, [0xb5bf3a, 0xa4b035]);
  cama(1.75, 3.3, 3.1, 4.6, [0x47692f, 0x6b3a5c, 0x3b5a2a]);
  cama(3.8, 6.2, 1.8, 4.6, [0xc8502c, 0xa83358, 0x4a6b30, 0xd98a34, 0xd9c7cc]);

  // tiered flower stand in the middle
  for (const x of [4.9, 6.24]) caja(x, x + 0.06, 0, 1.9, 7.0, 7.06, 'metal', NEGRO);
  for (let k = 0; k < 3; k++) {
    const y = 0.7 + k * 0.6;
    caja(4.9, 6.3, y, y + 0.05, 6.8, 7.4, 'metal', NEGRO);
    for (let i = 0; i < 5; i++)
      caja(4.93 + i * 0.27, 5.15 + i * 0.27, y + 0.04, y + 0.3, 6.85, 7.2, 'liso', [0xc64a6e, 0x47692f, 0xe3dcdc, 0x8c4a7a][(i + k) % 4]);
  }
}
