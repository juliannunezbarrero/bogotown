export const medidas = { ancho: 15, fondo: 37.6, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, REMATE = 0xf2f2f3, LATERAL = 0xd4d5d6;
  const AZUL = 0x2c60b4, AZULOSC = 0x24509a, LETRERO = 0x2f6bc4;
  const VIDRIO = 0x33424a, OSCURO = 0x24272b, LETRA = 0xf4f4f4;

  // ---------- Main volumes ----------
  caja(0, 15, 0, 8.3, 1.8, 37.6, 'concreto', LATERAL);
  caja(0, 4.9, 0, 4.4, 0, 1.8, 'liso', BLANCO);
  caja(9.5, 15, 0, 4.4, 0, 1.8, 'liso', BLANCO);
  caja(4.9, 9.5, 2.65, 4.4, 0.1, 1.8, 'liso', AZUL);
  caja(0, 15, 4.4, 8.3, 0.35, 1.8, 'liso', BLANCO);

  // Stepped facade parapet
  caja(0, 15, 4.4, 9.2, 0, 0.35, 'liso', BLANCO);
  caja(0, 3.9, 9.2, 9.75, 0, 0.35, 'liso', BLANCO);
  caja(10.8, 15, 9.2, 9.75, 0, 0.35, 'liso', BLANCO);
  caja(0, 3.95, 9.75, 9.83, -0.06, 0.4, 'liso', REMATE);
  caja(10.75, 15, 9.75, 9.83, -0.06, 0.4, 'liso', REMATE);
  caja(3.9, 4.5, 9.2, 9.27, -0.06, 0.4, 'liso', REMATE);
  caja(9.95, 10.8, 9.2, 9.27, -0.06, 0.4, 'liso', REMATE);

  // ---------- Low gabled roof hidden behind the parapet ----------
  const zr0 = 0.35, zr1 = 37.6, ye = 8.3, yr = 9.1;
  cuad([0, ye, zr0], [7.5, yr, zr0], [7.5, yr, zr1], [0, ye, zr1], 'metal', 0x9a9fa3);
  cuad([15, ye, zr0], [7.5, yr, zr0], [7.5, yr, zr1], [15, ye, zr1], 'metal', 0x9a9fa3);
  cuad([0, ye, zr1], [7.5, ye, zr1], [7.5, yr, zr1], [3.75, (ye + yr) / 2, zr1], 'concreto', LATERAL);
  cuad([15, ye, zr1], [7.5, ye, zr1], [7.5, yr, zr1], [11.25, (ye + yr) / 2, zr1], 'concreto', LATERAL);
  caja(7.3, 7.7, 9.02, 9.15, 0.35, 37.6, 'metal', 0x858a8e);
  const yTecho = (x) => ye + (yr - ye) * (1 - Math.abs(x - 7.5) / 7.5);
  for (let i = 0; i < 5; i++) {
    const z = 5 + i * 6.6;
    for (const [a, b] of [[1.5, 6], [9, 13.5]]) {
      cuad([a, yTecho(a) + 0.03, z], [b, yTecho(b) + 0.03, z],
           [b, yTecho(b) + 0.03, z + 1.1], [a, yTecho(a) + 0.03, z + 1.1], 'liso', 0xc9d3d6);
    }
  }

  // ---------- Blue ground-floor frame ----------
  for (const [a, b] of [[0, 0.3], [2.2, 2.45], [4.5, 4.9], [9.5, 9.9], [12.15, 12.4], [14.6, 15]]) {
    caja(a, b, 0, 4.4, -0.14, 0, 'liso', AZUL);
  }
  caja(0, 15, 4.12, 4.42, -0.17, 0.1, 'liso', AZUL);
  const vanos = [[0.3, 2.2], [2.45, 4.5], [9.9, 12.15], [12.4, 14.6]];
  for (const [a, b] of vanos) {
    caja(a, b, 0, 0.78, -0.12, 0, 'liso', AZUL);
    caja(a, b, 0.78, 0.85, -0.17, 0, 'liso', AZULOSC);
    caja(a, b, 3.82, 4.12, -0.1, 0, 'metal', AZULOSC);
    pano('frente', a, b, 3.95, 3.98, -0.105, 'liso', 0x1c3f7c);
    ventana('frente', a, b, 0.85, 3.82, 0,
      { vidrio: VIDRIO, marco: AZUL, grosor: 0.07, saliente: 0.06, nx: 3, ny: 2 });
  }
  // Small notices on the glass and pier
  pano('frente', 3.85, 4.15, 1.25, 2.15, -0.08, 'liso', 0x4fa3d8);
  pano('frente', 3.9, 4.1, 1.6, 1.8, -0.085, 'liso', 0xeef2f4);
  caja(9.6, 9.76, 3.15, 3.65, -0.24, -0.14, 'metal', AZULOSC);

  // ---------- Central vehicle entrance ----------
  // Two louvred panels over the opening
  for (const [a, b] of [[4.95, 7.15], [7.25, 9.45]]) {
    caja(a, b, 2.75, 4.08, 0.03, 0.1, 'metal', 0x3a6fb2);
    for (let k = 1; k < 13; k++) {
      const y = 2.75 + k * 0.1;
      pano('frente', a, b, y, y + 0.025, 0.024, 'liso', 0x25518f);
    }
    for (let k = 0; k <= 3; k++) {
      const x = a + (b - a - 0.05) * k / 3;
      caja(x, x + 0.05, 2.75, 4.08, -0.02, 0.05, 'metal', AZUL);
    }
  }
  caja(4.9, 9.5, 2.62, 2.75, -0.06, 0.12, 'metal', AZULOSC);
  // Recess: dark jambs, ceiling and glazed back
  pano('der', 0.12, 1.8, 0, 2.62, 4.91, 'liso', 0x6d7074);
  pano('izq', 0.12, 1.8, 0, 2.62, 9.49, 'liso', 0x6d7074);
  pano('frente', 4.9, 9.5, 0, 2.65, 1.78, 'liso', OSCURO);
  ventana('frente', 5.0, 9.4, 0.05, 2.55, 1.77,
    { vidrio: 0x252d32, marco: 0xb9bcbe, grosor: 0.07, saliente: 0.05, nx: 5, ny: 1 });
  // Street number
  aviso('frente', 7.6, 9.1, 4.15, 4.39, -0.18, '138  83', { fondo: AZUL, tinta: 0x15233d });
  aviso('frente', 5.6, 6.4, 4.2, 4.32, -0.18, 'CORONA', { fondo: 0xb9b49a, tinta: 0x333333 });

  // ---------- Large projecting Corona sign ----------
  const zs = -0.45;
  caja(4.5, 9.95, 5.2, 10.3, zs, 0.3, 'liso', LETRERO);
  for (const y of [8.65, 9.8]) pano('frente', 4.5, 9.95, y, y + 0.025, zs - 0.006, 'liso', 0x234f94);

  // Raised lettering "corona"
  const zl = zs - 0.14, yc = 7.1, R = 0.35, g = 0.17, ri = R - g;
  const arco = (cx, cy, g0, g1, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const t1 = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      const P = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      cuad(P(ri, t0, zl), P(R, t0, zl), P(R, t1, zl), P(ri, t1, zl), 'liso', LETRA);
      cuad(P(R, t0, zl), P(R, t0, zs), P(R, t1, zs), P(R, t1, zl), 'liso', 0xd3d6da);
      cuad(P(ri, t0, zl), P(ri, t0, zs), P(ri, t1, zs), P(ri, t1, zl), 'liso', 0xc3c8cf);
    }
  };
  const palo = (x, y0, y1) => caja(x, x + g, y0, y1, zl - 0.004, zs, 'liso', LETRA);
  const sep = 0.136;
  let x = 4.8;
  arco(x + R, yc, 48, 312, 14);              // c
  x += 2 * R + sep;
  arco(x + R, yc, 0, 360, 20);               // o
  x += 2 * R + sep;
  palo(x, yc - R, yc + R);                   // r
  arco(x + R, yc, 75, 180, 6);
  x += 0.45 + sep;
  arco(x + R, yc, 0, 360, 20);               // o
  x += 2 * R + sep;
  palo(x, yc - R, yc + R);                   // n
  arco(x + R, yc, 0, 180, 10);
  palo(x + 2 * R - g, yc - R, yc);
  x += 2 * R + sep;
  arco(x + R, yc, 0, 360, 20);               // a
  palo(x + 2 * R - g, yc - R, yc + R);

  // ---------- MetroCeramicas logo ----------
  const capsula = (ax, ay, bx, by, r, z, color) => {
    const t = Math.atan2(by - ay, bx - ax);
    const pts = [];
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const u = t - Math.PI / 2 + Math.PI * i / n;
      pts.push([bx + r * Math.cos(u), by + r * Math.sin(u)]);
    }
    for (let i = 0; i <= n; i++) {
      const u = t + Math.PI / 2 + Math.PI * i / n;
      pts.push([ax + r * Math.cos(u), ay + r * Math.sin(u)]);
    }
    const q = (p, zz) => [p[0], p[1], zz];
    cuad(q(pts[0], z), q(pts[n], z), q(pts[n + 1], z), q(pts[2 * n + 1], z), 'liso', color);
    for (const [cx, cy, o] of [[bx, by, 0], [ax, ay, n + 1]]) {
      for (let i = 0; i < n; i += 2) {
        cuad([cx, cy, z], q(pts[o + i], z), q(pts[o + i + 1], z), q(pts[o + i + 2], z), 'liso', color);
      }
    }
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], s = pts[(i + 1) % pts.length];
      cuad(q(p, z), q(s, z), q(s, 0), q(p, 0), 'liso', 0x274f8c);
    }
  };
  capsula(11.6, 8.42, 11.68, 7.66, 0.27, -0.100, 0x3f7cc6);
  capsula(12.55, 8.42, 12.66, 7.66, 0.27, -0.106, 0x3a78c0);
  capsula(10.6, 7.62, 11.6, 8.42, 0.27, -0.112, 0x2b559c);
  capsula(11.68, 7.66, 12.55, 8.42, 0.27, -0.118, 0x4a8fd0);
  capsula(12.66, 7.66, 12.92, 7.94, 0.27, -0.124, 0x5a9fd8);
  aviso('frente', 10.3, 14.65, 6.62, 7.15, -0.02, 'MetroCeramicas', { fondo: BLANCO, tinta: 0x2c5c9c });

  // ---------- Side party walls: subtle structural joints ----------
  for (let i = 1; i < 6; i++) {
    const z = 1.8 + i * 5.95;
    pano('izq', z, z + 0.05, 0, 8.3, 0, 'liso', 0xb9babb);
    pano('der', z, z + 0.05, 0, 8.3, 15, 'liso', 0xb9babb);
  }

  // ---------- Back (inferred) ----------
  rejilla(0.8, 14.2, 5.4, 6.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 37.6 - 0.07,
      { vidrio: VIDRIO, marco: 0x8b9094, saliente: 0.06, nx: 3, ny: 1 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 37.6, 'vidrio', VIDRIO);
  }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 5.5, 9.5, 0, 3.4, 37.6, 'metal', 0x7f868c);
  pano('fondo', 11.5, 12.5, 0, 2.2, 37.6, 'metal', AZULOSC);
}
