export const medidas = { ancho: 13.1, fondo: 15.0, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb3a07a, BEIGE_OSC = 0x8f7f60, CONC = 0x9c968a, BLANCO = 0xd9dadb;
  const AMAR = 0xe9a820, VERDE = 0x17684a, TEJA = 0xa9a69e, HUECO = 0x3a3226, NEGRO = 0x17181b;
  const FIN = 14.85;

  // ---------- Left block carrying the mural (two slopes, falling to the right) ----------
  const h = (x) => x <= 2.6 ? 9.6 - (x / 2.6) * 0.5 : 9.1 - ((x - 2.6) / 2.4) * 1.5;
  const B = 7.6;
  const bloque = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, B, z0, z1, 'concreto', BEIGE);
    const xs = [x0];
    if (x0 < 2.6 && x1 > 2.6) xs.push(2.6);
    xs.push(x1);
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1];
      cuad([a, B, z0], [b, B, z0], [b, h(b), z0], [a, h(a), z0], 'concreto', BEIGE);
      cuad([a, B, z1], [b, B, z1], [b, h(b), z1], [a, h(a), z1], 'concreto', BEIGE);
      cuad([a, h(a), z0], [b, h(b), z0], [b, h(b), z1], [a, h(a), z1], 'metal', TEJA);
    }
    cuad([x0, B, z0], [x0, B, z1], [x0, h(x0), z1], [x0, h(x0), z0], 'concreto', BEIGE);
    if (h(x1) > B + 0.02) cuad([x1, B, z0], [x1, B, z1], [x1, h(x1), z1], [x1, h(x1), z0], 'concreto', BEIGE);
  };
  bloque(0, 5, 0.45, 3.05);
  bloque(3.35, 5, 3.05, 4.75);
  bloque(0, 5, 4.75, FIN);

  // ---------- Mural ----------
  const ZM = 0.44;
  const MOR = 0x3f3d7d;
  cuad([0, 4.0, ZM], [2.6, 4.0, ZM], [2.6, 9.1, ZM], [0, 9.6, ZM], 'liso', MOR);
  cuad([2.6, 4.0, ZM], [5, 4.0, ZM], [5, 7.6, ZM], [2.6, 9.1, ZM], 'liso', 0x3a4486);
  // coping
  cuad([0, 9.52, 0.4], [2.6, 9.02, 0.4], [2.6, 9.17, 0.4], [0, 9.67, 0.4], 'concreto', 0x5e6358);
  cuad([2.6, 9.02, 0.4], [5, 7.52, 0.4], [5, 7.68, 0.4], [2.6, 9.17, 0.4], 'concreto', 0x5e6358);
  cuad([0, 9.67, 0.4], [2.6, 9.17, 0.4], [2.6, 9.12, 0.6], [0, 9.62, 0.6], 'concreto', 0x6b6f63);
  cuad([2.6, 9.17, 0.4], [5, 7.68, 0.4], [5, 7.62, 0.6], [2.6, 9.12, 0.6], 'concreto', 0x6b6f63);

  const disco = (cx, cy, rx, ry, z, color, n = 6) => {
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = rx * Math.sin(t0), xb = rx * Math.sin(t1);
      const ya = cy + ry * Math.cos(t0), yb = cy + ry * Math.cos(t1);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', color);
    }
  };
  disco(2.0, 6.55, 1.95, 2.15, 0.43, 0x2f5f98, 8);
  disco(1.75, 6.5, 1.6, 1.8, 0.422, 0x2b7f9f, 8);
  disco(3.9, 6.0, 0.95, 1.2, 0.43, 0x34629a, 6);
  // feathers
  for (let i = 0; i < 11; i++) {
    const a = -1.15 + i * 0.23, s = Math.sin(a), c = Math.cos(a);
    const x = 1.45 + s * 0.85, y = 6.9 + c * 0.65;
    cuad([x - 0.1 * c, y + 0.1 * s, 0.414], [x + 0.1 * c, y - 0.1 * s, 0.414],
      [x + s * 0.62 + 0.02, y + c * 0.62, 0.414], [x + s * 0.62 - 0.02, y + c * 0.62, 0.414],
      'liso', i % 2 ? 0x2a6fa8 : 0x3f9fc4);
  }
  // face with headband
  disco(1.45, 6.75, 1.02, 1.0, 0.406, 0x1d2a3c, 8);
  disco(1.45, 6.7, 0.93, 0.92, 0.398, 0x5fa9bd, 8);
  disco(1.4, 6.45, 0.76, 0.98, 0.39, 0xc79a80, 8);
  disco(1.62, 6.3, 0.42, 0.7, 0.384, 0xd9b39a, 6);
  cuad([0.68, 6.62, 0.376], [2.14, 6.42, 0.376], [2.14, 6.78, 0.376], [0.68, 6.98, 0.376], 'liso', 0x2f8fb0);
  disco(1.05, 6.77, 0.19, 0.1, 0.368, 0xe6e6e0, 4);
  disco(1.75, 6.67, 0.19, 0.1, 0.368, 0xe6e6e0, 4);
  disco(1.05, 6.77, 0.08, 0.09, 0.36, NEGRO, 4);
  disco(1.75, 6.67, 0.08, 0.09, 0.36, NEGRO, 4);
  cuad([1.32, 6.2, 0.376], [1.52, 6.2, 0.376], [1.46, 6.6, 0.376], [1.38, 6.6, 0.376], 'liso', 0xb07f68);
  disco(1.35, 5.98, 0.25, 0.09, 0.376, 0x3a1f24, 4);
  // bird at the left edge
  disco(0.3, 6.35, 0.29, 0.55, 0.352, 0x7a4c45, 6);
  disco(0.3, 6.2, 0.2, 0.32, 0.344, 0xd5d3cc, 6);
  disco(0.32, 6.32, 0.08, 0.08, 0.336, NEGRO, 4);
  // lizard
  disco(3.0, 6.0, 0.62, 0.42, 0.406, 0x7f9a4a, 6);
  cuad([3.1, 5.95, 0.398], [4.1, 5.95, 0.398], [3.95, 6.15, 0.398], [3.1, 6.38, 0.398], 'liso', 0x9db35c);
  cuad([3.1, 5.72, 0.398], [3.85, 5.76, 0.398], [4.05, 5.93, 0.398], [3.1, 5.95, 0.398], 'liso', 0xc9607c);
  disco(3.1, 6.15, 0.1, 0.1, 0.39, 0xe0a030, 4);
  disco(3.1, 6.15, 0.05, 0.05, 0.382, NEGRO, 4);
  // small tag high on the right
  for (let i = 0; i < 5; i++) {
    const x = 3.7 + i * 0.16, u = i % 2 ? 0.28 : 0;
    cuad([x, 7.0 + u, 0.42], [x + 0.05, 7.0 + u, 0.42], [x + 0.2, 7.28 - u, 0.42], [x + 0.15, 7.28 - u, 0.42], 'liso', 0x86c5dc);
  }
  // graffiti lettering
  cuad([0.02, 4.05, 0.345], [1.62, 4.05, 0.345], [1.55, 5.75, 0.345], [0.02, 5.95, 0.345], 'liso', 0x2c5a73);
  aviso('frente', 0.06, 1.52, 4.95, 5.68, 0.325, 'CARE', { fondo: 0x9fb3bc, tinta: 0x2d4a59 });
  aviso('frente', 0.06, 1.52, 4.15, 4.9, 0.325, 'ZINK', { fondo: 0x9fb3bc, tinta: 0x2d4a59 });
  cuad([1.55, 4.05, 0.335], [4.98, 4.05, 0.335], [4.8, 5.4, 0.335], [1.8, 5.8, 0.335], 'liso', 0x14181d);
  aviso('frente', 1.85, 4.72, 4.3, 5.35, 0.315, 'DBK', { fondo: 0xb9cdd2, tinta: 0x14181d });

  // ---------- Street wall: posts, beam, four painted lattice panels ----------
  const ZP = 0.2, H = 3.65;
  caja(0, 13.0, 0, H, ZP, 0.44, 'concreto', BLANCO);
  caja(0, 13.0, H, 4.03, 0.12, 0.44, 'concreto', CONC);
  caja(0, 13.0, 4.03, 4.12, 0.1, 0.45, 'concreto', 0x77736a);
  const post = [[0, 0.36], [3.1, 3.45], [6.35, 6.7], [9.6, 9.95], [12.64, 13.0]];
  for (const [a, b] of post) {
    caja(a, b, 0, 3.6, 0.1, 0.3, 'liso', BLANCO);
    caja(a, b, 3.6, 4.38, 0.1, 0.44, 'concreto', 0x8b857a);
    pano('frente', a, b, 0, 0.18, 0.09, 'concreto', 0x8d8a84);
  }
  const vanos = [[0.36, 3.1], [3.45, 6.35], [6.7, 9.6], [9.95, 12.64]];
  const pf = (a, b, y0, y1, p, c) => pano('frente', a, b, y0, y1, p, 'liso', c);
  for (let k = 0; k < 4; k++) {
    const [a, b] = vanos[k], w = b - a;
    const X = (f) => a + w * f;
    if (k < 3) {
      pf(a, b, 0, H, 0.19, AMAR);
      pf(a, a + 0.06, 0, H, 0.182, VERDE);
      pf(b - 0.06, b, 0, H, 0.182, VERDE);
      pf(a, b, 0, 0.06, 0.182, 0x6f5a2c);
    }
    if (k === 0) { // I
      pf(a, X(0.37), 1.15, 2.5, 0.174, VERDE);
      pf(a, X(0.37) - 0.09, 1.24, 2.41, 0.166, BLANCO);
      pf(X(0.66), b, 1.15, 2.5, 0.174, VERDE);
      pf(X(0.66) + 0.09, b, 1.24, 2.41, 0.166, BLANCO);
    } else if (k === 1) { // O
      pf(X(0.24), X(0.77), 1.1, 2.55, 0.174, VERDE);
      pf(X(0.24) + 0.09, X(0.77) - 0.09, 1.19, 2.46, 0.166, BLANCO);
    } else if (k === 2) { // S
      pf(X(0.25), b, 2.2, 2.74, 0.174, VERDE);
      pf(X(0.25) + 0.09, b, 2.29, 2.65, 0.166, BLANCO);
      pf(a, X(0.77), 1.24, 1.78, 0.174, VERDE);
      pf(a, X(0.77) - 0.09, 1.33, 1.69, 0.166, BLANCO);
    } else { // flag
      pf(a, b, 0, 1.38, 0.19, 0x1a6247);
      pf(a, b, 1.38, 2.42, 0.19, BLANCO);
      pf(a, b, 2.42, H, 0.19, 0x202126);
      cuad([a, 0, 0.176], [a, H, 0.176], [X(0.29), 1.98, 0.176], [X(0.29), 1.78, 0.176], 'liso', 0xc93840);
    }
    // perforated brick lattice, staggered
    const nc = 13, nr = 20, lx0 = X(0.13), lx1 = X(0.86), ly0 = 0.8, ly1 = 3.1;
    const dx = (lx1 - lx0) / (nc + 0.5), dy = (ly1 - ly0) / nr;
    for (let j = 0; j < nr; j++) {
      for (let i = 0; i < nc; i++) {
        const x = lx0 + (i + (j % 2 ? 0.5 : 0)) * dx, y = ly0 + j * dy;
        pf(x + dx * 0.2, x + dx * 0.8, y + dy * 0.2, y + dy * 0.8, 0.156, k === 3 ? 0x25282b : HUECO);
      }
    }
  }
  // soot and black tag under the O
  cuad([4.0, 0.1, 0.17], [4.4, 0.1, 0.17], [4.28, 1.05, 0.17], [4.1, 1.05, 0.17], 'liso', 0x4a3b28);
  for (let i = 0; i < 7; i++) {
    const x = 4.95 + i * 0.16, u = i % 2 ? 0.36 : 0;
    cuad([x, 0.3 + u, 0.17], [x + 0.08, 0.3 + u, 0.17], [x + 0.24, 0.66 - u, 0.17], [x + 0.16, 0.66 - u, 0.17], 'liso', NEGRO);
  }
  // razor wire over the courtyard part of the wall
  for (let i = 0; i < 26; i++) {
    const x = 5.2 + i * 0.29;
    cuad([x, 4.1, 0.3], [x + 0.025, 4.1, 0.3], [x + 0.325, 4.62, 0.3], [x + 0.3, 4.62, 0.3], 'metal', 0x8c9093);
    cuad([x + 0.3, 4.1, 0.27], [x + 0.325, 4.1, 0.27], [x + 0.025, 4.62, 0.27], [x, 4.62, 0.27], 'metal', 0x8c9093);
  }

  // ---------- Courtyard and beige two-storey rear house ----------
  caja(5, 13.0, 0, 0.1, 0.44, 9.0, 'concreto', 0x85817a);
  caja(5, 10.4, 0, 7.5, 5.2, FIN, 'concreto', BEIGE);
  caja(10.4, 13.0, 0, 7.5, 9.0, FIN, 'concreto', BEIGE);

  // main roof: ridge running to the back
  cuad([10.6, 7.46, 5.0], [10.6, 7.46, FIN], [7.7, 8.35, FIN], [7.7, 8.35, 5.0], 'metal', TEJA);
  cuad([5, 7.52, 5.0], [5, 7.52, FIN], [7.7, 8.35, FIN], [7.7, 8.35, 5.0], 'metal', TEJA);
  for (const z of [5.2, FIN]) {
    cuad([5, 7.5, z], [10.4, 7.5, z], [7.75, 8.33, z], [7.65, 8.33, z], 'concreto', BEIGE);
  }
  // wing roof
  inclinado(9.0, 13.0, 7.48, 8.8, 8.2, 11.9, 'metal', 0xb9b8b3);
  inclinado(9.0, 13.0, 8.2, 11.9, 7.5, FIN, 'metal', 0xb9b8b3);
  cuad([13.0, 7.5, 9.0], [13.0, 7.5, FIN], [13.0, 8.18, 11.95], [13.0, 8.18, 11.85], 'concreto', BEIGE);
  // eaves, string courses, downpipe, chimney
  caja(10.4, 10.58, 7.32, 7.46, 5.0, 9.0, 'metal', 0x4b4238);
  caja(10.4, 13.0, 7.34, 7.48, 8.82, 9.0, 'metal', 0x4b4238);
  caja(5, 10.4, 7.32, 7.46, 5.02, 5.2, 'metal', 0x4b4238);
  caja(10.4, 10.46, 3.7, 3.85, 5.2, 9.0, 'concreto', BEIGE_OSC);
  caja(10.4, 13.0, 3.7, 3.85, 8.94, 9.0, 'concreto', BEIGE_OSC);
  caja(10.4, 10.52, 0, 7.4, 8.88, 9.0, 'metal', 0x3e3a34);
  caja(8.7, 9.3, 7.5, 8.75, 6.3, 6.9, 'ladrillo', 0x5d4a40);
  caja(8.62, 9.38, 8.75, 8.85, 6.22, 6.98, 'concreto', 0x6d675f);

  const V = { vidrio: 0x46525a, marco: 0x3d3a35, nx: 3, ny: 3, grosor: 0.06 };
  const vent = (cara, a, b, y0, y1, p) => {
    ventana(cara, a, b, y0, y1, p, V);
    if (cara === 'frente') caja(a - 0.08, b + 0.08, y0 - 0.1, y0, p - 0.1, p, 'concreto', BEIGE_OSC);
    if (cara === 'der') caja(p, p + 0.1, y0 - 0.1, y0, a - 0.08, b + 0.08, 'concreto', BEIGE_OSC);
  };
  // wing facing the street
  vent('frente', 10.72, 11.3, 5.45, 6.85, 9.0);
  vent('frente', 11.65, 12.7, 5.5, 6.85, 9.0);
  vent('frente', 11.65, 12.7, 1.1, 2.5, 9.0);
  pano('frente', 10.65, 11.45, 0.1, 2.3, 8.97, 'metal', 0x4a4036);
  // front of the rear house
  for (const x of [5.6, 7.25, 8.9]) {
    vent('frente', x, x + 1.1, 5.45, 6.85, 5.2);
    vent('frente', x, x + 1.1, 1.1, 2.5, 5.2);
  }
  // side facing the courtyard
  for (const z of [5.65, 7.35]) {
    vent('der', z, z + 1.15, 5.45, 6.85, 10.4);
    vent('der', z, z + 1.15, 1.1, 2.5, 10.4);
  }
  // right side of the mural block
  vent('der', 1.2, 2.3, 5.4, 6.7, 5);
  vent('der', 3.1, 4.2, 5.4, 6.7, 5);
  pano('der', 3.1, 4.0, 0.1, 2.3, 5.03, 'metal', 0x4a4036);
  // back
  rejilla(0.4, 12.6, 0.6, 7.0, 6, 2, (a, b, y0, y1) => {
    const m = (a + b) / 2, c = (y0 + y1) / 2;
    ventana('fondo', m - 0.55, m + 0.55, c - 0.65, c + 0.65, FIN, V);
  });
}
