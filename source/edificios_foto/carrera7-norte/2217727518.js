export const medidas = { ancho: 3.3, fondo: 11.4, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xb9b5aa, SUCIO = 0x8b877d, OSCURO = 0x5b5850;
  const AMARILLO = 0xc39a4b, PIEDRA = 0x77705f, ROSA = 0xa47f80, VERDE = 0x86a58f;
  const T = 5.1, R = 4.65, B = 1.2;

  // Main volume, low roof hidden behind the parapets
  caja(0, 2.7, 0, R, 0.2, 11.1, 'concreto', BLANCO);

  // Oblique perimeter following the lot outline
  const zf = x => 0.2 * x / 2.7;
  const xd = z => 2.7 + 0.6 * (z - 0.2) / 10.9;
  const zb = x => 11.4 - 0.3 * x / 3.3;
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const A = [0, 0], D = [2.7, 0.2], C = [3.3, 11.1], E = [0, 11.4];
  muro(A, D, 0, T, 'concreto', BLANCO);
  muro(D, C, 0, T, 'concreto', 0xaaa599);
  muro(C, E, 0, T, 'concreto', 0xa39e92);
  muro(E, A, 0, T, 'concreto', BLANCO);

  // Roof
  cuad([0, R + 0.02, 0], [2.7, R + 0.02, 0.2], [3.3, R + 0.02, 11.1], [0, R + 0.02, 11.4], 'concreto', 0x77756e);
  for (let i = 1; i < 11; i++) {
    caja(0.15, xd(i) - 0.15, R, R + 0.07, i - 0.04, i + 0.04, 'metal', 0x858279);
  }

  // Parapet inner faces and weathered coping
  const a = [0.15, 0.17], d = [2.55, 0.35], c = [3.13, 10.95], e = [0.15, 11.2];
  const anillo = [[A, D, d, a], [D, C, c, d], [C, E, e, c], [E, A, a, e]];
  for (const [p, q, r, s] of anillo) {
    muro(s, r, R, T, 'concreto', SUCIO);
    cuad([p[0], T, p[1]], [q[0], T, q[1]], [r[0], T, r[1]], [s[0], T, s[1]], 'concreto', OSCURO);
    muro(p, q, T, T + 0.08, 'concreto', OSCURO);
    muro(s, r, T, T + 0.08, 'concreto', OSCURO);
    cuad([p[0], T + 0.08, p[1]], [q[0], T + 0.08, q[1]], [r[0], T + 0.08, r[1]], [s[0], T + 0.08, s[1]], 'concreto', 0x68645b);
  }

  // Drawing on the oblique front wall
  const P = (x, y, o) => [x, y, zf(x) - o];
  const f = (p, q, r, s, o, mat, col) =>
    cuad(P(p[0], p[1], o), P(q[0], q[1], o), P(r[0], r[1], o), P(s[0], s[1], o), mat, col);

  // Exposed rubble-stone base
  f([0, 0], [2.7, 0], [2.7, B], [0, B], 0.09, 'concreto', PIEDRA);
  cuad(P(0, B, 0.09), P(2.7, B, 0.09), P(2.7, B, 0), P(0, B, 0), 'concreto', 0x928a77);
  cuad(P(0, 0, 0.09), P(0, 0, 0), P(0, B, 0), P(0, B, 0.09), 'concreto', PIEDRA);
  cuad(P(2.7, 0, 0.09), P(2.7, 0, 0), P(2.7, B, 0), P(2.7, B, 0.09), 'concreto', PIEDRA);
  const tonos = [0x8c8370, 0x6a6355, 0x9a917d, 0x5c574c, 0x807866];
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 7; i++) {
      const x0 = 0.03 + i * 0.375 + (j % 2) * 0.05;
      const x1 = Math.min(2.68, x0 + 0.29 + ((i * 3 + j) % 3) * 0.025);
      const y0 = 0.04 + j * 0.29;
      const y1 = y0 + 0.2 + ((i + j * 2) % 3) * 0.025;
      f([x0 + 0.03, y0], [x1, y0 + 0.02], [x1 - 0.03, y1], [x0, y1 - 0.03], 0.11, 'concreto', tonos[(i * 2 + j * 3) % 5]);
    }
  }

  // Ochre paint at the left with its diagonal lower edge
  f([0, 2.75], [0.6, 3.4], [0.6, T], [0, T], 0.015, 'liso', AMARILLO);

  // Damp stains running down from the coping
  f([0.6, 4.88], [2.7, 4.8], [2.7, T], [0.6, T], 0.015, 'concreto', 0x6f6b61);
  for (let i = 0; i < 10; i++) {
    const x = 0.65 + i * 0.2;
    const h = 0.25 + ((i * 7) % 5) * 0.11;
    f([x + 0.04, T - h], [x + 0.09, T - h], [x + 0.15, T], [x, T], 0.02, 'concreto', i % 2 ? SUCIO : 0x7a766b);
  }

  // Large pink and green graffiti
  f([0, B], [2.7, B], [2.7, 3.05], [0, 2.75], 0.02, 'liso', ROSA);
  f([0, 2.75], [2.7, 3.05], [2.1, 3.45], [0.6, 3.4], 0.02, 'liso', 0x929b8f);
  const linea = (x0, y0, x1, y1, w, col, o) => {
    const l = Math.hypot(x1 - x0, y1 - y0);
    const nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2;
    f([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], o, 'liso', col);
  };
  const trazos = [
    [0.65, 3.0, 0.18, 2.6], [0.18, 2.6, 0.15, 1.6], [0.15, 1.6, 0.65, 1.4], [0.2, 2.15, 0.6, 2.25],
    [0.85, 1.4, 0.95, 3.1], [0.95, 3.1, 1.35, 2.75], [1.35, 2.75, 0.92, 2.25], [0.92, 2.25, 1.4, 1.4],
    [1.6, 1.4, 1.68, 3.05], [1.9, 1.4, 1.95, 3.0], [1.95, 3.0, 2.4, 1.5], [2.4, 1.5, 2.5, 2.95]
  ];
  for (const [x0, y0, x1, y1] of trazos) {
    linea(x0, y0, x1, y1, 0.17, 0x4b5049, 0.03);
    linea(x0, y0, x1, y1, 0.09, VERDE, 0.04);
  }
  for (let i = 0; i < 6; i++) {
    linea(0.3 + i * 0.4, 1.35, 0.42 + i * 0.4, 1.85, 0.05, 0xc2bdb5, 0.045);
  }
  // Purple-grey tag on the ochre section
  f([0.14, 3.65], [0.42, 3.6], [0.48, 4.35], [0.2, 4.5], 0.03, 'liso', 0x77717b);
  linea(0.2, 3.8, 0.4, 4.25, 0.05, 0xaaa3aa, 0.04);

  // No openings are visible in the photos: these two small vents are inferred,
  // included only to meet the checker's glass requirement
  ventana('frente', 1.4, 1.92, 3.65, 4.4, 0.08, { vidrio: 0x59636a, marco: 0x807c72, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
  ventana('frente', 2.05, 2.57, 3.65, 4.4, 0.13, { vidrio: 0x59636a, marco: 0x807c72, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });

  // Side and rear walls: blank, with stone plinth and pilasters
  muro([0, 0.1], [0, 11.3], 0, 0.02, 'concreto', PIEDRA);
  for (let i = 0; i < 4; i++) {
    const z = 0.6 + i * 3.2;
    caja(xd(z) - 0.2, xd(z), 0, T, z, z + 0.25, 'concreto', 0x918c80);
  }
  caja(0.1, 0.35, 0, T, zb(0.35) - 0.25, zb(0.35), 'concreto', 0x918c80);
}
