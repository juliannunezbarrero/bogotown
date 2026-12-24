export const medidas = { ancho: 13, fondo: 19, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, ZB = 15, EAVE = 8.4, RIDGE = 9.15;
  const DARK = 0x2d2f36, JOINT = 0x3b3e46, STONE = 0xb39f83, STONE2 = 0x94816a;
  const FRAME = 0x77705f, GLASS = 0x7f9c98, BROWN = 0x4a3026, TILE = 0x5a4038;
  const DOOR = 0x776b5a, DOORL = 0x958873, BLACK = 0x17181b, BRICK = 0x91503f;

  // ---------- massing ----------
  caja(0, W, 0, 2.78, 0.6, ZB, 'liso', DARK);
  caja(0, 12.9, 2.75, EAVE, 0, ZB, 'liso', DARK);
  caja(12.9, W, 2.75, EAVE, 0, 0.35, 'liso', DARK);
  caja(12.9, W, 2.75, EAVE, 0.35, ZB, 'ladrillo', BRICK);
  // lower rear volume
  caja(0, W, 0, 5.5, ZB, 19, 'concreto', 0xb5ab98);
  caja(0, W, 5.5, 5.9, 18.85, 19, 'concreto', 0xa59b89);
  caja(0, 0.15, 5.5, 5.9, ZB, 18.85, 'concreto', 0xa59b89);
  caja(12.85, W, 5.5, 5.9, ZB, 18.85, 'concreto', 0xa59b89);

  // ---------- facade windows ----------
  const wins = [[0.6, 2.75], [3.6, 5.75], [7.2, 9.35], [10.1, 12.25]];
  const rows = [[4.3, 5.48], [6.75, 7.95]];
  for (const [y0, y1] of rows) {
    for (const [a0, a1] of wins) {
      ventana('frente', a0, a1, y0, y1, 0, {vidrio: GLASS, marco: FRAME, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
    }
  }

  // cladding joints, interrupted at the windows
  for (let y = 3.45; y < EAVE - 0.05; y += 0.35) {
    if (y > 5.45 && y < 5.98) continue;
    let hit = false;
    for (const [y0, y1] of rows) if (y > y0 - 0.06 && y < y1 + 0.06) hit = true;
    if (!hit) {
      pano('frente', 0, W, y, y + 0.015, -0.01, 'liso', JOINT);
    } else {
      let s = 0;
      for (const [a0, a1] of wins) {
        pano('frente', s, a0 - 0.08, y, y + 0.015, -0.01, 'liso', JOINT);
        s = a1 + 0.08;
      }
      pano('frente', s, W, y, y + 0.015, -0.01, 'liso', JOINT);
    }
  }

  // ---------- stone bands ----------
  const band = (y0, y1) => {
    caja(0, W, y0, y1, -0.09, 0.02, 'concreto', STONE);
    const h = (y1 - y0) / 3;
    for (let r = 0; r < 3; r++) {
      for (let k = 0; k < 20; k++) {
        if ((k * 7 + r * 5) % 3 !== 0) continue;
        const a = k * 0.65 + (r % 2) * 0.2;
        pano('frente', a, Math.min(W, a + 0.42), y0 + r * h + 0.01, y0 + (r + 1) * h - 0.01, -0.1, 'concreto', (k + r) % 2 ? STONE2 : 0xc6b497);
      }
    }
  };
  band(2.75, 3.1);
  band(5.55, 5.88);

  // ---------- ground floor piers ----------
  const pier = (a0, a1, mat, col) => caja(a0, a1, 0, 2.76, 0, 0.62, mat, col);
  pier(0, 0.4, 'concreto', STONE);
  pier(3.3, 3.6, 'liso', DARK);
  pier(5.6, 6.1, 'concreto', STONE);
  pier(9.2, 10.3, 'liso', DARK);
  pier(12.45, 13, 'concreto', STONE);
  for (let i = 0; i < 9; i++) {
    const y = 0.1 + i * 0.29;
    for (const [a0, a1] of [[0, 0.4], [5.6, 6.1], [12.45, 13]]) {
      const m = a0 + (a1 - a0) * (i % 2 ? 0.4 : 0.65);
      pano('frente', a0 + 0.01, m, y, y + 0.14, -0.01, 'concreto', STONE2);
    }
  }

  // shopfront, with light surround
  caja(0.4, 3.3, 2.45, 2.76, 0.3, 0.62, 'liso', 0xc9c8c2);
  caja(0.4, 0.55, 0, 2.45, 0.3, 0.62, 'liso', 0xc9c8c2);
  caja(3.15, 3.3, 0, 2.45, 0.3, 0.62, 'liso', 0xc9c8c2);
  caja(0.55, 3.15, 0, 0.12, 0.45, 0.62, 'concreto', 0x9a958b);
  ventana('frente', 0.55, 3.15, 0.12, 2.45, 0.6, {vidrio: 0x6f8485, marco: 0xaeb0ac, grosor: 0.06, nx: 3, ny: 1});

  // slatted / lattice garage doors
  const garage = (a0, a1, n) => {
    caja(a0, a1, 0, 2.76, 0.5, 0.62, 'metal', 0x4d453b);
    const w = (a1 - a0) / n;
    caja(a0, a1, 2.62, 2.76, 0.4, 0.51, 'metal', DOORL);
    caja(a0, a1, 0, 0.12, 0.43, 0.51, 'metal', DOOR);
    for (let k = 0; k <= n; k++) {
      const c = Math.max(a0 + 0.045, Math.min(a1 - 0.045, a0 + k * w));
      caja(c - 0.045, c + 0.045, 0, 2.65, 0.42, 0.51, 'metal', DOORL);
    }
    for (let k = 0; k < n; k++) {
      const b0 = a0 + k * w + 0.06, b1 = a0 + (k + 1) * w - 0.06;
      for (let r = 0; r < 13; r++) {
        const y = 0.17 + r * 0.19;
        caja(b0, b1, y, y + 0.11, 0.46, 0.51, 'metal', r % 4 === 3 ? DOORL : DOOR);
      }
      const c = (b0 + b1) / 2;
      caja(c - 0.025, c + 0.025, 0.12, 2.62, 0.44, 0.47, 'metal', DOORL);
    }
  };
  garage(3.6, 5.6, 2);
  garage(6.1, 9.2, 3);
  // paper notice on the left door, meter box on the right one
  caja(3.95, 4.45, 1.35, 2.05, 0.4, 0.45, 'liso', 0xd6d8da);
  caja(8.72, 8.98, 1.95, 2.2, 0.39, 0.45, 'liso', 0xc4b98f);

  // right entrance: glazing behind a black barred gate
  ventana('frente', 10.3, 12.45, 0.05, 2.7, 0.6, {vidrio: 0x46524f, marco: 0x2a2a2a, nx: 2, ny: 1});
  for (let i = 0; i <= 16; i++) {
    const x = 10.32 + i * 0.13;
    caja(x, x + 0.03, 0, 2.76, 0.2, 0.23, 'metal', BLACK);
  }
  for (const y of [0.1, 1.2, 2.45]) caja(10.3, 12.45, y, y + 0.06, 0.19, 0.24, 'metal', BLACK);

  // ---------- M&D sign ----------
  caja(1.0, 4.9, 3.22, 3.92, -0.16, 0, 'metal', 0xd8d8dc);
  aviso('frente', 1.04, 2.2, 3.5, 3.88, -0.17, 'DISEÑO', {fondo: 0x3f4a93, tinta: 0xffffff});
  pano('frente', 1.04, 2.3, 3.26, 3.48, -0.17, 'liso', 0xb84451);
  aviso('frente', 3.75, 4.86, 3.5, 3.88, -0.17, 'TIENDA', {fondo: 0xc04552, tinta: 0xffffff});
  pano('frente', 3.65, 4.86, 3.26, 3.48, -0.17, 'liso', 0x514d94);
  caja(2.3, 3.6, 3.14, 4.04, -0.21, 0, 'metal', 0xd0d1d8);
  cuad([2.3, 3.12, -0.22], [3.6, 3.12, -0.22], [3.88, 4.06, -0.22], [2.02, 4.06, -0.22], 'liso', 0x4a5190);
  cuad([2.35, 3.16, -0.23], [3.55, 3.16, -0.23], [3.81, 4.02, -0.23], [2.09, 4.02, -0.23], 'liso', 0xe9e9ed);
  aviso('frente', 2.33, 3.57, 3.34, 3.98, -0.24, 'M&D', {fondo: 0xe9e9ed, tinta: 0x343b80});
  pano('frente', 2.5, 3.4, 3.23, 3.28, -0.24, 'liso', 0x555b91);

  // ---------- twin gabled roofs ----------
  const gable = (x0, xm, x1, zf, lift) => {
    const e = EAVE + lift, r = RIDGE + lift, zb = ZB + 0.3, t = 0.17;
    // gable walls, front and back
    for (const z of [0, ZB]) {
      cuad([x0, EAVE - 0.02, z], [xm, EAVE - 0.02, z], [xm, r, z], [x0, e, z], 'liso', DARK);
      cuad([xm, EAVE - 0.02, z], [x1, EAVE - 0.02, z], [x1, e, z], [xm, r, z], 'liso', DARK);
    }
    for (const [a, b] of [[x0, xm], [x1, xm]]) {
      // tiled top, timber soffit and barge boards
      cuad([a, e + t, zf], [b, r + t, zf], [b, r + t, zb], [a, e + t, zb], 'ladrillo', TILE);
      cuad([a, e, zf], [b, r, zf], [b, r, zb], [a, e, zb], 'liso', BROWN);
      cuad([a, e, zf], [b, r, zf], [b, r + t, zf], [a, e + t, zf], 'liso', 0x33231e);
      cuad([a, e, zb], [b, r, zb], [b, r + t, zb], [a, e + t, zb], 'liso', 0x33231e);
      // purlin ends beneath the overhang
      for (let k = 0; k < 4; k++) {
        const f = 0.12 + k * 0.24;
        const x = a + (b - a) * f, y = e + (r - e) * f;
        caja(x - 0.05, x + 0.05, y - 0.13, y + 0.03, zf + 0.06, 0.05, 'liso', 0x6b4330);
      }
    }
    // closed eave edges
    cuad([x0, EAVE - 0.02, zf], [x0, e + t, zf], [x0, e + t, zb], [x0, EAVE - 0.02, zb], 'liso', 0x3a2822);
    cuad([x1, EAVE - 0.02, zf], [x1, e + t, zf], [x1, e + t, zb], [x1, EAVE - 0.02, zb], 'liso', 0x3a2822);
    // ridge cap
    caja(xm - 0.1, xm + 0.1, r + t - 0.08, r + t + 0.025, zf, zb, 'ladrillo', 0x6a463a);
  };
  gable(0, 3.2, 6.5, -0.45, 0);
  gable(6.5, 9.75, 13, -0.7, 0);
  // clay tile coping along the exposed right party wall
  caja(12.72, 13, 8.5, 8.72, 0.1, ZB, 'ladrillo', 0xa45a42);

  // small security camera near the right corner
  caja(12.55, 12.75, 6.35, 6.45, -0.25, 0, 'metal', 0xd8d8d6);

  // ---------- rear facade ----------
  for (const [a0, a1] of wins) {
    ventana('fondo', a0, a1, 6.75, 7.95, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', a0, a1, 3.7, 4.9, 19, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }
  ventana('fondo', 0.8, 5.6, 0.1, 2.4, 19, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  ventana('fondo', 7.4, 12.2, 0.1, 2.4, 19, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
}
