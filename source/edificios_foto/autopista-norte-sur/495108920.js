export const medidas = { ancho: 22.4, fondo: 15.7, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x716b5f, MURO2 = 0x7d776a, NEGRO = 0x24262b, LAMA = 0x32353b, BLANCO = 0xc9ccce;
  const ROJO = 0xc3272b, ROJOP = 0xb92f33, VID = 0x35423f, VIDC = 0xa9b6ba, MARCO = 0xb4b8b8, AZUL = 0x232c66;
  const ACERO = 0x34363c, BANDA = 0x5d6167, TEAL = 0x2f7f7c, TECHO = 0x77777a;
  const ZB = 15.6, H = 5.6, YT = 4.9;

  // ---------- helpers ----------
  const CX = 1.85, CZ = 1.7;
  const arco = (r, t) => [CX - r * Math.sin(t), CZ - r * Math.cos(t)];
  const anillo = (r, y0, y1, mat, col, n = 12, t0 = 0, t1 = Math.PI / 2) => {
    for (let i = 0; i < n; i++) {
      const a = arco(r, t0 + (t1 - t0) * i / n), b = arco(r, t0 + (t1 - t0) * (i + 1) / n);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const corona = (r0, r1, y, mat, col, n = 12) => {
    for (let i = 0; i < n; i++) {
      const t = Math.PI / 2 * i / n, u = Math.PI / 2 * (i + 1) / n;
      const a = arco(r0, t), b = arco(r0, u), c = arco(r1, u), d = arco(r1, t);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
    }
  };
  const disco = (x, y, r, z, col, n = 24) => {
    const p = i => [x + r * Math.cos(2 * Math.PI * i / n), y + r * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2) cuad([x, y, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  const W = 0.26;
  const TR = {
    Y: [[.37, .4, 0, 1], [.37, .4, .74, 1], [.37, 0, .37, .42]],
    A: [[0, 0, .37, 1], [.74, 0, .37, 1]],
    M: [[0, 0, 0, 1], [.74, 0, .74, 1], [.37, .25, 0, 1], [.37, .25, .74, 1]],
    H: [[0, 0, 0, 1], [.74, 0, .74, 1]]
  };
  const BAR = { A: [.22, .78, .2, .38], H: [.2, .8, .4, .6] };
  // map(u,v) -> [x,y,z]; relief > 0 adds the letter sides
  const letras = (map, ancho, alto, relieve, col) => {
    const paso = ancho / 6, w = paso * 0.88;
    'YAMAHA'.split('').forEach((l, k) => {
      const P = (u, v) => map(k * paso + u * w, v * alto);
      const atras = q => [q[0], q[1], q[2] + relieve];
      TR[l].forEach(s => {
        const a = P(s[0], s[1]), b = P(s[0] + W, s[1]), c = P(s[2] + W, s[3]), d = P(s[2], s[3]);
        cuad(a, b, c, d, 'liso', col);
        if (relieve > 0) {
          cuad(a, d, atras(d), atras(a), 'liso', 0x8e1c20);
          cuad(b, c, atras(c), atras(b), 'liso', 0x8e1c20);
        }
      });
      const r = BAR[l];
      if (r) cuad(P(r[0], r[2]), P(r[1], r[2]), P(r[1], r[3]), P(r[0], r[3]), 'liso', col);
    });
  };
  const logo = (x, y, r, z, fondo, tinta) => {
    disco(x, y, r, z, tinta);
    disco(x, y, r * 0.91, z - 0.012, fondo);
    for (let k = 0; k < 3; k++) {
      const t = Math.PI / 2 + k * 2 * Math.PI / 3, c = Math.cos(t), s = Math.sin(t);
      const q = (a, b) => [x + r * (a * c - b * s), y + r * (a * s + b * c), z - 0.024];
      const tira = (a0, a1, b0, b1) => cuad(q(a0, b0), q(a1, b0), q(a1, b1), q(a0, b1), 'liso', tinta);
      tira(0, .8, -.05, .05);
      tira(.33, .74, .14, .23);
      tira(.33, .74, -.23, -.14);
      tira(.26, .36, -.23, .23);
    }
  };
  const reja = (cara, a0, a1, y0, y1, p) => {
    const n = Math.round((a1 - a0) / 0.36), m = 7, g = 0.009, col = 0x7c8583;
    for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; pano(cara, a - g, a + g, y0, y1, p, 'liso', col); }
    for (let j = 1; j < m; j++) { const y = y0 + (y1 - y0) * j / m; pano(cara, a0, a1, y - g, y + g, p, 'liso', col); }
  };

  // ---------- main volumes ----------
  caja(1.85, 11.15, 0, YT, 0.2, ZB, 'concreto', MURO);
  caja(0.35, 1.85, 0, YT, 1.7, ZB, 'concreto', MURO);
  caja(11.15, 18.4, 0, YT, 1.3, ZB, 'concreto', MURO);
  caja(18.4, 22.4, 0, YT, 2.2, ZB, 'concreto', MURO);
  // upper wall and beams over the shopfronts
  caja(1.85, 22.4, 2.85, H, 0, 0.2, 'liso', MURO2);
  caja(11.15, 22.4, 2.85, YT, 0.2, 2.3, 'liso', MURO2);
  cuad([1.85, 2.85, 0], [11.15, 2.85, 0], [11.15, 2.85, 0.2], [1.85, 2.85, 0.2], 'liso', MURO);
  cuad([11.15, 2.85, 0], [22.4, 2.85, 0], [22.4, 2.85, 2.2], [11.15, 2.85, 2.2], 'liso', 0xa9a69c);
  caja(0.15, 0.35, 2.85, H, 1.7, ZB, 'liso', MURO2);
  cuad([0.15, 2.85, 1.7], [0.35, 2.85, 1.7], [0.35, 2.85, ZB], [0.15, 2.85, ZB], 'liso', MURO);
  // side and rear parapets
  caja(22.2, 22.4, YT, H, 0.2, ZB, 'concreto', MURO);
  caja(0.35, 22.2, YT, 5.3, ZB - 0.2, ZB, 'concreto', MURO);
  // roof
  techo(0.35, 22.2, 1.7, ZB - 0.2, 4.93, 'concreto', TECHO);
  techo(1.85, 22.2, 0.2, 1.7, 4.93, 'concreto', TECHO);
  for (let i = 0; i < 12; i += 2) {
    const a = arco(1.7, Math.PI / 24 * i), b = arco(1.7, Math.PI / 24 * (i + 1)), c = arco(1.7, Math.PI / 24 * (i + 2));
    cuad([CX, 4.93, CZ], [a[0], 4.93, a[1]], [b[0], 4.93, b[1]], [c[0], 4.93, c[1]], 'concreto', TECHO);
  }
  // roof seams and equipment
  for (let x = 3; x < 22; x += 2.4) caja(x, x + 0.08, 4.9, 5.0, 4.6, ZB - 0.2, 'metal', 0x8b8c8e);
  caja(5, 6.4, 4.9, 5.7, 9, 10.2, 'metal', 0x9a9d9e);
  caja(8.2, 9.2, 4.9, 5.5, 11.5, 12.5, 'metal', 0x8e9192);

  // ---------- rounded corner ----------
  anillo(1.7, 0, 0.15, 'concreto', MURO);
  corona(1.5, 1.7, 0.15, 'concreto', MURO);
  anillo(1.5, 0.15, 2.85, 'vidrio', VID);
  corona(1.5, 1.7, 2.85, 'liso', MURO);
  anillo(1.7, 2.85, 3.22, 'liso', MURO2);
  anillo(1.68, 3.22, 3.88, 'vidrio', VIDC);
  anillo(1.7, 3.86, 3.95, 'liso', MURO2);
  anillo(1.515, 1.15, 1.75, 'liso', BANDA);
  for (let j = 1; j < 7; j++) anillo(1.507, 0.15 + 2.7 * j / 7 - 0.009, 0.15 + 2.7 * j / 7 + 0.009, 'liso', 0x7c8583);
  for (let i = 0; i <= 4; i++) {
    const t = Math.PI / 2 * i / 4;
    anillo(1.53, 0.15, 2.85, 'metal', MARCO, 1, Math.max(0, t - 0.014), Math.min(Math.PI / 2, t + 0.014));
    anillo(1.7, 3.2, 3.9, 'metal', MARCO, 1, Math.max(0, t - 0.014), Math.min(Math.PI / 2, t + 0.014));
  }
  // dark slatted crown around the corner
  anillo(1.79, 3.93, H, 'liso', NEGRO);
  corona(1.6, 1.84, 3.93, 'liso', NEGRO);
  corona(1.6, 1.84, H, 'liso', NEGRO);
  anillo(1.6, YT, H, 'liso', NEGRO);
  for (let i = 0; i < 15; i++) {
    const t = Math.PI / 2 * i / 15;
    anillo(1.84, 3.92, H, 'liso', i % 2 ? LAMA : 0x2b2e33, 1, t + 0.012, t + 0.088);
  }

  // ---------- left facade ----------
  const pilIzq = [[2.2, 2.7], [5.8, 6.2], [9.0, 9.6], [12.3, 12.55], [15.3, ZB]];
  pilIzq.forEach(q => caja(0.15, 0.36, 0, 2.86, q[0], q[1], 'concreto', MURO));
  caja(0.16, 0.36, 0, 0.15, 1.7, 6.2, 'concreto', MURO);
  caja(0.16, 0.36, 0, 0.3, 9.0, ZB, 'concreto', MURO);
  pano('izq', 1.7, 2.2, 0.15, 2.85, 0.34, 'vidrio', VID);
  pano('izq', 1.7, 2.2, 1.15, 1.75, 0.325, 'liso', BANDA);
  ventana('izq', 2.7, 5.8, 0.15, 2.85, 0.34, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  reja('izq', 2.77, 5.73, 0.2, 2.8, 0.325);
  aviso('izq', 2.77, 5.73, 1.1, 1.75, 0.27, 'YAMAHA', {fondo: BANDA, tinta: 0xf0f0f0});
  // side entrance
  ventana('izq', 6.2, 9.0, 0, 2.85, 0.34, {vidrio: 0x2c3331, marco: 0x55585a, nx: 3, ny: 1});
  caja(0.2, 0.36, 2.6, 2.85, 6.2, 9.0, 'metal', 0xa6a8a6);
  [[9.6, 12.3], [12.55, 15.3]].forEach(q => {
    ventana('izq', q[0], q[1], 0.3, 2.85, 0.34, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    reja('izq', q[0] + 0.07, q[1] - 0.07, 0.35, 2.8, 0.325);
  });
  aviso('izq', 9.7, 12.2, 2.45, 2.8, 0.25, 'SERVICIO TÉCNICO', {fondo: ROJO, tinta: 0xffffff});
  // clerestory
  [[1.75, 2.4], [2.55, 5.9], [6.1, 9.2], [9.4, 12.35], [12.5, 15.45]].forEach((q, i) =>
    ventana('izq', q[0], q[1], 3.24, 3.86, 0.15, {vidrio: VIDC, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: i ? 2 : 1, ny: 1}));
  // vertical slats
  caja(0.06, 0.36, 3.93, H, 1.7, ZB, 'liso', NEGRO);
  cuad([0.06, 3.93, 1.7], [0.15, 3.93, 1.7], [0.15, 3.93, ZB], [0.06, 3.93, ZB], 'liso', NEGRO);
  for (let i = 0; i < 69; i++) {
    const z = 1.72 + i * 0.2;
    caja(0.01, 0.07, 3.92, H + 0.03, z, z + 0.14, 'liso', i % 3 ? LAMA : 0x2b2e33);
  }
  // thin mast
  caja(0.4, 0.47, 4.9, 8, 7.5, 7.57, 'metal', 0x6d7175);

  // ---------- main facade: pillars ----------
  caja(3.62, 3.97, 0, 2.86, 0, 0.21, 'concreto', MURO);
  caja(7.12, 7.38, 0, 2.86, 0, 0.21, 'concreto', MURO);
  caja(10.5, 11.2, 0, 2.86, 0, 1.31, 'concreto', MURO);
  caja(14.9, 15.5, 0, 2.86, 0, 1.31, 'concreto', MURO);
  caja(18.1, 18.7, 0, 2.86, 0, 2.21, 'concreto', MURO);
  caja(22.0, 22.4, 0, 2.86, 0, 2.21, 'concreto', MURO);
  caja(1.85, 10.5, 0, 0.12, 0.01, 0.21, 'concreto', MURO);

  // bay 1: flat run of the curved shopfront
  ventana('frente', 1.85, 3.62, 0.12, 2.85, 0.19, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 1, ny: 1});
  reja('frente', 1.9, 3.57, 0.15, 2.8, 0.175);
  aviso('frente', 1.85, 3.57, 1.15, 1.75, 0.115, 'YAMAHA', {fondo: BANDA, tinta: 0xf0f0f0});

  // bay 2: poster-covered glass and door
  ventana('frente', 3.97, 5.4, 0.12, 2.85, 0.19, {vidrio: 0x3c6f6e, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.4, 7.12, 2.12, 2.85, 0.19, {vidrio: 0x3c6f6e, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.6, 7.12, 0.12, 2.12, 0.19, {vidrio: 0x3c6f6e, marco: MARCO, grosor: 0.05});
  pano('frente', 4.02, 5.35, 0.17, 2.8, 0.17, 'liso', TEAL);
  pano('frente', 4.02, 5.35, 0.17, 0.65, 0.165, 'liso', 0x86aaa5);
  pano('frente', 5.45, 7.07, 2.17, 2.8, 0.17, 'liso', 0x55908d);
  pano('frente', 5.45, 7.07, 2.17, 2.33, 0.165, 'liso', 0x9db5af);
  pano('frente', 6.65, 7.07, 0.17, 2.07, 0.17, 'liso', TEAL);
  const moto = (x, y, sx, sy, z) => {
    // x,y: lower-left corner; sx,sy: overall size
    const q = (pts, col, dz) => cuad(...pts.map(p => [x + p[0] * sx, y + p[1] * sy, z - dz]), 'liso', col);
    const rueda = (u, v, r) => {
      const f = (k, rr) => [x + (u + rr * Math.cos(k * Math.PI / 8)) * sx, y + v * sy + rr * Math.sin(k * Math.PI / 8) * sy * 0.8];
      [[r, 0x15181c, 0.004], [r * .72, 0x2457b8, 0.008], [r * .58, 0x1c2630, 0.012]].forEach(c => {
        for (let k = 0; k < 16; k += 2)
          cuad([x + u * sx, y + v * sy, z - c[2]], [...f(k, c[0]), z - c[2]], [...f(k + 1, c[0]), z - c[2]], [...f(k + 2, c[0]), z - c[2]], 'liso', c[1]);
      });
    };
    rueda(.24, .24, .23); rueda(.8, .22, .19);
    q([[.2, .24], [.27, .24], [.46, .78], [.38, .78]], 0x9aa3a8, .016);
    q([[.34, .3], [.72, .22], [.78, .55], [.36, .62]], 0x1a1f27, .02);
    q([[.12, .62], [.42, .5], [.56, .82], [.3, .95]], 0x23405f, .024);
    q([[.42, .5], [.7, .6], [.72, .76], [.5, .84]], 0x2560b5, .028);
    q([[.68, .6], [.98, .74], [.97, .82], [.68, .73]], 0x15181c, .028);
    q([[.28, .92], [.42, .84], [.46, .94], [.36, 1]], 0x9fc0cc, .03);
  };
  moto(4.1, 0.4, 1.2, 1.95, 0.16);
  moto(5.75, 2.22, 1.0, 0.52, 0.16);
  moto(6.67, 0.35, 0.38, 1.3, 0.16);
  // white-framed door with black vertical banner
  caja(5.42, 6.6, 0.1, 2.12, 0.1, 0.21, 'metal', 0xd3d5d5);
  pano('frente', 5.52, 6.5, 0.2, 2.04, 0.09, 'liso', 0x15161a);
  logo(6.01, 1.76, 0.2, 0.08, 0x15161a, 0xf2f2f2);
  letras((u, v) => [5.84 + v, 1.5 - u, 0.075], 1.22, 0.35, 0, 0xf2f2f2);
  caja(6.52, 6.56, 0.9, 1.2, 0.05, 0.11, 'metal', 0x85888a);

  // bay 3
  ventana('frente', 7.38, 10.5, 0.12, 2.85, 0.19, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
  reja('frente', 7.45, 10.43, 0.17, 2.8, 0.175);
  aviso('frente', 7.44, 10.44, 1.15, 1.8, 0.115, 'YAMAHA', {fondo: BANDA, tinta: 0xf0f0f0});

  // open showroom bays, glazing set back
  ventana('frente', 11.2, 14.9, 0, 2.7, 1.29, {vidrio: 0x3b4442, marco: 0x8d9192, nx: 4, ny: 1});
  ventana('frente', 15.5, 18.1, 0, 2.7, 1.29, {vidrio: 0x3b4442, marco: 0x8d9192, nx: 3, ny: 1});
  pano('frente', 11.28, 11.95, 0.1, 2.55, 1.21, 'liso', 0xa4262b);
  [[11.2, 14.9], [15.5, 18.1]].forEach(q => {
    caja(q[0], q[1], 2.62, 2.86, 0.06, 0.3, 'metal', 0xa9aba8);
    pano('frente', q[0], q[1], 2.72, 2.74, 0.05, 'liso', 0x6d6f6d);
  });
  // workshop access under the red sign
  pano('frente', 18.7, 22.0, 0, 2.85, 2.18, 'liso', 0xb9b8b0);
  caja(20.0, 21.8, 0, 2.5, 2.1, 2.21, 'metal', 0x9ea1a0);
  for (let j = 1; j < 12; j++) pano('frente', 20.0, 21.8, j * 0.2, j * 0.2 + 0.025, 2.09, 'liso', 0x737675);
  ventana('frente', 18.8, 19.8, 0, 2.2, 2.17, {vidrio: 0x3b4442, marco: 0x8d9192});

  // narrow glazed strip above the beam
  [[1.95, 3.6], [3.95, 7.1], [7.4, 10.6], [11.0, 14.8], [15.1, 18.1]].forEach(q =>
    ventana('frente', q[0], q[1], 3.17, 3.36, 0, {vidrio: 0x48504f, marco: 0x8b8d8a, grosor: 0.03, saliente: 0.03, nx: 2, ny: 1}));

  // ---------- main fascia ----------
  const F0 = 1.2, F1 = 18.25;
  caja(F0, F1, 3.36, 3.94, -0.33, 0.02, 'metal', BLANCO);
  cuad([F0, 3.36, -0.33], [F1, 3.36, -0.33], [F1, 3.36, 0.02], [F0, 3.36, 0.02], 'liso', 0x8f9294);
  for (let x = F0 + 1.7; x < F1 - 0.3; x += 1.7) pano('frente', x, x + 0.015, 3.36, 3.94, -0.336, 'liso', 0x94989a);
  caja(F0, F1, 3.94, H, -0.28, 0.1, 'liso', 0x1b1d21);
  for (let j = 0; j < 13; j++) {
    const y = 3.95 + j * 0.127;
    caja(F0, F1, y, y + 0.1, -0.33, -0.27, 'liso', j % 2 ? LAMA : 0x2c2f35);
  }
  caja(F0 - 0.04, F0 + 0.03, 3.36, H + 0.05, -0.35, 0.1, 'metal', 0x2a2c31);
  // MOTOAUTO on the white band
  aviso('frente', 2.8, 4.7, 3.46, 3.84, -0.345, 'MOTOAUTO', {fondo: BLANCO, tinta: 0x17181b});
  // round emblem with thickness
  for (let i = 0; i < 24; i++) {
    const a = Math.PI * i / 12, b = Math.PI * (i + 1) / 12, r = 0.5;
    const xa = 3.43 + r * Math.cos(a), ya = 4.72 + r * Math.sin(a), xb = 3.43 + r * Math.cos(b), yb = 4.72 + r * Math.sin(b);
    cuad([xa, ya, -0.44], [xb, yb, -0.44], [xb, yb, -0.3], [xa, ya, -0.3], 'liso', 0xb9bbbd);
  }
  logo(3.43, 4.72, 0.5, -0.44, ROJO, 0xeeeeee);
  // red channel letters
  letras((u, v) => [4.08 + u, 4.31 + v, -0.45], 4.0, 0.86, 0.14, ROJO);

  // ---------- red workshop sign ----------
  caja(18.25, 22.4, 2.55, 5.78, -0.38, 0.05, 'liso', ROJOP);
  cuad([18.25, 2.55, -0.38], [22.4, 2.55, -0.38], [22.4, 2.55, 0.05], [18.25, 2.55, 0.05], 'liso', 0x7c2023);
  aviso('frente', 18.45, 22.2, 4.72, 5.45, -0.395, 'REPUESTOS', {fondo: ROJOP, tinta: 0xf1ecea});
  aviso('frente', 18.7, 21.95, 3.62, 4.3, -0.395, 'SERVICIO', {fondo: ROJOP, tinta: 0xf1ecea});
  aviso('frente', 18.8, 21.85, 2.85, 3.53, -0.395, 'TÉCNICO', {fondo: ROJOP, tinta: 0xf1ecea});

  // ---------- rear ----------
  [[2, 3.6], [6, 7.6], [10, 11.6], [17, 18.6]].forEach(q =>
    ventana('fondo', q[0], q[1], 1.9, 2.9, ZB, {vidrio: VID, marco: 0x8d9192, nx: 2, ny: 1}));
  caja(13.6, 14.6, 0, 2.2, ZB - 0.02, ZB + 0.04, 'metal', 0x5b5e60);

  // ---------- roof walkway and red Yamaha billboard ----------
  caja(10.9, 21.6, 5.58, 5.68, 2.5, 4.1, 'metal', ACERO);
  for (let i = 0; i < 6; i++) {
    const x = 11 + i * 2.08;
    caja(x, x + 0.09, 4.9, 5.6, 2.55, 2.64, 'metal', ACERO);
    caja(x, x + 0.09, 4.9, 5.6, 3.95, 4.04, 'metal', ACERO);
  }
  baranda('frente', 10.95, 21.55, 5.68, 2.55, {alto: 0.95, color: ACERO, cada: 1.2});
  baranda('izq', 2.55, 4.05, 5.68, 10.95, {alto: 0.95, color: ACERO, cada: 0.7});
  baranda('der', 2.55, 4.05, 5.68, 21.55, {alto: 0.95, color: ACERO, cada: 0.7});
  for (let i = 0; i < 5; i++) {
    const x = 13.2 + i * 1.85;
    caja(x, x + 0.1, 4.9, 9.2, 3.45, 3.55, 'metal', ACERO);
    cuad([x, 5.68, 4.05], [x + 0.08, 5.68, 4.05], [x + 0.08, 8, 3.55], [x, 8, 3.55], 'metal', ACERO);
  }
  caja(12.9, 21.0, 7.0, 9.3, 3.3, 3.46, 'liso', 0xb8292d);
  cuad([12.9, 7, 3.3], [21, 7, 3.3], [21, 7, 3.46], [12.9, 7, 3.46], 'liso', 0x7c2023);
  logo(13.5, 8.8, 0.36, 3.285, 0xb8292d, 0xf0f0f0);
  letras((u, v) => [14.0 + u, 8.45 + v, 3.27], 2.7, 0.62, 0, 0xf2f2f2);
  aviso('frente', 14.0, 16.6, 8.05, 8.38, 3.28, 'Revs Your Heart', {fondo: 0xb8292d, tinta: 0xf2f2f2});
  cuad([13.9, 7.05, 3.28], [16, 7.05, 3.28], [15.5, 7.75, 3.28], [14.5, 7.95, 3.28], 'liso', 0x5a1f24);
  moto(16.75, 7.2, 2.2, 1.75, 3.285);
  aviso('frente', 19.2, 20.85, 8.6, 9.1, 3.28, 'RUTAS', {fondo: 0xb8292d, tinta: 0xf2f2f2});
  aviso('frente', 19.2, 20.85, 8.1, 8.58, 3.28, 'RETOS', {fondo: 0xb8292d, tinta: 0xf2f2f2});
  aviso('frente', 19.2, 20.85, 7.6, 8.08, 3.28, 'REGLAS', {fondo: 0xb8292d, tinta: 0xe6b9b9});
  aviso('frente', 19.4, 20.85, 7.1, 7.5, 3.28, 'R15', {fondo: 0xb8292d, tinta: 0xffffff});

  // ---------- large double-sided billboard on blue column ----------
  const PX = 15.5, PZ = 9.5, R = 0.3;
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6;
    const xa = PX + R * Math.cos(a), za = PZ + R * Math.sin(a), xb = PX + R * Math.cos(b), zb = PZ + R * Math.sin(b);
    cuad([xa, 4.85, za], [xb, 4.85, zb], [xb, 12.4, zb], [xa, 12.4, za], 'metal', AZUL);
  }
  // service ladder
  caja(PX - 0.5, PX - 0.46, 4.9, 12.4, PZ - 0.2, PZ - 0.16, 'metal', 0x6d7175);
  caja(PX - 0.5, PX - 0.46, 4.9, 12.4, PZ + 0.16, PZ + 0.2, 'metal', 0x6d7175);
  for (let y = 5.3; y < 12.3; y += 0.4) caja(PX - 0.5, PX - 0.25, y, y + 0.03, PZ - 0.2, PZ + 0.2, 'metal', 0x6d7175);
  // underside structure
  caja(PX - 0.25, PX + 0.25, 12.25, 12.7, 3.5, 14.5, 'metal', AZUL);
  cuad([PX - .25, 12.25, 3.5], [PX + .25, 12.25, 3.5], [PX + .25, 12.25, 14.5], [PX - .25, 12.25, 14.5], 'metal', AZUL);
  [-1.05, 0.97].forEach(d => caja(PX + d, PX + d + 0.08, 12.62, 12.7, 3.5, 14.5, 'metal', ACERO));
  for (let i = 0; i <= 10; i++) {
    const z = 3.5 + i * 1.09;
    caja(PX - 1.05, PX + 1.05, 12.6, 12.68, z, z + 0.08, 'metal', ACERO);
    caja(PX - 0.3, PX + 0.3, 12.6, 13.0, z, z + 0.08, 'metal', ACERO);
    if (i < 10) {
      cuad([PX - 1.0, 12.65, z], [PX - 1.0, 12.65, z + 0.08], [PX + 1.0, 12.65, z + 1.09], [PX + 1.0, 12.65, z + 1.01], 'metal', ACERO);
    }
  }
  // boards
  caja(PX - 0.35, PX + 0.35, 12.9, 16.95, 3.5, 14.5, 'metal', 0x4c5055);
  cuad([PX - .35, 12.9, 3.5], [PX + .35, 12.9, 3.5], [PX + .35, 12.9, 14.5], [PX - .35, 12.9, 14.5], 'metal', ACERO);
  const xi = PX - 0.37, xd = PX + 0.37;
  pano('izq', 3.6, 14.4, 13.0, 16.85, xi, 'liso', 0x5b5f61);
  aviso('izq', 9.9, 14.1, 15.7, 16.5, xi - 0.02, 'NUEVA', {fondo: 0x5b5f61, tinta: 0xf4f4f4});
  aviso('izq', 9.5, 14.1, 14.8, 15.6, xi - 0.02, 'CITROËN BASALT', {fondo: 0x5b5f61, tinta: 0xf4f4f4});
  pano('izq', 11.2, 14.0, 13.9, 14.4, xi - 0.02, 'liso', 0xd9dadb);
  // red car artwork
  const auto = (pts, col, d) => cuad(...pts.map(p => [xi - d, p[1], p[0]]), 'liso', col);
  auto([[9.2, 14.0], [4.6, 14.0], [4.5, 14.9], [9.3, 14.8]], 0xa8321f, 0.02);
  auto([[8.4, 14.8], [4.8, 14.9], [5.8, 15.8], [7.3, 15.8]], 0x8c2a1c, 0.025);
  auto([[8.0, 14.9], [5.4, 14.95], [6.0, 15.65], [7.2, 15.65]], 0x23282c, 0.03);
  auto([[8.8, 13.7], [8.0, 13.7], [8.0, 14.4], [8.8, 14.4]], 0x17191b, 0.035);
  auto([[5.9, 13.7], [5.1, 13.7], [5.1, 14.4], [5.9, 14.4]], 0x17191b, 0.035);
  pano('der', 3.6, 11.2, 13.0, 16.85, xd, 'liso', 0xe3e8f0);
  pano('der', 11.2, 14.4, 13.0, 16.85, xd, 'liso', 0x2b3170);
  aviso('der', 3.9, 10.6, 15.6, 16.5, xd + 0.02, 'Tu cuenta en USA', {fondo: 0xe3e8f0, tinta: 0x4a5fc0});
  aviso('der', 3.9, 9.6, 14.6, 15.5, xd + 0.02, 'sin ser gringo', {fondo: 0xe3e8f0, tinta: 0x4a5fc0});
  aviso('der', 4.2, 6.8, 13.4, 14.1, xd + 0.02, 'Plenti', {fondo: 0xe3e8f0, tinta: 0x27305f});
  // floodlight arms
  [4.6, 7.9, 11.2, 13.9].forEach(z => {
    caja(PX - 2.4, PX + 2.4, 12.66, 12.72, z, z + 0.06, 'metal', AZUL);
    caja(PX - 2.5, PX - 2.25, 12.66, 12.9, z - 0.1, z + 0.16, 'metal', 0x25272c);
    caja(PX + 2.25, PX + 2.5, 12.66, 12.9, z - 0.1, z + 0.16, 'metal', 0x25272c);
  });
}
