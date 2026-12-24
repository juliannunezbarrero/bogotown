export const medidas = { ancho: 7.5, fondo: 16.8, alto: 10.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.5, B = 16.7;
  const NEGRO = 0x25262a, NEGRO2 = 0x303136, MARCO = 0x17181b, ROJO = 0xc4202f, ROJO2 = 0x9c1a26;
  const BLANCO = 0xe9e9e7, MURO = 0x8f8c86, LAMINA = 0x8b9093;

  // ---------- Main volumes ----------
  caja(0, W, 0, 4.2, 1.5, B, 'concreto', MURO);          // ground floor, set back behind the front
  caja(0, W, 4.2, 9.0, 0.4, B, 'concreto', MURO);        // upper floors
  caja(0, W, 4.2, 9.0, 0.15, 0.4, 'liso', NEGRO);        // black facade skin
  caja(3.78, W, 4.2, 8.85, 0, 0.15, 'liso', NEGRO);      // right half, slightly forward
  cuad([0, 4.19, 0.15], [W, 4.19, 0.15], [W, 4.19, 1.5], [0, 4.19, 1.5], 'liso', 0x3a3a3d);
  cuad([3.78, 4.19, 0], [W, 4.19, 0], [W, 4.19, 0.15], [3.78, 4.19, 0.15], 'liso', NEGRO);

  // Slab edges and sills
  caja(0, 3.78, 4.2, 4.32, 0.09, 0.15, 'liso', NEGRO2);
  caja(3.78, W, 4.2, 4.32, -0.06, 0, 'liso', NEGRO2);
  for (const y of [4.74, 7.27]) {
    caja(0.05, 3.72, y, y + 0.08, 0.05, 0.15, 'liso', NEGRO2);
    caja(3.84, 7.45, y, y + 0.08, -0.1, 0, 'liso', NEGRO2);
  }
  caja(0, 3.78, 6.38, 6.46, 0.1, 0.15, 'liso', NEGRO2);
  caja(3.78, W, 6.38, 6.46, -0.05, 0, 'liso', NEGRO2);

  // ---------- Upper windows: wide / narrow / wide in each half ----------
  const fila = (ps, y0, y1, p, vidrios) => {
    for (let i = 0; i < ps.length; i++) {
      ventana('frente', ps[i][0], ps[i][1], y0, y1, p,
        {vidrio: vidrios[i], marco: MARCO, grosor: 0.055, saliente: 0.06});
    }
  };
  // Second floor
  fila([[0.1, 1.42], [1.42, 1.84], [1.84, 3.66]], 4.84, 6.28, 0.15, [0x94a09e, 0x76827f, 0x9ba7a5]);
  fila([[3.9, 5.5], [5.5, 5.92], [5.92, 7.4]], 4.84, 6.28, 0, [0x7f8b8b, 0x687475, 0x7b8786]);
  // Third floor, with curtains behind the left half
  fila([[0.3, 1.74], [1.74, 2.18], [2.18, 3.66]], 7.37, 8.48, 0.15, [0x8f8a7a, 0x65696a, 0x989180]);
  fila([[3.94, 5.42], [5.42, 5.84], [5.84, 7.4]], 7.37, 8.48, 0, [0xa7acaa, 0x858c8c, 0xa2a8a6]);

  // Bright strip under the sign
  caja(3.9, 7.45, 8.72, 8.8, -0.05, 0, 'liso', 0xf2f3f1);

  // ---------- Large red sign ----------
  const S = -0.3;
  caja(0, W, 8.85, 10.6, S, 0.15, 'liso', ROJO);
  cuad([0, 8.845, S], [W, 8.845, S], [W, 8.845, 0.15], [0, 8.845, 0.15], 'liso', ROJO2);
  caja(0, W, 10.6, 10.65, S, 0.15, 'metal', 0xa9424b);
  for (const x of [4.62, 7.44]) pano('frente', x, x + 0.02, 8.87, 10.58, S - 0.01, 'liso', ROJO2);

  // Hero emblem
  const px = (u, v) => [(u - 5) / 57, 8.85 + (330 - v) / 57, S - 0.03];
  const forma = (a, b, c, d) => cuad(px(...a), px(...b), px(...c), px(...d), 'liso', BLANCO);
  forma([35, 262], [55, 249], [55, 289], [35, 302]);
  forma([64, 240], [83, 258], [74, 268], [63, 276]);
  forma([62, 281], [74, 272], [83, 277], [83, 295]);
  aviso('frente', 1.42, 4.05, 9.42, 10.36, S - 0.02, 'Hero', {fondo: ROJO, tinta: 0xf0f0ee});
  aviso('frente', 5.45, 7.4, 9.27, 9.62, S - 0.02, 'OSUMOTORS', {fondo: ROJO, tinta: 0xf4f4f2});
  aviso('frente', 5.45, 7.4, 9.06, 9.25, S - 0.02, 'REPUESTOS / SERVICIO', {fondo: ROJO, tinta: 0xf4f4f2});

  // Sign props on the roof side
  for (const x of [0.3, 2.5, 4.9, 7.1]) {
    caja(x, x + 0.07, 9.0, 10.5, 0.15, 0.22, 'metal', 0x6b6e70);
    cuad([x, 10.3, 0.2], [x + 0.07, 10.3, 0.2], [x + 0.07, 9.0, 1.2], [x, 9.0, 1.2], 'metal', 0x6b6e70);
  }

  // ---------- Round projecting sign on the left ----------
  const cy = 6.78, cz = -0.77, R = 0.45, X0 = 0.2, X1 = 0.3, N = 16;
  caja(0.22, 0.28, cy - 0.04, cy + 0.04, -0.4, 0.16, 'metal', 0x2b2c2e);
  const pt = (x, i, r) => {
    const a = i / N * Math.PI * 2;
    return [x, cy + Math.sin(a) * r, cz + Math.cos(a) * r];
  };
  for (const x of [X0, X1]) {
    for (let i = 0; i < N; i += 2) {
      cuad([x, cy, cz], pt(x, i, R), pt(x, i + 1, R), pt(x, i + 2, R), 'liso', ROJO);
    }
    const e = x === X0 ? x - 0.015 : x + 0.015;
    const d = x === X0 ? -1 : 1; // keeps the emblem readable on both faces
    const m = (u, v) => [e, cy + v, cz + d * u];
    cuad(m(-0.24, 0.12), m(-0.07, 0.22), m(-0.07, -0.12), m(-0.24, -0.23), 'liso', BLANCO);
    cuad(m(0.0, 0.26), m(0.19, 0.12), m(0.1, 0.03), m(0.0, -0.03), 'liso', BLANCO);
    cuad(m(0.0, -0.08), m(0.1, -0.01), m(0.19, -0.05), m(0.19, -0.22), 'liso', BLANCO);
  }
  for (let i = 0; i < N; i++) {
    cuad(pt(X0, i, R), pt(X1, i, R), pt(X1, i + 1, R), pt(X0, i + 1, R), 'liso', ROJO2);
  }

  // ---------- Ground floor: recessed showroom ----------
  caja(0, 0.35, 0, 4.2, 0.15, 1.5, 'liso', NEGRO);
  caja(6.75, W, 0, 4.2, 0, 1.5, 'liso', NEGRO);
  caja(3.66, 3.98, 0, 4.2, 0.15, 0.5, 'liso', NEGRO);
  pano('frente', 0.35, 6.75, 0, 4.2, 1.49, 'liso', 0x2a2b2e);
  techo(0.35, 6.75, 0.15, 1.5, 0.03, 'concreto', 0x77756f);
  // Shopfront glazing, with the entrance in the centre
  ventana('frente', 0.45, 2.75, 0.15, 2.75, 1.48, {vidrio: 0x46535a, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 2.8, 4.75, 0.04, 2.75, 1.48, {vidrio: 0x3c484e, marco: 0x55585b, nx: 2, ny: 1});
  ventana('frente', 4.8, 6.65, 0.15, 2.75, 1.48, {vidrio: 0x46535a, marco: MARCO, nx: 2, ny: 1});
  rejilla(0.45, 6.65, 2.85, 3.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.48, {vidrio: 0x3f4a4f, marco: MARCO, grosor: 0.05});
  }, {margenX: 0.03, margenY: 0});
  for (const x of [3.7, 3.82]) caja(x, x + 0.03, 0.95, 1.55, 1.36, 1.49, 'metal', 0xb5b8ba);
  // Rolled-up shutter housings behind the lintel
  caja(0.35, 3.66, 3.75, 4.2, 0.3, 0.6, 'metal', 0x3a3c3f);
  caja(3.98, 6.75, 3.75, 4.2, 0.3, 0.6, 'metal', 0x3a3c3f);

  // Graffiti on the right pier
  const g = (a, b, c, d, col) => cuad([a[0], a[1], -0.012], [b[0], b[1], -0.012],
    [c[0], c[1], -0.012], [d[0], d[1], -0.012], 'liso', col);
  g([6.88, 1.35], [7.02, 1.3], [7.12, 2.3], [6.98, 2.4], 0x9db63c);
  g([6.98, 2.4], [7.12, 2.27], [7.38, 2.1], [7.36, 2.27], 0x9db63c);
  g([7.0, 1.72], [7.02, 1.58], [7.36, 1.72], [7.34, 1.88], 0xc9cdc2);
  g([7.24, 1.2], [7.36, 1.26], [7.38, 2.12], [7.26, 2.1], 0x9db63c);

  // ---------- Roof: metal sheet between low parapets ----------
  caja(0, 0.18, 9.0, 9.5, 0.4, B, 'concreto', 0x85827c);
  caja(W - 0.18, W, 9.0, 9.5, 0.4, B, 'concreto', 0x85827c);
  caja(0.18, W - 0.18, 9.0, 9.3, B - 0.18, B, 'concreto', 0x85827c);
  inclinado(0.18, W - 0.18, 9.42, 1.3, 9.08, B - 0.18, 'metal', LAMINA);
  pano('frente', 0.18, W - 0.18, 9.0, 9.42, 1.3, 'metal', 0x74787a);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    inclinado(x - 0.025, x + 0.025, 9.445, 1.3, 9.105, B - 0.18, 'metal', 0x73787b);
  }
  // Translucent roof tiles
  for (const z of [5, 10]) {
    const h = q => 9.42 - 0.34 * (q - 1.3) / (B - 1.48) + 0.035;
    for (const x of [1.4, 4.97]) inclinado(x, x + 1.1, h(z), z, h(z + 2), z + 2, 'liso', 0xc3cbc9);
  }

  // ---------- Side party walls: visible slab lines ----------
  for (const y of [4.1, 6.75, 8.9]) {
    pano('izq', 0.45, B, y, y + 0.16, 0, 'concreto', 0x7b7872);
    pano('der', 0.45, B, y, y + 0.16, W, 'concreto', 0x7b7872);
  }

  // ---------- Back ----------
  for (const [y0, y1] of [[5.0, 6.3], [7.4, 8.5]]) {
    rejilla(0.6, 6.9, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, {vidrio: 0x76848a, marco: 0x4a4c4e, nx: 2, ny: 1});
    }, {margenX: 0.25, margenY: 0});
  }
  pano('fondo', 0.9, 1.9, 0, 2.2, B + 0.02, 'metal', 0x4c5052);
  ventana('fondo', 3.0, 5.8, 1.6, 2.7, B, {vidrio: 0x6e7c82, marco: 0x4a4c4e, nx: 3, ny: 1});
}
