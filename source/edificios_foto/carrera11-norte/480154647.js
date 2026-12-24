export const medidas = { ancho: 73.0, fondo: 23.7, alto: 25.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x827a7c, PARDO = 0x8c7470, BLANCO = 0xe3e5e8, OSCURO = 0x2b2c30;
  const VID = 0x4d565c, COPING = 0xc9cacc, TECHO = 0x8f8f8d;
  const N = 8, PB = 3.0, H = 2.75, ROOF = PB + (N - 1) * H, TOP = ROOF + 0.85;
  const piso = (i) => i === 0 ? 0 : PB + (i - 1) * H;

  // Perimeter: front (left to right), right side, back, left side.
  // [x0, z0, x1, z1, style, windows]  G = grey brick bay, P = brown brick bay, B = white wall
  const S = [
    [8.6, 0.6, 15, 1.1, 'P', 0],
    [15, 1.9, 20, 2.4, 'B', 1],
    [20, 1.5, 25, 1.95, 'G', 0],
    [25, 1.95, 30.7, 2.6, 'G', 0],
    [30.7, 3.2, 36, 2.2, 'B', 1],
    [36, 1.5, 42.3, 0.25, 'G', 0],
    [42.3, 0.25, 48, 0.8, 'G', 0],
    [48, 1.6, 54, 2.1, 'B', 1],
    [54, 1.3, 58.8, 1.75, 'G', 0],
    [58.8, 1.75, 63.7, 2.15, 'G', 0],
    [63.7, 2.15, 67.5, 4.5, 'G', 0],
    [67.5, 5.1, 71.4, 7.5, 'B', 1],
    [71.4, 7.5, 70.9, 18, 'B', 3],
    [70.9, 18, 59.5, 23.4, 'G', 0],
    [59.5, 23.4, 48.1, 23.3, 'B', 3],
    [48.1, 23.3, 38.9, 16.6, 'G', 0],
    [38.9, 16.6, 36.65, 11.3, 'B', 1],
    [36.65, 11.3, 27.7, 11.35, 'B', 3],
    [27.7, 11.35, 18.85, 11.4, 'G', 0],
    [18.85, 11.4, 10.1, 22.3, 'B', 3],
    [10.1, 22.3, 3.7, 20.9, 'P', 0],
    [3.7, 20.9, 0.3, 15.6, 'P', 0],
    [0.3, 15.6, 4.4, 8.2, 'P', 0],
    [4.4, 8.2, 8.6, 0.6, 'P', 0]
  ];

  // Solid cores
  const cy = ROOF - 0.03;
  caja(9.5, 18.6, 0, cy, 3.5, 11, 'concreto', BLANCO);
  caja(18.6, 40, 0, cy, 3.8, 10.8, 'concreto', BLANCO);
  caja(40, 66, 0, cy, 5, 17, 'concreto', BLANCO);
  caja(49, 59, 0, cy, 17, 22.8, 'concreto', BLANCO);
  caja(4.2, 9.5, 0, cy, 10, 19.8, 'concreto', BLANCO);

  S.forEach((s, k) => {
    const [x0, z0, x1, z1, st, nw] = s;
    const L = Math.hypot(x1 - x0, z1 - z0);
    const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    const nx = uz, nz = -ux; // outward normal
    const P = (t, d, y) => [x0 + ux * t - nx * d, y, z0 + uz * t - nz * d];
    const Q = (a, b, y0, y1, d, m, c) =>
      cuad(P(a, d, y0), P(b, d, y0), P(b, d, y1), P(a, d, y1), m, c);
    const HQ = (a, b, y, d0, d1, m, c) =>
      cuad(P(a, d0, y), P(b, d0, y), P(b, d1, y), P(a, d1, y), m, c);

    const blanco = st === 'B';
    const col = st === 'P' ? PARDO : (blanco ? BLANCO : GRIS);
    const mat = blanco ? 'liso' : 'ladrillo';
    const D = blanco ? 0.2 : 0.32;

    // Continuous glass plane behind the spandrels
    Q(0, L, 0, ROOF, D, 'vidrio', VID);

    // End jambs
    const jamba = blanco ? BLANCO : OSCURO;
    [0, L].forEach((t) => {
      cuad(P(t, 0.02, 0), P(t, D, 0), P(t, D, ROOF), P(t, 0.02, ROOF), 'liso', jamba);
    });

    // Window openings along the wall
    const vanos = [];
    if (blanco) {
      const chico = nw === 3;
      const celda = L / nw;
      const pier = chico ? celda * 0.22 : 0.55;
      let prev = 0;
      for (let i = 0; i < nw; i++) {
        const a = i * celda + pier, b = (i + 1) * celda - pier;
        Q(prev, a, 0, ROOF, 0.02, 'liso', BLANCO);
        vanos.push([a, b]);
        prev = b;
      }
      Q(prev, L, 0, ROOF, 0.02, 'liso', BLANCO);
    } else {
      vanos.push([0, L]);
    }

    // Mullions and blinds
    vanos.forEach(([a, b], v) => {
      const n = Math.max(2, Math.round((b - a) / 1.35));
      const w = (b - a) / n;
      for (let i = 0; i <= n; i++) {
        const c = Math.min(b - 0.04, Math.max(a + 0.04, a + i * w));
        Q(c - 0.04, c + 0.04, 0, ROOF, D - 0.07, 'metal', OSCURO);
      }
      for (let f = 1; f < N; f++) {
        for (let i = 0; i < n; i++) {
          const h = (k * 7 + f * 5 + i * 11 + v * 3 + f * i) % 10;
          if (h < 3) {
            const y = piso(f);
            Q(a + i * w, a + (i + 1) * w, y + 0.9, y + 2.42, D - 0.03, 'vidrio',
              h === 0 ? 0x9b9384 : (h === 1 ? 0x77736b : 0x343b41));
          }
        }
      }
    });

    // Spandrel bands, with soffit, sill and frames
    for (let f = 0; f < N; f++) {
      const y = piso(f);
      const yb = f === 0 ? 0 : y - 0.35;
      const yt = y + 0.95;
      const m = f === 0 ? 'ladrillo' : mat;
      const c = f === 0 && blanco ? GRIS : col;
      Q(0, L, yb, yt, 0, m, c);
      HQ(0, L, yt, 0, D, 'liso', blanco ? BLANCO : 0x5d5658);
      if (f > 0) HQ(0, L, yb, 0, D, 'liso', blanco ? 0xc8cacd : 0x5d5658);
      vanos.forEach(([a, b]) => {
        Q(a, b, yt, yt + 0.07, D - 0.09, 'metal', OSCURO);
        const cab = f === N - 1 ? ROOF - 0.35 : piso(f + 1) - 0.35;
        Q(a, b, cab - 0.07, cab, D - 0.09, 'metal', OSCURO);
      });
    }

    // Top band / parapet
    Q(0, L, ROOF - 0.35, TOP, 0, mat, col);
    HQ(0, L, ROOF - 0.35, 0, D, 'liso', 0x77777a);
    Q(0, L, ROOF, TOP, 0.25, 'liso', COPING);
    HQ(0, L, TOP, 0, 0.25, 'liso', COPING);

    // Return walls where consecutive bays step in or out
    const q = S[(k + 1) % S.length];
    if (Math.hypot(q[0] - x1, q[1] - z1) > 0.05) {
      cuad([x1, 0, z1], [q[0], 0, q[1]], [q[0], TOP, q[1]], [x1, TOP, z1], 'liso', BLANCO);
    }

    // Main entrance in the central recess
    if (k === 4) {
      Q(1.2, 4.2, 0, 2.5, -0.03, 'vidrio', 0x3c474d);
      for (let i = 0; i <= 4; i++) {
        const c = 1.2 + i * 0.75;
        Q(c - 0.04, c + 0.04, 0, 2.5, -0.06, 'metal', OSCURO);
      }
      Q(1.16, 4.24, 2.42, 2.52, -0.06, 'metal', OSCURO);
      Q(1.16, 4.24, 0, 0.1, -0.06, 'metal', OSCURO);
    }
  });

  // Entrance canopy
  caja(31.9, 35.1, 2.55, 2.8, 2.15, 3.2, 'concreto', BLANCO);

  // Roof surface, split into strips following the irregular outline
  const frente = [[0.3, 15.6, 4.4, 8.2], [4.4, 8.2, 8.6, 0.6]].concat(S.slice(0, 12));
  const fondo = S.slice(12, 22).map((s) => [s[2], s[3], s[0], s[1]]);
  const zEn = (arr, xm, x) => {
    for (let i = 0; i < arr.length; i++) {
      const s = arr[i];
      if (xm >= s[0] && xm <= s[2]) {
        return s[1] + (s[3] - s[1]) * (x - s[0]) / (s[2] - s[0]);
      }
    }
    return 8;
  };
  const xs = [0.35, 71.35];
  frente.concat(fondo).forEach((s) => {
    [s[0], s[2]].forEach((x) => {
      if (x > 0.4 && x < 71.3 && !xs.some((v) => Math.abs(v - x) < 0.01)) xs.push(x);
    });
  });
  xs.sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2;
    cuad([a, ROOF, zEn(frente, m, a)], [b, ROOF, zEn(frente, m, b)],
         [b, ROOF, zEn(fondo, m, b)], [a, ROOF, zEn(fondo, m, a)], 'concreto', TECHO);
  }

  // Lift and stair housings
  const caseta = (a, b, c, d, h) => {
    caja(a, b, ROOF - 0.05, h, c, d, 'concreto', BLANCO);
    caja(a - 0.12, b + 0.12, h, h + 0.15, c - 0.12, d + 0.12, 'concreto', COPING);
    ventana('frente', a + 0.8, a + 2.2, ROOF + 1.2, ROOF + 2.1, c, { vidrio: VID, marco: OSCURO, nx: 2 });
    pano('fondo', b - 1.9, b - 0.9, ROOF, ROOF + 2.1, d + 0.02, 'metal', 0x6a6d70);
  };
  caseta(23.5, 29.5, 5.5, 9.8, 25.0);
  caseta(51.5, 58.5, 9, 15, 25.3);
  caseta(8.8, 12.8, 9.5, 13.5, 24.8);

  // Vents and ducts
  [[16, 6], [33, 7], [44, 8], [47, 13], [62, 10], [64, 15], [54, 19]].forEach(([x, z]) => {
    caja(x, x + 0.8, ROOF - 0.05, ROOF + 0.9, z, z + 0.8, 'concreto', 0xb5b3af);
    caja(x - 0.08, x + 0.88, ROOF + 0.9, ROOF + 1.0, z - 0.08, z + 0.88, 'metal', 0x7c7f82);
  });
}
