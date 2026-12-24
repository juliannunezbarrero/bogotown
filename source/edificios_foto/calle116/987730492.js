export const medidas = { ancho: 33.2, fondo: 16.8, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2a2322, NERV = 0x3a302e, OXIDO = 0x5e3a2b, TOLDO = 0x5f4c46, COSTURA = 0x4b3b37;
  const BLANCO = 0xe4e4e0, ALU = 0xc4c4c0, MADERA = 0x4a3024, FILM = 0x1e2126, CORTEN = 0x74452f;
  const TINTA = 0xd2d2d4, MURO = 0x352a27, ROOF = 0x77736e;
  const H = 4.9, ZF = 1.2;

  // ---------- main volumes ----------
  caja(0.4, 32.75, 0, 4.5, 1.25, 7.9, 'liso', MURO);
  caja(0.4, 31.9, 0, 4.5, 7.9, 12.6, 'liso', MURO);
  caja(0.4, 30.9, 0, 4.5, 12.6, 16.6, 'liso', MURO);
  techo(0.4, 32.75, 1.4, 7.9, 4.52, 'concreto', ROOF);
  techo(0.4, 31.9, 7.9, 12.6, 4.52, 'concreto', ROOF);
  techo(0.4, 30.9, 12.6, 16.6, 4.52, 'concreto', ROOF);

  // ---------- white party wall on the left ----------
  caja(0.2, 0.42, 0, 4.65, 1.45, 16.7, 'liso', BLANCO);
  for (let k = 1; k < 11; k++) pano('izq', 1.46, 16.68, k * 0.42, k * 0.42 + 0.02, 0.19, 'liso', 0xc2c2be);
  caja(0.2, 0.5, 0, H, 1.0, 1.47, 'liso', OXIDO);

  // ---------- corrugated fascia ----------
  caja(0.5, 33.0, 3.4, H, ZF, 1.42, 'metal', NEGRO);
  caja(32.74, 33.0, 2.5, H, 1.42, 7.9, 'metal', NEGRO);
  caja(31.89, 32.1, 2.5, H, 7.9, 12.55, 'metal', NEGRO);
  caja(31.89, 33.0, 2.5, H, 7.75, 7.9, 'metal', NEGRO);
  caja(30.89, 32.1, 2.5, H, 12.4, 12.58, 'metal', NEGRO);
  caja(30.89, 31.05, 2.5, H, 12.58, 16.7, 'metal', NEGRO);
  caja(0.4, 31.05, 4.4, H - 0.2, 16.55, 16.75, 'liso', 0x4a4340);
  for (let i = 0; i < 147; i++) {
    const x = 0.6 + i * 0.22;
    caja(x, x + 0.09, 3.42, H + 0.03, ZF - 0.05, ZF + 0.01, 'metal', NERV);
  }
  for (let i = 0; i < 14; i++) {
    const x = 1.6 + i * 2.35;
    if (x > 27 && x < 32.1) continue;
    caja(x, x + 0.07, 3.42, H, ZF - 0.08, ZF + 0.01, 'liso', OXIDO);
  }
  for (let i = 0; i < 28; i++) {
    const z = 1.5 + i * 0.225;
    caja(32.99, 33.05, 2.52, H + 0.03, z, z + 0.09, 'metal', NERV);
  }
  for (let i = 0; i < 20; i++) {
    const z = 7.95 + i * 0.225;
    caja(32.08, 32.1, 2.52, H, z, z + 0.09, 'metal', NERV);
  }
  caja(32.96, 33.06, 2.5, H + 0.03, 1.14, 1.24, 'liso', OXIDO);

  // ---------- logo ----------
  caja(28.72, 32.1, 3.85, 4.65, 1.13, ZF, 'metal', NEGRO);
  aviso('frente', 28.75, 32.05, 3.88, 4.62, 1.115, 'La Bonga del Sinú', { fondo: NEGRO, tinta: TINTA });
  caja(27.1, 28.72, 3.85, 4.68, 1.13, ZF, 'metal', NEGRO);
  const lx = 27.92, lz = 1.11;
  const copa = [[0.72, 0], [0.7, 0.14], [0.56, 0.28], [0.34, 0.39], [0.12, 0.43]];
  for (let i = 0; i < copa.length - 1; i++) {
    const a = copa[i], b = copa[i + 1], y = 4.17;
    cuad([lx - a[0], y + a[1], lz], [lx + a[0], y + a[1], lz], [lx + b[0], y + b[1], lz], [lx - b[0], y + b[1], lz], 'liso', TINTA);
  }
  cuad([lx - 0.13, 3.95, lz], [lx + 0.13, 3.95, lz], [lx + 0.07, 4.18, lz], [lx - 0.07, 4.18, lz], 'liso', TINTA);
  pano('frente', lx - 0.62, lx + 0.62, 3.92, 3.955, lz, 'liso', TINTA);

  // ---------- glazed ground floor behind the awnings ----------
  const tramos = [[0.5, 10.0, 4], [10.2, 19.3, 4], [21.0, 32.9, 5]];
  for (const [a, b, n] of tramos) {
    const fin = Math.min(b, 32.7), w = (fin - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * w;
      ventana('frente', x + 0.12, x + w - 0.12, 0.75, 3.05, 1.25, { vidrio: 0x39444a, marco: MADERA, nx: 2, ny: 1 });
    }
  }

  // ---------- awnings ----------
  const ZA = -1.2, YA = 2.6, YB = 3.55;
  const lateral = (x, s, color, mat, marco) => {
    const o = x + s * 0.015;
    cuad([x, 1.75, ZA], [x, YA, ZA], [x, YB, ZF], [x, 1.95, ZF], mat, color);
    cuad([o, YA - 0.1, ZA], [o, YA + 0.03, ZA], [o, YB + 0.03, ZF], [o, YB - 0.1, ZF], 'metal', marco);
    cuad([o, 1.75, ZA], [o, 1.81, ZA], [o, 2.01, ZF], [o, 1.95, ZF], 'metal', marco);
    cuad([o, 1.75, ZA], [o, YA, ZA], [o, YA, ZA + 0.07], [o, 1.75, ZA + 0.07], 'metal', marco);
    cuad([o, 1.95, ZF - 0.06], [o, YB, ZF - 0.06], [o, YB, ZF], [o, 1.95, ZF], 'metal', marco);
  };
  tramos.forEach(([a0, b, n], t) => {
    const a = t === 0 ? 0.35 : a0;
    inclinado(a, b, YA, ZA, YB, ZF, 'liso', TOLDO);
    cuad([a, YA - 0.04, ZA], [b, YA - 0.04, ZA], [b, YB - 0.04, ZF], [a, YB - 0.04, ZF], 'liso', COSTURA);
    const m = Math.round((b - a) / 1.2);
    for (let i = 1; i < m; i++) {
      const x = a + (b - a) * i / m;
      inclinado(x - 0.02, x + 0.02, YA + 0.015, ZA, YB + 0.015, ZF, 'liso', COSTURA);
    }
    caja(a, b, YB - 0.06, YB + 0.05, ZF - 0.12, ZF + 0.02, 'metal', 0x8d8a86);
    caja(a, b, 2.5, 2.62, -1.27, -1.14, 'metal', ALU);
    // dark plastic curtain hanging from the front bar
    const w = (b - a) / (n * 2);
    for (let i = 0; i < n * 2; i++) {
      const x = a + i * w;
      pano('frente', x + 0.01, x + w - 0.01, 1.4 + 0.06 * (i % 3), 2.52, -1.16, 'vidrio', FILM);
      if (i > 0) pano('frente', x - 0.02, x + 0.02, 1.46, 2.5, -1.175, 'liso', 0x121316);
    }
    // timber posts
    for (let i = 0; i <= n; i++) {
      const x = Math.min(Math.max(a + (b - a) * i / n, a + 0.06), b - 0.06);
      caja(x - 0.05, x + 0.05, 0, 2.7, -0.87, -0.76, 'liso', MADERA);
    }
  });
  lateral(0.35, -1, 0x37363a, 'liso', 0x77757a);
  lateral(10.0, 1, 0x4b3f3c, 'liso', 0x8d8a86);
  lateral(10.2, -1, 0x4b3f3c, 'liso', 0x8d8a86);
  lateral(19.3, 1, 0x4b3f3c, 'liso', 0x8d8a86);
  lateral(21.0, -1, 0x4b3f3c, 'liso', 0x8d8a86);
  lateral(32.9, 1, 0x4a5355, 'vidrio', ALU);

  // ---------- entrance ----------
  caja(19.3, 21.0, 2.85, 3.0, -0.7, 1.25, 'liso', NEGRO);
  caja(19.32, 19.46, 0, 2.9, -0.7, 1.25, 'liso', MADERA);
  caja(20.84, 20.98, 0, 2.9, -0.7, 1.25, 'liso', MADERA);
  ventana('frente', 19.5, 20.8, 0.05, 2.7, 1.25, { vidrio: 0x2c3438, marco: OXIDO, grosor: 0.09, nx: 2, ny: 1 });
  caja(20.08, 20.11, 0.95, 1.5, 1.1, 1.25, 'metal', ALU);
  caja(20.19, 20.22, 0.95, 1.5, 1.1, 1.25, 'metal', ALU);
  // round hanging sign
  const disco = (cx, cy, r, z, color) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) * Math.PI / 6;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[11 - i], 'liso', color);
  };
  disco(21.4, 2.62, 0.38, -1.285, 0xe6e4de);
  disco(21.4, 2.66, 0.2, -1.3, 0x4a3b36);
  pano('frente', 21.37, 21.43, 2.36, 2.5, -1.3, 'liso', 0x4a3b36);

  // ---------- corten planters with foliage ----------
  const verdes = [0x3f6b2c, 0x54803a, 0x2f5525, 0x6b9145, 0x47752f];
  let s = 0;
  const hoja = (x, z, dx, dy, dz, w) => {
    const b = [x, 0.72, z];
    const tx = Math.min(33.1, Math.max(0.25, x + dx)), tz = Math.max(-1.48, z + dz);
    const mx = (x + tx) / 2, mz = (z + tz) / 2, my = 0.72 + dy / 2;
    cuad(b, [Math.max(0.22, mx - w), my, mz], [tx, 0.72 + dy, tz], [Math.min(33.15, mx + w), my, mz], 'liso', verdes[s % 5]);
  };
  const jardineras = [[0.4, 10.0, 4], [10.2, 19.2, 4], [21.1, 32.3, 5]];
  for (const [a, b, n] of jardineras) {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w + 0.03, x1 = a + (i + 1) * w - 0.03;
      caja(x0, x1, 0, 0.7, -1.42, -0.85, 'metal', CORTEN);
      caja(x0, x1, 0.6, 0.72, -1.445, -1.4, 'metal', 0x603726);
      caja(x0 + 0.05, x1 - 0.05, 0.68, 0.95, -1.36, -0.88, 'liso', 0x2c4a22);
      for (let k = 0; k < 28; k++) {
        s++;
        const r1 = Math.sin(s * 12.9), r2 = Math.sin(s * 7.3 + 1), r3 = Math.sin(s * 4.7 + 2);
        const x = x0 + 0.1 + (x1 - x0 - 0.2) * (k + 0.5) / 28;
        hoja(x, -1.14 + 0.2 * r1, 0.32 * r2, 0.52 + 0.25 * r3, -0.18 + 0.2 * r1, 0.1 + 0.04 * r2);
      }
    }
  }
  // return planter at the right corner, splayed
  cuad([32.27, 0, -1.42], [33.05, 0, -0.6], [33.05, 0.7, -0.6], [32.27, 0.7, -1.42], 'metal', CORTEN);
  caja(32.27, 33.05, 0, 0.7, -0.6, 1.1, 'metal', CORTEN);
  cuad([32.27, 0.7, -1.42], [33.05, 0.7, -0.6], [32.27, 0.7, -0.6], [32.27, 0.7, -1.0], 'liso', 0x2c4a22);
  caja(32.32, 33.0, 0.68, 0.95, -0.55, 1.05, 'liso', 0x2c4a22);
  for (let k = 0; k < 30; k++) {
    s++;
    const r1 = Math.sin(s * 12.9), r2 = Math.sin(s * 7.3 + 1), r3 = Math.sin(s * 4.7 + 2);
    hoja(32.68 + 0.25 * r1, -0.5 + k * 0.05, 0.3 * r2, 0.5 + 0.22 * r3, 0.15 * r3, 0.11);
  }

  // ---------- right side ----------
  for (let i = 0; i < 3; i++) {
    const z = 1.6 + i * 1.55;
    ventana('der', z, z + 1.35, 0.75, 2.4, 32.75, { vidrio: 0x39444a, marco: MADERA, nx: 2, ny: 1 });
  }
  ventana('der', 6.4, 7.4, 0.03, 2.3, 32.75, { vidrio: 0x2c3438, marco: OXIDO, nx: 1, ny: 2 });
  for (const z of [1.45, 3.05, 4.6, 6.15, 7.65]) caja(32.7, 32.86, 0, 2.55, z - 0.06, z + 0.06, 'liso', MADERA);
  for (let i = 0; i < 2; i++) ventana('der', 8.5 + i * 2, 9.9 + i * 2, 0.9, 2.3, 31.9, { vidrio: 0x39444a, marco: MADERA, nx: 2, ny: 1 });

  // ---------- back ----------
  for (let i = 0; i < 6; i++) {
    const x = 2.5 + i * 4.8;
    ventana('fondo', x, x + 1.6, 2.2, 3.1, 16.6, { vidrio: 0x46525a, marco: 0x2b2726, nx: 2, ny: 1 });
  }
  caja(15.2, 16.3, 0, 2.15, 16.55, 16.66, 'metal', 0x55504c);

  // ---------- low rooftop equipment ----------
  caja(8, 9.6, 4.5, 4.88, 9, 10.2, 'metal', 0xa3a5a5);
  caja(20, 21.4, 4.5, 4.88, 10, 11.2, 'metal', 0xa3a5a5);
  caja(9.6, 20, 4.5, 4.75, 10.05, 10.2, 'metal', 0x8b8d8d);
}
