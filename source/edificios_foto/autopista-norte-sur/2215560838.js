export const medidas = { ancho: 15.7, fondo: 19.6, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa83428, ROJO2 = 0x9c2f25, OSC = 0x6a2a22, MARCO = 0x7a2c22;
  const ACERO = 0x8d959c, LETRA = 0xa4abb1, TUBO = 0x7f8b8c;
  const VID = 0x4a5250, PERS = 0x857a62;

  // ---- main volumes ----
  caja(0.25, 15.7, 0, 3.6, 0.25, 19.6, 'liso', ROJO);
  caja(0.25, 15.5, 3.6, 5.6, 0, 19.4, 'liso', ROJO);
  // projecting upper band and parapets
  caja(0, 15.7, 3.6, 6.0, -0.3, 0, 'liso', ROJO);
  caja(0, 0.25, 3.6, 6.0, 0, 19.6, 'liso', ROJO);
  caja(15.5, 15.7, 3.6, 6.0, 0, 19.6, 'liso', ROJO);
  caja(0.25, 15.5, 3.6, 6.0, 19.4, 19.6, 'liso', ROJO);
  techo(0.25, 15.5, 0, 19.4, 5.62, 'concreto', 0x85827b);
  // dark coping
  caja(0, 15.7, 6.0, 6.04, -0.3, 0, 'liso', OSC);
  caja(0, 0.25, 6.0, 6.04, 0, 19.6, 'liso', OSC);
  caja(15.5, 15.7, 6.0, 6.04, 0, 19.6, 'liso', OSC);
  caja(0.25, 15.5, 6.0, 6.04, 19.4, 19.6, 'liso', OSC);

  // ---- ground floor front: frame around recessed shopfronts ----
  caja(0.25, 15.7, 2.25, 3.6, 0, 0.25, 'liso', ROJO);
  caja(0.25, 15.7, 0, 0.2, 0, 0.25, 'liso', ROJO2);
  const piers = [[0.25, 0.5], [4.1, 4.85], [8.35, 8.9], [11.6, 12.1], [13.65, 13.9], [15.4, 15.7]];
  for (const [a, b] of piers) caja(a, b, 0.2, 2.25, 0, 0.25, 'liso', ROJO);
  // large projecting pilaster
  caja(4.1, 4.85, 0, 3.6, -0.18, 0, 'liso', ROJO);

  const bays = [
    [0.5, 4.1, 4, VID], [4.85, 8.35, 4, VID],
    [8.9, 11.6, 2, PERS], [12.1, 13.65, 2, PERS], [13.9, 15.4, 2, PERS]
  ];
  bays.forEach(([a, b, n, v], k) => {
    ventana('frente', a, b, 0.2, 1.93, 0.25, { vidrio: v, marco: MARCO, nx: n, ny: 1, grosor: 0.06 });
    // rolled shutter housing with slats
    caja(a, b, 1.93, 2.25, 0.04, 0.25, 'metal', OSC);
    for (let i = 0; i < 4; i++) {
      const y = 1.95 + i * 0.075;
      caja(a, b, y, y + 0.035, -0.01, 0.04, 'metal', 0x833528);
    }
    // low transom
    caja(a, b, 0.42, 0.46, 0.19, 0.25, 'metal', MARCO);
    if (k < 2) {
      const m = k === 0 ? a + (b - a) * 0.38 : (a + b) / 2;
      caja(m - 0.05, m + 0.05, 0.2, 1.93, 0.15, 0.25, 'metal', MARCO);
    } else {
      // horizontal blinds behind the glass
      for (let i = 0; i < 9; i++) {
        const y = 0.56 + i * 0.145;
        pano('frente', a + 0.08, b - 0.08, y, y + 0.025, 0.235, 'liso', 0x5d5443);
      }
    }
  });

  // promotional poster in the first shop window
  caja(2.2, 3.1, 0.6, 1.75, 0.17, 0.25, 'liso', 0x3b3440);
  aviso('frente', 2.17, 3.13, 1.42, 1.72, 0.16, 'Hazlo fácil', { fondo: 0xa98bd0, tinta: 0x1c1424 });
  aviso('frente', 2.2, 3.1, 0.92, 1.06, 0.16, 'Productos únicos y vigentes', { fondo: 0x17141c, tinta: 0xffffff });
  aviso('frente', 2.2, 3.1, 0.64, 0.88, 0.16, 'Diseño gratis', { fondo: 0x8d6fc0, tinta: 0xffffff });

  // ---- ALFA logo in relief ----
  const alfa = (x, y, w, h, z0, z1, mat, col) => {
    const cx = x + 0.42 * w, cy = y + h / 2, N = 20;
    const P = (t, rx, ry, z) => [cx + Math.cos(t) * rx * w, cy + Math.sin(t) * ry * h, z];
    for (let i = 0; i < N; i++) {
      const t = i / N * Math.PI * 2, u = (i + 1) / N * Math.PI * 2;
      cuad(P(t, 0.42, 0.5, z0), P(u, 0.42, 0.5, z0), P(u, 0.21, 0.26, z0), P(t, 0.21, 0.26, z0), mat, col);
      cuad(P(t, 0.42, 0.5, z0), P(u, 0.42, 0.5, z0), P(u, 0.42, 0.5, z1), P(t, 0.42, 0.5, z1), mat, col);
      cuad(P(t, 0.21, 0.26, z0), P(u, 0.21, 0.26, z0), P(u, 0.21, 0.26, z1), P(t, 0.21, 0.26, z1), mat, col);
    }
    const zs = z0 + 0.008;
    caja(x + 0.66 * w, x + 0.86 * w, y + 0.05 * h, y + 0.95 * h, zs, z1, mat, col);
    caja(x + 0.8 * w, x + w, y, y + 0.2 * h, zs - 0.004, z1, mat, col);
    caja(x + 0.74 * w, x + 0.97 * w, y + 0.8 * h, y + h, zs - 0.004, z1, mat, col);
  };
  caja(5.2, 6.95, 4.05, 5.65, -0.45, -0.3, 'metal', ACERO);
  for (let i = 1; i < 4; i++) {
    const y = 4.05 + i * 0.4;
    pano('frente', 5.2, 6.95, y, y + 0.015, -0.454, 'liso', 0x6d747a);
  }
  alfa(5.55, 4.4, 1.1, 0.92, -0.5, -0.45, 'liso', 0x9c2f25);

  const LZ = -0.45, WZ = -0.3;
  alfa(7.2, 4.4, 1.08, 0.95, LZ, WZ, 'metal', LETRA);
  caja(8.42, 8.63, 4.4, 5.35, LZ, WZ, 'metal', LETRA);
  caja(8.63, 9.05, 4.4, 4.6, LZ, WZ, 'metal', LETRA);
  caja(9.2, 9.41, 4.4, 5.35, LZ, WZ, 'metal', LETRA);
  caja(9.41, 9.84, 5.15, 5.35, LZ, WZ, 'metal', LETRA);
  caja(9.41, 9.76, 4.77, 4.95, LZ, WZ, 'metal', LETRA);
  alfa(9.95, 4.4, 1.08, 0.95, LZ, WZ, 'metal', LETRA);

  // ---- tube on curved brackets along the parapet ----
  const R = 0.07, H = 8, YT = 6.56, ZT = -0.5, XT = 0.08;
  for (let i = 0; i < H; i++) {
    const t = i / H * Math.PI * 2, u = (i + 1) / H * Math.PI * 2;
    const c0 = Math.cos(t) * R, s0 = Math.sin(t) * R, c1 = Math.cos(u) * R, s1 = Math.sin(u) * R;
    cuad([0.01, YT + s0, ZT + c0], [15.69, YT + s0, ZT + c0], [15.69, YT + s1, ZT + c1], [0.01, YT + s1, ZT + c1], 'metal', TUBO);
    cuad([XT + c0, YT + s0, ZT], [XT + c0, YT + s0, 10], [XT + c1, YT + s1, 10], [XT + c1, YT + s1, ZT], 'metal', TUBO);
  }
  const S = 5, W = 0.02;
  const arco = (base, vuelo, punto) => {
    for (let i = 0; i < S; i++) {
      const t = i / S * Math.PI / 2, u = (i + 1) / S * Math.PI / 2;
      const d0 = base - vuelo * (1 - Math.cos(t)), y0 = 6.0 + 0.56 * Math.sin(t);
      const d1 = base - vuelo * (1 - Math.cos(u)), y1 = 6.0 + 0.56 * Math.sin(u);
      cuad(punto(-W, y0, d0), punto(W, y0, d0), punto(W, y1, d1), punto(-W, y1, d1), 'metal', 0x5d6668);
      cuad(punto(0, y0, d0), punto(0, y0 - 0.02, d0 + 0.04), punto(0, y1 - 0.04, d1 + 0.02), punto(0, y1, d1), 'metal', 0x5d6668);
    }
  };
  for (let k = 0; k < 15; k++) {
    const x = 0.45 + k * 1.06;
    arco(-0.1, 0.4, (a, y, d) => [x + a, y, d]);
  }
  for (let k = 0; k < 9; k++) {
    const z = 0.9 + k * 1.1;
    arco(0.2, 0.12, (a, y, d) => [d, y, z + a]);
  }

  // ---- left side: same shopfront language towards the front ----
  const lat = [[0.8, 4.2], [5.0, 8.4], [9.2, 12.6]];
  for (const [a, b] of lat) {
    ventana('izq', a, b, 0.2, 1.93, 0.25, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    caja(0.12, 0.25, 1.93, 2.25, a, b, 'metal', OSC);
    for (let i = 0; i < 4; i++) {
      const y = 1.95 + i * 0.075;
      caja(0.08, 0.12, y, y + 0.035, a, b, 'metal', 0x833528);
    }
  }
  for (const z of [4.25, 8.45, 12.8, 16.2]) caja(0.08, 0.25, 0, 3.6, z, z + 0.7, 'liso', ROJO);

  // ---- back: plain wall with service door and high windows ----
  pano('fondo', 2.0, 4.4, 0, 2.5, 19.61 - 0.01 + 0.0, 'metal', 0x6b6661);
  for (let i = 0; i < 3; i++) {
    const a = 6.2 + i * 3;
    ventana('fondo', a, a + 1.8, 2.3, 3.1, 19.53, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
}
