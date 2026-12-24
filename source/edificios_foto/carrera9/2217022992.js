export const medidas = { ancho: 17.7, fondo: 10.1, alto: 3.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Walled lot: oblique block wall with murals, garage and block wall on the side street.
  const H = 3.1, L = 16.57, ux = 0.9835, uz = 0.181;
  const LAD = 0xb5653f, NEGRO = 0x24252b, CREMA = 0xc3c3c0;
  const hash = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };

  // Front wall coordinates: s along the wall, y height, o outward offset
  const F = (s, y, o) => [1.3 + ux * s + uz * (o - 0.05), y, uz * s - ux * (o - 0.05)];

  // Solid straight prism between two depths of a mapped wall
  const prisma = (M, s0, s1, y0, y1, o0, o1, mat, col) => {
    cuad(M(s0, y0, o1), M(s1, y0, o1), M(s1, y1, o1), M(s0, y1, o1), mat, col);
    cuad(M(s1, y0, o0), M(s0, y0, o0), M(s0, y1, o0), M(s1, y1, o0), mat, col);
    cuad(M(s0, y1, o1), M(s1, y1, o1), M(s1, y1, o0), M(s0, y1, o0), mat, col);
    cuad(M(s0, y0, o0), M(s0, y0, o1), M(s0, y1, o1), M(s0, y1, o0), mat, col);
    cuad(M(s1, y0, o1), M(s1, y0, o0), M(s1, y1, o0), M(s1, y1, o1), mat, col);
  };
  // Mural painting tools for a mapped wall
  const pintor = (M) => ({
    q: (s0, s1, y0, y1, o, col, mat) =>
      cuad(M(s0, y0, o), M(s1, y0, o), M(s1, y1, o), M(s0, y1, o), mat || 'liso', col),
    linea: (s0, y0, s1, y1, w, o, col) => {
      const d = Math.sqrt((s1 - s0) * (s1 - s0) + (y1 - y0) * (y1 - y0));
      const a = -(y1 - y0) / d * w / 2, b = (s1 - s0) / d * w / 2;
      cuad(M(s0 - a, y0 - b, o), M(s1 - a, y1 - b, o), M(s1 + a, y1 + b, o), M(s0 + a, y0 + b, o), 'liso', col);
    },
    disco: (sc, yc, rs, ry, o, col) => {
      const n = 10, e = 0.12;
      for (let i = 0; i < n; i++) {
        const a = e + (Math.PI - 2 * e) * i / n, b = e + (Math.PI - 2 * e) * (i + 1) / n;
        const xa = sc - rs * Math.cos(a), xb = sc - rs * Math.cos(b);
        const ya = ry * Math.sin(a), yb = ry * Math.sin(b);
        cuad(M(xa, yc - ya, o), M(xb, yc - yb, o), M(xb, yc + yb, o), M(xa, yc + ya, o), 'liso', col);
      }
    }
  });

  // ---------- Perimeter walls and yard ----------
  prisma(F, 0.05, L - 0.05, 0, H, -0.16, 0, 'ladrillo', LAD);
  const I = (s, y, o) => [1.3 - 0.1277 * s + 0.05 - o, y, 0.9918 * s];
  prisma(I, 0.1, 10.1, 0, H, -0.16, 0, 'ladrillo', 0xa5684c);
  caja(0.15, 17.55, 0, H, 9.89, 10.05, 'ladrillo', 0xa9674a);
  cuad([1.5, 0.03, 0.25], [17.4, 0.03, 3.15], [17.4, 0.03, 9.95], [0.2, 0.03, 9.95], 'concreto', 0x6d6a4e);

  // ---------- Front wall: exposed blocks along the top ----------
  const f = pintor(F);
  const filaH = 0.205, bl = 0.41;
  const tonos = [0xb9623f, 0xc27050, 0xaa573a, 0xbd6a47, 0x9c5a45];
  const manchas = [0x6d7480, 0x7b7178, 0x626d7c];
  f.q(0.06, L - 0.06, H - 4 * filaH, H - 0.005, 0.004, 0x7d6a60);
  for (let j = 0; j < 4; j++) {
    const y1 = H - 0.01 - j * filaH;
    for (let i = 0; i < 42; i++) {
      const a = Math.max(0.06, i * bl - (j % 2) * bl / 2);
      const b = Math.min(L - 0.06, (i + 1) * bl - (j % 2) * bl / 2 - 0.018);
      if (b - a < 0.06) continue;
      const r = hash(i + 1, j + 3);
      const sucio = r < [0.05, 0.25, 0.65, 0.75][j];
      const col = sucio ? manchas[(i + j) % 3] : tonos[Math.floor(hash(i + 7, j + 11) * 5)];
      f.q(a, b, y1 - filaH + 0.018, y1, 0.008, col);
    }
  }

  // Painted backgrounds
  const yp = 2.35;
  f.q(0.06, 6.6, 0, yp, 0.008, 0x7587a0);
  f.q(6.6, 9.4, 0, yp, 0.008, 0x92899d);
  f.q(9.4, 14.6, 0, yp, 0.008, 0x587698);
  f.q(14.6, L - 0.06, 0, yp, 0.008, 0x34363d);
  f.q(0.9, 5.9, 2.31, 2.52, 0.012, 0xa77a88);
  f.q(8.35, 9.45, 1.95, 2.5, 0.012, 0x33353d);
  f.q(0.06, 0.55, 0, 2.5, 0.012, 0x8a857d, 'concreto');
  f.q(0.06, L - 0.06, 0, 0.14, 0.036, 0x68665f, 'concreto');

  // Cement ties and rough mortar repairs
  [[2.55, 2.75], [5.65, 5.85], [9.36, 9.7], [13.45, 13.65]].forEach(([a, b]) =>
    f.q(a, b, 2.3, H - 0.01, 0.014, 0x91877e, 'concreto'));

  // Left mural: tangled pale green, blue and lilac lettering
  const pal = [0xa3b8a5, 0x465d83, 0x9d91b5, 0x82afb5, 0xb7bea0, 0x35435f];
  for (let i = 0; i < 100; i++) {
    const s = 0.8 + 5.4 * hash(i, 1), y = 0.45 + 1.55 * hash(i, 2);
    const ang = Math.PI * hash(i, 3), l = 0.15 + 0.27 * hash(i, 4);
    const ds = Math.cos(ang) * l, dy = Math.sin(ang) * l * 0.75;
    f.linea(s - ds, y - dy, s + ds, y + dy, 0.03 + 0.1 * hash(i, 5), 0.013 + (i % 10) * 0.0015, pal[i % 6]);
  }
  [[1.35, 1.6], [2.65, 1.75], [5.75, 1.75]].forEach(([s, y]) => {
    f.disco(s, y, 0.34, 0.42, 0.029, 0x465d83);
    f.disco(s, y, 0.28, 0.36, 0.032, 0x9db5ad);
    f.disco(s, y, 0.13, 0.19, 0.035, 0x647ba0);
  });
  [[3.55, 2.38], [4.45, 2.27]].forEach(([s, y]) => {
    f.disco(s - 0.07, y, 0.09, 0.055, 0.032, 0xd4d5dc);
    f.disco(s + 0.07, y, 0.09, 0.055, 0.034, 0xd4d5dc);
  });

  // Central mural: wrinkled old man's face
  const cx = 7.6;
  f.disco(cx - 0.88, 1.5, 0.17, 0.3, 0.014, NEGRO);
  f.disco(cx - 0.88, 1.5, 0.12, 0.24, 0.017, CREMA);
  f.disco(cx + 0.88, 1.5, 0.17, 0.3, 0.014, NEGRO);
  f.disco(cx + 0.88, 1.5, 0.12, 0.24, 0.017, CREMA);
  f.disco(cx, 1.4, 0.92, 1.16, 0.02, NEGRO);
  f.disco(cx, 1.4, 0.87, 1.11, 0.023, CREMA);
  for (let k = 0; k < 4; k++) {
    const y = 2.02 + k * 0.1, w = 0.57 - k * 0.09;
    f.linea(cx - w, y - 0.05, cx - w * 0.3, y + 0.03, 0.025, 0.027, NEGRO);
    f.linea(cx - w * 0.3, y + 0.03, cx + w * 0.3, y - 0.01, 0.025, 0.027, NEGRO);
    f.linea(cx + w * 0.3, y - 0.01, cx + w, y - 0.04, 0.025, 0.027, NEGRO);
  }
  [-1, 1].forEach(d => {
    f.linea(cx + d * 0.1, 1.83, cx + d * 0.62, 1.96, 0.06, 0.028, NEGRO);
    f.disco(cx + d * 0.36, 1.75, 0.25, 0.105, 0.027, NEGRO);
    f.disco(cx + d * 0.36, 1.75, 0.19, 0.06, 0.03, 0x8fc0bd);
    f.linea(cx + d * 0.15, 1.56, cx + d * 0.55, 1.6, 0.022, 0.028, 0x5a5558);
    f.linea(cx + d * 0.2, 1.42, cx + d * 0.6, 1.08, 0.035, 0.028, 0x8f7a55);
    f.disco(cx + d * 0.09, 1.44, 0.055, 0.04, 0.032, NEGRO);
  });
  f.linea(cx - 0.18, 1.38, cx + 0.18, 1.38, 0.03, 0.03, NEGRO);
  f.disco(cx, 0.88, 0.62, 0.36, 0.027, NEGRO);
  for (let k = 0; k < 6; k++) f.disco(cx - 0.44 + k * 0.176, 0.9, 0.078, 0.27, 0.031, 0xd1cec8);

  // Raised hand next to the face
  f.disco(9.1, 0.95, 0.56, 0.57, 0.021, NEGRO);
  [[8.78, 1.62, 0.14, 0.36], [9.02, 1.75, 0.14, 0.38], [9.27, 1.72, 0.14, 0.37], [9.5, 1.55, 0.13, 0.33]].forEach(([s, y, a, b]) => {
    f.disco(s, y, a, b, 0.024, NEGRO);
    f.disco(s, y, a - 0.035, b - 0.035, 0.027, CREMA);
  });
  f.disco(9.75, 1.15, 0.28, 0.14, 0.024, NEGRO);
  f.disco(9.75, 1.15, 0.24, 0.1, 0.027, CREMA);
  f.disco(9.1, 0.95, 0.52, 0.53, 0.03, CREMA);
  f.linea(8.8, 1.05, 9.35, 1.17, 0.03, 0.034, NEGRO);
  f.linea(8.85, 0.8, 9.4, 0.94, 0.03, 0.034, NEGRO);
  f.linea(8.95, 0.6, 9.3, 0.67, 0.03, 0.034, NEGRO);

  // Right mural: angular blue letters, pale outlines and ochre ribbons
  f.linea(9.75, 2.31, 14.5, 2.31, 0.07, 0.013, 0x9c89a5);
  for (let k = 0; k < 6; k++) {
    const s = 10.15 + k * 0.73, c = k % 2 ? 0x415d87 : 0x6d8eb3;
    f.linea(s, 0.45, s + 0.3, 2.12, 0.3, 0.014 + k * 0.001, c);
    f.linea(s - 0.17, 0.42, s + 0.13, 2.15, 0.045, 0.022, 0x91b6cd);
    f.linea(s + 0.17, 0.42, s + 0.47, 2.08, 0.045, 0.022, 0x91b6cd);
    f.linea(s + 0.1, 2.12, s + 0.64, 1.9, 0.09, 0.024, 0x7ea7c5);
    f.linea(s + 0.13, 1.35, s + 0.62, 0.78, 0.09, 0.024, 0x364e76);
  }
  const cintas = [
    [[9.75, 2.4], [9.98, 2.22], [9.73, 1.85], [9.85, 1.55], [10.35, 1.65], [10.75, 1.83]],
    [[10.0, 0.7], [10.35, 0.6], [10.8, 0.9], [11.15, 1.2]],
    [[12.75, 0.9], [13.1, 1.05], [13.6, 1.4], [14.15, 1.25], [14.5, 1.4]],
    [[12.3, 2.15], [12.45, 1.9], [12.65, 1.75]]
  ];
  cintas.forEach(c => {
    for (let i = 0; i < c.length - 1; i++)
      f.linea(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], 0.055, 0.028, 0xc3993c);
  });
  for (let i = 0; i < 28; i++) {
    const s = 9.9 + 2.2 * hash(i, 21), y = 0.6 + 1.2 * hash(i, 22);
    f.q(s, s + 0.05 + 0.13 * hash(i, 23), y, y + 0.03 + 0.07 * hash(i, 24), 0.031, 0xb8c4ce);
  }
  f.disco(12.65, 1.55, 0.5, 0.33, 0.031, 0x8d8375);
  f.disco(12.1, 0.62, 0.27, 0.17, 0.031, 0x91806c);

  // Black and white tags up to the corner
  for (let i = 0; i < 24; i++) {
    const s = 14.95 + 1.25 * hash(i, 31), y = 0.4 + 1.65 * hash(i, 32), a = Math.PI * hash(i, 33);
    f.linea(s - 0.14 * Math.cos(a), y - 0.2 * Math.sin(a), s + 0.14 * Math.cos(a), y + 0.2 * Math.sin(a), 0.045, 0.015 + (i % 5) * 0.002, i % 4 ? 0xb8bbc0 : 0x747982);
  }

  // Broken blocks
  [[6.07, 1.36, 0.25], [3.88, 1.08, 0.13], [1.78, 1.63, 0.18], [5.95, 2.42, 0.16], [11.25, 1.5, 0.12]].forEach(([s, y, w]) => {
    f.q(s, s + w, y, y + 0.09, 0.037, 0x4c2c27);
    f.q(s + 0.03, s + w - 0.02, y, y + 0.04, 0.04, 0xa84d35);
  });

  // Loose blocks and mortar left on the coping
  [[0.1, 0.35, 0.07], [0.8, 1.05, 0.05], [7.0, 7.12, 0.08], [9.45, 9.65, 0.05], [13.4, 13.7, 0.06]].forEach(([a, b, h]) =>
    prisma(F, a, b, H, H + h, -0.14, -0.02, 'ladrillo', 0x99644e));

  // ---------- Side street: brick pier, garage, block wall ----------
  caja(17.35, 17.55, 0, H, 3.05, 3.75, 'ladrillo', LAD);
  caja(17.35, 17.55, 2.55, H, 3.75, 6.6, 'ladrillo', 0xae6040);
  caja(17.35, 17.55, 0, H, 6.6, 6.9, 'ladrillo', 0xa7624a);
  caja(17.35, 17.55, 0, H, 6.9, 10.05, 'concreto', 0xaaa9a4);
  caja(17.33, 17.41, 0, 2.55, 3.75, 6.6, 'metal', 0x393c3b);

  const D = pintor((z, y, o) => [17.41 + o, y, z]);
  for (let k = 0; k < 5; k++) D.q(3.8, 6.55, 2.18 + k * 0.07, 2.22 + k * 0.07, 0.008, 0x999e9b, 'metal');
  D.q(3.95, 6.4, 0.95, 2.1, 0.01, 0x77775f);
  D.q(4.4, 6.0, 0.08, 0.95, 0.01, 0x69664e);
  D.disco(5.15, 1.52, 1.0, 0.48, 0.016, NEGRO);
  D.disco(5.15, 1.52, 0.88, 0.38, 0.022, 0x8f907c);
  D.disco(5.15, 1.49, 0.62, 0.24, 0.028, NEGRO);
  D.linea(4.55, 1.65, 5.75, 1.65, 0.07, 0.034, 0xa7a894);
  [4.15, 6.18].forEach(z => {
    D.disco(z, 1.5, 0.15, 0.23, 0.036, NEGRO);
    D.disco(z, 1.5, 0.08, 0.14, 0.042, 0x9a9b87);
  });
  D.linea(4.4, 0.1, 4.65, 0.92, 0.06, 0.02, NEGRO);
  D.linea(6.0, 0.1, 5.75, 0.92, 0.06, 0.02, NEGRO);
  D.linea(4.8, 0.65, 5.6, 0.65, 0.06, 0.02, NEGRO);
  [4.95, 5.2, 5.45].forEach(z => D.linea(z, 0.35, z, 0.65, 0.04, 0.022, NEGRO));

  // White block wall with silver lettering
  const W = pintor((z, y, o) => [17.55 + o, y, z]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) {
    const a = 6.92 + i * 0.39;
    W.q(a, a + 0.365, 2.08 + j * 0.2, 2.26 + j * 0.2, 0.006,
      j === 4 || (j === 3 && i > 5) ? 0xad674a : (hash(i, j + 40) > 0.5 ? 0xc6c5bf : 0xb4b3ae));
  }
  W.q(6.7, 10.0, 0.08, 2.02, 0.008, 0x303238);
  const letras = [
    [[7.45, 1.8], [6.98, 1.65], [7.05, 1.1], [7.42, 0.95], [7.35, 0.4], [6.88, 0.32]],
    [[8.12, 1.8], [7.72, 1.7], [7.7, 0.42], [8.18, 0.35]],
    [[7.72, 1.08], [8.1, 1.12]],
    [[8.42, 1.8], [8.42, 0.35]], [[8.92, 1.8], [8.92, 0.35]], [[8.42, 1.05], [8.92, 1.1]],
    [[9.78, 1.65], [9.45, 1.8], [9.22, 1.45], [9.22, 0.7], [9.45, 0.36], [9.8, 0.5]]
  ];
  letras.forEach((c, k) => {
    for (let i = 0; i < c.length - 1; i++)
      W.linea(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], 0.2, 0.014 + k * 0.001 + i * 0.0015, 0x868b91);
  });

  // Brick courses on the corner pier
  for (let j = 0; j < 15; j++) W.q(3.07, 3.73, 0.19 + j * 0.2, 0.202 + j * 0.2, 0.005, 0x80604f);

  // ---------- Low garage shed behind the gate ----------
  caja(13.5, 17.34, 0, 2.86, 3.8, 6.9, 'ladrillo', 0xa3664c);
  // The street wall has no openings; these inferred windows face the hidden yard.
  ventana('frente', 13.9, 15.2, 1.0, 2.2, 3.8, {vidrio: 0x60717a, marco: 0x4a4b49, nx: 2});
  ventana('frente', 15.6, 16.9, 1.0, 2.2, 3.8, {vidrio: 0x60717a, marco: 0x4a4b49, nx: 2});

  // Corrugated sheet roof, just showing above the garage lintel
  const nr = 26, z0 = 3.7, dz = 3.25 / nr;
  for (let i = 0; i < nr; i++) {
    const a = z0 + i * dz, m = a + dz / 2, b = a + dz;
    cuad([13.4, 2.87, a], [17.62, 3.12, a], [17.62, 3.18, m], [13.4, 2.93, m], 'metal', 0x89837b);
    cuad([13.4, 2.93, m], [17.62, 3.18, m], [17.62, 3.12, b], [13.4, 2.87, b], 'metal', 0x716b65);
  }
}
