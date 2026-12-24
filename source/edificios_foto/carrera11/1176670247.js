export const medidas = { ancho: 30.6, fondo: 14.0, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdcd8, W2 = 0xe8e7e3, J = 0xa3a5a4, DK = 0x24272a, TAN = 0xb99a70, TAN2 = 0xa88a62;
  const X0 = 0.15, X1 = 30.45, H = 9.4;
  const G0 = 0.3, G1 = 3.85, U0 = 5.05, U1 = 7.45, BW = 2.15;

  // Main volume; the front and left skins stand 0.3 m proud of it
  caja(X0 + 0.3, X1, 0, 8.8, 0.3, 13.9, 'concreto', W);
  techo(X0 + 0.3, X1 - 0.3, 0.3, 13.6, 8.82, 'concreto', 0x8c8b86);

  // Box and point helpers relative to a facade, d = distance outward from its plane
  const box = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, -d1, -d0, m, col);
    else caja(X0 - d1, X0 - d0, y0, y1, a0, a1, m, col);
  };
  const P = (c, a, y, d) => c === 'frente' ? [a, y, -d] : [X0 - d, y, a];
  const plane = (c, d) => c === 'frente' ? -d : X0 - d;

  const front = [], side = [];
  for (let i = 0; i < 10; i++) front.push(0.7 + 3.03 * i);
  for (let i = 0; i < 4; i++) side.push(0.95 + 3.3 * i);

  function skin(c, s, e, bays) {
    box(c, s, e, G1, U0, -0.3, 0, 'concreto', W);
    box(c, s, e, U1, H, -0.3, 0, 'concreto', W);
    const piers = [];
    let a = s;
    for (const b of bays) { piers.push([a, b]); a = b + BW; }
    piers.push([a, e]);
    for (const q of piers) {
      box(c, q[0], q[1], 0, G1, -0.3, 0, 'concreto', W);
      box(c, q[0], q[1], U0, U1, -0.3, 0, 'concreto', W);
      box(c, q[0], q[1], 0, 0.28, 0, 0.05, 'concreto', 0x77797a);
    }
    for (const b of bays) box(c, b, b + BW, 0, G0, -0.3, -0.04, 'liso', DK);
    // Horizontal ashlar joints
    for (let k = 1; k < 21; k++) {
      const y = 0.28 + k * 0.43;
      if (y > 9.0) break;
      const open = (y > G0 && y < G1 + 0.03) || (y > U0 - 0.03 && y < U1 + 0.03);
      if (open) for (const q of piers) pano(c, q[0], q[1], y - 0.02, y + 0.02, plane(c, 0.012), 'liso', J);
      else pano(c, s, e, y - 0.02, y + 0.02, plane(c, 0.012), 'liso', J);
    }
    // String courses
    box(c, s, e, 3.93, 4.07, 0, 0.07, 'concreto', W2);
    box(c, s, e, 4.88, 5.03, 0, 0.08, 'concreto', W2);
    box(c, s, e, 8.3, 8.45, 0, 0.08, 'concreto', W2);
  }
  skin('frente', X0, X1, front);
  skin('izq', 0.3, 13.9, side);

  // Parapets and copings
  caja(X1 - 0.3, X1, 8.8, H - 0.12, 0.3, 13.9, 'concreto', W);
  caja(X0 + 0.3, X1 - 0.3, 8.8, H - 0.12, 13.6, 13.9, 'concreto', W);
  caja(0.03, 30.57, H - 0.15, H + 0.02, -0.12, 0.36, 'concreto', W2);
  caja(0.03, 0.5, H - 0.15, H + 0.02, 0.36, 13.98, 'concreto', W2);
  caja(30.1, 30.57, H - 0.15, H + 0.02, 0.36, 13.98, 'concreto', W2);
  caja(0.5, 30.1, H - 0.15, H + 0.02, 13.55, 13.98, 'concreto', W2);

  function lattice(c, a0, a1, y0, y1, nx, ny, col) {
    rejilla(a0, a1, y0, y1, nx, ny, (p0, p1, q0, q1) => {
      const m = (p0 + p1) / 2, n = (q0 + q1) / 2, r = (p1 - p0) * 0.36, t = (q1 - q0) * 0.36;
      cuad(P(c, m - r, n, -0.25), P(c, m, n - t, -0.25), P(c, m + r, n, -0.25), P(c, m, n + t, -0.25), 'liso', col);
    }, { margenX: 0, margenY: 0 });
  }

  // Main facade windows
  front.forEach((b, i) => {
    const e = b + BW;
    if (i === 1) {
      // Entrance: double door with transom
      ventana('frente', b, e, G0, 2.85, 0.28, { vidrio: 0x2b2522, marco: 0x191919, grosor: 0.1, nx: 2 });
      ventana('frente', b, e, 2.85, G1, 0.28, { vidrio: 0x2b2a29, marco: 0x191919, grosor: 0.08 });
      caja(b - 0.1, e + 0.1, 0, 0.14, -0.4, 0, 'concreto', 0x8a8a87);
    } else {
      ventana('frente', b, e, G0, G1, 0.28, {
        vidrio: i < 5 ? 0x384145 : 0x1d2326, marco: 0x202224, grosor: 0.07, nx: i < 5 ? 1 : 2
      });
    }
    if (i === 1) return;
    const pattern = i === 0 || i === 3;
    ventana('frente', b, e, U0, U1, 0.28, {
      vidrio: pattern ? 0x2c2426 : (i < 5 ? 0x767d80 : 0x252b2f),
      marco: 0x2a2a2b, grosor: 0.07, nx: pattern ? 1 : 2
    });
    if (pattern) lattice('frente', b + 0.1, e - 0.1, U0 + 0.1, U1 - 0.1, 8, 9, 0x6b4e4c);
    if (i >= 5) {
      // Dark awnings on the right half
      const a0 = b - 0.05, a1 = e + 0.05;
      inclinado(a0, a1, 6.95, -0.65, 7.55, -0.01, 'liso', 0x25272a);
      pano('frente', a0, a1, 6.78, 6.95, -0.65, 'liso', 0x1c1e20);
      for (const x of [a0, a1])
        cuad([x, 6.78, -0.01], [x, 6.78, -0.65], [x, 6.95, -0.65], [x, 7.55, -0.01], 'liso', 0x202225);
    }
  });

  // Arched, recessed window of bay 2
  const ab = front[1], ac = ab + BW / 2, R = BW / 2, spring = U1 - R;
  pano('frente', ab, ab + BW, U0, U1, 0.28, 'vidrio', 0x595a5a);
  lattice('frente', ab + 0.04, ab + BW - 0.04, U0 + 0.05, U1, 9, 10, 0x8b8782);
  const N = 16;
  for (let k = 0; k < N; k++) {
    const t0 = Math.PI * (1 - k / N), t1 = Math.PI * (1 - (k + 1) / N);
    const xa = ac + R * Math.cos(t0), ya = spring + R * Math.sin(t0);
    const xb = ac + R * Math.cos(t1), yb = spring + R * Math.sin(t1);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, U1 + 0.02, 0], [xa, U1 + 0.02, 0], 'concreto', W);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.29], [xa, ya, 0.29], 'concreto', 0xc4c4c0);
    // Thin raised archivolt
    const r2 = R + 0.1;
    cuad([xa, ya, -0.025], [xb, yb, -0.025],
      [ac + r2 * Math.cos(t1), spring + r2 * Math.sin(t1), -0.025],
      [ac + r2 * Math.cos(t0), spring + r2 * Math.sin(t0), -0.025], 'liso', W2);
  }
  caja(ab, ab + BW, U0, U0 + 0.1, -0.06, 0.29, 'concreto', W2);

  // Flared semi-elliptical drum above the arch
  const rings = [
    [7.55, 1.5, 0.05], [7.75, 1.58, 0.32], [8.0, 1.76, 0.68], [8.25, 2.0, 1.0],
    [8.5, 2.18, 1.22], [9.15, 2.2, 1.25], [9.2, 2.35, 1.4], [9.5, 2.35, 1.4]
  ];
  const M = 20;
  const E = (r, k) => {
    const t = Math.PI * (1 - k / M);
    return [ac + r[1] * Math.cos(t), r[0], -r[2] * Math.sin(t)];
  };
  for (let j = 0; j < rings.length - 1; j++)
    for (let k = 0; k < M; k++)
      cuad(E(rings[j], k), E(rings[j], k + 1), E(rings[j + 1], k + 1), E(rings[j + 1], k),
        'concreto', j > 4 ? W2 : W);
  const top = rings[rings.length - 1];
  for (let k = 0; k < M; k++) {
    const p = E(top, k), q = E(top, k + 1);
    cuad(p, q, [q[0], 9.5, 0.1], [p[0], 9.5, 0.1], 'concreto', W2);
  }
  caja(ac - 2.35, ac + 2.35, H, 9.5, 0, 0.36, 'concreto', W2);

  // Signs and sun logo
  const ink = 0x4b433c;
  aviso('frente', 0.95, 2.65, 4.17, 4.8, -0.03, 'IRAB', { fondo: W, tinta: ink });
  aviso('frente', 7.0, 8.6, 4.17, 4.8, -0.03, 'ART', { fondo: W, tinta: ink });
  aviso('izq', 1.2, 2.9, 4.17, 4.8, X0 - 0.03, 'IRAB', { fondo: W, tinta: ink });
  const sy = 4.47;
  caja(ac - 0.13, ac + 0.13, sy - 0.13, sy + 0.13, -0.07, 0, 'metal', ink);
  for (let k = 0; k < 16; k++) {
    const t = k * Math.PI / 8, c = Math.cos(t), s = Math.sin(t), w = 0.045;
    const pt = (r, o) => [ac + r * c - o * s, sy + r * s + o * c, -0.05];
    cuad(pt(0.1, -0.02), pt(0.28, -w), pt(0.4, 0), pt(0.28, w), 'metal', ink);
  }

  // Left side windows
  side.forEach((b, i) => {
    const e = b + BW, p = X0 + 0.28;
    ventana('izq', b, e, G0, G1, p, { vidrio: 0x343d41, marco: 0x202224, nx: i === 0 ? 1 : 2 });
    const pattern = i === 1;
    ventana('izq', b, e, U0, U1, p, {
      vidrio: pattern ? 0x2c2426 : 0x6c7477, marco: 0x2a2a2b, nx: pattern ? 1 : 2
    });
    if (pattern) lattice('izq', b + 0.1, e - 0.1, U0 + 0.1, U1 - 0.1, 8, 9, 0x6b4e4c);
  });

  // Right party wall: blank with joints
  for (let k = 1; k < 21; k++) {
    const y = 0.28 + k * 0.43;
    pano('der', 0, 13.9, y - 0.02, y + 0.02, X1 + 0.012, 'liso', J);
  }

  // Back: plain service facade
  for (let i = 0; i < 8; i++) {
    const a = 1.8 + i * 3.6;
    ventana('fondo', a, a + 1.7, 5.4, 7.1, 13.9, { vidrio: 0x3b4448, marco: 0x55585a, nx: 2 });
    if (i !== 3) ventana('fondo', a, a + 1.7, 1.6, 3.2, 13.9, { vidrio: 0x343c40, marco: 0x55585a, nx: 2 });
  }
  caja(12.6, 14.3, 0, 2.5, 13.9, 13.96, 'metal', 0x55585a);

  // Set-back tan volumes on the roof
  caja(2.2, 10.2, 8.8, 10.4, 7.8, 13.5, 'ladrillo', TAN);
  caja(2.1, 10.2, 10.4, 10.52, 7.7, 13.55, 'concreto', TAN2);
  caja(10.2, 29.2, 8.8, 11.5, 7.5, 13.5, 'ladrillo', TAN);
  caja(10.1, 29.3, 11.5, 11.65, 7.4, 13.55, 'concreto', TAN2);
  techo(10.3, 29.1, 7.6, 13.4, 11.67, 'concreto', 0x8f8778);
  caja(18.2, 21.4, 11.65, 13.4, 8.3, 12.2, 'ladrillo', TAN);
  caja(18.1, 21.5, 13.4, 13.5, 8.2, 12.3, 'concreto', TAN2);
  for (let i = 0; i < 5; i++) {
    const a = 11.2 + i * 3.6;
    ventana('frente', a, a + 1.9, 9.6, 11.0, 7.5, { vidrio: 0x39454b, marco: 0x4a4a48, nx: 2 });
  }
  ventana('der', 9.2, 11.2, 9.8, 11.0, 29.2, { vidrio: 0x39454b, marco: 0x4a4a48, nx: 2 });
  baranda('frente', 23.2, 28.9, 11.65, 7.6, { alto: 0.9, color: 0x6d7478, vidrio: 0x9fb4bd });
  baranda('der', 7.6, 13.2, 11.65, 28.9, { alto: 0.9, color: 0x6d7478, vidrio: 0x9fb4bd });

  // Roof plant
  caja(5.0, 6.6, 8.8, 9.7, 4.2, 5.4, 'metal', 0x9a9c9b);
  caja(24.5, 26.0, 8.8, 9.6, 4.0, 5.2, 'metal', 0x9a9c9b);
}
