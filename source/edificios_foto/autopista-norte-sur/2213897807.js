export const medidas = { ancho: 7.9, fondo: 14.5, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dcda, GRIS = 0x55585c, CONC = 0xb3b3ad, NAVY = 0x162a4e;
  const VISION = 0x46586f, CREMA = 0xd6d3c8;
  const W0 = 0.01, W1 = 7.89, ZF = -0.3;
  // Oblique lot edges
  const xl = z => 0.7 * z / 14.5;
  const xr = z => 7.9 - 0.2 * z / 13.9;
  const zb = x => 14.5 - (x - 0.7) * 0.6 / 7;
  const izq = (z0, z1, y0, y1, off, m, c) =>
    cuad([xl(z0) + off, y0, z0], [xl(z1) + off, y0, z1], [xl(z1) + off, y1, z1], [xl(z0) + off, y1, z0], m, c);
  const der = (z0, z1, y0, y1, off, m, c) =>
    cuad([xr(z0) - off, y0, z0], [xr(z1) - off, y0, z1], [xr(z1) - off, y1, z1], [xr(z0) - off, y1, z0], m, c);
  const atras = (x0, x1, y0, y1, off, m, c) =>
    cuad([x0, y0, zb(x0) - off], [x1, y0, zb(x1) - off], [x1, y1, zb(x1) - off], [x0, y1, zb(x0) - off], m, c);

  // ---------- Massing ----------
  caja(0.78, 7.6, 0, 4.05, 1.2, 13.75, 'concreto', GRIS);
  caja(0.78, 7.6, 4.05, 13.0, 0.15, 13.75, 'concreto', GRIS);
  izq(0.06, 14.4, 0, 13.85, 0.07, 'concreto', GRIS);
  der(0.06, 13.85, 0, 13.85, 0.07, 'concreto', 0x85868a);
  atras(0.77, 7.63, 0, 13.85, 0.1, 'concreto', 0x9a9a95);
  cuad([0.05, 13.02, 0], [7.85, 13.02, 0], [7.63, 13.02, 13.8], [0.77, 13.02, 14.39], 'concreto', 0x8d8d88);

  // ---------- Left side: white slab bands and vertical column ----------
  for (const y of [4.45, 7.05, 9.75, 12.25]) {
    izq(0.12, 14.35, y, y + 0.42, 0.045, 'liso', CREMA);
    izq(0.12, 14.35, y - 0.04, y, 0.035, 'liso', 0x3c3e41);
    der(0.12, 13.8, y, y + 0.35, 0.045, 'concreto', 0xa5a5a0);
  }
  izq(1.15, 1.45, 0, 13.0, 0.02, 'liso', BLANCO);
  izq(7.4, 7.65, 0, 13.0, 0.02, 'liso', BLANCO);
  izq(0.06, 14.35, 13.77, 13.85, 0.03, 'liso', 0x8b8d8e);

  // ---------- Back: windows on each storey ----------
  for (const y of [1.2, 5.3, 8.1, 10.8]) {
    for (let i = 0; i < 3; i++) {
      const a = 1.25 + i * 2.1;
      atras(a - 0.07, a + 1.67, y - 0.07, y + 1.37, 0.07, 'metal', BLANCO);
      atras(a, a + 0.77, y, y + 1.3, 0.04, 'vidrio', VISION);
      atras(a + 0.83, a + 1.6, y, y + 1.3, 0.04, 'vidrio', VISION);
    }
  }

  // ---------- Projecting curtain wall ----------
  caja(W0, W1, 4.05, 12.8, ZF, 0.16, 'liso', NAVY);
  cuad([W0, 4.04, ZF], [W1, 4.04, ZF], [W1, 4.04, 0.16], [W0, 4.04, 0.16], 'liso', 0x8f9294);
  const niveles = [4.1, 5.15, 7.15, 8.0, 9.95, 10.8, 12.4, 12.8];
  const N = 6, mod = (W1 - W0) / N;
  for (let k = 0; k < 7; k++) {
    const vision = k % 2 === 1;
    for (let i = 0; i < N; i++) {
      const a = W0 + i * mod;
      const color = vision ? (((i + k) % 3 === 0) ? 0x52647a : VISION) : (((i + k) % 2) ? 0x172c55 : NAVY);
      pano('frente', a, a + mod, niveles[k], niveles[k + 1], ZF - 0.015, 'vidrio', color);
    }
  }
  for (let i = 1; i < N; i++) {
    const x = W0 + i * mod;
    caja(x - 0.015, x + 0.015, 4.1, 12.8, ZF - 0.035, ZF, 'metal', 0x65717e);
  }
  for (const y of niveles) {
    caja(W0, W1, y - 0.035, y + 0.035, ZF - 0.08, ZF, 'metal', BLANCO);
  }
  // White corner profiles
  caja(W0, W0 + 0.07, 4.05, 12.8, ZF - 0.06, ZF, 'metal', BLANCO);
  caja(W1 - 0.07, W1, 4.05, 12.8, ZF - 0.06, ZF, 'metal', BLANCO);
  // Pairs of small opening lights at the lower left of each vision strip
  for (const y of [5.15, 8.0, 10.8]) {
    for (let i = 0; i < 2; i++) {
      const a = W0 + 0.07 + i * 0.63;
      ventana('frente', a, a + 0.62, y + 0.03, y + 0.36, ZF - 0.02,
        {vidrio: 0x5b6c80, marco: BLANCO, grosor: 0.045, saliente: 0.05});
    }
    caja(W0 + 1.3, W1, y + 0.33, y + 0.36, ZF - 0.05, ZF, 'metal', 0xb5bcc2);
  }

  // ---------- Concrete crown ----------
  caja(W0, W1, 12.8, 13.85, ZF, 0.1, 'concreto', CONC);
  caja(W0, W1, 13.8, 13.88, ZF - 0.04, 0.12, 'concreto', 0xc3c3bd);
  for (let i = 1; i < N; i++) {
    const x = W0 + i * mod;
    pano('frente', x - 0.01, x + 0.01, 12.85, 13.8, ZF - 0.01, 'liso', 0x91918b);
  }
  aviso('frente', 6.2, 7.2, 12.98, 13.62, ZF - 0.03, 'SE ARRIENDA', {fondo: 0xc9b878, tinta: 0x6b4a2c});

  // ---------- Ground floor ----------
  caja(0.05, 7.85, 3.8, 4.05, 0.03, 1.25, 'liso', 0xc9c9c2);
  caja(W0, 0.33, 0, 3.8, 0, 1.25, 'liso', 0xd2d1ca);
  caja(5.3, 5.85, 0, 3.8, 0, 1.25, 'liso', 0xcac8be);
  caja(7.55, W1, 0, 3.8, 0, 1.25, 'liso', 0xcac8be);
  caja(0.33, 5.3, 0, 3.8, 0.14, 1.25, 'liso', 0x9a917c);
  caja(0.33, 5.3, 0, 0.25, 0.02, 0.2, 'concreto', 0x9b9a94);
  // Papered shopfront glazing
  const ejes = [0.33, 1.05, 2.45, 3.9, 5.3];
  for (let i = 0; i < 4; i++) {
    const a = ejes[i], b = ejes[i + 1];
    ventana('frente', a, b, 0.25, 2.6, 0.12,
      {vidrio: i % 2 ? 0xa39a82 : 0x979079, marco: 0xb9bab4, grosor: 0.05, saliente: 0.06});
    ventana('frente', a, b, 2.6, 3.8, 0.12,
      {vidrio: i === 0 ? 0x6d705f : 0x7d7862, marco: 0xb9bab4, grosor: 0.05, saliente: 0.06});
  }

  // Graffiti: silver letters with black outline
  const poli = (pts, z, c) => {
    for (let i = 1; i < pts.length - 1; i += 2) {
      const d = pts[Math.min(i + 2, pts.length - 1)];
      cuad([pts[0][0], pts[0][1], z], [pts[i][0], pts[i][1], z], [pts[i + 1][0], pts[i + 1][1], z], [d[0], d[1], z], 'liso', c);
    }
  };
  const letra = (cx, cy, rx, ry, giro, s) => {
    const forma = e => {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const t = i * Math.PI / 5;
        const r = 1 + 0.12 * Math.cos(3 * t + s);
        const u = Math.cos(t) * (rx * r + e), v = Math.sin(t) * (ry * r + e);
        pts.push([cx + u + giro * v, cy + v]);
      }
      return pts;
    };
    poli(forma(0.06), 0.052 - s * 0.003, 0x1c1c20);
    poli(forma(0), 0.050 - s * 0.003, 0xb9bbbd);
    const z = 0.0485 - s * 0.003;
    const trazo = (x0, y0, x1, y1) =>
      cuad([cx + x0 * rx, cy + y0 * ry, z], [cx + x0 * rx + 0.045, cy + y0 * ry, z],
        [cx + x1 * rx + 0.045, cy + y1 * ry, z], [cx + x1 * rx, cy + y1 * ry, z], 'liso', 0x232328);
    trazo(-0.45, 0.55, -0.1, -0.35);
    trazo(-0.1, -0.35, 0.35, 0.5);
    if (s % 2) trazo(0.35, 0.1, 0.15, -0.65);
  };
  letra(0.82, 1.45, 0.32, 0.82, 0.1, 0);
  letra(1.35, 1.35, 0.31, 0.78, -0.12, 1);
  letra(1.88, 1.45, 0.33, 0.7, 0.12, 2);
  letra(2.42, 1.35, 0.33, 0.82, -0.08, 3);
  letra(3.3, 1.5, 0.34, 0.72, 0.1, 0);
  letra(3.82, 1.3, 0.34, 0.75, -0.1, 1);
  letra(4.35, 1.45, 0.34, 0.7, 0.1, 2);
  letra(4.8, 1.4, 0.3, 0.75, -0.1, 3);

  // Recessed entrance on the right
  pano('frente', 5.85, 7.55, 0, 3.8, 1.18, 'liso', 0x202226);
  ventana('frente', 5.9, 7.5, 2.65, 3.75, 1.15, {vidrio: 0x343c43, marco: 0x8d9294, nx: 2});
  ventana('frente', 5.9, 6.7, 0.08, 2.6, 1.15, {vidrio: 0x29323a, marco: 0x8d9294});
  ventana('frente', 6.7, 7.5, 0.08, 2.6, 1.15, {vidrio: 0x29323a, marco: 0x8d9294});
  caja(6.6, 6.64, 1.0, 1.5, 1.04, 1.12, 'metal', 0xc8cacc);
  caja(6.76, 6.8, 1.0, 1.5, 1.04, 1.12, 'metal', 0xc8cacc);
  caja(5.85, 7.55, 0, 0.08, 0.05, 1.2, 'concreto', 0x9b9a94);

  // ---------- Set-back glazed top floor ----------
  const T0 = 1.0, T1 = 13.4, YB = 13.0, YT = 15.45;
  caja(0.85, 7.5, YB, YT, T0 + 0.12, T1 - 0.1, 'liso', 0x929b9f);
  izq(T0, T1, YB, YT, 0.09, 'vidrio', 0xa9b7bc);
  der(T0, T1, YB, YT, 0.09, 'concreto', 0xa3a39d);
  pano('fondo', 0.74, 7.61, YB, YT, T1, 'concreto', 0xa3a39d);
  ventana('fondo', 1.6, 3.6, 13.9, 15.1, T1, {vidrio: VISION, marco: BLANCO, nx: 2});
  ventana('fondo', 4.6, 6.6, 13.9, 15.1, T1, {vidrio: VISION, marco: BLANCO, nx: 2});
  ventana('frente', 0.14, 7.79, YB, YT, T0 + 0.08,
    {vidrio: 0x66747c, marco: BLANCO, grosor: 0.08, nx: 6});
  for (let i = 0; i <= 8; i++) {
    const z = T0 + i * (T1 - T0 - 0.1) / 8;
    izq(z, z + 0.1, YB, YT, 0.05, 'metal', 0xe3e5e3);
  }
  izq(T0, T1, 13.85, 13.95, 0.045, 'metal', 0xe3e5e3);
  izq(T0, T1, 15.32, YT, 0.045, 'metal', 0xe3e5e3);

  // Roof slab with light fascia, following the lot
  const R0 = 0.7, R1 = 13.65, Y0 = 15.45, Y1 = 15.7;
  const a = [xl(R0) + 0.02, R0], b = [xr(R0) - 0.02, R0], c = [xr(R1) - 0.02, R1], d = [xl(R1) + 0.02, R1];
  cuad([a[0], Y1, a[1]], [b[0], Y1, b[1]], [c[0], Y1, c[1]], [d[0], Y1, d[1]], 'metal', 0xa8aba9);
  cuad([a[0], Y0, a[1]], [b[0], Y0, b[1]], [c[0], Y0, c[1]], [d[0], Y0, d[1]], 'liso', 0x9b9e9c);
  for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]]) {
    cuad([p[0], Y0, p[1]], [q[0], Y0, q[1]], [q[0], Y1, q[1]], [p[0], Y1, p[1]], 'metal', 0xcfd1cc);
  }
  for (let i = 1; i < 8; i++) {
    const z = R0 + i * (R1 - R0) / 8;
    caja(0.8, 7.55, Y1 - 0.02, Y1 + 0.04, z - 0.03, z + 0.03, 'metal', 0xb9bcba);
  }

  // Black water tank near the front of the roof
  const tx = 2.3, tz = 2.1;
  const anillo = (r, y) => {
    const pts = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      pts.push([tx + r * Math.cos(t), y, tz + r * Math.sin(t)]);
    }
    return pts;
  };
  const perfiles = [anillo(0.55, 15.66), anillo(0.65, 16.3), anillo(0.7, 16.32), anillo(0.7, 16.42), anillo(0.25, 16.6)];
  for (let k = 0; k < perfiles.length - 1; k++) {
    for (let i = 0; i < 12; i++) {
      const j = (i + 1) % 12;
      cuad(perfiles[k][i], perfiles[k][j], perfiles[k + 1][j], perfiles[k + 1][i], 'liso', k === 2 ? 0x34363a : 0x232528);
    }
  }
  const tapa = perfiles[4];
  for (let i = 1; i < 11; i += 2) {
    cuad(tapa[0], tapa[i], tapa[i + 1], tapa[Math.min(i + 2, 11)], 'liso', 0x2b2d30);
  }
}
