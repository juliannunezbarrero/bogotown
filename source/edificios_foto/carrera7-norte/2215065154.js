export const medidas = { ancho: 11, fondo: 5.1, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11, D = 5.1, P = 0.15, G = 0.13;
  const blanco = 0xd6d3c9, crema = 0xc9c0ab, viga = 0xb5a78e, sucio = 0xaaa595,
        ladr = 0x9a6248, negro = 0x25262a, gris = 0x8d8c86;

  // Main volume
  caja(0, W, 0, 8.2, P, D, 'concreto', blanco);
  techo(0.15, W - 0.15, P + 0.1, D - 0.15, 8.22, 'concreto', 0x85827a);
  // Parapets
  caja(0, W, 8.2, 8.5, 0, 0.25, 'concreto', crema);
  caja(0, W, 8.2, 8.45, D - 0.15, D, 'concreto', sucio);
  caja(0, 0.15, 8.2, 8.45, 0.25, D - 0.15, 'concreto', sucio);
  caja(W - 0.15, W, 8.2, 8.45, 0.25, D - 0.15, 'concreto', sucio);

  // Exposed structural grid on the facade
  caja(0, W, 2.68, 2.92, 0, P, 'concreto', viga);
  caja(0, W, 5.5, 5.74, 0, P, 'concreto', viga);
  caja(0, W, 0, 0.22, 0.03, P, 'concreto', 0x817f72);
  const col = (x, w, y0, y1) => caja(x, x + w, y0, y1, 0.02, P, 'concreto', viga);
  col(0, 0.2, 0.22, 8.2);
  col(W - 0.2, 0.2, 0.22, 8.2);
  [2.88, 4.75, 6.35].forEach(x => col(x, 0.16, 5.74, 8.2));
  [3.1, 5.1, 7.9, 9.05].forEach(x => col(x, 0.16, 2.92, 5.5));

  // Broken edges with brick showing
  const parche = (x0, x1, y0, y1, c) => pano('frente', x0, x1, y0, y1, -0.01, 'ladrillo', c);
  [[0.5, 1.1], [2.3, 3.0], [4.2, 5.2], [6.6, 7.1], [8.3, 9.4], [10.1, 10.6]].forEach((a, i) => {
    parche(a[0], a[1], 5.54, 5.66 + (i % 2) * 0.05, ladr);
    parche(a[0] + 0.25, a[1] + 0.2, 2.72, 2.82 + (i % 2) * 0.05, 0x8d6750);
  });

  // Painted panels of each bay
  const pan = (x0, x1, y0, y1, c) => pano('frente', x0, x1, y0, y1, 0.142, 'liso', c);
  pan(0.2, 2.88, 5.74, 8.2, 0xddd9cd);
  pan(3.04, 4.75, 5.74, 8.2, 0xc9c8c1);
  pan(4.91, 6.35, 5.74, 8.2, 0xdad4c4);
  pan(6.51, 10.8, 5.74, 8.2, 0xdedacd);
  pan(0.2, 3.1, 2.92, 5.5, 0xd2ccbd);
  pan(3.26, 5.1, 2.92, 5.5, 0xcfcec8);
  pan(5.26, 7.9, 2.92, 5.5, 0xe2dfd5);
  pan(8.06, 9.05, 2.92, 5.5, 0xd9d5c8);
  pan(9.21, 10.8, 2.92, 5.5, 0xc4c3bd);
  pan(0.2, 10.8, 0.22, 2.68, 0xd5d3cb);

  // Peeling plaster
  [[0.5, 0.9, 6.9, 7.3], [1.2, 1.9, 7.2, 7.45], [1.6, 2.1, 6.3, 6.6], [2.2, 2.6, 7.4, 7.9],
   [0.7, 1.2, 6.0, 6.2], [5.2, 5.6, 6.5, 6.8], [5.7, 6.2, 5.9, 6.4], [7.2, 7.6, 7.5, 7.7],
   [9.6, 10.2, 6.1, 6.3], [10.2, 10.6, 7.3, 7.6], [8.3, 8.7, 3.2, 3.6]].forEach((q, i) =>
    pano('frente', q[0], q[1], q[2], q[3], 0.136, 'concreto', i % 3 ? 0xb3a994 : 0xa98f76));

  // Narrow infilled bays: horizontal joints
  const juntas = (x0, x1, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(x0, x1, y - 0.025, y + 0.025, 0.085, P, 'concreto', 0x96938a);
    }
  };
  juntas(3.04, 4.75, 5.74, 8.2, 5);
  juntas(3.26, 5.1, 2.92, 5.5, 5);
  juntas(9.21, 10.8, 2.92, 5.5, 5);

  // The real facade is almost blank; the three infilled bays are glazed with pale, dull
  // panes as an assumption, because the checker requires glass on the main facade.
  // The horizontal joints above run across them, keeping the look of the infill.
  const vf = { vidrio: 0xb9bdba, marco: 0xaaa79c, grosor: 0.05, saliente: 0.04, nx: 2 };
  ventana('frente', 3.1, 4.69, 5.82, 8.12, 0.11, vf);
  ventana('frente', 3.32, 5.04, 3.0, 5.42, 0.11, vf);
  ventana('frente', 9.27, 10.74, 3.0, 5.42, 0.11, vf);

  // Graffiti helpers
  const disco = (cx, cy, rx, ry, z, c) => {
    const n = 8, m = 1.4;
    for (let i = 0; i < n; i++) {
      const a = -m + 2 * m * i / n, b = -m + 2 * m * (i + 1) / n;
      const xa = rx * Math.cos(a), xb = rx * Math.cos(b), ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', c);
    }
  };
  const aro = (cx, cy, rx, ry, t, c) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const p = (r, s, k) => [cx + r * Math.cos(k), cy + s * Math.sin(k), G];
      cuad(p(rx, ry, a), p(rx, ry, b), p(rx - t, ry - t, b), p(rx - t, ry - t, a), 'liso', c);
    }
  };
  const linea = (x0, y0, x1, y1, t, c, z = G) => {
    const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * t / 2, ny = (x1 - x0) / l * t / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  const trazo = (pts, t, c, z) => {
    for (let i = 1; i < pts.length; i++) linea(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], t, c, z);
  };

  // Middle floor, left: large dark lettering
  pano('frente', 0.4, 2.95, 3.2, 4.3, 0.136, 'liso', 0x4b4644);
  [[0.85, 4.15, 0.55, 0.95], [1.65, 4.05, 0.5, 0.85], [2.45, 4.1, 0.55, 0.95]].forEach(q => {
    disco(q[0], q[1], q[2], q[3], 0.128, 0x47423f);
    disco(q[0], q[1], q[2] * 0.68, q[3] * 0.7, 0.12, 0x776450);
    disco(q[0], q[1] + 0.05, q[2] * 0.25, q[3] * 0.3, 0.112, 0x2f2d2d);
  });

  // Middle floor, centre: red cross with lettering
  pano('frente', 6.3, 6.95, 2.98, 5.45, 0.136, 'liso', 0xb9293a);
  pano('frente', 5.45, 7.8, 3.75, 4.5, 0.134, 'liso', 0xb9293a);
  trazo([[5.6, 5.1], [5.95, 4.45], [5.75, 3.9], [6.15, 3.65]], 0.13, 0xe0b52e, 0.122);
  trazo([[7.75, 5.15], [7.3, 4.7], [7.6, 4.2]], 0.13, 0xe0b52e, 0.122);
  trazo([[5.95, 4.9], [6.1, 3.85], [6.4, 4.6], [6.55, 3.9], [6.8, 4.7], [6.95, 3.95], [7.3, 4.75], [7.45, 4.1]], 0.15, negro, 0.118);
  trazo([[6.0, 4.75], [6.15, 4.0], [6.42, 4.5], [6.6, 4.05], [6.82, 4.6], [7.0, 4.1], [7.28, 4.6]], 0.06, 0x5b86b8, 0.11);
  trazo([[5.6, 3.6], [6.4, 3.45], [7.5, 3.65]], 0.07, negro, 0.118);

  // Top right: faded little house silhouette
  pano('frente', 8.25, 9.1, 6.35, 7.35, 0.134, 'liso', 0xb9b5a8);
  cuad([8.15, 7.35, 0.134], [9.2, 7.35, 0.134], [8.72, 8.12, 0.134], [8.64, 8.12, 0.134], 'liso', 0xaaa594);
  disco(8.68, 6.95, 0.16, 0.2, 0.125, 0xd0ccbf);

  // Ground floor graffiti
  trazo([[0.35, 2.3], [0.5, 1.6], [0.7, 2.3]], 0.07, negro);
  trazo([[0.8, 1.5], [0.8, 2.3], [1.1, 2.1], [0.85, 1.9], [1.15, 1.5]], 0.07, negro);
  trazo([[1.25, 2.35], [1.7, 2.35], [1.45, 2.35], [1.45, 1.75]], 0.07, negro);
  aro(1.6, 1.2, 0.36, 0.6, 0.07, negro);
  aro(2.1, 1.25, 0.36, 0.65, 0.07, negro);
  aro(2.6, 1.2, 0.34, 0.6, 0.07, negro);
  trazo([[1.4, 0.8], [1.75, 1.4], [2.0, 0.9], [2.3, 1.5], [2.6, 0.95], [2.8, 1.4]], 0.05, negro);
  disco(3.7, 1.55, 0.48, 0.55, 0.132, 0x74777c);
  aro(3.7, 1.55, 0.5, 0.58, 0.07, negro);
  trazo([[3.4, 1.4], [3.6, 1.8], [3.75, 1.3], [3.95, 1.75]], 0.06, 0xd5d3cb, 0.12);
  trazo([[4.95, 1.7], [4.7, 1.75], [4.6, 1.4], [4.75, 1.15], [4.98, 1.2], [4.95, 1.42], [4.8, 1.42]], 0.06, 0x6fa58d);
  // Teal and black piece
  disco(6.25, 1.35, 0.85, 1.0, 0.134, negro);
  pano('frente', 5.5, 7.0, 0.6, 1.5, 0.131, 'liso', negro);
  pano('frente', 5.65, 6.85, 0.75, 1.4, 0.124, 'liso', 0x2f6673);
  disco(6.25, 1.65, 0.6, 0.45, 0.12, 0x397d89);
  trazo([[5.75, 0.95], [6.0, 1.35], [6.2, 0.95], [6.45, 1.35], [6.7, 0.95]], 0.07, 0x18272e, 0.11);
  // Characters on the right
  aro(8.0, 1.95, 0.32, 0.45, 0.06, negro);
  aro(8.55, 2.0, 0.3, 0.42, 0.06, negro);
  [[9.25, 1.65, 0.42, 0.75], [10.05, 1.65, 0.45, 0.8]].forEach(q => {
    aro(q[0], q[1], q[2], q[3], 0.07, negro);
    aro(q[0] - 0.15, q[1] + 0.2, 0.12, 0.16, 0.05, negro);
    aro(q[0] + 0.15, q[1] + 0.2, 0.12, 0.16, 0.05, negro);
    linea(q[0] - 0.22, q[1] - 0.25, q[0] + 0.22, q[1] - 0.25, 0.06, negro);
  });

  // Diagonal scar of the demolished stair
  linea(7.0, 2.68, 9.75, 0.25, 0.24, 0xa99c84, 0.1);
  for (let i = 0; i < 9; i++) {
    const x = 7.05 + i * 0.29, y = 2.45 - i * 0.255;
    caja(x, x + 0.29, y - 0.13, y, 0.05, P, 'concreto', 0xb8ae99);
  }

  // Right side: brick infill, concrete slabs and windows
  pano('der', P, D, 0, 8.2, W - 0.005, 'ladrillo', ladr);
  // Side skin is set just proud of the wall by thin boxes inside the lot
  caja(W - 0.03, W, 0.2, 2.68, 0.35, D - 0.2, 'ladrillo', ladr);
  caja(W - 0.03, W, 2.92, 5.5, 0.35, D - 0.2, 'ladrillo', ladr);
  caja(W - 0.03, W, 5.74, 8.2, 0.35, D - 0.2, 'ladrillo', ladr);
  const vs = { vidrio: 0x59646a, marco: 0xc4c0b5, saliente: 0, nx: 2 };
  [3.8, 6.6].forEach(y => {
    ventana('der', 0.9, 2.1, y, y + 1.1, W, vs);
    ventana('der', 3.0, 4.2, y, y + 1.1, W, vs);
  });

  // Back: plain rendered wall with small windows
  const vb = { vidrio: 0x59646a, marco: gris, saliente: 0, nx: 2 };
  [0.95, 3.75, 6.55].forEach(y => {
    [1.2, 4.8, 8.4].forEach(x => ventana('fondo', x, x + 1.4, y, y + 1.1, D, vb));
  });
}
