export const medidas = { ancho: 17.5, fondo: 12.9, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.5, B = 12.8, X = 6.0, R = 1.5;
  const BRICK = 0xa9553a, RAW = 0x94765b, YEL = 0xe0a91c, DARK = 0x17171b;
  const PINK = 0xb87f7a, MAROON = 0x54282a, WHITE = 0xd3d4cf, RED = 0xb5402c, ORANGE = 0xc2561f;
  const GREY = 0x8f918d, STEEL = 0x9b9fa1, BLUE = 0x23466f;

  // ---------- MASSING: left brick volume ----------
  caja(0, X, 0, 5.2, R, B, 'ladrillo', RAW);
  caja(0, X, 2.9, 5.2, 0, R, 'ladrillo', BRICK);
  caja(0, 0.9, 0, 2.9, 0, R, 'ladrillo', BRICK);
  caja(3.65, 4.05, 0, 2.9, 0, 0.4, 'concreto', 0xa39c90);
  caja(5.85, 6.35, 0, 2.9, 0, R, 'liso', YEL);
  pano('izq', 0, R, 0, 5.2, -0.0, 'ladrillo', RAW);
  pano('frente', 0.9, 5.85, 0, 2.9, R - 0.02, 'liso', DARK);
  // interior partition beside the garage
  caja(3.75, 3.95, 0, 2.9, 0.4, R, 'liso', 0x3a3634);

  // ---------- MASSING: yellow volume ----------
  caja(X, W, 0, 5.9, R, B, 'ladrillo', 0xa5714f);
  caja(X, W, 2.8, 5.9, 0, R, 'ladrillo', YEL);
  caja(17.15, W, 0, 2.8, 0, R, 'liso', YEL);
  for (const c of [8.45, 10.75, 12.4, 14.6]) {
    caja(c - 0.17, c + 0.17, 0, 2.8, 0, 0.4, 'liso', YEL);
    caja(c - 0.19, c + 0.19, 0, 0.45, -0.02, 0.42, 'liso', 0xa53a26);
  }
  pano('frente', 6.35, 17.15, 0, 2.8, R - 0.02, 'liso', DARK);

  // ---------- Ground floor bays: rolled shutters and glazed backs ----------
  const bays = [[6.35, 8.28], [8.62, 10.58], [10.92, 12.23], [12.57, 14.43], [14.77, 17.15]];
  for (const [a, b] of bays) {
    caja(a, b, 2.42, 2.8, 0.1, 0.35, 'metal', 0xb9bab5);
    for (let k = 1; k < 4; k++) caja(a, b, 2.42 + k * 0.09, 2.435 + k * 0.09, 0.08, 0.1, 'metal', 0x7d7f7c);
    ventana('frente', a + 0.15, b - 0.15, 0.85, 2.35, R - 0.03, { vidrio: 0x2a3034, marco: 0x4a3d32, nx: 3, ny: 1 });
    caja(a + 0.08, b - 0.08, 0, 0.8, R - 0.15, R, 'liso', 0x7c3023);
  }
  // garage: raised shutter roll
  caja(0.9, 3.65, 2.7, 2.9, 0.1, 0.35, 'metal', 0x4b4744);

  // ---------- Metal and glass grill cabin under the chimney ----------
  caja(4.25, 5.8, 0, 2.55, -0.65, 1.0, 'metal', 0x5e5f5d);
  ventana('frente', 4.4, 5.65, 1.15, 2.0, -0.65, { vidrio: 0x3a4348, marco: 0xa3a5a2, nx: 2, ny: 1 });
  pano('frente', 4.4, 5.65, 0.2, 1.05, -0.67, 'metal', 0x9a9a92);
  pano('frente', 4.4, 5.65, 2.12, 2.45, -0.67, 'metal', 0x85867f);

  // ---------- Brick gable on the left front ----------
  for (const z of [0, 0.22])
    cuad([0, 5.2, z], [X, 5.2, z], [X, 5.75, z], [3.4, 6.1, z], 'ladrillo', BRICK);
  cuad([0, 5.2, 0], [3.4, 6.1, 0], [3.4, 6.1, 0.22], [0, 5.2, 0.22], 'ladrillo', BRICK);
  cuad([3.4, 6.1, 0], [X, 5.75, 0], [X, 5.75, 0.22], [3.4, 6.1, 0.22], 'ladrillo', BRICK);
  const ry = x => 5.28 + x * (6.95 - 5.28) / X;
  // dark void beneath the lean-to roof, and back gable
  cuad([0, 5.2, 1.2], [X, 5.2, 1.2], [X, 6.93, 1.2], [0, 5.27, 1.2], 'liso', 0x1d1b1b);
  cuad([0, 5.2, B], [X, 5.2, B], [X, 6.93, B], [0, 5.27, B], 'ladrillo', RAW);
  caja(0, 0.12, 5.2, 5.28, 0, B, 'liso', 0x3a3430);
  // roof trusses seen in the gap
  for (const [a, ya, b, yb] of [[3.5, 6.02, 4.4, 6.5], [4.4, 6.5, 4.9, 5.85], [4.9, 5.85, 5.9, 6.9], [3.4, 6.05, 6, 6.28]])
    cuad([a, ya, 0.18], [b, yb, 0.18], [b, yb - 0.1, 0.18], [a, ya - 0.1, 0.18], 'liso', 0x2c2624);
  // corrugated lean-to roof, rising from left to right
  {
    const n = 44, z0 = -0.12, d = (B - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, m = a + d / 2, b = a + d;
      cuad([0, ry(0), a], [X, ry(X), a], [X, ry(X) + 0.05, m], [0, ry(0) + 0.05, m], 'liso', 0x9a9b95);
      cuad([0, ry(0) + 0.05, m], [X, ry(X) + 0.05, m], [X, ry(X), b], [0, ry(0), b], 'liso', 0x858680);
    }
    cuad([0, ry(0) - 0.12, z0], [X, ry(X) - 0.12, z0], [X, ry(X) + 0.02, z0], [0, ry(0) + 0.02, z0], 'liso', 0x292728);
  }

  // ---------- Yellow volume: sign parapet and corrugated roof ----------
  caja(X, W, 5.9, 6.88, 0, 0.15, 'liso', 0x4a4a4a);
  for (const x of [X, W])
    cuad([x, 5.9, 0], [x, 5.9, B], [x, 6.2, B], [x, 6.92, 0], 'ladrillo', 0xa5714f);
  cuad([X, 5.9, B], [W, 5.9, B], [W, 6.2, B], [X, 6.2, B], 'ladrillo', 0xa5714f);
  {
    const n = 46, d = (W - X) / n, yf = 6.93, yb = 6.2;
    for (let i = 0; i < n; i++) {
      const a = X + i * d, m = a + d / 2, b = a + d;
      cuad([a, yf, -0.12], [m, yf + 0.07, -0.12], [m, yb + 0.07, B], [a, yb, B], 'liso', 0x777975);
      cuad([m, yf + 0.07, -0.12], [b, yf, -0.12], [b, yb, B], [m, yb + 0.07, B], 'liso', 0x646662);
    }
    caja(X, W, 6.84, 6.93, -0.1, 0.05, 'liso', 0x2b2b2c);
  }

  // ---------- Signs along the top ----------
  const y0 = 5.93, y1 = 6.82, zs = -0.06;
  caja(X + 0.05, W - 0.05, y0 - 0.03, y1 + 0.02, -0.04, 0, 'metal', 0x55585a);
  pano('frente', 6.1, 9.75, y0, y1, zs, 'liso', BLUE);
  aviso('frente', 7.15, 9.2, 6.27, 6.67, zs - 0.01, 'EL GUAYATUNO', { fondo: BLUE, tinta: 0xe9e6d8 });
  aviso('frente', 7.4, 8.95, 6.68, 6.8, zs - 0.01, 'ASADERO', { fondo: BLUE, tinta: 0xe9e6d8 });
  aviso('frente', 7.15, 9.2, 5.97, 6.24, zs - 0.01, 'SOPAS - CHIGUIRO - PECHUGA', { fondo: BLUE, tinta: 0xe9e6d8 });
  cuad([6.2, 6.38, zs - 0.01], [6.62, 5.98, zs - 0.01], [7.05, 6.38, zs - 0.01], [6.62, 6.78, zs - 0.01], 'liso', 0xb9a978);
  aviso('frente', 6.3, 6.95, 6.27, 6.5, zs - 0.02, 'ANDINA', { fondo: 0x1d3556, tinta: 0xf0e6c4 });
  for (const [a, b, c] of [[9.8, 10.7, 13.7], [13.75, 14.55, 17.4]]) {
    pano('frente', a, b, y0, y1, zs, 'liso', 0xe5b92c);
    aviso('frente', a + 0.08, b - 0.08, 6.2, 6.42, zs - 0.01, 'Colombiano', { fondo: 0xe5b92c, tinta: 0xa62a1c });
    cuad([a + 0.15, 6.62, zs - 0.01], [(a + b) / 2, 6.45, zs - 0.01], [b - 0.15, 6.62, zs - 0.01], [(a + b) / 2, 6.56, zs - 0.01], 'liso', 0x2a1c14);
    pano('frente', b, c, y0, y1, zs, 'liso', RED);
    aviso('frente', b + 0.1, c - 0.1, 6.42, 6.78, zs - 0.01, 'ASADERO EL GUAYATUNO', { fondo: RED, tinta: 0xf6ecd8 });
    // food photographs and telephone panel
    for (let k = 0; k < 3; k++) {
      const p = b + 0.12 + k * 0.56;
      pano('frente', p, p + 0.5, 5.99, 6.36, zs - 0.01, 'liso', [0x70301b, 0x8c4a22, 0x5c2918][k]);
      cuad([p + 0.06, 6.17, zs - 0.02], [p + 0.25, 6.04, zs - 0.02], [p + 0.44, 6.17, zs - 0.02], [p + 0.25, 6.31, zs - 0.02], 'liso', [0xc38344, 0xd0a052, 0xb46a38][k]);
    }
    aviso('frente', b + 1.85, c - 0.1, 5.99, 6.36, zs - 0.01, '313 495 4264', { fondo: 0x8e2a1e, tinta: 0xf5dd8a });
  }

  // ---------- Upper windows (whitish panes) ----------
  ventana('frente', 1.65, 4.75, 4.1, 5.3, 0, { vidrio: WHITE, marco: 0x8d8c86, nx: 5, ny: 1 });
  ventana('frente', 1.65, 2.5, 3.5, 4.03, 0, { vidrio: 0xaaa69c, marco: 0x6e5a4e, nx: 1, ny: 1 });
  const opt = nx => ({ vidrio: WHITE, marco: 0x77756c, nx, ny: 1 });
  ventana('frente', 7.35, 8.4, 3.95, 5.55, 0, opt(2));
  ventana('frente', 9.05, 9.55, 3.95, 5.55, 0, { vidrio: 0x35393b, marco: 0x77756c });
  ventana('frente', 9.55, 11.65, 3.95, 5.55, 0, opt(3));
  ventana('frente', 12.35, 14.4, 3.95, 5.55, 0, opt(3));
  ventana('frente', 14.75, 16.65, 3.95, 5.55, 0, opt(3));

  // painted bottle on the right end
  pano('frente', 16.88, 17.26, 3.85, 4.95, -0.02, 'liso', 0xe4e6e3);
  cuad([16.88, 4.95, -0.02], [17.26, 4.95, -0.02], [17.13, 5.25, -0.02], [17.01, 5.25, -0.02], 'liso', 0xe4e6e3);
  pano('frente', 17.01, 17.13, 5.25, 5.6, -0.02, 'liso', 0xe4e6e3);
  pano('frente', 16.88, 17.26, 4.25, 4.6, -0.03, 'liso', 0xb8c4cc);

  // painted "Colombiano" logo
  aviso('frente', 6.15, 7.2, 4.55, 4.95, -0.02, 'Colombiano', { fondo: YEL, tinta: 0xb32a18 });
  cuad([6.2, 5.25, -0.02], [6.67, 4.97, -0.02], [6.67, 5.17, -0.02], [6.4, 5.27, -0.02], 'liso', 0x2a1c14);
  cuad([7.14, 5.25, -0.02], [6.67, 4.97, -0.02], [6.67, 5.17, -0.02], [6.94, 5.27, -0.02], 'liso', 0x2a1c14);
  pano('frente', 6.4, 6.95, 4.42, 4.49, -0.02, 'liso', 0x3b2a18);

  // ---------- Painted band with pre-Columbian motifs ----------
  caja(10.3, 17.45, 2.85, 3.65, -0.04, 0, 'liso', ORANGE);
  const zb = -0.055, cy = 3.25;
  const rombo = (x, r, c, z) => cuad([x - r, cy, z], [x, cy - r, z], [x + r, cy, z], [x, cy + r, z], 'liso', c);
  for (let i = 0; i < 9; i++) {
    const x = 10.75 + i * 0.78;
    if (i === 6 || i === 8) {
      rombo(x, 0.31, 0xe8bd3a, zb);
      rombo(x, 0.22, i === 8 ? 0x2c62a5 : 0x3f7d4a, zb - 0.01);
      rombo(x, 0.09, 0xd8432b, zb - 0.02);
    } else if (i % 2 === 0) {
      const h = 0.27, t = 0.07;
      cuad([x - h - t, cy - h, zb], [x - h + t, cy - h, zb], [x + h + t, cy + h, zb], [x + h - t, cy + h, zb], 'liso', 0xe8b52e);
      cuad([x - h - t, cy + h, zb - 0.005], [x - h + t, cy + h, zb - 0.005], [x + h + t, cy - h, zb - 0.005], [x + h - t, cy - h, zb - 0.005], 'liso', 0xe8b52e);
    } else {
      pano('frente', x - 0.28, x + 0.28, cy - 0.28, cy + 0.28, zb, 'liso', 0xe8b52e);
      rombo(x, 0.2, 0xa93a20, zb - 0.01);
      rombo(x, 0.08, 0xe8b52e, zb - 0.02);
    }
  }

  // ---------- Three big projecting chevrons ----------
  const pierna = (xa, ya, xb, yb) => {
    const zf = -1.0, t = 0.2;
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 0], [xa, ya, 0], 'liso', PINK);
    cuad([xa, ya - t, zf], [xb, yb - t, zf], [xb, yb - t, 0], [xa, ya - t, 0], 'liso', MAROON);
    cuad([xa, ya - t, zf], [xb, yb - t, zf], [xb, yb, zf], [xa, ya, zf], 'liso', 0xa5645c);
    cuad([xa, ya - t, zf], [xa, ya, zf], [xa, ya, 0], [xa, ya - t, 0], 'liso', MAROON);
    // panel joints
    for (let k = 1; k < 5; k++) {
      const f = k / 5, x = xa + (xb - xa) * f, y = ya + (yb - ya) * f;
      const g = 0.012, s = (yb - ya) / (xb - xa);
      cuad([x - g, y - g * s + 0.012, zf], [x + g, y + g * s + 0.012, zf], [x + g, y + g * s + 0.012, 0], [x - g, y - g * s + 0.012, 0], 'liso', 0x8f5650);
    }
  };
  for (let i = 0; i < 3; i++) {
    const a = 6.62 + i * 3.6;
    pierna(a, 3.3, a + 1.8, 5.95);
    pierna(a + 3.6, 3.3, a + 1.8, 5.95);
  }

  // ---------- Corrugated awnings ----------
  const toldo = (xa, xb, yw, ye, c1, c2) => {
    const n = Math.round((xb - xa) / 0.2), d = (xb - xa) / n, ze = -1.45;
    for (let i = 0; i < n; i++) {
      const a = xa + i * d, m = a + d / 2, b = a + d;
      cuad([a, yw, 0], [m, yw + 0.05, 0], [m, ye + 0.05, ze], [a, ye, ze], 'liso', c1);
      cuad([m, yw + 0.05, 0], [b, yw, 0], [b, ye, ze], [m, ye + 0.05, ze], 'liso', c2);
    }
    caja(xa, xb, ye - 0.07, ye + 0.01, ze + 0.02, ze + 0.09, 'metal', 0x5b4a45);
  };
  toldo(1.9, 6.7, 3.95, 3.05, 0xb79a92, 0x9d817a);
  toldo(6.7, 10.45, 3.55, 2.85, 0xbb807c, 0xa56c69);
  for (const [x, y] of [[4.15, 3.02], [6.62, 3.02], [10.35, 2.82]])
    caja(x, x + 0.07, 0, y, -1.42, -1.35, 'metal', 0x6b5a50);

  // side sign standing on the awning
  caja(6.5, 6.56, 3.0, 4.35, -1.43, -0.05, 'liso', 0x9c4a38);
  pano('der', -1.41, -0.98, 3.1, 4.3, 6.57, 'liso', 0xe5b92c);
  aviso('der', -0.96, -0.07, 3.5, 4.3, 6.575, 'ASADERO EL GUAYATUNO', { fondo: RED, tinta: 0xf6ecd8 });

  // ---------- Sheet-metal chimney ----------
  caja(4.35, 4.95, 2.5, 7.75, -0.62, -0.07, 'metal', STEEL);
  for (const y of [4.4, 5.5, 6.6]) caja(4.33, 4.97, y, y + 0.04, -0.64, 0.0, 'metal', 0x7f8385);
  for (const x of [4.38, 4.88]) caja(x, x + 0.04, 7.75, 7.93, -0.37, -0.33, 'metal', 0x55585a);
  cuad([4.15, 7.9, -0.8], [4.65, 8.05, -0.8], [4.65, 8.05, 0.1], [4.15, 7.9, 0.1], 'metal', 0x4b4d4e);
  cuad([4.65, 8.05, -0.8], [5.15, 7.9, -0.8], [5.15, 7.9, 0.1], [4.65, 8.05, 0.1], 'metal', 0x5b5d5e);
  caja(4.35, 4.95, 7.88, 7.94, -0.38, -0.32, 'metal', 0x55585a);
  caja(4.62, 4.68, 7.7, 8.04, -0.38, -0.32, 'metal', 0x55585a);

  // ---------- Black water tank on the left roof ----------
  {
    const cx = 1.1, cz = 7.5, r = 0.65, n = 12, yb = 5.2, yt = 6.65;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = [cx + r * Math.cos(a), cz + r * Math.sin(a)], q = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
      cuad([p[0], yb, p[1]], [q[0], yb, q[1]], [q[0], yt, q[1]], [p[0], yt, p[1]], 'liso', 0x25282a);
      cuad([p[0], yt, p[1]], [q[0], yt, q[1]], [(q[0] + cx) / 2, yt + 0.15, (q[1] + cz) / 2], [(p[0] + cx) / 2, yt + 0.15, (p[1] + cz) / 2], 'liso', 0x303436);
    }
    caja(cx - 0.33, cx + 0.33, yt - 0.05, yt + 0.17, cz - 0.33, cz + 0.33, 'liso', 0x25282a);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 17.0, 3.7, 5.0, 6, 1, (a, b, c, d) => {
    ventana('fondo', a + 0.55, b - 0.55, c, d, B, { vidrio: 0x5f6c72, marco: 0x77756c, nx: 2, ny: 1 });
  });
  pano('fondo', 7.6, 8.6, 0, 2.2, B + 0.02, 'metal', 0x5a5f60);
  ventana('fondo', 2.0, 3.6, 1.1, 2.2, B, { vidrio: 0x5f6c72, marco: 0x77756c, nx: 2 });
  ventana('fondo', 12.0, 13.6, 1.1, 2.2, B, { vidrio: 0x5f6c72, marco: 0x77756c, nx: 2 });

  // concrete tie beams and columns on the raw left party wall
  caja(0, 0.05, 2.75, 2.95, R, B, 'concreto', GREY);
  pano('fondo', 0, W, 2.8, 3.0, B + 0.02, 'concreto', GREY);
}
