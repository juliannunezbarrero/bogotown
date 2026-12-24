export const medidas = { ancho: 8.1, fondo: 28.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, D = 28.1, H = 7.35, R = 1.15;
  const GRIS = 0xa6a9ab, LAMINA = 0x969c9e, AZUL = 0x3f5da6;
  const arco = x => { const t = (x - W / 2) / (W / 2); return H + R * (1 - t * t); };

  // Main volume: painted brick warehouse
  caja(0, W, 0, H, 0, D, 'ladrillo', GRIS);

  // Vaulted sheet roof with its front and back tympanums
  const N = 18, zF = -0.14;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ya = arco(a), yb = arco(b);
    cuad([a, ya, zF], [b, yb, zF], [b, yb, D], [a, ya, D], 'metal', i % 2 ? 0x9ca2a4 : 0x92989a);
    cuad([a, H, 0], [b, H, 0], [b, yb, 0], [a, ya, 0], 'liso', LAMINA);
    cuad([a, H, D], [b, H, D], [b, yb, D], [a, ya, D], 'liso', LAMINA);
    // projecting curved edge
    const la = Math.max(H, ya - 0.1), lb = Math.max(H, yb - 0.1);
    cuad([a, la, zF], [b, lb, zF], [b, yb, zF], [a, ya, zF], 'metal', 0x6f7577);
    cuad([a, la, zF], [b, lb, zF], [b, lb, 0], [a, la, 0], 'metal', 0x666b6d);
  }
  // Transverse joints of the roof sheets
  for (let k = 1; k < 7; k++) {
    const z = D * k / 7;
    for (let i = 0; i < N; i++) {
      const a = W * i / N, b = W * (i + 1) / N;
      cuad([a, arco(a) + 0.015, z], [b, arco(b) + 0.015, z],
           [b, arco(b) + 0.015, z + 0.08], [a, arco(a) + 0.015, z + 0.08], 'metal', 0x7b8183);
    }
  }
  // Flashing at the foot of the arch
  caja(0, W, H - 0.08, H + 0.03, -0.09, 0, 'metal', 0x73797b);
  caja(0, W, H - 0.08, H + 0.03, D - 0.05, D, 'metal', 0x73797b);

  // The real facade shows no windows: the required glass is an inferred
  // clerestory in the tympanum, tinted like its grey sheeting.
  for (let i = 0; i < 6; i++) {
    const a = 1.05 + i, b = a + 1;
    const top = Math.min(arco(a), arco(b)) - 0.17;
    ventana('frente', a + 0.02, b - 0.02, H + 0.08, top, 0,
      {vidrio: 0x92999c, marco: 0x858b8d, grosor: 0.035, saliente: 0.025});
  }

  // ---------- Mural ----------
  const X = px => Math.max(0.01, Math.min(W - 0.01, (px - 148) / 26.2));
  const Y = py => Math.max(0.02, (720 - py) / 25.5);
  pano('frente', 0, W, 0, 5.42, -0.012, 'liso', AZUL);
  pano('frente', 0, W, 0, 0.22, -0.018, 'liso', 0x34477c);
  // lighter, uneven upper edge of the blue paint
  for (let i = 0; i < 9; i++) {
    pano('frente', i * 0.9, i * 0.9 + 0.9, 5.42, 5.47 + 0.05 * ((i * 5) % 3), -0.012, 'liso', 0x5b73ad);
  }

  const mezcla = (c1, c2, t) => {
    let r = 0;
    for (let s = 16; s >= 0; s -= 8) {
      const a = (c1 >> s) & 255, b = (c2 >> s) & 255;
      r += Math.round(a + (b - a) * t) * Math.pow(2, s);
    }
    return r;
  };
  const degradado = py => {
    const t = Math.max(0, Math.min(1, (py - 628) / 48));
    return mezcla(0xd0352d, 0x5c2140, t);
  };
  // Shape defined by rows [y, left, right] in photo pixels
  const forma = (filas, e, z, color) => {
    const n = filas.length;
    for (let i = 0; i < n - 1; i++) {
      const A = filas[i], B = filas[i + 1];
      const y0 = i === 0 ? A[0] - e : A[0];
      const y1 = i === n - 2 ? B[0] + e : B[0];
      const m = color === null ? Math.max(1, Math.ceil((y1 - y0) / 7)) : 1;
      for (let k = 0; k < m; k++) {
        const t0 = k / m, t1 = (k + 1) / m;
        const p0 = y0 + (y1 - y0) * t0, p1 = y0 + (y1 - y0) * t1;
        const l0 = A[1] + (B[1] - A[1]) * t0 - e, l1 = A[1] + (B[1] - A[1]) * t1 - e;
        const r0 = A[2] + (B[2] - A[2]) * t0 + e, r1 = A[2] + (B[2] - A[2]) * t1 + e;
        cuad([X(l0), Y(p0), z], [X(r0), Y(p0), z], [X(r1), Y(p1), z], [X(l1), Y(p1), z],
          'liso', color === null ? degradado((p0 + p1) / 2) : color);
      }
    }
  };
  const letras = [
    [[600,190,197],[618,182,195],[635,171,193],[648,164,192],[662,161,192],[676,164,197],[687,171,203],[695,181,202]],
    [[591,219,227],[610,212,226],[628,203,222],[645,195,220],[662,191,220],[678,194,226],[690,202,234],[699,214,236]],
    [[587,248,256],[606,241,256],[622,231,258],[638,222,262],[655,218,266],[672,220,272],[688,229,282],[700,246,284]]
  ];
  const cabeza = [[613,264,322],[622,252,334],[634,243,345],[648,238,352],[661,238,353],[674,243,349],[686,253,340],[696,268,324],[703,284,304]];
  const picos = [
    [[587,276,282],[602,279,288],[618,282,298]],
    [[580,307,314],[598,307,317],[618,304,323]]
  ];
  const todas = letras.concat(picos, [cabeza]);
  for (const f of todas) forma(f, 5.5, -0.022, 0xe9e9ec);
  for (const f of todas) forma(f, 3.2, -0.032, 0x17141c);
  // Letters overlap from left to right, each with a black outline
  let z = -0.042;
  for (const f of letras) {
    forma(f, 3, z, 0x17141c);
    forma(f.map(q => [q[0], q[1], q[2] - 3]), 0, z - 0.008, null);
    z -= 0.016;
  }
  for (const f of picos) {
    forma(f, 2.5, z, 0x17141c);
    forma(f.map(q => [q[0], q[1], q[2] - 2]), 0, z - 0.02, null);
  }
  forma(cabeza, 2.6, z - 0.008, 0x17141c);
  forma(cabeza, 0, z - 0.016, null);

  const zc = z - 0.028;
  const poli = (p, zz, color) => cuad(
    [X(p[0]), Y(p[1]), zz], [X(p[2]), Y(p[3]), zz],
    [X(p[4]), Y(p[5]), zz], [X(p[6]), Y(p[7]), zz], 'liso', color);
  // Angry eyes
  poli([260,649, 311,662, 309,675, 268,670], zc, 0x17141c);
  poli([264,653, 307,665, 306,672, 271,667], zc - 0.008, 0xf4f2f2);
  poli([319,664, 341,652, 337,671, 320,675], zc, 0x17141c);
  poli([322,666, 338,656, 335,669, 322,672], zc - 0.008, 0xf4f2f2);
  // Brow, mouth and wrinkles
  poli([302,643, 304,642, 314,654, 311,655], zc, 0x3a1420);
  poli([325,641, 327,642, 318,654, 316,653], zc, 0x3a1420);
  poli([290,686, 312,681, 312,683, 290,688], zc, 0x1d1020);
  poli([312,681, 335,685, 335,687, 312,683], zc, 0x1d1020);
  poli([335,634, 337,635, 326,646, 324,645], zc, 0x7d2128);
  // Black dots on the forehead
  const disco = (cx, cy, rx, ry, zz, color) => {
    for (let i = 0; i < 4; i++) {
      const g = k => {
        const a = Math.PI * k / 4;
        return [X(cx + rx * Math.cos(a)), Y(cy + ry * Math.sin(a)), zz];
      };
      cuad([X(cx), Y(cy), zz], g(i * 2), g(i * 2 + 1), g(i * 2 + 2), 'liso', color);
    }
  };
  disco(268, 622, 2.6, 2.6, zc, 0x17141c);
  disco(275, 628, 2.6, 2.6, zc, 0x17141c);
  disco(267, 630, 2.6, 2.6, zc, 0x17141c);
  // Holes in the letters
  disco(253, 663, 7.5, 10, zc, 0x17141c);
  disco(253, 663, 4.5, 7, zc - 0.008, 0xdfe3ee);
  disco(208, 675, 5.5, 8, zc, 0x17141c);
  disco(208, 675, 3, 5, zc - 0.008, 0xdfe3ee);
  // Highlights on the spikes
  poli([192,606, 194,606, 183,630, 180,630], zc, 0xe8695a);
  poli([221,598, 223,598, 213,623, 210,623], zc, 0xe8695a);
  poli([250,594, 252,594, 243,618, 240,618], zc, 0xe8695a);
  // Artist's signature at lower right
  for (let i = 0; i < 6; i++) {
    const q = 329 + i * 4;
    poli([q,700, q + 3,698, q + 4,700, q + 1,702], -0.024, 0x1c2547);
    poli([q + 1,707, q + 3,704, q + 4,705, q + 2,709], -0.024, 0x1c2547);
  }

  // Lighter patches of paint on the upper brickwork
  pano('frente', 0, W, 6.75, 7.27, -0.008, 'ladrillo', 0xb0b2b3);
  pano('frente', 0.15, 2.6, 5.75, 6.15, -0.008, 'ladrillo', 0xb2b3b2);

  // Side party walls: slim concrete frame and gutters
  for (let i = 0; i <= 5; i++) {
    const a = i * (D - 0.3) / 5;
    pano('izq', a, a + 0.3, 0, H - 0.1, 0, 'concreto', 0x969896);
    pano('der', a, a + 0.3, 0, H - 0.1, W, 'concreto', 0x969896);
  }
  caja(0, 0.12, H, H + 0.12, 0, D, 'metal', 0x7d8385);
  caja(W - 0.12, W, H, H + 0.12, 0, D, 'metal', 0x7d8385);

  // Back: inferred service shutter and high windows
  pano('fondo', 2.4, 5.7, 0, 3.5, D, 'metal', 0x747b80);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 2.4, 5.7, i * 0.35, i * 0.35 + 0.03, D - 0.001, 'metal', 0x555b5f);
  }
  for (let i = 0; i < 3; i++) {
    pano('fondo', 1.2 + i * 2.05, 2.8 + i * 2.05, 5, 6, D, 'vidrio', 0x59666d);
  }

  // Turbine vent on the crown of the vault
  const vx = 3.55, vz = 1.3;
  caja(vx - 0.15, vx + 0.15, 8.3, 8.62, vz - 0.15, vz + 0.15, 'metal', 0x8d9294);
  caja(vx - 0.23, vx + 0.23, 8.6, 8.78, vz - 0.23, vz + 0.23, 'metal', 0xb0b4b5);
  caja(vx - 0.14, vx + 0.14, 8.77, 8.84, vz - 0.14, vz + 0.14, 'metal', 0x9da2a4);

  // Thin mast and bracket at the right-hand corner
  caja(7.67, 7.72, 7.2, 9.0, 0.12, 0.17, 'metal', 0x4c4f52);
  caja(7.67, 8.08, 7.85, 7.89, 0.12, 0.16, 'metal', 0x4c4f52);
  caja(7.98, 8.02, 7.3, 7.89, 0.12, 0.16, 'metal', 0x4c4f52);
}
