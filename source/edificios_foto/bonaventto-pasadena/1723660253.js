export const medidas = { ancho: 12.2, fondo: 23.3, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, VERDE = 0x2c5743, VERDE2 = 0x20402f, MARRON = 0x5e3d2e;
  const VID = 0x2e3a40, MORTERO = 0x8c7f68;
  const TEJAS = [0xb4745a, 0xa5644b, 0xc08a6d, 0x935740, 0xb97f63, 0x9e6a55];
  const PIEDRAS = [0xb7a582, 0xa89470, 0xc4b594, 0x9b8b70, 0xb09a78, 0xa79f8c, 0xbda77c];
  const h = (i, j) => {
    const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // Clay barrel-tile slope: A = eave, B = ridge
  function teja(x0, x1, zA, yA, zB, yB, filas, paso) {
    cuad([x0, yA, zA], [x1, yA, zA], [x1, yB, zB], [x0, yB, zB], 'liso', 0x7a4634);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
      const ya = yA + (yB - yA) * t0 + 0.04, yb = yA + (yB - yA) * t1 + 0.01;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = TEJAS[Math.floor(h(i + x0, j + zA) * TEJAS.length)];
        cuad([a, ya, za], [m, ya + 0.09, za], [m, yb + 0.09, zb], [a, yb, zb], 'liso', c);
        cuad([m, ya + 0.09, za], [b, ya, za], [b, yb, zb], [m, yb + 0.09, zb], 'liso', c);
      }
    }
  }

  // Irregular stone facing on a front plane
  function piedra(a0, a1, y0, y1, z) {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.4)), ny = Math.max(1, Math.round((y1 - y0) / 0.27));
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny, g = 0.014;
    const P = (i, j) => [
      a0 + i * dx + (i > 0 && i < nx ? (h(i + a0 * 3, j + 5) - 0.5) * dx * 0.5 : 0),
      y0 + j * dy + (j > 0 && j < ny ? (h(i + 9, j + a0 * 7) - 0.5) * dy * 0.5 : 0)
    ];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const p = P(i, j), q = P(i + 1, j), r = P(i + 1, j + 1), s = P(i, j + 1);
      const c = PIEDRAS[Math.floor(h(i + a0 * 11, j + 31 + y0) * PIEDRAS.length)];
      cuad([p[0] + g, p[1] + g, z], [q[0] - g, q[1] + g, z], [r[0] - g, r[1] - g, z], [s[0] + g, s[1] - g, z], 'concreto', c);
    }
  }

  // ---------- STREET WALL (stone, two picket openings) ----------
  const zf = 0.35, zb = 0.65;
  const huecos = [[6.3, 8.5], [9.0, 11.3]];
  caja(5.5, 12.16, 0, 0.92, zf, zb, 'concreto', MORTERO);
  caja(5.5, 12.16, 1.85, 2.08, zf, zb, 'concreto', MORTERO);
  piedra(6.3, 12.16, 0, 0.92, zf - 0.015);
  piedra(6.3, 12.16, 1.85, 2.08, zf - 0.015);
  for (const [a, b] of [[8.5, 9.0], [11.3, 12.16]]) {
    caja(a, b, 0.92, 1.85, zf, zb, 'concreto', MORTERO);
    piedra(a, b, 0.92, 1.85, zf - 0.015);
  }
  for (const [a, b] of huecos) {
    caja(a - 0.1, b + 0.1, 1.71, 1.87, zf - 0.05, zb, 'liso', VERDE2);
    caja(a, b, 1.05, 1.11, 0.52, 0.57, 'liso', VERDE2);
    caja(a, b, 1.35, 1.41, 0.52, 0.57, 'liso', VERDE2);
    const n = 9, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * w;
      caja(c - 0.065, c + 0.065, 0.92, 1.48, 0.46, 0.52, 'liso', VERDE);
      caja(c - 0.095, c + 0.095, 1.48, 1.62, 0.46, 0.52, 'liso', VERDE);
    }
  }
  teja(6.3, 12.2, 0.2, 2.06, 0.5, 2.2, 1, 0.24);
  teja(6.3, 12.2, 0.8, 2.06, 0.5, 2.2, 1, 0.24);

  // ---------- GREEN CARRIAGE GATE WITH TILED CANOPY ----------
  for (const [a, b] of [[0, 0.5], [5.5, 6.3]]) {
    caja(a, b, 0, 2.45, 0.32, 0.8, 'concreto', MORTERO);
    piedra(a, b, 0, 2.45, 0.305);
  }
  caja(0, 6.3, 2.42, 2.8, 0.32, 0.88, 'liso', VERDE2);
  caja(0.5, 5.5, 0.3, 0.42, 0.56, 0.62, 'liso', VERDE2);
  caja(0.5, 5.5, 1.55, 1.67, 0.56, 0.62, 'liso', VERDE2);
  for (const x of [0.5, 2.94, 5.38]) caja(x, x + 0.12, 0, 2.42, 0.54, 0.66, 'liso', VERDE2);
  for (let i = 0; i < 20; i++) {
    const c = 0.5 + (i + 0.5) * 0.25;
    caja(c - 0.075, c + 0.075, 0.08, 1.85, 0.5, 0.56, 'liso', VERDE);
    caja(c - 0.105, c + 0.105, 1.85, 2.05, 0.5, 0.56, 'liso', VERDE);
  }
  teja(0, 6.35, -0.35, 2.5, 0.6, 3.0, 3, 0.27);
  teja(0, 6.35, 1.55, 2.5, 0.6, 3.0, 2, 0.27);
  caja(0, 6.35, 2.98, 3.12, 0.52, 0.68, 'liso', 0xa5644b);

  // ---------- SIDE GARDEN WALLS ----------
  caja(0, 0.2, 0, 2.3, 0.8, 6, 'liso', BLANCO);
  caja(11.95, 12.16, 0, 0.9, 0.65, 6, 'concreto', 0xaa9a7a);
  caja(11.95, 12.16, 1.85, 2.08, 0.65, 6, 'concreto', 0xaa9a7a);
  for (const [a, b] of [[0.65, 1.2], [2.9, 3.4], [5.1, 6]])
    caja(11.95, 12.16, 0.9, 1.85, a, b, 'concreto', 0xaa9a7a);
  for (const [a, b] of [[1.2, 2.9], [3.4, 5.1]]) {
    caja(12.02, 12.07, 1.15, 1.23, a, b, 'liso', VERDE2);
    for (let i = 0; i < 7; i++) {
      const c = a + (i + 0.5) * (b - a) / 7;
      caja(12.06, 12.11, 0.9, 1.65, c - 0.07, c + 0.07, 'liso', VERDE);
    }
  }
  caja(11.9, 12.2, 2.08, 2.18, 0.8, 5.95, 'liso', 0xa5644b);

  // ---------- HOUSE: GROUND FLOOR BODY ----------
  caja(0, 12.18, 0, 2.95, 6, 17, 'liso', BLANCO);
  caja(0, 12.18, 2.76, 2.88, 5.45, 6, 'liso', MARRON);
  caja(0, 12.18, 0, 0.3, 5.96, 6, 'concreto', 0x9c9282);

  ventana('frente', 0.6, 3.8, 0.6, 2.4, 6, {vidrio: VID, marco: VERDE2, nx: 4, ny: 2});
  // entrance
  caja(4.55, 5.55, 0, 2.2, 5.93, 6, 'liso', VERDE2);
  caja(4.65, 5.45, 0.1, 2.1, 5.9, 5.93, 'liso', 0x6b4630);
  ventana('frente', 5.75, 6.95, 0.7, 2.2, 6, {vidrio: VID, marco: VERDE2, nx: 2, ny: 2});
  caja(4.3, 7.2, 0, 0.12, 4.7, 6, 'ladrillo', 0x9a5a45);
  for (const x of [4.35, 7.03]) caja(x, x + 0.13, 0.1, 2.36, 4.75, 4.88, 'liso', VERDE2);
  caja(4.3, 7.2, 2.27, 2.41, 4.74, 4.89, 'liso', VERDE2);
  for (const x of [4.3, 7.1]) caja(x, x + 0.1, 2.27, 2.41, 4.8, 6, 'liso', VERDE2);
  teja(4.15, 7.35, 4.55, 2.36, 6, 2.72, 3, 0.27);
  // small arched window
  caja(7.55, 8.25, 1.05, 1.8, 5.95, 6, 'liso', 0xf1efea);
  pano('frente', 7.66, 8.14, 1.17, 1.8, 5.93, 'vidrio', VID);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8, m = (a + b) / 2;
    const f = (r, z) => cuad([7.9, 1.8, z], [7.9 + r * Math.cos(a), 1.8 + r * Math.sin(a), z],
      [7.9 + r * Math.cos(m), 1.8 + r * Math.sin(m), z], [7.9 + r * Math.cos(b), 1.8 + r * Math.sin(b), z],
      z < 5.94 ? 'vidrio' : 'liso', z < 5.94 ? VID : 0xf1efea);
    f(0.35, 5.95);
    f(0.24, 5.93);
  }
  caja(7.885, 7.915, 1.17, 2.02, 5.91, 5.94, 'liso', VERDE2);
  ventana('frente', 9.1, 11.2, 0.95, 2.45, 6, {vidrio: VID, marco: VERDE, nx: 4, ny: 2, grosor: 0.09});

  // ---------- LONG TILED ROOF ----------
  const yR = z => 2.9 + (z - 5.4) * 0.34;
  teja(0, 5.2, 5.4, yR(5.4), 7.65, yR(7.65), 3, 0.28);
  teja(5.2, 12.2, 5.4, yR(5.4), 12, yR(12), 10, 0.28);
  teja(5.2, 12.2, 17.5, 3.2, 12, yR(12), 4, 0.36);
  caja(5.2, 12.2, yR(12) - 0.05, yR(12) + 0.13, 11.88, 12.12, 'liso', 0xa5644b);
  cuad([12.17, 2.9, 6], [12.17, 2.9, 12], [12.17, yR(12), 12], [12.17, yR(6), 6], 'liso', BLANCO);
  cuad([12.17, 2.9, 12], [12.17, 2.9, 17], [12.17, 3.37, 17], [12.17, yR(12), 12], 'liso', BLANCO);

  // ---------- TWO-STOREY WHITE VOLUME (left) ----------
  caja(0, 5.2, 2.9, 5.2, 7.6, 17, 'liso', BLANCO);
  ventana('frente', 1.5, 3.9, 3.88, 4.95, 7.6, {vidrio: 0x59636a, marco: MARRON, grosor: 0.09});
  // latticed side casements
  for (const a of [1.55, 3.25]) {
    for (let i = 0; i <= 2; i++) caja(a + i * 0.28, a + i * 0.28 + 0.04, 3.93, 4.9, 7.54, 7.6, 'liso', MARRON);
    for (let j = 1; j < 4; j++) caja(a, a + 0.6, 3.93 + j * 0.24, 3.965 + j * 0.24, 7.54, 7.6, 'liso', MARRON);
  }
  caja(0, 5.2, 5.02, 5.14, 7.2, 7.6, 'liso', MARRON);
  teja(0, 5.35, 7.1, 5.15, 11, 6.1, 5, 0.29);
  teja(0, 5.35, 17.4, 5.05, 11, 6.1, 4, 0.36);
  caja(0, 5.35, 6.06, 6.22, 10.88, 11.12, 'liso', 0xa5644b);
  for (const x of [0.02, 5.19]) {
    cuad([x, 5.1, 7.6], [x, 5.1, 11], [x, 6.1, 11], [x, 5.27, 7.6], 'liso', BLANCO);
    cuad([x, 5.1, 11], [x, 5.1, 17], [x, 5.12, 17], [x, 6.1, 11], 'liso', BLANCO);
  }
  // chimney on the left party wall
  caja(0.05, 0.65, 5.4, 6.75, 10.3, 10.95, 'liso', BLANCO);
  caja(0.2, 0.5, 6.45, 6.68, 10.28, 10.3, 'liso', 0x2b2725);
  caja(0, 0.72, 6.75, 6.83, 10.2, 11.05, 'liso', 0xa5644b);
  teja(0, 0.72, 10.2, 6.8, 10.62, 7.02, 1, 0.24);
  teja(0, 0.72, 11.05, 6.8, 10.62, 7.02, 1, 0.24);

  // ---------- UPPER WHITE BLOCK WITH SLOPING SHOULDER ----------
  caja(4.4, 6.4, 3, 6.25, 10, 14, 'liso', BLANCO);
  ventana('frente', 5.45, 6.2, 5.5, 5.95, 10, {vidrio: VID, marco: MARRON, nx: 2});
  for (const z of [10, 14])
    cuad([6.4, 4, z], [7.8, 4, z], [7.8, 5.1, z], [6.4, 6.25, z], 'liso', BLANCO);
  cuad([7.8, 4, 10], [7.8, 4, 14], [7.8, 5.1, 14], [7.8, 5.1, 10], 'liso', BLANCO);
  cuad([6.35, 6.33, 9.9], [7.9, 5.06, 9.9], [7.9, 5.06, 14.1], [6.35, 6.33, 14.1], 'liso', 0x9e6a55);
  caja(4.3, 6.45, 6.25, 6.35, 9.85, 14.1, 'liso', 0xa5644b);
  caja(4.6, 6.2, 6.3, 6.8, 11, 12.4, 'liso', BLANCO);
  caja(4.5, 6.3, 6.8, 6.9, 10.9, 12.5, 'liso', 0x93604c);

  // ---------- DORMER ----------
  caja(5.9, 8.2, 3, 4.72, 8, 10.6, 'liso', BLANCO);
  caja(5.95, 8.15, 3.8, 4.68, 7.95, 8, 'liso', VERDE2);
  ventana('frente', 6.0, 8.1, 3.9, 4.62, 7.95, {vidrio: VID, marco: 0x2a302b, nx: 4, grosor: 0.08});
  caja(5.75, 8.35, 4.62, 4.72, 7.65, 8.05, 'liso', MARRON);
  teja(5.7, 8.4, 7.55, 4.7, 10.2, 5.3, 4, 0.27);
  for (const x of [5.91, 8.19])
    cuad([x, 4.6, 8], [x, 4.6, 10.2], [x, 5.28, 10.2], [x, 4.8, 8], 'liso', BLANCO);
  // white sloping parapet right of the dormer
  cuad([8.2, 4.0, 9], [10.2, 4.0, 9], [10.2, 4.35, 9], [8.2, 5.05, 9], 'liso', BLANCO);
  cuad([8.2, 5.05, 9], [10.2, 4.35, 9], [10.2, 4.35, 9.6], [8.2, 5.05, 9.6], 'liso', 0xb97f63);
  cuad([8.2, 4.2, 9.6], [10.2, 4.2, 9.6], [10.2, 4.35, 9.6], [8.2, 5.05, 9.6], 'liso', BLANCO);
  cuad([10.2, 4.0, 9], [10.2, 4.0, 9.6], [10.2, 4.35, 9.6], [10.2, 4.35, 9], 'liso', BLANCO);

  // ---------- REAR ----------
  caja(0, 3.4, 0, 2.9, 17, 23.1, 'liso', 0xdad7cf);
  caja(0, 3.4, 2.9, 3.0, 17, 23.1, 'concreto', 0x9a958b);
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, 23.1, {vidrio: VID, marco: MARRON, nx: 2});
  ventana('der', 18, 19.4, 0.9, 2.2, 3.4, {vidrio: VID, marco: MARRON, nx: 2});
  ventana('fondo', 0.8, 2.2, 3.7, 4.8, 17, {vidrio: VID, marco: MARRON, nx: 2});
  ventana('fondo', 3.1, 4.6, 3.7, 4.8, 17, {vidrio: VID, marco: MARRON, nx: 2});
  ventana('fondo', 4.6, 7.2, 0.1, 2.3, 17, {vidrio: VID, marco: VERDE2, nx: 3});
  ventana('fondo', 8.6, 10.8, 0.9, 2.3, 17, {vidrio: VID, marco: VERDE2, nx: 3});
  caja(3.4, 12.18, 0, 2.3, 19.75, 19.95, 'liso', 0xd2cec4);
  caja(11.98, 12.18, 0, 2.3, 17, 19.75, 'liso', 0xd2cec4);
}
