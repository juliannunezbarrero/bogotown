export const medidas = { ancho: 31.8, fondo: 24.9, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x85584a, WHITE = 0xe4e4de, DARK = 0x2e2c2d, PANEL = 0x46474b;
  const TILE = 0x9a604e, RIB = 0xb0735e, TILE2 = 0x634840, RIB2 = 0x79594e;
  const WOOD = 0xa4622f, GLASS = 0x2b343b, MORTAR = 0x8d8169;
  const ST = [0xb3a17c, 0x9c917c, 0xc0aa7e, 0x8b8473, 0xad9470, 0xa39a86];

  // thin box attached to a wall
  const placa = (c, a0, a1, y0, y1, p, d, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, m, col);
    else if (c === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, m, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, m, col);
  };
  const madera = (c, a0, a1, y0, y1, p) => placa(c, a0, a1, y0, y1, p, 0.06, 'liso', DARK);
  const punto = (c, a, y, p, d) =>
    c === 'frente' ? [a, y, p - d] : c === 'fondo' ? [a, y, p + d] : c === 'izq' ? [p - d, y, a] : [p + d, y, a];
  const diagonal = (c, a0, y0, a1, y1, p) => {
    const L = Math.hypot(a1 - a0, y1 - y0), u = -(y1 - y0) / L * 0.07, v = (a1 - a0) / L * 0.07;
    cuad(punto(c, a0 - u, y0 - v, p, 0.045), punto(c, a1 - u, y1 - v, p, 0.045),
         punto(c, a1 + u, y1 + v, p, 0.045), punto(c, a0 + u, y0 + v, p, 0.045), 'liso', DARK);
  };
  // irregular stone masonry
  const piedras = (c, a0, a1, y0, y1, p, nx, ny) => {
    placa(c, a0, a1, y0, y1, p, 0.03, 'concreto', MORTAR);
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) {
      const s = j % 2 ? 0.3 : 0;
      for (let i = 0; i < nx; i++) {
        const l = i === 0 ? a0 : a0 + (i + s) * w;
        const r = i === nx - 1 ? a1 : a0 + (i + 1 + s) * w;
        placa(c, l + 0.02, r - 0.02, y0 + j * h + 0.02, y0 + (j + 1) * h - 0.02, p,
          0.06 + ((i * 3 + j * 5) % 3) * 0.015, 'concreto', ST[(i * 5 + j * 7 + i * j) % 6]);
      }
    }
  };
  // tiled roof plane: a-b eave, d-c ridge (d above a, c above b)
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const tejado = (a, b, c, d, n, col, rib) => {
    cuad(a, b, c, d, 'liso', col);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.2) / n, t1 = (i + 0.5) / n, t2 = (i + 0.8) / n;
      const e1 = mix(a, b, t1), r1 = mix(d, c, t1);
      e1[1] += 0.08; r1[1] += 0.08;
      cuad(mix(a, b, t0), e1, r1, mix(d, c, t0), 'liso', rib);
      cuad(e1, mix(a, b, t2), mix(d, c, t2), r1, 'liso', rib);
    }
  };

  // ---------- MAIN TWO-STOREY HOUSE ----------
  caja(0.3, 15, 0, 5.8, 6.5, 15, 'ladrillo', BRICK);
  tejado([0, 5.5, 6.1], [15.35, 5.5, 6.1], [15.35, 9.2, 10.75], [0, 9.2, 10.75], 44, TILE, RIB);
  tejado([0, 5.5, 15.4], [15.35, 5.5, 15.4], [15.35, 9.2, 10.75], [0, 9.2, 10.75], 44, TILE, RIB);
  caja(0, 15.35, 9.14, 9.32, 10.63, 10.87, 'liso', RIB);
  caja(0.02, 15.33, 5.4, 5.53, 6.1, 6.2, 'liso', DARK);
  caja(0.02, 15.33, 5.4, 5.53, 15.3, 15.4, 'liso', DARK);
  for (const x of [0.3, 15]) {
    cuad([x, 5.75, 6.5], [x, 5.75, 15], [x, 9.15, 10.8], [x, 9.15, 10.7], 'liso', WHITE);
  }
  for (const x of [0.02, 15.33]) {
    cuad([x, 5.3, 6.1], [x, 5.5, 6.1], [x, 9.2, 10.75], [x, 9, 10.75], 'liso', DARK);
    cuad([x, 5.3, 15.4], [x, 5.5, 15.4], [x, 9.2, 10.75], [x, 9, 10.75], 'liso', DARK);
  }

  // left section, front: masonry below, jettied half-timber above
  caja(0.3, 4.6, 2.9, 5.6, 6.3, 6.55, 'liso', WHITE);
  madera('frente', 0.3, 4.6, 2.8, 3.0, 6.3);
  madera('frente', 0.3, 4.6, 5.35, 5.5, 6.3);
  madera('frente', 0.3, 1.2, 4.1, 4.2, 6.3);
  madera('frente', 3.1, 4.6, 4.1, 4.2, 6.3);
  for (const x of [0.3, 0.75, 1.15, 3.05, 3.5, 3.95, 4.4]) madera('frente', x, x + 0.12, 3, 5.4, 6.3);
  ventana('frente', 1.27, 3.05, 3.75, 5.15, 6.3, {vidrio: GLASS, marco: DARK, nx: 4, ny: 3});
  ventana('frente', 1.2, 2.8, 0.95, 2.35, 6.5, {vidrio: GLASS, marco: DARK, nx: 4, ny: 3});
  piedras('frente', 0.3, 1.0, 0, 2.8, 6.5, 2, 7);
  placa('frente', 3.25, 4.2, 0, 2.15, 6.5, 0.06, 'liso', 0x4a3428);
  tejado([2.95, 2.3, 5.5], [4.5, 2.3, 5.5], [4.5, 2.85, 6.3], [2.95, 2.85, 6.3], 5, TILE, RIB);
  for (const x of [3.0, 4.35]) {
    caja(x, x + 0.1, 2.18, 2.3, 5.5, 6.52, 'liso', DARK);
    cuad([x, 2.2, 5.6], [x, 2.3, 5.5], [x, 1.6, 6.5], [x, 1.45, 6.5], 'liso', DARK);
  }

  // left side
  caja(0.22, 0.32, 2.9, 5.7, 6.5, 15, 'liso', WHITE);
  madera('izq', 6.5, 15, 2.8, 3, 0.22);
  madera('izq', 6.5, 15, 5.55, 5.75, 0.22);
  for (let i = 0; i <= 12; i++) madera('izq', 6.5 + i * 0.698, 6.62 + i * 0.698, 3, 5.6, 0.22);
  for (const z of [7.95, 12.14]) {
    ventana('izq', z, z + 1.35, 3.8, 5.2, 0.22, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3, saliente: 0.1});
    ventana('izq', z, z + 1.35, 0.95, 2.35, 0.3, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3});
  }

  // right side: stone body, large mullioned window, arched entrance, timber gable
  piedras('der', 6.5, 9.0, 0, 3, 15, 5, 7);
  piedras('der', 11.4, 12.25, 0, 3, 15, 2, 7);
  piedras('der', 6.5, 12.25, 3, 5.6, 15, 10, 6);
  placa('der', 9.0, 11.4, 0, 2.2, 15, 0.03, 'liso', 0x4b2f25);
  for (let i = 0; i < 6; i++) {
    const t0 = Math.PI * i / 6, t1 = Math.PI * (i + 1) / 6;
    const z0 = 10.2 - 1.2 * Math.cos(t0), z1 = 10.2 - 1.2 * Math.cos(t1);
    const y0 = 2.0 + 0.7 * Math.sin(t0), y1 = 2.0 + 0.7 * Math.sin(t1);
    cuad([15.07, y0, z0], [15.07, y1, z1], [15.07, 3, z1], [15.07, 3, z0], 'concreto', ST[i]);
    cuad([15.035, 1.95, z0], [15.035, y0, z0], [15.035, y1, z1], [15.035, 1.95, z1], 'liso', 0x4b2f25);
  }
  ventana('der', 9.8, 10.7, 1.1, 1.95, 15.03, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});
  ventana('der', 8.3, 11.3, 3.6, 5.1, 15, {vidrio: GLASS, marco: DARK, nx: 6, ny: 3, saliente: 0.16});
  madera('der', 6.55, 14.95, 5.6, 5.8, 15.03);
  for (let i = 1; i < 12; i++) {
    const z = 6.5 + i * 0.7;
    const top = 9.1 - Math.abs(z - 10.75) * 0.8;
    if (top > 6.1) {
      madera('der', z - 0.06, z + 0.06, 5.75, top - 0.1, 15);
      madera('izq', z - 0.06, z + 0.06, 5.75, top - 0.1, 0.3);
    }
  }
  ventana('der', 10.1, 11.4, 6.2, 7.5, 15, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3, saliente: 0.1});

  // brick wall over the bay with stone quoins
  piedras('frente', 14.3, 15, 3.4, 5.4, 6.5, 2, 5);

  // back of the house
  for (let i = 0; i < 5; i++) {
    const x = 1.3 + i * 2.75;
    ventana('fondo', x, x + 1.5, 3.7, 5.1, 15, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3});
    if (i !== 2) ventana('fondo', x, x + 1.5, 0.95, 2.35, 15, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3});
    else placa('fondo', x + 0.2, x + 1.3, 0, 2.3, 15, 0.06, 'liso', 0x4a3428);
  }
  madera('fondo', 0.3, 15, 2.85, 3.02, 15);

  // chimney
  caja(4.0, 4.95, 6, 9.0, 8.0, 8.9, 'ladrillo', 0x92614f);
  caja(3.9, 5.05, 9.0, 9.15, 7.9, 9.0, 'concreto', 0x6d5a50);
  caja(4.08, 4.42, 9.15, 9.55, 8.25, 8.65, 'liso', 0x3b3432);
  caja(4.53, 4.87, 9.15, 9.55, 8.25, 8.65, 'liso', 0x3b3432);

  // half-timbered turret dormer
  caja(10.9, 12.3, 6.0, 8.3, 7, 9.4, 'liso', WHITE);
  ventana('frente', 11.05, 12.15, 6.5, 7.45, 7, {vidrio: GLASS, marco: DARK, nx: 5, ny: 4});
  madera('frente', 10.9, 12.3, 7.5, 7.6, 7);
  madera('frente', 10.9, 12.3, 8.18, 8.3, 7);
  for (let i = 0; i < 5; i++) madera('frente', 10.9 + i * 0.33, 10.98 + i * 0.33, i === 0 || i === 4 ? 6.3 : 7.5, 8.2, 7);
  for (const [c, p] of [['izq', 10.9], ['der', 12.3]]) {
    madera(c, 7, 9.2, 8.18, 8.3, p);
    madera(c, 7, 8.4, 7.45, 7.55, p);
    for (let i = 0; i < 4; i++) madera(c, 7 + i * 0.42, 7.08 + i * 0.42, 6.4 + i * 0.33, 8.2, p);
  }
  tejado([10.7, 8.28, 6.75], [12.5, 8.28, 6.75], [11.65, 9.05, 7.8], [11.55, 9.05, 7.8], 6, TILE, RIB);
  tejado([10.7, 8.28, 6.75], [10.7, 8.28, 9.6], [11.6, 9.05, 10.5], [11.6, 9.05, 7.8], 7, TILE, RIB);
  tejado([12.5, 8.28, 6.75], [12.5, 8.28, 9.6], [11.6, 9.05, 10.5], [11.6, 9.05, 7.8], 7, TILE, RIB);

  // ---------- FRONT GABLED WING ----------
  caja(4.5, 12, 0, 3.2, 0, 6.6, 'ladrillo', BRICK);
  cuad([4.5, 3.2, 0], [12, 3.2, 0], [9.4, 5.12, 0], [6.6, 5.05, 0], 'ladrillo', BRICK);
  // roof slopes, clipped at the front by the hood
  tejado([4.2, 3.1, -0.3], [4.2, 3.1, 7], [6.63, 5.15, 7], [6.63, 5.15, -0.3], 21, TILE, RIB);
  tejado([12.5, 2.9, -0.3], [12.5, 2.9, 7], [9.52, 5.15, 7], [9.52, 5.15, -0.3], 21, TILE, RIB);
  tejado([6.63, 5.15, -0.75], [6.63, 5.15, 7], [8, 6.3, 7], [8, 6.3, 1.2], 21, TILE, RIB);
  tejado([9.52, 5.15, -0.75], [9.52, 5.15, 7], [8, 6.3, 7], [8, 6.3, 1.2], 21, TILE, RIB);
  tejado([6.45, 5.12, -0.8], [9.7, 5.12, -0.8], [8.05, 6.32, 1.2], [7.95, 6.32, 1.2], 10, TILE, RIB);
  caja(7.9, 8.1, 6.25, 6.42, 1.1, 7, 'liso', RIB);
  // verge edges
  cuad([4.2, 2.95, -0.3], [4.2, 3.1, -0.3], [6.63, 5.15, -0.3], [6.63, 5, -0.3], 'liso', TILE2);
  cuad([12.5, 2.75, -0.3], [12.5, 2.9, -0.3], [9.52, 5.15, -0.3], [9.52, 5, -0.3], 'liso', TILE2);
  // hood beams
  caja(6.5, 9.65, 4.86, 5.12, -0.75, -0.6, 'liso', PANEL);
  caja(6.6, 9.55, 4.98, 5.1, -0.62, 0.02, 'liso', DARK);
  for (const x of [6.7, 9.27]) {
    caja(x, x + 0.18, 4.82, 5.0, -0.68, 0.02, 'liso', PANEL);
    caja(x, x + 0.18, 3.75, 4.85, -0.1, 0.02, 'liso', PANEL);
    const c = [[3.8, -0.05], [4.2, -0.14], [4.55, -0.34], [4.85, -0.66]];
    for (let i = 0; i < 3; i++) {
      const [ya, za] = c[i], [yb, zb] = c[i + 1], t = 0.15, x1 = x + 0.18;
      cuad([x, ya, za], [x, yb, zb], [x, yb, zb + t], [x, ya, za + t], 'liso', PANEL);
      cuad([x1, ya, za], [x1, yb, zb], [x1, yb, zb + t], [x1, ya, za + t], 'liso', PANEL);
      cuad([x, ya, za], [x1, ya, za], [x1, yb, zb], [x, yb, zb], 'liso', PANEL);
    }
  }
  // projecting beam ends
  for (const [x, y] of [[5.45, 3.75], [6.15, 4.2], [9.95, 4.15], [10.85, 3.5]])
    caja(x, x + 0.17, y, y + 0.2, -0.16, 0.02, 'liso', DARK);
  // dark boarded panel and barred window
  caja(5.35, 10.15, 0, 3.12, -0.08, 0.02, 'liso', PANEL);
  for (let i = 0; i <= 20; i++) {
    const x = 5.35 + i * 0.2375;
    if (x < 6.5 || x > 9.15) caja(x, x + 0.04, 0, 3.1, -0.11, -0.07, 'liso', 0x37383c);
    else caja(x, x + 0.04, 0, 1.4, -0.11, -0.07, 'liso', 0x37383c);
  }
  caja(5.2, 10.4, 3.1, 3.36, -0.2, 0.02, 'liso', 0x3b3c40);
  ventana('frente', 6.6, 9.1, 1.5, 3.0, -0.08, {vidrio: GLASS, marco: DARK, nx: 9, ny: 3, saliente: 0.1});
  caja(6.5, 9.2, 1.4, 1.5, -0.22, -0.06, 'liso', DARK);
  // stone corners
  piedras('frente', 10.2, 12, 0, 1.25, 0, 4, 3);
  piedras('frente', 11.2, 12, 1.25, 2.0, 0, 2, 2);
  piedras('frente', 10.95, 12, 2.0, 2.5, 0, 2, 1);
  piedras('frente', 11.3, 12, 2.5, 3.15, 0, 2, 2);
  piedras('frente', 4.5, 5.3, 0, 1.2, 0, 2, 3);
  piedras('frente', 4.5, 4.95, 1.2, 3.1, 0, 1, 5);
  piedras('der', 0, 1.1, 0, 2.9, 12, 2, 7);
  piedras('izq', 0, 0.9, 0, 3.0, 4.5, 2, 7);
  piedras('izq', 0.9, 6.5, 0, 0.6, 4.5, 9, 2);
  ventana('izq', 2.4, 4.4, 1.1, 2.5, 4.5, {vidrio: GLASS, marco: DARK, nx: 5, ny: 3});
  ventana('der', 1.7, 2.9, 1.1, 2.4, 12, {vidrio: GLASS, marco: DARK, nx: 3, ny: 3});

  // ---------- ENTRANCE AND HALF-TIMBERED BAY ----------
  caja(11.95, 13, 0, 3.4, 4.1, 6.55, 'liso', WHITE);
  caja(12, 12.9, 0, 0.25, 3.6, 4.15, 'concreto', ST[1]);
  placa('frente', 12.15, 12.75, 0.25, 2.4, 4.1, 0.06, 'liso', DARK);
  ventana('frente', 12.27, 12.63, 1.3, 2.2, 4.04, {vidrio: GLASS, marco: DARK, nx: 2, ny: 3, grosor: 0.04});
  caja(12.9, 15, 0, 3.4, 3.6, 6.55, 'liso', WHITE);
  piedras('frente', 12.85, 15.05, 0, 0.6, 3.6, 5, 2);
  piedras('der', 3.6, 6.5, 0, 0.6, 15, 6, 2);
  ventana('frente', 12.95, 14.95, 0.65, 2.1, 3.6, {vidrio: GLASS, marco: DARK, nx: 8, ny: 5, saliente: 0.12});
  ventana('der', 3.65, 5.9, 0.65, 2.1, 15, {vidrio: GLASS, marco: DARK, nx: 8, ny: 5, saliente: 0.12});
  for (const [c, a, b, p] of [['frente', 12.9, 15, 3.6], ['der', 3.6, 6.5, 15]]) {
    const m = (a + b) / 2;
    madera(c, a, b, 2.1, 2.26, p);
    madera(c, a, b, 3.24, 3.4, p);
    for (const q of [a, m - 0.06, b - 0.12]) madera(c, q, q + 0.12, 2.2, 3.3, p);
    for (const [l, r] of [[a + 0.1, m - 0.06], [m + 0.06, b - 0.1]]) {
      diagonal(c, l, 2.25, r, 3.25, p);
      diagonal(c, l, 3.25, r, 2.25, p);
    }
  }
  tejado([11.85, 3.4, 3.2], [15.45, 3.4, 3.2], [14, 5.2, 6.5], [9.5, 5.2, 6.5], 12, TILE2, RIB2);
  tejado([15.45, 3.4, 3.2], [15.45, 3.4, 6.6], [14, 5.2, 6.6], [14, 5.2, 6.5], 10, TILE2, RIB2);
  cuad([14, 5.2, 6.55], [15.45, 3.4, 6.55], [15, 3.4, 6.55], [14, 3.4, 6.55], 'liso', TILE2);
  caja(11.95, 15.42, 3.3, 3.42, 3.2, 3.3, 'liso', DARK);
  caja(15.32, 15.42, 3.3, 3.42, 3.2, 6.6, 'liso', DARK);
  caja(12.5, 15.4, 3.34, 3.4, 3.25, 4.2, 'liso', DARK);

  // ---------- LOW GALLERY WING ----------
  caja(15, 25.6, 0, 2.95, 14, 18.9, 'liso', 0xd8d6cf);
  caja(15, 25.6, 0, 0.35, 12.3, 14.05, 'concreto', 0x8f8a80);
  caja(15, 25.6, 0.3, 1.0, 12.35, 12.7, 'concreto', MORTAR);
  piedras('frente', 15.05, 25.5, 0, 1.05, 12.35, 20, 3);
  caja(15, 25.6, 1.0, 1.1, 12.26, 12.75, 'concreto', 0xb5a688);
  caja(15, 25.6, 2.72, 2.95, 12.4, 12.62, 'liso', DARK);
  for (let i = 0; i < 5; i++) {
    const x = 15.1 + i * 2.55;
    caja(x, x + 0.16, 1.05, 2.75, 12.42, 12.6, 'liso', 0x55565a);
    caja(x - 0.18, x + 0.34, 2.55, 2.73, 12.43, 12.59, 'liso', 0x55565a);
    caja(x, x + 0.12, 2.8, 2.95, 12.5, 14.02, 'liso', DARK);
  }
  placa('frente', 22.9, 23.9, 0.35, 2.4, 14, 0.05, 'liso', DARK);
  ventana('frente', 23.02, 23.78, 1.2, 2.25, 13.95, {vidrio: GLASS, marco: DARK, nx: 2, ny: 3});
  piedras('frente', 24.75, 25.6, 1.05, 2.72, 12.4, 2, 4);
  caja(24.75, 25.6, 1.0, 2.9, 12.38, 14.05, 'ladrillo', BRICK);
  tejado([15, 2.9, 11.9], [25.6, 2.9, 11.9], [25.6, 5.1, 15.6], [15, 5.1, 15.6], 30, TILE, RIB);
  tejado([15, 2.9, 19.3], [25.6, 2.9, 19.3], [25.6, 5.1, 15.6], [15, 5.1, 15.6], 30, TILE, RIB);
  caja(15, 25.6, 5.05, 5.2, 15.5, 15.7, 'liso', RIB);
  caja(15, 25.6, 2.8, 2.92, 11.9, 11.98, 'liso', DARK);
  cuad([15.01, 2.9, 12.3], [15.01, 2.9, 18.9], [15.01, 5.05, 15.65], [15.01, 5.05, 15.55], 'liso', WHITE);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 16 + i * 2.45, 17.4 + i * 2.45, 1, 2.3, 18.9, {vidrio: GLASS, marco: DARK, nx: 3, ny: 2});

  // ---------- GARAGE BLOCK ----------
  caja(25.6, 31.5, 0, 2.75, 11, 24.4, 'ladrillo', BRICK);
  caja(25.6, 31.5, 2.75, 5.25, 10.8, 24.4, 'liso', WHITE);
  piedras('frente', 25.6, 26.2, 0, 2.7, 11, 2, 7);
  piedras('frente', 31.05, 31.5, 0, 2.7, 11, 1, 7);
  caja(26.2, 31.05, 2.4, 2.75, 10.85, 11.02, 'liso', DARK);
  for (let d = 0; d < 2; d++) {
    const x = 26.25 + d * 2.42;
    caja(x, x + 2.32, 0, 2.42, 10.95, 11.02, 'liso', WOOD);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const a = x + 0.06 + i * 0.56, y = 0.1 + j * 0.76;
      caja(a, a + 0.5, y, y + 0.68, 10.91, 10.96, 'liso', (i + j) % 2 ? 0xb87138 : 0xad6833);
    }
  }
  caja(28.57, 28.67, 0, 2.42, 10.88, 11.02, 'liso', DARK);
  madera('frente', 25.6, 31.5, 2.72, 2.9, 10.8);
  placa('frente', 30.14, 31.28, 2.92, 5.16, 10.8, 0.14, 'liso', DARK);
  madera('frente', 25.6, 31.5, 5.0, 5.2, 10.8);
  for (let i = 0; i <= 10; i++) {
    const x = 25.6 + i * 0.578, mid = x > 26.7 && x < 30.1;
    madera('frente', x, x + 0.12, 2.85, mid ? 3.55 : 5.05, 10.8);
  }
  ventana('frente', 26.88, 30.1, 3.55, 4.85, 10.8, {vidrio: GLASS, marco: DARK, nx: 6, ny: 2, saliente: 0.1});
  tejado([25.3, 5.1, 10.4], [31.75, 5.1, 10.4], [31.75, 7.2, 17.6], [25.3, 7.2, 17.6], 18, TILE, RIB);
  tejado([25.3, 5.1, 24.8], [31.75, 5.1, 24.8], [31.75, 7.2, 17.6], [25.3, 7.2, 17.6], 18, TILE, RIB);
  caja(25.3, 31.75, 7.13, 7.3, 17.5, 17.7, 'liso', RIB);
  caja(25.3, 31.75, 5.0, 5.12, 10.4, 10.5, 'liso', DARK);
  for (const x of [25.6, 31.5])
    cuad([x, 5.15, 10.8], [x, 5.15, 24.4], [x, 7.15, 17.65], [x, 7.15, 17.55], 'liso', WHITE);
  madera('izq', 19.3, 24.4, 2.72, 2.9, 25.6);
  madera('der', 10.8, 24.4, 2.72, 2.9, 31.5);
  for (let i = 0; i <= 12; i++) madera('der', 10.8 + i * 1.12, 10.92 + i * 1.12, 2.85, 5.15, 31.5);
  for (const y of [0.95, 3.6]) {
    ventana('izq', 20.8, 22.6, y, y + 1.3, 25.6, {vidrio: GLASS, marco: DARK, nx: 3, ny: 2});
    ventana('fondo', 26.4, 28.1, y, y + 1.3, 24.4, {vidrio: GLASS, marco: DARK, nx: 3, ny: 2});
    ventana('fondo', 29, 30.7, y, y + 1.3, 24.4, {vidrio: GLASS, marco: DARK, nx: 3, ny: 2});
  }
  madera('fondo', 25.6, 31.5, 2.72, 2.9, 24.4);
}
