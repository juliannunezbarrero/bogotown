export const medidas = { ancho: 14.3, fondo: 39.2, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.3, C = W / 2;
  const BRICK = 0x984a35, BRICK2 = 0x8a412f, COPING = 0x74392b;
  const WHITE = 0xd9d2c6, TAN = 0xa08a70, DARK = 0x5d5146;
  const ROOF = 0xa39d93, BLUE = 0x2f4a86, GLASS = 0x53636c;

  // ---------- Street brick wall ----------
  const H = 2.65;
  caja(0, W, 0, H, 0, 0.25, 'ladrillo', BRICK);
  caja(0, W, H, H + 0.08, -0.06, 0.31, 'ladrillo', COPING);
  caja(0, W, 0, 0.12, -0.03, 0, 'concreto', 0x7b5a4c);
  const n = 5, pw = 0.36;
  for (let i = 0; i <= n; i++) {
    const x = i * (W - pw) / n;
    caja(x, x + pw, 0, H, -0.14, 0, 'ladrillo', BRICK2);
    caja(x, x + pw, H, H + 0.08, -0.18, -0.06, 'ladrillo', COPING);
  }

  // Faded graffiti: an A in a circle
  const linea = (x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.012, ny = dx / l * 0.012, z = -0.01;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z],
         [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', 0x4a2a24);
  };
  const gx = 7.65, gy = 1.6;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    linea(gx + 0.29 * Math.cos(a), gy + 0.25 * Math.sin(a),
          gx + 0.29 * Math.cos(b), gy + 0.25 * Math.sin(b));
  }
  linea(gx - 0.24, gy - 0.24, gx + 0.02, gy + 0.42);
  linea(gx + 0.02, gy + 0.42, gx + 0.26, gy - 0.26);
  linea(gx - 0.3, gy - 0.04, gx + 0.32, gy + 0.02);

  // ---------- Front yard and its side walls ----------
  const Z1 = 6, Z2 = 28, Z3 = 39;
  caja(0, W, 0, 0.05, 0.25, Z1, 'concreto', 0x8d877d);
  for (const x of [0, W - 0.22]) {
    caja(x, x + 0.22, 0, H, 0.25, Z1, 'ladrillo', BRICK);
    caja(x, x + 0.22, H, H + 0.08, 0.31, Z1, 'ladrillo', COPING);
  }

  // ---------- Gabled hall ----------
  const X0 = 0.15, X1 = W - 0.15, E = 2.75, A = 4.6;
  const alt = x => A - (A - E) * Math.abs(x - C) / (C - X0);
  caja(X0, X1, 0, E, Z1, Z2, 'ladrillo', WHITE);
  for (const z of [Z1, Z2]) {
    for (const x of [X0, X1]) {
      cuad([x, E, z], [C, E, z], [C, A, z], [(x + C) / 2, (E + A) / 2, z], 'ladrillo', WHITE);
    }
  }

  // Pitched roof with verge trim
  const zf = Z1 - 0.2, t = 0.1;
  for (const x of [0, W]) {
    const ye = alt(x);
    cuad([x, ye + t, zf], [C, A + t, zf], [C, A + t, Z2], [x, ye + t, Z2], 'metal', ROOF);
    cuad([x, ye - 0.03, zf], [C, A - 0.03, zf], [C, A + t, zf], [x, ye + t, zf], 'liso', 0x6f5546);
    cuad([x, ye, zf], [C, A, zf], [C, A, Z1], [x, ye, Z1], 'liso', 0x7d6a5b);
    cuad([x, ye - 0.03, zf], [x, ye + t, zf], [x, ye + t, Z2], [x, ye - 0.03, Z2], 'metal', 0x77716a);
    // Sheet joints and translucent rooflights
    for (let k = 1; k < 9; k++) {
      const z = Z1 + k * 2.4;
      cuad([x, ye + t + 0.012, z], [C, A + t + 0.012, z],
           [C, A + t + 0.012, z + 0.07], [x, ye + t + 0.012, z + 0.07], 'metal', 0x827c73);
      if (k % 2 === 1) {
        const xa = x + (C - x) * 0.3, xb = x + (C - x) * 0.75;
        cuad([xa, alt(xa) + t + 0.015, z + 0.5], [xb, alt(xb) + t + 0.015, z + 0.5],
             [xb, alt(xb) + t + 0.015, z + 1.5], [xa, alt(xa) + t + 0.015, z + 1.5], 'liso', 0xd3d6d0);
      }
    }
  }
  caja(C - 0.16, C + 0.16, A + 0.02, A + 0.15, zf, Z2, 'metal', 0x8b857b);

  // Slim central pier on the gable
  caja(C - 0.09, C + 0.09, 0.05, A - 0.03, Z1 - 0.12, Z1, 'liso', 0xe4dfd5);

  // Staggered openwork brick pattern
  for (let r = 0; r < 9; r++) {
    const y = 2.5 + r * 0.22;
    for (let c = 0; c < 25; c++) {
      const x = 0.45 + c * 0.54 + (r % 2) * 0.27;
      if (x + 0.3 > X1 - 0.1) continue;
      if (x < C + 0.12 && x + 0.3 > C - 0.12) continue;
      if (y + 0.2 > Math.min(alt(x), alt(x + 0.3))) continue;
      pano('frente', x, x + 0.3, y, y + 0.075, Z1 - 0.012, 'liso', (r + c) % 3 === 0 ? DARK : TAN);
    }
  }

  // Yard-level windows and door, screened by the street wall
  for (const [a, b] of [[0.8, 3.2], [3.8, 6.4], [11.1, 13.5]]) {
    ventana('frente', a, b, 0.9, 2.25, Z1, {vidrio: GLASS, marco: 0xe2ded5, nx: 4, ny: 2});
    caja(a - 0.08, b + 0.08, 0.8, 0.9, Z1 - 0.12, Z1, 'concreto', 0xb9b1a4);
  }
  ventana('frente', 8.1, 10.4, 0.05, 2.3, Z1, {vidrio: GLASS, marco: BLUE, nx: 4, ny: 2});

  // Side party walls: shallow piers
  for (let i = 0; i <= 6; i++) {
    const z = Z1 + 0.1 + i * 3.55;
    caja(0.03, X0, 0, E - 0.08, z, z + 0.35, 'ladrillo', BRICK2);
    caja(X1, W - 0.03, 0, E - 0.08, z, z + 0.35, 'ladrillo', BRICK2);
  }

  // ---------- Two-storey rear block ----------
  const T = 5.75;
  caja(X0, X1, 0, T, Z2, Z3, 'ladrillo', 0xc9bfae);
  techo(X0, X1, Z2, Z3, T + 0.02, 'concreto', 0x8f8a82);
  caja(0.03, W - 0.03, T, T + 0.3, Z2 - 0.12, Z2 + 0.15, 'liso', 0xaaa196);
  caja(0.03, W - 0.03, T, T + 0.3, Z3 - 0.15, Z3 + 0.08, 'liso', 0xaaa196);
  caja(0.03, X0 + 0.15, T, T + 0.3, Z2 + 0.15, Z3 - 0.15, 'liso', 0xaaa196);
  caja(X1 - 0.15, W - 0.03, T, T + 0.3, Z2 + 0.15, Z3 - 0.15, 'liso', 0xaaa196);

  // Window strip rising above the hall roof
  rejilla(X0 + 0.2, X1 - 0.2, 4.82, 5.55, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z2, {vidrio: 0x66767d, marco: 0xdedbd3, nx: 3, ny: 1});
  }, {margenX: 0.12, margenY: 0});

  // Rear elevation
  for (let j = 0; j < 2; j++) {
    rejilla(X0 + 0.2, X1 - 0.2, 1.0 + j * 2.8, 2.4 + j * 2.8, 5, 1, (a0, a1, y0, y1, i) => {
      if (j === 0 && i === 2) {
        pano('fondo', a0 + 0.3, a1 - 0.3, 0, 2.4, Z3 + 0.02, 'metal', BLUE);
      } else {
        ventana('fondo', a0, a1, y0, y1, Z3, {vidrio: GLASS, marco: 0xdedbd3, nx: 3, ny: 1});
      }
    }, {margenX: 0.3, margenY: 0});
  }
  for (let i = 0; i <= 5; i++) {
    const x = X0 + i * (X1 - X0 - 0.2) / 5;
    caja(x, x + 0.2, 0, T, Z3, Z3 + 0.1, 'liso', BLUE);
  }

  // Blue piers and upper windows on the rear block's sides
  for (let i = 0; i < 4; i++) {
    const z = Z2 + 0.2 + i * 3.45;
    caja(0.04, X0, 0, T, z, z + 0.2, 'liso', BLUE);
    caja(X1, W - 0.04, 0, T, z, z + 0.2, 'liso', BLUE);
    if (i < 3) {
      ventana('izq', z + 0.9, z + 2.75, 3.7, 5.0, X0, {vidrio: GLASS, marco: 0xdedbd3, nx: 2});
      ventana('der', z + 0.9, z + 2.75, 3.7, 5.0, X1, {vidrio: GLASS, marco: 0xdedbd3, nx: 2});
    }
  }
}
