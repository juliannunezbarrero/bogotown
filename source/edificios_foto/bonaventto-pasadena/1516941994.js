export const medidas = { ancho: 13.0, fondo: 13.8, alto: 7.58 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e2, TRIM = 0xf0efeb, RED = 0x9c4b3f, RED2 = 0x7f392f, DARK = 0x24272a;
  const GL = 0x8d999c, BLIND = 0xb4bcbe, FR = 0xf1f1ee, JOINT = 0x857252;
  const RX = 5.0, RY = 7.2, B = 13.6;
  const roofY = x => x <= RX ? 5.7 + 0.3 * x : RY - 0.5125 * (x - RX);
  const dormY = x => 7.5 - 0.29 * (x - RX);

  // ---------- Ground floor (stone, set back slightly under the upper floor) ----------
  caja(0.6, 6.9, 0, 2.75, 0.15, B, 'liso', JOINT);
  caja(8.2, 12.3, 0, 2.75, 0.15, B, 'liso', JOINT);
  caja(6.9, 8.2, 0, 2.75, 1.0, B, 'liso', 0xa58e6b);
  caja(6.9, 8.2, 0, 0.5, 0.15, 1.0, 'concreto', 0x9b9a94);

  // irregular stone slabs
  const pal = [0xc9b184, 0xb99f73, 0xd2bf98, 0xbfa984, 0xa9966f, 0xcbb07a, 0xb5a88c, 0xc4a570];
  const stones = (cara, a0, a1, y0, y1, p, seed) => {
    const hs = [0.5, 0.36, 0.62, 0.42, 0.52, 0.38, 0.5];
    const ws = [0.72, 0.42, 0.95, 0.55, 0.34, 0.8, 0.48];
    let y = y0, r = 0;
    while (y < y1 - 0.02) {
      let yt = Math.min(y1, y + hs[(r + seed) % 7]);
      if (y1 - yt < 0.15) yt = y1;
      let a = a0, c = 0;
      while (a < a1 - 0.02) {
        let b = Math.min(a1, a + ws[(c * 3 + r * 2 + seed) % 7]);
        if (a1 - b < 0.15) b = a1;
        const k = (c * 5 + r * 3 + seed) % 8;
        if ((c + r * 2 + seed) % 4 === 0 && yt - y > 0.4 && b - a > 0.3) {
          const m = (y + yt) / 2;
          pano(cara, a + 0.012, b - 0.012, y + 0.012, m - 0.012, p, 'liso', pal[k]);
          pano(cara, a + 0.012, b - 0.012, m + 0.012, yt - 0.012, p, 'liso', pal[(k + 3) % 8]);
        } else {
          pano(cara, a + 0.012, b - 0.012, y + 0.012, yt - 0.012, p, 'liso', pal[k]);
        }
        a = b; c++;
      }
      y = yt; r++;
    }
  };
  stones('frente', 0.6, 6.9, 0, 2.7, 0.135, 0);
  stones('frente', 8.2, 12.3, 0, 2.7, 0.135, 3);
  stones('der', 0.15, 4.85, 0, 2.7, 12.315, 2);
  stones('izq', 0.15, 1.3, 0, 2.7, 0.585, 1);
  stones('der', 0.17, 1.0, 0.5, 2.7, 6.915, 4);
  stones('izq', 0.17, 1.0, 0.5, 2.7, 8.185, 5);
  stones('frente', 7.8, 8.2, 0.5, 2.7, 0.985, 1);
  pano('izq', 1.3, B, 0, 2.7, 0.58, 'concreto', W);
  pano('fondo', 0.6, 12.3, 0, 2.7, B + 0.015, 'concreto', W);

  // ---------- Upper floor ----------
  caja(0.4, 12.5, 2.7, 2.95, 0.02, B, 'concreto', W);
  caja(0.4, 6.4, 2.95, 5.6, 0.02, B, 'concreto', W);
  caja(6.4, 8.0, 2.95, 5.4, 1.25, B, 'concreto', W);
  caja(6.4, 8.0, 2.95, 3.25, 0.02, 1.25, 'concreto', W);
  caja(6.4, 8.0, 5.2, 5.4, 0.02, 1.25, 'concreto', W);
  caja(8.0, 9.0, 2.95, 4.95, 0.02, B, 'concreto', W);
  caja(9.0, 10.6, 2.95, 4.1, 0.02, B, 'concreto', W);
  caja(10.6, 12.5, 2.95, 3.15, 0.02, B, 'concreto', W);

  // gable walls, front and back
  const gable = (xa, xb, ya, z) => cuad(
    [xa, ya, z], [xb, ya, z], [xb, roofY(xb) - 0.12, z], [xa, roofY(xa) - 0.12, z], 'concreto', W);
  gable(0.4, 5.0, 2.7, 0);
  gable(5.0, 6.4, 2.7, 0);
  gable(6.4, 8.0, 5.2, 0);
  gable(8.0, 12.5, 2.7, 0);
  pano('frente', 6.4, 8.0, 2.7, 3.25, 0, 'concreto', W);
  gable(0.4, 5.0, 2.7, B + 0.01);
  gable(5.0, 12.5, 2.7, B + 0.01);

  // ---------- Roofs ----------
  const slab = (xa, ya, xb, yb, z0, z1) => {
    const t = 0.26, e = 0.06;
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', RED);
    cuad([xa, ya - t, z0], [xb, yb - t, z0], [xb, yb - t, z1], [xa, ya - t, z1], 'liso', TRIM);
    for (const z of [z0, z1]) {
      cuad([xa, ya - t, z], [xb, yb - t, z], [xb, yb - e, z], [xa, ya - e, z], 'liso', TRIM);
      cuad([xa, ya - e, z], [xb, yb - e, z], [xb, yb, z], [xa, ya, z], 'liso', RED2);
    }
    cuad([xa, ya - t, z0], [xa, ya, z0], [xa, ya, z1], [xa, ya - t, z1], 'liso', TRIM);
    cuad([xb, yb - t, z0], [xb, yb, z0], [xb, yb, z1], [xb, yb - t, z1], 'liso', TRIM);
  };
  const rib = (xa, ya, xb, yb, z, i) => cuad(
    [xa, ya + 0.02, z], [xb, yb + 0.02, z], [xb, yb + 0.02, z + 0.11], [xa, ya + 0.02, z + 0.11],
    'liso', i % 3 === 0 ? 0x8a4136 : (i % 3 === 1 ? 0xaa5a4b : RED2));
  slab(0, roofY(0), RX, RY, -0.4, 13.8);
  slab(RX, RY, 13, roofY(13), -0.4, 13.8);
  for (let i = 0; i < 47; i++) {
    const z = -0.32 + i * 0.3;
    rib(0.02, roofY(0.02), RX, RY, z, i);
    if (z < 4.35) rib(RX, RY, 12.98, roofY(12.98), z, i);
    else rib(10.62, roofY(10.62), 12.98, roofY(12.98), z, i);
  }
  caja(RX - 0.12, RX + 0.12, RY - 0.08, RY + 0.07, -0.4, 4.3, 'liso', RED2);
  // eave gutters
  caja(12.8, 13.0, 2.8, 3.08, -0.4, 13.8, 'liso', TRIM);
  caja(12.3, 12.85, 2.76, 2.84, -0.4, 13.8, 'liso', TRIM);
  caja(0, 0.16, 5.42, 5.68, -0.4, 13.8, 'liso', TRIM);

  // ---------- Long raised dormer on the right side ----------
  caja(RX, 10.6, 4.0, 5.65, 4.5, B, 'concreto', W);
  for (const z of [4.49, B + 0.02]) {
    cuad([RX, 7.0, z], [RX, 7.4, z], [10.6, dormY(10.6) - 0.1, z], [10.6, 4.1, z], 'concreto', W);
  }
  pano('der', 4.5, B, 5.6, 5.8, 10.6, 'concreto', W);
  pano('izq', 4.3, 13.8, 7.0, 7.5, RX, 'concreto', W);
  slab(RX, 7.5, 11.1, dormY(11.1), 4.25, 13.8);
  for (let i = 0; i < 32; i++) rib(RX, 7.5, 11.08, dormY(11.08), 4.3 + i * 0.295, i);
  caja(RX - 0.12, RX + 0.12, 7.4, 7.57, 4.25, 13.8, 'liso', RED2);
  caja(10.98, 11.18, 5.44, 5.71, 4.25, 13.8, 'liso', TRIM);
  caja(10.6, 11.0, 5.5, 5.56, 4.25, 13.8, 'liso', TRIM);

  // ---------- Chimney ----------
  caja(8.5, 9.2, 4.7, 6.65, 3.3, 4.1, 'concreto', 0xd6d3cc);
  caja(8.6, 9.1, 6.65, 6.82, 3.4, 4.0, 'liso', 0x5a4a44);
  caja(8.4, 9.3, 6.82, 6.92, 3.2, 4.2, 'liso', 0x8c5549);

  // ---------- Security lattice helper ----------
  const lattice = (cara, a0, a1, y0, y1, p, nx, ny) => {
    const w = 0.012;
    const P = (a, y) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1) => {
      cuad(P(b0, c0 - w), P(b1, c1 - w), P(b1, c1 + w), P(b0, c0 + w), 'liso', TRIM);
      cuad(P(b0, c1 - w), P(b1, c0 - w), P(b1, c0 + w), P(b0, c1 + w), 'liso', TRIM);
    }, { margenX: 0, margenY: 0 });
  };

  // ---------- Front windows, ground floor ----------
  ventana('frente', 0.66, 2.8, 0.82, 2.66, 0.12, { vidrio: BLIND, marco: FR });
  for (const x of [0.98, 2.42]) caja(x, x + 0.06, 0.86, 2.62, 0.06, 0.13, 'liso', FR);
  lattice('frente', 0.73, 0.98, 0.89, 2.59, 0.085, 1, 6);
  lattice('frente', 2.48, 2.73, 0.89, 2.59, 0.085, 1, 6);
  for (let i = 0; i < 16; i++) {
    const y = 0.95 + i * 0.1;
    pano('frente', 1.06, 2.4, y, y + 0.025, 0.085, 'liso', 0x8f989b);
  }
  caja(0.58, 2.88, 0.74, 0.82, 0.02, 0.16, 'liso', TRIM);
  ventana('izq', 0.2, 1.05, 0.82, 2.66, 0.57, { vidrio: GL, marco: FR });

  ventana('frente', 5.12, 5.58, 1.2, 2.68, 0.12, { vidrio: 0x3f474b, marco: FR, grosor: 0.05 });
  lattice('frente', 5.17, 5.53, 1.25, 2.63, 0.08, 2, 7);
  ventana('frente', 9.4, 9.8, 1.2, 2.62, 0.12, { vidrio: 0x3f474b, marco: FR, grosor: 0.05 });
  lattice('frente', 9.45, 9.75, 1.25, 2.57, 0.08, 2, 7);

  // glazed right corner, wrapping onto the side street
  ventana('frente', 11.15, 12.3, 1.05, 2.62, 0.12, { vidrio: GL, marco: FR });
  lattice('frente', 11.22, 12.23, 1.12, 2.55, 0.08, 4, 5);
  ventana('der', 0.15, 2.35, 1.05, 2.62, 12.33, { vidrio: GL, marco: FR, nx: 2 });
  lattice('der', 0.22, 2.28, 1.12, 2.55, 12.37, 8, 5);
  caja(11.1, 12.42, 0.98, 1.05, 0.03, 0.16, 'liso', TRIM);
  caja(12.29, 12.42, 0.98, 1.05, 0.03, 2.4, 'liso', TRIM);

  // ---------- Entrance: recessed door and steps ----------
  caja(6.93, 7.8, 0.5, 2.7, 0.92, 1.01, 'liso', FR);
  for (let i = 0; i < 3; i++) {
    const x = 7.07 + i * 0.21;
    pano('frente', x, x + 0.13, 1.05, 2.5, 0.905, 'vidrio', 0x39434a);
  }
  pano('frente', 7.07, 7.65, 0.62, 0.92, 0.91, 'liso', 0xd9d9d5);
  caja(7.68, 7.72, 1.45, 1.6, 0.87, 0.93, 'metal', 0x77797a);
  for (let i = 0; i < 4; i++) {
    const z = -0.45 - i * 0.35, h = 0.5 - i * 0.125;
    caja(6.8, 9.1, 0, h - 0.04, z, i === 0 ? 0.15 : z + 0.35, 'concreto', 0x85857f);
    caja(6.8, 9.1, h - 0.04, h, z, i === 0 ? 0.15 : z + 0.35, 'concreto', 0xb0b0aa);
  }

  // ---------- Front windows, upper floor ----------
  ventana('frente', 0.45, 2.6, 4.25, 5.4, -0.01, { vidrio: GL, marco: FR });
  caja(2.02, 2.08, 4.3, 5.35, -0.07, 0, 'liso', FR);
  ventana('izq', 0.03, 1.0, 4.25, 5.4, 0.39, { vidrio: GL, marco: FR });
  caja(0.3, 2.7, 4.17, 4.25, -0.1, 0.03, 'liso', TRIM);
  caja(0.3, 0.42, 4.17, 4.25, -0.1, 1.08, 'liso', TRIM);
  ventana('frente', 4.0, 5.3, 4.25, 5.4, -0.01, { vidrio: GL, marco: FR });
  caja(4.42, 4.48, 4.3, 5.35, -0.07, 0, 'liso', FR);
  caja(3.93, 5.37, 4.17, 4.25, -0.1, 0.03, 'liso', TRIM);

  // recessed balcony
  ventana('frente', 6.5, 7.15, 3.27, 5.08, 1.24, { vidrio: 0x30383c, marco: FR });
  ventana('frente', 7.2, 7.95, 4.1, 5.08, 1.24, { vidrio: GL, marco: FR });
  caja(6.3, 8.1, 3.17, 3.26, -0.1, 0.06, 'liso', TRIM);
  caja(6.4, 8.0, 4.06, 4.11, -0.03, 0.03, 'metal', TRIM);
  caja(6.4, 8.0, 3.32, 3.36, -0.03, 0.03, 'metal', TRIM);
  for (const x of [6.4, 7.18, 7.96]) caja(x, x + 0.04, 3.25, 4.1, -0.03, 0.03, 'metal', TRIM);
  lattice('frente', 6.42, 7.98, 3.35, 4.07, -0.005, 8, 4);
  caja(6.32, 6.4, 3.25, 5.28, -0.04, 0.03, 'liso', TRIM);
  caja(8.0, 8.08, 3.25, 5.28, -0.04, 0.03, 'liso', TRIM);
  caja(6.32, 8.08, 5.2, 5.28, -0.04, 0.03, 'liso', TRIM);

  // small floodlights and street plaque
  caja(5.8, 5.92, 4.92, 5.04, -0.16, 0.01, 'metal', 0x77797a);
  caja(8.5, 8.62, 4.85, 4.96, -0.16, 0.01, 'metal', 0x77797a);
  caja(11.75, 12.15, 2.84, 2.98, -0.03, 0.01, 'liso', 0x2f6b4f);

  // ---------- Right side: garage gate ----------
  pano('der', 4.9, 13.3, 0.05, 2.6, 12.32, 'liso', DARK);
  caja(12.3, 12.42, 2.45, 2.62, 4.85, 13.35, 'liso', TRIM);
  caja(12.3, 12.4, 0.03, 0.42, 4.85, 13.35, 'liso', TRIM);
  for (const z of [4.85, 6.25, 9.75, 13.23]) caja(12.3, 12.42, 0, 2.6, z, z + 0.12, 'liso', TRIM);
  for (let i = 0; i < 37; i++) {
    const z = 5.06 + i * 0.222;
    caja(12.31, 12.38, 0.4, 2.47, z, z + 0.1, 'liso', FR);
  }
  pano('der', 13.35, B, 0, 2.7, 12.32, 'concreto', W);

  // dormer windows
  ventana('der', 4.95, 6.3, 4.6, 5.44, 10.61, { vidrio: GL, marco: FR, nx: 2 });
  ventana('der', 7.55, 10.3, 4.6, 5.44, 10.61, { vidrio: GL, marco: FR });
  for (const z of [8.1, 9.7]) caja(10.6, 10.67, 4.64, 5.4, z, z + 0.06, 'liso', FR);
  lattice('der', 8.16, 9.7, 4.67, 5.37, 10.66, 6, 3);
  ventana('der', 11.55, 13.45, 4.6, 5.44, 10.61, { vidrio: GL, marco: FR, nx: 3 });
  for (const s of [[4.88, 6.37], [7.48, 10.37], [11.48, 13.52]])
    caja(10.58, 10.72, 4.52, 4.6, s[0], s[1], 'liso', TRIM);

  // ---------- Left side ----------
  for (const z of [3.2, 6.6, 10.2]) {
    ventana('izq', z, z + 1.5, 4.25, 5.35, 0.39, { vidrio: GL, marco: FR, nx: 2 });
    caja(0.3, 0.42, 4.17, 4.25, z - 0.07, z + 1.57, 'liso', TRIM);
  }

  // ---------- Back (inferred) ----------
  for (const x of [1.4, 4.4, 7.4])
    ventana('fondo', x, x + 1.6, 4.0, 5.1, B + 0.03, { vidrio: GL, marco: FR, nx: 2 });
  ventana('fondo', 1.4, 3.6, 0.95, 2.4, B + 0.03, { vidrio: GL, marco: FR, nx: 3 });
  ventana('fondo', 5.0, 7.0, 0.1, 2.4, B + 0.03, { vidrio: GL, marco: FR, nx: 2 });
  ventana('fondo', 8.6, 9.8, 1.3, 2.4, B + 0.03, { vidrio: GL, marco: FR, nx: 2 });
}
