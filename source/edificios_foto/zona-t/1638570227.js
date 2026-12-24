export const medidas = { ancho: 20, fondo: 15.6, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d1f, BLANCO = 0xe4e5e6, SALMON = 0xd98078, GRIS = 0x8b8e92, OSC = 0x4a4d52;

  // ============ LEFT PART: building under works, covered with green mesh ============
  caja(0.3, 7.4, 0, 10.3, 0.9, 15.45, 'concreto', 0x4a4b4a);
  caja(0.06, 0.32, 0, 10.55, 0.45, 15.45, 'liso', SALMON);
  caja(0.32, 0.5, 3.9, 10.3, 0.6, 0.95, 'liso', 0x242628);
  caja(0.32, 7.4, 10.25, 10.45, 0.72, 1.0, 'liso', 0x3b4744);
  caja(7.1, 7.4, 3.9, 10.3, 0.75, 0.95, 'liso', 0x2c2e30);
  // roof edges
  techo(0.32, 7.4, 1, 15.45, 10.32, 'concreto', 0x77756f);
  caja(0.32, 7.4, 10.3, 10.55, 15.25, 15.45, 'concreto', 0x8a8780);

  // four hanging sheets with folds
  const sheets = [[0.5, 2.05, 0.42, 1.8], [2.08, 3.72, 1.95, 3.62], [3.74, 5.43, 3.72, 5.5], [5.47, 7.2, 5.55, 7.15]];
  const tonos = [0x4fae98, 0x47a48f, 0x58b6a1, 0x4baa94, 0x53b19c];
  const NC = 8, NR = 6;
  sheets.forEach((s, k) => {
    const pt = (i, j) => {
      const u = i / NC, v = j / NR;
      const a = s[0] + (s[2] - s[0]) * v * v, b = s[1] + (s[3] - s[1]) * v * v;
      const z = 0.7 - 0.12 * v - 0.07 * Math.sin(i * 2.1 + k * 1.7 + j * 0.45) * (0.4 + v);
      return [a + (b - a) * u, 10.42 - 6.5 * v, z];
    };
    for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) {
      cuad(pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j), pt(i, j), 'liso', tonos[(i * 2 + k + (j > 2 ? 1 : 0)) % 5]);
    }
  });
  pano('frente', 0.95, 1.6, 4.45, 4.95, 0.47, 'liso', 0x7cc9b5);
  caja(5.2, 5.5, 8.45, 8.55, 0.45, 0.95, 'metal', 0x5b5148);

  // black site hoarding
  caja(0, 7.9, 0, 4.0, -1.35, 0.95, 'liso', NEGRO);
  for (const x of [4.0]) pano('frente', x, x + 0.03, 0, 4.0, -1.36, 'liso', 0x8d8a7c);
  pano('frente', 0.5, 0.525, 2.95, 4.0, -1.36, 'liso', 0x6d6b62);
  pano('frente', 0, 0.75, 2.93, 2.95, -1.36, 'liso', 0x55544e);
  pano('frente', 0, 0.75, 1.75, 1.77, -1.36, 'liso', 0x44433f);
  pano('frente', 4.03, 7.9, 1.98, 2.0, -1.36, 'liso', 0x2c2c2e);
  // metal double door
  caja(0.75, 0.85, 0, 2.95, -1.42, -1.33, 'metal', 0x111113);
  caja(3.35, 3.45, 0, 2.95, -1.42, -1.33, 'metal', 0x111113);
  caja(0.75, 3.45, 2.87, 2.97, -1.42, -1.33, 'metal', 0x111113);
  for (const a of [0.87, 2.12]) {
    caja(a, a + 1.21, 0.05, 1.5, -1.39, -1.33, 'metal', 0x26262a);
    caja(a, a + 1.21, 1.55, 2.85, -1.39, -1.33, 'metal', 0x26262a);
  }
  pano('frente', 2.13, 2.23, 1.68, 1.88, -1.405, 'liso', 0xe8e8e8);
  caja(2.18, 2.32, 1.3, 1.42, -1.42, -1.38, 'metal', 0x77777a);
  // licence notice
  caja(5.35, 6.95, 3.12, 3.98, -1.38, -1.34, 'liso', 0xd9dadd);
  aviso('frente', 5.45, 6.85, 3.72, 3.92, -1.39, 'LICENCIA DE CONSTRUCCIÓN', {fondo: 0xd9dadd, tinta: 0x333333});
  for (let i = 0; i < 6; i++) {
    pano('frente', 5.45, 5.95, 3.62 - i * 0.075, 3.64 - i * 0.075, -1.39, 'liso', 0x85878c);
    pano('frente', 6.05, 6.75 - (i % 3) * 0.1, 3.62 - i * 0.075, 3.64 - i * 0.075, -1.39, 'liso', 0x85878c);
  }
  // braces behind the hoarding
  caja(2.0, 2.06, 3.95, 4.85, -0.5, -0.44, 'metal', 0x4a4744);
  cuad([2.0, 4.78, -0.47], [2.0, 4.85, -0.47], [2.75, 4.03, -0.47], [2.75, 3.96, -0.47], 'metal', 0x4a4744);
  cuad([6.8, 3.98, 0.3], [6.8, 4.05, 0.3], [7.65, 4.75, 0.6], [7.65, 4.68, 0.6], 'metal', 0x77777a);

  // rear raised volume with sloped roof
  caja(0.8, 7.2, 10.3, 11.5, 8.5, 15.2, 'liso', 0x4c5058);
  pano('izq', 11.2, 15.2, 10.35, 11.5, 0.78, 'ladrillo', 0x5d4a42);
  cuad([0.8, 11.5, 8.5], [0.8, 12.2, 11.2], [0.8, 11.5, 15.2], [0.8, 11.5, 11.2], 'ladrillo', 0x5d4a42);
  cuad([7.2, 11.5, 8.5], [7.2, 12.2, 11.2], [7.2, 11.5, 15.2], [7.2, 11.5, 11.2], 'liso', 0x4c5058);
  inclinado(0.7, 7.25, 11.48, 8.4, 12.22, 11.2, 'metal', 0x6a6d70);
  inclinado(0.7, 7.25, 11.48, 15.3, 12.22, 11.2, 'metal', 0x6a6d70);
  // small curved translucent roof
  const arco = [[5.2, 10.32], [5.45, 10.75], [5.9, 10.98], [7.4, 11.05]];
  for (let i = 0; i < 3; i++) {
    const a = arco[i], b = arco[i + 1];
    cuad([a[0], a[1], 1.4], [b[0], b[1], 1.4], [b[0], b[1], 5], [a[0], a[1], 5], 'liso', 0xc3cbd0);
    cuad([a[0], 10.32, 1.4], [b[0], 10.32, 1.4], [b[0], b[1], 1.4], [a[0], a[1], 1.4], 'liso', 0xb3bdc3);
    cuad([a[0], 10.32, 5], [b[0], 10.32, 5], [b[0], b[1], 5], [a[0], a[1], 5], 'liso', 0xb3bdc3);
  }

  // ============ LEFT SIDE: botanical mural ============
  const quad = (z0, z1, y0, y1, x, c) => pano('izq', z0, z1, y0, y1, x, 'liso', c);
  quad(0.95, 15.45, 2.3, 10.2, 0.05, 0x6b4560);
  const fondoM = [0xe5a65c, 0xd98a6a, 0xc98287, 0xd99a72, 0xd8b45e, 0xc7a955];
  for (let i = 0; i < 6; i++) {
    quad(0.95 + i * 2.416, 0.95 + (i + 1) * 2.416, 6.4, 10.2, 0.045, fondoM[i]);
    quad(0.95 + i * 2.416, 0.95 + (i + 1) * 2.416, 4.4, 6.4, 0.045, [0x7d4a6b, 0x8b5573, 0x5c3f63, 0x94607a, 0xa8655f, 0x7f5a55][i]);
  }
  const hoja = (z, y, ang, l, w, x, c) => {
    const dz = Math.cos(ang), dy = Math.sin(ang);
    cuad([x, y, z], [x, y + dy * l * 0.45 + dz * w, z + dz * l * 0.45 - dy * w],
      [x, y + dy * l, z + dz * l], [x, y + dy * l * 0.45 - dz * w, z + dz * l * 0.45 + dy * w], 'liso', c);
  };
  const disco = (z, y, r, x, c) => {
    for (let i = 0; i < 4; i++) {
      const p = t => [x, y + r * Math.sin(t), z + r * Math.cos(t)];
      const t = i * Math.PI / 2;
      cuad([x, y, z], p(t), p(t + Math.PI / 4), p(t + Math.PI / 2), 'liso', c);
    }
  };
  const mata = (z, y, n, l, w, x, c1, c2) => {
    for (let i = 0; i < n; i++) hoja(z, y, 0.25 + i * (Math.PI - 0.5) / (n - 1), l, w, x, i % 2 ? c1 : c2);
  };
  const flor = (z, y, n, l, w, x, c1, c2, cc) => {
    for (let i = 0; i < n; i++) hoja(z, y, i * 2 * Math.PI / n + 0.3, l, w, x, i % 2 ? c1 : c2);
    disco(z, y, l * 0.28, x - 0.008, cc);
  };
  mata(2.0, 5.6, 9, 2.0, 0.22, 0.035, 0x7da63a, 0xa9bd45);
  mata(5.2, 3.0, 7, 2.7, 0.3, 0.035, 0x3f8a4b, 0x2f6e46);
  mata(9.2, 3.2, 7, 2.6, 0.3, 0.035, 0x4c9a4e, 0x2f7450);
  mata(13.6, 3.0, 7, 2.8, 0.3, 0.035, 0x5a9b45, 0x37784a);
  mata(7.2, 2.4, 9, 2.0, 0.17, 0.025, 0x3f7fc0, 0x79b4dd);
  mata(14.2, 2.4, 9, 1.7, 0.16, 0.025, 0x3f7fc0, 0x6aa9d6);
  mata(11.0, 2.4, 7, 1.9, 0.26, 0.025, 0x2f9aa6, 0x4bb3b5);
  mata(4.2, 2.4, 6, 2.3, 0.2, 0.025, 0xf08a2c, 0xf4b13d);
  for (let i = 0; i < 6; i++) hoja(1.7 + (i % 2) * 0.5, 2.8 + i * 0.5, i % 2 ? 0.5 : 2.6, 1.0, 0.2, 0.022, i % 2 ? 0xd8322f : 0xe8542f);
  flor(5.6, 8.9, 8, 1.25, 0.26, 0.03, 0xf2a62e, 0xe9812b, 0x8a3d2a);
  flor(12.6, 7.4, 8, 1.7, 0.4, 0.03, 0xe9b1a3, 0xf0cf6e, 0xa03a55);
  flor(12.4, 5.0, 7, 1.0, 0.24, 0.024, 0xd4607d, 0xf0b05c, 0x7c2b46);
  // purple portrait with orange crown
  mata(7.6, 7.2, 9, 1.8, 0.13, 0.032, 0xf0a334, 0xf3bb4e);
  disco(7.6, 6.9, 1.15, 0.024, 0xb48ac0);
  disco(7.4, 6.6, 0.75, 0.018, 0x7a62a8);
  disco(7.3, 6.4, 0.4, 0.013, 0xd98a8c);
  // teal owl
  disco(10.0, 8.5, 0.75, 0.028, 0x4aa7ad);
  quad(9.45, 10.55, 6.7, 8.3, 0.03, 0x2f7f92);
  disco(9.7, 8.6, 0.24, 0.02, 0xf0dfa8); disco(10.3, 8.6, 0.24, 0.02, 0xf0dfa8);
  // golden cluster and magenta bells
  for (let i = 0; i < 9; i++) disco(3.6 + (i % 3) * 0.32 - 0.3, 6.3 + i * 0.2, 0.25, 0.026 - (i % 3) * 0.003, i % 2 ? 0xf0c040 : 0xe0a42e);
  quad(2.95, 3.05, 5.8, 9.3, 0.03, 0x2f6f86);
  hoja(3.0, 9.0, 1.2, 0.95, 0.24, 0.02, 0x9c2f62); hoja(3.0, 8.8, 2.3, 0.9, 0.22, 0.02, 0xb23a6c);
  hoja(2.9, 8.3, 0.7, 0.8, 0.2, 0.02, 0x9c2f62); hoja(1.6, 7.7, 1.6, 0.8, 0.25, 0.02, 0xb23a6c);

  // ============ RIGHT PART: NEW BALANCE STORE ============
  caja(7.4, 7.65, 0, 11.4, 0.55, 15.45, 'liso', BLANCO);
  caja(7.65, 19.95, 0, 4.4, 2.4, 15.45, 'liso', 0xb9babb);
  caja(7.65, 19.95, 4.3, 12.0, 0.65, 15.45, 'liso', 0x55585c);
  // upper curtain wall behind the louvres
  ventana('frente', 8.0, 13.75, 5.35, 8.45, 0.65, {vidrio: 0x3a3634, marco: 0x5a5d61, nx: 4, ny: 2});
  ventana('frente', 13.85, 18.4, 5.35, 8.45, 0.65, {vidrio: 0x59646a, marco: 0x6a6d71, nx: 3, ny: 1});
  ventana('frente', 18.5, 19.9, 4.6, 8.45, 0.65, {vidrio: 0x7d8a90, marco: 0x8a8d90, nx: 2, ny: 1});
  ventana('frente', 8.0, 13.75, 8.75, 11.85, 0.65, {vidrio: 0x44474a, marco: 0x5a5d61, nx: 4, ny: 2});
  ventana('frente', 13.85, 19.9, 8.75, 11.85, 0.65, {vidrio: 0x59646a, marco: 0x6a6d71, nx: 4, ny: 2});

  // ground floor: display box, recessed entrance, pillar, second display
  caja(7.65, 8.2, 0, 4.4, 0.95, 2.5, 'liso', 0xc9cbcc);
  caja(8.2, 11.6, 0, 4.4, 1.25, 2.5, 'liso', 0x3b3a38);
  ventana('frente', 8.2, 11.6, 0.12, 4.3, 1.25, {vidrio: 0x55534e, marco: 0xb5b8ba, grosor: 0.1, nx: 1, ny: 1});
  ventana('der', 1.3, 2.35, 0.12, 4.3, 11.6, {vidrio: 0x55534e, marco: 0xb5b8ba});
  ventana('frente', 11.7, 16.85, 0.05, 4.25, 2.4, {vidrio: 0x3d3835, marco: 0x8b8e90, nx: 4, ny: 1});
  caja(11.6, 16.9, 0, 0.06, 1.2, 2.45, 'concreto', 0xa39d93);
  caja(14.85, 15.15, 0, 4.4, 1.55, 1.85, 'liso', 0xeeeeec);
  for (const x of [12.1, 13.6, 16.2]) {
    caja(x, x + 0.06, 0.05, 1.75, 1.6, 1.68, 'metal', 0xc9ccce);
    caja(x + 0.36, x + 0.42, 0.05, 1.75, 1.6, 1.68, 'metal', 0xc9ccce);
    caja(x, x + 0.42, 1.7, 1.77, 1.6, 1.68, 'metal', 0xc9ccce);
  }
  caja(16.9, 18.1, 0, 4.4, 0.4, 2.5, 'liso', 0x96979c);
  caja(18.1, 19.95, 0, 4.4, 1.25, 2.5, 'liso', 0x3b3a38);
  ventana('frente', 18.15, 19.9, 0.12, 4.3, 1.25, {vidrio: 0x4b4744, marco: 0xa5a8aa, nx: 1, ny: 1});
  // display poster and reflected emblem strip
  aviso('frente', 8.7, 10.6, 3.05, 3.4, 1.17, 'new balance', {fondo: 0xb8aea0, tinta: 0xffffff});

  // white canopy band
  caja(7.95, 18.9, 4.3, 5.3, -0.7, 2.45, 'liso', BLANCO);
  pano('frente', 7.95, 18.9, 4.3, 4.36, -0.71, 'liso', 0xb9bcbf);
  caja(18.9, 19.95, 4.3, 4.6, 0.3, 1.3, 'liso', 0xd2d4d6);

  // ---- louvre screen ----
  const cz = 0.15, zF = -0.6, zI = -0.25;
  const tramo = (pts, y, col, colB) => {
    // each point: outer x,z ; inner x,z ; half height
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], m = y + 0.12;
      cuad([a[0], m - a[4], a[1]], [b[0], m - b[4], b[1]], [b[0], m + b[4], b[1]], [a[0], m + a[4], a[1]], 'metal', col);
      cuad([a[0], m - a[4], a[1]], [b[0], m - b[4], b[1]], [b[2], m, b[3]], [a[2], m, a[3]], 'metal', colB);
      cuad([a[0], m + a[4], a[1]], [b[0], m + b[4], b[1]], [b[2], m, b[3]], [a[2], m, a[3]], 'metal', col);
    }
  };
  for (let r = 0; r < 19; r++) {
    const y = 5.42 + r * 0.385;
    const izq = [[7.66, 0.66, 7.98, 0.66, 0.12]];
    for (let k = 0; k <= 4; k++) {
      const t = k * Math.PI / 8;
      izq.push([8.41 - 0.75 * Math.cos(t), cz - 0.75 * Math.sin(t), 8.41 - 0.4 * Math.cos(t), cz - 0.4 * Math.sin(t), 0.12]);
    }
    izq.push([13.2, zF, 13.2, zI, 0.12], [13.8, zF + 0.1, 13.8, zI, 0.025]);
    tramo(izq, y, r % 2 ? GRIS : 0x94979b, 0x5d6065);
    const der = [[13.8, zF + 0.1, 13.8, zI, 0.025], [14.35, zF, 14.35, zI, 0.065]];
    if (r >= 8) der.push([19.95, zF, 19.95, zI, 0.065]);
    else {
      const cx = 17.75 - r * 0.05;
      for (let k = 4; k >= 0; k--) {
        const t = k * Math.PI / 8;
        der.push([cx + 0.75 * Math.cos(t), cz - 0.75 * Math.sin(t), cx + 0.4 * Math.cos(t), cz - 0.4 * Math.sin(t), 0.065]);
      }
      der.push([cx + 0.75, 0.66, cx + 0.4, 0.66, 0.065]);
    }
    tramo(der, y, OSC, 0x34373b);
  }
  // posts and brackets holding the screen
  for (const x of [8.7, 10.4, 12.1, 13.8, 15.5, 17.2, 19.2]) {
    const y0 = x > 18 ? 8.45 : 5.25;
    caja(x - 0.04, x + 0.04, y0, 12.68, -0.32, -0.2, 'metal', 0x3f4246);
    for (const y of [5.5, 8.5, 11.8]) if (y >= y0) caja(x - 0.03, x + 0.03, y, y + 0.1, -0.25, 0.7, 'metal', 0x3f4246);
  }

  // ---- sign: NB emblem and lettering ----
  const zs = -0.64;
  const X0 = 9.35, Y0 = 9.82, H = 1.2;
  // oblique bar, u in metres before slant, v 0..1
  const barra = (u0, u1, v0, v1) => {
    const s = 0.5;
    cuad([X0 + u0 + v0 * s, Y0 + v0 * H, zs], [X0 + u1 + v0 * s, Y0 + v0 * H, zs],
      [X0 + u1 + v1 * s, Y0 + v1 * H, zs], [X0 + u0 + v1 * s, Y0 + v1 * H, zs], 'liso', 0xf7f7f7);
  };
  // N with speed stripes
  for (let i = 0; i < 5; i++) barra(-0.3 + i * 0.05, 0.5, i * 0.2, i * 0.2 + 0.14);
  cuad([X0 + 0.62, Y0 + H, zs], [X0 + 0.98, Y0 + H, zs], [X0 + 1.2, Y0, zs], [X0 + 0.8, Y0, zs], 'liso', 0xf7f7f7);
  barra(0.88, 1.2, 0, 1);
  // B
  barra(1.3, 1.6, 0, 1);
  barra(1.6, 2.1, 0, 0.17); barra(1.6, 2.08, 0.43, 0.57); barra(1.6, 2.05, 0.83, 1);
  barra(1.95, 2.25, 0.08, 0.46); barra(1.88, 2.15, 0.54, 0.92);
  for (let i = 0; i < 3; i++) barra(1.12, 1.32, 0.12 + i * 0.3, 0.24 + i * 0.3);
  caja(8.5, 13.15, 9.08, 9.7, -0.63, -0.3, 'metal', GRIS);
  aviso('frente', 8.5, 13.15, 9.08, 9.7, -0.65, 'new balance', {fondo: 0x85888c, tinta: 0xffffff});

  // ---- store roof ----
  techo(7.65, 19.95, 0.7, 15.45, 12.02, 'concreto', 0x8d8b86);
  caja(7.65, 7.85, 11.95, 12.3, 0.65, 15.45, 'liso', 0xc9cacb);
  caja(19.75, 19.95, 11.95, 12.3, 0.65, 15.45, 'liso', 0xc9cacb);
  caja(7.65, 19.95, 11.95, 12.3, 15.25, 15.45, 'liso', 0xc9cacb);
  caja(7.65, 19.95, 11.95, 12.2, 0.65, 0.85, 'liso', 0x55585c);
  caja(10, 11.8, 12, 12.6, 9, 10.4, 'metal', 0xa9adaf);
  caja(12.6, 14.4, 12, 12.6, 9, 10.4, 'metal', 0xa9adaf);
  caja(16, 18, 12, 12.4, 6, 8, 'vidrio', 0x7f939b);

  // ============ BACK AND RIGHT SIDE ============
  rejilla(0.8, 7.0, 3.8, 10.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.45, {vidrio: 0x3c4648, marco: 0x6d6f70, nx: 2});
  }, {margenX: 0.35, margenY: 0.7});
  rejilla(8.2, 19.4, 4.6, 11.8, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.45, {vidrio: 0x4d5a60, marco: 0x77797b, nx: 2});
  }, {margenX: 0.35, margenY: 0.8});
  caja(12.5, 14.5, 0, 2.6, 15.43, 15.52, 'metal', 0x5b5e62);
  caja(3, 4.1, 0, 2.3, 15.43, 15.52, 'metal', 0x4b4d50);
  pano('der', 0.7, 15.4, 4.3, 4.45, 19.97, 'liso', 0x8b8d8f);
  pano('der', 0.7, 15.4, 8.5, 8.65, 19.97, 'liso', 0x8b8d8f);
}
