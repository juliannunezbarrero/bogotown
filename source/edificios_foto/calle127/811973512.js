export const medidas = { ancho: 17.0, fondo: 17.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, MURO = 0x242528, JUNTA = 0x17181a, BANDA = 0x272324;
  const AMAR = 0xdba545, TINTA = 0x1d1a1a, OSC = 0x141518, BLANCO = 0xd8d8d6;
  const H = 6.0, YP = 4.6, YA = 3.7, YB = 3.1, YC = 2.95;

  // ---------- Ground floor volumes ----------
  const RZ = 3.5; // depth of the open workshop bay
  caja(0.4, 16.8, 0, YB, RZ, 17.0, 'liso', MURO);
  caja(0.4, 1.2, 0, YB, 0, RZ, 'liso', MURO);
  caja(12.8, 16.8, 0, YB, 0, RZ, 'liso', MURO);
  caja(1.2, 12.8, 0, 0.04, 0, RZ, 'concreto', 0x68676a);

  // ---------- Fascia, parapet and roof ----------
  caja(0.15, 16.85, YB, 5.3, -0.75, 17.0, 'liso', BANDA);
  cuad([0.15, YB, -0.75], [16.85, YB, -0.75], [16.85, YB, 17.0], [0.15, YB, 17.0], 'liso', OSC);

  caja(0.02, 16.98, YP, H, -0.9, -0.4, 'liso', NEGRO);
  caja(0.02, 16.98, YP, H, 16.6, 17.08, 'liso', NEGRO);
  caja(0.02, 0.5, YP, H, -0.4, 16.6, 'liso', NEGRO);
  caja(16.5, 16.98, YP, H, -0.4, 16.6, 'liso', NEGRO);
  // undersides of the projecting parapet
  cuad([0.02, YP, -0.9], [16.98, YP, -0.9], [16.98, YP, -0.7], [0.02, YP, -0.7], 'liso', OSC);
  cuad([0.02, YP, -0.9], [0.2, YP, -0.9], [0.2, YP, 17.08], [0.02, YP, 17.08], 'liso', OSC);

  // corner boxes closing the sign band
  const esquina = (x0, x1, z0, z1) => {
    caja(x0, x1, YC, YP, z0, z1, 'liso', NEGRO);
    cuad([x0, YC, z0], [x1, YC, z0], [x1, YC, z1], [x0, YC, z1], 'liso', OSC);
  };
  esquina(0.02, 1.0, -0.9, 1.4);
  esquina(16.1, 16.98, -0.9, 17.08);
  esquina(0.02, 1.0, 15.7, 17.08);

  // cladding joints
  const j = 0.03;
  for (let i = 1; i < 12; i++) {
    const x = 1.0 + (i - 1) * 1.51;
    pano('frente', x - j / 2, x + j / 2, YP, H, -0.91, 'liso', JUNTA);
    pano('fondo', x - j / 2, x + j / 2, YP, H, 17.09, 'liso', JUNTA);
  }
  for (let i = 0; i < 11; i++) {
    const z = 1.4 + i * 1.43;
    pano('izq', z - j / 2, z + j / 2, YP, H, 0.008, 'liso', JUNTA);
    pano('der', z - j / 2, z + j / 2, YC, H, 16.992, 'liso', JUNTA);
  }
  pano('frente', 0.02, 1.0, YP - 0.015, YP + 0.015, -0.91, 'liso', JUNTA);
  pano('frente', 16.1, 16.98, YP - 0.015, YP + 0.015, -0.91, 'liso', JUNTA);
  pano('izq', -0.9, 1.4, YP - 0.015, YP + 0.015, 0.008, 'liso', JUNTA);
  pano('izq', 15.7, 17.08, YP - 0.015, YP + 0.015, 0.008, 'liso', JUNTA);

  // roof deck behind the parapet
  techo(0.5, 16.5, -0.4, 16.6, 5.32, 'metal', 0x85888a);
  for (let i = 1; i < 16; i++) {
    caja(0.5 + i - 0.03, 0.5 + i + 0.03, 5.3, 5.37, -0.4, 16.6, 'metal', 0x74787a);
  }
  for (let i = 0; i < 3; i++) {
    techo(3.06 + i * 5, 3.94 + i * 5, 5, 13, 5.35, 'liso', 0xb9c2c2);
  }

  // ---------- Yellow sign bands ----------
  pano('frente', 1.0, 16.1, YA, YP, -0.77, 'liso', AMAR);
  aviso('frente', 5.5, 11.6, YA + 0.06, YP - 0.06, -0.79, 'Tullanta.com', {fondo: AMAR, tinta: TINTA});
  pano('izq', 1.4, 15.7, YA, YP, 0.13, 'liso', AMAR);
  aviso('izq', 6.2, 12.2, YA + 0.06, YP - 0.06, 0.11, 'Tullanta.com', {fondo: AMAR, tinta: TINTA});

  // ---------- Service icons below the signs ----------
  const iconos = (P) => {
    const q = (c, a, b, d, e) => cuad(P(c, a[0], a[1]), P(c, b[0], b[1]), P(c, d[0], d[1]), P(c, e[0], e[1]), 'liso', AMAR);
    const r = (c, u0, u1, v0, v1) => q(c, [u0, v0], [u1, v0], [u1, v1], [u0, v1]);
    const aro = (c, cu, cv, r0, r1, n) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
        q(c, [cu + r0 * Math.cos(a), cv + r0 * Math.sin(a)], [cu + r1 * Math.cos(a), cv + r1 * Math.sin(a)],
             [cu + r1 * Math.cos(b), cv + r1 * Math.sin(b)], [cu + r0 * Math.cos(b), cv + r0 * Math.sin(b)]);
      }
    };
    // oil can
    q(0, [-0.16, -0.17], [0.14, -0.17], [0.2, 0.06], [-0.2, 0.06]);
    q(0, [0.14, -0.1], [0.19, 0.0], [0.4, 0.17], [0.42, 0.12]);
    r(0, -0.06, 0.06, 0.06, 0.13);
    q(0, [-0.2, 0.06], [-0.2, 0.0], [-0.36, 0.08], [-0.36, 0.14]);
    // tyres
    aro(1, -0.08, 0.04, 0.08, 0.2, 12);
    r(1, -0.05, 0.32, -0.23, -0.16);
    r(1, 0.08, 0.32, -0.13, -0.06);
    r(1, 0.13, 0.32, -0.03, 0.04);
    // battery
    r(2, -0.24, 0.24, -0.23, 0.04);
    r(2, -0.18, -0.08, 0.04, 0.1);
    r(2, 0.08, 0.18, 0.04, 0.1);
    q(2, [-0.05, 0.08], [0.01, 0.08], [0.07, 0.24], [0.0, 0.24]);
    // brake / tool
    q(3, [-0.3, -0.12], [-0.12, -0.24], [0.02, -0.06], [-0.16, 0.06]);
    q(3, [-0.02, -0.04], [0.06, -0.1], [0.32, 0.16], [0.24, 0.23]);
    q(3, [-0.14, 0.1], [-0.08, 0.06], [0.06, 0.2], [0.0, 0.24]);
    // tyre with rotation arrows
    r(4, -0.09, -0.01, -0.23, 0.23);
    r(4, 0.01, 0.09, -0.23, 0.23);
    for (const s of [-1, 1]) {
      q(4, [s * 0.14, 0.2], [s * 0.14, 0.15], [s * 0.2, 0.08], [s * 0.25, 0.1]);
      q(4, [s * 0.2, 0.09], [s * 0.25, 0.09], [s * 0.25, -0.09], [s * 0.2, -0.09]);
      q(4, [s * 0.2, -0.08], [s * 0.25, -0.1], [s * 0.14, -0.2], [s * 0.14, -0.15]);
    }
  };
  const cxF = [3.6, 5.9, 8.2, 10.4, 12.5];
  iconos((c, u, v) => [cxF[c] + u, 3.4 + v, -0.77]);
  const czL = [13.2, 11.1, 9.0, 6.9, 4.8];
  iconos((c, u, v) => [0.13, 3.4 + v, czL[c] - u]);

  // ---------- Open workshop bay: dark recessed glazing ----------
  rejilla(1.9, 12.1, 0.04, 3.05, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, RZ, {vidrio: 0x191d22, marco: 0x1b1c1f, nx: 2, ny: 2, grosor: 0.08});
  }, {margenX: 0.08, margenY: 0.03});
  caja(6.6, 8.4, 2.35, YB, 3.2, 3.42, 'liso', OSC);
  aviso('frente', 6.65, 8.35, 2.4, 2.95, 3.19, 'protección', {fondo: 0x10131c, tinta: 0x7f9cff});
  // header track of the folding shutters
  caja(1.2, 12.8, 2.95, YB, 0.1, 0.35, 'metal', 0x1d1e20);
  cuad([1.2, 2.95, 0.1], [12.8, 2.95, 0.1], [12.8, 2.95, 0.35], [1.2, 2.95, 0.35], 'liso', OSC);
  // folded shutters stacked at both ends
  for (const x0 of [1.2, 12.1]) {
    for (let i = 0; i < 7; i++) {
      const x = x0 + i * 0.1, d = i % 2 ? 0.12 : 0;
      caja(x, x + 0.1, 0, YB, d, 0.75, 'metal', i % 2 ? 0x17181a : 0x303135);
    }
  }

  // ---------- Left pier: LIQUI MOLY plate ----------
  caja(0.46, 1.12, 1.95, 2.93, -0.05, 0, 'liso', 0xe6e8ea);
  aviso('frente', 0.5, 1.08, 2.63, 2.89, -0.06, 'LIQUI', {fondo: 0x1f4f9c, tinta: 0xffffff});
  aviso('frente', 0.5, 1.08, 2.36, 2.62, -0.06, 'MOLY', {fondo: 0xc8323a, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) {
    pano('frente', 0.56, 1.02, 2.04 + i * 0.1, 2.09 + i * 0.1, -0.06, 'liso', 0x3a62a4);
  }

  // ---------- Right wall: Bridgestone display ----------
  const zP = -0.09;
  caja(14.0, 16.6, 0.15, 2.45, -0.08, 0, 'liso', BLANCO);
  pano('frente', 14.1, 16.5, 0.25, 2.35, zP, 'liso', 0x3a3c40);
  aviso('frente', 14.1, 15.3, 2.05, 2.35, -0.1, 'BRIDGESTONE', {fondo: 0x18181a, tinta: 0xf2f2f2});
  aviso('frente', 15.3, 16.5, 2.05, 2.35, -0.1, 'BATTLAX', {fondo: 0x18181a, tinta: 0xf2f2f2});
  const f = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  f([14.1, 0.75], [15.55, 0.75], [15.1, 2.05], [14.1, 2.05], -0.1, 0x9fb4bd);
  f([14.1, 0.25], [15.72, 0.25], [15.55, 0.75], [14.1, 0.75], -0.1, 0x77797b);
  f([15.72, 0.25], [15.78, 0.25], [15.16, 2.05], [15.1, 2.05], -0.105, 0xc4262c);
  f([15.25, 1.8], [16.5, 1.2], [16.5, 1.55], [15.2, 1.98], -0.1, 0x777a7b);
  f([15.75, 0.4], [16.5, 0.4], [16.5, 0.9], [15.6, 0.8], -0.1, 0x55585b);
  // riders
  f([14.45, 1.2], [14.8, 1.2], [14.76, 1.72], [14.5, 1.72], -0.11, 0xb52a2e);
  f([14.54, 1.72], [14.72, 1.72], [14.7, 1.92], [14.56, 1.92], -0.11, 0xe8e8e8);
  f([14.48, 0.6], [14.78, 0.6], [14.75, 1.2], [14.51, 1.2], -0.11, 0x1b1c1f);
  f([15.62, 1.25], [15.95, 1.25], [15.88, 1.75], [15.68, 1.75], -0.11, 0x1b1c1f);
  f([14.12, 0.3], [15.1, 0.3], [14.9, 0.55], [14.12, 0.45], -0.11, 0xc4262c);
  pano('frente', 13.3, 13.52, 2.5, 2.62, -0.01, 'liso', 0xc98a35);

  // ---------- Left side wall: joints, graffiti and worn paint ----------
  for (let i = 1; i < 6; i++) {
    pano('izq', i * 2.83 - 0.015, i * 2.83 + 0.015, 0, YB, 0.39, 'liso', JUNTA);
  }
  const trazo = (pts, g, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [z0, y0] = pts[i], [z1, y1] = pts[i + 1];
      const L = Math.hypot(z1 - z0, y1 - y0) || 1;
      const nz = -(y1 - y0) / L * g / 2, ny = (z1 - z0) / L * g / 2;
      cuad([0.38, y0 + ny, z0 + nz], [0.38, y1 + ny, z1 + nz], [0.38, y1 - ny, z1 - nz], [0.38, y0 - ny, z0 - nz], 'liso', col);
    }
  };
  const VERDE = 0x8f9a62;
  trazo([[9.6, 1.2], [9.2, 2.1], [8.9, 1.2]], 0.06, VERDE);
  trazo([[8.6, 1.2], [8.6, 2.0], [8.0, 1.3], [8.0, 2.1]], 0.06, VERDE);
  trazo([[7.6, 1.3], [7.6, 2.0]], 0.06, VERDE);
  trazo([[7.2, 1.2], [7.2, 2.1], [6.7, 2.1]], 0.06, VERDE);
  trazo([[7.2, 1.7], [6.8, 1.7]], 0.06, VERDE);
  trazo([[6.4, 1.2], [6.0, 2.1], [5.6, 1.2]], 0.06, VERDE);
  trazo([[5.3, 2.2], [4.7, 1.4]], 0.06, VERDE);
  trazo([[4.7, 2.2], [5.3, 1.4]], 0.06, VERDE);
  trazo([[11.8, 0.6], [11.5, 1.1], [11.2, 0.6], [10.9, 1.1]], 0.05, VERDE);
  for (let i = 0; i < 14; i++) {
    const z = 0.5 + i * 0.62, w = 0.12 + (i * 7 % 5) * 0.05, y = 0.08 + (i * 5 % 7) * 0.07;
    cuad([0.385, y, z], [0.385, y + 0.05, z + w], [0.385, y + 0.18, z + w * 0.8], [0.385, y + 0.12, z + 0.03], 'liso', 0x8b8b88);
  }

  // ---------- Right side and back: blank party walls with joints ----------
  for (let i = 1; i < 6; i++) {
    pano('der', i * 2.83 - 0.015, i * 2.83 + 0.015, 0, YC, 16.81, 'liso', JUNTA);
    pano('fondo', i * 2.8 - 0.015, i * 2.8 + 0.015, 0, YB, 17.01, 'liso', JUNTA);
  }
  pano('fondo', 7.6, 8.6, 0, 2.2, 17.02, 'metal', 0x3c3f43);

  // ---------- Floodlights on arms ----------
  const brazo = (a, b) => {
    const g = 0.025;
    cuad([a[0], a[1] - g, a[2]], [b[0], b[1] - g, b[2]], [b[0], b[1] + g, b[2]], [a[0], a[1] + g, a[2]], 'metal', 0x3a3b3d);
    if (a[0] === b[0]) {
      cuad([a[0] - g, a[1], a[2]], [b[0] - g, b[1], b[2]], [b[0] + g, b[1], b[2]], [a[0] + g, a[1], a[2]], 'metal', 0x3a3b3d);
    } else {
      cuad([a[0], a[1], a[2] - g], [b[0], b[1], b[2] - g], [b[0], b[1], b[2] + g], [a[0], a[1], a[2] + g], 'metal', 0x3a3b3d);
    }
  };
  for (const x of [3.2, 6.2, 9.2, 12.2]) {
    caja(x - 0.06, x + 0.06, 5.95, 6.06, -0.7, -0.5, 'metal', 0x3a3b3d);
    brazo([x, 6.0, -0.6], [x, 6.85, -1.3]);
    caja(x - 0.16, x + 0.16, 6.8, 6.93, -1.48, -1.18, 'metal', 0x77797a);
    cuad([x - 0.14, 6.79, -1.46], [x + 0.14, 6.79, -1.46], [x + 0.14, 6.79, -1.2], [x - 0.14, 6.79, -1.2], 'liso', 0xd9d9d2);
  }
  for (const z of [4.2, 10.4]) {
    caja(0.3, 0.48, 5.95, 6.06, z - 0.06, z + 0.06, 'metal', 0x3a3b3d);
    brazo([0.42, 6.0, z], [0.2, 6.85, z]);
    caja(0.03, 0.33, 6.8, 6.93, z - 0.16, z + 0.16, 'metal', 0x77797a);
    cuad([0.05, 6.79, z - 0.14], [0.31, 6.79, z - 0.14], [0.31, 6.79, z + 0.14], [0.05, 6.79, z + 0.14], 'liso', 0xd9d9d2);
  }
}
