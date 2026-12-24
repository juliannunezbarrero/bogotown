export const medidas = { ancho: 29.5, fondo: 15, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6cfb4, CREMA2 = 0xc9c2a6, VERDE = 0x1f5637, VERDE2 = 0x2f7048;
  const VIDRIO = 0x4d5854, CORTINA = 0x77786d, ZOC = 0x8d887a, TECHO = 0x8e8a7e;

  // ---------- main volumes ----------
  caja(0.6, 6.0, 0, 3.1, 0.6, 14.4, 'liso', CREMA);
  caja(6.0, 16.8, 0, 3.1, 1.7, 14.4, 'liso', CREMA);
  caja(16.8, 26.4, 0, 3.1, 1.7, 8.4, 'liso', CREMA);
  caja(26.4, 29.2, 0, 2.85, 3.2, 8.4, 'liso', CREMA2);

  // ---------- flat roof slabs: cream fascia, green trims ----------
  function losa(x0, x1, z0, z1, y) {
    caja(x0 + 0.04, x1 - 0.04, y - 0.09, y, z0 + 0.04, z1 - 0.04, 'liso', VERDE);
    caja(x0, x1, y, y + 0.53, z0, z1, 'liso', CREMA);
    caja(x0, x1, y + 0.53, y + 0.61, z0, z1, 'metal', VERDE);
    techo(x0 + 0.12, x1 - 0.12, z0 + 0.12, z1 - 0.12, y + 0.625, 'concreto', TECHO);
  }
  losa(0, 1.5, 0.1, 0.95, 3.1);
  losa(1.5, 6.0, 0.65, 0.95, 3.1);
  losa(0, 17.1, 0.95, 14.75, 3.1);
  losa(17.1, 26.45, 0.95, 8.7, 3.1);
  losa(26.6, 29.45, 2.55, 8.7, 2.8);
  caja(26.4, 26.62, 0, 3.3, 3.2, 8.4, 'liso', CREMA2);

  // ---------- rough stone wall ----------
  const SX0 = 1.5, SX1 = 6.0, SZ = 0.27, SH = 3.9;
  caja(SX0, SX1, 0, SH, SZ, 0.72, 'concreto', 0x7d776a);
  const tonos = [0xb0a895, 0x9f9888, 0xbdb5a1, 0x948d7e, 0xaaa08b, 0xc4bca9, 0xa39d90];
  const NX = 13, NY = 12;
  const jit = (i, j, k) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return s - Math.floor(s) - 0.5;
  };
  const vx = (i, j) => SX0 + (SX1 - SX0) * i / NX + (i === 0 || i === NX ? 0 : jit(i, j, 1) * 0.2);
  const vy = (i, j) => SH * j / NY + (j === 0 || j === NY ? 0 : jit(i, j, 2) * 0.18);
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NY; j++) {
      const P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(q => [vx(q[0], q[1]), vy(q[0], q[1])]);
      const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4;
      const cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
      const z = SZ - 0.015 - (jit(i, j, 3) + 0.5) * 0.02;
      const Q = P.map(p => [cx + (p[0] - cx) * 0.91, cy + (p[1] - cy) * 0.91, z]);
      const c = Math.floor((jit(i, j, 4) + 0.5) * 6.99);
      cuad(Q[0], Q[1], Q[2], Q[3], 'concreto', tonos[c]);
    }
  }
  // weathered top of the stone wall
  techo(SX0, SX1, SZ, 0.72, SH + 0.01, 'concreto', 0x6b675c);

  // ---------- left corner: narrow window and address sign ----------
  caja(0.6, 1.5, 0, 0.45, 0.52, 0.6, 'concreto', ZOC);
  ventana('frente', 0.72, 1.45, 0.5, 2.45, 0.6, {vidrio: CORTINA, marco: VERDE, grosor: 0.09, nx: 5, ny: 1});
  ventana('frente', 0.72, 1.45, 2.5, 2.95, 0.6, {vidrio: VIDRIO, marco: VERDE, grosor: 0.07});
  aviso('frente', 0.35, 1.12, 3.17, 3.58, 0.085, '94', {fondo: 0x1d6040, tinta: 0xffffff});
  pano('frente', 1.12, 1.4, 3.17, 3.58, 0.085, 'liso', 0xb52f3c);

  // ---------- entrance: green double door ----------
  caja(6.02, 8.4, 0, 0.3, 1.0, 1.7, 'concreto', 0xaaa596);
  caja(6.02, 8.4, 0, 0.15, 0.65, 1.0, 'concreto', 0xaaa596);
  caja(6.15, 8.25, 0.3, 2.6, 1.62, 1.7, 'metal', VERDE);
  for (let h = 0; h < 2; h++) {
    const a = 6.23 + h * 0.99;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        caja(a + i * 0.32, a + i * 0.32 + 0.27, 0.4 + j * 0.53, 0.86 + j * 0.53, 1.585, 1.62, 'metal', 0x27693f);
      }
    }
  }
  caja(7.12, 7.16, 1.2, 1.55, 1.54, 1.62, 'metal', 0xb8b8ae);

  // green canopy over the door and first window
  cuad([6.02, 2.76, 0.5], [11.6, 2.76, 0.5], [11.6, 3.0, 1.7], [6.02, 3.0, 1.7], 'metal', VERDE2);
  caja(6.02, 11.6, 2.7, 2.8, 0.48, 0.55, 'metal', VERDE);
  for (let i = 0; i < 13; i++) {
    const x = 6.04 + i * 0.4583;
    cuad([x, 2.71, 0.52], [x, 2.79, 0.52], [x, 3.03, 1.7], [x, 2.92, 1.7], 'metal', VERDE);
  }

  // ---------- main facade: window ribbon between columns ----------
  const C0 = 8.4, PASO = 3.56, N = 5;
  for (let i = 0; i <= N; i++) {
    const x = C0 + i * PASO;
    caja(x - 0.02, x + 0.2, 0, 3.02, 1.3, 1.7, 'liso', CREMA);
  }
  for (let i = 0; i < N; i++) {
    const a = C0 + i * PASO + 0.2, b = C0 + (i + 1) * PASO - 0.02;
    caja(a, b, 0, 0.3, 1.64, 1.7, 'concreto', ZOC);
    caja(a, b, 1.14, 1.22, 1.58, 1.7, 'liso', CREMA2);
    const m = a + 0.95;
    ventana('frente', a + 0.05, m, 1.24, 2.9, 1.7, {vidrio: VIDRIO, marco: VERDE, nx: 2, ny: 1});
    ventana('frente', m, b - 0.05, 1.24, 2.9, 1.7, {vidrio: CORTINA, marco: VERDE, nx: 6, ny: 1});
  }

  // ---------- set-back lower section on the right ----------
  caja(26.65, 29.2, 0, 0.3, 3.14, 3.2, 'concreto', ZOC);
  caja(26.75, 29.05, 1.0, 1.08, 3.1, 3.2, 'liso', CREMA);
  ventana('frente', 26.8, 29.0, 1.1, 2.55, 3.2, {vidrio: CORTINA, marco: VERDE, nx: 5, ny: 1});
  caja(29.0, 29.2, 0, 2.72, 2.8, 3.2, 'liso', CREMA);

  // ---------- left side: columns and windows below the overhang ----------
  const L0 = 0.7, LP = 2.7;
  for (let i = 0; i <= 5; i++) {
    const z = L0 + i * LP;
    caja(0.2, 0.6, 0, 3.02, z - 0.1, Math.min(z + 0.12, 14.4), 'liso', CREMA);
  }
  for (let i = 0; i < 5; i++) {
    const z0 = L0 + i * LP + 0.12, z1 = L0 + (i + 1) * LP - 0.1;
    caja(0.54, 0.6, 0, 0.3, z0, z1, 'concreto', ZOC);
    caja(0.48, 0.6, 1.02, 1.1, z0, z1, 'liso', CREMA2);
    if (i !== 3) {
      ventana('izq', z0 + 0.12, z1 - 0.12, 1.12, 2.85, 0.6, {vidrio: i % 2 ? VIDRIO : CORTINA, marco: VERDE, nx: 4, ny: 1});
    }
  }

  // ---------- back of the deep left wing ----------
  caja(0.6, 16.8, 0, 0.3, 14.4, 14.45, 'concreto', ZOC);
  for (let i = 0; i < 5; i++) {
    const a = 1.3 + i * 3.1;
    if (i === 2) {
      caja(a + 0.4, a + 1.4, 0.05, 2.4, 14.4, 14.47, 'metal', VERDE);
    } else {
      ventana('fondo', a, a + 2.1, 1.2, 2.6, 14.4, {vidrio: VIDRIO, marco: VERDE, nx: 3, ny: 1});
    }
  }

  // ---------- inner patio faces ----------
  for (let i = 0; i < 2; i++) {
    ventana('der', 9.2 + i * 2.6, 11.1 + i * 2.6, 1.2, 2.6, 16.8, {vidrio: VIDRIO, marco: VERDE, nx: 3, ny: 1});
  }
  for (let i = 0; i < 3; i++) {
    const a = 17.7 + i * 3;
    ventana('fondo', a, a + 2, 1.2, 2.6, 8.4, {vidrio: VIDRIO, marco: VERDE, nx: 3, ny: 1});
  }
  caja(27.4, 28.35, 0, 2.2, 8.4, 8.46, 'metal', VERDE);

  // ---------- roof: waterproofing joints ----------
  for (let i = 1; i < 6; i++) {
    caja(0.3, 16.8, 3.7, 3.74, 0.95 + i * 2.3, 1.01 + i * 2.3, 'concreto', 0x7b776c);
  }
  for (let i = 1; i < 4; i++) {
    caja(17.3, 26.2, 3.7, 3.74, 0.95 + i * 1.9, 1.01 + i * 1.9, 'concreto', 0x7b776c);
  }
}
