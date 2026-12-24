export const medidas = { ancho: 12.2, fondo: 16.5, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x36373c, OSC = 0x232428, JUNTA = 0x1b1c1f, ALU = 0xbfc3c4;
  const VID = 0x7f8c93, PERS = 0xa9adab, VOSC = 0x465157, BLANCO = 0xe4e4e0;
  const F = 2.4, FI = 2.7, X = 9.3, XI = 9.0, B = 16.35, H = 8.6;

  // ---------- Main volumes ----------
  caja(0, XI, 0, 8.35, FI, B, 'liso', NEGRO);
  techo(0.2, XI, FI, B - 0.2, 8.37, 'concreto', 0x77777a);
  caja(0, 0.2, 8.3, H, FI, B, 'liso', NEGRO);
  caja(0.2, XI, 8.3, H, B - 0.2, B, 'liso', NEGRO);

  // Facade skin with real openings, on the front and on the right side
  const bloque = (cara, a0, a1, y0, y1) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, F, FI, 'liso', NEGRO);
    else caja(XI, X, y0, y1, a0, a1, 'liso', NEGRO);
  };
  const vano = (cara, w, y0, y1, vid) => {
    const p = cara === 'frente' ? FI : XI;
    const a = w[0], b = w[1];
    ventana(cara, a, b, y0, y1, p, {vidrio: vid, marco: ALU, grosor: 0.06, saliente: 0.06});
    for (const f of w[2]) {
      const m = a + (b - a) * f;
      if (cara === 'frente') caja(m - 0.025, m + 0.025, y0, y1, FI - 0.06, FI + 0.02, 'metal', ALU);
      else caja(XI - 0.02, XI + 0.06, y0, y1, m - 0.025, m + 0.025, 'metal', ALU);
    }
  };
  const piel = (cara, a0, a1, base, filas) => {
    let y = base;
    for (const f of filas) {
      bloque(cara, a0, a1, y, f.y0);
      let a = a0;
      for (const w of f.v) {
        bloque(cara, a, w[0], f.y0, f.y1);
        vano(cara, w, f.y0, f.y1, f.c);
        a = w[1];
      }
      bloque(cara, a, a1, f.y0, f.y1);
      y = f.y1;
    }
    bloque(cara, a0, a1, y, H);
  };
  piel('frente', 0, X, 3.0, [
    {y0: 4.3, y1: 5.8, c: PERS, v: [[0.55, 2.3, [0.12]], [2.75, 4.9, [0.12, 0.55, 0.82]]]},
    {y0: 7.25, y1: 8.15, c: VID, v: [[0.8, 3.3, [0.13, 0.5, 0.9]], [4.7, 7.9, [0.12, 0.5, 0.9]]]}
  ]);
  piel('der', FI, B, 3.05, [
    {y0: 4.35, y1: 5.8, c: PERS, v: [[3.7, 7.0, [0.15, 0.5, 0.68, 0.86]], [7.7, 8.8, [0.5]],
      [9.4, 13.0, [0.14, 0.32, 0.62, 0.86]], [14.0, 15.9, [0.3, 0.65]]]},
    {y0: 7.25, y1: 8.1, c: VID, v: [[3.8, 7.2, [0.14, 0.5, 0.84]], [7.9, 12.2, [0.1, 0.5, 0.9]],
      [12.6, 15.9, [0.16, 0.5, 0.67]]]}
  ]);

  // Joints between the cladding panels
  const jh = (c, a0, a1, y) => pano(c, a0, a1, y - 0.012, y + 0.012, c === 'frente' ? F - 0.012 : X + 0.012, 'liso', JUNTA);
  const jv = (c, a, y0, y1) => pano(c, a - 0.012, a + 0.012, y0, y1, c === 'frente' ? F - 0.012 : X + 0.012, 'liso', JUNTA);
  jh('frente', 0, X, 4.2); jh('frente', 4.95, X, 5.95); jh('frente', 0, X, 7.15);
  jv('frente', 7.95, 3.3, H); jv('frente', 5.0, 3.3, 7.15);
  for (const x of [0.9, 2.5, 3.4, 4.6]) jv('frente', x, 5.85, 7.2);
  jv('frente', 3.45, 7.2, H); jv('frente', 4.55, 7.2, H);
  jh('der', F, B, 4.25); jh('der', F, B, 5.9); jh('der', F, B, 7.15);
  for (const z of [3.6, 5.4, 7.35, 9.1, 10.9, 12.4, 14.2]) jv('der', z, 5.85, 7.2);
  for (const z of [3.6, 7.35, 9.1, 13.5]) jv('der', z, 3.1, 5.9);
  for (const z of [3.7, 7.55, 12.4]) jv('der', z, 7.15, H);
  // Slim metal coping
  caja(0, X, H - 0.03, H + 0.02, F - 0.02, F + 0.12, 'metal', 0x4a4b50);
  caja(X - 0.12, X + 0.02, H - 0.03, H + 0.02, F, B, 'metal', 0x4a4b50);

  // ---------- Extraction duct at the left end ----------
  caja(0.02, 0.4, 3.1, 8.1, F - 0.34, F + 0.02, 'metal', 0x9da2a5);
  for (const y of [4.3, 5.6, 6.9]) caja(0, 0.43, y, y + 0.06, F - 0.37, F + 0.02, 'metal', 0x858a8d);
  cuad([0.02, 8.1, F - 0.34], [0.4, 8.1, F - 0.34], [0.75, 8.65, F + 0.02], [0.02, 8.65, F + 0.02], 'metal', 0xa8adaf);
  caja(0.02, 0.8, H - 0.05, 8.75, F, 3.2, 'metal', 0x9da2a5);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5, cx = 0.41, cz = 2.8, r = 0.37;
    const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a), x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
    cuad([x0, 8.74, z0], [x1, 8.74, z1], [x1, 9.32, z1], [x0, 9.32, z0], 'metal', i % 2 ? 0xc6c9ca : 0xb6babb);
  }
  caja(0.13, 0.69, 9.28, 9.38, 2.52, 3.08, 'metal', 0xb9bdbe);

  // ---------- Bakery: glazed terrace in front ----------
  caja(0.04, 4.75, 0, 2.7, 0.1, F + 0.1, 'liso', OSC);
  caja(6.5, 9.42, 0, 2.7, 0.1, F + 0.1, 'liso', OSC);
  caja(4.7, 6.55, 0, 2.7, 1.1, FI + 0.05, 'liso', 0x1d1c1e);
  // Low walls
  caja(0, 4.72, 0, 0.95, 0.03, 0.15, 'liso', 0x2a2b30);
  caja(0, 4.72, 0, 0.09, 0.01, 0.15, 'liso', 0x7b4436);
  caja(6.5, 9.48, 0, 0.72, 0.03, 0.15, 'liso', 0x2a2b30);
  caja(9.38, 9.48, 0, 0.72, 0.03, F, 'liso', 0x2a2b30);
  pano('frente', 0.15, 0.5, 0.35, 0.75, 0.018, 'metal', 0xaaa79b);
  pano('frente', 1.0, 1.25, 0.35, 0.5, 0.018, 'metal', 0x77756f);
  pano('frente', 1.9, 2.15, 0.35, 0.5, 0.018, 'metal', 0x77756f);
  pano('frente', 3.12, 3.14, 0.1, 0.95, 0.018, 'liso', JUNTA);
  // Six panes on the left
  for (let i = 0; i < 6; i++) {
    const a = 0.08 + i * 0.77;
    ventana('frente', a, a + 0.72, 1.0, 2.6, 0.1, {vidrio: VOSC, marco: OSC, grosor: 0.05, saliente: 0.05});
    pano('frente', a + 0.05, a + 0.67, 2.48, 2.55, 0.04, 'liso', 0xc9cccb);
    if (i > 1) aviso('frente', a + 0.14, a + 0.58, 1.72, 1.98, 0.04, 'Monte Verde', {fondo: 0x465157, tinta: 0xdfe3e2});
  }
  const rot = ['Pan', 'Galletas', 'Tortas', 'Domicilios'];
  for (let i = 0; i < 4; i++) {
    const a = 0.08 + (i + 2) * 0.77;
    aviso('frente', a + 0.09, a + 0.63, 1.1, 1.25, 0.04, rot[i], {fondo: 0x465157, tinta: 0xdfe3e2});
  }
  // Three panes on the right
  for (let i = 0; i < 3; i++) {
    const a = 6.58 + i * 0.96;
    ventana('frente', a, a + 0.9, 0.75, 2.6, 0.1, {vidrio: 0x5d6a6e, marco: OSC, grosor: 0.05, saliente: 0.05});
    pano('frente', a + 0.05, a + 0.85, 2.44, 2.55, 0.04, 'liso', 0xd5d8d7);
    aviso('frente', a + 0.22, a + 0.72, 1.6, 1.9, 0.04, 'Monte Verde', {fondo: 0x5d6a6e, tinta: 0xe8ebea});
  }
  aviso('frente', 6.65, 6.87, 1.95, 2.12, 0.035, 'CERRADO', {fondo: 0x24489a, tinta: 0xffffff});
  aviso('frente', 6.65, 7.42, 0.95, 1.12, 0.04, 'Agenda tus pedidos', {fondo: 0x5d6a6e, tinta: 0xe8ebea});
  aviso('frente', 7.62, 8.38, 0.85, 1.0, 0.04, '@pasteleriamonteverde', {fondo: 0x5d6a6e, tinta: 0xe8ebea});
  // Glazed right side of the terrace
  for (let i = 0; i < 2; i++) {
    const z = 0.18 + i * 1.1;
    ventana('der', z, z + 1.04, 0.75, 2.6, 9.42, {vidrio: 0x5d6a6e, marco: OSC, grosor: 0.05, saliente: 0.05});
    aviso('der', z + 0.22, z + 0.82, 1.55, 1.85, 9.48, 'Monte Verde', {fondo: 0x5d6a6e, tinta: 0xe8ebea});
  }
  // Posts
  for (const x of [0, 4.68, 6.45, 9.36]) caja(x, x + 0.12, 0, 2.7, 0.02, 0.16, 'metal', 0x25262a);
  // Recessed entrance
  ventana('frente', 4.82, 5.55, 0.75, 2.55, 1.1, {vidrio: 0x30363a, marco: 0x18181a, grosor: 0.05, nx: 3, ny: 6});
  caja(5.58, 5.82, 0, 2.7, 1.0, 1.15, 'liso', 0xcfc6b2);
  aviso('frente', 5.62, 5.78, 1.7, 2.2, 0.98, 'MENU', {fondo: 0xe6e6e0, tinta: 0x24489a});
  ventana('frente', 5.86, 6.46, 0.03, 2.5, 1.1, {vidrio: 0x22282b, marco: 0x18181a, grosor: 0.05});
  // Dark fascia, soffit and corrugated roof
  caja(0, 9.5, 2.66, 2.92, 0, 0.16, 'liso', 0x2b2c31);
  caja(9.34, 9.5, 2.66, 2.92, 0.16, F, 'liso', 0x2b2c31);
  caja(0, 9.4, 2.66, 2.9, 0.16, F + 0.05, 'liso', 0x2b2c31);
  const n = 48, d = 9.5 / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? 0xd9d8d1 : 0xaaa9a3;
    inclinado(i * d, (i + 1) * d, 2.97, 0, 3.3, F, 'liso', c);
    pano('frente', i * d, (i + 1) * d, 2.9, 2.97, 0.005, 'liso', c);
  }
  cuad([9.49, 2.9, 0], [9.49, 2.9, F], [9.49, 3.3, F], [9.49, 2.97, 0], 'liso', 0xcfcec8);
  cuad([0.01, 2.9, 0], [0.01, 2.9, F], [0.01, 3.3, F], [0.01, 2.97, 0], 'liso', 0xcfcec8);
  // The three illuminated signs
  const letreros = [[2.9, 4.3, 'Panadería'], [4.75, 6.25, 'Pastelería'], [7.0, 8.6, 'Cafetería']];
  for (const [a, b, t] of letreros) {
    caja(a + 0.04, b - 0.04, 2.9, 3.4, 0.05, 0.17, 'liso', 0x17161a);
    caja(a, b, 2.94, 3.36, 0.05, 0.17, 'liso', 0x17161a);
    pano('frente', a + 0.03, b - 0.03, 2.96, 3.34, 0.04, 'liso', 0x9a5c8c);
    aviso('frente', a + 0.05, b - 0.05, 2.98, 3.32, 0.028, t, {fondo: 0x17161a, tinta: 0xf4f2f4});
  }

  // ---------- Right side, ground floor: dark slatted screen ----------
  pano('der', FI, 10.6, 0, 3.05, XI + 0.01, 'liso', 0x17171a);
  for (let i = 0; i < 25; i++) {
    const y = 0.12 + i * 0.116;
    caja(XI - 0.01, XI + 0.09, y, y + 0.06, FI, 10.6, 'metal', 0x303136);
  }
  for (const z of [2.72, 5.3, 7.9, 9.0, 10.45]) caja(XI - 0.01, XI + 0.12, 0, 3.05, z, z + 0.07, 'metal', 0x26272b);
  caja(XI, XI + 0.14, 1.4, 2.1, 9.6, 10.2, 'metal', 0x55575b);
  for (let i = 0; i < 3; i++) pano('der', 9.65, 10.15, 1.46 + i * 0.21, 1.6 + i * 0.21, XI + 0.15, 'metal', 0x85888b);
  caja(X - 0.02, X + 0.04, 3.2, 3.5, 2.75, 3.2, 'liso', 0x1d1d1f);
  aviso('der', 2.78, 3.17, 3.34, 3.48, X + 0.05, 'CALLE', {fondo: 0x1f7a45, tinta: 0xffffff});

  // ---------- SIMAKA shop projecting on the right side ----------
  const S = 11.7;
  caja(XI - 0.05, S, 0, 2.7, 10.65, B, 'liso', 0x2c2d31);
  const vitrina = (a, b) => {
    caja(S - 0.02, S + 0.06, 0, 0.68, a - 0.08, b + 0.08, 'liso', 0x3b3c42);
    caja(S - 0.02, S + 0.09, 0.68, 0.78, a - 0.08, b + 0.08, 'liso', BLANCO);
    caja(S - 0.02, S + 0.08, 0.78, 2.6, a - 0.08, a, 'liso', BLANCO);
    caja(S - 0.02, S + 0.08, 0.78, 2.6, b, b + 0.08, 'liso', BLANCO);
    ventana('der', a, b, 0.78, 2.6, S, {vidrio: 0x57646a, marco: 0x1c1c1e, grosor: 0.04, saliente: 0.05, nx: 2});
    const m = (a + b) / 2;
    aviso('der', a + 0.06, m - 0.05, 0.86, 1.14, S + 0.06, 'SIMAKA', {fondo: 0x1b1b1d, tinta: 0xf0f0ee});
    aviso('der', m + 0.05, b - 0.06, 0.86, 1.14, S + 0.06, 'Burger & Beer', {fondo: 0x1b1b1d, tinta: 0xf0f0ee});
  };
  vitrina(10.8, 12.45);
  vitrina(14.55, 16.2);
  ventana('der', 12.6, 13.25, 0.03, 2.6, S, {vidrio: 0x3d4548, marco: 0x1c1c1e, grosor: 0.05});
  ventana('der', 13.28, 14.4, 0.03, 2.6, S, {vidrio: 0x5b686c, marco: 0x141416, grosor: 0.08, saliente: 0.08});
  aviso('der', 13.5, 14.2, 1.45, 1.8, S + 0.09, 'SIMAKA', {fondo: 0x5b686c, tinta: 0xf4f4f2});
  aviso('der', 13.4, 13.7, 2.15, 2.38, S + 0.09, 'sold', {fondo: 0xb8323c, tinta: 0xffffff});
  // Side of the shop facing the main street
  ventana('frente', 10.0, 11.55, 0.78, 2.55, 10.65, {vidrio: 0x57646a, marco: BLANCO, grosor: 0.07, saliente: 0.04, nx: 2});
  // Awning: slope, valance and cheeks
  const T = 12.08, za = 10.62, zb = 16.36;
  cuad([T, 2.75, za], [T, 2.75, zb], [X - 0.02, 3.75, zb], [X - 0.02, 3.75, za], 'liso', 0x2e2f34);
  cuad([T, 2.7, za], [T, 2.7, zb], [S - 0.05, 2.7, zb], [S - 0.05, 2.7, za], 'liso', 0x26272b);
  caja(T - 0.05, T, 2.42, 2.77, za, zb, 'liso', 0x292a2f);
  for (const z of [za, zb]) cuad([T, 2.69, z], [X - 0.02, 2.69, z], [X - 0.02, 3.75, z], [T, 2.75, z], 'liso', 0x2a2b30);
  for (let i = 1; i < 5; i++) {
    const z = za + (zb - za) * i / 5;
    cuad([T, 2.76, z], [T, 2.76, z + 0.03], [X, 3.76, z + 0.03], [X, 3.76, z], 'liso', JUNTA);
  }
  aviso('der', 12.75, 14.25, 2.45, 2.74, T + 0.01, 'SIMAKA', {fondo: 0x292a2f, tinta: 0xf5f5f3});
  // Oval blade sign
  caja(X - 0.05, X + 0.3, 4.1, 4.16, 10.7, 10.76, 'metal', 0x222226);
  caja(X - 0.05, X + 0.3, 4.4, 4.46, 10.7, 10.76, 'metal', 0x222226);
  const ovalo = (rx, ry, z, col) => {
    const cx = 9.86, cy = 4.28, m = 8;
    for (let i = 0; i < m; i++) {
      const a = -Math.PI / 2 + Math.PI * (i + 0.12) / (m + 0.24), b = -Math.PI / 2 + Math.PI * (i + 1.12) / (m + 0.24);
      const wa = rx * Math.cos(a), wb = rx * Math.cos(b), ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - wa, ya, z], [cx + wa, ya, z], [cx + wb, yb, z], [cx - wb, yb, z], 'liso', col);
    }
  };
  ovalo(0.46, 0.66, 10.69, 0x1a1a1c);
  ovalo(0.42, 0.61, 10.675, 0xe9e9e6);
  ovalo(0.46, 0.66, 10.77, 0x1a1a1c);
  ovalo(0.42, 0.61, 10.785, 0xe9e9e6);
  aviso('frente', 9.55, 10.17, 4.12, 4.34, 10.66, 'SIMAKA', {fondo: 0x1a1a1c, tinta: 0xffffff});
  aviso('fondo', 9.55, 10.17, 4.12, 4.34, 10.8, 'SIMAKA', {fondo: 0x1a1a1c, tinta: 0xffffff});

  // ---------- Back facade (inferred) ----------
  for (const [y0, y1] of [[4.35, 5.7], [7.1, 8.0]]) {
    for (let i = 0; i < 3; i++) {
      const a = 0.9 + i * 2.8;
      ventana('fondo', a, a + 1.8, y0, y1, B, {vidrio: VID, marco: ALU, nx: 3});
    }
  }
  pano('fondo', 1.0, 2.0, 0, 2.2, B + 0.015, 'metal', 0x4b4c50);
  pano('fondo', 0, XI, 6.4, 6.43, B + 0.012, 'liso', JUNTA);
  pano('fondo', 0, XI, 3.2, 3.23, B + 0.012, 'liso', JUNTA);

  // ---------- Roof details ----------
  caja(3.2, 5.6, 8.3, 8.75, 8.5, 10.5, 'concreto', 0x8a8b8c);
  techo(3.3, 5.5, 8.6, 10.4, 8.77, 'vidrio', 0x7f9198);
}
