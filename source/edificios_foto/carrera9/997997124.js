export const medidas = { ancho: 12.9, fondo: 23.4, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a43, BR2 = 0x874a37, BR3 = 0xa9684e, OSC = 0x2a1a15;
  const MARCO = 0x3d3428, NEGRO = 0x1b1a1a, PINT = 0x24262b, GRIS = 0x4a505b;
  const CLARO = 0xc9c5bd, METAL = 0x4a4d4c;
  const XI = 0.12, XD = 12.86, ZF = 23.1;
  const S = 4.4, T = 10.9, TB = 11.1;

  // ---------- Ground floor, set back under the overhang ----------
  caja(XI, XD, 0, S, 2.4, ZF, 'ladrillo', BR);
  caja(XI, 0.4, 0, S, 1.9, 2.4, 'ladrillo', BR);
  caja(0.4, 3.6, 2.3, S, 1.9, 2.4, 'ladrillo', BR);
  caja(3.6, XD, 0, S, 1.9, 2.4, 'ladrillo', BR);
  cuad([0.4, 2.3, 1.9], [3.6, 2.3, 1.9], [3.6, 2.3, 2.4], [0.4, 2.3, 2.4], 'ladrillo', BR2);

  // diagonal strips clipped to a rectangle on a frontal plane
  const diag = (x0, x1, y0, y1, z, paso, w, dir, mat, col) => {
    const W = x1 - x0, H = y1 - y0;
    const pt = (c, fin) => {
      const u = fin ? Math.min(W, c) : Math.max(0, c - H);
      return [dir > 0 ? x0 + u : x1 - u, y0 + c - u, z];
    };
    for (let c = paso * 0.5; c + w < W + H; c += paso) {
      cuad(pt(c, false), pt(c, true), pt(c + w, true), pt(c + w, false), mat, col);
    }
  };

  // Garage door with diagonal timber slats
  pano('frente', 0.4, 3.6, 0, 2.3, 2.38, 'liso', 0x17110f);
  diag(0.4, 3.6, 0, 2.3, 2.35, 0.21, 0.115, 1, 'liso', 0x4b3026);
  for (const x of [1.45, 2.52]) caja(x, x + 0.03, 0, 2.3, 2.32, 2.4, 'metal', NEGRO);
  pano('frente', XI, 3.8, 2.3, 2.48, 1.885, 'ladrillo', BR3);
  caja(1.95, 2.07, 2.42, 2.55, 1.78, 1.9, 'liso', 0xdddddd);

  // Left window with security grille
  ventana('frente', 0.5, 2.5, 2.95, 4.3, 1.9, {vidrio: 0x57564c, marco: NEGRO, nx: 2, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 0.5 + i * 2 / 12;
    pano('frente', x - 0.01, x + 0.01, 2.95, 4.3, 1.81, 'metal', NEGRO);
  }
  for (const y of [3.2, 3.45, 3.8, 4.05]) pano('frente', 0.5, 2.5, y, y + 0.02, 1.81, 'metal', NEGRO);
  for (const x of [1.0, 2.0]) for (const r of [0.13, 0.24]) {
    const y = 3.63, q = r - 0.03;
    cuad([x - r, y, 1.8], [x, y + r, 1.8], [x, y + q, 1.8], [x - q, y, 1.8], 'metal', NEGRO);
    cuad([x, y + r, 1.8], [x + r, y, 1.8], [x + q, y, 1.8], [x, y + q, 1.8], 'metal', NEGRO);
    cuad([x + r, y, 1.8], [x, y - r, 1.8], [x, y - q, 1.8], [x + q, y, 1.8], 'metal', NEGRO);
    cuad([x, y - r, 1.8], [x - r, y, 1.8], [x - q, y, 1.8], [x, y - q, 1.8], 'metal', NEGRO);
  }
  caja(0.45, 2.55, 2.85, 2.95, 1.82, 1.9, 'ladrillo', BR2);

  // Lattice windows beside the door and on the right
  const enrejada = (a, b, y0, y1, nx) => {
    ventana('frente', a, b, y0, y1, 1.9, {vidrio: 0x3f4a44, marco: NEGRO, nx: nx, ny: 1});
    diag(a, b, y0, y1, 1.81, 0.3, 0.025, 1, 'metal', 0x25231d);
    diag(a, b, y0, y1, 1.8, 0.3, 0.025, -1, 'metal', 0x25231d);
  };
  enrejada(4.25, 5.7, 2.35, 4.3, 2);
  enrejada(9.7, 12.6, 2.5, 4.3, 3);
  caja(9.6, 12.7, 2.4, 2.5, 1.82, 1.9, 'ladrillo', BR2);

  // Entrance door, side panel, intercom
  caja(5.88, 7.9, 1.9, 4.34, 1.84, 1.9, 'metal', NEGRO);
  ventana('frente', 5.95, 6.95, 1.95, 4.28, 1.84, {vidrio: 0x2b3030, marco: 0x141414, nx: 1, ny: 8});
  caja(6.82, 6.87, 2.6, 3.6, 1.72, 1.8, 'metal', 0xb5b5b0);
  ventana('frente', 7.2, 7.86, 3.0, 4.28, 1.84, {vidrio: 0x24282a, marco: 0x141414});
  caja(7.03, 7.15, 3.0, 3.55, 1.78, 1.84, 'metal', 0xc8c8c4);
  pano('frente', 8.0, 8.18, 3.75, 3.95, 1.88, 'liso', 0x3a3a36);
  aviso('frente', 8.05, 9.6, 3.05, 3.38, 1.87, 'Edificio Tairona', {fondo: BR, tinta: 0x1c1512});
  aviso('frente', 8.05, 9.6, 2.7, 3.02, 1.87, 'Cra 9 # 117A-47', {fondo: BR, tinta: 0x1c1512});

  // Basement ventilation strip
  pano('frente', 9.3, 12.7, 1.4, 1.62, 1.88, 'liso', 0x15100e);
  for (let i = 0; i < 16; i++) caja(9.4 + i * 0.21, 9.48 + i * 0.21, 1.4, 1.62, 1.84, 1.9, 'ladrillo', BR);
  pano('frente', 9.3, 12.7, 1.3, 1.4, 1.87, 'ladrillo', BR3);

  // ---------- Entrance podium, stairs and planters ----------
  caja(5.3, 8.0, 0, 1.75, -1.3, 1.9, 'ladrillo', BR);
  caja(5.75, 7.75, 1.75, 1.9, 0.6, 1.9, 'concreto', 0x77706a);
  caja(5.75, 7.75, 1.75, 1.83, 0.3, 0.6, 'concreto', 0x6b645f);
  caja(5.3, 8.0, 0, 2.05, -1.45, -1.3, 'ladrillo', BR);
  caja(5.27, 8.03, 2.05, 2.13, -1.48, -1.27, 'ladrillo', BR3);
  for (let i = 0; i < 8; i++) {
    const x = 3.75 + i * 0.194;
    caja(x, x + 0.194, 0, (i + 1) * 0.21, -1.3, -0.5, 'concreto', 0x7d746d);
  }
  cuad([3.75, 0, -1.42], [5.3, 0, -1.42], [5.3, 2.05, -1.42], [3.75, 0.5, -1.42], 'ladrillo', BR);
  cuad([3.75, 0, -1.3], [5.3, 0, -1.3], [5.3, 2.05, -1.3], [3.75, 0.5, -1.3], 'ladrillo', BR);
  cuad([3.75, 0.5, -1.42], [5.3, 2.05, -1.42], [5.3, 2.05, -1.3], [3.75, 0.5, -1.3], 'ladrillo', BR3);
  // left planter
  caja(3.75, 5.3, 0, 1.55, -0.5, 1.9, 'ladrillo', BR);
  techo(3.87, 5.3, -0.38, 1.9, 1.565, 'concreto', 0xd9d8d4);
  caja(3.95, 5.6, 1.55, 2.05, 0.5, 1.2, 'liso', 0x3f6a2c);
  caja(4.0, 5.6, 1.55, 2.4, 1.2, 1.75, 'liso', 0x4a1a24);
  // sloping cheek walls on both sides of the entrance steps
  for (const x of [5.6, 7.75]) {
    for (const xx of [x, x + 0.15]) {
      cuad([xx, 1.7, -0.9], [xx, 1.7, 1.9], [xx, 2.6, 1.9], [xx, 2.05, -0.9], 'ladrillo', BR);
    }
    inclinado(x, x + 0.15, 2.05, -0.9, 2.6, 1.9, 'ladrillo', BR3);
    pano('frente', x, x + 0.15, 1.7, 2.05, -0.9, 'ladrillo', BR);
  }
  // right planter
  caja(8.0, 11.0, 0, 0.95, -0.9, 1.9, 'ladrillo', BR);
  techo(8.0, 10.88, -0.78, 1.9, 0.965, 'concreto', 0xd9d8d4);
  caja(8.1, 9.7, 0.95, 1.65, 0.3, 1.2, 'liso', 0x3f6a2c);
  caja(8.0, 9.3, 0.95, 2.3, 1.2, 1.75, 'liso', 0x4a1a24);

  // ---------- Upper floors ----------
  caja(XI, 11.5, S, T, 1.5, ZF, 'ladrillo', BR);
  caja(11.5, XD, S, T, 1.8, ZF, 'ladrillo', BR);
  caja(1.5, 1.8, S, TB, 0.6, 1.5, 'ladrillo', BR);
  caja(1.8, 3.2, S, TB, 0.3, 1.5, 'ladrillo', BR);
  caja(3.2, 3.5, S, TB, 0.3, 1.5, 'ladrillo', BR);
  caja(3.5, 9.4, S, TB, -0.1, 1.5, 'ladrillo', BR);
  caja(9.4, 9.7, S, TB, 0.3, 1.5, 'ladrillo', BR);
  caja(9.7, 11.2, S, TB, 0.3, 1.5, 'ladrillo', BR);
  caja(11.2, 11.5, S, TB, 0.6, 1.5, 'ladrillo', BR);

  // Chamfers: [xa, za, xb, zb, inner corner x, inner corner z]
  const chaf = [
    [1.5, 0.6, 1.8, 0.3, 1.8, 0.6],
    [3.2, 0.3, 3.5, -0.1, 3.5, 0.3],
    [9.4, -0.1, 9.7, 0.3, 9.4, 0.3],
    [11.2, 0.3, 11.5, 0.6, 11.2, 0.6]
  ];
  const enChaf = (c, t0, t1, y0, y1, off, mat, col) => {
    const dx = c[2] - c[0], dz = c[3] - c[1], L = Math.hypot(dx, dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const X = t => c[0] + dx * t + nx, Z = t => c[1] + dz * t + nz;
    cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], mat, col);
  };
  for (const c of chaf) {
    enChaf(c, 0, 1, S, TB, 0, 'ladrillo', BR);
    const mx = (c[0] + c[4]) / 2, mz = (c[1] + c[5]) / 2;
    for (const [y, m, col] of [[TB, 'ladrillo', BR2], [S, 'liso', CLARO]]) {
      cuad([c[0], y, c[1]], [c[2], y, c[3]], [c[4], y, c[5]], [mx, y, mz], m, col);
    }
  }

  // Pale soffit under the overhang
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, S - 0.01, z0], [x1, S - 0.01, z0], [x1, S - 0.01, z1], [x0, S - 0.01, z1], 'liso', CLARO);
  sof(XI, 1.5, 1.5, 1.9);
  sof(1.5, 1.8, 0.6, 1.9);
  sof(1.8, 3.5, 0.3, 1.9);
  sof(3.5, 9.4, -0.1, 1.9);
  sof(9.4, 11.2, 0.3, 1.9);
  sof(11.2, 11.5, 0.6, 1.9);
  sof(11.5, XD, 1.8, 1.9);

  // Inclined brick brackets carrying the central bay
  for (const [a, b] of [[3.5, 4.2], [8.7, 9.4]]) {
    cuad([a, S, -0.1], [b, S, -0.1], [b, 2.9, 1.9], [a, 2.9, 1.9], 'ladrillo', BR2);
    for (const x of [a, b]) {
      cuad([x, S, -0.1], [x, S, 1.9], [x, 2.9, 1.9], [x, 3.65, 0.9], 'ladrillo', BR);
    }
    caja(a + 0.25, a + 0.37, S - 0.14, S, -0.22, -0.1, 'liso', 0xe0e0dc);
  }

  // Bands following the stepped front
  const perfil = [
    [XI, 1.5, 0], [1.5, 1.5, -1], [1.5, 0.6, -1], [1.8, 0.3, 0], [3.2, 0.3, 0], [3.5, -0.1, 0],
    [9.4, -0.1, 0], [9.7, 0.3, 0], [11.2, 0.3, 0], [11.5, 0.6, 1], [11.5, 1.8, 1], [XD, 1.8, 0]
  ];
  const franja = (y0, y1, off, col) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      const ax = a[0] + a[2] * off, az = a[1] - off, bx = b[0] + b[2] * off, bz = b[1] - off;
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'ladrillo', col);
      if (off > 0.03) {
        for (const y of [y0, y1]) {
          cuad([ax, y, az], [bx, y, bz], [b[0], y, b[1]], [a[0], y, a[1]], 'ladrillo', BR2);
        }
      }
    }
  };
  franja(S, S + 0.2, 0.015, BR3);
  franja(7.22, 7.42, 0.015, BR3);
  franja(10.02, 10.22, 0.015, BR3);
  franja(10.5, 10.62, 0.04, BR2);
  franja(10.62, 10.76, 0.07, BR);
  franja(10.76, 10.9, 0.1, BR2);

  // Openwork brick on the chamfers
  const calado = (c, y0, y1, cols) => {
    let f = 0;
    for (let y = y0; y + 0.08 < y1; y += 0.16, f++) {
      for (let k = 0; k < cols; k++) {
        const w = 1 / cols, d = (f % 2) * 0.12 * w;
        enChaf(c, w * (k + 0.2) + d, w * (k + 0.65) + d, y, y + 0.085, 0.02, 'liso', OSC);
      }
    }
  };
  for (const c of [chaf[1], chaf[2]]) {
    calado(c, 4.7, 7.2, 2);
    calado(c, 7.5, 10.0, 2);
    calado(c, 10.25, 10.48, 2);
  }
  for (const c of [chaf[0], chaf[3]]) {
    calado(c, 4.65, 5.3, 1);
    calado(c, 7.5, 8.1, 1);
    calado(c, 10.25, 10.48, 1);
  }

  // Windows of the two main floors
  const pisos = [
    { y0: 5.4, y1: 7.22, v: [0xa7a3b0, 0x69717c, 0x9da3a5, 0xb9bab7] },
    { y0: 8.2, y1: 10.02, v: [0x6f6d6c, 0x4c525b, 0x6d7479, 0x7a746c] }
  ];
  for (const p of pisos) {
    const vs = [
      [1.83, 2.95, 0.3, p.v[0]], [4.4, 6.32, -0.1, p.v[1]],
      [6.48, 8.55, -0.1, p.v[2]], [10.05, 11.17, 0.3, p.v[3]]
    ];
    for (const [a, b, z, v] of vs) {
      ventana('frente', a, b, p.y0, p.y1, z, {vidrio: v, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
      caja(a - 0.04, b + 0.04, p.y0 - 0.12, p.y0, z - 0.07, z, 'ladrillo', BR2);
    }
    for (const [c, v] of [[chaf[0], p.v[0]], [chaf[3], p.v[3]]]) {
      enChaf(c, 0.04, 0.96, p.y0, p.y1, 0.025, 'vidrio', v);
      enChaf(c, 0, 1, p.y0, p.y0 + 0.06, 0.04, 'metal', MARCO);
      enChaf(c, 0, 1, p.y1 - 0.06, p.y1, 0.04, 'metal', MARCO);
      enChaf(c, 0, 0.12, p.y0, p.y1, 0.04, 'metal', MARCO);
      enChaf(c, 0.88, 1, p.y0, p.y1, 0.04, 'metal', MARCO);
      enChaf(c, 0, 1, p.y0 - 0.12, p.y0, 0.05, 'ladrillo', BR2);
    }
  }
  // blinds and the open sash seen in the second-floor right window
  pano('frente', 6.55, 7.48, 6.35, 7.15, -0.125, 'liso', 0xc9cac6);
  pano('frente', 7.56, 8.48, 6.35, 7.15, -0.125, 'liso', 0xd2d3cf);
  pano('frente', 7.95, 8.48, 5.47, 6.33, -0.125, 'liso', 0x1d1a18);

  // ---------- Penthouse ----------
  caja(3.5, 9.4, T, 13.0, 0.5, 9.0, 'ladrillo', BR);
  caja(3.45, 9.45, 13.0, 13.12, 0.35, 9.0, 'metal', 0x5a5650);
  ventana('frente', 4.3, 6.38, 11.25, 12.85, 0.5, {vidrio: 0x7c7f82, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 6.5, 8.7, 11.25, 12.85, 0.5, {vidrio: 0x87959a, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 2.5, 5.0, T + 0.05, 12.8, 3.5, {vidrio: 0x68747a, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 2.5, 5.0, T + 0.05, 12.8, 9.4, {vidrio: 0x68747a, marco: MARCO, nx: 3, ny: 1});
  // brick chimneys with flared caps
  for (const x of [3.55, 8.75]) {
    caja(x, x + 0.6, T, 13.4, 0.05, 0.85, 'ladrillo', BR);
    caja(x - 0.05, x + 0.65, 13.4, 13.52, 0.0, 0.9, 'ladrillo', BR2);
    caja(x - 0.1, x + 0.7, 13.52, 14.0, -0.05, 0.95, 'ladrillo', BR);
    caja(x - 0.13, x + 0.73, 14.0, 14.1, -0.08, 0.98, 'ladrillo', BR2);
    pano('frente', x + 0.08, x + 0.52, 13.62, 13.88, -0.06, 'liso', 0x15110f);
    pano('izq', 0.2, 0.7, 13.62, 13.88, x - 0.11, 'liso', 0x15110f);
    pano('der', 0.2, 0.7, 13.62, 13.88, x + 0.71, 'liso', 0x15110f);
  }

  // Rear full-width top storey
  caja(XI, XD, T, 13.2, 9.0, ZF, 'ladrillo', BR);
  techo(0.3, 12.7, 9.2, 22.9, 13.21, 'concreto', 0x8b8781);
  caja(XI, XD, 13.2, 13.4, 9.0, 9.2, 'ladrillo', BR2);
  caja(XI, XD, 13.2, 13.4, 22.9, ZF, 'ladrillo', BR2);
  caja(XI, 0.32, 13.2, 13.4, 9.2, 22.9, 'ladrillo', BR2);
  caja(12.66, XD, 13.2, 13.4, 9.2, 22.9, 'ladrillo', BR2);
  caja(5.2, 7.6, 13.2, 14.1, 13.0, 16.0, 'ladrillo', BR2);
  techo(5.2, 7.6, 13.0, 16.0, 14.12, 'concreto', 0x7d7a75);
  ventana('frente', 0.6, 3.1, T + 0.05, 12.8, 9.0, {vidrio: 0x68747a, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 9.8, 12.3, T + 0.05, 12.8, 9.0, {vidrio: 0x68747a, marco: MARCO, nx: 3, ny: 1});

  // Side terraces with glass and steel canopies
  for (const [a, b, z0, ext] of [[0.2, 3.5, 1.7, 0.2], [9.4, 12.78, 2.0, 12.73]]) {
    techo(a, b, z0, 9.0, T + 0.015, 'concreto', 0x8f7a6c);
    for (const z of [z0, 4.2, 6.6, 8.9]) {
      caja(ext, ext + 0.05, T, 12.9, z, z + 0.05, 'metal', METAL);
      caja(a, b, 12.85, 12.92, z, z + 0.05, 'metal', METAL);
    }
    caja(ext, ext + 0.05, 12.85, 12.92, z0, 9.0, 'metal', METAL);
    caja((a + b) / 2, (a + b) / 2 + 0.05, 12.85, 12.92, z0, 9.0, 'metal', METAL);
    caja(a, b, 12.92, 12.95, z0, 9.0, 'vidrio', 0xa9b8ba);
    caja(ext + 0.01, ext + 0.04, T, 12.1, z0, 9.0, 'vidrio', 0x9fb0b4);
    caja(ext, ext + 0.05, 12.1, 12.15, z0, 9.0, 'metal', METAL);
  }
  baranda('frente', 1.6, 3.4, TB, 0.75, {alto: 0.8, color: METAL, vidrio: 0xa9b8ba});
  baranda('frente', 9.8, 11.4, TB, 0.75, {alto: 0.8, color: NEGRO, cada: 0.15});
  caja(1.8, 3.2, TB, 11.6, 0.95, 1.35, 'liso', 0x4b6b3b);
  caja(9.9, 11.3, TB, 11.95, 0.95, 1.4, 'liso', 0x38542c);

  // ---------- Left party wall: black paint, grey patch, brick front strip ----------
  pano('izq', 3.8, 9.0, 0, 9.9, XI - 0.015, 'liso', PINT);
  pano('izq', 9.0, ZF, 0, 13.2, XI - 0.015, 'liso', PINT);
  pano('izq', 9.6, 17.0, 5.6, 11.9, XI - 0.03, 'liso', GRIS);
  // ---------- Right party wall ----------
  pano('der', 4.6, 16.0, 6.6, 10.0, XD + 0.015, 'liso', 0x33343a);
  pano('der', 1.8, ZF, 10.62, 10.8, XD + 0.015, 'ladrillo', BR2);

  // ---------- Back facade (inferred) ----------
  for (const [y0, y1] of [[2.7, 4.1], [5.5, 7.1], [8.3, 9.9], [11.3, 12.8]]) {
    rejilla(0.7, 12.3, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: 0x5f686e, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  for (const y of [4.4, 7.3, 10.1]) pano('fondo', XI, XD, y, y + 0.2, ZF + 0.015, 'ladrillo', BR3);
}
