export const medidas = { ancho: 10, fondo: 16.2, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242426, GRIS = 0x343437, JUNTA = 0x2a1d17;
  const BX = 9.92; // right face of the main body

  // ---------- main volumes ----------
  caja(0.05, BX, 3.6, 9.6, 0, 16.2, 'liso', NEGRO);
  caja(0.05, 3.8, 0, 3.6, 0, 16.2, 'liso', GRIS);
  caja(3.8, BX, 0, 3.6, 0.6, 16.2, 'liso', NEGRO);
  caja(9.75, BX, 0, 3.6, 0, 0.6, 'liso', GRIS);

  // sloping roof behind the front screen
  caja(0.05, BX, 9.6, 11.45, 0, 0.2, 'liso', NEGRO);
  const yA = 11.0, yB = 9.85;
  cuad([0.05, 9.6, 0.2], [0.05, 9.6, 16.2], [0.05, yB, 16.2], [0.05, yA, 0.2], 'liso', NEGRO);
  cuad([BX, 9.6, 0.2], [BX, 9.6, 16.2], [BX, yB, 16.2], [BX, yA, 0.2], 'liso', NEGRO);
  pano('fondo', 0.05, BX, 9.6, yB, 16.2, 'liso', NEGRO);
  inclinado(0.05, BX, yA, 0.2, yB, 16.2, 'metal', 0x65686a);
  caja(6.2, 7.6, 9.9, 11.1, 9, 10.4, 'metal', 0x8b8e8f);
  caja(2.4, 3.3, 9.9, 10.9, 11.5, 12.4, 'metal', 0x7b7e80);

  // ribs of the dark side cladding
  for (let k = 0; k < 13; k++) {
    const z = 0.9 + k * 1.22;
    caja(BX - 0.02, BX + 0.03, 0, 9.6, z, z + 0.05, 'liso', 0x303033);
    caja(0.02, 0.07, 0, 9.6, z, z + 0.05, 'liso', 0x303033);
  }
  // covered sign on the right side
  caja(BX - 0.02, 9.98, 8.0, 10.2, 0.8, 3.4, 'liso', 0x17181b);
  for (let k = 0; k < 5; k++) {
    caja(9.96, 10, 8.05, 10.15, 0.95 + k * 0.5, 1.12 + k * 0.5, 'liso', k % 2 ? 0x2c2e33 : 0x24262a);
  }

  // ---------- wavy tiled screen ----------
  const N = 34, W = 10 / N, R = 0.3, Y0 = 3.6, YT = 11.4, NS = 11;
  const onda = x => -0.5 - 0.45 * Math.cos(2 * Math.PI * (x - 4.8) / 4.2);
  const ruido = (i, j) => {
    const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  const mez = (a, b, t) => {
    t = Math.max(0, Math.min(1, t));
    const c = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    return (c(16) << 16) | (c(8) << 8) | c(0);
  };
  const tono = (i, j) => {
    const x = (i + 0.5) * W, h = Math.max(0, Math.min(1, (j + 7) / 33)), n = ruido(i, j);
    let c;
    if (x < 5.7) {
      if (i >= 15 && n > 0.83) return 0xd9ae3c;
      if (x < 3) c = mez(0xb5191d, 0xbb3025, x / 3);
      else c = mez(0xbb3025, 0xcf6d35, (x - 3) / 2.2);
      c = mez(c, 0xa84a3c, h * 0.4);
    } else {
      c = mez(0xe0b52c, 0xd8c070, h * 0.85);
      if (x > 8.6) c = mez(c, 0xe8cf62, 0.4);
    }
    return n > 0.5 ? mez(c, 0xffe2b0, (n - 0.5) * 0.24) : mez(c, 0x401008, (0.5 - n) * 0.24);
  };

  const g = 0.02;
  for (let i = 0; i < N; i++) {
    const xa = i * W, xb = Math.min(10, (i + 1) * W);
    const za = onda(xa), zb = onda(xb);
    const j0 = i < NS ? -7 : 0;
    const yb = Y0 + j0 * R;
    // dark backing, soffit and top closure
    cuad([xa, yb, za], [xb, yb, zb], [xb, YT, zb], [xa, YT, za], 'liso', JUNTA);
    cuad([xa, yb, za], [xb, yb, zb], [xb, yb, 0.02], [xa, yb, 0.02], 'liso', 0x1d1d1f);
    cuad([xa, YT, za], [xb, YT, zb], [xb, YT, 0.02], [xa, YT, 0.02], 'liso', 0x2b2b2d);
    const ta = xa + g, tb = xb - g;
    const wa = onda(ta) - 0.03, wb = onda(tb) - 0.03;
    for (let j = j0; j < 26; j++) {
      const y0 = Y0 + j * R + g, y1 = Y0 + (j + 1) * R - g;
      let c = tono(i, j);
      if (j >= 24 && ((i >= 14 && i <= 16) || (i >= 28 && i <= 31)) && (i + j) % 3 !== 0) c = 0xe6e2d8;
      cuad([ta, y0, wa], [tb, y0, wb], [tb, y1, wb], [ta, y1, wa], 'liso', c);
    }
  }
  // left return, tiled
  const zi = onda(0);
  pano('izq', zi, 0.02, 1.5, YT, 0.03, 'liso', JUNTA);
  for (let j = -7; j < 26; j++) {
    for (let k = 0; k < 2; k++) {
      const m = -zi / 2;
      pano('izq', zi + k * m + g, zi + (k + 1) * m - g, Y0 + j * R + g, Y0 + (j + 1) * R - g, 0, 'liso', tono(k, j));
    }
  }
  // right end and step edge
  pano('der', onda(10), 0.02, Y0, YT, 10, 'liso', 0x2b2724);
  pano('der', onda(NS * W), 0.02, 1.5, Y0, NS * W, 'liso', 0x2b2724);

  // ---------- billboard with black tarpaulin ----------
  caja(0.25, 4.0, 8.5, 11.9, -1.2, -0.4, 'liso', 0xdcc591);
  pano('der', -1.2, -0.4, 8.5, 11.9, 4.005, 'liso', 0xe2ddd0);
  pano('frente', 3.0, 3.92, 8.6, 9.3, -1.21, 'liso', 0xe4dfd4);
  const TX = 9, TY = 5;
  const lona = (i, j) => {
    const borde = i === 0 || j === 0 || i === TX || j === TY;
    const x = 0.6 + i * 3.1 / TX + (borde ? (ruido(i, j + 40) - 0.5) * 0.1 : 0);
    const y = 8.72 + j * 2.4 / TY + (borde ? (ruido(i + 40, j) - 0.5) * 0.14 : 0);
    return [x, y, borde ? -1.23 : -1.25 - ruido(i + 9, j + 3) * 0.13];
  };
  for (let i = 0; i < TX; i++) for (let j = 0; j < TY; j++) {
    if (j === 0 && i >= 7) continue; // uncovered corner
    cuad(lona(i, j), lona(i + 1, j), lona(i + 1, j + 1), lona(i, j + 1), 'liso',
      mez(0x2b2d32, 0x4a4d54, ruido(i + 5, j + 11)));
  }

  // ---------- VIP letters ----------
  const BL = 0xf1efec, F0 = -1.08, F1 = -0.96;
  const prisma = q => {
    cuad(...q.map(p => [p[0], p[1], F0]), 'liso', BL);
    cuad(...q.map(p => [p[0], p[1], F1]), 'liso', 0xc9c6c2);
    for (let k = 0; k < 4; k++) {
      const a = q[k], b = q[(k + 1) % 4];
      cuad([a[0], a[1], F0], [b[0], b[1], F0], [b[0], b[1], F1], [a[0], a[1], F1], 'liso', 0xd2cfca);
    }
  };
  const v0 = 3.85, v1 = 4.95;
  const bloque = (a, b, c, d) => caja(a, b, c, d, F0, F1, 'liso', BL);
  // V
  prisma([[1.05, v1 - 0.06], [1.32, v1 - 0.06], [1.67, v0 + 0.22], [1.55, v0]]);
  prisma([[1.55, v0], [1.65, v0 + 0.02], [2.0, v1 - 0.06], [1.88, v1 - 0.06]]);
  bloque(0.94, 1.45, v1 - 0.07, v1);
  bloque(1.72, 2.12, v1 - 0.07, v1);
  // I
  bloque(2.29, 2.49, v0, v1);
  bloque(2.19, 2.59, v0, v0 + 0.07);
  bloque(2.19, 2.59, v1 - 0.07, v1);
  // P
  bloque(2.77, 2.96, v0, v1);
  bloque(2.67, 3.08, v0, v0 + 0.07);
  bloque(2.67, 3.1, v1 - 0.07, v1);
  bloque(2.94, 3.1, v0 + 0.45, v0 + 0.52);
  const pc = (v0 + 0.45 + v1) / 2, ro = (v1 - v0 - 0.45) / 2;
  for (let k = 0; k < 7; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 7, b = a + Math.PI / 7;
    const e = t => [3.08 + 0.36 * Math.cos(t), pc + ro * Math.sin(t)];
    const n = t => [3.08 + 0.17 * Math.cos(t), pc + (ro - 0.07) * Math.sin(t)];
    prisma([n(a), e(a), e(b), n(b)]);
  }
  // brackets fixing the letters to the wall
  [[1.56, v0 + 0.15], [2.36, v0 + 0.2], [2.36, v1 - 0.25], [2.84, v0 + 0.2], [2.84, v1 - 0.25]].forEach(p =>
    caja(p[0], p[0] + 0.05, p[1], p[1] + 0.05, F1 - 0.02, 0.03, 'metal', 0x4a2520));

  // ---------- ground floor ----------
  // dark louvred base under the red tiles
  caja(0.15, 3.1, 0.12, 1.4, -0.04, 0.02, 'liso', 0x18181a);
  for (let k = 0; k < 8; k++) {
    caja(0.2, 3.05, 0.18 + k * 0.15, 0.25 + k * 0.15, -0.09, -0.02, 'metal', 0x3b3b3e);
  }
  caja(3.25, 3.8, 0, 3.6, -0.06, 0.02, 'liso', 0x3a393c);
  // fascia
  caja(3.8, 9.75, 2.75, 3.6, 0, 0.62, 'liso', 0x1c1c1e);
  caja(3.8, 9.75, 0, 0.08, 0.1, 0.62, 'concreto', 0x55504c);
  // entrance
  ventana('frente', 3.95, 5.3, 0.08, 2.72, 0.6, {vidrio: 0x3c474b, marco: 0x19191b, nx: 2, ny: 1, grosor: 0.08});
  caja(4.52, 4.56, 0.8, 1.7, 0.48, 0.56, 'metal', 0xb0b0ae);
  caja(4.7, 4.74, 0.8, 1.7, 0.48, 0.56, 'metal', 0xb0b0ae);
  caja(5.3, 5.48, 0, 2.75, 0.4, 0.62, 'liso', 0x232325);
  // shop window with transom
  ventana('frente', 5.48, 9.72, 0.08, 2.2, 0.6, {vidrio: 0x56656a, marco: 0x202022, nx: 4, ny: 1});
  ventana('frente', 5.48, 9.72, 2.2, 2.72, 0.6, {vidrio: 0x424d51, marco: 0x202022, nx: 4, ny: 1});
  // black awning
  inclinado(5.9, 9.9, 2.72, -0.8, 3.02, 0, 'liso', 0x1b1b1d);
  caja(5.9, 9.9, 2.52, 2.73, -0.82, -0.78, 'liso', 0x222224);
  cuad([5.9, 2.72, -0.8], [5.9, 3.02, 0], [5.9, 2.72, 0], [5.9, 2.6, -0.8], 'liso', 0x1b1b1d);
  cuad([9.9, 2.72, -0.8], [9.9, 3.02, 0], [9.9, 2.72, 0], [9.9, 2.6, -0.8], 'liso', 0x1b1b1d);
  // shop sign
  caja(5.95, 8.95, 3.0, 3.58, -0.3, 0.02, 'liso', 0x1c1c1e);
  aviso('frente', 5.98, 8.92, 3.02, 3.57, -0.31, 'malafama', {fondo: 0x1c1c1e, tinta: 0xf4f3ef});
  // spotlights under the screen
  [4.4, 5.6, 9.3].forEach(x => caja(x, x + 0.12, 3.44, 3.61, -0.35, -0.2, 'metal', 0x111113));

  // ---------- rear facade (inferred) ----------
  rejilla(0.8, 9.2, 3.9, 9.3, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.12, {vidrio: 0x4a565c, marco: 0x2b2b2d, nx: 2, saliente: 0.05});
    pano('fondo', a0, a1, y0, y1, 16.2, 'vidrio', 0x4a565c);
  }, {margenX: 0.5, margenY: 0.6});
  pano('fondo', 1.2, 2.3, 0, 2.2, 16.2, 'metal', 0x55585a);
}
