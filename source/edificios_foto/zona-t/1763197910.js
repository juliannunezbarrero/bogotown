export const medidas = { ancho: 31.9, fondo: 19.9, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAV = 0x9294a6, LAV2 = 0x82859a, LAV3 = 0xa3a5b3, VERDE = 0xa9bbb4, VERDE2 = 0x8fa39f;
  const GRIS = 0x6d6d70, GRISOSC = 0x46474b, TOLDO = 0x4b4d55, BEIGE = 0xb3a995, JUNTA = 0x5f6270;
  const NEGRO = 0x1d1e21, CLARO = 0xd6d8da;
  const H = 15, YB = 5.2, YR = 14.5;

  // ---------- main volumes ----------
  caja(3.6, 30.2, 0, YB, 0, 14.9, 'liso', GRIS);
  caja(0.9, 3.6, 0, 4.7, 6, 14.9, 'liso', NEGRO);
  caja(0.9, 30.2, 4.7, 14.4, 1.2, 14.9, 'liso', 0x3a3b41);

  // oblique side walls and back wall, following the lot
  const zb = x => 14.95 + (x - 0.8) * 0.15434;
  cuad([0, 0, 0], [0.79, 0, 14.95], [0.79, H, 14.95], [0, H, 0], 'concreto', BEIGE);
  cuad([30.3, 0, 0], [31.87, 0, zb(31.87)], [31.87, H, zb(31.87)], [30.3, H, 0], 'concreto', 0xa8a49a);
  cuad([0.79, 0, 14.95], [31.87, 0, zb(31.87)], [31.87, H, zb(31.87)], [0.79, H, 14.95], 'concreto', 0xa39f96);

  // roof
  cuad([0, YR, 0], [30.3, YR, 0], [31.87, YR, zb(31.87)], [0.79, YR, 14.95], 'concreto', 0x85857f);
  caja(0.02, 30.3, 14.88, H, 0, 0.25, 'metal', 0xa9aab4);

  // back windows, just outside the oblique wall
  for (let f = 0; f < 4; f++) {
    const y0 = 1.3 + f * 3.4, y1 = y0 + 1.6;
    for (let i = 0; i < 8; i++) {
      const a = 2.6 + i * 3.6, b = a + 2.2;
      cuad([a - 0.1, y0 - 0.1, zb(a - 0.1) + 0.03], [b + 0.1, y0 - 0.1, zb(b + 0.1) + 0.03],
           [b + 0.1, y1 + 0.1, zb(b + 0.1) + 0.03], [a - 0.1, y1 + 0.1, zb(a - 0.1) + 0.03], 'metal', GRISOSC);
      cuad([a, y0, zb(a) + 0.06], [b, y0, zb(b) + 0.06], [b, y1, zb(b) + 0.06], [a, y1, zb(a) + 0.06], 'vidrio', 0x65757d);
    }
  }

  // ---------- faceted upper facade ----------
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const tri = (a, b, c, m, col) => cuad(a, b, c, mid(c, a), m, col);
  const linea = (a, b, w, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2, o = 0.025;
    cuad([Math.max(0, a[0] + nx), a[1] + ny, a[2] - o], [Math.max(0, b[0] + nx), b[1] + ny, b[2] - o],
         [Math.max(0, b[0] - nx), b[1] - ny, b[2] - o], [Math.max(0, a[0] - nx), a[1] - ny, a[2] - o], 'metal', col);
  };
  const R0 = [[0, YB, 0], [4, YB, 0], [9, YB, 0], [14, YB, 0], [19.5, YB, 0], [25, YB, 0], [30.3, YB, 0]];
  const R1 = [[0, 8.6, 0], [3, 8, 0.3], [8, 9, 0], [13.5, 7.8, 0.4], [18.5, 9, 0.05], [24.5, 8.1, 0.4], [30.3, 8.8, 0]];
  const R2 = [[0, 11.7, 0], [5, 10.9, 0.05], [10, 10.2, 0.4], [15, 11.2, 0.05], [20, 10.6, 0.45], [25.5, 11.6, 0.05], [30.3, 11, 0]];
  const T = [[0, 14.7, 0], [5, 13.9, 0], [10, 13.3, 0], [15.5, 13.4, 0], [20.5, 13.9, 0], [25, 13.4, 0], [30.3, 14, 0]];
  const L = T.map(p => p.slice());
  L[2] = [10, 11.8, 0.1];
  const filas = [R0, R1, R2, L];
  const cols = [
    [[VERDE2, 1], [LAV, 0], [LAV2, 0], [LAV3, 0], [VERDE, 1], [LAV, 0], [LAV3, 0], [VERDE2, 1], [LAV2, 0], [VERDE, 1], [VERDE, 1], [VERDE2, 1]],
    [[LAV2, 0], [LAV, 0], [LAV3, 0], [VERDE, 1], [LAV, 0], [LAV2, 0], [VERDE2, 1], [LAV3, 0], [LAV, 0], [LAV2, 0], [VERDE, 1], [LAV3, 0]],
    [[LAV, 0], [LAV3, 0], [VERDE, 1], [VERDE2, 1], [VERDE, 1], [LAV3, 0], [LAV2, 0], [LAV, 0], [LAV3, 0], [VERDE2, 1], [LAV, 0], [LAV2, 0]]
  ];
  for (let r = 0; r < 3; r++) {
    const A = filas[r], B = filas[r + 1];
    for (let i = 0; i < 6; i++) {
      const c1 = cols[r][2 * i], c2 = cols[r][2 * i + 1];
      const m1 = c1[1] ? 'vidrio' : 'metal', m2 = c2[1] ? 'vidrio' : 'metal';
      if ((i + r) % 2 === 0) {
        tri(A[i], A[i + 1], B[i + 1], m1, c1[0]);
        tri(A[i], B[i + 1], B[i], m2, c2[0]);
        linea(A[i], B[i + 1], 0.09, JUNTA);
        linea(mid(A[i], A[i + 1]), mid(A[i], B[i + 1]), 0.05, JUNTA);
        linea(mid(A[i], B[i + 1]), mid(B[i], B[i + 1]), 0.05, JUNTA);
      } else {
        tri(A[i], A[i + 1], B[i], m1, c1[0]);
        tri(A[i + 1], B[i + 1], B[i], m2, c2[0]);
        linea(A[i + 1], B[i], 0.09, JUNTA);
        linea(mid(A[i], A[i + 1]), mid(A[i + 1], B[i]), 0.05, JUNTA);
        linea(mid(A[i + 1], B[i]), mid(B[i], B[i + 1]), 0.05, JUNTA);
      }
      linea(B[i], B[i + 1], 0.09, JUNTA);
      if (i > 0) linea(A[i], B[i], 0.09, JUNTA);
    }
  }

  // top band with standing seams
  for (let i = 0; i < 6; i++) {
    const a = T[i], b = T[i + 1];
    cuad(a, b, [b[0], H, 0], [a[0], H, 0], 'metal', i % 2 ? 0x8e90a0 : 0x9698a8);
    linea(a, b, 0.1, JUNTA);
    for (let k = 1; k <= 4; k++) {
      const t = k / 4, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
      if (x < 30) caja(x - 0.03, x + 0.03, y, H, -0.05, 0.02, 'metal', JUNTA);
    }
  }

  // dark wedge-shaped opening under the band, with its pale sloping edge
  pano('frente', 4.5, 16, 11, 14.3, 1.17, 'vidrio', 0x22252b);
  cuad([5, 13.9, 0], [10, 11.8, 0.1], [10, 11.8, 1.2], [5, 13.9, 1.2], 'liso', CLARO);
  cuad([10, 11.8, 0.1], [15.5, 13.4, 0], [15.5, 13.4, 1.2], [10, 11.8, 1.2], 'liso', CLARO);
  linea([5, 13.9, -0.03], [10, 11.8, 0.05], 0.2, CLARO);
  linea([10, 11.8, 0.05], [15.5, 13.4, -0.03], 0.2, CLARO);

  // orange sign above the awning
  caja(9.5, 14, 5.5, 6.4, -0.2, 0.15, 'liso', 0xd9602b);
  caja(9.5, 14, 5.4, 5.5, -0.22, 0.15, 'metal', GRISOSC);

  // ---------- passage on the left ----------
  caja(0.05, 0.5, 0, YB, 0, 0.8, 'concreto', BEIGE);
  caja(0.35, 0.6, 0, 4.7, 0.8, 6.2, 'liso', 0x55534f);
  caja(0.05, 3.6, 4.7, YB, 0, 1.3, 'liso', GRISOSC);
  caja(0.5, 3.6, 3.8, 4.7, 0.05, 0.4, 'liso', NEGRO);
  caja(0.6, 3.6, 4.65, 4.75, 0.4, 6.2, 'liso', NEGRO);
  aviso('frente', 0.7, 3.4, 3.95, 4.55, 0.03, 'CALLE 80', {fondo: 0x1d1e21, tinta: 0xe8e8e8});
  for (let s = 0; s < 5; s++) caja(0.6, 3.6, 0, 0.16 * (s + 1), 1.5 + s * 0.35, 6, 'concreto', 0x77736c);
  pano('der', 0.8, 6, 0.1, 3.8, 0.62, 'liso', 0x6a675f);
  ventana('frente', 1.2, 3.1, 0.8, 3.2, 5.98, {vidrio: 0x30383d, marco: 0x55575a, nx: 2});

  // ---------- restaurant front ----------
  caja(3.6, 22.8, 0, 0.15, -0.08, 0.05, 'concreto', 0x55555a);
  const zocalo = (a, b) => {
    caja(a, b, 1.3, 2.4, -0.05, 0.05, 'metal', 0x65636a);
    caja(a, b, 2.36, 2.44, -0.12, 0.05, 'metal', 0x8b8b90);
    const n = Math.round((b - a) / 0.35);
    for (let k = 0; k <= n; k++) {
      const x = a + 0.03 + (b - a - 0.06) * k / n;
      caja(x - 0.03, x + 0.03, 1.3, 2.36, -0.09, -0.04, 'metal', 0x4e4d54);
    }
  };
  zocalo(3.8, 9.8);
  zocalo(12.2, 22.6);
  for (let i = 0; i < 3; i++)
    ventana('frente', 3.9 + i * 1.97, 5.8 + i * 1.97, 2.46, 3.95, 0, {vidrio: 0x4d5b62, marco: 0x26272a, nx: 2});
  for (let i = 0; i < 5; i++)
    ventana('frente', 12.3 + i * 2.06, 14.3 + i * 2.06, 2.46, 3.95, 0, {vidrio: 0x4d5b62, marco: 0x26272a, nx: 2});

  // timber door
  caja(9.9, 12.1, 0, 3.95, -0.06, 0.05, 'liso', 0x4a3026);
  for (let k = 0; k < 10; k++)
    caja(9.98 + k * 0.21, 10.12 + k * 0.21, 0.1, 3.85, -0.1, -0.05, 'liso', k % 2 ? 0x5b3b2d : 0x64412f);
  caja(10.97, 11.03, 0.1, 3.85, -0.12, -0.05, 'metal', NEGRO);

  // dark sloping awning
  const ax0 = 3.7, ax1 = 22.8, az = -1.25, ay = 4.05;
  inclinado(ax0, ax1, ay, az, YB, 0, 'liso', TOLDO);
  caja(ax0, ax1, 3.7, ay, az, az + 0.06, 'liso', 0x3b3d44);
  cuad([ax0, ay, az], [ax1, ay, az], [ax1, ay, 0], [ax0, ay, 0], 'liso', 0x2c2d32);
  tri([ax0, ay, az], [ax0, ay, 0], [ax0, YB, 0], 'liso', TOLDO);
  tri([ax1, ay, az], [ax1, ay, 0], [ax1, YB, 0], 'liso', TOLDO);
  for (let k = 0; k <= 12; k++) {
    const x = ax0 + 0.03 + (ax1 - ax0 - 0.06) * k / 12;
    cuad([x - 0.03, ay + 0.02, az - 0.01], [x + 0.03, ay + 0.02, az - 0.01],
         [x + 0.03, YB + 0.02, -0.01], [x - 0.03, YB + 0.02, -0.01], 'metal', 0x63656e);
  }
  caja(ax0, ax1, YB - 0.05, YB + 0.1, -0.1, 0.05, 'metal', 0x7b7d87);

  // ---------- right-hand ground floor ----------
  caja(22.8, 23.2, 0, YB, -0.1, 0.1, 'concreto', 0x99979a);
  caja(29.8, 30.25, 0, YB, -0.1, 0.1, 'concreto', 0x99979a);
  caja(23.2, 29.8, 4.1, YB, -0.08, 0.1, 'metal', 0xb4b8ba);
  for (let i = 0; i < 4; i++)
    ventana('frente', 23.3 + i * 1.62, 24.86 + i * 1.62, i === 1 || i === 2 ? 0.08 : 0.5, 4, 0,
      {vidrio: 0x5b6b70, marco: 0x33353a, ny: 2});
  caja(23.2, 29.8, 3.98, 4.12, -0.5, 0.05, 'metal', GRISOSC);

  // ---------- rooftop ----------
  caja(20, 25, YR - 0.05, 16.3, 9, 13.5, 'concreto', 0x9b978d);
  caja(19.9, 25.1, 16.28, 16.4, 8.9, 13.6, 'concreto', 0x77756f);
  pano('frente', 21, 22, YR, 16.2, 8.97, 'metal', 0x55585c);
  for (let i = 0; i < 3; i++) {
    caja(5 + i * 3.2, 7 + i * 3.2, YR - 0.05, 15.3, 9, 10.6, 'metal', 0xa7aaab);
    techo(5.3 + i * 3.2, 6.7 + i * 3.2, 9.2, 10.4, 15.32, 'metal', 0x44474a);
  }
  caja(8, 14, YR - 0.05, 14.8, 4, 6.5, 'metal', GRISOSC);
  techo(8.15, 13.85, 4.15, 6.35, 14.83, 'vidrio', 0x8fa3a8);
}
