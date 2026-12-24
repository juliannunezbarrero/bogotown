export const medidas = { ancho: 8.0, fondo: 9.1, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa9a294, CON2 = 0xbab3a5, NEG = 0x1b1b1d, VID = 0x2b3a37, ROJO = 0xc4202c;
  const TOLDO = 0x40352f, BEIGE = 0xb9ad98, BLANCO = 0xf0eee8, CAFE = 0x5a3a26, LAD = 0x9a4f3b;
  const TAU = Math.PI * 2;

  // point on a facade plane
  const P = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  function aro(cara, ca, cy, r, g, p, n, col) {
    for (let i = 0; i < n; i++) {
      const t0 = TAU * i / n, t1 = TAU * (i + 1) / n;
      cuad(P(cara, ca + r * Math.cos(t0), cy + r * Math.sin(t0), p),
           P(cara, ca + r * Math.cos(t1), cy + r * Math.sin(t1), p),
           P(cara, ca + (r - g) * Math.cos(t1), cy + (r - g) * Math.sin(t1), p),
           P(cara, ca + (r - g) * Math.cos(t0), cy + (r - g) * Math.sin(t0), p), 'liso', col);
    }
  }
  function flor(cara, ca, cy, R, p) {
    for (let k = 0; k < 6; k++) {
      const t = TAU * k / 6 + 0.3;
      aro(cara, ca + R * 0.62 * Math.cos(t), cy + R * 0.62 * Math.sin(t), R * 0.38, R * 0.13, p, 7, ROJO);
    }
    aro(cara, ca, cy, R * 0.32, R * 0.2, p, 8, ROJO);
  }

  // ---------- floor of the terrace ----------
  caja(0.05, 7.95, 0, 0.14, 0.1, 9.0, 'concreto', 0x77706a);

  // ---------- low concrete walls ----------
  caja(0, 0.28, 0, 1.0, 0.02, 3.4, 'concreto', CON);
  caja(1.75, 8.0, 0, 1.0, 0.02, 0.3, 'concreto', CON);
  caja(0, 0.3, 1.0, 1.04, 0.02, 3.4, 'concreto', CON2);
  caja(1.73, 8.0, 1.0, 1.04, 0.02, 0.32, 'concreto', CON2);
  caja(0.28, 1.75, 0, 0.2, 0.0, 0.5, 'concreto', CON2);

  // ---------- glazed screen, main facade ----------
  const n = 6, xa = 1.8, xb = 7.95, dx = (xb - xa) / n;
  caja(xa, xb, 1.04, 2.1, 0.15, 0.18, 'vidrio', VID);
  for (let i = 0; i < n; i++) {
    const a = xa + i * dx, b = a + dx;
    ventana('frente', a + 0.05, b - 0.05, 1.08, 2.1, 0.15, {vidrio: VID, marco: NEG, grosor: 0.035, saliente: 0.03});
    flor('frente', a + dx * 0.36, 1.4, 0.24, 0.11);
    flor('frente', a + dx * 0.68, 1.81, 0.2, 0.11);
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(xa + i * dx, 7.95);
    caja(x - 0.04, x + 0.04, 1.0, 2.18, 0.08, 0.22, 'metal', NEG);
  }

  // ---------- glazed gate ----------
  caja(0.3, 1.72, 0.2, 2.1, 0.17, 0.2, 'vidrio', VID);
  ventana('frente', 0.32, 1.7, 0.22, 2.1, 0.17, {vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.05});
  flor('frente', 1.0, 1.5, 0.4, 0.11);
  caja(0.24, 0.32, 0.14, 2.18, 0.08, 0.24, 'metal', NEG);
  caja(1.69, 1.77, 0.14, 2.18, 0.08, 0.24, 'metal', NEG);
  caja(1.55, 1.6, 0.95, 1.25, 0.08, 0.18, 'metal', 0x8c8c8c);

  // ---------- glazed screen, left side ----------
  const m = 4, za = 0.12, zb = 3.36, dz = (zb - za) / m;
  caja(0.12, 0.15, 1.04, 2.1, za, zb, 'vidrio', VID);
  for (let i = 0; i < m; i++) {
    const a = za + i * dz, b = a + dz;
    ventana('izq', a + 0.05, b - 0.05, 1.08, 2.1, 0.12, {vidrio: VID, marco: NEG, grosor: 0.035, saliente: 0.03});
    flor('izq', a + dz * 0.5, 1.4, 0.24, 0.08);
  }
  for (let i = 0; i <= m; i++) {
    const z = za + i * dz;
    caja(0.06, 0.2, 1.0, 2.18, z - 0.04, z + 0.04, 'metal', NEG);
  }

  // ---------- covered dining room ----------
  caja(0.5, 7.95, 0, 2.75, 3.8, 9.0, 'liso', 0x2c2725);
  caja(2.0, 7.95, 2.75, 3.55, 4.5, 9.0, 'liso', 0x38302c);
  rejilla(0.7, 7.8, 0.35, 2.55, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.8, {vidrio: 0x26302f, marco: NEG, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.02});
  rejilla(3.95, 8.8, 0.9, 2.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: 0x26302f, marco: NEG, nx: 2});
  }, {margenX: 0.08, margenY: 0.02});
  for (let i = 0; i < 9; i++) {
    const y = 0.16 + i * 0.08;
    caja(0.46, 0.5, y, y + 0.055, 3.9, 8.9, 'liso', 0x4a3427);
  }

  // right party wall, stepping up with the awning
  caja(7.9, 8.0, 0, 2.55, 0.3, 9.0, 'liso', 0x4b4340);
  cuad([7.95, 2.5, 0.7], [7.95, 2.5, 4.5], [7.95, 3.6, 4.5], [7.95, 2.6, 0.7], 'liso', TOLDO);

  // back brick wall
  caja(2.0, 8.0, 0, 4.25, 8.8, 9.02, 'ladrillo', LAD);
  caja(0.5, 2.0, 0, 2.95, 8.8, 9.02, 'ladrillo', LAD);
  caja(1.98, 8.0, 4.25, 4.33, 8.76, 9.06, 'concreto', CON);
  rejilla(2.4, 7.6, 1.3, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.02, {vidrio: 0x34403f, marco: NEG, nx: 2});
  }, {margenX: 0.35, margenY: 0});

  // ---------- front awning ----------
  cuad([2.0, 2.6, 0.7], [8.0, 2.6, 0.7], [8.0, 3.62, 4.5], [2.0, 3.62, 4.5], 'liso', TOLDO);
  cuad([2.0, 2.6, 0.7], [2.0, 2.75, 4.5], [2.0, 3.62, 4.5], [2.0, 2.6, 0.7], 'liso', 0x332a26);
  for (let i = 0; i <= 5; i++) {
    const x = 2.0 + i * 1.18;
    cuad([x, 2.63, 0.7], [x + 0.05, 2.63, 0.7], [x + 0.05, 3.65, 4.5], [x, 3.65, 4.5], 'metal', 0x2a2422);
  }
  caja(2.0, 8.0, 2.54, 2.62, 0.66, 0.74, 'metal', NEG);
  for (let i = 0; i < 5; i++) { // sagging black valance
    const x0 = 2.0 + i * 1.2, xm = x0 + 0.6, x1 = x0 + 1.2;
    cuad([x0, 2.58, 0.65], [xm, 2.58, 0.65], [xm, 2.24, 0.65], [x0, 2.36, 0.65], 'liso', 0x242122);
    cuad([xm, 2.58, 0.65], [x1, 2.58, 0.65], [x1, 2.36, 0.65], [xm, 2.24, 0.65], 'liso', 0x242122);
  }
  for (const x of [2.05, 4.0, 5.95, 7.85]) caja(x - 0.04, x + 0.04, 0.1, 2.58, 0.68, 0.76, 'metal', x === 4.0 ? 0xd8d8d4 : NEG);
  techo(2.0, 8.0, 4.5, 8.8, 3.62, 'liso', TOLDO);
  caja(2.0, 7.98, 3.52, 3.61, 4.45, 8.8, 'liso', TOLDO);

  // ---------- left awning, sloping to the parking side ----------
  cuad([0.02, 2.55, 3.5], [0.02, 2.55, 8.8], [2.0, 3.45, 8.8], [2.0, 3.45, 3.5], 'liso', TOLDO);
  cuad([0.02, 2.55, 3.5], [2.0, 3.45, 3.5], [2.0, 2.7, 3.5], [0.02, 2.5, 3.5], 'liso', 0x332a26);
  cuad([0.02, 2.55, 8.8], [2.0, 3.45, 8.8], [2.0, 2.7, 8.8], [0.02, 2.5, 8.8], 'liso', 0x332a26);
  caja(0.0, 0.06, 2.4, 2.58, 3.48, 8.82, 'liso', BEIGE);
  for (const z of [3.52, 5.25, 7.0, 8.75]) caja(0.02, 0.1, 0, 2.5, z - 0.04, z + 0.04, 'metal', NEG);

  // grey slatted screen above the left awning
  caja(2.0, 2.05, 3.4, 4.2, 4.6, 8.8, 'metal', 0x55585a);
  for (let i = 0; i < 15; i++) {
    const z = 4.62 + i * 0.285;
    caja(1.95, 2.0, 3.42, 4.22, z, z + 0.12, 'metal', 0x9b9d9c);
  }

  // ---------- cow statue on its shelf ----------
  caja(0.06, 0.95, 2.1, 2.17, 0.12, 2.8, 'metal', 0x2a2a2c);
  caja(0.87, 0.93, 0.14, 2.1, 2.7, 2.76, 'metal', NEG);
  const cx = 0.5;
  function anillos(rs, colf, N) {
    for (let k = 0; k < rs.length - 1; k++) {
      const A = rs[k], B = rs[k + 1];
      for (let i = 0; i < N; i++) {
        const t0 = TAU * i / N, t1 = TAU * (i + 1) / N;
        const q = (r, t) => [cx + r[2] * Math.cos(t), r[1] + r[3] * Math.sin(t), r[0]];
        cuad(q(A, t0), q(A, t1), q(B, t1), q(B, t0), 'liso', colf(k));
      }
    }
  }
  // each ring: z, centre y, half width, half height
  anillos([
    [0.72, 3.12, 0.02, 0.02], [0.76, 3.1, 0.18, 0.25], [0.95, 3.04, 0.27, 0.34], [1.3, 3.0, 0.31, 0.35],
    [1.6, 3.0, 0.32, 0.35], [1.95, 3.02, 0.31, 0.34], [2.3, 3.07, 0.27, 0.3], [2.48, 3.09, 0.16, 0.2], [2.52, 3.09, 0.02, 0.02]
  ], k => k < 4 ? BLANCO : CAFE, 12);
  anillos([[1.12, 3.02, 0.315, 0.365], [1.19, 3.02, 0.32, 0.37]], () => NEG, 12);
  // neck and head
  anillos([[0.98, 3.14, 0.2, 0.25], [0.7, 3.32, 0.14, 0.19], [0.52, 3.42, 0.13, 0.15]], () => BLANCO, 10);
  anillos([
    [0.62, 3.46, 0.02, 0.02], [0.58, 3.46, 0.14, 0.14], [0.42, 3.42, 0.14, 0.14],
    [0.24, 3.33, 0.09, 0.1], [0.12, 3.28, 0.09, 0.08], [0.1, 3.28, 0.01, 0.01]
  ], k => k > 2 ? 0xd9b9aa : BLANCO, 10);
  for (const s of [-1, 1]) {
    cuad([cx + s * 0.1, 3.54, 0.52], [cx + s * 0.24, 3.6, 0.5], [cx + s * 0.36, 3.52, 0.5], [cx + s * 0.12, 3.44, 0.5], 'liso', BLANCO);
    caja(cx + s * 0.08 - 0.02, cx + s * 0.08 + 0.02, 3.54, 3.67, 0.52, 0.56, 'liso', 0xcfc4ae);
    caja(cx + s * 0.125 - 0.02, cx + s * 0.125 + 0.02, 3.43, 3.47, 0.36, 0.4, 'liso', NEG);
    const lx = cx + s * 0.17;
    // front legs
    caja(lx - 0.075, lx + 0.075, 2.5, 2.95, 0.88, 1.06, 'liso', BLANCO);
    caja(lx - 0.05, lx + 0.05, 2.23, 2.5, 0.91, 1.03, 'liso', BLANCO);
    caja(lx - 0.06, lx + 0.06, 2.17, 2.23, 0.88, 1.04, 'liso', 0x3a3430);
    // rear legs
    caja(lx - 0.085, lx + 0.085, 2.55, 3.0, 2.16, 2.42, 'liso', CAFE);
    caja(lx - 0.05, lx + 0.05, 2.23, 2.55, 2.26, 2.39, 'liso', BLANCO);
    caja(lx - 0.06, lx + 0.06, 2.17, 2.23, 2.23, 2.4, 'liso', 0x3a3430);
  }
  caja(cx - 0.1, cx + 0.1, 2.58, 2.72, 1.9, 2.1, 'liso', 0xd9b0a0);
  caja(cx - 0.02, cx + 0.02, 2.55, 3.15, 2.49, 2.53, 'liso', CAFE);

  // ---------- hanging sign: mast, arm and wavy ribbon ----------
  caja(0.16, 0.24, 1.0, 4.86, 3.12, 3.2, 'metal', NEG);
  caja(0.17, 0.23, 4.82, 4.9, 0.3, 3.2, 'metal', NEG);
  const S = 16, s0 = 0.15, s1 = 3.05;
  const yc = z => 4.28 + 0.13 * Math.sin((z - s0) / (s1 - s0) * TAU * 0.9 + 1.9);
  for (let i = 0; i < S; i++) {
    const a = s0 + (s1 - s0) * i / S, b = s0 + (s1 - s0) * (i + 1) / S;
    cuad([0.2, yc(a) - 0.27, a], [0.2, yc(b) - 0.27, b], [0.2, yc(b) + 0.27, b], [0.2, yc(a) + 0.27, a], 'liso', 0xd9d2c4);
    for (const x of [0.18, 0.22])
      cuad([x, yc(a) - 0.23, a], [x, yc(b) - 0.23, b], [x, yc(b) + 0.23, b], [x, yc(a) + 0.23, a], 'liso', ROJO);
  }
  for (const z of [0.6, 1.6, 2.6]) caja(0.19, 0.21, yc(z), 4.84, z - 0.012, z + 0.012, 'metal', NEG);
  caja(0.19, 0.21, 4.2, 4.3, 3.0, 3.15, 'metal', NEG);
  aviso('izq', 0.3, 1.22, yc(0.76) - 0.15, yc(0.76) + 0.15, 0.165, 'EXPRÉS', {fondo: ROJO, tinta: 0xf6efe2});
  aviso('izq', 1.98, 2.9, yc(2.44) - 0.15, yc(2.44) + 0.15, 0.165, 'Andrés', {fondo: ROJO, tinta: 0xf6efe2});
  aviso('der', 0.3, 1.22, yc(0.76) - 0.15, yc(0.76) + 0.15, 0.235, 'Andrés', {fondo: ROJO, tinta: 0xf6efe2});
  aviso('der', 1.98, 2.9, yc(2.44) - 0.15, yc(2.44) + 0.15, 0.235, 'EXPRÉS', {fondo: ROJO, tinta: 0xf6efe2});
  // round medallion in the middle
  for (const x of [0.15, 0.25]) {
    const d = x < 0.2 ? -1 : 1;
    aro('izq', 1.6, 4.36, 0.36, 0.36, x, 18, 0xe6d9c2);
    aro('izq', 1.6, 4.36, 0.31, 0.12, x + d * 0.01, 18, 0xc9525a);
    aro('izq', 1.6, 4.36, 0.13, 0.13, x + d * 0.01, 10, ROJO);
  }
  caja(0.15, 0.25, 4.28, 4.44, 1.52, 1.68, 'liso', ROJO);
  aviso('izq', 1.3, 1.9, 3.96, 4.1, 0.13, 'Carne Exprés', {fondo: 0xc9384a, tinta: 0xffffff});
  caja(0.135, 0.25, 3.96, 4.1, 1.3, 1.9, 'liso', 0xc9384a);
}
