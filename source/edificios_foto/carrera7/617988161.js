export const medidas = { ancho: 38.5, fondo: 27.4, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeceae6, BANDA = 0xf6f4f0, NEGRO = 0x23252a, MARCO = 0xf2f1ec;
  const VID = 0x7d929c, VIDOSC = 0x3a454c, HIERRO = 0x1d2428, ALERO = 0x37302d;
  const T = 4.2;      // top of the stone retaining wall / garden level
  const EAVE = 10.5;  // eaves height
  const BELT = 7.9;

  const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };

  // box attached to a wall plane, projecting outwards by d
  const bx = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // casement window with dark shutters and a sill
  const vent = (cara, c, y0, y1, p, w, sw) => {
    ventana(cara, c - w / 2, c + w / 2, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07, nx: 4, ny: 3 });
    bx(cara, c - 0.07, c + 0.07, y0, y1, p, 0.09, 'liso', MARCO);
    bx(cara, c - w / 2 - 0.08, c + w / 2 + 0.08, y0 - 0.1, y0, p, 0.12, 'liso', BANDA);
    if (sw > 0) {
      bx(cara, c - w / 2 - sw - 0.04, c - w / 2 - 0.04, y0 - 0.05, y1 + 0.07, p, 0.08, 'liso', NEGRO);
      bx(cara, c + w / 2 + 0.04, c + w / 2 + sw + 0.04, y0 - 0.05, y1 + 0.07, p, 0.08, 'liso', NEGRO);
    }
  };

  // ---------- RETAINING WALL AND GARDEN PODIUM ----------
  caja(0, 38.5, 0, T, 0.03, 8.5, 'concreto', 0x5d564c);
  techo(0.4, 38.1, 0.45, 8.4, T + 0.02, 'liso', 0x5f7044);
  caja(0, 38.5, 0, 0.24, -0.07, 0.03, 'concreto', 0x6b675e);
  caja(0, 38.5, T, T + 0.1, 0, 0.42, 'concreto', 0x59554d);

  const PIEDRA = [0x9b8f7b, 0xa79a82, 0x8b8272, 0xb0a184, 0x948a7c, 0xa08d6b, 0x857d71, 0xb3a27d, 0x9d9280, 0xa9844f, 0x8f8779, 0x9a6a3c];
  const piedras = (L, nx, ny, punto, sem) => {
    const y0 = 0.24, H = T - 0.24;
    const V = (i, j) => {
      const jx = (i === 0 || i === nx) ? 0 : (hash(i + sem, j) - 0.5) * 0.55;
      const jy = (j === 0 || j === ny) ? 0 : (hash(i + sem + 50, j + 17) - 0.5) * 0.6;
      return [(i + jx) / nx * L, y0 + (j + jy) / ny * H];
    };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
      const cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const r = q.map(v => punto(cx + (v[0] - cx) * 0.92, cy + (v[1] - cy) * 0.92));
      let k = Math.floor(hash(i + sem + 9, j + 71) * PIEDRA.length);
      if (j >= ny - 2 && k > 8) k = 6;
      cuad(r[0], r[1], r[2], r[3], 'concreto', PIEDRA[k]);
    }
  };
  piedras(38.5, 80, 10, (u, y) => [u, y, 0.01], 0);
  piedras(8.4, 15, 9, (u, y) => [0.0, y, 0.06 + u], 200);
  piedras(8.4, 15, 9, (u, y) => [38.5, y, 0.06 + u], 400);

  // iron fence with outward-leaning spikes
  const F = T + 0.1;
  baranda('frente', 0.1, 38.4, F, 0.22, { alto: 1.2, color: HIERRO, cada: 0.3 });
  baranda('izq', 0.22, 8.4, F, 0.12, { alto: 1.2, color: HIERRO, cada: 0.35 });
  baranda('der', 0.22, 8.4, F, 38.38, { alto: 1.2, color: HIERRO, cada: 0.35 });
  for (let i = 0; i <= 12; i++) {
    const x = 0.1 + i * 3.185;
    caja(x - 0.04, x + 0.04, F - 0.1, F + 1.25, 0.18, 0.28, 'metal', HIERRO);
  }
  for (let i = 0; i < 127; i++) {
    const x = 0.25 + i * 0.3;
    cuad([x - 0.018, F + 1.15, 0.22], [x + 0.018, F + 1.15, 0.22], [x + 0.018, F + 1.45, -0.04], [x - 0.018, F + 1.45, -0.04], 'metal', HIERRO);
  }

  // ---------- MASSING ----------
  const WX0 = 3.0, WX1 = 10.2, WZ = 3.5;      // left wing
  const MX1 = 22.7, MZ = 3.6;                 // arcaded middle with roof terrace
  const BX0 = 0.9, BX1 = 34.0, BZ0 = 8.0, BZ1 = 16.2; // long main body
  caja(WX0, WX1, 0, EAVE, WZ, 8.2, 'liso', BLANCO);
  caja(BX0, BX1, 0, EAVE, BZ0, BZ1, 'liso', BLANCO);
  caja(WX0, WX1, 0, EAVE, 16.0, 26.6, 'liso', BLANCO);
  caja(WX1 - 0.1, MX1, 0, 8.0, MZ + 0.32, 8.2, 'liso', BLANCO);
  techo(WX1, MX1 - 0.25, MZ + 0.32, BZ0, 8.02, 'concreto', 0x9a6a50);

  // belt courses
  const belt = (cara, a0, a1, p) => bx(cara, a0, a1, BELT, BELT + 0.17, p, 0.07, 'liso', BANDA);
  belt('frente', WX0 - 0.07, WX1, WZ);
  belt('izq', WZ, BZ0, WX0);
  belt('frente', BX0 - 0.07, WX0, BZ0);
  belt('izq', BZ0, BZ1, BX0);
  belt('frente', MX1, BX1 + 0.07, BZ0);
  belt('der', BZ0, BZ1, BX1);
  belt('fondo', WX1, BX1 + 0.07, BZ1);
  belt('fondo', BX0 - 0.07, WX0, BZ1);
  belt('izq', BZ1, 26.6, WX0);
  belt('der', BZ1, 26.6, WX1);
  belt('fondo', WX0 - 0.07, WX1 + 0.07, 26.6);

  // ---------- ARCADED MIDDLE: recessed arched windows ----------
  const R = 1.15, SP = 5.6, ATOP = 6.95, GZ = MZ + 0.3;
  const arcos = [12.9, 16.0, 19.1];
  let px = WX1;
  for (const c of arcos) {
    caja(px, c - R, T, ATOP, MZ, MZ + 0.34, 'liso', BLANCO);
    px = c + R;
  }
  caja(px, MX1, T, ATOP, MZ, MZ + 0.34, 'liso', BLANCO);
  caja(WX1, MX1, ATOP, 8.3, MZ, MZ + 0.34, 'liso', BLANCO);
  caja(WX1, MX1 + 0.1, 8.24, 8.4, MZ - 0.13, MZ + 0.36, 'liso', BANDA);
  caja(MX1 - 0.25, MX1, 7.9, 8.3, MZ + 0.3, BZ0, 'liso', BLANCO);
  caja(MX1 - 0.3, MX1 + 0.1, 8.24, 8.4, MZ + 0.36, BZ0, 'liso', BANDA);

  const N = 14;
  for (const c of arcos) {
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const xa = c + R * Math.cos(t0), xb = c + R * Math.cos(t1);
      const ya = SP + R * Math.sin(t0), yb = SP + R * Math.sin(t1);
      // wall above the arch, and its reveal
      cuad([xa, ya, MZ], [xb, yb, MZ], [xb, ATOP, MZ], [xa, ATOP, MZ], 'liso', BLANCO);
      cuad([xa, ya, MZ], [xb, yb, MZ], [xb, yb, GZ + 0.02], [xa, ya, GZ + 0.02], 'liso', 0xd6d2c8);
      // glass
      cuad([xa, T + 0.1, GZ], [xb, T + 0.1, GZ], [xb, yb, GZ], [xa, ya, GZ], 'vidrio', VIDOSC);
      // dark frame and raised plaster moulding
      const anillo = (r0, r1, z, m, col) => cuad(
        [c + r0 * Math.cos(t0), SP + r0 * Math.sin(t0), z], [c + r0 * Math.cos(t1), SP + r0 * Math.sin(t1), z],
        [c + r1 * Math.cos(t1), SP + r1 * Math.sin(t1), z], [c + r1 * Math.cos(t0), SP + r1 * Math.sin(t0), z], m, col);
      anillo(R - 0.12, R, GZ - 0.05, 'metal', NEGRO);
      anillo(R, R + 0.13, MZ - 0.03, 'liso', 0xd9d4c8);
    }
    caja(c - R, c - R + 0.12, T, SP, GZ - 0.05, GZ + 0.02, 'metal', NEGRO);
    caja(c + R - 0.12, c + R, T, SP, GZ - 0.05, GZ + 0.02, 'metal', NEGRO);
    caja(c - R, c + R, SP - 0.05, SP + 0.05, GZ - 0.06, GZ + 0.02, 'metal', NEGRO);
    caja(c - R, c + R, T, T + 0.16, GZ - 0.05, GZ + 0.02, 'metal', NEGRO);
    for (const f of [-0.55, 0, 0.55]) {
      const h = Math.sqrt(R * R - f * f) - 0.04;
      caja(c + f - 0.035, c + f + 0.035, T, SP + h, GZ - 0.05, GZ + 0.02, 'metal', NEGRO);
    }
  }

  // planters on the parapet
  for (const [a, b] of [[10.9, 12.4], [13.2, 14.9], [15.9, 17.6], [18.6, 20.4], [21.1, 22.6]]) {
    caja(a, b, 8.4, 8.68, MZ - 0.1, MZ + 0.32, 'liso', 0x2c3134);
    for (let k = 0; k < 3; k++) {
      const x = a + (b - a) * (k + 0.5) / 3;
      caja(x - 0.17, x + 0.17, 8.68, 8.92, MZ - 0.03, MZ + 0.25, 'liso', 0x55664a);
      caja(x - 0.1, x + 0.1, 8.92, 9.02, MZ + 0.02, MZ + 0.2, 'liso', 0x66785a);
    }
  }
  // small yellow security plate
  caja(21.75, 22.2, 6.55, 6.8, MZ - 0.03, MZ, 'liso', 0xd8bd2c);

  // ---------- WINDOWS ----------
  // left wing, front
  vent('frente', 6.9, 8.18, 9.75, WZ, 1.45, 0.85);
  ventana('frente', 5.1, 7.1, 4.6, 6.1, WZ, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  // wrought-iron grille with ornamental crest
  const gz = WZ - 0.22;
  for (let i = 0; i <= 12; i++) {
    const x = 4.95 + i * 2.3 / 12;
    caja(x - 0.014, x + 0.014, 4.45, 6.3, gz, gz + 0.03, 'metal', HIERRO);
  }
  for (const y of [4.45, 5.3, 6.1, 6.28])
    caja(4.8, 7.4, y, y + 0.04, gz - 0.01, gz + 0.04, 'metal', HIERRO);
  for (const x of [4.95, 7.25]) for (const y of [4.45, 6.1])
    caja(x - 0.02, x + 0.02, y, y + 0.04, gz, WZ, 'metal', HIERRO);
  const cresta = [[4.8, 6.3], [4.95, 6.48], [5.25, 6.38], [5.55, 6.42], [5.8, 6.6], [6.1, 6.78], [6.4, 6.6], [6.65, 6.42], [6.95, 6.38], [7.25, 6.48], [7.4, 6.3]];
  for (let i = 0; i < cresta.length - 1; i++) {
    const a = cresta[i], b = cresta[i + 1];
    cuad([a[0], a[1] - 0.025, gz], [b[0], b[1] - 0.025, gz], [b[0], b[1] + 0.025, gz], [a[0], a[1] + 0.025, gz], 'metal', HIERRO);
  }
  for (const [x, h] of [[4.95, 6.6], [5.55, 6.52], [6.1, 6.95], [6.65, 6.52], [7.25, 6.6]])
    caja(x - 0.018, x + 0.018, 6.28, h, gz, gz + 0.03, 'metal', HIERRO);

  // left wing, sides
  vent('izq', 5.7, 8.18, 9.75, WX0, 1.3, 0.75);
  vent('izq', 5.7, 4.9, 6.5, WX0, 1.3, 0);
  vent('der', 5.8, 8.25, 9.75, WX1, 1.1, 0.6);

  // set-back volume at far left with diamond grille
  ventana('frente', 1.45, 2.25, 8.4, 9.8, BZ0, { vidrio: VID, marco: MARCO, nx: 2, ny: 3 });
  const dz = BZ0 - 0.09;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
    const x0 = 1.4 + i * 0.45, x1 = x0 + 0.45, y0 = 8.3 + j * 0.4, y1 = y0 + 0.4;
    cuad([x0, y0, dz], [x0 + 0.03, y0, dz], [x1, y1, dz], [x1 - 0.03, y1, dz], 'metal', HIERRO);
    cuad([x1 - 0.03, y0, dz], [x1, y0, dz], [x0 + 0.03, y1, dz], [x0, y1, dz], 'metal', HIERRO);
  }

  // right part of the main body, front
  vent('frente', 24.45, 8.2, 9.75, BZ0, 1.45, 0.8);
  for (let i = 0; i <= 8; i++) {
    const x = 23.8 + i * 1.3 / 8;
    caja(x - 0.012, x + 0.012, 8.2, 9.75, BZ0 - 0.14, BZ0 - 0.11, 'metal', 0xd8d8d4);
  }
  for (const y of [8.25, 9.0, 9.68]) caja(23.74, 25.16, y, y + 0.03, BZ0 - 0.14, BZ0, 'metal', 0xd8d8d4);
  vent('frente', 28.9, 8.2, 9.75, BZ0, 1.4, 0.8);
  vent('frente', 24.45, 4.95, 6.7, BZ0, 1.5, 0);
  vent('frente', 28.9, 4.95, 6.7, BZ0, 1.5, 0);
  vent('frente', 32.0, 4.95, 6.7, BZ0, 1.1, 0);

  // doors opening onto the roof terrace
  for (const c of [12.9, 16.4, 19.9]) vent('frente', c, 8.14, 10.05, BZ0, 1.4, 0.65);

  // right side
  for (const c of [10.1, 14.0]) {
    vent('der', c, 8.2, 9.75, BX1, 1.3, 0.75);
    vent('der', c, 4.95, 6.7, BX1, 1.3, 0);
  }
  // left side of main body and rear wing
  vent('izq', 12.1, 8.2, 9.75, BX0, 1.3, 0.75);
  vent('izq', 12.1, 4.95, 6.7, BX0, 1.3, 0);
  for (const c of [18.8, 23.2]) {
    vent('izq', c, 8.2, 9.75, WX0, 1.3, 0.75);
    vent('izq', c, 4.95, 6.7, WX0, 1.3, 0);
    vent('der', c, 8.2, 9.75, WX1, 1.3, 0.75);
    vent('der', c, 4.95, 6.7, WX1, 1.3, 0);
  }
  // back
  for (const c of [13.2, 17.6, 22.0, 26.4, 30.8]) {
    vent('fondo', c, 8.2, 9.75, BZ1, 1.4, 0.8);
    vent('fondo', c, 4.7, 6.8, BZ1, 1.6, 0);
  }
  vent('fondo', 6.6, 8.2, 9.75, 26.6, 1.4, 0.8);
  vent('fondo', 6.6, 4.95, 6.7, 26.6, 1.4, 0);

  // ---------- TILED HIP ROOFS ----------
  const TEJA_A = 0x8a5140, TEJA_B = 0x6d4034;
  const PEND = 0.4;
  const cubierta = (x0, x1, z0, z1, y) => {
    const W = x1 - x0, D = z1 - z0, h = Math.min(W, D) / 2;
    caja(x0 + 0.03, x1 - 0.03, y - 0.13, y - 0.005, z0 + 0.03, z1 - 0.03, 'liso', ALERO);
    const lados = [
      [W, (u, d, e) => [x0 + u, y + d * PEND + e, z0 + d]],
      [W, (u, d, e) => [x0 + u, y + d * PEND + e, z1 - d]],
      [D, (u, d, e) => [x0 + d, y + d * PEND + e, z0 + u]],
      [D, (u, d, e) => [x1 - d, y + d * PEND + e, z0 + u]]
    ];
    for (const [L, P] of lados) {
      if (L > 2 * h + 0.05) cuad(P(0, 0, 0), P(L, 0, 0), P(L - h, h, 0), P(h, h, 0), 'liso', TEJA_B);
      else cuad(P(L / 2, 0, 0), P(L, 0, 0), P(L / 2, h, 0), P(0, 0, 0), 'liso', TEJA_B);
      const n = Math.round(L / 0.42), prof = u => Math.max(0.05, Math.min(u, L - u, h));
      for (let i = 0; i < n; i++) {
        const a = L * i / n, b = L * (i + 1) / n, m = (a + b) / 2;
        cuad(P(a, 0, 0.005), P(m, 0, 0.09), P(m, prof(m), 0.09), P(a, prof(a), 0.005), 'liso', TEJA_A);
        cuad(P(m, 0, 0.09), P(b, 0, 0.005), P(b, prof(b), 0.005), P(m, prof(m), 0.09), 'liso', TEJA_B);
      }
    }
    const yr = y + h * PEND;
    if (W > D) caja(x0 + h, x1 - h, yr - 0.08, yr + 0.12, z0 + h - 0.12, z0 + h + 0.12, 'liso', TEJA_B);
    else caja(x0 + h - 0.12, x0 + h + 0.12, yr - 0.08, yr + 0.12, z0 + h, z1 - h, 'liso', TEJA_B);
  };
  cubierta(0.3, 34.7, 7.4, 16.8, EAVE);
  cubierta(2.4, 10.8, 2.8, 27.2, EAVE);

  // dark gutters along the visible eaves
  caja(2.36, 10.84, EAVE - 0.12, EAVE + 0.03, 2.74, 2.84, 'metal', 0x2a2828);
  caja(10.8, 34.74, EAVE - 0.12, EAVE + 0.03, 7.34, 7.44, 'metal', 0x2a2828);
  caja(34.66, 34.76, EAVE - 0.12, EAVE + 0.03, 7.4, 16.8, 'metal', 0x2a2828);
  caja(2.34, 2.44, EAVE - 0.12, EAVE + 0.03, 2.8, 7.4, 'metal', 0x2a2828);

  // rafter tails under the eaves
  const cola = 0x4a3a33, r0 = EAVE - 0.24, r1 = EAVE - 0.12;
  for (let x = 3.1; x < 10.2; x += 0.6) caja(x, x + 0.09, r0, r1, 2.9, WZ, 'liso', cola);
  for (let x = 11.0; x < 34; x += 0.6) caja(x, x + 0.09, r0, r1, 7.5, BZ0, 'liso', cola);
  for (let z = 8.2; z < 16.2; z += 0.6) caja(BX1, 34.6, r0, r1, z, z + 0.09, 'liso', cola);
  for (let z = 3.7; z < 8; z += 0.6) {
    caja(2.5, WX0, r0, r1, z, z + 0.09, 'liso', cola);
    caja(WX1, 10.7, r0, r1, z, z + 0.09, 'liso', cola);
  }

  // ---------- DOWNPIPES ----------
  const bajante = (x, zp, ze, yb) => {
    caja(x - 0.08, x + 0.08, yb, 9.75, zp - 0.15, zp, 'metal', NEGRO);
    cuad([x - 0.08, 9.7, zp - 0.15], [x + 0.08, 9.7, zp - 0.15], [x + 0.08, EAVE - 0.1, ze], [x - 0.08, EAVE - 0.1, ze], 'metal', NEGRO);
    cuad([x - 0.08, 9.75, zp], [x - 0.08, 9.7, zp - 0.15], [x - 0.08, EAVE - 0.1, ze], [x - 0.08, EAVE - 0.1, ze + 0.15], 'metal', NEGRO);
    cuad([x + 0.08, 9.75, zp], [x + 0.08, 9.7, zp - 0.15], [x + 0.08, EAVE - 0.1, ze], [x + 0.08, EAVE - 0.1, ze + 0.15], 'metal', NEGRO);
  };
  bajante(10.08, WZ, 2.82, T);
  bajante(22.88, BZ0, 7.42, T);
  bajante(33.3, BZ0, 7.42, T);
  // short dark pipes on the arcaded wall
  caja(10.32, 10.46, T, 6.95, MZ - 0.12, MZ, 'metal', NEGRO);
  caja(22.35, 22.52, T, 7.1, MZ - 0.12, MZ, 'metal', NEGRO);

  // ---------- CHIMNEYS ----------
  const chimenea = (x, z) => {
    caja(x - 0.42, x + 0.42, EAVE, 12.95, z - 0.35, z + 0.35, 'liso', BLANCO);
    caja(x - 0.5, x + 0.5, 12.85, 12.97, z - 0.43, z + 0.43, 'liso', BANDA);
    for (const s of [-1, 1])
      caja(x + s * 0.32 - 0.08, x + s * 0.32 + 0.08, 12.97, 13.25, z - 0.3, z + 0.3, 'liso', BLANCO);
    caja(x - 0.24, x + 0.24, 12.97, 13.22, z - 0.1, z + 0.1, 'liso', 0x2b2725);
    const y0 = 13.24, y1 = 13.58;
    cuad([x - 0.52, y0, z - 0.42], [x, y1, z - 0.42], [x, y1, z + 0.42], [x - 0.52, y0, z + 0.42], 'liso', TEJA_A);
    cuad([x + 0.52, y0, z - 0.42], [x, y1, z - 0.42], [x, y1, z + 0.42], [x + 0.52, y0, z + 0.42], 'liso', TEJA_B);
    caja(x - 0.42, x + 0.42, 13.22, 13.3, z - 0.36, z + 0.36, 'liso', TEJA_B);
  };
  chimenea(12.0, 11.2);
  chimenea(26.2, 11.6);
}
